# apps/web - Agents (Override)

> Scope: todo lo que cuelga de `apps/web/`.
> Stack: React + Vite + TypeScript + Tailwind.

---

## 0) Propósito

Este frontend implementa la experiencia de usuario del MVP.

Pantallas/flows previstos:

- Auth (signup/login) + rutas protegidas
- Dashboard
- Shopify connect flow
- IA: product generator + support analyzer + historiales

---

## 1) Skills (Available Skills)

Ubicación: `.codex/skills/<skill>/SKILL.md`.

| Skill | Qué hace | Usar cuando |
|------|----------|------------|
| `frontend-design` | Dirección artística, layout, motion | Pantallas nuevas y polish |
| `web-design-guidelines` | UX/a11y audit | Revisiones y fixes |
| `vercel-react-best-practices` | Perf/correctness React | Fetching, refactors, perf |
| `tailwind-design-system` | Tokens/primitives Tailwind | Consistencia visual |
| `test-driven-development` | TDD | Cambios de comportamiento |

---

## 2) Auto‑invoke Skills (acción → skill)

| Acción | Invocar primero |
|-------|------------------|
| Pantalla nueva / layout | `frontend-design` |
| Auditoría a11y/UX | `web-design-guidelines` |
| Perf React / refactor | `vercel-react-best-practices` |
| Design system Tailwind | `tailwind-design-system` |
| Cambio de comportamiento | `test-driven-development` |

---

## 3) How Skills Work (operativa)

Secuencia recomendada por tarea:

1. Elegir issue y branch.
2. Definir “visual thesis” (1 frase) para pantallas nuevas.
3. Definir content plan (hero/support/detail/cta) si es landing/marketing.
4. Implementar UI con estructura clara.
5. Pasar auditoría a11y/UX.
6. Revisión performance si hay fetching o listas.

---

## 4) Arquitectura sugerida

Cuando exista código real, sugerido:

- `src/features/<feature>`
  - `components/`
  - `hooks/`
  - `api/`
  - `schemas/`
- `src/components/ui` (primitives)
- `src/lib/api` (cliente tipado)
- `src/lib/env` (config)

Reglas:

- Features encapsulan detalles.
- UI primitives no dependen de features.
- Evitar circular deps.

---

## 5) Diseño/UX: reglas prácticas

- Una pantalla, una intención dominante.
- CTA principal visible.
- Evitar “card soup”: priorizar jerarquía.
- Copy:
  - Errores con causa + acción.
  - Labels descriptivos.

---

## 6) Accesibilidad (obligatorio)

Checklist:

- Inputs con label.
- Focus visible.
- Keyboard navigation completa.
- Contraste.
- `aria-*` sólo si hace falta.
- Alerts/toasts accesibles.

Casos típicos:

- Formularios:
  - Validación inline.
  - Mensajes por campo.
- Tabs/menus:
  - Roles correctos.
  - Flechas/teclado.

---

## 7) Tailwind design system

Reglas:

- Preferir tokens (spacing, colores) consistentes.
- Extraer primitives:
  - Button
  - Input
  - Select
  - Card
  - Badge
  - Alert

Checklist de estilos:

- Variants controlados.
- No duplicar clases largas.
- Evitar “magic numbers” repetidos.

---

## 8) Server state / data fetching

Política:

- Una estrategia consistente (preferir React Query si se adopta).
- Evitar waterfalls:
  - Paralelizar queries.
  - Defer await.

Checklist por query:

- Key estable.
- Error state definido.
- Loading state definido.
- Invalidation definida.
- Pagination/filters correctos.

---

## 9) Performance (React)

Checklist:

- Evitar rerenders evitables.
- Evitar memoización sin evidencia.
- Evitar “barrel imports” si impactan bundle (si aplica).
- Lazy load de rutas/vistas pesadas.

---

## 10) Error handling

Requisitos:

- Error visible para el usuario.
- Acción sugerida (reintentar, revisar credenciales).
- No mostrar stack traces.

---

## 11) Testing (cuando exista infra)

- Unit/component tests:
  - Estados de pantalla.
  - Validación de formularios.
- E2E (Playwright si se integra):
  - Login
  - Conectar Shopify
  - Generar descripción
  - Analizar soporte

---

## 12) Templates

### 12.1 Template: Feature plan

- Objetivo:
- API endpoints:
- UI states:
- Riesgos:
- Tests:

### 12.2 Template: Screen checklist

- Objetivo claro
- CTA principal
- Loading/Empty/Error
- A11y
- Perf

---

## 13) Anti‑patterns

- Fetch disperso.
- Componentes gigantes.
- Tailwind snowflake.
- Falta de estados.

---

## 14) Contributing

- Un issue por PR.
- Branch correcto.
- Dif pequeño.

---

## 15) Appendix

Comandos:

- `pnpm dev:web`
- `pnpm lint`
- `pnpm format`

---

(Expandir cuando haya código real en `apps/web`.)

## 16) Runbook: pantalla nueva (paso a paso)

1. Definir objetivo y CTA.
2. Definir datos necesarios.
3. Definir estados (loading/empty/error).
4. Componer layout (jerarquía).
5. Implementar fetch sin waterfall.
6. Auditar a11y.
7. Revisar perf (rerenders evidentes).

## 17) Checklist de forms

- Validación por campo.
- Mensajes útiles.
- Submit con estado loading.
- Manejo de errores backend.

## 18) Naming conventions (sugerido)

- Componentes: `PascalCase`.
- Hooks: `useX`.
- Features: `src/features/<feature>`.

## 19) QA manual mínima

- Mobile + desktop.
- Teclado only.
- Slow network (simulado) y error.

