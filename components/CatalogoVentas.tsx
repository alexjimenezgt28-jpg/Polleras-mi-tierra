"use client";

import { useState } from "react";
import BotonWhatsApp from "@/components/BotonWhatsApp";
import FiltrosCatalogo, { filtrosVacios, type Filtros } from "@/components/FiltrosCatalogo";
import FotoPollera from "@/components/FotoPollera";
import { coloresDe } from "@/lib/catalogo";
import type { PrendaVenta } from "@/lib/ventas";

const formatoPrecio = new Intl.NumberFormat("es-PA", {
  style: "currency",
  currency: "PAB",
  maximumFractionDigits: 0,
});

export default function CatalogoVentas({
  prendas,
  telefono,
}: {
  prendas: PrendaVenta[];
  telefono: string;
}) {
  const [filtros, setFiltros] = useState<Filtros>(filtrosVacios);
  const [fichaAbierta, setFichaAbierta] = useState<string | null>(null);

  const visibles = prendas.filter((prenda) => {
    const porColor = filtros.color === "" || coloresDe(prenda.color).includes(filtros.color);
    const porTalla = filtros.talla === "" || prenda.talla === filtros.talla;
    const porEstilo = filtros.estilo === "" || prenda.estilo === filtros.estilo;
    const porCategoria = filtros.categoria === "" || prenda.categoria === filtros.categoria;
    return porColor && porTalla && porEstilo && porCategoria;
  });

  return (
    <section aria-labelledby="titulo-ventas">
      <FiltrosCatalogo articulos={prendas} onBuscar={setFiltros} modo="venta" />

      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <p className="text-sm text-humo" aria-live="polite">
          <strong className="mr-1 font-display text-3xl font-semibold text-vino">
            {visibles.length}
          </strong>
          {visibles.length === 1 ? "prenda disponible" : "prendas en la selección"}
        </p>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
          {Object.values(filtros).every((valor) => valor === "")
            ? "Colección completa"
            : "Filtros activos"}
        </p>
      </div>

      {visibles.length === 0 ? (
        <div className="border border-dashed border-vino/25 bg-white/40 p-8 text-center">
          <p className="font-display text-2xl text-vino">No encontramos esa combinación.</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-humo">
            Prueba con otro color, talla, estilo o categoría. También puedes limpiar los filtros y
            empezar de nuevo.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((prenda) => (
            <article
              key={prenda.id}
              className="group flex flex-col border border-vino/15 bg-white/55 transition duration-300 hover:-translate-y-1 hover:border-vino/30 hover:bg-white"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-arena">
                <FotoPollera
                  src={prenda.imagenUrl}
                  alt={`Foto de ${prenda.nombre}`}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-vino/75 via-vino/5 to-transparent" />
                <span className="absolute right-3 top-3 z-10 bg-crema px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-vino shadow-sm">
                  En venta
                </span>
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-crema">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-oro">
                    {prenda.categoria} · Talla {prenda.talla}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold leading-tight">
                    {prenda.nombre}
                  </h2>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm leading-relaxed text-humo">{prenda.descripcion}</p>

                <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-vino/10 py-3 text-sm">
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-humo">
                      Estilo
                    </dt>
                    <dd className="mt-1 font-semibold text-vino">{prenda.estilo}</dd>
                  </div>
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-humo">
                      Color
                    </dt>
                    <dd className="mt-1 font-semibold text-vino">{prenda.color}</dd>
                  </div>
                </dl>

                <p className="mt-4 font-display text-2xl font-semibold text-vino">
                  {formatoPrecio.format(prenda.precio)}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setFichaAbierta(fichaAbierta === prenda.id ? null : prenda.id)
                  }
                  className="mt-4 self-start border-b border-vino/30 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-vino transition hover:border-rosa hover:text-rosa"
                >
                  {fichaAbierta === prenda.id ? "Ocultar ficha" : "Ver ficha completa"}
                </button>

                {fichaAbierta === prenda.id ? (
                  <div className="mt-4 space-y-2 border-l border-oro/60 bg-crema/70 p-4 text-sm text-tinta/80">
                    <p>
                      <strong className="text-vino">Categoría:</strong> {prenda.categoria}
                    </p>
                    <p>
                      <strong className="text-vino">Talla y color:</strong> {prenda.talla},{" "}
                      {prenda.color}
                    </p>
                    <p>
                      <strong className="text-vino">Estilo regional:</strong> {prenda.estilo}
                    </p>
                  </div>
                ) : null}

                {telefono !== "" ? (
                  <div className="mt-5">
                    <BotonWhatsApp
                      telefono={telefono}
                      mensaje={`Hola, me interesa comprar: ${prenda.nombre} (talla ${prenda.talla}, ${prenda.color}). ¿Está disponible?`}
                    />
                  </div>
                ) : (
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-humo">
                    Consulta por WhatsApp cuando esté configurado
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
