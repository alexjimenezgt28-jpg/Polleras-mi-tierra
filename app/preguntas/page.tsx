import CabeceraModulo from "@/components/CabeceraModulo";
import PaginaModulo from "@/components/PaginaModulo";
import PreguntasFrecuentes from "@/components/PreguntasFrecuentes";

export const metadata = {
  title: "Preguntas frecuentes | Polleras de Mi Tierra",
  description: "Respuestas sobre depósitos, conjuntos, pruebas, entregas y devoluciones.",
};

export default function PreguntasPage() {
  return (
    <PaginaModulo>
      <CabeceraModulo
        etiqueta="Módulo de ayuda"
        titulo="Preguntas frecuentes"
        descripcion="Aquí están las respuestas que más nos preguntan. Cada respuesta se abre al tocarla."
      />
      <PreguntasFrecuentes />
    </PaginaModulo>
  );
}
