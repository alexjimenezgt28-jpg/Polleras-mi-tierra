# Presentación final (5 láminas, 4 minutos)

Láminas generadas: `docs/presentacion-final.pptx` y `docs/presentacion-final.pdf`. Capturas de respaldo en `docs/capturas/`.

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
- Solicitud en línea y confirmación de depósito.
- Agenda de prueba, entrega y devolución.
- Avisos por correo con enlace firmado.
- Imagen sugerida: captura del catálogo y del panel del equipo.

## Lámina 3. Arquitectura

- Mostrar el diagrama original y el final de `docs/arquitectura.md`.
- Explicar en una frase: interfaz, acciones, lógica de negocio y base de datos.
- Mencionar el modo ejemplo sin base de datos.
- Mencionar el enlace firmado del correo.

## Lámina 4. Entregables seleccionados y AI Development Log

Elegir cuatro elementos de la sección "Entregar":

1. Repositorio con branches y commits identificables.
2. Modelo de datos (`src/prisma/contract.prisma`).
3. Pruebas automatizadas (110 pruebas con Vitest).
4. AI Development Log (`docs/ai-development-log.md`).

Explicar en una frase qué hizo cada agente y cómo se verificó.

## Lámina 5. Resultados y aprendizajes

- Calidad: lint, tipos, pruebas y build en verde.
- Regla clave: la fecha se aparta solo al confirmar el depósito.
- Aprendizaje: la IA acelera, pero la persona define y valida las reglas.
- Cierre: preguntas del grupo y del profesor.

## Guion de la demo (75 segundos)

1. Abrir `/alquiler` y aplicar un filtro por color y talla (15 s).
2. Abrir una ficha y solicitar una reserva (20 s).
3. Entrar a `/equipo` y confirmar el depósito (25 s).
4. Mostrar que la fecha queda ocupada en el catálogo (15 s).

Consejos:

- Tener la app ya abierta y con datos de ejemplo cargados.
- No escribir datos largos en vivo; usar un nombre corto.
- Si falla la red, mostrar el respaldo en capturas.

## Preguntas probables y respuestas cortas

- **¿Qué evita las dobles reservas?** Un bloqueo único por pollera y fecha.
- **¿Cuándo se aparta la fecha?** Solo al confirmar el depósito.
- **¿Qué pasa sin base de datos?** La app funciona en modo ejemplo con datos en memoria.
- **¿Cómo se cuidó la calidad?** Con pruebas automatizadas y revisión en cada cambio.
- **¿Qué hizo la IA y qué la persona?** La persona definió reglas y aprobó; los agentes implementaron y probaron.
