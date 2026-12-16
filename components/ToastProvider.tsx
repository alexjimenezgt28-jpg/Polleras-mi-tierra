"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type TipoToast = "exito" | "error" | "info";

type Toast = {
  id: number;
  tipo: TipoToast;
  mensaje: string;
};

type Ctx = {
  mostrarToast: (mensaje: string, tipo?: TipoToast) => void;
};

const ToastContext = createContext<Ctx | null>(null);

const estilos: Record<TipoToast, string> = {
  exito: "border-emerald-600/25 bg-emerald-50 text-emerald-900",
  error: "border-rosa/25 bg-rose-50 text-rose-900",
  info: "border-vino/20 bg-crema text-vino",
};

function Icono({ tipo }: { tipo: TipoToast }) {
  if (tipo === "exito") {
    return (
      <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="m5 12.5 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (tipo === "error") {
    return (
      <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 8v5m0 3h.01M12 3 2 20h20L12 3Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 10.5V16m0-5.5h.01" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Proveedor global de toasts. Centraliza avisos breves (copiado, guardado, error)
 * para no repetir estado local en cada bot?n y mantener un patr?n consistente.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(0);
  const timers = useRef(new Map<number, number>());
  const reduce = useReducedMotion();

  const quitar = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer) window.clearTimeout(timer);
    timers.current.delete(id);
    setToasts((actual) => actual.filter((t) => t.id !== id));
  }, []);

  const mostrarToast = useCallback((mensaje: string, tipo: TipoToast = "info") => {
    idRef.current += 1;
    const id = idRef.current;
    setToasts((actual) => [...actual.slice(-2), { id, tipo, mensaje }]);
    const timer = window.setTimeout(() => quitar(id), 3500);
    timers.current.set(id, timer);
  }, [quitar]);

  const valor = useMemo(() => ({ mostrarToast }), [mostrarToast]);

  return (
    <ToastContext.Provider value={valor}>
      {children}
      <div
        aria-live="polite"
        aria-label="Notificaciones"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-4 sm:items-end"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border px-4 py-3 shadow-lg backdrop-blur ${estilos[toast.tipo]}`}
              role="status"
              onMouseEnter={() => {
                const timer = timers.current.get(toast.id);
                if (timer) { window.clearTimeout(timer); timers.current.delete(toast.id); }
              }}
              onMouseLeave={() => {
                if (timers.current.has(toast.id)) return;
                const timer = window.setTimeout(() => quitar(toast.id), 1800);
                timers.current.set(toast.id, timer);
              }}
            >
              <Icono tipo={toast.tipo} />
              <p className="min-w-0 flex-1 text-sm font-medium leading-relaxed">{toast.mensaje}</p>
              <button
                type="button"
                onClick={() => quitar(toast.id)}
                className="shrink-0 rounded p-1 opacity-70 transition hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vino/30"
                aria-label="Cerrar aviso"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): Ctx {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast debe usarse dentro de ToastProvider");
  }
  return ctx;
}
