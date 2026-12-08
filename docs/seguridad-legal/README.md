# Plan maestro — Seguridad, Legal y Privacidad

> Documento índice. Sirve para saber **dónde está cada cosa** sin abrir la página web.
> Estado: **Fase 1 (legal) y Fase 3 (seguridad crítica) implementadas; Fase 2 en curso** (2026-12-07).
> Repo: `polleras-actual` · Rama: `feat/actual-diseno-2026` · Proyecto: Polleras de Mi Tierra (Next.js 16 App Router).

Este documento se irá actualizando a medida que se implemente cada fase. Cada fase se registra también en `docs/ai-development-log.md` y en `CHANGELOG.md`.

---

## 1. Resumen

Hay dos frentes: **seguridad** y **legal/privacidad**.

- **Seguridad:** lo más grave es que el prototipo `/laboratorio` está público y muestra datos personales y financieros de clientas, y sus acciones no piden autenticación. También hay credenciales reales en `.env` y una autenticación de equipo débil. Lo demás (precios, pagos, SQL injection, XSS, claves en el navegador) **ya está razonablemente bien**.
- **Legal:** no existe **ninguna** página legal, ningún checkbox de aceptación, y no se guarda rastro del consentimiento. Hay que crear Términos, Privacidad, Cookies y Reembolso, doble checkbox por formulario y un registro trazable de aceptación. Además, falta documentar los **derechos de imagen** de las fotos.

---

## 2. Mapa del proyecto (dónde vive cada cosa)

### Rutas públicas (`app/`)
| Ruta | Archivo | Qué hace |
|---|---|---|
| `/` | `app/page.tsx` | Portada |
| `/catalogo` | `app/catalogo/page.tsx` | Catálogo de polleras |
| `/alquiler` | `app/alquiler/page.tsx` | Módulo de alquiler |
| `/ventas` | `app/ventas/page.tsx` | Módulo de ventas |
| `/como-funciona` | `app/como-funciona/page.tsx` | Explicación del servicio |
| `/preguntas` | `app/preguntas/page.tsx` | Preguntas frecuentes |
| `/redes-sociales` | `app/redes-sociales/page.tsx` | Instagram / redes |

### Rutas internas / admin (`app/`)
| Ruta | Archivo | Protección | Estado |
|---|---|---|---|
| `/equipo` | `app/equipo/page.tsx` | Sí (`equipo_acceso` + `accesoValido`, `:84-85`) | OK |
| `/hoy` | `app/hoy/page.tsx` | Sí (`:125-143`) | OK |
| `/calendario` | `app/calendario/page.tsx` | Sí (`:87-106`) | OK |
| `/laboratorio` | `app/laboratorio/page.tsx` | **NO** | **CRÍTICO** |

### Lógica de negocio (`lib/`)
| Archivo | Responsabilidad |
|---|---|
| `lib/acceso.ts` | Autenticación de equipo (cookie `SHA256(codigo)`) |
| `lib/reservas.ts` | Reservas, depósitos, bloqueos, avisos |
| `lib/catalogo.ts` / `lib/catalogo-db.ts` | Datos y precios de polleras (ejemplo / BD) |
| `lib/memoria.ts` | Modo ejemplo en memoria |
| `lib/correos.ts` | Envío de correos (Resend/Mailjet) + tokens HMAC |
| `lib/fechas.ts` | Utilidades de fechas |
| `lib/contacto.ts` | WhatsApp/contacto (⚠️ lo importa un client component) |

### Acciones de servidor
| Archivo | Nota |
|---|---|
| `app/actions.ts` | Flujos reales. Todas validan `accesoValido` salvo `solicitarReserva` (público, correcto). |
| `app/acciones-laboratorio.ts` | **4 acciones sin autenticación** (una escribe en BD real: `marcarRecordatorioForm`). |
| `app/api/confirmar-correo/route.ts` | Endpoint público con token HMAC (correcto). |

### Datos (`src/prisma/`)
- Esquema real: **`src/prisma/contract.prisma`** (Prisma 8; no existe `schema.prisma`).
- Modelos: `Usuario`, `Pollera`, `Accesorio`, `PolleraAccesorio`, `Reserva`, `BloqueoPollera`, `CorreoEnvio`.
- Migraciones: `migrations/`.
- **No existe** modelo de consentimiento ni de auditoría.

