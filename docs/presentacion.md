# Presentación final (5 láminas, 4 minutos)

Láminas generadas: `docs/presentacion-final.pptx` y `docs/presentacion-final.pdf`. Capturas de respaldo en `docs/capturas/`.

**Pendiente:** este guion ya refleja el estado actual, pero el PPTX y el PDF deben regenerarse para que coincidan (123 pruebas, Look Builder, legal y seguridad).

## Reparto del tiempo

| Parte | Tiempo |
| --- | --- |
| Problema y solución | 60 segundos |
| Arquitectura | 45 segundos |
| Entregables y AI Log | 45 segundos |
| Demo | 75 segundos |
| Cierre | 15 segundos |

## Lámina 1. Problema y propuesta

- Título: Polleras de Mi Tierra, gestión digital de alquiler y venta.
- Problema: dobles reservas, solicitudes dispersas y agenda sin control.
- Propuesta: una app que centraliza catálogo, solicitudes y agenda.
- Usuarios: clienta y equipo del taller.

## Lámina 2. La solución en acción

- Catálogo de alquiler y venta con filtros.
- Look Builder: pollera sola o con prendas y tembleques, accesorios y total en tiempo real.
- Solicitud en línea con consentimiento legal y confirmación de depósito.
- Agenda de prueba, entrega y devolución.
- Avisos por correo con enlace firmado.
- Cumplimiento: términos, privacidad, cookies y reembolso.
- Imagen sugerida: captura del catálogo, del Look Builder y del panel del equipo.

## Lámina 3. Arquitectura

- Mostrar el diagrama original y el final de `docs/arquitectura.md`.
- Explicar en una frase: interfaz, acciones, lógica de negocio y base de datos.
- Mencionar el modelo de datos (`src/prisma/contract.prisma`) y el diagrama ER.
- Mencionar el modo ejemplo sin base de datos.
- Mencionar el enlace firmado del correo y la seguridad: sesión del equipo, rate limit y cabeceras.

## Lámina 4. Entregables seleccionados y AI Development Log

Elegir cuatro elementos de la sección "Entregar":

1. Repositorio con branches y commits identificables.
2. Modelo de datos (`src/prisma/contract.prisma`).
3. Pruebas automatizadas (123 pruebas con Vitest).
4. AI Development Log (`docs/ai-development-log.md`).

Explicar en una frase qué hizo cada agente y cómo se verificó.

## Lámina 5. Resultados y aprendizajes

- Calidad: lint, tipos, 123 pruebas y build en verde.
- Regla clave: la fecha se aparta solo al confirmar el depósito.
- Aprendizaje: la IA acelera, pero la persona define y valida las reglas.
- Cierre: preguntas del grupo y del profesor.

## Guion de la demo (75 segundos)

1. Abrir `/catalogo?modulo=alquiler` y aplicar un filtro por color y talla (10 s).
2. Abrir `/look`, elegir pollera y modalidad sola o combo (20 s).
3. Solicitar la reserva marcando el consentimiento (15 s).
4. Entrar a `/equipo` y confirmar el depósito (20 s).
5. Mostrar que la fecha queda ocupada en el catálogo (10 s).

Consejos:

- Tener la app ya abierta y con datos de ejemplo cargados.
- Tener a mano el código de equipo configurado, sin mostrarlo en pantalla.
- No escribir datos largos en vivo; usar un nombre corto.
- Si falla la red, mostrar el respaldo en capturas.

## Preguntas probables y respuestas cortas

- **¿Qué evita las dobles reservas?** Un bloqueo único por pollera y fecha.
- **¿Cuándo se aparta la fecha?** Solo al confirmar el depósito.
- **¿Qué pasa sin base de datos?** La app funciona en modo ejemplo con datos en memoria.
- **¿Cómo se cuidó la calidad?** Con pruebas automatizadas y revisión en cada cambio.
- **¿Qué hizo la IA y qué la persona?** La persona definió reglas y aprobó; los agentes implementaron y probaron.
- **¿Cómo protegen los datos?** Consentimiento trazable, páginas legales, sesión firmada, rate limit y cabeceras. Los datos de la clienta están pendientes.
- **¿El depósito es reembolsable?** No; se informa en la política y se reconcilia contra el precio vigente.
- **¿Usaron MCP?** No en el runtime; la IA se usó en el desarrollo. Si se integra IA al producto, se evaluaría MCP.
- **¿Qué falta para cerrar?** Commit/push y revisión del PR, presentación actualizada, ensayo de demo y datos de la clienta.

## Antes de exponer

- [ ] Regenerar `docs/presentacion-final.pptx` y `docs/presentacion-final.pdf`.
- [ ] Verificar que sean 5 láminas y que el tiempo no supere 4 minutos.
- [ ] Ensayar la demo completa con datos de ejemplo.
- [ ] Tener las capturas de respaldo abiertas en otra pestaña.
- [ ] Probar el acceso a `/equipo` antes de la exposición.
