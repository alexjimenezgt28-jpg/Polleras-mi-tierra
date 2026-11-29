"use client";

import { useRouter } from "next/navigation";

export type OpcionReserva = {
  id: string;
  etiqueta: string;
};

export default function SelectorReserva({
  id,
  opciones,
}: {
  id: string;
  opciones: OpcionReserva[];
}) {
  const router = useRouter();

  return (
    <select
      name="id"
      defaultValue={id}
      onChange={(evento) =>
        router.push(`/calendario?id=${encodeURIComponent(evento.target.value)}`)
      }
      className="mt-1 w-full rounded-xl border border-vino/20 bg-crema/70 px-3 py-2 font-normal text-tinta outline-none focus:border-rosa"
    >
      {opciones.map((opcion) => (
        <option key={opcion.id} value={opcion.id}>
          {opcion.etiqueta}
        </option>
      ))}
    </select>
  );
}
