"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { FacetasCatalogo, OpcionFaceta } from "@/lib/catalogo-filtros";
import {
  ETIQUETAS_FILTRO,
  contarFiltros,
  tieneFiltros,
  type ClaveFiltro,
  type Filtros,
  type ModoCatalogo,
  type OrdenCatalogo,
} from "@/lib/filtros";

type SeccionId = "orden" | "color" | "talla" | "estilo" | "extra" | "precio";

type FilterDrawerProps = {
  abierto: boolean;
  onCerrar: () => void;
  filtros: Filtros;
  facetas: FacetasCatalogo;
  modo: ModoCatalogo;
  total: number;
  onAlternar: (clave: ClaveFiltro, valor: string) => void;
  onCambiarOrden: (orden: OrdenCatalogo) => void;
  onCambiarPrecio: (minimo: number, maximo: number) => void;
  onLimpiar: () => void;
};

const formatoPrecio = new Intl.NumberFormat("es-PA", {
  style: "currency",
  currency: "PAB",
  maximumFractionDigits: 0,
});

const MUESTRAS_COLOR: Record<string, string> = {
  Rojo: "#b91c1c",
  Blanco: "#ffffff",
  Azul: "#2563eb",
  Crema: "#f5f0e6",
  Dorado: "#d4a017",
  Marfil: "#f3e8d5",
  Verde: "#15803d",
  Rosado: "#db2777",
  Amarillo: "#facc15",
  Morado: "#7e22ce",
  Perla: "#e5e7eb",
  Multicolor:
    "conic-gradient(from 0deg, #ef4444, #f59e0b, #22c55e, #3b82f6, #a855f7, #ef4444)",
};

function muestraColor(color: string): string {
  return MUESTRAS_COLOR[color] ?? "#d1d5db";
}

/**
 * Acordeón nativo con transición de altura. `inert` desactiva el contenido
 * colapsado para que el teclado no se detenga en opciones invisibles.
 */
function SeccionAcordeon({
  titulo,
  detalle,
  abierta,
  activa,
  onAlternar,
  children,
}: {
  titulo: string;
  detalle?: string;
  abierta: boolean;
  activa: boolean;
  onAlternar: () => void;
  children: ReactNode;
}) {
  const idContenido = useId();

  return (
    <div className="border-b border-vino/10">
      <button
        type="button"
        onClick={onAlternar}
        aria-expanded={abierta}
        aria-controls={idContenido}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="flex min-w-0 items-baseline gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-vino">
            {titulo}
          </span>
          {activa ? (
            <span className="size-1.5 shrink-0 rounded-full bg-rosa" aria-hidden="true" />
          ) : null}
          {detalle ? (
            <span className="truncate text-[10px] font-medium text-humo">{detalle}</span>
          ) : null}
        </span>
        <svg
          viewBox="0 0 24 24"
          className={`size-4 shrink-0 text-vino transition-transform duration-300 motion-reduce:transition-none ${
            abierta ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        id={idContenido}
        inert={!abierta}
        className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${
          abierta ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      aria-hidden="true"
    >
      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Checkbox de marca: cuadrado sobrio, marca en vino y contador a la derecha.
 * El contador viene del servidor y refleja cuántas piezas quedarían con esa
 * opción, no el total del catálogo.
 */
function OpcionCheck({
  etiqueta,
  cantidad,
  seleccionada,
  onCambiar,
  muestra,
}: {
  etiqueta: string;
  cantidad: number;
  seleccionada: boolean;
  onCambiar: () => void;
  muestra?: string;
}) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 py-2.5 text-sm">
      <input
        type="checkbox"
        checked={seleccionada}
        onChange={onCambiar}
        className="sr-only"
      />
      <span
        className={`grid size-[18px] shrink-0 place-items-center border transition ${
          seleccionada
            ? "border-vino bg-vino text-crema"
            : "border-vino/25 bg-white text-transparent group-hover:border-vino/60"
        }`}
        aria-hidden="true"
      >
        <CheckIcon />
      </span>
      <span
        className={`min-w-0 flex-1 truncate ${
          seleccionada ? "font-medium text-vino" : "text-tinta/80"
        }`}
      >
        {etiqueta}
      </span>
      {muestra ? (
        <span
          className="size-4 shrink-0 rounded-full border border-vino/15 shadow-inner"
          style={{ background: muestra }}
          aria-hidden="true"
        />
      ) : null}
      <span className="w-6 shrink-0 text-right text-[11px] tabular-nums text-humo">
        {cantidad}
      </span>
    </label>
  );
}

function OpcionTalla({
  opcion,
  seleccionada,
  onCambiar,
}: {
  opcion: OpcionFaceta;
  seleccionada: boolean;
  onCambiar: () => void;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center justify-center gap-1.5 border px-3 py-2.5 text-xs font-semibold transition ${
        seleccionada
          ? "border-vino bg-vino text-crema"
          : "border-vino/20 bg-white text-vino hover:border-vino/60"
      }`}
    >
      <input
        type="checkbox"
        checked={seleccionada}
        onChange={onCambiar}
        className="sr-only"
      />
      {opcion.valor}
      <span
        className={`text-[9px] font-medium ${
          seleccionada ? "text-crema/70" : "text-humo"
        }`}
      >
        {opcion.cantidad}
      </span>
    </label>
  );
}

