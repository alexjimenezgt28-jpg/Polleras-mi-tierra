"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Fundido suave entre páginas del App Router. `AnimatePresence` con `mode="wait"`
 * deja salir el contenido anterior antes de mostrar el nuevo, evitando el cambio
 * brusco. Solo animamos opacidad para no mover el layout ni provocar saltos.
 *
 * Nota: con `scrollY` no se hace nada especial; Next restaura el scroll al navegar.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  if (reduce) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
