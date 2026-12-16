'use strict';
/* ================= AmaByte · app: screen registry, router, events, chrome ================= */

const RENDERERS = {
  splash: renderSplash, welcome: renderWelcome, onboard: renderOnboard, login: renderLogin,
  signup: renderSignup, setpassword: renderSetpassword, fingerprint: renderFingerprint,
  home: renderHome, drawer: renderDrawer, notifications: renderNotifications, logout: renderLogout,
  orders: renderOrders, cancel: renderCancel, cancelledResult: renderCancelledResult, review: renderReview,
  history: renderHistory, orderdetails: renderOrderdetails, tracking: renderTracking, delivered: renderDelivered,
  category: renderCategory, dish: renderDish, filter: renderFilter, bestseller: renderBestseller,
  recommendations: renderRecommendations, favorites: renderFavorites, cart: renderCart, confirm: renderConfirm,
  payment: renderPayment, confirmed: renderConfirmed, deliverytime: renderDeliverytime,
  profile: renderProfile, address: renderAddress, addaddress: renderAddAddress, payments: renderPayments,
  addcard: renderAddCard, contact: renderContact, helpfaq: renderHelpfaq, settings: renderSettings,
  notifsetting: renderNotifsetting, pwsetting: renderPwsetting, help: renderHelp, chat: renderChat,
  helpcenter: renderHelpcenter,
};

const G_AUTH = 'Get Started & Auth', G_HOME = 'Home & Discovery', G_MENU = 'Menu & Dish Details',
  G_CART = 'Cart & Checkout', G_ORD = 'Orders & Tracking', G_PROF = 'Profile & Settings', G_HELP = 'Help & Support';

