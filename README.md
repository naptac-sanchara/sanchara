# Sanchara

Sanchara records trip surveys on a phone, with the traveller's consent, for transport planners. This was the Smart India Hackathon 2025 entry for NATPAC problem statement 25082.

## Live URLs

| Surface | URL |
|---|---|
| Project site | [https://sanchara.sreecharandesu.in](https://sanchara.sreecharandesu.in) |
| Admin dashboard | [https://sanchara-admin.sreecharandesu.in](https://sanchara-admin.sreecharandesu.in) |
| API | [https://sanchara-api1.sreecharandesu.in](https://sanchara-api1.sreecharandesu.in) |

The API health check is `GET /api/health`.

Android APK: [debug-2026-12-25](https://github.com/naptac-sanchara/sanchara/releases/tag/debug-2026-12-25). Download [sanchara-app-release.apk](https://github.com/naptac-sanchara/sanchara/releases/download/debug-2026-12-25/sanchara-app-release.apk). This release build is signed with the Android debug key, so it installs without a Play Store key.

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
