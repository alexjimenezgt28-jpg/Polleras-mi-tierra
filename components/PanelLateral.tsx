"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";

type NombreIcono = "inicio" | "catalogo" | "redes" | "preguntas";

// La barra lateral evita entradas redundantes: el Look Builder se abre desde
// el Catálogo, así que no se repite aquí para no saturar la navegación.
const MODULOS: {
  href: string;
  texto: string;
  detalle: string;
  icono: NombreIcono;
}[] = [
  { href: "/", texto: "Inicio", detalle: "Portada y piezas destacadas", icono: "inicio" },
  { href: "/catalogo", texto: "Catálogo", detalle: "Alquiler, ventas y Look Builder", icono: "catalogo" },
  { href: "/redes-sociales", texto: "Redes sociales", detalle: "Instagram y WhatsApp", icono: "redes" },
  { href: "/preguntas", texto: "Preguntas", detalle: "Depósitos, pruebas y entregas", icono: "preguntas" },
];

// Trazos simples y consistentes para que el menú se sienta dibujado a mano.
function Icono({ nombre, className = "size-5" }: { nombre: NombreIcono; className?: string }) {
  const comun = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };

  switch (nombre) {
    case "inicio":
      return (
        <svg {...comun}>
          <path d="M4 11.5 12 4l8 7.5" />
          <path d="M6 10v9h12v-9" />
        </svg>
      );
    case "catalogo":
      return (
        <svg {...comun}>
          <path d="M4 5h7v14H4zM13 5h7v14h-7z" />
          <path d="M6.5 8.5h2M15.5 8.5h2" />
        </svg>
      );
    case "redes":
      return (
        <svg {...comun}>
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <circle cx="12" cy="12" r="3.4" />
          <path d="M16.6 7.4h.01" />
        </svg>
      );
    case "preguntas":
      return (
        <svg {...comun}>
          <circle cx="12" cy="12" r="8" />
          <path d="M9.8 9.5a2.3 2.3 0 0 1 4.4.8c0 1.6-2.2 2-2.2 3.5" />
          <path d="M12 17h.01" />
        </svg>
      );
  }
}

const contenedor: Variants = {
  oculto: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
};

const item: Variants = {
  oculto: { opacity: 0, x: -18 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

function estaActivo(ruta: string, href: string): boolean {
  if (href === "/") return ruta === "/";
  if (href === "/catalogo") {
    return (
      ruta === "/catalogo" ||
      ruta.startsWith("/alquiler") ||
      ruta.startsWith("/ventas") ||
      ruta.startsWith("/look")
    );
  }
  return ruta === href;
}

/**
 * Menú lateral principal. Reúne todos los módulos en un solo bloque, con
 * cascada de entrada y botones táctiles. Se cierra al navegar para no tapar la
 * página destino y mantiene el scroll bloqueado mientras está abierto.
 */
export default function PanelLateral({
  abierto,
  onCerrar,
}: {
  abierto: boolean;
  onCerrar: () => void;
}) {
  const ruta = usePathname();
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {abierto ? (
        <motion.div
          className="fixed inset-0 z-[70]"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.button
            type="button"
            aria-label="Cerrar menú"
            onClick={onCerrar}
            className="absolute inset-0 bg-vino/50 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.aside
            id="panel-lateral"
            className="relative flex h-full w-[min(22.5rem,88vw)] flex-col overflow-y-auto border-r border-oro/40 bg-crema shadow-[0_0_80px_-10px_rgba(43,15,22,0.6)]"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
          >
            <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full border border-oro/40" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 size-56 rounded-full border border-vino/10" aria-hidden="true" />

            <div className="relative flex items-start justify-between gap-3 px-6 pb-5 pt-6">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-rosa">Menú</p>
                <p className="mt-1 font-display text-2xl font-semibold text-vino">Polleras de Mi Tierra</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-oro">Alquiler típico</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.06, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={onCerrar}
                className="boton-contorno !grid !size-10 !place-items-center !p-0"
                aria-label="Cerrar menú"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </motion.button>
            </div>

            <motion.nav
              className="relative flex-1 px-4"
              aria-label="Navegación principal"
              variants={contenedor}
              initial="oculto"
              animate="visible"
            >
              <ul className="grid gap-1.5">
                {MODULOS.map((modulo) => {
                  const activo = estaActivo(ruta, modulo.href);
                  return (
                    <motion.li key={modulo.href} variants={reduce ? undefined : item}>
                      <motion.div whileHover={reduce ? undefined : { x: 4 }} whileTap={reduce ? undefined : { scale: 0.99 }}>
                        <Link
                          href={modulo.href}
                          onClick={onCerrar}
                          aria-current={activo ? "page" : undefined}
                          className={`group flex items-center gap-4 rounded-xl border px-4 py-3.5 transition-colors ${
                            activo
                              ? "border-vino bg-vino text-crema shadow-md"
                              : "border-vino/10 bg-white/60 text-vino hover:border-vino/25 hover:bg-white"
                          }`}
                        >
                          <span
                            className={`grid size-10 shrink-0 place-items-center rounded-lg border transition-colors ${
                              activo
                                ? "border-crema/20 bg-crema/10 text-crema"
                                : "border-vino/10 bg-arena/70 text-vino group-hover:bg-arena"
                            }`}
                          >
                            <Icono nombre={modulo.icono} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-bold">{modulo.texto}</span>
                            <span className={`mt-0.5 block text-[11px] leading-snug ${activo ? "text-crema/75" : "text-humo"}`}>
                              {modulo.detalle}
                            </span>
                          </span>
                          <svg viewBox="0 0 24 24" className={`size-4 shrink-0 ${activo ? "text-oro" : "text-vino/35"}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                            <path d="m9 6 6 6-6 6" />
                          </svg>
                        </Link>
                      </motion.div>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>

            <div className="relative border-t border-vino/10 px-6 py-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-humo">Ayuda rápida</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  href="/mis-polleras"
                  onClick={onCerrar}
                  className="boton-contorno boton-sm !px-3 !py-2 !text-[11px]"
                >
                  Mis polleras
                </Link>
                <Link
                  href="https://wa.me/50766794195"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boton-contorno boton-sm !px-3 !py-2 !text-[11px]"
                >
                  WhatsApp
                </Link>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
