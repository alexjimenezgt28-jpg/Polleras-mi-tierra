import Encabezado from "@/components/Encabezado";
import HistoriaOficio from "@/components/HistoriaOficio";
import LlamadoAccion from "@/components/LlamadoAccion";
import Lookbook from "@/components/Lookbook";
import Modulos from "@/components/Modulos";
import PiePagina from "@/components/PiePagina";
import Portada from "@/components/Portada";
import { obtenerPolleras } from "@/lib/catalogo-db";

export default async function Home() {
  const { polleras, origen } = await obtenerPolleras();

  return (
    <div className="min-h-screen bg-crema text-tinta">
      <Encabezado />
      <main id="contenido">
        <Portada destacadas={polleras.slice(0, 4)} />
        <Lookbook polleras={polleras} />
        <HistoriaOficio />
        <Modulos />
        <LlamadoAccion />
      </main>
      <PiePagina origen={origen} />
    </div>
  );
}
