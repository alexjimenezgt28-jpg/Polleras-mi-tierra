"use client";

import Badge from "@/components/Badge";
import BotonFavorito from "@/components/BotonFavorito";
import FotoPollera from "@/components/FotoPollera";
import { estadoReserva, estaEnUso } from "@/lib/disponibilidad";
import type { Pollera } from "@/lib/catalogo";

const formatoPrecio = new Intl.NumberFormat("es-PA", {
  style: "currency",
  currency: "PAB",
  maximumFractionDigits: 0,
});

/**
 * Versi?n compacta de la tarjeta para carruseles. Reutiliza las mismas reglas
 * de disponibilidad que la cuadr?cula para que "En uso" y "Agotada" nunca
 * contradigan el estado del bot?n de solicitud.
 */
export default function TarjetaPolleraCarrusel({
  pollera,
  fecha,
  fechaMinima,
  onSolicitar,
  onElegirFecha,
  onVerFicha,
  className = "",
}: {
  pollera: Pollera;
  fecha: string;
  fechaMinima: string;
  onSolicitar: (pollera: Pollera) => void;
  // Opcional por seguridad: evita fallo si alg?n carrusel no conecta el selector de fecha.
  onElegirFecha?: () => void;
  onVerFicha?: (pollera: Pollera) => void;
  className?: string;
}) {
  const estado = estadoReserva(pollera, fecha, fechaMinima);
  const enUso = estaEnUso(pollera);
  const alerta = enUso ? "En uso" : estado === "ocupada" ? "Agotada" : null;
  const disponible = estado === "libre";
  const bloqueada = estado === "ocupada" || estado === "muy-pronto";

  const textoBoton =
    estado === "sin-fecha"
      ? "Elegir fecha"
      : estado === "muy-pronto"
        ? "Muy pronto"
        : estado === "ocupada"
          ? "No disponible"
          : "Solicitar";

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden border border-vino/15 bg-white/55 transition duration-500 ease-out hover:-translate-y-2 hover:border-vino/30 hover:bg-white hover:shadow-[0_26px_55px_-32px_oklch(0.31_0.115_15_/_0.45)] ${className}`}
    >
      <div
        className={`relative aspect-[4/5] overflow-hidden bg-arena ${onVerFicha ? "cursor-pointer" : ""}`}
        onClick={() => onVerFicha?.(pollera)}
        title={onVerFicha ? `Ver ficha de ${pollera.nombre}` : undefined}
      >
        <FotoPollera
          src={pollera.imagenUrl}
          alt={`Foto de ${pollera.nombre}`}
          sizes="(min-width: 1024px) 18rem, (min-width: 640px) 19rem, 78vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-vino/80 via-vino/5 to-transparent" />
        <div className="absolute inset-0 z-[5] bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none" />

        {alerta ? (
          <Badge tono="alerta" className="absolute left-3 top-3 z-20">
            {alerta}
          </Badge>
        ) : null}

        <div
          className="absolute bottom-3 right-3 z-20"
          onClick={(evento) => evento.stopPropagation()}
        >
          <BotonFavorito
            flotante
            favorito={{
              tipo: "alquiler",
              id: pollera.id,
              nombre: pollera.nombre,
              imagenUrl: pollera.imagenUrl,
              precio: pollera.precioSola,
              talla: pollera.talla,
              color: pollera.color,
              href: "/alquiler",
            }}
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-crema">
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-oro">
            {pollera.estilo} ? {pollera.tecnica}
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold leading-tight transition-transform duration-500 ease-out group-hover:translate-x-1">
            {pollera.nombre}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs leading-relaxed text-humo">
          {pollera.color} ? Talla {pollera.talla}
        </p>
        <p className="mt-2 font-display text-xl font-semibold text-vino">
          Desde {formatoPrecio.format(pollera.precioSola)}
          <span className="ml-1 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-humo">
            sola
          </span>
        </p>
        <p className="mt-1 text-[10px] leading-relaxed text-humo">El precio puede variar seg?n la fecha de uso.</p>

        <div className="mt-auto flex flex-col gap-2 pt-4">
          <button
            type="button"
            disabled={bloqueada}
            onClick={() => {
              if (estado === "sin-fecha") {
                onElegirFecha?.();
                return;
              }

              if (disponible) {
                onSolicitar(pollera);
              }
            }}
            className="boton-lleno w-full !px-4 !py-3 !text-[11px] disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-500 disabled:shadow-none"
          >
            {textoBoton}
          </button>

          {onVerFicha ? (
            <button
              type="button"
              onClick={() => onVerFicha(pollera)}
              className="self-center border-b border-vino/30 pb-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-vino transition hover:border-rosa hover:text-rosa"
            >
              Ver ficha completa
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
