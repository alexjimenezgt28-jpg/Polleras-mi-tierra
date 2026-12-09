import {
  ESTILOS,
  TECNICAS,
  coloresDe,
  type ArticuloCatalogo,
} from "@/lib/catalogo";
import {
  clavesActivas,
  ordenarPorPrecio,
  type ClaveFiltro,
  type Filtros,
  type ModoCatalogo,
  type OrdenCatalogo,
} from "@/lib/filtros";
import { CATEGORIAS_VENTA } from "@/lib/ventas";

type ParametrosBusqueda = Record<string, string | string[] | undefined>;

export type OpcionFaceta = {
  valor: string;
  cantidad: number;
};

export type FacetasCatalogo = {
  color: OpcionFaceta[];
  talla: OpcionFaceta[];
  estilo: OpcionFaceta[];
  tecnica: OpcionFaceta[];
  categoria: OpcionFaceta[];
  precio: {
    minimo: number;
    maximo: number;
  };
  total: number;
};

type PrecioDe<T> = (articulo: T) => number;
type OmisionFaceta = ClaveFiltro | "precio";

function normalizarValor(valor: string): string {
  return valor.trim().slice(0, 80);
}

function valoresDeParametro(valor: string | string[] | undefined): string[] {
  const lista = Array.isArray(valor) ? valor : typeof valor === "string" ? [valor] : [];
  return Array.from(new Set(lista.map(normalizarValor).filter(Boolean)));
}

function primerParametro(valor: string | string[] | undefined): string | undefined {
  return Array.isArray(valor) ? valor[0] : valor;
}

function numeroDeParametro(valor: string | string[] | undefined): number | null {
  const texto = primerParametro(valor);
  if (texto === undefined || texto.trim() === "") {
    return null;
  }

  const numero = Number.parseFloat(texto);
  return Number.isFinite(numero) && numero >= 0 ? Math.round(numero) : null;
}

function ordenDeParametro(valor: string | string[] | undefined): OrdenCatalogo {
  const orden = primerParametro(valor);
  return orden === "precio-asc" || orden === "precio-desc" ? orden : "destacados";
}

/**
 * Convierte los parámetros de la URL en un estado de filtros seguro. Acepta
 * parámetros repetidos (?color=Rojo&color=Azul), descarta valores vacíos y
 * corrige un rango de precio invertido para que el servidor nunca reciba datos
 * ambiguos desde la barra de direcciones.
 */
export function parseFiltros(params: ParametrosBusqueda): Filtros {
  let precioMin = numeroDeParametro(params["precioMin"]);
  let precioMax = numeroDeParametro(params["precioMax"]);

  if (precioMin !== null && precioMax !== null && precioMin > precioMax) {
    [precioMin, precioMax] = [precioMax, precioMin];
  }

  return {
    color: valoresDeParametro(params["color"]),
    tecnica: valoresDeParametro(params["tecnica"]),
    talla: valoresDeParametro(params["talla"]),
    estilo: valoresDeParametro(params["estilo"]),
    categoria: valoresDeParametro(params["categoria"]),
    precioMin,
    precioMax,
    orden: ordenDeParametro(params["orden"]),
  };
}

function valoresDeArticulo<T extends ArticuloCatalogo>(
  articulo: T,
  clave: ClaveFiltro,
  modo: ModoCatalogo,
): string[] {
  switch (clave) {
    case "color":
      return coloresDe(articulo.color);
    case "talla":
      return articulo.talla === "" ? [] : [articulo.talla];
    case "estilo":
      return articulo.estilo === "" ? [] : [articulo.estilo];
    case "tecnica":
      return modo === "alquiler" && articulo.tecnica ? [articulo.tecnica] : [];
    case "categoria":
      return modo === "venta" && articulo.categoria ? [articulo.categoria] : [];
  }
}

function coincideConFiltros<T extends ArticuloCatalogo>(
  articulo: T,
  filtros: Filtros,
  modo: ModoCatalogo,
  precioDe: PrecioDe<T>,
  omitir?: OmisionFaceta,
): boolean {
  for (const clave of clavesActivas(modo)) {
    if (clave === omitir) {
      continue;
    }

    const seleccionados = filtros[clave];
    if (seleccionados.length === 0) {
      continue;
    }

    const valores = valoresDeArticulo(articulo, clave, modo);
    if (!valores.some((valor) => seleccionados.includes(valor))) {
      return false;
    }
  }

  if (omitir !== "precio") {
    const precio = precioDe(articulo);

    if (filtros.precioMin !== null && precio < filtros.precioMin) {
      return false;
    }

    if (filtros.precioMax !== null && precio > filtros.precioMax) {
      return false;
    }
  }

  return true;
}

