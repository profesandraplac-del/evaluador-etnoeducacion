"use client";

import { useState } from "react";
import { CRITERIOS } from "@/lib/guia";
import type { Evaluacion } from "@/lib/evaluar";

const nombreCriterio = (id: string) => CRITERIOS.find((c) => c.id === id)?.nombre ?? id;

function aTexto(e: Evaluacion, estudiante: string): string {
  const l: string[] = [];
  l.push(`RETROALIMENTACIÓN – Trabajo de conceptos en etnoeducación`);
  if (estudiante) l.push(`Estudiante: ${estudiante}`);
  l.push("", e.resumen_general, "");
  for (const c of e.criterios) {
    l.push(`■ ${nombreCriterio(c.id)}: ${c.nivel}`);
    if (c.fortalezas) l.push(`  Fortalezas: ${c.fortalezas}`);
    if (c.para_mejorar) l.push(`  Para mejorar: ${c.para_mejorar}`);
    l.push("");
  }
  if (e.preguntas_para_reflexionar.length) {
    l.push("Preguntas para reflexionar:");
    e.preguntas_para_reflexionar.forEach((p) => l.push(`  • ${p}`));
    l.push("");
  }
  l.push(e.mensaje_al_estudiante);
  return l.join("\n");
}

export default function Inicio() {
  const [clave, setClave] = useState("");
  const [estudiante, setEstudiante] = useState("");
  const [nota, setNota] = useState("");
  const [archivo, setArchivo] = useState<File | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [ev, setEv] = useState<Evaluacion | null>(null);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!archivo) return;
    setCargando(true);
    setError("");
    setEv(null);
    const fd = new FormData();
    fd.append("clave", clave);
    fd.append("archivo", archivo);
    fd.append("nota", nota);
    try {
      const r = await fetch("/api/evaluar", { method: "POST", body: fd });
      const j = await r.json().catch(() => ({ error: "Respuesta inesperada del servidor." }));
      if (!r.ok) throw new Error(j.error ?? "Error desconocido.");
      setEv(j.evaluacion);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setCargando(false);
    }
  }

  function editarCriterio(i: number, campo: "nivel" | "fortalezas" | "para_mejorar", valor: string) {
    if (!ev) return;
    const criterios = ev.criterios.map((c, j) => (j === i ? { ...c, [campo]: valor } : c));
    setEv({ ...ev, criterios } as Evaluacion);
  }

  function descargar() {
    if (!ev) return;
    const blob = new Blob([aTexto(ev, estudiante)], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `retroalimentacion-${(estudiante || "estudiante").replace(/\s+/g, "-")}.txt`;
    a.click();
  }

  return (
    <main className="contenedor">
      <header>
        <h1>Evaluador de trabajos · Licenciatura en Etnoeducación</h1>
        <p className="sub">
          Guía: orígenes y evolución de 6 conceptos (Didáctica, Proyectos transversales, Ambiente de aprendizaje + 3
          de libre elección) y 5 trabajos de grado. La IA <strong>propone</strong>; tú revisas, ajustas y decides.
        </p>
      </header>

      <form onSubmit={enviar} className="tarjeta no-imprimir">
        <label>
          Clave de docente
          <input type="password" value={clave} onChange={(e) => setClave(e.target.value)} required />
        </label>
        <label>
          Nombre del estudiante (opcional, no se envía a la IA)
          <input value={estudiante} onChange={(e) => setEstudiante(e.target.value)} />
        </label>
        <label>
          Trabajo (PDF, Word .docx o PowerPoint .pptx, máx. 4 MB)
          <input
            type="file"
            accept=".pdf,.docx,.pptx"
            onChange={(e) => setArchivo(e.target.files?.[0] ?? null)}
            required
          />
        </label>
        <label>
          Indicación adicional para esta evaluación (opcional)
          <textarea
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            rows={2}
            placeholder="Ej.: es la segunda entrega; revisar si corrigió las referencias."
          />
        </label>
        <button disabled={cargando || !archivo}>{cargando ? "Evaluando… (1 a 3 minutos)" : "Evaluar trabajo"}</button>
        {error && <p className="error">{error}</p>}
      </form>

      {ev && (
        <section className="tarjeta">
          <div className="acciones no-imprimir">
            <button onClick={() => navigator.clipboard.writeText(aTexto(ev, estudiante))}>Copiar retroalimentación</button>
            <button onClick={descargar}>Descargar .txt</button>
            <button onClick={() => window.print()}>Imprimir / PDF</button>
          </div>

          <h2>Resumen{estudiante && ` · ${estudiante}`}</h2>
          <p>{ev.resumen_general}</p>

          {ev.alertas_para_docente.length > 0 && (
            <div className="alerta no-imprimir">
              <strong>Para verificar (solo docente):</strong>
              <ul>{ev.alertas_para_docente.map((a, i) => <li key={i}>{a}</li>)}</ul>
            </div>
          )}

          <h3>Conceptos</h3>
          <p>
            Obligatorios presentes: {ev.conceptos.obligatorios_presentes.join(", ") || "ninguno"}
            {ev.conceptos.obligatorios_faltantes.length > 0 && (
              <> · <span className="falta">Faltan: {ev.conceptos.obligatorios_faltantes.join(", ")}</span></>
            )}
            <br />
            Elegidos: {ev.conceptos.elegidos_por_el_estudiante.join(", ") || "ninguno"}
            {ev.conceptos.elegidos_fuera_de_la_lista.length > 0 && (
              <> · <span className="falta">Fuera de la lista: {ev.conceptos.elegidos_fuera_de_la_lista.join(", ")}</span></>
            )}
          </p>

          <h3>Criterios (puedes editar antes de entregar)</h3>
          {ev.criterios.map((c, i) => (
            <div key={c.id} className="criterio">
              <div className="fila">
                <strong>{nombreCriterio(c.id)}</strong>
                <select value={c.nivel} onChange={(e) => editarCriterio(i, "nivel", e.target.value)}>
                  {["En inicio", "En desarrollo", "Logrado", "Destacado"].map((n) => <option key={n}>{n}</option>)}
                </select>
              </div>
              {c.evidencias.length > 0 && (
                <details className="no-imprimir">
                  <summary>Evidencias del trabajo</summary>
                  <ul>{c.evidencias.map((x, k) => <li key={k}>“{x}”</li>)}</ul>
                </details>
              )}
              <label>Fortalezas<textarea value={c.fortalezas} rows={2} onChange={(e) => editarCriterio(i, "fortalezas", e.target.value)} /></label>
              <label>Para mejorar<textarea value={c.para_mejorar} rows={3} onChange={(e) => editarCriterio(i, "para_mejorar", e.target.value)} /></label>
            </div>
          ))}

          {ev.trabajos_de_grado.length > 0 && (
            <>
              <h3>Trabajos de grado citados ({ev.trabajos_de_grado.length} de 5)</h3>
              <table>
                <thead><tr><th>Referencia</th><th>¿Completa?</th><th>¿Explica la aplicación?</th><th>Comentario</th></tr></thead>
                <tbody>
                  {ev.trabajos_de_grado.map((t, i) => (
                    <tr key={i}>
                      <td>{t.referencia}</td>
                      <td>{t.referencia_completa ? "Sí" : "No"}</td>
                      <td>{t.explica_aplicacion ? "Sí" : "No"}</td>
                      <td>{t.comentario}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          <h3>Preguntas para reflexionar</h3>
          <ul>{ev.preguntas_para_reflexionar.map((p, i) => <li key={i}>{p}</li>)}</ul>

          <h3>Mensaje al estudiante</h3>
          <textarea
            value={ev.mensaje_al_estudiante}
            rows={4}
            onChange={(e) => setEv({ ...ev, mensaje_al_estudiante: e.target.value })}
          />
        </section>
      )}
    </main>
  );
}
