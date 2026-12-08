import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import BotonEnvio from "@/components/BotonEnvio";
import BotonVolver from "@/components/BotonVolver";
import CheckboxConsentimiento from "@/components/CheckboxConsentimiento";
import {
  agendarMantenimientoForm,
  marcarRecordatorioForm,
  quitarMantenimientoForm,
  solicitarCitaPruebaForm,
} from "@/app/acciones-laboratorio";
import type { Pollera } from "@/lib/catalogo";
import { accesoValido } from "@/lib/acceso";
import { obtenerPolleras } from "@/lib/catalogo-db";
import { hoyPanama, sumarDias } from "@/lib/fechas";
import type { Reserva } from "@/lib/memoria";
import {
  agruparClientes,
  citasPrueba,
  disponiblesEn,
  estaOcupada,
  generarReporte,
  mantenimientoDe,
  mantenimientos,
  recordatorios,
} from "@/lib/laboratorio";
import { listarReservas } from "@/lib/reservas";

export const instant = false;

const dinero = new Intl.NumberFormat("es-PA", {
  style: "currency",
  currency: "PAB",
});

function fechaBonita(fecha: string): string {
  const valor = new Date(`${fecha}T12:00:00Z`);
  if (Number.isNaN(valor.getTime())) {
    return fecha;
  }
  return valor.toLocaleDateString("es-PA", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function mesBonito(mes: string): string {
  const valor = new Date(`${mes}-01T12:00:00Z`);
  if (Number.isNaN(valor.getTime())) {
    return mes;
  }
  return valor.toLocaleDateString("es-PA", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  });
}

function etiquetaEstado(estado: Reserva["estado"]): string {
  if (estado === "CONFIRMADA") return "Confirmada";
  if (estado === "CANCELADA") return "Cerrada";
  if (estado === "DEVUELTA") return "Devuelta";
  return "Pendiente";
}

function estadoPollera(
  pollera: Pollera,
  fecha: string,
  reservas: Reserva[],
): { texto: string; clase: string } {
  if (mantenimientoDe(pollera.id, fecha)) {
    return { texto: "Mantenimiento", clase: "bg-amber-100 text-amber-900" };
  }
  if (estaOcupada(pollera, fecha, reservas)) {
    return { texto: "Ocupada", clase: "bg-rose-100 text-rose-900" };
  }
  return { texto: "Disponible", clase: "bg-emerald-100 text-emerald-900" };
}

function Seccion({
  id,
  numero,
  titulo,
  descripcion,
  children,
}: {
  id: string;
  numero: string;
  titulo: string;
  descripcion: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="tarjeta scroll-mt-24 p-6">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-rosa">
        Prototipo {numero}
      </p>
      <h2 className="mt-1 font-display text-2xl text-vino">{titulo}</h2>
      <p className="mt-1 text-sm text-stone-600">{descripcion}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Campo({
  etiqueta,
  children,
}: {
  etiqueta: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium text-stone-700">
      <span>{etiqueta}</span>
      {children}
    </label>
  );
}

const claseCampo =
  "rounded-lg border border-vino/15 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-rosa";

export default async function Laboratorio({
  searchParams,
}: {
  searchParams: Promise<{ fecha?: string; mensaje?: string | string[] }>;
}) {
  // El laboratorio muestra datos personales y financieros reales: exige sesión del equipo.
  const almacen = await cookies();
  if (!accesoValido(almacen.get("equipo_acceso")?.value)) {
    redirect("/equipo");
  }

  const { fecha: fechaParam, mensaje } = await searchParams;
  const hoy = hoyPanama();
  const fecha =
    fechaParam !== undefined && /^\d{4}-\d{2}-\d{2}$/.test(fechaParam) ? fechaParam : hoy;
  const aviso = Array.isArray(mensaje) ? mensaje[0] : mensaje;

  const [{ polleras, origen }, { reservas }] = await Promise.all([
    obtenerPolleras(),
    listarReservas(),
  ]);

  const disponibles = disponiblesEn(fecha, polleras, reservas);
  const clientes = agruparClientes(reservas);
  const avisos = recordatorios(reservas);
  const reporte = generarReporte(reservas, polleras);
  const citas = [...citasPrueba].sort(
    (a, b) => `${a.fecha} ${a.hora}`.localeCompare(`${b.fecha} ${b.hora}`),
  );
  const bloqueos = [...mantenimientos].sort((a, b) => a.desde.localeCompare(b.desde));
  const maxMes = Math.max(1, ...reporte.porMes.map((item) => item.total));
  const maxPollera = Math.max(1, ...reporte.topPolleras.map((item) => item.total));

  return (
    <main id="contenido" className="mx-auto w-full max-w-6xl px-4 py-10">
      <header className="rounded-2xl bg-vino px-6 py-8 text-crema">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-oro">
              Solo puerto 3000 · prototipo
            </p>
            <h1 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">
              Laboratorio de ideas
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-crema/85">
              Seis mejoras para probar y aprobar antes de pasarlas a la versión real (3001).
              Los datos viven en memoria y se reinician al detener el servidor.
            </p>
          </div>
          <BotonVolver
            href="/equipo"
            destino="el área del equipo"
            variante="claro"
            className="rounded-full border border-crema/40 px-4 py-2 text-crema hover:bg-crema/10"
          />
        </div>
        <nav className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
          {[
            ["calendario", "1. Calendario público"],
            ["citas", "2. Citas de prueba"],
            ["mantenimiento", "3. Limpieza"],
            ["recordatorios", "4. Recordatorios"],
            ["historial", "5. Historial"],
            ["reportes", "6. Reportes"],
          ].map(([ancla, texto]) => (
            <a
              key={ancla}
              href={`#${ancla}`}
              className="rounded-full bg-crema/10 px-3 py-1.5 hover:bg-crema/20"
            >
              {texto}
            </a>
          ))}
        </nav>
      </header>

      {aviso ? (
        <p className="mt-5 rounded-xl border border-rosa/30 bg-rose-50 px-4 py-3 text-sm font-medium text-vino">
          {aviso}
        </p>
      ) : null}

      <p className="mt-4 text-xs text-stone-500">
        Datos de ejemplo: {origen === "ejemplo" ? "sí (memoria)" : "leyendo la base de datos"} ·
        Polleras: {polleras.length} · Reservas: {reservas.length}
      </p>

      <div className="mt-6 space-y-6">
        <Seccion
          id="calendario"
          numero="1"
          titulo="Calendario público de disponibilidad"
          descripcion="La clienta elige una fecha y ve qué polleras están libres, ocupadas o en mantenimiento, sin entrar al panel del equipo."
        >
          <form method="get" className="flex flex-wrap items-end gap-3">
            <Campo etiqueta="Fecha a consultar">
              <input
                type="date"
                name="fecha"
                defaultValue={fecha}
                min={hoy}
                className={claseCampo}
              />
            </Campo>
            <button
              type="submit"
              className="rounded-full bg-vino px-4 py-2 text-sm font-semibold text-crema hover:bg-rosa"
            >
              Ver disponibilidad
            </button>
            <Link
              href="/laboratorio"
              className="rounded-full border border-vino/20 px-4 py-2 text-sm font-semibold text-vino hover:bg-rose-50"
            >
              Hoy
            </Link>
          </form>

          <p className="mt-4 text-sm text-stone-700">
            <strong>{fechaBonita(fecha)}</strong> · {disponibles.length} de {polleras.length}{" "}
            polleras disponibles.
          </p>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th className="py-2 pr-3">Pollera</th>
                  <th className="py-2 pr-3">Talla</th>
                  <th className="py-2 pr-3">Precio sola</th>
                  <th className="py-2">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-vino/10">
                {polleras.map((pollera) => {
                  const estado = estadoPollera(pollera, fecha, reservas);
                  return (
                    <tr key={pollera.id}>
                      <td className="py-2 pr-3 font-medium text-stone-900">{pollera.nombre}</td>
                      <td className="py-2 pr-3 text-stone-600">{pollera.talla}</td>
                      <td className="py-2 pr-3 text-stone-600">{dinero.format(pollera.precioSola)}</td>
                      <td className="py-2">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${estado.clase}`}>
                          {estado.texto}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Seccion>

        <Seccion
          id="citas"
          numero="2"
          titulo="Citas de prueba en línea"
          descripcion="Formulario público para que la clienta aparte una prueba sin llamar. Las citas quedan listadas abajo para el equipo."
        >
          <form action={solicitarCitaPruebaForm} className="grid gap-3 sm:grid-cols-2">
            <Campo etiqueta="Pollera de interés">
              <select name="polleraId" className={claseCampo} required>
                <option value="">Escoge una pollera</option>
                {polleras.map((pollera) => (
                  <option key={pollera.id} value={pollera.id}>
                    {pollera.nombre} · {pollera.talla}
                  </option>
                ))}
              </select>
            </Campo>
            <Campo etiqueta="Nombre completo">
              <input name="clienteNombre" className={claseCampo} required />
            </Campo>
            <Campo etiqueta="Teléfono">
              <input name="clienteTelefono" className={claseCampo} inputMode="tel" required />
            </Campo>
            <Campo etiqueta="Correo">
              <input name="clienteCorreo" type="email" className={claseCampo} required />
            </Campo>
            <Campo etiqueta="Fecha de la prueba">
              <input type="date" name="fecha" min={hoy} defaultValue={sumarDias(hoy, 1)} className={claseCampo} required />
            </Campo>
            <Campo etiqueta="Hora">
              <input type="time" name="hora" defaultValue="10:00" className={claseCampo} required />
            </Campo>
            <div className="sm:col-span-2">
              <Campo etiqueta="Notas (opcional)">
                <textarea name="notas" rows={2} className={claseCampo} />
              </Campo>
            </div>
            <div className="sm:col-span-2">
              <CheckboxConsentimiento idPrefijo="consent-cita" variante="equipo" />
            </div>
            <div className="sm:col-span-2">
              <BotonEnvio
                pendiente="Agendando..."
                className="rounded-full bg-vino px-5 py-2 text-sm font-semibold text-crema hover:bg-rosa"
              >
                Solicitar cita de prueba
              </BotonEnvio>
            </div>
          </form>

          <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-stone-500">
            Citas anotadas ({citas.length})
          </h3>
          {citas.length === 0 ? (
            <p className="mt-2 text-sm text-stone-500">Todavía no hay citas en este prototipo.</p>
          ) : (
            <ul className="mt-2 divide-y divide-vino/10">
              {citas.map((cita) => (
                <li key={cita.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
                  <span>
                    <strong>{fechaBonita(cita.fecha)}</strong> · {cita.hora} · {cita.clienteNombre} ·{" "}
                    {cita.polleraNombre}
                  </span>
                  <a
                    href={`https://wa.me/${cita.clienteTelefono.replace(/\D/g, "")}`}
                    className="text-xs font-semibold text-vino hover:underline"
                  >
                    WhatsApp
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Seccion>

        <Seccion
          id="mantenimiento"
          numero="3"
          titulo="Limpieza y mantenimiento"
          descripcion="Bloquea una pollera por limpieza, reparación o revisión. En esas fechas el calendario público la marca como no disponible."
        >
          <form action={agendarMantenimientoForm} className="grid gap-3 sm:grid-cols-2">
            <Campo etiqueta="Pollera">
              <select name="polleraId" className={claseCampo} required>
                <option value="">Escoge una pollera</option>
                {polleras.map((pollera) => (
                  <option key={pollera.id} value={pollera.id}>
                    {pollera.nombre} · {pollera.talla}
                  </option>
                ))}
              </select>
            </Campo>
            <Campo etiqueta="Motivo">
              <input name="motivo" className={claseCampo} placeholder="Limpieza, reparación..." />
            </Campo>
            <Campo etiqueta="Desde">
              <input type="date" name="desde" defaultValue={hoy} className={claseCampo} required />
            </Campo>
            <Campo etiqueta="Hasta">
              <input type="date" name="hasta" defaultValue={sumarDias(hoy, 2)} className={claseCampo} required />
            </Campo>
            <div className="sm:col-span-2">
              <BotonEnvio
                pendiente="Guardando..."
                className="rounded-full bg-vino px-5 py-2 text-sm font-semibold text-crema hover:bg-rosa"
              >
                Bloquear fechas
              </BotonEnvio>
            </div>
          </form>

          <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-stone-500">
            Bloqueos activos ({bloqueos.length})
          </h3>
          {bloqueos.length === 0 ? (
            <p className="mt-2 text-sm text-stone-500">No hay mantenimientos agendados.</p>
          ) : (
            <ul className="mt-2 divide-y divide-vino/10">
              {bloqueos.map((bloqueo) => (
                <li key={bloqueo.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
                  <span>
                    <strong>{bloqueo.polleraNombre}</strong> · {bloqueo.desde} a {bloqueo.hasta} ·{" "}
                    {bloqueo.motivo}
                  </span>
                  <form action={quitarMantenimientoForm}>
                    <input type="hidden" name="id" value={bloqueo.id} />
                    <BotonEnvio
                      pendiente="Quitando..."
                      className="rounded-full border border-rose-200 px-3 py-1 text-xs font-semibold text-vino hover:bg-rose-50"
                    >
                      Quitar
                    </BotonEnvio>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </Seccion>

        <Seccion
          id="recordatorios"
          numero="4"
          titulo="Recordatorios automáticos"
          descripcion="Junta pruebas, entregas, devoluciones y reservas de los próximos 7 días, y marca cuáles ya se avisaron."
        >
          {avisos.length === 0 ? (
            <p className="text-sm text-stone-500">No hay eventos en los próximos 7 días.</p>
          ) : (
            <ul className="space-y-2">
              {avisos.map((avisoItem) => {
                const texto = `Hola ${avisoItem.reserva.clienteNombre}, te recordamos tu ${avisoItem.tipo.toLowerCase()} de la pollera ${avisoItem.reserva.polleraNombre} para el ${avisoItem.fecha}.`;
                return (
                  <li
                    key={`${avisoItem.reserva.id}-${avisoItem.tipo}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-vino/10 bg-crema/70 p-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-stone-900">
                        {avisoItem.tipo} · {fechaBonita(avisoItem.fecha)}
                      </p>
                      <p className="text-stone-600">
                        {avisoItem.reserva.clienteNombre} · {avisoItem.reserva.polleraNombre}
                      </p>
                      <p className="text-xs text-stone-500">
                        {avisoItem.avisoEnviado ? "Aviso ya registrado" : "Aviso pendiente"}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`https://wa.me/${avisoItem.reserva.clienteTelefono.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                      >
                        WhatsApp
                      </a>
                      {avisoItem.avisoEnviado ? null : (
                        <form action={marcarRecordatorioForm}>
                          <input type="hidden" name="id" value={avisoItem.reserva.id} />
                          <BotonEnvio
                            pendiente="Registrando..."
                            className="rounded-full border border-stone-200 px-3 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                          >
                            Ya avisé
                          </BotonEnvio>
                        </form>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Seccion>

        <Seccion
          id="historial"
          numero="5"
          titulo="Historial de clientas"
          descripcion="Agrupa las reservas por clienta (nombre y teléfono) para ver cuántas veces ha alquilado, cuánto ha pagado y su última fecha."
        >
          {clientes.length === 0 ? (
            <p className="text-sm text-stone-500">Todavía no hay clientas registradas.</p>
          ) : (
            <div className="space-y-3">
              {clientes.map((cliente) => (
                <details
                  key={cliente.clave}
                  className="rounded-xl border border-vino/10 bg-crema/70 p-4"
                >
                  <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-stone-900">
                      {cliente.nombre} · {cliente.telefono}
                    </span>
                    <span className="text-xs text-stone-600">
                      {cliente.total} reserva(s) · última {cliente.ultimaFecha}
                    </span>
                  </summary>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    <p className="text-sm text-stone-600">
                      Confirmadas: <strong>{cliente.confirmadas}</strong>
                    </p>
                    <p className="text-sm text-stone-600">
                      Pendientes: <strong>{cliente.pendientes}</strong>
                    </p>
                    <p className="text-sm text-stone-600">
                      Pagado: <strong>{dinero.format(cliente.totalPagado)}</strong>
                    </p>
                  </div>
                  {cliente.correo ? (
                    <p className="mt-2 text-xs text-stone-500">Correo: {cliente.correo}</p>
                  ) : null}
                  <ul className="mt-3 divide-y divide-vino/10 text-sm">
                    {cliente.reservas.map((reserva) => (
                      <li key={reserva.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                        <span>
                          {fechaBonita(reserva.fecha)} · {reserva.polleraNombre}
                        </span>
                        <span className="text-xs text-stone-600">
                          {etiquetaEstado(reserva.estado)}
                          {reserva.monto === null ? "" : ` · ${dinero.format(reserva.monto)}`}
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          )}
        </Seccion>

        <Seccion
          id="reportes"
          numero="6"
          titulo="Panel de reportes"
          descripcion="Resumen rápido del negocio: reservas por estado, ingresos de depósitos, polleras más pedidas y ocupación de los próximos días."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Reservas", reporte.total],
              ["Confirmadas", reporte.confirmadas],
              ["Pendientes", reporte.pendientes],
              ["Próximas 7 días", reporte.proximas7],
            ].map(([etiqueta, valor]) => (
              <div key={String(etiqueta)} className="rounded-xl border border-vino/10 bg-crema/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {etiqueta}
                </p>
                <p className="mt-1 font-display text-2xl text-vino">{valor}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-vino/10 bg-crema/70 p-4">
              <h3 className="text-sm font-bold uppercase tracking-wide text-stone-500">
                Ingresos de depósitos
              </h3>
              <p className="mt-1 font-display text-2xl text-vino">
                {dinero.format(reporte.ingresoConfirmado)}
              </p>
              <p className="text-xs text-stone-500">
                {reporte.devueltas} devuelta(s) · {reporte.cerradas} cerrada(s)
              </p>
            </div>
            <div className="rounded-xl border border-vino/10 bg-crema/70 p-4">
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
                      <span className="h-2 rounded-full bg-rosa" style={{ width: `${(item.total / maxPollera) * 100}%` }} />
                      <span className="text-xs text-stone-500">{item.total}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-vino/10 bg-crema/70 p-4">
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
                      <span className="h-2 rounded-full bg-vino" style={{ width: `${(item.total / maxMes) * 100}%` }} />
                      <span className="text-xs text-stone-500">{item.total}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="rounded-xl border border-vino/10 bg-crema/70 p-4">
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
        </Seccion>
      </div>

      <footer className="mt-8 rounded-xl border border-vino/10 bg-arena/60 p-4 text-xs text-stone-600">
        Prototipo para revisar en <strong>localhost:3000/laboratorio</strong>. Cuando lo apruebes,
        se implementa en la versión real (3001) con pruebas y commits.
      </footer>
    </main>
  );
}
