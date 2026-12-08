import { describe, expect, it } from "vitest";
import {
  enlaceWhatsApp,
  numeroWhatsApp,
  telefonoVisible,
} from "@/lib/contacto";

describe("numeroWhatsApp", () => {
  it("antepone 507 a un número local de 8 dígitos", () => {
    expect(numeroWhatsApp("6629-9085")).toBe("50766299085");
  });

  it("mantiene un número que ya empieza con 507", () => {
    expect(numeroWhatsApp("50766299085")).toBe("50766299085");
  });

  it("devuelve cadena vacía para números inválidos", () => {
    expect(numeroWhatsApp("123")).toBe("");
    expect(numeroWhatsApp("")).toBe("");
  });
});

describe("enlaceWhatsApp", () => {
  it("arma el enlace con el número normalizado y el mensaje codificado", () => {
    const enlace = enlaceWhatsApp("6629-9085", "Hola mundo");
    expect(enlace).toBe("https://wa.me/50766299085?text=Hola%20mundo");
  });

  it("devuelve el enlace base cuando el número no es válido", () => {
    expect(enlaceWhatsApp("123")).toBe("https://wa.me/");
  });
});

describe("telefonoVisible", () => {
  it("formatea un número local de 8 dígitos", () => {
    expect(telefonoVisible("66299085")).toBe("+507 6629-9085");
  });

  it("formatea un número con código de país incluido", () => {
    expect(telefonoVisible("50766299085")).toBe("+507 6629-9085");
  });

  it("devuelve el valor original si no puede interpretarlo", () => {
    expect(telefonoVisible("123")).toBe("123");
  });
});
