import Link from "next/link";
import { INSTAGRAM_URL, enlaceWhatsApp } from "@/lib/contacto";

export default function PiePagina({ origen }: { origen: "real" | "ejemplo" }) {
  return (
    <footer className="border-t border-vino/15 bg-vino text-crema">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center border border-oro/60 font-display text-xs font-semibold tracking-[0.08em] text-crema">
              PDMT
            </span>
            <p className="font-display text-2xl font-semibold">Polleras de Mi Tierra</p>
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
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-oro">Explorar</p>
          <div className="mt-4 grid gap-3 text-sm font-medium text-crema/80">
            <Link href="/catalogo?modulo=alquiler" className="transition hover:text-crema">
              Alquiler de polleras
            </Link>
            <Link href="/catalogo?modulo=ventas" className="transition hover:text-crema">
              Prendas en venta
            </Link>
            <Link href="/catalogo" className="transition hover:text-crema">
              Catálogo
            </Link>
            <Link href="/redes-sociales" className="transition hover:text-crema">
              Redes sociales
            </Link>
            <Link href="/preguntas" className="transition hover:text-crema">
              Preguntas frecuentes
            </Link>
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-oro">
            Estado del catálogo
          </p>
          <p className="mt-4 text-sm leading-relaxed text-crema/65">
            {origen === "real"
              ? "Conectado a la base de datos. Las fotos se muestran cuando se cargan en el catálogo."
              : "Datos de ejemplo. Configura la conexión en .env para ver tus propias polleras."}
          </p>
          <Link
            href="/equipo"
            className="mt-4 inline-block border-b border-oro/50 pb-1 text-sm font-semibold text-crema transition hover:border-crema"
          >
            Área del equipo
          </Link>

          <div className="mt-6 border-t border-crema/10 pt-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-oro">Síguenos</p>
            <div className="mt-3 grid gap-2 text-sm font-semibold text-crema/80">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-crema"
              >
                Instagram ↗
              </a>
              <a
                href={enlaceWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-crema"
              >
                WhatsApp · Digna Escudero ↗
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
          <Link href="/terminos" className="transition hover:text-crema">
            Términos y Condiciones
          </Link>
          <Link href="/privacidad" className="transition hover:text-crema">
            Política de Privacidad
          </Link>
          <Link href="/cookies" className="transition hover:text-crema">
            Política de Cookies
          </Link>
          <Link href="/reembolso" className="transition hover:text-crema">
            Reembolso y Cancelación
          </Link>
        </nav>
        <p className="mt-3 text-center text-[11px] text-crema/45">
          © Polleras de Mi Tierra · Panamá
        </p>
      </div>
    </footer>
  );
}
