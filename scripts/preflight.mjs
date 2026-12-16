import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const pub = resolve(root, 'public');
const failures = [];
const checks = [];
const ok = (name, detail = '') => checks.push({ name, status: 'PASS', detail });
const fail = (name, detail = '') => failures.push({ name, status: 'FAIL', detail });
const read = async (p) => readFile(resolve(root, p), 'utf8');
const exists = async (p) => { try { await access(resolve(root, p)); return true; } catch { return false; } };

for (const p of ['index.html', 'app.js', 'styles.css', 'sw.js', 'manifest.webmanifest', 'robots.txt', 'icons/celebriya-192.png', 'icons/celebriya-512.png', 'assets/celebriya-symbol.svg']) {
  if (await exists(`public/${p}`)) ok(`public/${p} exists`); else fail(`public/${p} exists`, 'Missing from generated publish directory');
}

const html = await read('public/index.html');
const app = await read('public/app.js');
const sw = await read('public/sw.js');
const robots = await read('public/robots.txt');
const manifestText = await read('public/manifest.webmanifest');
let manifest;
try { manifest = JSON.parse(manifestText); ok('PWA manifest is valid JSON'); }
catch (e) { fail('PWA manifest is valid JSON', e.message); }

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
if (!duplicates.length) ok('HTML IDs are unique', `${ids.length} IDs`); else fail('HTML IDs are unique', [...new Set(duplicates)].join(', '));

const navTargets = [...html.matchAll(/data-page=["']([^"']+)["']/g)].map(m => m[1]);
const missing = [...new Set(navTargets)].filter(name => !new RegExp(`id=["']page-${name}["']`).test(html));
if (!missing.length) ok('Navigation page targets exist', `${new Set(navTargets).size} unique targets`); else fail('Navigation page targets exist', missing.join(', '));

