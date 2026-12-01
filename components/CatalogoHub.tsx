"use client";

import { useState } from "react";
import Catalogo from "@/components/Catalogo";
import CatalogoVentas from "@/components/CatalogoVentas";
import type { Pollera } from "@/lib/catalogo";
import type { PrendaVenta } from "@/lib/ventas";

type Modulo = "alquiler" | "ventas";

export default function CatalogoHub({
  polleras,
  origen,
  fechaMinima,
  prendas,
  telefono,
  moduloInicial = "alquiler",
}: {
  polleras: Pollera[];
  origen: "real" | "ejemplo";
  fechaMinima: string;
  prendas: PrendaVenta[];
  telefono: string;
  moduloInicial?: Modulo;
}) {
  const [modulo, setModulo] = useState<Modulo>(moduloInicial);

  const opciones: Array<{
    id: Modulo;
    titulo: string;
    detalle: string;
    cantidad: number;
    unidad: string;
  }> = [
    {
      id: "alquiler",
      titulo: "Alquiler",
      detalle: "Elige tu fecha, revisa disponibilidad y solicita con depósito.",
      cantidad: polleras.length,
      unidad: "polleras",
    },
    {
      id: "ventas",
      titulo: "Ventas",
      detalle: "Camisas, faldas, enaguas, rebozos, vestidos y polleras para comprar.",
      cantidad: prendas.length,
      unidad: "prendas",
    },
  ];

  return (
    <section aria-label="Catálogo de alquiler y ventas">
      <div className="mb-8 grid gap-3 border-y border-vino/15 py-4 sm:grid-cols-2">
        {opciones.map((opcion) => {
          const activo = modulo === opcion.id;

          return (
            <button
              key={opcion.id}
              type="button"
              onClick={() => setModulo(opcion.id)}
              aria-pressed={activo}
              className={`boton-foto group flex items-center justify-between gap-4 border px-5 py-4 text-left transition duration-300 ${
                opcion.id === "alquiler" ? "boton-foto-gala" : "boton-foto-azul"
              } ${
                activo
                  ? "border-oro ring-1 ring-oro/60 shadow-[0_20px_38px_-28px_oklch(0.31_0.115_15_/_0.8)]"
                  : "border-vino/25 hover:-translate-y-0.5 hover:border-oro/70"
              }`}
            >
              <span>
                <span className="block font-display text-2xl font-semibold tracking-tight">
                  {opcion.titulo}
                </span>
                <span
                  className={`mt-1 block max-w-sm text-xs leading-relaxed ${
                    activo ? "text-crema/85" : "text-crema/70"
                  }`}
                >
                  {opcion.detalle}
                </span>
              </span>
              <span
                className="shrink-0 text-right text-[9px] font-bold uppercase tracking-[0.16em] text-oro opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {opcion.cantidad}
                <span className="mt-1 block font-normal tracking-[0.1em] opacity-70">
                  {opcion.unidad}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {modulo === "alquiler" ? (
        <Catalogo polleras={polleras} origen={origen} fechaMinima={fechaMinima} />
      ) : (
        <CatalogoVentas prendas={prendas} telefono={telefono} />
      )}
    </section>
  );
}
