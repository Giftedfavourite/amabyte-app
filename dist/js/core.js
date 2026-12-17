'use strict';
/* ================= AmaByte · core: icons, data, state, helpers ================= */

const SHAPES = {
  back:'<path d="M15 5l-7 7 7 7"/>',
  chev:'<path d="M9 5l7 7-7 7"/>',
  chevD:'<path d="M6 9l6 6 6-6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5L16.7 16.7"/>',
  filter:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  sliders:'<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>',
  home:'<path d="M3 11l9-8 9 8"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
  truck:'<path d="M2 6h11v10H2z"/><path d="M13 9h4.5l3.5 3.5V16h-8"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  heart:'<path d="M12 20s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.3 11C19.5 15.4 12 20 12 20z"/>',
  bag:'<path d="M5 8h14l1 12H4L5 8z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
  headset:'<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4.5" height="6.5" rx="2"/><rect x="16.5" y="13" width="4.5" height="6.5" rx="2"/><path d="M19 19.5v.5a2 2 0 0 1-2 2h-4"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2z"/><path d="M10 21h4"/>',
  star:'<path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  check:'<path d="M4.5 12.5l5 5 10-11"/>',
  pin:'<path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  doc:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/>',
  lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
  card:'<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19"/><path d="M6.5 15h4"/>',
  chat:'<path d="M4 5h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 17H10l-5 4v-4H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 5z"/><path d="M8 10h8M8 13h5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  send:'<path d="M21 3L3 10.5l7 3 3 7L21 3z"/><path d="M10 13.5L21 3"/>',
  logout:'<path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5"/><path d="M15 8l4 4-4 4M19 12H9"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M12 8v13"/><path d="M12 8a3 3 0 1 0-3-3c0 2 3 3 3 3zM12 8a3 3 0 1 1 3-3c0 2-3 3-3 3z"/>',
  wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18"/><circle cx="17" cy="15" r="1.2"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="M3 3l18 18"/><path d="M10.6 5.2A9.8 9.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.9M6.5 6.8A16.6 16.6 0 0 0 2 12s3.6 7 10 7c1.6 0 3-.4 4.3-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  cam:'<path d="M4 8h3l1.5-2.5h7L17 8h3a1 2 0 0 1 1 1.8V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="14" r="3.5"/>',
  edit:'<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M14.5 7.5l3 3"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9.2a3 3 0 0 1 5.8 1c0 2-3 2.6-3 4.3"/><path d="M12 17.4v.2"/>',
  order:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  fire:'<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.4 2.2-4.6C10.4 7.2 12 5.5 12 3z"/>',
  receipt:'<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21V3z"/><path d="M9 8h6M9 12h6"/>',
  arrowR:'<path d="M5 12h14M13 6l6 6-6 6"/>',
};

