'use strict';
const VERSION = 'v85ea1d639b';
const CACHE = 'glorious-kitchen-' + VERSION;
const PRECACHE = [
  "./",
  "./admin.html",
  "./assets/assorted_jollof.jpg",
  "./assets/asun_jollof.jpg",
  "./assets/avatar.jpg",
  "./assets/basmati_fried_rice.jpg",
  "./assets/boiled_eggs.jpg",
  "./assets/chapman.jpg",
  "./assets/chicken_chest.jpg",
  "./assets/chicken_lap.jpg",
  "./assets/egusi.jpg",
  "./assets/fish.jpg",
  "./assets/fish_jollof.jpg",
  "./assets/fonts/baloo2-latin.woff2",
  "./assets/fonts/quicksand-latin.woff2",
  "./assets/fried_rice.jpg",
  "./assets/fried_rice_beef.jpg",
  "./assets/goat_meat.jpg",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/favicon-64.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/jollof.jpg",
  "./assets/jollof_beef.jpg",
  "./assets/logo-full.png",
  "./assets/logo-mark.png",
  "./assets/map_delivery.jpg",
  "./assets/map_track.jpg",
  "./assets/native_rice_beans.jpg",
  "./assets/noodles.jpg",
  "./assets/onboard1.jpg",
  "./assets/onboard2.jpg",
  "./assets/onboard3.jpg",
  "./assets/peppered_beef.jpg",
  "./assets/plantain.jpg",
  "./assets/potato_delight.jpg",
  "./assets/rider.jpg",
  "./assets/salad.jpg",
  "./assets/semo.jpg",
  "./assets/semo_beef.jpg",
  "./assets/shawarma.jpg",
  "./assets/spaghetti.jpg",
  "./assets/support.jpg",
  "./assets/suya.jpg",
  "./assets/tail_fish.jpg",
  "./assets/turkey.jpg",
  "./assets/white_rice_beans.jpg",
  "./assets/wings.jpg",
  "./assets/zobo.jpg",
  "./clients/glorious-kitchen.js",
  "./index.html",
  "./js/app.js",
  "./js/cloud.js",
  "./js/core.js",
  "./js/receipt.js",
  "./js/views-auth.js",
  "./js/views-menu.js",
  "./js/views-orders.js",
  "./js/views-profile.js",
  "./manifest.webmanifest",
  "./styles.css",
  "./vercel.json"
];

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
