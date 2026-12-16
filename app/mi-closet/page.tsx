import { redirect } from "next/navigation";

// Ruta anterior conservada para no romper enlaces guardados.
export default function MiClosetRedirect() {
  redirect("/mis-polleras");
}