const SCREENS = [
  { id: 0, name: 'Splash', view: 'splash', group: G_AUTH, desc: 'Brand splash with the AmaByte logo, tagline and a single arrow that opens the welcome flow.' },
  { id: 1, name: 'Welcome', view: 'welcome', group: G_AUTH, desc: 'Welcome carousel with the value proposition and Log In / Sign Up entry points.' },
  { id: 2, name: 'Onboarding · Order For Food', view: 'onboard', group: G_AUTH, p: { step: 0 }, desc: 'First onboarding slide introducing how easy it is to order food.' },
  { id: 3, name: 'Onboarding · Easy Payment', view: 'onboard', group: G_AUTH, p: { step: 1 }, desc: 'Second onboarding slide highlighting secure, flexible payments.' },
  { id: 4, name: 'Onboarding · Fast Delivery', view: 'onboard', group: G_AUTH, p: { step: 2 }, desc: 'Third onboarding slide about live tracking and fast delivery.' },
  { id: 5, name: 'Log In', view: 'login', group: G_AUTH, p: { variant: 0 }, desc: 'Email and password sign-in with social login options.' },
  { id: 6, name: 'Log In · Hello', view: 'login', group: G_AUTH, p: { variant: 1 }, desc: 'Alternate sign-in header for returning customers.' },
  { id: 7, name: 'Sign Up', view: 'signup', group: G_AUTH, desc: 'Create a new AmaByte account with personal details.' },
  { id: 8, name: 'Set Password', view: 'setpassword', group: G_AUTH, desc: 'Password creation with live strength meter and rule checklist.' },
  { id: 9, name: 'Fingerprint Setup', view: 'fingerprint', group: G_AUTH, p: { blue: false }, desc: 'Prompt to enable one-touch fingerprint unlocking.' },
  { id: 10, name: 'Fingerprint Added', view: 'fingerprint', group: G_AUTH, p: { blue: true }, desc: 'Confirmation state once the fingerprint has been added.' },
  { id: 11, name: 'Home · Good Morning', view: 'home', group: G_HOME, p: { variant: 0 }, desc: 'Home feed with search, categories, promo banner and dish carousels.' },
  { id: 56, name: 'Home · Good Evening', view: 'home', group: G_HOME, p: { variant: 1 }, desc: 'Evening variant of the home feed with alternate recommendations.' },
  { id: 12, name: 'Navigation Drawer', view: 'drawer', group: G_HOME, desc: 'Slide-in account menu linking to orders, profile, payments and settings.' },
  { id: 31, name: 'Notifications', view: 'notifications', group: G_HOME, desc: 'Side panel listing recent order updates and offers.' },
  { id: 53, name: 'Best Seller', view: 'bestseller', group: G_HOME, desc: 'Grid of the most popular dishes.' },
  { id: 55, name: 'Recommendations', view: 'recommendations', group: G_HOME, desc: 'Chef-recommended dishes with a featured pick.' },
  { id: 38, name: 'Filter', view: 'filter', group: G_HOME, p: { preset: null }, desc: 'Filter dishes by category, rating, tag and maximum price.' },
  { id: 39, name: 'Filter · Popular', view: 'filter', group: G_HOME, p: { preset: 0 }, desc: 'Filter state example — grill dishes, 4★ and up, up to ₦2,500.' },
  { id: 40, name: 'Filter · Top Rated', view: 'filter', group: G_HOME, p: { preset: 1 }, desc: 'Filter state example — rice dishes, 5 stars, up to ₦3,500.' },
  { id: 41, name: 'Filter · Offers', view: 'filter', group: G_HOME, p: { preset: 2 }, desc: 'Filter state example — drinks, 3★ and up, up to ₦1,500.' },
  { id: 42, name: 'Filter · Fast Delivery', view: 'filter', group: G_HOME, p: { preset: 3 }, desc: 'Filter state example — soups, 4★ and up, up to ₦3,000.' },
  { id: 62, name: 'Favorites', view: 'favorites', group: G_HOME, desc: 'Saved favourite dishes ready to reorder.' },
  { id: 43, name: 'Category · Rice', view: 'category', group: G_MENU, p: { cat: 0 }, desc: 'Rice category menu — jollof and fried rice, with or without beef.' },
  { id: 57, name: 'Menu · Rice', view: 'category', group: G_MENU, p: { cat: 0 }, desc: 'Rice category menu.' },
  { id: 45, name: 'Category · Soups', view: 'category', group: G_MENU, p: { cat: 1 }, desc: 'Soups category menu — egusi, semo and beef.' },
  { id: 58, name: 'Menu · Soups', view: 'category', group: G_MENU, p: { cat: 1 }, desc: 'Soups category menu.' },
  { id: 47, name: 'Category · Pasta', view: 'category', group: G_MENU, p: { cat: 2 }, desc: 'Pasta category menu — stir-fried spaghetti and noodles.' },
  { id: 59, name: 'Menu · Pasta', view: 'category', group: G_MENU, p: { cat: 2 }, desc: 'Pasta category menu.' },
  { id: 49, name: 'Category · Grill', view: 'category', group: G_MENU, p: { cat: 3 }, desc: 'Grill category menu — wings, shawarma, peppered beef and suya.' },
  { id: 60, name: 'Menu · Grill', view: 'category', group: G_MENU, p: { cat: 3 }, desc: 'Grill category menu.' },
  { id: 51, name: 'Category · Drinks', view: 'category', group: G_MENU, p: { cat: 4 }, desc: 'Drinks category menu — zobo and chapman.' },
  { id: 61, name: 'Menu · Drinks', view: 'category', group: G_MENU, p: { cat: 4 }, desc: 'Drinks category menu.' },
  { id: 44, name: 'Dish · Jollof Rice', view: 'dish', group: G_MENU, p: { dish: 'jollof' }, desc: 'Dish detail with photo, quantity stepper, options and Add to Cart.' },
  { id: 46, name: 'Dish · Egusi Soup', view: 'dish', group: G_MENU, p: { dish: 'egusi' }, desc: 'Dish detail — Egusi Soup with swallow and beef add-ons.' },
  { id: 48, name: 'Dish · Shawarma', view: 'dish', group: G_MENU, p: { dish: 'shawarma' }, desc: 'Dish detail — Shawarma.' },
  { id: 50, name: 'Dish · Chicken Wings', view: 'dish', group: G_MENU, p: { dish: 'wings' }, desc: 'Dish detail — Chicken Wings.' },
  { id: 52, name: 'Dish · Zobo Drink', view: 'dish', group: G_MENU, p: { dish: 'zobo' }, desc: 'Dish detail — Zobo Drink.' },
  { id: 54, name: 'Dish · Stir-fried Spaghetti', view: 'dish', group: G_MENU, p: { dish: 'spaghetti' }, desc: 'Dish detail — Stir-fried Spaghetti.' },
  { id: 32, name: 'Cart · Empty', view: 'cart', group: G_CART, p: { forceEmpty: true }, desc: 'Empty cart state with a prompt to browse the menu.' },
  { id: 33, name: 'Cart', view: 'cart', group: G_CART, desc: 'Cart with editable quantities, totals and checkout button.' },
  { id: 34, name: 'Confirm Order', view: 'confirm', group: G_CART, desc: 'Review shipping address, order summary and totals before paying.' },
  { id: 35, name: 'Payment', view: 'payment', group: G_CART, desc: 'Choose payment method and delivery time, then pay.' },
  { id: 36, name: 'Order Confirmed', view: 'confirmed', group: G_CART, desc: 'Success screen with estimated delivery and tracking shortcut.' },
  { id: 13, name: 'My Orders · No Active', view: 'orders', group: G_ORD, p: { tab: 'active', forceEmpty: true }, desc: 'Empty active orders state.' },
  { id: 14, name: 'My Orders · Active', view: 'orders', group: G_ORD, p: { tab: 'active' }, desc: 'Active orders with Cancel and Track actions.' },
  { id: 63, name: 'My Orders · Active (4)', view: 'orders', group: G_ORD, p: { tab: 'active', full: true }, desc: 'Active orders list with four running orders.' },
  { id: 17, name: 'My Orders · Completed', view: 'orders', group: G_ORD, p: { tab: 'completed' }, desc: 'Completed orders with Order Again and Leave a Review.' },
  { id: 64, name: 'My Orders · Completed Alt', view: 'orders', group: G_ORD, p: { tab: 'completed' }, desc: 'Completed orders tab variant.' },
  { id: 19, name: 'My Orders · Cancelled', view: 'orders', group: G_ORD, p: { tab: 'cancelled' }, desc: 'Cancelled orders with reorder shortcut.' },
  { id: 65, name: 'My Orders · Cancelled Alt', view: 'orders', group: G_ORD, p: { tab: 'cancelled' }, desc: 'Cancelled orders tab variant.' },
  { id: 15, name: 'Cancel Order', view: 'cancel', group: G_ORD, p: { yellow: false }, desc: 'Cancellation form with reasons and optional note.' },
  { id: 70, name: 'Cancel Order · Navy', view: 'cancel', group: G_ORD, p: { yellow: true }, desc: 'Cancellation form variant with gold header.' },
  { id: 16, name: 'Order Cancelled', view: 'cancelledResult', group: G_ORD, p: { yellow: false }, desc: 'Cancellation confirmation with refund details.' },
  { id: 71, name: 'Order Cancelled · Yellow', view: 'cancelledResult', group: G_ORD, p: { yellow: true }, desc: 'Cancellation confirmation variant with yellow backdrop.' },
  { id: 18, name: 'Leave a Review', view: 'review', group: G_ORD, desc: 'Rate a delivered dish and write a review.' },
  { id: 66, name: 'Order History', view: 'history', group: G_ORD, desc: 'Past orders with totals and shortcuts to details.' },
  { id: 67, name: 'Order Details', view: 'orderdetails', group: G_ORD, p: { idx: 0 }, desc: 'Items, totals and reorder for a past order.' },
  { id: 37, name: 'Delivery Time', view: 'deliverytime', group: G_ORD, desc: 'Delivery estimate with map and progress steps.' },
  { id: 68, name: 'Live Tracking', view: 'tracking', group: G_ORD, desc: 'Live courier map, ETA, courier card and progress.' },
  { id: 69, name: 'Order Delivered', view: 'delivered', group: G_ORD, desc: 'Delivered confirmation with delivery rating.' },
  { id: 20, name: 'My Profile', view: 'profile', group: G_PROF, desc: 'Edit personal details and avatar.' },
  { id: 21, name: 'Delivery Address', view: 'address', group: G_PROF, desc: 'Saved addresses with selection state.' },
  { id: 22, name: 'Add New Address', view: 'addaddress', group: G_PROF, desc: 'Form for saving a new delivery address.' },
  { id: 23, name: 'Payment Methods', view: 'payments', group: G_PROF, desc: 'Cards and wallets with selection state.' },
  { id: 24, name: 'Add New Card', view: 'addcard', group: G_PROF, desc: 'Card form with live card preview.' },
  { id: 27, name: 'Settings', view: 'settings', group: G_PROF, desc: 'Account settings hub including delete account.' },
  { id: 28, name: 'Notification Settings', view: 'notifsetting', group: G_PROF, desc: 'Toggle notification categories on and off.' },
  { id: 29, name: 'Password Settings', view: 'pwsetting', group: G_PROF, desc: 'Change account password.' },
  { id: 30, name: 'Log Out', view: 'logout', group: G_PROF, desc: 'Log out confirmation modal over the home drawer.' },
  { id: 25, name: 'Contact Us', view: 'contact', group: G_HELP, desc: 'Phone, website, WhatsApp and social channels.' },
  { id: 26, name: 'Help & FAQ', view: 'helpfaq', group: G_HELP, desc: 'Searchable FAQ with category chips.' },
  { id: 72, name: 'Help & Support', view: 'help', group: G_HELP, desc: 'Support hub linking to chat, help center and account.' },
  { id: 73, name: 'Chat with Support', view: 'chat', group: G_HELP, desc: 'Support chat with quick replies and live responses.' },
  { id: 74, name: 'Help Center · FAQ', view: 'helpcenter', group: G_HELP, p: { tab: 'faq' }, desc: 'Help center FAQ tab.' },
  { id: 75, name: 'Help Center · Contact', view: 'helpcenter', group: G_HELP, p: { tab: 'contact' }, desc: 'Help center contact tab.' },
];
const SCR = SCREENS.reduce((m, s) => (m[s.id] = s, m), {});

