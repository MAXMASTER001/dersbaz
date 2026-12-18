import { getRequestSession } from '../lib/auth.mjs';
import { getPool, json, cleanText } from '../lib/db.mjs';

const ALLOWED_GRADES = new Set(['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']);
const ALLOWED_AVATARS = new Set(['🧑‍🔬','👩‍🔬','👨‍🔬','🧑‍🎓','👩‍🎓','🧪','📐','🦊','🐼','🐱','🦉','🤖','🚀','🦄','🏆','🧬']);

async function getOrCreateProfile(user) {
  const pool = getPool();
  const { rows } = await pool.query(
    'SELECT * FROM student_profiles WHERE user_id = $1',
    [user.id]
  );
  if (rows.length) return rows[0];

  const displayName = cleanText(user.name || '', 60);
  const { rows: inserted } = await pool.query(
    `INSERT INTO student_profiles (user_id, display_name)
     VALUES ($1, $2)
     ON CONFLICT (user_id) DO UPDATE SET updated_at = NOW()
     RETURNING *`,
    [user.id, displayName]
  );
  return inserted[0];
}

async function getUserExtras(userId) {
  const pool = getPool();
  const [badgesRes, classroomsRes] = await Promise.all([
    pool.query('SELECT badge_id, earned_at FROM user_badges WHERE user_id = $1 ORDER BY earned_at ASC', [userId]),
    pool.query(
      `SELECT c.id, c.name, c.school_name, c.grade, c.join_code, c.leaderboard_enabled
       FROM classroom_members m
       JOIN classrooms c ON c.id = m.classroom_id
       WHERE m.user_id = $1
       ORDER BY m.joined_at DESC`,
      [userId]
    ),
  ]);

  // Weekly leaderboard for first classroom with leaderboard enabled
  let leaderboard = null;
  const lbRoom = classroomsRes.rows.find((c) => c.leaderboard_enabled);
  if (lbRoom) {
    const lbRes = await pool.query(
      `SELECT sp.user_id, sp.display_name, sp.avatar, sp.xp, sp.streak_days,
              COALESCE(SUM(a.xp_awarded), 0)::int AS weekly_xp
       FROM classroom_members cm
       JOIN student_profiles sp ON sp.user_id = cm.user_id
       LEFT JOIN activity_attempts a
         ON a.user_id = cm.user_id AND a.created_at >= NOW() - INTERVAL '7 days'
       WHERE cm.classroom_id = $1
       GROUP BY sp.user_id, sp.display_name, sp.avatar, sp.xp, sp.streak_days
       ORDER BY weekly_xp DESC, sp.xp DESC
       LIMIT 15`,
      [lbRoom.id]
    );
    leaderboard = {
      classroomName: lbRoom.name,
      entries: lbRes.rows.map((r, i) => {
        const parts = String(r.display_name || 'Öğrenci').trim().split(/\s+/);
        const masked = parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : parts[0];
        return {
          rank: i + 1,
          isMe: r.user_id === userId,
          label: masked,
          avatar: r.avatar || '🧑‍🔬',
          weeklyXp: r.weekly_xp,
          totalXp: r.xp,
          streakDays: r.streak_days,
        };
      }),
    };
  }

  return {
    badges: badgesRes.rows.map((r) => r.badge_id),
    badgeDetails: badgesRes.rows,
    classrooms: classroomsRes.rows,
    leaderboard,
  };
}

function formatProfile(row, badges) {
  const st = row.state_json && typeof row.state_json === 'object' ? row.state_json : {};
  return {
    name: row.display_name || '',
    schoolName: row.school_name || '',
    grade: row.grade || '',
    section: row.section || '',
    studentNumber: row.student_number || '',
    studentCode: row.student_code || '',
    avatar: row.avatar || '🧑‍🔬',
    xp: row.xp || 0,
    streakDays: row.streak_days || 0,
    lastActiveDate: row.last_active_date || '',
    badges,
    best: st.best || 0,
    balance: st.balance || {},
    atomDone: Array.isArray(st.atomDone) ? st.atomDone : [],
    phDone: Array.isArray(st.phDone) ? st.phDone : [],
    orbital: st.orbital || {},
    levels: st.levels || {},
    games: st.games || {},
    bestBy: st.bestBy || {},
    gasDone: Array.isArray(st.gasDone) ? st.gasDone : [],
    activities: st.activities || {},
    stats: Object.assign({ answered: 0, correct: 0, games: 0, bestCombo: 0 }, st.stats || {}),
  };
}

