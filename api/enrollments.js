// GET    /api/enrollments                → list my enrollments
// POST   /api/enrollments {courseId}     → enroll
// PUT    /api/enrollments {courseId, progress:[moduleIndex,...]} → save progress
const DATA = require('../js/data.js');
const {
  hasDatabase, getPool, ensureTables, getSessionUser, sendJson, readBody, demoResponse
} = require('../lib/db');

const validCourseIds = new Set(DATA.courses.map((c) => c.id));

module.exports = async (req, res) => {
  try {
    if (!hasDatabase()) return demoResponse(res, { enrollments: [] });

    await ensureTables();
    const user = await getSessionUser(req);
    if (!user) return sendJson(res, 401, { error: 'Please login first.' });
    const db = getPool();

    if (req.method === 'GET') {
      const { rows } = await db.query(
        'SELECT course_id, progress, created_at FROM ccc_enrollments WHERE user_id = $1 ORDER BY created_at',
        [user.id]
      );
      return sendJson(res, 200, { enrollments: rows });
    }

    const body = await readBody(req);
    const courseId = String(body.courseId || '');
    if (!validCourseIds.has(courseId)) {
      return sendJson(res, 400, { error: 'Unknown course.' });
    }

    if (req.method === 'POST') {
      await db.query(
        `INSERT INTO ccc_enrollments (user_id, course_id) VALUES ($1, $2)
         ON CONFLICT (user_id, course_id) DO NOTHING`,
        [user.id, courseId]
      );
      return sendJson(res, 201, { ok: true, courseId });
    }

    if (req.method === 'PUT') {
      const course = DATA.courses.find((c) => c.id === courseId);
      const progress = Array.isArray(body.progress)
        ? body.progress.filter((n) => Number.isInteger(n) && n >= 0 && n < course.modules.length)
        : [];
      const { rowCount } = await db.query(
        'UPDATE ccc_enrollments SET progress = $1::jsonb WHERE user_id = $2 AND course_id = $3',
        [JSON.stringify(progress), user.id, courseId]
      );
      if (!rowCount) return sendJson(res, 404, { error: 'Enrollment not found.' });
      return sendJson(res, 200, { ok: true, courseId, progress });
    }

    return sendJson(res, 405, { error: 'Method not allowed.' });
  } catch (err) {
    console.error('enrollments error', err);
    return sendJson(res, 500, { error: 'Server error. Please try again.' });
  }
};