/* ---- adapt menu screens to the active client config ---- */
(function adaptScreens() {
  SCREENS.forEach(s => { s.desc = String(s.desc || '').replace(/AmaByte/g, CLIENT.name); });
  /* 5 category slots (two screens each: Category + Menu) map onto the client's categories, wrapping if there are fewer than 5 */
  [43, 57, 45, 58, 47, 59, 49, 60, 51, 61].forEach((id, k) => {
    const base = Math.floor(k / 2), ci = base % Math.max(1, CATS.length), cat = CATS[ci], s = SCR[id];
    const kind = k % 2 ? 'Menu' : 'Category';
    const names = cat.dishes.slice(0, 3).map(d => (DISHES[d] || {}).name || d);
    s.name = `${kind} · ${cat.name}`;
    s.p = { cat: ci };
    s.desc = `${kind} screen — ${cat.name}: ${names.join(', ').toLowerCase()}${cat.dishes.length > 3 ? ' and more' : ''}.`;
  });
  /* 6 dish-detail slots: one per detail photo slot, filled from the client's menu */
  [44, 46, 48, 50, 52, 54].forEach(slot => {
    const d = flat.find(x => x.detail === slot) || DISHES[HERO] || flat[0];
    const s = SCR[slot];
    s.name = `Dish · ${d.name}`;
    s.p = { dish: d.id };
    s.desc = `Dish detail — ${d.name}. Photo, quantity stepper, ${String(d.optTitle).toLowerCase()} options and Add to Cart.`;
  });
  /* filter preset descriptions follow the client's price range and categories */
  [39, 40, 41, 42].forEach((id, i) => {
    const f = FILTER_PRESETS[i], cat = CATS[f.cat != null && CATS[f.cat] ? f.cat : 0];
    SCR[id].desc = `Filter state example — ${cat.name.toLowerCase()}, ${f.stars === 5 ? '5 stars' : f.stars + '★ and up'}, up to ${money(f.price)}.`;
  });
})();

