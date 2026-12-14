# Polleras de Mi Tierra

Solución digital integral para la gestión de inventario y alquiler de indumentaria típica panameña. Centraliza la disponibilidad de polleras, las solicitudes de clientes y la agenda de pruebas, entregas y devoluciones.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- PostgreSQL 15+ con Prisma 8 (`@prisma/orm-postgres`)

## Puesta en marcha

```bash
npm install
cp .env.example .env
```

En `.env` define:

- `DATABASE_URL`: cadena de conexión a PostgreSQL 15 o superior.
- `CODIGO_EQUIPO`: clave para entrar a `/equipo`. Sin ella, el área del equipo permanece cerrada.
- `SECRETO_CONFIRMACION`: secreto HMAC que firma los enlaces del correo. Si falta, el correo se envía sin el botón de confirmación.
- `CONTACTO_WHATSAPP`: número opcional para las consultas del módulo de ventas. Déjalo con el valor `507XXXXXXXX` para ocultar los botones de contacto.
- `CORREO_PROVEEDOR`: `resend` o `mailjet`. Por defecto usa Resend.
- `RESEND_API_KEY`: clave de [Resend](https://resend.com). Se usa cuando `CORREO_PROVEEDOR=resend`.
- `CORREO_REMITENTE`: remitente verificado en Resend, por ejemplo `"Polleras de Mi Tierra <hola@tudominio.com>"`.
- `MAILJET_API_KEY` y `MAILJET_API_SECRET`: credenciales de [Mailjet](https://app.mailjet.com/). Se usan cuando `CORREO_PROVEEDOR=mailjet`.
- `MAILJET_REMITENTE`: correo verificado en Mailjet como remitente, por ejemplo `alex@correo.com`.
- `CORREO_EQUIPO`: buzón que recibe la copia de cada notificación.
- `SITE_URL`: dirección pública de la app para armar el enlace de confirmación del correo. En local usa `http://localhost:3000`; al publicar, cambia por la URL real.

Mailjet Free permite verificar una dirección de correo sin comprar dominio: en **Account Settings > Senders & Domains > Add a sender address** y confirmar el enlace. Sirve para pruebas; su límite es de 200 correos por día y 6,000 por mes.

Crear las tablas y arrancar:

```bash
npx prisma db init
npm run dev
```

Abre `http://localhost:3000`. Si `DATABASE_URL` está vacía o es el valor de ejemplo, la app funciona en **modo ejemplo**: catálogo y reservas en memoria, que se reinician al detener el servidor.

## Módulos

El inicio funciona como selector: cada apartado se abre solo al tocar su propio botón. No hay secciones apiladas en una sola página.

- **Catálogo** (`/catalogo`): índice general con accesos separados a alquiler y ventas.
- **Preguntas y proceso** (`/preguntas`): los tres pasos de la solicitud y las preguntas frecuentes en una sola página. `/como-funciona` redirige aquí.
- **Redes sociales** (`/redes-sociales`): accesos a Instagram y WhatsApp, publicaciones reales e ideas de contenido.
- **Alquiler** (`/alquiler`): módulo exclusivo de polleras. Fichas, precios (sola / con prendas y tembleques), disponibilidad por fecha y filtros por color, talla, estilo regional y técnica de confección, con contador de registros.
- **Look Builder** (`/look`): combina una pollera con prendas, tembleques y accesorios. El total se actualiza en tiempo real y la solicitud llega al equipo con el detalle del look en las notas. Se abre desde el módulo de alquiler.
- **Ventas** (`/ventas`): módulo exclusivo de prendas para vestir (camisas, faldas, enaguas, rebozos, vestidos y polleras). No incluye accesorios como tembleques, joyero ni zapatos. Filtros por color, talla, estilo regional y categoría, con consulta opcional por WhatsApp.
- **Solicitudes**: el cliente envía nombre, teléfono, correo y modalidad; la fecha queda pendiente hasta que se confirme el depósito.
- **Correos**: al solicitar, guardar agenda o marcar una devolución se notifica a la clienta y al equipo con el proveedor configurado. El correo de la clienta incluye un aviso para revisar Spam y un botón de confirmación; al tocarlo se envía un aviso al remitente y al equipo indicando que el correo de reserva ya le llegó a la usuaria, y se muestra: "El equipo de trabajo de Polleras de Mi Tierra confirma que su reserva fue hecha de forma exitosa. Agradecemos su confianza." El panel de equipo muestra el estado y permite reenviar. Si faltan credenciales o remitente, los eventos se registran igual sin enviar correos.
- **Área del equipo** (`/equipo`): acceso con clave y pestañas de Reservas, Recordatorios, Clientas y Reportes. Incluye búsqueda y filtros, reservas por teléfono, confirmación de depósito, devoluciones y cierre de solicitudes. Las solicitudes se agrupan en una sección desplegable, igual que la reserva por teléfono. Los recordatorios avisan por WhatsApp o correo; el historial de clientas muestra la ficha cerrada solo con nombre y cantidad de reservas; los reportes resumen ingresos, polleras más pedidas, reservas por mes y ocupación.
- **Panel de hoy** (`/hoy`): pruebas, entregas y devoluciones del día en hora de Panamá, con opción de imprimir.
- **Calendario** (`/calendario`): fechas y horas de prueba, entrega y devolución, notas y mensajes listos para WhatsApp.

## Scripts

| Script | Uso |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run lint` | ESLint |
| `npm run typecheck` | Comprobación de tipos |
| `npm test` | Pruebas unitarias con Vitest (una sola pasada) |
| `npm run test:watch` | Pruebas en modo vigilancia |
| `npm run test:coverage` | Pruebas con reporte de cobertura en `coverage/` |
| `npm run build` | Build de producción (antes emite el contrato de Prisma) |
| `npm start` | Servidor de producción |
| `npm run contract:emit` | Regenera `contract.json` y `contract.d.ts` tras editar `src/prisma/contract.prisma` |
| `npm run check:secrets` | Escanea los archivos versionados en busca de secretos y bloquea un `.env` filtrado |

El contrato de datos vive en `src/prisma/contract.prisma`; los archivos generados deben commitearse junto con él. Si ya tenías una base de datos creada, agrega las columnas `tecnica` y `estilo` a `polleras`, las columnas `clienteCorreo` y `correoEnviadoEn` a `reservas`, y crea la tabla `correos_enviados` antes de usar las notificaciones.

## Pruebas

```bash
npm test
npm run test:watch
npm run test:coverage
```

Las pruebas viven en `lib/__tests__/` y cubren reglas de reserva, precios del Look Builder, bloqueos de fecha, acceso del equipo y consentimiento. No requieren base de datos: usan el modo ejemplo. Antes de un PR deben pasar también `npm run lint`, `npm run typecheck` y `npm run build`; el detalle está en [CONTRIBUTING.md](CONTRIBUTING.md).

## Documentación

- [Guía de contribución](CONTRIBUTING.md): entorno, flujo Git, quality gates y Prisma 8.
- [Código de Conducta](CODE_OF_CONDUCT.md): normas de convivencia y reporte de conducta.
- [Soporte](SUPPORT.md): dónde pedir ayuda y cómo reportar problemas.
- [Seguridad](SECURITY.md): reporte privado de vulnerabilidades.
- [Specs del proyecto](specs/outcome.md): alcance, arquitectura, reglas de negocio, API y criterios de aceptación.
- [Diagramas de arquitectura](docs/arquitectura.md): arquitectura y diagrama ER.
- [AI Development Log](docs/ai-development-log.md): cómo se trabajó con agentes de IA.
- [Estado de entrega](docs/estado-entrega.md): avance y brechas frente al Proyecto Final.
- [Temas aplicados](docs/temas-aplicados.md): conceptos del semestre y su evidencia.
- [Historial de cambios](CHANGELOG.md).
- [Licencia MIT](LICENSE).

## Datos de ejemplo

Las 21 polleras de ejemplo usan colores y técnicas documentadas por fuentes panameñas. El módulo de ventas parte de 13 prendas de ejemplo ubicadas en `lib/ventas.ts`:

- [Sicultura – Técnicas artesanales de la pollera de labor](https://sicultura.gob.pa/manifestaciones-culturales/tecnicas-artesanales-de-la-pollera-de)
- [Panamá Artesanal – Pollera de lujo o de gala santeña](https://panamaartesanal.com/pollera-de-lujo-o-de-gala-santena/)
- [Panamá América – La pollera panameña, joya de cultura, tradición y lujo](https://www.panamaamerica.com.pa/variedades/la-pollera-panamena-una-joya-de-cultura-tradicion-y-lujo-1146997)
