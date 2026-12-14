import { beforeEach, describe, expect, it } from "vitest";
import type { Pollera } from "@/lib/catalogo";
import { hoyPanama, sumarDias } from "@/lib/fechas";
import {
  agregarCitaPrueba,
  agregarMantenimiento,
  agruparClientes,
  citasPrueba,
  dentroDeRango,
  disponiblesEn,
  estaOcupada,
  generarReporte,
  mantenimientoDe,
  mantenimientos,
  quitarMantenimiento,
  recordatorios,
} from "@/lib/laboratorio";
import type { Reserva } from "@/lib/memoria";

function pollera(id: string, extra: Partial<Pollera> = {}): Pollera {
  return {
    id,
    nombre: `Pollera ${id}`,
    talla: "M",
    color: "Rojo",
    descripcion: "",
    tecnica: "Bordado a mano",
    estilo: "Montuna",
    precioSola: 100,
    precioCombo: 150,
    imagenUrl: null,
    fechasOcupadas: [],
    ...extra,
  };
}

function reserva(extra: Partial<Reserva> = {}): Reserva {
  return {
    id: `r-${Math.random().toString(36).slice(2)}`,
    polleraId: "p1",
    polleraNombre: "Pollera p1",
    clienteNombre: "Ana",
    clienteTelefono: "60001111",
    clienteCorreo: null,
    fecha: sumarDias(hoyPanama(), 4),
    modalidad: "POLLERA_SOLA",
    estado: "PENDIENTE",
    metodoPago: null,
    monto: null,
    confirmadaEn: null,
    confirmacionCorreoEn: null,
    fechaPrueba: null,
    horaPrueba: null,
    fechaEntrega: null,
    fechaDevolucion: null,
    notas: null,
    avisoEnviadoEn: null,
    correoEnviadoEn: null,
    ...extra,
  };
}

beforeEach(() => {
  mantenimientos.splice(0, mantenimientos.length);
  citasPrueba.splice(0, citasPrueba.length);
});

describe("rangos y mantenimiento", () => {
  it("detecta fechas dentro del rango, incluidos los extremos", () => {
    expect(dentroDeRango("2026-05-10", "2026-05-10", "2026-05-12")).toBe(true);
    expect(dentroDeRango("2026-05-12", "2026-05-10", "2026-05-12")).toBe(true);
    expect(dentroDeRango("2026-05-09", "2026-05-10", "2026-05-12")).toBe(false);
    expect(dentroDeRango("2026-05-13", "2026-05-10", "2026-05-12")).toBe(false);
  });

  it("agrega, encuentra y quita mantenimientos", () => {
    const creado = agregarMantenimiento({
      polleraId: "p1",
      polleraNombre: "Pollera p1",
      desde: "2026-05-10",
      hasta: "2026-05-12",
      motivo: "Limpieza",
    });

    expect(mantenimientos).toHaveLength(1);
    expect(mantenimientoDe("p1", "2026-05-11")?.id).toBe(creado.id);
    expect(mantenimientoDe("p2", "2026-05-11")).toBeUndefined();

    expect(quitarMantenimiento(creado.id)).toBe(true);
    expect(mantenimientos).toHaveLength(0);
    expect(quitarMantenimiento("no-existe")).toBe(false);
  });
});

describe("disponibilidad", () => {
  it("marca ocupada una pollera con fecha bloqueada o reserva confirmada", () => {
    const conBloqueo = pollera("p1", { fechasOcupadas: ["2026-05-10"] });
    expect(estaOcupada(conBloqueo, "2026-05-10", [])).toBe(true);

    const confirmada = reserva({ polleraId: "p1", fecha: "2026-05-11", estado: "CONFIRMADA" });
    expect(estaOcupada(pollera("p1"), "2026-05-11", [confirmada])).toBe(true);

    const pendiente = reserva({ polleraId: "p1", fecha: "2026-05-11", estado: "PENDIENTE" });
    expect(estaOcupada(pollera("p1"), "2026-05-11", [pendiente])).toBe(false);
  });

  it("excluye del calendario las polleras ocupadas y en mantenimiento", () => {
    agregarMantenimiento({
      polleraId: "p2",
      polleraNombre: "Pollera p2",
      desde: "2026-05-10",
      hasta: "2026-05-10",
      motivo: "Reparación",
    });
    const polleras = [
      pollera("p1", { fechasOcupadas: ["2026-05-10"] }),
      pollera("p2"),
      pollera("p3"),
    ];

    const libres = disponiblesEn("2026-05-10", polleras, []);
    expect(libres.map((item) => item.id)).toEqual(["p3"]);
  });

  it("agrega citas de prueba con identificador y fecha de creación", () => {
    const cita = agregarCitaPrueba({
      polleraId: "p1",
      polleraNombre: "Pollera p1",
      clienteNombre: "Ana",
      clienteTelefono: "60001111",
      clienteCorreo: "ana@correo.com",
      fecha: "2026-05-10",
      hora: "10:00",
      notas: "",
    });

    expect(citasPrueba).toHaveLength(1);
    expect(cita.id).not.toBe("");
    expect(cita.creadaEn).not.toBe("");
  });
});

