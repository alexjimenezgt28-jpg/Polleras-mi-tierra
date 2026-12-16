# Modelo de datos (spec)

El modelo final se documenta en:
- docs/modelo-datos.md
- docs/modelo-datos.dbml
- docs/arquitectura.md

Fuente de verdad de columnas y tipos: src/prisma/contract.prisma.

Entidades: polleras, prendas_venta (PrendaVenta), accesorios, pollera_accesorios, reservas, bloqueos_pollera, usuarios, consentimientos, notificaciones, correos_enviados.

Reglas clave:
- Alquiler con fecha y depósito verificado bloquea la pollera.
- Venta sin fecha en prendas_venta; activa/vendida.
- Consentimiento obligatorio por solicitud (Ley 81 de 2019).
- Fotos locales en public/alquiler y public/ventas.

Ver también specs/business-rules.md y specs/api.md.
