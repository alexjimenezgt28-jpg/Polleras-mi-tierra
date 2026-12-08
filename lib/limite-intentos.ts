// Limitador de intentos de acceso al área del equipo. Es en memoria del proceso:
// suficiente para frenar fuerza bruta en un solo servidor. Si se despliega en
// varias instancias, conviene sustituirlo por un almacén compartido (Redis).
const MAX_FALLOS = 5;
const VENTANA_MS = 15 * 60 * 1000;
const BLOQUEO_MS = 15 * 60 * 1000;

type Estado = {
  fallos: number;
  ultimoFalloEn: number;
  bloqueadoHasta: number;
};

const globalLimite = globalThis as typeof globalThis & {
  __limitesAcceso?: Map<string, Estado>;
};

const limites: Map<string, Estado> =
  globalLimite.__limitesAcceso ?? (globalLimite.__limitesAcceso = new Map());

function estadoActual(clave: string, ahora: number): Estado {
  const estado = limites.get(clave);
  if (estado === undefined) {
    return { fallos: 0, ultimoFalloEn: 0, bloqueadoHasta: 0 };
  }
  // La ventana de conteo se reinicia sola si pasó demasiado tiempo sin fallos.
  if (estado.bloqueadoHasta <= ahora && ahora - estado.ultimoFalloEn > VENTANA_MS) {
    return { fallos: 0, ultimoFalloEn: 0, bloqueadoHasta: 0 };
  }
  return estado;
}

// Devuelve cuántos segundos faltan para poder reintentar (0 si está libre).
export function segundosBloqueado(clave: string, ahora = Date.now()): number {
  const estado = estadoActual(clave, ahora);
  if (estado.bloqueadoHasta <= ahora) return 0;
  return Math.ceil((estado.bloqueadoHasta - ahora) / 1000);
}

export function registrarFallo(clave: string, ahora = Date.now()): void {
  const estado = estadoActual(clave, ahora);
  const fallos = estado.fallos + 1;
  const bloqueadoHasta = fallos >= MAX_FALLOS ? ahora + BLOQUEO_MS : estado.bloqueadoHasta;
  limites.set(clave, { fallos, ultimoFalloEn: ahora, bloqueadoHasta });
}

// Un acceso correcto limpia el historial de esa clave.
export function limpiarIntentos(clave: string): void {
  limites.delete(clave);
}
