# Celebriya v4.7 — Security and Privacy Notes

**Edition:** Free launch preparation  
**Status:** Engineering notes and launch checklist, not legal advice or a security certification.

## Current public/free state

- No Plans page, checkout, payment form, QR/UPI collection or subscription activation is included.
- All 24 included reveal experiences are available without a payment gate.
- The site is a static front end plus optional Netlify functions and Supabase backend; it is not currently connected to a production project.

## Accounts and administrator access

- Local preview accounts are browser-local demonstrations, not production authentication. Do not use a real or reused password in local preview mode.
- In cloud mode, Supabase Auth identifies users and `user_profiles.role` is checked before administrator features are shown.
- The default role created by the database trigger is `user`.
- The verified owner is promoted once through the trusted Supabase SQL Editor. Additional admins are requested by users and approved/rejected by the owner through protected RPCs.
- Browser users receive no direct update privilege on `user_profiles`; a user cannot self-assign an admin/owner role through the normal browser client.
- Hiding Admin navigation is not a security boundary. Database RLS and guarded RPCs are the enforcement layer.
- Admin markup is included in the static HTML source and can be inspected. A separate server-authorized admin application would be needed to hide the admin interface source itself.

## API keys and server secrets

- Never place a Supabase service-role key, database password, AI secret, webhook secret or payment secret in frontend JavaScript, HTML, `public/`, browser storage or a public repository.
- The Supabase anon/publishable key is designed to be visible in browser applications. It is safe only when RLS and every exposed function are correctly configured and tested.
- Netlify runtime config reads `SUPABASE_URL` and `SUPABASE_ANON_KEY` from server-side environment variables and returns those publishable client values only.
- Future AI or payment integrations must use server-side secrets, server-created sessions and verified webhooks.

## Database and storage

- The provided schema enables RLS on eleven public tables.
- Greeting records are scoped to their owner.
- Admin requests are submitted and reviewed through guarded RPCs.
- Theme reward-code operations use guarded functions rather than direct table privileges.
- Private media is stored in a non-public Supabase Storage bucket with per-user folder policies.
- The SQL schema must be applied and verified in the actual Supabase project before making claims about cloud security.

## Headers and browser controls

Netlify configuration includes a Content Security Policy, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy and Cross-Origin-Resource-Policy. `script-src` does not use `unsafe-inline`; inline style attributes remain permitted for current interactive styling.

## Data and sharing

- Local preview data stays in the browser used for preview; it does not sync across devices.
- Cloud account data, greetings, settings, photos, feedback and share records may be stored/processed when Supabase is configured.
- A portable share link contains its greeting payload in an encoded form, not encrypted form. Anyone holding the complete link can read it; don't put secrets or sensitive personal information in one.
- Cloud surprise links use opaque tokens and expiry; private uploaded media uses signed URLs. These mechanisms still require verification in the live backend.
- Support, review and feedback previews store locally unless a configured backend function is available.

## Before public launch

- Complete the operator's legal name, business address, real privacy/support/grievance contacts and policy disclosures.
- Have a parent/guardian manage hosting, domain and legal accounts where required.
- Configure Supabase Auth email confirmation, redirect URLs, password policy and MFA for the owner.
- Apply the current database schema/migration and test RLS with user, admin and owner accounts.
- Configure abuse prevention, rate limiting, monitoring, incident handling, backups and restoration.
- Implement and test account deletion and data-rights requests.
- Test link expiry/revocation, private media, cross-device access and admin approval.
- Test with current Android/iOS/Windows devices and accessibility settings.
- Have policies and applicable Indian compliance reviewed by a qualified professional.

## Limits

No production hosting, custom domain, live Supabase, AI provider, payment processor, physical device testing, penetration testing or legal certification has been completed in this release.
