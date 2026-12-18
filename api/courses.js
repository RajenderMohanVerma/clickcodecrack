// GET /api/courses — serves the ClickCodeCrack catalog (same data the UI uses).
const DATA = require('../js/data.js');
const { sendJson } = require('../lib/db');

module.exports = async (req, res) => {
  if (req.method !== 'GET') return sendJson(res, 405, { error: 'Method not allowed.' });
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600');
  return sendJson(res, 200, {
    brand: DATA.brand,
    tagline: DATA.tagline,
    categories: DATA.categories,
    courses: DATA.courses,
    count: DATA.courses.length
  });
};
