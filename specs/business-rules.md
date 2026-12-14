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
| RN-13 | La solicitud pública exige nombre, teléfono válido y correo válido, y limita la longitud de los campos. |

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

## Look Builder

| Código | Regla |
| --- | --- |
| RN-50 | En modo `sola` el precio base es el precio de la pollera sola. |
| RN-51 | En modo `combo` el precio base es el precio de la pollera con prendas y tembleques. |
| RN-52 | En modo `combo`, camisa, enagua y tembleques se muestran como incluidos (precio `0`) y no se vuelven a cobrar. |
| RN-53 | Los accesorios adicionales (joyero, zapatillas, velo y maquillaje) se suman siempre al total. |
| RN-54 | Los accesorios desconocidos se ignoran: el servidor no confía en precios enviados desde el navegador. |
| RN-55 | El resumen del look se guarda en las notas de la reserva con el prefijo `Look:` y un máximo de 400 caracteres. |

## Mis polleras (favoritos)

| Código | Regla |
| --- | --- |
| RN-60 | "Mis polleras" vive en el navegador (`localStorage`, clave `polleras:closet:v2`); no requiere cuenta. |
| RN-61 | Se permiten hasta 30 colecciones y 60 piezas por colección. |
| RN-62 | Los datos viejos o corruptos se normalizan sin romper la vista; la versión anterior se migra marcando lo existente como visto. |
| RN-63 | Una pieza recién agregada se marca como nueva; al revisar la lista se marca como vista y el aviso se apaga. |
| RN-64 | Una misma pieza guardada en dos colecciones cuenta una sola vez en el aviso general, pero cada colección conserva su indicador. |

## Notificaciones del equipo

| Código | Regla |
| --- | --- |
| RN-70 | Confirmar una reserva desde el enlace del correo crea una notificación para el equipo. |
| RN-71 | La notificación se guarda en la base de datos; si no hay base o falla, queda en memoria como respaldo. |
| RN-72 | El panel lista como máximo las 30 notificaciones más recientes, primero las nuevas. |
| RN-73 | Las notificaciones solo se consultan con la sesión válida del área del equipo. |

## Correos y accesos

| Código | Regla |
| --- | --- |
| RN-40 | El enlace de confirmación del correo debe tener un token válido de 32 caracteres hexadecimales. |
| RN-41 | El token depende de la reserva y del tipo de correo (`RESERVA`, `CITA`, `DEVOLUCION`). |
| RN-42 | Si faltan credenciales de correo, el evento se registra sin enviar. |
| RN-43 | El área del equipo exige un código configurado en `CODIGO_EQUIPO`. |
| RN-44 | El código del equipo se compara en tiempo constante, nunca en texto plano dentro de la base. |
| RN-45 | Sin base de datos configurada, la aplicación funciona en modo ejemplo con datos en memoria. |
| RN-46 | Los enlaces de confirmación se firman con `SECRETO_CONFIRMACION`; si falta, el botón de confirmación no se emite. |
| RN-47 | El enlace de confirmación es idempotente: repetir el clic no duplica el bloqueo ni la notificación. |
| RN-48 | El enlace válido confirma la reserva y registra la marca `confirmacionCorreoEn`, separada del depósito. |
| RN-49 | Si la fecha ya está ocupada por otra reserva confirmada, la confirmación por enlace se rechaza y no cambia el estado. |

## Consentimiento legal

| Código | Regla |
| --- | --- |
| RN-80 | La solicitud exige aceptar por separado Términos y Privacidad. |
| RN-81 | Cada aceptación se registra con fecha, IP, navegador, versión y hash del documento. |
| RN-82 | La evidencia se agrupa por `grupoId` y se enlaza de forma lógica a la reserva. |
