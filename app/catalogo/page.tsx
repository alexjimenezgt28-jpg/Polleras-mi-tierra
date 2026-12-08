import { io } from "next/cache";
import CabeceraModulo from "@/components/CabeceraModulo";
import CatalogoHub from "@/components/CatalogoHub";
import PaginaModulo from "@/components/PaginaModulo";
import { obtenerPolleras } from "@/lib/catalogo-db";
import { fechaMinimaReserva } from "@/lib/fechas";
import { NOTA_VENTAS, prendasVenta } from "@/lib/ventas";

export const instant = false;

export const metadata = {
  title: "Catálogo de alquiler y venta",
  description: "Polleras en alquiler con disponibilidad por fecha y prendas típicas en venta.",
};

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<{ modulo?: string }>;
}) {
  await io();

  const { polleras, origen } = await obtenerPolleras();
  const fechaMinima = fechaMinimaReserva();
  const configurado = process.env["CONTACTO_WHATSAPP"] ?? "";
  const telefono = configurado.includes("XXXX") ? "" : configurado;
  const { modulo } = await searchParams;

  return (
    <PaginaModulo origen={origen}>
      <CabeceraModulo
        etiqueta="Catálogo"
        titulo="Alquiler y venta, en un solo lugar."
        descripcion={`Elige el módulo que necesitas sin salir del catálogo. ${NOTA_VENTAS}`}
        volver={{ href: "/", destino: "la página de inicio" }}
      />
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
        <CatalogoHub
          key={modulo === "ventas" ? "ventas" : "alquiler"}
          polleras={polleras}
          origen={origen}
          fechaMinima={fechaMinima}
          prendas={prendasVenta}
          telefono={telefono}
          moduloInicial={modulo === "ventas" ? "ventas" : "alquiler"}
        />
      </section>
    </PaginaModulo>
  );
}
