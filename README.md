# Sanchara

Our Smart India Hackathon 2025 entry for problem statement 25082 from NATPAC, Kerala. Transport planners still collect trip data with paper surveys. Sanchara records each trip on the phone instead: origin, destination, time, mode and co-travellers, with the user's consent.

Site: [sanchara.sreecharandesu.in](https://sanchara.sreecharandesu.in) · API: [sanchara-api1.sreecharandesu.in](https://sanchara-api1.sreecharandesu.in)

## Layout

| Path | What's in it |
|---|---|
| [`mobile/`](mobile) | Flutter app for consent-first trip surveys with GPS and manual entry |
| [`server/`](server) | Express + Prisma API on PostgreSQL: email OTP sign-up, trips and GPS ingest, consent logs, SOS, admin analytics |
| [`dashboard/`](dashboard) | React admin dashboard: users, guests and trip charts |
| [`landing-page/`](landing-page) | Next.js project site |
| [`otp-service/`](otp-service) | Standalone OTP send/verify service used during the hackathon |

Each folder is its own project with its own README. `server`, `dashboard` and `landing-page` deploy to Vercel with that folder as the root directory.

**Stack:** Flutter, TypeScript, Express, Prisma, PostgreSQL, React, Next.js, Vercel.

**Status:** Finished hackathon build. The code stays up for reference.

## License

MIT
