// GET /api/health — tells the frontend whether a database is connected.
const { hasDatabase, sendJson } = require('../lib/db');

module.exports = async (req, res) => {
  const database = hasDatabase();
  return sendJson(res, 200, {
    ok: true,
    brand: 'ClickCodeCrack',
    database,
    mode: database ? 'server' : 'demo',
    time: new Date().toISOString()
  });
};
