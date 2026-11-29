"use client";

import type { FormEventHandler } from "react";
import BotonEnvio from "@/components/BotonEnvio";

type CampoOculto = {
  nombre: string;
  valor: string;
};

export default function BotonAccion({
  action,
  id,
  etiqueta,
  pregunta,
  pendiente = "Procesando...",
  estilo = "fuerte",
  ocultos = [],
}: {
  action: (formData: FormData) => Promise<void>;
  id: string;
  etiqueta: string;
  pregunta?: string;
  pendiente?: string;
  estilo?: "fuerte" | "suave";
  ocultos?: CampoOculto[];
}) {
  const confirmar: FormEventHandler<HTMLFormElement> = (evento) => {
    if (pregunta !== undefined && !window.confirm(pregunta)) {
      evento.preventDefault();
    }
  };

  return (
    <form action={action} onSubmit={confirmar}>
      <input type="hidden" name="id" value={id} />
      {ocultos.map((campo) => (
        <input key={campo.nombre} type="hidden" name={campo.nombre} value={campo.valor} />
      ))}
      <BotonEnvio
        pendiente={pendiente}
        className={`rounded-full border px-3 py-1 text-xs font-semibold ${
          estilo === "fuerte"
            ? "border-vino/20 text-vino hover:bg-crema"
            : "border-stone-200 text-stone-700 hover:bg-stone-100"
        }`}
      >
        {etiqueta}
      </BotonEnvio>
    </form>
  );
}
