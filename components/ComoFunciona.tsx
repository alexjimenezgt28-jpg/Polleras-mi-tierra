import Link from "next/link";

const pasos = [
  {
    titulo: "Escoge tu fecha",
    texto: "Mira qué polleras están libres el día de tu evento y elige la que vaya contigo.",
  },
  {
    titulo: "Envía tu solicitud",
    texto: "Escribe tu nombre y teléfono. La fecha queda en espera hasta que se confirme el depósito.",
  },
  {
    titulo: "Confirma y luce",
    texto: "Con el depósito confirmado apartamos la pollera y coordinamos prueba, entrega y devolución.",
  },
];

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="border-y border-vino/10 bg-white/35 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="etiqueta-seccion">El proceso</p>
            <h2 className="titulo-editorial mt-4 text-vino">Tres pasos, sin sorpresas.</h2>
          </div>
          <p className="max-w-xl border-l border-oro/60 pl-5 text-sm leading-relaxed text-humo">
            Eliges la pollera y la fecha, envías tu solicitud y esperas la confirmación. Cuando el
            depósito queda verificado, apartamos la pieza y coordinamos todo contigo.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pasos.map((paso, indice) => (
            <article
              key={paso.titulo}
              className="group relative overflow-hidden border border-vino/15 bg-crema/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-rosa/40 hover:bg-white"
            >
              <span className="numero-paso">0{indice + 1}</span>
              <h3 className="mt-6 font-display text-2xl font-semibold text-vino">{paso.titulo}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-humo">{paso.texto}</p>
              <span className="mt-6 block h-px w-full bg-gradient-to-r from-oro/70 via-vino/20 to-transparent" />
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-vino/15 pt-6">
          <p className="max-w-lg text-sm leading-relaxed text-humo">
            La fecha se aparta únicamente cuando confirmamos el depósito. Si cancelas, vuelve a
            quedar disponible para otra persona.
          </p>
          <Link href="/catalogo?modulo=alquiler" className="boton-lleno">
            Buscar por fecha
          </Link>
        </div>
      </div>
    </section>
  );
}
