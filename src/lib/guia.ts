// Guía de trabajo "Conceptos de etnoeducación y práctica" y criterios de evaluación.
// Edita este archivo para cambiar la guía o la rúbrica sin tocar el resto del código.

export const CONCEPTOS_OBLIGATORIOS = [
  "Didáctica",
  "Proyectos transversales",
  "Ambiente de aprendizaje",
] as const;

export const CONCEPTOS_DE_LA_LISTA = [
  "Centro de aprendizaje",
  "Pedagogía",
  "Didáctica",
  "Saber propio",
  "Enseñanza",
  "Aprendizaje",
  "Aprendizaje cooperativo",
  "Planeación pedagógica",
  "Estrategias didácticas",
  "Diseños curriculares",
  "ABC (actividades básicas cotidianas)",
  "Modelo educativo",
  "Pertinencia cultural",
  "Sistema institucional de evaluación",
  "Objetivos de aprendizaje",
  "Proyectos transversales",
  "Plan de estudio",
  "Contextualización",
  "Plan de aula",
  "Ambiente de aprendizaje",
  "Competencia",
  "Creatividad",
  "Diario de campo",
  "Conocimiento",
  "Proceso de evaluación",
  "Manual de convivencia",
  "Proceso de investigación",
  "Interculturalidad",
  "Contenido",
  "Sabedores",
  "Centros de interés",
  "Interpretativo",
  "Valores",
  "Sistema educativo",
  "Territorio",
  "Práctica",
  "Habilidades",
  "Plan de área",
  "Comprensión",
] as const;

export const GUIA_DE_TRABAJO = `
1. Además de los 3 conceptos preseleccionados (DIDÁCTICA, PROYECTOS TRANSVERSALES y AMBIENTE DE APRENDIZAJE),
   incorpora 3 conceptos adicionales de libre elección de la lista y realiza una búsqueda en donde expliques
   los diferentes orígenes de los 6 conceptos.
2. Rastrea en internet y con ayuda de la IA la evolución de los 6 conceptos en los últimos 50 años.
3. Busca 5 trabajos de grado donde se explique cómo se aplica uno de los 6 conceptos seleccionados.

Lista de conceptos de libre elección: ${CONCEPTOS_DE_LA_LISTA.join(", ")}.
`.trim();

export const NIVELES = ["En inicio", "En desarrollo", "Logrado", "Destacado"] as const;

export type Criterio = {
  id: string;
  nombre: string;
  queSeObserva: string;
  descriptores: Record<(typeof NIVELES)[number], string>;
};

