# API y puntos de entrada

La aplicación usa acciones de servidor de Next.js para los formularios y un route handler para el enlace de confirmación de correo.

## Acciones de servidor (`app/actions.ts`)

| Acción | Entrada | Efecto |
| --- | --- | --- |
| `solicitarReserva` | Datos de la clienta, pollera, fecha y modalidad. | Crea una reserva pendiente. |
| `entrarEquipo` | Código del equipo. | Abre la sesión del área del equipo. |
| `salirEquipo` | Ninguna. | Cierra la sesión del equipo. |
| `confirmarDepositoForm` | Id, método y monto. | Confirma el depósito y aparta la fecha. |
| `guardarAgendaForm` | Id, fechas de prueba, entrega y devolución, notas. | Guarda la agenda. |
| `registrarAvisoForm` | Id. | Registra que se envió el aviso. |
| `cancelarReservaForm` | Id. | Cancela la reserva y libera la fecha. |
| `marcarDevueltaForm` | Id. | Marca la reserva como devuelta. |
| `reenviarCorreoForm` | Id. | Reenvía el correo de la reserva. |
| `nuevaReservaForm` | Datos de la reserva manual. | Crea una reserva desde el equipo. |
| `editarSolicitudForm` | Datos corregidos de la solicitud. | Actualiza y anota la corrección. |

Todas las acciones revalidan las rutas afectadas (`/equipo`, `/hoy`, `/calendario`, `/`) y redirigen con un mensaje de resultado.

## Route handler

### `GET /api/confirmar-correo`

Parámetros de consulta:

| Parámetro | Obligatorio | Descripción |
| --- | --- | --- |
| `reserva` | Sí | Id de la reserva. |
| `tipo` | Sí | `RESERVA`, `CITA` o `DEVOLUCION`. |
| `token` | Sí | Token HMAC de 32 caracteres hexadecimales. |

Respuestas:

| Código | Caso |
| --- | --- |
| `200` | Enlace válido y aviso enviado al equipo. |
| `400` | Parámetros faltantes o token inválido. |
| `502` | El aviso no pudo enviarse. |

## Funciones de dominio (`lib/`)

| Módulo | Funciones principales |
| --- | --- |
| `lib/reservas.ts` | `crearReserva`, `listarReservas`, `obtenerReserva`, `confirmarDeposito`, `actualizarAgenda`, `actualizarSolicitud`, `cancelarReserva`, `marcarDevuelta`, `crearReservaManual`. |
| `lib/correos.ts` | `tokenConfirmacionCorreo`, `tokenConfirmacionValido`, `enviarCorreoReserva`, `enviarCorreoCita`, `enviarCorreoDevolucion`, `enviarAvisoConfirmacion`. |
| `lib/catalogo.ts` | Datos de polleras y utilidades de color, línea y medidas. |
| `lib/ventas.ts` | Datos de prendas en venta. |
| `lib/fechas.ts` | Fechas de Panamá y anticipación mínima. |
| `lib/acceso.ts` | Código y marca de acceso del equipo. |

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `DATABASE_URL` | Conexión a PostgreSQL. Sin ella se usa el modo ejemplo. |
| `CODIGO_EQUIPO` | Clave del área del equipo y secreto del token de correo. |
| `CONTACTO_WHATSAPP` | Número de contacto del módulo de ventas. |
| `CORREO_PROVEEDOR` | `resend` o `mailjet`. |
| `RESEND_API_KEY` | Credencial de Resend. |
| `MAILJET_API_KEY` / `MAILJET_API_SECRET` | Credenciales de Mailjet. |
| `CORREO_REMITENTE` / `MAILJET_REMITENTE` | Remitente verificado. |
| `CORREO_EQUIPO` | Buzón que recibe copia de las notificaciones. |
| `SITE_URL` | URL pública para armar el enlace de confirmación. |

## Integración con IA

El proyecto usa MCP y habilidades (skills) para apoyar el desarrollo. Los detalles de qué agente hizo cada tarea se registran en `specs/ai-log.md` y `docs/ai-development-log.md`.
