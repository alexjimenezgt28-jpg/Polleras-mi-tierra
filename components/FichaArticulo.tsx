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
    <div className="mt-4 overflow-hidden border border-vino/15 bg-crema/80">
      <div
        className="flex border-b border-vino/10"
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
          className={`flex-1 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] transition ${
            pestana === "ficha"
              ? "bg-vino text-crema"
              : "text-humo hover:bg-white/60 hover:text-vino"
          }`}
        >
          Ficha
        </button>
        <button
          id={botonResena}
          type="button"
          role="tab"
          aria-selected={pestana === "resena"}
          aria-controls={idResena}
          onClick={() => setPestana("resena")}
          className={`flex-1 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] transition ${
            pestana === "resena"
              ? "bg-vino text-crema"
              : "text-humo hover:bg-white/60 hover:text-vino"
          }`}
        >
          Reseña histórica
        </button>
      </div>

      {pestana === "ficha" ? (
        <div
          id={idFicha}
          role="tabpanel"
          aria-labelledby={botonFicha}
          tabIndex={0}
          className="space-y-2 p-4 text-sm leading-relaxed text-tinta/80"
        >
          <p>
            <strong className="text-vino">Descripción:</strong> {articulo.descripcion}
          </p>
          {tipo === "alquiler" && articulo.tecnica ? (
            <p>
              <strong className="text-vino">Técnica:</strong> {articulo.tecnica}
            </p>
          ) : null}
          {tipo === "venta" && articulo.categoria ? (
            <p>
              <strong className="text-vino">Categoría:</strong> {articulo.categoria}
            </p>
          ) : null}
          <p>
            <strong className="text-vino">Estilo regional:</strong> {articulo.estilo}
          </p>
          <p className="border-t border-vino/10 pt-2 text-xs text-humo">
            Talla {articulo.talla} · {articulo.color}. Cada pieza se revisa y se entrega con
            indicaciones de cuidado.
          </p>
        </div>
      ) : (
        <div
          id={idResena}
          role="tabpanel"
          aria-labelledby={botonResena}
          tabIndex={0}
          className="bg-[radial-gradient(circle_at_top_right,rgba(245,222,206,0.6),transparent_55%)]"
        >
          <div className="relative overflow-hidden bg-vino px-4 py-5 text-crema">
            <span
              className="pointer-events-none absolute -right-8 -top-10 size-32 rounded-full border border-oro/35"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -bottom-16 right-10 size-40 rounded-full border border-crema/10"
              aria-hidden="true"
            />
            <p className="relative text-[9px] font-bold uppercase tracking-[0.22em] text-oro">
              Reseña histórica
            </p>
            <h4 className="relative mt-2 font-display text-2xl font-semibold text-crema">
              {resena.titulo}
            </h4>
            <p className="relative mt-2 max-w-xl text-xs leading-relaxed text-crema/70">
              {resena.entradilla}
            </p>
          </div>

          <div className="space-y-3 p-4">
            {resena.parrafos.map((parrafo) => (
              <p key={parrafo} className="text-sm leading-relaxed text-tinta/80">
                {parrafo}
              </p>
            ))}

            <div className="grid gap-2 sm:grid-cols-2">
              <div className="border border-oro/35 bg-white/60 p-3">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-rosa">
                  Contexto
                </p>
                <p className="mt-1 text-xs leading-relaxed text-tinta/75">{resena.contexto}</p>
              </div>
              <div className="border border-oro/35 bg-white/60 p-3">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-rosa">
                  Del oficio
                </p>
                <p className="mt-1 text-xs leading-relaxed text-tinta/75">{resena.oficio}</p>
              </div>
            </div>

            <p className="border-t border-vino/10 pt-3 text-[10px] italic leading-relaxed text-humo">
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
