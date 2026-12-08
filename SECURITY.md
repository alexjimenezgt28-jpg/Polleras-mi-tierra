# Security Policy

## Versiones con soporte

Solo la rama principal recibe correcciones de seguridad. El prototipo y las ramas de funciones no se consideran versiones estables.

| Versión | Soporte |
| --- | --- |
| `main` (actual) | Sí |
| Prototipos y ramas `feat/*` | No |

## Reportar una vulnerabilidad

**No abras un Issue público para reportar un fallo de seguridad.** Un Issue público expone a las clientas y al negocio antes de que exista una corrección.

Usa uno de estos canales privados:

1. **GitHub Security Advisories (preferido):** en el repositorio, entra a la pestaña **Security** y elige **Report a vulnerability**. El reporte queda visible solo para los mantenedores.
2. **Correo:** `seguridad@pollerasdemitierra.com` — **marcador provisional**; la clienta debe confirmar o crear el buzón (ver `docs/pendientes-cliente.md`). Mientras no exista, usa únicamente el reporte privado de GitHub.

Incluye en el reporte:

- Descripción del problema y su impacto.
- Pasos para reproducirlo o una prueba de concepto.
- Versión o rama afectada y entorno (navegador, sistema, base de datos).
- Cualquier evidencia que ayude a confirmarlo (capturas, registros sin datos personales).
- Si lo deseas, tu nombre para acreditarte en la corrección.

No incluyas datos personales reales de clientas en el reporte. Si necesitas compartir un ejemplo, anonimízalo.

## Qué esperar

- Confirmación de recepción en un plazo de **72 horas**.
- Una actualización del estado dentro de **7 días**.
- Coordinación de la divulgación: no publicaremos detalles hasta que exista una corrección y lo acordemos contigo. El objetivo es un plazo de **90 días**.
- Crédito público en la nota de la versión si así lo pides y el reporte es válido.

## Alcance

Se consideran dentro del alcance, entre otros:

- Autenticación y sesión del área del equipo (`/equipo`, cookies, código de acceso).
- Exposición de datos personales o financieros (reservas, consentimientos, depósitos).
- Inyección de código, XSS, CSRF o fallos de validación en formularios y Server Actions.
- Manejo incorrecto de secretos, correos de confirmación o enlaces firmados.
- Configuración insegura de cabeceras HTTP, Prisma o la base de datos.

Quedan fuera del alcance:

- Ataques de denegación de servicio (DoS) o fuerza bruta masiva.
- Ingeniería social contra el equipo o las clientas.
- Vulnerabilidades de proveedores externos (GitHub, Resend, Mailjet, PostgreSQL); repórtalas a cada proveedor.
- Problemas que requieran acceso físico al dispositivo del usuario.

## Investigación de buena fe

Si actúas de buena fe, sin dañar el servicio ni acceder a datos ajenos, no tomaremos acciones legales por tu investigación. No modifiques ni divulgues datos de clientas y detente en cuanto confirmes el fallo.

## Buenas prácticas para el equipo

- Rota los secretos según `docs/seguridad-legal/rotacion-credenciales.md`.
- Nunca subas `.env`, credenciales ni datos personales al repositorio.
- Revisa los cambios que toquen autenticación, pagos, correo o consentimiento con especial cuidado.
