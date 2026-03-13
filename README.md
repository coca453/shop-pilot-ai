# ShopPilot AI

MVP SaaS para e-commerce: autenticacion, conexion con Shopify, dashboard, generacion IA de descripciones y analisis IA de soporte, con persistencia en Supabase.

## Monorepo layout

- `apps/web`: Frontend (React + Vite + TypeScript + Tailwind)
- `services/api`: Backend API (Node.js + TypeScript)
- `services/ai-service`: Servicio AI (Python + FastAPI)
- `docs`: Documentacion (opcional)

Nota: `packages/shared` queda fuera de scope para el MVP. Se crea solo si aparece duplicacion real y se define el criterio.

## Dev commands (contrato)

Estos comandos se implementan en los issues de setup de cada app/servicio, pero se toman como contrato del monorepo.

| Componente | Comando | Puerto | Env file |
| --- | --- | --- | --- |
| Web | `pnpm dev:web` | 5173 | `apps/web/.env.example` |
| API | `pnpm dev:api` | 3001 | `services/api/.env.example` |
| AI service | `pnpm dev:ai` | 8001 | `services/ai-service/.env.example` |

## Variables de entorno (alto nivel)

Se documentan completas en los `.env.example` de cada app.

- Supabase: URL + anon key (y service role solo donde corresponda)
- Shopify: credenciales/config segun enfoque del MVP
- Gemini: API key
- URLs internas entre servicios (API <-> AI service)

