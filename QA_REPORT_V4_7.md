# Celebriya v4.7 — Free Launch-Preparation QA Report

**Release:** Celebriya v4.7 — Free Launch-Preparation Edition  
**Date:** 16 December 2026  
**Scope:** Syntax checks, static preflight, Netlify function smoke tests, build-mode tests, generated asset checks and local HTTP smoke tests.

## Release changes in v4.7

- Bumped service-worker cache to `celebriya-free-v4.7` so previous cached v4.6 assets are replaced.
- Added optional `CELEBRIYA_SITE_URL` build-time setting. The final canonical URL is not guessed or hardcoded.
- When a real public HTTPS domain is supplied, the build creates a canonical URL, matching Open Graph URL/social image, root `sitemap.xml` and a matching Sitemap directive in `robots.txt`.
- When no domain is supplied, the generated build remains domain-neutral and has no guessed canonical URL or sitemap.
- Added automated `scripts/preflight.mjs` checks for the public build, unique IDs, navigation targets, all 24 reveal choices, payment UI removal, browser-exposed secret patterns, PWA resources, CSP/security headers, runtime configuration, database RLS and owner approval structure.
- Added `scripts/test-functions.mjs` to smoke-test the health and runtime-config functions using test-only values.
- Corrected social image handling so the final domain build replaces relative social-image tags instead of adding duplicates.
- Updated the public branding/version label to v4.7.

## Checks completed

- `node --check` passed for `app.js`, `sw.js`, build/preflight/function-test scripts and both Netlify functions.
- Standalone preview embedded JavaScript passed `node --check`.
- `scripts/preflight.mjs`: **39 passed, 0 failed** on the domain-neutral final build.
- `scripts/preflight.mjs`: **39 passed, 0 failed** on a temporary `https://preview.example` SEO build; the test hostname was removed by rebuilding with no domain value before packaging.
- `scripts/test-functions.mjs`: **3 passed**. Health endpoint response, unconfigured runtime state, and configured runtime response were tested with dummy public values only; no production credentials were used.
- Local HTTP smoke test: **10/10 resources returned HTTP 200**: `/`, `/index.html`, `/app.js`, `/styles.css`, `/sw.js`, `/manifest.webmanifest`, `/robots.txt`, both PWA icons and the logo SVG.
- HTML: 187 IDs, no duplicates; six navigation targets exist.
- All 24 reveal experiences are registered and unique.
- No Plans, pricing or checkout controls remain in the public runtime.
- No obvious Supabase service-role or payment-secret patterns found in public HTML/JS.
- Eleven public database tables are enabled for RLS in the supplied schema.
- `user_profiles` grants no browser role-update privilege; the owner-only approval RPC remains defined.
- Netlify configuration parses; CSP script-src does not include `unsafe-inline`; core security headers are present.
- PWA manifest parses; service-worker assets are present in `public/`.
- Domain-specific canonical/social-image/sitemap/robots output was generated and validated using a temporary test origin, then excluded from the final domain-neutral build.
- ZIP integrity is checked after packaging.

## Not tested or not certified

- A fresh interactive browser click-through was not completed; Chromium headless did not finish reliably in this environment. The local HTTP checks verify resource delivery, not the correctness of every click, animation or modal.
- No physical Android phone, iPhone/iPad or Windows device was available for end-to-end testing.
- No Netlify production site or custom domain is connected.
- No live Supabase project is configured; live account signup, email confirmation, cross-device sync, media access, RLS behaviour, owner approval and online feedback remain unverified against real accounts.
- No payment flow exists in this free edition. No payment can be processed.
- AI, scheduled email/WhatsApp, automated Auth-account deletion, staffed support and a formal penetration test are not included or certified.
- No trademark clearance or domain availability confirmation is included.

## Conclusion

The v4.7 package passed its stated syntax, static preflight, Netlify function smoke and local HTTP checks. It is suitable for preview and for the next staging/deployment step after domain selection and backend configuration. This is not a production security certification, live-backend verification, physical-device certification, legal approval or guarantee of Google indexing.
