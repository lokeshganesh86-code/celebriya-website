import assert from 'node:assert/strict';
import health from '../netlify/functions/health.mjs';
import runtimeConfig from '../netlify/functions/runtime-config.mjs';

const healthResponse = await health();
assert.equal(healthResponse.status, 200, 'health endpoint returns HTTP 200');
const healthBody = await healthResponse.json();
assert.equal(healthBody.ok, true, 'health payload is healthy');
assert.equal(healthBody.app, 'Celebriya', 'health payload identifies the current app');

const urlBefore = process.env.SUPABASE_URL;
const keyBefore = process.env.SUPABASE_ANON_KEY;
delete process.env.SUPABASE_URL;
delete process.env.SUPABASE_ANON_KEY;
const unconfiguredResponse = await runtimeConfig();
assert.equal(unconfiguredResponse.status, 200, 'unconfigured runtime config is handled cleanly');
const unconfigured = await unconfiguredResponse.json();
assert.equal(unconfigured.configured, false, 'missing backend credentials do not enable cloud mode');
assert.equal(unconfigured.supabaseUrl, '', 'no Supabase URL is exposed when unset');
assert.equal(unconfigured.supabaseAnonKey, '', 'no public key is exposed when unset');

process.env.SUPABASE_URL = 'https://example-project.supabase.co';
process.env.SUPABASE_ANON_KEY = 'test-public-anon-key-only';
const configuredResponse = await runtimeConfig();
const configured = await configuredResponse.json();
assert.equal(configured.configured, true, 'runtime config indicates configured cloud mode');
assert.equal(configured.supabaseUrl, 'https://example-project.supabase.co');
assert.equal(configured.supabaseAnonKey, 'test-public-anon-key-only');

if (urlBefore === undefined) delete process.env.SUPABASE_URL; else process.env.SUPABASE_URL = urlBefore;
if (keyBefore === undefined) delete process.env.SUPABASE_ANON_KEY; else process.env.SUPABASE_ANON_KEY = keyBefore;

console.log('PASS health function returns a successful response');
console.log('PASS runtime config safely reports backend-not-configured');
console.log('PASS runtime config returns only public client settings when configured');
console.log('3 function smoke tests passed. No real credentials were used.');
