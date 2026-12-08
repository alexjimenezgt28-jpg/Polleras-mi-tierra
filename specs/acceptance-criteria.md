# Criterios de aceptación

Cada criterio se puede verificar con la interfaz o con la suite de pruebas (`lib/__tests__/`).

## Solicitud de reserva

- **CA-01** Dada una pollera existente y una fecha con al menos 3 días de anticipación, cuando la clienta envía la solicitud, entonces se crea una reserva en estado `PENDIENTE`.
- **CA-02** Dada una pollera inexistente, cuando se intenta reservar, entonces la operación se rechaza.
- **CA-03** Dada una fecha con menos de 3 días, cuando se intenta reservar, entonces la operación se rechaza.
- **CA-04** Dado que la clienta escribe su correo, cuando se guarda la reserva, entonces el correo queda almacenado.

Pruebas: `reservas.test.ts`, `fechas.test.ts`.

## Confirmación de depósito

- **CA-05** Dado un monto menor o igual a cero, cuando el equipo confirma, entonces la reserva sigue `PENDIENTE`.
- **CA-06** Dado un monto válido, cuando el equipo confirma, entonces la reserva pasa a `CONFIRMADA` con método, monto y fecha de confirmación.
- **CA-07** Dado que otra persona confirmó primero la misma pollera y fecha, cuando se confirma la segunda solicitud, entonces esta pasa a `CANCELADA`.
- **CA-08** Dada una reserva ya confirmada, cuando se intenta confirmar de nuevo, entonces se rechaza.

Pruebas: `reservas.test.ts`.

## Agenda y devoluciones

- **CA-09** Dadas fechas con formato `YYYY-MM-DD`, cuando el equipo guarda la agenda, entonces se actualizan prueba, entrega, devolución y notas.
- **CA-10** Dada una fecha con formato inválido, cuando se guarda la agenda, entonces se rechaza.
- **CA-11** Dada una reserva activa, cuando se marca devuelta, entonces pasa a `DEVUELTA` y registra la fecha de hoy.
- **CA-12** Dada una reserva ya devuelta, cuando se marca devuelta otra vez, entonces se rechaza.
- **CA-13** Dada una reserva activa, cuando se cancela, entonces pasa a `CANCELADA` y se libera la fecha.

Pruebas: `reservas.test.ts`.

## Catálogo

- **CA-14** Dado un color compuesto, cuando se filtra, entonces se separan y normalizan los colores.
- **CA-15** Dada una prenda sin línea, cuando se clasifica, entonces se deduce Damas, Niñas o Lujo.
- **CA-16** Dada una talla conocida, cuando se consultan medidas, entonces se usa la tabla por talla.
- **CA-17** Dada una talla desconocida, cuando se consultan medidas, entonces se muestra un mensaje de respaldo.
- **CA-18** Dado el módulo de ventas, cuando se listan prendas, entonces no aparecen accesorios.
- **CA-19** Dados los datos del catálogo, entonces los identificadores son únicos y los precios positivos.

Pruebas: `catalogo.test.ts`, `ventas.test.ts`.

## Correos y acceso

- **CA-20** Dado un token correcto, cuando se valida, entonces se acepta.
- **CA-21** Dado un token alterado, de otra reserva u otro tipo, cuando se valida, entonces se rechaza.
- **CA-22** Dado un token con formato inválido, cuando se valida, entonces se rechaza sin lanzar errores.
- **CA-23** Dado el código correcto del equipo, cuando se valida el acceso, entonces se permite la entrada.
- **CA-24** Dado un código incorrecto o sin código configurado, cuando se valida el acceso, entonces se rechaza.

Pruebas: `correos.test.ts`, `acceso.test.ts`.

## Modo ejemplo y datos

- **CA-25** Sin `DATABASE_URL`, cuando se consulta el catálogo, entonces se devuelven los datos de ejemplo.
- **CA-26** Dada una reserva confirmada en memoria, cuando se consulta el catálogo, entonces su fecha aparece como ocupada.
- **CA-27** Dada una reserva pendiente en memoria, cuando se consulta el catálogo, entonces su fecha no aparece ocupada.

Pruebas: `catalogo-db.test.ts`.

## Globales

- **CA-28** `npm run lint`, `npm run typecheck`, `npm test` y `npm run build` deben terminar sin errores.
- **CA-29** El README debe explicar la puesta en marcha, las variables de entorno y los comandos.
- **CA-30** El repositorio debe incluir specs, AI Development Log y diagramas de arquitectura.
