"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import FichaArticulo from "@/components/FichaArticulo";

export type ArticuloFichaModal = {
  nombre: string;
  descripcion: string;
  talla: string;
  color: string;
  estilo: string;
  tecnica?: string;
  categoria?: string;
  imagenUrl: string | null;
};

function fechaLegible(valor: string): string {
  const [y, m, d] = valor.split("-").map(Number);
  if (!y || !m || !d) return valor;
  return new Date(y, m - 1, d).toLocaleDateString("es-PA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Ficha a pantalla completa. Oculta el resto del catálogo para que la clienta
 * concentre la atención en una sola pieza. Se cierra con Escape, con el botón
 * o tocando el fondo, y bloquea el scroll de la página mientras está abierta.
 */
export default function ModalFicha({
  articulo,
  tipo,
  etiqueta,
  precio,
  nota,
  accion,
  fecha,
  fechaMinima,
  onFechaChange,
  onCerrar,
}: {
  articulo: ArticuloFichaModal;
  tipo: "alquiler" | "venta";
  etiqueta: string;
  precio: ReactNode;
  nota?: string;
  accion?: ReactNode;
  fecha?: string;
  fechaMinima?: string;
  onFechaChange?: (fecha: string) => void;
  onCerrar: () => void;
}) {
  const fechaSeleccionada = fecha ?? "";
  const muyPronto = fechaSeleccionada !== "" && !!fechaMinima && fechaSeleccionada < fechaMinima;
  const reduce = useReducedMotion();
  const cerrarRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    cerrarRef.current?.focus();
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const alTecla = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") onCerrar();
    };

    window.addEventListener("keydown", alTecla);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener("keydown", alTecla);
    };
  }, [onCerrar]);

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/55 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Ficha de ${articulo.nombre}`}
      initial={reduce ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) onCerrar();
      }}
    >
      <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="mx-auto flex min-h-full max-w-5xl items-start"
      >
        <div className="relative grid w-full overflow-hidden border border-vino/15 bg-crema shadow-2xl md:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[20rem] bg-arena md:min-h-[38rem]">
            {articulo.imagenUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={articulo.imagenUrl}
                alt={`Foto de ${articulo.nombre}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="grid h-full min-h-[20rem] place-items-center p-8 text-center font-display text-2xl text-vino/40">
                Foto próximamente
              </div>
            )}
            <span className="absolute left-4 top-4 rounded-full border border-crema/40 bg-vino/70 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-crema backdrop-blur">
              {etiqueta}
            </span>
          </div>

          <div className="flex max-h-[calc(100vh-1.5rem)] flex-col overflow-y-auto p-6 sm:p-8 md:max-h-[calc(100vh-3rem)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-rosa">Detalle de la pieza</p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-vino sm:text-4xl">
                  {articulo.nombre}
                </h2>
              </div>
              <motion.button
                ref={cerrarRef}
                whileHover={{ scale: 1.06, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={onCerrar}
                className="boton-contorno !grid !size-10 shrink-0 !place-items-center !p-0"
                aria-label="Cerrar ficha"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </motion.button>
            </div>

            <p className="mt-3 text-lg leading-loose text-gray-800">{articulo.descripcion}</p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-vino/15 py-5 text-base">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-gray-600">Talla</dt>
                <dd className="mt-1 text-lg font-semibold text-gray-900">{articulo.talla}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-gray-600">Color</dt>
                <dd className="mt-1 text-lg font-semibold text-gray-900">{articulo.color}</dd>
              </div>
            </dl>

            <div className="mt-4">{precio}</div>

            {tipo === "alquiler" ? (
              <div className="mt-5 border border-vino/15 bg-white/70 p-4">
                <p className="block text-[10px] font-bold uppercase tracking-[0.16em] text-vino">Proceso de alquiler</p>
                <ol className="mt-3 grid gap-2 text-[11px] leading-relaxed text-tinta/80 sm:grid-cols-2">
                  <li><span className="font-semibold text-vino">1.</span> Elige la pollera.</li>
                  <li><span className="font-semibold text-vino">2.</span> Verifica disponibilidad por fecha.</li>
                  <li><span className="font-semibold text-vino">3.</span> Revisa la cotización/precio.</li>
                  <li><span className="font-semibold text-vino">4.</span> Aparta con abono/depósito.</li>
                  <li><span className="font-semibold text-vino">5.</span> Finaliza los detalles.</li>
                  <li><span className="font-semibold text-vino">6.</span> Coordina la entrega.</li>
                </ol>
                {onFechaChange ? (
                  <>
                    <label htmlFor="fecha-ficha" className="mt-4 block text-[10px] font-bold uppercase tracking-[0.16em] text-vino">
                      Fecha del evento
                    </label>
                    <input
                      id="fecha-ficha"
                      type="date"
                      value={fechaSeleccionada}
                      min={fechaMinima}
                      onChange={(evento) => onFechaChange(evento.target.value)}
                      className="mt-2 h-12 w-full border border-vino/20 bg-white px-3.5 text-sm font-semibold text-tinta outline-none transition focus:border-rosa focus:ring-2 focus:ring-rosa/15"
                    />
                    <p className="mt-2 text-[11px] leading-relaxed text-humo">
                      {fechaSeleccionada === ""
                        ? "Elige la fecha para confirmar disponibilidad. El precio puede variar según la fecha de uso."
                        : muyPronto
                          ? "Mínimo 3 días de anticipación para coordinar prueba y entrega."
                          : `Fecha disponible a confirmar: ${fechaLegible(fechaSeleccionada)}. La reserva se aparta solo con abono/depósito.`}
                    </p>
                  </>
                ) : null}
              </div>
            ) : null}

            <FichaArticulo articulo={articulo} tipo={tipo} />

            {accion ? <div className="mt-auto pt-5">{accion}</div> : null}

            {nota ? (
              <p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-gray-600">
                {nota}
              </p>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}