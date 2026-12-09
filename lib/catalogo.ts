export const TECNICAS = [
  "Bordado a mano",
  "Marcado (punto de cruz)",
  "Zurcido y calado",
  "Talco al sol",
  "Talco en sombra",
  "Encaje de mundillo",
  "Sin labor (tela estampada)",
] as const;

export const ESTILOS = [
  "Montuna",
  "Guararé",
  "Chiriquí",
  "Chorrerana",
  "Blanca",
  "Organza",
  "Coquito",
  "Lujo",
] as const;

export const LINEAS = ["Damas", "Niñas", "Lujo"] as const;

export type Linea = (typeof LINEAS)[number];

export type ArticuloCatalogo = {
  id: string;
  nombre: string;
  talla: string;
  color: string;
  estilo: string;
  tecnica?: string;
  categoria?: string;
  linea?: Linea;
  medidas?: string;
  incluye?: string[];
  noIncluye?: string[];
};

export type Pollera = ArticuloCatalogo & {
  descripcion: string;
  tecnica: string;
  precioSola: number;
  precioCombo: number;
  imagenUrl: string | null;
  fechasOcupadas: string[];
};

export function coloresDe(color: string): string[] {
  const partes = color
    .split(/\s+y\s+|\s*,\s*/i)
    .map((parte) => parte.trim())
    .filter((parte) => parte !== "")
    .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1).toLowerCase());
  return Array.from(new Set(partes));
}

const MEDIDAS_POR_TALLA: Record<string, string> = {
  S: "Busto 86 cm · cintura 66 cm · largo 102 cm",
  M: "Busto 92 cm · cintura 72 cm · largo 106 cm",
  L: "Busto 98 cm · cintura 78 cm · largo 110 cm",
  "4": "Pecho 58 cm · cintura 54 cm · largo 72 cm",
  "6": "Pecho 62 cm · cintura 56 cm · largo 78 cm",
  "8": "Pecho 66 cm · cintura 60 cm · largo 84 cm",
  "10": "Pecho 72 cm · cintura 64 cm · largo 90 cm",
};

export function lineaDe(articulo: {
  nombre: string;
  estilo: string;
  linea?: Linea;
}): Linea {
  if (articulo.linea) {
    return articulo.linea;
  }

  if (articulo.nombre.toLocaleLowerCase("es").includes("niña")) {
    return "Niñas";
  }

  return articulo.estilo === "Lujo" ? "Lujo" : "Damas";
}

export function medidasDe(articulo: { talla: string; medidas?: string }): string {
  return (
    articulo.medidas ??
    MEDIDAS_POR_TALLA[articulo.talla.toUpperCase()] ??
    `Talla ${articulo.talla} · medidas exactas se confirman en la prueba.`
  );
}

/**
 * La colección de gala agrupa las piezas de línea Lujo y las que llevan "gala"
 * en el nombre. Así la vitrina principal no depende de una categoría nueva en
 * la base de datos y sigue funcionando con los datos actuales.
 */
export function esPolleraDeGala(
  pollera: Pick<Pollera, "nombre" | "estilo" | "linea">,
): boolean {
  return (
    lineaDe(pollera) === "Lujo" ||
    pollera.nombre.toLocaleLowerCase("es").includes("gala")
  );
}

/**
 * Ordena las candidatas por afinidad real: primero el estilo regional, luego la
 * técnica, después la línea y la talla. Excluye la pieza actual para que el
 * carrusel de similares nunca se repita a sí mismo.
 */
export function similaresDe(
  actual: Pollera,
  candidatas: Pollera[],
  limite = 8,
): Pollera[] {
  if (limite <= 0) {
    return [];
  }

  return candidatas
    .filter((candidata) => candidata.id !== actual.id)
    .map((candidata) => {
      let puntos = 0;

      if (candidata.estilo === actual.estilo) {
        puntos += 4;
      }

      if (candidata.tecnica === actual.tecnica) {
        puntos += 2;
      }

      if (lineaDe(candidata) === lineaDe(actual)) {
        puntos += 1;
      }

      if (candidata.talla === actual.talla) {
        puntos += 1;
      }

      return { candidata, puntos };
    })
    .filter(({ puntos }) => puntos > 0)
    .sort(
      (a, b) =>
        b.puntos - a.puntos ||
        a.candidata.nombre.localeCompare(b.candidata.nombre, "es"),
    )
    .slice(0, limite)
    .map(({ candidata }) => candidata);
}

