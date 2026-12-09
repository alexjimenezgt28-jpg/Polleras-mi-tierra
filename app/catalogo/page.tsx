import { io } from "next/cache";
import { redirect } from "next/navigation";
import BotonVolver from "@/components/BotonVolver";
import CatalogoHub from "@/components/CatalogoHub";
import PaginaModulo from "@/components/PaginaModulo";
import { obtenerPolleras } from "@/lib/catalogo-db";
import { prendasVenta } from "@/lib/ventas";

export const instant = false;

export const metadata = {
  title: "Catálogo de alquiler y venta",
  description: "Elige entre alquiler, venta o Look Builder para encontrar tu próxima pieza.",
};

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await io();

  const params = await searchParams;
  const modulo = Array.isArray(params["modulo"])
    ? params["modulo"][0]
    : params["modulo"];

  // Los enlaces antiguos con ?modulo= siguen funcionando: llevamos a la página
  // propia del módulo conservando cualquier filtro que venga en la URL.
  if (modulo === "alquiler" || modulo === "ventas") {
    const consulta = new URLSearchParams();

    for (const [clave, valor] of Object.entries(params)) {
      if (clave === "modulo") {
        continue;
      }

      if (Array.isArray(valor)) {
        valor.forEach((item) => consulta.append(clave, item));
      } else if (valor !== undefined) {
        consulta.set(clave, valor);
      }
    }

    const destino = modulo === "ventas" ? "/ventas" : "/alquiler";
    const cadena = consulta.toString();
    redirect(cadena === "" ? destino : `${destino}?${cadena}`);
  }

  const { polleras, origen } = await obtenerPolleras();

  return (
    <PaginaModulo origen={origen}>
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:pt-10">
        <BotonVolver href="/" destino="la página de inicio" className="mb-7" />
        <CatalogoHub
          totalPolleras={polleras.length}
          totalPrendas={prendasVenta.length}
        />
      </section>
    </PaginaModulo>
  );
}
