# Temas aplicados del semestre (16 laboratorios)

**Propósito:** evidenciar que el proyecto aplica los conceptos practicados en los 16 laboratorios del curso (Tópicos Especiales II / DSaIA, 1GS-241) y el ciclo sugerido por la guía del Proyecto Final.

**Nota:** la guía no enumera los nombres oficiales de los 16 laboratorios; la tabla los mapea por concepto (Lab 1–16) con evidencia verificable en este repositorio. Si el sílabo usa una nomenclatura distinta, ajustar solo la columna "Tema del laboratorio" conservando la evidencia.

## Mapeo Lab 1–16 → evidencia

| Lab | Tema del laboratorio (concepto aplicado) | Evidencia en el proyecto | Estado |
| --- | --- | --- | --- |
| 1 | IA generativa aplicada al desarrollo: definición del problema y alcance del producto | `specs/outcome.md` (necesidad, usuarios, módulos, fuera de alcance) | Cubierto |
| 2 | Ingeniería de prompts / instrucciones para agentes (contexto, restricciones, reglas) | `AGENTS.md` (reglas operativas), `docs/ai-development-log.md` (decisiones humanas vs. agente) | Cubierto |
| 3 | Requerimientos y criterios de aceptación | `specs/business-rules.md`, `specs/acceptance-criteria.md` (CA-01…CA-11) | Cubierto |
| 4 | Backlog, issues y planificación del trabajo | Issues GitHub #1–#15 (solo #7 abierto: ensayo demo), `docs/estado-entrega.md` | Cubierto |
| 5 | Modelado de datos y contrato de dominio | `src/prisma/contract.prisma`, `src/prisma/contract.json/.d.ts`, diagrama ER en `docs/arquitectura.md` | Cubierto |
| 6 | Arquitectura de software (alto nivel, capas, componentes) | `docs/arquitectura.md` (original + final + ER), `specs/architecture.md`, imagen `docs/arquitectura-alto-nivel-original.png` | Cubierto |
| 7 | Desarrollo backend / lógica de negocio (reglas, validaciones, servicios) | `lib/reservas.ts`, `lib/precios.ts`, `lib/disponibilidad.ts`, `lib/seguridad.ts`, `app/api/` | Cubierto |
| 8 | Desarrollo frontend / UX-UI (componentes, navegación, formularios) | `app/` (catálogo, alquiler, ventas, look builder, equipo, legal), `components/` (`CabeceraModulo`, `PaginaLegal`, `BarraFiltros`, etc.) | Cubierto |
| 9 | Trabajo agéntico multiagente (roles y coordinación) | Roles Análisis/Backend/Frontend/Pruebas/Documentación en `docs/ai-development-log.md`; persona como jefe/director | Cubierto |
| 10 | Skills y Markdown como artefactos de apoyo al agente | `.opencode/skills/polleras-proyecto/SKILL.md`, `.opencode/skills/polleras-gobernanza/SKILL.md`, `specs/*.md` | Cubierto |
| 11 | Integraciones y MCP (decisión de uso/no uso según necesidad) | Sin IA en runtime; correo (Resend/Mailjet) y Prisma/PostgreSQL como integraciones reales. Decisión MCP documentada en `docs/ai-development-log.md` | Cubierto (MCP no aplica al runtime) |
| 12 | Control de versiones con Git (ramas, commits identificables) | Ramas `main`/`feat/entrega-final-2026`/`respaldo/*`; commits `[Agente]` y `[Humano]` (`git log`) | Cubierto |
| 13 | Pull Requests y revisión de código | PRs #12, #16, #17 mergeados a `main` (historial en `git log`); plantillas en `.github/PULL_REQUEST_TEMPLATE.md` | Cubierto |
| 14 | Pruebas automatizadas (unitarias) y calidad | 15 archivos, 155 pruebas (`lib/__tests__/`, Vitest), `npm run lint`/`typecheck`/`test`/`build` en CI | Cubierto |
| 15 | CI/CD, seguridad y gobernanza del repositorio | `.github/workflows/ci.yml`, `scripts/scan-secrets.mjs`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `SUPPORT.md`, `CONTRIBUTING.md`, plantillas de issue | Cubierto |
| 16 | Despliegue, demo, feedback y mejora continua | `npm run build`/`start`, modo ejemplo sin BD, `docs/presentacion.md` + PDF/PPTX, `docs/capturas/`, `CHANGELOG.md`; feedback del ensayo pendiente (Issue #7) | Parcial (ensayo/demo pendiente) |

## Cobertura del ciclo sugerido por la guía

| Fase | Evidencia | Estado |
| --- | --- | --- |
| Idea / descubrimiento | `specs/outcome.md`, `README.md` | Cubierto |
| Requerimientos | `specs/business-rules.md`, `specs/acceptance-criteria.md` | Cubierto |
| Backlog | Issues GitHub, `docs/estado-entrega.md` | Cubierto |
| UX/UI | `app/`, `components/`, `docs/capturas/` | Cubierto |
| Arquitectura | `specs/architecture.md`, `docs/arquitectura.md` | Cubierto |
| Desarrollo | `app/`, `components/`, `lib/`, `src/prisma/` | Cubierto |
| Code review | PRs #12/#16/#17 mergeados; checklist de revisión en plantilla PR | Cubierto |
| Testing | 155 pruebas, 15 archivos, CI verde | Cubierto |
| Deployment | Build de producción y modo ejemplo; sin Dockerfile/Vercel productivo documentado | Parcial |
| Feedback y mejoras | `docs/ai-development-log.md`, `CHANGELOG.md`; falta registrar feedback del ensayo | Parcial |

## Conceptos transversales cumplidos (guía)

- **Multiagentes con rol definido:** sí (`AGENTS.md`, AI Development Log).
- **Persona como jefe/director:** sí (decisiones y validación humana registradas).
- **LLMs local/nube:** se usaron LLMs en modo agente (nube) para apoyo; no forman parte del runtime del producto.
- **MCP:** no requerido por el dominio; se documentó la decisión (no aplica al runtime).
- **Skills / Markdowns:** sí (`.opencode/skills/`, `specs/`, `AGENTS.md`).
- **Lenguaje:** TypeScript (estricto) + Next.js 16 / React 19.

## Brechas reales (para cerrar)

1. **P0:** ensayar demo de 4 min y registrar feedback (Issue #7).
2. **P1:** agregar guía de despliegue (Vercel/Docker) y `SITE_URL` de producción.
3. **P1:** registrar el feedback/mejoras del ensayo en `docs/ai-development-log.md`.
4. **Ajuste opcional:** si el profesor entrega los nombres oficiales de los 16 labs, renombrar la columna "Tema del laboratorio" sin cambiar evidencias.
