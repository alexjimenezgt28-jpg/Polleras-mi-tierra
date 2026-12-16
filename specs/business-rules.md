# Reglas de negocio — Polleras de Mi Tierra

## 1. Reserva y depósito
- La pollera **no se aparta** solo por preguntar ni por enviar la solicitud.
- La fecha se bloquea únicamente cuando el **depósito está verificado**.
- Si dos clientas quieren la misma pollera para la misma fecha, se la lleva la primera que realice el depósito.
- La solicitud enviada queda como "pendiente" hasta que el equipo confirme el depósito.

## 2. Disponibilidad y doble reserva
- Una pollera confirmada para una fecha no puede volver a confirmarse para la misma fecha.
- El sistema debe impedir doble reserva confirmada (regla crítica con prueba automatizada).
- Cancelaciones liberan la fecha solo cuando el equipo lo registra.

## 3. Alquiler vs venta
- Alquiler: polleras con fecha, depósito y coordinación de prueba/entrega.
- Venta: prendas en tabla `prendas_venta`, sin fecha ni depósito de alquiler; pueden estar activas o vendidas (`vendida = true`).
- El catálogo de ventas debe distinguir visualmente las prendas vendidas.

## 4. Precios
- Los montos se muestran como "Desde B/. X" cuando el precio puede variar.
- Debe mostrarse el aviso: "El precio puede variar según la fecha de uso."
- El combo (pollera + prendas + tembleques) tiene precio propio (`precioCombo`).
- El Look Builder suma pollera, prendas y accesorios y muestra el total en tiempo real.

## 5. Accesorios y conjuntos
- La clienta puede alquilar solo la pollera o el combo con prendas y tembleques.
- Los accesorios se asocian a la pollera mediante `pollera_accesorios`.
- El Look Builder permite armar el conjunto antes de solicitar.

## 6. Consentimiento y datos personales
- Toda solicitud de reserva requiere aceptar el consentimiento de tratamiento de datos (Ley 81 de 2019).
- El consentimiento se guarda en la tabla `consentimientos` vinculado a la reserva.
- Deben existir páginas de Términos, Privacidad, Cookies y Reembolso.

## 7. Acceso del equipo
- El panel `/equipo` se protege con código (`CODIGO_EQUIPO`) y sesión firmada.
- Es multiusuario: la dueña y su personal pueden trabajar en red.
- El equipo confirma depósitos, revisa notificaciones y gestiona reservas.

## 8. Comunicación y recordatorios
- El sistema envía correos de confirmación/solicitud cuando está configurado Resend o Mailjet.
- Se registran correos enviados en `correos_enviados`.
- Se prevén recordatorios de prueba, entrega y devolución.

## 9. Modo ejemplo
- Si no hay `DATABASE_URL` válida, la app puede usar datos de ejemplo para demo.
- Con base de datos real, el catálogo debe leer de PostgreSQL y mostrar origen "real".
