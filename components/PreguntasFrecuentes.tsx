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
];

export default function PreguntasFrecuentes() {
  return (
    <section id="preguntas" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20">
      <p className="etiqueta-seccion">Preguntas frecuentes</p>
      <h2 className="titulo-editorial mt-4 text-vino">Lo que quizás te preguntas.</h2>

      <div className="mt-9 border-t border-vino/15">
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
    </section>
  );
}
