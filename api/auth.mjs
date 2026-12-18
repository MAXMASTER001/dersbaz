import { getAuth, ensureAllSchemas } from '../lib/auth.mjs';
import { json } from '../lib/db.mjs';

async function handle(request) {
  try {
    await ensureAllSchemas();
    const auth = getAuth();
    return await auth.handler(request);
  } catch (err) {
    console.error('[api/auth] error:', err);
    return json({ error: 'Kimlik doğrulama işlemi sırasında hata oluştu.' }, 500);
  }
}

export async function GET(request) {
  return handle(request);
}

export async function POST(request) {
  return handle(request);
}

export async function OPTIONS() {
  return new Response(null, { status: 204 });
}