export async function GET(request) {
  try {
    const auth = await getRequestSession(request);
    if (!auth) {
      return json({ authenticated: false });
    }
    const row = await getOrCreateProfile(auth.user);
    const extras = await getUserExtras(auth.user.id);
    const pool = getPool();
    const schoolsRes = await pool.query(
      `SELECT DISTINCT school_name FROM student_profiles WHERE school_name <> '' ORDER BY school_name ASC LIMIT 50`
    );

    return json({
      authenticated: true,
      user: {
        id: auth.user.id,
        email: auth.user.email,
        name: auth.user.name,
        image: auth.user.image || null,
        isTeacher: auth.isTeacher,
      },
      profile: formatProfile(row, extras.badges),
      badgeDetails: extras.badgeDetails,
      classrooms: extras.classrooms,
      leaderboard: extras.leaderboard,
      knownSchools: schoolsRes.rows.map((r) => r.school_name),
    });
  } catch (err) {
    console.error('[api/me GET] error:', err);
    return json({ error: 'Profil bilgileri alınamadı.' }, 500);
  }
}

export async function PATCH(request) {
  try {
    const auth = await getRequestSession(request);
    if (!auth) return json({ error: 'Oturum gerekli.' }, 401);

    const body = await request.json().catch(() => ({}));
    const displayName = cleanText(body.name ?? body.displayName ?? auth.user.name, 60);
    const schoolName = cleanText(body.schoolName, 100);
    const grade = cleanText(body.grade, 4);
    const section = cleanText(body.section, 6).toLocaleUpperCase('tr-TR');
    const studentNumber = cleanText(body.studentNumber, 20);
    const avatar = ALLOWED_AVATARS.has(body.avatar) ? body.avatar : '🧑‍🔬';
    const joinCode = cleanText(body.joinCode, 20).toUpperCase();

    if (!displayName) return json({ error: 'Ad Soyad gerekli.' }, 400);
    if (!auth.isTeacher) {
      if (!schoolName) return json({ error: 'Okul adı gerekli.' }, 400);
      if (!grade) return json({ error: 'Sınıf seçimi gerekli.' }, 400);
      if (!section) return json({ error: 'Şube gerekli.' }, 400);
      if (!studentNumber) return json({ error: 'Öğrenci numarası gerekli.' }, 400);
    }
    if (!ALLOWED_GRADES.has(grade)) return json({ error: 'Geçersiz sınıf seçimi.' }, 400);
    if (section && !/^[A-ZÇĞİÖŞÜ0-9]{1,6}$/.test(section)) {
      return json({ error: 'Şube yalnızca harf veya rakam olmalıdır.' }, 400);
    }
    if (studentNumber && !/^[0-9]{1,20}$/.test(studentNumber)) {
      return json({ error: 'Öğrenci numarası yalnızca rakamlardan oluşmalıdır.' }, 400);
    }

    const studentCode = grade && section && studentNumber ? `${grade}${section}${studentNumber}` : (studentNumber || '');
    const pool = getPool();
    await getOrCreateProfile(auth.user);

    const { rows } = await pool.query(
      `UPDATE student_profiles
       SET display_name = $2,
           school_name = $3,
           grade = $4,
           section = $5,
           student_number = $6,
           student_code = $7,
           avatar = $8,
           updated_at = NOW()
       WHERE user_id = $1
       RETURNING *`,
      [auth.user.id, displayName, schoolName, grade, section, studentNumber, studentCode, avatar]
    );

    let joinedClassroom = null;
    if (joinCode) {
      const roomRes = await pool.query('SELECT * FROM classrooms WHERE UPPER(join_code) = $1', [joinCode]);
      if (!roomRes.rows.length) {
        return json({ error: `"${joinCode}" sınıf kodu bulunamadı.` }, 404);
      }
      const room = roomRes.rows[0];
      await pool.query(
        `INSERT INTO classroom_members (classroom_id, user_id)
         VALUES ($1, $2) ON CONFLICT DO NOTHING`,
        [room.id, auth.user.id]
      );
      joinedClassroom = { id: room.id, name: room.name, join_code: room.join_code };
    }

    const extras = await getUserExtras(auth.user.id);
    return json({
      ok: true,
      joinedClassroom,
      profile: formatProfile(rows[0], extras.badges),
      classrooms: extras.classrooms,
      leaderboard: extras.leaderboard,
    });
  } catch (err) {
    console.error('[api/me PATCH] error:', err);
    return json({ error: 'Profil güncellenemedi.' }, 500);
  }
}

