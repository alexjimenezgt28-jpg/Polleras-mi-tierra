// "Mis polleras" vive en el navegador (localStorage) para que la clienta arme
// colecciones sin crear cuenta. Lógica pura y tolerante a datos viejos para
// que cambios de esquema no rompan lo guardado (prototipo local, no oficial).

export type TipoFavorito = "alquiler" | "venta";

// Ítem guardado dentro de una colección (pollera/prenda/accesorio).
export type ItemColeccion = {
  tipo: TipoFavorito;
  id: string;
  nombre: string;
  imagenUrl: string | null;
  precio: number;
  talla: string;
  color: string;
  href: string;
};

export type Coleccion = {
  id: string;
  nombre: string;
  items: ItemColeccion[];
};

export type Closet = {
  colecciones: Coleccion[];
  // Evento activo (referencia general) para la selección actual.
  eventoNombre: string;
  eventoFecha: string;
  // Claves (`tipo:id`) de piezas que la clienta ya vio dentro de una lista.
  // Sirve para mostrar la notificación solo de lo nuevo y apagarla al revisar.
  vistos: string[];
};

// Alias de compatibilidad con componentes existentes durante la migración.
export type Favorito = ItemColeccion & { listaId: string | null };
export type ListaCloset = { id: string; nombre: string; fecha: string };

export const CLAVE_CLOSET = "polleras:closet:v2";
const CLAVE_LEGADA = "polleras:closet:v1";
export const CLOSET_VACIO: Closet = {
  colecciones: [],
  eventoNombre: "",
  eventoFecha: "",
  vistos: [],
};

const MAX_COLECCIONES = 30;
const MAX_ITEMS_POR_COLECCION = 60;

function esRegistro(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === "object" && valor !== null;
}

function esTipoFavorito(valor: unknown): valor is TipoFavorito {
  return valor === "alquiler" || valor === "venta";
}

function texto(valor: unknown, maximo = 160): string {
  return typeof valor === "string" ? valor.slice(0, maximo).trim() : "";
}

function numero(valor: unknown): number {
  return typeof valor === "number" && Number.isFinite(valor) && valor >= 0 ? valor : 0;
}

function nuevoId(prefijo: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefijo}-${crypto.randomUUID()}`;
  }
  return `${prefijo}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function claveItem(item: Pick<ItemColeccion, "tipo" | "id">): string {
  return `${item.tipo}:${item.id}`;
}

// Conjunto de claves de todas las piezas de un clóset. Se usa al migrar datos
// viejos para no marcar como "nuevo" lo que la clienta ya tenía guardado.
function clavesDe(colecciones: Coleccion[]): string[] {
  const claves = new Set<string>();
  for (const col of colecciones) {
    for (const item of col.items) claves.add(claveItem(item));
  }
  return [...claves];
}

function normalizarVistos(valor: unknown): string[] {
  if (!Array.isArray(valor)) return [];
  const claves = new Set<string>();
  for (const clave of valor) {
    if (typeof clave !== "string") continue;
    const limpia = clave.slice(0, 160).trim();
    if (limpia !== "") claves.add(limpia);
    if (claves.size >= 2000) break;
  }
  return [...claves];
}

function normalizarItem(valor: unknown): ItemColeccion | null {
  if (!esRegistro(valor)) return null;
  const tipo = valor.tipo;
  const id = texto(valor.id, 80);
  const nombre = texto(valor.nombre, 120);
  const href = texto(valor.href, 120);
  if (!esTipoFavorito(tipo) || id === "" || nombre === "" || href === "") return null;
  return {
    tipo,
    id,
    nombre,
    imagenUrl: typeof valor.imagenUrl === "string" ? valor.imagenUrl : null,
    precio: numero(valor.precio),
    talla: texto(valor.talla, 20),
    color: texto(valor.color, 60),
    href,
  };
}

function normalizarColeccion(valor: unknown): Coleccion | null {
  if (!esRegistro(valor)) return null;
  const id = texto(valor.id, 80);
  const nombre = texto(valor.nombre, 80);
  if (id === "" || nombre === "") return null;
  const vistos = new Set<string>();
  const items = Array.isArray(valor.items)
    ? valor.items
        .map(normalizarItem)
        .filter((item): item is ItemColeccion => {
          if (!item) return false;
          const k = claveItem(item);
          if (vistos.has(k)) return false; // evita duplicados dentro de la colección
          vistos.add(k);
          return true;
        })
        .slice(0, MAX_ITEMS_POR_COLECCION)
    : [];
  return { id, nombre, items };
}