export const CRITERIOS: Criterio[] = [
  {
    id: "seleccion",
    nombre: "Selección de los seis conceptos",
    queSeObserva:
      "Incluye los 3 conceptos obligatorios y 3 de libre elección tomados de la lista, y justifica por qué eligió esos 3.",
    descriptores: {
      "En inicio": "Faltan conceptos obligatorios o los elegidos no están en la lista.",
      "En desarrollo": "Están los 6 conceptos, pero sin justificar la elección.",
      Logrado: "Están los 6 conceptos y justifica brevemente la elección.",
      Destacado: "Justifica la elección relacionándola con su contexto, comunidad o práctica etnoeducativa.",
    },
  },
  {
    id: "origenes",
    nombre: "Orígenes de los conceptos (punto 1)",
    queSeObserva:
      "Explica de dónde viene cada concepto: etimología, autores, corrientes pedagógicas y, cuando aplica, saberes propios de los pueblos.",
    descriptores: {
      "En inicio": "Da solo definiciones de diccionario o copiadas, sin origen.",
      "En desarrollo": "Menciona orígenes de algunos conceptos, de forma general o sin fuentes.",
      Logrado: "Explica el origen de los 6 conceptos con autores o tradiciones y fuentes identificables.",
      Destacado:
        "Además contrasta orígenes (p. ej. tradición occidental frente a saberes propios o comunitarios) y analiza esas diferencias.",
    },
  },
  {
    id: "evolucion",
    nombre: "Evolución en los últimos 50 años (punto 2)",
    queSeObserva:
      "Muestra cómo ha cambiado el sentido de cada concepto desde aprox. 1975 hasta hoy, idealmente con hitos del contexto colombiano (Constitución de 1991, Ley 115 de 1994, Decreto 804 de 1995, Sistema Educativo Indígena Propio – SEIP, cátedra de estudios afrocolombianos, etc.).",
    descriptores: {
      "En inicio": "No hay evolución en el tiempo o solo repite la definición.",
      "En desarrollo": "Menciona cambios, pero sin fechas, etapas o causas.",
      Logrado: "Presenta etapas o hitos fechados para los 6 conceptos y explica por qué cambiaron.",
      Destacado:
        "Relaciona los cambios con transformaciones sociales, políticas o normativas, en especial las de la etnoeducación en Colombia.",
    },
  },
  {
    id: "ia_fuentes",
    nombre: "Uso crítico de la IA y de las fuentes",
    queSeObserva:
      "Declara cómo usó la IA, contrasta lo que le dio con otras fuentes y cita fuentes confiables.",
    descriptores: {
      "En inicio": "No menciona el uso de la IA ni cita fuentes, o presenta texto de IA como propio.",
      "En desarrollo": "Menciona la IA o algunas fuentes, sin contrastarlas.",
      Logrado: "Explica qué le preguntó a la IA y verifica la información con fuentes citadas.",
      Destacado: "Analiza críticamente aciertos, errores o sesgos de la IA y cómo los corrigió.",
    },
  },
  {
    id: "trabajos_grado",
    nombre: "Cinco trabajos de grado (punto 3)",
    queSeObserva:
      "Presenta 5 trabajos de grado con referencia completa (autor, año, título, universidad, enlace) y explica cómo aplica cada uno el concepto elegido.",
    descriptores: {
      "En inicio": "Menos de 5 trabajos, o referencias incompletas, o solo los nombra.",
      "En desarrollo": "5 trabajos con referencias, pero se limita a resumirlos.",
      Logrado: "5 trabajos bien referenciados y explica cómo aplica cada uno el concepto.",
      Destacado: "Además compara los trabajos entre sí y extrae aportes para su propia práctica etnoeducativa.",
    },
  },
  {
    id: "etnoeducativo",
    nombre: "Mirada etnoeducativa e intercultural",
    queSeObserva:
      "Relaciona los conceptos con la etnoeducación: interculturalidad, territorio, pertinencia cultural, saber propio, papel de los sabedores.",
    descriptores: {
      "En inicio": "No hay relación con la etnoeducación.",
      "En desarrollo": "La relación aparece de forma general o al final, sin desarrollo.",
      Logrado: "Relaciona cada concepto con la etnoeducación con ejemplos.",
      Destacado:
        "Propone cómo usar los conceptos en una comunidad o territorio concreto, con respeto por sus saberes.",
    },
  },
  {
    id: "comunicacion",
    nombre: "Comunicación académica",
    queSeObserva:
      "Redacción clara y propia, organización del texto o de la presentación, y citas y referencias con una norma (p. ej. APA).",
    descriptores: {
      "En inicio": "Texto desorganizado, difícil de seguir o sin citas.",
      "En desarrollo": "Texto comprensible, con errores frecuentes de redacción o de citación.",
      Logrado: "Texto claro y organizado, con citas y referencias casi siempre correctas.",
      Destacado: "Texto con voz propia, argumentado y con citación impecable.",
    },
  },
];

export function rubricaEnTexto(): string {
  return CRITERIOS.map(
    (c) =>
      `### ${c.nombre} (id: ${c.id})\nQué se observa: ${c.queSeObserva}\n` +
      NIVELES.map((n) => `- ${n}: ${c.descriptores[n]}`).join("\n"),
  ).join("\n\n");
}
