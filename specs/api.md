# API y flujos — Polleras de Mi Tierra

## Endpoints implementados
### `POST /api/confirmar-correo`
- Confirma el correo de una reserva o solicitud.
- Valida token/firma y actualiza estado.
- Devuelve resultado de confirmación.

### `/api/confirmar-reserva/[id]`
- Confirma el depósito de una reserva específica.
- Cambia estado de la reserva a confirmada.
- Bloquea la pollera para la fecha (evita doble reserva).
- Registra la acción del equipo.

### `GET /api/notificaciones`
- Lista notificaciones para el panel `/equipo`.
- Alimenta la pestaña de notificaciones.

## Server Actions / Prisma
- Creación de solicitudes de reserva desde la ficha o catálogo.
- Confirmación de depósito desde `/equipo`.
- Consultas de catálogo de alquiler y ventas.
- Consulta de disponibilidad por fecha.

## Modelo de consentimiento
Tabla `consentimientos`:
- `id`
- `reservaId` (relación con reserva)
- `aceptado` (boolean)
- `fecha` (timestamp)
- `versionTexto` o referencia al texto aceptado
- datos mínimos de trazabilidad

Regla: no se registra una solicitud sin consentimiento aceptado.

## Autenticación del equipo
- Acceso a `/equipo` mediante código de equipo.
- Sesión firmada (`SECRETO_CONFIRMACION` / secreto de sesión).
- No se exponen credenciales en el cliente.
- Rate limit en acceso de equipo.

## Correos
- Proveedor: Resend o Mailjet según configuración.
- Variables: `RESEND_API_KEY`, `CORREO_REMITENTE`, `CORREO_EQUIPO`.
- Registro en `correos_enviados`.

## Datos y entorno
- `DATABASE_URL`: PostgreSQL 15+.
- `CODIGO_EQUIPO`: acceso al panel.
- `SECRETO_CONFIRMACION`: firma de enlaces/sesiones.
- `SITE_URL`: URL pública para enlaces.
