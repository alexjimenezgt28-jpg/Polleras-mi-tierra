"use client";

import { useEffect } from "react";
import FormularioReserva from "@/components/FormularioReserva";
import FotoPollera from "@/components/FotoPollera";
import type { Pollera } from "@/lib/catalogo";

const formatoPrecio = new Intl.NumberFormat("es-PA", {
  style: "currency",
  currency: "PAB",
  maximumFractionDigits: 0,
});

const formatoFecha = new Intl.DateTimeFormat("es-PA", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function fechaBonita(fecha: string) {
  return fecha === "" ? "" : formatoFecha.format(new Date(`${fecha}T12:00:00`));
}

export default function PanelSolicitud({
  pollera,
  fecha,
  onCerrar,
}: {
  pollera: Pollera;
  fecha: string;
  onCerrar: () => void;
}) {
  useEffect(() => {
    const desbordamiento = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const escucharTeclado = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        onCerrar();
      }
    };

    window.addEventListener("keydown", escucharTeclado);

    return () => {
      document.body.style.overflow = desbordamiento;
      window.removeEventListener("keydown", escucharTeclado);
    };
  }, [onCerrar]);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-vino/50 backdrop-blur-sm"
      role="presentation"
      onClick={onCerrar}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-solicitud"
        aria-describedby="texto-solicitud"
        onClick={(evento) => evento.stopPropagation()}
        className="entrada flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-oro/40 bg-crema shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-vino/10 bg-crema/95 px-5 py-4 backdrop-blur sm:px-7">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-rosa">
              Solicitud de reserva
            </p>
            <h2 id="titulo-solicitud" className="mt-1 font-display text-2xl font-semibold text-vino">
              Datos de la reserva
            </h2>
          </div>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar solicitud"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-vino/20 text-lg text-vino transition hover:border-rosa hover:bg-rosa hover:text-crema"
          >
            ×
          </button>
        </div>

        <div className="px-5 py-6 sm:px-7">
          <p id="texto-solicitud" className="text-sm leading-relaxed text-humo">
            Revisa la pieza y la fecha elegidas. Después completa tus datos para enviar la solicitud
            al equipo.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-[8rem_1fr]">
            <div className="relative aspect-[4/5] overflow-hidden bg-arena">
              <FotoPollera
                src={pollera.imagenUrl}
                alt={`Foto de ${pollera.nombre}`}
                sizes="128px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-oro">
                {pollera.estilo} · {pollera.tecnica}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-vino">
                {pollera.nombre}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-humo">{pollera.descripcion}</p>

              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-vino/10 pt-4 text-xs">
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-humo">
                    Talla
                  </dt>
                  <dd className="mt-1 font-semibold text-vino">{pollera.talla}</dd>
                </div>
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-humo">
                    Color
                  </dt>
                  <dd className="mt-1 font-semibold text-vino">{pollera.color}</dd>
                </div>
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-humo">
                    Fecha
                  </dt>
                  <dd className="mt-1 font-semibold capitalize text-vino">
                    {fechaBonita(fecha)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-humo">
                    Precio sola
                  </dt>
                  <dd className="mt-1 font-semibold text-vino">
                    {formatoPrecio.format(pollera.precioSola)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 border-y border-vino/10 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-humo">
            <span className="grid size-6 place-items-center rounded-full bg-vino text-crema">1</span>
            Datos de contacto
            <span className="h-px flex-1 bg-vino/15" aria-hidden="true" />
            <span className="grid size-6 place-items-center rounded-full border border-oro text-vino">
              2
            </span>
            Confirmación
          </div>

          <FormularioReserva pollera={pollera} fecha={fecha} onCerrar={onCerrar} />
        </div>
      </aside>
    </div>
  );
}
