# ShopPilot AI Service (`services/ai-service`)

Python + FastAPI service (Gemini adapters will live here).

## Setup

```bash
python -m venv .venv
# Windows
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## Dev

```bash
pnpm dev:ai
```

Runs on `http://localhost:8001` by default (`PORT` env var overrides).