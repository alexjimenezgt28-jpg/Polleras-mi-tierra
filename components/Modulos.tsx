import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/Reveal";

const modulos = [
  {
    numero: "01",
    titulo: "Catálogo",
    texto: "Alquiler y venta en una sola colección. Elige la prenda, revisa detalles y decide cómo llevarla.",
    href: "/catalogo",
    tipo: "catalogo",
  },
  {
    numero: "02",
    titulo: "Redes sociales",
    texto: "Instagram y WhatsApp para ver más piezas, resolver dudas y hablar directo con el equipo.",
    href: "/redes-sociales",
    tipo: "normal",
  },
  {
    numero: "03",
    titulo: "Preguntas",
    texto: "Depósitos, pruebas, conjuntos y entregas: respuestas claras antes de decidir.",
    href: "/preguntas",
    tipo: "normal",
  },
];

export default function Modulos() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="titulo-editorial text-vino">Todo en su lugar.</h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-humo">
          El catálogo reúne alquiler y venta. Redes sociales y Preguntas te acompañan para elegir
          con calma.
        </p>
      </div>

      <Stagger className="mt-9 grid gap-4 md:grid-cols-3">
        {modulos.map((modulo) => {
          const esCatalogo = modulo.tipo === "catalogo";
          const base =
            "group relative flex min-h-[17rem] flex-col justify-between overflow-hidden border p-6 transition duration-300 sm:p-7";
          const estilo = esCatalogo
            ? "border-vino bg-vino text-crema hover:-translate-y-2 hover:bg-rosa hover:shadow-[0_30px_60px_-30px_oklch(0.31_0.115_15_/_0.85)]"
            : "border-vino/15 bg-white/55 text-vino hover:-translate-y-2 hover:border-rosa/40 hover:bg-white hover:shadow-[0_30px_60px_-34px_oklch(0.31_0.115_15_/_0.4)]";
          const texto = esCatalogo ? "text-crema/75" : "text-humo";
          const numero = esCatalogo ? "text-oro" : "text-rosa";
          const bordeIcono = esCatalogo ? "border-crema/30" : "border-vino/20";

          return (
            <StaggerItem key={modulo.href} className="h-full">
            <Link href={modulo.href} className={`${base} ${estilo} h-full`}>
              <div className="flex items-start justify-between gap-4">
                <span
                  className={`font-display text-sm font-semibold tracking-[0.18em] opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 ${numero}`}
                >
                  {modulo.numero}
                </span>
                <span
                  className={`grid size-9 place-items-center rounded-full border text-sm transition group-hover:rotate-45 ${bordeIcono}`}
                  aria-hidden="true"
                >
                  ↗
                </span>
              </div>

              <div className="mt-10">
                <h3 className="font-display text-3xl font-semibold tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-1">
                  {modulo.titulo}
                </h3>
                <p className={`mt-2 max-w-md text-sm leading-relaxed ${texto}`}>{modulo.texto}</p>
              </div>
            </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
