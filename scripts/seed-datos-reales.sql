-- Plantilla para cargar datos reales (PostgreSQL).
-- Reemplaza los valores en MAYÚSCULAS antes de ejecutar.
-- Ejecuta: psql "$env:DATABASE_URL" -f scripts/seed-datos-reales.sql
-- (o pega este SQL en tu cliente de Postgres / Supabase SQL editor)

-- 1) Usuario del equipo (obligatorio: crearReserva exige una DUENA activa)
INSERT INTO usuarios (id, nombre, telefono, correo, rol, activo, "creadoEn")
VALUES (gen_random_uuid(), 'NOMBRE_DUENA', '50700000000', 'correo@real.com', 'DUENA', true, now())
ON CONFLICT (telefono) DO NOTHING;

-- 2) Polleras reales (repite este bloque por cada pollera)
INSERT INTO polleras (id, nombre, talla, color, descripcion, tecnica, estilo, precio, "precioCombo", "imagenUrl", activa, "creadoEn")
VALUES
  (gen_random_uuid(), 'NOMBRE_POLLERA', 'M', 'COLOR', 'DESCRIPCION_REAL', 'Bordado a mano', 'Lujo', 120.00, 180.00, '/polleras/foto-real.jpg', true, now());
  -- Agrega más filas separadas por coma.

-- 3) Prendas de venta reales (opcional)
INSERT INTO prendas_venta (id, nombre, categoria, talla, color, descripcion, estilo, precio, "imagenUrl", activa, vendida, "creadoEn")
VALUES
  (gen_random_uuid(), 'NOMBRE_PRENDA', 'Camisa', 'M', 'COLOR', 'DESCRIPCION_REAL', 'Montuna', 85.00, '/polleras/foto-real.jpg', true, false, now());
