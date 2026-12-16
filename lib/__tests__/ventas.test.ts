import { describe, expect, it } from "vitest";
import {
  CATEGORIAS_VENTA,
  prendasVenta,
  type PrendaVenta,
} from "@/lib/ventas";

const ACCESORIOS_EXCLUIDOS = ["Tembleque", "Joyero", "Zapato", "Accesorio"];

describe("datos de ventas", () => {
  it("tiene al menos una prenda", () => {
    expect(prendasVenta.length).toBeGreaterThan(0);
  });

  it("usa identificadores únicos", () => {
    const ids = prendasVenta.map((prenda) => prenda.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("solo permite categorías de la lista de ventas", () => {
    for (const prenda of prendasVenta) {
      expect(CATEGORIAS_VENTA).toContain(prenda.categoria);
    }
  });

  it("no incluye accesorios, solo prendas para vestir", () => {
    for (const prenda of prendasVenta) {
      expect(prenda.categoria).not.toBeUndefined();
      for (const accesorio of ACCESORIOS_EXCLUIDOS) {
        expect(prenda.categoria).not.toContain(accesorio);
      }
    }
  });

  it("todas las prendas tienen precio positivo", () => {
    for (const prenda of prendasVenta) {
      expect(prenda.precio).toBeGreaterThan(0);
    }
  });

  it("todas las prendas tienen campos obligatorios completos", () => {
    const requeridos: Array<keyof PrendaVenta> = [
      "id",
      "nombre",
      "categoria",
      "talla",
      "color",
      "descripcion",
      "estilo",
    ];

    for (const prenda of prendasVenta) {
      for (const campo of requeridos) {
        expect(String(prenda[campo] ?? "")).not.toBe("");
      }
    }
  });

  it("las im?genes apuntan a archivos locales del cat?logo o son nulas", () => {
    for (const prenda of prendasVenta) {
      if (prenda.imagenUrl !== null) {
        // Las prendas de venta usan la carpeta /ventas/; null se permite si no hay foto.
        expect(prenda.imagenUrl).toMatch(/^\/ventas\//);
      }
    }
  });
});
