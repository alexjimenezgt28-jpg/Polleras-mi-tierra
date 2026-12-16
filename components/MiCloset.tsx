"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import FotoPollera from "@/components/FotoPollera";
import Modal from "@/components/Modal";
import { useToast } from "@/components/ToastProvider";
import { useCloset } from "@/components/useCloset";
import {
  claveItem,
  contarNoVistosDeColeccion,
  crearColeccion,
  eliminarColeccion,
  eliminarItemDeColeccion,
  marcarColeccionVista,
  obtenerColecciones,
  renombrarColeccion,
  type Coleccion,
  type ItemColeccion,
} from "@/lib/favoritos";

const dinero = new Intl.NumberFormat("es-PA", {
  style: "currency",
  currency: "PAB",
  maximumFractionDigits: 0,
});

const SUGERENCIAS = ["Gala Típica", "UTP", "Fiestas Patrias"];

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
function IconoLapiz() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="m4 20 3.2-.7L19 7.5 16.5 5 4.7 16.8 4 20Z" />
      <path d="m14.5 7 2.5 2.5" />
    </svg>
  );
}
function IconoPapelera() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M5 7h14M9 7V5h6v2M8 7l1 12h6l1-12" />
    </svg>
  );
}

function portada(coleccion: Coleccion): string | null {
  return coleccion.items.find((i) => i.imagenUrl)?.imagenUrl ?? null;
}

function resumenColeccionCard(coleccion: Coleccion): string {
  if (coleccion.items.length === 0) return "Lista vacía, lista para llenarse";
  const precios = coleccion.items.map((i) => i.precio).filter((p) => p > 0);
  const minimo = precios.length > 0 ? Math.min(...precios) : 0;
  const tipos = Array.from(new Set(coleccion.items.map((i) => (i.tipo === "alquiler" ? "alquiler" : "venta"))));
  const tipoTexto = tipos.length === 2 ? "alquiler y venta" : tipos[0] ?? "piezas";
  return minimo > 0 ? `Desde ${dinero.format(minimo)} · ${tipoTexto}` : `Incluye ${tipoTexto}`;
}

