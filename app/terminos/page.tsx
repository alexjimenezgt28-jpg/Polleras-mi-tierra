import PaginaLegal from "@/components/PaginaLegal";
import { DOCUMENTOS_LEGALES } from "@/lib/legal-contenido";

export const metadata = {
  title: "Términos y Condiciones",
  description:
    "Condiciones de alquiler y venta de polleras típicas panameñas: reservas, depósito, pruebas, entregas y devoluciones.",
};

export default function TerminosPage() {
  return <PaginaLegal documento={DOCUMENTOS_LEGALES.terminos} />;
}