describe("historial de clientas", () => {
  it("agrupa por nombre y teléfono, suma pagos y toma la última fecha", () => {
    const reservas = [
      reserva({
        clienteNombre: "Ana",
        clienteTelefono: "6000-1111",
        fecha: "2026-05-01",
        estado: "CONFIRMADA",
        monto: 40,
      }),
      reserva({
        clienteNombre: "ana",
        clienteTelefono: "60001111",
        fecha: "2026-06-01",
        estado: "DEVUELTA",
        monto: 60,
      }),
      reserva({ clienteNombre: "Beto", clienteTelefono: "60002222", fecha: "2026-04-01" }),
    ];

    const clientes = agruparClientes(reservas);

    expect(clientes).toHaveLength(2);
    expect(clientes[0].nombre).toBe("Ana");
    expect(clientes[0].total).toBe(2);
    expect(clientes[0].confirmadas).toBe(1);
    expect(clientes[0].devueltas).toBe(1);
    expect(clientes[0].totalPagado).toBe(100);
    expect(clientes[0].ultimaFecha).toBe("2026-06-01");
    expect(clientes[0].reservas[0].fecha).toBe("2026-06-01");
  });
});

describe("recordatorios", () => {
  it("incluye eventos de los próximos días y descarta cerradas o lejanas", () => {
    const hoy = hoyPanama();
    const cercana = reserva({
      fecha: sumarDias(hoy, 30),
      fechaPrueba: sumarDias(hoy, 1),
      fechaEntrega: sumarDias(hoy, 10),
    });
    const cerrada = reserva({ estado: "CANCELADA", fechaPrueba: sumarDias(hoy, 1) });

    const lista = recordatorios([cercana, cerrada]);

    expect(lista).toHaveLength(1);
    expect(lista[0].tipo).toBe("Prueba");
    expect(lista[0].fecha).toBe(sumarDias(hoy, 1));
    expect(lista[0].avisoEnviado).toBe(false);
  });

  it("marca el aviso cuando la reserva ya lo registró", () => {
    const hoy = hoyPanama();
    const lista = recordatorios([
      reserva({ fechaPrueba: sumarDias(hoy, 1), avisoEnviadoEn: new Date().toISOString() }),
    ]);

    expect(lista[0].avisoEnviado).toBe(true);
  });
});

describe("panel de reportes", () => {
  it("cuenta estados, suma depósitos y resume por pollera y mes", () => {
    const hoy = hoyPanama();
    const reservas = [
      reserva({
        polleraId: "p1",
        polleraNombre: "Pollera p1",
        fecha: sumarDias(hoy, 2),
        estado: "CONFIRMADA",
        monto: 50,
      }),
      reserva({
        polleraId: "p1",
        polleraNombre: "Pollera p1",
        fecha: sumarDias(hoy, 20),
        estado: "DEVUELTA",
        monto: 30,
      }),
      reserva({
        polleraId: "p2",
        polleraNombre: "Pollera p2",
        fecha: sumarDias(hoy, 3),
        estado: "PENDIENTE",
      }),
      reserva({
        polleraId: "p2",
        polleraNombre: "Pollera p2",
        fecha: sumarDias(hoy, 1),
        estado: "CANCELADA",
      }),
    ];
    const polleras = [pollera("p1"), pollera("p2")];

    const reporte = generarReporte(reservas, polleras, 14);

    expect(reporte.total).toBe(4);
    expect(reporte.confirmadas).toBe(1);
    expect(reporte.devueltas).toBe(1);
    expect(reporte.pendientes).toBe(1);
    expect(reporte.cerradas).toBe(1);
    expect(reporte.ingresoConfirmado).toBe(80);
    expect(reporte.proximas7).toBe(2);
    expect(reporte.topPolleras[0]).toEqual({ nombre: "Pollera p1", total: 2 });
    expect(reporte.ocupacion).toHaveLength(14);
    expect(reporte.porMes.reduce((suma, item) => suma + item.total, 0)).toBe(4);
  });
});
