// Shared database helpers for ClickCodeCrack API routes.
// Uses Neon Postgres via `pg` when DATABASE_URL is set; otherwise demo mode.
const crypto = require('crypto');

let pool = null;
let tablesReady = null;

function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

function getPool() {
  if (!hasDatabase()) return null;
  if (!pool) {
    const { Pool } = require('pg');
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 3
    });
  }
  return pool;
}

async function ensureTables() {
  const db = getPool();
  if (!db) return false;
  if (!tablesReady) {
    tablesReady = (async () => {
      await db.query(`
        CREATE TABLE IF NOT EXISTS ccc_users (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          created_at TIMESTAMPTZ DEFAULT now()
        );
        CREATE TABLE IF NOT EXISTS ccc_sessions (
          token_hash TEXT PRIMARY KEY,
          user_id INTEGER NOT NULL REFERENCES ccc_users(id) ON DELETE CASCADE,
          expires_at TIMESTAMPTZ NOT NULL,
          created_at TIMESTAMPTZ DEFAULT now()
        );
        CREATE TABLE IF NOT EXISTS ccc_enrollments (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL REFERENCES ccc_users(id) ON DELETE CASCADE,
          course_id TEXT NOT NULL,
          progress JSONB NOT NULL DEFAULT '[]'::jsonb,
          created_at TIMESTAMPTZ DEFAULT now(),
          UNIQUE(user_id, course_id)
        );
      `);
    })().catch((err) => { tablesReady = null; throw err; });
  }
  await tablesReady;
  return true;
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return salt + ':' + hash;
}

function verifyPassword(password, stored) {
  const [salt, hash] = String(stored || '').split(':');
  if (!salt || !hash) return false;
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, 'hex');
  return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected);
}

function sha256(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}

async function createSession(res, userId) {
  const db = getPool();
  const token = crypto.randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  await db.query(
    'INSERT INTO ccc_sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)',
    [sha256(token), userId, expires]
  );
  res.setHeader('Set-Cookie',
    `ccc_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${30 * 24 * 60 * 60}` +
    (process.env.NODE_ENV === 'production' ? '; Secure' : ''));
}

function readCookie(req, name) {
  const header = req.headers.cookie || '';
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return rest.join('=');
  }
  return null;
}

async function getSessionUser(req) {
  const db = getPool();
  if (!db) return null;
  const token = readCookie(req, 'ccc_session');
  if (!token) return null;
  await ensureTables();
  const { rows } = await db.query(
    `SELECT u.id, u.name, u.email FROM ccc_sessions s
     JOIN ccc_users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [sha256(token)]
  );
  return rows[0] || null;
}

async function destroySession(req, res) {
  const db = getPool();
  const token = readCookie(req, 'ccc_session');
  if (db && token) {
    await db.query('DELETE FROM ccc_sessions WHERE token_hash = $1', [sha256(token)]);
  }
  res.setHeader('Set-Cookie', 'ccc_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
}

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  try { return JSON.parse(raw); } catch { return {}; }
}

function demoResponse(res, extra) {
  return sendJson(res, 200, Object.assign({
    demo: true,
    database: false,
    message: 'Demo mode: DATABASE_URL is not set, so data is stored on the device (localStorage).'
  }, extra || {}));
}

module.exports = {
  hasDatabase, getPool, ensureTables,
  hashPassword, verifyPassword,
  createSession, getSessionUser, destroySession,
  sendJson, readBody, demoResponse
};
