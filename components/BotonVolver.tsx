"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";

/**
 * Botón de retorno con presencia propia: píldora de vidrio, acento vino y
 * flecha que se desplaza. Si el navegador tiene historial vuelve a la página
 * anterior real; si se abrió directamente, usa el destino explícito como red
 * de seguridad. El texto visible nombra el destino para que la persona sepa
 * adónde va antes de tocar.
 */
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
  const router = useRouter();
  const esClaro = variante === "claro";
  const base = esClaro
    ? "border-crema/25 bg-crema/10 text-crema hover:border-crema/50 hover:bg-crema hover:text-vino"
    : "border-vino/15 bg-white/70 text-vino hover:border-vino/35 hover:bg-vino hover:text-crema";
  const icono = esClaro
    ? "bg-crema/15 text-crema group-hover:bg-crema group-hover:text-vino"
    : "bg-vino text-crema group-hover:bg-crema group-hover:text-vino";
  const brillo = esClaro ? "bg-oro/30" : "bg-rosa/25";

  const volver = (evento: MouseEvent<HTMLAnchorElement>) => {
    // Respetamos Ctrl/Cmd/Shift y el clic central: el usuario quiere abrir el
    // destino explícito en otra pestaña, no navegar dentro de la actual.
    if (
      evento.defaultPrevented ||
      evento.button !== 0 ||
      evento.metaKey ||
      evento.ctrlKey ||
      evento.shiftKey ||
      evento.altKey
    ) {
      return;
    }

    if (window.history.length > 1) {
      evento.preventDefault();
      router.back();
    }
  };

  return (
    <Link
      href={href}
      onClick={volver}
      aria-label={`Volver a ${destino}`}
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full border py-2 pl-2 pr-5 text-sm font-semibold shadow-[0_18px_45px_-28px_oklch(0.31_0.115_15_/_0.75)] backdrop-blur transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa/50 focus-visible:ring-offset-2 focus-visible:ring-offset-crema ${base} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-8 -top-10 size-24 rounded-full blur-2xl transition duration-500 group-hover:scale-125 ${brillo}`}
      />
      <span
        aria-hidden="true"
        className={`relative grid size-9 place-items-center rounded-full transition duration-300 ${icono}`}
      >
        <span className="text-lg leading-none transition duration-300 group-hover:-translate-x-0.5">
          ←
        </span>
      </span>
      <span className="relative tracking-[0.02em]">Volver a {destino}</span>
    </Link>
  );
}