/* ---------------- router ---------------- */
function applyPreset(preset) {
  state.filter = preset == null ? defaultFilter() : { ...FILTER_PRESETS[preset] };
}

function go(id, params, opts = {}) {
  id = Math.max(0, Math.min(SCREENS.length - 1, id));
  if (!opts.replace) state.history.push({ id: state.screen, params: state.params });
  const merged = { ...(SCR[id].p || {}), ...(params || {}) };
  state.dir = opts.dir || (id === state.screen ? 'keep' : 'push');
  state.params = merged;
  state.screen = id;
  if (merged.preset !== undefined) applyPreset(merged.preset);
  render();
}

function back() {
  if (!state.history.length) return false;
  const prev = state.history.pop();
  state.params = prev.params;
  state.dir = 'pop';
  state.screen = prev.id;
  render();
  return true;
}

function swap(id, params) {
  state.params = { ...(SCR[id].p || {}), ...(params || {}) };
  state.dir = 'keep';
  state.screen = id;
  if (state.params.preset !== undefined) applyPreset(state.params.preset);
  render();
}

function rerender() { state.dir = 'keep'; render(); }

/* ---------------- render ---------------- */
function render() {
  const s = SCR[state.screen];
  const host = document.getElementById('screenHost');
  const keep = state.dir === 'keep';
  const prev = host.firstElementChild;
  const sel = '.sheet,.scroll-area,.cart-scroll,.chat-body,.cat-list';
  const saved = [];
  if (keep && prev) prev.querySelectorAll(sel).forEach(el => saved.push(el.scrollTop));
  host.innerHTML = RENDERERS[s.view](state.params);
  const scr = host.firstElementChild;
  if (scr) {
    scr.dataset.screen = s.id;
    if (!keep) scr.classList.add(state.dir === 'pop' ? 'anim-pop' : state.dir === 'fade' ? 'anim-fade' : 'anim-push');
    if (keep && prev) scr.querySelectorAll(sel).forEach((el, i) => { if (saved[i] != null) el.scrollTop = saved[i]; });
  }
  if (s.view === 'chat') scrollChat();
  refreshChrome();
}

function scrollChat() {
  const cb = document.getElementById('chatBody');
  if (cb) cb.scrollTop = cb.scrollHeight;
}

/* ---------------- toast ---------------- */
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1900);
}

/* ---------------- chrome ---------------- */
function buildRail() {
  const q = (document.getElementById('railSearch').value || '').trim().toLowerCase();
  const groups = [...new Set(SCREENS.map(s => s.group))];
  let html = '';
  groups.forEach(g => {
    const list = SCREENS.filter(s => s.group === g && (!q || s.name.toLowerCase().includes(q) || ('#' + pad2(s.id)).includes(q) || String(s.id) === q));
    if (!list.length) return;
    html += `<div class="rail-group">${g}</div>`;
    html += list.map(s => `<button class="rail-item ${s.id === state.screen ? 'on' : ''}" data-act="go" data-id="${s.id}"><span class="num">${pad2(s.id)}</span><span class="lbl">${esc(s.name)}</span></button>`).join('');
  });
  document.getElementById('railList').innerHTML = html || `<div class="rail-empty">No screens match “${esc(q)}”.</div>`;
}

function refreshChrome() {
  const s = SCR[state.screen];
  document.getElementById('tbNum').textContent = '#' + pad2(s.id);
  document.getElementById('tbName').textContent = s.name;
  document.getElementById('tbGroup').textContent = s.group;
  document.getElementById('tbPrev').disabled = s.id === 0;
  document.getElementById('tbNext').disabled = s.id === SCREENS.length - 1;
  document.querySelectorAll('.rail-item').forEach(el => el.classList.toggle('on', +el.dataset.id === s.id));
  const on = document.querySelector('.rail-item.on');
  if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' });
  const prevId = s.id > 0 ? s.id - 1 : null, nextId = s.id < SCREENS.length - 1 ? s.id + 1 : null;
  document.getElementById('metaCard').innerHTML = `<span class="mc-num">Screen ${pad2(s.id)} / 76</span>
    <h2>${esc(s.name)}</h2>
    <p>${s.desc || ''}</p>
    <div class="mc-flow">
      ${nextId != null ? `<button class="blue" data-act="go" data-id="${nextId}"><span>Next: ${esc(SCR[nextId].name)}</span>${ic('chev')}</button>` : ''}
      ${prevId != null ? `<button data-act="go" data-id="${prevId}"><span>Previous: ${esc(SCR[prevId].name)}</span>${ic('chev')}</button>` : ''}
      <button data-act="go" data-id="0"><span>Back to Splash</span>${ic('chev')}</button>
    </div>
    <div class="mc-keys"><kbd>←</kbd> <kbd>→</kbd> browse screens · <kbd>Esc</kbd> go back · on mobile use the ☰ button to open the screen list.</div>`;
}

