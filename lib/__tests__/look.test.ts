import { describe, expect, it } from "vitest";
import { polleras } from "@/lib/catalogo";
import {
  ACCESORIOS_LOOK,
  calcularLook,
  precioBase,
  resumenLook,
} from "@/lib/look";

const pollera = polleras[0];
const precioAccesorio = (id: string) =>
  ACCESORIOS_LOOK.find((accesorio) => accesorio.id === id)?.precio ?? 0;

describe("precioBase", () => {
  it("usa el precio sola o combo según la modalidad", () => {
    expect(precioBase(pollera, "sola")).toBe(pollera.precioSola);
    expect(precioBase(pollera, "combo")).toBe(pollera.precioCombo);
  });
});

describe("calcularLook", () => {
  it("cobra solo la pollera cuando no hay accesorios", () => {
    const precio = calcularLook(pollera, { modo: "sola", accesorios: [] });

    expect(precio.base).toBe(pollera.precioSola);
    expect(precio.extras).toBe(0);
    expect(precio.total).toBe(pollera.precioSola);
    expect(precio.lineas).toHaveLength(0);
  });

  it("suma los accesorios opcionales al precio sola", () => {
    const precio = calcularLook(pollera, {
      modo: "sola",
      accesorios: ["joyero", "velo"],
    });

    expect(precio.extras).toBe(precioAccesorio("joyero") + precioAccesorio("velo"));
    expect(precio.total).toBe(pollera.precioSola + precio.extras);
  });

  it("en modo combo usa el precio combo y no vuelve a cobrar lo incluido", () => {
    const precio = calcularLook(pollera, { modo: "combo", accesorios: [] });

    expect(precio.base).toBe(pollera.precioCombo);
    const incluidos = precio.lineas.filter((linea) => linea.incluido);
    expect(incluidos.length).toBeGreaterThan(0);
    expect(incluidos.every((linea) => linea.precio === 0)).toBe(true);
    expect(precio.total).toBe(pollera.precioCombo);
  });

  it("en modo combo sigue cobrando los adicionales", () => {
    const precio = calcularLook(pollera, {
      modo: "combo",
      accesorios: ["joyero", "camisa"],
    });

    expect(precio.extras).toBe(precioAccesorio("joyero"));
    expect(precio.total).toBe(pollera.precioCombo + precioAccesorio("joyero"));
  });

  it("ignora accesorios desconocidos", () => {
    const precio = calcularLook(pollera, {
      modo: "sola",
      accesorios: ["no-existe", "otro-inventado"],
    });

    expect(precio.extras).toBe(0);
    expect(precio.total).toBe(pollera.precioSola);
  });
});

describe("resumenLook", () => {
  it("describe la modalidad, los adicionales y el total", () => {
    const precio = calcularLook(pollera, { modo: "combo", accesorios: ["joyero"] });
    const resumen = resumenLook(pollera.nombre, "combo", precio);

    expect(resumen).toContain(pollera.nombre);
    expect(resumen).toContain("con prendas y tembleques");
    expect(resumen).toContain("Joyero completo");
    expect(resumen).toContain(`total ${precio.total.toFixed(2)}`);
    expect(resumen.length).toBeLessThanOrEqual(400);
  });
});
