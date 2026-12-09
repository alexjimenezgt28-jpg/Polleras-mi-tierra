export type ModoCatalogo = "alquiler" | "venta";

export type OrdenCatalogo = "destacados" | "precio-asc" | "precio-desc";

export type Filtros = {
  color: string[];
  tecnica: string[];
  talla: string[];
  estilo: string[];
  categoria: string[];
  precioMin: number | null;
  precioMax: number | null;
  orden: OrdenCatalogo;
};

// El orden y el precio también viajan en la URL, pero se cuentan aparte porque
// el orden no filtra resultados y el precio representa una sola decisión.
export type ClaveFiltro = Exclude<keyof Filtros, "orden" | "precioMin" | "precioMax">;

export const CLAVES_FILTRO: ClaveFiltro[] = [
  "color",
  "talla",
  "estilo",
  "tecnica",
  "categoria",
];

const CLAVES_ALQUILER: ClaveFiltro[] = ["color", "talla", "estilo", "tecnica"];
const CLAVES_VENTA: ClaveFiltro[] = ["color", "talla", "estilo", "categoria"];

export const ETIQUETAS_FILTRO: Record<ClaveFiltro, string> = {
  color: "Color",
  talla: "Talla",
  estilo: "Estilo",
  tecnica: "Técnica",
  categoria: "Categoría",
};

export const filtrosVacios: Filtros = {
  color: [],
  tecnica: [],
  talla: [],
  estilo: [],
  categoria: [],
  precioMin: null,
  precioMax: null,
  orden: "destacados",
};

/**
 * Cada módulo expone solo las facetas que existen en su colección. Así una
 * categoría de venta no se mezcla con la técnica de una pollera de alquiler.
 */
export function clavesActivas(modo: ModoCatalogo): ClaveFiltro[] {
  return modo === "alquiler" ? CLAVES_ALQUILER : CLAVES_VENTA;
}

export function tieneFiltros(filtros: Filtros, modo?: ModoCatalogo): boolean {
  return contarFiltros(filtros, modo) > 0;
}

export function contarFiltros(filtros: Filtros, modo?: ModoCatalogo): number {
  const claves = modo ? clavesActivas(modo) : CLAVES_FILTRO;
  const seleccionados = claves.reduce(
    (total, clave) => total + filtros[clave].length,
    0,
  );
  const precio = filtros.precioMin !== null || filtros.precioMax !== null ? 1 : 0;
  return seleccionados + precio;
}

/**
 * Alterna un valor sin mutar el objeto original. Mantener las selecciones como
 * arreglos permite que la URL use parámetros repetidos (?color=Rojo&color=Azul)
 * y que el panel muestre checkboxes en lugar de una sola opción excluyente.
 */
export function alternarValor(
  filtros: Filtros,
  clave: ClaveFiltro,
  valor: string,
): Filtros {
  const siguiente = (actuales: string[]) =>
    actuales.includes(valor)
      ? actuales.filter((actual) => actual !== valor)
      : [...actuales, valor];

  switch (clave) {
    case "color":
      return { ...filtros, color: siguiente(filtros.color) };
    case "talla":
      return { ...filtros, talla: siguiente(filtros.talla) };
    case "estilo":
      return { ...filtros, estilo: siguiente(filtros.estilo) };
    case "tecnica":
      return { ...filtros, tecnica: siguiente(filtros.tecnica) };
    case "categoria":
      return { ...filtros, categoria: siguiente(filtros.categoria) };
  }
}

/**
 * Devuelve una copia ordenada por precio. "Destacados" conserva el orden curado
 * del catálogo, por eso no usamos sort cuando no hay un criterio explícito.
 */
export function ordenarPorPrecio<T>(
  articulos: T[],
  orden: OrdenCatalogo,
  precioDe: (articulo: T) => number,
): T[] {
  if (orden === "destacados") {
    return articulos;
  }

  return [...articulos].sort((a, b) =>
    orden === "precio-asc" ? precioDe(a) - precioDe(b) : precioDe(b) - precioDe(a),
  );
}