function closeRail() {
  document.getElementById('rail').classList.remove('open');
  document.getElementById('railScrim').classList.remove('show');
}

/* ---------------- board view ---------------- */
let boardObserver = null;
function buildBoard() {
  const grid = document.getElementById('boardGrid');
  grid.innerHTML = SCREENS.map(s => `<button class="board-card" type="button" data-id="${s.id}"><div class="board-crop"><div class="board-frame"></div><div class="board-placeholder">#${pad2(s.id)}</div></div><div class="board-cap"><span class="num">${pad2(s.id)}</span><b>${esc(s.name)}</b></div></button>`).join('');
  if (boardObserver) boardObserver.disconnect();
  boardObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      fillBoardCard(en.target);
      boardObserver.unobserve(en.target);
    });
  }, { root: document.getElementById('stageBody'), rootMargin: '400px 0px' });
  grid.querySelectorAll('.board-card').forEach(c => boardObserver.observe(c));
}

function fillBoardCard(card) {
  if (card.dataset.filled) return;
  const s = SCR[+card.dataset.id];
  if (!s) return;
  card.dataset.filled = '1';
  const savedFilter = state.filter;
  try {
    const p = { ...(s.p || {}) };
    if (p.preset !== undefined) state.filter = p.preset == null ? defaultFilter() : { ...FILTER_PRESETS[p.preset] };
    const frame = card.querySelector('.board-frame');
    frame.innerHTML = RENDERERS[s.view](p);
    frame.firstElementChild.classList.add('scr');
    const ph = card.querySelector('.board-placeholder');
    if (ph) ph.remove();
  } catch (err) {
    console.error('Board thumbnail failed for screen', s.id, err);
  } finally {
    state.filter = savedFilter;
  }
}

function setBoard(on) {
  const board = document.getElementById('boardView'), focus = document.getElementById('focusView');
  board.hidden = !on;
  board.style.display = on ? '' : 'none';
  focus.style.display = on ? 'none' : '';
  document.getElementById('tbBoard').classList.toggle('primary', on);
  if (on) buildBoard();
}

/* ---------------- phone scaling ---------------- */
let appMode = false;
function fitPhone() {
  const fit = document.getElementById('phoneFit'), phone = document.getElementById('phone');
  const stageBody = document.getElementById('stageBody');
  if (appMode || window.innerWidth <= 900) { fit.style.width = ''; fit.style.height = ''; phone.style.transform = ''; return; }
  const meta = document.getElementById('metaCard');
  const metaW = getComputedStyle(meta).display === 'none' ? 0 : meta.offsetWidth + 34;
  const availH = stageBody.clientHeight - 92;
  const availW = document.getElementById('focusView').clientWidth - 56 - metaW - 16;
  const scale = Math.max(0.4, Math.min(1, availH / 852, availW / 393));
  phone.style.transform = `scale(${scale})`;
  fit.style.width = Math.round(393 * scale) + 'px';
  fit.style.height = Math.round(852 * scale) + 'px';
}

/* ---------------- small helpers for sync ---------------- */
function syncCardPreview() {
  const raw = (state.form['card.num'] || '').replace(/\D/g, '').slice(0, 16).padEnd(16, '•');
  const grouped = [0, 4, 8, 12].map(i => raw.slice(i, i + 4)).join(' ');
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('bcNum', grouped);
  set('bcName', (state.form['card.name'] || '').trim() || 'Your Name');
  set('bcExp', state.form['card.exp'] || 'MM/YY');
  set('bcCvv', state.form['card.cvv'] || '•••');
}

function syncPwUI() {
  const pw = state.form['setpw.pw'] || '', cf = state.form['setpw.cf'] || '';
  const score = pwScore(pw);
  const meter = document.getElementById('pwMeter');
  if (meter) [...meter.children].forEach((i, n) => i.classList.toggle('on', n < score));
  const rules = document.getElementById('pwRules');
  if (rules) {
    const labels = ['At least 8 characters', 'One uppercase letter', 'At least one number', 'Passwords match'];
    const oks = [pw.length >= 8, /[A-Z]/.test(pw), /[0-9]/.test(pw), !!pw && pw === cf];
    [...rules.children].forEach((c, n) => {
      c.classList.toggle('ok', oks[n]);
      c.innerHTML = ic(oks[n] ? 'check' : 'info') + labels[n];
    });
  }
}

/* ---------------- chat ---------------- */
let chatTimer = null;
function botReply(text) {
  const t = text.toLowerCase();
  if (/cancel/.test(t)) return 'I can help with that. Open My Orders, tap Cancel Order and pick a reason — your refund will follow within 3–5 business days.';
  if (/refund/.test(t)) return 'Refunds are sent back to your original payment method within 3–5 business days. You can track it from Order History.';
  if (/pay|card|charge|bill/.test(t)) return "I'm sorry about the payment trouble. Please check your card details under Payment Methods and try again.";
  if (/order|where|track|deliver|late|time/.test(t)) return 'Your order #0094702 is on the way and should arrive in about 12 minutes. You can follow the courier on the Live Tracking screen.';
  return "Thanks for your message! I've shared it with the team and we'll get back to you shortly.";
}

