import { createHmac, timingSafeEqual } from "node:crypto";

// Duración de la sesión del equipo: 8 horas, igual que la cookie del navegador.
// El vencimiento se firma y se valida en el servidor, no solo en el cliente.
export const DURACION_SESION_MS = 8 * 60 * 60 * 1000;

export function codigoEquipo(): string {
  return (process.env["CODIGO_EQUIPO"] ?? "").trim();
}

// Firma el vencimiento con el código del equipo (secreto solo del servidor).
function firmarVencimiento(expira: number): string {
  return createHmac("sha256", codigoEquipo()).update(String(expira)).digest("hex");
}

// Crea el valor de la cookie: "vencimiento.firma". Al depender del tiempo,
// una cookie copiada deja de servir cuando expira, aunque el código no cambie.
export function crearSesion(ahora = Date.now()): string {
  if (codigoEquipo() === "") return "";
  const expira = ahora + DURACION_SESION_MS;
  return `${expira}.${firmarVencimiento(expira)}`;
}

// Valida formato, vencimiento y firma en tiempo constante.
export function accesoValido(valor: string | undefined, ahora = Date.now()): boolean {
  if (codigoEquipo() === "" || valor === undefined || valor === "") return false;

  const separador = valor.indexOf(".");
  if (separador <= 0) return false;

  const expiraTexto = valor.slice(0, separador);
  const firmaRecibida = valor.slice(separador + 1);
  const expira = Number(expiraTexto);

  if (!Number.isSafeInteger(expira) || expira <= ahora) return false;

  const firmaEsperada = firmarVencimiento(expira);
  if (firmaRecibida.length !== firmaEsperada.length) return false;

  return timingSafeEqual(Buffer.from(firmaRecibida), Buffer.from(firmaEsperada));
}

// Compara el código escrito contra el configurado sin filtrar información por tiempo.
export function codigoCorrecto(valor: string): boolean {
  const esperado = codigoEquipo();
  if (esperado === "") return false;

  const recibido = Buffer.from(valor);
  const real = Buffer.from(esperado);
  if (recibido.length !== real.length) return false;

  return timingSafeEqual(recibido, real);
}
