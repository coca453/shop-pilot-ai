# Supabase setup (MVP)

This repo uses Supabase for authentication and persistence.

## Create project

1. Create a new Supabase project.
2. Copy the project URL and keys from **Project Settings → API**.

## Enable auth provider

For the MVP, enable **Email / Password** in **Authentication → Providers**.

## Env vars mapping

### `apps/web` (browser)

Public vars (safe to expose):

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### `services/api` (server)

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only; never expose)

## Notes

- Never commit real keys.
- Use `.env` files per app/service based on the provided `.env.example`.