# DrQR Nuxt Callback Service

Nuxt 3 app for My Health Record OAuth callback handling and browser-based connection testing.

## Routes

- `GET /oauth/myhealthrecord/callback`
  - Production path used by My Health Record.
  - Redirects to the app deep link (`MHR_APP_DEEP_LINK_BASE`) for normal mobile state values.
  - Redirects to `/mhr-test/result` for web test state values (default prefix: `webtest-`).
- `GET /mhr-test`
  - Web UI to generate and start OAuth authorize requests.
- `GET /mhr-test/result`
  - Displays callback query values (`code`, `state`, `error`, etc.).

## Local development

```bash
npm install
npm run dev
```

Open:

- `http://localhost:3000/mhr-test`

## Environment variables

- `MHR_APP_DEEP_LINK_BASE`
  - Deep link used for mobile callback handoff.
  - Example: `drqr://oauth/myhealthrecord/callback`
- `NUXT_PUBLIC_MHR_AUTHORIZE_URL`
  - OAuth authorize endpoint.
- `NUXT_PUBLIC_MHR_CLIENT_ID`
  - OAuth client ID.
- `NUXT_PUBLIC_MHR_SCOPE`
  - OAuth scope.
- `NUXT_PUBLIC_MHR_CALLBACK_PATH`
  - Public callback route path.
  - Default: `/oauth/myhealthrecord/callback`
- `NUXT_PUBLIC_MHR_WEB_TEST_STATE_PREFIX`
  - State prefix that marks browser-based test requests.
  - Default: `webtest-`

## Deploy to Vercel

1. Import repository into Vercel.
2. Framework preset: `Nuxt.js`.
3. Root directory: `./`.
4. Configure environment variables from `.env.example`.
5. Deploy.

## Callback URL to register

- `https://drqr.app/oauth/myhealthrecord/callback`
