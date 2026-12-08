---
name: polleras-proyecto
description: Flujo de trabajo del proyecto Polleras de Mi Tierra (Next.js 16 App Router). Úsala al implementar features, crear prototipos, preparar entregas del curso, hacer commits/branches/PRs o generar documentación y láminas. Incluye reglas de puertos 3000 (prototipos) y 3001 (implementación aprobada), quality gates y el recordatorio del diagrama de arquitectura.
---

# Polleras de Mi Tierra — Skill del proyecto

App de renta de polleras típicas panameñas. Next.js 16 App Router, TypeScript, Tailwind, Prisma (con modo ejemplo en memoria cuando no hay `DATABASE_URL` real).

## Contexto de entrega (curso)

- Entrega final: **16 dic 2026, 5:30 PM** por MS Teams.
- Presentación: **6:30–8:30 PM, salón 3-320**, máximo **5 láminas / 4 minutos**.
- Rúbrica: **40%** repo + specs + app, **60%** presentación y respuestas.
- Commits identificables: prefijo `[Humano]` o `[Agente]`.

## Puertos y entornos

- **3000 = prototipos / pruebas.** Aquí se muestra y valida la idea. No se considera terminado.
- **3001 = implementación aprobada.** Solo se pasa aquí cuando el usuario aprueba el prototipo.
- Hoy **no existe separación real de entornos**: el mismo código corre en ambos puertos. Si se necesita aislar, proponer al usuario una de estas opciones antes de implementar:
  - rama `prototipos-3000` con flag de entorno, o
  - dos archivos `.env` distintos.
- No asumir que algo está "en 3001" solo por el puerto.

## Flujo de trabajo por feature

1. Entender el pedido y el código existente (`app/`, `lib/`, `src/prisma/`).
2. Avisar brevemente **qué se hará justo antes de hacerlo**.
3. Implementar en modo prototipo (3000), reutilizando patrones existentes: server components, server actions en `app/actions.ts`, modo ejemplo en memoria.
4. Verificar con los quality gates (abajo).
5. Explicar en lenguaje simple, sin tecnicismos, y decir cómo probar (URL + pasos).
6. Esperar aprobación del usuario antes de llevarlo a 3001.

## Reglas de código

- Antes de escribir código, leer las guías de Next.js en `node_modules/next/dist/docs/` (ver `AGENTS.md`).
- Reutilizar utilidades existentes: `lib/fechas.ts`, `lib/reservas.ts`, `lib/catalogo.ts`, `lib/catalogo-db.ts`, `lib/memoria.ts`, `lib/correos.ts`, `lib/acceso.ts`.
- Comentarios en español que expliquen el **porqué** de las decisiones (ver `AGENTS.md`). No comentar obviedades ni dejar código comentado sin explicación.
- Mantener el modo ejemplo funcional cuando `DATABASE_URL` está vacía o contiene `user:password@localhost` / `mydb`.
- Autenticación del equipo por cookie (`lib/acceso.ts`); proteger rutas de `/equipo`.

## Reglas profesionales (obligatorias)

Fuente de verdad: `AGENTS.md`. Aplican a toda modificación:

1. Justificar la decisión técnica antes de implementar.
2. Documentar el porqué en funciones y bloques complejos, con comentarios en español.
3. Mantener capas lógicas (importaciones, tipos, lógica, exportaciones) y nombres descriptivos (camelCase / PascalCase).
4. TypeScript estricto; sin `any` sin justificar; validar los datos de entrada.
5. `try/catch` y mensaje amigable en funciones que toquen la base de datos o APIs externas.
6. No hardcodear credenciales ni rutas absolutas.
7. Registrar el resumen del cambio con `docs/plantilla-resumen-cambio.md` en `docs/ai-development-log.md` y reflejar lo relevante en `CHANGELOG.md`.

## Git

- No hacer commit/push salvo que el usuario lo pida explícitamente.
- Antes de commitear: revisar `git status`, `git diff`, `git log --oneline -10`.
- Mensajes de commit en inglés, imperativo, con prefijo `[Humano]` o `[Agente]`.
- Ramas de trabajo con nombre descriptivo (ej. `feat/actual-diseno-2026`).
- `gh` **está instalado y autenticado** como `alexjimenezgt28-jpg`. Repo por defecto: `alexjimenezgt28-jpg/Polleras-mi-tierra`, rama base `main`.
- Si `gh` no aparece en PATH en la sesión actual, usar la ruta completa `C:\Program Files\GitHub CLI\gh.exe` o reiniciar opencode para tomar el PATH actualizado.

## Quality gates (obligatorios antes de cerrar una tarea)

```
npm run lint
npm run typecheck
npm test
npm run build
```

- Todos deben pasar. Tests con Vitest en `lib/__tests__/`.
- Si se agrega lógica nueva en `lib/`, agregar pruebas y actualizar el conteo en `README.md` si aplica.
- Tras `npm run build`, Prisma puede tocar `src/prisma/contract.d.ts` y `contract.json` (solo CRLF); revisar y dejar el árbol limpio.

## Documentación

- Specs en `specs/` (`outcome`, `architecture`, `business-rules`, `api`, `acceptance-criteria`, `ai-log`).
- Diagramas en `docs/arquitectura.md` (original y final, Mermaid).
- Bitácora en `docs/ai-development-log.md`, cambios en `CHANGELOG.md`.
- Guion de presentación en `docs/presentacion.md`, checklist en `docs/checklist-entrega.md`.
- Gobernanza del repositorio: `.opencode/skills/polleras-gobernanza/SKILL.md` (LICENSE, CONTRIBUTING, SECURITY, CODE_OF_CONDUCT, SUPPORT, plantillas y CI).
- Datos pendientes de la clienta: `docs/pendientes-cliente.md`. Decisiones de gobernanza: `docs/decisions.md`.

## Paso final de presentación (recordatorio obligatorio)

Al preparar las láminas, **avisar siempre**:

> Agrega el diagrama de arquitectura de `docs/arquitectura.md` a la lámina 3 (diagrama original y diagrama final). Está en ese archivo, en formato Mermaid; exportarlo a PNG si se necesita imagen.

Si el diagrama original que se envió al profesor era distinto, reemplazarlo antes de la entrega.
