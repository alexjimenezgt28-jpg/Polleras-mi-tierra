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
        className={`boton-sm ${
          estilo === "fuerte"
            ? "boton-contorno !px-3 !py-1.5 !text-[11px]"
            : "boton-fantasma !border !border-stone-200/80 !bg-white/70 !px-3 !py-1.5 !text-[11px] !text-stone-700"
        }`}
      >
        {etiqueta}
      </BotonEnvio>
    </form>
  );
}
