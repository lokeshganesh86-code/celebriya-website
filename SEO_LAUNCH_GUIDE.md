# Celebriya — domain and Google Search launch guide

## Domain decision

The custom domain is intentionally unset. Possible formats to check with a domain registrar include `celebriya.com`, `getcelebriya.com`, `celebriya.in` and `celebriya.app`. Their live availability, renewal price and legal clearance have not been verified. Before registering the Celebriya name, search exact and phonetic variants in the official IP India trademark search and check the relevant service classes with a qualified adult/professional. A similar-sounding mark can matter even when the spelling differs.

## Build SEO for the chosen domain

The build supports one optional public environment variable:

`CELEBRIYA_SITE_URL=https://your-domain.com`

Use only the final HTTPS site origin (no path, query or fragment). Add it in Netlify's build environment after the domain is connected, then redeploy. `scripts/build.mjs` will generate:

- `<link rel="canonical">` on the homepage.
- Matching Open Graph `og:url`, absolute social image URL and Twitter image URL.
- A root-only `/sitemap.xml` containing the public homepage.
- A matching `Sitemap:` line in `/robots.txt`.

Without the variable, the build omits the canonical and sitemap rather than guessing a domain. This is intentional for local preview and temporary staging.

## Publish

1. Deploy the complete project root to Netlify. Build: `node scripts/build.mjs`; publish: `public`; functions: `netlify/functions`.
2. Connect the custom domain through Netlify's domain settings and apply the exact DNS records Netlify provides.
3. Enable/verify HTTPS. Choose one preferred host (www or apex) and redirect the other to it.
4. Set `CELEBRIYA_SITE_URL` to the preferred HTTPS origin and redeploy.
5. Confirm homepage returns HTTP 200 and canonical, robots and sitemap all reference the preferred host.

## Google Search Console

1. Open https://search.google.com/search-console/.
2. Add a Domain property and verify with Google's DNS TXT record.
3. Submit `https://your-domain.com/sitemap.xml` (replace with your actual domain).
4. Use URL Inspection on the homepage and request indexing.
5. Review Page indexing and Search performance reports over time.

A public, crawlable page, working HTTP 200 response, appropriate canonical and sitemap help Google discover the site. They do not guarantee indexing, ranking or a time to appear.

## App-like install

Use the public HTTPS URL. Android Chrome/Edge may offer Install app/Add to Home screen; iOS Safari uses Share > Add to Home Screen; Windows Chrome/Edge may offer Install. Browser and OS support varies. This project is a responsive website/PWA, not a native Play Store, App Store or Windows executable.

## Launch caution

The site must remain publicly reachable without a login for Google to index the homepage. Never put private dashboard, user greeting or admin URLs into the sitemap. Complete real operator contact information, privacy/grievance procedures, Supabase RLS testing, backups and device tests before production. A parent/guardian should manage domain, hosting and legal accounts while the owner is under 18.
