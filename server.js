const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css' : 'text/css; charset=utf-8',
  '.js'  : 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg' : 'image/svg+xml',
  '.png' : 'image/png',
  '.jpg' : 'image/jpeg',
  '.ico' : 'image/x-icon',
  '.txt' : 'text/plain; charset=utf-8'
};

function send(res, code, type, body) {
  res.writeHead(code, {
    'Content-Type': type,
    'Cache-Control': code === 200 ? 'public, max-age=300' : 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(body);
}

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(req.url.split('?')[0]); }
  catch { urlPath = '/'; }

  if (urlPath === '/' || urlPath === '') urlPath = '/index.html';

  const file = path.join(ROOT, path.normalize(urlPath));
  if (!file.startsWith(ROOT)) return send(res, 403, TYPES['.txt'], 'Forbidden');

  fs.readFile(file, (err, data) => {
    if (err) {
      // Anything unknown falls back to the app itself.
      return fs.readFile(path.join(ROOT, 'index.html'), (e, html) =>
        e ? send(res, 404, TYPES['.txt'], 'Not found')
          : send(res, 200, TYPES['.html'], html));
    }
    send(res, 200, TYPES[path.extname(file)] || 'application/octet-stream', data);
  });
}).listen(PORT, '0.0.0.0', () => {
  console.log(`comp-model listening on ${PORT}`);
});
