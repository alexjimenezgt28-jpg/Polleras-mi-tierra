# Checklist final de entrega

## Fechas

- Entrega en MS Teams: **16 de diciembre, 5:30 PM** como máximo.
- Presentación: **16 de diciembre, 6:30 PM a 8:30 PM, salón 3-320**.
- Entregar después de la hora resta puntos.

## Repositorio

- [x] Repositorio Git con branches (`main`, `feat/actual-diseno-2026`, `respaldo/...`).
- [x] Commits identificables: aportes de agente con `[Agente]` y al menos un commit `[Humano]`.
- [x] Crear Issues en GitHub para las tareas principales.
- [x] Abrir Pull Requests de las ramas de trabajo hacia `main` (PR #12, #16, #17).
- [x] Code review registrado en PRs #12, #16 y #17 (comentarios de revisión visibles) y mergeados a `main`.
- [ ] Trabajo reciente de docs subido a GitHub (por ahora local; no hace falta subir para la presentación, sí antes de la entrega final en Teams).
- [ ] Dejar el árbol de trabajo limpio antes de entregar (cuando vayas a entregar).

## Documentación

- [x] README con puesta en marcha y comandos.
- [x] Modelo de datos en `src/prisma/contract.prisma`.
- [x] Specs en `specs/` (outcome, arquitectura, reglas, API, criterios, AI log).
- [x] AI Development Log en `specs/ai-log.md` y `docs/ai-development-log.md`.
- [x] Diagramas de arquitectura original y final en `docs/arquitectura.md` (incluye ER).
- [x] Historial de cambios en `CHANGELOG.md`.
- [x] Análisis de estado en `docs/estado-entrega.md` y temas aplicados en `docs/temas-aplicados.md` (Lab 1–16 mapeados).
- [x] Specs actualizados con Look Builder, legal/consentimiento y notificaciones (PR #17).
- [x] Gobernanza: `CODE_OF_CONDUCT.md`, `SUPPORT.md` y plantillas en `.github/`.

## Pruebas

- [x] Framework de pruebas automatizadas (Vitest).
- [x] Pruebas unitarias de la lógica de negocio.
- [x] Integración continua (`.github/workflows/ci.yml`: lint, typecheck, test, build, check:secrets).
- [x] Cobertura de `lib/` en 65% o más.
- [x] 155 pruebas en 15 archivos.

## Aplicación

- [x] Catálogo de alquiler y venta.
- [x] Look Builder con modalidad y accesorios.
- [x] Solicitudes y confirmación de depósito.
- [x] Agenda de prueba, entrega y devolución.
- [x] Avisos por correo con enlace firmado.
- [x] Panel del equipo con clave.
- [x] Modo ejemplo sin base de datos.
- [x] Páginas legales y consentimiento trazable.
- [ ] Completar datos reales de la clienta (razón social/RUC y correo de privacidad).

## Presentación

- [x] Guion de 5 láminas y 4 minutos en `docs/presentacion.md`.
- [ ] Actualizar el guion y las láminas a 155 pruebas y nuevas funciones.
- [ ] Regenerar `docs/presentacion-final.pptx` y `docs/presentacion-final.pdf`.
- [x] Preparar capturas de respaldo por si falla la demo (`docs/capturas/`).
- [ ] Ensayar la demo con datos de ejemplo (Issue #7).
- [ ] Ensayar respuestas a preguntas y cronometrar la exposición.

## Verificación antes de entregar

Ejecutar:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

- [ ] Los cuatro comandos terminan sin errores en la última versión.
- [ ] El repositorio no tiene cambios sin commit.
- [ ] La rama está subida a GitHub.
- [x] Los PRs están revisados (comentarios) y mergeados a `main`.
- [ ] La demo está ensayada y el respaldo en capturas está listo.
- [ ] Checklist verificado y revisado por Alex Jimenez.
