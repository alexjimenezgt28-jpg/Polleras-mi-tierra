import Image from "next/image";

export default function FotoPollera({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}: {
  src: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!src) {
    return (
      <div className="grid h-full place-items-center bg-arena">
        <span className="px-4 text-center font-display text-xl text-vino">
          Foto de la pollera
        </span>
      </div>
    );
  }

  if (src.startsWith("/")) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={className}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url("${src.replace(/["\\]/g, "")}")` }}
    />
  );
}
