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
| Grupos de pruebas | 15 |
| Pruebas automatizadas | 155 |
| Cobertura de líneas de `lib/` | 65% |
| Módulos con cobertura total | `acceso`, `catalogo`, `fechas`, `look`, `memoria`, `resenas`, `ventas` |
| Comandos de verificación | `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run check:secrets` |

## Decisiones apoyadas por IA

- Usar un bloqueo único por pollera y fecha para evitar dobles reservas.
- Mantener la lógica de negocio fuera de la interfaz para poder probarla.
- Usar un token HMAC con secreto dedicado en el enlace de confirmación del correo.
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

### [2026-12-09] Módulos separados, volver con historial y Look Builder destacado

- **Archivo(s) modificado(s):** `components/BotonVolver.tsx`, `components/CatalogoHub.tsx`, `app/catalogo/page.tsx`, `app/alquiler/page.tsx`, `app/ventas/page.tsx`, `app/look/page.tsx`, `components/PiePagina.tsx`, `components/Portada.tsx`, `components/Lookbook.tsx`, `components/LlamadoAccion.tsx`, `components/ComoFunciona.tsx`, `docs/ai-development-log.md`, `CHANGELOG.md`.
- **Qué se hizo:** `/catalogo` quedó como hub de módulos; Alquiler y Ventas ahora son páginas propias (`/alquiler`, `/ventas`) con su back button, filtros y facetas. El Look Builder se sumó como tercera tarjeta del hub con un tratamiento vino/oro distinto a las tarjetas de foto. `BotonVolver` ahora usa el historial del navegador y cae al destino explícito solo si no hay página anterior. Los enlaces internos apuntan directo a `/alquiler` y `/ventas`; los enlaces viejos con `?modulo=` redirigen conservando filtros.
- **Por qué (decisión técnica):** Navegar a rutas propias evita que el catálogo se expanda dentro del mismo scroll del hub y permite compartir enlaces de módulo. El back con `router.back()` respeta el recorrido real de la persona; el `href` sigue funcionando como red de seguridad cuando se abre una URL directa o en una pestaña nueva. Look Builder usa gradiente, borde oro y brillo animado solo con Tailwind, sin sumar dependencias.
- **Decisiones relevantes:** El histórico `?modulo=alquiler` y `?modulo=ventas` se mantiene como redirección compatible. Los filtros siguen viviendo en la URL de cada módulo. Las tarjetas de Alquiler y Ventas conservan el patrón visual existente; Look Builder rompe ese patrón a propósito para resaltar como experiencia.
- **Verificación:** `npm run lint`, `npm run typecheck`, `npm test` (14 grupos, 145 pruebas), `npm run build` (20 rutas). Pendiente validación visual en navegador de la nueva navegación.
- **Referencias:** Cambio local sobre `main`.

### [2026-12-09] Catálogo facetado por URL y limpieza de títulos pequeños

- **Archivo(s) modificado(s):** `app/catalogo/page.tsx`, `lib/catalogo-filtros.ts` (nuevo), `lib/filtros.ts`, `lib/__tests__/catalogo-filtros.test.ts` (nuevo), `lib/__tests__/filtros.test.ts`, `components/CatalogoHub.tsx`, `components/Catalogo.tsx`, `components/CatalogoVentas.tsx`, `components/FiltrosCatalogo.tsx`, `components/FilterDrawer.tsx` (nuevo), `components/BotonVolver.tsx`, `components/CabeceraModulo.tsx`, `components/Portada.tsx`, `components/Lookbook.tsx`, `components/Modulos.tsx`, `components/ComoFunciona.tsx`, `components/PreguntasFrecuentes.tsx`, `components/RedesSociales.tsx`, `components/SeccionCarrusel.tsx`, `components/PiePagina.tsx`, `components/PaginaLegal.tsx`, `app/look/page.tsx`, `app/preguntas/page.tsx`, `app/redes-sociales/page.tsx`, `docs/ai-development-log.md`, `CHANGELOG.md`.
- **Qué se hizo:** El catálogo ahora guarda los filtros en la URL, filtra y ordena en servidor, y entrega facetas calculadas para que el drawer solo muestre opciones válidas (incluido el rango de precio). Se rediseñó el drawer con checkboxes, tallas, swatches, orden y sliders con debounce. Además se eliminaron los títulos pequeños tipo “Catálogo”, “Colección 2026 · Panamá”, “La colección”, “Explora”, “Módulo social” y “Módulo de ayuda”; el catálogo conserva solo un botón “Volver” rediseñado y el resto de páginas mantienen sus títulos principales sin la etiqueta superior.
- **Por qué (decisión técnica):** Mantener el estado en `searchParams` permite compartir enlaces, usar atrás/adelante y evitar cargar todo el catálogo en cliente. Las facetas se calculan en el servidor ignorando la selección de su propia dimensión, así una opción no se oculta a sí misma. El botón de volver usa solo React, Next `Link` y Tailwind para no sumar dependencias; la píldora con acento vino y flecha animada da presencia sin competir con el contenido.
- **Decisiones relevantes:** Los parámetros son singulares y repetidos (`?color=Rojo&color=Azul&talla=M&precioMin=...&precioMax=...&orden=...`). `router.replace(..., { scroll: false })` evita saltos y ruido en el historial. Se quitó el auto-cierre del drawer por `onMouseLeave`; ahora cierra con overlay, X o Escape. El catálogo abre la colección automáticamente si llega con filtros u orden activo.
- **Verificación:** `npm run lint`, `npm run typecheck`, `npm test` (14 grupos, 145 pruebas), `npm run build` (20 rutas). Pendiente validación visual final del drawer y de los enlaces de filtros en navegador.
- **Referencias:** Trabajo local sobre `feat/actual-diseno-2026`.

