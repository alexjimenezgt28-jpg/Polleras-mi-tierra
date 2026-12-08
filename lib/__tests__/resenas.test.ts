import { describe, expect, it } from "vitest";
import { resenaDe } from "@/lib/resenas";

const base = {
  nombre: "Prueba",
  estilo: "Montuna",
  talla: "M",
  color: "Rojo",
};

describe("resenaDe", () => {
  it("genera un título a partir del estilo", () => {
    const resena = resenaDe(base);
    expect(resena.titulo).toMatch(/memoria en movimiento$/);
    expect(resena.titulo).toContain("montuna");
  });

  it("incluye nombre, color y talla en la entradilla", () => {
    const resena = resenaDe(base);
    expect(resena.entradilla).toContain("Prueba");
    expect(resena.entradilla).toContain("rojo");
    expect(resena.entradilla).toContain("M");
  });

  it("siempre entrega tres párrafos y una nota de fuentes", () => {
    const resena = resenaDe(base);
    expect(resena.parrafos).toHaveLength(3);
    expect(resena.nota).toContain("No sustituye");
  });

  it("usa el estilo de respaldo cuando el estilo no existe", () => {
    const conocida = resenaDe(base);
    const desconocida = resenaDe({ ...base, estilo: "Inexistente" });
    expect(desconocida.titulo).not.toBe(conocida.titulo);
    expect(desconocida.titulo).toContain("paname");
  });

  it("usa la técnica de respaldo cuando la técnica no existe", () => {
    const conocida = resenaDe({ ...base, tecnica: "Bordado a mano" });
    const desconocida = resenaDe({ ...base, tecnica: "Inexistente" });
    expect(desconocida.oficio).not.toBe(conocida.oficio);
    expect(desconocida.oficio).not.toBe("");
  });

  it("usa el párrafo de categoría cuando se indica una categoría válida", () => {
    const sinCategoria = resenaDe(base);
    const conCategoria = resenaDe({ ...base, categoria: "Falda" });
    expect(conCategoria.parrafos[2]).not.toBe(sinCategoria.parrafos[2]);
    expect(conCategoria.parrafos).toHaveLength(3);
  });
});
