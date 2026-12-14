import { describe, expect, it } from "vitest";
import {
  agregarItemAColeccion,
  contarNoVistos,
  contarNoVistosDeColeccion,
  crearColeccion,
  marcarColeccionVista,
  normalizarCloset,
  type Closet,
  type ItemColeccion,
} from "@/lib/favoritos";

function item(id: string, tipo: ItemColeccion["tipo"] = "alquiler"): ItemColeccion {
  return {
    tipo,
    id,
    nombre: `Pieza ${id}`,
    imagenUrl: null,
    precio: 100,
    talla: "M",
    color: "Vino",
    href: `/alquiler/${id}`,
  };
}

function closetCon(id: string): { closet: Closet; coleccionId: string } {
  const creado = crearColeccion(normalizarCloset(null), "Pruebas");
  return {
    closet: agregarItemAColeccion(creado.closet, creado.coleccionId, item(id)),
    coleccionId: creado.coleccionId,
  };
}

describe("notificaciones de piezas nuevas", () => {
  it("marca como nueva una pieza recién agregada", () => {
    const { closet, coleccionId } = closetCon("p1");

    expect(contarNoVistos(closet)).toBe(1);
    expect(contarNoVistosDeColeccion(closet, coleccionId)).toBe(1);
  });

  it("apaga el aviso al marcar la lista como vista", () => {
    const { closet, coleccionId } = closetCon("p1");
    const visto = marcarColeccionVista(closet, coleccionId);

    expect(contarNoVistos(visto)).toBe(0);
    expect(contarNoVistosDeColeccion(visto, coleccionId)).toBe(0);
  });

  it("cuenta una vez la misma pieza guardada en dos listas", () => {
    const creado = crearColeccion(normalizarCloset(null), "Lista A");
    const otra = crearColeccion(creado.closet, "Lista B");
    const enA = agregarItemAColeccion(otra.closet, creado.coleccionId, item("p1"));
    const enAmbas = agregarItemAColeccion(enA, otra.coleccionId, item("p1"));

    expect(contarNoVistos(enAmbas)).toBe(1);
    expect(contarNoVistosDeColeccion(enAmbas, creado.coleccionId)).toBe(1);
    expect(contarNoVistosDeColeccion(enAmbas, otra.coleccionId)).toBe(1);
  });

  it("no vuelve a marcar como nueva una pieza que ya estaba en la lista", () => {
    const { closet, coleccionId } = closetCon("p1");
    const visto = marcarColeccionVista(closet, coleccionId);
    const repetido = agregarItemAColeccion(visto, coleccionId, item("p1"));

    expect(repetido.colecciones[0].items).toHaveLength(1);
    expect(contarNoVistos(repetido)).toBe(0);
  });

  it("trata como vistas las piezas de datos anteriores sin campo `vistos`", () => {
    const legado = normalizarCloset({
      colecciones: [
        { id: "col-1", nombre: "Vieja", items: [item("p1"), item("p2", "venta")] },
      ],
      eventoNombre: "",
      eventoFecha: "",
    });

    expect(legado.vistos).toHaveLength(2);
    expect(contarNoVistos(legado)).toBe(0);
  });
});
