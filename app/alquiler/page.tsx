import { io } from "next/cache";
import BotonVolver from "@/components/BotonVolver";
import Catalogo from "@/components/Catalogo";
import PaginaModulo from "@/components/PaginaModulo";
import { obtenerPolleras } from "@/lib/catalogo-db";
import {
  construirFacetas,
  filtrarYOrdenarCatalogo,
  parseFiltros,
} from "@/lib/catalogo-filtros";
import { fechaMinimaReserva } from "@/lib/fechas";

export const instant = false;

export const metadata = {
  title: "Alquiler de polleras",
  description: "Polleras típicas en alquiler con disponibilidad por fecha y depósito de confirmación.",
};

export default async function AlquilerPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await io();

  const params = await searchParams;
  const { polleras, origen } = await obtenerPolleras();
  const filtros = parseFiltros(params);
  const visibles = filtrarYOrdenarCatalogo(
    polleras,
    filtros,
    "alquiler",
    (pollera) => pollera.precioSola,
  );
  const facetas = construirFacetas(
    polleras,
    filtros,
    "alquiler",
    (pollera) => pollera.precioSola,
  );

  return (
    <PaginaModulo origen={origen}>
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:pt-10">
        <BotonVolver href="/catalogo" destino="el catálogo" className="mb-7" />

        <div className="mb-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <h1 className="titulo-editorial text-vino">Alquiler de polleras</h1>
          <p className="max-w-xl border-l border-oro/60 pl-5 text-sm leading-relaxed text-humo">
            Elige tu fecha, revisa qué piezas siguen libres y solicita la reserva. La fecha se
            aparta cuando el depósito queda confirmado.
          </p>
        </div>

        <Catalogo
          polleras={visibles}
          origen={origen}
          fechaMinima={fechaMinimaReserva()}
          filtros={filtros}
          facetas={facetas}
        />
      </section>
    </PaginaModulo>
  );
}
