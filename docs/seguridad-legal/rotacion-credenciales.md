# Rotación de credenciales

Este documento explica qué secretos usa el proyecto, cuáles ya se rotaron y cuáles
debe rotar la persona dueña en sus proveedores. El archivo `.env` **no se versiona**:
vive solo en la máquina o en el servidor.

## Estado actual (2026-12-07)

| Secreto | Dónde se usa | Estado |
| --- | --- | --- |
| `CODIGO_EQUIPO` | Acceso al área del equipo | **Rotado en local** |
| `SECRETO_CONFIRMACION` | Firma de los enlaces de confirmación de correo | **Nuevo y rotado en local** |
| `RESEND_API_KEY` | Envío de correos con Resend | Pendiente en el proveedor |
| `MAILJET_API_KEY` / `MAILJET_API_SECRET` | Envío de correos con Mailjet | Pendiente en el proveedor |
| `DATABASE_URL` (contraseña de PostgreSQL) | Conexión a la base | Pendiente en el proveedor |

## 1. Secretos locales (ya hechos, repetibles)

Generar valores nuevos en PowerShell:

```powershell
# Código del equipo (28 caracteres alfanuméricos)
$codigo = -join ((48..57)+(65..90)+(97..122) | Get-Random -Count 28 | ForEach-Object { [char]$_ })
# Secreto de firma (64 hex)
$secreto = ([guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N'))
"CODIGO_EQUIPO=$codigo"
"SECRETO_CONFIRMACION=$secreto"
```

Luego:

1. Reemplazar ambas líneas en `.env`.
2. Reiniciar el servidor (`npm run dev` o el proceso de producción).
3. Verificar que el área del equipo pide el código nuevo y que los correos siguen
   enviando el botón de confirmación.
4. Las sesiones abiertas con el código anterior dejan de valer automáticamente
   (la firma cambia), lo cual es el comportamiento deseado.

Si `SECRETO_CONFIRMACION` falta, la app **no** emite enlaces de confirmación; no
rompe la reserva, solo omite el botón.

## 2. Resend (si se usa `CORREO_PROVEEDOR` distinto de Mailjet)

1. Entrar a <https://resend.com/api-keys>.
2. Revocar la clave anterior.
3. Crear una clave nueva con permiso solo de envío.
4. Copiarla en `RESEND_API_KEY` del `.env`.
5. Reiniciar y enviar un correo de prueba desde `/equipo`.

## 3. Mailjet (proveedor activo)

1. Entrar a <https://app.mailjet.com/account/api_keys>.
2. Eliminar la clave/secret anteriores.
3. Crear un par nuevo.
4. Actualizar `MAILJET_API_KEY` y `MAILJET_API_SECRET` en `.env`.
5. Reiniciar y reenviar un correo desde `/equipo`.

## 4. PostgreSQL

En el servidor de base de datos, con un usuario administrador:

```sql
ALTER USER postgres WITH PASSWORD 'NUEVA_CLAVE_LARGA_Y_UNICA';
```

Luego actualizar la contraseña dentro de `DATABASE_URL` en `.env` y reiniciar.
Verificar con `npx prisma migration status` que la conexión sigue funcionando.

## 5. Buenas prácticas

- Nunca subir `.env` a Git ni pegarlo en capturas o documentos.
- No reutilizar claves entre proyectos.
- Rotar de inmediato si una clave se compartió por chat, correo o captura.
- Después de rotar, correr los quality gates: `npm run lint`, `npm run typecheck`,
  `npm test`, `npm run build`.
