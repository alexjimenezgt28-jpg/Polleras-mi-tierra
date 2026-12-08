import { io } from "next/cache";
import CabeceraModulo from "@/components/CabeceraModulo";
import LookBuilder from "@/components/LookBuilder";
import PaginaModulo from "@/components/PaginaModulo";
import { obtenerPolleras } from "@/lib/catalogo-db";
import { fechaMinimaReserva } from "@/lib/fechas";

export const instant = false;

export const metadata = {
  title: "Look Builder | Arma tu conjunto",
  description:
    "Combina una pollera con prendas, tembleques y accesorios, y mira el precio total en tiempo real antes de solicitar tu reserva.",
};

export default async function LookPage() {
  await io();

  const { polleras, origen } = await obtenerPolleras();

  return (
    <PaginaModulo origen={origen}>
      <CabeceraModulo
        etiqueta="Look Builder"
        titulo="Arma tu look completo."
        descripcion="Elige la pollera, decide si va sola o con prendas y tembleques, y suma los accesorios que necesites. El total se actualiza al instante y la solicitud se envía al equipo con el detalle."
        volver={{ href: "/catalogo?modulo=alquiler", destino: "Alquiler" }}
      />
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
        <LookBuilder polleras={polleras} fechaMinima={fechaMinimaReserva()} />
      </section>
    </PaginaModulo>
  );
}
