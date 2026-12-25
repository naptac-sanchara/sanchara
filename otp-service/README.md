# OTP service

Optional SMS OTP helper. The main Sanchara API already sends email OTPs, so the landing page, dashboard, and mobile email flow do not depend on this service.

## Run locally

```bash
npm install
# create .env with DATABASE_URL and SMS provider credentials
npm run dev
```

## Deploy

This service can run on Vercel (`Root Directory`: `otp-service`) if `DATABASE_URL` and the SMS provider credentials are set. If those are not available, host it as a normal Node process or leave it undeployed.

Do not commit secrets. See [DEPLOY.md](../DEPLOY.md).
