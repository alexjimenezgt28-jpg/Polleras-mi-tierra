---
name: review-animations
description: Revisa animaciones existentes para detectar problemas de prop?sito, duraci?n, easing, propiedades no compositoras y accesibilidad.
license: MIT
---

<!-- Recreaci?n local basada en el repositorio oficial: https://github.com/emilkowalski/skills (MIT, ? Emil Kowalski, 2026). -->

# Review Animations

## Cu?ndo usarla
- Al auditar una UI con animaciones que "se sienten raras" o lentas.
- Antes de dar por terminada una interacci?n animada.

## Principios clave
- Buscar **movimiento sin prop?sito** (decoraci?n) y eliminarlo.
- Verificar que solo se animen `transform` y `opacity`.
- Confirmar duraciones proporcionales a la distancia/importancia del cambio.
- Validar accesibilidad con `prefers-reduced-motion`.

## Reglas de decisi?n (checklist)
1. **Prop?sito**: ?qu? comunica esta animaci?n? Si la respuesta es "verse bonito" ? eliminar o justificar.
2. **Propiedades**: ?anima layout/paint? ? migrar a transform/opacity.
3. **Duraci?n**: ?>300ms para un feedback simple? ? reducir. ?<80ms para algo grande? ? aumentar levemente.
4. **Easing**: ?linear en movimiento de UI? ? cambiar a ease-out/ease-in-out seg?n caso.
5. **Interrupci?n**: ?se puede interactuar durante/tras la animaci?n sin bloqueo? 
6. **Reduced motion**: ?respeta `prefers-reduced-motion`?
7. **Consistencia**: ?easing/duraci?n coherentes con el resto del sistema?
Reportar hallazgos como: problema ? por qu? importa ? cambio concreto.
