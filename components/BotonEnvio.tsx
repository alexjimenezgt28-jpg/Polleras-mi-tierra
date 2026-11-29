"use client";

import type { ReactNode } from "react";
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

  return (
    <button
      type="submit"
      disabled={pending}
      className={`${className ?? ""} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {pending ? pendiente : children}
    </button>
  );
}
