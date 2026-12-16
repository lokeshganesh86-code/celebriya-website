/**
 * Public runtime configuration for the browser client.
 * SUPABASE_ANON_KEY is a publishable/anon key and is designed for browser use
 * with Row Level Security enabled. Never put a service-role key in this file.
 */
export default async () => {
  const supabaseUrl = process.env.SUPABASE_URL || '';
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';
  const configured = Boolean(supabaseUrl && supabaseAnonKey);
  return new Response(JSON.stringify({ configured, supabaseUrl, supabaseAnonKey }), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store, max-age=0',
      'x-content-type-options': 'nosniff'
    }
  });
};
