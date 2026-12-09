import { io } from "next/cache";
import BotonVolver from "@/components/BotonVolver";
import CatalogoHub from "@/components/CatalogoHub";
import PaginaModulo from "@/components/PaginaModulo";
import { obtenerPolleras } from "@/lib/catalogo-db";
import {
  construirFacetas,
  filtrarYOrdenarCatalogo,
  parseFiltros,
} from "@/lib/catalogo-filtros";
import { fechaMinimaReserva } from "@/lib/fechas";
import { prendasVenta } from "@/lib/ventas";

export const instant = false;

export const metadata = {
  title: "Catálogo de alquiler y venta",
  description: "Polleras en alquiler con disponibilidad por fecha y prendas típicas en venta.",
};

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await io();

  const params = await searchParams;
  const modulo = Array.isArray(params["modulo"])
    ? params["modulo"][0]
    : params["modulo"];
  const moduloActual = modulo === "ventas" ? "ventas" : "alquiler";

  const { polleras, origen } = await obtenerPolleras();
  const fechaMinima = fechaMinimaReserva();
  const configurado = process.env["CONTACTO_WHATSAPP"] ?? "";
  const telefono = configurado.includes("XXXX") ? "" : configurado;

  const filtros = parseFiltros(params);
  const pollerasVisibles = filtrarYOrdenarCatalogo(
    polleras,
    filtros,
    "alquiler",
    (pollera) => pollera.precioSola,
  );
  const prendasVisibles = filtrarYOrdenarCatalogo(
    prendasVenta,
    filtros,
    "venta",
    (prenda) => prenda.precio,
  );
  const facetasAlquiler = construirFacetas(
    polleras,
    filtros,
    "alquiler",
    (pollera) => pollera.precioSola,
  );
  const facetasVenta = construirFacetas(
    prendasVenta,
    filtros,
    "venta",
    (prenda) => prenda.precio,
  );

  return (
    <PaginaModulo origen={origen}>
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:pt-10">
        <BotonVolver
          href="/"
          destino="la página de inicio"
          className="mb-7"
        />
        <CatalogoHub
          key={moduloActual}
          polleras={pollerasVisibles}
          origen={origen}
          fechaMinima={fechaMinima}
          prendas={prendasVisibles}
          totalPolleras={polleras.length}
          totalPrendas={prendasVenta.length}
          filtros={filtros}
          facetasAlquiler={facetasAlquiler}
          facetasVenta={facetasVenta}
          telefono={telefono}
          moduloInicial={moduloActual}
        />
      </section>
    </PaginaModulo>
  );
}
