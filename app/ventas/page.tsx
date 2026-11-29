import CabeceraModulo from "@/components/CabeceraModulo";
import CatalogoVentas from "@/components/CatalogoVentas";
import PaginaModulo from "@/components/PaginaModulo";
import { NOTA_VENTAS, prendasVenta } from "@/lib/ventas";

export const metadata = {
  title: "Venta de prendas | Polleras de Mi Tierra",
  description: "Prendas típicas en venta por color, talla, estilo regional y categoría.",
};

export const instant = false;

export default function VentasPage() {
  const configurado = process.env["CONTACTO_WHATSAPP"] ?? "";
  const telefono = configurado.includes("XXXX") ? "" : configurado;

  return (
    <PaginaModulo>
      <CabeceraModulo
        etiqueta="Módulo de ventas"
        titulo="Prendas en venta"
        descripcion={`Camisas, faldas, enaguas, rebozos, vestidos y polleras listas para comprar. ${NOTA_VENTAS}`}
      />
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
        <CatalogoVentas prendas={prendasVenta} telefono={telefono} />
      </section>
    </PaginaModulo>
  );
}