### [2026-12-08] Drawer de filtros premium y orden por precio

- **Archivo(s) modificado(s):** `lib/filtros.ts` (nuevo), `components/FilterDrawer.tsx` (nuevo), `components/FiltrosCatalogo.tsx`, `components/Catalogo.tsx`, `components/CatalogoVentas.tsx`, `lib/__tests__/filtros.test.ts` (nuevo), `docs/ai-development-log.md`, `CHANGELOG.md`.
- **Qué se hizo:** Se reemplazó el filtro por un drawer lateral de 350 px con overlay, header fijo, acordeones animados y radios personalizados; se agregó orden por destacados, precio ascendente y descendente en alquiler y venta; el cierre por `onMouseLeave` se suspende mientras un radio o input conserva el foco.
- **Por qué (decisión técnica):** Se usó React + Tailwind nativo (sin Radix/Headless) para no sumar dependencias; los acordeones usan `grid-rows` e `inert` para animar sin dejar opciones ocultas en el recorrido de teclado. El orden se aisló en `lib/filtros.ts` como función pura para probarlo y compartirlo entre ambos catálogos.
- **Decisiones relevantes:** `orden` vive dentro de `Filtros` pero no cuenta como filtro activo. El auto-cierre no ocurre si el foco está en un `input`, `select` o `textarea` del panel; después de elegir un radio, la persona debe cerrar con X, overlay, Escape o "Ver resultados". El drawer se enfoca a sí mismo al abrir y devuelve el foco al disparador al cerrar.
- **Verificación:** `npm run lint`, `npm run typecheck`, `npm test` (134 pruebas, 13 grupos), `npm run build` (20 rutas). Servidor de desarrollo verificado con HTTP 200 en `/catalogo`.

### [2026-12-06] Reglas profesionales y skill actualizada

