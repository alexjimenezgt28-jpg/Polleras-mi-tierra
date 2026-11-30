import { redirect } from "next/navigation";

export const metadata = {
  title: "Alquiler de polleras | Polleras de Mi Tierra",
  description: "Polleras típicas en alquiler con disponibilidad por fecha y depósito de confirmación.",
};

export default function AlquilerPage() {
  redirect("/catalogo?modulo=alquiler");
}
