# Criterios de aceptación

Cada criterio se puede verificar con la interfaz o con la suite de pruebas (`lib/__tests__/`).

## Solicitud de reserva

- **CA-01** Dada una pollera existente y una fecha con al menos 3 días de anticipación, cuando la clienta envía la solicitud, entonces se crea una reserva en estado `PENDIENTE`.
- **CA-02** Dada una pollera inexistente, cuando se intenta reservar, entonces la operación se rechaza.
- **CA-03** Dada una fecha con menos de 3 días, cuando se intenta reservar, entonces la operación se rechaza.
- **CA-04** Dado que la clienta escribe su correo, cuando se guarda la reserva, entonces el correo queda almacenado.
- **CA-05** Dado un teléfono, correo o nombre inválido, cuando se envía la solicitud, entonces se rechaza con un mensaje claro.

Pruebas: `reservas.test.ts`, `fechas.test.ts`.

## Confirmación de depósito

- **CA-06** Dado un monto menor o igual a cero, cuando el equipo confirma, entonces la reserva sigue `PENDIENTE`.
- **CA-07** Dado un monto válido, cuando el equipo confirma, entonces la reserva pasa a `CONFIRMADA` con método, monto y fecha de confirmación.
- **CA-08** Dado que otra persona confirmó primero la misma pollera y fecha, cuando se confirma la segunda solicitud, entonces esta pasa a `CANCELADA`.
- **CA-09** Dada una reserva ya confirmada, cuando se intenta confirmar de nuevo, entonces se rechaza.

Pruebas: `reservas.test.ts`.

## Agenda y devoluciones

- **CA-10** Dadas fechas con formato `YYYY-MM-DD`, cuando el equipo guarda la agenda, entonces se actualizan prueba, entrega, devolución y notas.
- **CA-11** Dada una fecha con formato inválido, cuando se guarda la agenda, entonces se rechaza.
- **CA-12** Dada una reserva activa, cuando se marca devuelta, entonces pasa a `DEVUELTA` y registra la fecha de hoy.
- **CA-13** Dada una reserva ya devuelta, cuando se marca devuelta otra vez, entonces se rechaza.
- **CA-14** Dada una reserva activa, cuando se cancela, entonces pasa a `CANCELADA` y se libera la fecha.

Pruebas: `reservas.test.ts`.

## Catálogo

- **CA-15** Dado un color compuesto, cuando se filtra, entonces se separan y normalizan los colores.
- **CA-16** Dada una prenda sin línea, cuando se clasifica, entonces se deduce Damas, Niñas o Lujo.
- **CA-17** Dada una talla conocida, cuando se consultan medidas, entonces se usa la tabla por talla.
- **CA-18** Dada una talla desconocida, cuando se consultan medidas, entonces se muestra un mensaje de respaldo.
- **CA-19** Dado el módulo de ventas, cuando se listan prendas, entonces no aparecen accesorios.
- **CA-20** Dados los datos del catálogo, entonces los identificadores son únicos y los precios positivos.

Pruebas: `catalogo.test.ts`, `ventas.test.ts`.

## Look Builder

- **CA-21** En modo sola, el total parte del precio de la pollera sola; en modo combo, del precio con prendas y tembleques.
- **CA-22** En modo combo, camisa, enagua y tembleques aparecen como incluidos a precio `0` y no se recobran.
- **CA-23** En modo sola o combo, los accesorios adicionales se suman al total.
- **CA-24** Un accesorio desconocido se ignora y no altera el total.
- **CA-25** El resumen del look se guarda en las notas de la reserva con el prefijo `Look:`.
- **CA-26** El servidor limita el resumen del look a 400 caracteres y no confía en precios enviados desde el navegador.

Pruebas: `look.test.ts`, `reservas.test.ts`.

## Mis polleras (favoritos)

- **CA-27** Al guardar una pieza, queda persistida en `localStorage` y visible en "Mis polleras".
- **CA-28** Se respetan los topes de 30 colecciones y 60 piezas por colección.
- **CA-29** Una pieza recién agregada se marca como nueva; al marcar la lista como vista, el aviso se apaga.
- **CA-30** Una misma pieza en dos colecciones cuenta una sola vez en el aviso general.
- **CA-31** Los datos viejos o corruptos se normalizan y la versión anterior se migra marcando lo existente como visto.

Pruebas: `favoritos.test.ts`.

## Notificaciones del equipo

- **CA-32** Al confirmar una reserva por el enlace del correo, se crea una notificación para el equipo.
- **CA-33** Si se repite la confirmación, no se duplica la notificación.
- **CA-34** El listado devuelve primero las notificaciones más recientes y como máximo 30.
- **CA-35** Sin sesión válida del equipo, la consulta de notificaciones responde `401`.
- **CA-36** Sin base de datos, las notificaciones se leen desde el respaldo en memoria.

Pruebas: `reservas.test.ts`; ruta verificada de forma manual.

## Confirmación por enlace de correo

- **CA-37** Dado un token correcto, cuando se abre el enlace, entonces la reserva se confirma, la fecha se bloquea y se crea la notificación.
- **CA-38** Dado un token alterado, de otra reserva u otro tipo, cuando se valida, entonces se rechaza con `400` sin cambiar datos.
- **CA-39** Dada una reserva ya confirmada, cuando se abre el enlace de nuevo, entonces responde `200` sin duplicar el bloqueo.
- **CA-40** Dada una reserva cancelada o devuelta, cuando se abre el enlace, entonces responde `409`.
- **CA-41** Dada una fecha ya ocupada por otra reserva confirmada, cuando se abre el enlace, entonces responde `409`.

Pruebas: `correos.test.ts`, `reservas.test.ts`.

## Correos y acceso

- **CA-42** Dado un token con formato inválido, cuando se valida, entonces se rechaza sin lanzar errores.
- **CA-43** Dado el código correcto del equipo, cuando se valida el acceso, entonces se permite la entrada.
- **CA-44** Dado un código incorrecto o sin código configurado, cuando se valida el acceso, entonces se rechaza.

Pruebas: `correos.test.ts`, `acceso.test.ts`.

## Consentimiento legal

- **CA-45** Sin aceptar Términos y Privacidad por separado, la solicitud pública no se envía.
- **CA-46** Al aceptar, se registra evidencia con fecha, IP, navegador, versión y hash de cada documento.

Pruebas: verificación manual del flujo y revisión de `lib/consentimiento.ts`.

## Modo ejemplo y datos

- **CA-47** Sin `DATABASE_URL`, cuando se consulta el catálogo, entonces se devuelven los datos de ejemplo.
- **CA-48** Dada una reserva confirmada en memoria, cuando se consulta el catálogo, entonces su fecha aparece como ocupada.
- **CA-49** Dada una reserva pendiente en memoria, cuando se consulta el catálogo, entonces su fecha no aparece ocupada.

Pruebas: `catalogo-db.test.ts`, `disponibilidad.test.ts`.

## Globales

- **CA-50** `npm run lint`, `npm run typecheck`, `npm test` y `npm run build` deben terminar sin errores.
- **CA-51** El README debe explicar la puesta en marcha, las variables de entorno y los comandos.
- **CA-52** El repositorio debe incluir specs, AI Development Log y diagramas de arquitectura.
