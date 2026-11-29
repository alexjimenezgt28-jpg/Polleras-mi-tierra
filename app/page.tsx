import Encabezado from "@/components/Encabezado";
import Modulos from "@/components/Modulos";
import PiePagina from "@/components/PiePagina";
import Portada from "@/components/Portada";
import { obtenerPolleras } from "@/lib/catalogo-db";

export const instant = false;

export default async function Home() {
  const { polleras, origen } = await obtenerPolleras();

  return (
    <div className="min-h-screen bg-crema text-tinta">
      <Encabezado />
      <main>
        <Portada destacada={polleras[0]} total={polleras.length} />
        <Modulos />
      </main>
      <PiePagina origen={origen} />
    </div>
  );
}
