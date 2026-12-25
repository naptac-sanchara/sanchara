# Sanchara

Sanchara records trip surveys on a phone, with the traveller's consent, for transport planners. This was the Smart India Hackathon 2025 entry for NATPAC problem statement 25082.

## Live URLs

These hosts were checked on 25 December 2026. Each responded as this project, on Vercel.

| Surface | URL | Check |
|---|---|---|
| Project site | [https://sanchara.sreecharandesu.in](https://sanchara.sreecharandesu.in) | HTTP 200. GitHub homepage. Title: Consent-first Trip Data Collection for NATPAC. |
| Admin dashboard | [https://sanchara-admin.sreecharandesu.in](https://sanchara-admin.sreecharandesu.in) | HTTP 200. Title: Sanchara Admin Dashboard. Bundle calls the API below. |
| API | [https://sanchara-api1.sreecharandesu.in](https://sanchara-api1.sreecharandesu.in) | HTTP 200. `/api/health` returns `success: true`. |

No separate OTP host responded. `https://sanchara.vercel.app` is a different product and is not this repository.

Android APK: [debug-2026-12-25](https://github.com/naptac-sanchara/sanchara/releases/tag/debug-2026-12-25). Download [sanchara-app-release.apk](https://github.com/naptac-sanchara/sanchara/releases/download/debug-2026-12-25/sanchara-app-release.apk). This release build is signed with the Android debug key, so it installs without a Play Store key.

## Preview URLs

These branch previews were checked on 25 December 2026 for `cursor/vercel-web-apk-d9ad`. Unsigned visits redirect to Vercel Authentication. Each host served this project when opened with the Vercel account.

| Surface | Preview URL | Check |
|---|---|---|
| Project site | [https://landing-page-git-cursor-vercel-5c9c72-sreecharan-desus-projects.vercel.app](https://landing-page-git-cursor-vercel-5c9c72-sreecharan-desus-projects.vercel.app) | HTTP 200. Title: Sanchara — Consent-first trip surveys for NATPAC. Footer checks the live API. |
| Admin dashboard | [https://dashboard-git-cursor-vercel-we-4ce4fe-sreecharan-desus-projects.vercel.app](https://dashboard-git-cursor-vercel-we-4ce4fe-sreecharan-desus-projects.vercel.app) | HTTP 200. Title: Sanchara admin. Bundle calls the live API. `/signin` rewrites to the app. |
| API | [https://backend-git-cursor-vercel-web-bf9acf-sreecharan-desus-projects.vercel.app](https://backend-git-cursor-vercel-web-bf9acf-sreecharan-desus-projects.vercel.app) | `/api/health` returns `success: true`. Unauthenticated `/api/admin/users` returns 401. |

## Run

Each folder is its own project. Start from that folder's README:

- [mobile/](mobile)
- [server/](server)
- [dashboard/](dashboard)
- [landing-page/](landing-page)

## Layout

```
mobile/         Flutter survey app
server/         Express API
dashboard/      admin dashboard
landing-page/   project site
otp-service/    optional SMS OTP helper
```

## Deploy

Web apps and the API are imported separately on Vercel. See [DEPLOY.md](DEPLOY.md) for root directories and environment variables.

## License

[MIT](LICENSE)
