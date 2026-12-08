# Pendientes que dependen de la clienta

Este documento reúne los datos, decisiones y autorizaciones que **solo puede entregar la clienta real**. Mientras no estén, se usan marcadores en el código y no se publica el sitio.

> **Regla:** no sustituir estos pendientes por datos inventados. Si un dato falta, dejarlo marcado y registrar el avance aquí.

**Última actualización:** 2026-12-07

## Prioridad

- 🔴 **Bloqueante:** impide publicar o cobrar con seguridad.
- 🟠 **Importante:** necesario antes de operar con clientas reales.
- 🟡 **Recomendable:** mejora la calidad o reduce riesgo legal.

## Lista de pendientes

| # | Pendiente | Dónde se usa | Qué debe entregar o decidir la clienta | Prioridad | Estado |
| --- | --- | --- | --- | --- | --- |
| 1 | Razón social y RUC | `lib/legal-contenido.ts` → `DATOS_RESPONSABLE` | Nombre legal del negocio y RUC | 🔴 | Pendiente |
| 2 | Correo oficial de privacidad | `lib/legal-contenido.ts` → `correoOficial` (hoy `"pendiente-de-correo-oficial"`) | Correo del dominio o buzón para derechos de datos (Ley 81 de 2019) | 🔴 | Pendiente |
| 3 | Domicilio fiscal y teléfono legal | Textos de Términos y Privacidad | Dirección y teléfono de atención | 🟠 | Pendiente |
| 4 | Correo de seguridad | `SECURITY.md` (hoy `seguridad@pollerasdemitierra.com`) | Confirmar o crear el buzón; si no existe, usar solo GitHub Advisories | 🟠 | **Provisional** |
| 5 | Cesión de derechos de imagen | `docs/seguridad-legal/derechos-de-imagen.md` y fotos del catálogo | Firmas de las personas retratadas | 🔴 | Pendiente |
| 6 | Fotos definitivas y autorización de menores | Catálogo (`polleras.imagenUrl`) | Fotos finales y permisos si aparece un menor | 🟠 | Pendiente |
| 7 | Remitente verificado y `SITE_URL` | `.env`, `lib/correos.ts` | Dominio, remitente verificado en Resend/Mailjet y URL pública | 🟠 | Pendiente |
| 8 | Rotación de credenciales externas | `docs/seguridad-legal/rotacion-credenciales.md` | Acceso a Resend, Mailjet y PostgreSQL para rotar claves | 🔴 | Pendiente |
| 9 | WhatsApp real | `CONTACTO_WHATSAPP` | Número confirmado para ventas y atención | 🟠 | Pendiente (placeholder `507XXXXXXXX`; respaldo `66299085`) |
| 10 | Datos de pago | Correos y coordinación de depósitos | Cuenta Yappy / banco y titular | 🟠 | Pendiente |
| 11 | Dominio y hosting de producción | `SITE_URL` | Dominio y proveedor de hosting | 🟠 | Pendiente |
| 12 | Base de datos de producción y respaldos | `DATABASE_URL` | Credenciales y política de respaldo | 🔴 | Pendiente |
| 13 | Personas con acceso a `/equipo` | `CODIGO_EQUIPO` | Quién administra y cómo se comparte el código | 🟠 | Pendiente |
| 14 | Correo del equipo y remitente | `CORREO_EQUIPO`, `CORREO_REMITENTE` | Buzones reales para copias y notificaciones | 🟠 | Pendiente |
| 15 | Plazo de conservación de datos | Política de Privacidad | Cuánto tiempo se guardan reservas y consentimientos | 🟠 | Pendiente |
| 16 | Revisión legal por abogado panameño | Documentos legales | Validación profesional de Términos, Privacidad y Reembolso | 🟡 | Recomendado |

## Marcadores provisionales activos

| Archivo | Marcador | Acción al completar |
| --- | --- | --- |
| `lib/legal-contenido.ts` | `correoOficial: "pendiente-de-correo-oficial"` | Reemplazar por el correo real y subir `VERSION_LEGAL` si cambia el texto. |
| `SECURITY.md` | `seguridad@pollerasdemitierra.com` | Confirmar el buzón con la clienta o dejar solo GitHub Advisories. |
| `.env` (no versionado) | `CONTACTO_WHATSAPP=507XXXXXXXX` | Reemplazar por el número real. |
| `.env` (no versionado) | `DATABASE_URL`, claves de correo | Rotar y guardar fuera del repositorio. |
| `docs/seguridad-legal/derechos-de-imagen.md` | Plantilla de autorización | Recoger firmas antes de publicar fotos con personas identificables. |

## Reglas de trabajo

1. No inventar datos de la clienta ni completar los textos legales con suposiciones.
2. Al cerrar un pendiente, actualizar este documento y `docs/decisions.md`.
3. Reflejar el cambio en `CHANGELOG.md` y `docs/ai-development-log.md`.
4. Si cambia el texto legal, actualizar la versión y el hash del consentimiento.
5. Antes de publicar, verificar que no quede ningún 🔴 abierto.
