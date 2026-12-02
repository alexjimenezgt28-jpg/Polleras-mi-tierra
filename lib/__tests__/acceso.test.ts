import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { accesoValido, codigoEquipo, marcaAcceso } from "@/lib/acceso";

const original = process.env["CODIGO_EQUIPO"];

beforeEach(() => {
  delete process.env["CODIGO_EQUIPO"];
});

afterEach(() => {
  if (original === undefined) {
    delete process.env["CODIGO_EQUIPO"];
  } else {
    process.env["CODIGO_EQUIPO"] = original;
  }
});

describe("codigoEquipo", () => {
  it("devuelve cadena vacía cuando no hay configuración", () => {
    expect(codigoEquipo()).toBe("");
  });

  it("recorta espacios del código configurado", () => {
    process.env["CODIGO_EQUIPO"] = "  equipo-secreto  ";
    expect(codigoEquipo()).toBe("equipo-secreto");
  });
});

describe("marcaAcceso", () => {
  it("es vacía sin código configurado", () => {
    expect(marcaAcceso()).toBe("");
  });

  it("es un hash sha256 hexadecimal de 64 caracteres", () => {
    process.env["CODIGO_EQUIPO"] = "equipo-secreto";
    const marca = marcaAcceso();
    expect(marca).toMatch(/^[0-9a-f]{64}$/);
    expect(marca).not.toBe("equipo-secreto");
  });
});

describe("accesoValido", () => {
  it("rechaza cualquier valor cuando no hay código configurado", () => {
    expect(accesoValido(undefined)).toBe(false);
    expect(accesoValido("cualquier-cosa")).toBe(false);
  });

  it("acepta la marca correcta", () => {
    process.env["CODIGO_EQUIPO"] = "equipo-secreto";
    expect(accesoValido(marcaAcceso())).toBe(true);
  });

  it("rechaza marcas incorrectas o vacías", () => {
    process.env["CODIGO_EQUIPO"] = "equipo-secreto";
    expect(accesoValido("incorrecto")).toBe(false);
    expect(accesoValido(undefined)).toBe(false);
  });
});
