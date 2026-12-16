import { numeroWhatsApp } from "@/lib/whatsapp";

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
      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-300/30 bg-[linear-gradient(135deg,#166534,#14532d)] px-5 py-3 text-[11px] font-bold tracking-[0.02em] text-white shadow-[0_14px_28px_-18px_rgba(20,83,45,0.8)] transition duration-200 hover:-translate-y-px hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/80 focus-visible:ring-offset-2"
    >
      Escribir por WhatsApp
    </a>
  );
}
