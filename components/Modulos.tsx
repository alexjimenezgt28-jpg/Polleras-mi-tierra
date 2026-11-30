import Link from "next/link";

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
    titulo: "Cómo funciona",
    texto: "Los tres pasos para consultar disponibilidad, enviar tu solicitud y coordinar la entrega.",
    href: "/como-funciona",
    tipo: "normal",
  },
  {
    numero: "03",
    titulo: "Preguntas",
    texto: "Depósitos, pruebas, conjuntos y entregas: respuestas claras antes de decidir.",
    href: "/preguntas",
    tipo: "normal",
  },
  {
    numero: "04",
    titulo: "Equipo",
    texto: "Área privada para gestionar reservas, fechas y disponibilidad de cada pieza.",
    href: "/equipo",
    tipo: "equipo",
  },
];

export default function Modulos() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="etiqueta-seccion">Explora</p>
          <h2 className="titulo-editorial mt-4 text-vino">Todo en su lugar.</h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-humo">
          El catálogo reúne alquiler y venta. Lo demás te acompaña para elegir con calma y
          coordinar sin vueltas.
        </p>
      </div>

      <div className="mt-9 grid gap-4 md:grid-cols-12">
        {modulos.map((modulo) => {
          const esCatalogo = modulo.tipo === "catalogo";
          const esEquipo = modulo.tipo === "equipo";

          const ancho = esCatalogo || esEquipo ? "md:col-span-7" : "md:col-span-5";
          const base =
            "group relative flex min-h-[15rem] flex-col justify-between overflow-hidden border p-6 transition duration-300 sm:p-7";

          const estilo = esCatalogo
            ? "min-h-[17rem] border-vino bg-vino text-crema hover:-translate-y-1 hover:bg-rosa"
            : esEquipo
              ? "border-2 border-dashed border-oro/70 bg-[linear-gradient(135deg,rgba(255,251,246,0.95),rgba(245,222,206,0.7))] text-vino hover:-translate-y-1 hover:border-rosa hover:shadow-[0_28px_55px_-34px_oklch(0.31_0.115_15_/_0.65)]"
              : "border-vino/15 bg-white/55 text-vino hover:-translate-y-1 hover:border-rosa/40 hover:bg-white";

          const texto = esCatalogo ? "text-crema/75" : "text-humo";
          const numero = esCatalogo ? "text-oro" : "text-rosa";
          const bordeIcono = esCatalogo ? "border-crema/30" : "border-vino/20";

          return (
            <Link
              key={modulo.href}
              href={modulo.href}
              className={`${base} ${ancho} ${estilo}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className={`font-display text-sm font-semibold tracking-[0.18em] ${numero}`}>
                  {modulo.numero}
                </span>

                {esEquipo ? (
                  <span className="border border-rosa/35 bg-crema/80 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-rosa transition group-hover:border-rosa group-hover:bg-rosa group-hover:text-crema">
                    Acceso privado
                  </span>
                ) : (
                  <span
                    className={`grid size-9 place-items-center rounded-full border text-sm transition group-hover:rotate-45 ${bordeIcono}`}
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                )}
              </div>

              <div className="mt-10">
                <h3 className="font-display text-3xl font-semibold tracking-tight">
                  {modulo.titulo}
                </h3>
                <p className={`mt-2 max-w-md text-sm leading-relaxed ${texto}`}>
                  {modulo.texto}
                </p>
                <span
                  className={`mt-5 inline-block text-[10px] font-bold uppercase tracking-[0.2em] ${
                    esEquipo ? "text-rosa" : numero
                  }`}
                >
                  {esEquipo ? "Entrar al panel" : "Abrir módulo"}
                </span>
              </div>

              {esEquipo ? (
                <span
                  className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full border border-oro/30"
                  aria-hidden="true"
                />
              ) : null}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