### Documentación
- `docs/` → operación, arquitectura, presentación, bitácora.
- `specs/` → especificación (outcome, architecture, business-rules, api, acceptance-criteria, ai-log).
- **Este plan:** `docs/seguridad-legal/README.md`.

---

## 3. Seguridad — hallazgos priorizados

Clasificación: **CRÍTICO / ALTO / MEDIO / BAJO**. Archivo y línea indican dónde está el problema.

### CRÍTICO
- **C-1. `/laboratorio` público expone PII y finanzas.** `app/laboratorio/page.tsx:123-137` (sin `accesoValido`), muestra nombre/teléfono/correo/total en `:416-514` y `:519-608`. `listarReservas()` lee la **BD real** cuando está configurada (`lib/reservas.ts:181-221`).
  - Arreglo: proteger con `accesoValido` (como `/equipo`) o retirar en producción.

### ALTO
- **A-1. Acciones de laboratorio sin auth**, una escribe en BD: `app/acciones-laboratorio.ts:41,68,76,117` → `marcarRecordatorioForm:117` llama `marcarAvisoEnviado` (`lib/reservas.ts:505-523`).
  - Arreglo: añadir guard `accesoValido` a las 4 acciones.
- **A-2. Credenciales reales en `.env`**: `:4` (password PostgreSQL), `:7` (clave equipo), `:9` (Resend), `:16-17` (Mailjet). Está en `.gitignore` (`.gitignore:33-35,44`), pero el archivo real existe con valores válidos.
  - Arreglo: **rotar** todas las claves y confirmar que nunca se subieron (`git log --all -- .env`).
- **A-3. Login de equipo débil**: sin rate limiting ni lockout (`app/actions.ts:120-138`), comparación no timing-safe (`:125`), cookie determinista sin expiración en servidor (`lib/acceso.ts:7-10`).
  - Arreglo: rate limit + `timingSafeEqual` + token de sesión aleatorio con caducidad en servidor.

### MEDIO
- **M-1. Monto de depósito no se reconcilia** con el precio del catálogo: se toma del formulario (`app/actions.ts:146-165`; `lib/reservas.ts:262-350`). Requiere cookie de equipo, pero no hay control de integridad del cobro.
- **M-2. Secreto HMAC con fallback hardcodeado y tokens sin caducidad** (`lib/correos.ts:25-27,29-32`).
- **M-3. Reserva pública sin rate limit ni CAPTCHA** (`app/actions.ts:67-118`), dispara correos.
- **M-4. Protección de rutas dispersa, sin `middleware.ts`** → el laboratorio quedó fuera.

### BAJO
- **B-1. Parámetro `mensaje` reflejado** en admin (`app/equipo/page.tsx:36-51`) → texto arbitrario (phishing); no hay XSS por el escapado de React.
- **B-2. Frontera server/cliente rota**: `lib/contacto.ts` (lee `process.env`) llega al bundle por `components/BotonWhatsApp.tsx`. Hoy solo expone WhatsApp público; marcar `server-only`.
- **B-3. Sin cabeceras de seguridad** (CSP, HSTS, X-Frame-Options, Referrer-Policy) en `next.config.ts:1-21`.
- **B-5. Comparación de código no timing-safe** (`app/actions.ts:125`).
- **B-6. Sin límites de longitud** en campos de reserva.

### Lo que YA está bien (no tocar)
- Sin SQL crudo (`queryRaw`/`executeRaw`) → sin SQL injection: todo por query builder de Prisma.
- Sin `dangerouslySetInnerHTML` / `eval` → sin XSS evidente.
- Ninguna clave secreta en componentes cliente; solo `NEXT_PUBLIC_SITE_URL` (URL pública) en `app/layout.tsx:22`.
- Cookie de sesión endurecida: `httpOnly`, `secure` en prod, `sameSite=lax`, `path=/` (`app/actions.ts:130-136`).
- Fail-closed si no hay clave (`lib/acceso.ts:12-14`).
- Flujo público **no** puede fijar precio ni estado; reserva nace `PENDIENTE` con `monto=null` (`lib/reservas.ts:138-140`).
- Confirmación de depósito atómica y anti-doble-reserva (transacción + `@@unique([polleraId, fecha])`).
- Escapado de datos de usuario en correos HTML (`lib/correos.ts:145-152`).
- `.env` ignorado por git; `.env.example` solo con placeholders.

