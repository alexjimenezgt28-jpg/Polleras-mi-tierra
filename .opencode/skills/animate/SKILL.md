---
name: animate
description: Decide si y c?mo animar un elemento: prop?sito, easing, duraci?n y propiedades seguras para el compositor.
license: MIT
---

<!-- Recreaci?n local basada en el repositorio oficial: https://github.com/emilkowalski/skills (MIT, ? Emil Kowalski, 2026). -->

# Animate

## Cu?ndo usarla
- Antes de a?adir una animaci?n a un componente nuevo o existente.
- Al elegir easing/duraci?n para una transici?n.

## Principios clave
- **Prop?sito**: feedback, continuidad espacial, jerarqu?a o estado. Decoraci?n = ruido.
- **Propiedades compositoras**: `transform`, `opacity`. Evitar `width/height/top/left/margin`.
- **Duraci?n**: 100?150ms micro-feedback; 200?300ms transiciones de UI; >400ms solo para efectos deliberados y raros.
- **Easing**: `ease-out` para entrar (r?pido al inicio), `ease-in` para salir, `ease-in-out` para movimiento en pantalla.

## Reglas de decisi?n
- Si el usuario espera respuesta inmediata (click/tap) ? feedback <120ms, solo opacity/scale.
- Si el elemento cambia de posici?n/tama?o visible ? animar con transform (scale/translate) en vez de layout.
- Si la animaci?n se repite mucho ? hacerla m?s sutil y corta.
- Siempre agregar variante `prefers-reduced-motion: reduce` (quitar movimiento, dejar cambio instant?neo u opacity m?nima).
