import Encabezado from "@/components/Encabezado";
import Lookbook from "@/components/Lookbook";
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
      </main>
      <PiePagina origen={origen} />
    </div>
  );
}