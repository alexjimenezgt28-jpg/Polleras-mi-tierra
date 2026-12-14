import CabeceraModulo from "@/components/CabeceraModulo";
import MiCloset from "@/components/MiCloset";
import PaginaModulo from "@/components/PaginaModulo";

export const metadata = {
  title: "Mis polleras | Polleras de Mi Tierra",
  description:
    "Guarda tus polleras favoritas por evento y vuelve cuando quieras para cotizar o reservar.",
};

export default function MiClosetPage() {
  return (
    <PaginaModulo>
      <div className="fondo-closet min-h-screen">
        <CabeceraModulo
          titulo="Mis polleras."
          descripcion="Agrega piezas al carrito, asícialas a un evento y vuelve cuando quieras para cotizar o reservar."
          volver={{ href: "/catalogo", destino: "Catálogo" }}
        />
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-2 sm:px-6">
          <MiCloset />
        </section>
      </div>
    </PaginaModulo>
  );
}
