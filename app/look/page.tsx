import { io } from "next/cache";
import CabeceraModulo from "@/components/CabeceraModulo";
import FotoPollera from "@/components/FotoPollera";
import LookBuilder from "@/components/LookBuilder";
import PaginaModulo from "@/components/PaginaModulo";
import { obtenerPolleras } from "@/lib/catalogo-db";
import { fechaMinimaReserva } from "@/lib/fechas";

export const instant = false;

export const metadata = {
  title: "Look Builder | Arma tu conjunto",
  description:
    "Combina una pollera con prendas, tembleques y accesorios, y mira el precio total en tiempo real antes de solicitar tu reserva.",
};

export default async function LookPage() {
  await io();

  const { polleras, origen } = await obtenerPolleras();

  return (
    <PaginaModulo origen={origen}>
      <div className="fondo-look min-h-screen">
        <CabeceraModulo
          titulo="Arma tu look completo."
          descripcion="Elige la pollera, decide si va sola o con prendas y tembleques, y suma los accesorios que necesites. El total se actualiza al instante y la solicitud se envía al equipo con el detalle."
          volver={{ href: "/alquiler", destino: "Alquiler" }}
        />
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
          {/* Banner representativo: invita a armar el conjunto y resume los
              tres pasos para que una persona mayor sepa qué esperar. */}
          <section className="relative mb-8 overflow-hidden border border-oro/40 bg-vino text-crema shadow-[0_30px_70px_-40px_oklch(0.31_0.115_15_/_0.8)]">
            <div className="absolute inset-0">
              <FotoPollera
                src="/portada/foto-portada-2026.jpg"
                alt="Polleras típicas panameñas listas para combinar"
                sizes="(min-width: 1024px) 1104px, 100vw"
                className="object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-vino via-vino/85 to-vino/25" />
            </div>
            <div className="relative max-w-2xl px-6 py-10 sm:px-10 sm:py-12">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-oro">
                Look Builder
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                Arma el conjunto completo.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-crema/85">
                Elige la pollera, decide si llevas prendas y tembleques, y suma accesorios.
                Verás el total actualizarse al instante antes de solicitar tu reserva.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
                <span className="rounded-full border border-crema/30 bg-crema/10 px-3 py-1.5">
                  1. Pollera
                </span>
                <span className="rounded-full border border-crema/30 bg-crema/10 px-3 py-1.5">
                  2. Prendas y tembleques
                </span>
                <span className="rounded-full border border-crema/30 bg-crema/10 px-3 py-1.5">
                  3. Accesorios
                </span>
              </div>
            </div>
          </section>

          <LookBuilder polleras={polleras} fechaMinima={fechaMinimaReserva()} />
        </section>
      </div>
    </PaginaModulo>
  );
}
