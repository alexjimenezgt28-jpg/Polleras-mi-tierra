# Guía de contribución

Gracias por querer mejorar **Polleras de Mi Tierra**. Este documento explica cómo reportar problemas, proponer mejoras y enviar cambios sin romper el inventario, las reservas ni los datos personales de las clientas. Aplica a personas y a agentes de IA por igual.

Al participar en el proyecto aceptas el [Código de Conducta](CODE_OF_CONDUCT.md) y los términos de la licencia MIT descritos al final de esta guía.

## 1. Código de conducta

Trata a todas las personas con respeto. No se toleran ataques personales, discriminación, acoso ni divulgación de datos privados. Los comportamientos inapropiados se reportan a los mantenedores de forma privada; el detalle está en [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## 2. Requisitos y puesta en marcha

- Node.js 20 o superior.
- PostgreSQL 15 o superior (opcional: sin base de datos la app arranca en **modo ejemplo** en memoria).
- Git.

```bash
npm install
cp .env.example .env
npx prisma db init
npm run dev
```

Completa las variables de `.env`:

| Variable | Uso |
| --- | --- |
| `DATABASE_URL` | Cadena de conexión a PostgreSQL. Si queda vacía o con el valor de ejemplo, la app usa el modo ejemplo. |
| `CODIGO_EQUIPO` | Clave de acceso al área `/equipo`. Sin ella, el área permanece cerrada. |
| `SECRETO_CONFIRMACION` | Firma los enlaces de confirmación de correo. Sin él, no se envía el botón de confirmación. |
| `CONTACTO_WHATSAPP` | Número del módulo de ventas. `507XXXXXXXX` oculta los botones. |
| `CORREO_PROVEEDOR` | `resend` (por defecto) o `mailjet`. |
| `RESEND_API_KEY`, `CORREO_REMITENTE`, `CORREO_EQUIPO` | Credenciales y remitente del correo. |
| `MAILJET_API_KEY`, `MAILJET_API_SECRET`, `MAILJET_REMITENTE` | Alternativa de correo con Mailjet. |
| `SITE_URL` | URL pública para armar los enlaces de los correos. En local: `http://localhost:3000`. |

**Nunca** subas `.env` al repositorio. Los secretos reales se rotan según `docs/seguridad-legal/rotacion-credenciales.md`.

### Puertos

- **3000**: prototipos y revisiones del dueño.
- **3001**: implementación aprobada.

No cambies la app de puerto para una entrega sin avisar, porque los enlaces de correo se arman con `SITE_URL`.

## 3. Estructura y capas

| Ruta | Contenido |
| --- | --- |
| `app/` | Rutas del App Router y Server Actions (`app/actions.ts`). |
| `components/` | Componentes de interfaz (cliente y servidor). |
| `lib/` | Lógica de negocio pura y acceso a datos. |
| `lib/__tests__/` | Pruebas unitarias con Vitest. |
| `src/prisma/` | Contrato Prisma 8 (`contract.prisma`) y archivos generados. |
| `migrations/` | Estado firmado de la base de datos (`app/refs`, `snapshots`). |
| `docs/` | Arquitectura, seguridad/legal y bitácoras. |
| `data/` | Respaldos locales de consentimientos (no versionar datos reales). |

Responsabilidades:

1. **Presentación** (`app/`, `components/`): no calcula reglas de negocio.
2. **Acciones** (`app/actions.ts`): valida entrada, llama a `lib/` y devuelve un `Resultado`.
3. **Dominio** (`lib/`): precios, anticipación, bloqueos, consentimiento, Look Builder.
4. **Persistencia** (`lib/*-db.ts`, `src/prisma/`): Prisma 8 y modo ejemplo.
5. **Integraciones** (`lib/correos.ts`, `lib/contacto.ts`, `lib/whatsapp.ts`).

## 4. Reportar un error

Antes de abrir un Issue:

1. Busca en los Issues existentes para no duplicar.
2. Comprueba que el fallo ocurre en la rama `main` actualizada.
3. Si es un problema de **seguridad**, no lo publiques: sigue [SECURITY.md](SECURITY.md).
4. Si es una duda de uso o una pregunta general, consulta [SUPPORT.md](SUPPORT.md).

Un Issue efectivo incluye:

- **Título corto y específico** (por ejemplo: "El depósito acepta montos mayores al precio de la modalidad").
- **Qué esperabas que pasara** y **qué pasó realmente**.
- **Pasos para reproducirlo**, numerados.
- **Entorno**: navegador, sistema operativo, versión de Node y si usas base de datos real o modo ejemplo.
- **Evidencia**: capturas o registros sin datos personales reales.
- **Impacto**: a quién afecta y con qué frecuencia.

No incluyas contraseñas, códigos de acceso, correos de clientas ni capturas con datos personales.

## 5. Sugerir una mejora

Para proponer una funcionalidad o un cambio de diseño:

1. Revisa si ya existe un Issue o una discusión relacionada.
2. Abre un Issue con la etiqueta de mejora (o usa la plantilla de funcionalidad) e incluye:
   - **Problema** que quieres resolver, no solo la solución.
   - **Propuesta** concreta y cómo se usaría.
   - **Alternativas** que consideraste.
   - **Impacto** en clientas, equipo, base de datos y correos.
   - Bocetos o referencias visuales si cambia la interfaz.
3. Espera la aprobación del mantenedor antes de invertir en un cambio grande. Las mejoras pequeñas y bien explicadas avanzan más rápido.

## 6. Enviar un Pull Request

1. Actualiza tu rama base y crea una rama por tarea:
   ```bash
   git switch main
   git pull
   git switch -c feat/nombre-corto
   ```
2. Haz commits pequeños y con intención. El repositorio usa el prefijo del autor:
   - `[Humano] feat: ...` para cambios hechos por una persona.
   - `[Agente] feat: ...` para cambios generados con IA.
3. Mantén el PR enfocado: un problema por PR. Si el cambio es grande, divídelo.
4. Abre el Pull Request con la plantilla y describe **qué**, **por qué** y **cómo se probó**. Enlaza el Issue relacionado y adjunta capturas si cambia la interfaz.
5. Atiende la revisión. No hagas merge con quality gates en rojo ni reescribas historia compartida (`push --force`).
6. No se aceptan commits vacíos ni cambios que desactiven pruebas o validaciones para "hacer pasar" el CI.

### Antes de cada commit

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Si algo falla, se corrige en el mismo PR; no se pospone.

## 7. Convenciones de código

- TypeScript estricto (`strict: true`).
- Nombres: `camelCase` para variables/funciones, `PascalCase` para componentes y tipos.
- Comentarios en español que expliquen el **porqué**, no el **qué**.
- Sin `any` sin justificación documentada. Sin código comentado sin explicación.
- Toda función que toque base de datos o servicios externos usa `try/catch` y un mensaje amigable.
- No hardcodear credenciales ni rutas absolutas.
- Validar los datos de entrada en el servidor, aunque el cliente ya los valide.
- Respeta el diseño existente: reutiliza componentes y clases antes de inventar estilos nuevos.

## 8. Pruebas

- Marco: **Vitest** (`npm test`, `npm run test:watch`, `npm run test:coverage`).
- Ubicación: `lib/__tests__/`.
- Qué cubrir:
  - Reglas de precio y anticipación (`reservas.test.ts`, `look.test.ts`).
  - Bloqueos de fecha y doble reserva.
  - Seguridad: código de equipo, sesión, límite de intentos.
  - Legal: validación del consentimiento.
- Toda funcionalidad nueva debe traer al menos una prueba de su regla principal.
- Las pruebas no dependen de la base de datos real ni de la red; usan el modo ejemplo.

## 9. Prisma 8

- La fuente de verdad es `src/prisma/contract.prisma`.
- Después de editarlo: `npm run contract:emit` y **commitea** `contract.json`, `contract.d.ts` y los cambios de `migrations/`.
- Nunca edites a mano `contract.json` ni `contract.d.ts`.
- Previsualiza cambios de esquema con `npx prisma db init --dry-run` antes de aplicar `npx prisma db init`.
- `npx prisma db init` es aditivo: no borra datos, pero sí avanza el estado firmado de la base.

## 10. Seguridad

- No abras Issues públicos para vulnerabilidades. Usa [SECURITY.md](SECURITY.md).
- No subas secretos, `.env` ni datos personales.
- Si un cambio toca autenticación, pagos, correos o consentimiento, pide una revisión adicional.
- Rota las credenciales comprometidas siguiendo `docs/seguridad-legal/rotacion-credenciales.md`.
- Los datos que dependen de la clienta real se rastrean en `docs/pendientes-cliente.md`; no los inventes.

## 11. Licencia y CLA

El proyecto se distribuye bajo la **licencia MIT** (ver [LICENSE](LICENSE)). Al enviar un Pull Request, un parche o cualquier contribución:

- Confirmas que tienes derecho a aportar ese código.
- Aceptas que tu contribución se licencie bajo los mismos términos de la licencia MIT del proyecto.
- Aceptas que el aviso de copyright del proyecto se mantenga en las copias y trabajos derivados.

No se exige firmar un documento aparte de CLA: el envío del Pull Request constituye la aceptación de estos términos.

## 12. Persistencia y bitácoras

Cada cambio relevante se registra en:

- `docs/ai-development-log.md` con la plantilla `docs/plantilla-resumen-cambio.md`.
- `CHANGELOG.md` bajo `Agregado`, `Cambiado`, `Corregido` o `Seguridad`.

El resumen debe indicar archivos tocados, justificación técnica y decisiones tomadas.

## 13. Checklist de Pull Request

- [ ] La rama parte de `main` actualizado.
- [ ] `npm run lint`, `npm run typecheck`, `npm test` y `npm run build` pasan.
- [ ] Hay pruebas para la regla nueva o modificada.
- [ ] No se subieron secretos ni datos personales reales.
- [ ] Se actualizaron `CHANGELOG.md` y `docs/ai-development-log.md`.
- [ ] Se respetó el [Código de Conducta](CODE_OF_CONDUCT.md) y la licencia MIT.
- [ ] La descripción explica el **porqué** del cambio y enlaza el Issue.
