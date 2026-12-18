import { betterAuth } from 'better-auth';
import { getMigrations } from 'better-auth/db/migration';
import { getPool, ensureDersbazSchema } from './db.mjs';

let _auth = null;
let _authMigrationPromise = null;

export function getAuth() {
  if (!_auth) {
    const config = {
      database: getPool(),
      secret: process.env.BETTER_AUTH_SECRET,
      trustedOrigins: [
        'https://dersbaz.vercel.app',
        'https://*.vercel.app',
        'http://127.0.0.1:4173',
        'http://localhost:4173',
      ],
      socialProviders: {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID || '',
          clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
        },
      },
      session: {
        cookieCache: {
          enabled: true,
          maxAge: 5 * 60,
        },
      },
      rateLimit: {
        storage: 'database',
      },
    };
    if (process.env.BETTER_AUTH_URL) {
      config.baseURL = process.env.BETTER_AUTH_URL;
    }
    _auth = betterAuth(config);
  }
  return _auth;
}

export async function ensureAllSchemas() {
  if (!_authMigrationPromise) {
    _authMigrationPromise = (async () => {
      const auth = getAuth();
      const { toBeCreated, toBeAdded, runMigrations } = await getMigrations(auth.options);
      if ((toBeCreated && toBeCreated.length) || (toBeAdded && toBeAdded.length)) {
        await runMigrations();
      }
      await ensureDersbazSchema();
    })().catch((err) => {
      _authMigrationPromise = null;
      throw err;
    });
  }
  return _authMigrationPromise;
}

export function isTeacherEmail(email) {
  if (!email) return false;
  const raw = process.env.TEACHER_EMAILS || '';
  const allowed = raw
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(String(email).trim().toLowerCase());
}

export async function getRequestSession(request) {
  await ensureAllSchemas();
  const auth = getAuth();
  const data = await auth.api.getSession({ headers: request.headers });
  if (!data || !data.user) return null;
  return {
    user: data.user,
    session: data.session,
    isTeacher: isTeacherEmail(data.user.email),
  };
}
