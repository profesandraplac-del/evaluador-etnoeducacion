# Evaluador de trabajos · Licenciatura en Etnoeducación

Aplicación web que propone una **evaluación formativa** de los trabajos escritos o presentaciones de las y los
estudiantes, según la guía *“Conceptos de etnoeducación y práctica”*. La IA propone; la o el docente revisa, edita
y decide.

## Qué hace
1. La o el docente escribe su clave, sube el trabajo (PDF, Word `.docx` o PowerPoint `.pptx`, máx. 4 MB) y pulsa **Evaluar**.
2. Claude lee el trabajo y devuelve, para cada criterio de la rúbrica, un nivel (*En inicio, En desarrollo, Logrado,
   Destacado*), citas del trabajo que lo sustentan, fortalezas y sugerencias para mejorar.
3. Revisa los cinco trabajos de grado citados, propone preguntas de reflexión y un mensaje al estudiante.
4. Señala **solo a la o el docente** lo que conviene verificar (referencias dudosas, texto poco elaborado).
5. Todo se puede editar y luego copiar, descargar en `.txt` o imprimir/guardar en PDF.

Los trabajos **no se guardan**: se leen, se evalúan y se descartan.

## Cambiar la guía o la rúbrica
Todo está en [`src/lib/guia.ts`](src/lib/guia.ts): conceptos obligatorios, lista de conceptos, texto de la guía y
criterios con sus descriptores por nivel.

## Variables de entorno
| Variable | Para qué |
|---|---|
| `ANTHROPIC_API_KEY` | Clave de la API de Anthropic (https://console.anthropic.com). **Secreta.** |
| `DOCENTE_CLAVE` | Clave que deben escribir las y los docentes. Sin ella nadie puede evaluar. |
| `ANTHROPIC_MODEL` | Opcional. Modelo de Claude; por defecto `claude-opus-5-5`. |

## Publicar en Vercel
1. En https://vercel.com, **Add New → Project** e importa este repositorio de GitHub.
2. En **Environment Variables** agrega `ANTHROPIC_API_KEY` y `DOCENTE_CLAVE`.
3. Pulsa **Deploy**. Comparte la dirección y la clave de docente solo con tu equipo docente.

## Desarrollo local
```bash
npm ci
cp .env.example .env.local   # y completa las claves
npm run dev                  # http://localhost:3000
```

## Notas técnicas
- Next.js (App Router) + `@anthropic-ai/sdk`, salida estructurada validada con Zod.
- Los PDF se envían tal cual a Claude (lee texto, tablas e imágenes); de Word y PowerPoint se extrae el texto
  (incluidas las notas del orador).
- Si el modelo principal declina una solicitud, se activa el respaldo automático del servidor (`fallbacks: "default"`).
- Límite de 4 MB por archivo por el tamaño máximo de petición de Vercel.
