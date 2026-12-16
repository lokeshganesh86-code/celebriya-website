CELEBRIYA CLOUD BACKEND — SETUP GUIDE
====================================

WHAT THIS CONNECTS
- Supabase email/password authentication with email confirmation.
- Cloud-saved greeting records that follow a signed-in user across devices.
- Globally shared website appearance settings for administrator accounts.
- Online curated theme and greeting-template catalogs (22 themes and 37 original greeting templates are seeded).
- One-time or limited-use theme reward codes, validated by PostgreSQL RPCs.
- Tokenized public surprise links with exact-token lookup, expiry and optional private photo sharing. Birthday links open an interactive cake scene with candle lighting, a tap-to-blow action, smoke, confetti and replay.
- Private Supabase Storage for user photos, limited to JPG, PNG or WebP files up to 1.2 MB.
- Netlify runtime configuration and health endpoints.

IMPORTANT
The backend is included but is not connected to a live project yet. No Supabase project, account, domain, or secret credentials are created by this ZIP. Local browser preview keeps working until the backend is configured.

A. CREATE THE DATABASE AND PRIVATE MEDIA BUCKET
1. Create a Supabase project using an account managed by you and a parent/guardian where required.
2. Open SQL Editor in the Supabase project.
3. Run the complete file: supabase/schema.sql
4. The SQL creates the private `wishverse-media` bucket, upload/read/delete policies, profile and greeting tables, curated catalogues, reward-code RPCs, and the short-link lookup RPC.
5. In Authentication settings, enable email/password and email confirmations.
6. Add your deployed Netlify HTTPS site URL to Authentication > URL Configuration > Redirect URLs.
7. Create one user account through Celebriya's sign-up screen.
8. In Supabase SQL Editor, promote only your exact, verified owner account to `owner` by replacing `YOUR_OWNER_EMAIL` in the final UPDATE example at the bottom of schema.sql. Run it once in the trusted SQL Editor. This is the only initial owner bootstrap. Do not expose role-update access in the browser. Later admin additions must be requested by a signed-in user and approved by this owner inside Celebriya Admin.

B. CONNECT NETLIFY
The full backend requires a Netlify deployment that builds from the project root so Netlify can package `netlify/functions`. The included `netlify.toml` uses `node scripts/build.mjs` and publishes only the `public/` folder. This keeps SQL files, setup guides and environment examples out of the public website directory.

In Netlify Project configuration > Environment variables, add these values:
- SUPABASE_URL = your Supabase project URL
- SUPABASE_ANON_KEY = your Supabase publishable/anon key

Ensure both variables are available to Functions at runtime. If the dashboard offers scope selection, include the Functions scope. On plans or workspaces without per-scope controls, keep the default all-scopes setting. Netlify reads these from `process.env`; changes require a new deploy. Never add the Supabase service-role/secret key.

These two values are intended for browser use when Row Level Security is correctly configured. NEVER add the Supabase service_role/secret key, database password, or other server secrets to browser code, `public/`, or this ZIP.

After adding or changing environment variables, create a new deploy. Netlify applies environment values to functions at deploy time. Confirm these endpoints:
- `/.netlify/functions/health` returns `{"ok":true,...}`
- `/.netlify/functions/runtime-config` returns `{"configured":true,...}`

C. TEST CLOUD MODE
1. Open the public HTTPS site.
2. Create an account and confirm the email.
3. Sign in; create and save a greeting.
4. Sign in to the same account on another device; cloud greetings should appear.
5. Add a JPG, PNG or WebP photo no larger than 1.2 MB; save the greeting and confirm it appears after signing in on another device.
6. Share a greeting. Text-only cloud links expire after 90 days. Photo-enabled links use a private signed media URL and expire after 30 days.
7. Open the surprise link in a private/incognito browser window. It should display through the exact-token `get_shared_greeting` RPC without allowing anonymous users to list the shared-greetings table.
8. Sign in using the account provisioned as `owner`; open Admin. The owner sees the approval queue and can approve/reject administrator requests.
9. Create a theme reward code in Admin > Theme Reward Codes.
10. Sign in with another account, open Theme Vault, and redeem the code. Check expiry and redemption limits if applicable.

D. SURPRISE LINKS AND PHOTOS
- Without Supabase: portable `#wish=` links include text and reveal settings only. They can open on another device using the same public HTTPS website and display the interactive surprise modal. The content is Base64URL-encoded, not encrypted; do not include confidential or sensitive text. Birthday greetings include the candle-lighting and blow-out celebration. Photos are omitted.
- With Supabase: `#surprise=` links use cryptographically random 144-bit tokens. The database returns only the exact, active, unexpired record through `get_shared_greeting`; anonymous clients cannot list the table directly.
- Photo files are stored in a private bucket under the signed-in user's folder. A public surprise link receives a signed media URL, valid for 30 days; the associated surprise record expires after 30 days. Anyone with the complete surprise link can view the greeting and its included photo during that period.
- Saved private photos are not publicly browsable. Only the owner can upload, read, sign and delete files inside their own folder.

