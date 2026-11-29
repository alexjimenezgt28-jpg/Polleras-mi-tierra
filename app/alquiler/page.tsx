import CabeceraModulo from "@/components/CabeceraModulo";
import Catalogo from "@/components/Catalogo";
import PaginaModulo from "@/components/PaginaModulo";
import { obtenerPolleras } from "@/lib/catalogo-db";

export const metadata = {
  title: "Alquiler de polleras | Polleras de Mi Tierra",
  description: "Polleras típicas en alquiler con disponibilidad por fecha y depósito de confirmación.",
};

export const instant = false;

export default async function AlquilerPage() {
  const { polleras, origen } = await obtenerPolleras();

  return (
    <PaginaModulo origen={origen}>
      <CabeceraModulo
        etiqueta="Módulo de alquiler"
        titulo="Alquiler de polleras"
        descripcion="En este módulo solo ofrecemos polleras. Escoge la fecha, revisa cuáles siguen libres y envía tu solicitud. La pollera se aparta únicamente cuando se confirma el depósito."
      />
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
        <Catalogo polleras={polleras} origen={origen} />
      </section>
    </PaginaModulo>
  );
}
