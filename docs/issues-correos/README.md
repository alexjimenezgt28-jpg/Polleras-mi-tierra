# Issues de entregabilidad de correos

Estos archivos están listos para copiarse a GitHub cuando el equipo decida
abrirlos. No se crearon issues públicos automáticamente para no exponer datos de
la clienta ni configuraciones del servidor.

## Orden sugerido

1. `01-configurar-spf-dkim-dmarc.md`
2. `02-verificar-dominio-resend-mailjet.md`
3. `03-revisar-plantillas-anti-spam.md`

## Cómo publicarlos con GitHub CLI

```powershell
gh issue create --title "Configurar registros SPF, DKIM y DMARC para evitar la carpeta de SPAM" --body-file docs/issues-correos/01-configurar-spf-dkim-dmarc.md --label "correo,prioridad-alta"
gh issue create --title "Verificar el dominio en Resend o Mailjet antes de enviar correos reales" --body-file docs/issues-correos/02-verificar-dominio-resend-mailjet.md --label "correo,prioridad-alta"
gh issue create --title "Revisar las plantillas de correo para evitar palabras y patrones de SPAM" --body-file docs/issues-correos/03-revisar-plantillas-anti-spam.md --label "correo,prioridad-media"
```

Antes de publicar, confirmar con la clienta el dominio definitivo y el buzón del
equipo. No incluir claves API, capturas con credenciales ni direcciones privadas.