const allowedList = app.match(/const allowed=\[([^\]]+)\];const ex=/s)?.[1] || '';
const uniqueRevealNames = [...allowedList.matchAll(/['"]([a-z0-9-]+)['"]/g)].map(m => m[1]);
if (uniqueRevealNames.length === 24 && new Set(uniqueRevealNames).size === 24) ok('All 24 reveal experiences are registered', '24 unique options');
else fail('All 24 reveal experiences are registered', `Found ${uniqueRevealNames.length} options`);

const paymentUi = /id=["']page-plans["']|class=["'][^"']*(?:payment-panel|pricing-card|checkout-form)[^"']*["']|data-page=["']plans["']|data-goto=["']plans["']|id=["'](?:checkout|paymentForm|subscribeBtn)["']/i;
if (!paymentUi.test(html) && !paymentUi.test(app)) ok('No public Plans or checkout controls');
else fail('No public Plans or checkout controls', 'A payment-related control remains in public runtime');

const secretPattern = /service_role|SUPABASE_SERVICE_ROLE_KEY|sk_live_[A-Za-z0-9]{12,}|whsec_[A-Za-z0-9]{12,}/i;
if (!secretPattern.test(html) && !secretPattern.test(app)) ok('No obvious server-secret pattern in public HTML/JS');
else fail('No obvious server-secret pattern in public HTML/JS', 'Review public code before deployment');

for (const asset of ['./', './index.html', './app.js', './styles.css', './manifest.webmanifest', './icons/celebriya-192.png', './icons/celebriya-512.png', './assets/celebriya-symbol.svg']) {
  if (sw.includes(asset)) {
    const p = asset === './' ? 'public/index.html' : `public/${asset.replace(/^\.\//, '')}`;
    if (await exists(p)) ok(`Service-worker asset ${asset} exists`); else fail(`Service-worker asset ${asset} exists`);
  }
}

const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i)?.[1] || '';
const sitemapExists = await exists('public/sitemap.xml');
const sitemapLine = robots.match(/^Sitemap:\s*(\S+)/mi)?.[1] || '';
if (canonical && sitemapExists && sitemapLine) {
  const sitemap = await read('public/sitemap.xml');
  if (sitemap.includes(canonical.replace(/&/g, '&amp;')) && sitemapLine.endsWith('/sitemap.xml')) ok('Canonical, sitemap and robots Sitemap entry agree', canonical);
  else fail('Canonical, sitemap and robots Sitemap entry agree');
} else if (!canonical && !sitemapExists && !sitemapLine) {
  ok('Domain-neutral build has no guessed canonical/sitemap');
} else {
  fail('SEO domain files are consistent', 'Configure CELEBRIYA_SITE_URL and rebuild, or remove domain-specific output.');
}

if (manifest?.name !== 'Celebriya — Turn Moments into Magic') fail('Manifest app name', manifest?.name || 'Missing');
else ok('Manifest app name is Celebriya');
const ogImageCount = [...html.matchAll(/property=[\"']og:image[\"']/gi)].length;
const twitterImageCount = [...html.matchAll(/name=[\"']twitter:image[\"']/gi)].length;
if (ogImageCount === 1 && twitterImageCount === 1) ok('One social preview image tag per platform');
else fail('One social preview image tag per platform', `og:image=${ogImageCount}; twitter:image=${twitterImageCount}`);

for (const file of ['index.html','app.js','styles.css','sw.js','manifest.webmanifest']) {
  const a = await read(file);
  const b = await read(`public/${file}`);
  if (a === b || (file === 'index.html' && process.env.CELEBRIYA_SITE_URL && b.includes('rel="canonical"'))) ok(`Generated ${file} is current`);
  else fail(`Generated ${file} is current`);
}

const netlifyConfig = await read('netlify.toml');
const scriptCsp = netlifyConfig.match(/Content-Security-Policy\s*=\s*"([^"]+)"/i)?.[1] || '';
if (scriptCsp && /script-src[^;]*'unsafe-inline'/i.test(scriptCsp)) fail('CSP blocks unsafe inline scripts', 'script-src contains unsafe-inline');
else if (scriptCsp && /script-src/i.test(scriptCsp)) ok('CSP defines a script-src without unsafe-inline');
else fail('CSP defines a restrictive script-src');
if (/X-Content-Type-Options\s*=\s*"nosniff"/i.test(netlifyConfig) && /X-Frame-Options\s*=\s*"DENY"/i.test(netlifyConfig) && /Strict-Transport-Security/i.test(netlifyConfig)) ok('Core Netlify security headers are configured');
else fail('Core Netlify security headers are configured');

const runtimeFunction = await read('netlify/functions/runtime-config.mjs');
if (/process\.env\.SUPABASE_URL/.test(runtimeFunction) && /process\.env\.SUPABASE_ANON_KEY/.test(runtimeFunction) && !/SERVICE_ROLE|service_role/i.test(runtimeFunction)) ok('Runtime config exposes only the publishable Supabase client settings');
else fail('Runtime config exposes only the publishable Supabase client settings');

const schema = await read('supabase/schema.sql');
const tables = [...schema.matchAll(/create table if not exists public\.([a-z_]+)/gi)].map(m => m[1]);
const rlsTables = [...schema.matchAll(/alter table public\.([a-z_]+) enable row level security/gi)].map(m => m[1]);
const unprotected = [...new Set(tables)].filter(name => !rlsTables.includes(name));
if (tables.length >= 11 && !unprotected.length) ok('Public database tables have RLS enabled', `${new Set(tables).size} tables`);
else fail('Public database tables have RLS enabled', unprotected.length ? `Missing RLS: ${unprotected.join(', ')}` : `Only ${tables.length} public tables found`);
if (/revoke all on all tables in schema public from anon, authenticated/i.test(schema) && /grant select on public\.user_profiles to authenticated/i.test(schema) && !/grant\s+(?:select,\s*)?update\s+on\s+public\.user_profiles\s+to\s+authenticated/i.test(schema)) ok('User profiles do not grant browser role-update privileges');
else fail('User profiles do not grant browser role-update privileges');
const ownerApprovalBody = schema.match(/create or replace function public\.owner_review_wishverse_admin_request[\s\S]*?\$\$;/i)?.[0] || '';
if (/security definer/i.test(ownerApprovalBody) && /auth\.uid\(\)\s+is\s+null\s+or\s+not\s+public\.is_wishverse_owner\(\)/i.test(ownerApprovalBody)) ok('Administrator approval RPC explicitly requires the owner role');
else fail('Administrator approval RPC explicitly requires the owner role');

if (/CELEBRIYA_SITE_URL/.test(await read('.env.example'))) ok('Optional final-domain build variable is documented');
else fail('Optional final-domain build variable is documented');
if (/celebriya-free-v4\.7/.test(sw)) ok('Service-worker cache version was bumped for v4.7');
else fail('Service-worker cache version was bumped for v4.7');

for (const item of checks) console.log(`${item.status} ${item.name}${item.detail ? ` — ${item.detail}` : ''}`);
for (const item of failures) console.error(`${item.status} ${item.name}${item.detail ? ` — ${item.detail}` : ''}`);
console.log(`\n${checks.length} passed; ${failures.length} failed.`);
if (failures.length) process.exitCode = 1;