// Modal de detalle: muestra la pieza sin sacar a la clienta de su clóset.
function ModalDetalle({ item, onCerrar }: { item: ItemColeccion; onCerrar: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCerrar();
    };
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
      onClick={(e) => {
        if (e.target === e.currentTarget) onCerrar();
      }}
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
              <button type="button" onClick={onCerrar} className="boton-contorno boton-sm !px-3 !py-1.5 !text-sm" aria-label="Cerrar">
                Cerrar
              </button>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-vino/15 py-5 text-base">
              <div><dt className="text-xs font-bold uppercase tracking-[0.14em] text-gray-600">Talla</dt><dd className="mt-1 text-lg font-semibold text-gray-900">{item.talla}</dd></div>
              <div><dt className="text-xs font-bold uppercase tracking-[0.14em] text-gray-600">Color</dt><dd className="mt-1 text-lg font-semibold text-gray-900">{item.color}</dd></div>
              <div><dt className="text-xs font-bold uppercase tracking-[0.14em] text-gray-600">Tipo</dt><dd className="mt-1 text-lg font-semibold text-gray-900">{item.tipo === "alquiler" ? "Alquiler" : "Venta"}</dd></div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-gray-600">Precio</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-vino">
                  {item.tipo === "alquiler" ? "Desde " : ""}{dinero.format(item.precio)}
                  {item.tipo === "alquiler" ? <span className="ml-1 font-sans text-xs font-semibold uppercase tracking-[0.1em] text-gray-600">sola</span> : null}
                </dd>
                {item.tipo === "alquiler" ? <p className="mt-1 text-[11px] leading-relaxed text-gray-600">El precio puede variar según la fecha de uso.</p> : null}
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
  onMarcarVisto,
}: {
  coleccion: Coleccion;
  vistos: string[];
  onVolver: () => void;
  onEliminarItem: (itemId: string, tipo: "alquiler" | "venta") => void;
  onEliminarColeccion: () => void;
  onMarcarVisto: (item: ItemColeccion) => void;
}) {
  const [detalle, setDetalle] = useState<ItemColeccion | null>(null);
  const total = coleccion.items.reduce((s, i) => s + i.precio, 0);
  const vistosSet = new Set(vistos);

  return (
    <motion.div
      className="space-y-5"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <button type="button" onClick={onVolver} className="mb-2 inline-flex items-center gap-2 rounded-full px-1 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-humo transition hover:text-vino focus-visible:outline-2 focus-visible:outline-rosa">
            <span aria-hidden="true">←</span> Volver a mis listas
          </button>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-arena text-vino"><IconoCarpeta /></span>
            <div>
              <h2 className="font-display text-3xl font-semibold text-vino">{coleccion.nombre}</h2>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-humo">
                {coleccion.items.length} pieza{coleccion.items.length === 1 ? "" : "s"} · Total ref. {dinero.format(total)}
              </p>
            </div>
          </div>
        </div>
        <button type="button" onClick={onEliminarColeccion} className="inline-flex items-center gap-2 rounded-full border border-transparent px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-humo transition hover:border-rosa/30 hover:bg-rosa/5 hover:text-rosa focus-visible:outline-2 focus-visible:outline-rosa">
          <IconoPapelera /> Eliminar lista
        </button>
      </div>

      {coleccion.items.length === 0 ? (
        <div className="border border-dashed border-vino/20 bg-white/60 p-8 text-center">
          <p className="font-display text-2xl text-vino">Esta lista está vacía</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-humo">
            Ve al catálogo y agrega piezas con el botón de carrito.
          </p>
          <Link href="/catalogo" className="boton-lleno mt-5 !px-5 !py-3 !text-xs">Explorar catálogo</Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coleccion.items.map((item, idx) => (
            <motion.article
              key={`${item.tipo}-${item.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
              className="flex flex-col overflow-hidden border border-vino/15 bg-crema/70 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <button
                type="button"
                className="relative aspect-[4/5] overflow-hidden bg-arena text-left"
                onClick={() => {
                  setDetalle(item);
                  onMarcarVisto(item);
                }}
                aria-label={`Ver detalle de ${item.nombre}`}
              >
                <FotoPollera src={item.imagenUrl} alt={`Foto de ${item.nombre}`} sizes="(min-width:1024px) 22vw, (min-width:640px) 40vw, 88vw" className="object-cover transition duration-500 hover:scale-[1.03]" />
                <span className="absolute left-3 top-3 rounded-full border border-crema/40 bg-vino/70 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-crema backdrop-blur">
                  {item.tipo === "alquiler" ? "Alquiler" : "Venta"}
                </span>
                {!vistosSet.has(claveItem(item)) ? (
                  <span className="absolute right-3 top-3 rounded-full bg-rosa px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-crema shadow">
                    Nueva
                  </span>
                ) : null}
              </button>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-xl font-semibold leading-tight text-vino">{item.nombre}</h3>
                <p className="mt-1 text-xs text-humo">Talla {item.talla} · {item.color}</p>
                <p className="mt-2 font-display text-xl font-semibold text-vino">
                  {item.tipo === "alquiler" ? "Desde " : ""}{dinero.format(item.precio)}
                  {item.tipo === "alquiler" ? <span className="ml-1 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-humo">sola</span> : null}
                </p>
                {item.tipo === "alquiler" ? <p className="mt-1 text-[10px] leading-relaxed text-humo">El precio puede variar según la fecha de uso.</p> : null}
                <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                  <button type="button" onClick={() => setDetalle(item)} className="text-[10px] font-bold uppercase tracking-[0.14em] text-vino underline decoration-vino/30 underline-offset-4 transition hover:text-rosa focus-visible:outline-2 focus-visible:outline-rosa">Ver detalle</button>
                  <button type="button" onClick={() => onEliminarItem(item.id, item.tipo)} className="rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-humo transition hover:bg-rosa/5 hover:text-rosa focus-visible:outline-2 focus-visible:outline-rosa">Quitar</button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      <AnimatePresence>{detalle ? <ModalDetalle item={detalle} onCerrar={() => setDetalle(null)} /> : null}</AnimatePresence>
    </motion.div>
  );
}
export default function MiCloset() {
  const { closet, actualizar } = useCloset();
  const { mostrarToast } = useToast();
  const reduce = useReducedMotion();
  const [nombreNueva, setNombreNueva] = useState("");
  const [errorNombre, setErrorNombre] = useState("");
  const [abiertaId, setAbiertaId] = useState<string | null>(null);
  const [renombrandoId, setRenombrandoId] = useState<string | null>(null);
  const [nombreRenombrar, setNombreRenombrar] = useState("");
  const [eliminarId, setEliminarId] = useState<string | null>(null);
  const [creando, setCreando] = useState(false);

  const colecciones = obtenerColecciones(closet);
  const abierta = useMemo(() => colecciones.find((c) => c.id === abiertaId) ?? null, [colecciones, abiertaId]);
  const coleccionEliminar = useMemo(() => colecciones.find((c) => c.id === eliminarId) ?? null, [colecciones, eliminarId]);
  const totalPiezas = colecciones.reduce((n, c) => n + c.items.length, 0);
  const nombresExistentes = new Set(colecciones.map((c) => c.nombre.trim().toLowerCase()));

  function crearConNombre(nombreCrudo: string) {
    const nombre = nombreCrudo.trim();
    if (!nombre) {
      setErrorNombre("Escribe un nombre para tu lista.");
      return;
    }
    if (nombresExistentes.has(nombre.toLowerCase())) {
      setErrorNombre("Ya tienes una lista con ese nombre.");
      return;
    }
    const resultado = crearColeccion(closet, nombre);
    if (!resultado.coleccionId) {
      setErrorNombre("No se pudo crear la lista. Intenta de nuevo.");
      return;
    }
    actualizar(() => resultado.closet);
    setNombreNueva("");
    setErrorNombre("");
    setCreando(false);
    mostrarToast(`Lista "${nombre}" creada.`, "exito");
  }

  function crear(e: React.FormEvent) {
    e.preventDefault();
    crearConNombre(nombreNueva);
  }

  function confirmarRenombrar() {
    if (!renombrandoId) return;
    const nombre = nombreRenombrar.trim();
    if (!nombre) {
      mostrarToast("El nombre no puede estar vacío.", "error");
      return;
    }
    actualizar((a) => renombrarColeccion(a, renombrandoId, nombre));
    mostrarToast("Lista renombrada.", "exito");
    setRenombrandoId(null);
    setNombreRenombrar("");
  }

  function confirmarEliminar() {
    if (!coleccionEliminar) return;
    const nombre = coleccionEliminar.nombre;
    actualizar((a) => eliminarColeccion(a, coleccionEliminar.id));
    if (abiertaId === coleccionEliminar.id) setAbiertaId(null);
    setEliminarId(null);
    mostrarToast(`Lista "${nombre}" eliminada.`, "info");
  }

  const fadeUp = reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

  return (
    <div className="space-y-6">
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="grid gap-5 border border-vino/12 bg-white/60 p-5 shadow-[0_18px_50px_-36px_rgba(74,20,30,0.45)] sm:p-6 lg:grid-cols-[1fr_auto] lg:items-end"
      >
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-rosa">Mis listas</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-vino sm:text-4xl">
            Organiza tus polleras por evento
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-humo">
            Guarda tus favoritas, crea una lista para cada ocasión y vuelve cuando quieras para cotizar o reservar.
          </p>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Resumen de tus polleras">
            <span className="inline-flex items-center rounded-full border border-oro/35 bg-crema/90 px-3 py-1.5 text-[11px] font-semibold text-vino shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              {colecciones.length} {colecciones.length === 1 ? "lista" : "listas"}
            </span>
            <span className="inline-flex items-center rounded-full border border-oro/45 bg-oro/12 px-3 py-1.5 text-[11px] font-semibold text-vino shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              {totalPiezas} {totalPiezas === 1 ? "pieza guardada" : "piezas guardadas"}
            </span>
          </div>
        </div>

        <form onSubmit={crear} className="w-full lg:w-[24rem]">
          <label htmlFor="nueva-lista" className="block text-[10px] font-bold uppercase tracking-[0.16em] text-vino">
            Crear una lista
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="nueva-lista"
              value={nombreNueva}
              onChange={(e) => {
                setNombreNueva(e.target.value);
                if (errorNombre) setErrorNombre("");
              }}
              maxLength={80}
              placeholder="Ej. Boda de María"
              className="h-12 min-w-0 flex-1 border border-vino/20 bg-white px-3.5 text-sm text-tinta outline-none transition placeholder:text-humo/60 focus:border-rosa focus:ring-2 focus:ring-rosa/15"
              aria-invalid={errorNombre ? true : undefined}
              aria-describedby={errorNombre ? "error-nueva-lista" : undefined}
            />
            <motion.button
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              type="submit"
              className="boton-lleno inline-flex shrink-0 items-center gap-2 !px-4 !py-0 !text-[11px]"
            >
              <IconoCarpetaMas /> Crear lista
            </motion.button>
          </div>
          {errorNombre ? (
            <p id="error-nueva-lista" role="status" className="mt-2 text-xs font-medium text-rosa">
              {errorNombre}
            </p>
          ) : (
            <p className="mt-2 text-[11px] leading-relaxed text-humo">También puedes elegir una sugerencia rápida.</p>
          )}
          <div className="mt-3 flex flex-wrap gap-2" aria-label="Sugerencias de listas">
            {SUGERENCIAS.map((sugerencia) => (
              <button
                key={sugerencia}
                type="button"
                onClick={() => crearConNombre(sugerencia)}
                className="chip-filtro chip-pollera !px-3 !py-2 !text-[11px]"
              >
                {sugerencia}
              </button>
            ))}
          </div>
        </form>
      </motion.div>

      <AnimatePresence mode="wait" initial={false}>
        {abierta ? (
          <motion.div
            key={`lista-${abierta.id}`}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <VistaColeccion
              coleccion={abierta}
              vistos={closet.vistos}
              onVolver={() => {
                actualizar((a) => marcarColeccionVista(a, abierta.id));
                setAbiertaId(null);
              }}
              onEliminarItem={(itemId, tipo) => {
                actualizar((a) => eliminarItemDeColeccion(a, abierta.id, itemId, tipo));
                mostrarToast("Pieza quitada de la lista.", "info");
              }}
              onEliminarColeccion={() => setEliminarId(abierta.id)}
              onMarcarVisto={(item) =>
                actualizar((a) => ({
                  ...a,
                  vistos: Array.from(new Set([...(a.vistos ?? []), `${item.tipo}:${item.id}`])),
                }))
              }
            />
          </motion.div>
        ) : colecciones.length === 0 ? (
          <motion.div
            key="vacio"
            {...fadeUp}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="border border-dashed border-vino/25 bg-white/45 p-10 text-center"
          >
            <div className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-arena text-vino">
              <IconoCarpeta className="size-8" />
            </div>
            <p className="font-display text-3xl text-vino">Crea tu primera lista</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-humo">
              Empieza con una lista para tu evento y agrega polleras desde el catálogo con el botón de carrito.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Link href="/catalogo" className="boton-lleno !px-5 !py-3 !text-xs">Explorar catálogo</Link>
              <button
                type="button"
                onClick={() => crearConNombre("Mi evento")}
                className="boton-contorno !px-5 !py-3 !text-xs"
              >
                Crear lista rápida
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.05 } } }}
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {colecciones.map((col) => {
              const foto = portada(col);
              const nuevas = contarNoVistosDeColeccion(closet, col.id);
              return (
                <motion.article
                  key={col.id}
                  variants={reduce ? undefined : { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  whileHover={reduce ? undefined : { y: -5 }}
                  className="group flex flex-col overflow-hidden border border-vino/15 bg-white/70 text-left shadow-[0_10px_30px_-24px_rgba(74,20,30,0.55)] transition duration-300 hover:border-vino/30 hover:shadow-[0_24px_50px_-28px_rgba(74,20,30,0.45)]"
                >
                  <button
                    type="button"
                    onClick={() => setAbiertaId(col.id)}
                    className="relative aspect-[4/3] overflow-hidden bg-arena text-left focus-visible:outline-2 focus-visible:outline-rosa"
                    aria-label={`Abrir lista ${col.nombre}`}
                  >
                    {foto ? (
                      <FotoPollera src={foto} alt={`Portada de ${col.nombre}`} sizes="(min-width:1280px) 22vw, (min-width:640px) 45vw, 92vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]" />
                    ) : (
                      <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(201,168,74,0.18),transparent_45%),linear-gradient(180deg,#fffaf5,#f3e8dc)] text-vino/35">
                        <IconoCarpeta className="size-14" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-vino/72 via-vino/10 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="font-display text-2xl font-semibold leading-tight text-crema">{col.nombre}</p>
                      <p className="mt-1 text-[11px] text-crema/85">{resumenColeccionCard(col)}</p>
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
                  </button>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-humo">
                        {col.items.length} {col.items.length === 1 ? "pieza" : "piezas"}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setRenombrandoId(col.id);
                            setNombreRenombrar(col.nombre);
                          }}
                          className="grid size-9 place-items-center rounded-full border border-vino/10 text-vino/70 transition hover:border-vino/25 hover:bg-white hover:text-vino focus-visible:outline-2 focus-visible:outline-rosa"
                          aria-label={`Renombrar lista ${col.nombre}`}
                          title="Renombrar"
                        >
                          <IconoLapiz />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEliminarId(col.id)}
                          className="grid size-9 place-items-center rounded-full border border-vino/10 text-vino/70 transition hover:border-rosa/30 hover:bg-rosa/5 hover:text-rosa focus-visible:outline-2 focus-visible:outline-rosa"
                          aria-label={`Eliminar lista ${col.nombre}`}
                          title="Eliminar"
                        >
                          <IconoPapelera />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setAbiertaId(col.id)}
                      className="boton-contorno mt-4 !w-full !px-4 !py-2.5 !text-[11px]"
                    >
                      Abrir lista
                    </button>
                  </div>
                </motion.article>
              );
            })}

            <motion.button
              type="button"
              variants={reduce ? undefined : { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              whileHover={reduce ? undefined : { y: -4 }}
              onClick={() => {
                setCreando(true);
                setNombreNueva("");
                setErrorNombre("");
              }}
              className="flex min-h-[16rem] flex-col items-center justify-center gap-3 border border-dashed border-vino/25 bg-white/35 p-6 text-vino transition hover:border-oro/70 hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-rosa"
            >
              <span className="grid size-14 place-items-center rounded-full bg-arena text-vino">
                <IconoCarpetaMas />
              </span>
              <span className="font-display text-2xl font-semibold">+ Nueva lista</span>
              <span className="max-w-[14rem] text-center text-sm leading-relaxed text-humo">Crea otra lista para un evento distinto.</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <Modal
        abierto={creando}
        titulo="Nueva lista"
        onCerrar={() => setCreando(false)}
        maxWidth="max-w-md"
        decorado
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            crearConNombre(nombreNueva);
          }}
          className="space-y-4"
        >
          <p className="text-sm leading-relaxed text-humo">Dale un nombre fácil de reconocer para tu evento.</p>
          <div>
            <label htmlFor="nombre-lista-modal" className="block text-[10px] font-bold uppercase tracking-[0.16em] text-vino">Nombre de la lista</label>
            <input
              id="nombre-lista-modal"
              value={nombreNueva}
              onChange={(e) => {
                setNombreNueva(e.target.value);
                if (errorNombre) setErrorNombre("");
              }}
              maxLength={80}
              autoFocus
              placeholder="Ej. Fiestas Patrias"
              className="mt-2 h-12 w-full border border-vino/20 bg-white px-3.5 text-sm text-tinta outline-none focus:border-rosa focus:ring-2 focus:ring-rosa/15"
            />
            {errorNombre ? <p className="mt-2 text-xs font-medium text-rosa">{errorNombre}</p> : null}
          </div>
          <div className="flex flex-wrap gap-2">
            {SUGERENCIAS.map((s) => (
              <button key={s} type="button" onClick={() => setNombreNueva(s)} className="chip-filtro chip-pollera !px-3 !py-1.5 !text-[11px]">
                {s}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <button type="submit" className="boton-lleno !px-5 !py-3 !text-xs">Crear lista</button>
            <button type="button" onClick={() => setCreando(false)} className="boton-contorno !px-5 !py-3 !text-xs">Cancelar</button>
          </div>
        </form>
      </Modal>

      <Modal
        abierto={renombrandoId !== null}
        titulo="Renombrar lista"
        onCerrar={() => setRenombrandoId(null)}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <label htmlFor="renombrar-lista" className="block text-[10px] font-bold uppercase tracking-[0.16em] text-vino">Nuevo nombre</label>
          <input
            id="renombrar-lista"
            value={nombreRenombrar}
            onChange={(e) => setNombreRenombrar(e.target.value)}
            maxLength={80}
            className="h-12 w-full border border-vino/20 bg-white px-3.5 text-sm text-tinta outline-none focus:border-rosa focus:ring-2 focus:ring-rosa/15"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                confirmarRenombrar();
              }
            }}
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={confirmarRenombrar} className="boton-lleno !px-5 !py-3 !text-xs">Guardar</button>
            <button type="button" onClick={() => setRenombrandoId(null)} className="boton-contorno !px-5 !py-3 !text-xs">Cancelar</button>
          </div>
        </div>
      </Modal>

      <Modal
        abierto={coleccionEliminar !== null}
        titulo="Eliminar lista"
        onCerrar={() => setEliminarId(null)}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-humo">
            ¿Quieres eliminar <span className="font-semibold text-vino">{coleccionEliminar?.nombre}</span>? Se quitarán sus piezas de esta lista. Esta acción no se puede deshacer.
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={confirmarEliminar} className="inline-flex items-center justify-center rounded-full bg-rosa px-5 py-3 text-xs font-bold text-white transition hover:bg-vino focus-visible:outline-2 focus-visible:outline-rosa">
              Eliminar lista
            </button>
            <button type="button" onClick={() => setEliminarId(null)} className="boton-contorno !px-5 !py-3 !text-xs">Cancelar</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

