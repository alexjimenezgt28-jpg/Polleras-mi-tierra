"use client";

import CarruselHorizontal from "@/components/CarruselHorizontal";
import TarjetaPolleraCarrusel from "@/components/TarjetaPolleraCarrusel";
import type { Pollera } from "@/lib/catalogo";

/**
 * Carrusel de piezas afines que se muestra dentro de la ficha abierta. Se
 * mantiene compacto para convivir con la columna de la tarjeta original.
 */
export default function SimilaresPollera({
  actual,
  similares,
  fecha,
  fechaMinima,
  onSolicitar,
  onElegirFecha,
  onVerFicha,
}: {
  actual: Pollera;
  similares: Pollera[];
  fecha: string;
  fechaMinima: string;
  onSolicitar: (pollera: Pollera) => void;
  onElegirFecha: () => void;
  onVerFicha: (pollera: Pollera) => void;
}) {
  if (similares.length === 0) {
    return null;
  }

  return (
    <section aria-label={`Polleras similares a ${actual.nombre}`}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-rosa">
            También te puede interesar
          </p>
          <h4 className="mt-1 font-display text-lg font-semibold text-vino">
            Similares en {actual.estilo}
          </h4>
        </div>
        <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-humo">
          Desliza
        </p>
      </div>

      <div className="mt-3">
        <CarruselHorizontal
          ariaLabel={`Polleras similares a ${actual.nombre}`}
          mostrarControles={false}
          className="-mx-1 px-1"
        >
          {similares.map((pollera) => (
            <TarjetaPolleraCarrusel
              key={pollera.id}
              pollera={pollera}
              fecha={fecha}
              fechaMinima={fechaMinima}
              onSolicitar={onSolicitar}
              onElegirFecha={onElegirFecha}
              onVerFicha={onVerFicha}
              className="w-[13.5rem] shrink-0 snap-start"
            />
          ))}
        </CarruselHorizontal>
      </div>
    </section>
  );
}
