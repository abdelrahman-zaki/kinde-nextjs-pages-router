# Kinde + Next.js (Pages Router) starter

A minimal Pages Router project using the latest Kinde Next.js SDK.

## What’s included
- Pages Router (`/pages`)
- Kinde auth handler: `/pages/api/auth/[...kindeAuth].js`
- Two simple views:
  - Logged out: `/`
  - Logged in: `/dashboard` (server-side protected)

## Setup

### 1) Install dependencies
```bash
npm install
```

### 2) Configure Kinde callbacks
In Kinde:
Settings → Applications → (your app) → View details

Add:
- **Allowed callback URLs**: `http://localhost:3000/api/auth/kinde_callback`
- **Allowed logout redirect URLs**: `http://localhost:3000`

Save.

### 3) Add environment variables
Copy `.env.example` to `.env.local` and fill in values from your Kinde app settings:

```bash
cp .env.example .env.local
```

Required:
- `KINDE_CLIENT_ID`
- `KINDE_CLIENT_SECRET`
- `KINDE_ISSUER_URL` (e.g. `https://yourapp.kinde.com`)
- `KINDE_SITE_URL` (`http://localhost:3000`)
- `KINDE_POST_LOGIN_REDIRECT_URL` (`http://localhost:3000/dashboard`)
- `KINDE_POST_LOGOUT_REDIRECT_URL` (`http://localhost:3000`)

### 4) Run the app
```bash
npm run dev
```

Open:
- http://localhost:3000

## Notes
- Node.js 20.9+ is recommended for modern Next.js versions.
