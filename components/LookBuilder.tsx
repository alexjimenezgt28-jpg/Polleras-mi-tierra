"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { solicitarReserva } from "@/app/actions";
import CheckboxConsentimiento from "@/components/CheckboxConsentimiento";
import FotoPollera from "@/components/FotoPollera";
import ModalExitoReserva from "@/components/ModalExitoReserva";
import type { Pollera } from "@/lib/catalogo";
import {
  ACCESORIOS_LOOK,
  calcularLook,
  resumenLook,
  type ModoLook,
} from "@/lib/look";
import type { Resultado } from "@/lib/reservas";

const estadoInicial: Resultado = { ok: false, mensaje: "" };

const dinero = new Intl.NumberFormat("es-PA", {
  style: "currency",
  currency: "PAB",
  maximumFractionDigits: 2,
});

const campo =
  "mt-1.5 h-11 w-full border border-vino/20 bg-white px-3 text-sm text-tinta outline-none transition placeholder:text-humo/60 focus:border-rosa focus:ring-2 focus:ring-rosa/15";
const etiqueta = "block text-[10px] font-bold uppercase tracking-[0.16em] text-vino";

export default function LookBuilder({
  polleras,
  fechaMinima,
}: {
  polleras: Pollera[];
  fechaMinima: string;
}) {
  const [polleraId, setPolleraId] = useState(polleras[0]?.id ?? "");
  const [modo, setModo] = useState<ModoLook>("sola");
  const [seleccionados, setSeleccionados] = useState<string[]>([]);
  const [estado, action, pendiente] = useActionState(solicitarReserva, estadoInicial);
  const [modalExitoAbierto, setModalExitoAbierto] = useState(false);
  const ultimoMensaje = useRef("");

  const pollera = polleras.find((item) => item.id === polleraId) ?? polleras[0];

  // Muestra confirmación grande al registrar la solicitud desde el Look Builder.
  useEffect(() => {
    if (estado.ok && estado.mensaje !== "" && estado.mensaje !== ultimoMensaje.current) {
      ultimoMensaje.current = estado.mensaje;
      setModalExitoAbierto(true);
    }
  }, [estado]);

  // El total se recalcula en cada cambio para que la clienta vea el efecto al instante.
  const precio = useMemo(
    () => (pollera ? calcularLook(pollera, { modo, accesorios: seleccionados }) : null),
    [pollera, modo, seleccionados],
  );

  if (!pollera || !precio) {
    return (
      <p className="border border-vino/15 bg-white/60 p-6 text-sm text-humo">
        Todavía no hay polleras disponibles para armar un look.
      </p>
    );
  }

  const resumen = resumenLook(pollera.nombre, modo, precio);

  function alternarAccesorio(id: string) {
    setSeleccionados((anteriores) =>
      anteriores.includes(id)
        ? anteriores.filter((elemento) => elemento !== id)
        : [...anteriores, id],
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div className="space-y-6">
        <section className="border border-vino/15 bg-white/60 p-5 sm:p-6">
          <label htmlFor="look-pollera" className={etiqueta}>
            1. Elige la pollera
          </label>
          <select
            id="look-pollera"
            value={pollera.id}
            onChange={(evento) => setPolleraId(evento.target.value)}
            className={campo}
          >
            {polleras.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nombre} · talla {item.talla} · {dinero.format(item.precioSola)} sola
              </option>
            ))}
          </select>

          <div className="mt-4 grid gap-4 sm:grid-cols-[9rem_1fr]">
            <div className="relative aspect-[4/5] overflow-hidden bg-arena">
              <FotoPollera
                src={pollera.imagenUrl}
                alt={`Foto de ${pollera.nombre}`}
                sizes="144px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-oro">
                {pollera.estilo} · {pollera.tecnica}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold leading-tight text-vino">
                {pollera.nombre}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-humo">{pollera.descripcion}</p>
              <p className="mt-2 text-xs font-semibold text-vino">
                Talla {pollera.talla} · {pollera.color}
              </p>
            </div>
          </div>
        </section>

        <section className="border border-vino/15 bg-white/60 p-5 sm:p-6">
          <p className={etiqueta}>2. ¿Sola o con prendas y tembleques?</p>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              aria-pressed={modo === "sola"}
              onClick={() => setModo("sola")}
              className={`border p-4 text-left transition ${
                modo === "sola"
                  ? "border-oro bg-crema ring-1 ring-oro/60"
                  : "border-vino/20 bg-white hover:border-oro/70"
              }`}
            >
              <span className="block text-sm font-semibold text-vino">Solo la pollera</span>
              <span className="mt-1 block font-display text-lg font-semibold text-vino">
                Desde {dinero.format(pollera.precioSola)}
              </span>
              <span className="mt-1 block text-xs text-humo">
                La pieza principal, lista para tu prueba.
              </span>
            </button>
            <button
              type="button"
              aria-pressed={modo === "combo"}
              onClick={() => setModo("combo")}
              className={`border p-4 text-left transition ${
                modo === "combo"
                  ? "border-oro bg-crema ring-1 ring-oro/60"
                  : "border-vino/20 bg-white hover:border-oro/70"
              }`}
            >
              <span className="block text-sm font-semibold text-vino">
                Con prendas y tembleques
              </span>
              <span className="mt-1 block font-display text-lg font-semibold text-vino">
                Desde {dinero.format(pollera.precioCombo)}
              </span>
              <span className="mt-1 block text-xs text-humo">
                Incluye camisa, enagua y tembleques.
              </span>
            </button>
          </div>
        </section>

        <fieldset className="border border-vino/15 bg-white/60 p-5 sm:p-6">
          <legend className="px-1 text-[10px] font-bold uppercase tracking-[0.16em] text-vino">
            3. Suma accesorios
          </legend>
          <div className="mt-2 divide-y divide-vino/10">
            {ACCESORIOS_LOOK.map((accesorio) => {
              const incluido = modo === "combo" && accesorio.incluidoEnCombo;
              const marcado = incluido || seleccionados.includes(accesorio.id);

              return (
                <label
                  key={accesorio.id}
                  className={`flex cursor-pointer items-start gap-3 py-3 ${
                    incluido ? "cursor-default opacity-80" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={marcado}
                    disabled={incluido}
                    onChange={() => alternarAccesorio(accesorio.id)}
                    className="mt-1 size-4 shrink-0 accent-vino"
                  />
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-vino">
                      {accesorio.nombre}
                    </span>
                    <span className="block text-xs leading-relaxed text-humo">
                      {accesorio.descripcion}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-vino">
                    {incluido ? "Incluido" : `+ ${dinero.format(accesorio.precio)}`}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <aside className="border border-oro/45 bg-white/70 p-5 lg:sticky lg:top-24">
        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-rosa">Tu look</p>
        <h2 className="mt-1 font-display text-xl font-semibold leading-tight text-vino">
          {pollera.nombre}
        </h2>

        <ul className="mt-4 space-y-2 border-y border-vino/10 py-4 text-xs text-tinta">
          <li className="flex items-start justify-between gap-3">
            <span>
              Pollera {modo === "combo" ? "con prendas y tembleques" : "sola"}
            </span>
            <span className="shrink-0 font-semibold text-vino">{dinero.format(precio.base)}</span>
          </li>
          {precio.lineas.map((linea) => (
            <li key={linea.id} className="flex items-start justify-between gap-3">
              <span className={linea.incluido ? "text-humo" : ""}>{linea.nombre}</span>
              <span className="shrink-0 font-semibold text-vino">
                {linea.incluido ? "Incluido" : `+ ${dinero.format(linea.precio)}`}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-vino">
            Total del look
          </span>
          <span className="font-display text-2xl font-semibold text-vino">
            Desde {dinero.format(precio.total)}
          </span>
        </div>
        <p className="mt-1 text-[10px] leading-relaxed text-humo">
          El depósito se calcula sobre la pollera. Los accesorios adicionales se suman al total
          del look.
        </p>

        <form action={action} className="mt-5 space-y-3">
          <input type="hidden" name="polleraId" value={pollera.id} />
          <input
            type="hidden"
            name="modalidad"
            value={modo === "combo" ? "POLLERA_CON_PRENDAS" : "POLLERA_SOLA"}
          />
          <input type="hidden" name="accesorios" value={resumen} />

          <div>
            <label htmlFor="look-fecha" className={etiqueta}>
              Fecha del alquiler
            </label>
            <input
              id="look-fecha"
              name="fecha"
              type="date"
              min={fechaMinima}
              required
              className={campo}
            />
          </div>
          <div>
            <label htmlFor="look-nombre" className={etiqueta}>
              Tu nombre
            </label>
            <input
              id="look-nombre"
              name="clienteNombre"
              autoComplete="name"
              required
              placeholder="Nombre y apellido"
              className={campo}
            />
          </div>
          <div>
            <label htmlFor="look-telefono" className={etiqueta}>
              Tu teléfono
            </label>
            <input
              id="look-telefono"
              name="clienteTelefono"
              type="tel"
              autoComplete="tel"
              required
              placeholder="6123 4567"
              className={campo}
            />
          </div>
          <div>
            <label htmlFor="look-correo" className={etiqueta}>
              Tu correo
            </label>
            <input
              id="look-correo"
              name="clienteCorreo"
              type="email"
              autoComplete="email"
              required
              placeholder="nombre@correo.com"
              className={campo}
            />
          </div>

          <CheckboxConsentimiento idPrefijo="look" />

          <button
            type="submit"
            disabled={pendiente}
            className="boton-lleno w-full !px-5 !py-3 !text-xs disabled:opacity-60"
          >
            {pendiente ? "Enviando..." : "Solicitar este look"}
          </button>

          {!estado.ok && estado.mensaje !== "" && (
            <p role="status" className="text-xs font-medium text-rosa">
              {estado.mensaje}
            </p>
          )}
        </form>

        <ModalExitoReserva
          abierto={modalExitoAbierto}
          mensaje={estado.mensaje}
          onCerrar={() => setModalExitoAbierto(false)}
        />
      </aside>
    </div>
  );
}
