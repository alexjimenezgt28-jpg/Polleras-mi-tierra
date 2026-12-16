import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_URL, enlaceWhatsApp } from "@/lib/contacto";

export default function PiePagina({ origen }: { origen: "real" | "ejemplo" }) {
  return (
    <footer className="border-t border-vino/15 bg-vino text-crema">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative block h-20 w-20 overflow-hidden rounded-xl border border-oro/30 bg-[#16090c] shadow-[0_10px_24px_-14px_rgba(0,0,0,0.85)]">
              <Image
                src="/logo/Designer.png"
                alt="Polleras de Mi Tierra"
                fill
                sizes="80px"
                className="object-contain"
              />
            </span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-crema/65">
            Alquiler y venta de indumentaria típica panameña, con depósito, prueba y entrega
            coordinada.
          </p>
          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.22em] text-oro">
            Hecho con cariño para cada celebración
          </p>
        </div>

        <div>
          <div className="grid gap-3 text-sm font-medium text-crema/80">
            <Link href="/alquiler" className="inline-flex w-fit items-center rounded-full px-1 py-0.5 transition hover:text-crema focus-visible:outline-2 focus-visible:outline-oro">
              Alquiler de polleras
            </Link>
            <Link href="/ventas" className="inline-flex w-fit items-center rounded-full px-1 py-0.5 transition hover:text-crema focus-visible:outline-2 focus-visible:outline-oro">
              Prendas en venta
            </Link>
            <Link href="/catalogo" className="inline-flex w-fit items-center rounded-full px-1 py-0.5 transition hover:text-crema focus-visible:outline-2 focus-visible:outline-oro">
              Catálogo
            </Link>
            <Link href="/redes-sociales" className="inline-flex w-fit items-center rounded-full px-1 py-0.5 transition hover:text-crema focus-visible:outline-2 focus-visible:outline-oro">
              Redes sociales
            </Link>
            <Link href="/preguntas" className="inline-flex w-fit items-center rounded-full px-1 py-0.5 transition hover:text-crema focus-visible:outline-2 focus-visible:outline-oro">
              Preguntas frecuentes
            </Link>
          </div>
        </div>

        <div>
          <p className="text-sm leading-relaxed text-crema/65">
            {origen === "real"
              ? "Conectado a la base de datos. Las fotos se muestran cuando se cargan en el catálogo."
              : "Datos de ejemplo. Configura la conexión en .env para ver tus propias polleras."}
          </p>
          <Link
            href="/equipo"
            className="mt-4 inline-flex items-center justify-center rounded-full border border-oro/60 bg-crema px-4 py-2 text-xs font-bold text-vino shadow-[0_10px_24px_-16px_rgba(44,10,20,0.8)] transition duration-200 hover:-translate-y-px hover:border-oro hover:bg-white active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oro/80 focus-visible:ring-offset-2 focus-visible:ring-offset-vino"
          >
            Área del equipo
          </Link>

          <div className="mt-6 border-t border-crema/10 pt-4">
            <div className="grid gap-2 text-sm font-semibold text-crema/80">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center rounded-full px-1 py-0.5 transition hover:text-crema focus-visible:outline-2 focus-visible:outline-oro"
              >
                Instagram ↗
              </a>
              <a
                href={enlaceWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center rounded-full px-1 py-0.5 transition hover:text-crema focus-visible:outline-2 focus-visible:outline-oro"
              >
                WhatsApp · Alex Jimenez ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-crema/10 py-5">
        <nav
          aria-label="Documentos legales"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 text-[11px] font-semibold text-crema/70 sm:px-6"
        >
          <Link href="/terminos" className="inline-flex w-fit items-center rounded-full px-1 py-0.5 transition hover:text-crema focus-visible:outline-2 focus-visible:outline-oro">
            Términos y Condiciones
          </Link>
          <Link href="/privacidad" className="inline-flex w-fit items-center rounded-full px-1 py-0.5 transition hover:text-crema focus-visible:outline-2 focus-visible:outline-oro">
            Política de Privacidad
          </Link>
          <Link href="/cookies" className="inline-flex w-fit items-center rounded-full px-1 py-0.5 transition hover:text-crema focus-visible:outline-2 focus-visible:outline-oro">
            Política de Cookies
          </Link>
          <Link href="/reembolso" className="inline-flex w-fit items-center rounded-full px-1 py-0.5 transition hover:text-crema focus-visible:outline-2 focus-visible:outline-oro">
            Reembolso y Cancelación
          </Link>
        </nav>
        <p className="mt-3 text-center text-[11px] text-crema/45">
          © Polleras de Mi Tierra
        </p>
      </div>
    </footer>
  );
}