E. ONLINE COLLECTION AND REWARD CODES
- The SQL seeds 22 theme records (six open and sixteen special) and 37 original greeting templates.
- The browser loads active theme/template entries from Supabase when cloud mode is connected; local starter templates remain available without a backend.
- Administrators can publish supported JSON themes into the shared Theme Vault, then generate reward codes. Codes are stored as SHA-256 hashes, can be limited by redemption count, can expire, and can be redeemed once per account. The full code is shown once to the administrator. Cloud unlocks are restored on another device after the same user signs in. Successful cloud unlocks are stored on the user account and reappear after sign-in on another device.
- Local demo codes and local generated codes work only in that browser. Local generated-code expiry and redemption counts are only a preview convenience and are not secure; use cloud mode for real reward codes.

F. STILL NOT CONNECTED
- AI message generation requires a chosen AI provider and a server-side function/API key.
- Scheduled email or WhatsApp delivery requires a delivery provider and additional server-side scheduling.
- Video/audio upload and full media galleries are not implemented in this build.
- Cloud sync, private photo storage, global settings and cloud reward redemption work only after Supabase and Netlify are configured and deployed.

G. PRIVACY AND SAFETY
Celebriya stores account identity, display name, greeting content you choose to save, appearance settings, photo objects you upload, and reward-code redemption history in the Supabase project configured by the site owner. Shared greetings are public to anyone holding the link until they expire. Do not upload or share another person's photo without permission. Avoid putting private information in public greetings. No third-party behavioural analytics or recipient contact harvesting is added.

H. SECURITY UPDATE v4.7
- Local/browser-only administrator setup has been removed. A local preview account is always a normal user.
- Public visitors see only the normal sign-in/create-account options. There is no public Admin sign-in mode.
- The Admin navigation is hidden for ordinary users and fails closed when a fresh role check fails. The role is re-read from `user_profiles` when entering Admin and before privileged operations.
- Only the owner account, bootstrapped once through trusted Supabase SQL, can approve or reject additional administrator requests. Ordinary users cannot change their own role.
- `admin` users can use approved administration tools but cannot access the owner-only approval queue. The `owner` account retains final approval control.
- Review `SECURITY_AND_PRIVACY_V4_6.md` and complete the operator/legal launch checklist before publishing. It covers security headers, key handling, RLS, backups, abuse prevention, account deletion and India legal launch checks.
- The current support/review forms are local previews; they do not deliver tickets across devices. Account deletion is not yet automated.
- No AI provider or payment processor is connected. Do not paste secret keys into the HTML or public folder.

I. AUTHENTICATION HARDENING
- In Supabase Auth settings, require email confirmation and set the strongest available password policy (at least 10 characters; prefer longer passphrases), leaked-password checks if available, and reasonable sign-in rate limits.
- Enable MFA for the owner/admin account. Use a unique password and do not reuse it elsewhere.
- Restrict Site URL and redirect URLs to the exact production domain and required preview domain only. Remove unused redirect URLs.
- Use HTTPS only. Do not use a wildcard redirect to untrusted domains.
- Configure database backups/PITR as supported by the selected plan, export encrypted off-platform backups on a schedule, and test restoration.


J. FREE PREVIEW STATUS (v4.7)
- All 24 greeting reveal experiences are free in this release. The Plans page, checkout, payment UI, QR/UPI collection and subscription activation have been removed.
- No payment provider is configured and no payment is collected.
- The legacy subscription table/function names remain only as inert compatibility scaffolding; browser users cannot write subscription records. The frontend has no plan-entitlement gate.
- For an existing v4.5 Supabase project, apply `supabase/migrations/20261216_make_all_greeting_features_free.sql` before deploying the v4.7 frontend. For a new database, apply the current `supabase/schema.sql`.
- A future paid release must be designed and reviewed separately; do not re-enable payments by adding a front-end-only toggle.

K. BRAND / LEGACY DATABASE NAMES
- The public brand in this build is Celebriya.
- Existing internal Supabase names such as `wishverse_subscriptions`, `get_my_wishverse_plan()`, and the `wishverse-media` bucket are retained for v4.4 database compatibility. Keep those identifiers unchanged unless you prepare and test a migration.


K. DOMAIN-AWARE SEO BUILD (v4.7)
- After the final HTTPS domain is selected, set the public Netlify build variable `CELEBRIYA_SITE_URL` to the exact site origin, for example `https://your-domain.com`.
- The build then generates the canonical URL, absolute social metadata, sitemap.xml and the Sitemap line in robots.txt. If no domain is configured, these are omitted instead of using a placeholder.
- Rebuild/redeploy after adding or changing the variable.
