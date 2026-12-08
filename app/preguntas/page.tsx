import CabeceraModulo from "@/components/CabeceraModulo";
import ComoFunciona from "@/components/ComoFunciona";
import PaginaModulo from "@/components/PaginaModulo";
import PreguntasFrecuentes from "@/components/PreguntasFrecuentes";

export const metadata = {
  title: "Preguntas y proceso",
  description:
    "Cómo funciona la solicitud, el depósito y la entrega, junto a las preguntas más frecuentes.",
};

export default function PreguntasPage() {
  return (
    <PaginaModulo>
      <CabeceraModulo
        etiqueta="Módulo de ayuda"
        titulo="Preguntas y proceso"
        descripcion="Primero te contamos cómo se aparta una pollera. Después respondemos las dudas que más nos escriben."
        volver={{ href: "/", destino: "la página de inicio" }}
      />
      <ComoFunciona />
      <PreguntasFrecuentes />
    </PaginaModulo>
  );
}
