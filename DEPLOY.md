# Deploying Sanchara

This repository is a monorepo. There is **no root `vercel.json`**, because a single Vercel project cannot serve the landing page, dashboard, and API together. Import each app as its own Vercel project and set **Root Directory**.

Do not commit `.env` files or production secrets.

## Landing page

| Setting | Value |
|---|---|
| Root Directory | `landing-page` |
| Framework | Next.js |
| Build Command | `npm run build` (or leave default) |
| Output | Next.js default |

Optional environment variable:

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | API origin used only for the footer health check, for example `https://sanchara-api1.sreecharandesu.in`. If it is missing, the footer says the API URL is not configured. The rest of the site still loads. |

Verified live URL: [https://sanchara.sreecharandesu.in](https://sanchara.sreecharandesu.in) (GitHub homepage).

Branch preview: [https://landing-page-git-cursor-vercel-5c9c72-sreecharan-desus-projects.vercel.app](https://landing-page-git-cursor-vercel-5c9c72-sreecharan-desus-projects.vercel.app). Unsigned visits require Vercel Authentication.

## Dashboard

| Setting | Value |
|---|---|
| Root Directory | `dashboard` |
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Required environment variable:

| Name | Purpose |
|---|---|
| `VITE_API_BASE_URL` | API origin with no trailing slash, for example `https://sanchara-api1.sreecharandesu.in`. Vite inlines this at **build** time. If it is missing, the dashboard shows a configuration screen and does not call a guessed host. |

`dashboard/vercel.json` rewrites client routes to `index.html`.

Verified live URL: [https://sanchara-admin.sreecharandesu.in](https://sanchara-admin.sreecharandesu.in). After changing `VITE_API_BASE_URL`, redeploy so the new value is baked into the bundle.

Branch preview: [https://dashboard-git-cursor-vercel-we-4ce4fe-sreecharan-desus-projects.vercel.app](https://dashboard-git-cursor-vercel-we-4ce4fe-sreecharan-desus-projects.vercel.app). Unsigned visits require Vercel Authentication.

## API (`server/`)

The Express + Prisma API already runs on Vercel at [https://sanchara-api1.sreecharandesu.in](https://sanchara-api1.sreecharandesu.in). `/api/health` is live, and unauthenticated admin routes return 401, so the current deploy already has a database. The Vercel `backend` project already has `DATABASE_URL`, so no Neon database was created. It fits serverless with a pooled PostgreSQL URL.

Branch preview: [https://backend-git-cursor-vercel-web-bf9acf-sreecharan-desus-projects.vercel.app](https://backend-git-cursor-vercel-web-bf9acf-sreecharan-desus-projects.vercel.app). Unsigned visits require Vercel Authentication.

| Setting | Value |
|---|---|
| Root Directory | `server` |
| Framework | Other |
| Install | `npm ci` (runs `prisma generate` via `postinstall`) |

Required environment variables (set in Vercel, never in git):

- `DATABASE_URL` — PostgreSQL connection string. Prefer a pooler (PgBouncer, Neon, or Prisma Accelerate) on serverless.
- `JWT_SECRET`
- `JWT_EXPIRES_IN` (optional, default `7d`)
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASSWORD` — needed to send sign-up OTPs
- `ADMIN_SETUP_SECRET` — needed only to bootstrap the first super admin
- `CORS_ORIGIN` — comma-separated dashboard and landing origins in production, or `*` during early testing

`server/src/config/env.ts` refuses to start if `DATABASE_URL` or `JWT_SECRET` is missing.

A long-running Node host (Railway, Render, Fly.io, or a VM) is also valid: `npm run build && npm start`. Use that if you need sticky in-memory rate limits or SMTP behaviour that serverless timeouts interrupt.

## OTP service (`otp-service/`)

This folder is a leftover SMS OTP helper. The main API already sends **email** OTPs. Deploy the OTP service only if you still need phone OTPs.

It can run on Vercel (`otp-service` as Root Directory) because it is a small Express app, but it needs:

- `DATABASE_URL`
- Twilio and/or other SMS credentials used in `otp-service/src`

If those SMS providers are not configured, keep the service on a Node host or leave it undeployed. The landing page and dashboard do not call it.

## Local web apps

```bash
# Landing
cd landing-page
cp .env.example .env.local
npm install
npm run dev

# Dashboard
cd dashboard
cp .env.example .env
npm install
npm run dev
```
