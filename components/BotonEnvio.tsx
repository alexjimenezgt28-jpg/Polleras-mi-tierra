"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useFormStatus } from "react-dom";

export default function BotonEnvio({
  children,
  className,
  pendiente = "Guardando...",
}: {
  children: ReactNode;
  className?: string;
  pendiente?: string;
}) {
  const { pending } = useFormStatus();
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="submit"
      disabled={pending}
      whileHover={reduce || pending ? undefined : { scale: 1.01 }}
      whileTap={reduce || pending ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.12, ease: "easeOut" }}
      className={`${className ?? ""} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {pending ? pendiente : children}
    </motion.button>
  );
}
