import { redirect } from "next/navigation";

export const metadata = {
  title: "Venta de prendas",
  description: "Prendas típicas en venta por color, talla, estilo regional y categoría.",
};

export default function VentasPage() {
  redirect("/catalogo?modulo=ventas");
}
