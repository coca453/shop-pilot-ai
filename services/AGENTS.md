# services/* - Agents (Override)

> Scope: todo lo que cuelga de `services/`.

---

## 0) Objetivo

Servicios backend independientes con contratos explícitos.

---

## 1) Skills (Available Skills)

| Skill | Qué hace | Usar cuando | Dónde |
|------|----------|------------|------|
| `nodejs-backend-patterns` | Arquitectura Node/TS | Definir módulos/capas | `services/api` |
| `nodejs-best-practices` | Producción Node/TS | Validación, seguridad, errores | `services/api` |
| `fastapi-python` | Patrones FastAPI | Endpoints/modelos | `services/ai-service` |
| `test-driven-development` | TDD | Cambiar comportamiento | cualquiera |

---

## 2) Auto‑invoke Skills

| Acción | Invocar primero |
|-------|------------------|
| Diseñar arquitectura | `nodejs-backend-patterns` |
| Validación/seguridad/errores | `nodejs-best-practices` |
| FastAPI endpoints/modelos | `fastapi-python` |
| Cambiar comportamiento | `test-driven-development` |

---

## 3) How Skills Work (operativa)

- Contrato primero, implementación después.
- Definir schemas request/response.
- Implementar adapters con timeouts.
- Tests mínimos.

---

## 4) Contratos

Reglas:

- Request/response explícitos.
- Versionable.
- Errores consistentes.

Plantilla de endpoint:

- Método:
- Path:
- Auth:
- Request schema:
- Response schema:
- Errores:

---

## 5) Integraciones

- Timeouts explícitos.
- Retries solo si idempotente.
- Circuit breaker solo si se justifica.
- Normalizar errores de proveedores.

---

## 6) Seguridad

- Secrets por env.
- No loggear PII.
- Validación en boundaries.

---

## 7) Healthchecks

- `GET /health`.
- No dependencias costosas.

---

## 8) Observabilidad

- Logs con contexto.
- Correlation id si se define.

---

## 9) Testing

- Unit tests por servicio.
- Integration tests en rutas críticas.

---

## 10) Anti‑patterns

- Contratos implícitos.
- Timeouts default sin control.
- Logs con datos sensibles.

---

## 11) Appendix

Comandos:

- `pnpm dev:api`
- `pnpm dev:ai`

---

(Override de `services/`.)

## 12) Runbook: endpoint nuevo

1. Definir contrato (request/response).
2. Definir auth.
3. Definir errores.
4. Implementar handler fino.
5. Implementar service.
6. Implementar adapter.
7. Tests mínimos.
8. Documentar.

## 13) Checklist de timeouts/retries

- Timeout por request.
- Retry solo idempotente.
- Backoff con límite.
- Manejo de cancelación.

## 14) Checklist de seguridad

- Sanitizar logs.
- Validar input.
- No exponer keys.

## 15) Anti‑patterns adicionales

- Contratos implícitos.
- Dependencias no aisladas.

## 16) Glosario

- Adapter: wrapper de side-effects.
- Contract test: prueba de schema.


## 17) Estructura de contrato (ejemplo)

Ejemplo de contrato (conceptual):

- `POST /v1/ai/generate`
  - request: `{ shop_id, product_context, constraints }`
  - response: `{ title, short, long, bullets, seo }`
  - errores:
    - 400 invalid_input
    - 401 unauthorized
    - 502 dependency_failed

Reglas:

- El contrato se define antes del código.
- Los nombres de campos son estables (no renombrar sin migración).

## 18) Estrategia de versionado

- Introducir prefijos `v1` en rutas cuando el contrato se estabiliza.
- Para cambios incompatibles:
  - agregar `v2` y mantener `v1` temporalmente, o
  - migración coordinada (documentar).

## 19) Manejo de errores: guía

- Errores del proveedor se normalizan.
- El cliente nunca debe ver:
  - stack traces
  - tokens
  - keys

## 20) Revisión de seguridad (checklist)

- Validación input.
- Sanitización output.
- CORS/headers (si aplica).
- Dependencias (no introducir libs innecesarias).

## 21) Runbook: incidente simple

- Identificar endpoint afectado.
- Reproducir con request mínimo.
- Confirmar si es:
  - regression (cambio reciente)
  - dependencia caída
  - config/env
- Agregar test que cubra la regresión.

## 22) Templates adicionales

### 22.1 Template: adapter spec

- Dependency:
- Timeout:
- Retry policy:
- Error mapping:
- Observability:

### 22.2 Template: endpoint checklist

- Schema request/response
- Auth
- Timeouts
- Tests
- Docs


## 23) Checklist de deploy (placeholder)

- Variables env definidas.
- Healthcheck accesible.
- Logs básicos.

## 24) Checklist de compatibilidad

- Cambios no rompen contratos existentes.
- Si rompen, documentar migración.

## 25) Appendix: ejemplos de mapping de errores

- Timeout proveedor -> 502 dependency_timeout
- 401 proveedor -> 502 dependency_auth_failed (no exponer detalle)


## 26) Notas finales

- Mantener contratos explícitos.
- Mantener adapters aislados.
- Mantener diffs pequeños.


## 27) Checklist final (servicios)

- Contrato claro.
- Timeouts explícitos.
- Errores consistentes.
- Tests mínimos.

