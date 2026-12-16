import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const publicDir = resolve(root, 'public');

function normalizeSiteUrl(value) {
  if (!value) return '';
  let parsed;
  try { parsed = new URL(value.trim()); }
  catch { throw new Error('CELEBRIYA_SITE_URL must be a valid absolute URL, for example https://your-domain.com'); }
  if (!['https:', 'http:'].includes(parsed.protocol)) {
    throw new Error('CELEBRIYA_SITE_URL must use HTTPS (HTTP is only suitable for local testing).');
  }
  if (parsed.username || parsed.password || parsed.search || parsed.hash || (parsed.pathname && parsed.pathname !== '/')) {
    throw new Error('CELEBRIYA_SITE_URL must be a public site origin without credentials, path, query parameters or a fragment.');
  }
  if (parsed.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(parsed.hostname)) {
    throw new Error('Use HTTPS for a public Celebriya domain.');
  }
  return parsed.origin;
}

function xmlEscape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

const siteUrl = normalizeSiteUrl(process.env.CELEBRIYA_SITE_URL || '');
await rm(publicDir, { recursive: true, force: true });
await mkdir(resolve(publicDir, 'icons'), { recursive: true });
await mkdir(resolve(publicDir, 'assets'), { recursive: true });

for (const file of ['index.html', 'manifest.webmanifest', 'sw.js', 'app.js', 'styles.css', 'robots.txt']) {
  await cp(resolve(root, file), resolve(publicDir, file));
}
await cp(resolve(root, 'icons'), resolve(publicDir, 'icons'), { recursive: true });
await cp(resolve(root, 'assets'), resolve(publicDir, 'assets'), { recursive: true });

// Canonical/Open Graph URLs must never point at a guessed or placeholder domain.
let html = await readFile(resolve(publicDir, 'index.html'), 'utf8');
html = html
  .replace(/\s*<link\s+rel=["']canonical["'][^>]*>/gi, '')
  .replace(/\s*<meta\s+property=["']og:url["'][^>]*>/gi, '');
if (siteUrl) {
  const canonical = `${siteUrl}/`;
  const socialImage = `${siteUrl}/icons/celebriya-512.png`;
  html = html
    .replace(/<meta\s+property=["']og:image["'][^>]*>/i, `<meta property="og:image" content="${socialImage}">`)
    .replace(/<meta\s+name=["']twitter:image["'][^>]*>/i, `<meta name="twitter:image" content="${socialImage}">`);
  const seoTags = [
    `<link rel="canonical" href="${canonical}">`,
    `<meta property="og:url" content="${canonical}">`
  ].join('\n  ');
  html = html.replace('</head>', `  ${seoTags}\n</head>`);
}
await writeFile(resolve(publicDir, 'index.html'), html);

// Publish a sitemap only after the real public domain has been configured.
let robots = await readFile(resolve(publicDir, 'robots.txt'), 'utf8');
robots = robots.split(/\r?\n/).filter(line => !/^\s*sitemap\s*:/i.test(line)).join('\n').trimEnd() + '\n';
if (siteUrl) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `  <url><loc>${xmlEscape(`${siteUrl}/`)}</loc><lastmod>${lastmod}</lastmod></url>\n` +
    `</urlset>\n`;
  await writeFile(resolve(publicDir, 'sitemap.xml'), sitemap);
  robots += `Sitemap: ${siteUrl}/sitemap.xml\n`;
}
await writeFile(resolve(publicDir, 'robots.txt'), robots);

console.log(`Celebriya public site built into ./public${siteUrl ? ` for ${siteUrl}` : ' (domain-neutral preview; canonical and sitemap deferred)'}`);
