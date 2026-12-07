# AI Development Log

## Propósito

Dejar constancia de cómo se trabajó con IA en el proyecto: qué decidió la persona, qué hizo cada agente, cómo se verificó y qué se aprendió. Sirve como evidencia para la entrega y para la presentación.

## Forma de trabajo

1. La persona define el objetivo y el alcance.
2. Se divide el trabajo en tareas pequeñas con un criterio de verificación.
3. Un agente propone o implementa; la persona revisa.
4. Se valida con lint, tipos, pruebas y build.
5. Se registra el cambio en Git con un mensaje claro.

## Herramientas

- Agentes con acceso a lectura y edición de archivos, terminal y ejecución de pruebas.
- Habilidades (skills) para tareas repetibles de documentación.
- Pruebas automatizadas con Vitest.
- Integración continua con GitHub Actions.

No se integró un servidor MCP propio dentro de la aplicación. El uso de herramientas de IA se dio en el proceso de desarrollo, no en el runtime del producto.

## Roles

| Rol | Tarea | Criterio de aceptación |
| --- | --- | --- |
| Análisis | Ordenar requerimientos y reglas. | Las reglas quedan en `specs/business-rules.md`. |
| Backend | Implementar lógica y datos. | Pasa tipos y pruebas. |
| Frontend | Construir páginas y estilos. | Pasa lint y build. |
| Pruebas | Escribir y ampliar pruebas. | Toda la suite en verde. |
| Documentación | Redactar specs y bitácoras. | Documentos completos y enlazados. |

## Fases y evidencia

### Fase 1. Base del producto

Se creó la aplicación con Next.js, el catálogo y las primeras rutas. La persona validó el alcance y la información de las polleras.

Evidencia: commits iniciales y `README.md`.

### Fase 2. Módulos de negocio

Se separaron alquiler y venta, se agregaron filtros y se sumó la agenda. La persona revisó las reglas de negocio.

Evidencia: `specs/business-rules.md`, `lib/catalogo.ts`, `lib/ventas.ts`.

### Fase 3. Correos y equipo

Se agregó el envío de correos, el enlace de confirmación firmado y el panel del equipo con clave.

Evidencia: `lib/correos.ts`, `app/api/confirmar-correo/route.ts`, `lib/acceso.ts`.

### Fase 4. Calidad

Se instaló Vitest, se escribieron pruebas y se conectó la suite a la integración continua.

Evidencia: `vitest.config.ts`, `lib/__tests__/`, `.github/workflows/ci.yml`.

### Fase 5. Documentación

Se crearon specs, diagramas, bitácoras y el historial de cambios.

Evidencia: `specs/`, `docs/`, `CHANGELOG.md`.

## Métricas de calidad

| Indicador | Valor |
| --- | --- |
| Grupos de pruebas | 10 |
| Pruebas automatizadas | 110 |
| Cobertura de líneas de `lib/` | 65% |
| Módulos con cobertura total | `acceso`, `catalogo`, `fechas`, `memoria`, `resenas`, `ventas` |
| Comandos de verificación | `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` |

## Decisiones apoyadas por IA

- Usar un bloqueo único por pollera y fecha para evitar dobles reservas.
- Mantener la lógica de negocio fuera de la interfaz para poder probarla.
- Usar un token HMAC en el enlace de confirmación del correo.
- Ofrecer un modo ejemplo con datos en memoria para demostraciones sin base de datos.

## Aprendizajes

- La IA acelera la escritura, pero las reglas de negocio deben quedar escritas y aprobadas por la persona.
- Sin pruebas, un cambio pequeño puede romper una regla crítica.
- Las tareas pequeñas con criterio de verificación producen mejores resultados que pedidos amplios.
- La documentación viva (specs y bitácora) reduce la dependencia de la memoria del agente.

## Limitaciones

- Las entradas anteriores a diciembre se reconstruyeron desde Git; no se guardaron los prompts completos.
- La cobertura de `correos.ts` y `reservas.ts` cubre la lógica en memoria, no una base de datos real.
- La integración de correo se probó con la lógica de tokens; el envío real depende de credenciales externas.

## Registro de cambios (nuevas modificaciones)

### [2026-12-06] Reglas profesionales y skill actualizada

- **Archivo(s) modificado(s):** `AGENTS.md`, `.opencode/skills/polleras-proyecto/SKILL.md`, `docs/plantilla-resumen-cambio.md`, `docs/ai-development-log.md`, `CHANGELOG.md`.
- **Qué se hizo:** Se incorporaron las Reglas de Desarrollo Profesional al archivo de contexto, se creó la plantilla de resumen de cambio y se alineó la skill del proyecto.
- **Por qué:** El estándar pide justificar decisiones, documentar el porqué y registrar cada cambio; la skill anterior decía "sin comentarios salvo que se pidan", lo cual contradecía la nueva regla.
- **Decisiones relevantes:** `AGENTS.md` conserva el bloque autogenerado de Next.js. La auditoría confirmó `strict: true`, cero usos de `any`, validación de entrada y `.env` ignorado. Se abrieron los issues #13, #14 y #15 para documentación y controles automáticos pendientes.
- **Verificación:** `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.
