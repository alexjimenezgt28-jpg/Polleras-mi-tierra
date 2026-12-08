# Registro de decisiones (ADR)

Decisiones relevantes del proyecto, en formato corto: contexto, decisión y consecuencias. Se actualiza cuando una decisión cambia.

## ADR-001 · Adoptar la gobernanza de repositorios de Microsoft

- **Fecha:** 2026-12-07
- **Contexto:** el proyecto nació como entrega académica, pero se usa para un negocio real. Necesita reglas claras de licencia, contribución, seguridad y soporte.
- **Decisión:** regir el repositorio con el estándar de `microsoft/repo-templates`: `LICENSE`, `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `SUPPORT.md`, plantillas de Issues/Pull Requests y CI en GitHub Actions.
- **Consecuencias:** el proyecto deja de ser un prototipo informal. Toda contribución debe seguir `CONTRIBUTING.md` y pasar los quality gates. La skill `.opencode/skills/polleras-gobernanza/SKILL.md` formaliza el proceso.

## ADR-002 · Licencia MIT

- **Fecha:** 2026-12-07
- **Contexto:** se necesita una licencia permisiva, compatible con el estándar de Microsoft para código abierto.
- **Decisión:** usar la licencia MIT con copyright de Polleras de Mi Tierra (2026).
- **Consecuencias:** cualquiera puede usar, modificar y distribuir el software conservando el aviso de copyright. Las contribuciones se aceptan bajo la misma licencia (CLA implícita).

## ADR-003 · Política de seguridad con canal privado

- **Fecha:** 2026-12-07
- **Contexto:** un Issue público sobre una vulnerabilidad expone datos de clientas y del negocio.
- **Decisión:** usar GitHub Security Advisories como canal principal y un correo de seguridad como alternativa.
- **Consecuencias:** el correo `seguridad@pollerasdemitierra.com` queda **provisional** hasta que la clienta confirme o cree el buzón. Mientras tanto, el único canal válido es GitHub Advisories. Ver `docs/pendientes-cliente.md`.

## ADR-004 · CLA implícita en el Pull Request

- **Fecha:** 2026-12-07
- **Contexto:** Microsoft suele exigir un CLA firmado; el proyecto es pequeño y no tiene infraestructura legal para gestionarlo.
- **Decisión:** declarar en `CONTRIBUTING.md` que enviar un Pull Request constituye la aceptación de la licencia MIT y del aviso de copyright.
- **Consecuencias:** se reduce la fricción para colaborar. Si el proyecto crece o recibe contribuciones externas relevantes, se evaluará un CLA formal.

## ADR-005 · No inventar datos de la clienta

- **Fecha:** 2026-12-07
- **Contexto:** faltan razón social, RUC, correos oficiales, firmas de imagen y credenciales de proveedores.
- **Decisión:** usar marcadores explícitos y registrar cada pendiente en `docs/pendientes-cliente.md`, priorizado por bloqueante/importante/recomendable.
- **Consecuencias:** el sitio no se publica con datos falsos. Antes de salir a producción no debe quedar ningún pendiente bloqueante (🔴).

## ADR-006 · Skill formal de gobernanza

- **Fecha:** 2026-12-07
- **Contexto:** las reglas de gobernanza deben aplicarse de forma repetible por personas y agentes.
- **Decisión:** crear `.opencode/skills/polleras-gobernanza/SKILL.md` y enlazarla desde `AGENTS.md` y la skill del proyecto.
- **Consecuencias:** cualquier sesión que cree o revise archivos de gobernanza sigue el mismo checklist y las mismas reglas de placeholders.
