import crypto from 'crypto';
import { getRequestSession } from '../lib/auth.mjs';
import { getPool, json, cleanText } from '../lib/db.mjs';

function makeJoinCode(grade) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  const bytes = crypto.randomBytes(4);
  for (let i = 0; i < 4; i++) suffix += chars[bytes[i] % chars.length];
  const prefix = grade ? `D${grade}` : 'DB';
  return `${prefix}-${suffix}`;
}

function csvCell(v) {
  const s = String(v ?? '');
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function GET(request) {
  try {
    const auth = await getRequestSession(request);
    if (!auth) return json({ error: 'Oturum gerekli.' }, 401);
    if (!auth.isTeacher) return json({ error: 'Bu alan yalnızca yetkili öğretmenler içindir.' }, 403);

    const url = new URL(request.url);
    const view = url.searchParams.get('view') || 'overview';
    const school = cleanText(url.searchParams.get('school'), 100);
    const grade = cleanText(url.searchParams.get('grade'), 4);
    const section = cleanText(url.searchParams.get('section'), 6).toLocaleUpperCase('tr-TR');
    const classroomId = cleanText(url.searchParams.get('classroomId'), 60);
    const q = cleanText(url.searchParams.get('q'), 80);

    const pool = getPool();

    if (view === 'student') {
      const userId = cleanText(url.searchParams.get('userId'), 80);
      if (!userId) return json({ error: 'userId gerekli.' }, 400);

      const [profRes, attemptsRes, badgesRes] = await Promise.all([
        pool.query(
          `SELECT sp.*, u.email
           FROM student_profiles sp
           JOIN "user" u ON u.id = sp.user_id
           WHERE sp.user_id = $1`,
          [userId]
        ),
        pool.query(
          `SELECT activity_id, mode, correct_count, total_count, score, xp_awarded, duration_sec, created_at
           FROM activity_attempts
           WHERE user_id = $1
           ORDER BY created_at DESC
           LIMIT 100`,
          [userId]
        ),
        pool.query(
          `SELECT badge_id, earned_at FROM user_badges WHERE user_id = $1 ORDER BY earned_at DESC`,
          [userId]
        ),
      ]);

      if (!profRes.rows.length) return json({ error: 'Öğrenci bulunamadı.' }, 404);
      return json({
        student: profRes.rows[0],
        attempts: attemptsRes.rows,
        badges: badgesRes.rows,
      });
    }

    // Build filtered student list
    const params = [];
    const where = [];

    if (school) {
      params.push(school);
      where.push(`sp.school_name = $${params.length}`);
    }
    if (grade) {
      params.push(grade);
      where.push(`sp.grade = $${params.length}`);
    }
    if (section) {
      params.push(section);
      where.push(`sp.section = $${params.length}`);
    }
    if (classroomId) {
      params.push(classroomId);
      where.push(`EXISTS (SELECT 1 FROM classroom_members cm WHERE cm.classroom_id = $${params.length} AND cm.user_id = sp.user_id)`);
    }
    if (q) {
      params.push(`%${q}%`);
      where.push(`(sp.display_name ILIKE $${params.length} OR sp.student_number ILIKE $${params.length} OR sp.school_name ILIKE $${params.length} OR u.email ILIKE $${params.length})`);
    }

    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';

    const studentsRes = await pool.query(
      `SELECT sp.user_id, sp.display_name, u.email, sp.school_name, sp.grade, sp.section,
              sp.student_number, sp.student_code, sp.avatar, sp.xp, sp.streak_days,
              sp.last_active_date, sp.updated_at,
              COALESCE(att.attempt_count, 0)::int AS attempt_count,
              COALESCE(att.total_correct, 0)::int AS total_correct,
              COALESCE(att.total_questions, 0)::int AS total_questions,
              COALESCE(att.weekly_xp, 0)::int AS weekly_xp,
              COALESCE(bdg.badge_count, 0)::int AS badge_count
       FROM student_profiles sp
       JOIN "user" u ON u.id = sp.user_id
       LEFT JOIN (
         SELECT user_id,
                COUNT(*) AS attempt_count,
                SUM(correct_count) AS total_correct,
                SUM(total_count) AS total_questions,
                SUM(CASE WHEN created_at >= NOW() - INTERVAL '7 days' THEN xp_awarded ELSE 0 END) AS weekly_xp
         FROM activity_attempts
         GROUP BY user_id
       ) att ON att.user_id = sp.user_id
       LEFT JOIN (
         SELECT user_id, COUNT(*) AS badge_count
         FROM user_badges
         GROUP BY user_id
       ) bdg ON bdg.user_id = sp.user_id
       ${whereSql}
       ORDER BY sp.xp DESC, sp.updated_at DESC
       LIMIT 500`,
      params
    );

    if (view === 'csv') {
      const header = ['Öğrenci No', 'Ad Soyad', 'E-posta', 'Okul', 'Sınıf', 'Şube', 'Toplam XP', 'Haftalık XP', 'Doğruluk %', 'Etkinlik', 'Rozet', 'Seri (Gün)', 'Son Aktiflik'];
      const lines = [header.map(csvCell).join(',')];
      for (const s of studentsRes.rows) {
        const acc = s.total_questions > 0 ? Math.round((s.total_correct / s.total_questions) * 100) : 0;
        lines.push([
          s.student_number,
          s.display_name,
          s.email,
          s.school_name,
          s.grade,
          s.section,
          s.xp,
          s.weekly_xp,
          acc,
          s.attempt_count,
          s.badge_count,
          s.streak_days,
          s.last_active_date || '',
        ].map(csvCell).join(','));
      }
      return new Response('\uFEFF' + lines.join('\r\n'), {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="dersbaz-ogrenciler.csv"',
          'Cache-Control': 'no-store',
        },
      });
    }

    // Topic analytics across the currently filtered students
    const studentIds = studentsRes.rows.map((s) => s.user_id);
    const [classroomsRes, schoolsRes, topicsRes] = await Promise.all([
      pool.query(
        `SELECT c.*, COALESCE(m.cnt, 0)::int AS member_count
         FROM classrooms c
         LEFT JOIN (SELECT classroom_id, COUNT(*) AS cnt FROM classroom_members GROUP BY classroom_id) m
           ON m.classroom_id = c.id
         WHERE c.teacher_id = $1
         ORDER BY c.created_at DESC`,
        [auth.user.id]
      ),
      pool.query(
        `SELECT DISTINCT school_name FROM student_profiles WHERE school_name <> '' ORDER BY school_name ASC`
      ),
      studentIds.length
        ? pool.query(
            `SELECT activity_id,
                    COUNT(*)::int AS attempts,
                    COUNT(DISTINCT user_id)::int AS unique_students,
                    SUM(correct_count)::int AS total_correct,
                    SUM(total_count)::int AS total_questions
             FROM activity_attempts
             WHERE user_id = ANY($1::text[])
             GROUP BY activity_id
             ORDER BY attempts DESC`,
            [studentIds]
          )
        : Promise.resolve({ rows: [] }),
    ]);

    return json({
      students: studentsRes.rows,
      classrooms: classroomsRes.rows,
      schools: schoolsRes.rows.map((r) => r.school_name),
      topicStats: topicsRes.rows,
    });
  } catch (err) {
    console.error('[api/teacher GET] error:', err);
    return json({ error: 'Öğretmen verileri yüklenemedi.' }, 500);
  }
}

