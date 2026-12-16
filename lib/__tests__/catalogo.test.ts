import { describe, expect, it } from "vitest";
import {
  coloresDe,
  esPolleraDeGala,
  ESTILOS,
  lineaDe,
  medidasDe,
  polleras,
  recomendadasDe,
  similaresDe,
  TECNICAS,
} from "@/lib/catalogo";

describe("coloresDe", () => {
  it("separa colores unidos por 'y'", () => {
    expect(coloresDe("Blanco y rojo")).toEqual(["Blanco", "Rojo"]);
  });

  it("separa colores por coma, normaliza y elimina duplicados", () => {
    expect(coloresDe("rojo, ROJO , azul")).toEqual(["Rojo", "Azul"]);
  });

  it("ignora espacios y valores vacíos", () => {
    expect(coloresDe("   ")).toEqual([]);
    expect(coloresDe("")).toEqual([]);
  });

  it("conserva un solo color", () => {
    expect(coloresDe("Multicolor")).toEqual(["Multicolor"]);
  });
});

describe("lineaDe", () => {
  it("respeta la línea indicada explícitamente", () => {
    expect(lineaDe({ nombre: "Pollera", estilo: "Lujo", linea: "Damas" })).toBe(
      "Damas",
    );
  });

  it("detecta polleras de niña por el nombre", () => {
    expect(lineaDe({ nombre: "Pollera de niña", estilo: "Coquito" })).toBe(
      "Niñas",
    );
  });

  it("clasifica el estilo Lujo como línea Lujo", () => {
    expect(lineaDe({ nombre: "Pollera", estilo: "Lujo" })).toBe("Lujo");
  });

  it("usa Damas como línea por defecto", () => {
    expect(lineaDe({ nombre: "Pollera", estilo: "Montuna" })).toBe("Damas");
  });
});

describe("medidasDe", () => {
  it("devuelve las medidas explícitas del artículo", () => {
    expect(
      medidasDe({ talla: "S", medidas: "Medida personalizada" }),
    ).toBe("Medida personalizada");
  });

  it("usa la tabla de medidas según la talla", () => {
    expect(medidasDe({ talla: "S" })).toContain("Busto 86 cm");
    expect(medidasDe({ talla: "m" })).toContain("Busto 92 cm");
  });

  it("genera un mensaje de respaldo para tallas desconocidas", () => {
    expect(medidasDe({ talla: "XXL" })).toContain("Talla XXL");
  });
});

describe("colecciones del catálogo", () => {
  it("detecta polleras de gala por línea o por nombre", () => {
    expect(
      esPolleraDeGala({ nombre: "Pollera de gala roja", estilo: "Lujo" }),
    ).toBe(true);
    expect(
      esPolleraDeGala({ nombre: "Gala blanca de perlas", estilo: "Blanca" }),
    ).toBe(true);
    expect(
      esPolleraDeGala({ nombre: "Pollera de diario verde", estilo: "Montuna" }),
    ).toBe(false);
  });

  it("excluye la pieza actual y prioriza el mismo estilo en similares", () => {
    const actual = polleras.find((pollera) => pollera.id === "coquito-bordada-naranja-xl");

    expect(actual).toBeDefined();

    if (!actual) {
      return;
    }

    const similares = similaresDe(actual, polleras);

    expect(similares.length).toBeGreaterThan(0);
    expect(similares.some((pollera) => pollera.id === actual.id)).toBe(false);
    expect(similares[0]?.estilo).toBe(actual.estilo);
  });

  it("respeta el límite y descarta piezas ocupadas en recomendadas", () => {
    const recomendadas = recomendadasDe(
      polleras,
      "2026-11-28",
      ["gala-roja"],
      3,
    );

    expect(recomendadas).toHaveLength(3);
    expect(recomendadas.some((pollera) => pollera.id === "gala-roja")).toBe(false);
    expect(
      recomendadas.every(
        (pollera) => !pollera.fechasOcupadas.includes("2026-11-28"),
      ),
    ).toBe(true);
  });
});

describe("datos del catálogo", () => {
  it("tiene al menos una pollera", () => {
    expect(polleras.length).toBeGreaterThan(0);
  });

  it("usa identificadores únicos", () => {
    const ids = polleras.map((pollera) => pollera.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cada pollera tiene los campos obligatorios completos", () => {
    for (const pollera of polleras) {
      expect(pollera.id).not.toBe("");
      expect(pollera.nombre).not.toBe("");
      expect(pollera.talla).not.toBe("");
      expect(pollera.color).not.toBe("");
      expect(pollera.descripcion).not.toBe("");
      expect(TECNICAS).toContain(pollera.tecnica);
      expect(ESTILOS).toContain(pollera.estilo);
    }
  });

  it("el precio del combo es mayor que el de la pollera sola", () => {
    for (const pollera of polleras) {
      expect(pollera.precioCombo).toBeGreaterThan(pollera.precioSola);
    }
  });

  it("los precios son positivos", () => {
    for (const pollera of polleras) {
      expect(pollera.precioSola).toBeGreaterThan(0);
      expect(pollera.precioCombo).toBeGreaterThan(0);
    }
  });
});
