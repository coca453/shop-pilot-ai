# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**ShopPilot AI** — MVP SaaS for e-commerce. Provides AI-powered product description generation and support query analysis, with Shopify integration and Supabase persistence.

## Monorepo Structure

pnpm workspaces monorepo. No Turborepo/Nx — just `pnpm -r`.

| Package | Tech | Port |
|---------|------|------|
| `apps/web` | React 19 + Vite + TypeScript + Tailwind | 5173 |
| `services/api` | Node.js + TypeScript + Fastify 5 | 3001 |
| `services/ai-service` | Python 3.12 + FastAPI + uvicorn | 8001 |

## Commands

### Root (all workspaces)
```bash
pnpm install           # install all deps
pnpm dev               # all services in parallel
pnpm lint              # lint all workspaces
pnpm format            # format all workspaces
```

### Per service
```bash
pnpm dev:web           # apps/web (Vite)
pnpm dev:api           # services/api (tsx watch)
pnpm dev:ai            # services/ai-service (uvicorn --reload)
```

### Build
```bash
pnpm -C apps/web build          # tsc + vite build
pnpm -C services/api build      # tsc
```

### Lint (API uses tsc --noEmit as lint)
```bash
pnpm -C services/api lint       # tsc --noEmit
pnpm -C services/api format     # prettier check
pnpm -C apps/web lint           # eslint
```

### Python setup (ai-service, one-time)
```bash
python -m venv services/ai-service/.venv
# Windows:
.\services\ai-service\.venv\Scripts\Activate.ps1
pip install -r services/ai-service/requirements.txt
```

## Architecture

### services/api
Built on Fastify 5 with `@fastify/cors` and `@fastify/helmet`. Entry: `src/index.ts` → `src/server.ts` (`buildServer()`). No routing modules yet — add routes inside `buildServer` or via Fastify plugins.

### services/ai-service
FastAPI app using factory pattern: `app/main.py` → `create_app()` includes routers. Add new feature routers in `app/api/`. Health router already wired at `app/api/health.py`.

### apps/web
Standard Vite + React 19 SPA. Uses React Compiler (`babel-plugin-react-compiler`). No routing or state management yet — issue #19, #23, #24 cover those.

### Key integrations (planned, not yet built)
- **Supabase**: auth + RLS + persistence (issues #16, #43–#49)
- **Shopify**: store connection + product data (issues #26–#30)
- **Gemini**: product copy generation + support analysis (issues #33, #39)

## Issue & Branch Workflow

- Issue list: `docs/issues.md` (canonical) — 48 open issues as of 2026-03-21.
- Always pick one issue before coding.
- Branch convention: `issue-<number>-<slug>`
- One issue per PR. Commits must be atomic and scoped.

## Environment Variables

Per-service `.env` files (copy from `.env.example` in each directory):
- `apps/web/.env.example`
- `services/api/.env.example`
- `services/ai-service/.env.example`

Root `.env.example` is reference only; prefer per-service files.

Key vars: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SHOPIFY_API_KEY`, `SHOPIFY_API_SECRET`, Gemini API key.

## Skills

Skills live in `skills/<name>/SKILL.md`. **Read the relevant SKILL.md before starting any task that matches** — treat them as normative patterns, not suggestions.

| Action | Skill | File |
|--------|-------|------|
| New screen / UI polish | `frontend-design` | `skills/frontend-design/SKILL.md` |
| Audit existing UI / accessibility | `web-design-guidelines` | `skills/web-design-guidelines/SKILL.md` |
| React performance / data fetching | `vercel-react-best-practices` | `skills/vercel-react-best-practices/SKILL.md` |
| Tailwind consistency / design tokens | `tailwind-design-system` | `skills/tailwind-design-system/SKILL.md` |
| API architecture / modules / layers | `nodejs-backend-patterns` | `skills/nodejs-backend-patterns/SKILL.md` |
| Validation / security / error handling | `nodejs-best-practices` | `skills/nodejs-best-practices/SKILL.md` |
| FastAPI endpoints / Pydantic models | `fastapi-python` | `skills/fastapi-python/SKILL.md` |
| Any feature or behavior change | `test-driven-development` | `skills/test-driven-development/SKILL.md` |
| Commits | `git-commit` | `skills/git-commit/SKILL.md` |
| Issue planning / AC / scope | `github-issues` | `skills/github-issues/SKILL.md` |
| GitHub CLI operations | `gh-cli` | `skills/gh-cli/SKILL.md` |

If a task has multiple dimensions (e.g. UI + fetch + tests), invoke multiple skills in most-blocking-first order.

Priority when conflicts arise: **repo security/contracts > folder AGENTS.md > skill domain > personal preference**.

## Troubleshooting

- `Failed to load PostCSS config`: check root `package.json` has no BOM (UTF-8 with signature); restart Vite.
- Port conflicts: set `PORT` env var for API/AI service, or stop the conflicting process.