function ic(name, cls = '') {
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${SHAPES[name] || ''}</svg>`;
}

const CAT_IC = {
  rice: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16h22a11 11 0 0 1-22 0z"/><path d="M10 26h12"/><path d="M11 11c1.2-1.6 2.4-1.6 3.6 0s2.4 1.6 3.6 0 2.4-1.6 3.6 0"/><path d="M15 6.8c1-1.3 2-1.3 3 0"/><circle cx="11.5" cy="14.2" r=".6" fill="currentColor"/><circle cx="16" cy="13.4" r=".6" fill="currentColor"/><circle cx="20" cy="14.3" r=".6" fill="currentColor"/></svg>`,
  skewer: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26L26 6"/><rect x="8.5" y="14.5" width="6.5" height="5" rx="1.8" transform="rotate(-45 12 17)"/><rect x="15" y="9" width="6.5" height="5" rx="1.8" transform="rotate(-45 18 11.5)"/><circle cx="22.5" cy="9.5" r="2.4"/></svg>`,
  pasta: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15h22a11 11 0 0 1-22 0z"/><path d="M10 26h12"/><path d="M9 11c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0"/><path d="M12 6.5c1-1.3 2-1.3 3 0s2 1.3 3 0"/></svg>`,
  soup: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15h22a11 11 0 0 1-22 0z"/><path d="M10 27h12"/><path d="M12 11.5c-1.4-1.8 1.4-3 0-4.8"/><path d="M17 11.5c-1.4-1.8 1.4-3 0-4.8"/><path d="M22 11.5c-1.4-1.8 1.4-3 0-4.8"/></svg>`,
  drink: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 10h14l-1.6 16H9.6L8 10z"/><path d="M7 10h16"/><path d="M16 10l3.5-6"/><path d="M19 14.5c2 0 3-1 3-2.5"/></svg>`,
  meal: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21h24"/><path d="M6.5 21a9.5 9.5 0 0 1 19 0"/><path d="M16 11.5V9.5"/><circle cx="16" cy="8" r="1.5"/><path d="M10 25.5h12"/></svg>`,
  protein: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 19.5L6.5 25.5"/><circle cx="5.5" cy="26.5" r="1.6"/><path d="M12.5 19.5c-2.4-2.4-2.4-6.6.3-9.3 2.9-2.9 7.6-2.9 10.5 0l1.5 1.5c2.9 2.9 2.9 7.6 0 10.5-2.7 2.7-6.9 2.7-9.3.3z"/><path d="M15 17.5c1.5-2.5 4-4 7-4"/></svg>`,
  salad: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16h22a11 11 0 0 1-22 0z"/><path d="M11 27h10"/><path d="M10 16c0-4 2.5-7 6-8 0 3.5-1 6-3.5 8"/><path d="M16 16c1-3.5 4-5.5 7.5-5.5 0 3-1.5 5.5-4.5 5.5"/><path d="M16 16c-1.5-2-1.5-4.5 0-6.5 1.5 2 1.5 4.5 0 6.5"/></svg>`,
};

function logoMark() {
  if (CLIENT.logo) return `<img src="${CLIENT.logo}" alt="" aria-hidden="true" draggable="false">`;
  const initials = CLIENT.logoText || String(CLIENT.name || '').split(/\s+/).filter(Boolean).slice(0, 3).map(w => w[0]).join('').toUpperCase();
  return `<svg class="logo-mono" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#0077B6"/><circle cx="50" cy="50" r="43" fill="none" stroke="#90E0EF" stroke-width="2.4" stroke-dasharray="3 6" stroke-linecap="round" opacity=".85"/><text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="'Baloo 2', system-ui, sans-serif" font-weight="800" font-size="${initials.length > 2 ? 34 : 42}" fill="#ffffff">${esc(initials)}</text></svg>`;
}

const SB_ICONS = `<svg viewBox="0 0 18 12"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="4.5" y="5" width="3" height="7" rx="1"/><rect x="9" y="2.5" width="3" height="9.5" rx="1"/><rect x="13.5" y="0" width="3" height="12" rx="1" opacity=".35"/></svg><svg viewBox="0 0 16 12"><path d="M8 10.6l-2-2.1a3 3 0 0 1 4 0l-2 2.1z"/><path d="M8 6.3c-1.5 0-2.9.6-4 1.6L2.7 6.6A7.8 7.8 0 0 1 8 4.4c2 0 3.8.8 5.3 2.2L12 7.9a5.8 5.8 0 0 0-4-1.6z"/><path d="M8 2.2c-2.8 0-5.3 1.1-7.2 2.9L0 3.7A11 11 0 0 1 8 .3c3.1 0 5.9 1.3 8 3.4l-.8 1.4A9.2 9.2 0 0 0 8 2.2z"/></svg><svg viewBox="0 0 25 12"><rect x="0.5" y="0.5" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/><rect x="2.3" y="2.3" width="15" height="7.4" rx="1.8"/><path d="M23.2 4.2v3.6c.9-.3 1.4-.9 1.4-1.8s-.5-1.5-1.4-1.8z" opacity=".5"/></svg>`;

function clockText() {
  const d = new Date();
  return `${d.getHours() % 12 || 12}:${pad2(d.getMinutes())}`;
}

function statusbar(light = false) {
  return `<div class="statusbar${light ? ' light' : ''}"><span>${clockText()}</span><span class="sb-icons">${SB_ICONS}</span></div>`;
}

