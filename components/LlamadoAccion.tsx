import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export default function LlamadoAccion() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div className="relative overflow-hidden bg-vino px-6 py-10 text-crema sm:px-10 sm:py-12 lg:px-14">
        <div className="absolute inset-y-0 right-0 hidden w-[48%] lg:block">
          <Image
            src="/polleras/fiesta-dorada.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 48vw, 0vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-vino via-vino/50 to-transparent" />
        </div>

        <Reveal className="relative z-10 max-w-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-oro">
            Tu fecha, tu pollera
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl">
            Apartar es fácil.
            <br />
            Elige una pollera y da el primer paso.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-crema/70">
            Revisa la disponibilidad, envía tu solicitud y coordina la prueba. La pieza se
            reserva cuando se confirma el depósito.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/catalogo" className="boton-lleno boton-pollera">
              Ver polleras disponibles
            </Link>
            <Link
              href="/preguntas"
              className="inline-flex items-center justify-center rounded-full border border-crema/30 px-5 py-3 text-xs font-bold text-crema transition hover:bg-crema hover:text-vino"
            >
              Resolver dudas
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