/**
 * Filtra en el servidor respetando las reglas del módulo activo. Las facetas de
 * venta (categoría) no afectan al alquiler, y la técnica de alquiler no afecta a
 * las prendas en venta; así una URL compartida no se rompe al cambiar de módulo.
 */
export function filtrarCatalogo<T extends ArticuloCatalogo>(
  articulos: T[],
  filtros: Filtros,
  modo: ModoCatalogo,
  precioDe: PrecioDe<T>,
): T[] {
  return articulos.filter((articulo) =>
    coincideConFiltros(articulo, filtros, modo, precioDe),
  );
}

export function ordenarCatalogo<T>(
  articulos: T[],
  orden: OrdenCatalogo,
  precioDe: PrecioDe<T>,
): T[] {
  return ordenarPorPrecio(articulos, orden, precioDe);
}

export function filtrarYOrdenarCatalogo<T extends ArticuloCatalogo>(
  articulos: T[],
  filtros: Filtros,
  modo: ModoCatalogo,
  precioDe: PrecioDe<T>,
): T[] {
  return ordenarCatalogo(
    filtrarCatalogo(articulos, filtros, modo, precioDe),
    filtros.orden,
    precioDe,
  );
}

function posicionEnOrden(valor: string, orden: readonly string[]): number {
  const indice = orden.indexOf(valor);
  return indice === -1 ? Number.MAX_SAFE_INTEGER : indice;
}

function ordenarOpciones(
  clave: ClaveFiltro,
  opciones: OpcionFaceta[],
): OpcionFaceta[] {
  return opciones.sort((a, b) => {
    if (clave === "talla") {
      return a.valor.localeCompare(b.valor, "es", { numeric: true });
    }

    if (clave === "estilo") {
      return (
        posicionEnOrden(a.valor, ESTILOS) -
          posicionEnOrden(b.valor, ESTILOS) ||
        a.valor.localeCompare(b.valor, "es")
      );
    }

    if (clave === "tecnica") {
      return (
        posicionEnOrden(a.valor, TECNICAS) -
          posicionEnOrden(b.valor, TECNICAS) ||
        a.valor.localeCompare(b.valor, "es")
      );
    }

    if (clave === "categoria") {
      return (
        posicionEnOrden(a.valor, CATEGORIAS_VENTA) -
          posicionEnOrden(b.valor, CATEGORIAS_VENTA) ||
        a.valor.localeCompare(b.valor, "es")
      );
    }

    return a.valor.localeCompare(b.valor, "es");
  });
}

/**
 * Calcula las opciones disponibles con lógica facetada: al elegir un color, las
 * tallas se recalculan solo con las piezas de ese color. Cada faceta se calcula
 * ignorando su propia selección para que el usuario pueda desmarcar una opción
 * que, combinada con el resto, ya no devuelve resultados.
 */
export function construirFacetas<T extends ArticuloCatalogo>(
  articulos: T[],
  filtros: Filtros,
  modo: ModoCatalogo,
  precioDe: PrecioDe<T>,
): FacetasCatalogo {
  const facetas: FacetasCatalogo = {
    color: [],
    talla: [],
    estilo: [],
    tecnica: [],
    categoria: [],
    precio: { minimo: 0, maximo: 0 },
    total: filtrarCatalogo(articulos, filtros, modo, precioDe).length,
  };

  for (const clave of clavesActivas(modo)) {
    const base = articulos.filter((articulo) =>
      coincideConFiltros(articulo, filtros, modo, precioDe, clave),
    );
    const conteo = new Map<string, number>();

    for (const articulo of base) {
      for (const valor of valoresDeArticulo(articulo, clave, modo)) {
        conteo.set(valor, (conteo.get(valor) ?? 0) + 1);
      }
    }

    const seleccionados = filtros[clave];
    const valores = new Set([...conteo.keys(), ...seleccionados]);

    facetas[clave] = ordenarOpciones(
      clave,
      Array.from(valores)
        .map((valor) => ({ valor, cantidad: conteo.get(valor) ?? 0 }))
        .filter(
          (opcion) => opcion.cantidad > 0 || seleccionados.includes(opcion.valor),
        ),
    );
  }

  const basePrecio = articulos.filter((articulo) =>
    coincideConFiltros(articulo, filtros, modo, precioDe, "precio"),
  );
  const preciosBase = basePrecio.map(precioDe).filter(Number.isFinite);
  const preciosTodos = articulos.map(precioDe).filter(Number.isFinite);
  const referencia = preciosBase.length > 0 ? preciosBase : preciosTodos;

  if (referencia.length > 0) {
    facetas.precio = {
      minimo: Math.floor(Math.min(...referencia)),
      maximo: Math.ceil(Math.max(...referencia)),
    };
  }

  return facetas;
}
