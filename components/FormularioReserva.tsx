"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { solicitarReserva } from "@/app/actions";
import CheckboxConsentimiento from "@/components/CheckboxConsentimiento";
import ModalExitoReserva from "@/components/ModalExitoReserva";
import type { Pollera } from "@/lib/catalogo";
import type { Resultado } from "@/lib/reservas";

const estadoInicial: Resultado = { ok: false, mensaje: "" };

type DatosFormulario = {
  clienteNombre: string;
  clienteTelefono: string;
  clienteCorreo: string;
  modalidad: "POLLERA_SOLA" | "POLLERA_CON_PRENDAS";
};

const formatoFecha = new Intl.DateTimeFormat("es-PA", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function FormularioReserva({
  pollera,
  fecha,
  onCerrar,
}: {
  pollera: Pollera;
  fecha: string;
  onCerrar: () => void;
}) {
  const [estado, action, pendiente] = useActionState(solicitarReserva, estadoInicial);
  const [datos, setDatos] = useState<DatosFormulario>({
    clienteNombre: "",
    clienteTelefono: "",
    clienteCorreo: "",
    modalidad: "POLLERA_SOLA",
  });
  const [modalExitoAbierto, setModalExitoAbierto] = useState(false);
  const ultimoMensaje = useRef("");
  const fechaLegible = fecha === "" ? "" : formatoFecha.format(new Date(`${fecha}T12:00:00`));

  // Abre el modal solo cuando llega un mensaje de éxito nuevo (evita reabrir en renders).
  useEffect(() => {
    if (estado.ok && estado.mensaje !== "" && estado.mensaje !== ultimoMensaje.current) {
      ultimoMensaje.current = estado.mensaje;
      setModalExitoAbierto(true);
    }
  }, [estado]);

  function actualizar(clave: keyof DatosFormulario, valor: string) {
    setDatos((anteriores) => ({ ...anteriores, [clave]: valor }));
  }

  const campo =
    "mt-1.5 h-12 w-full border border-vino/20 bg-white px-3.5 text-sm text-tinta outline-none transition placeholder:text-humo/60 focus:border-rosa focus:ring-2 focus:ring-rosa/15";
  const etiqueta = "block text-[10px] font-bold uppercase tracking-[0.16em] text-vino";

  function cerrarExito() {
    setModalExitoAbierto(false);
    onCerrar();
  }

  return (
    <>
      <form action={action} className="mt-6 space-y-5">
        <input type="hidden" name="polleraId" value={pollera.id} />
        <input type="hidden" name="fecha" value={fecha} />

        <div className="border border-oro/45 bg-white/60 p-4">
          <p className="font-display text-base font-semibold text-vino">Antes de enviar</p>
          <p className="mt-1.5 text-xs leading-relaxed text-tinta/70">
            Te enviaremos un correo de confirmación. Si cae en Spam, márcalo como “No es spam”.
            Dentro del correo está el botón “Confirmar que vi el correo de reserva”: al tocarlo
            avisas al equipo de que ya lo viste. La reserva se confirma con el depósito.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`nombre-${pollera.id}`} className={etiqueta}>
              Tu nombre
            </label>
            <input
              id={`nombre-${pollera.id}`}
              name="clienteNombre"
              value={datos.clienteNombre}
              onChange={(evento) => actualizar("clienteNombre", evento.target.value)}
              autoComplete="name"
              autoFocus
              required
              placeholder="Nombre y apellido"
              className={campo}
            />
          </div>

          <div>
            <label htmlFor={`telefono-${pollera.id}`} className={etiqueta}>
              Tu teléfono
            </label>
            <input
              id={`telefono-${pollera.id}`}
              name="clienteTelefono"
              type="tel"
              value={datos.clienteTelefono}
              onChange={(evento) => actualizar("clienteTelefono", evento.target.value)}
              autoComplete="tel"
              required
              placeholder="6123 4567"
              className={campo}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`correo-${pollera.id}`} className={etiqueta}>
            Tu correo electrónico
          </label>
          <input
            id={`correo-${pollera.id}`}
            name="clienteCorreo"
            type="email"
            value={datos.clienteCorreo}
            onChange={(evento) => actualizar("clienteCorreo", evento.target.value)}
            autoComplete="email"
            required
            placeholder="nombre@correo.com"
            className={campo}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className={etiqueta}>Fecha del alquiler</p>
            <p className="mt-1.5 flex h-12 items-center border border-vino/15 bg-white/70 px-3.5 text-sm font-semibold capitalize text-vino">
              {fechaLegible}
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-humo">
              Para cambiarla, cierra esta solicitud y usa “Reservar fecha”.
            </p>
          </div>

          <div>
            <label htmlFor={`modalidad-${pollera.id}`} className={etiqueta}>
              ¿Qué necesitas?
            </label>
            <select
              id={`modalidad-${pollera.id}`}
              name="modalidad"
              value={datos.modalidad}
              onChange={(evento) =>
                actualizar(
                  "modalidad",
                  evento.target.value === "POLLERA_CON_PRENDAS"
                    ? "POLLERA_CON_PRENDAS"
                    : "POLLERA_SOLA",
                )
              }
              className={campo}
            >
              <option value="POLLERA_SOLA">Solo la pollera</option>
              <option value="POLLERA_CON_PRENDAS">Con prendas y tembleques</option>
            </select>
          </div>
        </div>

        <CheckboxConsentimiento idPrefijo={`consent-${pollera.id}`} />

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="submit"
            disabled={pendiente}
            className="boton-lleno !px-5 !py-3 !text-xs disabled:opacity-60"
          >
            {pendiente ? "Enviando..." : "Enviar solicitud"}
          </button>
          <button type="button" onClick={onCerrar} className="boton-contorno !px-5 !py-3 !text-xs">
            Cancelar
          </button>
        </div>

        {!estado.ok && estado.mensaje !== "" && (
          <p role="status" className="text-xs font-medium text-rosa">
            {estado.mensaje}
          </p>
        )}
      </form>

      <ModalExitoReserva
        abierto={modalExitoAbierto}
        mensaje={estado.mensaje}
        onCerrar={cerrarExito}
      />
    </>
  );
}