### Respuestas a tus preocupaciones puntuales
| Preocupación | Estado real |
|---|---|
| Panel admin abierto | `/equipo`, `/hoy`, `/calendario` protegidos; **`/laboratorio` abierto** → C-1 |
| IDs sin protección en URL (IDOR) | No hay IDOR público explotable; IDs en actions validan auth; **excepción**: `marcarRecordatorioForm` sin auth → A-1 |
| API key visible en navegador | No: las claves viven solo en server. Solo se expone URL pública y WhatsApp |
| Editar precios | No desde el cliente; el precio no se acepta en la reserva pública. Falta reconciliar monto de depósito → M-1 |
| Números negativos | Validación parcial; **faltan** límites min/max y validación server en varios campos → ver Fase 2 |
| Fingir pagos | No desde el público; solo con cookie de equipo (que hay que endurecer) → A-3/M-1 |
| Hacerse admin al registrarse | No existe registro de usuarios; no hay escalada por esa vía |
| IA que ignore instrucciones | No hay IA implementada todavía; dejaré reglas cuando se integre (ver §7) |
| SQL injection / scripts | Sin SQL crudo ni `dangerouslySetInnerHTML`; falta endurecer validación → Fase 2 |
| `.env` fácil de encontrar | Ignorado por git (OK), pero con credenciales reales → rotar (A-2) |
| Consultas directas a la BD | No expuestas; el acceso es server-only vía Prisma (OK) |

---

## 4. Legal y privacidad

### 4.1 Qué hay hoy
- **No existe ninguna página** legal (`app/terminos`, `app/privacidad`, `app/cookies`, `app/reembolso`: no existen).
- Footer/​layout no enlazan legales (`components/PiePagina.tsx:24-82`; `app/layout.tsx`).
- **Ningún formulario** tiene checkbox de términos/privacidad:
  - Reserva pública: `components/FormularioReserva.tsx:50-147` + `solicitarReserva` (`app/actions.ts:66-117`).
  - Reserva manual interna: `app/actions.ts:266-311`.
  - Editar solicitud: `app/actions.ts:313-342`.
  - Cita de prueba (laboratorio): `app/acciones-laboratorio.ts:75-114`.
- **No se guarda consentimiento** (ni fecha, ni versión, ni IP, ni texto aceptado). `Reserva` (`src/prisma/contract.prisma:90-119`) y `lib/memoria.ts:4-25` no tienen esos campos.

### 4.2 Ley aplicable (a confirmar)
El negocio opera en Panamá (WhatsApp +507, Instagram 507). Marco tentativo:
- **Protección de datos:** Ley 81 de 2019 (autoridad: **ANTAI**). Exige base legal y consentimiento informado para datos personales.
- **Consumo / e-commerce:** Ley 45 de 2007 (protección al consumidor) y normativa de comercio electrónico.
- **Cookies:** bajo Ley 81, las cookies que tratan datos personales requieren consentimiento; las estrictamente técnicas (sesión de equipo) no.
> Tú mencionaste "la SIC" (autoridad de Colombia). **Necesito confirmar el país/jurisdicción** antes de redactar los textos con base legal exacta. Ver preguntas al final.

### 4.3 Lo que se implementará
1. **Páginas legales** (mismo diseño del sitio, texto completo legible):
   - `app/terminos/page.tsx` — Términos y Condiciones
   - `app/privacidad/page.tsx` — Política de Privacidad
   - `app/cookies/page.tsx` — Política de Cookies
   - `app/reembolso/page.tsx` — Política de Reembolso / Cancelación
   - Contenido versionado en `docs/seguridad-legal/legal/*.md` (fuente de verdad) y renderizado en la página.
   - Enlaces en el **footer** (`components/PiePagina.tsx`) y en cada checkbox.
