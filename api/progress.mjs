import { getRequestSession } from '../lib/auth.mjs';
import { getPool, json, cleanText, isoDateTR, isoWeekKey } from '../lib/db.mjs';

const DAILY_XP_CAP = 600;
const MAX_SINGLE_XP = 150;

function daysBetween(dateStrA, dateStrB) {
  if (!dateStrA || !dateStrB) return 999;
  const a = new Date(dateStrA + 'T00:00:00Z');
  const b = new Date(dateStrB + 'T00:00:00Z');
  return Math.round((b - a) / 86400000);
}

function mergeObjects(base, patch) {
  const out = { ...(base || {}) };
  for (const [k, v] of Object.entries(patch || {})) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      out[k] = { ...(out[k] || {}), ...v };
    } else if (Array.isArray(v)) {
      const merged = new Set([...(Array.isArray(out[k]) ? out[k] : []), ...v]);
      out[k] = [...merged].slice(0, 200);
    } else if (typeof v === 'number') {
      out[k] = Math.max(Number(out[k]) || 0, v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

export async function POST(request) {
  try {
    const auth = await getRequestSession(request);
    if (!auth) return json({ error: 'Oturum gerekli.' }, 401);

    const body = await request.json().catch(() => ({}));
    const activityId = cleanText(body.activityId, 50);
    const mode = cleanText(body.mode, 50);
    if (!activityId) return json({ error: 'activityId gerekli.' }, 400);

    const correct = Math.max(0, Math.min(200, Math.floor(Number(body.correct) || 0)));
    const total = Math.max(correct, Math.min(200, Math.floor(Number(body.total) || 0)));
    const score = Math.max(0, Math.min(100000, Math.floor(Number(body.score) || 0)));
    const durationSec = Math.max(0, Math.min(7200, Math.floor(Number(body.durationSec) || 0)));
    const requestedXp = Math.max(0, Math.min(MAX_SINGLE_XP, Math.floor(Number(body.xpEarned) || 0)));

    const pool = getPool();

    // Ensure profile exists
    await pool.query(
      `INSERT INTO student_profiles (user_id, display_name)
       VALUES ($1, $2) ON CONFLICT (user_id) DO NOTHING`,
      [auth.user.id, cleanText(auth.user.name || '', 60)]
    );

    const { rows: profRows } = await pool.query(
      'SELECT * FROM student_profiles WHERE user_id = $1',
      [auth.user.id]
    );
    const prof = profRows[0];

    // Anti-farm: check how many times this activity+mode was completed today & daily XP sum
    const today = isoDateTR();
    const weekKey = isoWeekKey();

    const [dailyXpRes, priorSameRes] = await Promise.all([
      pool.query(
        `SELECT COALESCE(SUM(xp_awarded), 0)::int AS today_xp
         FROM activity_attempts
         WHERE user_id = $1 AND created_at >= NOW() - INTERVAL '24 hours'`,
        [auth.user.id]
      ),
      pool.query(
        `SELECT COUNT(*)::int AS cnt
         FROM activity_attempts
         WHERE user_id = $1 AND activity_id = $2 AND mode = $3`,
        [auth.user.id, activityId, mode]
      ),
    ]);

    const todayXp = dailyXpRes.rows[0].today_xp;
    const priorCount = priorSameRes.rows[0].cnt;

    // Server-side fair XP calculation
    let baseXp = requestedXp || Math.min(100, Math.max(5, correct * 8 + (total > 0 && correct === total ? 20 : 0)));
    if (priorCount >= 3) baseXp = Math.max(5, Math.round(baseXp * 0.35));
    else if (priorCount >= 1) baseXp = Math.max(5, Math.round(baseXp * 0.65));

    const remainingDaily = Math.max(0, DAILY_XP_CAP - todayXp);
    const xpAwarded = Math.min(baseXp, remainingDaily);

    // Update daily streak with 1 weekly freeze protection
    let streakDays = prof.streak_days || 0;
    let freezeWeek = prof.streak_freeze_used_week || '';
    const gap = daysBetween(prof.last_active_date, today);

    if (!prof.last_active_date) {
      streakDays = 1;
    } else if (gap === 0) {
      streakDays = Math.max(1, streakDays);
    } else if (gap === 1) {
      streakDays = streakDays + 1;
    } else if (gap === 2 && freezeWeek !== weekKey) {
      // 1 automatic streak freeze per week
      streakDays = streakDays + 1;
      freezeWeek = weekKey;
    } else {
      streakDays = 1;
    }

    // Record attempt
    await pool.query(
      `INSERT INTO activity_attempts
       (user_id, activity_id, mode, correct_count, total_count, score, xp_awarded, duration_sec)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [auth.user.id, activityId, mode, correct, total, score, xpAwarded, durationSec]
    );

    // Merge state_json safely
    const curState = prof.state_json && typeof prof.state_json === 'object' ? prof.state_json : {};
    const statePatch = body.stateSnapshot && typeof body.stateSnapshot === 'object' ? body.stateSnapshot : {};
    const activities = { ...(curState.activities || {}) };
    const actKey = mode ? `${activityId}:${mode}` : activityId;
    const prevAct = activities[actKey] || { bestCorrect: 0, total: 0, attempts: 0 };
    activities[actKey] = {
      bestCorrect: Math.max(prevAct.bestCorrect || 0, correct),
      total: Math.max(prevAct.total || 0, total),
      attempts: (prevAct.attempts || 0) + 1,
      lastAt: new Date().toISOString(),
    };

    const nextState = mergeObjects(curState, {
      best: statePatch.best,
      balance: statePatch.balance,
      atomDone: statePatch.atomDone,
      phDone: statePatch.phDone,
      gasDone: statePatch.gasDone,
      orbital: statePatch.orbital,
      levels: statePatch.levels,
      games: statePatch.games,
      bestBy: statePatch.bestBy,
      stats: {
        answered: Math.max((curState.stats?.answered || 0) + total, Number(statePatch.stats?.answered) || 0),
        correct: Math.max((curState.stats?.correct || 0) + correct, Number(statePatch.stats?.correct) || 0),
        games: Math.max((curState.stats?.games || 0) + 1, Number(statePatch.stats?.games) || 0),
        bestCombo: Math.max(curState.stats?.bestCombo || 0, Number(statePatch.stats?.bestCombo) || 0),
      },
    });
    nextState.activities = activities;

    const newXp = (prof.xp || 0) + xpAwarded;
    await pool.query(
      `UPDATE student_profiles
       SET xp = $2,
           streak_days = $3,
           streak_freeze_used_week = $4,
           last_active_date = $5,
           state_json = $6::jsonb,
           updated_at = NOW()
       WHERE user_id = $1`,
      [auth.user.id, newXp, streakDays, freezeWeek, today, JSON.stringify(nextState)]
    );

    // Save any newly earned badges + streak badges
    const badgesToAward = new Set(Array.isArray(body.badges) ? body.badges.slice(0, 60) : []);
    if (streakDays >= 3) badgesToAward.add('streak3');
    if (streakDays >= 7) badgesToAward.add('streak7');
    if (activityId === 'groupfinding' && total >= 10 && correct === total) badgesToAward.add('groupMaster');
    if (['molworkshop', 'molpackages', 'countingshop', 'molvisual'].includes(activityId) && correct >= 3) {
      badgesToAward.add('molMaster');
    }

    for (const rawId of badgesToAward) {
      const bid = cleanText(rawId, 40);
      if (bid) {
        await pool.query(
          `INSERT INTO user_badges (user_id, badge_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
          [auth.user.id, bid]
        );
      }
    }

    const { rows: allBadges } = await pool.query(
      'SELECT badge_id FROM user_badges WHERE user_id = $1',
      [auth.user.id]
    );

    return json({
      ok: true,
      xp: newXp,
      xpAwarded,
      dailyCapReached: remainingDaily === 0,
      streakDays,
      badges: allBadges.map((r) => r.badge_id),
      activities,
    });
  } catch (err) {
    console.error('[api/progress POST] error:', err);
    return json({ error: 'İlerleme kaydedilemedi.' }, 500);
  }
}
