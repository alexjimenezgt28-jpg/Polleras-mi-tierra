"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Badge, { type TonoBadge } from "@/components/Badge";
import BotonFavorito from "@/components/BotonFavorito";
import CarruselHorizontal from "@/components/CarruselHorizontal";
import FiltrosCatalogo from "@/components/FiltrosCatalogo";
import FotoPollera from "@/components/FotoPollera";
import ModalFicha from "@/components/ModalFicha";
import PanelSolicitud from "@/components/PanelSolicitud";
import SeccionCarrusel from "@/components/SeccionCarrusel";
import TarjetaPolleraCarrusel from "@/components/TarjetaPolleraCarrusel";
import type { FacetasCatalogo } from "@/lib/catalogo-filtros";
import {
  esPolleraDeGala,
  recomendadasDe,
  type Pollera,
} from "@/lib/catalogo";
import { estadoReserva, estaEnUso } from "@/lib/disponibilidad";
import { tieneFiltros, type Filtros } from "@/lib/filtros";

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

// El carrito guarda solo lo necesario para reconstruir la tarjeta en Mis polleras.
function favoritoDe(pollera: Pollera) {
  return {
    tipo: "alquiler" as const,
    id: pollera.id,
    nombre: pollera.nombre,
    imagenUrl: pollera.imagenUrl,
    precio: pollera.precioSola,
    talla: pollera.talla,
    color: pollera.color,
    href: "/alquiler",
  };
}

