import PaginaLegal from "@/components/PaginaLegal";
import { DOCUMENTOS_LEGALES } from "@/lib/legal-contenido";

export const metadata = {
  title: "Política de Cookies",
  description:
    "Qué cookies usa el sitio, para qué sirven y cómo gestionarlas. Solo usamos una cookie técnica de sesión del equipo.",
};

export default function CookiesPage() {
  return <PaginaLegal documento={DOCUMENTOS_LEGALES.cookies} />;
}
