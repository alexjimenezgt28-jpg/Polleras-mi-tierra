import { agruparClientes } from "@/lib/laboratorio";
import { listarReservas } from "@/lib/reservas";
import { etiquetaEstado, fechaBonita, formatoPrecio } from "./formato";

export default async function PanelClientes() {
  const { reservas, origen } = await listarReservas();
  const clientes = agruparClientes(reservas);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-vino">Historial de clientas</h2>
          <p className="mt-1 text-sm text-stone-600">
            La ficha cerrada muestra solo el nombre y la cantidad de reservas. Abre una ficha para
            ver contacto, pagos y detalle.
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            origen === "real" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"
          }`}
        >
          {origen === "real" ? "Datos conectados" : "Datos de ejemplo"}
        </span>
      </div>

      {clientes.length === 0 ? (
        <div className="tarjeta tarjeta-suave p-6 text-sm text-stone-600">
          Todavía no hay clientas registradas.
        </div>
      ) : (
        <div className="space-y-3">
          {clientes.map((cliente) => (
            <details key={cliente.clave} className="tarjeta tarjeta-suave p-4">
              <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3">
                <span className="font-semibold text-stone-900">{cliente.nombre}</span>
                <span className="flex items-center gap-2">
                  <span className="rounded-full bg-crema px-3 py-1 text-xs font-semibold text-vino">
                    {cliente.total} reserva{cliente.total === 1 ? "" : "s"}
                  </span>
                  <span aria-hidden="true" className="text-stone-400">
                    ▾
                  </span>
                </span>
              </summary>

              <div className="mt-4 grid gap-3 border-t border-stone-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
                <p className="text-sm text-stone-600">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-stone-500">
                    Teléfono
                  </span>
                  {cliente.telefono}
                </p>
                <p className="text-sm text-stone-600">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-stone-500">
                    Correo
                  </span>
                  {cliente.correo ?? "Sin correo"}
                </p>
                <p className="text-sm text-stone-600">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-stone-500">
                    Última fecha
                  </span>
                  {fechaBonita(cliente.ultimaFecha)}
                </p>
                <p className="text-sm text-stone-600">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-stone-500">
                    Pagado
                  </span>
                  {formatoPrecio.format(cliente.totalPagado)}
                </p>
              </div>

              <div className="mt-3 grid gap-2 text-sm text-stone-600 sm:grid-cols-3">
                <p>
                  Confirmadas: <strong className="text-stone-900">{cliente.confirmadas}</strong>
                </p>
                <p>
                  Pendientes: <strong className="text-stone-900">{cliente.pendientes}</strong>
                </p>
                <p>
                  Devueltas: <strong className="text-stone-900">{cliente.devueltas}</strong>
                </p>
              </div>

              <ul className="mt-4 divide-y divide-vino/10 text-sm">
                {cliente.reservas.map((reserva) => (
                  <li
                    key={reserva.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-2"
                  >
                    <span>
                      {fechaBonita(reserva.fecha)} · {reserva.polleraNombre}
                    </span>
                    <span className="text-xs text-stone-600">
                      {etiquetaEstado(reserva.estado)}
                      {reserva.monto === null ? "" : ` · ${formatoPrecio.format(reserva.monto)}`}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap gap-2 border-t border-stone-100 pt-3">
                <a
                  href={`tel:${cliente.telefono}`}
                  className="rounded-full border border-stone-200 px-3 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                >
                  Llamar
                </a>
                <a
                  href={`https://wa.me/${cliente.telefono.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                >
                  WhatsApp
                </a>
                {cliente.correo === null ? null : (
                  <a
                    href={`mailto:${cliente.correo}`}
                    className="rounded-full border border-vino/20 px-3 py-1 text-xs font-semibold text-vino hover:bg-crema"
                  >
                    Correo
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}
