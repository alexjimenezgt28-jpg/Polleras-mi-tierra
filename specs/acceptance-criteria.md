# Criterios de aceptación — Polleras de Mi Tierra

## Catálogo de alquiler
- [ ] `/alquiler` muestra las 10 polleras reales desde PostgreSQL.
- [ ] Cada pollera muestra su foto real desde `/alquiler/<archivo>.jpg`.
- [ ] Se muestra "Desde B/. X" y el aviso de variación de precio.
- [ ] Los filtros funcionan y mantienen estado en la URL.
- [ ] Una pollera ocupada/bloqueada se indica visualmente.

## Catálogo de ventas
- [ ] `/ventas` muestra las 9 prendas reales desde `prendas_venta`.
- [ ] Las prendas vendidas se distinguen visualmente.
- [ ] Las fotos salen de `/ventas/<archivo>.jpg`.

## Lookbook (portada)
- [ ] La sección "Prendas con historia" aparece en la portada.
- [ ] Al hacer clic en "Ver esta pollera" se abre la ficha/modal de esa pollera.
- [ ] El modal no abre una pestaña nueva.
- [ ] El modal cierra con Esc, con la X y tocando el fondo.
- [ ] Los textos están en UTF-8 correcto (sin mojibake).

## Look Builder
- [ ] Permite combinar pollera, prendas, tembleques y accesorios.
- [ ] Calcula y muestra el total en tiempo real.
- [ ] Permite enviar la solicitud del conjunto.

## Mis polleras / colecciones
- [ ] Permite crear listas con nombre y sugerencias rápidas.
- [ ] Permite guardar piezas en una lista.
- [ ] Abrir una lista muestra sus piezas.
- [ ] Persiste en `localStorage` del navegador.
- [ ] No aparece el banner de prototipo local.

## Reserva y depósito
- [ ] Enviar solicitud requiere consentimiento aceptado.
- [ ] La solicitud sin depósito no bloquea la fecha.
- [ ] Confirmar depósito en `/equipo` bloquea la fecha.
- [ ] No se permite doble reserva confirmada para misma pollera y fecha.
- [ ] Existe prueba automatizada de la regla de no doble reserva.

## Panel /equipo
- [ ] Acceso mediante código de equipo.
- [ ] Pestañas de reservas, notificaciones, recordatorios, clientas y reportes.
- [ ] Confirmar depósito actualiza el estado y notificaciones.
- [ ] Botón "Volver a inicio" navega explícitamente a la web pública.

## Legal y confianza
- [ ] Páginas /terminos, /privacidad, /cookies y /reembolso accesibles.
- [ ] Pie de página con logo, contacto WhatsApp y acceso a /equipo legible.

## Calidad técnica
- [ ] `npm run lint` sin errores.
- [ ] `npm run typecheck` sin errores.
- [ ] `npm test` con 155 pruebas en verde.
- [ ] `npm run build` exitoso.
- [ ] `npm run check:secrets` sin hallazgos.
- [ ] CI de GitHub Actions en verde.
- [ ] Respeta `prefers-reduced-motion` en animaciones.
