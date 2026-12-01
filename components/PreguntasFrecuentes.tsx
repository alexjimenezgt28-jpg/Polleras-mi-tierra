import { INSTAGRAM_URL, enlaceWhatsApp, telefonoVisible } from "@/lib/contacto";

const preguntas = [
  {
    pregunta: "¿La pollera queda apartada al enviar la solicitud?",
    respuesta:
      "No. La fecha sigue disponible hasta que el equipo confirme que recibió el depósito. Así todos tienen la misma oportunidad.",
  },
  {
    pregunta: "¿Puedo llevar la pollera con prendas y tembleques?",
    respuesta:
      "Sí. Al solicitar puedes escoger solo la pollera o el conjunto completo. El precio de cada opción aparece en la ficha.",
  },
  {
    pregunta: "¿Cómo se coordina la prueba y la entrega?",
    respuesta:
      "El equipo anota la fecha de prueba, la entrega y la devolución en el calendario interno y te envía el recordatorio por WhatsApp.",
  },
  {
    pregunta: "¿Qué pasa si ya no puedo usar la fecha?",
    respuesta:
      "Avisa al equipo para cerrar la solicitud. Al hacerlo, la fecha vuelve a quedar libre para otra persona.",
  },
  {
    pregunta: "¿Dónde puedo ver las polleras disponibles?",
    respuesta:
      "En el catálogo, dentro del módulo de alquiler o venta. Cada ficha muestra fotos, tallas, precio y el botón para iniciar la solicitud.",
  },
  {
    pregunta: "¿Cómo resuelvo una duda antes de solicitar?",
    respuesta: `Escríbenos por Instagram o WhatsApp al ${telefonoVisible()}. Te ayudamos a elegir el estilo, revisar disponibilidad y entender qué incluye cada opción.`,
  },
];

export default function PreguntasFrecuentes() {
  return (
    <section id="preguntas" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="etiqueta-seccion">Preguntas frecuentes</p>
          <h2 className="titulo-editorial mt-4 text-vino">Lo que quizás te preguntas.</h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-humo">
            Reunimos las dudas que más aparecen antes de reservar. Si la tuya no está aquí,
            escríbenos y la revisamos contigo.
          </p>

          <div className="mt-7 border border-vino/15 bg-white/60 p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-oro">
              Atención directa
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-vino">
              Hablemos de tu fecha.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-humo">
              Respondemos por Instagram o WhatsApp para ayudarte a elegir sin compromiso.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="boton-contorno"
              >
                Instagram ↗
              </a>
              <a
                href={enlaceWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="boton-contorno"
              >
                WhatsApp ↗
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-vino/15">
          {preguntas.map((item) => (
            <details key={item.pregunta} className="group border-b border-vino/15 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-vino [&::-webkit-details-marker]:hidden">
                <span>{item.pregunta}</span>
                <span className="text-2xl font-normal text-oro transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-humo">{item.respuesta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
