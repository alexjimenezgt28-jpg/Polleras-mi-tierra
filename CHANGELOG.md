# Historial de cambios

## [Unreleased] - Cierre de entrega (2026-12-16)

### Datos reales y catálogo
- 10 polleras reales de alquiler en PostgreSQL con fotos en public/alquiler.
- 9 prendas reales de venta en prendas_venta con fotos en public/ventas.
- Rutas locales: /alquiler/<archivo>.jpg y /ventas/<archivo>.jpg.

### Experiencia de usuario y diseño
- Lookbook en portada con modal de ficha desde el botón Ver esta pollera.
- Botones y tarjetas del hub con fondos reales y velo vino (alquiler, ventas, Look Builder, Volver a Inicio).
- Logo Designer.png en el pie de página y botón Área del equipo legible.
- Limpieza de textos UTF-8 y eliminación de textos diminutos redundantes.

### Correcciones técnicas
- ToastProvider global en app/layout.tsx para evitar errores de useToast.
- Corrección de hidratación en html y data-scroll-behavior smooth.
- Corrección de tildes dañadas en globals.css, ModalFicha, Lookbook y docs.
- ModalFicha sin import sin usar y PiePagina usando next/image.

### Verificación
- lint, typecheck, 155 pruebas, build y check:secrets en verde.
- CI de GitHub Actions en verde.

Todos los cambios relevantes del proyecto se documentan aquí. El formato sigue la idea de Keep a Changelog.

## [No publicado]

### Agregado

- Diagrama de arquitectura de alto nivel original (`docs/arquitectura-alto-nivel-original.png`) incorporado al repositorio y enlazado en `docs/arquitectura.md` junto al diagrama final y el ER.
- Catalogo facetado con filtros en la URL (`color`, `talla`, `estilo`, `tecnica`, `categoria`, `precioMin`, `precioMax`, `orden`) y filtrado/ordenamiento en servidor.
- Facetas calculadas por el servidor: el drawer solo muestra colores, tallas, estilos, tecnicas, categorias y precios que siguen disponibles al combinar filtros.
- Drawer de filtros lateral estilo Suitsupply con acordeones, checkboxes con contador, swatches, chips de talla, orden y sliders de precio con debounce.
- Ordenamiento por precio en los catalogos de alquiler y venta, compartido desde `lib/filtros.ts`.
- Carruseles de polleras de gala y recomendadas, mas similares dentro de la ficha.
- Badges de estado y alertas "En uso"/"Agotada" sobre las fotos del catalogo.
- Paginas legales `/terminos`, `/privacidad`, `/cookies` y `/reembolso` con el diseno del sitio y enlaces en el footer.
- Contenido legal centralizado y versionado en `lib/legal-contenido.ts` (Panama: Ley 81/2019 y Ley 45/2007).
- Doble checkbox obligatorio (Terminos y Privacidad por separado) en la solicitud de reserva, con enlaces que abren el documento en pestana nueva.
- Registro trazable de consentimiento (fecha, IP, navegador, version y hash del documento aceptado).
- Documentacion de derechos de imagen y plantilla de autorizacion en `docs/seguridad-legal/`.
- Plan maestro de seguridad y legal en `docs/seguridad-legal/README.md`.
- Modelo `Consentimiento` en la base de datos (una fila por documento aceptado) ademas del archivo JSONL de respaldo.
- Doble checkbox de consentimiento en los formularios internos de `/equipo` (nueva reserva y correccion) y en la cita de prueba del laboratorio.
- Look Builder interactivo en `/look`: elige pollera, modalidad sola o con prendas y tembleques, y accesorios; muestra el desglose y el total en tiempo real antes de solicitar la reserva.
- El resumen del look (modalidad, accesorios y total) se guarda en las notas de la reserva para que el equipo vea el detalle.
- Guia de contribucion `CONTRIBUTING.md` y diagrama ER del modelo Prisma en `docs/arquitectura.md`.
- Boton "Volver" con destino explicito en el Look Builder, los modulos del sitio, las paginas legales y los paneles del equipo (hoy, calendario y laboratorio).
- Boton "Volver" rediseñado como pildora con acento vino, brillo y flecha animada; el catalogo lo usa como unico encabezado de pagina.
- El boton "Volver" usa el historial del navegador para regresar a la pagina anterior real y cae al destino explicito si no hay historial.
- Alquiler y Ventas ahora son paginas propias (`/alquiler`, `/ventas`); `/catalogo` funciona como hub y los enlaces viejos con `?modulo=` redirigen conservando filtros.
- Look Builder aparece como tercera tarjeta del hub, con un estilo vino/oro distinto para resaltar la experiencia de armar un conjunto.
- Gobernanza estilo Microsoft: `LICENSE` MIT, `CONTRIBUTING.md` ampliado (Issues, mejoras, PR, CLA), `SECURITY.md` y skill formal `.opencode/skills/polleras-gobernanza/SKILL.md`.
- Registro de datos pendientes de la clienta en `docs/pendientes-cliente.md` y decisiones de gobernanza en `docs/decisions.md`.
- Analisis de estado frente al Proyecto Final en `docs/estado-entrega.md`, mapeo de temas aplicados en `docs/temas-aplicados.md` y checklist de entrega actualizado al estado real.
- Guion de presentacion actualizado a 123 pruebas, Look Builder y legal/seguridad; pendiente regenerar PPTX y PDF.
- Codigo de Conducta (Contributor Covenant 2.1), guia de soporte y plantillas de Issue/Pull Request en `.github/`.
- Enlaces de gobernanza (conducta, soporte, seguridad y licencia) en el README y en la guia de contribucion.

