import Link from "next/link";
import { cookies } from "next/headers";
import BotonAccion from "@/components/BotonAccion";
import BotonEnvio from "@/components/BotonEnvio";
import BotonVolver from "@/components/BotonVolver";
import CheckboxConsentimiento from "@/components/CheckboxConsentimiento";
import {
  cancelarReservaForm,
  confirmarDepositoForm,
  editarSolicitudForm,
  entrarEquipo,
  marcarDevueltaForm,
  nuevaReservaForm,
  reenviarCorreoForm,
  salirEquipo,
} from "@/app/actions";
import { accesoValido, codigoEquipo } from "@/lib/acceso";
import { obtenerPolleras } from "@/lib/catalogo-db";
import { fechaMinimaReserva } from "@/lib/fechas";
import { listarNotificaciones } from "@/lib/notificaciones";
import { listarReservas, type EstadoReserva } from "@/lib/reservas";
import PanelClientes from "./panel-clientes";
import PanelNotificaciones from "./panel-notificaciones";
import PanelRecordatorios from "./panel-recordatorios";
import PanelReportes from "./panel-reportes";
import { etiquetaEstado, fechaBonita, formatoPrecio } from "./formato";

export const instant = false;

const tabsEquipo = [
  "reservas",
  "notificaciones",
  "recordatorios",
  "clientas",
  "reportes",
] as const;
type TabEquipo = (typeof tabsEquipo)[number];

const etiquetasTabs: Record<TabEquipo, string> = {
  reservas: "Reservas",
  notificaciones: "Notificaciones",
  recordatorios: "Recordatorios",
  clientas: "Clientas",
  reportes: "Reportes",
};

function aviso(mensaje: string | string[] | undefined): string {
  const valor = Array.isArray(mensaje) ? mensaje[0] : mensaje;
  if (valor === undefined) {
    return "";
  }
  if (valor === "configura") {
    return "Agrega CODIGO_EQUIPO=tu-clave en el archivo .env para poder entrar.";
  }
  if (valor === "incorrecto") {
    return "Ese código no es correcto.";
  }
  if (valor === "datos") {
    return "Revisa los datos escritos: nombre, fecha, teléfono, correo y monto si aplica.";
  }
  return valor;
}

