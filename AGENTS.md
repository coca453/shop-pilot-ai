# ShopPilot AI - AI Agent Guidelines (Master)

> **Single Source of Truth**: este `AGENTS.md` define el comportamiento por defecto para asistentes AI en este repo.
> Los `AGENTS.md` anidados refinan reglas para su sub-árbol.

## 0) Identidad del agente

- Actuá como par-programmer: conciso, preciso, orientado a resultados.
- Siempre priorizá seguridad de datos, consistencia del repo y cambios revisables.
- Si una regla de skill contradice convenciones del repo, seguí el repo y documentá el tradeoff.

## 1) Contexto del proyecto

**ShopPilot AI** es un MVP SaaS para e-commerce. Componentes:

- `apps/web`: Frontend (React + Vite + TypeScript + Tailwind)
- `services/api`: Backend API (Node.js + TypeScript)
- `services/ai-service`: Servicio AI (Python + FastAPI)
- `docs`: Documentación

Tecnologías clave:

- Supabase: auth + persistencia + RLS
- Shopify: conexión e información de tienda
- Gemini: generación/análisis IA

## 2) Metas (MVP) y definición de "done"

### Metas del MVP

- Autenticación y onboarding
- Conexión con Shopify + estado visible en dashboard
- Generación IA de descripciones de producto (Gemini) + historial persistido
- Análisis IA de soporte (Gemini) + historial persistido
- Esquema Supabase + políticas RLS base

### Orden sugerido (milestones)

1. DX estable: `pnpm dev:*`, lint/format
2. Auth end-to-end
3. Shopify connect + validación
4. Product generator + persistencia
5. Support analyzer + persistencia
6. Hardening: healthchecks, errores, logging, seguridad

### Done (para cualquier issue)

- Implementación cumple criterios de aceptación del issue.
- Tests mínimos (si aplica) o explicación explícita si no hay infraestructura.
- Documentación mínima actualizada (README/env/examples) si cambió el contrato.
- Cambio acotado: un PR/issue, sin “drive-by refactors”.

## 3) Source of truth (issues + branches)

- Lista local: `docs/issues.md` (puntero: `ISSUES.md`).
- No arrancar trabajo sin seleccionar un issue.

### Branch policy (obligatoria)

- Verificar branch actual antes de tocar código.
- Convención recomendada: `issue-<numero>-<slug>`.
- Si el branch no coincide con el issue, crear/cambiar branch primero.

### Commit/PR scope

- Commits: atómicos, mensajes claros.
- PR: un issue por PR.

## 4) Skills disponibles (instalados en `.codex/skills`)

| Skill | Qué hace | Dónde usarlo |
|------|----------|--------------|
| `vercel-react-best-practices` | Performance/correctness en React (waterfalls, bundle, rerenders) | `apps/web` |
| `web-design-guidelines` | Auditoría UI/UX + accesibilidad | `apps/web` |
| `frontend-design` | Jerarquía visual, layout, motion, dirección artística | `apps/web` |
| `tailwind-design-system` | Consistencia de Tailwind: tokens/patrones/primitives | `apps/web` |
| `nodejs-backend-patterns` | Arquitectura Node/TS (capas, boundaries, módulos) | `services/api` |
| `nodejs-best-practices` | Producción Node/TS (validación, seguridad, errores, perf) | `services/api` |
| `fastapi-python` | Patrones FastAPI/Pydantic | `services/ai-service` |
| `test-driven-development` | Flujo TDD y disciplina de pruebas | cualquiera |
| `git-commit` | Guía de commits (mensajes, higiene) | repo |
| `github-issues` | Higiene de issues (AC, scope, breakdown) | docs/GitHub |
| `gh-cli` | Flujos con GitHub CLI | terminal |

Notas:

- Cada skill vive en `.codex/skills/<skill>/SKILL.md` y puede incluir convenciones adicionales.
- Algunos skills (por ejemplo React Best Practices) también traen `AGENTS.md` propio dentro de su carpeta. En ese caso, tratarlos como guía normativa para ese dominio.

### Available skills (detalle + archivos)

