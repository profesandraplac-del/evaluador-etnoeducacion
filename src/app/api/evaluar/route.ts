import Anthropic from "@anthropic-ai/sdk";
import { timingSafeEqual } from "node:crypto";
import { ArchivoNoValido, leerEntrega } from "@/lib/extraer";
import { EvaluacionRechazada, evaluarEntrega } from "@/lib/evaluar";

export const maxDuration = 300;

// Vercel limita el cuerpo de la petición a ~4.5 MB.
const TAMANO_MAXIMO = 4 * 1024 * 1024;

function claveValida(recibida: string): boolean {
  const esperada = process.env.DOCENTE_CLAVE;
  if (!esperada) return false; // sin clave configurada, nadie entra
  const a = Buffer.from(recibida);
  const b = Buffer.from(esperada);
  return a.length === b.length && timingSafeEqual(a, b);
}

function error(mensaje: string, status: number) {
  return Response.json({ error: mensaje }, { status });
}

export async function POST(req: Request) {
  const datos = await req.formData();
  if (!claveValida(String(datos.get("clave") ?? ""))) {
    return error("Clave de docente incorrecta.", 401);
  }
  const archivo = datos.get("archivo");
  if (!(archivo instanceof File) || archivo.size === 0) {
    return error("Adjunta el trabajo del estudiante.", 400);
  }
  if (archivo.size > TAMANO_MAXIMO) {
    return error("El archivo supera 4 MB. Comprímelo o guárdalo como PDF más liviano.", 413);
  }

  try {
    const entrega = await leerEntrega(archivo);
    const evaluacion = await evaluarEntrega(entrega, String(datos.get("nota") ?? ""));
    return Response.json({ evaluacion });
  } catch (e) {
    if (e instanceof ArchivoNoValido) return error(e.message, 400);
    if (e instanceof EvaluacionRechazada) return error(e.message, 422);
    if (e instanceof Anthropic.AuthenticationError) return error("La clave de API de Anthropic no es válida o no está configurada.", 500);
    if (e instanceof Anthropic.RateLimitError) return error("Demasiadas solicitudes. Espera un minuto e intenta de nuevo.", 429);
    if (e instanceof Anthropic.BadRequestError) return error(`El servicio de IA rechazó la solicitud: ${e.message}`, 400);
    if (e instanceof Anthropic.APIError) return error(`Error del servicio de IA (${e.status}). Intenta de nuevo.`, 502);
    console.error(e);
    return error(e instanceof Error ? e.message : "Error inesperado.", 500);
  }
}
