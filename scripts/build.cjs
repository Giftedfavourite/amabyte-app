'use strict';
/* Production web build for one client (white-label): copies the static app into <out>/ and adds a PWA manifest + service worker.
   Usage: node scripts/build.cjs [--client=<slug>] [--out=<dir>]   (defaults: client amabyte, out dist) */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');

function arg(name, fallback) {
  const hit = process.argv.find(a => a.startsWith('--' + name + '='));
  return hit ? hit.slice(name.length + 3) : fallback;
}

const slug = arg('client', 'amabyte').toLowerCase();
if (!/^[a-z0-9-]+$/.test(slug)) {
  console.error(`Invalid client slug "${slug}". Use lowercase letters, digits and dashes.`);
  process.exit(1);
}
const CLIENT_FILE = path.join(ROOT, 'clients', slug + '.js');
if (!fs.existsSync(CLIENT_FILE)) {
  const known = fs.readdirSync(path.join(ROOT, 'clients')).filter(f => f.endsWith('.js')).map(f => f.replace(/\.js$/, ''));
  console.error(`Unknown client "${slug}". Available: ${known.join(', ')}`);
  process.exit(1);
}
const DIST = path.resolve(ROOT, arg('out', 'dist'));
const OUT_LABEL = path.relative(ROOT, DIST).split(path.sep).join('/') || '.';

const clientSrc = fs.readFileSync(CLIENT_FILE, 'utf8');
function clientField(key, fallback) {
  const m = clientSrc.match(new RegExp('^[ \\t]{1,6}' + key + ":\\s*'((?:[^'\\\\]|\\\\.)*)'", 'm'));
  return m ? m[1].replace(/\\'/g, "'") : fallback;
}
const NAME = clientField('name', slug);
const SUB = clientField('sub', 'Food Delivery');
const TAGLINE = clientField('tagline', '');
const escHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const COPY = ['index.html', 'admin.html', 'styles.css', 'js', 'assets'];

function walk(dir, base = dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, e.name);
    if (e.isDirectory()) walk(abs, base, out);
    else out.push(path.relative(base, abs).split(path.sep).join('/'));
  }
  return out;
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'clients'), { recursive: true });
for (const item of COPY) fs.cpSync(path.join(ROOT, item), path.join(DIST, item), { recursive: true });
fs.copyFileSync(CLIENT_FILE, path.join(DIST, 'clients', slug + '.js'));

const manifest = {
  id: './',
  name: `${NAME} — ${SUB}`,
  short_name: NAME,
  description: `${TAGLINE ? TAGLINE + '. ' : ''}Browse menus, order food and track delivery.`,
  start_url: './index.html?app=1',
  scope: './',
  display: 'standalone',
  orientation: 'portrait',
  background_color: '#03045E',
  theme_color: '#0077B6',
  icons: [
    { src: 'assets/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'assets/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'assets/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};
fs.writeFileSync(path.join(DIST, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
// Static-only: tells Vercel (Root Directory = this folder) to use the "Other" preset instead of wrapping anything as a function.
fs.writeFileSync(path.join(DIST, 'vercel.json'), JSON.stringify({ framework: null }, null, 2) + '\n');

const headTags = `<meta name="description" content="${escHtml(`${NAME} — ${SUB}: ${TAGLINE || 'browse, order and track food delivery.'}`)}">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="${escHtml(NAME)}">
<script>window.APP_DEFAULT = true;</script>
`;
const swRegister = `<script>
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
}
</script>
`;
let html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
html = html
  .replace(/window\.CLIENT_ID\s*=\s*'[^']*'/, `window.CLIENT_ID = '${slug}'`)
  .replace(/<title>[^<]*<\/title>/, `<title>${escHtml(`${NAME} — ${SUB} App`)}</title>`)
  .replace('</head>', headTags + '</head>')
  .replace('</body>', swRegister + '</body>');
if (!html.includes(`window.CLIENT_ID = '${slug}'`)) {
  console.error('index.html is missing the window.CLIENT_ID marker; cannot select the client.');
  process.exit(1);
}
fs.writeFileSync(path.join(DIST, 'index.html'), html);

/* admin dashboard: same white-label client, rewritten title + favicon */
const adminPath = path.join(DIST, 'admin.html');
let adminHtml = fs.readFileSync(adminPath, 'utf8');
adminHtml = adminHtml
  .replace(/window\.CLIENT_ID\s*=\s*'[^']*'/, `window.CLIENT_ID = '${slug}'`)
  .replace(/<title>[^<]*<\/title>/, `<title>Admin — ${escHtml(NAME)}</title>`);
if (!adminHtml.includes(`window.CLIENT_ID = '${slug}'`)) {
  console.error('admin.html is missing the window.CLIENT_ID marker; cannot select the client.');
  process.exit(1);
}
fs.writeFileSync(adminPath, adminHtml);

const files = walk(DIST).filter(f => f !== 'sw.js').sort();
const hash = crypto.createHash('sha1');
for (const f of files) {
  hash.update(f);
  hash.update(fs.readFileSync(path.join(DIST, f)));
}
const VERSION = 'v' + hash.digest('hex').slice(0, 10);
const precache = ['./', ...files.map(f => './' + encodeURI(f))];

const sw = `'use strict';
const VERSION = '${VERSION}';
const CACHE = '${slug}-' + VERSION;
const PRECACHE = ${JSON.stringify(precache, null, 2)};

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
    })
  );
});
`;
fs.writeFileSync(path.join(DIST, 'sw.js'), sw);

let bytes = 0;
for (const f of walk(DIST)) bytes += fs.statSync(path.join(DIST, f)).size;
console.log(`Built ${OUT_LABEL}/ for client "${slug}" (${NAME} — ${SUB}) — ${walk(DIST).length} files, ${(bytes / 1024 / 1024).toFixed(2)} MB, cache ${VERSION}`);
