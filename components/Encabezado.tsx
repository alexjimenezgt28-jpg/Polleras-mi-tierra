"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import PanelLateral from "@/components/PanelLateral";
import { useCloset } from "@/components/useCloset";
import { contarNoVistos } from "@/lib/favoritos";

/**
 * Encabezado principal:
 * - El nombre de la marca vive centrado y se desvanece suavemente al bajar.
 * - La barra se esconde al hacer scroll hacia abajo y reaparece al subir,
 *   ganando pantalla en móvil sin perder acceso a la navegación.
 * - El menú lateral concentra todos los módulos en un solo bloque.
 * - El contador de piezas nuevas hace un "bump" al agregar y desaparece cuando
 *   la clienta revisa sus listas en /mi-closet.
 */
export default function Encabezado() {
  const { closet } = useCloset();
  const nuevas = contarNoVistos(closet);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [oculto, setOculto] = useState(false);
  const [desplazado, setDesplazado] = useState(false);
  const ultimoScroll = useRef(0);

  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const opacidadMarca = useTransform(scrollY, [0, 170], [1, 0]);
  const escalaMarca = useTransform(scrollY, [0, 170], [1, 0.9]);
  const yMarca = useTransform(scrollY, [0, 170], [0, -10]);

  // Detecta la dirección del scroll. Usamos un pequeño umbral para evitar que
  // la barra parpadee con movimientos de pocos píxeles.
  useMotionValueEvent(scrollY, "change", (actual) => {
    setDesplazado(actual > 24);

    if (actual < 70) {
      setOculto(false);
    } else if (actual > ultimoScroll.current + 8) {
      setOculto(true);
    } else if (actual < ultimoScroll.current - 6) {
      setOculto(false);
    }

    ultimoScroll.current = actual;
  });

  useEffect(() => {
    if (!menuAbierto) return;

    const cerrarConEscape = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setMenuAbierto(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", cerrarConEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", cerrarConEscape);
    };
  }, [menuAbierto]);

  const ocultarBarra = oculto && !menuAbierto;

  return (
    <>
      <motion.header
        className="sticky top-0 z-40 border-b border-vino/10 bg-crema/85 backdrop-blur-md will-change-transform"
        animate={{ y: ocultarBarra ? "-110%" : 0 }}
        transition={{ duration: reduce ? 0 : 0.35, ease: "easeOut" }}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center gap-3 px-4 transition-[padding] duration-300 sm:px-6 ${
            desplazado ? "py-2" : "py-3"
          }`}
        >
          <div className="flex flex-1 items-center">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => setMenuAbierto(true)}
              className="inline-flex items-center gap-2 rounded-full border border-vino/20 bg-white/60 px-3 py-2 text-xs font-bold text-vino transition hover:border-vino/40 hover:bg-white"
              aria-expanded={menuAbierto}
              aria-controls="panel-lateral"
              aria-label="Abrir menú de navegación"
            >
              <span className="grid gap-1" aria-hidden="true">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
              <span className="hidden sm:inline">Menú</span>
            </motion.button>
          </div>

          <Link href="/" className="group flex shrink-0 flex-col items-center text-center" aria-label="Polleras de Mi Tierra, inicio">
            <motion.span
              whileHover={{ scale: 1.06, rotate: -3 }}
              className="grid size-9 place-items-center border border-oro/60 bg-vino font-display text-[10px] font-semibold tracking-[0.08em] text-crema transition-colors group-hover:bg-rosa"
            >
              PDMT
            </motion.span>
            <motion.span
              style={
                reduce
                  ? undefined
                  : { opacity: opacidadMarca, scale: escalaMarca, y: yMarca }
              }
              className="mt-1 flex origin-top flex-col leading-tight"
            >
              <strong className="font-display text-sm font-semibold text-vino sm:text-base">
                Polleras de Mi Tierra
              </strong>
              <span className="hidden text-[9px] font-bold uppercase tracking-[0.24em] text-oro sm:block">
                Alquiler típico
              </span>
            </motion.span>
          </Link>

          <div className="flex flex-1 items-center justify-end">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/mi-closet"
                className="relative inline-flex items-center gap-2 rounded-full border border-vino/15 bg-white/60 py-2 pl-2 pr-3 text-xs font-bold text-vino transition hover:border-vino/35 hover:bg-white"
                aria-label={
                  nuevas > 0
                    ? `Mis polleras, ${nuevas} ${nuevas === 1 ? "pieza nueva" : "piezas nuevas"}`
                    : "Mis polleras"
                }
              >
                <span className="grid size-7 place-items-center rounded-full bg-vino text-crema">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M6 7V6a6 6 0 1 1 12 0v1h2l-1 14H5L4 7h2Z" />
                    <path d="M9 10a3 3 0 1 0 6 0" />
                  </svg>
                </span>
                <span className="hidden sm:inline">Mis polleras</span>
                {nuevas > 0 ? (
                  <motion.span
                    key={nuevas}
                    initial={{ scale: 1.6, opacity: 0.5 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 16 }}
                    className="inline-grid min-w-5 place-items-center rounded-full bg-oro px-1.5 py-0.5 text-[10px] font-bold text-vino"
                  >
                    {nuevas}
                  </motion.span>
                ) : null}
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Línea de progreso de lectura: refuerza la sensación de movimiento. */}
        <motion.div
          aria-hidden="true"
          className="h-0.5 origin-left bg-[linear-gradient(90deg,var(--color-vino),var(--color-rosa)_60%,var(--color-oro))]"
          style={{ scaleX: reduce ? 1 : scrollYProgress }}
        />
      </motion.header>

      <div id="panel-lateral">
        <PanelLateral abierto={menuAbierto} onCerrar={() => setMenuAbierto(false)} />
      </div>
    </>
  );
}
