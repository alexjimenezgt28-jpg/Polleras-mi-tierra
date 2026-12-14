"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useCloset } from "@/components/useCloset";
import {
  agregarItemAColeccion,
  crearColeccion,
  eliminarItemDeColeccion,
  obtenerColecciones,
  type ItemColeccion,
} from "@/lib/favoritos";

function IconoCarpeta({ abierta = false }: { abierta?: boolean }) {
  return abierta ? (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5l-1.2 8.1a1.5 1.5 0 0 1-1.5 1.4H5.7a1.5 1.5 0 0 1-1.5-1.3L3 7.5Z" />
      <path d="M3 7.5 4.2 16" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-10Z" />
    </svg>
  );
}

function IconoMas() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function IconoCheck() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ModalSeleccionColeccion({
  item,
  abierto,
  onCerrar,
}: {
  item: ItemColeccion;
  abierto: boolean;
  onCerrar: () => void;
}) {
  const { closet, actualizar } = useCloset();
  const [nombreNueva, setNombreNueva] = useState("");
  const [mensaje, setMensaje] = useState("");
  // Guarda la colección recién usada para mostrar un check verde efímero
  // antes de cerrar: confirma la acción sin que la clienta tenga que adivinar.
  const [guardadoEnId, setGuardadoEnId] = useState("");

  const colecciones = obtenerColecciones(closet);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCerrar();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [abierto, onCerrar]);

  useEffect(() => {
    if (!mensaje) return;
    const t = window.setTimeout(() => setMensaje(""), 1600);
    return () => window.clearTimeout(t);
  }, [mensaje]);

  if (!abierto) return null;

  function guardarEn(coleccionId: string, nombre: string) {
    actualizar((actual) => agregarItemAColeccion(actual, coleccionId, item));
    setGuardadoEnId(coleccionId);
    setMensaje(`Guardada en "${nombre}"`);
    window.setTimeout(() => {
      onCerrar();
      setMensaje("");
      setGuardadoEnId("");
    }, 1200);
  }

  function quitarDe(coleccionId: string, nombre: string) {
    actualizar((actual) => eliminarItemDeColeccion(actual, coleccionId, item.id, item.tipo));
    setMensaje(`Quitada de "${nombre}"`);
  }

  function crearYGuardar(e: React.FormEvent) {
    e.preventDefault();
    const nombre = nombreNueva.trim();
    if (!nombre) return;
    let nombreCreado = nombre;
    let idCreado = "";
    actualizar((actual) => {
      const res = crearColeccion(actual, nombre);
      if (!res.coleccionId) return actual;
      idCreado = res.coleccionId;
      const col = res.closet.colecciones.find((c) => c.id === res.coleccionId);
      if (col) nombreCreado = col.nombre;
      return agregarItemAColeccion(res.closet, res.coleccionId, item);
    });
    setNombreNueva("");
    if (idCreado !== "") setGuardadoEnId(idCreado);
    setMensaje(`Guardada en "${nombreCreado}"`);
    window.setTimeout(() => {
      onCerrar();
      setMensaje("");
      setGuardadoEnId("");
    }, 1200);
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-vino/40 p-4 backdrop-blur-[2px] sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Guardar en colección"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCerrar();
      }}
    >
      <div className="w-full max-w-md origin-bottom rounded-2xl border border-vino/15 bg-crema p-5 shadow-2xl animate-[fadeUp_.18s_ease-out] sm:origin-center">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-rosa">Mis polleras</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-vino">Guardar en una lista</h2>
            <p className="mt-1 text-sm text-gray-700 line-clamp-1">{item.nombre}</p>
          </div>
          <button
            type="button"
            onClick={onCerrar}
            className="rounded-full border border-vino/15 px-3 py-1.5 text-xs font-semibold text-vino hover:bg-white"
            aria-label="Cerrar"
          >
            Cerrar
          </button>
        </div>

        <div className="mt-4 max-h-56 space-y-2 overflow-y-auto pr-1">
          {colecciones.length === 0 ? (
            <p className="rounded-lg border border-dashed border-vino/20 bg-white p-4 text-base leading-relaxed text-gray-700">
              Aún no tienes colecciones. Crea la primera abajo.
            </p>
          ) : (
            colecciones.map((col) => {
              const yaEsta = col.items.some((i) => i.tipo === item.tipo && i.id === item.id);
              const guardado = guardadoEnId === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => (yaEsta ? quitarDe(col.id, col.nombre) : guardarEn(col.id, col.nombre))}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${
                    guardado
                      ? "border-emerald-500/60 bg-emerald-50"
                      : "border-vino/10 bg-white/70 hover:border-oro/70 hover:bg-white"
                  }`}
                >
                  <motion.span
                    animate={guardado ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                    transition={{ duration: 0.35 }}
                    className={`grid size-9 place-items-center rounded-lg ${
                      guardado ? "bg-emerald-600 text-white" : "bg-arena text-vino"
                    }`}
                  >
                    {guardado ? <IconoCheck /> : <IconoCarpeta abierta={yaEsta} />}
                  </motion.span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-base font-semibold text-gray-900">{col.nombre}</span>
                    <span className="block text-xs text-gray-600">
                      {col.items.length} pieza{col.items.length === 1 ? "" : "s"}
                      {yaEsta ? " · guardada aquí" : ""}
                    </span>
                  </span>
                  <span className={`text-xs font-bold uppercase tracking-[0.1em] ${guardado ? "text-emerald-700" : yaEsta ? "text-gray-600" : "text-rose-800"}`}>
                    {guardado ? "¡Guardado!" : yaEsta ? "Quitar" : "Guardar"}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <form onSubmit={crearYGuardar} className="mt-4 border-t border-vino/10 pt-4">
          <label htmlFor="nueva-coleccion" className="block text-xs font-bold uppercase tracking-[0.14em] text-vino">
            Crear nueva colección
          </label>
          <div className="mt-1.5 flex gap-2">
            <input
              id="nueva-coleccion"
              value={nombreNueva}
              onChange={(e) => setNombreNueva(e.target.value)}
              maxLength={80}
              placeholder="Ej. Gala Típica, Polleras UTP..."
              className="h-11 min-w-0 flex-1 border border-vino/20 bg-white px-3 text-base text-gray-900 outline-none focus:border-rosa focus:ring-2 focus:ring-rosa/15"
            />
            <button type="submit" className="boton-lleno inline-flex items-center gap-2 !px-4 !py-2 !text-[11px]">
              <IconoMas />
              Crear
            </button>
          </div>
        </form>

        {mensaje ? (
          <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-center text-xs font-semibold text-emerald-800" role="status">
            {mensaje}
          </p>
        ) : null}
      </div>
    </div>
  );
}
