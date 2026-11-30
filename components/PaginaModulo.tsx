import type { ReactNode } from "react";
import Encabezado from "@/components/Encabezado";
import PiePagina from "@/components/PiePagina";

export default function PaginaModulo({
  origen = "ejemplo",
  children,
}: {
  origen?: "real" | "ejemplo";
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-crema text-tinta">
      <Encabezado />
      <main id="contenido">{children}</main>
      <PiePagina origen={origen} />
    </div>
  );
}
