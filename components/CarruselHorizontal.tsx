"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/**
 * Carrusel nativo basado en scroll-snap. Evita añadir una dependencia de
 * animación y conserva el desplazamiento táctil, con teclado y trackpad.
 */
export default function CarruselHorizontal({
  children,
  ariaLabel,
  className = "",
  mostrarControles = true,
}: {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
  mostrarControles?: boolean;
}) {
  const contenedor = useRef<HTMLDivElement>(null);
  const [puedeIzquierda, setPuedeIzquierda] = useState(false);
  const [puedeDerecha, setPuedeDerecha] = useState(false);

  const actualizarControles = useCallback(() => {
    const elemento = contenedor.current;

    if (!elemento) {
      return;
    }

    const limite = elemento.scrollWidth - elemento.clientWidth;

    setPuedeIzquierda(elemento.scrollLeft > 8);
    setPuedeDerecha(elemento.scrollLeft < limite - 8);
  }, []);

  useEffect(() => {
    actualizarControles();

    const elemento = contenedor.current;

    if (!elemento) {
      return;
    }

    const observador = new ResizeObserver(actualizarControles);
    observador.observe(elemento);

    return () => observador.disconnect();
  }, [actualizarControles]);

  function mover(direccion: 1 | -1) {
    const elemento = contenedor.current;

    if (!elemento) {
      return;
    }

    elemento.scrollBy({
      left: direccion * Math.max(elemento.clientWidth * 0.8, 240),
      behavior: "smooth",
    });
  }

  return (
    <div className={`relative ${className}`}>
      <div
        ref={contenedor}
        role="region"
        aria-roledescription="carrusel"
        aria-label={ariaLabel}
        tabIndex={0}
        onScroll={actualizarControles}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:scroll-auto"
      >
        {children}
      </div>

      {mostrarControles && puedeIzquierda ? (
        <button
          type="button"
          onClick={() => mover(-1)}
          aria-label="Ver productos anteriores"
          className="absolute -left-2 top-1/2 z-20 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-vino/15 bg-crema/95 text-lg font-bold text-vino shadow-lg transition hover:bg-vino hover:text-crema md:grid motion-reduce:transition-none"
        >
          ‹
        </button>
      ) : null}

      {mostrarControles && puedeDerecha ? (
        <button
          type="button"
          onClick={() => mover(1)}
          aria-label="Ver más productos"
          className="absolute -right-2 top-1/2 z-20 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-vino/15 bg-crema/95 text-lg font-bold text-vino shadow-lg transition hover:bg-vino hover:text-crema md:grid motion-reduce:transition-none"
        >
          ›
        </button>
      ) : null}
    </div>
  );
}
