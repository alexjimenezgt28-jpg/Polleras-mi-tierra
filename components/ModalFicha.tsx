"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import FichaArticulo from "@/components/FichaArticulo";
import FotoPollera from "@/components/FotoPollera";

export type ArticuloFichaModal = {
  nombre: string;
  descripcion: string;
  estilo: string;
  talla: string;
  color: string;
  tecnica?: string;
  categoria?: string;
  imagenUrl: string | null;
};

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
  onCerrar,
}: {
  articulo: ArticuloFichaModal;
  tipo: "alquiler" | "venta";
  etiqueta: string;
  precio: ReactNode;
  nota?: string;
  accion: ReactNode;
  onCerrar: () => void;
}) {
  const cerrarRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    cerrarRef.current?.focus();

    const onKey = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") onCerrar();
    };
    const overflowPrevio = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = overflowPrevio;
      window.removeEventListener("keydown", onKey);
    };
  }, [onCerrar]);

  return (
    <motion.div
      className="fixed inset-0 z-[85] overflow-y-auto bg-vino/75 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Ficha de ${articulo.nombre}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) onCerrar();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="mx-auto my-4 w-full max-w-5xl overflow-hidden border border-oro/40 bg-crema shadow-[0_40px_120px_-30px_rgba(43,15,22,0.85)]"
      >
        <div className="grid md:grid-cols-[1.05fr_1fr]">
          <div className="relative min-h-[19rem] bg-arena sm:min-h-[24rem] md:min-h-[36rem]">
            <FotoPollera
              src={articulo.imagenUrl}
              alt={`Foto de ${articulo.nombre}`}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-vino/80 via-vino/5 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full border border-crema/40 bg-vino/70 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-crema backdrop-blur">
              {etiqueta}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5 text-crema sm:p-6">
              <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-oro">
                {articulo.tecnica ?? articulo.categoria}
              </p>
              <p className="mt-1 max-w-sm font-display text-2xl font-semibold leading-tight">
                {articulo.estilo}
              </p>
            </div>
          </div>

          <div className="flex max-h-[85vh] flex-col overflow-y-auto p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-rosa">
                  Ficha de la pieza
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-vino">
                  {articulo.nombre}
                </h2>
              </div>
              <motion.button
                ref={cerrarRef}
                whileHover={{ scale: 1.06, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={onCerrar}
                className="grid size-10 shrink-0 place-items-center rounded-full border border-vino/15 bg-white/70 text-vino"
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

            <FichaArticulo articulo={articulo} tipo={tipo} />

            <div className="mt-auto pt-5">{accion}</div>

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
