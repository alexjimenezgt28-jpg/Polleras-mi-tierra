"use client";

import { useId, useState, type ReactNode } from "react";
import { resenaDe } from "@/lib/resenas";

type ArticuloFicha = {
  nombre: string;
  descripcion: string;
  estilo: string;
  talla: string;
  color: string;
  tecnica?: string;
  categoria?: string;
};

export default function FichaArticulo({
  articulo,
  tipo,
  extras,
}: {
  articulo: ArticuloFicha;
  tipo: "alquiler" | "venta";
  extras?: ReactNode;
}) {
  const [pestana, setPestana] = useState<"ficha" | "resena">("ficha");
  const id = useId();
  const resena = resenaDe(articulo);
  const idFicha = `${id}-ficha`;
  const idResena = `${id}-resena`;
  const botonFicha = `${id}-boton-ficha`;
  const botonResena = `${id}-boton-resena`;

  return (
    <div className="mt-6 overflow-hidden border border-vino/20 bg-white/80">
      <div
        className="flex border-b border-vino/15"
        role="tablist"
        aria-label={`Contenido de ${articulo.nombre}`}
      >
        <button
          id={botonFicha}
          type="button"
          role="tab"
          aria-selected={pestana === "ficha"}
          aria-controls={idFicha}
          onClick={() => setPestana("ficha")}
          className={`flex-1 px-5 py-4 text-sm font-bold uppercase tracking-[0.12em] transition sm:text-base ${
            pestana === "ficha"
              ? "bg-vino text-white"
              : "bg-amber-50/70 text-gray-800 hover:bg-amber-100 hover:text-vino"
          }`}
        >
          Detalles
        </button>
        <button
          id={botonResena}
          type="button"
          role="tab"
          aria-selected={pestana === "resena"}
          aria-controls={idResena}
          onClick={() => setPestana("resena")}
          className={`flex-1 px-5 py-4 text-sm font-bold uppercase tracking-[0.12em] transition sm:text-base ${
            pestana === "resena"
              ? "bg-vino text-white"
              : "bg-amber-50/70 text-gray-800 hover:bg-amber-100 hover:text-vino"
          }`}
        >
          Historia
        </button>
      </div>

      {pestana === "ficha" ? (
        <div
          id={idFicha}
          role="tabpanel"
          aria-labelledby={botonFicha}
          tabIndex={0}
          className="p-6 sm:p-8"
        >
          <section>
            <h3 className="font-display text-2xl font-semibold text-vino">Descripción</h3>
            <p className="mt-3 text-lg leading-loose text-gray-800">{articulo.descripcion}</p>
          </section>

          <div className="my-7 border-t border-vino/15" aria-hidden="true" />

          <section>
            <h3 className="font-display text-2xl font-semibold text-vino">Detalles de la pieza</h3>
            <dl className="mt-4 grid gap-3 text-base sm:grid-cols-2">
              <div className="rounded-lg border border-vino/15 bg-white px-4 py-4">
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-gray-600">Talla</dt>
                <dd className="mt-1 text-lg font-semibold text-gray-900">{articulo.talla}</dd>
              </div>
              <div className="rounded-lg border border-vino/15 bg-white px-4 py-4">
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-gray-600">Color</dt>
                <dd className="mt-1 text-lg font-semibold text-gray-900">{articulo.color}</dd>
              </div>
              {tipo === "alquiler" && articulo.tecnica ? (
                <div className="rounded-lg border border-vino/15 bg-white px-4 py-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-gray-600">Técnica</dt>
                  <dd className="mt-1 text-lg font-semibold text-gray-900">{articulo.tecnica}</dd>
                </div>
              ) : null}
              {tipo === "venta" && articulo.categoria ? (
                <div className="rounded-lg border border-vino/15 bg-white px-4 py-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-gray-600">Categoría</dt>
                  <dd className="mt-1 text-lg font-semibold text-gray-900">{articulo.categoria}</dd>
                </div>
              ) : null}
              <div className="rounded-lg border border-vino/15 bg-white px-4 py-4">
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-gray-600">Estilo regional</dt>
                <dd className="mt-1 text-lg font-semibold text-gray-900">{articulo.estilo}</dd>
              </div>
            </dl>
          </section>

          <div className="my-7 border-t border-vino/15" aria-hidden="true" />

          <section>
            <h3 className="font-display text-2xl font-semibold text-vino">Cuidados</h3>
            <ul className="mt-4 space-y-4 text-lg leading-loose text-gray-800">
              <li className="flex gap-3">
                <span className="mt-3 size-1.5 shrink-0 rounded-full bg-oro" aria-hidden="true" />
                Cada pieza se revisa y se plancha antes de la entrega.
              </li>
              <li className="flex gap-3">
                <span className="mt-3 size-1.5 shrink-0 rounded-full bg-oro" aria-hidden="true" />
                Se entrega con indicaciones de cuidado para conservar bordados y encajes.
              </li>
              <li className="flex gap-3">
                <span className="mt-3 size-1.5 shrink-0 rounded-full bg-oro" aria-hidden="true" />
                Evita perfumes directos y guarda la pollera en un lugar seco.
              </li>
            </ul>
          </section>
        </div>
      ) : (
        <div
          id={idResena}
          role="tabpanel"
          aria-labelledby={botonResena}
          tabIndex={0}
          className="bg-[radial-gradient(circle_at_top_right,rgba(245,222,206,0.6),transparent_55%)]"
        >
          <div className="relative overflow-hidden bg-vino px-6 py-7 text-white sm:px-8">
            <span
              className="pointer-events-none absolute -right-8 -top-10 size-32 rounded-full border border-oro/35"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -bottom-16 right-10 size-40 rounded-full border border-white/10"
              aria-hidden="true"
            />
            <p className="relative text-xs font-bold uppercase tracking-[0.18em] text-amber-50">
              Historia
            </p>
            <h4 className="relative mt-2 font-display text-3xl font-semibold leading-tight text-white">
              {resena.titulo}
            </h4>
            <p className="relative mt-3 max-w-xl text-lg leading-loose text-amber-50">
              {resena.entradilla}
            </p>
          </div>

          <div className="space-y-5 p-6 sm:p-8">
            {resena.parrafos.map((parrafo) => (
              <p key={parrafo} className="text-lg leading-loose text-gray-800">
                {parrafo}
              </p>
            ))}

            <div className="my-7 border-t border-vino/15" aria-hidden="true" />

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="border border-oro/40 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-rose-800">
                  Contexto
                </p>
                <p className="mt-2 text-base leading-relaxed text-gray-800">{resena.contexto}</p>
              </div>
              <div className="border border-oro/40 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-rose-800">
                  Del oficio
                </p>
                <p className="mt-2 text-base leading-relaxed text-gray-800">{resena.oficio}</p>
              </div>
            </div>

            <p className="border-t border-vino/15 pt-5 text-base italic leading-relaxed text-gray-700">
              {resena.nota}
            </p>
          </div>
        </div>
      )}

      {extras ? (
        <div className="border-t border-vino/10 p-4">{extras}</div>
      ) : null}
    </div>
  );
}
