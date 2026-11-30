function numeroWhatsApp(telefono: string): string {
  const digitos = telefono.replace(/\D/g, "");
  if (digitos.length === 8) {
    return `507${digitos}`;
  }
  if (digitos.length === 11 && digitos.startsWith("507")) {
    return digitos;
  }
  return "";
}

export default function BotonWhatsApp({
  telefono,
  mensaje,
}: {
  telefono: string;
  mensaje: string;
}) {
  const numero = numeroWhatsApp(telefono);
  if (numero === "") {
    return null;
  }

  return (
    <a
      href={`https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-full items-center justify-center rounded-full bg-emerald-700 px-4 py-3 text-xs font-bold text-white transition hover:bg-emerald-800"
    >
      Escribir por WhatsApp
    </a>
  );
}
