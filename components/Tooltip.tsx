"use client";

import { useId, useState, type ReactNode } from "react";

type Lado = "arriba" | "abajo";

/**
 * Tooltip accesible para iconos/botones. Se muestra en hover y focus (teclado);
 * en m?vil no bloquea la acci?n porque el contenido tambi?n vive en aria-label.
 */
export default function Tooltip({
  texto,
  children,
  lado = "arriba",
}: {
  texto: string;
  children: ReactNode;
  lado?: Lado;
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  const posicion =
    lado === "arriba"
      ? "bottom-full left-1/2 mb-2 -translate-x-1/2"
      : "top-full left-1/2 mt-2 -translate-x-1/2";

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      <span aria-describedby={visible ? id : undefined} className="inline-flex">
        {children}
      </span>
      <span
        id={id}
        role="tooltip"
        className={`pointer-events-none absolute z-50 whitespace-nowrap rounded-md border border-vino/15 bg-vino px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.02em] text-crema shadow-lg transition duration-150 motion-reduce:transition-none ${posicion} ${
          visible ? "translate-y-0 opacity-100" : lado === "arriba" ? "translate-y-1 opacity-0" : "-translate-y-1 opacity-0"
        }`}
      >
        {texto}
      </span>
    </span>
  );
}
