# Sanchara

**Trip surveys for transport planners, recorded on the phone instead of on paper.**

## The problem

Transport planners still collect trip data with paper surveys. That is slow and expensive, and the answers are incomplete. It is hard to know where people really travel, when, and with whom.

## What Sanchara does

The traveller's phone records each trip: origin, destination, time, mode and co-travellers. Everything is consent-first. The user decides what is shared, and every consent is logged. Planners get the data in an admin dashboard with users, guests and trip analytics.

This is our Smart India Hackathon 2025 entry for problem statement 25082 from NATPAC, Kerala.

Site: [sanchara.sreecharandesu.in](https://sanchara.sreecharandesu.in) · API: [sanchara-api1.sreecharandesu.in](https://sanchara-api1.sreecharandesu.in)

## How it is built

| Path | What's in it |
|---|---|
| [`mobile/`](mobile) | Flutter app for consent-first trip surveys with GPS and manual entry |
| [`server/`](server) | Express + Prisma API on PostgreSQL: email OTP sign-up, trips and GPS ingest, consent logs, SOS, admin analytics |
| [`dashboard/`](dashboard) | React admin dashboard: users, guests and trip charts |
| [`landing-page/`](landing-page) | Next.js project site |
| [`otp-service/`](otp-service) | Standalone OTP send/verify service used during the hackathon |

Each folder is its own project with its own README. `server`, `dashboard` and `landing-page` deploy to Vercel with that folder as the root directory.

**Stack:** Flutter, TypeScript, Express, Prisma, PostgreSQL, React, Next.js, Vercel.

## Status

A finished hackathon build. The code stays up for reference.

## License

MIT