// One-time safe merge of guest localStorage progress into cloud account
export async function POST(request) {
  try {
    const auth = await getRequestSession(request);
    if (!auth) return json({ error: 'Oturum gerekli.' }, 401);

    const body = await request.json().catch(() => ({}));
    const local = body.localProfile && typeof body.localProfile === 'object' ? body.localProfile : null;
    if (!local) return json({ error: 'Geçersiz veri.' }, 400);

    const pool = getPool();
    const row = await getOrCreateProfile(auth.user);
    const curState = row.state_json && typeof row.state_json === 'object' ? row.state_json : {};

    // Only merge once (when cloud account has 0 XP and hasn't merged yet)
    if (curState._guestMerged || row.xp > 0) {
      const extras = await getUserExtras(auth.user.id);
      return json({ ok: true, merged: false, profile: formatProfile(row, extras.badges) });
    }

    const safeXp = Math.max(0, Math.min(2000, Math.floor(Number(local.xp) || 0)));
    const mergedState = {
      ...curState,
      _guestMerged: true,
      best: Math.max(curState.best || 0, Math.min(100000, Number(local.best) || 0)),
      balance: local.balance && typeof local.balance === 'object' ? local.balance : {},
      atomDone: Array.isArray(local.atomDone) ? local.atomDone.slice(0, 100) : [],
      phDone: Array.isArray(local.phDone) ? local.phDone.slice(0, 100) : [],
      gasDone: Array.isArray(local.gasDone) ? local.gasDone.slice(0, 100) : [],
      orbital: local.orbital && typeof local.orbital === 'object' ? local.orbital : {},
      levels: local.levels && typeof local.levels === 'object' ? local.levels : {},
      games: local.games && typeof local.games === 'object' ? local.games : {},
      bestBy: local.bestBy && typeof local.bestBy === 'object' ? local.bestBy : {},
      activities: local.activities && typeof local.activities === 'object' ? local.activities : {},
      stats: {
        answered: Math.max(0, Math.min(50000, Number(local.stats?.answered) || 0)),
        correct: Math.max(0, Math.min(50000, Number(local.stats?.correct) || 0)),
        games: Math.max(0, Math.min(5000, Number(local.stats?.games) || 0)),
        bestCombo: Math.max(0, Math.min(500, Number(local.stats?.bestCombo) || 0)),
      },
    };

    const { rows: updated } = await pool.query(
      `UPDATE student_profiles
       SET xp = $2, state_json = $3::jsonb, updated_at = NOW()
       WHERE user_id = $1
       RETURNING *`,
      [auth.user.id, safeXp, JSON.stringify(mergedState)]
    );

    if (Array.isArray(local.badges)) {
      for (const b of local.badges.slice(0, 60)) {
        const bid = cleanText(b, 40);
        if (bid) {
          await pool.query(
            `INSERT INTO user_badges (user_id, badge_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
            [auth.user.id, bid]
          );
        }
      }
    }

    const extras = await getUserExtras(auth.user.id);
    return json({ ok: true, merged: true, profile: formatProfile(updated[0], extras.badges) });
  } catch (err) {
    console.error('[api/me POST] error:', err);
    return json({ error: 'Yerel veriler aktarılamadı.' }, 500);
  }
}
