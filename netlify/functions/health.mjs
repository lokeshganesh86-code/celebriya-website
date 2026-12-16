/** Lightweight deployment health endpoint; contains no private information. */
export default async () => new Response(JSON.stringify({
  ok: true,
  app: 'Celebriya',
  api: 'netlify-functions',
  timestamp: new Date().toISOString()
}), {
  status: 200,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});
