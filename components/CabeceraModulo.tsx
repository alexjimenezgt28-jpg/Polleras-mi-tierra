export default function CabeceraModulo({
  etiqueta,
  titulo,
  descripcion,
}: {
  etiqueta: string;
  titulo: string;
  descripcion: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-rosa">{etiqueta}</p>
      <h1 className="mt-2 font-display text-4xl text-vino">{titulo}</h1>
      <div className="linea-adorno mt-4" />
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-tinta/70">{descripcion}</p>
    </section>
  );
}
