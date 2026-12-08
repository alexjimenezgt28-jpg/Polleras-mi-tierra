# Arquitectura del proyecto

## Resumen

La aplicación es una web monolítica modular construida con Next.js 16 (App Router), React 19 y TypeScript. La lógica de negocio vive en `lib/`, la interfaz en `app/` y `components/`, y la persistencia en PostgreSQL mediante Prisma 8. El envío de correos se delega a Resend o Mailjet.

Los diagramas de alto nivel, original y final, están en `docs/arquitectura.md`.

## Capas

| Capa | Ubicación | Responsabilidad |
| --- | --- | --- |
| Presentación | `app/`, `components/` | Páginas, formularios y experiencia de usuario. |
| Acciones de servidor | `app/actions.ts` | Recibir formularios, validar y llamar a la lógica de negocio. |
| Dominio | `lib/` | Reglas de reservas, catálogo, fechas, accesos, correos y reseñas. |
| Persistencia | `src/prisma/` | Contrato de datos y cliente tipado. |
| Integraciones | `lib/correos.ts` | Envío de correos con Resend o Mailjet. |
| API | `app/api/confirmar-correo/` | Enlace firmado de confirmación de correo. |

## Rutas principales

| Ruta | Propósito |
| --- | --- |
| `/` | Portada y selector de módulos. |
| `/catalogo` | Índice general de alquiler y venta. |
| `/alquiler` | Catálogo de polleras en alquiler. |
| `/ventas` | Catálogo de prendas en venta. |
| `/preguntas` | Proceso de solicitud y preguntas frecuentes. |
| `/redes-sociales` | Accesos a Instagram y WhatsApp. |
| `/equipo` | Panel protegido del equipo. |
| `/hoy` | Agenda del día. |
| `/calendario` | Calendario de pruebas, entregas y devoluciones. |
| `/api/confirmar-correo` | Confirmación de recepción del correo. |

## Decisiones de arquitectura

1. **Monolito modular.** Un solo despliegue con módulos separados reduce complejidad para un equipo pequeño y facilita la entrega académica.
2. **Lógica fuera de la interfaz.** Las reglas críticas viven en `lib/`, lo que permite probarlas sin levantar la interfaz.
3. **Dos modos de datos.** Con `DATABASE_URL` real se usa PostgreSQL; sin ella, la app trabaja en modo ejemplo con datos en memoria para demostraciones.
4. **Confirmación explícita del depósito.** La reserva no aparta la fecha hasta que el equipo confirma el pago. Esto evita bloqueos falsos.
5. **Bloqueo único por pollera y fecha.** La tabla `BloqueoPollera` tiene una restricción única que impide dos confirmaciones simultáneas.
6. **Enlaces firmados.** El correo de confirmación usa un token HMAC para evitar que se manipule la reserva o el tipo de aviso.
7. **Proveedor de correo intercambiable.** Resend y Mailjet se seleccionan con variable de entorno.

## Modelo de datos

El contrato está en `src/prisma/contract.prisma` y contiene:

- `Usuario`
- `Pollera`
- `Accesorio`
- `PolleraAccesorio`
- `Reserva`
- `BloqueoPollera`
- `CorreoEnvio`

## Calidad

- ESLint y comprobación de tipos en cada cambio.
- Pruebas unitarias con Vitest sobre la lógica de negocio.
- Integración continua en GitHub Actions (`.github/workflows/ci.yml`).
