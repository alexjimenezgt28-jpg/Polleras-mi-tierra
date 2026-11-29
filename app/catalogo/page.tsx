import Link from "next/link";
import CabeceraModulo from "@/components/CabeceraModulo";
import PaginaModulo from "@/components/PaginaModulo";
import { obtenerPolleras } from "@/lib/catalogo-db";
import { prendasVenta } from "@/lib/ventas";

export const metadata = {
  title: "Catálogo | Polleras de Mi Tierra",
  description: "Índice general para elegir entre polleras en alquiler y prendas en venta.",
};

export const instant = false;

export default async function CatalogoPage() {
  const { polleras, origen } = await obtenerPolleras();

  const opciones = [
    {
      titulo: "Polleras en alquiler",
      texto: `${polleras.length} polleras con disponibilidad por fecha, filtros y solicitud con depósito.`,
      href: "/alquiler",
    },
    {
      titulo: "Prendas en venta",
      texto: `${prendasVenta.length} prendas para vestir, sin accesorios, con precio y filtros por categoría.`,
      href: "/ventas",
    },
  ];

  return (
    <PaginaModulo origen={origen}>
      <CabeceraModulo
        etiqueta="Módulo de catálogo"
        titulo="Catálogo"
        descripcion="Aquí solo verás el índice. Abre uno de los dos módulos para consultar las fichas completas."
      />
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {opciones.map((opcion) => (
            <Link key={opcion.href} href={opcion.href} className="tarjeta tarjeta-interactiva p-6">
              <h2 className="font-display text-2xl text-vino">{opcion.titulo}</h2>
              <p className="mt-3 text-sm leading-relaxed text-tinta/70">{opcion.texto}</p>
              <span className="mt-6 inline-block text-xs font-bold uppercase tracking-wide text-rosa">
                Abrir módulo
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PaginaModulo>
  );
}
