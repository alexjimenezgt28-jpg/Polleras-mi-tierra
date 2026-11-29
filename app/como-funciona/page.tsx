import CabeceraModulo from "@/components/CabeceraModulo";
import ComoFunciona from "@/components/ComoFunciona";
import PaginaModulo from "@/components/PaginaModulo";

export const metadata = {
  title: "Cómo funciona | Polleras de Mi Tierra",
  description: "Tres pasos para consultar, solicitar y recibir tu pollera.",
};

export default function ComoFuncionaPage() {
  return (
    <PaginaModulo>
      <CabeceraModulo
        etiqueta="Módulo informativo"
        titulo="Cómo funciona"
        descripcion="Conoce el proceso completo antes de abrir el catálogo o enviar una solicitud."
      />
      <ComoFunciona />
    </PaginaModulo>
  );
}
