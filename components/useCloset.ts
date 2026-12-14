"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  CLAVE_CLOSET,
  CLOSET_VACIO,
  normalizarCloset,
  type Closet,
} from "@/lib/favoritos";

const EVENTO_CLOSET = "polleras:closet";

// Lee el valor crudo de localStorage. Es la fuente que React compara para
// volver a renderizar el corazón y la página de Mi Clóset.
function leerTexto(): string {
  try {
    return window.localStorage.getItem(CLAVE_CLOSET) ?? "";
  } catch {
    return "";
  }
}

function suscribir(aviso: () => void): () => void {
  window.addEventListener("storage", aviso);
  window.addEventListener(EVENTO_CLOSET, aviso);

  return () => {
    window.removeEventListener("storage", aviso);
    window.removeEventListener(EVENTO_CLOSET, aviso);
  };
}

function textoDelServidor(): string {
  return "";
}

function interpretar(texto: string): Closet {
  if (texto === "") {
    return CLOSET_VACIO;
  }

  try {
    return normalizarCloset(JSON.parse(texto));
  } catch {
    return CLOSET_VACIO;
  }
}

export function useCloset() {
  const texto = useSyncExternalStore(suscribir, leerTexto, textoDelServidor);
  const closet = useMemo(() => interpretar(texto), [texto]);

  // Cada cambio se escribe de inmediato y se avisa a los demás corazones de la
  // misma página sin recargar ni perder el foco.
  const actualizar = useCallback((cambio: (actual: Closet) => Closet) => {
    try {
      const actual = interpretar(leerTexto());
      const siguiente = cambio(actual);
      window.localStorage.setItem(CLAVE_CLOSET, JSON.stringify(siguiente));
      window.dispatchEvent(new Event(EVENTO_CLOSET));
    } catch {
      // Si el navegador bloquea el almacenamiento, la interfaz sigue funcionando
      // sin favoritos en lugar de romper la página.
    }
  }, []);

  return { closet, actualizar };
}
