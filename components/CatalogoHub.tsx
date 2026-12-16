import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/Reveal";

/**
 * Hub del catálogo: cada módulo navega a su propia página para que alquiler y
 * venta no compartan el mismo scroll. Look Builder se presenta como una
 * experiencia aparte, con un tratamiento visual distinto al resto de tarjetas.
 */
export default function CatalogoHub({
  totalPolleras,
  totalPrendas,
}: {
  totalPolleras: number;
  totalPrendas: number;
}) {
  return (
    <section aria-label="Módulos del catálogo">
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StaggerItem className="h-full">
          <Link
            href="/alquiler" style={{ backgroundImage: "linear-gradient(145deg, rgba(59,15,26,0.86) 0%, rgba(90,21,38,0.76) 55%, rgba(122,36,56,0.82) 100%), url(/alquiler/lujo-negra-m.jpg)" }}
            className="group relative flex h-full min-h-[17rem] flex-col justify-between overflow-hidden rounded-[1.4rem] border border-oro/25 bg-cover bg-center p-6 text-crema shadow-[0_24px_60px_-34px_rgba(44,10,20,0.85)] transition duration-300 hover:-translate-y-1 hover:border-oro/55 hover:shadow-[0_30px_70px_-32px_rgba(44,10,20,0.9)] sm:p-7"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'%3E%3Cg fill='none' stroke='%23fff7ed' stroke-width='0.9'%3E%3Ccircle cx='36' cy='36' r='10'/%3E%3Ccircle cx='36' cy='36' r='18'/%3E%3Cpath d='M36 4v12M36 56v12M4 36h12M56 36h12M13 13l8.5 8.5M50.5 50.5 59 59M59 13l-8.5 8.5M21.5 50.5 13 59'/%3E%3Cpath d='M36 18 54 36 36 54 18 36Z'/%3E%3C/g%3E%3C/svg%3E\")",
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,236,214,0.16),transparent_45%)]"
            />
            <div className="relative flex items-start justify-between gap-4">
              <span className="rounded-full border border-oro/35 bg-vino/30 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-crema/90 backdrop-blur-sm">
                {totalPolleras} polleras
              </span>
              <span
                aria-hidden="true"
                className="grid size-9 place-items-center rounded-full border border-crema/25 bg-white/5 text-crema/90 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </span>
            </div>
            <div className="relative mt-10">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-crema">
                Alquiler
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-crema/80">
                Elige tu fecha, revisa disponibilidad y solicita con depósito.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-oro">
                Entrar al módulo
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 transition duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </Link>
        </StaggerItem>

        <StaggerItem className="h-full">
          <Link
            href="/ventas" style={{ backgroundImage: "linear-gradient(145deg, rgba(47,19,32,0.86) 0%, rgba(90,26,47,0.76) 55%, rgba(138,58,74,0.82) 100%), url(/alquiler/lujo-zurcida-naranja-m.jpg)" }}
            className="group relative flex h-full min-h-[17rem] flex-col justify-between overflow-hidden rounded-[1.4rem] border border-oro/25 bg-cover bg-center p-6 text-crema shadow-[0_24px_60px_-34px_rgba(44,10,20,0.85)] transition duration-300 hover:-translate-y-1 hover:border-oro/55 hover:shadow-[0_30px_70px_-32px_rgba(44,10,20,0.9)] sm:p-7"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'%3E%3Cg fill='none' stroke='%23fff7ed' stroke-width='0.9'%3E%3Ccircle cx='36' cy='36' r='10'/%3E%3Ccircle cx='36' cy='36' r='18'/%3E%3Cpath d='M36 4v12M36 56v12M4 36h12M56 36h12M13 13l8.5 8.5M50.5 50.5 59 59M59 13l-8.5 8.5M21.5 50.5 13 59'/%3E%3Cpath d='M36 18 54 36 36 54 18 36Z'/%3E%3C/g%3E%3C/svg%3E\")",
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(255,220,190,0.14),transparent_45%)]"
            />
            <div className="relative flex items-start justify-between gap-4">
              <span className="rounded-full border border-oro/35 bg-vino/30 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-crema/90 backdrop-blur-sm">
                {totalPrendas} prendas
              </span>
              <span
                aria-hidden="true"
                className="grid size-9 place-items-center rounded-full border border-crema/25 bg-white/5 text-crema/90 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </span>
            </div>
            <div className="relative mt-10">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-crema">
                Ventas
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-crema/80">
                Camisas, faldas, enaguas, rebozos, vestidos y polleras para comprar.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-oro">
                Entrar al módulo
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 transition duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </Link>
        </StaggerItem>

        <StaggerItem className="h-full sm:col-span-2 lg:col-span-1">
          <Link
            href="/look" style={{ backgroundImage: "linear-gradient(135deg, rgba(43,15,22,0.84) 0%, rgba(77,24,38,0.72) 55%, rgba(109,34,52,0.82) 100%), url(/alquiler/lujo-negra-fiuccia-xl.jpg)" }}
            className="group relative flex h-full min-h-[17rem] flex-col justify-between overflow-hidden rounded-[1.6rem] border border-oro/45 bg-cover bg-center p-6 text-crema shadow-[0_26px_70px_-38px_rgba(44,10,20,0.95)] transition duration-300 hover:-translate-y-1 hover:border-oro/75 hover:shadow-[0_34px_80px_-34px_rgba(180,130,70,0.35)] sm:p-7"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-oro/20 blur-3xl transition duration-500 group-hover:scale-110"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.08)_50%,transparent_65%)] opacity-0 transition duration-500 group-hover:opacity-100"
            />

            <div className="relative flex items-start justify-between gap-4">
              <span className="rounded-full border border-oro/50 bg-oro/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-oro">
                Nuevo
              </span>
              <span
                aria-hidden="true"
                className="grid size-11 place-items-center rounded-full border border-oro/45 bg-vino/35 text-oro transition duration-300 group-hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z" />
                  <path d="M18.5 14.5 19.4 17l2.6.9-2.6.9-.9 2.5-.9-2.5-2.6-.9 2.6-.9.9-2.5Z" />
                </svg>
              </span>
            </div>

            <div className="relative mt-10 max-w-lg">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-crema">
                Look Builder
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-crema/80">
                Combina pollera, prendas, tembleques y accesorios. Mira el total en tiempo real y
                envía tu look completo en una sola solicitud.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-oro/45 bg-crema/15 px-4 py-2 text-xs font-bold text-crema backdrop-blur-sm transition duration-300 group-hover:bg-crema/20">
                Armar mi look
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 transition duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </Link>
        </StaggerItem>
      </Stagger>
    </section>
  );
}
