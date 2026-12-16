"use client";

import { useState } from "react";
import Tooltip from "@/components/Tooltip";
import { useToast } from "@/components/ToastProvider";

export default function BotonCopiarAviso({ mensaje }: { mensaje: string }) {
  const [estado, setEstado] = useState("Copiar aviso");
  const { mostrarToast } = useToast();

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensaje);
      setEstado("Aviso copiado");
      mostrarToast("Aviso copiado al portapapeles.", "exito");
      return;
    } catch {
      const area = document.createElement("textarea");
      area.value = mensaje;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const copiado = document.execCommand("copy");
      document.body.removeChild(area);
      if (copiado) {
        setEstado("Aviso copiado");
        mostrarToast("Aviso copiado al portapapeles.", "exito");
      } else {
        setEstado("No se pudo copiar");
        mostrarToast("No se pudo copiar el aviso.", "error");
      }
    }
  }

  return (
    <Tooltip texto="Copiar el mensaje de confirmación">
      <button
        type="button"
        onClick={copiar}
        className="boton-contorno boton-sm !px-3 !py-1.5 !text-[11px]"
      >
        {estado}
      </button>
    </Tooltip>
  );
}