- **Archivo(s) modificado(s):** `AGENTS.md`, `.opencode/skills/polleras-proyecto/SKILL.md`, `docs/plantilla-resumen-cambio.md`, `docs/ai-development-log.md`, `CHANGELOG.md`.
- **Qué se hizo:** Se incorporaron las Reglas de Desarrollo Profesional al archivo de contexto, se creó la plantilla de resumen de cambio y se alineó la skill del proyecto.
- **Por qué:** El estándar pide justificar decisiones, documentar el porqué y registrar cada cambio; la skill anterior decía "sin comentarios salvo que se pidan", lo cual contradecía la nueva regla.
- **Decisiones relevantes:** `AGENTS.md` conserva el bloque autogenerado de Next.js. La auditoría confirmó `strict: true`, cero usos de `any`, validación de entrada y `.env` ignorado. Se abrieron los issues #13, #14 y #15 para documentación y controles automáticos pendientes.
- **Verificación:** `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

### [2026-12-07] Seguridad crítica + páginas legales + consentimiento

- **Archivo(s) modificado(s):** `lib/legal-contenido.ts` (nuevo), `components/PaginaLegal.tsx` (nuevo), `components/CheckboxConsentimiento.tsx` (nuevo), `lib/consentimiento.ts` (nuevo), `app/terminos/page.tsx`, `app/privacidad/page.tsx`, `app/cookies/page.tsx`, `app/reembolso/page.tsx` (nuevos), `app/actions.ts`, `components/FormularioReserva.tsx`, `components/PiePagina.tsx`, `app/laboratorio/page.tsx`, `app/acciones-laboratorio.ts`, `.gitignore`, `docs/seguridad-legal/`.
- **Qué se hizo:** Se crearon las políticas de Términos, Privacidad (Ley 81/2019, ANTAI), Cookies y Reembolso (depósito no reembolsable) con el diseño del sitio; se agregó doble checkbox obligatorio y separado en la reserva con registro trazable de consentimiento (fecha, IP, navegador, versión y hash); y se protegió `/laboratorio` y sus acciones con sesión de equipo.
- **Por qué (decisión técnica):** El laboratorio exponía datos personales y financieros reales sin autenticación (crítico) y no existía evidencia de aceptación legal. Se centralizó el texto legal en un módulo versionado para poder hashear exactamente lo aceptado y demostrar consentimiento ante la autoridad. El log se guarda en `data/consentimientos.jsonl` (ignorado por git por contener datos personales) y degrada a memoria si falla el disco, sin romper la reserva.
- **Decisiones relevantes:** `DATOS_RESPONSABLE` en `lib/legal-contenido.ts` tiene datos pendientes (razón social y correo oficial) que deben completarse antes de publicar. Las fotos son del negocio pero falta cesión escrita de las personas (ver `docs/seguridad-legal/derechos-de-imagen.md`, incluye plantilla).
- **Verificación:** `npm run lint`, `npm run typecheck`, `npm test` (110 pruebas), `npm run build` (4 páginas legales estáticas).

### [2026-12-07] Fases 2, 4, 5 y 6 completadas

- **Archivo(s) modificado(s):** `src/prisma/contract.prisma`, `src/prisma/contract.json`, `src/prisma/contract.d.ts`, `migrations/app/refs/db.json` y snapshot nuevo, `lib/consentimiento.ts`, `lib/acceso.ts`, `lib/limite-intentos.ts` (nuevo), `app/actions.ts`, `app/acciones-laboratorio.ts`, `app/equipo/page.tsx`, `app/laboratorio/page.tsx`, `components/CheckboxConsentimiento.tsx`, `lib/reservas.ts`, `lib/correos.ts`, `next.config.ts`, `lib/whatsapp.ts` (nuevo), `lib/contacto.ts`, `components/BotonWhatsApp.tsx`, `.env` (no versionado), `lib/__tests__/*`.
- **Qué se hizo:** (1) Se agregó el modelo `Consentimiento` a la base de datos (una fila por documento) y se llevó el doble checkbox a los formularios internos de `/equipo` y a la cita de prueba. (2) Se cambió la sesión del equipo a un token firmado con vencimiento validado en servidor, comparación del código en tiempo constante y límite de 5 intentos por IP. (3) El depósito se reconcilia contra el precio vigente del catálogo. (4) Se quitó el secreto HMAC por defecto y se exige `SECRETO_CONFIRMACION`. (5) Se validan longitudes, horas y montos. (6) Se agregaron cabeceras de seguridad (CSP, HSTS, nosniff, frame-ancestors, Permissions-Policy) y se separaron las utilidades de WhatsApp del módulo que lee variables de entorno.
- **Por qué (decisión técnica):** La cookie anterior era un hash estático sin caducidad del lado del servidor: copiada una vez, servía para siempre. Firmar el vencimiento con HMAC y validarlo en servidor cierra ese replay. El rate limit por IP frena fuerza bruta. Reconciliar el monto evita cobros fuera de rango. El secreto dedicado separa la firma de correos de la clave de acceso. Las cabeceras son defensa en profundidad barata. El modelo en base de datos hace consultable y auditable la evidencia de consentimiento.
- **Decisiones relevantes:** La tabla se creó con `prisma db init` (operación aditiva) porque el proyecto no usa migraciones versionadas. El archivador JSONL se conserva como respaldo si falla la base. El rate limit es en memoria del proceso; con varias instancias habría que usar un almacén compartido. La rotación del código de equipo y del secreto de confirmación se hizo en `.env` local; las claves de correo y la contraseña de la base deben rotarse en sus proveedores (ver `docs/seguridad-legal/rotacion-credenciales.md`).
- **Verificación:** `npm run lint`, `npm run typecheck`, `npm test` (115 pruebas), `npm run build`.

### [2026-12-07] Look Builder, guía de contribución y diagrama ER

- **Archivo(s) modificado(s):** `lib/look.ts` (nuevo), `components/LookBuilder.tsx` (nuevo), `app/look/page.tsx` (nuevo), `components/CatalogoHub.tsx`, `lib/reservas.ts`, `app/actions.ts`, `lib/__tests__/look.test.ts` (nuevo), `lib/__tests__/reservas.test.ts`, `CONTRIBUTING.md` (nuevo), `docs/arquitectura.md`, `README.md`, `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Qué se hizo:** Se agregó el Look Builder en `/look`: la clienta elige pollera, modalidad (sola o con prendas y tembleques) y accesorios, y ve el desglose y el total en tiempo real en un carrito lateral. La solicitud reutiliza `solicitarReserva` y guarda el resumen del look en las notas de la reserva. Se enlazó desde el módulo de alquiler. Además se creó `CONTRIBUTING.md` (entorno, ramas, commits, gates, Prisma 8, secreto y bitácoras), se agregó el diagrama ER Mermaid a `docs/arquitectura.md`, y se actualizaron README y CHANGELOG.
- **Por qué (decisión técnica):** El catálogo ya distinguía `precioSola` y `precioCombo`, y el combo incluye camisa, enagua y tembleques. La lógica de precios se aisló en `lib/look.ts` (funciones puras) para probarla y para que la interfaz no pueda inventar totales. El servidor recalcula el resumen desde las mismas reglas: los accesorios desconocidos se ignoran y la longitud de la nota se limita a 400 caracteres. Guardar el detalle en `notas` evita crear una tabla nueva mientras los accesorios reales no estén cargados en `ACCESORIO`/`POLLERA_ACCESORIO`.
- **Decisiones relevantes:** El Look Builder usa un catálogo fijo en `lib/look.ts` porque las tablas de accesorios existen pero no tienen datos ni lecturas. En modo combo los accesorios incluidos se muestran marcados y deshabilitados, con precio 0, para que el total sea transparente. El resumen se envía como campo oculto y se valida en servidor. `DatosReserva` ahora acepta `notas`, que antes se descartaba.
- **Verificación:** `npm run lint`, `npm run typecheck`, `npm test` (123 pruebas, 11 grupos), `npm run build`.

### [2026-12-07] Botones de volver con destino explícito

- **Archivo(s) modificado(s):** `components/BotonVolver.tsx` (nuevo), `components/CabeceraModulo.tsx`, `components/PaginaLegal.tsx`, `app/look/page.tsx`, `app/catalogo/page.tsx`, `app/preguntas/page.tsx`, `app/redes-sociales/page.tsx`, `app/equipo/page.tsx`, `app/hoy/page.tsx`, `app/calendario/page.tsx`, `app/laboratorio/page.tsx`, `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Qué se hizo:** Se creó un botón de retorno reutilizable que indica el destino ("Volver a Alquiler", "Volver al área del equipo", etc.) y se colocó en el Look Builder, los módulos públicos, las páginas legales y los paneles internos. En `/equipo` se corrigió el enlace del menú para que apunte al catálogo real.
- **Por qué (decisión técnica):** Un "atrás" genérico del navegador puede sacar a la clienta del flujo o devolverla a una pestaña equivocada. El destino explícito evita ambigüedad y mantiene la navegación consistente; el componente centraliza el estilo y la accesibilidad.
- **Decisiones relevantes:** El Look Builder vuelve a `/catalogo?modulo=alquiler` (no a `/alquiler`, que redirige) para aterrizar en la pestaña de alquiler. Los paneles internos vuelven a `/equipo`, manteniendo el contexto de sesión. En el laboratorio se usa la variante clara porque el encabezado es oscuro.
- **Verificación:** `npm run lint`, `npm run typecheck`, `npm test` (123 pruebas), `npm run build`.

### [2026-12-07] Gobernanza Microsoft, pendientes de la clienta y skill formal

- **Archivo(s) modificado(s):** `LICENSE` (nuevo), `SECURITY.md` (nuevo), `CONTRIBUTING.md`, `AGENTS.md`, `.opencode/skills/polleras-gobernanza/SKILL.md` (nuevo), `.opencode/skills/polleras-proyecto/SKILL.md`, `docs/pendientes-cliente.md` (nuevo), `docs/decisions.md` (nuevo), `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Qué se hizo:** Se adoptó el estándar de `microsoft/repo-templates`: licencia MIT, guía de contribución con reporte de errores, propuestas, flujo de PR y CLA implícita, y política de seguridad con canal privado. Se creó una skill formal de gobernanza y se registraron los datos que solo puede entregar la clienta, con prioridades y marcadores provisionales.
- **Por qué (decisión técnica):** el proyecto se usa para un negocio real y necesita reglas públicas de licencia, contribución y seguridad. Separar la gobernanza en una skill evita que cada sesión improvise archivos o invente datos de la clienta. Documentar los pendientes permite avanzar sin bloquear el desarrollo y saber exactamente qué falta antes de publicar.
- **Decisiones relevantes:** el correo `seguridad@pollerasdemitierra.com` queda **provisional**; el canal válido hoy es GitHub Security Advisories. La licencia es MIT y el envío de un PR constituye aceptación (CLA implícita). Los pendientes bloqueantes (🔴) están en `docs/pendientes-cliente.md`. Quedan por crear `CODE_OF_CONDUCT.md`, `SUPPORT.md` y las plantillas de `.github/`.
- **Verificación:** revisión de enlaces y contenido; sin cambios de código, por lo que los quality gates previos (lint, typecheck, 123 pruebas, build) siguen vigentes.

### [2026-12-07] Análisis de estado, temas aplicados y checklist

- **Archivo(s) modificado(s):** `docs/estado-entrega.md` (nuevo), `docs/temas-aplicados.md` (nuevo), `docs/checklist-entrega.md`, `docs/presentacion.md`, `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Qué se hizo:** Se extrajeron los requisitos del documento del Proyecto Final y se contrastaron con el repositorio. Se documentó el avance por entregable y por fase del ciclo, con un avance técnico estimado de ~82 % y ~72 % ponderado por la rúbrica 40/60. Se creó el mapeo de conceptos del semestre a evidencia y se actualizó el guion de presentación a 123 pruebas, Look Builder, legal y seguridad. El checklist se corrigió para reflejar el estado real: trabajo sin commit, PR sin revisión/merge, presentación desactualizada, demo sin ensayar y despliegue pendiente.
- **Por qué (decisión técnica):** La presentación y las respuestas valen 60 % de la nota; sin un diagnóstico explícito se corría el riesgo de invertir tiempo en detalles de bajo impacto. El checklist anterior marcaba como completas tareas que no lo estaban (árbol limpio, rama subida), lo que podía ocultar bloqueos antes de la entrega. El mapeo de temas permite defender con evidencia cada concepto del curso.
- **Decisiones relevantes:** Se mantienen 5 láminas y 4 minutos. La demo incorpora el Look Builder y el consentimiento para mostrar las funciones nuevas. El PPTX y el PDF quedan pendientes de regenerar. La guía no enumera los 16 laboratorios, así que el mapeo cubre los conceptos explícitos y marca como "Confirmar" los específicos de laboratorio.
- **Verificación:** lectura del `.docx` extraído, auditoría de `git`/`gh` (PR #12, Issues y commits), revisión de specs, presentación y capturas. Sin cambios de código; los quality gates previos (lint, typecheck, 123 pruebas, build) siguen vigentes.

### [2026-12-07] Cierre de gobernanza: conducta, soporte y plantillas

- **Archivo(s) modificado(s):** `CODE_OF_CONDUCT.md` (nuevo), `SUPPORT.md` (nuevo), `.github/ISSUE_TEMPLATE/bug_report.md` (nuevo), `.github/ISSUE_TEMPLATE/feature_request.md` (nuevo), `.github/ISSUE_TEMPLATE/config.yml` (nuevo), `.github/PULL_REQUEST_TEMPLATE.md` (nuevo), `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Qué se hizo:** Se adoptó el Contributor Covenant 2.1 en español como Código de Conducta, se creó una guía de soporte con canales y tiempos de respuesta, y se agregaron las plantillas de Issue (error y mejora), la configuración de contacto y la plantilla de Pull Request. Se enlazaron conducta, soporte, seguridad y licencia desde el README y la guía de contribución.
- **Por qué (decisión técnica):** El estándar de gobernanza exige un canal claro para conducta y soporte, y las plantillas reducen reportes incompletos y evitan que se publiquen vulnerabilidades o datos personales en Issues públicos. Mantener los enlaces en README y CONTRIBUTING evita documentos huérfanos.
- **Decisiones relevantes:** El correo `seguridad@pollerasdemitierra.com` sigue marcado como **provisional**; el canal válido hoy es GitHub Security Advisories. La plantilla de PR exige el prefijo `[Humano]`/`[Agente]`, los cuatro quality gates y la revisión de datos sensibles. Las plantillas usan el repositorio `alexjimenezgt28-jpg/Polleras-mi-tierra`.
- **Verificación:** revisión de enlaces y contenido; no se modificó código, por lo que los quality gates previos (lint, typecheck, 123 pruebas, build) siguen vigentes.

### [2026-12-10] Animaciones de UI, navbar inteligente y feedback de "Mi selección"

- **Archivo(s) modificado(s):** `components/Reveal.tsx` (nuevo), `components/PanelLateral.tsx` (nuevo), `components/PageTransition.tsx` (nuevo), `components/Encabezado.tsx`, `components/Portada.tsx`, `components/Modulos.tsx`, `components/Lookbook.tsx`, `components/LlamadoAccion.tsx`, `components/CatalogoHub.tsx`, `components/Catalogo.tsx`, `components/CatalogoVentas.tsx`, `components/TarjetaPolleraCarrusel.tsx`, `components/ModalSeleccionColeccion.tsx`, `app/layout.tsx`, `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Qué se hizo:** Se animó la interfaz con `framer-motion`: primitivas `Reveal`/`Stagger`/`StaggerItem` para aparición al hacer scroll y cascadas; tarjetas del catálogo y módulos con hover de elevación, zoom de imagen y sombra; parallax en el hero; fundido entre páginas; nombre de marca que se desvanece al scrollear; barra que se oculta al bajar y reaparece al subir; y menú lateral animado con todos los módulos. El guardado en una colección ahora muestra un check verde efímero antes de cerrar el modal.
- **Por qué (decisión técnica):** `framer-motion` ya estaba instalado, así que se evitó agregar dependencias. Las primitivas centralizan duración (`0.5s`), desplazamiento (`y:20`), `viewport once` y respeto a `prefers-reduced-motion` para que la experiencia sea consistente y accesible. Las transiciones usan solo opacidad para no romper `position: sticky` del encabezado. El feedback visual del guardado reduce la incertidumbre de si la prenda quedó en la colección.
- **Decisiones relevantes:** Nada se commiteó ni se subió: todo queda local. `MiCloset`, `BotonFavorito`, `useCloset` y `lib/favoritos.ts` ya existían sin commit de una sesión previa y se reutilizan como sistema único de "Mi selección". `PageTransition` envuelve `{children}` en `app/layout.tsx`; si se agrega otro `AnimatePresence` global en el futuro, revisar que no se aniden transiciones. Las animaciones respetan `useReducedMotion`.
- **Verificación:** `npm run lint` (0 errores; 2 avisos previos en `lib/favoritos.ts`), `npm run typecheck`, `npm test` (145 pruebas), `npm run build` (21 rutas) y smoke test de `/`, `/catalogo`, `/ventas`, `/alquiler` y `/mi-closet` con HTTP 200 en `localhost:3001`.

### [2026-12-10] Versión definitiva: ficha enfocada, inicio renovado y notificaciones de Mis polleras

- **Archivo(s) modificado(s):** `components/ModalFicha.tsx` (nuevo), `components/HistoriaOficio.tsx` (nuevo), `components/Lookbook.tsx`, `app/page.tsx`, `components/Catalogo.tsx`, `components/CatalogoVentas.tsx`, `components/Portada.tsx`, `components/LlamadoAccion.tsx`, `components/PanelLateral.tsx`, `components/Modulos.tsx`, `components/Encabezado.tsx`, `components/MiCloset.tsx`, `components/ModalSeleccionColeccion.tsx`, `components/BotonFavorito.tsx`, `app/mi-closet/page.tsx`, `lib/favoritos.ts`, `lib/__tests__/favoritos.test.ts` (nuevo), `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Qué se hizo:** (1) "Ver ficha" abre un modal dedicado que oculta el resto del catálogo, con cierre por Escape, fondo y botón, bloqueo de scroll y foco inicial. (2) El menú lateral queda con Catálogo, Look Builder, Redes y Preguntas: se quitaron Alquiler, Ventas y la entrada de Mis polleras; también se quitó "Abrir módulo" de las tarjetas de inicio. (3) Toda la interfaz pasó de "Mi selección" a "Mis polleras" y se eliminó "Copiar resumen". (4) Los CTA "Ver polleras disponibles" apuntan al catálogo unificado. (5) El Lookbook se reescribió como vitrina interactiva con auto-avance, pausa al pasar el cursor y selector de miniaturas; se agregó la sección `HistoriaOficio` con cinta de técnicas, parallax y pasos animados. (6) Se agregó un sistema de notificaciones: el header muestra solo piezas nuevas, cada lista muestra su contador y las piezas no revisadas llevan la marca "Nueva"; al volver de una lista se marca como vista y el aviso se apaga.
- **Por qué (decisión técnica):** La ficha inline competía con el resto del catálogo y los "similares" dispersaban la atención; el modal enfocado reduce la decisión a una sola pieza. El menú lateral tenía entradas redundantes con el catálogo y el header, así que se priorizó una navegación corta. Las notificaciones se guardan en el mismo `Closet` (`vistos: string[]`) para reutilizar `useSyncExternalStore` y el evento `polleras:closet`, evitando otra fuente de verdad. Los datos viejos sin campo `vistos` se marcan como vistos al migrar para no disparar avisos falsos; una pieza recién agregada se quita de `vistos` y vuelve a ser nueva.
- **Decisiones relevantes:** Nada se commiteó ni se subió. La marca "Nueva" se calcula con una instantánea de `vistos` dentro de la vista de la lista, y el aviso se apaga al pulsar "Volver a mis listas" (no al abrir), para que la clienta alcance a ver qué piezas son nuevas. Si navega fuera sin volver, el aviso permanece. Las piezas repetidas en dos listas cuentan una sola vez en el header, pero cada lista conserva su propio indicador. Se agregaron 5 pruebas puras para la lógica de vistos.
- **Verificación:** `npm run lint` (0 errores; 2 avisos previos), `npm run typecheck`, `npm test` (150 pruebas, 15 archivos), `npm run build` (21 rutas).

### [2026-12-11] Auditoria QA de UI, animaciones y botones

- **Archivo(s) modificado(s):** `components/BotonFavorito.tsx`, `docs/ai-development-log.md`, `CHANGELOG.md`.
- **Que se hizo:** Se audito la interfaz contra los bloques de UI/UX y animaciones. Se confirmo que "Ver detalle" en `MiCloset` abre un modal (no una pestaña), que `CatalogoVentas` muestra el badge "Vendida", atenua la foto y ofrece "Comprar / Adquirir", y que framer-motion, parallax, cascadas, hover, fundido entre paginas y navbar inteligente ya estaban implementados. Se completo el feedback del carrito en `BotonFavorito`: al pasar una pieza de ausente a guardada, el icono rebota y se convierte en check verde durante 1.6 s.
- **Por que (decision tecnica):** El estado de "guardada" ya era observable con `useSyncExternalStore`; detectar la transicion `false -> true` evita añadir otra fuente de verdad o acoplar el boton al modal. El temporizador y su limpieza mantienen el feedback efimero y seguro ante desmontajes; `role="status"` anuncia el guardado a lectores de pantalla.
- **Decisiones relevantes:** Los botones auditados tienen `onClick`, `onSubmit` o `action`; no se encontraron botones muertos. Los enlaces de navegacion apuntan a rutas existentes (`/alquiler`, `/ventas`, `/mi-closet`, `/equipo`, `/catalogo`, `/look`). No se hizo commit ni push.
- **Verificacion:** `npm run lint` (0 errores; 2 avisos previos en `lib/favoritos.ts`), `npm run typecheck`, `npm test` (150 pruebas, 15 archivos) y `npm run build` (21 rutas).

### [2026-12-11] Accesibilidad para personas mayores: fotos, ficha y contexto

- **Archivo(s) modificado(s):** `components/Catalogo.tsx`, `components/CatalogoVentas.tsx`, `components/TarjetaPolleraCarrusel.tsx`, `components/MiCloset.tsx`, `components/FichaArticulo.tsx`, `components/ModalFicha.tsx`, `components/PanelLateral.tsx`, `app/look/page.tsx`, `app/mi-closet/page.tsx`, `app/globals.css`, `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Que se hizo:** (1) Las fotos de las tarjetas de alquiler, venta, carruseles y Mis polleras ahora abren la ficha o el detalle al hacer clic, sin tocar el boton de favorito (se detiene la propagacion). (2) El contenido del modal se reorganizo en pestanas "Detalles" e "Historia", con secciones de Descripcion, Detalles de la pieza y Cuidados, separadores y vinetas; la tipografia subio a `text-base` con `leading-relaxed`. (3) Se agrego un banner con imagen y tres pasos entre el encabezado y el formulario del Look Builder. (4) Se quito "Look Builder" del menu lateral porque ya se accede desde el Catalogo. (5) Look Builder y Mis polleras estrenan fondos con gradiente calido y un patron geometrico tenue.
- **Por que (decision tecnica):** La clienta objetivo (50+) necesita areas de clic amplias y texto comodo; hacer clickeable la foto completa reduce precision requerida sin anadir botones extra, y la ficha por pestanas evita parrafos apiñados. El `stopPropagation` en el contenedor del favorito impide que guardar una pieza abra la ficha por accidente. Los fondos con patron se implementaron como clases CSS reutilizables (`.fondo-look`, `.fondo-closet`) con data-URI SVG para no cargar imagenes adicionales ni afectar el rendimiento.
- **Decisiones relevantes:** No se uso `role="button"` en la foto para no anidar controles interactivos; la accesibilidad por teclado sigue cubierta por el boton existente "Ver ficha completa". El menu lateral queda con Inicio, Catalogo, Redes y Preguntas; el acceso al Look Builder se conserva en el hub del Catalogo y en el banner. No se hizo commit ni push.
- **Verificacion:** `npm run typecheck`, `npm run lint` (0 errores; 2 avisos previos en `lib/favoritos.ts`), `npm test` (150 pruebas, 15 archivos), `npm run build` (21 rutas) y smoke test HTTP 200 en `/`, `/look`, `/mi-closet`, `/catalogo`, `/alquiler` y `/ventas`.

### [2026-12-13] Entrega final: diagrama original y publicacion en rama

- **Archivo(s) modificado(s):** `docs/arquitectura.md`, `docs/arquitectura-alto-nivel-original.png` (nuevo), `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Que se hizo:** Se incorporo al repositorio la imagen del diagrama de arquitectura de alto nivel original (`ARQ ALT NIVEL.png`, enviado al profesor al inicio del semestre) y se enlazo en `docs/arquitectura.md` junto al diagrama final y el modelo ER. Ademas, se agrupa y publica todo el trabajo pendiente (Look Builder, Mi Closet, favoritos, notificaciones, legal y seguridad) en la rama de entrega `feat/entrega-final-2026` con su Pull Request.
- **Por que (decision tecnica):** La guia del Proyecto Final exige mostrar la arquitectura de alto nivel original y la final; conservar el PNG tal como se entrego da evidencia fiel del punto de partida, mientras que el diagrama Mermaid sigue siendo la version editable. Mantener la imagen dentro de `docs/` evita depender de una carpeta externa al repositorio y garantiza que el evaluador la vea.
- **Decisiones relevantes:** El PNG se guarda con nombre descriptivo (`arquitectura-alto-nivel-original.png`) para no depender de espacios ni mayusculas. El trabajo se publica en la rama `feat/entrega-final-2026`; el merge a `main` queda como paso de revision humana del PR, lo que deja evidencia de code review.
- **Verificacion:** `npm run lint` (0 errores; 2 avisos previos), `npm run typecheck`, `npm test` (155 pruebas, 15 archivos) y `npm run build` (22 rutas).
- **Referencias:** PR de entrega final; Issue #7.

### [2026-12-13] Corregir instalacion de CI (npm install)

- **Archivo(s) modificado(s):** `.github/workflows/ci.yml`, `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Que se hizo:** Se cambio el paso de instalacion del workflow de `npm ci` a `npm install --no-audit --no-fund`.
- **Por que (decision tecnica):** El `package-lock.json` se genera en Windows y omite dependencias opcionales de otra plataforma (paquetes `wasm32` como `@emnapi/core` y `@emnapi/wasi-threads`); en Linux `npm ci` valida el lockfile de forma estricta y falla de inmediato. `npm install` resuelve esas dependencias en el runner sin romper el resto de los quality gates.
- **Decisiones relevantes:** Se mantiene el resto del pipeline (lint, typecheck, test y build) sin cambios. Es una solucion documentada al bug de npm con dependencias opcionales multiplataforma; si se estandariza el entorno de desarrollo, se puede volver a `npm ci`.
- **Verificacion:** el workflow vuelve a ejecutarse en el PR y debe quedar en verde. Localmente los cuatro quality gates ya pasaron.
- **Referencias:** PR #16.

### [2026-12-13] Cierre de specs y controles automáticos (Issues #13, #14, #15)

- **Archivo(s) modificado(s):** `specs/business-rules.md`, `specs/acceptance-criteria.md`, `eslint.config.mjs`, `scripts/scan-secrets.mjs` (nuevo), `package.json`, `.github/workflows/ci.yml`, `.env.example`, `README.md`, `AGENTS.md`, `lib/catalogo-db.ts`, `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Que se hizo:** Se reescribieron las reglas de negocio y los criterios de aceptación para cubrir Look Builder, Mis polleras, notificaciones, confirmación por enlace y consentimiento (RN-50..82, CA-21..52). Se documento `SECRETO_CONFIRMACION` en `.env.example` y README. Se agrego `@typescript-eslint/no-explicit-any` como error y un escaneo de secretos (`npm run check:secrets`) que corre en CI sobre los archivos versionados y bloquea un `.env` filtrado. Se explicaron con comentarios del "porqué" los puntos no obvios de `lib/catalogo-db.ts`.
- **Por que (decision tecnica):** Las specs eran la evidencia documental de los módulos nuevos y estaban desfasadas respecto al codigo. Bloquear `any` en CI protege el tipado estricto que ya exige `AGENTS.md`. El escaneo de secretos es un script sin dependencias que usa `git ls-files`, para no sumar otra herramienta al pipeline; detecta llaves de alta señal (privadas, AWS, GitHub, Slack, Google, Stripe, Resend) y un `.env` versionado.
- **Decisiones relevantes:** Se ignora `scripts/**` en ESLint porque es un script de Node fuera del bundle. La plantilla `docs/plantilla-resumen-cambio.md` ya estaba creada y referenciada, por lo que el Issue #14 queda cerrado como completado. Los Issues #13 y #15 se cierran con la evidencia de este cambio.
- **Verificacion:** `npm run lint` (0 errores; 2 avisos previos en `lib/favoritos.ts`), `npm run typecheck`, `npm test` (155 pruebas, 15 archivos), `npm run build` (22 rutas) y `npm run check:secrets` (sin hallazgos).
- **Referencias:** PR #16; Issues #13, #14 y #15.

### [2026-12-13] Limpieza de avisos de lint en favoritos

- **Archivo(s) modificado(s):** `lib/favoritos.ts`, `eslint.config.mjs`, `CHANGELOG.md`, `docs/ai-development-log.md`.
- **Que se hizo:** Se elimino la constante `CLAVE_LEGADA`, que no se usaba en ninguna parte, y se configuro `@typescript-eslint/no-unused-vars` para ignorar variables y argumentos con prefijo `_` (por ejemplo `_omit` al quitar `listaId` con destructuring). `npm run lint` queda en 0 problemas.
- **Por que (decision tecnica):** La clave v1 no se lee en ningun modulo (la migracion es por forma de datos, no por clave), asi que la constante era codigo muerto. El prefijo `_` es la convencion estandar para valores descartados a proposito; declararlo en ESLint evita reescribir el destructuring y deja la intencion clara.
- **Verificacion:** `npm run lint` (0 problemas), `npm run typecheck`, `npm test` (155 pruebas, 15 archivos), `npm run build` (22 rutas), `npm run check:secrets` (sin hallazgos) y smoke test HTTP 200 en `/`, `/catalogo`, `/alquiler`, `/ventas`, `/look`, `/mi-closet`, `/terminos` y `/privacidad`.
- **Referencias:** Continuacion de PR #17 (ya fusionado); Issue #7 sigue abierto.

### [2026-12-14] Respuestas de defensa y actualizaci?n de presentaci?n (local)

- **Archivo(s) modificado(s):** `docs/presentacion.md`, `docs/presentacion-final.pptx` (regenerado), `docs/presentacion-final.pdf` (regenerado), `docs/temas-aplicados.md`, `docs/checklist-entrega.md`, `docs/estado-entrega.md`, `docs/ai-development-log.md`.
- **Qu? se hizo:** Se prepararon respuestas cortas por categor?a (arquitectura, reglas de negocio, multiagentes/skills, pruebas, seguridad) en `docs/presentacion.md`. Se actualiz? el guion a 155 pruebas/15 archivos y se regeneraron PPTX/PDF (5 l?minas). Se dej? evidencia de code review visible en PRs #12/#16/#17 (comentarios en GitHub). Se mape? `docs/temas-aplicados.md` a Lab 1?16 con evidencia.
- **Por qu? (decisi?n t?cnica):** La r?brica eval?a presentaci?n (60%) y evidencias (temas aplicados, code review). Las respuestas agrupadas reducen riesgo en preguntas; regenerar PPTX/PDF evita contradicciones con el estado real (155 pruebas, Look Builder, legal/seguridad). Los cambios se mantienen locales porque el usuario indic? que no requiere subir nada p?blico a?n para la presentaci?n.
- **Decisiones relevantes:** El PDF se regener? con fallback de ReportLab (PowerPoint COM no disponible en el entorno); el PPTX es la fuente editable y puede exportarse a PDF desde PowerPoint para mayor fidelidad visual. No se hizo commit/push.
- **Feedback del ensayo (Issue #7, pendiente de ejecutar):** preparar demo en modo ejemplo (`npm run dev` sin BD), cronometrar 4 min, validar flujo cat?logo ? Look Builder ? solicitud con consentimiento ? confirmar dep?sito ? fecha ocupada. Puntos a observar/registrar tras el ensayo: tiempo real por bloque, claridad de la regla "la fecha se aparta solo al confirmar dep?sito", respuesta a preguntas sobre datos legales pendientes de la clienta y manejo de plan B (capturas en `docs/capturas/`).
- **Verificaci?n:** `npm test` pas? antes (155 pruebas, 15 archivos). PPTX generado con 5 l?minas; PDF regenerado (5 p?ginas). Revisi?n manual de contenido de la presentaci?n.
- **Referencias:** PRs #12/#16/#17 (code review), Issue #7.

## [2026-12-14] Datos reales: ventas desde BD + plantilla de carga

- **Archivo(s) modificado(s):** src/prisma/contract.prisma, src/prisma/contract.json, src/prisma/contract.d.ts, lib/catalogo-db.ts, pp/ventas/page.tsx, scripts/seed-datos-reales.sql
- **Qué se hizo:** Se agregó el modelo PrendaVenta y la lectura obtenerPrendasVenta() (BD con fallback a ejemplo); /ventas ahora usa datos reales cuando hay conexión. Se añadió plantilla SQL para cargar usuaria, polleras y prendas reales.
- **Por qué (decisión técnica):** El alquiler ya leía BD; ventas estaba hardcodeado. Se separó PrendaVenta de Pollera porque no usa reservas/bloqueo por fecha. Fallback a datos de ejemplo evita romper la vitrina si falta la tabla/datos.
- **Decisiones relevantes:** Requiere migración/creación de tabla prendas_venta y al menos un Usuario DUENA activo para reservas. No se inventaron datos reales.
- **Verificación:** 
pm run contract:emit OK; 
pm run typecheck falla solo por error preexistente en components/FormularioReserva.tsx (no modificado en este cambio); 
pm run lint mismo error preexistente.
- **Referencias:** solicitud "implementar datos reales".

## 2026-12-16 - Cierre de entrega y correcciones manuales

- Actividad: cierre de entrega, carga de datos reales, ajustes visuales y correcciones manuales.
- IA utilizada: OpenCode con DeepSeek en la nube, luego Ollama local (qwen2.5-coder:3b) por cuota agotada, y DeepSeek web para diagnóstico.
- Solicitud: cargar datos reales de alquiler y venta, corregir mojibake UTF-8, arreglar ToastProvider e hidratación, y mejorar botones, tarjetas y Lookbook.
- Resultado: 10 polleras reales y 9 prendas reales cargadas; Lookbook con modal de ficha; botones y tarjetas con fondos reales y velo vino; logo Designer.png en pie de página; 155 pruebas y build en verde.
- Decisión: mantener Mis polleras en localStorage, no subir .env ni docs/datos-reales.xlsx, y dejar PR #18 como evidencia final.
- Skills de diseño: criterios de Emil Kowalski (animaciones con propósito, transform y opacity, prefers-reduced-motion) e Impeccable para consistencia visual.
