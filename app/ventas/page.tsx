import { io } from "next/cache";
import BotonVolver from "@/components/BotonVolver";
import CatalogoVentas from "@/components/CatalogoVentas";
import PaginaModulo from "@/components/PaginaModulo";
import {
  construirFacetas,
  filtrarYOrdenarCatalogo,
  parseFiltros,
} from "@/lib/catalogo-filtros";
import { prendasVenta } from "@/lib/ventas";

export const instant = false;

export const metadata = {
  title: "Venta de prendas",
  description: "Prendas típicas en venta por color, talla, estilo regional y categoría.",
};

export default async function VentasPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await io();

  const params = await searchParams;
  const filtros = parseFiltros(params);
  const visibles = filtrarYOrdenarCatalogo(
    prendasVenta,
    filtros,
    "venta",
    (prenda) => prenda.precio,
  );
  const facetas = construirFacetas(
    prendasVenta,
    filtros,
    "venta",
    (prenda) => prenda.precio,
  );
  const configurado = process.env["CONTACTO_WHATSAPP"] ?? "";
  const telefono = configurado.includes("XXXX") ? "" : configurado;

  return (
    <PaginaModulo origen="ejemplo">
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:pt-10">
        <BotonVolver href="/catalogo" destino="el catálogo" className="mb-7" />

        <div className="mb-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <h1 className="titulo-editorial text-vino">Prendas en venta</h1>
          <p className="max-w-xl border-l border-oro/60 pl-5 text-sm leading-relaxed text-humo">
            Camisas, faldas, enaguas, rebozos, vestidos y polleras listas para llevar. Filtra por
            talla, color, estilo y categoría.
          </p>
        </div>

        <CatalogoVentas
          prendas={visibles}
          telefono={telefono}
          filtros={filtros}
          facetas={facetas}
        />
      </section>
    </PaginaModulo>
  );
}
