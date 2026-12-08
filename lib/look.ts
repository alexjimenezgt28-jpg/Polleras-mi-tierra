// Lógica pura del "Look Builder". Se separa de la interfaz para poder probarla
// y para que el servidor use exactamente las mismas reglas de precio que la clienta.
//
// Regla de negocio: el precio "combo" (con prendas y tembleques) ya incluye camisa,
// enagua y tembleques. Por eso, en modo combo esos accesorios se muestran como
// incluidos y NO se vuelven a cobrar; los adicionales (joyero, zapatillas, velo,
// maquillaje) siempre se suman aparte.

export type ModoLook = "sola" | "combo";

export type AccesorioLook = {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  incluidoEnCombo: boolean;
};

export const ACCESORIOS_LOOK: AccesorioLook[] = [
  {
    id: "camisa",
    nombre: "Camisa bordada",
    descripcion: "Camisa a juego con la labor de la pollera.",
    precio: 20,
    incluidoEnCombo: true,
  },
  {
    id: "enagua",
    nombre: "Enagua de vuelo",
    descripcion: "Enagua que da volumen y caída al pollerón.",
    precio: 15,
    incluidoEnCombo: true,
  },
  {
    id: "tembleques",
    nombre: "Tembleques de perla",
    descripcion: "Par de tembleques tradicionales para el peinado.",
    precio: 25,
    incluidoEnCombo: true,
  },
  {
    id: "joyero",
    nombre: "Joyero completo",
    descripcion: "Prendedor, cadenas y aretes de fantasía fina.",
    precio: 30,
    incluidoEnCombo: false,
  },
  {
    id: "zapatillas",
    nombre: "Zapatillas a juego",
    descripcion: "Calzado tradicional coordinado con el conjunto.",
    precio: 18,
    incluidoEnCombo: false,
  },
  {
    id: "velo",
    nombre: "Velo de novia",
    descripcion: "Velo de tul con remate de encaje para la novia.",
    precio: 25,
    incluidoEnCombo: false,
  },
  {
    id: "maquillaje",
    nombre: "Maquillaje y peinado",
    descripcion: "Servicio de arreglo inspirado en la época.",
    precio: 35,
    incluidoEnCombo: false,
  },
];

export type LineaLook = {
  id: string;
  nombre: string;
  precio: number;
  incluido: boolean;
};

export type PrecioLook = {
  base: number;
  extras: number;
  total: number;
  lineas: LineaLook[];
};

type PolleraPrecio = {
  precioSola: number;
  precioCombo: number;
};

// Precio de la pollera según la modalidad elegida.
export function precioBase(pollera: PolleraPrecio, modo: ModoLook): number {
  return modo === "combo" ? pollera.precioCombo : pollera.precioSola;
}

// Calcula el total del look. Ignora accesorios desconocidos para no confiar en
// valores que vengan manipulados desde el navegador.
export function calcularLook(
  pollera: PolleraPrecio,
  opciones: { modo: ModoLook; accesorios: string[] },
): PrecioLook {
  const base = precioBase(pollera, opciones.modo);
  const seleccionados = new Set(opciones.accesorios);
  const lineas: LineaLook[] = [];
  let extras = 0;

  for (const accesorio of ACCESORIOS_LOOK) {
    const incluido = opciones.modo === "combo" && accesorio.incluidoEnCombo;
    if (!incluido && !seleccionados.has(accesorio.id)) {
      continue;
    }

    // Lo incluido en el combo se lista con precio 0 para que el total sea claro.
    const precio = incluido ? 0 : accesorio.precio;
    extras += precio;
    lineas.push({
      id: accesorio.id,
      nombre: accesorio.nombre,
      precio,
      incluido,
    });
  }

  return { base, extras, total: base + extras, lineas };
}

// Resumen legible que se guarda en las notas de la reserva y se muestra al equipo.
// El servidor valida su longitud antes de persistirlo.
export function resumenLook(
  polleraNombre: string,
  modo: ModoLook,
  precio: PrecioLook,
): string {
  const modalidad = modo === "combo" ? "con prendas y tembleques" : "sola";
  const partes = [`${polleraNombre} (${modalidad})`];

  for (const linea of precio.lineas) {
    partes.push(
      linea.incluido
        ? `${linea.nombre} (incluido)`
        : `${linea.nombre} (+${linea.precio.toFixed(2)})`,
    );
  }

  partes.push(`total ${precio.total.toFixed(2)}`);
  return partes.join(" · ");
}
