# Reglas de Desarrollo Profesional — Polleras Mi Tierra

## 1. Filosofía de Trabajo

Cada modificación debe ser tratada como una contribución a un producto real. El código debe ser **legible, mantenible y autoexplicativo**. No se aceptan soluciones rápidas que comprometan la calidad.

## 2. Estándar Obligatorio para Cada Modificación

Antes de escribir o modificar cualquier línea de código, debes:

1. **Justificar la decisión técnica:** Explica brevemente _por qué_ se elige ese enfoque (ej. "Uso `useEffect` para sincronizar el estado con la API porque...").
2. **Documentar el código:** Agrega comentarios claros en las funciones y bloques lógicos complejos. Los comentarios deben explicar el **"porqué"**, no el **"qué"** (ej. `// Bloquea la pollera solo si el pago está verificado para evitar doble reserva`).
3. **Estructurar para el estudio:** El código debe estar organizado en capas lógicas (importaciones, tipos/interfaces, lógica principal, exportaciones). Usa nombres descriptivos en variables y funciones.
4. **Registrar el cambio en un log:** Al finalizar, genera un resumen de lo realizado indicando: archivo(s) modificado(s), justificación y cualquier decisión relevante. Usa la plantilla `docs/plantilla-resumen-cambio.md` y anótalo en `docs/ai-development-log.md`.

## 3. Convenciones de Código

- **Lenguaje:** TypeScript estricto (`strict: true`).
- **Comentarios:** En español, claros y concisos.
- **Nombres:** camelCase para variables/funciones, PascalCase para componentes/tipos.
- **Manejo de errores:** Toda función que interactúe con la base de datos o APIs externas debe tener `try/catch` y un mensaje de error amigable.

## 4. Prohibiciones

- No dejar código comentado sin explicación.
- No usar `any` sin justificación documentada.
- No omitir la validación de datos de entrada.
- No hardcodear credenciales o rutas absolutas.

## 5. Verificación y Referencias

- Estas reglas también viven en la skill del proyecto: `.opencode/skills/polleras-proyecto/SKILL.md`.
- La gobernanza del repositorio está en `.opencode/skills/polleras-gobernanza/SKILL.md`.
- Antes de cerrar una tarea, ejecutar los quality gates: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` y `npm run check:secrets`.
- El CI bloquea `any` explícito (`@typescript-eslint/no-explicit-any` como error) y falla si `check:secrets` detecta una llave o un `.env` versionado.
- Registrar cada cambio con su resumen en `docs/ai-development-log.md` y reflejar lo relevante en `CHANGELOG.md`.
- Los pendientes que dependen de la clienta se rastrean en `docs/pendientes-cliente.md`; las decisiones, en `docs/decisions.md`.

## 6. Gobernanza del Repositorio (estándar Microsoft)

- Fuente: `microsoft/repo-templates`. Skill formal: `.opencode/skills/polleras-gobernanza/SKILL.md`.
- Archivos obligatorios: `LICENSE` (MIT), `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `SUPPORT.md`, plantillas de Issues/Pull Requests y CI en `.github/workflows/`.
- Seguridad: nunca abrir un Issue público para una vulnerabilidad; seguir `SECURITY.md` y GitHub Security Advisories.
- Licencia: MIT. Enviar un Pull Request implica aceptar la licencia (CLA implícita).
- Datos de la clienta: no inventarlos. Registrar cada faltante en `docs/pendientes-cliente.md` con prioridad y marcador provisional.
- Decisiones de gobernanza: documentarlas en `docs/decisions.md` y reflejarlas en `CHANGELOG.md` y `docs/ai-development-log.md`.
- El correo `seguridad@pollerasdemitierra.com` es **provisional** hasta que la clienta lo confirme.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
