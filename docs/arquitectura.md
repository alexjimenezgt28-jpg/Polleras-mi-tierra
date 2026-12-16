# Arquitectura final — Polleras de Mi Tierra

## Resumen
Aplicación web fullstack para alquiler y venta de polleras típicas panameñas.
Frontend y backend en Next.js 16 (App Router), React 19, TypeScript estricto y Tailwind CSS 4.
Persistencia en PostgreSQL 15+ mediante Prisma 8. Correos con Resend o Mailjet.
Panel de equipo multiusuario protegido por código y sesión firmada.

## Stack principal
- Next.js 16 (App Router), React 19, TypeScript.
- Tailwind CSS 4 y Framer Motion.
- Prisma 8 con PostgreSQL 15+. Contrato en src/prisma/contract.prisma.
- Resend o Mailjet para correo transaccional.
- Fotos locales en public/alquiler, public/ventas y public/logo.
- Despliegue objetivo en Vercel.

## Capas
1. Presentación (app/ y components/):
   - Catálogo de alquiler y ventas, fichas/modales, Look Builder, Lookbook, Mis polleras, páginas legales y panel /equipo.
   - Animaciones con Framer Motion respetando prefers-reduced-motion.
2. Dominio y API (API Routes, Server Actions y lib/):
   - /api/confirmar-correo, /api/confirmar-reserva/[id], /api/notificaciones.
   - Reglas de reserva, disponibilidad, bloqueo por fecha y consentimiento.
3. Persistencia (Prisma + PostgreSQL):
   - polleras, prendas_venta, accesorios, pollera_accesorios, reservas, bloqueos_pollera, usuarios, consentimientos, notificaciones, correos_enviados.
   - Fotos locales: /alquiler/<archivo>.jpg y /ventas/<archivo>.jpg.
4. Servicios externos:
   - Correo: Resend o Mailjet.
   - Cobro/depósito: flujo actual con Yappy/transferencia gestionado por el equipo; sin pasarela automática todavía.
   - WhatsApp: contacto directo.
5. Panel de equipo:
   - Ruta /equipo protegida por CODIGO_EQUIPO y sesión firmada.
   - Pestañas de reservas, notificaciones, recordatorios, clientas y reportes.
6. Legal y consentimiento:
   - Páginas /terminos, /privacidad, /cookies y /reembolso.
   - Tabla consentimientos vinculada a la solicitud (Ley 81 de 2019).
7. Proceso e IA:
   - OpenCode, DeepSeek en la nube y Ollama local (qwen2.5-coder:3b) como alternativa.
   - Skills de diseño inspiradas en Emil Kowalski e Impeccable.
   - Registro en docs/ai-development-log.md.

## Flujo principal de alquiler
1. La clienta explora /alquiler o /catalogo.
2. Abre la ficha, elige fecha o arma su conjunto en Look Builder.
3. Envía la solicitud aceptando el consentimiento.
4. El equipo revisa en /equipo y confirma el depósito.
5. La fecha queda bloqueada en bloqueos_pollera y se evita doble reserva.
6. Se coordinan prueba, entrega y devolución.

## Alquiler y venta
- Alquiler: polleras con fecha, depósito y coordinación.
- Venta: tabla prendas_venta (modelo PrendaVenta), sin reserva ni fecha; activa/vendida.
- El catálogo de ventas distingue visualmente las prendas vendidas.

## Modelo de datos
- Documento principal: docs/modelo-datos.md.
- Diagrama lógico: docs/modelo-datos.dbml (compatible con dbdiagram.io).
- Fuente de verdad de columnas y tipos: src/prisma/contract.prisma.
- Entidades: polleras, prendas_venta, accesorios, pollera_accesorios, reservas, bloqueos_pollera, usuarios, consentimientos, notificaciones, correos_enviados.
- Relaciones clave:
  - polleras 1:N reservas.
  - polleras 1:N bloqueos_pollera.
  - polleras N:M accesorios mediante pollera_accesorios.
  - consentimientos vinculados a la solicitud/reserva.
  - prendas_venta independiente de reservas.

## Diagrama de arquitectura
- Diagrama de alto nivel: docs/arquitectura-alto-nivel-original.png (si está presente en el repo).
- Diagrama lógico de datos: docs/modelo-datos.dbml.

## Despliegue
- Desarrollo: npm run dev en http://localhost:3000.
- Producción recomendada: Vercel con DATABASE_URL, SITE_URL, CODIGO_EQUIPO, SECRETO_CONFIRMACION y credenciales de correo.
- Dominio objetivo: pollerasmitierra.com (primero subdominio .vercel.app).

## Calidad
- npm run lint, npm run typecheck, npm test (155 pruebas), npm run build y npm run check:secrets.
- CI de GitHub Actions en verde.
- Regla crítica de no doble reserva con prueba automatizada.
