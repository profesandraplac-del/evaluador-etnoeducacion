import mammoth from "mammoth";
import JSZip from "jszip";

export type Entrega =
  | { tipo: "pdf"; nombre: string; base64: string }
  | { tipo: "texto"; nombre: string; texto: string; formato: "Word" | "PowerPoint" };

const PDF = "application/pdf";
const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const PPTX = "application/vnd.openxmlformats-officedocument.presentationml.presentation";

export class ArchivoNoValido extends Error {}

function decodificarXml(s: string): string {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&amp;/g, "&");
}

async function textoDePptx(buffer: Buffer): Promise<string> {
  const zip = await JSZip.loadAsync(buffer);
  const numero = (ruta: string) => Number(ruta.match(/(\d+)\.xml$/)?.[1] ?? 0);
  const diapositivas = Object.keys(zip.files)
    .filter((r) => /^ppt\/slides\/slide\d+\.xml$/.test(r))
    .sort((a, b) => numero(a) - numero(b));
  const partes: string[] = [];
  for (const ruta of diapositivas) {
    const xml = await zip.file(ruta)!.async("string");
    const parrafos = xml.split(/<\/a:p>/).map((p) =>
      [...p.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map((m) => decodificarXml(m[1])).join(""),
    );
    const notasRuta = `ppt/notesSlides/notesSlide${numero(ruta)}.xml`;
    let notas = "";
    if (zip.file(notasRuta)) {
      const nx = await zip.file(notasRuta)!.async("string");
      notas = [...nx.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map((m) => decodificarXml(m[1])).join(" ").trim();
    }
    partes.push(
      `--- Diapositiva ${numero(ruta)} ---\n${parrafos.filter((p) => p.trim()).join("\n")}` +
        (notas ? `\n[Notas del orador: ${notas}]` : ""),
    );
  }
  return partes.join("\n\n");
}

export async function leerEntrega(archivo: File): Promise<Entrega> {
  const nombre = archivo.name;
  const ext = nombre.toLowerCase().split(".").pop();
  const buffer = Buffer.from(await archivo.arrayBuffer());

  if (archivo.type === PDF || ext === "pdf") {
    return { tipo: "pdf", nombre, base64: buffer.toString("base64") };
  }
  if (archivo.type === DOCX || ext === "docx") {
    const { value } = await mammoth.extractRawText({ buffer });
    if (!value.trim()) throw new ArchivoNoValido("El documento de Word no tiene texto legible.");
    return { tipo: "texto", nombre, texto: value, formato: "Word" };
  }
  if (archivo.type === PPTX || ext === "pptx") {
    const texto = await textoDePptx(buffer);
    if (!texto.trim()) throw new ArchivoNoValido("La presentación no tiene texto legible.");
    return { tipo: "texto", nombre, texto, formato: "PowerPoint" };
  }
  throw new ArchivoNoValido(
    "Formato no admitido. Sube un PDF, un Word (.docx) o un PowerPoint (.pptx). Si es .doc o .ppt antiguo, guárdalo primero como .docx/.pptx o PDF.",
  );
}
