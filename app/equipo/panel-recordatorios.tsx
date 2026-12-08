import BotonEnvio from "@/components/BotonEnvio";
import { registrarAvisoForm } from "@/app/actions";
import { recordatorios, type Recordatorio } from "@/lib/laboratorio";
import { listarReservas } from "@/lib/reservas";
import { etiquetaEstado, fechaBonita } from "./formato";

function mensajeRecordatorio(aviso: Recordatorio): string {
  return `Hola ${aviso.reserva.clienteNombre}, te recordamos tu ${aviso.tipo.toLowerCase()} de la pollera ${aviso.reserva.polleraNombre} para el ${fechaBonita(aviso.fecha)}. Cualquier duda, estamos a la orden.`;
}

export default async function PanelRecordatorios() {
  const { reservas, origen } = await listarReservas();
  const avisos = recordatorios(reservas, 7);
  const pendientes = avisos.filter((aviso) => !aviso.avisoEnviado);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-vino">Recordatorios de los próximos 7 días</h2>
          <p className="mt-1 text-sm text-stone-600">
            Avisos de equipo a clienta para pruebas, entregas, devoluciones y reservas.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            {pendientes.length} aviso{pendientes.length === 1 ? "" : "s"} pendiente
            {pendientes.length === 1 ? "" : "s"}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              origen === "real" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"
            }`}
          >
            {origen === "real" ? "Datos conectados" : "Datos de ejemplo"}
          </span>
        </div>
      </div>

      <p className="text-xs text-stone-500">
        Al marcar un aviso se registra en la reserva. Puedes enviarlo por WhatsApp o correo.
      </p>

      {avisos.length === 0 ? (
        <div className="tarjeta tarjeta-suave p-6 text-sm text-stone-600">
          No hay eventos en los próximos 7 días.
        </div>
      ) : (
        <ul className="space-y-3">
          {avisos.map((aviso) => {
            const telefono = aviso.reserva.clienteTelefono.replace(/\D/g, "");
            const texto = mensajeRecordatorio(aviso);
            const asunto = `Recordatorio: ${aviso.tipo.toLowerCase()} de ${aviso.reserva.polleraNombre}`;
            return (
              <li
                key={`${aviso.reserva.id}-${aviso.tipo}-${aviso.fecha}`}
                className="tarjeta tarjeta-suave p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-rosa">
                      {aviso.tipo} · {fechaBonita(aviso.fecha)}
                    </p>
                    <p className="mt-1 font-semibold text-stone-900">
                      {aviso.reserva.clienteNombre}
                    </p>
                    <p className="text-sm text-stone-600">
                      {aviso.reserva.polleraNombre} · {aviso.reserva.clienteTelefono}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-600">
                      {etiquetaEstado(aviso.reserva.estado)}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        aviso.avisoEnviado
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {aviso.avisoEnviado ? "Aviso registrado" : "Aviso pendiente"}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3">
                  <a
                    href={`https://wa.me/${telefono}?text=${encodeURIComponent(texto)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                  >
                    Enviar por WhatsApp
                  </a>
                  {aviso.reserva.clienteCorreo === null ? null : (
                    <a
                      href={`mailto:${aviso.reserva.clienteCorreo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(texto)}`}
                      className="rounded-full border border-vino/20 px-3 py-1 text-xs font-semibold text-vino hover:bg-crema"
                    >
                      Enviar por correo
                    </a>
                  )}
                  <a
                    href={`tel:${aviso.reserva.clienteTelefono}`}
                    className="rounded-full border border-stone-200 px-3 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                  >
                    Llamar
                  </a>
                  {aviso.avisoEnviado ? null : (
                    <form action={registrarAvisoForm}>
                      <input type="hidden" name="id" value={aviso.reserva.id} />
                      <input type="hidden" name="tab" value="recordatorios" />
                      <BotonEnvio
                        pendiente="Registrando..."
                        className="rounded-full border border-stone-200 px-3 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                      >
                        Marcar como avisado
                      </BotonEnvio>
                    </form>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
