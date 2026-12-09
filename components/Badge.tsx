import type { ReactNode } from "react";

export type TonoBadge = "alerta" | "exito" | "neutro" | "aviso" | "vino";

const estilos: Record<TonoBadge, { fondo: string; punto: string }> = {
  alerta: { fondo: "bg-red-600 text-white", punto: "bg-white/80" },
  exito: { fondo: "bg-emerald-600 text-white", punto: "bg-white/80" },
  neutro: { fondo: "bg-crema text-vino", punto: "bg-oro" },
  aviso: { fondo: "bg-amber-100 text-amber-950", punto: "bg-amber-600" },
  vino: { fondo: "bg-vino text-crema", punto: "bg-crema/70" },
};

/**
 * Unifica las etiquetas de estado para que disponibilidad, venta y alertas
 * compartan tamaño, contraste y posición sobre las fotos del catálogo.
 */
export default function Badge({
  children,
  tono = "neutro",
  punto = false,
  className = "",
}: {
  children: ReactNode;
  tono?: TonoBadge;
  punto?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex whitespace-nowrap items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] shadow-sm ${estilos[tono].fondo} ${className}`}
    >
      {punto ? (
        <span
          className={`size-1.5 rounded-full ${estilos[tono].punto}`}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </span>
  );
}