const FP_SVG = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
  <path d="M50 88c-14-8-22-22-22-38 0-12 10-22 22-22s22 10 22 22c0 8-1 14-3 20"/>
  <path d="M50 76c-9-6-14-15-14-26 0-8 6-14 14-14s14 6 14 14c0 10-2 19-7 27"/>
  <path d="M50 64c-4-4-6-9-6-14 0-4 2-6 6-6s6 2 6 6c0 8-2 15-6 22"/>
  <path d="M36 82c-8-8-13-19-13-32 0-15 12-27 27-27s27 12 27 27c0 14-3 26-9 36"/>
  <path d="M44 90c-6-5-11-11-15-18"/>
  <path d="M64 84c4-7 6-14 8-22"/>
</svg>`;

/* ---------------- helpers ---------------- */
const PLATFORM = { name: 'AmaByte', version: '1.0.0', tagline: 'Where hunger meets speed' };
const asset = n => `assets/${n}.jpg`;
const money = n => '₦' + String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const digits = s => String(s || '').replace(/[^\d]/g, '');
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clone = o => JSON.parse(JSON.stringify(o));
const pad2 = n => String(n).padStart(2, '0');
const starsHTML = r => { const f = Math.max(0, Math.min(5, Math.round(r))); return '★'.repeat(f) + `<span class="off">${'★'.repeat(5 - f)}</span>`; };
const nowTime = () => { const d = new Date(); return `${d.getHours() % 12 || 12}:${pad2(d.getMinutes())}`; };

function hdr(title, opts = {}) {
  const { back = true, act = '', cls = '', extra = '' } = opts;
  const row = title == null ? '' : `<div class="hdr-row">${back ? `<button class="hdr-back" data-act="back" aria-label="Back">${ic('back')}</button>` : ''}<div class="hdr-title">${title}</div>${act}</div>`;
  return `<div class="hdr ${cls}">${statusbar()}${extra}${row}</div>`;
}

function fInput(label, icon, bind, val, type = 'text') {
  return `<div><div class="fld-label">${label}</div><div class="field">${ic(icon)}<input data-bind="${bind}" type="${type}" placeholder="${label}" value="${esc(val)}"></div></div>`;
}

/* ---------------- client (white-label) config ---------------- */
const RAW_CLIENT = window.CLIENT || {};
const CLIENT = Object.assign({
  id: 'client', name: 'Restaurant', sub: 'Food Delivery', tagline: PLATFORM.tagline,
  delivery: {}, contact: {}, promos: {}, grid: {}, home: {}, demo: {}, categories: [], dishes: {}, support: {}, courier: {},
}, RAW_CLIENT);
CLIENT.delivery = Object.assign({ fee: 1000, freeFrom: 10000, vatRate: 0.075 }, RAW_CLIENT.delivery || {});
CLIENT.contact = RAW_CLIENT.contact || {};
CLIENT.promos = RAW_CLIENT.promos || {};
CLIENT.grid = RAW_CLIENT.grid || {};
CLIENT.home = RAW_CLIENT.home || {};
CLIENT.demo = RAW_CLIENT.demo || {};
CLIENT.support = Object.assign({ name: CLIENT.name + ' Support', photo: 'support' }, RAW_CLIENT.support || {});
CLIENT.courier = Object.assign({ name: 'Tunde Bakare', photo: 'rider' }, RAW_CLIENT.courier || {});

const DELIVERY_FEE = Number(CLIENT.delivery.fee) || 0;
const FREE_DELIVERY_FROM = Number(CLIENT.delivery.freeFrom) || 0;
const VAT_RATE = Number(CLIENT.delivery.vatRate) || 0;
const VAT_LABEL = 'VAT (' + (Math.round(VAT_RATE * 1000) / 10) + '%)';
const deliveryFee = sub => (sub > 0 && sub < FREE_DELIVERY_FROM ? DELIVERY_FEE : 0);

/* ---------------- dishes (built from CLIENT) ---------------- */
const DETAIL_SLOTS = [44, 46, 48, 50, 52, 54];
const DISHES = {};
(function initDishes() {
  const src = CLIENT.dishes || {};
  Object.keys(src).forEach(k => {
    const raw = src[k] || {};
    const d = Object.assign({}, raw);
    d.id = k;
    d.name = d.name || k;
    d.price = Number(d.price) || 0;
    d.rating = d.rating || 4.7;
    d.kcal = d.kcal || 380;
    d.img = d.img || 'jollof';
    d.listImg = d.listImg || d.img;
    d.optTitle = d.optTitle || 'Add-on ingredients';
    d.options = (d.options && d.options.length) ? d.options : [['Regular', 0]];
    d.short = d.short || d.desc || '';
    d.desc = d.desc || '';
    d.explicitDetail = d.detail != null;
    DISHES[k] = d;
  });
})();
const DISH_IDS = Object.keys(DISHES);
const flat = DISH_IDS.map(k => DISHES[k]);
flat.forEach((d, k) => { if (!d.explicitDetail) d.detail = DETAIL_SLOTS[k % DETAIL_SLOTS.length]; });

const CATS = (CLIENT.categories || []).filter(c => c && c.dishes && c.dishes.length).map((c, i) => ({
  name: c.name || ('Menu ' + (i + 1)),
  icon: CAT_IC[c.icon] ? c.icon : 'meal',
  dishes: c.dishes.filter(id => DISHES[id]),
}));
if (!CATS.length) {
  CATS.push({ name: 'Menu', icon: 'meal', dishes: DISH_IDS.slice() });
} else {
  const placed = CATS.reduce((a, c) => a.concat(c.dishes), []);
  DISH_IDS.forEach(id => { if (!placed.includes(id)) CATS[CATS.length - 1].dishes.push(id); });
}

const PRICE_MIN = flat.length ? Math.floor(Math.min(...flat.map(d => d.price)) / 100) * 100 : 500;
const PRICE_MAX = flat.length ? Math.ceil(Math.max(...flat.map(d => d.price)) / 100) * 100 : 4000;
const round100 = n => Math.round(n / 100) * 100;
const priceAt = f => round100(PRICE_MIN + (PRICE_MAX - PRICE_MIN) * f);
const anyDish = i => DISH_IDS[((i % DISH_IDS.length) + DISH_IDS.length) % DISH_IDS.length];

function dishCard(id) {
  const d = DISHES[id];
  return d ? { dish: id, img: d.img, name: d.name, desc: d.short, price: d.price, rating: d.rating } : null;
}
const gridList = (ids, n) => (ids && ids.length ? ids : DISH_IDS.slice(0, n)).map(dishCard).filter(Boolean);
const GRID_BEST = gridList(CLIENT.grid.best, 6);
const GRID_REC = gridList(CLIENT.grid.rec, 4);
const GRID_FAV = gridList(CLIENT.grid.fav && CLIENT.grid.fav.length ? CLIENT.grid.fav : (CLIENT.demo.favs && CLIENT.demo.favs.length ? CLIENT.demo.favs : DISH_IDS.slice(0, 6)), 6);

const homeCard = id => { const d = DISHES[id]; return d ? { img: d.img, name: d.name, price: d.price, dish: id } : null; };
const HOME_CARDS = gridListIds(CLIENT.home.cards, 4).map(homeCard).filter(Boolean);
const HOME_REC = gridListIds(CLIENT.home.rec, 4).map(homeCard).filter(Boolean);
function gridListIds(ids, n) { return ids && ids.length ? ids.filter(id => DISHES[id]) : DISH_IDS.slice(0, n); }

const HERO = DISHES[CLIENT.grid.hero] ? CLIENT.grid.hero : (DISH_IDS[0] || '');
const REVIEW_DISH = DISHES[CLIENT.reviewDish] ? CLIENT.reviewDish : ((GRID_BEST[0] && GRID_BEST[0].dish) || DISH_IDS[0]);
const DEMO_FAVS = (CLIENT.demo.favs && CLIENT.demo.favs.length ? CLIENT.demo.favs : DISH_IDS.slice(0, 4)).filter(id => DISHES[id]);
const DEMO_CART = (CLIENT.demo.cart && CLIENT.demo.cart.length ? CLIENT.demo.cart : DISH_IDS.slice(0, 1)).filter(id => DISHES[id]).map(id => ({ id, qty: 1, opt: '' }));

/* ---------------- orders & static content (derived from the menu) ---------------- */
function orderRow(id, date, note, status, qty) {
  const d = DISHES[id] || flat[0];
  return { dish: d.id, name: d.name, price: d.price, qty: qty || 1, img: d.img, date, note, status };
}
const ACTIVE_INIT = [orderRow(anyDish(1), '24 Nov, 12:45 pm', 'Order in progress', 'progress')];
const ACTIVE_EXTRA = [
  orderRow(anyDish(4), '24 Nov, 11:20 am', 'Preparing your food', 'progress'),
  orderRow(anyDish(10), '23 Nov, 7:40 pm', 'On the way', 'progress'),
  orderRow(anyDish(14), '23 Nov, 6:05 pm', 'Order in progress', 'progress'),
];
const ORDERS_COMPLETED = [
  orderRow(anyDish(0), '20 Nov, 8:10 pm', 'Order completed', 'completed'),
  orderRow(anyDish(9), '19 Nov, 1:25 pm', 'Order completed', 'completed'),
  orderRow(anyDish(13), '18 Nov, 9:05 am', 'Order completed', 'completed', 2),
  orderRow(anyDish(3), '17 Nov, 4:30 pm', 'Order completed', 'completed'),
];
const ORDERS_CANCELLED = [
  orderRow(anyDish(12), '16 Nov, 7:15 pm', 'Order cancelled', 'cancelled'),
  orderRow(anyDish(8), '15 Nov, 3:50 pm', 'Order cancelled', 'cancelled'),
];
const HISTORY = [
  { no: '0094702', date: '24 Nov, 2026', items: [{ dish: anyDish(1), qty: 1, price: (DISHES[anyDish(1)] || {}).price || 0 }, { dish: anyDish(13), qty: 1, price: (DISHES[anyDish(13)] || {}).price || 0 }], status: 'Done' },
  { no: '0091862', date: '21 Nov, 2026', items: [{ dish: anyDish(4), qty: 1, price: (DISHES[anyDish(4)] || {}).price || 0 }, { dish: anyDish(14), qty: 1, price: (DISHES[anyDish(14)] || {}).price || 0 }], status: 'Done' },
  { no: '0088190', date: '17 Nov, 2026', items: [{ dish: anyDish(10), qty: 2, price: (DISHES[anyDish(10)] || {}).price || 0 }, { dish: anyDish(9), qty: 1, price: (DISHES[anyDish(9)] || {}).price || 0 }], status: 'Done' },
];

const ADDR_INIT = [
  { label: 'My home', tag: 'Default', line: '14 Adeola Odeku Street, Victoria Island, Lagos' },
  { label: 'My Office', tag: '', line: '25 Awolowo Road, Ikoyi, Lagos' },
  { label: "Parent's House", tag: '', line: '12 Oba Akinbiyi Street, Mokola, Ibadan, Oyo State' },
];

const DEFAULT_PAY_METHODS = [
  { key: 'visa', cls: 'visa', logo: 'VISA', name: 'Visa', sub: '•••• •••• •••• 4242', extra: 'Expires 08/29' },
  { key: 'opay', cls: 'opay', logo: 'OPay', name: 'OPay Wallet', sub: '+234 803 123 4567', extra: 'Instant checkout' },
  { key: 'paystack', cls: 'paystack', logo: 'Paystack', name: 'Paystack', sub: 'chinedu.okafor@example.com', extra: 'Secure bank & card payments' },
  { key: 'transfer', cls: 'transfer', logo: 'Bank', name: 'Bank Transfer', sub: 'GTBank •••• 0123', extra: 'Pay from your bank app' },
];
const PAY_METHODS = (Array.isArray(CLIENT.paymentMethods) && CLIENT.paymentMethods.length ? CLIENT.paymentMethods : DEFAULT_PAY_METHODS)
  .filter(pm => pm && pm.name && pm.name.trim())
  .map(pm => Object.assign({ key: 'pay', cls: 'transfer', logo: 'Pay', name: '', sub: '', extra: '' }, pm));

const CANCEL_REASONS = [
  'I ordered the wrong item',
  'I found a better price elsewhere',
  'The delivery time is too long',
  'I changed my mind',
  'Other — my reason is different',
];

const NOTIF_ROWS = [
  ['general', 'General Notification', 'Order updates and delivery alerts'],
  ['sound', 'Sound', 'Play a sound for new notifications'],
  ['call', 'Sound Call', 'Ring for incoming courier calls'],
  ['vibrate', 'Vibrate', 'Vibrate on new notifications'],
  ['offers', 'Special Offers', 'Deals and seasonal discounts'],
  ['payments', 'Payments', 'Payment confirmations and refunds'],
  ['promo', 'Promo and Discount', 'Personalised promo codes'],
  ['cashback', 'Cashback', 'Cashback credited to your wallet'],
];

const FAQS = {
  General: [
    ['How do I place an order?', 'Browse the menu, add your favourite dishes to the cart and tap Checkout. Confirm your address and payment method, then place your order.'],
    ['What are the delivery hours?', 'We deliver every day from 9:00 AM to 11:30 PM. Orders placed after 11:00 PM may arrive the next morning.'],
    ['Can I schedule an order in advance?', 'Yes. On the Confirm Order screen choose a delivery time that suits you and we will prepare your food to arrive right on schedule.'],
    ['How much is the delivery fee?', FREE_DELIVERY_FROM > 0
      ? `Delivery is a flat ${money(DELIVERY_FEE)} for orders under ${money(FREE_DELIVERY_FROM)}. Orders of ${money(FREE_DELIVERY_FROM)} and above qualify for free delivery.`
      : 'Delivery is free on all orders.'],
  ],
  Account: [
    ['How do I create an account?', 'Tap Sign Up on the welcome screen, fill in your details and set a password. It takes less than a minute.'],
    ['I forgot my password. What should I do?', 'Open Password Setting from the menu, or tap Forgot Password on the login screen to reset it.'],
    ['How do I update my delivery address?', 'Go to Delivery Address in the menu, tap Add New Address and select it as your default.'],
  ],
  Services: [
    ['Which payment methods do you accept?', 'We accept Visa, Mastercard, Verve, OPay, Paystack and bank transfer. You can also add a new card at checkout.'],
    ['Can I track my order in real time?', 'Yes. Once your order is confirmed open Live Tracking to follow your courier on the map.'],
    ['How do I cancel an order?', 'Open My Orders, choose the active order and tap Cancel Order. Cancellation is free while the kitchen has not started cooking.'],
  ],
};

const NOTIFICATIONS = [
  { ic: 'truck', title: 'Order on the way', text: 'Your order #0094702 is 10 minutes away from your door.', time: '2 min ago' },
  { ic: 'gift', title: '30% OFF just for you', text: `Use code ${CLIENT.promoCode || 'SAVE30'} at checkout and save on your next order.`, time: '1 hour ago' },
  { ic: 'fire', title: 'New on the menu', text: CLIENT.newDishText || `${(DISHES[HERO] || flat[0] || {}).name || 'A new dish'} is now on the menu — ready to order!`, time: '3 hours ago' },
  { ic: 'check', title: 'Order delivered', text: 'Your order #0091862 was delivered. Enjoy your meal!', time: 'Yesterday' },
];

const CONTACT_ROWS = [];
(function initContactRows() {
  const c = CLIENT.contact || {};
  if (c.phone) CONTACT_ROWS.push({ ic: 'phone', tint: 'blue', title: 'Customer Service', sub: `${c.phone} · 24/7 support`, msg: `Calling ${c.phone}…`, href: `tel:${String(c.phone).replace(/[^\d+]/g, '')}` });
  if (c.website) CONTACT_ROWS.push({ ic: 'globe', tint: 'blue', title: 'Website', sub: c.website, msg: `Opening ${c.website}…`, href: /^https?:\/\//.test(c.website) ? c.website : `https://${c.website}` });
  if (c.whatsapp) CONTACT_ROWS.push({ ic: 'chat', tint: 'green', title: 'WhatsApp', sub: c.whatsapp, msg: 'Opening WhatsApp chat…', href: `https://wa.me/${digits(c.whatsapp)}` });
  if (c.facebook) CONTACT_ROWS.push({ ic: 'users', tint: 'purple', title: 'Facebook', sub: c.facebook, msg: 'Opening Facebook page…', href: /^https?:\/\//.test(c.facebook) ? c.facebook : `https://${c.facebook}` });
  if (c.instagram) {
    const handle = String(c.instagram).replace(/^@/, '');
    CONTACT_ROWS.push({ ic: 'cam', tint: 'purple', title: 'Instagram', sub: c.instagram, msg: 'Opening Instagram profile…', href: `https://instagram.com/${handle}` });
  }
})();

