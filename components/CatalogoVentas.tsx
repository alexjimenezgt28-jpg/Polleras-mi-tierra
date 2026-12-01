"use client";

import { useState } from "react";
import BotonWhatsApp from "@/components/BotonWhatsApp";
import FichaArticulo from "@/components/FichaArticulo";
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
  const [catalogoAbierto, setCatalogoAbierto] = useState(false);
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
      {!catalogoAbierto ? (
        <div className="relative overflow-hidden border border-vino/15 bg-[linear-gradient(135deg,rgba(255,251,246,0.92),rgba(245,222,206,0.62))] px-6 py-10 text-center sm:px-10">
          <span
            className="pointer-events-none absolute -left-12 -top-12 size-44 rounded-full border border-oro/35"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-16 -right-10 size-52 rounded-full border border-vino/10"
            aria-hidden="true"
          />
          <p className="etiqueta-seccion justify-center">Colección de venta</p>
          <h2
            id="titulo-ventas"
            className="mx-auto mt-4 max-w-xl font-display text-3xl font-semibold tracking-tight text-vino sm:text-4xl"
          >
            Una pieza para llevar a casa.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-humo">
            Abre la colección para ver camisas, faldas, enaguas, rebozos, vestidos y polleras
            disponibles.
          </p>
          <button
            type="button"
            onClick={() => setCatalogoAbierto(true)}
            aria-expanded={catalogoAbierto}
            className="boton-lleno boton-foto boton-foto-azul mt-6 !px-7 !py-4"
          >
            Desplegar catálogo
          </button>
          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
            Fotos y fichas solo al abrir
          </p>
        </div>
      ) : (
        <>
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
                Prueba con otro color, talla, estilo o categoría. También puedes limpiar los filtros
                y empezar de nuevo.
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
                      <h3 className="mt-1 font-display text-2xl font-semibold leading-tight">
                        {prenda.nombre}
                      </h3>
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
                      <FichaArticulo articulo={prenda} tipo="venta" />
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

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setCatalogoAbierto(false)}
              className="inline-flex items-center justify-center rounded-full px-5 py-3 text-xs font-bold text-humo transition hover:bg-white/70 hover:text-vino"
            >
              Ocultar catálogo
            </button>
          </div>
        </>
      )}
    </section>
  );
}
