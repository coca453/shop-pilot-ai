# services/ai-service - Agents (Override)

> Scope: todo lo que cuelga de `services/ai-service/`.
> Stack: Python + FastAPI.

---

## 0) Misión (MVP)

- Gemini: generación de descripciones con schema
- Gemini: análisis de soporte con schema
- Adapters LLM aislados
- Healthcheck

---

## 1) Skills (Available Skills)

| Skill | Qué hace | Usar cuando |
|------|----------|------------|
| `fastapi-python` | Patterns FastAPI/Pydantic | Endpoints, models, DI |
| `test-driven-development` | TDD | Cambios de comportamiento |

---

## 2) Auto‑invoke Skills

| Acción | Invocar primero |
|-------|------------------|
| Endpoints/modelos | `fastapi-python` |
| Tests | `test-driven-development` |

---

## 3) Architecture (estructura)

Sugerido:

- `app/api` routers
- `app/models` schemas
- `app/adapters` gemini client
- `app/prompts` prompts + parsing
- `app/services` casos de uso

Reglas:

- Endpoints finos.
- Services orquestan.
- Adapters encapsulan side effects.

---

## 4) Schemas y validación

- Request/response con Pydantic.
- Validación fuerte de salida del LLM.
- Normalización de strings/listas.

Template response:

- Campo requerido:
- Tipo:
- Descripción:

---

## 5) Integración Gemini

Checklist:

- Timeout explícito.
- Retries (si aplica) con backoff.
- Manejo de errores.
- No loggear datos sensibles.

---

## 6) Testing

Tipos:

- Unit: parsing/normalización.
- Golden tests: outputs esperados.
- Endpoint tests: HTTP contract.

Checklist:

- Caso feliz.
- Output inválido.
- Timeout.

---

## 7) Seguridad

- No exponer keys.
- Sanitizar logs.

---

## 8) Observabilidad

- Logs con contexto.

---

## 9) Contributing

- Un issue por PR.
- Contratos claros.
- Tests mínimos.

---

## 10) Anti‑patterns

- Prompts mezclados con endpoints.
- Salidas sin schema.
- Timeouts implícitos.

---

## 11) Appendix

Comandos:

- `pnpm dev:ai`

---

(Expandir cuando exista código real.)

## 12) Runbook: nuevo endpoint AI

1. Definir request/response Pydantic.
2. Definir prompt contract.
3. Implementar service.
4. Implementar adapter Gemini con timeout.
5. Validar salida contra schema.
6. Tests: parsing + schema + endpoint.

## 13) Output discipline

- No texto libre si hay contrato estructurado.
- Normalizar listas/strings.
- Rechazar/repair outputs inválidos.

## 14) Prompt hygiene

- Versionar prompts.
- Separar system/instructions/context.
- Evitar secretos.

## 15) Naming conventions

- Models: `PascalCase`.
- Routers: módulos `snake_case`.


## 16) Estrategia de validación de salida (detalle)

- Validar types (string/list/etc.).
- Validar longitudes máximas.
- Validar presencia de campos requeridos.
- Normalizar whitespace.

Opciones ante salida inválida:

1. Repair: re‑prompt con “fix JSON/schema”.
2. Fallback: valores por defecto + warning.
3. Fail fast: error 502 dependency_failed.

## 17) Timeouts y retries (recomendación)

- Timeout total por request.
- Retry máximo 1–2 intentos.
- Backoff corto.
- Cancelación/abort si el cliente cancela.

## 18) Prompt versioning

- Mantener prompts como archivos/versiones.
- Documentar cambios de prompt en PR.

## 19) PII y privacidad

- Evitar enviar PII a LLM.
- Si hay data sensible, redacción previa.

## 20) Templates adicionales

### 20.1 Template: prompt spec

- Objetivo:
- Input fields:
- Output schema:
- Constraints:
- Examples:

### 20.2 Template: golden test

- Input:
- Expected output:
- Tolerances:


## 21) Checklist de endpoints AI (detallado)

- Request model completo.
- Response model completo.
- Validación de salida LLM.
- Timeout explícito.
- Error mapping consistente.
- Tests mínimos.

## 22) Checklist de prompts

- Instrucciones claras.
- Ejemplos mínimos.
- Constraints explícitos.
- Parsing robusto.

## 23) Troubleshooting

- Si el output no parsea:
  - agregar delimitadores
  - pedir JSON estricto
  - implementar repair step


## 24) Notas finales

- Schema primero.
- Adapter aislado.
- Logs sin PII.
- Tests mínimos por cambio.


## 25) Checklist final (AI)

- Request/response schemas.
- Validación de salida.
- Timeout.
- Tests.


## 26) Recordatorio

- No output libre sin schema.
- No PII.

