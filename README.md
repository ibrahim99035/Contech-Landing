# ConTech landing site

Bilingual English/Arabic landing page for ConTech IOT Solutions.

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
npm run lint
```

`npm run lint` currently runs the TypeScript compiler check.

## Plan API

The plans section reads from:

```text
GET /api/subscription/plans
```

Set `VITE_API_BASE_URL` to point at a local or production API:

```bash
cp .env.example .env.local
```

The deployed page defaults to `https://api-bridge.contech-iot.com`. If the request
fails, it falls back to the current server plan snapshot in
`src/content/plans.ts`. Numeric plan limits are mirrored from the server seed
because the public plans endpoint does not expose them yet.

If the server sets `ALLOWED_ORIGINS`, add the deployed landing domain there so the
live plan request is not blocked by CORS.

## Brand assets

The logo files in `public/brand/` come from the ConTech admin dashboard
repository. They were cropped, resized, and converted for the web. Rebuild them
with:

```bash
python3 scripts/prepare-brand-assets.py
```

Replace them with vector versions when available.

## Notes

- Contact details, product prices, and the waitlist form are demo placeholders.
- The waitlist form currently shows a confirmation message only; connect it to
  the ConTech CRM or API before launch.
- App Store and Google Play buttons are marked “coming soon” until store links
  are available.
- English and Arabic copy lives in `src/content/en.ts` and `src/content/ar.ts`.
  The two files share the `SiteContent` type from the English source.
