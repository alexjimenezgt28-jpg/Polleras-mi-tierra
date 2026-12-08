import PaginaLegal from "@/components/PaginaLegal";
import { DOCUMENTOS_LEGALES } from "@/lib/legal-contenido";

export const metadata = {
  title: "Política de Reembolso y Cancelación",
  description:
    "El depósito de reserva no es reembolsable. Conoce las excepciones y cómo solicitar una revisión.",
};

export default function ReembolsoPage() {
  return <PaginaLegal documento={DOCUMENTOS_LEGALES.reembolso} />;
}
