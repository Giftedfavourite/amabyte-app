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
  if (s.view === 'confirmed') ensureReceipt();
  if (BACKEND_ON && state.user.email) {
    const stale = state.orders !== null && Date.now() - (state.ordersAt || 0) > 15000;
    if ((s.view === 'orders' && !state.ordersError && (state.orders === null || stale)) || ((s.view === 'history' || s.view === 'orderdetails') && state.orders === null && !state.ordersError)) loadOrders(state.orders !== null);
  }
  refreshChrome();
}

function scrollChat() {
  const cb = document.getElementById('chatBody');
  if (cb) cb.scrollTop = cb.scrollHeight;
}

/* ---------------- order receipt (image) ---------------- */
function ensureReceipt() {
  const order = state.lastOrder;
  if (!order || !Array.isArray(order.lines) || !order.lines.length || !window.Receipt) return Promise.resolve(null);
  const k = Receipt.key(order);
  if (state.receipt && state.receipt.key === k && state.receipt.dataUrl) return Promise.resolve(state.receipt);
  if (state.receiptPending && state.receiptPending.key === k) return state.receiptPending.promise;
  const card = document.getElementById('receiptCard');
  const img = document.getElementById('receiptImg');
  if (card) card.classList.remove('failed', 'ready');
  if (img) img.classList.remove('ready');
  const promise = Receipt.build(order).then(r => {
    if (state.receiptPending && state.receiptPending.promise === promise) state.receiptPending = null;
    if (!r || !r.dataUrl) throw new Error('empty receipt');
    state.receipt = r;
    const imgNow = document.getElementById('receiptImg');
    const cardNow = document.getElementById('receiptCard');
    if (imgNow && state.lastOrder === order) {
      imgNow.src = r.dataUrl;
      imgNow.classList.add('ready');
      if (cardNow) { cardNow.classList.add('ready'); cardNow.classList.remove('failed'); }
    }
    return r;
  }).catch(() => {
    if (state.receiptPending && state.receiptPending.promise === promise) state.receiptPending = null;
    const cardNow = document.getElementById('receiptCard');
    if (cardNow) cardNow.classList.add('failed');
    const msg = cardNow && cardNow.querySelector('.rcpt-msg');
    if (msg) msg.textContent = 'Could not design the receipt — tap “Send receipt on WhatsApp” to try again.';
    return null;
  });
  state.receiptPending = { key: k, promise };
  return promise;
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

/* ---------------- cloud session & orders ---------------- */
const ORDERS_VIEWS = ['orders', 'history', 'orderdetails', 'cancel', 'cancelledResult', 'tracking'];

function userFromSession(s) {
  const u = (s && s.user) || {};
  const m = u.user_metadata || {};
  let name = String(m.name || m.full_name || '').trim();
  if (name.indexOf('@') >= 0) name = '';
  return { name, email: u.email || '', phone: m.phone || '', dob: m.dob || '' };
}

function afterAuth(s) {
  state.user = userFromSession(s);
  state.orders = null;
  state.ordersAt = 0;
  state.ordersError = '';
  state.isAdmin = false;
  if (!BACKEND_ON) return Promise.resolve();
  return Cloud.checkAdmin().then(ok => { state.isAdmin = !!ok; }).catch(() => { state.isAdmin = false; });
}

function loadOrders(force) {
  if (!BACKEND_ON || !state.user.email) return Promise.resolve();
  if (state.ordersLoading) return state.ordersLoading;
  if (state.orders !== null && !force) return Promise.resolve();
  state.ordersError = '';
  const p = Cloud.myOrders().then(list => {
    state.ordersLoading = null;
    state.orders = Array.isArray(list) ? list : [];
    state.ordersAt = Date.now();
    if (ORDERS_VIEWS.includes(SCR[state.screen].view)) rerender();
  }).catch(err => {
    state.ordersLoading = null;
    state.ordersError = (err && err.message) || 'Please check your connection and try again.';
    if (ORDERS_VIEWS.includes(SCR[state.screen].view)) rerender();
  });
  state.ordersLoading = p;
  return p;
}

function latestOrderCode() {
  const list = realOrders();
  if (list.length && list[0].code) return list[0].code;
  return state.lastOrder && state.lastOrder.no ? state.lastOrder.no : '';
}

function resetToGuest(screen, msg) {
  state = freshState();
  state.screen = screen;
  state.dir = 'fade';
  closeRail();
  render();
  if (msg) showToast(msg);
}

/* ---------------- chat ---------------- */
let chatTimer = null;
function botReply(text) {
  const t = text.toLowerCase();
  const code = latestOrderCode();
  const ref = code ? `#${code}` : 'your order';
  if (/cancel/.test(t)) return 'I can help with that. Open My Orders, tap Cancel Order and pick a reason — your refund will follow within 3–5 business days.';
  if (/refund/.test(t)) return 'Refunds are sent back to your original payment method within 3–5 business days. You can track it from Order History.';
  if (/pay|card|charge|bill/.test(t)) return "I'm sorry about the payment trouble. Please check your payment details under Payment Methods and try again.";
  if (/order|where|track|deliver|late|time/.test(t)) return code
    ? `Your order ${ref} is being prepared and should arrive in about 25 minutes. You can follow it in My Orders.`
    : 'You have no active order right now — browse the menu and we will get your food on the way.';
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
    if (el.dataset.order) params.order = el.dataset.order;
    closeRail();
    const id = +el.dataset.id;
    if (id === 15 && el.dataset.order) state.cancelOrderId = el.dataset.order;
    go(id, params);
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
  'logout-ask'() { state.modal = 'logout'; rerender(); },
  'toast'(el) { showToast(el.dataset.msg || ''); },

  /* auth */
  'toggle-pw'() { state.ui.showPw = !state.ui.showPw; rerender(); },
  'toggle-remember'() { state.ui.remember = !state.ui.remember; rerender(); },
  'login-go'() {
    const email = (state.form['login.id'] || '').trim();
    const pw = state.form['login.pw'] || '';
    if (!BACKEND_ON) {
      showToast(email.includes('@') ? 'Welcome back!' : 'Welcome back!');
      go(11);
      return;
    }
    if (state.busy) return;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showToast('Enter the email address you signed up with');
    if (!pw) return showToast('Enter your password');
    state.busy = 'login';
    rerender();
    Cloud.signIn(email, pw, state.ui.remember !== false).then(s => afterAuth(s).then(() => {
      state.busy = null;
      const first = (state.user.name || '').split(' ')[0];
      showToast(first ? `Welcome back, ${first}!` : 'Welcome back!');
      const dest = state.returnTo || 11;
      state.returnTo = null;
      go(dest, null, { dir: 'fade' });
    })).catch(err => {
      state.busy = null;
      rerender();
      showToast(Cloud.friendly(err));
    });
  },
  'forgot-pw'() {
    const email = (state.form['login.id'] || '').trim();
    if (!BACKEND_ON) return go(29);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showToast('Enter your email above first, then tap Forgot Password');
    if (state.busy) return;
    state.busy = 'forgot';
    rerender();
    Cloud.recover(email).then(() => {
      state.busy = null;
      rerender();
      showToast('Password reset link sent — check your email');
    }).catch(err => {
      state.busy = null;
      rerender();
      showToast(Cloud.friendly(err));
    });
  },
  'social-login'() {
    if (BACKEND_ON) return showToast('Use your email and password to log in');
    showToast('Signed in successfully');
    go(11, null, { dir: 'fade' });
  },
  'signup-go'() {
    const f = state.form, u = state.user;
    if (BACKEND_ON) {
      const name = (f['signup.name'] || '').trim(), email = (f['signup.email'] || '').trim(), phone = (f['signup.phone'] || '').trim(), pw = f['signup.pw'] || '';
      if (!name) return showToast('Enter your full name');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showToast('Enter a valid email address');
      if (digits(phone).length < 10) return showToast('Enter a valid mobile number');
      if (pw && pw.length < 8) return showToast('Password must be at least 8 characters');
      if (pw && !f['setpw.pw']) f['setpw.pw'] = pw;
      go(8);
      return;
    }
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
    const f = state.form;
    const pw = f['setpw.pw'] || f['signup.pw'] || '', cf = f['setpw.cf'] || '';
    if (pw.length < 8) return showToast('Use at least 8 characters');
    if (!/[A-Z]/.test(pw) || !/[0-9]/.test(pw)) return showToast('Add an uppercase letter and a number');
    if (pw !== cf) return showToast('Passwords do not match');
    if (!BACKEND_ON) { showToast('Password created'); go(9); return; }
    if (state.busy) return;
    if (state.pwReset) {
      state.busy = 'pw';
      rerender();
      Cloud.updateUser({ password: pw }).then(() => {
        state.busy = null;
        state.pwReset = false;
        delete f['setpw.pw']; delete f['setpw.cf'];
        showToast('Password updated — you are logged in');
        go(11, null, { dir: 'fade' });
      }).catch(err => {
        state.busy = null;
        rerender();
        showToast(Cloud.friendly(err));
      });
      return;
    }
    const email = (f['signup.email'] || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Enter a valid email address'); go(7); return; }
    const meta = { name: (f['signup.name'] || '').trim(), phone: (f['signup.phone'] || '').trim(), dob: (f['signup.dob'] || '').trim() };
    state.busy = 'signup';
    rerender();
    Cloud.signUp(email, pw, meta).then(res => {
      if (res.session) {
        return afterAuth(res.session).then(() => {
          state.busy = null;
          ['signup.name', 'signup.pw', 'signup.email', 'signup.phone', 'signup.dob', 'setpw.pw', 'setpw.cf'].forEach(k => delete f[k]);
          showToast('Account created — welcome!');
          const dest = state.returnTo || 11;
          state.returnTo = null;
          go(dest, null, { dir: 'fade' });
        });
      }
      state.busy = null;
      ['signup.name', 'signup.pw', 'signup.email', 'signup.phone', 'signup.dob', 'setpw.pw', 'setpw.cf'].forEach(k => delete f[k]);
      showToast('Account created — check your email to confirm, then log in');
      go(5, null, { dir: 'fade' });
    }).catch(err => {
      state.busy = null;
      rerender();
      showToast(Cloud.friendly(err));
    });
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
    if (state.busy) return;
    if (!BACKEND_ON) {
      const t = cartTotals(), first = state.cart[0], d = DISHES[first.id];
      const addr = state.addresses[state.address];
      const pm = PAY_METHODS[state.payMethod] || PAY_METHODS[0] || { name: 'Pay on Delivery' };
      state.lastOrder = {
        no: '0094711',
        lines: state.cart.map(it => { const x = DISHES[it.id]; return { name: x.name, qty: it.qty, opt: it.opt || '', total: cartUnit(it) * it.qty }; }),
        t, addr: addr ? addr.line : '', payment: pm.name,
        name: state.user.name || 'Customer', phone: state.user.phone || '', email: state.user.email || '',
        at: new Date().toISOString(),
      };
      state.receipt = null; state.receiptPending = null;
      state.ordersActive.unshift({
        dish: first.id, name: state.cart.length > 1 ? `${d.name} + ${state.cart.length - 1} more` : d.name,
        price: t.total, qty: 1, img: d.img, date: 'Just now', note: 'Order placed · Preparing', status: 'active',
      });
      state.cart = [];
      showToast('Payment successful');
      go(36);
      return;
    }
    if (!state.user.email) {
      state.returnTo = 35;
      showToast('Log in or create an account to place your order');
      go(5);
      return;
    }
    if (!(state.user.name || '').trim()) {
      state.returnTo = 35;
      showToast('Add your full name so the kitchen knows who is ordering');
      go(20);
      return;
    }
    const t = cartTotals();
    const addr = state.addresses[state.address];
    const pm = PAY_METHODS[state.payMethod] || PAY_METHODS[0] || { key: 'delivery', name: 'Pay on Delivery' };
    const items = state.cart.map(it => {
      const d = DISHES[it.id], unit = cartUnit(it);
      return { id: it.id, name: d.name, qty: it.qty, opt: it.opt || '', optPrice: it.optPrice || 0, unit, total: unit * it.qty, img: d.img };
    });
    const addrText = addr ? [`${addr.label}${addr.tag ? ' · ' + addr.tag : ''}`, addr.line].filter(Boolean).join(' — ') : '';
    const payload = {
      client_id: CLIENT.id,
      user_id: Cloud.userId(),
      customer_name: state.user.name.trim(),
      customer_email: state.user.email,
      customer_phone: state.user.phone || '',
      address: addrText || 'Address to be confirmed',
      note: '',
      payment_method: `${pm.name}${pm.key === 'visa' && state.card ? ' •••• ' + state.card.last4 : ''}`,
      items, subtotal: t.sub, vat: t.tax, delivery: t.del, total: t.total,
    };
    state.busy = 'order';
    rerender();
    Cloud.createOrder(payload).then(created => {
      state.busy = null;
      if (Array.isArray(state.orders)) state.orders.unshift(created); else { state.orders = [created]; state.ordersAt = Date.now(); }
      state.lastOrder = {
        id: created.id, no: created.code || '',
        lines: items.map(i => ({ name: i.name, qty: i.qty, opt: i.opt, total: i.total })),
        t, addr: addrText || (addr ? addr.line : ''), payment: payload.payment_method,
        name: payload.customer_name, phone: payload.customer_phone, email: payload.customer_email,
        at: created.created_at || new Date().toISOString(),
      };
      state.receipt = null; state.receiptPending = null;
      state.cancelOrderId = created.id;
      state.cart = [];
      showToast(`Order ${created.code || ''} placed`.replace(/\s+/g, ' ').trim());
      go(36);
    }).catch(err => {
      state.busy = null;
      rerender();
      showToast(Cloud.friendly(err));
    });
  },
  'send-receipt'() {
    const order = state.lastOrder;
    if (!order || !Array.isArray(order.lines) || !order.lines.length || !window.Receipt) return showToast('Order details are not available');
    if (state.busy === 'receipt') return;
    state.busy = 'receipt';
    ensureReceipt().then(r => {
      state.busy = null;
      if (!r) return showToast('Could not create the receipt image — please try again');
      return Receipt.share(r, order).then(res => {
        if (res === 'shared') showToast('Receipt ready — pick WhatsApp to send it');
        else if (res === 'saved') showToast('Receipt image saved — attach it in WhatsApp');
        else if (res === 'failed') showToast('Could not share the receipt — please try again');
      });
    }).catch(() => {
      state.busy = null;
      showToast('Could not create the receipt image — please try again');
    });
  },

  /* orders */
  'orders-tab'(el) {
    state.params = { tab: el.dataset.tab };
    rerender();
    if (BACKEND_ON && state.user.email) loadOrders(true);
  },
  'refresh-orders'() {
    state.ordersError = '';
    rerender();
    loadOrders(true);
  },
  'cancel-reason'(el) { state.ui.cancelReason = +el.dataset.i; rerender(); },
  'cancel-submit'(el) {
    const dest = el.dataset.yellow === '1' ? 71 : 16;
    if (!BACKEND_ON) {
      if (state.ordersActive.length) {
        const o = state.ordersActive.shift();
        state.cancelledExtra.unshift({ ...o, status: 'cancelled', note: 'Cancelled by you', date: 'Just now' });
      }
      showToast('Order cancelled');
      go(dest);
      return;
    }
    if (state.busy) return;
    const list = realOrders();
    const id = el.dataset.order || state.cancelOrderId || (list.find(o => ['new', 'preparing'].includes(o.status)) || {}).id;
    const target = list.find(o => o.id === id);
    if (!target) { showToast('No active order to cancel'); go(14); return; }
    const extra = (state.form['cancel.note'] || '').trim();
    const reason = `${CANCEL_REASONS[state.ui.cancelReason ?? 0] || 'Cancelled by customer'}${extra ? ' — ' + extra : ''}`;
    state.busy = 'cancel';
    rerender();
    Cloud.cancelOrder(id, reason).then(updated => {
      state.busy = null;
      delete state.form['cancel.note'];
      if (!updated) {
        showToast('This order can no longer be cancelled — it is already on its way');
        state.orders = null;
        go(14);
        return;
      }
      const idx = state.orders.findIndex(o => o.id === id);
      if (idx >= 0) state.orders[idx] = updated;
      const card = orderToCard(updated);
      state.cancelledExtra.unshift(Object.assign({}, card, { total: card.price, price: card.price, qty: 1 }));
      showToast('Order cancelled');
      go(dest);
    }).catch(err => {
      state.busy = null;
      rerender();
      showToast(Cloud.friendly(err));
    });
  },
  'rate'(el) { state.ui.rating = +el.dataset.n; rerender(); },
  'review-cancel'() { if (!back()) go(17); },
  'review-submit'() { showToast('Thanks for your review!'); go(17); },
  'rate-delivery'(el) { state.ui.deliveryRating = +el.dataset.n; rerender(); },
  'reorder'(el) {
    if (el.dataset.order && BACKEND_ON) {
      const raw = realOrders().find(o => o.id === el.dataset.order);
      if (raw && addOrderToCart(raw)) {
        showToast('Items added to cart');
        go(33);
        return;
      }
    }
    const id = el.dataset.dish, qty = +(el.dataset.qty || 1);
    if (!DISHES[id]) return;
    addToCart(id, qty);
    showToast(`${DISHES[id].name} added to cart`);
    go(33);
  },
  'reorder-order'(el) {
    const list = BACKEND_ON ? realOrders().filter(o => o.status === 'delivered' || o.status === 'cancelled').map(orderToHistory) : HISTORY;
    const h = list[+el.dataset.idx || 0];
    if (!h) return;
    if (h.raw) {
      if (!addOrderToCart(h.raw)) return showToast('Those dishes are no longer on the menu');
    } else {
      h.items.forEach(it => addToCart(it.dish, it.qty));
    }
    showToast('Items added to cart');
    go(33);
  },

  /* profile, addresses, payments */
  'profile-save'() {
    const f = state.form, u = state.user;
    if (!BACKEND_ON) {
      ['name', 'dob', 'email', 'phone'].forEach(k => { const v = f['profile.' + k]; if (v != null && String(v).trim()) u[k] = String(v).trim(); });
      const dest = state.returnTo;
      if (dest) { state.returnTo = null; showToast('Profile updated'); go(dest); return; }
      showToast('Profile updated');
      rerender();
      return;
    }
    if (state.busy) return;
    const name = (f['profile.name'] ?? u.name ?? '').trim();
    const dob = (f['profile.dob'] ?? u.dob ?? '').trim();
    const phone = (f['profile.phone'] ?? u.phone ?? '').trim();
    if (name.length < 2) return showToast('Please enter your full name');
    if (phone && phone.replace(/\D/g, '').length < 10) return showToast('Enter a valid mobile number');
    state.busy = 'profile';
    rerender();
    Cloud.updateMeta({ name, phone, dob }).then(() => {
      state.busy = null;
      u.name = name; u.phone = phone; u.dob = dob;
      delete f['profile.name']; delete f['profile.dob']; delete f['profile.phone'];
      const dest = state.returnTo;
      if (dest) { state.returnTo = null; showToast('Profile updated'); go(dest); return; }
      rerender();
      showToast('Profile updated');
    }).catch(err => {
      state.busy = null;
      rerender();
      showToast(Cloud.friendly(err));
    });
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
    if (!BACKEND_ON) {
      state = freshState();
      state.screen = 1; state.dir = 'fade';
      render();
      showToast('Account deleted');
      return;
    }
    if (state.busy) return;
    state.busy = 'delete';
    state.modal = null;
    rerender();
    Cloud.deleteAccount().then(() => {
      state.busy = null;
      resetToGuest(1, 'Account deleted');
    }).catch(err => {
      state.busy = null;
      rerender();
      showToast(Cloud.friendly(err));
    });
  },
  'change-pw'() {
    const f = state.form, cur = f['pwset.cur'] || '', pw = f['pwset.new'] || '', cf = f['pwset.cf'] || '';
    if (!cur) return showToast('Enter your current password');
    if (pw.length < 8) return showToast('New password must be at least 8 characters');
    if (pw !== cf) return showToast('Passwords do not match');
    if (!BACKEND_ON) {
      delete f['pwset.cur']; delete f['pwset.new']; delete f['pwset.cf'];
      rerender();
      showToast('Password updated');
      return;
    }
    if (state.busy) return;
    state.busy = 'pw';
    rerender();
    Cloud.changePassword(cur, pw).then(() => {
      state.busy = null;
      delete f['pwset.cur']; delete f['pwset.new']; delete f['pwset.cf'];
      rerender();
      showToast('Password updated');
    }).catch(err => {
      state.busy = null;
      rerender();
      showToast(Cloud.friendly(err));
    });
  },
  'logout-yes'() {
    if (BACKEND_ON) {
      const done = () => resetToGuest(5, 'Logged out');
      const s = Cloud.session();
      const p = s ? Cloud.signOut() : null;
      if (p && p.catch) p.catch(() => {}).then(done); else done();
      return;
    }
    state = freshState();
    state.screen = 5; state.dir = 'fade';
    render();
    showToast('Logged out');
  },
  'open-admin'() {
    closeRail();
    const q = /[?&]client=([\w-]+)/.exec(location.search);
    location.href = 'admin.html' + (q ? `?client=${encodeURIComponent(q[1])}` : '');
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
  setInterval(() => {
    const t = clockText();
    document.querySelectorAll('#screenHost .statusbar > span:first-child').forEach(el => {
      if (el.textContent !== t) el.textContent = t;
    });
  }, 10000);
  if (BACKEND_ON) bootCloud(!!deep);
}

function bootCloud(hasDeepLink) {
  const hash = location.hash || '';
  if (/[#&]type=recovery\b/.test(hash) && /access_token=/.test(hash)) {
    try { Cloud.sessionFromHash(hash); } catch (e) {}
    state.pwReset = true;
    state.screen = 8;
    state.params = {};
    state.dir = 'fade';
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    render();
    return;
  }
  Cloud.session().then(s => {
    if (!s || !s.user) return;
    state.user = userFromSession(s);
    const view = SCR[state.screen].view;
    if (state.screen === 0 && !hasDeepLink && view === 'splash') {
      state.screen = 11;
      state.dir = 'fade';
    }
    render();
    loadOrders(true);
    Cloud.checkAdmin().then(ok => {
      state.isAdmin = !!ok;
      if (state.isAdmin && (view === 'home' || view === 'drawer' || view === 'settings')) rerender();
    }).catch(() => {});
  }).catch(() => {});
}

init();
