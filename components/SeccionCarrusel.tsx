"use client";

import { useId, type ReactNode } from "react";

/**
 * Encabezado y contenedor común para las vitrinas horizontales del catálogo.
 * Usa useId para que cada sección tenga un título accesible sin IDs manuales.
 */
export default function SeccionCarrusel({
  titulo,
  descripcion,
  children,
  className = "",
}: {
  titulo: string;
  descripcion?: string;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();

  return (
    <section aria-labelledby={id} className={`mt-10 ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3
            id={id}
            className="font-display text-2xl font-semibold tracking-tight text-vino sm:text-3xl"
          >
            {titulo}
          </h3>
          {descripcion ? (
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-humo">
              {descripcion}
            </p>
          ) : null}
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
          Desliza para ver más
        </p>
      </div>

      <div className="mt-4">{children}</div>
    </section>
  );
}