// Migra la estructura v1 (favoritos planos + listas) a colecciones jerárquicas.
function migrarLegado(valor: Record<string, unknown>): Closet {
  const listasRaw = Array.isArray(valor.listas) ? valor.listas : [];
  const favoritosRaw = Array.isArray(valor.favoritos) ? valor.favoritos : [];

  const colecciones: Coleccion[] = [];
  const idPorLista = new Map<string, string>();

  for (const l of listasRaw) {
    if (!esRegistro(l)) continue;
    const nombre = texto(l.nombre, 80);
    const idLista = texto(l.id, 80);
    if (nombre === "" || idLista === "") continue;
    const col: Coleccion = { id: nuevoId("col"), nombre, items: [] };
    colecciones.push(col);
    idPorLista.set(idLista, col.id);
  }

  const huerfanos: ItemColeccion[] = [];
  for (const f of favoritosRaw) {
    if (!esRegistro(f)) continue;
    const item = normalizarItem(f);
    if (!item) continue;
    const listaId = texto(f.listaId, 80);
    const colId = idPorLista.get(listaId);
    const destino = colId ? colecciones.find((c) => c.id === colId) : undefined;
    if (destino) {
      if (!destino.items.some((i) => claveItem(i) === claveItem(item))) destino.items.push(item);
    } else {
      if (!huerfanos.some((i) => claveItem(i) === claveItem(item))) huerfanos.push(item);
    }
  }

  if (huerfanos.length > 0) {
    colecciones.unshift({ id: nuevoId("col"), nombre: "Mis polleras", items: huerfanos });
  }

  const migradas = colecciones.slice(0, MAX_COLECCIONES);
  return {
    colecciones: migradas,
    eventoNombre: texto(valor.eventoNombre, 80),
    eventoFecha: texto(valor.eventoFecha, 10),
    // Lo migrado ya existía: se marca como visto para no disparar avisos falsos.
    vistos: clavesDe(migradas),
  };
}

export function normalizarCloset(valor: unknown): Closet {
  if (!esRegistro(valor)) return CLOSET_VACIO;

  // Formato nuevo: { colecciones: [...] }
  if (Array.isArray(valor.colecciones)) {
    const vistos = new Set<string>();
    const colecciones = valor.colecciones
      .map(normalizarColeccion)
      .filter((c): c is Coleccion => {
        if (!c) return false;
        if (vistos.has(c.id)) return false;
        vistos.add(c.id);
        return true;
      })
      .slice(0, MAX_COLECCIONES);
    return {
      colecciones,
      eventoNombre: texto(valor.eventoNombre, 80),
      eventoFecha: texto(valor.eventoFecha, 10),
      // Sin campo `vistos` (datos anteriores) se asume que lo guardado ya se vio;
      // así el aviso solo aparece para piezas agregadas después de esta versión.
      vistos: valor.vistos === undefined ? clavesDe(colecciones) : normalizarVistos(valor.vistos),
    };
  }

  // Formato legado v1: { favoritos, listas }
  if (Array.isArray(valor.favoritos) || Array.isArray(valor.listas)) {
    return migrarLegado(valor);
  }

  return CLOSET_VACIO;
}

// --- API de colecciones (usada por la UI) ---

export function obtenerColecciones(closet: Closet): Coleccion[] {
  return closet.colecciones;
}

export function crearColeccion(closet: Closet, nombre: string): { closet: Closet; coleccionId: string } {
  const nombreLimpio = texto(nombre, 80);
  if (nombreLimpio === "" || closet.colecciones.length >= MAX_COLECCIONES) {
    return { closet, coleccionId: "" };
  }
  const coleccion: Coleccion = { id: nuevoId("col"), nombre: nombreLimpio, items: [] };
  return { closet: { ...closet, colecciones: [coleccion, ...closet.colecciones] }, coleccionId: coleccion.id };
}

export function agregarItemAColeccion(
  closet: Closet,
  coleccionId: string,
  item: ItemColeccion,
): Closet {
  const clave = claveItem(item);
  const yaEsta = closet.colecciones.some(
    (col) => col.id === coleccionId && col.items.some((i) => claveItem(i) === clave),
  );
  if (yaEsta) return closet;

  return {
    ...closet,
    // Una pieza recién agregada vuelve a ser "nueva": retira su clave de vistos
    // para que la notificación de la lista y del header se encienda de nuevo.
    vistos: closet.vistos.filter((v) => v !== clave),
    colecciones: closet.colecciones.map((col) => {
      if (col.id !== coleccionId) return col;
      if (col.items.length >= MAX_ITEMS_POR_COLECCION) return col;
      return { ...col, items: [item, ...col.items] };
    }),
  };
}

export function eliminarItemDeColeccion(
  closet: Closet,
  coleccionId: string,
  itemId: string,
  tipo?: TipoFavorito,
): Closet {
  return {
    ...closet,
    colecciones: closet.colecciones.map((col) => {
      if (col.id !== coleccionId) return col;
      return {
        ...col,
        items: col.items.filter((i) => !(i.id === itemId && (tipo ? i.tipo === tipo : true))),
      };
    }),
  };
}

export function eliminarColeccion(closet: Closet, coleccionId: string): Closet {
  return { ...closet, colecciones: closet.colecciones.filter((c) => c.id !== coleccionId) };
}