function horaBonita(valor: string | null): string {
  if (valor === null) {
    return "";
  }
  return new Date(valor).toLocaleString("es-PA", {
    timeZone: "America/Panama",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default async function Equipo({
  searchParams,
}: {
  searchParams: Promise<{
    mensaje?: string | string[];
    q?: string;
    estado?: string;
    tab?: string;
  }>;
}) {
  const { mensaje, q, estado: estadoParam, tab: tabParam } = await searchParams;
  const estadosValidos = new Set(["TODOS", "PENDIENTE", "CONFIRMADA", "DEVUELTA", "CANCELADA"]);
  const estado =
    estadoParam !== undefined && estadosValidos.has(estadoParam) ? estadoParam : "TODOS";
  const tab: TabEquipo =
    tabParam !== undefined && tabsEquipo.includes(tabParam as TabEquipo)
      ? (tabParam as TabEquipo)
      : "reservas";
  const noticia = aviso(mensaje);
  const hayCodigo = codigoEquipo() !== "";
  const almacen = await cookies();
  const autorizado = accesoValido(almacen.get("equipo_acceso")?.value);
  // La lista inicial evita que la pestaña se muestre vacía mientras llega el
  // primer sondeo del panel en vivo.
  const notificacionesIniciales =
    autorizado && tab === "notificaciones" ? await listarNotificaciones(30) : null;

  return (
    <div className="equipo lienzo min-h-screen text-tinta">
      <header className="border-b border-vino/10 bg-white/85 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <BotonVolver href="/" destino="Inicio" className="mb-4" />
          <p className="text-sm font-semibold uppercase tracking-widest text-vino">
            Uso interno
          </p>
          <h1 className="mt-2 font-display text-4xl text-vino">Área del equipo</h1>
          <p className="mt-2 text-stone-600">
            Aquí se ven las solicitudes y se confirma cuando llega el depósito.
          </p>
          <p className="mt-1 text-xs text-stone-500">
            {hayCodigo
              ? "Acceso con clave activo. La sesión caduca a las 8 horas."
              : "Sin clave configurada. El catálogo sigue funcionando en modo ejemplo."}
          </p>
          <nav className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-vino">
            <Link href="/hoy" className="hover:underline">
              Panel de hoy
            </Link>
            <Link href="/calendario" className="hover:underline">
              Calendario
            </Link>
</nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        {noticia !== "" && (
          <p className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {noticia}
          </p>
        )}

        {!hayCodigo && (
          <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Falta configurar el acceso</h2>
            <p className="mt-2 text-sm text-stone-600">
              Escribe una línea como <code>CODIGO_EQUIPO=tu-clave</code> en el archivo .env y vuelve a abrir esta página.
            </p>
          </div>
        )}

        {hayCodigo && !autorizado && (
          <div className="mx-auto max-w-md rounded-3xl border border-oro/35 bg-white/90 p-7 shadow-[0_20px_60px_-30px_oklch(0.31_0.115_15_/_0.45)] backdrop-blur sm:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-rosa">Acceso privado</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-vino">Equipo Polleras de Mi Tierra</h2>
            <p className="mt-2 text-sm leading-relaxed text-humo">Ingresa la clave del equipo para ver reservas, notificaciones y reportes.</p>
            <form action={entrarEquipo} className="mt-6 space-y-4">
              <div>
                <label htmlFor="codigo" className="block text-[11px] font-bold uppercase tracking-[0.14em] text-vino">
                  C?digo de acceso
                </label>
                <input
                  id="codigo"
                  name="codigo"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="Escribe la clave"
                  className="mt-2 h-12 w-full rounded-xl border border-vino/20 bg-crema px-4 text-base text-tinta outline-none transition focus:border-rosa focus:ring-2 focus:ring-rosa/15"
                />
              </div>
              <BotonEnvio
                pendiente="Entrando..."
                className="w-full rounded-full bg-vino px-5 py-3 text-sm font-semibold text-crema transition hover:bg-rosa"
              >
                Entrar al ?rea del equipo
              </BotonEnvio>
            </form>
          </div>
        )}

        {hayCodigo && autorizado && (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <nav className="flex flex-wrap gap-2" aria-label="Módulos del equipo">
                {tabsEquipo.map((item) => (
                  <Link
                    key={item}
                    href={`/equipo?tab=${item}`}
                    aria-current={tab === item ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      tab === item
                        ? "bg-vino text-crema"
                        : "border border-vino/15 bg-white/70 text-vino hover:border-vino/40 hover:bg-crema"
                    }`}
                  >
                    {etiquetasTabs[item]}
                  </Link>
                ))}
              </nav>
              <form action={salirEquipo}>
                <BotonEnvio
                  pendiente="Saliendo..."
                  className="text-sm font-semibold text-vino hover:underline"
                >
                  Salir
                </BotonEnvio>
              </form>
            </div>

            {tab === "reservas" && <PanelReservas filtro={q ?? ""} estado={estado} tab={tab} />}
            {tab === "notificaciones" && (
              <PanelNotificaciones
                inicial={notificacionesIniciales?.notificaciones ?? []}
                origenInicial={notificacionesIniciales?.origen ?? "ejemplo"}
              />
            )}
            {tab === "recordatorios" && <PanelRecordatorios />}
            {tab === "clientas" && <PanelClientes />}
            {tab === "reportes" && <PanelReportes />}
          </>
        )}
      </main>
    </div>
  );
}

async function PanelReservas({
  filtro,
  estado,
  tab,
}: {
  filtro: string;
  estado: string;
  tab: TabEquipo;
}) {
  const [{ reservas, origen }, { polleras }] = await Promise.all([
    listarReservas(),
    obtenerPolleras(),
  ]);
  const fechaMinima = fechaMinimaReserva();

  const consulta = filtro.trim().toLocaleLowerCase("es");
  const visibles = reservas.filter((reserva) => {
    const coincideEstado = estado === "TODOS" || reserva.estado === estado;
    const texto =
      `${reserva.clienteNombre} ${reserva.clienteTelefono} ${reserva.polleraNombre} ${reserva.fecha}`.toLocaleLowerCase(
        "es",
      );
    return coincideEstado && (consulta === "" || texto.includes(consulta));
  });

  const opciones: { valor: "TODOS" | EstadoReserva; etiqueta: string }[] = [
    { valor: "TODOS", etiqueta: "Todos" },
    { valor: "PENDIENTE", etiqueta: "Pendientes" },
    { valor: "CONFIRMADA", etiqueta: "Apartadas" },
    { valor: "DEVUELTA", etiqueta: "Devueltas" },
    { valor: "CANCELADA", etiqueta: "Cerradas" },
  ];

  const cobrado = reservas
    .filter((reserva) => reserva.estado === "CONFIRMADA" || reserva.estado === "DEVUELTA")
    .reduce((suma, reserva) => suma + (reserva.monto ?? 0), 0);

  const resumen = [
    { etiqueta: "Pendientes de depósito", valor: `${reservas.filter((reserva) => reserva.estado === "PENDIENTE").length}` },
    { etiqueta: "Polleras apartadas", valor: `${reservas.filter((reserva) => reserva.estado === "CONFIRMADA").length}` },
    { etiqueta: "Devoluciones", valor: `${reservas.filter((reserva) => reserva.estado === "DEVUELTA").length}` },
    { etiqueta: "Depósitos recibidos", valor: formatoPrecio.format(cobrado) },
  ];

  const ocultosFiltro = [
    { nombre: "tab", valor: tab },
    { nombre: "q", valor: filtro },
    { nombre: "estado", valor: estado },
  ];

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-stone-600">
          {reservas.length === 0
            ? "Todavía no hay solicitudes."
            : `${reservas.length} solicitud${reservas.length === 1 ? "" : "es"} registrada${reservas.length === 1 ? "" : "s"}.`}
        </p>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            origen === "real" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"
          }`}
        >
          {origen === "real" ? "Datos conectados" : "Datos de ejemplo"}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {resumen.map((dato) => (
          <div key={dato.etiqueta} className="tarjeta tarjeta-suave p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">{dato.etiqueta}</p>
            <p className="mt-2 text-xl font-semibold text-rose-900">{dato.valor}</p>
          </div>
        ))}
      </div>

      <details className="mt-6 tarjeta tarjeta-suave p-5">
        <summary className="cursor-pointer font-semibold text-rose-900">
          Anotar una reserva por teléfono
        </summary>
        <p className="mt-2 text-sm text-stone-600">
          Para cuando la clienta llama o escribe. Si el depósito ya entró, márcalo como confirmado.
        </p>
        <form action={nuevaReservaForm} className="mt-4 grid gap-4 sm:grid-cols-2">
          {ocultosFiltro.map((campo) => (
            <input key={campo.nombre} type="hidden" name={campo.nombre} value={campo.valor} />
          ))}
          <label className="text-xs font-semibold text-stone-700">
            Nombre de la clienta
            <input name="clienteNombre" required className="mt-1 w-full rounded-xl border border-vino/20 px-3 py-2 font-normal" />
          </label>
          <label className="text-xs font-semibold text-stone-700">
            Teléfono
            <input name="clienteTelefono" type="tel" required className="mt-1 w-full rounded-xl border border-vino/20 px-3 py-2 font-normal" />
          </label>
          <label className="text-xs font-semibold text-stone-700">
            Correo electrónico
            <input name="clienteCorreo" type="email" required className="mt-1 w-full rounded-xl border border-vino/20 px-3 py-2 font-normal" />
          </label>
          <label className="text-xs font-semibold text-stone-700">
            Pollera
            <select name="polleraId" required className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 font-normal">
              {polleras.map((pollera) => (
                <option key={pollera.id} value={pollera.id}>
                  {pollera.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-stone-700">
            Fecha del alquiler
            <input
              name="fecha"
              type="date"
              required
              min={fechaMinima}
              className="mt-1 w-full rounded-xl border border-vino/20 px-3 py-2 font-normal"
            />
            <span className="mt-1 block text-[11px] font-normal text-stone-500">
              Mínimo 3 días de anticipación.
            </span>
          </label>
          <label className="text-xs font-semibold text-stone-700">
            Modalidad
            <select name="modalidad" className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 font-normal">
              <option value="POLLERA_SOLA">Solo pollera</option>
              <option value="POLLERA_CON_PRENDAS">Con prendas y tembleques</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-stone-700">
            Forma de pago
            <select name="metodo" className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 font-normal">
              <option value="YAPPY">Yappy</option>
              <option value="TRANSFERENCIA">Transferencia</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-stone-700">
            Monto del depósito
            <input name="monto" type="number" min="0.01" step="0.01" defaultValue="0" className="mt-1 w-full rounded-xl border border-vino/20 px-3 py-2 font-normal" />
          </label>
          <label className="flex items-center gap-2 self-end text-xs font-semibold text-stone-700">
            <input name="confirmada" type="checkbox" className="size-4 accent-rose-700" />
            Ya recibí el depósito
          </label>
          <div className="sm:col-span-2">
            <CheckboxConsentimiento idPrefijo="consent-nueva" variante="equipo" />
          </div>
          <BotonEnvio
            pendiente="Guardando..."
            className="rounded-full bg-rose-700 px-5 py-2 text-sm font-semibold text-white hover:bg-rose-800 sm:col-span-2 sm:justify-self-start"
          >
            Guardar reserva
          </BotonEnvio>
        </form>
      </details>

      <form method="get" className="mt-6 flex flex-wrap items-end gap-3 tarjeta tarjeta-suave p-5">
        <input type="hidden" name="tab" value={tab} />
        <label className="flex-1 text-xs font-semibold text-stone-700">
          Buscar por clienta, teléfono o pollera
          <input
            name="q"
            defaultValue={filtro}
            placeholder="Ejemplo: María, 6..., gala"
            className="mt-1 w-full rounded-xl border border-vino/20 px-3 py-2 font-normal"
          />
        </label>
        <label className="text-xs font-semibold text-stone-700">
          Estado
          <select name="estado" defaultValue={estado} className="mt-1 rounded-xl border border-vino/20 bg-white px-3 py-2 font-normal">
            {opciones.map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>
                {opcion.etiqueta}
              </option>
            ))}
          </select>
        </label>
        <BotonEnvio
          pendiente="Filtrando..."
          className="boton-contorno boton-sm !px-4 !py-2 !text-sm"
        >
          Filtrar
        </BotonEnvio>
      </form>

      <details className="mt-6 tarjeta tarjeta-suave p-5">
        <summary className="cursor-pointer font-semibold text-rose-900">
          {visibles.length === 0
            ? "No hay solicitudes con ese filtro"
            : `Solicitudes (${visibles.length} de ${reservas.length})`}
        </summary>

      <div className="mt-3 space-y-4">
        {visibles.map((reserva) => {
          const pollera = polleras.find((item) => item.id === reserva.polleraId);
          const esperado = pollera
            ? reserva.modalidad === "POLLERA_SOLA"
              ? pollera.precioSola
              : pollera.precioCombo
            : 0;
          // Confirmada por correo pero sin depósito: la fecha ya está apartada,
          // así que el equipo todavía debe registrar el cobro.
          const confirmadaSinDeposito =
            reserva.estado === "CONFIRMADA" && reserva.confirmadaEn === null;

          return (
            <article
              key={reserva.id}
              className="rounded-2xl border border-vino/10 bg-white/70 p-4 transition hover:border-vino/25 hover:bg-white"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">{reserva.clienteNombre}</h2>
                  <p className="text-sm text-stone-600">{reserva.clienteTelefono}</p>
                  {reserva.clienteCorreo === null ? null : (
                    <a
                      href={`mailto:${reserva.clienteCorreo}`}
                      className="text-sm text-rose-800 underline"
                    >
                      {reserva.clienteCorreo}
                    </a>
                  )}
                  <p className="mt-1 text-xs text-stone-500">
                    {reserva.correoEnviadoEn === null
                      ? "Correo sin enviar"
                      : `Correo enviado ${horaBonita(reserva.correoEnviadoEn)}`}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    confirmadaSinDeposito
                      ? "bg-sky-100 text-sky-900"
                      : reserva.estado === "CONFIRMADA"
                        ? "bg-emerald-100 text-emerald-800"
                        : reserva.estado === "PENDIENTE"
                          ? "bg-amber-100 text-amber-900"
                          : "bg-stone-100 text-stone-600"
                  }`}
                >
                  {confirmadaSinDeposito ? "Confirmada por correo" : etiquetaEstado(reserva.estado)}
                </span>
              </div>

              <p className="mt-3 text-sm text-stone-700">
                {reserva.polleraNombre} · {fechaBonita(reserva.fecha)} ·{" "}
                {reserva.modalidad === "POLLERA_SOLA" ? "Solo pollera" : "Con prendas y tembleques"}
              </p>

              {reserva.estado === "PENDIENTE" || confirmadaSinDeposito ? (
                <form action={confirmarDepositoForm} className="mt-4 flex flex-wrap items-end gap-3 border-t border-stone-100 pt-4">
                  <input type="hidden" name="id" value={reserva.id} />
                  {ocultosFiltro.map((campo) => (
                    <input key={campo.nombre} type="hidden" name={campo.nombre} value={campo.valor} />
                  ))}
                  <div>
                    <label htmlFor={`metodo-${reserva.id}`} className="block text-xs font-semibold text-stone-700">
                      Forma de pago
                    </label>
                    <select
                      id={`metodo-${reserva.id}`}
                      name="metodo"
                      defaultValue="YAPPY"
                      className="mt-1 rounded-lg border border-vino/20 bg-white px-3 py-2 text-sm"
                    >
                      <option value="YAPPY">Yappy</option>
                      <option value="TRANSFERENCIA">Transferencia</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`monto-${reserva.id}`} className="block text-xs font-semibold text-stone-700">
                      Monto recibido
                    </label>
                    <input
                      id={`monto-${reserva.id}`}
                      name="monto"
                      type="number"
                      min="0.01"
                      max={esperado.toFixed(2)}
                      step="0.01"
                      defaultValue={esperado.toFixed(2)}
                      required
                      className="mt-1 w-32 rounded-lg border border-vino/20 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <BotonEnvio
                    pendiente="Confirmando..."
                    className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
                  >
                    {confirmadaSinDeposito ? "Registrar depósito" : "Confirmar depósito"}
                  </BotonEnvio>
                  <span className="text-xs text-stone-500">Esperado: {formatoPrecio.format(esperado)}</span>
                  {confirmadaSinDeposito && (
                    <span className="w-full text-sm text-sky-900">
                      La clienta ya confirmó por correo. La fecha está apartada; solo falta registrar el depósito.
                    </span>
                  )}
                </form>
              ) : (
                <p className="mt-3 border-t border-stone-100 pt-3 text-sm text-stone-600">
                  {reserva.estado === "CONFIRMADA" ? (
                    confirmadaSinDeposito ? (
                      <>
                        La clienta confirmó por correo
                        {reserva.confirmacionCorreoEn === null
                          ? ""
                          : ` el ${horaBonita(reserva.confirmacionCorreoEn)}`}
                        . La fecha está apartada y el depósito sigue pendiente.
                      </>
                    ) : (
                      <>
                        Apartada con{" "}
                        {reserva.metodoPago === "TRANSFERENCIA" ? "transferencia" : "Yappy"}
                        {reserva.monto === null ? "" : ` · ${formatoPrecio.format(reserva.monto)}`}.
                        {horaBonita(reserva.confirmadaEn) !== "" &&
                          ` Confirmada el ${horaBonita(reserva.confirmadaEn)}.`}
                      </>
                    )
                  ) : (
                    "Esta solicitud ya no ocupa la pollera."
                  )}
                </p>
              )}

              <details className="mt-4 rounded-xl border border-vino/10 bg-crema/60 p-4">
                <summary className="cursor-pointer text-sm font-semibold text-vino">
                  Corregir datos de la solicitud
                </summary>
                <p className="mt-2 text-xs text-stone-600">
                  {reserva.estado === "PENDIENTE"
                    ? "Puedes cambiar nombre, teléfono, correo, fecha, pollera y modalidad."
                    : "En una reserva confirmada solo se corrigen nombre, teléfono y correo; la fecha y la pollera se conservan."}
                </p>
                <form action={editarSolicitudForm} className="mt-3 grid gap-3 sm:grid-cols-2">
                  <input type="hidden" name="id" value={reserva.id} />
                  {ocultosFiltro.map((campo) => (
                    <input key={campo.nombre} type="hidden" name={campo.nombre} value={campo.valor} />
                  ))}
                  <label className="text-xs font-semibold text-stone-700">
                    Nombre de la clienta
                    <input
                      name="clienteNombre"
                      defaultValue={reserva.clienteNombre}
                      required
                      className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 font-normal"
                    />
                  </label>
                  <label className="text-xs font-semibold text-stone-700">
                    Teléfono
                    <input
                      name="clienteTelefono"
                      type="tel"
                      defaultValue={reserva.clienteTelefono}
                      required
                      className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 font-normal"
                    />
                  </label>
                  <label className="text-xs font-semibold text-stone-700">
                    Correo electrónico
                    <input
                      name="clienteCorreo"
                      type="email"
                      defaultValue={reserva.clienteCorreo ?? ""}
                      required
                      className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 font-normal"
                    />
                  </label>
                  {reserva.estado === "PENDIENTE" ? (
                    <>
                      <label className="text-xs font-semibold text-stone-700">
                        Fecha del alquiler
                        <input
                          name="fecha"
                          type="date"
                          defaultValue={reserva.fecha}
                          required
                          min={fechaMinima}
                          className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 font-normal"
                        />
                      </label>
                      <label className="text-xs font-semibold text-stone-700">
                        Pollera
                        <select
                          name="polleraId"
                          defaultValue={reserva.polleraId}
                          required
                          className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 font-normal"
                        >
                          {polleras.map((pollera) => (
                            <option key={pollera.id} value={pollera.id}>
                              {pollera.nombre}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="text-xs font-semibold text-stone-700">
                        Modalidad
                        <select
                          name="modalidad"
                          defaultValue={reserva.modalidad}
                          className="mt-1 w-full rounded-xl border border-vino/20 bg-white px-3 py-2 font-normal"
                        >
                          <option value="POLLERA_SOLA">Solo pollera</option>
                          <option value="POLLERA_CON_PRENDAS">Con prendas y tembleques</option>
                        </select>
                      </label>
                    </>
                  ) : (
                    <>
                      <input type="hidden" name="fecha" value={reserva.fecha} />
                      <input type="hidden" name="polleraId" value={reserva.polleraId} />
                      <input type="hidden" name="modalidad" value={reserva.modalidad} />
                    </>
                  )}
                  <div className="sm:col-span-2">
                    <CheckboxConsentimiento
                      idPrefijo={`consent-editar-${reserva.id}`}
                      variante="equipo"
                    />
                  </div>
                  <BotonEnvio
                    pendiente="Guardando..."
                    className="rounded-full bg-rose-700 px-5 py-2 text-sm font-semibold text-white hover:bg-rose-800 sm:col-span-2 sm:justify-self-start"
                  >
                    Guardar corrección
                  </BotonEnvio>
                </form>
              </details>

              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3">
                <a
                  href={`tel:${reserva.clienteTelefono}`}
                  className="boton-fantasma boton-sm !border !border-stone-200/80 !bg-white/70 !px-3 !py-1.5 !text-[11px] !text-stone-700"
                >
                  Llamar
                </a>
                <BotonAccion
                  action={reenviarCorreoForm}
                  id={reserva.id}
                  etiqueta="Enviar/reenviar correo"
                  pendiente="Enviando correo..."
                  estilo="suave"
                  ocultos={ocultosFiltro}
                />
                {reserva.estado === "CONFIRMADA" && !confirmadaSinDeposito ? (
                  <BotonAccion
                    action={marcarDevueltaForm}
                    id={reserva.id}
                    etiqueta="Marcar devuelta"
                    pregunta="¿La pollera ya volvió al taller?"
                    estilo="suave"
                  ocultos={ocultosFiltro}
                  />
                ) : null}
                {reserva.estado === "PENDIENTE" || reserva.estado === "CONFIRMADA" ? (
                  <BotonAccion
                    action={cancelarReservaForm}
                    id={reserva.id}
                    etiqueta="Cerrar solicitud"
                    pregunta="¿Cerrar esta reserva? La fecha volverá a quedar libre."
                    ocultos={ocultosFiltro}
                  />
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
      </details>
    </>
  );
}