/**
 * El precio se mueve con dos sliders. El valor se mantiene local mientras se
 * arrastra y se envía a la URL con un pequeño retraso para no disparar una
 * navegación por cada píxel recorrido.
 */
function SeccionPrecio({
  filtros,
  facetas,
  onCambiarPrecio,
}: {
  filtros: Filtros;
  facetas: FacetasCatalogo;
  onCambiarPrecio: (minimo: number, maximo: number) => void;
}) {
  const { minimo, maximo } = facetas.precio;
  const guardado = useMemo<[number, number]>(
    () => [filtros.precioMin ?? minimo, filtros.precioMax ?? maximo],
    [filtros.precioMax, filtros.precioMin, maximo, minimo],
  );
  const [edicion, setEdicion] = useState<{
    base: [number, number];
    rango: [number, number];
  } | null>(null);
  const paso = maximo - minimo > 40 ? 5 : 1;

  // El rango guardado en la URL manda; la edición local solo vive mientras el
  // usuario arrastra y se descarta cuando llega un valor nuevo del servidor.
  const rango =
    edicion !== null &&
    edicion.base[0] === guardado[0] &&
    edicion.base[1] === guardado[1]
      ? edicion.rango
      : guardado;

  function actualizarRango(siguiente: [number, number]) {
    setEdicion({ base: guardado, rango: siguiente });
  }

  useEffect(() => {
    const [actualMin, actualMax] = rango;

    if (actualMin === guardado[0] && actualMax === guardado[1]) {
      return;
    }

    const temporizador = window.setTimeout(() => {
      onCambiarPrecio(actualMin, actualMax);
    }, 350);

    return () => window.clearTimeout(temporizador);
  }, [guardado, onCambiarPrecio, rango]);

  if (maximo <= minimo) {
    return (
      <p className="text-sm leading-relaxed text-humo">
        No hay un rango de precio disponible con la selección actual.
      </p>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between text-[11px] font-semibold text-humo">
        <span>{formatoPrecio.format(rango[0])}</span>
        <span>{formatoPrecio.format(rango[1])}</span>
      </div>

      <div className="mt-3 space-y-4">
        <label className="block">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-vino">
            Desde
          </span>
          <input
            type="range"
            min={minimo}
            max={maximo}
            step={paso}
            value={rango[0]}
            onChange={(evento) => {
              const valor = Number(evento.target.value);
              actualizarRango([Math.min(valor, rango[1]), rango[1]]);
            }}
            className="mt-2 w-full accent-vino"
            aria-label="Precio mínimo"
          />
        </label>

        <label className="block">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-vino">
            Hasta
          </span>
          <input
            type="range"
            min={minimo}
            max={maximo}
            step={paso}
            value={rango[1]}
            onChange={(evento) => {
              const valor = Number(evento.target.value);
              actualizarRango([rango[0], Math.max(valor, rango[0])]);
            }}
            className="mt-2 w-full accent-vino"
            aria-label="Precio máximo"
          />
        </label>
      </div>
    </div>
  );
}

export default function FilterDrawer({
  abierto,
  onCerrar,
  filtros,
  facetas,
  modo,
  total,
  onAlternar,
  onCambiarOrden,
  onCambiarPrecio,
  onLimpiar,
}: FilterDrawerProps) {
  const panelRef = useRef<HTMLElement>(null);
  const idBase = useId();
  const idTitulo = `${idBase}-titulo`;
  const [abiertas, setAbiertas] = useState<Record<SeccionId, boolean>>({
    orden: false,
    color: true,
    talla: true,
    estilo: false,
    extra: false,
    precio: false,
  });

  const tituloExtra = modo === "alquiler" ? "Técnica" : "Categoría";
  const opcionesExtra = modo === "alquiler" ? facetas.tecnica : facetas.categoria;
  const claveExtra: ClaveFiltro = modo === "alquiler" ? "tecnica" : "categoria";

  const activos = contarFiltros(filtros, modo);
  const hayFiltros = tieneFiltros(filtros, modo);
  const hayCambios = hayFiltros || filtros.orden !== "destacados";

  useEffect(() => {
    if (!abierto) {
      return;
    }

    const desbordamiento = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const escucharTeclado = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        evento.preventDefault();
        onCerrar();
      }
    };

    window.addEventListener("keydown", escucharTeclado);
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = desbordamiento;
      window.removeEventListener("keydown", escucharTeclado);
    };
  }, [abierto, onCerrar]);

  function alternar(seccion: SeccionId) {
    setAbiertas((previas) => ({ ...previas, [seccion]: !previas[seccion] }));
  }

  const detalle = (clave: ClaveFiltro) => {
    const cantidad = filtros[clave].length;
    return cantidad > 0
      ? `${cantidad} ${cantidad === 1 ? "elegido" : "elegidos"}`
      : undefined;
  };

  return (
    <div
      className={`fixed inset-0 z-[60] ${abierto ? "" : "pointer-events-none"}`}
      aria-hidden={!abierto}
    >
      <div
        role="presentation"
        onClick={onCerrar}
        className={`absolute inset-0 bg-vino/35 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none ${
          abierto ? "opacity-100" : "invisible opacity-0"
        }`}
      />

      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={idTitulo}
        aria-hidden={!abierto}
        inert={!abierto}
        tabIndex={-1}
        className={`absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col border-l border-vino/15 bg-crema shadow-[-24px_0_60px_-30px_oklch(0.31_0.115_15_/_0.55)] outline-none transition-transform duration-300 ease-out motion-reduce:transition-none ${
          abierto ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-vino/10 px-6 py-5">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-rosa">
              Polleras de Mi Tierra
            </p>
            <h2
              id={idTitulo}
              className="mt-1 font-display text-3xl font-semibold text-vino"
            >
              Filtrar
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-humo">
              {modo === "alquiler"
                ? "Color, talla, estilo, técnica y precio."
                : "Color, talla, estilo, categoría y precio."}
            </p>
          </div>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar filtros"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-vino/15 text-vino transition hover:bg-vino hover:text-crema"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          <SeccionAcordeon
            titulo="Ordenar por"
            detalle={filtros.orden === "destacados" ? undefined : "activo"}
            abierta={abiertas.orden}
            activa={filtros.orden !== "destacados"}
            onAlternar={() => alternar("orden")}
          >
            <div className="space-y-1" role="radiogroup" aria-label="Ordenar por">
              {[
                { valor: "destacados" as const, etiqueta: "Destacados" },
                { valor: "precio-asc" as const, etiqueta: "Precio: menor a mayor" },
                { valor: "precio-desc" as const, etiqueta: "Precio: mayor a menor" },
              ].map((opcion) => (
                <label
                  key={opcion.valor}
                  className="flex cursor-pointer items-center gap-3 py-2 text-sm"
                >
                  <input
                    type="radio"
                    name={`${idBase}-orden`}
                    checked={filtros.orden === opcion.valor}
                    onChange={() => onCambiarOrden(opcion.valor)}
                    className="sr-only"
                  />
                  <span
                    className={`grid size-4 place-items-center rounded-full border transition ${
                      filtros.orden === opcion.valor
                        ? "border-vino"
                        : "border-vino/25"
                    }`}
                    aria-hidden="true"
                  >
                    {filtros.orden === opcion.valor ? (
                      <span className="size-2 rounded-full bg-vino" />
                    ) : null}
                  </span>
                  <span
                    className={
                      filtros.orden === opcion.valor
                        ? "font-medium text-vino"
                        : "text-tinta/80"
                    }
                  >
                    {opcion.etiqueta}
                  </span>
                </label>
              ))}
            </div>
          </SeccionAcordeon>

          {facetas.color.length > 0 ? (
            <SeccionAcordeon
              titulo={ETIQUETAS_FILTRO.color}
              detalle={detalle("color")}
              abierta={abiertas.color}
              activa={filtros.color.length > 0}
              onAlternar={() => alternar("color")}
            >
              <div>
                {facetas.color.map((opcion) => (
                  <OpcionCheck
                    key={opcion.valor}
                    etiqueta={opcion.valor}
                    cantidad={opcion.cantidad}
                    seleccionada={filtros.color.includes(opcion.valor)}
                    onCambiar={() => onAlternar("color", opcion.valor)}
                    muestra={muestraColor(opcion.valor)}
                  />
                ))}
              </div>
            </SeccionAcordeon>
          ) : null}

          {facetas.talla.length > 0 ? (
            <SeccionAcordeon
              titulo={ETIQUETAS_FILTRO.talla}
              detalle={detalle("talla")}
              abierta={abiertas.talla}
              activa={filtros.talla.length > 0}
              onAlternar={() => alternar("talla")}
            >
              <div className="grid grid-cols-4 gap-2">
                {facetas.talla.map((opcion) => (
                  <OpcionTalla
                    key={opcion.valor}
                    opcion={opcion}
                    seleccionada={filtros.talla.includes(opcion.valor)}
                    onCambiar={() => onAlternar("talla", opcion.valor)}
                  />
                ))}
              </div>
            </SeccionAcordeon>
          ) : null}

          {facetas.estilo.length > 0 ? (
            <SeccionAcordeon
              titulo={ETIQUETAS_FILTRO.estilo}
              detalle={detalle("estilo")}
              abierta={abiertas.estilo}
              activa={filtros.estilo.length > 0}
              onAlternar={() => alternar("estilo")}
            >
              <div>
                {facetas.estilo.map((opcion) => (
                  <OpcionCheck
                    key={opcion.valor}
                    etiqueta={opcion.valor}
                    cantidad={opcion.cantidad}
                    seleccionada={filtros.estilo.includes(opcion.valor)}
                    onCambiar={() => onAlternar("estilo", opcion.valor)}
                  />
                ))}
              </div>
            </SeccionAcordeon>
          ) : null}

          {opcionesExtra.length > 0 ? (
            <SeccionAcordeon
              titulo={tituloExtra}
              detalle={detalle(claveExtra)}
              abierta={abiertas.extra}
              activa={filtros[claveExtra].length > 0}
              onAlternar={() => alternar("extra")}
            >
              <div>
                {opcionesExtra.map((opcion) => (
                  <OpcionCheck
                    key={opcion.valor}
                    etiqueta={opcion.valor}
                    cantidad={opcion.cantidad}
                    seleccionada={filtros[claveExtra].includes(opcion.valor)}
                    onCambiar={() => onAlternar(claveExtra, opcion.valor)}
                  />
                ))}
              </div>
            </SeccionAcordeon>
          ) : null}

          <SeccionAcordeon
            titulo="Precio"
            detalle={
              filtros.precioMin !== null || filtros.precioMax !== null
                ? "activo"
                : undefined
            }
            abierta={abiertas.precio}
            activa={filtros.precioMin !== null || filtros.precioMax !== null}
            onAlternar={() => alternar("precio")}
          >
            <SeccionPrecio
              filtros={filtros}
              facetas={facetas}
              onCambiarPrecio={onCambiarPrecio}
            />
          </SeccionAcordeon>
        </div>

        <div className="border-t border-vino/10 bg-crema px-6 py-4">
          <div className="mb-3 flex items-center justify-between gap-3 text-xs text-humo">
            <span>
              {activos > 0
                ? `${activos} ${activos === 1 ? "filtro activo" : "filtros activos"}`
                : "Sin filtros activos"}
            </span>
            {hayCambios ? (
              <button
                type="button"
                onClick={onLimpiar}
                className="font-semibold text-vino underline decoration-vino/25 underline-offset-4 transition hover:text-rosa"
              >
                Limpiar todo
              </button>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onCerrar}
            className="w-full bg-vino px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-crema transition hover:bg-rosa"
          >
            Ver {total} {total === 1 ? "resultado" : "resultados"}
          </button>
        </div>
      </aside>
    </div>
  );
}
