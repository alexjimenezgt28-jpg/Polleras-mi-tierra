# Modelo de datos final — Polleras de Mi Tierra

## Fuente de verdad
Los nombres exactos y tipos finales están definidos en src/prisma/contract.prisma.
Este documento resume el modelo lógico para la entrega.

## Entidades y campos principales

### polleras
- id (PK)
- nombre
- talla
- color
- descripcion
- tecnica
- estilo
- precio (precio sola)
- precioCombo
- imagenUrl (ruta local /alquiler/archivo.jpg)
- activa
- creadoEn

### prendas_venta (modelo PrendaVenta)
- id (PK)
- nombre
- categoria
- talla
- color
- descripcion
- precio
- imagenUrl (ruta local /ventas/archivo.jpg)
- activa
- vendida
- creadoEn

Regla: venta sin reserva ni fecha. vendida=true indica que no está disponible.

### accesorios
- id, nombre, tipo, precio, activo (representativo)

### pollera_accesorios
- polleraId (FK)
- accesorioId (FK)
- PK compuesta

### reservas
- id (PK)
- polleraId (FK)
- datos de clienta
- fechaEvento
- estado
- consentimientoId
- creadoEn

### bloqueos_pollera
- id
- polleraId (FK)
- fecha
- reservaId (FK opcional)
- creadoEn

### usuarios
- id
- nombre
- telefono
- correo
- rol (DUENA, colaborador, etc.)
- activo

### consentimientos
- id
- reservaId (FK)
- aceptado
- fecha
- versionTexto

### notificaciones
- id, tipo, mensaje, leida, creadoEn

### correos_enviados
- id, destinatario, asunto, estado, creadoEn

## Relaciones clave
- polleras 1:N reservas.
- polleras 1:N bloqueos_pollera.
- polleras N:M accesorios mediante pollera_accesorios.
- consentimientos vinculados a la solicitud/reserva.
- prendas_venta es independiente de reservas.

## Reglas de integridad
- Una reserva confirmada con depósito verificado bloquea la fecha en bloqueos_pollera y evita doble reserva.
- Las prendas de venta no usan fecha; se marcan con vendida=true.
- Las fotos de alquiler viven en public/alquiler y las de venta en public/ventas.
- El logo del pie de página usa /logo/Designer.png.

## Diagrama
- docs/modelo-datos.dbml (pegar en dbdiagram.io si se requiere una imagen actualizada).
- docs/arquitectura-alto-nivel-original.png (diagrama de alto nivel si está presente).
