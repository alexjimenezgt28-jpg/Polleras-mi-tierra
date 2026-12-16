import { redirect } from "next/navigation";

// Ruta con espacio conservada para no romper enlaces guardados.
export default function MisPollerasRedirect() {
  redirect("/mis-polleras");
}