const FILTER_PRESETS = [
  { cat: CATS.length > 3 ? 3 : CATS.length - 1, stars: 4, pill: 1, price: priceAt(0.6) },
  { cat: 0, stars: 5, pill: 2, price: priceAt(0.85) },
  { cat: CATS.length - 1, stars: 3, pill: 4, price: priceAt(0.25) },
  { cat: CATS.length > 1 ? 1 : 0, stars: 4, pill: 3, price: priceAt(0.75) },
];
const defaultFilter = () => ({ cat: null, stars: 4, pill: 0, price: priceAt(0.65) });

/* ---------------- state ---------------- */
/* BACKEND_ON = a real Supabase backend is configured for this client (window.BACKEND).
   When false the app runs in its original offline demo mode (sample data, no network). */
const BACKEND_ON = !!(window.Cloud && window.Cloud.configured());

function freshState() {
  const qty = {};
  if (DISH_IDS.length) qty[DISH_IDS[0]] = 2;
  return {
    screen: 0, params: {}, history: [], dir: 'fade',
    user: BACKEND_ON
      ? { name: '', email: '', phone: '', dob: '' }
      : { name: 'Chinedu Okafor', email: 'chinedu.okafor@example.com', phone: '+234 803 123 4567', dob: '12 / 05 / 1996' },
    form: {},
    ui: { showPw: false, remember: true, cancelReason: 0, rating: 5, deliveryRating: 0, helpPill: 'General', faqOpen: 'General-0', hcPill: 'General', hcOpen: 'General-1' },
    cart: BACKEND_ON ? [] : clone(DEMO_CART),
    ordersActive: clone(ACTIVE_INIT),
    cancelledExtra: [],
    orders: null,          // real orders from the backend (null = not loaded yet)
    ordersError: '',
    ordersLoading: null,
    isAdmin: false,
    busy: null,
    cancelOrderId: null,
    returnTo: null,
    pwReset: false,
    lastOrder: null,
    addresses: clone(ADDR_INIT),
    address: 0,
    payMethod: 0,
    card: null,
    toggles: { general: true, sound: true, call: false, vibrate: true, offers: false, payments: true, promo: true, cashback: false },
    favs: clone(DEMO_FAVS),
    dishQty: qty,
    dishOpt: {},
    filter: defaultFilter(),
    modal: null,
    chat: [
      { me: false, text: `Hi${BACKEND_ON ? '' : ' Chinedu'}! I'm ${CLIENT.support.name} from ${CLIENT.name} support. How can I help you today?`, time: nowTime() },
      { me: true, text: 'Where is my order?', time: nowTime() },
      { me: false, text: 'Your order is being prepared and will be delivered in about 25 minutes.', time: nowTime() },
    ],
  };
}
let state = freshState();

