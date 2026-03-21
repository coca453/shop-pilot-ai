# ShopPilot AI

MVP SaaS para e-commerce: autenticación, conexión con Shopify, dashboard, generación IA de descripciones y análisis IA de soporte, con persistencia en Supabase.

## Requisitos

- Node.js (recomendado: LTS) + `pnpm` (ver `package.json#packageManager`)
- Python 3.12+ (para `services/ai-service`)

## Monorepo layout

- `apps/web`: Frontend (React + Vite + TypeScript + Tailwind)
- `services/api`: Backend API (Node.js + TypeScript)
- `services/ai-service`: Servicio AI (Python + FastAPI)
- `docs`: Documentación

Nota: `packages/shared` queda fuera de scope para el MVP. Se crea solo si aparece duplicación real y se define el criterio.

## Setup (1 vez)

```bash
pnpm install
```

Si `pnpm` muestra un warning de “Ignored build scripts”, revisá y aprobá los necesarios:

```bash
pnpm approve-builds
```

## Variables de entorno

- Copiá cada ejemplo a su `.env` (o `.env.local`) en el mismo directorio y completá valores:
  - Web: `apps/web/.env.example`
  - API: `services/api/.env.example`
  - AI service: `services/ai-service/.env.example`

Tip: existe un `.env.example` a nivel repo solo como referencia mínima; preferí los `.env` por servicio.

## Dev commands (contrato)

| Componente | Comando | Puerto | 
| --- | --- | --- |
| Web | `pnpm dev:web` | 5173 |
| API | `pnpm dev:api` | 3001 |
| AI service | `pnpm dev:ai` | 8001 |

## Cómo correr en local

En 3 terminales:

```bash
pnpm dev:web
pnpm dev:api
pnpm dev:ai
```

- Web: `http://localhost:5173`
- API: `http://localhost:3001` (health simple en `GET /`)
- AI service: `http://localhost:8001` (health en `GET /health`)

## AI service (Python)

El comando `pnpm dev:ai` levanta `uvicorn`, pero requiere dependencias Python instaladas.

```bash
python -m venv services/ai-service/.venv
# Windows
.\services\ai-service\.venv\Scripts\Activate.ps1
pip install -r services/ai-service/requirements.txt
```

## Troubleshooting

- `Failed to load PostCSS config`: verificar que `package.json` (root) no tenga BOM (UTF-8 con firma) y reiniciar Vite.
- Puertos ocupados: cambiar `PORT` (API/AI service) o parar el proceso que lo usa.

## Supabase setup

Ver docs/supabase.md para el setup mínimo (URL/keys + provider email/password).
