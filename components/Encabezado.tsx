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
 * - La barra se esconde al hacer scroll hacia abajo y reaparece al subir.
 * - El menú lateral concentra todos los módulos en un solo bloque.
 * - El contador de piezas nuevas hace un "bump" al agregar y desaparece al revisar.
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

  // Detecta la dirección del scroll con un umbral para evitar parpadeos.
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
              className="boton-contorno boton-sm !gap-2 !px-3 !py-2 !text-xs"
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
              whileHover={reduce ? undefined : { scale: 1.03 }}
              className="relative block h-12 w-28 overflow-hidden sm:h-14 sm:w-36"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo/logo-principal.jpg"
                alt="Polleras de Mi Tierra"
                className="h-full w-full object-contain"
                loading="eager"
                decoding="async"
              />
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
                href="/mis-polleras"
                className="boton-contorno boton-sm relative !gap-2 !py-2 !pl-2 !pr-3 !text-xs"
                aria-label={
                  nuevas > 0
                    ? `Mis polleras, ${nuevas} ${nuevas === 1 ? "pieza nueva" : "piezas nuevas"}`
                    : "Mis polleras"
                }
                title="Mis polleras"
              >
                <span className="relative grid size-9 place-items-center rounded-full bg-vino text-crema">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
                    <path d="M3 8h18l-1 11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2L3 8Z" />
                    <path d="M9 11a3 3 0 1 0 6 0" />
                  </svg>
                  {nuevas > 0 ? (
                    <motion.span
                      key={nuevas}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 420, damping: 18 }}
                      className="absolute -right-1.5 -top-1.5 grid min-w-[1.25rem] place-items-center rounded-full border-2 border-crema bg-rosa px-1 text-[9px] font-bold leading-none text-crema shadow-sm"
                    >
                      {nuevas > 9 ? "9+" : nuevas}
                    </motion.span>
                  ) : null}
                </span>
                <span className="hidden leading-tight sm:block">
                  <span className="block">Mis polleras</span>
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-humo">
                    {nuevas > 0
                      ? `${nuevas} nueva${nuevas === 1 ? "" : "s"}`
                      : "Ver tus listas"}
                  </span>
                </span>
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="h-[2px] origin-left bg-gradient-to-r from-oro via-rosa to-transparent"
          style={reduce ? undefined : { scaleX: scrollYProgress }}
        />
      </motion.header>

      <PanelLateral abierto={menuAbierto} onCerrar={() => setMenuAbierto(false)} />
    </>
  );
}
