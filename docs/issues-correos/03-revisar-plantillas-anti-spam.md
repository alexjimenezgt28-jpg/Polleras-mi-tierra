# Revisar las plantillas de correo para evitar palabras y patrones de SPAM

**Etiquetas:** correo, contenido, prioridad-media

## Contexto

Además de la autenticación del dominio, el contenido influye en los filtros.
Asuntos en mayúsculas, signos de exclamación repetidos, palabras como "gratis"
o "urgente", imágenes sin texto alternativo y enlaces largos aumentan el riesgo
de que el correo caiga en SPAM.

## Alcance

1. Revisar asuntos y cuerpos de los correos de reserva, cita y devolución.
2. Mantener una versión en texto plano junto a la versión HTML.
3. Evitar mayúsculas sostenidas, exclamaciones repetidas y promesas exageradas.
4. Usar un solo enlace principal de confirmación y un texto claro que explique
   qué pasa al tocarlo.
5. Revisar que el remitente, la firma y el correo de respuesta sean coherentes.

## Criterios de aceptación

- Los correos de prueba pasan una herramienta de puntuación de spam sin alertas
  graves.
- Gmail y Outlook muestran el correo en la bandeja principal durante la prueba.
- La versión de texto plano contiene la misma información y el mismo enlace.
- El botón de confirmación dice claramente "Confirmar mi reserva" y la página de
  destino explica el resultado.

## Notas

- Las plantillas viven en `lib/correos.ts`; cualquier cambio debe probarse con
  `npm test` y un envío manual.
- Registrar en `docs/ai-development-log.md` los cambios de copy relevantes.
