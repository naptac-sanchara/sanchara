# Sanchara server

API for the Sanchara mobile app and admin dashboard.

Live API: [https://sanchara-api1.sreecharandesu.in](https://sanchara-api1.sreecharandesu.in)

## What it handles

- Sign-up with email OTP, sign-in, JWT sessions, guest accounts
- Trips: start, stop, batch GPS ingest, trip events, companions
- Consent logs, SOS events, and streaks
- Admin sign-in, user and guest lists, trip analytics, and a heatmap

## Run locally

```bash
npm install
cp env.example .env   # fill in DATABASE_URL, JWT_SECRET, email settings, ADMIN_SETUP_SECRET
npm run db:push
npm run dev
```

## Deploy

This API already runs on Vercel. Import with **Root Directory** `server`. Set the variables in `env.example`; do not commit real values. Use a pooled `DATABASE_URL` on serverless.

If you need a long-running Node process instead, use `npm run build && npm start` on Railway, Render, Fly.io, or a VM.

See [DEPLOY.md](../DEPLOY.md).

**Stack:** TypeScript, Express, Prisma, PostgreSQL, Argon2, JWT, Nodemailer.