/**
 * Mantiene el orden curado del catálogo y solo descarta las piezas ocupadas
 * para la fecha elegida. Se usa para la vitrina de recomendadas.
 */
export function recomendadasDe(
  pollerasDisponibles: Pollera[],
  fecha: string,
  excluirIds: string[] = [],
  limite = 8,
): Pollera[] {
  if (limite <= 0) {
    return [];
  }

  const excluidas = new Set(excluirIds);

  return pollerasDisponibles
    .filter((pollera) => !excluidas.has(pollera.id))
    .filter((pollera) => fecha === "" || !pollera.fechasOcupadas.includes(fecha))
    .slice(0, limite);
}

export const polleras: Pollera[] = [
  {
    id: "gala-roja",
    nombre: "Pollera de gala roja",
    talla: "M",
    color: "Rojo y blanco",
    descripcion: "Bordado floral, falda amplia y manto a juego. Ideal para fiestas formales.",
    tecnica: "Bordado a mano",
    estilo: "Lujo",
    precioSola: 45,
    precioCombo: 70,
    imagenUrl: "/polleras/gala-roja.png",
    fechasOcupadas: ["2026-11-28", "2026-12-05"],
  },
  {
    id: "encaje-azul",
    nombre: "Pollera de encaje azul",
    talla: "S",
    color: "Azul y crema",
    descripcion: "Encaje delicado y toque de seda. Muy liviana para eventos de día.",
    tecnica: "Encaje de mundillo",
    estilo: "Blanca",
    precioSola: 40,
    precioCombo: 65,
    imagenUrl: "/polleras/encaje-azul.png",
    fechasOcupadas: ["2026-11-29"],
  },
  {
    id: "fiesta-dorada",
    nombre: "Pollera de fiesta dorada",
    talla: "L",
    color: "Dorado y marfil",
    descripcion: "Brillo discreto, vuelo generoso y cinta de satén. Para ocasiones especiales.",
    tecnica: "Zurcido y calado",
    estilo: "Lujo",
    precioSola: 55,
    precioCombo: 85,
    imagenUrl: "/polleras/fiesta-dorada.png",
    fechasOcupadas: ["2026-12-02", "2026-12-12"],
  },
  {
    id: "diario-verde",
    nombre: "Pollera de diario verde",
    talla: "M",
    color: "Verde y blanco",
    descripcion: "Diseño sencillo y cómodo, perfecta para sesiones de fotos y pruebas.",
    tecnica: "Sin labor (tela estampada)",
    estilo: "Montuna",
    precioSola: 35,
    precioCombo: 60,
    imagenUrl: "/polleras/diario-verde.png",
    fechasOcupadas: ["2026-12-01"],
  },
  {
    id: "gala-blanca-perla",
    nombre: "Gala blanca de perlas",
    talla: "M",
    color: "Blanco y marfil",
    descripcion: "Talco al sol sobre tela de hilo, con calados florales y tembleques de perla.",
    tecnica: "Talco al sol",
    estilo: "Blanca",
    precioSola: 120,
    precioCombo: 180,
    imagenUrl: "/polleras/gala-roja.png",
    fechasOcupadas: ["2026-12-10"],
  },
  {
    id: "gala-santena-zurcida",
    nombre: "Gala santeña zurcida",
    talla: "S",
    color: "Blanco y rojo",
    descripcion: "Zurcido con hilo de color y calados, trencillas de mundillo y encaje valenciano.",
    tecnica: "Zurcido y calado",
    estilo: "Guararé",
    precioSola: 110,
    precioCombo: 170,
    imagenUrl: "/polleras/fiesta-dorada.png",
    fechasOcupadas: ["2026-12-18"],
  },
  {
    id: "marcada-azul",
    nombre: "Pollera marcada azul",
    talla: "M",
    color: "Azul y blanco",
    descripcion: "Punto de cruz con motivos florales y aves sobre lienzo blanco.",
    tecnica: "Marcado (punto de cruz)",
    estilo: "Guararé",
    precioSola: 90,
    precioCombo: 140,
    imagenUrl: "/polleras/encaje-azul.png",
    fechasOcupadas: ["2026-12-15"],
  },
  {
    id: "labor-rosada",
    nombre: "Pollera de labor rosada",
    talla: "L",
    color: "Rosado y blanco",
    descripcion: "Sombreado en talco, calados finos y vuelo amplio para eventos de día.",
    tecnica: "Talco en sombra",
    estilo: "Chiriquí",
    precioSola: 95,
    precioCombo: 150,
    imagenUrl: "/polleras/gala-roja.png",
    fechasOcupadas: ["2026-12-08"],
  },
  {
    id: "organza-amarilla",
    nombre: "Pollera de organza amarilla",
    talla: "S",
    color: "Amarillo y crema",
    descripcion: "Organza ligera sin labor, con encaje en las arandelas y pretina.",
    tecnica: "Sin labor (tela estampada)",
    estilo: "Organza",
    precioSola: 50,
    precioCombo: 80,
    imagenUrl: "/polleras/fiesta-dorada.png",
    fechasOcupadas: ["2026-12-20"],
  },
  {
    id: "gala-morada",
    nombre: "Pollera de gala morada",
    talla: "M",
    color: "Morado y blanco",
    descripcion: "Bordado a mano con racimos de uvas y piñas, inspirado en la labor santeña.",
    tecnica: "Bordado a mano",
    estilo: "Lujo",
    precioSola: 100,
    precioCombo: 155,
    imagenUrl: "/polleras/gala-roja.png",
    fechasOcupadas: ["2026-12-22"],
  },
  {
    id: "encaje-blanco",
    nombre: "Pollera de encaje blanco",
    talla: "S",
    color: "Blanco y crema",
    descripcion: "Trencillas de mundillo y encajes valencianos en camisa y pollerón.",
    tecnica: "Encaje de mundillo",
    estilo: "Blanca",
    precioSola: 75,
    precioCombo: 115,
    imagenUrl: "/polleras/encaje-azul.png",
    fechasOcupadas: ["2026-12-03"],
  },
  {
    id: "montuna-verde",
    nombre: "Pollera montuna verde",
    talla: "L",
    color: "Verde y crema",
    descripcion: "Pollera de campo sin labores, cómoda para desfiles y presentaciones folclóricas.",
    tecnica: "Sin labor (tela estampada)",
    estilo: "Montuna",
    precioSola: 45,
    precioCombo: 70,
    imagenUrl: "/polleras/diario-verde.png",
    fechasOcupadas: ["2026-12-09"],
  },
  {
    id: "talco-dorado",
    nombre: "Pollera de talco dorado",
    talla: "M",
    color: "Dorado y blanco",
    descripcion: "Sobrepuesto de percal en tela de hilo, con sombreado y calados a juego.",
    tecnica: "Talco al sol",
    estilo: "Chorrerana",
    precioSola: 105,
    precioCombo: 160,
    imagenUrl: "/polleras/fiesta-dorada.png",
    fechasOcupadas: ["2026-12-14"],
  },
  {
    id: "calada-celeste",
    nombre: "Pollera calada celeste",
    talla: "S",
    color: "Azul y blanco",
    descripcion: "Calados tipo ojito de muñeca y cañita sobre diseño floral zurcido.",
    tecnica: "Zurcido y calado",
    estilo: "Coquito",
    precioSola: 98,
    precioCombo: 148,
    imagenUrl: "/polleras/encaje-azul.png",
    fechasOcupadas: ["2026-12-17"],
  },
  {
    id: "bordada-fucsia",
    nombre: "Pollera bordada fucsia",
    talla: "M",
    color: "Rosado y marfil",
    descripcion: "Bordado con mariposas y colibríes, gallardete de satén a juego.",
    tecnica: "Bordado a mano",
    estilo: "Guararé",
    precioSola: 88,
    precioCombo: 135,
    imagenUrl: "/polleras/gala-roja.png",
    fechasOcupadas: ["2026-12-21"],
  },
  {
    id: "lino-natural",
    nombre: "Pollera de lino natural",
    talla: "L",
    color: "Crema y blanco",
    descripcion: "Lino trabajado en punto de cruz con diseños geométricos y florales.",
    tecnica: "Marcado (punto de cruz)",
    estilo: "Coquito",
    precioSola: 85,
    precioCombo: 130,
    imagenUrl: "/polleras/diario-verde.png",
    fechasOcupadas: ["2026-12-11"],
  },
  {
    id: "fiesta-multicolor",
    nombre: "Pollera de fiesta multicolor",
    talla: "M",
    color: "Multicolor",
    descripcion: "Tela estampada de colores vivos con arandelas rematadas en encaje.",
    tecnica: "Sin labor (tela estampada)",
    estilo: "Chiriquí",
    precioSola: 60,
    precioCombo: 95,
    imagenUrl: "/polleras/fiesta-dorada.png",
    fechasOcupadas: ["2026-12-07"],
  },
  {
    id: "novia-perla",
    nombre: "Pollera de novia perla",
    talla: "S",
    color: "Blanco y perla",
    descripcion: "Conjunto blanco con trencillas de mundillo, tembleques de perla y velo.",
    tecnica: "Encaje de mundillo",
    estilo: "Blanca",
    linea: "Lujo",
    precioSola: 130,
    precioCombo: 200,
    imagenUrl: "/polleras/encaje-azul.png",
    fechasOcupadas: ["2026-12-25"],
  },
  {
    id: "nina-gala-rosa",
    nombre: "Pollera de niña gala rosa",
    talla: "6",
    color: "Rosado y blanco",
    descripcion: "Conjunto de gala para niña con falda amplia, camisa bordada y tembleques ligeros.",
    tecnica: "Bordado a mano",
    estilo: "Guararé",
    linea: "Niñas",
    medidas: "Talla 6 · pecho 62 cm · cintura 56 cm · largo 78 cm",
    incluye: ["Pollera", "Camisa", "Enagua", "Tembleques"],
    noIncluye: ["Zapatillas", "Joyero", "Maquillaje"],
    precioSola: 30,
    precioCombo: 50,
    imagenUrl: "/polleras/gala-roja.png",
    fechasOcupadas: ["2026-12-06"],
  },
  {
    id: "nina-montuna-verde",
    nombre: "Pollera de niña montuna",
    talla: "8",
    color: "Verde y crema",
    descripcion: "Pollera de campo para niña, cómoda para desfiles y presentaciones escolares.",
    tecnica: "Sin labor (tela estampada)",
    estilo: "Montuna",
    linea: "Niñas",
    medidas: "Talla 8 · pecho 66 cm · cintura 60 cm · largo 84 cm",
    incluye: ["Pollera", "Camisa", "Enagua"],
    noIncluye: ["Tembleques", "Zapatillas", "Joyero"],
    precioSola: 28,
    precioCombo: 45,
    imagenUrl: "/polleras/diario-verde.png",
    fechasOcupadas: ["2026-12-13"],
  },
  {
    id: "nina-blanca-perla",
    nombre: "Pollera de niña blanca",
    talla: "10",
    color: "Blanco y perla",
    descripcion: "Conjunto blanco de niña con calados suaves y tembleques de perla.",
    tecnica: "Talco al sol",
    estilo: "Blanca",
    linea: "Niñas",
    medidas: "Talla 10 · pecho 72 cm · cintura 64 cm · largo 90 cm",
    incluye: ["Pollera", "Camisa", "Enagua", "Tembleques"],
    noIncluye: ["Zapatillas", "Joyero", "Maquillaje"],
    precioSola: 38,
    precioCombo: 60,
    imagenUrl: "/polleras/encaje-azul.png",
    fechasOcupadas: ["2026-12-19"],
  },
];
