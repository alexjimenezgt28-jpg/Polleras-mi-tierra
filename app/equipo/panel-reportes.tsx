import { obtenerPolleras } from "@/lib/catalogo-db";
import { generarReporte } from "@/lib/laboratorio";
import { listarReservas } from "@/lib/reservas";
import { formatoPrecio, mesBonito } from "./formato";

export default async function PanelReportes() {
  const [{ reservas, origen }, { polleras }] = await Promise.all([
    listarReservas(),
    obtenerPolleras(),
  ]);
  const reporte = generarReporte(reservas, polleras);
  const maxMes = Math.max(1, ...reporte.porMes.map((item) => item.total));
  const maxPollera = Math.max(1, ...reporte.topPolleras.map((item) => item.total));

  const resumen = [
    ["Reservas", reporte.total],
    ["Confirmadas", reporte.confirmadas],
    ["Pendientes", reporte.pendientes],
    ["Próximas 7 días", reporte.proximas7],
  ] as const;

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-vino">Panel de reportes</h2>
          <p className="mt-1 text-sm text-stone-600">
            Resumen del negocio con datos reales o de ejemplo.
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

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {resumen.map(([etiqueta, valor]) => (
          <div key={etiqueta} className="tarjeta tarjeta-suave p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              {etiqueta}
            </p>
            <p className="mt-2 text-2xl font-semibold text-vino">{valor}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="tarjeta tarjeta-suave p-5">
          <h3 className="text-sm font-bold uppercase tracking-wide text-stone-500">
            Ingresos de depósitos
          </h3>
          <p className="mt-1 font-display text-2xl text-vino">
            {formatoPrecio.format(reporte.ingresoConfirmado)}
          </p>
          <p className="text-xs text-stone-500">
            {reporte.devueltas} devuelta(s) · {reporte.cerradas} cerrada(s)
          </p>
        </div>

        <div className="tarjeta tarjeta-suave p-5">
          <h3 className="text-sm font-bold uppercase tracking-wide text-stone-500">
            Polleras más pedidas
          </h3>
          {reporte.topPolleras.length === 0 ? (
            <p className="mt-2 text-sm text-stone-500">Sin datos todavía.</p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm">
              {reporte.topPolleras.map((item) => (
                <li key={item.nombre} className="flex items-center gap-2">
                  <span className="w-40 shrink-0 truncate text-stone-700">{item.nombre}</span>
                  <span
                    className="h-2 rounded-full bg-rosa"
                    style={{ width: `${(item.total / maxPollera) * 100}%` }}
                  />
                  <span className="text-xs text-stone-500">{item.total}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="tarjeta tarjeta-suave p-5">
          <h3 className="text-sm font-bold uppercase tracking-wide text-stone-500">
            Reservas por mes
          </h3>
          {reporte.porMes.length === 0 ? (
            <p className="mt-2 text-sm text-stone-500">Sin datos todavía.</p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm">
              {reporte.porMes.map((item) => (
                <li key={item.mes} className="flex items-center gap-2">
                  <span className="w-28 shrink-0 text-stone-700">{mesBonito(item.mes)}</span>
                  <span
                    className="h-2 rounded-full bg-vino"
                    style={{ width: `${(item.total / maxMes) * 100}%` }}
                  />
                  <span className="text-xs text-stone-500">{item.total}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="tarjeta tarjeta-suave p-5">
          <h3 className="text-sm font-bold uppercase tracking-wide text-stone-500">
            Ocupación próximos {reporte.ocupacion.length} días
          </h3>
          <ul className="mt-2 grid grid-cols-2 gap-1 text-xs text-stone-600">
            {reporte.ocupacion.map((dia) => (
              <li key={dia.fecha} className="flex items-center justify-between gap-2">
                <span>{dia.fecha}</span>
                <span className={dia.ocupadas > 0 ? "font-semibold text-vino" : ""}>
                  {dia.ocupadas}/{dia.total}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
