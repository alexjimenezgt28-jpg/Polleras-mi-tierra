---
name: find-animation-opportunities
description: Identifica d?nde una animaci?n aportar?a claridad (feedback, continuidad, jerarqu?a) y d?nde no conviene animar.
license: MIT
---

<!-- Recreaci?n local basada en el repositorio oficial: https://github.com/emilkowalski/skills (MIT, ? Emil Kowalski, 2026). -->

# Find Animation Opportunities

## Cu?ndo usarla
- Al revisar una interfaz est?tica para detectar puntos donde falta feedback o continuidad.
- Al priorizar trabajo de motion sin sobredise?ar.

## Principios clave
- Animar para **explicar** cambios, no para decorar.
- Los mejores candidatos: cambios de estado, aparici?n/desaparici?n, relaci?n origen-destino, feedback de acci?n.
- Menos es m?s: pocas animaciones bien elegidas > muchas mediocres.

## Reglas de decisi?n
Buscar oportunidades en:
- **Feedback**: botones/acciones sin confirmaci?n visual ? a?adir respuesta de press (scale/opacity 100ms).
- **Continuidad espacial**: modales/paneles que aparecen de golpe ? origen desde el disparador (scale+fade).
- **Cambios de estado**: toggles, tabs, acordeones ? transici?n suave de indicador/contenido.
- **Listas que cambian**: inserci?n/eliminaci?n ? fade/slide leve para preservar contexto.
Evitar animar:
- Texto de lectura, contenido denso, acciones frecuentes repetitivas.
- Cualquier cosa que retrase la tarea principal.
- Donde `prefers-reduced-motion` est? activo.
Para cada oportunidad: describir trigger, prop?sito, propiedad (transform/opacity), duraci?n y easing.
