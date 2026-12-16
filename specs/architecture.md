# Arquitectura — Polleras de Mi Tierra

## Vista general
Aplicación web fullstack en Next.js 16 (App Router) con React 19, TypeScript estricto y Tailwind CSS 4. Base de datos PostgreSQL 15+ mediante Prisma 8 (contrato en `src/prisma/contract.prisma`). Correos transaccionales con Resend o Mailjet. Panel de equipo con acceso por código y sesión firmada.

## Capas
1. **Frontend (app/ y components/):**
   - Catálogo de alquiler y ventas, fichas/modales, Look Builder, Lookbook, Mis polleras, páginas legales y panel /equipo.
   - Animaciones con Framer Motion, respetando prefers-reduced-motion.
2. **Backend (API Routes y Server Actions):**
   - `/api/confirmar-correo`, `/api/confirmar-reserva/[id]`, `/api/notificaciones`.
   - Lógica de reservas, disponibilidad y bloqueo por fecha.
3. **Persistencia (Prisma + PostgreSQL):**
   - Tablas: polleras, prendas_venta, accesorios, pollera_accesorios, reservas, bloqueos_pollera, usuarios, consentimientos, notificaciones, correos_enviados.
   - Fotos locales en `public/alquiler` y `public/ventas`.
4. **Servicios externos:**
   - Correo: Resend o Mailjet.
   - Cobro/depósito: flujo actual con Yappy/transferencia gestionado por el equipo; sin pasarela automática todavía.
   - WhatsApp: contacto directo.
5. **IA y herramientas de desarrollo:**
   - OpenCode como agente principal, DeepSeek en la nube y Ollama local (qwen2.5-coder:3b) como alternativa.
   - Skills de diseño inspiradas en Emil Kowalski e Impeccable.
   - Registro de uso en `docs/ai-development-log.md`.
6. **Panel de equipo:**
   - Ruta `/equipo` protegida por código.
   - Pestañas de reservas, notificaciones, recordatorios, clientas y reportes.
7. **Legal y consentimiento:**
   - Páginas de términos, privacidad, cookies y reembolso.
   - Tabla `consentimientos` por solicitud.

## Flujo principal
1. Clienta explora catálogo (/alquiler o /ventas).
2. Abre ficha, elige fecha o arma Look Builder.
3. Envía solicitud aceptando consentimiento.
4. Equipo revisa en /equipo y confirma depósito.
5. La fecha queda bloqueada; se evita doble reserva.
6. Se coordinan prueba, entrega y devolución.

## Despliegue
- Desarrollo local: `npm run dev` en http://localhost:3000.
- Producción recomendada: Vercel con variables `DATABASE_URL`, `SITE_URL`, `CODIGO_EQUIPO`, `SECRETO_CONFIRMACION` y correo.
- Dominio objetivo: pollerasmitierra.com (primero subdominio .vercel.app).

## Calidad
- lint, typecheck, 155 pruebas, build y check:secrets en CI.
- Regla crítica de no doble reserva con prueba automatizada.
