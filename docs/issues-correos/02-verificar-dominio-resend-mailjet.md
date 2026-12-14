# Verificar el dominio en Resend o Mailjet antes de enviar correos reales

**Etiquetas:** correo, configuración, prioridad-alta

## Contexto

La aplicación usa `RESEND_API_KEY` y `CORREO_REMITENTE` (o las variables de
Mailjet). Mientras el dominio no esté verificado en el proveedor, los envíos
pueden fallar o salir con un remitente que los filtros marcan como sospechoso.

## Alcance

1. Elegir el proveedor definitivo (Resend o Mailjet) y documentar la decisión.
2. Agregar el dominio a la cuenta del proveedor y copiar los registros DNS que
   indique.
3. Verificar el dominio y confirmar que el remitente de `CORREO_REMITENTE` usa
   ese dominio, no una cuenta personal.
4. Configurar `CORREO_EQUIPO` como destinatario real del equipo.
5. Probar un envío de reserva y uno de confirmación con una cuenta externa.

## Criterios de aceptación

- El panel del proveedor muestra el dominio como verificado.
- El correo de prueba muestra el remitente correcto y el enlace de confirmación
  funciona en un navegador real.
- Las variables de entorno están cargadas en desarrollo y producción; ninguna
  clave aparece en el repositorio.
- Si el envío falla, el sistema deja el registro en `correos_enviados` con el
  detalle del error y el panel del equipo puede reintentar.

## Notas

- No publicar capturas con claves API ni direcciones privadas.
- El correo `seguridad@pollerasdemitierra.com` es provisional hasta que la
  clienta confirme el dominio y el buzón.
