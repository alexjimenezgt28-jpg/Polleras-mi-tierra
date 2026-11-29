"use client";

import { useActionState, useState } from "react";
import { solicitarReserva } from "@/app/actions";
import type { Pollera } from "@/lib/catalogo";
import type { Resultado } from "@/lib/reservas";

const estadoInicial: Resultado = { ok: false, mensaje: "" };

type DatosFormulario = {
  clienteNombre: string;
  clienteTelefono: string;
  clienteCorreo: string;
  fecha: string;
  modalidad: "POLLERA_SOLA" | "POLLERA_CON_PRENDAS";
};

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
    fecha,
    modalidad: "POLLERA_SOLA",
  });

  function actualizar(clave: keyof DatosFormulario, valor: string) {
    setDatos((anteriores) => ({ ...anteriores, [clave]: valor }));
  }

  return (
    <form
      action={action}
      className="mt-5 space-y-3 rounded-2xl border border-oro/30 bg-crema/70 p-4"
    >
      <input type="hidden" name="polleraId" value={pollera.id} />
      <p className="font-display text-lg text-vino">Solicitar {pollera.nombre}</p>
      <p className="text-xs leading-relaxed text-stone-600">
        Si el correo fue enviado a la sección de Spam, márcalo como “No es spam”. Dentro del correo encontrarás el botón “Confirmar que vi el correo de reserva”: al tocarlo se envía un mensaje al equipo de trabajo de Polleras de Mi Tierra para que sepan que ya lo viste. El equipo de trabajo de Polleras de Mi Tierra confirma que su reserva fue hecha de forma exitosa. Agradecemos su confianza.
      </p>

      <div>
        <label
          htmlFor={`nombre-${pollera.id}`}
          className="block text-xs font-bold text-vino"
        >
          Tu nombre
        </label>
        <input
          id={`nombre-${pollera.id}`}
          name="clienteNombre"
          value={datos.clienteNombre}
          onChange={(evento) => actualizar("clienteNombre", evento.target.value)}
          autoComplete="name"
          required
          className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-rosa focus:ring-2 focus:ring-rosa/20"
        />
      </div>

      <div>
        <label
          htmlFor={`telefono-${pollera.id}`}
          className="block text-xs font-bold text-vino"
        >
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
          className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-rosa focus:ring-2 focus:ring-rosa/20"
        />
      </div>

      <div>
        <label
          htmlFor={`correo-${pollera.id}`}
          className="block text-xs font-bold text-vino"
        >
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
          className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-rosa focus:ring-2 focus:ring-rosa/20"
        />
      </div>

      <div>
        <label
          htmlFor={`fecha-${pollera.id}`}
          className="block text-xs font-bold text-vino"
        >
          Fecha del alquiler
        </label>
        <input
          id={`fecha-${pollera.id}`}
          name="fecha"
          type="date"
          value={datos.fecha}
          onChange={(evento) => actualizar("fecha", evento.target.value)}
          required
          className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-rosa focus:ring-2 focus:ring-rosa/20"
        />
      </div>

      <div>
        <label
          htmlFor={`modalidad-${pollera.id}`}
          className="block text-xs font-bold text-vino"
        >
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
          className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-rosa focus:ring-2 focus:ring-rosa/20"
        >
          <option value="POLLERA_SOLA">Solo la pollera</option>
          <option value="POLLERA_CON_PRENDAS">Con prendas y tembleques</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={pendiente}
          className="boton-lleno !px-4 !py-2 !text-xs disabled:opacity-60"
        >
          {pendiente ? "Enviando..." : "Enviar solicitud"}
        </button>
        <button
          type="button"
          onClick={onCerrar}
          className="boton-contorno !px-4 !py-2 !text-xs"
        >
          Cancelar
        </button>
      </div>

      {estado.mensaje !== "" && (
        <p
          role="status"
          className={`text-xs font-medium ${estado.ok ? "text-emerald-800" : "text-rosa"}`}
        >
          {estado.mensaje}
        </p>
      )}
    </form>
  );
}
