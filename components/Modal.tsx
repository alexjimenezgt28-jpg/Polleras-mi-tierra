"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Props = {
  abierto: boolean;
  titulo: string;
  onCerrar: () => void;
  children: ReactNode;
  maxWidth?: string;
  /** Oculta el botón "Cerrar" del encabezado (útil cuando hay un CTA propio). */
  ocultarCerrar?: boolean;
  /** Aplica un fondo decorativo sutil de motivo de pollera. */
  decorado?: boolean;
};

/**
 * Modal reutilizable con accesibilidad base: rol dialog, cierre por Escape,
 * click en fondo, bloqueo de scroll y restauración de foco al cerrar.
 */
export default function Modal({
  abierto,
  titulo,
  onCerrar,
  children,
  maxWidth = "max-w-md",
  ocultarCerrar = false,
  decorado = false,
}: Props) {
  const reduce = useReducedMotion();
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const ultimoFoco = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!abierto) return;
    ultimoFoco.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      const dialogo = document.querySelector<HTMLElement>("[data-modal-activo='true']");
      const objetivo =
        dialogo?.querySelector<HTMLElement>("[data-autofocus='true']") ??
        dialogo?.querySelector<HTMLElement>("[data-modal-focus='true']") ??
        dialogo?.querySelector<HTMLElement>("button");
      objetivo?.focus();
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCerrar();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previo;
      window.removeEventListener("keydown", onKey);
      ultimoFoco.current?.focus();
    };
  }, [abierto, onCerrar]);

  return (
    <AnimatePresence>
      {abierto ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-vino/45 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-label={titulo}
          data-modal-activo="true"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onCerrar();
          }}
        >
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`relative w-full ${maxWidth} overflow-hidden rounded-2xl border border-vino/15 bg-crema p-6 shadow-2xl sm:p-8 ${
              decorado ? "modal-pollera" : ""
            }`}
          >
            <div className="relative z-10 flex items-start justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-vino sm:text-3xl">{titulo}</h2>
              {!ocultarCerrar ? (
                <button
                  ref={cerrarRef}
                  data-modal-focus="true"
                  type="button"
                  onClick={onCerrar}
                  className="boton-contorno boton-sm !px-3 !py-1.5 !text-[11px]"
                  aria-label="Cerrar"
                >
                  Cerrar
                </button>
              ) : null}
            </div>
            <div className="relative z-10 mt-4">{children}</div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
