"use client";

import { useRef } from "react";
import Modal from "@/components/Modal";

type Props = {
  abierto: boolean;
  mensaje: string;
  onCerrar: () => void;
};

/**
 * Modal de confirmación de solicitud de reserva.
 * Muestra el mensaje de éxito del servidor en un diálogo grande, decorado y accesible.
 */
export default function ModalExitoReserva({ abierto, mensaje, onCerrar }: Props) {
  const botonRef = useRef<HTMLButtonElement>(null);

  return (
    <Modal
      abierto={abierto}
      titulo="¡Solicitud registrada!"
      onCerrar={onCerrar}
      maxWidth="max-w-lg"
      ocultarCerrar
      decorado
    >
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 grid size-16 place-items-center rounded-full border border-oro/60 bg-white/70 text-vino shadow-sm">
          <svg
            viewBox="0 0 24 24"
            className="size-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 7 9.5 17.5 4 12" />
          </svg>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-tinta/85 sm:text-base">{mensaje}</p>

        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-humo">
          La reserva se confirma con el depósito
        </p>

        <button
          ref={botonRef}
          type="button"
          data-autofocus="true"
          onClick={onCerrar}
          className="boton-lleno mt-6 w-full !py-3.5 !text-sm sm:w-auto sm:min-w-[14rem]"
        >
          Entendido
        </button>
      </div>
    </Modal>
  );
}
