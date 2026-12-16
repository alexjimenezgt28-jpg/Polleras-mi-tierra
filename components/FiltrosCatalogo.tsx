"use client";

import { Suspense, useCallback, useMemo, useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import FilterDrawer from "@/components/FilterDrawer";
import type { FacetasCatalogo } from "@/lib/catalogo-filtros";
import {
  CLAVES_FILTRO,
  ETIQUETAS_FILTRO,
  alternarValor,
  clavesActivas,
  contarFiltros,
  tieneFiltros,
  type ClaveFiltro,
  type Filtros,
  type ModoCatalogo,
  type OrdenCatalogo,
} from "@/lib/filtros";

const formatoPrecio = new Intl.NumberFormat("es-PA", {
  style: "currency",
  currency: "PAB",
  maximumFractionDigits: 0,
});

type Props = {
  filtros: Filtros;
  facetas: FacetasCatalogo;
  modo: ModoCatalogo;
  total: number;
};

type ResumenFiltro = {
  clave: ClaveFiltro | "precio";
  valor: string;
  etiqueta: string;
};

function EscribiendoResultados() {
  return (
    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-humo">
      Actualizando…
    </span>
  );
}

/**
 * El estado de los filtros vive en la URL. Cada cambio se escribe con
 * router.replace y scroll:false para que el servidor vuelva a renderizar el
 * catálogo sin saltar al inicio de la página ni llenar el historial con una
 * entrada por cada checkbox.
 */
function FiltrosCatalogoContenido({ filtros, facetas, modo, total }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [abierto, setAbierto] = useState(false);
  const [pendiente, iniciarTransicion] = useTransition();
  const botonAbrir = useRef<HTMLButtonElement>(null);

  const cerrar = useCallback(() => {
    setAbierto(false);
    // Devuelve el foco al disparador para no perder la navegación por teclado.
    botonAbrir.current?.focus();
  }, []);

  const actualizarUrl = useCallback(
    (cambiar: (params: URLSearchParams) => void) => {
      const params = new URLSearchParams(searchParams.toString());
      cambiar(params);
      const consulta = params.toString();

      iniciarTransicion(() => {
        router.replace(consulta === "" ? pathname : `${pathname}?${consulta}`, {
          scroll: false,
        });
      });
    },
    [iniciarTransicion, pathname, router, searchParams],
  );

  function sincronizarClave(
    params: URLSearchParams,
    clave: ClaveFiltro,
    valores: string[],
  ) {
    params.delete(clave);
    valores.forEach((valor) => params.append(clave, valor));
  }

  function alternar(clave: ClaveFiltro, valor: string) {
    const siguientes = alternarValor(filtros, clave, valor);
    actualizarUrl((params) => sincronizarClave(params, clave, siguientes[clave]));
  }

  function cambiarOrden(orden: OrdenCatalogo) {
    actualizarUrl((params) => {
      if (orden === "destacados") {
        params.delete("orden");
      } else {
        params.set("orden", orden);
      }
    });
  }

  function cambiarPrecio(minimo: number, maximo: number) {
    actualizarUrl((params) => {
      if (minimo <= facetas.precio.minimo) {
        params.delete("precioMin");
      } else {
        params.set("precioMin", String(minimo));
      }

      if (maximo >= facetas.precio.maximo) {
        params.delete("precioMax");
      } else {
        params.set("precioMax", String(maximo));
      }
    });
  }

  function limpiar() {
    actualizarUrl((params) => {
      CLAVES_FILTRO.forEach((clave) => params.delete(clave));
      params.delete("precioMin");
      params.delete("precioMax");
      params.delete("orden");
    });
  }

  function quitarResumen(item: ResumenFiltro) {
    if (item.clave === "precio") {
      actualizarUrl((params) => {
        params.delete("precioMin");
        params.delete("precioMax");
      });
      return;
    }

    alternar(item.clave, item.valor);
  }

  const resumen = useMemo(() => {
    const items: ResumenFiltro[] = [];

    for (const clave of clavesActivas(modo)) {
      for (const valor of filtros[clave]) {
        items.push({
          clave,
          valor,
          etiqueta: `${ETIQUETAS_FILTRO[clave]}: ${valor}`,
        });
      }
    }

    const precioActivo =
      filtros.precioMin !== null || filtros.precioMax !== null;
    if (precioActivo) {
      const minimo = filtros.precioMin ?? facetas.precio.minimo;
      const maximo = filtros.precioMax ?? facetas.precio.maximo;
      items.push({
        clave: "precio",
        valor: "precio",
        etiqueta: `Precio: ${formatoPrecio.format(minimo)} – ${formatoPrecio.format(maximo)}`,
      });
    }

    return items;
  }, [facetas.precio.maximo, facetas.precio.minimo, filtros, modo]);

  const activos = contarFiltros(filtros, modo);
  const hayFiltros = tieneFiltros(filtros, modo);
  const unidad = modo === "alquiler" ? "pollera" : "prenda";

  return (
    <>
      <div className="mb-5 border-b border-vino/10 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            ref={botonAbrir}
            type="button"
            onClick={() => setAbierto(true)}
            aria-haspopup="dialog"
            aria-expanded={abierto}
            aria-label={hayFiltros ? `Abrir filtros, ${activos} activos` : "Abrir filtros"}
            className={`group inline-flex items-center gap-2.5 rounded-full border px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa/40 ${
              hayFiltros
                ? "border-vino bg-vino text-crema hover:bg-rosa hover:border-rosa"
                : "border-vino/25 bg-white text-vino hover:border-vino hover:bg-vino hover:text-crema"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h6M14 18h6" strokeLinecap="round" />
              <circle cx="16" cy="6" r="2" />
              <circle cx="8" cy="12" r="2" />
              <circle cx="12" cy="18" r="2" />
            </svg>
            <span>{hayFiltros ? "Filtros" : "Filtrar y ordenar"}</span>
            {hayFiltros ? (
              <span className="grid min-w-5 place-items-center rounded-full bg-oro px-1.5 py-0.5 text-[10px] font-extrabold leading-none text-vino">
                {activos}
              </span>
            ) : null}
          </button>

          <div className="flex items-center gap-3">
            {pendiente ? <EscribiendoResultados /> : null}
            <p
              className="text-[10px] font-bold uppercase tracking-[0.18em] text-humo"
              aria-live="polite"
            >
              {total} {total === 1 ? unidad : `${unidad}s`}
            </p>
          </div>
        </div>

        {resumen.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Filtros activos">
            {resumen.map((item) => (
              <li key={`${item.clave}-${item.valor}`}>
                <button
                  type="button"
                  onClick={() => quitarResumen(item)}
                  className="chip-filtro chip-pollera inline-flex items-center gap-1.5 !px-2.5 !py-1.5 !text-[10px]"
                  aria-label={`Quitar ${item.etiqueta}`}
                >
                  {item.etiqueta}
                  <svg
                    viewBox="0 0 24 24"
                    className="size-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-humo">
            Color · talla · estilo · precio
          </p>
        )}
      </div>

      <FilterDrawer
        abierto={abierto}
        onCerrar={cerrar}
        filtros={filtros}
        facetas={facetas}
        modo={modo}
        total={total}
        onAlternar={alternar}
        onCambiarOrden={cambiarOrden}
        onCambiarPrecio={cambiarPrecio}
        onLimpiar={limpiar}
      />
    </>
  );
}

function FiltrosCargando() {
  return (
    <div
      className="mb-5 h-[62px] animate-pulse border-b border-vino/10 pb-4"
      aria-hidden="true"
    >
      <div className="h-9 w-32 bg-vino/10" />
      <div className="mt-3 h-3 w-52 bg-vino/5" />
    </div>
  );
}

export default function FiltrosCatalogo(props: Props) {
  // useSearchParams exige un límite de Suspense para que el resto del catálogo
  // pueda prerenderizarse aunque los filtros dependan de la URL en el cliente.
  return (
    <Suspense fallback={<FiltrosCargando />}>
      <FiltrosCatalogoContenido {...props} />
    </Suspense>
  );
}
