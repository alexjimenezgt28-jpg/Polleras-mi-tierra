import PaginaLegal from "@/components/PaginaLegal";
import { DOCUMENTOS_LEGALES } from "@/lib/legal-contenido";

export const metadata = {
  title: "Política de Privacidad",
  description:
    "Cómo tratamos tus datos personales conforme a la Ley 81 de 2019 de Panamá y cómo ejercer tus derechos.",
};

export default function PrivacidadPage() {
  return <PaginaLegal documento={DOCUMENTOS_LEGALES.privacidad} />;
}
