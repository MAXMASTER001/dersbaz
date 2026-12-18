import pg from 'pg';
import { attachDatabasePool } from '@vercel/functions';

const { Pool } = pg;

let _pool = null;
let _schemaPromise = null;

export function getPool() {
  if (!_pool) {
    const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL environment variable is not configured.');
    }
    _pool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 10000,
      ssl: connectionString.includes('localhost') || connectionString.includes('127.0.0.1')
        ? false
        : { rejectUnauthorized: false },
    });
    try {
      attachDatabasePool(_pool);
    } catch (_) {
      // Safe fallback outside Vercel Fluid Compute
    }
  }
  return _pool;
}

export async function ensureDersbazSchema() {
  if (!_schemaPromise) {
    _schemaPromise = (async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS student_profiles (
          user_id TEXT PRIMARY KEY,
          display_name TEXT NOT NULL DEFAULT '',
          school_name TEXT NOT NULL DEFAULT '',
          grade TEXT NOT NULL DEFAULT '',
          section TEXT NOT NULL DEFAULT '',
          student_number TEXT NOT NULL DEFAULT '',
          student_code TEXT NOT NULL DEFAULT '',
          avatar TEXT NOT NULL DEFAULT '🧑‍🔬',
          xp INTEGER NOT NULL DEFAULT 0,
          streak_days INTEGER NOT NULL DEFAULT 0,
          streak_freeze_used_week TEXT NOT NULL DEFAULT '',
          last_active_date TEXT NOT NULL DEFAULT '',
          state_json JSONB NOT NULL DEFAULT '{}'::jsonb,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS classrooms (
          id TEXT PRIMARY KEY,
          teacher_id TEXT NOT NULL,
          name TEXT NOT NULL,
          school_name TEXT NOT NULL DEFAULT '',
          grade TEXT NOT NULL DEFAULT '',
          join_code TEXT NOT NULL UNIQUE,
          leaderboard_enabled BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS classroom_members (
          classroom_id TEXT NOT NULL REFERENCES classrooms(id) ON DELETE CASCADE,
          user_id TEXT NOT NULL,
          joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (classroom_id, user_id)
        );

        CREATE TABLE IF NOT EXISTS activity_attempts (
          id BIGSERIAL PRIMARY KEY,
          user_id TEXT NOT NULL,
          activity_id TEXT NOT NULL,
          mode TEXT NOT NULL DEFAULT '',
          correct_count INTEGER NOT NULL DEFAULT 0,
          total_count INTEGER NOT NULL DEFAULT 0,
          score INTEGER NOT NULL DEFAULT 0,
          xp_awarded INTEGER NOT NULL DEFAULT 0,
          duration_sec INTEGER NOT NULL DEFAULT 0,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS user_badges (
          user_id TEXT NOT NULL,
          badge_id TEXT NOT NULL,
          earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (user_id, badge_id)
        );

        CREATE INDEX IF NOT EXISTS idx_attempts_user_created ON activity_attempts (user_id, created_at DESC);
        CREATE INDEX IF NOT EXISTS idx_attempts_activity ON activity_attempts (activity_id);
        CREATE INDEX IF NOT EXISTS idx_profiles_school_grade ON student_profiles (school_name, grade, section);
        CREATE INDEX IF NOT EXISTS idx_classrooms_teacher ON classrooms (teacher_id);
        CREATE INDEX IF NOT EXISTS idx_classroom_members_user ON classroom_members (user_id);
      `);
    })().catch((err) => {
      _schemaPromise = null;
      throw err;
    });
  }
  return _schemaPromise;
}

export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

export function cleanText(value, maxLen = 80) {
  return String(value ?? '').trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

export function isoDateTR(date = new Date()) {
  // Turkey is UTC+3 year-round
  const tr = new Date(date.getTime() + 3 * 60 * 60 * 1000);
  return tr.toISOString().slice(0, 10);
}

export function isoWeekKey(date = new Date()) {
  const tr = new Date(date.getTime() + 3 * 60 * 60 * 1000);
  const d = new Date(Date.UTC(tr.getUTCFullYear(), tr.getUTCMonth(), tr.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}
