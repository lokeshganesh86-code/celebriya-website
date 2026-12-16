# Celebriya — Domain and Google Search Launch Checklist

## 1. Domain name: keep provisional until cleared

The working brand in this source package is **Celebriya**. Suggested domain formats to check manually:

- `celebriya.com`
- `getcelebriya.com`
- `celebriya.in`
- `celebriya.app`

No availability result has been confirmed for these names. Search each exact spelling at the domain registrar at the time of purchase, compare renewal prices, and check the name's history before registration.

The spelling **Celebriya** should be treated as a working name, not a legally cleared trademark. A secondary public trademark index lists a similar-looking/sounding `CELEBRIAS` word-mark application in Class 41 filed in India on 2 November 2026. That is not a conclusion that the names conflict, but it is a reason to run exact and phonetic searches for the relevant services before committing to the name. Use the official IP India search and professional advice:

- IP India search existing trademarks: https://www.ipindia.gov.in/trade-marks-before-you-apply-search-existing-trademarks
- ICANN registration data lookup: https://lookup.icann.org/
- Google Search Console: https://search.google.com/search-console/

Have a parent/guardian manage any registration and associated account while the owner is under 18.

## 2. Connect hosting and domain

1. Choose a registrar and domain only after availability and brand clearance checks.
2. Deploy the whole project root to Netlify (not only the `public/` folder).
3. Add the domain in Netlify and copy the exact DNS records Netlify provides into the registrar's DNS manager.
4. Enable HTTPS and wait until Netlify reports the certificate is active.
5. Choose one preferred hostname, such as apex or `www`, and redirect the other version to it.
6. Keep the homepage public. Never put private account, greeting or admin content in public SEO files.

## 3. Generate canonical URL and sitemap

In Netlify's build environment, add the non-secret public variable:

`CELEBRIYA_SITE_URL=https://your-final-domain.com`

Use the exact preferred HTTPS origin only, with no path, query or fragment. Trigger a new deploy.

The v4.7 build then generates:

- `rel=canonical` on the homepage;
- matching Open Graph URL and absolute social preview image;
- `sitemap.xml` containing the public homepage only;
- a `Sitemap:` entry in `robots.txt` pointing to that sitemap.

If the variable is absent, the build intentionally omits canonical and sitemap rather than publishing a guessed domain. Do not put `preview.example` or any other test value into production.

## 4. Verify the live deployment

After deploy, open these URLs on your chosen domain:

- `/` — homepage;
- `/robots.txt` — crawler rules and sitemap pointer;
- `/sitemap.xml` — XML sitemap;
- `/.netlify/functions/health` — health response;
- `/.netlify/functions/runtime-config` — should report `configured: true` only after Supabase settings are added.

Check that the canonical URL, sitemap host, `robots.txt` Sitemap entry and browser address all use the same preferred hostname.

## 5. Google Search Console

1. Verify a Domain property in Search Console using the DNS TXT record supplied by Google.
2. Submit `https://your-final-domain.com/sitemap.xml`.
3. Use URL Inspection on the homepage and request indexing.
4. Review Page indexing, Core Web Vitals and Search performance reports over time.

Google's technical eligibility requirements include allowing Googlebot, returning HTTP 200 and providing indexable content. JavaScript pages can be crawled and rendered, but rendering is a separate processing stage; make the public landing content meaningful in the initial HTML. A sitemap helps Google discover URLs but does not guarantee crawling, indexing or ranking. References:

- Technical requirements: https://developers.google.com/search/docs/essentials/technical
- Sitemap creation and submission: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics

## 6. Install on devices

- Android: open the public HTTPS URL in supported Chrome/Edge and choose Install app or Add to Home screen when offered.
- iPhone/iPad: open in Safari, tap Share and choose Add to Home Screen where available.
- Windows: open in current Chrome/Edge and choose Install when offered.

Celebriya is a responsive website with PWA support, not a native Android app, iOS app or Windows executable. Browser and OS support varies.
