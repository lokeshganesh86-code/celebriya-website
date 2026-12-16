# Celebriya v4.7 — Free Launch-Preparation Edition

**Tagline:** Turn moments into magic.

All current greeting tools and all 24 reveal experiences are free. There is no Plans page, checkout, payment form, QR/UPI collection or subscription activation.

## Preview

- Open `CELEBRIYA_FREE_PREVIEW_v4_7.html` in Chrome or Edge for the one-file visual preview.
- For the full project on Windows, double-click `LOCAL_PREVIEW_SERVER.bat`, then visit `http://127.0.0.1:8080`.
- Preview data is browser-local. It is not a production account and does not sync across devices. Never use a real or reused password in local preview mode.

## Included

- Responsive home, Explore, Theme Vault, Create, My Creations and protected Admin areas.
- 24 free interactive reveal experiences.
- Greeting templates, search and occasion filters.
- Greeting customization, image preview, favourites and saved creations.
- Birthday candle interaction and interactive reveal scenes.
- Local share links; secure cross-device cloud sharing needs Supabase.
- Memories, reminders and calendar export (local-device functions).
- Theme presets, owner-controlled appearance tools and theme-code flows.
- Feedback, support, review and policy dialogs.
- Owner-approved administrator access workflow.
- PWA manifest, service worker, icons, Netlify headers/functions and Supabase RLS schema.

## Launch preparation added in v4.7

- Build-time `CELEBRIYA_SITE_URL` validation.
- Canonical and Open Graph URLs generated only after the real public domain is supplied.
- A root-only `sitemap.xml` generated when the domain is configured.
- `robots.txt` receives the matching sitemap URL only for a domain-configured build.
- Automated preflight checks for assets, routes, reveal catalog, payment UI removal, browser-secret patterns, service-worker resources and SEO output.
- Updated PWA cache version to prevent stale v4.6 assets being reused.

## Deploy later

Deploy the **full project root** to Netlify. Build command: `node scripts/build.mjs`; publish directory: `public`; functions directory: `netlify/functions`.

After the final domain is chosen and connected, add the public environment variable `CELEBRIYA_SITE_URL=https://your-domain.com` in Netlify and redeploy. Do not set it to a guessed or placeholder domain. The build then emits canonical/Open Graph tags, `sitemap.xml` and the corresponding `robots.txt` Sitemap line.

For a new backend, connect Supabase and apply `supabase/schema.sql`. For an existing v4.5 backend, apply `supabase/migrations/20261216_make_all_greeting_features_free.sql` before publishing v4.7 frontend code. Never expose the Supabase service-role key.

## Not yet live / not certified

No public domain or Netlify project is configured. The Supabase project is not connected. Cloud account sync, cross-device cloud sharing, owner approvals, online feedback, automated account deletion, AI generation, scheduled email/WhatsApp and payment processing are not live. Physical Android/iPhone/Windows end-to-end tests and a production security audit remain outstanding.
