"use client";

import { useState } from "react";
import FichaArticulo from "@/components/FichaArticulo";
import FiltrosCatalogo, { filtrosVacios, type Filtros } from "@/components/FiltrosCatalogo";
import FotoPollera from "@/components/FotoPollera";
import PanelSolicitud from "@/components/PanelSolicitud";
import { coloresDe, type Pollera } from "@/lib/catalogo";

const formatoPrecio = new Intl.NumberFormat("es-PA", {
  style: "currency",
  currency: "PAB",
  maximumFractionDigits: 0,
});

const formatoFecha = new Intl.DateTimeFormat("es-PA", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function fechaBonita(fecha: string) {
  if (fecha === "") {
    return "";
  }

  return formatoFecha.format(new Date(`${fecha}T12:00:00`));
}

export default function Catalogo({
  polleras,
  origen,
  fechaMinima,
}: {
  polleras: Pollera[];
  origen: "real" | "ejemplo";
  fechaMinima: string;
}) {
  const [fecha, setFecha] = useState("");
  const [fechaBorrador, setFechaBorrador] = useState("");
  const [selectorFechaAbierto, setSelectorFechaAbierto] = useState(false);
  const [catalogoAbierto, setCatalogoAbierto] = useState(false);
  const [filtros, setFiltros] = useState<Filtros>(filtrosVacios);
  const [seleccionada, setSeleccionada] = useState<Pollera | null>(null);
  const [fichaAbierta, setFichaAbierta] = useState<string | null>(null);

  const visibles = polleras.filter((pollera) => {
    const porColor = filtros.color === "" || coloresDe(pollera.color).includes(filtros.color);
    const porTecnica = filtros.tecnica === "" || pollera.tecnica === filtros.tecnica;
    const porTalla = filtros.talla === "" || pollera.talla === filtros.talla;
    const porEstilo = filtros.estilo === "" || pollera.estilo === filtros.estilo;
    return porColor && porTecnica && porTalla && porEstilo;
  });
  const fechaMuyPronto = fecha !== "" && fecha < fechaMinima;
  const fechaBorradorMuyPronto = fechaBorrador !== "" && fechaBorrador < fechaMinima;

  const abrirSelectorFecha = () => {
    setFechaBorrador(fecha);
    setSelectorFechaAbierto(true);
  };

  const aplicarFecha = () => {
    if (fechaBorrador === "" || fechaBorradorMuyPronto) {
      return;
    }

    setFecha(fechaBorrador);
    setSeleccionada(null);
    setSelectorFechaAbierto(false);
  };

  const quitarFecha = () => {
    setFecha("");
    setFechaBorrador("");
    setSeleccionada(null);
    setSelectorFechaAbierto(false);
  };

  return (
    <section aria-labelledby="titulo-catalogo">
      <div className="mb-8 border border-vino/15 bg-white/50 p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="etiqueta-seccion">Disponibilidad</p>
            <h2
              id="titulo-catalogo"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-vino sm:text-4xl"
            >
              Elige la fecha de tu evento.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-humo">
              {fecha === ""
                ? "Con la fecha podemos mostrarte qué polleras siguen libres. La reserva se confirma con el depósito."
                : `Consultando disponibilidad para el ${fechaBonita(fecha)}. La reserva se confirma con el depósito.`}
            </p>
          </div>

          <div className="w-full sm:w-auto sm:text-right">
            <button
              type="button"
              onClick={abrirSelectorFecha}
              className="boton-lleno boton-foto boton-foto-gala w-full !px-6 !py-4 sm:w-auto"
            >
              {fecha === "" ? "Reservar fecha" : `Fecha: ${fechaBonita(fecha)}`}
            </button>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-humo">
              {fecha === "" ? "Mínimo 3 días de anticipación" : "Toca para cambiar la fecha"}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-vino/10 pt-4 text-[11px] font-semibold text-humo">
          <span className="inline-flex items-center gap-2">
            <span
              className={`size-2 rounded-full ${
                origen === "real" ? "bg-emerald-600" : "bg-amber-500"
              }`}
            />
            {origen === "real" ? "Disponibilidad conectada" : "Datos de ejemplo"}
          </span>
          <span>Se aparta solo con depósito</span>
          <span>Prueba y entrega coordinadas</span>
        </div>
      </div>

      {!catalogoAbierto ? (
        <div className="relative overflow-hidden border border-vino/15 bg-[linear-gradient(135deg,rgba(255,251,246,0.92),rgba(245,222,206,0.62))] px-6 py-10 text-center sm:px-10">
          <span
            className="pointer-events-none absolute -left-12 -top-12 size-44 rounded-full border border-oro/35"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-16 -right-10 size-52 rounded-full border border-vino/10"
            aria-hidden="true"
          />
          <p className="etiqueta-seccion justify-center">Colección de alquiler</p>
          <h3 className="mx-auto mt-4 max-w-xl font-display text-3xl font-semibold tracking-tight text-vino sm:text-4xl">
            Las polleras esperan su fecha.
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-humo">
            Abre el catálogo para descubrir las fotos, las tallas y los detalles de cada pieza.
          </p>
          <button
            type="button"
            onClick={() => setCatalogoAbierto(true)}
            aria-expanded={catalogoAbierto}
            className="boton-lleno boton-foto boton-foto-oro mt-6 !px-7 !py-4"
          >
            {fecha === "" ? "Desplegar catálogo" : `Ver polleras para ${fechaBonita(fecha)}`}
          </button>
          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
            Fotos y fichas solo al abrir
          </p>
        </div>
      ) : (
        <>
          <FiltrosCatalogo articulos={polleras} onBuscar={setFiltros} modo="alquiler" />

          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <p className="text-sm text-humo" aria-live="polite">
              <strong className="mr-1 font-display text-3xl font-semibold text-vino">
                {visibles.length}
              </strong>
              {visibles.length === 1 ? "pollera disponible" : "polleras en la selección"}
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
              {Object.values(filtros).every((valor) => valor === "")
                ? "Colección completa"
                : "Filtros activos"}
            </p>
          </div>

          {visibles.length === 0 ? (
            <div className="border border-dashed border-vino/25 bg-white/40 p-8 text-center">
              <p className="font-display text-2xl text-vino">No encontramos esa combinación.</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-humo">
                Prueba con otro color, talla, estilo o técnica. También puedes limpiar los filtros y
                empezar de nuevo.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibles.map((pollera) => {
                const ocupada = fecha !== "" && pollera.fechasOcupadas.includes(fecha);
                const estado =
                  fecha === ""
                    ? "Elige una fecha"
                    : fechaMuyPronto
                      ? "Muy pronto"
                      : ocupada
                        ? "Ocupada"
                        : "Libre";
                const puedeSolicitar = fecha !== "" && !fechaMuyPronto && !ocupada;

                return (
                  <article
                    key={pollera.id}
                    className="group flex flex-col border border-vino/15 bg-white/55 transition duration-300 hover:-translate-y-1 hover:border-vino/30 hover:bg-white"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-arena">
                      <FotoPollera
                        src={pollera.imagenUrl}
                        alt={`Foto de ${pollera.nombre}`}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                        className="object-cover transition duration-700 group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-vino/75 via-vino/5 to-transparent" />

                      <span
                        className={`absolute right-3 top-3 z-10 inline-flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] shadow-sm ${
                          fecha === ""
                            ? "bg-crema text-vino"
                            : fechaMuyPronto
                              ? "bg-amber-100 text-amber-950"
                              : ocupada
                                ? "bg-vino text-crema"
                                : "bg-emerald-600 text-white"
                        }`}
                      >
                        <span
                          className={`size-1.5 rounded-full ${
                            fecha === ""
                              ? "bg-oro"
                              : fechaMuyPronto
                                ? "bg-amber-600"
                                : ocupada
                                  ? "bg-crema/60"
                                  : "bg-white/80"
                          }`}
                        />
                        {estado}
                      </span>

                      <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-crema">
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-oro">
                          {pollera.estilo} · {pollera.tecnica}
                        </p>
                        <h2 className="mt-1 font-display text-2xl font-semibold leading-tight">
                          {pollera.nombre}
                        </h2>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-sm leading-relaxed text-humo">{pollera.descripcion}</p>

                      <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-vino/10 py-3 text-sm">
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
                      </dl>

                      <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <p className="font-display text-xl font-semibold text-vino">
                          {formatoPrecio.format(pollera.precioSola)}
                          <span className="ml-1 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-humo">
                            sola
                          </span>
                        </p>
                        <p className="text-xs font-semibold text-humo">
                          {formatoPrecio.format(pollera.precioCombo)} con prendas y tembleques
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setFichaAbierta(fichaAbierta === pollera.id ? null : pollera.id)
                        }
                        className="mt-4 self-start border-b border-vino/30 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-vino transition hover:border-rosa hover:text-rosa"
                      >
                        {fichaAbierta === pollera.id ? "Ocultar ficha" : "Ver ficha completa"}
                      </button>

                      {fichaAbierta === pollera.id ? (
                        <FichaArticulo articulo={pollera} tipo="alquiler" />
                      ) : null}

                      <button
                        type="button"
                        disabled={ocupada || fechaMuyPronto}
                        aria-haspopup="dialog"
                        onClick={() => {
                          if (fecha === "") {
                            abrirSelectorFecha();
                            return;
                          }

                          if (puedeSolicitar) {
                            setSeleccionada(pollera);
                          }
                        }}
                        className={`boton-lleno mt-5 w-full disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-500 disabled:shadow-none ${
                          puedeSolicitar ? "boton-foto boton-foto-gala" : ""
                        }`}
                      >
                        {fechaMuyPronto
                          ? "Mínimo 3 días de anticipación"
                          : ocupada
                            ? "Ya apartada esta fecha"
                            : fecha === ""
                              ? "Elegir fecha"
                              : "Solicitar esta fecha"}
                      </button>
                      <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-humo">
                        Se aparta solo con depósito
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setCatalogoAbierto(false)}
              className="inline-flex items-center justify-center rounded-full px-5 py-3 text-xs font-bold text-humo transition hover:bg-white/70 hover:text-vino"
            >
              Ocultar catálogo
            </button>
          </div>
        </>
      )}

      {selectorFechaAbierto && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-vino/45 px-4 backdrop-blur-sm"
          onClick={() => setSelectorFechaAbierto(false)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-fecha-reserva"
            aria-describedby="texto-fecha-reserva"
            onClick={(evento) => evento.stopPropagation()}
            className="entrada w-full max-w-md border border-vino/15 bg-crema p-6 shadow-2xl sm:p-8"
          >
            <p className="etiqueta-seccion">Disponibilidad</p>
            <h2
              id="titulo-fecha-reserva"
              className="mt-4 font-display text-3xl font-semibold text-vino"
            >
              Reservar fecha
            </h2>
            <p id="texto-fecha-reserva" className="mt-3 text-sm leading-relaxed text-humo">
              Elige el día de tu evento. Necesitamos al menos 3 días de anticipación para
              coordinar prueba y entrega.
            </p>

            <label
              htmlFor="fecha-reserva"
              className="mt-6 block text-[10px] font-bold uppercase tracking-[0.18em] text-humo"
            >
              Fecha del evento
            </label>
            <input
              id="fecha-reserva"
              type="date"
              value={fechaBorrador}
              min={fechaMinima}
              autoFocus
              aria-describedby="fecha-reserva-ayuda"
              aria-invalid={fechaBorradorMuyPronto}
              onChange={(evento) => setFechaBorrador(evento.target.value)}
              className="mt-2 h-14 w-full border border-vino/25 bg-white px-4 text-sm font-semibold text-tinta outline-none transition focus:border-rosa focus:ring-2 focus:ring-rosa/15"
            />
            <p id="fecha-reserva-ayuda" className="mt-2 text-[11px] leading-relaxed text-humo">
              {fechaBorradorMuyPronto
                ? "Esa fecha está muy próxima. Escoge una con al menos 3 días de anticipación."
                : "La fecha se aparta únicamente cuando se confirma el depósito."}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={aplicarFecha}
                disabled={fechaBorrador === "" || fechaBorradorMuyPronto}
                className="boton-lleno boton-foto boton-foto-oro !px-5 !py-3 !text-xs disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-500 disabled:shadow-none"
              >
                Usar esta fecha
              </button>
              {fecha !== "" ? (
                <button
                  type="button"
                  onClick={quitarFecha}
                  className="boton-contorno !px-5 !py-3 !text-xs"
                >
                  Quitar fecha
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setSelectorFechaAbierto(false)}
                className="inline-flex items-center justify-center rounded-full px-5 py-3 text-xs font-bold text-humo transition hover:bg-white/70 hover:text-vino"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {seleccionada ? (
        <PanelSolicitud
          pollera={seleccionada}
          fecha={fecha}
          onCerrar={() => setSeleccionada(null)}
        />
      ) : null}
    </section>
  );
}
