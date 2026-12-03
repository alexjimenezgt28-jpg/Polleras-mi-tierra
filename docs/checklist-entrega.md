# Checklist final de entrega

## Fechas

- Entrega en MS Teams: **16 de diciembre, 5:30 PM** como máximo.
- Presentación: **16 de diciembre, 6:30 PM a 8:30 PM, salón 3-320**.
- Entregar después de la hora resta puntos.

## Repositorio

- [x] Repositorio Git con branches (`main`, `feat/actual-diseno-2026`, `respaldo/...`).
- [x] Commits identificables; los aportes de agente llevan `[Agente]`.
- [x] Crear Issues en GitHub para las tareas principales.
- [x] Abrir Pull Requests de las ramas de trabajo hacia `main`.
- [x] Revisar que la rama de trabajo esté subida a GitHub.

## Documentación

- [x] README con puesta en marcha y comandos.
- [x] Modelo de datos en `src/prisma/contract.prisma`.
- [x] Specs en `specs/` (outcome, arquitectura, reglas, API, criterios).
- [x] AI Development Log en `specs/ai-log.md` y `docs/ai-development-log.md`.
- [x] Diagramas de arquitectura original y final en `docs/arquitectura.md`.
- [x] Historial de cambios en `CHANGELOG.md`.

## Pruebas

- [x] Framework de pruebas automatizadas (Vitest).
- [x] Pruebas unitarias de la lógica de negocio.
- [x] Integración continua con `npm test`.
- [x] Cobertura de `lib/` en 65% o más.

## Aplicación

- [x] Catálogo de alquiler y venta.
- [x] Solicitudes y confirmación de depósito.
- [x] Agenda de prueba, entrega y devolución.
- [x] Avisos por correo con enlace firmado.
- [x] Panel del equipo con clave.
- [x] Modo ejemplo sin base de datos.

## Presentación

- [x] Guion de 5 láminas y 4 minutos en `docs/presentacion.md`.
- [x] Armar las láminas en PowerPoint o Google Slides (`docs/presentacion-final.pptx` y `docs/presentacion-final.pdf`).
- [x] Preparar capturas de respaldo por si falla la demo (`docs/capturas/`).
- [ ] Ensayar la demo con datos de ejemplo.
- [x] Preparar respuestas a preguntas del grupo y del profesor (`docs/presentacion.md`).

## Verificación antes de entregar

Ejecutar:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

- [x] Los cuatro comandos terminan sin errores.
- [x] El repositorio no tiene cambios sin commit.
- [x] La rama está subida a GitHub.
