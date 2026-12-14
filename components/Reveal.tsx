"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

// Curva y duraciones compartidas para que todo el sitio se sienta con el mismo
// ritmo. Mantenerlas centralizadas evita que cada sección invente su timing.
const SUAVE = "easeOut";
const DURACION = 0.5;

/**
 * Aparición suave (fade-in + desplazamiento hacia arriba) al entrar en pantalla.
 * Se usa para textos, banners y cualquier bloque que no sea una grilla grande.
 * `once` evita re-animar al subir y bajar, lo que mantiene la lectura tranquila.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: DURACION, ease: SUAVE, delay }}
    >
      {children}
    </motion.div>
  );
}

// Variantes para cascada: el contenedor reparte un pequeño retraso entre hijos.
const contenedor: Variants = {
  oculto: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item: Variants = {
  oculto: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURACION, ease: SUAVE },
  },
};

/**
 * Contenedor de cascada. Los hijos deben ser `StaggerItem` para heredar las
 * variantes. Pensado para grupos pequeños (módulos, hubs) donde el efecto
 * "uno tras otro" se nota sin sentirse lento.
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
  return (
    <motion.div
      className={className}
      variants={contenedor}
      initial="oculto"
      whileInView="visible"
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
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}
