"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import FotoPollera from "@/components/FotoPollera";
import type { Pollera } from "@/lib/catalogo";

type Slide = {
  id: string;
  nombre: string;
  imagenUrl: string;
  alt: string;
};

const fotoPortada: Slide = {
  id: "foto-portada-2026",
  nombre: "Nuestra tradición",
  imagenUrl: "/portada/foto-portada-2026.jpg",
  alt: "Foto de la colección de Polleras de Mi Tierra",
};

export default function Portada({ destacadas }: { destacadas: Pollera[] }) {
  const [indice, setIndice] = useState(0);
  const [pausado, setPausado] = useState(false);

  // Parallax suave del hero: la imagen se desplaza un poco más lento que el
  // scroll para dar profundidad. Se desactiva si la persona prefiere menos
  // movimiento, y el desplazamiento es corto para no marear.
  const seccionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: seccionRef,
    offset: ["start start", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const slides: Slide[] = [
    fotoPortada,
    ...destacadas.map((pollera) => ({
      id: pollera.id,
      nombre: pollera.nombre,
      imagenUrl: pollera.imagenUrl ?? "/alquiler/coquito-bordada-naranja-xl.jpg",
      alt: `Foto de ${pollera.nombre}`,
    })),
  ];
  const totalSlides = slides.length;

  useEffect(() => {
    if (totalSlides <= 1 || pausado) {
      return;
    }

    const temporizador = window.setTimeout(() => {
      setIndice((actual) => (actual + 1) % totalSlides);
    }, 5000);

    return () => window.clearTimeout(temporizador);
  }, [indice, totalSlides, pausado]);

  const activa = slides[indice];
  const imagen = activa?.imagenUrl ?? "/alquiler/coquito-bordada-naranja-xl.jpg";

  return (
    <section ref={seccionRef} className="lienzo relative overflow-hidden border-b border-vino/10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:pb-24 lg:pt-20">
        <div className="relative z-10">
          <h1 className="titulo-grande entrada entrada-retraso-1 text-vino">
            La pollera que hace tu día{" "}
            <span className="relative inline-block text-rosa">
              inolvidable
              <span className="absolute -bottom-1 left-0 h-[0.14em] w-full -rotate-1 bg-oro/70" />
            </span>
          </h1>
          <div className="entrada entrada-retraso-2 mt-8 flex flex-wrap gap-3">
            <Link href="/catalogo" className="boton-lleno boton-lg boton-foto-alquiler">
              Ver polleras disponibles
            </Link>
            <Link href="/preguntas#como-funciona" className="boton-contorno boton-lg">
              Cómo funciona
            </Link>
          </div>

          <dl className="entrada entrada-retraso-2 mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-vino/15 pt-6">
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
                Colección
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-vino">
                Curada a mano
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
                Reserva
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-vino">
                Con depósito
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
                Coordinación
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-vino">
                Prueba y entrega
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="relative mx-auto max-w-[31rem]">
            <div className="absolute -left-4 top-8 hidden h-[88%] w-full border border-oro/50 sm:block" />
            <div
              className="relative aspect-[4/5] overflow-hidden bg-arena shadow-[0_36px_80px_-40px_oklch(0.31_0.115_15_/_0.7)]"
              onMouseEnter={() => setPausado(true)}
              onMouseLeave={() => setPausado(false)}
              onFocusCapture={() => setPausado(true)}
              onBlurCapture={() => setPausado(false)}
            >
              <motion.div
                className="absolute inset-0 scale-[1.18]"
                style={reduce ? undefined : { y: yParallax }}
              >
                {totalSlides > 0 ? (
                  slides.map((slide, posicion) => (
                    <div
                      key={slide.id}
                      aria-hidden={posicion !== indice}
                      className={`absolute inset-0 transition-opacity duration-1000 ${
                        posicion === indice ? "opacity-100" : "pointer-events-none opacity-0"
                      }`}
                    >
                      <FotoPollera
                        src={slide.imagenUrl}
                        alt={slide.alt}
                        priority={posicion === 0}
                        sizes="(min-width: 1024px) 44vw, 92vw"
                        className="object-cover"
                      />
                    </div>
                  ))
                ) : (
                  <FotoPollera
                    src={imagen}
                    alt="Pollera típica panameña"
                    priority
                    sizes="(min-width: 1024px) 44vw, 92vw"
                    className="object-cover"
                  />
                )}
              </motion.div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-vino/70 via-vino/5 to-transparent" />

              {totalSlides > 1 ? (
                <div className="absolute left-4 top-4 z-20 flex items-center gap-1.5 bg-vino/45 px-3 py-2 backdrop-blur-sm">
                  {slides.map((slide, posicion) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setIndice(posicion)}
                      aria-label={`Ver ${slide.nombre}`}
                      aria-current={posicion === indice}
                      className={`h-1.5 transition-all ${
                        posicion === indice ? "w-6 bg-oro" : "w-1.5 bg-crema/55 hover:bg-crema"
                      }`}
                    />
                  ))}
                </div>
              ) : null}

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-crema sm:p-7">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-oro">
                    Pieza destacada
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold">
                    {activa?.nombre ?? "Pollera de gala"}
                  </p>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-crema/40 text-lg" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3 13.8 7.7 18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z" />
                  </svg>
                </span>
              </div>
            </div>

            <div className="absolute -right-3 top-6 border border-oro/50 bg-crema px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-vino shadow-sm sm:-right-6">
              Gala · Encaje · Fiesta
            </div>

            <div className="absolute -bottom-5 left-5 max-w-[13rem] border border-vino/10 bg-crema/95 px-4 py-3 shadow-sm sm:-left-8">
              <p className="font-display text-lg font-semibold text-vino">Detalles a mano</p>
              <p className="mt-1 text-[11px] leading-relaxed text-humo">
                Cada bordado pensado para tu celebración.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}