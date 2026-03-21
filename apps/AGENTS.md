# apps/* - Agents (Override)

> Scope: todo lo que cuelga de `apps/`.
> Este archivo overridea al root `AGENTS.md` para decisiones de UI.

---

## 0) Objetivo

`apps/` contiene experiencias de usuario. En este MVP el foco principal es `apps/web`.

Metas por defecto:

- UX clara y consistente.
- A11y como requisito funcional.
- Performance suficiente sin micro‑optimizaciones prematuras.
- Arquitectura de front escalable (feature-based) sin complejidad extra.

---

## 1) Skills: tabla maestra (Available Skills)

Todas las skills se consultan desde `.codex/skills/<skill>/SKILL.md`.

| Skill | Qué hace | Cuándo usar | Dónde |
|------|----------|-------------|------|
| `frontend-design` | Jerarquía visual, layout, motion, dirección artística | Pantallas nuevas, re‑layout, polish | `apps/web` |
| `web-design-guidelines` | Auditoría UI/UX + accesibilidad | Revisar UI, a11y, UX regressions | `apps/web` |
| `vercel-react-best-practices` | Performance/correctness React | Data fetching, perf, refactors | `apps/web` |
| `tailwind-design-system` | Tokens y primitives Tailwind | Consistencia, refactors UI, sistema | `apps/web` |
| `test-driven-development` | Flujo TDD | Cambios de comportamiento | `apps/web` |

---

## 2) Auto‑invoke Skills (acción → skill)

Si una acción aplica, el skill indicado se invoca primero.

| Acción | Invocar primero | Por qué |
|-------|------------------|--------|
| Crear pantalla nueva | `frontend-design` | Evita UI genérica y mala jerarquía |
| Revisar accesibilidad | `web-design-guidelines` | Checklist sistemático |
| Agregar data fetching | `vercel-react-best-practices` | Evita waterfalls |
| Refactor de estilos | `tailwind-design-system` | Evita snowflakes |
| Cambiar comportamiento | `test-driven-development` | Reduce regressions |

---

## 3) Cómo se usan skills (How Skills Work)

Proceso recomendado:

1. Elegir 1 issue (`docs/issues.md`).
2. Confirmar branch (convención `issue-<n>-<slug>`).
3. Leer el `AGENTS.md` más específico (si existe).
4. Identificar acción principal y auto‑invocar skill.
5. Implementar en diffs pequeños.
6. Validar (UI + a11y + perf) antes de cerrar.

Notas:

- Skills son patrones: no copiar/pegar texto.
- Si hay conflicto skill vs repo, manda el repo.
- Si faltan reglas para un caso repetido, documentarlo en `apps/web/AGENTS.md`.

---

## 4) Principios de UI

### 4.1 Claridad

- La pantalla debe comunicar objetivo y CTA principal.
- Evitar elementos que compiten por atención.
- Copy simple: verbos claros, errores accionables.

### 4.2 Consistencia

- Espaciado: escala coherente.
- Tipografía: jerarquía coherente.
- Componentes: reutilizar primitives.

### 4.3 Accesibilidad

- Inputs con label.
- Focus visible.
- Navegación por teclado.
- Contraste.
- Estados anunciados.

---

## 5) Data fetching y estado

Reglas:

- Elegir una estrategia de server state (ej. React Query) y ser consistente.
- Evitar fetch disperso “ad‑hoc”.
- Evitar waterfalls; paralelizar queries independientes.
- Cache e invalidation explícitas.

Checklist de queries:

- ¿Es realmente server state?
- ¿Se puede prefetch?
- ¿Se puede deduplicar?
- ¿Hay retry/backoff razonable?
- ¿Qué pasa offline/error?

---

## 6) A11y checklist (detallado)

Para cada pantalla:

- Título visible y semántico (`h1` o equivalente).
- Navegación con teclado: tab order lógico.
- Focus visible en todos los controles.
- Inputs:
  - `label` asociado.
  - Errores ligados al input.
  - Mensajes claros.
- Botones/links:
  - Texto descriptivo.
  - No depender de color/ícono.
- Dialogs/menus:
  - Trap de foco.
  - Escape para cerrar.
- Imágenes:
  - `alt` útil o vacío si decorativa.

---

## 7) Performance checklist (detallado)

- Data fetching sin cascadas.
- No bloquear render con awaits no necesarios.
- Evitar dependencias pesadas.
- Evitar renders innecesarios:
  - No definir componentes dentro de componentes sin necesidad.
  - Evitar context global si no hace falta.
- Lazy load de rutas/vistas pesadas cuando corresponda.

---

## 8) Structure (estructura sugerida)

Estructura recomendada cuando exista `src/`:

- `src/features/<feature>`
- `src/components/ui`
- `src/lib/api`
- `src/lib/auth`
- `src/lib/shopify`
- `src/lib/ai`

Reglas de estructura:

- Features encapsulan: páginas, hooks, schemas, UI específica.
- UI primitives no dependen de features.
- Evitar “utils” gigante: preferir módulos por dominio.

---

## 9) Contributing (cómo contribuir en apps)

### 9.1 Nueva pantalla

- Definir objetivo.
- Definir datos.
- Definir estados.
- Implementar con skill `frontend-design`.
- Auditar con `web-design-guidelines`.

### 9.2 Refactor

- Motivo (bug, perf, consistencia).
- Dif pequeño.
- No mezclar con features.

---

## 10) Templates

### 10.1 Template: Screen spec

- Objetivo del usuario:
- CTA principal:
- Datos:
- Estados:
  - loading:
  - empty:
  - error:
- Edge cases:
- Telemetría (si aplica):

### 10.2 Template: UX review

- Problema observado:
- Severidad:
- Reproducción:
- Fix propuesto:
- Validación:

---

## 11) Anti‑patterns

- UI por “cards” sin jerarquía.
- Fetch en componentes sin estrategia.
- Estados inexistentes (pantalla vacía cuando falla).
- Tailwind sin tokens/primitives.
- Re-renders por props inestables sin necesidad.

---

## 12) FAQ

Q: ¿Cuándo crear primitives?

- Cuando un patrón visual se repite 3+ veces o cuando el costo de inconsistencia es alto.

Q: ¿Cuándo usar memoización?

- Sólo con evidencia (perf issue reproducible) o en componentes con renders costosos.

---

## 13) Appendix: comandos útiles

- Branch actual: `git rev-parse --abbrev-ref HEAD`
- Estado: `git status --porcelain`

---

(Fin del override de `apps/`.)

## 14) Runbook: revisión UI rápida (10 minutos)

1. Recorrer pantallas afectadas en desktop y mobile.
2. Forzar estados:
   - sin datos (empty)
   - error de red (error)
   - carga lenta (loading)
3. Navegar solo con teclado.
4. Revisar contraste y tamaños de click/tap.
5. Confirmar que el CTA principal es obvio.

## 15) Glosario

- *Waterfall*: llamadas secuenciales evitables que aumentan latencia.
- *Primitives*: componentes UI base (Button/Input/etc.) con variants.
- *Server state*: data remota cacheable (queries).

## 16) Notas de estilo

- Preferir frases cortas.
- Errores: explicar causa probable + acción.