function sendChat(text) {
  const msg = (text || '').trim();
  if (!msg) return;
  state.chat.push({ me: true, text: msg, time: nowTime() });
  state.form['chat.msg'] = '';
  rerender();
  clearTimeout(chatTimer);
  chatTimer = setTimeout(() => {
    if (!document.getElementById('chatBody')) return;
    state.chat.push({ me: false, text: botReply(msg), time: nowTime() });
    rerender();
  }, 750);
}

/* ---------------- action handlers ---------------- */
const H = {
  go(el) {
    const params = {};
    if (el.dataset.dish) params.dish = el.dataset.dish;
    if (el.dataset.idx != null) params.idx = +el.dataset.idx;
    if (el.dataset.tab) params.tab = el.dataset.tab;
    if (el.dataset.cat != null) params.cat = +el.dataset.cat;
    closeRail();
    go(+el.dataset.id, params);
  },
  back() { closeRail(); if (!back()) go(11); },
  nav(el) {
    const to = el.dataset.to;
    closeRail();
    if (to === 'home') go(11);
    else if (to === 'orders') go(14);
    else if (to === 'fav') go(62);
    else if (to === 'cart') go(state.cart.length ? 33 : 32);
    else if (to === 'help') go(72);
  },
  'cart-go'() { go(state.cart.length ? 33 : 32); },
  'close-drawer'() { H['close-overlay'](); },
  'close-overlay'() { if (!back()) swap(11); },
  'modal-close'() { state.modal = null; rerender(); },
  'toast'(el) { showToast(el.dataset.msg || ''); },

  /* auth */
  'toggle-pw'() { state.ui.showPw = !state.ui.showPw; rerender(); },
  'toggle-remember'() { state.ui.remember = !state.ui.remember; rerender(); },
  'login-go'() {
    const idVal = (state.form['login.id'] || 'chinedu.okafor@example.com').trim();
    showToast(idVal.includes('@') ? 'Welcome back!' : 'Welcome back!');
    go(11);
  },
  'social-login'() { showToast('Signed in successfully'); go(11, null, { dir: 'fade' }); },
  'signup-go'() {
    const f = state.form, u = state.user;
    if ((f['signup.pw'] || '').length && f['signup.pw'].length < 8) return showToast('Password must be at least 8 characters');
    if (f['signup.name'] && f['signup.name'].trim()) u.name = f['signup.name'].trim();
    if (f['signup.email'] && f['signup.email'].trim()) u.email = f['signup.email'].trim();
    if (f['signup.phone'] && f['signup.phone'].trim()) u.phone = f['signup.phone'].trim();
    if (f['signup.dob'] && f['signup.dob'].trim()) u.dob = f['signup.dob'].trim();
    u.name = u.name || 'Chinedu Okafor';
    showToast('Account created');
    go(8);
  },
  'setpw-go'() {
    const pw = state.form['setpw.pw'] || '', cf = state.form['setpw.cf'] || '';
    if (pw.length < 8) return showToast('Use at least 8 characters');
    if (!/[A-Z]/.test(pw) || !/[0-9]/.test(pw)) return showToast('Add an uppercase letter and a number');
    if (pw !== cf) return showToast('Passwords do not match');
    showToast('Password created');
    go(9);
  },
  'fp-use'() { go(10); },

  /* menu & dish */
  'toggle-fav'(el) {
    const id = el.dataset.dish;
    const i = state.favs.indexOf(id);
    if (i >= 0) { state.favs.splice(i, 1); showToast('Removed from favorites'); }
    else { state.favs.push(id); showToast('Added to favorites'); }
    rerender();
  },
  'dish-qty'(el) {
    const id = state.params.dish || HERO || (flat[0] && flat[0].id), d = DISHES[id];
    if (!d) return;
    const cur = state.dishQty[id] ?? (d.qty || 1);
    state.dishQty[id] = Math.max(1, Math.min(20, cur + (+el.dataset.dir)));
    rerender();
  },
  'dish-opt'(el) {
    const id = state.params.dish || HERO || (flat[0] && flat[0].id);
    if (!DISHES[id]) return;
    state.dishOpt[id] = +el.dataset.i;
    rerender();
  },
  'add-cart'(el) {
    const id = el.dataset.dish, d = DISHES[id];
    if (!d) return;
    const qty = state.dishQty[id] ?? (d.qty || 1);
    const oi = state.dishOpt[id] ?? 0;
    const opt = d.options[oi] || ['', 0];
    addToCart(id, qty, opt[0] || '', opt[1] || 0);
    showToast(`${d.name} added to cart`);
    go(33);
  },
  'cart-inc'(el) {
    const it = state.cart.find(x => x.id === el.dataset.id && (x.opt || '') === (el.dataset.opt || ''));
    if (it) { it.qty++; rerender(); }
  },
  'cart-dec'(el) {
    const i = state.cart.findIndex(x => x.id === el.dataset.id && (x.opt || '') === (el.dataset.opt || ''));
    if (i < 0) return;
    state.cart[i].qty--;
    if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
    rerender();
  },
  'cat-tab'(el) { state.params.cat = +el.dataset.i; rerender(); },

  /* filter */
  'filter-reset'() { state.filter = defaultFilter(); rerender(); showToast('Filters reset'); },
  'filter-cat'(el) { const i = +el.dataset.i; state.filter.cat = state.filter.cat === i ? null : i; rerender(); },
  'filter-star'(el) { state.filter.stars = +el.dataset.n; rerender(); },
  'filter-pill'(el) { state.filter.pill = +el.dataset.i; rerender(); },
  'filter-apply'() { showToast('Filters applied'); if (!back()) go(53); },

  /* checkout */
  'pay-now'() {
    if (!state.cart.length) return showToast('Your cart is empty');
    const t = cartTotals(), first = state.cart[0], d = DISHES[first.id];
    const addr = state.addresses[state.address];
    state.lastOrder = {
      no: '0094711',
      lines: state.cart.map(it => { const x = DISHES[it.id]; return { name: x.name, qty: it.qty, opt: it.opt || '', total: cartUnit(it) * it.qty }; }),
      t, addr: addr ? addr.line : '',
    };
    state.ordersActive.unshift({
      dish: first.id, name: state.cart.length > 1 ? `${d.name} + ${state.cart.length - 1} more` : d.name,
      price: t.total, qty: 1, img: d.img, date: 'Just now', note: 'Order placed · Preparing', status: 'active',
    });
    state.cart = [];
    showToast('Payment successful');
    go(36);
  },

  /* orders */
  'orders-tab'(el) { state.params = { tab: el.dataset.tab }; rerender(); },
  'cancel-reason'(el) { state.ui.cancelReason = +el.dataset.i; rerender(); },
  'cancel-submit'(el) {
    if (state.ordersActive.length) {
      const o = state.ordersActive.shift();
      state.cancelledExtra.unshift({ ...o, status: 'cancelled', note: 'Cancelled by you', date: 'Just now' });
    }
    showToast('Order cancelled');
    go(el.dataset.yellow === '1' ? 71 : 16);
  },
  'rate'(el) { state.ui.rating = +el.dataset.n; rerender(); },
  'review-cancel'() { if (!back()) go(17); },
  'review-submit'() { showToast('Thanks for your review!'); go(17); },
  'rate-delivery'(el) { state.ui.deliveryRating = +el.dataset.n; rerender(); },
  'reorder'(el) {
    const id = el.dataset.dish, qty = +(el.dataset.qty || 1);
    if (!DISHES[id]) return;
    addToCart(id, qty);
    showToast(`${DISHES[id].name} added to cart`);
    go(33);
  },
  'reorder-order'(el) {
    const h = HISTORY[+el.dataset.idx || 0];
    if (!h) return;
    h.items.forEach(it => addToCart(it.dish, it.qty));
    showToast('Items added to cart');
    go(33);
  },

  /* profile, addresses, payments */
  'profile-save'() {
    const f = state.form, u = state.user;
    ['name', 'dob', 'email', 'phone'].forEach(k => { const v = f['profile.' + k]; if (v != null && String(v).trim()) u[k] = String(v).trim(); });
    showToast('Profile updated');
    rerender();
  },
  'select-address'(el) { state.address = +el.dataset.i; rerender(); },
  'addr-tag'(el) { state.form['addr.tag'] = el.dataset.t; rerender(); },
  'add-address'() {
    const f = state.form;
    const label = (f['addr.label'] || '').trim(), line = (f['addr.line'] || '').trim(), city = (f['addr.city'] || '').trim();
    if (!line) return showToast('Please enter a street address');
    state.addresses.push({ label: label || 'My Home', tag: f['addr.tag'] || 'Home', line: [line, city].filter(Boolean).join(', ') });
    state.address = state.addresses.length - 1;
    delete f['addr.label']; delete f['addr.line']; delete f['addr.city']; delete f['addr.tag'];
    swap(21);
    showToast('Address saved');
  },
  'select-pm'(el) { state.payMethod = +el.dataset.i; rerender(); },
  'save-card'() {
    const raw = (state.form['card.num'] || '').replace(/\D/g, '');
    if (raw.length < 12) return showToast('Enter a valid card number');
    if (!(state.form['card.name'] || '').trim()) return showToast('Enter the card holder name');
    if (!(state.form['card.exp'] || '').trim()) return showToast('Enter the expiry date');
    state.card = { last4: raw.slice(-4) };
    state.payMethod = 0;
    swap(23);
    showToast(`Card ending ${state.card.last4} saved`);
  },

  /* settings */
  'toggle-set'(el) {
    const k = el.dataset.k;
    state.toggles[k] = !state.toggles[k];
    rerender();
  },
  'delete-ask'() { state.modal = 'delete'; rerender(); },
  'delete-yes'() {
    state = freshState();
    state.screen = 1; state.dir = 'fade';
    render();
    showToast('Account deleted');
  },
  'change-pw'() {
    const f = state.form, cur = f['pwset.cur'] || '', pw = f['pwset.new'] || '', cf = f['pwset.cf'] || '';
    if (!cur) return showToast('Enter your current password');
    if (pw.length < 8) return showToast('New password must be at least 8 characters');
    if (pw !== cf) return showToast('Passwords do not match');
    delete f['pwset.cur']; delete f['pwset.new']; delete f['pwset.cf'];
    rerender();
    showToast('Password updated');
  },
  'logout-yes'() {
    state = freshState();
    state.screen = 5; state.dir = 'fade';
    render();
    showToast('Logged out');
  },

  /* help & chat */
  'help-pill'(el) { state.ui.helpPill = el.dataset.p; state.ui.faqOpen = null; rerender(); },
  'toggle-faq'(el) {
    const key = state.screen === 74 ? 'hcOpen' : 'faqOpen';
    state.ui[key] = state.ui[key] === el.dataset.k ? null : el.dataset.k;
    rerender();
  },
  'hc-tab'(el) { state.params.tab = el.dataset.t; rerender(); },
  'hc-pill'(el) { state.ui.hcPill = el.dataset.p; state.ui.hcOpen = null; rerender(); },
  'contact-row'(el) {
    showToast(el.dataset.msg || '');
    const href = el.dataset.href;
    if (href) { try { window.open(href, '_blank', 'noopener'); } catch (err) {} }
  },
  'chat-send'() { sendChat(state.form['chat.msg'] || ''); },
  'quick-reply'(el) { sendChat(el.dataset.text || ''); },
};

