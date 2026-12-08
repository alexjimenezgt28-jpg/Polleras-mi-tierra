# Temas aplicados del semestre

**Propósito:** demostrar que el proyecto cubre los conceptos del curso y del ciclo sugerido por la guía del Proyecto Final.

**Nota importante:** la guía pide cubrir los conceptos practicados en los **16 laboratorios**, pero no enumera cuáles son. Esta tabla cubre los conceptos explícitos de la guía y los del ciclo sugerido. Las filas marcadas como **Confirmar** deben validarse contra el programa real de laboratorios antes de la entrega.

## 1. Ciclo de vida del software

| Concepto | Evidencia en el proyecto | Estado |
| --- | --- | --- |
| Idea y descubrimiento | `specs/outcome.md`, `README.md`, `docs/estado-entrega.md` | Cubierto |
| Requerimientos | `specs/business-rules.md`, `specs/acceptance-criteria.md` | Cubierto |
| Backlog y priorización | Issues #1–#15 en GitHub, `docs/estado-entrega.md` | Cubierto (falta backlog formal) |
| UX/UI | `app/`, `components/`, `docs/capturas/` | Cubierto |
| Arquitectura | `specs/architecture.md`, `docs/arquitectura.md` (original, final y ER) | Cubierto |
| Desarrollo | `app/`, `components/`, `lib/`, `src/prisma/` | Cubierto |
| Code review | PR #12 abierto, sin revisión registrada | Parcial |
| Testing | 123 pruebas, 11 grupos, `vitest.config.ts`, CI | Cubierto |
| Deployment | Solo CI en `.github/workflows/ci.yml`; sin Dockerfile ni configuración de despliegue | Pendiente |
| Feedback y mejoras | `docs/ai-development-log.md`, `CHANGELOG.md`; falta registrar el feedback del ensayo | Parcial |

## 2. Trabajo agéntico e IA

| Concepto | Evidencia en el proyecto | Estado |
| --- | --- | --- |
| Multiagentes con roles | `AGENTS.md` y `docs/ai-development-log.md` (Análisis, Backend, Frontend, Pruebas, Documentación) | Cubierto |
| Persona como jefe/director | La persona define alcance, reglas y aprueba; los agentes implementan y verifican | Cubierto |
| LLMs local/nube | `docs/ai-development-log.md`; no se registran los modelos exactos usados | Parcial |
| MCP | No se integró IA en el runtime del producto; la decisión está documentada en el AI Log | Cubierto (no aplica) |
| Skills / Markdowns | `.opencode/skills/polleras-proyecto/`, `.opencode/skills/polleras-gobernanza/`, `specs/*.md` | Cubierto |
| Cualquier lenguaje | TypeScript estricto + Next.js 16 | Cubierto |

## 3. Ingeniería y calidad

| Concepto | Evidencia en el proyecto | Estado |
| --- | --- | --- |
| Git con branches | `main`, `feat/actual-diseno-2026`, PR #12 | Parcial (trabajo reciente sin commit) |
| Issues | Issues #1–#15; 4 abiertos (#7, #13, #14, #15) | Cubierto |
| Commits identificables | Mayoría `[Agente]`; falta al menos un commit `[Humano]` | Parcial |
| Pull Requests | PR #12 abierto y con CI verde; sin review ni merge | Parcial |
| Historial de cambios | `CHANGELOG.md` | Cubierto |
| Pruebas unitarias | `lib/__tests__/` (11 archivos, 123 pruebas) | Cubierto |
| Modelo de datos | `src/prisma/contract.prisma` + diagrama ER en `docs/arquitectura.md` | Cubierto |
| README | `README.md` con puesta en marcha, comandos y documentación | Cubierto |
| AI Development Log | `docs/ai-development-log.md` y `specs/ai-log.md` | Cubierto |
| Specs | `specs/` (outcome, architecture, business-rules, api, acceptance-criteria, ai-log) | Cubierto |

## 4. Producto, negocio y cumplimiento

| Concepto | Evidencia en el proyecto | Estado |
| --- | --- | --- |
| Problema y necesidad | Dobles reservas, solicitudes dispersas y agenda sin control | Cubierto |
| Reglas de negocio | Depósito no reembolsable, bloqueo por pollera y fecha, tope contra el precio vigente | Cubierto |
| UX/UI | Catálogo, Look Builder, formularios y paneles del equipo | Cubierto |
| Seguridad y privacidad | Páginas legales, consentimiento trazable, sesión firmada, rate limit y cabeceras | Cubierto (datos de la clienta pendientes) |
| Cumplimiento legal | Ley 81/2019 (ANTAI) y Ley 45/2007 (Panamá) en `lib/legal-contenido.ts` | Cubierto con datos provisionales |
| Operación y demo | Modo ejemplo sin base de datos, capturas de respaldo; ensayo pendiente | Parcial |

## 5. Brechas para cerrar

1. **P0:** commit/push del trabajo reciente, revisión y merge del PR #12.
2. **P0:** actualizar la presentación a 123 pruebas y nuevas funciones; regenerar PPTX/PDF.
3. **P0:** ensayar la demo y las respuestas (Issue #7).
4. **P1:** registrar revisión de código y cerrar Issues #13–#15.
5. **P1:** agregar guía de despliegue y `SITE_URL` de producción.
6. **P1:** actualizar specs con Look Builder, legal y seguridad.
7. **P2:** registrar el roster explícito de agentes/modelos y el feedback del ensayo.
8. **Confirmar:** lista de los 16 laboratorios para completar la columna de conceptos específicos.

## 6. Cómo usarlo en la presentación

- En la lámina 2, mencionar tres conceptos visibles: catálogo, Look Builder y consentimiento legal.
- En la lámina 3, conectar arquitectura con modelo de datos y seguridad.
- En la lámina 4, elegir como evidencia: repositorio con branches, modelo de datos, pruebas (123) y AI Development Log.
- En la demo, mostrar el flujo completo y cerrar con la regla clave: la fecha se aparta solo al confirmar el depósito.
