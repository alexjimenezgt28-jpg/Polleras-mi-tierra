"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Badge from "@/components/Badge";
import BotonFavorito from "@/components/BotonFavorito";
import FiltrosCatalogo from "@/components/FiltrosCatalogo";
import FotoPollera from "@/components/FotoPollera";
import ModalFicha from "@/components/ModalFicha";
import type { FacetasCatalogo } from "@/lib/catalogo-filtros";
import { tieneFiltros, type Filtros } from "@/lib/filtros";
import type { PrendaVenta } from "@/lib/ventas";
import { numeroWhatsApp } from "@/lib/whatsapp";

const formatoPrecio = new Intl.NumberFormat("es-PA", {
  style: "currency",
  currency: "PAB",
  maximumFractionDigits: 0,
});

export default function CatalogoVentas({
  prendas,
  telefono,
  filtros,
  facetas,
}: {
  prendas: PrendaVenta[];
  telefono: string;
  filtros: Filtros;
  facetas: FacetasCatalogo;
}) {
  // Mostrar las prendas y sus fichas desde el inicio evita que la clienta
  // tenga que adivinar que existe un botón para desplegar el catálogo.
  const [catalogoAbierto, setCatalogoAbierto] = useState(true);
  const [prendaFicha, setPrendaFicha] = useState<PrendaVenta | null>(null);
  const wa = numeroWhatsApp(telefono);

  const visibles = prendas;

  // El modal de venta conserva el foco en una sola prenda y ofrece la misma
  // acción de compra que la tarjeta (WhatsApp o "no disponible" si se vendió).
  const accionFichaVenta = (prenda: PrendaVenta) => {
    const vendida = prenda.vendida === true || prenda.estado === "VENDIDA";
    const mensaje = `Hola, me interesa comprar/adquirir: ${prenda.nombre} (talla ${prenda.talla}, ${prenda.color}, ${formatoPrecio.format(prenda.precio)}). ¿Está disponible?`;
    const hrefCompra = wa !== "" ? `https://wa.me/${wa}?text=${encodeURIComponent(mensaje)}` : "";

    if (vendida) {
      return (
        <span className="inline-flex w-full items-center justify-center rounded-full bg-stone-200 px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-stone-500">
          No disponible
        </span>
      );
    }

    if (hrefCompra === "") {
      return (
        <p className="text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-humo">
          Consulta por WhatsApp cuando esté configurado
        </p>
      );
    }

    return (
      <motion.a
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        href={hrefCompra}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center rounded-full bg-oro px-4 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-vino shadow-sm transition hover:bg-[#c9a84a]"
      >
        Comprar / Adquirir
      </motion.a>
    );
  };

  return (
    <section aria-labelledby="titulo-ventas">
      {!catalogoAbierto ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden border border-vino/15 bg-[linear-gradient(135deg,rgba(255,251,246,0.92),rgba(245,222,206,0.62))] px-6 py-10 text-center sm:px-10"
        >
          <span className="pointer-events-none absolute -left-12 -top-12 size-44 rounded-full border border-oro/35" aria-hidden="true" />
          <span className="pointer-events-none absolute -bottom-16 -right-10 size-52 rounded-full border border-vino/10" aria-hidden="true" />
          <h2 id="titulo-ventas" className="mx-auto max-w-xl font-display text-3xl font-semibold tracking-tight text-vino sm:text-4xl">
            Una pieza para llevar a casa.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-humo">
            Abre la colección para ver camisas, faldas, enaguas, rebozos, vestidos y polleras disponibles.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => setCatalogoAbierto(true)}
            aria-expanded={catalogoAbierto}
            className="boton-lleno boton-foto boton-foto-azul mt-6 !px-7 !py-4"
          >
            Desplegar catálogo
          </motion.button>
          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-humo">Fotos y fichas solo al abrir</p>
        </motion.div>
      ) : (
        <>
          <FiltrosCatalogo filtros={filtros} facetas={facetas} modo="venta" total={visibles.length} />

          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <p className="text-sm text-humo" aria-live="polite">
              <strong className="mr-1 font-display text-3xl font-semibold text-vino">{visibles.length}</strong>
              {visibles.length === 1 ? "prenda disponible" : "prendas en la selección"}
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
              {tieneFiltros(filtros, "venta") ? "Filtros activos" : "Colección completa"}
            </p>
          </div>

          {visibles.length === 0 ? (
            <div className="border border-dashed border-vino/25 bg-white/40 p-8 text-center">
              <p className="font-display text-2xl text-vino">No encontramos esa combinación.</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-humo">
                Prueba con otro color, talla, estilo o categoría. También puedes limpiar los filtros y empezar de nuevo.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibles.map((prenda, idx) => {
                const vendida = prenda.vendida === true || prenda.estado === "VENDIDA";
                const mensaje = `Hola, me interesa comprar/adquirir: ${prenda.nombre} (talla ${prenda.talla}, ${prenda.color}, ${formatoPrecio.format(prenda.precio)}). ¿Está disponible?`;
                const hrefCompra = wa !== "" ? `https://wa.me/${wa}?text=${encodeURIComponent(mensaje)}` : "";
                return (
                  <motion.article
                    key={prenda.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.32) }}
                    className={`group flex flex-col border border-vino/15 bg-white/55 transition duration-500 ease-out hover:-translate-y-2 hover:border-vino/30 hover:bg-white hover:shadow-[0_28px_60px_-32px_oklch(0.31_0.115_15_/_0.45)] ${vendida ? "opacity-95" : ""}`}
                  >
                    <div
                      className="relative aspect-[4/5] cursor-pointer overflow-hidden bg-arena"
                      onClick={() => setPrendaFicha(prenda)}
                      title={`Ver ficha de ${prenda.nombre}`}
                    >
                      <FotoPollera
                        src={prenda.imagenUrl}
                        alt={`Foto de ${prenda.nombre}`}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                        className={`object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none ${vendida ? "grayscale saturate-0 brightness-90" : ""}`}
                      />
                      <div className={`absolute inset-0 z-[1] bg-gradient-to-t from-vino/75 via-vino/5 to-transparent ${vendida ? "from-black/60" : ""}`} />
                      <div className="absolute inset-0 z-[5] bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none" />

                      {vendida ? (
                        <span className="absolute left-3 top-3 z-20 rounded-sm bg-stone-800/90 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-crema shadow">
                          Vendida
                        </span>
                      ) : (
                        <Badge tono="neutro" className="absolute left-3 top-3 z-20">En venta</Badge>
                      )}

                      <div
                        className="absolute bottom-3 right-3 z-20"
                        onClick={(evento) => evento.stopPropagation()}
                      >
                        <BotonFavorito
                          flotante
                          favorito={{
                            tipo: "venta",
                            id: prenda.id,
                            nombre: prenda.nombre,
                            imagenUrl: prenda.imagenUrl,
                            precio: prenda.precio,
                            talla: prenda.talla,
                            color: prenda.color,
                            href: "/ventas",
                          }}
                        />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-crema">
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-oro">
                          {prenda.categoria} · Talla {prenda.talla}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-semibold leading-tight transition-transform duration-500 ease-out group-hover:translate-x-1">{prenda.nombre}</h3>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-sm leading-relaxed text-humo">{prenda.descripcion}</p>

                      <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-vino/10 py-3 text-sm">
                        <div>
                          <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-humo">Estilo</dt>
                          <dd className="mt-1 font-semibold text-vino">{prenda.estilo}</dd>
                        </div>
                        <div>
                          <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-humo">Color</dt>
                          <dd className="mt-1 font-semibold text-vino">{prenda.color}</dd>
                        </div>
                      </dl>

                      <p className="mt-4 font-display text-2xl font-semibold text-vino">{formatoPrecio.format(prenda.precio)}</p>

                      <button
                        type="button"
                        onClick={() => setPrendaFicha(prenda)}
                        className="mt-4 self-start border-b border-vino/30 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-vino transition hover:border-rosa hover:text-rosa"
                      >
                        Ver ficha completa
                      </button>

                      <div className="mt-5">
                        {vendida ? (
                          <span className="inline-flex w-full items-center justify-center rounded-full bg-stone-200 px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-stone-500">
                            No disponible
                          </span>
                        ) : hrefCompra !== "" ? (
                          <motion.a
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            href={hrefCompra}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center rounded-full bg-oro px-4 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-vino shadow-sm transition hover:bg-[#c9a84a]"
                          >
                            Comprar / Adquirir
                          </motion.a>
                        ) : (
                          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-humo">
                            Consulta por WhatsApp cuando esté configurado
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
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

      <AnimatePresence>
        {prendaFicha ? (
          <ModalFicha
            articulo={prendaFicha}
            tipo="venta"
            etiqueta={
              prendaFicha.vendida === true || prendaFicha.estado === "VENDIDA"
                ? "Vendida"
                : "Venta"
            }
            precio={
              <p className="font-display text-3xl font-semibold text-vino">
                {formatoPrecio.format(prendaFicha.precio)}
              </p>
            }
            accion={accionFichaVenta(prendaFicha)}
            nota={
              prendaFicha.vendida === true || prendaFicha.estado === "VENDIDA"
                ? "Esta pieza ya fue vendida"
                : "Compra coordinada por WhatsApp"
            }
            onCerrar={() => setPrendaFicha(null)}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
