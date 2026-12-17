'use strict';
/* AmaByte Cloud — real backend layer (Supabase Auth + database REST API over plain fetch, no SDK).
   Configured per client via window.BACKEND = { url, anonKey } in clients/<slug>.js.
   When it is not configured the app stays in offline demo mode (Cloud.configured() === false). */
window.Cloud = (function () {
  let cur = null;
  let loaded = false;

  const cfg = () => window.BACKEND || {};
  const base = () => String(cfg().url || '').trim().replace(/\/+$/, '');
  const key = () => String(cfg().anonKey || '').trim();
  const clientId = () => (window.CLIENT && window.CLIENT.id) || window.CLIENT_ID || 'amabyte';
  const keyName = () => 'amabyte.session.' + clientId();

  function configured() {
    return /^https?:\/\//i.test(base()) && key().length > 20;
  }

  /* ---------- session persistence ---------- */
  function readRaw() {
    try {
      const s = window.sessionStorage.getItem(keyName());
      if (s) { const o = JSON.parse(s); o.__remember = false; return o; }
    } catch (e) {}
    try {
      const s = window.localStorage.getItem(keyName());
      if (s) { const o = JSON.parse(s); o.__remember = true; return o; }
    } catch (e) {}
    return null;
  }
  function writeSession(s, remember) {
    if (!s) return;
    const copy = Object.assign({}, s, { __remember: remember !== false });
    try { window.sessionStorage.removeItem(keyName()); } catch (e) {}
    try { window.localStorage.removeItem(keyName()); } catch (e) {}
    try {
      if (copy.__remember) window.localStorage.setItem(keyName(), JSON.stringify(copy));
      else window.sessionStorage.setItem(keyName(), JSON.stringify(copy));
    } catch (e) {}
  }
  function clearSession() {
    cur = null; loaded = true;
    try { window.localStorage.removeItem(keyName()); } catch (e) {}
    try { window.sessionStorage.removeItem(keyName()); } catch (e) {}
  }
  function fromToken(data, remember) {
    const s = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + (Number(data.expires_in) || 3600)),
      user: data.user || null,
    };
    writeSession(s, remember);
    cur = Object.assign({}, s, { __remember: remember !== false });
    loaded = true;
    return cur;
  }

  /* ---------- low-level HTTP ---------- */
  async function api(path, opts) {
    opts = opts || {};
    if (!configured()) { const e = new Error('Backend is not configured'); e.code = 'noconfig'; throw e; }
    const headers = { apikey: key(), 'Content-Type': 'application/json' };
    if (opts.token) headers.Authorization = 'Bearer ' + opts.token;
    if (opts.prefer) headers.Prefer = opts.prefer;
    if (opts.headers) Object.assign(headers, opts.headers);
    let res;
    try {
      res = await fetch(base() + path, {
        method: opts.method || 'GET',
        headers,
        body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      });
    } catch (err) {
      const e = new Error('Network error — check your internet connection and try again.');
      e.code = 'network';
      throw e;
    }
    const text = await res.text();
    let data = null;
    if (text) { try { data = JSON.parse(text); } catch (e) { data = text; } }
    if (!res.ok) {
      const raw = data && typeof data === 'object' ? (data.error_description || data.msg || data.message || data.error || data.hint) : '';
      const e = new Error(raw ? String(raw) : 'Request failed (' + res.status + ')');
      e.status = res.status;
      e.code = data && typeof data === 'object' ? (data.error_code || data.code || data.error) : '';
      throw e;
    }
    return data;
  }

  /* ---------- auth ---------- */
  async function refresh(s) {
    if (!s || !s.refresh_token) return null;
    try {
      const remember = s.__remember !== false;
      const data = await api('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: s.refresh_token } });
      if (!data || !data.access_token) { clearSession(); return null; }
      return fromToken(data, remember);
    } catch (e) {
      clearSession();
      return null;
    }
  }

  async function session() {
    if (!configured()) return null;
    if (loaded) {
      if (cur && cur.expires_at && cur.expires_at * 1000 < Date.now() + 30000) return await refresh(cur);
      return cur;
    }
    loaded = true;
    cur = readRaw();
    if (cur && cur.expires_at && cur.expires_at * 1000 < Date.now() + 30000) cur = await refresh(cur);
    return cur;
  }

  function current() { return cur; }
  function userId() { return cur && cur.user ? cur.user.id : null; }
  function userMeta() { return (cur && cur.user && cur.user.user_metadata) || {}; }

  async function signIn(email, password, remember) {
    const data = await api('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } });
    if (!data || !data.access_token) throw new Error('Could not sign in. Please try again.');
    return fromToken(data, remember !== false);
  }

  async function signUp(email, password, meta) {
    const data = await api('/auth/v1/signup', { method: 'POST', body: { email, password, data: meta || {} } });
    if (data && data.access_token) return { session: fromToken(data, true), user: data.user || null };
    const user = (data && data.user) || data || {};
    if (Array.isArray(user.identities) && user.identities.length === 0) {
      const e = new Error('An account with this email already exists. Log in instead.');
      e.code = 'exists';
      throw e;
    }
    return { session: null, user };
  }

  async function signOut() {
    const s = await session();
    clearSession();
    if (s && s.access_token) {
      try { await api('/auth/v1/logout', { method: 'POST', token: s.access_token, body: {} }); } catch (e) {}
    }
  }

  async function updateUser(fields) {
    const s = await session();
    if (!s) throw new Error('Please log in to continue.');
    const body = {};
    if (fields && fields.data) body.data = fields.data;
    if (fields && fields.password) body.password = fields.password;
    const data = await api('/auth/v1/user', { method: 'PUT', token: s.access_token, body });
    if (data && data.id) {
      cur = Object.assign({}, cur, { user: data });
      writeSession(cur, cur.__remember !== false);
    }
    return data;
  }

  async function updateMeta(partial) {
    return updateUser({ data: Object.assign({}, userMeta(), partial || {}) });
  }

  async function changePassword(curPw, newPw) {
    const s = await session();
    if (!s || !s.user || !s.user.email) throw new Error('Please log in to continue.');
    try {
      await signIn(s.user.email, curPw, s.__remember !== false);
    } catch (e) {
      const err = new Error('Your current password is incorrect.');
      err.code = 'badpw';
      throw err;
    }
    return updateUser({ password: newPw });
  }

  async function recover(email) {
    return api('/auth/v1/recover', { method: 'POST', body: { email: email } });
  }

  function sessionFromHash(hash) {
    const h = String(hash || '').replace(/^#/, '');
    if (!h) return null;
    const p = {};
    h.split('&').forEach(kv => { const i = kv.indexOf('='); if (i > 0) p[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
    if (!p.access_token || !p.refresh_token) return null;
    const user = p.user ? (function () { try { return JSON.parse(p.user); } catch (e) { return null; } })() : null;
    return fromToken({
      access_token: p.access_token, refresh_token: p.refresh_token,
      expires_at: Math.floor(Date.now() / 1000) + Number(p.expires_in || 3600), user,
    }, true);
  }

  /* ---------- authenticated REST (PostgREST) ---------- */
  async function rest(path, opts) {
    opts = opts || {};
    let s = await session();
    if (!s) { const e = new Error('Please log in to continue.'); e.status = 401; e.code = 'auth'; throw e; }
    try {
      return await api('/rest/v1' + path, Object.assign({}, opts, { token: s.access_token }));
    } catch (e) {
      if (e.status === 401) {
        const ns = await refresh(s);
        if (ns) return api('/rest/v1' + path, Object.assign({}, opts, { token: ns.access_token }));
      }
      throw e;
    }
  }

  /* ---------- orders (customer) ---------- */
  const q = encodeURIComponent;
  async function createOrder(payload) {
    const rows = await rest('/orders', { method: 'POST', body: payload, prefer: 'return=representation' });
    return Array.isArray(rows) ? rows[0] : rows;
  }
  async function myOrders() {
    const rows = await rest('/orders?select=*&order=created_at.desc&limit=200');
    return Array.isArray(rows) ? rows : [];
  }
  async function cancelOrder(id, reason) {
    const rows = await rest('/orders?id=eq.' + q(id), {
      method: 'PATCH', body: { status: 'cancelled', cancel_reason: reason || '' }, prefer: 'return=representation',
    });
    return Array.isArray(rows) ? (rows[0] || null) : (rows || null);
  }
  async function deleteAccount() {
    await rest('/rpc/delete_own_account', { method: 'POST', body: {} });
    clearSession();
  }

  /* ---------- admin ---------- */
  async function checkAdmin() {
    const s = await session();
    const email = s && s.user && s.user.email ? String(s.user.email).toLowerCase() : '';
    if (!email) return false;
    try {
      const rows = await rest('/admins?select=email&email=eq.' + q(email));
      return Array.isArray(rows) && rows.length > 0;
    } catch (e) {
      return false;
    }
  }
  async function adminOrders() {
    const rows = await rest('/orders?select=*&client_id=eq.' + q(clientId()) + '&order=created_at.desc&limit=500');
    return Array.isArray(rows) ? rows : [];
  }
  async function adminSetStatus(id, status) {
    const rows = await rest('/orders?id=eq.' + q(id), { method: 'PATCH', body: { status }, prefer: 'return=representation' });
    return Array.isArray(rows) ? (rows[0] || null) : (rows || null);
  }

  /* ---------- friendly messages ---------- */
  function friendly(err) {
    const msg = String((err && err.message) || 'Something went wrong. Please try again.');
    const low = msg.toLowerCase();
    if (low.includes('invalid login credentials')) return 'Incorrect email or password.';
    if (low.includes('email not confirmed')) return 'Please confirm your email first (check your inbox), then log in.';
    if (low.includes('already') && (low.includes('registered') || low.includes('exists'))) return 'An account with this email already exists. Log in instead.';
    if (low.includes('unable to validate email') || low.includes('invalid format') || low.includes('is invalid')) return 'Enter a valid email address.';
    if (low.includes('rate limit') || low.includes('too many') || (err && err.status === 429)) return 'Too many attempts. Please wait a minute and try again.';
    if (low.includes('signups not allowed')) return 'New sign-ups are turned off in Supabase (Authentication → Providers → Email).';
    if (low.includes('failed to fetch') || low.includes('network')) return 'Network error — check your internet connection and try again.';
    if (low.includes('row-level security') || low.includes('permission denied')) return 'This action is not allowed for your account.';
    return msg;
  }

  return {
    configured, friendly,
    session, current, userId, userMeta,
    signIn, signUp, signOut, updateUser, updateMeta, changePassword, recover, sessionFromHash,
    createOrder, myOrders, cancelOrder, deleteAccount,
    checkAdmin, adminOrders, adminSetStatus,
  };
})();
