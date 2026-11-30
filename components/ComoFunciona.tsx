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
    <section id="como-funciona" className="lienzo border-y border-vino/10 py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="etiqueta-seccion">Cómo funciona</p>
          <h2 className="titulo-editorial mt-4 text-vino">Tres pasos y listo.</h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-humo">
            Sin vueltas: eliges, solicitas y coordinamos. La fecha se aparta únicamente cuando
            confirmamos el depósito.
          </p>
          <Link href="/catalogo?modulo=alquiler" className="boton-lleno mt-7">
            Empezar con una fecha
          </Link>
        </div>

        <div className="border-t border-vino/15">
          {pasos.map((paso, indice) => (
            <article
              key={paso.titulo}
              className="grid gap-3 border-b border-vino/15 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-5"
            >
              <span className="font-display text-3xl font-semibold text-oro">
                0{indice + 1}
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-vino">{paso.titulo}</h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-humo">{paso.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
