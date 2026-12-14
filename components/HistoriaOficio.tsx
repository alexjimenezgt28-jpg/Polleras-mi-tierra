"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import FotoPollera from "@/components/FotoPollera";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

const PALABRAS = [
  "Bordado a mano",
  "Encaje",
  "Tembleques",
  "Puntadas con historia",
  "Hecho en Panamá",
  "Tradición viva",
];

const PASOS = [
  {
    numero: "01",
    titulo: "Elige tu historia",
    texto: "Recorre la colección y guarda tus favoritas en Mis polleras.",
  },
  {
    numero: "02",
    titulo: "Coordina la prueba",
    texto: "Ajustamos detalles y confirmamos la fecha con el depósito.",
  },
  {
    numero: "03",
    titulo: "Vive tu fiesta",
    texto: "Recibes la pieza lista para tu celebración y la devuelves después.",
  },
];

/**
 * Sección complementaria al lookbook: una cinta en movimiento con los oficios
 * de la pollera y una imagen con parallax. Aporta movimiento continuo sin
 * competir con el catálogo y refuerza el valor artesanal de las piezas.
 */
export default function HistoriaOficio() {
  const reduce = useReducedMotion();
  const imagenRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imagenRef,
    offset: ["start end", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section className="relative overflow-hidden bg-vino py-16 text-crema sm:py-20">
      <div className="relative border-y border-crema/15 py-3.5" aria-hidden="true">
        <motion.div
          className="flex w-max"
          animate={reduce ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
        >
          {[0, 1].map((grupo) => (
            <div key={grupo} className="flex shrink-0 items-center gap-8 pr-8">
              {PALABRAS.map((palabra) => (
                <span
                  key={`${grupo}-${palabra}`}
                  className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.3em] text-crema/55"
                >
                  {palabra} ·
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:pt-16">
        <div ref={imagenRef} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden border border-oro/30 bg-arena">
            <motion.div
              className="absolute inset-0 scale-110"
              style={reduce ? undefined : { y: yParallax }}
            >
              <FotoPollera
                src="/polleras/encaje-azul.png"
                alt="Detalle del encaje de una pollera"
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="object-cover"
              />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-vino/85 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-oro">
                Oficio y memoria
              </p>
              <p className="mt-1 font-display text-2xl font-semibold">
                El valor de lo hecho a mano
              </p>
            </div>
          </div>

          <motion.div
            aria-hidden="true"
            animate={reduce ? undefined : { rotate: [0, 6, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 -top-4 grid size-20 place-items-center rounded-full border border-oro/50 bg-vino text-center text-[8px] font-bold uppercase leading-tight tracking-[0.18em] text-oro shadow-lg"
          >
            Desde
            <br />
            el taller
          </motion.div>
        </div>

        <div>
          <Reveal>
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-oro">
              Del taller a tu fiesta
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[0.98] tracking-tight sm:text-5xl">
              La historia también se lleva puesta.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-crema/70">
              Cada pollera pasa por manos que conocen el oficio: el encaje, los
              tembleques y el bordado se cuidan para que lleguen impecables a tu
              celebración.
            </p>
          </Reveal>

          <Stagger className="mt-8 grid gap-3">
            {PASOS.map((paso) => (
              <StaggerItem key={paso.numero}>
                <div className="group flex items-start gap-4 rounded-2xl border border-crema/15 bg-crema/5 p-4 transition hover:border-oro/50 hover:bg-crema/10">
                  <span className="font-display text-2xl font-semibold text-oro/80 transition group-hover:text-oro">
                    {paso.numero}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold">{paso.titulo}</p>
                    <p className="mt-1 text-xs leading-relaxed text-crema/60">
                      {paso.texto}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.15} className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/catalogo"
              className="boton-lleno boton-foto boton-foto-oro !px-6 !py-3.5"
            >
              Explorar el catálogo
            </Link>
            <Link
              href="/preguntas#como-funciona"
              className="inline-flex items-center justify-center rounded-full border border-crema/30 px-5 py-3 text-xs font-bold text-crema transition hover:bg-crema hover:text-vino"
            >
              Cómo funciona
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
