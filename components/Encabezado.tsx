"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const enlaces = [
  { href: "/catalogo", texto: "Catálogo" },
  { href: "/como-funciona", texto: "Cómo funciona" },
  { href: "/preguntas", texto: "Preguntas" },
];

export default function Encabezado() {
  const ruta = usePathname();
  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(() => {
    if (!menuAbierto) {
      return;
    }

    const cerrarConEscape = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        setMenuAbierto(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", cerrarConEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", cerrarConEscape);
    };
  }, [menuAbierto]);

  return (
    <header className="sticky top-0 z-40 border-b border-vino/10 bg-crema/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid size-10 place-items-center border border-oro/60 bg-vino font-display text-xs font-semibold tracking-[0.08em] text-crema transition group-hover:bg-rosa">
            PDMT
          </span>
          <span className="flex flex-col leading-tight">
            <strong className="font-display text-base font-semibold text-vino">
              Polleras de Mi Tierra
            </strong>
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-oro">
              Alquiler típico
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {enlaces.map((enlace) => {
            const activo = ruta === enlace.href;
            return (
              <Link
                key={enlace.href}
                href={enlace.href}
                className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
                  activo
                    ? "bg-vino text-crema"
                    : "text-vino/75 hover:bg-white/60 hover:text-vino"
                }`}
              >
                {enlace.texto}
              </Link>
            );
          })}
          <Link
            href="/equipo"
            className={`ml-2 rounded-full border border-dashed px-3 py-2 text-xs font-semibold transition ${
              ruta === "/equipo"
                ? "border-rosa bg-rosa text-crema"
                : "border-oro/70 text-vino/65 hover:border-rosa hover:bg-white/60 hover:text-vino"
            }`}
          >
            Equipo
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuAbierto((abierto) => !abierto)}
          className="inline-flex items-center gap-2 rounded-full border border-vino/20 px-3 py-2 text-xs font-bold text-vino md:hidden"
          aria-expanded={menuAbierto}
          aria-controls="menu-movil"
        >
          <span className="grid gap-1" aria-hidden="true">
            <span className="block h-px w-4 bg-current" />
            <span className="block h-px w-4 bg-current" />
            <span className="block h-px w-4 bg-current" />
          </span>
          {menuAbierto ? "Cerrar" : "Menú"}
        </button>
      </div>

      {menuAbierto ? (
        <div id="menu-movil" className="border-t border-vino/10 bg-crema px-4 pb-6 pt-4 md:hidden">
          <nav className="grid gap-1" aria-label="Navegación móvil">
            {enlaces.map((enlace) => (
              <Link
                key={enlace.href}
                href={enlace.href}
                onClick={() => setMenuAbierto(false)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  ruta === enlace.href
                    ? "bg-vino text-crema"
                    : "text-vino hover:bg-white/70"
                }`}
              >
                {enlace.texto}
              </Link>
            ))}
            <Link
              href="/equipo"
              onClick={() => setMenuAbierto(false)}
              className={`mt-2 rounded-xl border border-dashed px-4 py-3 text-sm font-semibold transition ${
                ruta === "/equipo"
                  ? "border-rosa bg-rosa text-crema"
                  : "border-oro/70 text-vino/65 hover:bg-white/70 hover:text-vino"
              }`}
            >
              Equipo · acceso privado
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
