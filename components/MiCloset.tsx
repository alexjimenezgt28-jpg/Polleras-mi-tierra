"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import FotoPollera from "@/components/FotoPollera";
import { useCloset } from "@/components/useCloset";
import {
  claveItem,
  contarNoVistosDeColeccion,
  crearColeccion,
  eliminarColeccion,
  eliminarItemDeColeccion,
  marcarColeccionVista,
  obtenerColecciones,
  type Coleccion,
  type ItemColeccion,
} from "@/lib/favoritos";

const dinero = new Intl.NumberFormat("es-PA", { style: "currency", currency: "PAB", maximumFractionDigits: 0 });

function IconoCarpeta({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-10Z" />
    </svg>
  );
}
function IconoCarpetaMas() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-10Z" />
      <path d="M12 11v5M9.5 13.5h5" />
    </svg>
  );
}

function portada(coleccion: Coleccion): string | null {
  return coleccion.items.find((i) => i.imagenUrl)?.imagenUrl ?? null;
}

// Modal de detalle: muestra la pieza sin sacar a la clienta de su clóset.
function ModalDetalle({ item, onCerrar }: { item: ItemColeccion; onCerrar: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onCerrar(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCerrar]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-vino/45 p-4 backdrop-blur-[2px] sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle de ${item.nombre}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => { if (e.target === e.currentTarget) onCerrar(); }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-3xl overflow-hidden rounded-2xl border border-vino/15 bg-crema shadow-2xl"
      >
        <div className="grid max-h-[85vh] overflow-y-auto md:grid-cols-2">
          <div className="relative min-h-[18rem] bg-arena">
            <FotoPollera src={item.imagenUrl} alt={`Foto de ${item.nombre}`} sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
            <span className="absolute left-3 top-3 rounded-full border border-crema/40 bg-vino/70 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-crema backdrop-blur">
              {item.tipo === "alquiler" ? "Alquiler" : "Venta"}
            </span>
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-800">Detalle de la pieza</p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-vino">{item.nombre}</h2>
              </div>
              <button type="button" onClick={onCerrar} className="rounded-full border border-vino/15 px-3 py-1.5 text-sm font-semibold text-vino hover:bg-white" aria-label="Cerrar">Cerrar</button>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-vino/15 py-5 text-base">
              <div><dt className="text-xs font-bold uppercase tracking-[0.14em] text-gray-600">Talla</dt><dd className="mt-1 text-lg font-semibold text-gray-900">{item.talla}</dd></div>
              <div><dt className="text-xs font-bold uppercase tracking-[0.14em] text-gray-600">Color</dt><dd className="mt-1 text-lg font-semibold text-gray-900">{item.color}</dd></div>
              <div><dt className="text-xs font-bold uppercase tracking-[0.14em] text-gray-600">Tipo</dt><dd className="mt-1 text-lg font-semibold text-gray-900">{item.tipo === "alquiler" ? "Alquiler" : "Venta"}</dd></div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-gray-600">Precio</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-vino">
                  {dinero.format(item.precio)}
                  {item.tipo === "alquiler" ? <span className="ml-1 font-sans text-xs font-semibold uppercase tracking-[0.1em] text-gray-600">sola</span> : null}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-lg leading-loose text-gray-800">
              Esta pieza está en tus polleras. Puedes verla en el catálogo para revisar disponibilidad y completar la reserva/cotización.
            </p>

            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              <Link href={item.href} className="boton-lleno !px-5 !py-3 !text-xs">Ir al catálogo</Link>
              <button type="button" onClick={onCerrar} className="boton-contorno !px-5 !py-3 !text-xs">Volver a mi lista</button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function VistaColeccion({
  coleccion,
  vistos,
  onVolver,
  onEliminarItem,
  onEliminarColeccion,
}: {
  coleccion: Coleccion;
  vistos: string[];
  onVolver: () => void;
  onEliminarItem: (itemId: string, tipo: "alquiler" | "venta") => void;
  onEliminarColeccion: () => void;
}) {
  const [detalle, setDetalle] = useState<ItemColeccion | null>(null);
  const total = coleccion.items.reduce((s, i) => s + i.precio, 0);
  // Se calcula aquí (no con el estado global) para que las marcas "Nueva"
  // sigan visibles mientras la clienta recorre la lista.
  const vistosSet = new Set(vistos);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <button type="button" onClick={onVolver} className="mb-2 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-humo hover:text-vino">
            <span aria-hidden="true">←</span> Volver a mis listas
          </button>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-arena text-vino"><IconoCarpeta /></span>
            <div>
              <h2 className="font-display text-3xl font-semibold text-vino">{coleccion.nombre}</h2>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-humo">
                {coleccion.items.length} pieza{coleccion.items.length === 1 ? "" : "s"} · Total ref. {dinero.format(total)}
              </p>
            </div>
          </div>
        </div>
        <button type="button" onClick={onEliminarColeccion} className="text-[10px] font-bold uppercase tracking-[0.14em] text-humo hover:text-rosa">
          Eliminar lista
        </button>
      </div>

      {coleccion.items.length === 0 ? (
        <p className="border border-dashed border-vino/20 bg-white/60 p-6 text-sm text-humo">
          Esta lista está vacía. Ve al catálogo y agrega piezas con el botón de carrito.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coleccion.items.map((item, idx) => (
            <motion.article
              key={`${item.tipo}-${item.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
              className="flex flex-col border border-vino/15 bg-crema/70"
            >
              <div
                className="relative aspect-[4/5] cursor-pointer overflow-hidden bg-arena"
                onClick={() => setDetalle(item)}
                title={`Ver detalle de ${item.nombre}`}
              >
                <FotoPollera src={item.imagenUrl} alt={`Foto de ${item.nombre}`} sizes="(min-width:1024px) 22vw, (min-width:640px) 40vw, 88vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full border border-crema/40 bg-vino/70 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-crema backdrop-blur">
                  {item.tipo === "alquiler" ? "Alquiler" : "Venta"}
                </span>
                {!vistosSet.has(claveItem(item)) ? (
                  <span className="absolute right-3 top-3 rounded-full bg-rosa px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-crema shadow">
                    Nueva
                  </span>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-xl font-semibold leading-tight text-vino">{item.nombre}</h3>
                <p className="mt-1 text-xs text-humo">Talla {item.talla} · {item.color}</p>
                <p className="mt-2 font-display text-xl font-semibold text-vino">
                  {dinero.format(item.precio)}
                  {item.tipo === "alquiler" ? <span className="ml-1 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-humo">sola</span> : null}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                  <button type="button" onClick={() => setDetalle(item)} className="text-[10px] font-bold uppercase tracking-[0.14em] text-vino underline decoration-vino/30 underline-offset-4 hover:text-rosa">Ver detalle</button>
                  <button type="button" onClick={() => onEliminarItem(item.id, item.tipo)} className="text-[10px] font-bold uppercase tracking-[0.14em] text-humo hover:text-rosa">Quitar</button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      <AnimatePresence>{detalle ? <ModalDetalle item={detalle} onCerrar={() => setDetalle(null)} /> : null}</AnimatePresence>
    </div>
  );
}

export default function MiCloset() {
  const { closet, actualizar } = useCloset();
  const [nombreNueva, setNombreNueva] = useState("");
  const [abiertaId, setAbiertaId] = useState<string | null>(null);

  const colecciones = obtenerColecciones(closet);
  const abierta = useMemo(() => colecciones.find((c) => c.id === abiertaId) ?? null, [colecciones, abiertaId]);
  const totalPiezas = colecciones.reduce((n, c) => n + c.items.length, 0);

  function crear(e: React.FormEvent) {
    e.preventDefault();
    const nombre = nombreNueva.trim();
    if (!nombre) return;
    actualizar((actual) => crearColeccion(actual, nombre).closet);
    setNombreNueva("");
  }

  return (
    <div className="space-y-6">
      <div className="border border-amber-300/60 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
        <strong>Actualización no oficial (prototipo local):</strong> tus listas se guardan solo en este navegador y no se sincronizan con el sistema ni con Git.
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }} className="grid gap-4 border border-vino/15 bg-white/55 p-5 sm:grid-cols-[1fr_auto] sm:items-end sm:p-6">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-rosa">Mis listas / colecciones</p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-vino">
            {colecciones.length === 0 ? "Aún no tienes listas." : `${colecciones.length} lista${colecciones.length === 1 ? "" : "s"} · ${totalPiezas} pieza${totalPiezas === 1 ? "" : "s"}`}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-humo">
            Organiza tus polleras por evento (ej. &quot;Gala Típica&quot;, &quot;UTP&quot;). Agrega piezas desde el catálogo con el botón de carrito.
          </p>
        </div>
        <form onSubmit={crear} className="flex w-full gap-2 sm:w-auto">
          <input
            value={nombreNueva}
            onChange={(e) => setNombreNueva(e.target.value)}
            maxLength={80}
            placeholder="Nueva lista..."
            className="h-11 min-w-0 flex-1 border border-vino/20 bg-white px-3 text-sm text-tinta outline-none focus:border-rosa focus:ring-2 focus:ring-rosa/15 sm:w-56"
            aria-label="Nombre de la nueva lista"
          />
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} type="submit" className="boton-lleno inline-flex items-center gap-2 !px-4 !py-2 !text-[11px]">
            <IconoCarpetaMas /> Crear
          </motion.button>
        </form>
      </motion.div>

      {abierta ? (
        <VistaColeccion
          coleccion={abierta}
          vistos={closet.vistos}
          onVolver={() => {
            // Al salir de la lista se considera revisada: apaga su aviso
            // (tarjeta y header) sin borrar ninguna pieza.
            actualizar((a) => marcarColeccionVista(a, abierta.id));
            setAbiertaId(null);
          }}
          onEliminarItem={(itemId, tipo) => actualizar((a) => eliminarItemDeColeccion(a, abierta.id, itemId, tipo))}
          onEliminarColeccion={() => {
            actualizar((a) => eliminarColeccion(a, abierta.id));
            setAbiertaId(null);
          }}
        />
      ) : colecciones.length === 0 ? (
        <div className="border border-dashed border-vino/25 bg-white/40 p-8 text-center">
          <div className="mx-auto mb-3 grid size-14 place-items-center rounded-full bg-arena text-vino"><IconoCarpeta className="size-7" /></div>
          <p className="font-display text-2xl text-vino">Crea tu primera lista</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-humo">
            Haz una lista para cada ocasión y agrega polleras desde el catálogo con el botón de carrito.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link href="/catalogo" className="boton-lleno !px-5 !py-3 !text-xs">Ver catálogo</Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {colecciones.map((col, idx) => {
            const foto = portada(col);
            const nuevas = contarNoVistosDeColeccion(closet, col.id);
            return (
              <motion.button
                key={col.id}
                type="button"
                onClick={() => setAbiertaId(col.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.3) }}
                whileHover={{ y: -4 }}
                className="group flex flex-col overflow-hidden border border-vino/15 bg-white/60 text-left transition duration-300 hover:border-vino/30 hover:bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-arena">
                  {foto ? (
                    <FotoPollera src={foto} alt={`Portada de ${col.nombre}`} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="grid h-full place-items-center text-vino/35"><IconoCarpeta className="size-14" /></div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-vino/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="font-display text-2xl font-semibold leading-tight text-crema">{col.nombre}</p>
                  </div>
                  {nuevas > 0 ? (
                    <span
                      className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-rosa px-2.5 py-1 text-[10px] font-bold text-crema shadow"
                      aria-label={`${nuevas} ${nuevas === 1 ? "pieza nueva" : "piezas nuevas"}`}
                    >
                      <span className="size-1.5 rounded-full bg-crema" aria-hidden="true" />
                      {nuevas} nueva{nuevas === 1 ? "" : "s"}
                    </span>
                  ) : null}
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-humo">
                    {col.items.length} pieza{col.items.length === 1 ? "" : "s"}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-rosa">Abrir →</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}
