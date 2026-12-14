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
          href="/alquiler"
          className="boton-foto boton-foto-gala group relative flex h-full min-h-[17rem] flex-col justify-between overflow-hidden border border-vino/20 p-6 transition duration-500 ease-out hover:-translate-y-2 hover:border-oro/70 hover:shadow-[0_30px_60px_-30px_oklch(0.31_0.115_15_/_0.9)] sm:p-7"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="rounded-full border border-crema/25 bg-vino/25 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-crema/85 backdrop-blur-sm">
              {totalPolleras} polleras
            </span>
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full border border-crema/30 text-sm transition group-hover:rotate-45"
            >
              ↗
            </span>
          </div>
          <div className="relative mt-10">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-crema">
              Alquiler
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-crema/75">
              Elige tu fecha, revisa disponibilidad y solicita con depósito.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-oro">
              Entrar al módulo
              <span aria-hidden="true" className="transition group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
        </Link>
        </StaggerItem>

        <StaggerItem className="h-full">
        <Link
          href="/ventas"
          className="boton-foto boton-foto-azul group relative flex h-full min-h-[17rem] flex-col justify-between overflow-hidden border border-vino/20 p-6 transition duration-500 ease-out hover:-translate-y-2 hover:border-oro/70 hover:shadow-[0_30px_60px_-30px_oklch(0.31_0.115_15_/_0.9)] sm:p-7"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="rounded-full border border-crema/25 bg-vino/25 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-crema/85 backdrop-blur-sm">
              {totalPrendas} prendas
            </span>
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full border border-crema/30 text-sm transition group-hover:rotate-45"
            >
              ↗
            </span>
          </div>
          <div className="relative mt-10">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-crema">
              Ventas
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-crema/75">
              Camisas, faldas, enaguas, rebozos, vestidos y polleras para comprar.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-oro">
              Entrar al módulo
              <span aria-hidden="true" className="transition group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
        </Link>
        </StaggerItem>

        <StaggerItem className="h-full sm:col-span-2 lg:col-span-1">
        <Link
          href="/look"
          className="group relative flex h-full min-h-[17rem] flex-col justify-between overflow-hidden rounded-[1.6rem] border border-oro/60 bg-[linear-gradient(135deg,#2b0f16_0%,#4d1826_55%,#7a2c3c_100%)] p-6 text-crema shadow-[0_26px_70px_-38px_oklch(0.31_0.115_15_/_0.95)] transition duration-500 hover:-translate-y-2 hover:border-oro hover:shadow-[0_34px_80px_-30px_oklch(0.73_0.12_82_/_0.55)] sm:p-7"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-oro/25 blur-3xl transition duration-700 group-hover:scale-125"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.2)_50%,transparent_70%)] transition duration-700 group-hover:translate-x-[120%]"
          />

          <div className="relative flex items-start justify-between gap-4">
            <span className="rounded-full border border-oro/50 bg-oro/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-oro">
              Nuevo
            </span>
            <span
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-full border border-oro/50 bg-vino/40 text-lg text-oro transition duration-500 group-hover:rotate-12 group-hover:scale-110"
            >
              ✦
            </span>
          </div>

          <div className="relative mt-10 max-w-lg">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-crema">
              Look Builder
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-crema/75">
              Combina pollera, prendas, tembleques y accesorios. Mira el total en tiempo real y
              envía tu look completo en una sola solicitud.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-oro/45 bg-oro/10 px-4 py-2 text-xs font-bold text-oro transition group-hover:bg-oro group-hover:text-vino">
              Armar mi look
              <span aria-hidden="true" className="transition group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
        </Link>
        </StaggerItem>
      </Stagger>
    </section>
  );
}
