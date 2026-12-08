// Datos de contacto públicos del negocio. Este módulo lee process.env, por lo que
// debe importarse solo desde componentes de servidor. Las utilidades puras viven
// en lib/whatsapp.ts para que el cliente no arrastre configuración del servidor.
import { numeroWhatsApp } from "@/lib/whatsapp";

export { numeroWhatsApp };

export const INSTAGRAM_USUARIO = "pollerasdemitierra507";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USUARIO}/`;

const whatsappConfigurado = process.env["CONTACTO_WHATSAPP"] ?? "";

export const WHATSAPP_TELEFONO =
  whatsappConfigurado === "" || whatsappConfigurado.includes("XXXX")
    ? "66299085"
    : whatsappConfigurado;
export const WHATSAPP_MENSAJE =
  "Hola, quiero información sobre las polleras y la disponibilidad para mi fecha.";

export function enlaceWhatsApp(
  telefono: string = WHATSAPP_TELEFONO,
  mensaje: string = WHATSAPP_MENSAJE,
): string {
  const numero = numeroWhatsApp(telefono);
  if (numero === "") {
    return "https://wa.me/";
  }
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

export function telefonoVisible(telefono: string = WHATSAPP_TELEFONO): string {
  const digitos = telefono.replace(/\D/g, "");
  if (digitos.length === 8) {
    return `+507 ${digitos.slice(0, 4)}-${digitos.slice(4)}`;
  }
  if (digitos.length === 11 && digitos.startsWith("507")) {
    return `+507 ${digitos.slice(3, 7)}-${digitos.slice(7)}`;
  }
  return telefono;
}
