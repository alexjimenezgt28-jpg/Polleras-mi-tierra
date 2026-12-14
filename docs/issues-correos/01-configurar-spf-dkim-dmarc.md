# Configurar registros SPF, DKIM y DMARC para evitar la carpeta de SPAM

**Etiquetas:** correo, infraestructura, prioridad-alta

## Contexto

Los correos de reserva y confirmación llegan a la carpeta de SPAM o no llegan a
algunas clientas. Sin autenticación de dominio, Gmail y Outlook desconfían del
remitente aunque el contenido sea legítimo.

## Alcance

1. Publicar el registro SPF del dominio usado en `CORREO_REMITENTE`.
2. Publicar la clave pública DKIM que entrega el proveedor (Resend o Mailjet).
3. Publicar una política DMARC inicial (`p=none`) con reportes, y luego pasar a
   `quarantine` cuando los reportes estén limpios.
4. Verificar la alineación entre el dominio del remitente y el dominio del
   enlace de confirmación.

## Criterios de aceptación

- Los registros SPF, DKIM y DMARC se ven en el DNS público.
- Un correo de prueba enviado desde la aplicación pasa la verificación del
  proveedor y llega a la bandeja principal de Gmail y Outlook.
- El equipo sabe revisar los reportes DMARC y a quién avisar si aparece abuso.
- Las claves privadas no se guardan en el repositorio; solo viven en el panel del
  proveedor y en las variables de entorno del servidor.

## Notas

- El dominio definitivo debe confirmarlo la clienta antes de publicar los
  registros. Usar un marcador provisional si aún no está confirmado.
- Documentar en `docs/decisions.md` el proveedor elegido y la fecha de cambio de
  política DMARC.
