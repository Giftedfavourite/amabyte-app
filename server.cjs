'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = __dirname;
const USE_DIST = process.argv.includes('--dist') || process.env.SERVE === 'dist';
const DIR_ARG = (process.argv.find(a => a.startsWith('--dir=')) || '').slice(6) || process.env.DIST_DIR || '';
const BASE = DIR_ARG ? path.resolve(ROOT, DIR_ARG) : USE_DIST ? path.join(ROOT, 'dist') : ROOT;
const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || '127.0.0.1';
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};
const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.svg', '.webmanifest']);
const gzipCache = new Map();

if (!fs.existsSync(path.join(BASE, 'index.html'))) {
  console.error(`No index.html in ${BASE}${USE_DIST ? ' — run "npm run build" first.' : ''}`);
  process.exit(1);
}

function cacheControl(ext, name) {
  if (name === 'sw.js' || ext === '.html' || ext === '.css' || ext === '.js' || ext === '.webmanifest') return 'no-cache';
  return 'public, max-age=3600';
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    res.end();
    return;
  }
  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }
  if (urlPath.endsWith('/')) urlPath += 'index.html';
  const filePath = path.join(BASE, path.normalize(urlPath));
  const rel = path.relative(BASE, filePath);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  fs.stat(filePath, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const headers = {
      'Content-Type': TYPES[ext] || 'application/octet-stream',
      'Cache-Control': cacheControl(ext, path.basename(filePath)),
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
    };
    if (COMPRESSIBLE.has(ext) && (req.headers['accept-encoding'] || '').includes('gzip')) {
      const key = `${filePath}|${st.mtimeMs}|${st.size}`;
      let buf = gzipCache.get(key);
      if (!buf) {
        buf = zlib.gzipSync(fs.readFileSync(filePath), { level: 9 });
        gzipCache.set(key, buf);
      }
      headers['Content-Encoding'] = 'gzip';
      headers['Content-Length'] = buf.length;
      headers['Vary'] = 'Accept-Encoding';
      res.writeHead(200, headers);
      res.end(req.method === 'HEAD' ? undefined : buf);
      return;
    }
    headers['Content-Length'] = st.size;
    res.writeHead(200, headers);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`AmaByte (${BASE === ROOT ? 'source' : path.relative(ROOT, BASE) || BASE}) running at http://${HOST}:${PORT}`);
});
