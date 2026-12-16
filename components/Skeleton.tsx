type Props = {
  className?: string;
};

/**
 * Bloque de carga con la forma del contenido real. Usa pulso suave y se vuelve
 * est?tico con prefers-reduced-motion para no distraer.
 */
export default function Skeleton({ className = "" }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-vino/10 motion-reduce:animate-none ${className}`}
    />
  );
}

export function SkeletonTarjeta() {
  return (
    <div className="overflow-hidden border border-vino/10 bg-white/70">
      <Skeleton className="aspect-[3/4] w-full rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-10 w-28 rounded-full" />
          <Skeleton className="h-10 w-24 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonListado({ cantidad = 6 }: { cantidad?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="Cargando contenido" role="status">
      {Array.from({ length: cantidad }).map((_, i) => (
        <SkeletonTarjeta key={i} />
      ))}
      <span className="sr-only">Cargando?</span>
    </div>
  );
}
