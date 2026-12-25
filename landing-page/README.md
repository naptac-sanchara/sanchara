# Sanchara landing page

Project site for Sanchara, live at [https://sanchara.sreecharandesu.in](https://sanchara.sreecharandesu.in). The site explains the NATPAC trip survey, the consent model, and the admin side.

## Run

```bash
npm install
cp .env.example .env.local   # optional; used only for the API status line
npm run dev
```

Open http://localhost:3000.

## Vercel

Import this repository with **Root Directory** `landing-page`. Framework: Next.js. See [DEPLOY.md](../DEPLOY.md).

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | No | Footer API health check. The marketing pages load without it. |

**Stack:** Next.js App Router, TypeScript, Tailwind CSS v4.