export function renombrarColeccion(closet: Closet, coleccionId: string, nombre: string): Closet {
  const nombreLimpio = texto(nombre, 80);
  if (nombreLimpio === "") return closet;
  return {
    ...closet,
    colecciones: closet.colecciones.map((c) => (c.id === coleccionId ? { ...c, nombre: nombreLimpio } : c)),
  };
}

// Indica si un ítem existe en alguna colección (para marcar el botón carrito).
export function estaEnCloset(closet: Closet, tipo: TipoFavorito, id: string): boolean {
  return closet.colecciones.some((col) => col.items.some((i) => i.tipo === tipo && i.id === id));
}

// Ubicaciones (ids de colección) donde está guardado el ítem.
export function coleccionesDeItem(closet: Closet, tipo: TipoFavorito, id: string): string[] {
  return closet.colecciones.filter((col) => col.items.some((i) => i.tipo === tipo && i.id === id)).map((c) => c.id);
}

export function contarItems(closet: Closet): number {
  return closet.colecciones.reduce((n, col) => n + col.items.length, 0);
}

// --- Notificaciones de piezas nuevas ---

export function estaVisto(closet: Closet, item: Pick<ItemColeccion, "tipo" | "id">): boolean {
  return closet.vistos.includes(claveItem(item));
}

// Cantidad de piezas nuevas (guardadas pero aún no revisadas dentro de su lista).
// Se deduplica por pieza: si está en dos listas, cuenta una sola vez.
export function contarNoVistos(closet: Closet): number {
  const vistos = new Set(closet.vistos);
  const nuevas = new Set<string>();
  for (const col of closet.colecciones) {
    for (const item of col.items) {
      const clave = claveItem(item);
      if (!vistos.has(clave)) nuevas.add(clave);
    }
  }
  return nuevas.size;
}

// Cuántas piezas nuevas tiene una lista concreta (para el badge de la tarjeta).
export function contarNoVistosDeColeccion(closet: Closet, coleccionId: string): number {
  const coleccion = closet.colecciones.find((c) => c.id === coleccionId);
  if (!coleccion) return 0;
  const vistos = new Set(closet.vistos);
  return coleccion.items.filter((item) => !vistos.has(claveItem(item))).length;
}

// Marca toda una lista como vista: apaga su aviso y descuenta del header.
export function marcarColeccionVista(closet: Closet, coleccionId: string): Closet {
  const coleccion = closet.colecciones.find((c) => c.id === coleccionId);
  if (!coleccion || coleccion.items.length === 0) return closet;
  const vistos = new Set(closet.vistos);
  for (const item of coleccion.items) vistos.add(claveItem(item));
  return { ...closet, vistos: [...vistos] };
}

export function definirEvento(closet: Closet, evento: { nombre: string; fecha: string }): Closet {
  return { ...closet, eventoNombre: texto(evento.nombre, 80), eventoFecha: texto(evento.fecha, 10) };
}

// Resumen de texto para cotizar una colección completa (WhatsApp/correo).
export function resumenColeccion(coleccion: Coleccion, evento?: { nombre: string; fecha: string }): string {
  const encabezado = evento?.nombre
    ? `Evento: ${evento.nombre}${evento.fecha ? ` (${evento.fecha})` : ""}`
    : `Selección: ${coleccion.nombre}`;
  if (coleccion.items.length === 0) return `${encabezado}\n(Sin piezas)`;
  const items = coleccion.items
    .map((f) => `- [${f.tipo}] ${f.nombre} (talla ${f.talla}, ${f.color})`)
    .join("\n");
  return `${encabezado}\n${items}`;
}

// Resumen de toda la selección (todas las colecciones).
export function resumenSeleccion(closet: Closet): string {
  if (closet.colecciones.length === 0) return "";
  const partes = closet.colecciones.map((c) =>
    resumenColeccion(c, { nombre: closet.eventoNombre, fecha: closet.eventoFecha }),
  );
  return partes.join("\n\n");
}

// --- Compatibilidad con la UI anterior (plana) ---
// Permite que componentes no migrados sigan compilando mientras se actualizan.
export function alternarFavorito(closet: Closet, favorito: Favorito): Closet {
  const yaEsta = estaEnCloset(closet, favorito.tipo, favorito.id);
  if (yaEsta) {
    // quita el ítem de todas las colecciones
    return {
      ...closet,
      colecciones: closet.colecciones.map((c) => ({
        ...c,
        items: c.items.filter((i) => !(i.tipo === favorito.tipo && i.id === favorito.id)),
      })),
    };
  }
  // agrega a la primera colección o crea "Mis polleras"
  let base = closet;
  let destinoId = base.colecciones[0]?.id;
  if (!destinoId) {
    const creado = crearColeccion(base, "Mis polleras");
    base = creado.closet;
    destinoId = creado.coleccionId;
  }
  const { listaId: _omit, ...item } = favorito;
  return agregarItemAColeccion(base, destinoId, item);
}
