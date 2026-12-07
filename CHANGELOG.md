# Historial de cambios

Todos los cambios relevantes del proyecto se documentan aquí. El formato sigue la idea de Keep a Changelog.

## [No publicado]

### Agregado

- Reglas de Desarrollo Profesional en `AGENTS.md` y skill del proyecto alineada con ellas.
- Plantilla `docs/plantilla-resumen-cambio.md` para registrar cada modificación.
- Prototipo `/laboratorio` con calendario público, citas de prueba, mantenimiento, recordatorios, historial de clientas y reportes.
- Pestañas en `/equipo` para Reservas, Recordatorios, Clientas y Reportes, conservando búsqueda y filtros.
- Recordatorios equipo a clienta de los próximos 7 días con enlaces de WhatsApp y correo.
- Historial de clientas con ficha cerrada de nombre y cantidad de reservas, y detalle de contacto, pagos y reservas.
- Panel de reportes con ingresos, polleras más pedidas, reservas por mes y ocupación.
- Solicitudes del equipo agrupadas en una sección desplegable, con el mismo patrón que la reserva por teléfono.
- Hover suave en tarjetas y controles del área del equipo.
- Foto adicional en el carrusel principal de la portada.
- Láminas de la presentación final y capturas de respaldo en `docs/`.
- Pruebas unitarias del laboratorio.
- Skill del proyecto en `.opencode/skills/polleras-proyecto/SKILL.md`.
- Carpeta `specs/` con alcance, arquitectura, reglas de negocio, API y criterios de aceptación.
- AI Development Log en `specs/ai-log.md` y `docs/ai-development-log.md`.
- Diagramas de arquitectura original y final en `docs/arquitectura.md`.
- Este historial de cambios.

### Corregido

- Vitest excluye `.opencode` para no ejecutar pruebas de dependencias internas.
- `.gitignore` ignora `.opencode/node_modules`.

### Documentación

- Conteo de pruebas actualizado a 110.
- Checklist de entrega actualizado con los controles de calidad y los Issues creados.

## [2026-12-02]

### Agregado

- Suite de pruebas con Vitest y reporte de cobertura.
- Pruebas de reservas, correos y datos del catálogo.
- Paso de pruebas en la integración continua.

### Cambiado

- Cobertura de la lógica de `lib/` elevada a 65%.
- Configuración de ESLint ignora la carpeta de cobertura.

## [2026-12-01]

### Agregado

- Módulo de redes sociales.
- Contacto de WhatsApp actualizado.

### Cambiado

- Mejoras visuales del catálogo y de la experiencia de navegación.

## [2026-11-30]

### Cambiado

- Rediseño del catálogo y de la página de inicio.

## [2026-11-29]

### Agregado

- Flujo de corrección de solicitudes del equipo.
- Imagen de fondo en los llamados a la acción principales.

## [2026-11-28]

### Agregado

- Páginas modulares.
- Flujo de confirmación por correo.
- Nuevo nombre de marca.

## [2026-11-27]

### Agregado

- Módulos de alquiler y venta.
- Filtros por color, talla, estilo y técnica o categoría.
- Integración continua con lint, tipos y build.
- Documentación de puesta en marcha y validación de entradas.

## [2026-11-25]

### Agregado

- Proyecto inicial con Next.js.
- Catálogo y estructura base.
