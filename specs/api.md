# API y puntos de entrada

La aplicación usa acciones de servidor de Next.js para los formularios y route handlers para los enlaces de confirmación por correo y las notificaciones del equipo.

## Acciones de servidor (`app/actions.ts`)

| Acción | Entrada | Efecto |
| --- | --- | --- |
| `solicitarReserva` | Datos de la clienta, pollera, fecha, modalidad, resumen del look y doble consentimiento. | Valida datos y teléfono/correo, crea una reserva `PENDIENTE` con el resumen del look en las notas, registra el consentimiento y envía el correo. |
| `entrarEquipo` | Código del equipo. | Abre la sesión del área del equipo (con límite de intentos por IP). |
| `salirEquipo` | Ninguna. | Cierra la sesión del equipo. |
| `confirmarDepositoForm` | Id, método y monto. | Confirma el depósito y aparta la fecha. |
| `guardarAgendaForm` | Id, fechas de prueba, entrega y devolución, notas. | Guarda la agenda. |
| `registrarAvisoForm` | Id. | Registra que se envió el aviso. |
| `cancelarReservaForm` | Id. | Cancela la reserva y libera la fecha. |
| `marcarDevueltaForm` | Id. | Marca la reserva como devuelta. |
| `reenviarCorreoForm` | Id. | Reenvía el correo de la reserva. |
| `nuevaReservaForm` | Datos de la reserva manual y consentimiento. | Crea una reserva desde el equipo con evidencia de consentimiento. |
| `editarSolicitudForm` | Datos corregidos de la solicitud. | Actualiza y anota la corrección. |

Todas las acciones revalidan las rutas afectadas (`/equipo`, `/hoy`, `/calendario`, `/`) y redirigen con un mensaje de resultado.

## Route handlers

### `GET /api/confirmar-reserva/[id]`

Ruta nueva para el botón del correo. Confirma la reserva, crea el bloqueo de la fecha y deja una notificación para el equipo.

Parámetros de ruta y consulta:

| Parámetro | Obligatorio | Descripción |
| --- | --- | --- |
| `id` (ruta) | Sí | Id de la reserva. |
| `tipo` | Sí | `RESERVA`, `CITA` o `DEVOLUCION`. |
| `token` | Sí | Token HMAC de 32 caracteres hexadecimales. |

Respuestas (página HTML):

| Código | Caso |
| --- | --- |
| `200` | Enlace válido: reserva confirmada, o ya estaba confirmada (sin duplicar). |
| `400` | Parámetros faltantes, tipo inválido o token alterado. |
| `409` | Reserva cancelada/devuelta, o la fecha ya está ocupada por otra reserva. |

El aviso por correo al equipo es un extra: si falla, la notificación ya quedó registrada y el panel la muestra igual.

### `GET /api/confirmar-correo`

Se conserva por compatibilidad con los correos ya enviados. Acepta `reserva`, `tipo` y `token` por consulta y delega en la misma lógica que `/api/confirmar-reserva/[id]`.

### `GET /api/notificaciones`

Devuelve los avisos del panel del equipo. Exige la cookie de sesión del área del equipo.

| Caso | Respuesta |
| --- | --- |
| Sin sesión válida | `401` con un mensaje de error. |
| Con sesión válida | `200` con `{ notificaciones, origen, actualizadoEn }`; `cache-control: no-store`. |

Devuelve como máximo las 30 notificaciones más recientes (el listado interno se limita entre 1 y 100). `origen` indica `real` (base de datos) o `ejemplo` (respaldo en memoria).

## Funciones de dominio (`lib/`)

| Módulo | Funciones principales |
| --- | --- |
| `lib/reservas.ts` | `crearReserva`, `listarReservas`, `obtenerReserva`, `confirmarDeposito`, `confirmarReservaPorCorreo`, `actualizarAgenda`, `actualizarSolicitud`, `cancelarReserva`, `marcarDevuelta`, `crearReservaManual`. |
| `lib/look.ts` | `precioBase`, `calcularLook`, `resumenLook`: precio y resumen del Look Builder. |
| `lib/favoritos.ts` | Lógica pura de "Mis polleras": `alternarFavorito`, `crearColeccion`, `agregarItemAColeccion`, `contarNoVistos`, `marcarColeccionVista`, normalización de datos. |
| `lib/notificaciones.ts` | `crearNotificacionConfirmacion`, `listarNotificaciones`. |
| `lib/confirmacion-correo.ts` | `procesarConfirmacion`: valida el token y responde la página del enlace. |
| `lib/consentimiento.ts` | `documentosAceptados`, `registrarConsentimiento`, `listarConsentimientos`. |
| `lib/correos.ts` | `tokenConfirmacionCorreo`, `tokenConfirmacionValido`, `enviarCorreoReserva`, `enviarCorreoCita`, `enviarCorreoDevolucion`, `enviarAvisoConfirmacion`. |
| `lib/catalogo.ts` | Datos de polleras y utilidades de color, línea y medidas. |
| `lib/ventas.ts` | Datos de prendas en venta. |
| `lib/fechas.ts` | Fechas de Panamá y anticipación mínima. |
| `lib/acceso.ts` | Código y sesión firmada del equipo. |

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `DATABASE_URL` | Conexión a PostgreSQL. Sin ella se usa el modo ejemplo. |
| `CODIGO_EQUIPO` | Clave del área del equipo y secreto de la sesión firmada. |
| `SECRETO_CONFIRMACION` | Secreto HMAC que firma los enlaces de confirmación del correo. Si falta, no se emite el botón de confirmación. |
| `CONTACTO_WHATSAPP` | Número de contacto del módulo de ventas. |
| `CORREO_PROVEEDOR` | `resend` o `mailjet`. |
| `RESEND_API_KEY` | Credencial de Resend. |
| `MAILJET_API_KEY` / `MAILJET_API_SECRET` | Credenciales de Mailjet. |
| `CORREO_REMITENTE` / `MAILJET_REMITENTE` | Remitente verificado. |
| `CORREO_EQUIPO` | Buzón que recibe copia de las notificaciones. |
| `SITE_URL` | URL pública para armar el enlace de confirmación. |

## Integración con IA

El proyecto usa MCP y habilidades (skills) para apoyar el desarrollo. Los detalles de qué agente hizo cada tarea se registran en `specs/ai-log.md` y `docs/ai-development-log.md`.
