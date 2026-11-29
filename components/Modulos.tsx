import Link from "next/link";

const modulos = [
  {
    numero: "01",
    titulo: "Alquiler",
    texto: "Polleras para tu fecha, con disponibilidad y solicitud con depósito.",
    href: "/alquiler",
  },
  {
    numero: "02",
    titulo: "Ventas",
    texto: "Camisas, faldas, enaguas, rebozos, vestidos y polleras en venta.",
    href: "/ventas",
  },
  {
    numero: "03",
    titulo: "Catálogo",
    texto: "Índice general para elegir entre polleras en alquiler y prendas en venta.",
    href: "/catalogo",
  },
  {
    numero: "04",
    titulo: "Cómo funciona",
    texto: "Los tres pasos para consultar, solicitar y recibir tu pollera.",
    href: "/como-funciona",
  },
  {
    numero: "05",
    titulo: "Preguntas",
    texto: "Respuestas claras sobre depósitos, conjuntos, pruebas y entregas.",
    href: "/preguntas",
  },
];

export default function Modulos() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-rosa">Elige un módulo</p>
      <h2 className="mt-2 font-display text-3xl text-vino">Entra solo a lo que necesitas</h2>
      <div className="linea-adorno mt-4" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modulos.map((modulo) => (
          <Link
            key={modulo.href}
            href={modulo.href}
            className="tarjeta tarjeta-interactiva group flex flex-col p-6"
          >
            <span className="font-display text-sm font-bold tracking-[0.2em] text-oro">
              {modulo.numero}
            </span>
            <h3 className="mt-4 font-display text-xl text-vino">{modulo.titulo}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-tinta/70">{modulo.texto}</p>
            <span className="mt-5 text-xs font-bold uppercase tracking-wide text-rosa transition group-hover:text-vino">
              Abrir módulo
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
