---
name: emil-design-eng
description: Gu?a de dise?o/ingenier?a de interfaces con la filosof?a de Emil Kowalski: animaci?n con prop?sito, rendimiento en compositor y movimiento con significado (no decoraci?n).
license: MIT
---

<!-- Recreaci?n local basada en el repositorio oficial: https://github.com/emilkowalski/skills (MIT, ? Emil Kowalski, 2026). No es copia literal; resume principios para uso dentro de este proyecto. -->

# Emil Design Engineering

## Cu?ndo usarla
- Al dise?ar o implementar interacciones UI (botones, men?s, modales, transiciones de p?gina).
- Cuando haya duda de si animar, cu?nto durar o qu? easing usar.
- Al revisar microinteracciones para que se sientan nativas y r?pidas.

## Principios clave
- **Prop?sito antes que movimiento**: cada animaci?n debe comunicar estado, relaci?n espacial o feedback; si no aporta, no existe.
- **Rendimiento en compositor**: animar preferentemente `transform` y `opacity`; evitar propiedades que disparen layout/paint (`top`, `width`, `height`).
- **Movimiento con significado**: el movimiento explica de d?nde viene algo y a d?nde va; no es decoraci?n.
- **Easing y duraci?n conscientes**: duraciones cortas para feedback (100?200ms), medias para transiciones (200?300ms); easing que refleje f?sica cre?ble (ease-out para entradas, ease-in para salidas).
- **Respeto al usuario**: soportar `prefers-reduced-motion`; nunca bloquear la interacci?n.

## Reglas de decisi?n
1. ?La animaci?n ayuda a entender el cambio? Si no ? quitarla.
2. ?Se puede lograr con `transform/opacity`? Si no ? replantear.
3. ?La duraci?n se siente instant?nea pero perceptible? Si se nota la espera ? acortar.
4. ?Funciona igual con reduced-motion? Si no ? proveer alternativa sin movimiento.
5. En m?vil: priorizar respuesta t?ctil inmediata (<100ms de feedback visual).
