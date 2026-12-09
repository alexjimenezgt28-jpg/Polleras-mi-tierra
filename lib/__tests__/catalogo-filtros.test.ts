import { describe, expect, it } from "vitest";
import type { ArticuloCatalogo } from "@/lib/catalogo";
import {
  construirFacetas,
  filtrarCatalogo,
  filtrarYOrdenarCatalogo,
  parseFiltros,
} from "@/lib/catalogo-filtros";
import { filtrosVacios } from "@/lib/filtros";

type Pieza = ArticuloCatalogo & {
  precio: number;
  tecnica: string;
  categoria: string;
};

const piezas: Pieza[] = [
  {
    id: "roja-m",
    nombre: "Pollera roja",
    talla: "M",
    color: "Rojo y blanco",
    estilo: "Lujo",
    tecnica: "Bordado a mano",
    categoria: "Pollera",
    precio: 100,
  },
  {
    id: "roja-s",
    nombre: "Camisa roja",
    talla: "S",
    color: "Rojo y crema",
    estilo: "Blanca",
    tecnica: "Encaje de mundillo",
    categoria: "Camisa",
    precio: 50,
  },
  {
    id: "azul-m",
    nombre: "Pollera azul",
    talla: "M",
    color: "Azul y blanco",
    estilo: "Lujo",
    tecnica: "Bordado a mano",
    categoria: "Pollera",
    precio: 150,
  },
];

const precioDe = (pieza: Pieza) => pieza.precio;

describe("filtros desde la URL", () => {
  it("lee parámetros repetidos, ordena el rango y descarta valores vacíos", () => {
    const filtros = parseFiltros({
      color: ["Rojo", "Azul", ""],
      talla: "M",
      precioMin: "200",
      precioMax: "50",
      orden: "precio-asc",
    });

    expect(filtros.color).toEqual(["Rojo", "Azul"]);
    expect(filtros.talla).toEqual(["M"]);
    expect(filtros.precioMin).toBe(50);
    expect(filtros.precioMax).toBe(200);
    expect(filtros.orden).toBe("precio-asc");
  });

  it("ignora un orden desconocido y valores de precio inválidos", () => {
    const filtros = parseFiltros({
      orden: "antiguos",
      precioMin: "-10",
      precioMax: "abc",
    });

    expect(filtros.orden).toBe("destacados");
    expect(filtros.precioMin).toBeNull();
    expect(filtros.precioMax).toBeNull();
  });
});

describe("filtrado del catálogo", () => {
  it("encuentra coincidencias dentro de colores compuestos", () => {
    const visibles = filtrarCatalogo(
      piezas,
      { ...filtrosVacios, color: ["Rojo"] },
      "alquiler",
      precioDe,
    );

    expect(visibles.map((pieza) => pieza.id)).toEqual(["roja-m", "roja-s"]);
  });

  it("combina color, talla y rango de precio", () => {
    const visibles = filtrarCatalogo(
      piezas,
      {
        ...filtrosVacios,
        color: ["Rojo"],
        talla: ["M"],
        precioMin: 80,
      },
      "alquiler",
      precioDe,
    );

    expect(visibles.map((pieza) => pieza.id)).toEqual(["roja-m"]);
  });

  it("no mezcla categorías de venta con técnicas de alquiler", () => {
    const porCategoria = { ...filtrosVacios, categoria: ["Camisa"] };
    const porTecnica = { ...filtrosVacios, tecnica: ["Bordado a mano"] };

    expect(
      filtrarCatalogo(piezas, porCategoria, "alquiler", precioDe),
    ).toHaveLength(3);
    expect(
      filtrarCatalogo(piezas, porCategoria, "venta", precioDe).map(
        (pieza) => pieza.id,
      ),
    ).toEqual(["roja-s"]);
    expect(
      filtrarCatalogo(piezas, porTecnica, "venta", precioDe),
    ).toHaveLength(3);
  });

  it("ordena después de filtrar", () => {
    const visibles = filtrarYOrdenarCatalogo(
      piezas,
      { ...filtrosVacios, orden: "precio-desc" },
      "alquiler",
      precioDe,
    );

    expect(visibles.map((pieza) => pieza.precio)).toEqual([150, 100, 50]);
  });
});

describe("facetas disponibles", () => {
  it("recalcula las tallas según el color elegido", () => {
    const facetas = construirFacetas(
      piezas,
      { ...filtrosVacios, color: ["Rojo"] },
      "alquiler",
      precioDe,
    );

    expect(facetas.talla).toEqual([
      { valor: "M", cantidad: 1 },
      { valor: "S", cantidad: 1 },
    ]);
    expect(facetas.precio).toEqual({ minimo: 50, maximo: 100 });
    expect(facetas.total).toBe(2);
  });

  it("mantiene visible una selección que ya no tiene resultados", () => {
    const facetas = construirFacetas(
      piezas,
      { ...filtrosVacios, color: ["Rojo"], talla: ["L"] },
      "alquiler",
      precioDe,
    );

    expect(facetas.talla).toContainEqual({ valor: "L", cantidad: 0 });
    expect(facetas.total).toBe(0);
  });

  it("expone solo las facetas que pertenecen al módulo", () => {
    const alquiler = construirFacetas(piezas, filtrosVacios, "alquiler", precioDe);
    const venta = construirFacetas(piezas, filtrosVacios, "venta", precioDe);

    expect(alquiler.tecnica.length).toBeGreaterThan(0);
    expect(alquiler.categoria).toEqual([]);
    expect(venta.categoria.length).toBeGreaterThan(0);
    expect(venta.tecnica).toEqual([]);
  });
});
