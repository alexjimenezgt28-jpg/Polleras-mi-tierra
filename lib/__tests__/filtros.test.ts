import { describe, expect, it } from "vitest";
import {
  alternarValor,
  contarFiltros,
  filtrosVacios,
  ordenarPorPrecio,
  tieneFiltros,
  type Filtros,
} from "@/lib/filtros";

const conColor: Filtros = { ...filtrosVacios, color: ["Rojo"] };

describe("filtros del catálogo", () => {
  it("no cuenta el orden como filtro activo", () => {
    expect(tieneFiltros(filtrosVacios)).toBe(false);
    expect(contarFiltros({ ...filtrosVacios, orden: "precio-asc" })).toBe(0);
    expect(tieneFiltros(conColor)).toBe(true);
    expect(contarFiltros(conColor)).toBe(1);
  });

  it("cuenta varios valores y el rango de precio sin incluir el orden", () => {
    expect(
      contarFiltros({
        ...conColor,
        talla: ["M", "S"],
        estilo: ["Lujo"],
        precioMin: 50,
        orden: "precio-desc",
      }),
    ).toBe(5);
  });

  it("solo cuenta las facetas propias del módulo", () => {
    const mixto: Filtros = {
      ...filtrosVacios,
      tecnica: ["Bordado a mano"],
      categoria: ["Pollera"],
    };

    expect(contarFiltros(mixto, "alquiler")).toBe(1);
    expect(contarFiltros(mixto, "venta")).toBe(1);
  });

  it("alterna valores repetidos sin mutar el objeto original", () => {
    const seleccionado = alternarValor(filtrosVacios, "color", "Rojo");

    expect(seleccionado.color).toEqual(["Rojo"]);
    expect(filtrosVacios.color).toEqual([]);

    const liberado = alternarValor(seleccionado, "color", "Rojo");
    expect(liberado.color).toEqual([]);
  });

  it("conserva el orden curado cuando la opción es destacados", () => {
    const articulos = [{ precio: 3 }, { precio: 1 }, { precio: 2 }];
    expect(ordenarPorPrecio(articulos, "destacados", (a) => a.precio)).toBe(articulos);
  });

  it("ordena por precio ascendente y descendente sin mutar el arreglo original", () => {
    const articulos = [{ precio: 3 }, { precio: 1 }, { precio: 2 }];

    expect(
      ordenarPorPrecio(articulos, "precio-asc", (a) => a.precio).map((a) => a.precio),
    ).toEqual([1, 2, 3]);
    expect(
      ordenarPorPrecio(articulos, "precio-desc", (a) => a.precio).map((a) => a.precio),
    ).toEqual([3, 2, 1]);
    expect(articulos.map((a) => a.precio)).toEqual([3, 1, 2]);
  });
});
