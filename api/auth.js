// POST /api/auth?action=register | login | logout · GET /api/auth?action=me
const {
  hasDatabase, getPool, ensureTables, hashPassword, verifyPassword,
  createSession, getSessionUser, destroySession, sendJson, readBody, demoResponse
} = require('../lib/db');

module.exports = async (req, res) => {
  try {
    if (!hasDatabase()) return demoResponse(res);

    const url = new URL(req.url, 'http://localhost');
    const action = url.searchParams.get('action') || 'me';
    await ensureTables();
    const db = getPool();

    if (action === 'me') {
      const user = await getSessionUser(req);
      if (!user) return sendJson(res, 401, { error: 'Not logged in.' });
      return sendJson(res, 200, { user: { name: user.name, email: user.email } });
    }

    if (action === 'logout') {
      await destroySession(req, res);
      return sendJson(res, 200, { ok: true });
    }

    if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed.' });
    const body = await readBody(req);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return sendJson(res, 400, { error: 'Please enter a valid email address.' });
    }
    if (password.length < 6) {
      return sendJson(res, 400, { error: 'Password must be at least 6 characters.' });
    }

    if (action === 'register') {
      if (name.length < 2) return sendJson(res, 400, { error: 'Please enter your full name.' });
      const existing = await db.query('SELECT id FROM ccc_users WHERE email = $1', [email]);
      if (existing.rows.length) {
        return sendJson(res, 409, { error: 'This email is already registered. Please login.' });
      }
      const { rows } = await db.query(
        'INSERT INTO ccc_users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email',
        [name, email, hashPassword(password)]
      );
      await createSession(res, rows[0].id);
      return sendJson(res, 201, { user: { name: rows[0].name, email: rows[0].email } });
    }

    if (action === 'login') {
      const { rows } = await db.query(
        'SELECT id, name, email, password_hash FROM ccc_users WHERE email = $1', [email]
      );
      if (!rows.length) {
        return sendJson(res, 401, { error: 'No account found with this email. Please register first.' });
      }
      if (!verifyPassword(password, rows[0].password_hash)) {
        return sendJson(res, 401, { error: 'Wrong password. Please try again.' });
      }
      await createSession(res, rows[0].id);
      return sendJson(res, 200, { user: { name: rows[0].name, email: rows[0].email } });
    }

    return sendJson(res, 400, { error: 'Unknown action.' });
  } catch (err) {
    console.error('auth error', err);
    return sendJson(res, 500, { error: 'Server error. Please try again.' });
  }
};
