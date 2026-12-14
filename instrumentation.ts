// Se ejecuta una vez al arrancar el servidor de Next.js. Solo muestra el código
// en desarrollo para que el equipo local no tenga que buscarlo en .env.
export function register() {
  if (process.env.NEXT_RUNTIME === "edge") return;
  if (process.env.NODE_ENV !== "development") return;

  const codigo = process.env["CODIGO_EQUIPO"]?.trim() ?? "";
  if (codigo === "") {
    console.warn("[DEV] CODIGO_EQUIPO no está configurado en .env.");
    return;
  }

  console.log(`[DEV] El código de acceso al equipo es: ${codigo}`);
}
