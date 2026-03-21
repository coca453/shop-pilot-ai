# docs/* - Agents (Override)

> Scope: todo lo que cuelga de `docs/`.

---

## 0) Objetivo

`docs/` coordina contratos, setup y el listado local de issues.

---

## 1) Skills (Available Skills)

| Skill | Qué hace | Usar cuando |
|------|----------|------------|
| `github-issues` | AC/scope/breakdown | Crear/actualizar issues |
| `gh-cli` | Flujos GitHub | Operar issues/PR |

---

## 2) Auto‑invoke skills

| Acción | Invocar primero |
|-------|------------------|
| Crear/actualizar issues | `github-issues` |
| Operar GitHub | `gh-cli` |

---

## 3) Source of truth

- `docs/issues.md` es la lista local.
- `ISSUES.md` apunta a `docs/issues.md`.

---

## 4) Reglas de documentación

- Docs cortas y accionables.
- Checklists.
- Comandos coherentes con `README.md`.
- Evitar duplicación de decisiones: linkear.

---

## 5) Checklist para `docs/issues.md`

- Fecha `Generado:` actual.
- Total/open/closed coherente.
- Links válidos.
- Títulos sin ambigüedad.

---

## 6) Templates

### 6.1 Template: issue (local)

- Título:
- Descripción:
- Acceptance criteria:
  - [ ] ...
- Out of scope:
- Notas:

### 6.2 Template: change log

- Fecha:
- Qué cambió:
- Impacto:

---

## 7) Anti‑patterns

- Docs sin comandos reproducibles.
- Issues sin AC.
- Duplicar info del README.

---

## 8) Appendix

Comandos útiles:

- `git rev-parse --abbrev-ref HEAD`
- `git status --porcelain`

---

(Override de docs.)

## 9) Runbook: mantener `docs/issues.md`

- Si cambia GitHub:
  - actualizar tabla (título/labels/estado)
  - actualizar `Total/Open/Closed`
  - actualizar fecha `Generado:`

## 10) Checklist de README

- Comandos dev correctos.
- Puertos correctos.
- Variables env documentadas.

## 11) Estándar de aceptación (AC)

Cada issue debería tener:

- Outcome observable.
- Criterios verificables.
- Out of scope.

## 12) Anti‑patterns adicionales

- Docs largas sin pasos.
- Issues sin definición de done.

## 13) Glosario

- AC: Acceptance Criteria.
- DX: Developer Experience.


## 14) Runbook: preparar release notes (simple)

- Enumerar issues cerrados.
- Resumir en 5–10 bullets.
- Incluir breaking changes.

## 15) Checklist de `AGENTS.md`

- Routing de skills actualizado.
- Auto‑invoke table consistente.
- Overrides por carpeta coherentes.

## 16) Estructura recomendada para docs futuras

- `docs/adr/` para decisiones (si se adopta)
- `docs/runbooks/` para incidentes
- `docs/specs/` para contratos

## 17) Template: ADR (decision record)

- Contexto:
- Decisión:
- Consecuencias:
- Alternativas consideradas:

## 18) Template: contract doc

- Endpoint:
- Request/response:
- Errores:
- Ejemplos:

## 19) FAQ

Q: ¿Qué es fuente de verdad?

- Para issues: `docs/issues.md`.
- Para reglas de agente: `AGENTS.md` root + overrides.

Q: ¿Cuándo actualizar docs?

- Cuando el contrato cambie o el setup cambie.


## 20) Checklist de issue (detallado)

- Título describe outcome.
- AC en bullets verificables.
- Out of scope.
- Notas de implementación (si aplica).
- Links a diseños/decisiones.

## 21) Checklist de PR description

- Issue link.
- Qué cambia.
- Cómo probar.
- Riesgos.

## 22) Runbook: cuando hay conflicto de reglas

- Prioridad:
  1. Seguridad/contratos del repo
  2. `AGENTS.md` root
  3. Override de carpeta
  4. Skill


## 23) Templates extra

### 23.1 Template: checklist de setup

- Prerequisitos:
- Instalación:
- Variables env:
- Comandos dev:
- Troubleshooting:

### 23.2 Template: runbook (incidente)

- Síntomas:
- Impacto:
- Diagnóstico:
- Mitigación:
- Follow-ups:

## 24) Notas finales

- Mantener `docs/issues.md` como fuente local.
- Mantener `AGENTS.md` como fuente de reglas.


## 25) Checklist final (docs)

- Docs accionables.
- Links válidos.
- AC claros.


## 26) Estilo de escritura

- Preferir bullets.
- Evitar párrafos largos.
- Incluir comandos reproducibles.

## 27) Revisión final

- ¿Se puede seguir sin contexto previo?
- ¿Está actualizado el contrato?


## 28) Comandos útiles (docs)

- Buscar TODOs: `rg -n "TODO" docs`
- Ver issues local: `Get-Content docs/issues.md -TotalCount 40`


## 29) Nota

- Si falta info, crear un issue.


## 30) Fin

(Override `docs/`.)

