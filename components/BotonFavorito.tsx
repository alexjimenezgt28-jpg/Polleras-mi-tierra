"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ModalSeleccionColeccion from "@/components/ModalSeleccionColeccion";
import Tooltip from "@/components/Tooltip";
import { useCloset } from "@/components/useCloset";
import { estaEnCloset, type ItemColeccion } from "@/lib/favoritos";

function IconoCarrito({ lleno }: { lleno: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill={lleno ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8">
      <path d="M6 7V6a6 6 0 1 1 12 0v1h2l-1 14H5L4 7h2Z" />
      <path d="M9 10a3 3 0 1 0 6 0" />
    </svg>
  );
}

function IconoCheck() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="m5 12.5 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Botón carrito: abre el modal para guardar la pieza en una colección/lista.
 * Se marca como activo si la pieza ya existe en alguna colección.
 */
export default function BotonFavorito({
  favorito,
  flotante = false,
  conTexto = false,
  className = "",
}: {
  favorito: ItemColeccion;
  flotante?: boolean;
  conTexto?: boolean;
  className?: string;
}) {
  const { closet } = useCloset();
  const [abierto, setAbierto] = useState(false);
  // Confirmaci?n ef?mera en el propio carrito: rebote + check verde.
  const [guardado, setGuardado] = useState(false);
  const activo = estaEnCloset(closet, favorito.tipo, favorito.id);
  const estabaActivo = useRef(activo);
  const reduce = useReducedMotion();

  useEffect(() => {
    // Solo animamos cuando la pieza pasa de ausente a guardada, para no
    // rebotar al abrir el modal ni al quitarla. El temporizador devuelve el
    // ícono a su estado normal y se limpia si el botón se desmonta.
    if (activo && !estabaActivo.current) {
      estabaActivo.current = activo;
      setGuardado(true);
      const temporizador = window.setTimeout(() => setGuardado(false), 1600);
      return () => window.clearTimeout(temporizador);
    }

    estabaActivo.current = activo;
  }, [activo]);

  const base = guardado
    ? "border-emerald-500/60 bg-emerald-600 text-white"
    : flotante
      ? "border-oro/45 bg-vino/60 text-crema backdrop-blur-md hover:border-crema hover:bg-crema hover:text-vino shadow-[0_10px_24px_-14px_oklch(0.2_0.05_15/0.9)]"
      : "border-oro/35 bg-crema/85 text-vino hover:border-vino/35 hover:bg-white hover:text-vino shadow-[0_8px_18px_-14px_oklch(0.31_0.115_15/0.55)]";

  return (
    <>
      <Tooltip texto={guardado ? "Guardada" : activo ? "Ver en mis listas" : "Guardar en mis polleras"}>
        <motion.button
          whileHover={reduce ? undefined : { scale: 1.05 }}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          type="button"
          aria-pressed={activo}
          aria-label={activo ? `Administrar ${favorito.nombre} en mis listas` : `Guardar ${favorito.nombre} en una lista`}
          onClick={() => setAbierto(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-full border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa/50 focus-visible:ring-offset-2 focus-visible:ring-offset-crema ${base} ${
            conTexto ? "px-4 py-2 text-xs font-bold" : "size-10"
          } ${className}`}
        >
          <motion.span
            className="grid place-items-center"
            animate={guardado && !reduce ? { y: [0, -5, 0], scale: [1, 1.15, 1] } : { y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {guardado ? <IconoCheck /> : <IconoCarrito lleno={activo} />}
          </motion.span>
          {conTexto ? <span>{guardado ? "¡Guardada!" : activo ? "En mis listas" : "Agregar a mis polleras"}</span> : null}
        </motion.button>
      </Tooltip>
      <span className="sr-only" role="status" aria-live="polite">
        {guardado ? "Guardada en tus listas" : ""}
      </span>

      <ModalSeleccionColeccion item={favorito} abierto={abierto} onCerrar={() => setAbierto(false)} />
    </>
  );
}