/* ---------------- shared small components ---------------- */
function bnav(active) {
  const n = state.cart.reduce((s, it) => s + it.qty, 0);
  const item = (key, icon, extra = '') => `<button class="${active === key ? 'on' : ''}" data-act="nav" data-to="${key}" aria-label="${key}">${ic(icon)}${extra}</button>`;
  return `<nav class="bnav">${item('home', 'home')}${item('orders', 'truck')}${item('fav', 'heart')}${item('cart', 'bag', n ? `<span class="ncount">${n}</span>` : '')}${item('help', 'headset')}</nav>`;
}

function cartTotals() {
  const sub = state.cart.reduce((s, it) => s + cartUnit(it) * it.qty, 0);
  const tax = Math.round(sub * VAT_RATE);
  const del = deliveryFee(sub);
  return { sub, tax, del, total: sub + tax + del };
}
function orderTotal(items) {
  const sub = items.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = Math.round(sub * VAT_RATE);
  const del = deliveryFee(sub);
  return { sub, tax, del, total: sub + tax + del };
}
function totalsRowsHTML(t) {
  return `<div class="tot-row"><span>Subtotal</span><b>${money(t.sub)}</b></div><div class="tot-row"><span>${VAT_LABEL}</span><b>${money(t.tax)}</b></div><div class="tot-row"><span>Delivery</span><b>${money(t.del)}</b></div><div class="tot-row total"><span>Total</span><b>${money(t.total)}</b></div>`;
}