/* ---------------- events ---------------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const fn = H[el.dataset.act];
  if (fn) { e.preventDefault(); fn(el, e); }
});

document.addEventListener('input', e => {
  const el = e.target;
  if (!el.dataset) return;
  if (el.dataset.bind) {
    state.form[el.dataset.bind] = el.value;
    if (el.dataset.bind.startsWith('card.')) syncCardPreview();
    if (el.dataset.bind.startsWith('setpw.')) syncPwUI();
  }
  if (el.dataset.actInput === 'filter-price') {
    state.filter.price = +el.value;
    const pct = Math.round(((state.filter.price - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100);
    el.style.setProperty('--p', pct + '%');
    const wrap = el.closest('.range-wrap');
    const lbl = wrap && wrap.parentElement.querySelector('.range-lbl b');
    if (lbl) lbl.textContent = 'Up to ' + money(state.filter.price);
  }
});

document.addEventListener('keydown', e => {
  const el = e.target;
  const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');
  if (e.key === 'Enter' && el && el.dataset && el.dataset.enter) {
    e.preventDefault();
    const fn = H[el.dataset.enter];
    if (fn) fn(el, e);
    return;
  }
  if (e.key === 'Escape') {
    if (state.modal) { state.modal = null; rerender(); }
    else if (document.getElementById('rail').classList.contains('open')) closeRail();
    else if (document.getElementById('boardView').hidden) back();
    return;
  }
  if (typing) return;
  if (e.key === 'ArrowLeft') H.back();
  else if (e.key === 'ArrowRight' && state.screen < SCREENS.length - 1) go(state.screen + 1, null, { dir: 'push' });
});

/* ---------------- init ---------------- */
window.appBack = function () {
  if (state.modal) { state.modal = null; rerender(); return true; }
  if (document.getElementById('rail').classList.contains('open')) { closeRail(); return true; }
  if (!document.getElementById('boardView').hidden) { setBoard(false); return true; }
  return back();
};

