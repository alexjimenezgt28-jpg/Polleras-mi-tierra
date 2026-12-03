# AI Development Log (resumen)

Registro de cómo se usó IA durante el proyecto. La persona actúa como directora; los agentes apoyan tareas concretas y cada aporte se revisa antes de integrarse.

## Roles de los agentes

| Rol | Apoyo que brinda |
| --- | --- |
| Agente de análisis | Ordena requerimientos, detecta reglas y propone alcance. |
| Agente backend | Implementa lógica de negocio, datos y correos. |
| Agente frontend | Construye páginas, componentes y estilos. |
| Agente de pruebas | Escribe pruebas y revisa cobertura. |
| Agente de documentación | Redacta specs, diagramas y bitácoras. |

## Bitácora

| Fecha | Agente | Objetivo | Resultado | Verificación |
| --- | --- | --- | --- | --- |
| 2026-11-25 | Análisis | Definir la idea y el alcance inicial. | App base con Next.js y catálogo inicial. | `npm run build` |
| 2026-11-27 | Backend | Separar alquiler y venta y agregar filtros. | Módulos `/alquiler` y `/ventas`, filtros por color, talla, estilo y técnica. | lint, tipos y build |
| 2026-11-27 | DevOps | Agregar integración continua. | Flujo de GitHub Actions con lint, tipos y build. | Ejecución del workflow |
| 2026-11-28 | Backend | Añadir correos y páginas modulares. | Envío de correos, confirmación firmada y rutas separadas. | Prueba manual del flujo |
| 2026-11-29 | Backend | Corregir solicitudes del equipo. | Edición de reservas con historial en notas. | Prueba manual |
| 2026-11-29 | Frontend | Mejorar llamados a la acción. | Portada con imagen de fondo y botones principales. | Revisión visual |
| 2026-11-30 | Frontend | Rediseñar el catálogo y el inicio. | Nuevo diseño modular y navegación. | `npm run build` |
| 2026-12-01 | Frontend | Agregar redes sociales y contacto. | Módulo `/redes-sociales` y contacto de WhatsApp. | Revisión visual |
| 2026-12-02 | Pruebas | Iniciar pruebas automatizadas. | Vitest, 53 pruebas y CI con `npm test`. | `npm test` |
| 2026-12-02 | Pruebas | Ampliar cobertura de negocio. | Pruebas de reservas, correos y datos del catálogo. | 101 pruebas en verde |
| 2026-12-02 | Documentación | Crear specs y bitácoras. | Carpeta `specs/`, `docs/` y `CHANGELOG.md`. | Revisión de contenido |
| 2026-12-03 | Pruebas | Agregar prototipo de laboratorio y estabilizar la suite. | Pruebas de laboratorio y exclusión de `.opencode` en Vitest. | 110 pruebas en verde |
| 2026-12-03 | Frontend | Reorganizar el área del equipo en pestañas. | Reservas, recordatorios, clientas y reportes dentro de `/equipo`. | lint, tipos, pruebas y build |

## Reglas de uso de IA

1. La persona define el objetivo y aprueba el alcance.
2. Cada agente recibe una tarea acotada y un criterio de verificación.
3. Ningún cambio se da por bueno sin pasar lint, tipos y pruebas.
4. Los commits distinguen el aporte humano del aporte del agente cuando aplica.
5. Las decisiones de negocio se documentan en `specs/` para que no dependan del agente.

## Nota

Las entradas anteriores a diciembre se reconstruyeron a partir del historial de Git y de los archivos del proyecto. Los prompts completos no se conservaron; aquí se resume el objetivo de cada intervención.
