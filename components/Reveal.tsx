"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

// Curva y duraci?n compartidas para que todo el sitio se sienta con el mismo ritmo.
const SUAVE = "easeOut" as const;
const DURACION = 0.45;

/**
 * Aparici?n suave (fade + desplazamiento vertical) al entrar en pantalla.
 * Respeta prefers-reduced-motion: muestra el contenido sin desplazamiento.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={reduce ? { duration: 0 } : { duration: DURACION, ease: SUAVE, delay }}
    >
      {children}
    </motion.div>
  );
}

const contenedor: Variants = {
  oculto: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const item: Variants = {
  oculto: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURACION, ease: SUAVE },
  },
};

/**
 * Contenedor de cascada. Los hijos deben ser `StaggerItem`.
 */
export function Stagger({
  children,
  className,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  once?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={reduce ? undefined : contenedor}
      initial={reduce ? false : "oculto"}
      whileInView={reduce ? undefined : "visible"}
      viewport={{ once, amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} variants={reduce ? undefined : item}>
      {children}
    </motion.div>
  );
}
