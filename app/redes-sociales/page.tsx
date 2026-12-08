import CabeceraModulo from "@/components/CabeceraModulo";
import PaginaModulo from "@/components/PaginaModulo";
import RedesSociales from "@/components/RedesSociales";

export const metadata = {
  title: "Redes sociales",
  description:
    "Sigue a Polleras de Mi Tierra en Instagram y escríbenos por WhatsApp para consultar disponibilidad.",
};

export default function RedesSocialesPage() {
  return (
    <PaginaModulo>
      <CabeceraModulo
        etiqueta="Módulo social"
        titulo="Redes sociales"
        descripcion="Las polleras también se cuentan en Instagram. Síguenos o escríbenos por WhatsApp para hablar de tu fecha."
        volver={{ href: "/", destino: "la página de inicio" }}
      />
      <RedesSociales />
    </PaginaModulo>
  );
}
