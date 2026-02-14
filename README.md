# DrQR Nuxt Callback Service

Nuxt 3 app that exposes the My Health Record OAuth callback endpoint:

- `GET /oauth/myhealthrecord/callback`

## What this endpoint does

1. Receives OAuth callback query parameters from My Health Record (`code`, `state`, or `error`).
2. Builds a deep link back to the mobile app.
3. Responds with `302` redirect to that deep link.

Default deep link base:

- `drqr://oauth/myhealthrecord/callback`

## Local development

```bash
npm install
npm run dev
```

Test callback route:

```bash
curl -i "http://localhost:3000/oauth/myhealthrecord/callback?code=test-code&state=test-state"
```

You should see a `302` redirect with `Location` set to the deep link.

## Environment variables

- `MHR_APP_DEEP_LINK_BASE`
  - Example: `drqr://oauth/myhealthrecord/callback`

## Deploy to Vercel

1. Import this repository into Vercel.
2. Framework preset: `Nuxt.js`.
3. Add environment variable:
   - `MHR_APP_DEEP_LINK_BASE=drqr://oauth/myhealthrecord/callback`
4. Deploy.

After deployment, register this callback URL with My Health Record:

- `https://<your-vercel-domain>/oauth/myhealthrecord/callback`

For production custom domain, use:

- `https://drqr.app/oauth/myhealthrecord/callback`