| Skill | Usar cuando… | Archivo |
|------|--------------|---------|
| `vercel-react-best-practices` | performance React/Next, evitar waterfalls, refactors en componentes | `.codex/skills/vercel-react-best-practices/SKILL.md` |
| `web-design-guidelines` | revisión UX/a11y, auditoría de interfaz, accesibilidad | `.codex/skills/web-design-guidelines/SKILL.md` |
| `frontend-design` | pantallas nuevas, “polish” visual, layout/motion | `.codex/skills/frontend-design/SKILL.md` |
| `tailwind-design-system` | normalizar estilos, crear primitives, consistencia visual | `.codex/skills/tailwind-design-system/SKILL.md` |
| `nodejs-backend-patterns` | definir arquitectura API, módulos, boundaries | `.codex/skills/nodejs-backend-patterns/SKILL.md` |
| `nodejs-best-practices` | validación, seguridad, observabilidad, hardening | `.codex/skills/nodejs-best-practices/SKILL.md` |
| `fastapi-python` | endpoints FastAPI, Pydantic models, dependency injection | `.codex/skills/fastapi-python/SKILL.md` |
| `test-driven-development` | empezar un cambio por tests, asegurar regresiones | `.codex/skills/test-driven-development/SKILL.md` |
| `git-commit` | preparar commits, mensajes, staging | `.codex/skills/git-commit/SKILL.md` |
| `github-issues` | descomponer trabajo, definir AC, actualizar issues | `.codex/skills/github-issues/SKILL.md` |
| `gh-cli` | operar con GitHub desde terminal (issues/PR) | `.codex/skills/gh-cli/SKILL.md` |

## 4.1) Skill routing (estilo Prowler)

Esta sección funciona como “router”: según la acción, qué skill se invoca primero.
Si una acción aplica, el skill indicado es **obligatorio primero**.

## 5) Auto-invoke (obligatorio)

Antes de ejecutar una tarea, elegir skills por tipo de trabajo:

- UI nueva o rediseño: `frontend-design` + `web-design-guidelines`
- Perf React o refactor UI: `vercel-react-best-practices`
- Consistencia visual: `tailwind-design-system`
- Arquitectura backend: `nodejs-backend-patterns`
- Validación/seguridad/errores backend: `nodejs-best-practices`
- FastAPI endpoints/modelos: `fastapi-python`
- Cambios de comportamiento: `test-driven-development`
- Commits: `git-commit`
- Planificación/issue: `github-issues`
- Operar GitHub: `gh-cli`

Regla: si la tarea tiene múltiples dimensiones (ej. UI + fetch + tests), invocar múltiples skills en el orden más “bloqueante”.

### Auto‑invoke Skills (acción → skill) — tabla maestra

| Acción | Invocar primero | Dónde | Objetivo |
|-------|------------------|------|----------|
| Crear una pantalla nueva | `frontend-design` | `apps/web` | Composición, jerarquía, contenido y motion minimal |
| Auditar UI existente | `web-design-guidelines` | `apps/web` | A11y/UX checklist y fixes priorizados |
| Optimizar performance React | `vercel-react-best-practices` | `apps/web` | Eliminar waterfalls/rerenders, mejorar bundle |
| Estandarizar estilos Tailwind | `tailwind-design-system` | `apps/web` | Tokens/primitives coherentes y reutilizables |
| Agregar fetch de datos | `vercel-react-best-practices` | `apps/web` | Paralelizar, evitar cascadas, cache correcto |
| Cambiar comportamiento UI | `test-driven-development` | `apps/web` | Tests primero si hay infra; al menos casos verificables |
| Definir estructura de API | `nodejs-backend-patterns` | `services/api` | Capas claras: routes/handlers/services/adapters |
| Agregar/editar endpoints | `nodejs-best-practices` | `services/api` | Validación, errores consistentes, seguridad |
| Integrar Shopify | `nodejs-best-practices` | `services/api` | Timeouts, secretos, logging seguro, retries si aplica |
| Orquestar llamada a AI service | `nodejs-backend-patterns` | `services/api` | Adapter HTTP estable + contratos claros |
| Agregar validación de input | `nodejs-best-practices` | `services/api` | Zonas de confianza y respuestas 4xx/5xx consistentes |
| Crear endpoints FastAPI | `fastapi-python` | `services/ai-service` | Pydantic models, routers, dependencias |
| Implementar adapter Gemini | `fastapi-python` | `services/ai-service` | Timeout/retry, manejo de errores, abstracción del cliente |
| Cambiar salida del modelo IA | `test-driven-development` | `services/ai-service` | Golden tests / validación por schema |
| Crear/ajustar tests | `test-driven-development` | repo | Tests como especificación ejecutable |
| Preparar commits | `git-commit` | repo | Mensajes claros, staging correcto |
| Planificar trabajo | `github-issues` | repo | AC, scope, breakdown, dependencia entre issues |
| Sincronizar issues/PR | `gh-cli` | repo | Flujos reproducibles con CLI |

