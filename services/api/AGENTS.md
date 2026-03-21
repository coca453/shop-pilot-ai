# services/api - Agents (Override)

> Scope: todo lo que cuelga de `services/api/`.
> Stack: Node.js + TypeScript.

---

## 0) Misión (MVP)

- Shopify: guardar + validar conexión + metadata
- Orquestación: llamar `services/ai-service` + persistir en Supabase
- Auth endpoints si aplica
- Healthcheck

---

## 1) Skills (Available Skills)

| Skill | Qué hace | Usar cuando |
|------|----------|------------|
| `nodejs-backend-patterns` | Capas y estructura | Crear módulos/endpoints |
| `nodejs-best-practices` | Validación/seguridad/errores | Integraciones y hardening |
| `test-driven-development` | Tests | Cambios de comportamiento |

---

## 2) Auto‑invoke Skills

| Acción | Invocar primero |
|-------|------------------|
| Diseñar módulos/capas | `nodejs-backend-patterns` |
| Validación/errores/seguridad | `nodejs-best-practices` |
| Tests | `test-driven-development` |

---

## 3) Architecture (estructura recomendada)

Propuesta:

- `src/routes`
- `src/handlers`
- `src/services`
- `src/adapters`
- `src/schemas`
- `src/utils` (mínimo)

Reglas:

- Routes: parsear request y delegar.
- Handlers: mapear HTTP <-> dominio.
- Services: casos de uso.
- Adapters: Shopify/Supabase/AI.

---

## 4) Contratos y errores

- Respuestas consistentes.
- 4xx para input/auth.
- 5xx para fallas internas.

Template error:

- `code`:
- `message`:
- `details` (opcional, sin secretos):

---

## 5) Integración Shopify

Checklist:

- Secrets solo env.
- Validación de config.
- Timeouts.
- Normalización de errores.

---

## 6) Integración Supabase

Checklist:

- No exponer service role.
- RLS considerado.
- Persistencia idempotente cuando aplique.

---

## 7) Integración AI service

- Cliente HTTP interno.
- Timeout explícito.
- Retries solo si idempotente.
- Contract tests si se puede.

---

## 8) Seguridad

- Validar input.
- Sanitizar logs.
- Rate limiting si aplica.

---

## 9) Testing (TDD)

Tipos:

- Unit: services.
- Schema: validación.
- Integration: routes.

Checklist de test:

- Caso feliz.
- Input inválido.
- Timeout/falla dependencia.

---

## 10) Observabilidad

- Logs con contexto.
- Correlation id.

---

## 11) Contributing

- Un issue por PR.
- Dif pequeño.
- Documentar contratos.

---

## 12) Anti‑patterns

- Rutas con lógica de dominio.
- Timeouts implícitos.
- Errores inconsistentes.

---

## 13) Appendix

Comandos:

- `pnpm dev:api`
- `pnpm lint`

---

(Expandir cuando exista código real.)

## 14) Runbook: integración externa (Shopify/Supabase/AI)

1. Modelar config por env.
2. Validar config al arrancar.
3. Implementar adapter aislado.
4. Timeout explícito.
5. Mapear errores del proveedor.
6. Tests (mock adapter).

## 15) Checklist de errores (API)

- `message` humano.
- `code` estable.
- `details` sin secretos.
- Status correcto.

## 16) Observabilidad (detalle)

- Loggear latencia.
- Correlation id si se define.

## 17) Naming conventions

- Rutas: kebab-case.
- Services: `XService`.
- Adapters: `XAdapter`.


## 18) Esquemas de validación (guía)

- Validar:
  - body
  - query
  - params
  - headers relevantes
- Rechazar input inesperado en endpoints críticos.

## 19) Rate limiting (cuando aplique)

- Si hay endpoints expuestos públicamente:
  - rate limit por IP/usuario
  - protección básica ante abuse

## 20) CORS y headers

- Definir CORS explícito.
- Security headers si aplica.

## 21) Persistencia (guía)

- No duplicar lógica de DB en handlers.
- Encapsular en repos/adapters.

## 22) Runbook: debugging request

- Loggear request id.
- Reproducir con payload mínimo.
- Confirmar mapping de errores.

## 23) Templates adicionales

### 23.1 Template: endpoint PR

- Endpoint:
- Schema:
- Tests:
- Docs:

### 23.2 Template: error mapping table

- Provider error -> internal code -> HTTP status -> user message


## 24) Checklist de endpoints (detallado)

- Auth:
  - ¿requiere sesión/token?
  - ¿errores 401/403 claros?
- Validación:
  - ¿schema completo?
  - ¿rechaza campos extra?
- Respuesta:
  - ¿shape consistente?
  - ¿status correcto?
- Dependencias:
  - ¿timeout explícito?
  - ¿retry policy definida?
- Observabilidad:
  - ¿logs mínimos?
  - ¿latencia?
- Tests:
  - ¿caso feliz?
  - ¿input inválido?
  - ¿falla dependencia?

## 25) Checklist Shopify (detallado)

- Manejo de rate limits.
- Manejo de errores de credenciales.
- Normalización de respuestas.

## 26) Checklist Supabase (detallado)

- Tabla y RLS consideradas.
- No exponer service role.

