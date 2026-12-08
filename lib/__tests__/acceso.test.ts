import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  accesoValido,
  codigoCorrecto,
  codigoEquipo,
  crearSesion,
  DURACION_SESION_MS,
} from "@/lib/acceso";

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

describe("crearSesion", () => {
  it("es vacía sin código configurado", () => {
    expect(crearSesion()).toBe("");
  });

  it("incluye un vencimiento y una firma", () => {
    process.env["CODIGO_EQUIPO"] = "equipo-secreto";
    const ahora = 1_700_000_000_000;
    const sesion = crearSesion(ahora);
    const [expira, firma] = sesion.split(".");
    expect(Number(expira)).toBe(ahora + DURACION_SESION_MS);
    expect(firma).toMatch(/^[0-9a-f]{64}$/);
  });
});

describe("accesoValido", () => {
  it("rechaza cualquier valor cuando no hay código configurado", () => {
    expect(accesoValido(undefined)).toBe(false);
    expect(accesoValido("cualquier-cosa")).toBe(false);
  });

  it("acepta una sesión firmada vigente", () => {
    process.env["CODIGO_EQUIPO"] = "equipo-secreto";
    const ahora = 1_700_000_000_000;
    expect(accesoValido(crearSesion(ahora), ahora + 1000)).toBe(true);
  });

  it("rechaza una sesión vencida aunque no exista código nuevo", () => {
    process.env["CODIGO_EQUIPO"] = "equipo-secreto";
    const ahora = 1_700_000_000_000;
    const sesion = crearSesion(ahora);
    expect(accesoValido(sesion, ahora + DURACION_SESION_MS + 1)).toBe(false);
  });

  it("rechaza firmas manipuladas o vacías", () => {
    process.env["CODIGO_EQUIPO"] = "equipo-secreto";
    const ahora = 1_700_000_000_000;
    const sesion = crearSesion(ahora);
    const manipulado = `${sesion.slice(0, -1)}${sesion.endsWith("0") ? "1" : "0"}`;
    expect(accesoValido(manipulado, ahora + 1000)).toBe(false);
    expect(accesoValido("", ahora)).toBe(false);
    expect(accesoValido("sin-punto", ahora)).toBe(false);
  });
});

describe("codigoCorrecto", () => {
  it("acepta el código exacto y rechaza el resto", () => {
    process.env["CODIGO_EQUIPO"] = "equipo-secreto";
    expect(codigoCorrecto("equipo-secreto")).toBe(true);
    expect(codigoCorrecto("equipo-secret0")).toBe(false);
    expect(codigoCorrecto("corto")).toBe(false);
  });

  it("rechaza todo si no hay código configurado", () => {
    expect(codigoCorrecto("lo-que-sea")).toBe(false);
  });
});
