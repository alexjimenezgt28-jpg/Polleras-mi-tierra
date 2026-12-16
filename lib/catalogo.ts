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
  XL: "Busto 104 cm · cintura 84 cm · largo 114 cm",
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
    .filter((pollera) => pollera.id !== actual.id)
    .map((pollera) => {
      let puntaje = 0;

      if (pollera.estilo === actual.estilo) {
        puntaje += 4;
      }
      if (pollera.tecnica === actual.tecnica) {
        puntaje += 3;
      }
      if (lineaDe(pollera) === lineaDe(actual)) {
        puntaje += 2;
      }
      if (pollera.talla === actual.talla) {
        puntaje += 1;
      }

      return { pollera, puntaje };
    })
    .sort((a, b) => b.puntaje - a.puntaje || a.pollera.nombre.localeCompare(b.pollera.nombre, "es"))
    .slice(0, limite)
    .map(({ pollera }) => pollera);
}

export function recomendadasDe(
  todas: Pollera[],
  fecha: string,
  excluirIds: string[] = [],
  limite = 8,
): Pollera[] {
  if (limite <= 0) {
    return [];
  }

  const excluidas = new Set(excluirIds);
  // Sin fecha mostramos opciones variadas (sin tocar reglas de negocio de bloqueo).
  const disponibles =
    fecha === ""
      ? todas
      : todas.filter((pollera) => !pollera.fechasOcupadas.includes(fecha));

  return disponibles
    .filter((pollera) => !excluidas.has(pollera.id))
    .sort((a, b) => a.precioSola - b.precioSola || a.nombre.localeCompare(b.nombre, "es"))
    .slice(0, limite);
}

/**
 * Datos reales de alquiler cargados desde docs/datos-reales.xlsx.
 * Se deja sin fechas ocupadas de ejemplo: la disponibilidad real la define la BD/reservas.
 */
export const polleras: Pollera[] = [

  {
    id: "montuna-santena-rosa-m",
    nombre: "Pollera Montuna Santeña",
    talla: "M",
    color: "Rosa",
    descripcion: "Marcada, tonalidades en rosado, amarillo y naranja, a juego con el faldon.",
    tecnica: "Marcado (punto de cruz)",
    estilo: "Montuna",
    linea: "Damas",
    precioSola: 375,
    precioCombo: 625,
    imagenUrl: "/alquiler/montuna-santena-rosa-m.jpg",
    fechasOcupadas: [],
  },
  {
    id: "lujo-azul-l",
    nombre: "Pollera de lujo azul",
    talla: "L",
    color: "Azul",
    descripcion: "Zurcida en tonos azules y morados",
    tecnica: "Zurcido y calado",
    estilo: "Lujo",
    linea: "Lujo",
    precioSola: 550,
    precioCombo: 750,
    imagenUrl: "/alquiler/lujo-azul-l.jpg",
    fechasOcupadas: [],
  },
  {
    id: "lujo-fiuccia-s",
    nombre: "Pollera de lujo fiuccia",
    talla: "S",
    color: "Fiuccia",
    descripcion: "Marcada, tonalidades en morado, naranja y fiuccia.",
    tecnica: "Marcado (punto de cruz)",
    estilo: "Lujo",
    linea: "Lujo",
    precioSola: 650,
    precioCombo: 965,
    imagenUrl: "/alquiler/lujo-fiuccia-s.jpg",
    fechasOcupadas: [],
  },
  {
    id: "lujo-negra-fiuccia-xl",
    nombre: "Pollera de lujo zurcida negra con fiuccia",
    talla: "XL",
    color: "Negro y fiuccia",
    descripcion: "Zurcida negra con tonos morados y rosados.",
    tecnica: "Zurcido y calado",
    estilo: "Lujo",
    linea: "Lujo",
    precioSola: 500,
    precioCombo: 875,
    imagenUrl: "/alquiler/lujo-negra-fiuccia-xl.jpg",
    fechasOcupadas: [],
  },
  {
    id: "lujo-blanca-l",
    nombre: "Pollera de lujo blanca",
    talla: "L",
    color: "Blanca",
    descripcion: "Sombreada blanca y calada.",
    tecnica: "Talco al sol",
    estilo: "Lujo",
    linea: "Lujo",
    precioSola: 500,
    precioCombo: 850,
    imagenUrl: "/alquiler/lujo-blanca-l.jpg",
    fechasOcupadas: [],
  },
  {
    id: "lujo-negra-m",
    nombre: "Pollera de lujo negra",
    talla: "M",
    color: "Negra",
    descripcion: "Marcada al ojo, encajonada negra.",
    tecnica: "Marcado (punto de cruz)",
    estilo: "Lujo",
    linea: "Lujo",
    precioSola: 1100,
    precioCombo: 1450,
    imagenUrl: "/alquiler/lujo-negra-m.jpg",
    fechasOcupadas: [],
  },
  {
    id: "coquito-rosa-s",
    nombre: "Pollera de coquito",
    talla: "S",
    color: "Rosa",
    descripcion: "De coquito marcada en tonos rosados y fiuccia",
    tecnica: "Marcado (punto de cruz)",
    estilo: "Coquito",
    linea: "Damas",
    precioSola: 350,
    precioCombo: 675,
    imagenUrl: "/alquiler/coquito-rosa-s.jpg",
    fechasOcupadas: [],
  },
  {
    id: "coquito-bordada-naranja-xl",
    nombre: "Pollera bordada de coquito",
    talla: "XL",
    color: "Naranja",
    descripcion: "Bordada en tonos naranjas, amarillos y rojo vino",
    tecnica: "Bordado a mano",
    estilo: "Coquito",
    linea: "Damas",
    precioSola: 350,
    precioCombo: 600,
    imagenUrl: "/alquiler/coquito-bordada-naranja-xl.jpg",
    fechasOcupadas: [],
  },
  {
    id: "montuna-santena-fiuccia-xl",
    nombre: "Pollera Montuna Santeña",
    talla: "XL",
    color: "Fiuccia",
    descripcion: "Marcada al ojo, tonos rosados y fiuccia.",
    tecnica: "Marcado (punto de cruz)",
    estilo: "Montuna",
    linea: "Damas",
    precioSola: 300,
    precioCombo: 450,
    imagenUrl: "/alquiler/montuna-santena-fiuccia-xl.jpg",
    fechasOcupadas: [],
  },
  {
    id: "lujo-zurcida-naranja-m",
    nombre: "Pollera de lujo zurcida",
    talla: "M",
    color: "Naranja",
    descripcion: "Zurcida tonos naranjas y peach",
    tecnica: "Zurcido y calado",
    estilo: "Lujo",
    linea: "Lujo",
    precioSola: 500,
    precioCombo: 750,
    imagenUrl: "/alquiler/lujo-zurcida-naranja-m.jpg",
    fechasOcupadas: [],
  },
];
