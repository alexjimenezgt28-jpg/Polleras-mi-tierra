"use client";

import { useEffect, useState } from "react";

export default function BotonDesplegarTodas({ objetivo }: { objetivo: string }) {
  const [todasAbiertas, setTodasAbiertas] = useState(false);

  useEffect(() => {
    const contenedor = document.getElementById(objetivo);
    if (contenedor === null) return;
    const detalles = Array.from(
      contenedor.querySelectorAll<HTMLDetailsElement>("details[data-solicitud]"),
    );
    if (detalles.length === 0) return;
    const actualizar = () => {
      setTodasAbiertas(detalles.every((detalle) => detalle.open));
    };
    detalles.forEach((detalle) => detalle.addEventListener("toggle", actualizar));
    actualizar();
    return () => {
      detalles.forEach((detalle) => detalle.removeEventListener("toggle", actualizar));
    };
  }, [objetivo]);

  function alternar() {
    const contenedor = document.getElementById(objetivo);
    if (contenedor === null) return;
    const detalles = Array.from(
      contenedor.querySelectorAll<HTMLDetailsElement>("details[data-solicitud]"),
    );
    const siguiente = !detalles.every((detalle) => detalle.open);
    detalles.forEach((detalle) => {
      detalle.open = siguiente;
    });
    setTodasAbiertas(siguiente);
  }

  return (
    <button
      type="button"
      onClick={alternar}
      className="rounded-full border border-vino/20 bg-white px-4 py-2 text-sm font-semibold text-vino hover:border-vino/40 hover:bg-crema"
    >
      {todasAbiertas ? "Cerrar todas" : "Desplegar todas"}
    </button>
  );
}
