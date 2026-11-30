"use client";

import { useMemo, useState } from "react";
import { ESTILOS, TECNICAS, coloresDe, type ArticuloCatalogo } from "@/lib/catalogo";

export type ModoCatalogo = "alquiler" | "venta";

export type Filtros = {
  color: string;
  tecnica: string;
  talla: string;
  estilo: string;
  categoria: string;
};

export const filtrosVacios: Filtros = {
  color: "",
  tecnica: "",
  talla: "",
  estilo: "",
  categoria: "",
};

function GrupoFiltro({
  etiqueta,
  opciones,
  valor,
  onCambiar,
}: {
  etiqueta: string;
  opciones: string[];
  valor: string;
  onCambiar: (valor: string) => void;
}) {
  if (opciones.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-2 border-t border-vino/10 pt-4 first:border-t-0 first:pt-0 sm:flex-row sm:items-start">
      <span className="w-24 shrink-0 pt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
        {etiqueta}
      </span>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => onCambiar("")}
          className="chip-filtro chip-filtro-todos"
          aria-pressed={valor === ""}
        >
          Todos
        </button>
        {opciones.map((opcion) => (
          <button
            key={opcion}
            type="button"
            onClick={() => onCambiar(valor === opcion ? "" : opcion)}
            className="chip-filtro"
            aria-pressed={valor === opcion}
          >
            {opcion}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function FiltrosCatalogo({
  articulos,
  onBuscar,
  modo,
}: {
  articulos: ArticuloCatalogo[];
  onBuscar: (filtros: Filtros) => void;
  modo: ModoCatalogo;
}) {
  const [filtros, setFiltros] = useState<Filtros>(filtrosVacios);

  const colores = useMemo(
    () =>
      Array.from(new Set(articulos.flatMap((articulo) => coloresDe(articulo.color)))).sort((a, b) =>
        a.localeCompare(b, "es"),
      ),
    [articulos],
  );

  const tallas = useMemo(
    () =>
      Array.from(new Set(articulos.map((articulo) => articulo.talla))).sort((a, b) =>
        a.localeCompare(b, "es", { numeric: true }),
      ),
    [articulos],
  );

  const estilos = useMemo(
    () => ESTILOS.filter((opcion) => articulos.some((articulo) => articulo.estilo === opcion)),
    [articulos],
  );

  const tecnicas = useMemo(
    () =>
      modo === "alquiler"
        ? TECNICAS.filter((opcion) => articulos.some((articulo) => articulo.tecnica === opcion))
        : [],
    [articulos, modo],
  );

  const categorias = useMemo(
    () =>
      modo === "venta"
        ? Array.from(
            new Set(
              articulos
                .map((articulo) => articulo.categoria)
                .filter((categoria): categoria is string => Boolean(categoria)),
            ),
          ).sort((a, b) => a.localeCompare(b, "es"))
        : [],
    [articulos, modo],
  );

  const hayFiltros = Object.values(filtros).some((valor) => valor !== "");
  const activos = Object.values(filtros).filter((valor) => valor !== "").length;

  function actualizar(clave: keyof Filtros, valor: string) {
    const siguientes = { ...filtros, [clave]: valor };
    setFiltros(siguientes);
    onBuscar(siguientes);
  }

  function limpiar() {
    setFiltros(filtrosVacios);
    onBuscar(filtrosVacios);
  }

  return (
    <details className="group mb-8 border-y border-vino/15 py-5">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="etiqueta-seccion block">Filtrar la colección</span>
          <span className="mt-2 block max-w-xl text-sm leading-relaxed text-humo">
            Toca el botón para abrir color, talla, estilo regional y{" "}
            {modo === "alquiler" ? "técnica" : "categoría"}. Los cambios se aplican al instante.
          </span>
        </span>
        <span className="flex items-center gap-3">
          {hayFiltros ? (
            <span className="bg-vino px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-crema">
              {activos} {activos === 1 ? "activo" : "activos"}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-2 border border-vino/30 bg-white/35 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-vino transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-vino group-hover:bg-vino group-hover:text-crema group-hover:shadow-[0_16px_30px_-20px_oklch(0.31_0.115_15_/_0.8)] group-open:border-vino group-open:bg-vino group-open:text-crema">
            <span className="group-open:hidden">Mostrar filtros</span>
            <span className="hidden group-open:inline">Ocultar filtros</span>
            <span className="text-base leading-none transition group-hover:rotate-90 group-open:rotate-45">+</span>
          </span>
        </span>
      </summary>

      <div className="mt-6 grid gap-4">
        <GrupoFiltro
          etiqueta="Color"
          opciones={colores}
          valor={filtros.color}
          onCambiar={(valor) => actualizar("color", valor)}
        />
        <GrupoFiltro
          etiqueta="Talla"
          opciones={tallas}
          valor={filtros.talla}
          onCambiar={(valor) => actualizar("talla", valor)}
        />
        <GrupoFiltro
          etiqueta="Estilo"
          opciones={estilos}
          valor={filtros.estilo}
          onCambiar={(valor) => actualizar("estilo", valor)}
        />
        {modo === "alquiler" ? (
          <GrupoFiltro
            etiqueta="Técnica"
            opciones={tecnicas}
            valor={filtros.tecnica}
            onCambiar={(valor) => actualizar("tecnica", valor)}
          />
        ) : (
          <GrupoFiltro
            etiqueta="Categoría"
            opciones={categorias}
            valor={filtros.categoria}
            onCambiar={(valor) => actualizar("categoria", valor)}
          />
        )}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-vino/10 pt-4">
          <p className="text-[11px] leading-relaxed text-humo">
            Los filtros se combinan entre sí. Vuelve a tocar las opciones para quitarlas.
          </p>
          {hayFiltros ? (
            <button
              type="button"
              onClick={limpiar}
              className="border-b border-vino/40 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-vino transition hover:border-rosa hover:text-rosa"
            >
              Limpiar filtros
            </button>
          ) : null}
        </div>
      </div>
    </details>
  );
}
