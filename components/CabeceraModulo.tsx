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
    <section className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 lg:pt-16">
      <p className="etiqueta-seccion">{etiqueta}</p>
      <div className="mt-4 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <h1 className="titulo-editorial text-vino">{titulo}</h1>
        <p className="max-w-xl border-l border-oro/60 pl-5 text-sm leading-relaxed text-humo">
          {descripcion}
        </p>
      </div>
    </section>
  );
}
