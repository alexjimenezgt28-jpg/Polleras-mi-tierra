"use client";

import { useEffect, useState } from "react";

export type NotificacionVista = {
  id: string;
  tipo: string;
  mensaje: string;
  correo: string | null;
  clienteNombre: string;
  polleraNombre: string;
  fechaReserva: string;
  reservaId: string | null;
  origen: string;
  leida: boolean;
  creadaEn: string;
};

type Respuesta = {
  notificaciones: NotificacionVista[];
  origen: "real" | "ejemplo";
  actualizadoEn: string;
};

function fechaBonita(iso: string): string {
  const [anio, mes, dia] = iso.slice(0, 10).split("-");
  if (anio === undefined || mes === undefined || dia === undefined) return iso;
  return `${dia}/${mes}/${anio}`;
}

function horaBonita(iso: string): string {
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return "";
  return fecha.toLocaleString("es-PA", {
    timeZone: "America/Panama",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

// Se actualiza cada 10 segundos para que el equipo vea las confirmaciones sin
// recargar la página; al desmontar la pestaña se detiene el sondeo.
export default function PanelNotificaciones({
  inicial,
  origenInicial,
}: {
  inicial: NotificacionVista[];
  origenInicial: "real" | "ejemplo";
}) {
  const [notificaciones, setNotificaciones] = useState(inicial);
  const [origen, setOrigen] = useState<"real" | "ejemplo">(origenInicial);
  const [actualizado, setActualizado] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    async function cargar() {
      try {
        const respuesta = await fetch("/api/notificaciones", { cache: "no-store" });
        if (!respuesta.ok) {
          throw new Error("No se pudieron cargar las notificaciones.");
        }
        const datos = (await respuesta.json()) as Respuesta;
        if (!activo) return;
        setNotificaciones(datos.notificaciones);
        setOrigen(datos.origen);
        setActualizado(datos.actualizadoEn);
        setError("");
      } catch {
        if (!activo) return;
        setError("No pudimos actualizar la lista. Revisa la conexión e intenta de nuevo.");
      }
    }

    cargar();
    const intervalo = window.setInterval(cargar, 10_000);
    return () => {
      activo = false;
      window.clearInterval(intervalo);
    };
  }, []);

  return (
    <section aria-labelledby="titulo-notificaciones">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="titulo-notificaciones" className="text-2xl font-semibold text-vino">
            Confirmaciones recientes
          </h2>
          <p className="mt-1 text-base text-stone-700">
            Aquí aparecen las clientas que confirmaron su reserva desde el correo.
          </p>
        </div>
        <span
          className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-900"
          role="status"
          aria-live="polite"
        >
          En vivo · cada 10 segundos
        </span>
      </div>

      {error !== "" && (
        <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-base text-amber-900">
          {error}
        </p>
      )}

      <p className="mb-4 text-sm text-stone-600">
        {notificaciones.length === 0
          ? "Todavía no hay confirmaciones."
          : `${notificaciones.length} confirmación${notificaciones.length === 1 ? "" : "es"} registrada${notificaciones.length === 1 ? "" : "s"}.`}
        {actualizado === "" ? "" : ` Última revisión: ${horaBonita(actualizado)}.`}
        {origen === "real" ? "" : " Mostrando datos de ejemplo."}
      </p>

      {notificaciones.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-vino/20 bg-white p-6 text-base leading-relaxed text-gray-700">
          Cuando una clienta toque el botón del correo, su confirmación aparecerá en esta lista.
        </p>
      ) : (
        <ul className="space-y-4">
          {notificaciones.map((notificacion) => (
            <li
              key={notificacion.id}
              className="rounded-2xl border border-vino/10 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="text-lg font-semibold leading-snug text-gray-900">
                  {notificacion.clienteNombre} confirmó su reserva para{" "}
                  {notificacion.polleraNombre}
                </p>
                {!notificacion.leida && (
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-900">
                    Nueva
                  </span>
                )}
              </div>

              <dl className="mt-4 grid gap-3 text-base sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-gray-600">
                    Correo de la clienta
                  </dt>
                  <dd className="mt-1 text-gray-900">
                    {notificacion.correo === null ? (
                      "Sin correo registrado"
                    ) : (
                      <a
                        href={`mailto:${notificacion.correo}`}
                        className="text-rose-800 underline"
                      >
                        {notificacion.correo}
                      </a>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-gray-600">
                    Fecha de la reserva
                  </dt>
                  <dd className="mt-1 text-gray-900">{fechaBonita(notificacion.fechaReserva)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-gray-600">
                    Confirmada el
                  </dt>
                  <dd className="mt-1 text-gray-900">{horaBonita(notificacion.creadaEn)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-gray-600">
                    Reserva
                  </dt>
                  <dd className="mt-1 break-all text-gray-900">
                    {notificacion.reservaId ?? "sin identificador"}
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
