# Sanchara server

The API behind Sanchara, our Smart India Hackathon 2025 entry for problem statement 25082 (NATPAC, Kerala). The mobile app sends trips and GPS points here, and the admin dashboard reads them back.

Live API: [sanchara-api1.sreecharandesu.in](https://sanchara-api1.sreecharandesu.in)

## What it handles

- Sign-up with email OTP, sign-in, JWT sessions, guest accounts
- Trips: start, stop, batch GPS ingest, trip events, companions on a trip
- Consent: logs which permissions a user granted and when
- SOS events and weekly streaks
- Admin: a one-time super-admin bootstrap, user and guest lists, trip analytics and a heatmap

## Run it

```bash
npm install
cp env.example .env   # fill in DATABASE_URL, JWT_SECRET, email settings, ADMIN_SETUP_SECRET
npm run db:push
npm run dev
```

Data models (Prisma): User, Admin, Trip, TripPoint, TripEvent, PermissionLog, CompanionContact, SOSEvent.

**Stack:** TypeScript, Express, Prisma, PostgreSQL, Argon2, JWT, Nodemailer, Vercel.

**Status:** Finished hackathon build, archived. MIT licensed.
