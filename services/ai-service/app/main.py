from __future__ import annotations

from fastapi import FastAPI

from app.api.health import router as health_router


def create_app() -> FastAPI:
    app = FastAPI(title="ShopPilot AI Service")

    app.include_router(health_router)

    @app.get("/", tags=["meta"])
    async def root() -> dict[str, str | bool]:
        return {"ok": True, "service": "ai-service"}

    return app


app = create_app()