export async function POST(request) {
  try {
    const auth = await getRequestSession(request);
    if (!auth) return json({ error: 'Oturum gerekli.' }, 401);
    if (!auth.isTeacher) return json({ error: 'Yetkisiz işlem.' }, 403);

    const body = await request.json().catch(() => ({}));
    const name = cleanText(body.name, 80);
    const schoolName = cleanText(body.schoolName, 100);
    const grade = cleanText(body.grade, 4);
    if (!name) return json({ error: 'Sınıf adı gerekli.' }, 400);

    const id = 'cls_' + crypto.randomBytes(6).toString('hex');
    const joinCode = makeJoinCode(grade);
    const pool = getPool();

    const { rows } = await pool.query(
      `INSERT INTO classrooms (id, teacher_id, name, school_name, grade, join_code)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [id, auth.user.id, name, schoolName, grade, joinCode]
    );
    return json({ ok: true, classroom: rows[0] }, 201);
  } catch (err) {
    console.error('[api/teacher POST] error:', err);
    return json({ error: 'Sınıf oluşturulamadı.' }, 500);
  }
}

export async function PATCH(request) {
  try {
    const auth = await getRequestSession(request);
    if (!auth) return json({ error: 'Oturum gerekli.' }, 401);
    if (!auth.isTeacher) return json({ error: 'Yetkisiz işlem.' }, 403);

    const body = await request.json().catch(() => ({}));
    const classroomId = cleanText(body.classroomId, 60);
    if (!classroomId) return json({ error: 'classroomId gerekli.' }, 400);

    const pool = getPool();
    const { rows } = await pool.query(
      `UPDATE classrooms
       SET leaderboard_enabled = $3
       WHERE id = $1 AND teacher_id = $2
       RETURNING *`,
      [classroomId, auth.user.id, !!body.leaderboardEnabled]
    );
    if (!rows.length) return json({ error: 'Sınıf bulunamadı.' }, 404);
    return json({ ok: true, classroom: rows[0] });
  } catch (err) {
    console.error('[api/teacher PATCH] error:', err);
    return json({ error: 'Sınıf güncellenemedi.' }, 500);
  }
}

export async function DELETE(request) {
  try {
    const auth = await getRequestSession(request);
    if (!auth) return json({ error: 'Oturum gerekli.' }, 401);
    if (!auth.isTeacher) return json({ error: 'Yetkisiz işlem.' }, 403);

    const url = new URL(request.url);
    const classroomId = cleanText(url.searchParams.get('classroomId'), 60);
    if (!classroomId) return json({ error: 'classroomId gerekli.' }, 400);

    const pool = getPool();
    await pool.query('DELETE FROM classrooms WHERE id = $1 AND teacher_id = $2', [classroomId, auth.user.id]);
    return json({ ok: true });
  } catch (err) {
    console.error('[api/teacher DELETE] error:', err);
    return json({ error: 'Sınıf silinemedi.' }, 500);
  }
}