function addToCart(id, qty = 1, opt = '', optPrice = 0) {
  const d = DISHES[id];
  if (!d) return;
  const unit = d.price + optPrice;
  const key = `${id}|${opt}`;
  const found = state.cart.find(it => `${it.id}|${it.opt || ''}` === key);
  if (found) found.qty += qty;
  else state.cart.push({ id, qty, opt, optPrice, unit });
}
function cartUnit(it) {
  const d = DISHES[it.id];
  return (it.unit != null ? it.unit : (d ? d.price : 0));
}

/* puts every dish of a stored backend order back into the cart (only dishes still on the menu) */
function addOrderToCart(raw) {
  if (!raw || !Array.isArray(raw.items)) return false;
  let added = 0;
  raw.items.forEach(it => {
    const d = DISHES[it.id];
    if (!d) return;
    const opt = it.opt || '';
    const idx = d.options.findIndex(o => String(o[0]) === opt);
    const optPrice = idx >= 0 ? (Number(d.options[idx][1]) || 0) : Math.max(0, (Number(it.unit) || d.price) - d.price);
    addToCart(it.id, Math.max(1, Number(it.qty) || 1), opt, optPrice);
    added++;
  });
  return added > 0;
}

/* ---------------- backend order helpers ---------------- */
const ORDER_STATUS_TEXT = {
  new: 'Order received · Waiting for confirmation',
  preparing: 'Preparing your food',
  on_the_way: 'On the way',
  delivered: 'Order completed',
  cancelled: 'Order cancelled',
};
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function fmtDateTime(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const h = d.getHours();
  return `${d.getDate()} ${MONTHS[d.getMonth()]}, ${h % 12 || 12}:${pad2(d.getMinutes())} ${h >= 12 ? 'pm' : 'am'}`;
}
function fmtDate(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return `${d.getDate()} ${MONTHS[d.getMonth()]}, ${d.getFullYear()}`;
}
function orderTitle(o) {
  const items = (o && o.items) || [];
  if (!items.length) return 'Order';
  return items.length > 1 ? `${items[0].name} + ${items.length - 1} more` : items[0].name;
}
function orderToCard(o) {
  const items = o.items || [];
  const qty = items.reduce((s, it) => s + (Number(it.qty) || 0), 0);
  const first = items[0] || {};
  const d = DISHES[first.id];
  return {
    id: o.id, code: o.code || '', dish: first.id || '', name: orderTitle(o),
    price: Number(o.total) || 0, qty: qty || 1,
    img: (d && d.img) || first.img || 'jollof',
    date: fmtDateTime(o.created_at), status: o.status,
    note: ORDER_STATUS_TEXT[o.status] || o.status || '',
    raw: o,
  };
}
function orderToHistory(o) {
  return {
    no: o.code || '',
    date: fmtDate(o.created_at),
    status: o.status === 'cancelled' ? 'Cancelled' : 'Delivered',
    payment: o.payment_method || '',
    items: (o.items || []).map(it => ({
      dish: it.id, name: it.name || it.id, img: it.img || ((DISHES[it.id] || {}).img) || 'jollof',
      qty: Number(it.qty) || 1, price: Number(it.unit != null ? it.unit : it.price) || 0, opt: it.opt || '',
    })),
    raw: o,
  };
}

/* WhatsApp order hand-off: builds a wa.me link with the full order summary */
function waOrderURL(order) {
  const num = digits((CLIENT.contact || {}).whatsapp);
  if (!num || !order || !order.t) return '';
  const lines = (order.lines || []).map(l => `• ${l.qty} x ${l.name}${l.opt ? ` (${l.opt})` : ''} — ${money(l.total)}`).join('\n');
  const head = `Hello ${CLIENT.name}! I'd like to place an order${order.no ? ` (Order ${order.no})` : ''}:`;
  const text = `${head}\n${lines}\nSubtotal: ${money(order.t.sub)}\n${VAT_LABEL}: ${money(order.t.tax)}\nDelivery: ${money(order.t.del)}\nTotal: ${money(order.t.total)}${order.addr ? `\nDeliver to: ${order.addr}` : ''}${order.payment ? `\nPayment: ${order.payment}` : ''}${order.name ? `\nName: ${order.name}` : ''}${order.phone ? `\nPhone: ${order.phone}` : ''}`;
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}