### Cambiado

- Se eliminaron los titulos pequenos que saturaban las paginas: "Catalogo", "Coleccion 2026 · Panama", "La coleccion", "Explora", "Modulo social" y "Modulo de ayuda".
- La cabecera del catalogo quedo reducida a un unico boton "Volver"; las demas paginas conservan su titulo principal sin la etiqueta superior.
- El footer ya no repite los encabezados "Explorar", "Estado del catalogo" ni "Siguenos".

### Interfaz y experiencia

- Animaciones de aparicion al hacer scroll y cascadas con `framer-motion`, respetando `prefers-reduced-motion`.
- Tarjetas de catalogo, ventas, alquiler y modulos con hover de elevacion, zoom suave de imagen, sombra profunda y titulo desplazado.
- Parallax en el hero, fundido entre paginas y nombre de marca que se desvanece al scrollear.
- Barra de navegacion que se oculta al bajar y reaparece al subir, con barra de progreso de lectura.
- Menu lateral animado con los modulos principales, navegacion activa, bloqueo de scroll y cierre con Escape.
- Las fotos del catalogo, ventas, carruseles y Mis polleras abren la ficha o el detalle al hacer clic, con area de toque amplia.
- Ficha de la pieza rediseñada con pestañas Detalles/Historia, secciones separadas, vinetas y tipografia mas grande para lectura comoda.
- Banner del Look Builder con imagen, resumen y tres pasos para armar el conjunto.
- Fondos con gradiente calido y patron geometrico tenue en Look Builder y Mis polleras.
- Feedback con check verde al guardar una prenda en una coleccion de "Mi seleccion".
- El icono del carrito rebota y muestra un check verde temporal al guardar una prenda en Mis polleras, ademas del check dentro del modal.
- "Ver ficha" abre un modal enfocado en una sola pieza, con cierre por Escape, fondo y boton, y bloqueo de scroll.
- Vitrina interactiva en "Prendas con historia": auto-avance, pausa al pasar el cursor y selector de miniaturas.
- Nueva seccion "El oficio" en el inicio, con cinta animada de tecnicas, imagen con parallax y pasos.
- Notificaciones de piezas nuevas en Mis polleras: contador en el header, contador por lista y marca "Nueva" en cada pieza; el aviso se apaga al volver de la lista revisada.
- Se agregaron 5 pruebas de la logica de piezas nuevas (`lib/__tests__/favoritos.test.ts`).

### Mis polleras

- "Mi seleccion" paso a llamarse "Mis polleras" en el header, el menu, el modal de guardado, la pagina y los mensajes.
- Se quitaron "Copiar resumen" y el acceso a Mis polleras del menu lateral; queda en el header.
- Se quitaron Alquiler y Ventas del menu lateral: el Catalogo concentra ambas modalidades.
- Se quito Look Builder del menu lateral; sigue accesible desde el hub del Catalogo.
- Se quito la etiqueta "Abrir modulo" de las tarjetas del inicio.
- Los CTA "Ver polleras disponibles" ahora llevan al catalogo.

### Seguridad

- `/laboratorio` ahora exige sesion de equipo (antes exponia datos personales y financieros sin autenticacion).
- Las cuatro acciones de `app/acciones-laboratorio.ts` validan `accesoValido` antes de ejecutarse.
- Se ignora `/data/` en git porque guarda consentimientos con datos personales.
- Sesion del equipo firmada con vencimiento validado en servidor (8 h); el codigo se compara en tiempo constante.
- Limite de intentos de acceso: 5 fallos bloquean 15 minutos por IP.
- El deposito se reconcilia contra el precio vigente del catalogo y no puede superarlo.
- Enlaces de confirmacion por correo firmados con `SECRETO_CONFIRMACION` dedicado; si falta, se desactivan (se quito el secreto por defecto).
- Cabeceras de seguridad (CSP, HSTS, nosniff, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) y `poweredByHeader: false`.
- Validacion de longitudes, hora de prueba y tope de monto en formularios publicos e internos.
- Utilidades de WhatsApp separadas en `lib/whatsapp.ts` para que el cliente no importe el modulo que lee variables de entorno.
- Se rotaron en local el codigo de equipo y el secreto de confirmacion; las claves de correo y la base quedan pendientes en sus proveedores.
- CI bloquea `any` explícito con `@typescript-eslint/no-explicit-any` y ejecuta `npm run check:secrets` (escaneo de llaves y de `.env` versionado) en cada push y PR.

### Funcionalidad previa (prototipos)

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

- Se eliminaron los dos avisos de lint (`CLAVE_LEGADA` sin uso y `_omit` en destructuring); `npm run lint` ya reporta 0 problemas.
- CI instala con `npm install` en lugar de `npm ci` para resolver dependencias opcionales de otra plataforma que el lockfile generado en Windows omite.
- Vitest excluye `.opencode` para no ejecutar pruebas de dependencias internas.
- `.gitignore` ignora `.opencode/node_modules`.

### Documentación

- Conteo de pruebas actualizado a 155 (15 archivos), incluyendo Look Builder, favoritos, notificaciones y reservas.
- Specs actualizados con Look Builder, Mis polleras, notificaciones, confirmación por enlace y nuevo endpoint `/api/confirmar-reserva/[id]`.
- `SECRETO_CONFIRMACION` documentado en `.env.example` y en el README, separado de `CODIGO_EQUIPO`.
- README con el módulo Look Builder, la sección de pruebas y los enlaces a `CONTRIBUTING.md` y al diagrama ER.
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
