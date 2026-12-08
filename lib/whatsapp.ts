// Utilidades puras de WhatsApp: no leen variables de entorno, así que pueden
// importarse desde componentes de servidor o de cliente sin filtrar configuración.
export function numeroWhatsApp(telefono: string): string {
  const digitos = telefono.replace(/\D/g, "");
  if (digitos.length === 8) {
    return `507${digitos}`;
  }
  if (digitos.length === 11 && digitos.startsWith("507")) {
    return digitos;
  }
  return "";
}
