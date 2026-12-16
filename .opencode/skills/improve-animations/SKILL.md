---
name: improve-animations
description: Mejora animaciones existentes ajustando prop?sito, easing, duraci?n y uso de propiedades del compositor sin cambiar la intenci?n de dise?o.
license: MIT
---

<!-- Recreaci?n local basada en el repositorio oficial: https://github.com/emilkowalski/skills (MIT, ? Emil Kowalski, 2026). -->

# Improve Animations

## Cu?ndo usarla
- Cuando una animaci?n ya existe pero se siente lenta, torpe o pesada.
- Al pulir microinteracciones antes de entregar.

## Principios clave
- Conservar la **intenci?n**; mejorar la ejecuci?n.
- Preferir menos movimiento pero m?s claro.
- Optimizar para percepci?n: el inicio r?pido (ease-out) se siente m?s responsivo.

## Reglas de decisi?n
- Entrada de elementos: `ease-out`, 180?250ms, `opacity + translateY/scale` peque?o.
- Salida: `ease-in`, 120?180ms (m?s r?pida que la entrada).
- Hover/press: 100?150ms, cambio sutil (scale 0.98?1.02 u opacity).
- Reemplazar animaciones de `height/width/top` por `scale`/`translate` + m?scara cuando sea viable.
- Si hay stagger, mantener delays cortos (30?60ms) y tope total razonable.
- Verificar en dispositivo lento/CPU throttling mentalmente: si depende de layout, simplificar.
