# Outcome del proyecto

## Pregunta guía

¿Cómo podemos utilizar IA con multiagentes para acelerar el ciclo completo de desarrollo de software sin sacrificar calidad?

## Situación o necesidad

Polleras de Mi Tierra es un taller que alquila y vende indumentaria típica panameña. La operación se lleva hoy con mensajes sueltos, hojas de cálculo y memoria del equipo. Eso provoca:

- Doble reserva de una misma pollera en la misma fecha.
- Solicitudes que se pierden entre WhatsApp, correo e Instagram.
- Falta de una agenda única de pruebas, entregas y devoluciones.
- Poca claridad sobre qué incluye cada alquiler y cuánto se debe depositar.

## Resultado esperado

Una aplicación web que centralice el catálogo, las solicitudes y la agenda, con reglas de negocio claras y avisos automáticos por correo, de modo que el equipo pueda atender más solicitudes sin duplicar trabajo ni cometer errores de disponibilidad.

## Usuarios

| Usuario | Necesidad principal |
| --- | --- |
| Clienta | Ver polleras disponibles, conocer precios y solicitar una fecha. |
| Dueña / encargada | Confirmar depósitos, organizar pruebas y entregas y cerrar solicitudes. |
| Equipo de apoyo | Consultar la agenda del día y registrar devoluciones. |

## Alcance incluido

- Catálogo de alquiler y de venta con filtros por color, talla, estilo y técnica o categoría.
- Solicitud de reserva en línea con validación de datos y anticipación mínima.
- Confirmación de depósito como único mecanismo que aparta la fecha.
- Agenda de prueba, entrega y devolución.
- Avisos por correo a la clienta y al equipo, con enlace de confirmación firmado.
- Área del equipo protegida por clave.
- Panel del día y calendario.
- Modo ejemplo cuando no hay base de datos configurada.

## Fuera de alcance

- Pago en línea dentro de la aplicación.
- Marketplace con varios talleres o anfitriones.
- Facturación electrónica.
- Aplicación móvil nativa.

## Indicadores de éxito

- Cero dobles reservas confirmadas para una misma pollera y fecha.
- Toda solicitud nace en estado pendiente y solo cambia con una acción registrada.
- Las rutas principales responden en desarrollo y el proyecto pasa lint, tipos y pruebas.
- La suite de pruebas automatizadas cubre las reglas de negocio críticas.

## Relación con el curso

El proyecto se construyó con un flujo de trabajo dirigido por una persona y apoyado por agentes de IA en distintas fases (análisis, implementación, pruebas y documentación). El detalle vive en `specs/ai-log.md` y `docs/ai-development-log.md`.
