export type EstadoReserva = "PENDIENTE" | "CONFIRMADA" | "CANCELADA" | "DEVUELTA";
export type Modalidad = "POLLERA_SOLA" | "POLLERA_CON_PRENDAS";
export type MetodoPago = "YAPPY" | "TRANSFERENCIA";

export type Reserva = {
  id: string;
  polleraId: string;
  polleraNombre: string;
  clienteNombre: string;
  clienteTelefono: string;
  clienteCorreo: string | null;
  fecha: string;
  modalidad: Modalidad;
  estado: EstadoReserva;
  metodoPago: MetodoPago | null;
  monto: number | null;
  confirmadaEn: string | null;
  // La confirmación por correo no equivale al depósito: se guarda aparte para
  // distinguir "la clienta confirmó" de "el equipo ya recibió el dinero".
  confirmacionCorreoEn: string | null;
  fechaPrueba: string | null;
  horaPrueba: string | null;
  fechaEntrega: string | null;
  fechaDevolucion: string | null;
  notas: string | null;
  avisoEnviadoEn: string | null;
  correoEnviadoEn: string | null;
};

export type Notificacion = {
  id: string;
  tipo: "CONFIRMACION";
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

const globalMemoria = globalThis as typeof globalThis & {
  __reservasEnMemoria?: Reserva[];
  __notificacionesEnMemoria?: Notificacion[];
};

export const reservasEnMemoria: Reserva[] =
  globalMemoria.__reservasEnMemoria ?? (globalMemoria.__reservasEnMemoria = []);

export const notificacionesEnMemoria: Notificacion[] =
  globalMemoria.__notificacionesEnMemoria ?? (globalMemoria.__notificacionesEnMemoria = []);
