# Sanchara dashboard

Admin dashboard for Sanchara. Admins sign in to review registered users, guest visits, trip analytics, and to create other admins.

Live: [https://sanchara-admin.sreecharandesu.in](https://sanchara-admin.sreecharandesu.in)

## Run

```bash
npm install
cp .env.example .env
npm run dev
```

`VITE_API_BASE_URL` is required. If it is missing, the app shows a configuration screen instead of calling a default API host.

| View | What it shows |
|---|---|
| Overview | User, trip, guest, and SOS counts |
| Users | Registered accounts |
| Guest visits | Anonymous sessions |
| Analytics | Averages, permission outcomes, location samples |
| Create admin | Super admin only |

## Vercel

Import this repository with **Root Directory** `dashboard`. Framework: Vite. Output: `dist`. See [DEPLOY.md](../DEPLOY.md).

| Variable | Required | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | Yes | API origin, no trailing slash. Inlined at build time. |

**Stack:** React, TypeScript, Vite, Tailwind, Zustand, Chart.js, Axios.