export default function Catalogo({
  polleras,
  origen,
  fechaMinima,
  filtros,
  facetas,
}: {
  polleras: Pollera[];
  origen: "real" | "ejemplo";
  fechaMinima: string;
  filtros: Filtros;
  facetas: FacetasCatalogo;
}) {
  const [fecha, setFecha] = useState("");
  const [fechaBorrador, setFechaBorrador] = useState("");
  const [selectorFechaAbierto, setSelectorFechaAbierto] = useState(false);
  // El catálogo arranca abierto para que las fichas y reseñas estén visibles
  // sin pasos extra; si la clienta llega con filtros, también debe verlo abierto.
  const [catalogoAbierto, setCatalogoAbierto] = useState(true);
  const [seleccionada, setSeleccionada] = useState<Pollera | null>(null);
  const [fichaPollera, setFichaPollera] = useState<Pollera | null>(null);

  // El servidor ya entrega la colección filtrada y ordenada según la URL.
  const visibles = polleras;
  const fechaBorradorMuyPronto = fechaBorrador !== "" && fechaBorrador < fechaMinima;
  const galaVisibles = visibles.filter(esPolleraDeGala);
  const recomendadasVisibles = recomendadasDe(
    visibles,
    fecha,
    galaVisibles.map((pollera) => pollera.id),
  );

  const abrirSelectorFecha = () => {
    setFechaBorrador(fecha);
    setSelectorFechaAbierto(true);
  };

  const abrirFichaDe = (pollera: Pollera) => {
    // La ficha se abre en un modal que tapa el resto del catálogo: la clienta
    // ve únicamente esta pieza, sin distracciones alrededor.
    setFichaPollera(pollera);
  };

  // Acción del modal de alquiler. Reutiliza las mismas reglas de disponibilidad
  // que la tarjeta para que el botón nunca contradiga el estado mostrado.
  const accionFichaAlquiler = (pollera: Pollera) => {
    const estado = estadoReserva(pollera, fecha, fechaMinima);
    const ocupada = estado === "ocupada";
    const puedeSolicitar = estado === "libre";
    const texto =
      estado === "muy-pronto"
        ? "Mínimo 3 días de anticipación"
        : ocupada
          ? "Ya apartada esta fecha"
          : estado === "sin-fecha"
            ? "Elegir fecha"
            : "Solicitar esta fecha";

    return (
      <button
        type="button"
        disabled={estado === "muy-pronto" || ocupada}
        onClick={() => {
          if (fecha === "") {
            setFichaPollera(null);
            abrirSelectorFecha();
            return;
          }

          if (puedeSolicitar) {
            setFichaPollera(null);
            setSeleccionada(pollera);
          }
        }}
        className={`boton-lleno w-full disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-500 disabled:shadow-none ${
          puedeSolicitar ? "ring-1 ring-oro/20" : ""
        }`}
      >
        {texto}
      </button>
    );
  };

  const solicitarPollera = (pollera: Pollera) => {
    if (estadoReserva(pollera, fecha, fechaMinima) === "libre") {
      setSeleccionada(pollera);
    }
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
            <h2
              id="titulo-catalogo"
              className="font-display text-3xl font-semibold tracking-tight text-vino sm:text-4xl"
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
              className="boton-lleno w-full !px-6 !py-4 sm:w-auto"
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
          <h3 className="mx-auto max-w-xl font-display text-3xl font-semibold tracking-tight text-vino sm:text-4xl">
            Las polleras esperan su fecha.
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-humo">
            Abre el catálogo para descubrir las fotos, las tallas y los detalles de cada pieza.
          </p>
          <button
            type="button"
            onClick={() => setCatalogoAbierto(true)}
            aria-expanded={catalogoAbierto}
            className="boton-lleno mt-6 !px-7 !py-4"
          >
            {fecha === "" ? "Desplegar catálogo" : `Ver polleras para ${fechaBonita(fecha)}`}
          </button>
          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
            Fotos y fichas solo al abrir
          </p>
        </div>
      ) : (
        <>
          <FiltrosCatalogo
            filtros={filtros}
            facetas={facetas}
            modo="alquiler"
            total={visibles.length}
          />

          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <p className="text-sm text-humo" aria-live="polite">
              <strong className="mr-1 font-display text-3xl font-semibold text-vino">
                {visibles.length}
              </strong>
              {visibles.length === 1 ? "pollera disponible" : "polleras en la selección"}
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-humo">
              {tieneFiltros(filtros, "alquiler")
                ? "Filtros activos"
                : "Colección completa"}
            </p>
          </div>

          {galaVisibles.length >= 2 ? (
            <SeccionCarrusel
              titulo="Polleras de Gala"
              descripcion="Una selección de línea Lujo y piezas de gala para tu fecha."
            >
              <CarruselHorizontal ariaLabel="Polleras de gala en alquiler">
                {galaVisibles.map((pollera) => (
                  <TarjetaPolleraCarrusel
                    key={pollera.id}
                    pollera={pollera}
                    fecha={fecha}
                    fechaMinima={fechaMinima}
                    onSolicitar={solicitarPollera}
                    onElegirFecha={abrirSelectorFecha}
                    onVerFicha={abrirFichaDe}
                    className="w-[78vw] shrink-0 snap-start sm:w-[19rem] lg:w-[18rem]"
                  />
                ))}
              </CarruselHorizontal>
            </SeccionCarrusel>
          ) : null}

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
              {visibles.map((pollera, idx) => {
                const estado = estadoReserva(pollera, fecha, fechaMinima);
                const ocupada = estado === "ocupada";
                const enUso = estaEnUso(pollera);
                const alerta = enUso ? "En uso" : ocupada ? "Agotada" : null;
                const puedeSolicitar = estado === "libre";
                const estadoTexto =
                  estado === "sin-fecha"
                    ? "Elige una fecha"
                    : estado === "muy-pronto"
                      ? "Muy pronto"
                      : ocupada
                        ? "Ocupada"
                        : "Libre";
                const tonoEstado: TonoBadge =
                  estado === "sin-fecha"
                    ? "neutro"
                    : estado === "muy-pronto"
                      ? "aviso"
                      : ocupada
                        ? "vino"
                        : "exito";
                return (
                  <motion.article
                    key={pollera.id}
                    id={`pollera-${pollera.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, ease: "easeOut", delay: Math.min(idx * 0.05, 0.3) }}
                    className="group flex flex-col scroll-mt-28 border border-vino/15 bg-white/55 transition duration-500 ease-out hover:-translate-y-2 hover:border-vino/30 hover:bg-white hover:shadow-[0_28px_60px_-32px_oklch(0.31_0.115_15_/_0.45)]"
                  >
                    <div
                      className="relative aspect-[4/5] cursor-pointer overflow-hidden bg-arena"
                      onClick={() => setFichaPollera(pollera)}
                      title={`Ver ficha de ${pollera.nombre}`}
                    >
                      <FotoPollera
                        src={pollera.imagenUrl}
                        alt={`Foto de ${pollera.nombre}`}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                        className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                      />
                      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-vino/75 via-vino/5 to-transparent" />
                      <div className="absolute inset-0 z-[5] bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none" />

                      {alerta ? (
                        <Badge tono="alerta" className="absolute left-3 top-3 z-20">
                          {alerta}
                        </Badge>
                      ) : null}

                      <Badge
                        tono={tonoEstado}
                        punto
                        className="absolute right-3 top-3 z-20"
                      >
                        {estadoTexto}
                      </Badge>

                      <div
                        className="absolute bottom-3 right-3 z-20"
                        onClick={(evento) => evento.stopPropagation()}
                      >
                        <BotonFavorito favorito={favoritoDe(pollera)} flotante />
                      </div>

                      <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-crema">
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-oro">
                          {pollera.estilo} · {pollera.tecnica}
                        </p>
                        <h2 className="mt-1 font-display text-2xl font-semibold leading-tight transition-transform duration-500 ease-out group-hover:translate-x-1">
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
                          Desde {formatoPrecio.format(pollera.precioSola)}
                          <span className="ml-1 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-humo">
                            sola
                          </span>
                        </p>
                        <p className="text-xs font-semibold text-humo">
                          Desde {formatoPrecio.format(pollera.precioCombo)} con prendas y tembleques
                        </p>
                      </div>
                      <p className="mt-2 text-[10px] leading-relaxed text-humo">El precio puede variar seg?n la fecha de uso.</p>

                      <button
                        type="button"
                        onClick={() => setFichaPollera(pollera)}
                        className="mt-4 self-start border-b border-vino/30 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-vino transition hover:border-rosa hover:text-rosa"
                      >
                        Ver ficha completa
                      </button>

                      <button
                        type="button"
                        disabled={estado === "muy-pronto" || ocupada}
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
                          puedeSolicitar ? "ring-1 ring-oro/20" : ""
                        }`}
                      >
                        {estado === "muy-pronto"
                          ? "Mínimo 3 días de anticipación"
                          : ocupada
                            ? "Ya apartada esta fecha"
                            : estado === "sin-fecha"
                              ? "Elegir fecha"
                              : "Solicitar esta fecha"}
                      </button>
                      <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-humo">
                        Se aparta solo con depósito
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}

          {recomendadasVisibles.length >= 2 ? (
            <SeccionCarrusel
              titulo="Recomendadas para ti"
              descripcion={
                fecha === ""
                  ? "Otras piezas que combinan con la colección y sus técnicas."
                  : `Piezas libres para el ${fechaBonita(fecha)}.`
              }
            >
              <CarruselHorizontal ariaLabel="Polleras recomendadas en alquiler">
                {recomendadasVisibles.map((pollera) => (
                  <TarjetaPolleraCarrusel
                    key={pollera.id}
                    pollera={pollera}
                    fecha={fecha}
                    fechaMinima={fechaMinima}
                    onSolicitar={solicitarPollera}
                    onElegirFecha={abrirSelectorFecha}
                    onVerFicha={abrirFichaDe}
                    className="w-[78vw] shrink-0 snap-start sm:w-[19rem] lg:w-[18rem]"
                  />
                ))}
              </CarruselHorizontal>
            </SeccionCarrusel>
          ) : null}

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setCatalogoAbierto(false)}
              className="boton-fantasma !px-5 !py-3 !text-xs text-humo"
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
            <h2
              id="titulo-fecha-reserva"
              className="font-display text-3xl font-semibold text-vino"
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
                className="boton-lleno !px-5 !py-3 !text-xs disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-500 disabled:shadow-none"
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
                className="boton-fantasma !px-5 !py-3 !text-xs text-humo"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {fichaPollera ? (
          <ModalFicha
            articulo={fichaPollera}
            tipo="alquiler"
            etiqueta="Alquiler"
            precio={
              <>
                <p className="font-display text-3xl font-semibold text-vino">
                  Desde {formatoPrecio.format(fichaPollera.precioSola)}
                  <span className="ml-1 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-humo">
                    sola
                  </span>
                </p>
                <p className="mt-1 text-xs font-semibold text-humo">
                  Desde {formatoPrecio.format(fichaPollera.precioCombo)} con prendas y tembleques
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-humo">El precio puede variar seg?n la fecha de uso.</p>
              </>
            }
            accion={accionFichaAlquiler(fichaPollera)}
            nota="Se aparta solo con depósito"
            onCerrar={() => setFichaPollera(null)}
          />
        ) : null}
      </AnimatePresence>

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
