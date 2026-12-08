import CabeceraModulo from "@/components/CabeceraModulo";
import PaginaModulo from "@/components/PaginaModulo";
import type { DocumentoLegal } from "@/lib/legal-contenido";

// Renderiza cualquier documento legal con el mismo diseño del sitio.
// Recibe el documento como dato para mantener una sola fuente de verdad.
export default function PaginaLegal({ documento }: { documento: DocumentoLegal }) {
  return (
    <PaginaModulo>
      <CabeceraModulo
        etiqueta="Documento legal"
        titulo={documento.titulo}
        descripcion={documento.resumen}
        volver={{ href: "/", destino: "la página de inicio" }}
      />

      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <p className="mb-8 text-xs font-bold uppercase tracking-[0.16em] text-humo">
          Versión {documento.version} · Actualizado el {documento.actualizado}
        </p>

        <div className="space-y-8">
          {documento.secciones.map((seccion) => (
            <article key={seccion.id} id={seccion.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl text-vino">{seccion.titulo}</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-tinta/85">
                {seccion.parrafos.map((parrafo, indice) => (
                  <p key={`${seccion.id}-${indice}`}>{parrafo}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-vino/10 pt-6">
          <a href="/terminos" className="boton-contorno !text-xs">
            Términos
          </a>
          <a href="/privacidad" className="boton-contorno !text-xs">
            Privacidad
          </a>
          <a href="/cookies" className="boton-contorno !text-xs">
            Cookies
          </a>
          <a href="/reembolso" className="boton-contorno !text-xs">
            Reembolso
          </a>
        </div>
      </section>
    </PaginaModulo>
  );
}
