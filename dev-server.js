// Local development server only (not used on Vercel): serves static files + api/ handlers.
// Usage: npm run dev   (then open http://localhost:3000)
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.txt': 'text/plain',
  '.xml': 'application/xml', '.md': 'text/markdown'
};

const apiHandlers = {};
for (const f of fs.readdirSync(path.join(ROOT, 'api'))) {
  if (f.endsWith('.js')) apiHandlers['/api/' + f.slice(0, -3)] = require(path.join(ROOT, 'api', f));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (apiHandlers[url.pathname]) {
    try { await apiHandlers[url.pathname](req, res); }
    catch (e) {
      console.error(e);
      if (!res.headersSent) { res.statusCode = 500; res.end('{"error":"server error"}'); }
    }
    return;
  }
  let file = url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname);
  const full = path.join(ROOT, path.normalize(file));
  if (!full.startsWith(ROOT) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    // SPA-style fallback for unknown routes (but real 404 for asset-looking paths)
    if (path.extname(file)) { res.statusCode = 404; res.end('Not found'); return; }
    res.setHeader('Content-Type', MIME['.html']);
    fs.createReadStream(path.join(ROOT, 'index.html')).pipe(res);
    return;
  }
  res.setHeader('Content-Type', MIME[path.extname(full)] || 'application/octet-stream');
  if (file === '/sw.js') res.setHeader('Cache-Control', 'no-cache');
  fs.createReadStream(full).pipe(res);
});

server.listen(PORT, () => console.log(`ClickCodeCrack dev server: http://localhost:${PORT}`));
