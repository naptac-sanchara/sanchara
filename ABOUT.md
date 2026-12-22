# Sanchara

Our Smart India Hackathon 2025 entry for problem statement 25082 from NATPAC, Kerala. Transport planners still collect trip data with paper surveys. Sanchara records each trip on the phone instead: origin, destination, time, mode and co-travellers, with the user's consent.

Site: [sanchara.sreecharandesu.in](https://sanchara.sreecharandesu.in) · API: [sanchara-api1.sreecharandesu.in](https://sanchara-api1.sreecharandesu.in)

| Folder | What's in it |
|---|---|
| `mobile/` | Flutter app for trip surveys with GPS and manual entry |
| `server/` | Express + TypeScript API on PostgreSQL (Prisma): email OTP sign-up, trips and GPS ingest, consent logs, SOS, admin analytics |
| `dashboard/` | React admin dashboard: users, guests and trip charts |
| `landing-page/` | Next.js project site |
| `otp-service/` | Standalone OTP service |

**Stack:** Flutter, TypeScript, Express, Prisma, PostgreSQL, React, Next.js, Vercel.

**Status:** Finished hackathon build, now archived. The code stays up for reference.
