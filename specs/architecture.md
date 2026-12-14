# Arquitectura del proyecto

## Resumen

La aplicación es una web monolítica modular construida con Next.js 16 (App Router), React 19 y TypeScript. La lógica de negocio vive en `lib/`, la interfaz en `app/` y `components/`, y la persistencia en PostgreSQL mediante Prisma 8. El envío de correos se delega a Resend o Mailjet. El estado de "Mis polleras" (favoritos y colecciones) vive en el navegador con `localStorage`, sin cuentas de usuario.

Los diagramas de alto nivel, original y final, están en `docs/arquitectura.md`.

## Capas

| Capa | Ubicación | Responsabilidad |
| --- | --- | --- |
| Presentación | `app/`, `components/` | Páginas, formularios, animaciones y experiencia de usuario. |
| Estado del cliente | `components/useCloset.ts`, `lib/favoritos.ts` | Favoritos y colecciones en `localStorage`, sincronizados entre componentes de la misma página. |
| Acciones de servidor | `app/actions.ts` | Recibir formularios, validar, registrar consentimiento y llamar a la lógica de negocio. |
| Dominio | `lib/` | Reglas de reservas, catálogo, Look Builder, fechas, accesos, correos, favoritos y notificaciones. |
| Persistencia | `src/prisma/` | Contrato de datos y cliente tipado. |
| Integraciones | `lib/correos.ts`, `lib/notificaciones.ts` | Envío de correos (Resend/Mailjet) y avisos internos del equipo. |
| API | `app/api/` | Enlaces firmados de confirmación y notificaciones del panel. |

## Rutas principales

| Ruta | Propósito |
| --- | --- |
| `/` | Portada y selector de módulos. |
| `/catalogo` | Índice general de alquiler, venta y Look Builder. |
| `/alquiler` | Catálogo de polleras en alquiler. |
| `/ventas` | Catálogo de prendas en venta. |
| `/look` | Look Builder: pollera sola o con prendas y tembleques, más accesorios, con total en tiempo real. |
| `/mi-closet` | "Mis polleras": colecciones y favoritos guardados en el navegador. |
| `/preguntas` | Proceso de solicitud y preguntas frecuentes. |
| `/redes-sociales` | Accesos a Instagram y WhatsApp. |
| `/laboratorio` | Prototipo de laboratorio con disponibilidad y reportes. |
| `/terminos`, `/privacidad`, `/cookies`, `/reembolso` | Páginas legales y de cumplimiento. |
| `/equipo` | Panel protegido del equipo (reservas, notificaciones, clientas y reportes). |
| `/hoy` | Agenda del día. |
| `/calendario` | Calendario de pruebas, entregas y devoluciones. |
| `/api/confirmar-reserva/[id]` | Confirmación de la reserva desde el enlace firmado del correo. |
| `/api/confirmar-correo` | Compatibilidad con los enlaces de correo antiguos. |
| `/api/notificaciones` | Notificaciones del equipo (requiere sesión de `/equipo`). |

## Decisiones de arquitectura

1. **Monolito modular.** Un solo despliegue con módulos separados reduce complejidad para un equipo pequeño y facilita la entrega académica.
2. **Lógica fuera de la interfaz.** Las reglas críticas viven en `lib/`, lo que permite probarlas sin levantar la interfaz.
3. **Dos modos de datos.** Con `DATABASE_URL` real se usa PostgreSQL; sin ella, la app trabaja en modo ejemplo con datos en memoria para demostraciones.
4. **Confirmación explícita del depósito.** La reserva no aparta la fecha hasta que el equipo confirma el pago. Esto evita bloqueos falsos.
5. **Bloqueo único por pollera y fecha.** La tabla `BloqueoPollera` tiene una restricción única que impide dos confirmaciones simultáneas.
6. **Enlaces firmados.** El correo de confirmación usa un token HMAC (`SECRETO_CONFIRMACION`) para evitar que se manipule la reserva o el tipo de aviso.
7. **Proveedor de correo intercambiable.** Resend y Mailjet se seleccionan con variable de entorno.
8. **Precio del look calculado en el servidor.** `lib/look.ts` decide la base (sola o combo), qué accesorios están incluidos y qué adicionales se cobran; la interfaz usa la misma función para que el total mostrado coincida con el que se guarda.
9. **Favoritos sin cuenta.** "Mis polleras" usa `localStorage` (clave `polleras:closet:v2`) y `useSyncExternalStore` como fuente única; los datos de versiones anteriores se normalizan para no romper la vista.
10. **Notificaciones con respaldo en memoria.** La confirmación por correo crea una notificación en la base; si la base falla o no está configurada, queda en memoria para que el panel del equipo no pierda el aviso.
11. **Confirmación idempotente por enlace.** El botón del correo confirma la reserva, crea el bloqueo único y la notificación una sola vez; repetir el clic responde de forma segura sin duplicar datos ni avisos.

## Modelo de datos

El contrato está en `src/prisma/contract.prisma` y contiene:

- `Usuario`
- `Pollera`
- `Accesorio`
- `PolleraAccesorio`
- `Reserva` (incluye `confirmacionCorreoEn`, independiente del depósito)
- `BloqueoPollera`
- `CorreoEnvio`
- `Notificacion`
- `Consentimiento`

## Calidad

- ESLint y comprobación de tipos en cada cambio.
- Pruebas unitarias con Vitest sobre la lógica de negocio (155 pruebas en 15 archivos).
- Integración continua en GitHub Actions (`.github/workflows/ci.yml`).