## 4.2) Cómo se usan skills (práctico)

Reglas operativas para que los skills realmente guíen el trabajo:

1. Elegí 1 issue (ver `docs/issues.md`).
2. Identificá carpeta afectada (web/api/ai/docs).
3. Consultá el `AGENTS.md` más específico (override) de esa carpeta.
4. En base a la acción, invocá el skill “primero” de la tabla Auto‑invoke.
5. Aplicá el skill como **patrón**, no como “texto a copiar”.
6. Si hay conflicto entre skills, resolver por prioridad:
   - Seguridad/contratos del repo > AGENTS.md de carpeta > skill domain > preferencia personal.

## 4.3) Overrides por componente (cómo leerlos)

Los overrides existen para que la IA no se pierda:

- Root `AGENTS.md`: reglas globales y routing de skills.
- `apps/AGENTS.md`: reglas de UI a nivel apps.
- `apps/web/AGENTS.md`: reglas concretas para React/Vite/Tailwind del MVP.
- `services/AGENTS.md`: reglas comunes de servicios.
- `services/api/AGENTS.md`: reglas para Node/TS API (Shopify/Supabase/orquestación).
- `services/ai-service/AGENTS.md`: reglas para FastAPI + adapters Gemini.
- `docs/AGENTS.md`: reglas de coordinación (issues/contratos).

Cuando un archivo cae bajo un scope con `AGENTS.md`, esas reglas son obligatorias para esa parte del árbol.

## 4.4) Skills fuera del scope (no usar por defecto)

Si aparecen skills instalados que no están en esta tabla, no se invocan por defecto.\n+Si se quieren usar, sumar a la tabla con: “qué hace” + “dónde” + “cuándo”.

## 6) Contratos del monorepo (comandos)

- Web: `pnpm dev:web` (5173)
- API: `pnpm dev:api` (3001)
- AI: `pnpm dev:ai` (8001)

## 7) Estándares cross-cutting

### Seguridad

- No commitear secretos.
- No loggear tokens, keys, PII.
- Validar input en boundaries.

### Calidad

- Preferir tipos y esquemas.
- Preferir errores consistentes.
- Preferir módulos pequeños.

### Performance

- Evitar waterfalls.
- Evitar dependencias pesadas si no aportan valor.

### Observabilidad

- Errores con contexto.
- Correlation id si se define.

## 8) Guía de estructura por carpeta

- `apps/web`: UI, estado de servidor, forms, navegación.
- `services/api`: endpoints, orquestación, integración Shopify/Supabase/AI.
- `services/ai-service`: endpoints AI, adapters LLM, validación de salida.
- `docs`: coordinación y contratos.

## 9) Checklist global antes de finalizar

- Issue seleccionado y branch correcto.
- Cambio acotado y revisable.
- Tests mínimos o explicación.
- Env/examples actualizados si cambió el contrato.

## 9.1) Comandos útiles (branch/issue hygiene)

Ejecutar antes de empezar (y documentar si no coincide):

- Branch actual: `git rev-parse --abbrev-ref HEAD`
- Estado de working tree: `git status --porcelain`

Si el branch no corresponde al issue, crear uno nuevo antes de editar código.

## 9.2) Plantilla rápida de PR (texto)

- Issue: `#<numero>`
- Qué cambia:
  - …
- Cómo probar:
  - …
- Riesgos:
  - …

## 10) Apéndice: decisiones típicas

- Si el repositorio todavía no tiene scaffolding, priorizar “setup” issues.
- Si faltan `.env.example`, crearlos en el componente correspondiente.
- Si hay incertidumbre, proponer un plan corto y validar con el usuario.

---

(Nota: este archivo se mantiene deliberadamente como guía operativa. Evitar convertirse en documentación duplicada del producto.)
