import Link from "next/link";
import FotoPollera from "@/components/FotoPollera";
import type { Pollera } from "@/lib/catalogo";

export default function Lookbook({ polleras }: { polleras: Pollera[] }) {
  const piezas = polleras.slice(0, 4);

  if (piezas.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="etiqueta-seccion">La colección</p>
          <h2 className="titulo-editorial mt-4 max-w-2xl text-vino">
            Prendas con historia, listas para tu fiesta.
          </h2>
        </div>
        <Link
          href="/catalogo?modulo=alquiler"
          className="border-b border-vino pb-1 text-xs font-bold uppercase tracking-[0.18em] text-vino transition hover:border-rosa hover:text-rosa"
        >
          Ver todas las polleras
        </Link>
      </div>

      <div className="mt-9 grid gap-4 md:grid-cols-12">
        {piezas.map((pollera, indice) => {
          const clases =
            indice === 0
              ? "md:col-span-7 md:row-span-2 min-h-[27rem] lg:min-h-[34rem]"
              : indice === 3
                ? "md:col-span-12 min-h-[16rem]"
                : "md:col-span-5 min-h-[15.5rem]";

          return (
            <Link
              key={pollera.id}
              href="/catalogo?modulo=alquiler"
              className={`group revelar relative overflow-hidden bg-arena ${clases}`}
              aria-label={`Ver ${pollera.nombre} en el catálogo de alquiler`}
            >
              <FotoPollera
                src={pollera.imagenUrl}
                alt={`Foto de ${pollera.nombre}`}
                sizes={
                  indice === 0
                    ? "(min-width: 768px) 58vw, 92vw"
                    : "(min-width: 768px) 42vw, 92vw"
                }
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-vino/85 via-vino/15 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5 text-crema sm:p-6">
                <h3 className="font-display text-2xl font-semibold">
                  {pollera.nombre}
                </h3>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-crema/75">
                  {pollera.descripcion}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
