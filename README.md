# Metcare Masterclass

This project now runs the Metcare sister landing experience as the main application.

## Run locally




1. Install dependencies with `npm install`
2. Start the dev server with `npm run dev`
3. Build for production with `npm run build`

## Meta tracking

Meta Pixel (`src/utils/metaPixel.ts`) plus the Conversions API relay (`api/meta/capi.ts`, a Vercel Function). PageView, ViewContent, InitiateCheckout (form opened) and Lead (after the form webhook succeeds) fire from both the Pixel and CAPI with the same event id, so Meta dedupes them. Environment variables (see `.env.example`):

- `VITE_META_PIXEL_ID`: Pixel id, read at build time (redeploy after changing). Falls back to the live id `1884233725563718`.
- `META_PIXEL_ID`: dataset id for CAPI (server). Falls back to `VITE_META_PIXEL_ID`, then the live id.
- `META_CAPI_ACCESS_TOKEN`: CAPI token (server only). If it's missing, `/api/meta/capi` returns 503 and the page is unaffected.
- `META_TEST_EVENT_CODE`: optional, for Events Manager test events.

## Google Analytics 4

Measurement ID `G-D42X6HTK9K` is built in (`src/utils/ga.ts`); set `VITE_GA_MEASUREMENT_ID` only to override it. One `page_view` on load and per route change (redirects don't double-count); no personal data is sent to GA.

| Trigger | GA4 event |
|---|---|
| Page load / route change | `page_view` |
| Patient form opened (once per session) | `form_start` |
| Form 1 webhook succeeded (once per submission) | `generate_lead` |
| CTAClick / AssessmentStarted / AssessmentStep | `cta_click` / `assessment_started` / `assessment_step` |
