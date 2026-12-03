# Reglas de negocio

## Reservas

| Código | Regla |
| --- | --- |
| RN-01 | Toda solicitud nace en estado `PENDIENTE`. |
| RN-02 | Una fecha solo queda apartada cuando el equipo confirma el depósito. |
| RN-03 | La fecha de reserva debe tener al menos 3 días de anticipación. |
| RN-04 | No pueden existir dos reservas `CONFIRMADA` para la misma pollera y fecha. |
| RN-05 | Si dos personas solicitan la misma pollera y fecha, la primera confirmación gana y la segunda se marca `CANCELADA`. |
| RN-06 | Una reserva ya revisada no puede confirmarse dos veces. |
| RN-07 | El monto del depósito debe ser mayor que cero. |
| RN-08 | Los métodos de pago permitidos son `YAPPY` y `TRANSFERENCIA`. |
| RN-09 | Las modalidades permitidas son `POLLERA_SOLA` y `POLLERA_CON_PRENDAS`. |
| RN-10 | Al marcar una devolución se registra la fecha de hoy si no había una. |
| RN-11 | Una reserva ya devuelta no puede marcarse como devuelta otra vez. |
| RN-12 | Al cancelar una reserva se libera el bloqueo de la fecha. |

## Agenda

| Código | Regla |
| --- | --- |
| RN-20 | Las fechas de prueba, entrega y devolución usan formato `YYYY-MM-DD`. |
| RN-21 | Las notas y fechas vacías se guardan como nulas. |
| RN-22 | Toda corrección de datos se anota en las notas con fecha y hora de Panamá. |

## Catálogo

| Código | Regla |
| --- | --- |
| RN-30 | El alquiler muestra solo polleras. |
| RN-31 | La venta muestra solo prendas para vestir; excluye tembleques, joyero y zapatos. |
| RN-32 | Las líneas disponibles son `Damas`, `Niñas` y `Lujo`. |
| RN-33 | Si la prenda no declara línea, se deduce por el nombre o por el estilo. |
| RN-34 | Las medidas se toman del artículo o de la tabla por talla. |
| RN-35 | Los filtros de alquiler son color, talla, estilo y técnica. |
| RN-36 | Los filtros de venta son color, talla, estilo y categoría. |

## Correos y accesos

| Código | Regla |
| --- | --- |
| RN-40 | El enlace de confirmación del correo debe tener un token válido de 32 caracteres hexadecimales. |
| RN-41 | El token depende de la reserva y del tipo de correo (`RESERVA`, `CITA`, `DEVOLUCION`). |
| RN-42 | Si faltan credenciales de correo, el evento se registra sin enviar. |
| RN-43 | El área del equipo exige un código configurado en `CODIGO_EQUIPO`. |
| RN-44 | El código del equipo se compara mediante un hash, nunca en texto plano. |
| RN-45 | Sin base de datos configurada, la aplicación funciona en modo ejemplo con datos en memoria. |