function init() {
  appMode = window.APP_DEFAULT === true || /[?&]app=1\b/.test(location.search) || location.hash === '#app';
  if (appMode) document.body.classList.add('app-mode');
  document.title = `${CLIENT.name} — ${CLIENT.sub}`;
  const bn = document.getElementById('brandName'), bs = document.getElementById('brandSub');
  if (bn) bn.textContent = PLATFORM.name;
  if (bs) bs.textContent = `${CLIENT.name} · White-label build`;
  document.getElementById('brandMark').innerHTML = logoMark();
  document.getElementById('railSearch').addEventListener('input', buildRail);
  document.getElementById('railScrim').addEventListener('click', closeRail);
  document.getElementById('tbMenu').addEventListener('click', () => {
    document.getElementById('rail').classList.add('open');
    document.getElementById('railScrim').classList.add('show');
  });
  document.getElementById('tbPrev').addEventListener('click', () => {
    if (state.screen > 0) go(state.screen - 1, null, { dir: 'pop' });
  });
  document.getElementById('tbNext').addEventListener('click', () => {
    if (state.screen < SCREENS.length - 1) go(state.screen + 1, null, { dir: 'push' });
  });
  document.getElementById('tbBoard').addEventListener('click', () => setBoard(document.getElementById('boardView').hidden));
  document.getElementById('tbFocus').addEventListener('click', () => setBoard(false));
  document.getElementById('tbReset').addEventListener('click', () => {
    state = freshState();
    state.dir = 'fade';
    closeRail();
    render();
    if (!document.getElementById('boardView').hidden) buildBoard();
    showToast('Demo data reset');
  });
  document.getElementById('boardGrid').addEventListener('click', e => {
    const card = e.target.closest('.board-card');
    if (!card) return;
    setBoard(false);
    go(+card.dataset.id, null, { dir: 'fade' });
  });
  window.addEventListener('resize', () => { fitPhone(); });
  const deep = /^#(?:s=)?(\d+)$/.exec(location.hash);
  if (deep) {
    const id = Math.max(0, Math.min(SCREENS.length - 1, +deep[1]));
    state.screen = id;
    state.params = { ...(SCR[id].p || {}) };
    if (state.params.preset !== undefined) applyPreset(state.params.preset);
  }
  buildRail();
  fitPhone();
  render();
  if (location.hash === '#board') setBoard(true);
}

init();
