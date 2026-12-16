"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import FotoPollera from "@/components/FotoPollera";
import ModalFicha from "@/components/ModalFicha";
import { Reveal } from "@/components/Reveal";
import type { Pollera } from "@/lib/catalogo";

const INTERVALO = 6000;

/**
 * Vitrina interactiva de "Prendas con historia".
 * - La pieza activa ocupa un escenario grande con cambio animado.
 * - La lista lateral funciona como selector y pausa el aviso automático al
 *   pasar el cursor o al navegar con teclado, para no mover la imagen mientras
 *   la clienta lee.
 */
export default function Lookbook({ polleras }: { polleras: Pollera[] }) {
  const piezas = polleras.slice(0, 4);
  const reduce = useReducedMotion();
  const [activa, setActiva] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [enFicha, setEnFicha] = useState<Pollera | null>(null);

  const indice = Math.min(activa, Math.max(piezas.length - 1, 0));
  const actual = piezas[indice];

  useEffect(() => {
    if (pausado || reduce || piezas.length <= 1 || enFicha) return;

    const temporizador = window.setTimeout(() => {
      setActiva((posicion) => (posicion + 1) % piezas.length);
    }, INTERVALO);

    return () => window.clearTimeout(temporizador);
  }, [indice, pausado, reduce, piezas.length, enFicha]);

  if (piezas.length === 0 || !actual) {
    return null;
  }

  const precioBase = Number(enFicha?.precioSola ?? 0);
  const precioCombo =
    enFicha?.precioCombo != null ? Number(enFicha.precioCombo) : null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="titulo-editorial mt-2 max-w-2xl text-vino">
            Cada pieza guarda un relato. Elige la que será tuya por un día.
          </h2>
        </div>
      </Reveal>

      <div
        className="mt-9 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]"
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
        onFocusCapture={() => setPausado(true)}
        onBlurCapture={() => setPausado(false)}
      >
        <div className="group relative min-h-[26rem] overflow-hidden bg-vino lg:min-h-[34rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={actual.id}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: reduce ? 0 : 0.8, ease: "easeOut" }}
            >
              <FotoPollera
                src={actual.imagenUrl}
                alt={`Foto de ${actual.nombre}`}
                sizes="(min-width: 1024px) 58vw, 92vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-vino via-vino/20 to-transparent" />
          <span
            className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full border border-oro/30"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 bottom-0 p-5 text-crema sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={actual.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: reduce ? 0 : 0.4, ease: "easeOut" }}
              >
                <h3 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  {actual.nombre}
                </h3>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-crema/75 sm:text-sm">
                  {actual.descripcion}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setEnFicha(actual)}
                    className="inline-flex items-center justify-center rounded-full bg-crema px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-vino transition hover:bg-oro"
                  >
                    Ver esta pollera
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {piezas.map((pollera, posicion) => {
            const activo = posicion === indice;

            return (
              <button
                key={pollera.id}
                type="button"
                onClick={() => setActiva(posicion)}
                onMouseEnter={() => setActiva(posicion)}
                aria-pressed={activo}
                className={`group relative flex items-center gap-3 overflow-hidden border p-2.5 text-left transition-colors duration-300 ${
                  activo
                    ? "border-vino bg-vino text-crema"
                    : "border-vino/15 bg-white/55 text-vino hover:border-oro/60 hover:bg-white"
                }`}
              >
                <span className="relative size-16 shrink-0 overflow-hidden bg-arena">
                  <FotoPollera
                    src={pollera.imagenUrl}
                    alt=""
                    sizes="64px"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="mt-0.5 block truncate font-display text-lg font-semibold leading-tight">
                    {pollera.nombre}
                  </span>
                </span>
                <motion.span
                  animate={activo ? { x: 0, opacity: 1 } : { x: -6, opacity: 0 }}
                  className="shrink-0 text-lg"
                  aria-hidden="true"
                >
                  →
                </motion.span>

                {activo ? (
                  <motion.span
                    layoutId="lookbook-activo"
                    className="absolute inset-y-0 left-0 w-1 bg-oro"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {enFicha ? (
        <ModalFicha
          articulo={{
            nombre: enFicha.nombre,
            descripcion: enFicha.descripcion ?? "",
            talla: enFicha.talla,
            color: enFicha.color,
            estilo: enFicha.estilo,
            tecnica: enFicha.tecnica,
            imagenUrl: enFicha.imagenUrl ?? null,
          }}
          tipo="alquiler"
          etiqueta="Alquiler"
          precio={
            <div>
              <p className="font-display text-3xl font-semibold text-vino">
                Desde B/. {precioBase.toLocaleString("es-PA")}
              </p>
              {precioCombo ? (
                <p className="mt-1 text-sm text-humo">
                  Desde B/. {precioCombo.toLocaleString("es-PA")} con prendas y tembleques
                </p>
              ) : null}
              <p className="mt-2 text-[11px] leading-relaxed text-humo">
                El precio puede variar según la fecha de uso.
              </p>
            </div>
          }
          nota="Se aparta solo con depósito"
          accion={
            <Link href="/alquiler" className="boton-lleno w-full">
              Ir a alquiler y elegir fecha
            </Link>
          }
          onCerrar={() => setEnFicha(null)}
        />
      ) : null}
    </section>
  );
}