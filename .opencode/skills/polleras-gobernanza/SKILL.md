---
name: polleras-gobernanza
description: Gobierno del repositorio Polleras de Mi Tierra bajo el estándar de Microsoft (microsoft/repo-templates). Úsala al crear, revisar o completar LICENSE, README, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, SUPPORT, plantillas de Issues/Pull Requests, CI de GitHub Actions, o al decidir licencia, canales de seguridad y datos pendientes de la clienta. Incluye checklist de archivos obligatorios, contenido mínimo, reglas de placeholders y quality gates.
---

# Gobernanza del repositorio — Polleras de Mi Tierra

Aplica el estándar de gobernanza de **Microsoft** (`microsoft/repo-templates`) a un proyecto real de alquiler de polleras típicas panameñas. El objetivo no es solo cumplir una rúbrica: el repositorio debe ser seguro, mantenible y colaborable.

## Cuándo usar esta skill

- Al crear o revisar archivos de gobernanza en la raíz y en `.github/`.
- Al definir licencia, canales de seguridad, soporte o código de conducta.
- Al preparar plantillas de Issues/Pull Requests o CI.
- Al decidir qué datos faltan de la clienta real.

No la uses para cambios de producto (páginas, reservas, catálogo); para eso está `polleras-proyecto`.

## Fuentes de verdad

1. `AGENTS.md`: reglas profesionales del proyecto.
2. Esta skill: estándar de gobernanza.
3. `.opencode/skills/polleras-proyecto/SKILL.md`: flujo de producto, puertos y gates.
4. `docs/pendientes-cliente.md`: datos que solo puede dar la clienta.
5. `docs/decisions.md`: ADR de las decisiones tomadas.
6. `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE`: reglas publicadas.

Si hay conflicto, manda `AGENTS.md` y luego esta skill.

## Archivos obligatorios (estándar Microsoft)

| Archivo | Propósito | Contenido mínimo |
| --- | --- | --- |
| `LICENSE` | Licencia del proyecto | Texto MIT completo con copyright. |
| `README.md` | Carta de presentación | Qué es, estado actual, stack, arranque y enlaces a contribución y conducta. |
| `CONTRIBUTING.md` | Cómo colaborar | Reportar error, sugerir mejora, flujo de PR, convenciones, seguridad, CLA. |
| `CODE_OF_CONDUCT.md` | Convivencia | Respeto e inclusión, alcance, cómo reportar y consecuencias. Basado en Microsoft Open Source / TODO Group. |
| `SECURITY.md` | Vulnerabilidades | Versiones soportadas, canal privado, tiempos de respuesta, alcance. Prohíbe Issues públicos. |
| `SUPPORT.md` | Ayuda | Dónde pedir ayuda: Issues, correo o canales del negocio. |
| `.github/ISSUE_TEMPLATE/bug_report.md` | Reporte de error | Contexto, pasos, esperado/real, entorno, evidencia. |
| `.github/ISSUE_TEMPLATE/feature_request.md` | Mejora | Problema, propuesta, alternativas, impacto. |
| `.github/PULL_REQUEST_TEMPLATE.md` | PR | Qué, por qué, cómo se probó, checklist de gates y seguridad. |
| `.github/workflows/ci.yml` | CI | `npm ci`, lint, typecheck, test y build en push/PR. |
| `docs/decisions.md` | ADR | Justificación de las decisiones de gobernanza. |

## Estado actual (2026-12-07)

| Archivo | Estado |
| --- | --- |
| `LICENSE` | Creado (MIT). |
| `CONTRIBUTING.md` | Creado y ampliado con Issues, PR, convenciones y CLA. |
| `SECURITY.md` | Creado; correo de seguridad **provisional**. |
| `CODE_OF_CONDUCT.md` | Pendiente. |
| `SUPPORT.md` | Pendiente. |
| `.github/ISSUE_TEMPLATE/*` | Pendiente. |
| `.github/PULL_REQUEST_TEMPLATE.md` | Pendiente. |
| `.github/workflows/ci.yml` | Existe; revisar que corra gates. |
| `README.md` | Existe; falta enlazar conducta y soporte. |
| `docs/decisions.md` | Creado. |
| `docs/pendientes-cliente.md` | Creado. |

## Reglas obligatorias

1. **Adaptar, no copiar:** el texto de Microsoft es la base, pero el contenido debe hablar de polleras, reservas, depósitos, clientas y Panamá.
2. **Idioma:** documentación en español claro. Nombres de archivo y comandos en estándar.
3. **No inventar datos de la clienta:** razón social, RUC, correos, firmas de imagen y credenciales se registran en `docs/pendientes-cliente.md` con prioridad 🔴/🟠/🟡.
4. **Marcadores explícitos:** un dato faltante se marca como `pendiente-...` o `PROVISIONAL`, nunca se rellena con valores falsos.
5. **Seguridad:** nunca abrir un Issue público para vulnerabilidades; usar `SECURITY.md` y GitHub Advisories.
6. **Licencia:** MIT. Enviar un PR constituye aceptación de la licencia (CLA implícita).
7. **CI:** debe ejecutar `npm run lint`, `npm run typecheck`, `npm test` y `npm run build`; usar variables de entorno de ejemplo, sin secretos.
8. **Trazabilidad:** cada cambio de gobernanza se registra en `docs/decisions.md`, `CHANGELOG.md` y `docs/ai-development-log.md`.
9. **No commitear sin pedido explícito** del usuario.
10. **No romper el producto:** los archivos de gobernanza no cambian la lógica de reservas, pagos ni consentimiento.

## Flujo para implementar o completar un archivo

1. Revisar si el archivo existe y leer su contenido actual.
2. Contrastarlo con la tabla de contenido mínimo.
3. Adaptar el texto al negocio y al estado real del proyecto.
4. Verificar enlaces relativos (`CONTRIBUTING.md`, `SECURITY.md`, `LICENSE`, `CODE_OF_CONDUCT.md`, `SUPPORT.md`).
5. Confirmar que no se introdujeron datos inventados ni secretos.
6. Registrar el cambio en las bitácoras.
7. Ejecutar los quality gates si se tocó código o configuración; para documentación pura, al menos revisar enlaces y ortografía.

## Checklist de cierre de gobernanza

- [ ] `LICENSE` con MIT y titular correcto.
- [ ] `README.md` con descripción, estado, arranque y enlaces a contribución y conducta.
- [ ] `CONTRIBUTING.md` con Issues, mejoras, PR, convenciones, seguridad y CLA.
- [ ] `CODE_OF_CONDUCT.md` basado en Microsoft/TODO Group y con canal de reporte.
- [ ] `SECURITY.md` sin Issues públicos, con versiones y tiempos de respuesta.
- [ ] `SUPPORT.md` con canales reales (Issues, correo, WhatsApp del negocio).
- [ ] Plantillas de Issue y PR en `.github/`.
- [ ] CI en `.github/workflows/ci.yml` con lint, typecheck, test y build.
- [ ] `docs/decisions.md` actualizado.
- [ ] `docs/pendientes-cliente.md` sin bloqueantes 🔴 antes de publicar.
- [ ] `CHANGELOG.md` y `docs/ai-development-log.md` actualizados.

## Recordatorio de seguridad

El correo `seguridad@pollerasdemitierra.com` es un **marcador provisional**. No lo presentes como canal activo hasta que la clienta confirme o cree el buzón. Mientras tanto, el canal válido es el reporte privado de GitHub.
