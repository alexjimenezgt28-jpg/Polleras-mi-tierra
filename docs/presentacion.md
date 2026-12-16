# Presentaci?n final (5 l?minas, 4 minutos)

L?minas generadas: `docs/presentacion-final.pptx` y `docs/presentacion-final.pdf`. Capturas de respaldo en `docs/capturas/`.

**Nota:** PPTX/PDF regenerados para coincidir con el estado actual (155 pruebas, Look Builder, legal/seguridad, notificaciones).

## Reparto del tiempo

| Parte | Tiempo |
| --- | --- |
| Problema y soluci?n | 60 segundos |
| Arquitectura | 45 segundos |
| Entregables y AI Log | 45 segundos |
| Demo | 75 segundos |
| Cierre | 15 segundos |

## L?mina 1. Problema y propuesta

- T?tulo: Polleras de Mi Tierra, gesti?n digital de alquiler y venta.
- Problema: dobles reservas, solicitudes dispersas y agenda sin control.
- Propuesta: una app web que centraliza cat?logo, solicitudes y agenda.
- Usuarios: clienta y equipo del taller.

## L?mina 2. La soluci?n en acci?n

- Cat?logo de alquiler y venta con filtros.
- Look Builder: pollera sola o con prendas y tembleques, accesorios y total en tiempo real.
- Solicitud en l?nea con consentimiento legal y confirmaci?n de dep?sito.
- Agenda de prueba, entrega y devoluci?n.
- Avisos por correo con enlace firmado.
- Cumplimiento: t?rminos, privacidad, cookies y reembolso.
- Imagen sugerida: captura del cat?logo, del Look Builder y del panel del equipo.

## L?mina 3. Arquitectura

- Mostrar el diagrama original y el final de `docs/arquitectura.md`.
- Explicar en una frase: interfaz, acciones, l?gica de negocio y base de datos.
- Mencionar el modelo de datos (`src/prisma/contract.prisma`) y el diagrama ER.
- Mencionar el modo ejemplo sin base de datos.
- Mencionar el enlace firmado del correo y la seguridad: sesi?n del equipo, rate limit y cabeceras.

## L?mina 4. Entregables seleccionados y AI Development Log

Elegir cuatro elementos de la secci?n "Entregar":

1. Repositorio con branches y commits identificables.
2. Modelo de datos (`src/prisma/contract.prisma`).
3. Pruebas automatizadas (155 pruebas, 15 archivos, Vitest + CI).
4. AI Development Log (`docs/ai-development-log.md`).

Explicar en una frase qu? hizo cada agente y c?mo se verific? (persona dirige, agentes ejecutan).

## L?mina 5. Resultados y aprendizajes

- Calidad: lint, tipos, 155 pruebas, build y check:secrets en verde (CI).
- Regla clave: la fecha se aparta solo al confirmar el dep?sito.
- Aprendizaje: la IA acelera, pero la persona define y valida las reglas.
- Cierre: preguntas del grupo y del profesor.

## Guion de la demo (75 segundos)

1. Abrir `/catalogo?modulo=alquiler` y aplicar un filtro por color y talla (10 s).
2. Abrir `/look`, elegir pollera y modalidad sola o combo (20 s).
3. Solicitar la reserva marcando el consentimiento (15 s).
4. Entrar a `/equipo` y confirmar el dep?sito (20 s).
5. Mostrar que la fecha queda ocupada en el cat?logo (10 s).

Consejos:

- Tener la app ya abierta y con datos de ejemplo cargados.
- Tener a mano el c?digo de equipo configurado, sin mostrarlo en pantalla.
- No escribir datos largos en vivo; usar un nombre corto.
- Si falla la red, mostrar el respaldo en capturas.

## Preguntas probables y respuestas cortas

### Arquitectura
- **?C?mo est? organizada la arquitectura?** Interfaz (Next.js/React) ? acciones/API ? l?gica de negocio (`lib/`) ? datos (Prisma/PostgreSQL). Hay diagrama original y final + ER en `docs/arquitectura.md`.
- **?Qu? pasa sin base de datos?** Funciona en modo ejemplo con datos en memoria, ideal para demo sin exponer datos reales.

### Reglas de negocio
- **?Qu? evita las dobles reservas?** Un bloqueo ?nico por pollera y fecha; la fecha se aparta SOLO al confirmar el dep?sito.
- **?El dep?sito es reembolsable?** No; se informa en la pol?tica y se valida contra el precio vigente.
- **?Cu?ndo se aparta la fecha?** Solo al confirmar el dep?sito (regla central).

### Multiagentes / skills
- **?Qu? hizo la IA y qu? la persona?** La persona (jefe/director) defini? reglas, prioriz? y aprob?; agentes con roles (an?lisis, backend, frontend, pruebas, docs) implementaron y documentaron.
- **?Usaron skills/MCP?** S? skills/markdowns (`.opencode/skills/`, `specs/`, `AGENTS.md`) para guiar al agente. MCP no se us? en el runtime del producto; si se integra IA al producto se evaluar?a.

### Pruebas
- **?C?mo se cuid? la calidad?** 155 pruebas (15 archivos, Vitest) + CI con lint, typecheck, test, build y check:secrets; adem?s code review en PRs.

### Seguridad
- **?C?mo protegen los datos?** Consentimiento trazable, p?ginas legales (Ley 81/2019), sesi?n firmada del equipo, rate limit, cabeceras y validaci?n; secretos fuera del repo (check:secrets). Datos reales de la clienta pendientes de confirmaci?n.

## Antes de exponer

- [x] Regenerar `docs/presentacion-final.pptx` y `docs/presentacion-final.pdf`.
- [ ] Verificar que sean 5 l?minas y que el tiempo no supere 4 minutos.
- [ ] Ensayar la demo completa con datos de ejemplo.
- [ ] Tener las capturas de respaldo abiertas en otra pesta?a.
- [ ] Probar el acceso a `/equipo` antes de la exposici?n.
