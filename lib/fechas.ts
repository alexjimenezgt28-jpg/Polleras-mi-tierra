export function hoyPanama(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Panama",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function sumarDias(fecha: string, dias: number): string {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  const valor = new Date(Date.UTC(anio, mes - 1, dia + dias));
  return valor.toISOString().slice(0, 10);
}

export function fechaMinimaReserva(): string {
  return sumarDias(hoyPanama(), 3);
}

export function fechaEnPasado(fecha: string): boolean {
  return fecha < hoyPanama();
}
