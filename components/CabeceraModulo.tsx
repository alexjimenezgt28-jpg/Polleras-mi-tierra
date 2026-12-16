"use client";

import { motion } from "framer-motion";
import BotonVolver from "@/components/BotonVolver";

export default function CabeceraModulo({
  titulo,
  descripcion,
  volver,
}: {
  titulo: string;
  descripcion: string;
  volver?: { href: string; destino: string; directo?: boolean; etiqueta?: string };
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 lg:pt-16"
    >
      {volver !== undefined && (
        <BotonVolver
          href={volver.href}
          destino={volver.destino}
          directo={volver.directo}
          etiqueta={volver.etiqueta}
          className="mb-7"
        />
      )}
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <h1 className="titulo-editorial text-vino">{titulo}</h1>
        <p className="max-w-xl border-l border-oro/60 pl-5 text-sm leading-relaxed text-humo">{descripcion}</p>
      </div>
    </motion.section>
  );
}

