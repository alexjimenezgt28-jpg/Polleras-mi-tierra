"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";

/**
 * Botón de retorno con presencia propia. Por defecto usa el historial para
 * volver a la página anterior real y, si no hay historial, navega al destino
 * explícito. Con `directo` la navegación va siempre a `href` (sin router.back)
 * para evitar confusión cuando el historial no representa una ruta pública clara.
 */
export default function BotonVolver({
  href,
  destino,
  variante = "oscuro",
  className = "",
  directo = false,
  etiqueta,
}: {
  href: string;
  destino: string;
  variante?: "oscuro" | "claro";
  className?: string;
  directo?: boolean;
  etiqueta?: string;
}) {
  const router = useRouter();
  const esClaro = variante === "claro";
  const estilo = esClaro
    ? "border-crema/30 bg-crema/10 text-crema hover:bg-crema/20 hover:border-crema/50"
    : "border-oro/45 bg-cover bg-center text-crema hover:border-oro/70 hover:brightness-105";
  const icono = esClaro
    ? "bg-crema/15 text-crema"
    : "bg-crema/15 text-crema";

  const volver = (evento: MouseEvent<HTMLAnchorElement>) => {
    if (directo) {
      return;
    }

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
      onClick={volver} style={{ backgroundImage: 'linear-gradient(135deg, rgba(58,11,22,0.86) 0%, rgba(92,18,34,0.74) 55%, rgba(45,9,17,0.88) 100%), url(/alquiler/lujo-blanca-l.jpg)' }}
      aria-label={etiqueta ?? `Volver a ${destino}`}
      className={`group relative isolate inline-flex items-center gap-3 overflow-hidden rounded-full border px-2 py-2 pr-5 text-sm font-semibold shadow-[0_10px_28px_-22px_rgba(44,10,20,0.65)] backdrop-blur-sm transition duration-200 hover:-translate-y-px active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oro/80 focus-visible:ring-offset-2 focus-visible:ring-offset-crema ${estilo} ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 72 72'%3E%3Cg fill='none' stroke='%236d1239' stroke-width='0.9'%3E%3Ccircle cx='36' cy='36' r='10'/%3E%3Ccircle cx='36' cy='36' r='18'/%3E%3Cpath d='M36 4v12M36 56v12M4 36h12M56 36h12M13 13l8.5 8.5M50.5 50.5 59 59M59 13l-8.5 8.5M21.5 50.5 13 59'/%3E%3Cpath d='M36 18 54 36 36 54 18 36Z'/%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />
      <span
        aria-hidden="true"
        className={`relative grid size-9 place-items-center rounded-full transition duration-200 group-hover:-translate-x-0.5 ${icono}`}
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </span>
      <span className="relative tracking-[0.01em]">{etiqueta ?? `Volver a ${destino}`}</span>
    </Link>
  );
}
