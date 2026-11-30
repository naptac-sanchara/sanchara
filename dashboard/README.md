# Sanchara dashboard

Admin dashboard for Sanchara, our Smart India Hackathon 2025 entry for problem statement 25082 (NATPAC, Kerala). Admins sign in to see registered users and guests, trip analytics and charts, and to create other admins.

It talks to the [Sanchara server](https://github.com/naptac-sanchara/server) API.

## Run it

```bash
npm install
echo "VITE_API_BASE_URL=https://sanchara-api1.sreecharandesu.in" > .env
npm run dev
```

| View | What it shows |
|---|---|
| Dashboard | Overview counts |
| Analytics | Trip and permission charts (Chart.js) |
| Users / Guests | Registered and guest accounts |
| Create admin | Adds a new admin account |

**Stack:** React, TypeScript, Vite, Tailwind, Zustand, Chart.js, Axios.

**Status:** Finished hackathon build, archived. MIT licensed.
