import Link from "next/link";

// Botón de retorno compartido. Recibe el destino explícito para que la persona
// siempre sepa a qué página vuelve, en lugar de un "atrás" ambiguo del navegador.
export default function BotonVolver({
  href,
  destino,
  variante = "oscuro",
  className = "",
}: {
  href: string;
  destino: string;
  variante?: "oscuro" | "claro";
  className?: string;
}) {
  const color =
    variante === "claro"
      ? "text-crema/85 hover:text-crema"
      : "text-vino/70 hover:text-vino";

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa/40 ${color} ${className}`}
    >
      <span aria-hidden="true" className="text-sm leading-none">
        ←
      </span>
      Volver a {destino}
    </Link>
  );
}