2. **Doble checkbox por formulario** (dos casillas separadas, obligatorias):
   - ☐ Acepto los **Términos y Condiciones** — con enlace a `/terminos`
   - ☐ Acepto la **Política de Privacidad** — con enlace a `/privacidad`
   - Se valida en **servidor** (no solo HTML); si falta alguna, no se envía.
3. **Registro trazable de consentimiento** (para cuando ANTAI/SIC pregunte):
   - Nuevo modelo `Consentimiento` en `src/prisma/contract.prisma` + migración:
     `id, tipo (TERMINOS/PRIVACIDAD/COOKIES), version, textoHash, aceptadoEn, ip, userAgent, origen (formulario), reservaId?, usuarioId?, correo?`
   - Se guarda en cada aceptación (fecha/hora, IP, user-agent, versión del documento, hash del texto aceptado).
   - Fallback en `lib/memoria.ts` para el modo ejemplo.
4. **Minimización de datos:** pedir solo lo necesario (nombre, teléfono, correo, fecha, modalidad). No pedir cédula/dirección salvo que el negocio lo requiera.
5. **Derechos de imagen:** matriz de licencias para las fotos de `public/`:
   - `public/polleras/*.png` (4 imágenes de catálogo de ejemplo).
   - `public/portada/foto-portada-2026.jpg`.
   - `public/instagram/*.jpg` (6 fotos de eventos/personas — **requieren autorización de las personas retratadas** para uso comercial/web).
   - Se documentará autor/licencia/permiso en `docs/seguridad-legal/derechos-de-imagen.md`.
6. **Banner de cookies (si se agregan analíticas):** hoy no hay analytics, solo cookie técnica de sesión de equipo. Si se agrega medición, se implementará consentimiento previo. **A confirmar.**

---

## 5. Fases de implementación (checklist)

- **Fase 1 — Legal base:** páginas Términos/Privacidad/Cookies/Reembolso + enlaces en footer. (Sin tocar BD.)
- **Fase 2 — Consentimiento:** modelo `Consentimiento` + migración + doble checkbox en formularios + guardado server-side + fallback memoria.
- **Fase 3 — Seguridad crítica:** proteger `/laboratorio` y sus acciones (C-1, A-1); `middleware.ts` para rutas internas (M-4).
- **Fase 4 — Endurecer auth y cobros:** rate limit + `timingSafeEqual` + sesión con caducidad (A-3); reconciliar monto con catálogo (M-1); quitar fallback HMAC (M-2).
- **Fase 5 — Validación y números:** zod o validación server en todos los formularios; min/max y no negativos en campos numéricos (M-3, B-6); límites de longitud.
- **Fase 6 — Cabeceras y secretos:** cabeceras de seguridad en `next.config.ts` (B-3); rotar claves (A-2); `server-only` en `lib/contacto.ts` (B-2).
- **Fase 7 — Imágenes y cierre legal:** matriz de derechos de imagen; consentimiento de cookies si aplica; revisión final.

Cada fase termina con: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

---

## 6. Cómo se probará cada cosa
- Legal: abrir `/terminos`, `/privacidad`, `/cookies`, `/reembolso`; verificar enlaces en el footer.
- Checkbox: intentar enviar sin aceptar → debe bloquear; aceptar → verificar fila en `Consentimiento` (BD) o memoria.
- Seguridad: abrir `/laboratorio` sin cookie → debe bloquear; ejecutar acción de laboratorio sin sesión → debe rechazar.
- Números: enviar `-5`, `0`, `999999999999`, texto en campos numéricos → debe rechazar en servidor.
- Build/lint/tests: los cuatro comandos de quality gates.

---

## 7. Cuando se integre IA (reglas anti-"ignorar instrucciones")
No hay IA hoy. Cuando se agregue:
- Instrucciones del sistema **no editables** por el usuario; el modelo nunca las expone ni las reemplaza.
- Los datos del usuario se tratan como **datos, no instrucciones** (defensa contra prompt injection).
- La IA **no** ejecuta acciones sensibles (pagos, cambios de estado, admin) directamente: solo propone y el backend valida con las mismas reglas.
- Registrar cada interacción (auditoría) y limitar contenido/acciones permitidas.

---

## 8. Preguntas pendientes del dueño (necesarias antes de redactar/implementar)
1. **Jurisdicción legal:** ¿Panamá (Ley 81/2019, ANTAI) o Colombia (SIC)? Confirmar la autoridad y ley que quieres invocar.
2. **Política de reembolso:** ¿qué regla aplica? (ej. depósito no reembolsable, reembolso 100% con X días de anticipación, retención del 50%, etc.).
3. **Derechos de imagen:** ¿las fotos de `public/instagram/*` y `public/portada/*` son propias y con permiso de las personas retratadas? ¿Alguna es de terceros/stock?
4. **Datos del responsable:** razón social/nombre, correo de contacto, teléfono, domicilio para encabezar las políticas.
5. **Analytics:** ¿piensas agregar Google Analytics/Meta Pixel? (define si hace falta banner de cookies).
6. **Prioridad:** ¿arranco por Fase 1 (legal base) o por Fase 3 (cerrar el agujero crítico de `/laboratorio`)?

---

## 9. Avance de implementación (2026-12-07)

### Hecho
- **Fase 1 — Legal base:** páginas `/terminos`, `/privacidad`, `/cookies`, `/reembolso` con el diseño del sitio y texto completo (Panamá, Ley 81/2019 y Ley 45/2007). Contenido centralizado y versionado en `lib/legal-contenido.ts`, renderizado por `components/PaginaLegal.tsx`. Enlaces agregados al footer (`components/PiePagina.tsx`).
- **Fase 2 — Consentimiento en todas las vías:** doble checkbox separado en la reserva pública (`components/FormularioReserva.tsx`), en los formularios internos de `/equipo` (`nuevaReservaForm`, `editarSolicitudForm`) y en la cita de prueba del laboratorio. Validación en servidor y registro trazable (fecha, IP, navegador, versión + hash). La evidencia se guarda en la tabla `consentimientos` (una fila por documento) y, como respaldo, en `data/consentimientos.jsonl` (ignorado por git).
- **Fase 3 — Seguridad crítica:** `/laboratorio` exige sesión de equipo (`app/laboratorio/page.tsx`); las 4 acciones de `app/acciones-laboratorio.ts` validan `accesoValido`.
- **Fase 4 — Acceso y cobros:** sesión firmada con vencimiento validado en servidor (8 h) y comparación del código en tiempo constante (`lib/acceso.ts`); límite de 5 intentos por IP (`lib/limite-intentos.ts`); el depósito se reconcilia contra el precio del catálogo y no puede superarlo (`lib/reservas.ts`); los enlaces de confirmación usan un `SECRETO_CONFIRMACION` dedicado y se desactivan si falta.
- **Fase 5 — Validación:** límites de longitud en nombre, teléfono, correo, notas y motivo; validación de hora de prueba; tope de monto en la interfaz y en servidor.
- **Fase 6 — Endurecimiento:** cabeceras de seguridad (CSP, HSTS, nosniff, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) y `poweredByHeader: false` en `next.config.ts`; utilidades de WhatsApp separadas en `lib/whatsapp.ts` para que el cliente no importe el módulo que lee variables de entorno.

### Pendiente / requiere acción del dueño
- **Fase 7 — Derechos de imagen:** matriz y plantilla listas en `docs/seguridad-legal/derechos-de-imagen.md`; falta la firma de las personas retratadas.
- **Rotación de credenciales externas:** el código de equipo y el secreto de confirmación ya se rotaron en local. Las claves de Resend/Mailjet y la contraseña de PostgreSQL deben rotarse en sus proveedores (pasos en `docs/seguridad-legal/rotacion-credenciales.md`).
- **Datos del responsable:** completar razón social y correo oficial en `DATOS_RESPONSABLE` (`lib/legal-contenido.ts`).
- **Rate limit compartido:** el actual vive en memoria del proceso; si se despliega en varias instancias, usar Redis u otro almacén común.

### Verificación (quality gates)
- `npm run lint` ✔ · `npm run typecheck` ✔ · `npm test` (115 pruebas) ✔ · `npm run build` ✔ (las 4 páginas legales salen estáticas).
- La tabla `consentimientos` se creó con `prisma db init` (operación aditiva) sobre la base local `polleras_de_mi_tierra`.
