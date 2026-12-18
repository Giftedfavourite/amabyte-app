'use strict';
/* ================= Views: splash, onboarding, auth, home & overlays ================= */

function renderSplash() {
  return `<div class="scr splash"><div class="splash-glow"></div>${statusbar(true)}
    <div class="logo">${logoMark()}</div>
    <div class="splash-name">${esc(CLIENT.name)}</div>
    <div class="splash-tag">${esc(CLIENT.tagline)}</div>
    <div class="splash-by">Powered by ${PLATFORM.name}</div>
    <button class="splash-go" data-act="go" data-id="1" aria-label="Get started">${ic('arrowR')}</button>
  </div>`;
}

function renderWelcome() {
  return `<div class="scr welcome"><div class="welcome-blob b1"></div><div class="welcome-blob b2"></div>${statusbar(false)}
    <div class="welcome-hero">
      <div class="logo lg">${logoMark()}</div>
      <h1>Where Hunger Meets Speed...</h1>
      <p>Fresh meals from the best local kitchens, delivered hot to your door in 25 minutes or less.</p>
      <div class="welcome-dots"><i class="on"></i><i></i><i></i></div>
    </div>
    <div class="welcome-cta">
      <button class="btn btn-navy btn-block" data-act="go" data-id="5">Log In</button>
      <button class="btn btn-cream btn-block" data-act="go" data-id="7">Sign Up</button>
    </div>
  </div>`;
}

const ONB = [
  { img: 'onboard1', icon: 'order', title: 'Order For Food', text: 'Search for your favourite dishes, order in just a few taps and get fresh food delivered straight to your doorstep.' },
  { img: 'onboard2', icon: 'card', title: 'Easy Payment', text: 'Pay securely with the method you prefer — debit card, bank transfer or mobile wallet. Fast and safe every time.' },
  { img: 'onboard3', icon: 'truck', title: 'Fast Delivery', text: 'Hot, fresh and always on time. Track your rider live from the kitchen all the way to your door.' },
];
function renderOnboard(p) {
  const step = p.step || 0, s = ONB[step], last = step === 2;
  const nextId = last ? 5 : (step === 0 ? 3 : 4);
  return `<div class="scr onb">${statusbar()}
    <div class="onb-photo"><img src="${asset(s.img)}" alt="${s.title}"></div>
    <div class="onb-sheet">
      <div class="onb-ic">${ic(s.icon)}</div>
      <h1>${s.title}</h1>
      <p>${s.text}</p>
      <div class="dots">${ONB.map((_, i) => `<i class="${i === step ? 'on' : ''}"></i>`).join('')}</div>
      <button class="btn btn-blue" data-act="go" data-id="${nextId}">${last ? 'Get Started' : 'Next'}</button>
    </div>
  </div>`;
}

function renderLogin(p) {
  const hello = p.variant === 1;
  const idVal = state.form['login.id'] ?? (BACKEND_ON ? '' : 'chinedu.okafor@example.com');
  const pwVal = state.form['login.pw'] ?? (BACKEND_ON ? '' : 'amabyte');
  const busy = state.busy === 'login';
  return `<div class="scr">${hdr(null, {
    back: false,
    extra: `<div class="auth-hero">
      <div class="auth-logo-row"><div class="logo sm">${logoMark()}</div><span class="pill-tag">Welcome!</span></div>
      <h1>${hello ? 'Hello! Log In' : 'Log In'}</h1>
      <p>${hello ? "Good to see you again — sign in and let's get you fed." : 'Welcome back! Sign in to continue ordering your favourites.'}</p>
    </div>`
  })}
    <div class="sheet white" style="padding:22px 20px 24px">
      <div class="fgroup">
        <div><div class="fld-label">Email address</div><div class="field">${ic('mail')}<input data-bind="login.id" type="email" autocomplete="username" placeholder="you@example.com" value="${esc(idVal)}"></div></div>
        <div><div class="fld-label">Password</div><div class="field">${ic('lock')}<input data-bind="login.pw" type="${state.ui.showPw ? 'text' : 'password'}" autocomplete="current-password" placeholder="Enter your password" value="${esc(pwVal)}"><button class="eye" data-act="toggle-pw" aria-label="Toggle password">${ic(state.ui.showPw ? 'eyeOff' : 'eye')}</button></div></div>
      </div>
      <div class="auth-row mt14">
        <label class="check ${state.ui.remember ? 'on' : ''}" data-act="toggle-remember"><i>${ic('check')}</i>Remember me</label>
        ${BACKEND_ON
          ? `<button class="link" data-act="forgot-pw">${state.busy === 'forgot' ? 'Sending…' : 'Forgot Password?'}</button>`
          : `<button class="link" data-act="go" data-id="29">Forgot Password?</button>`}
      </div>
      <button class="btn btn-blue btn-block mt18" data-act="login-go" ${busy ? 'disabled' : ''}>${busy ? 'Logging in…' : 'Log In'}</button>
      <div class="divider mt18">or continue with</div>
      <div class="socials">
        <button class="soc g" data-act="social-login" aria-label="Google">G</button>
        <button class="soc a" data-act="social-login" aria-label="Apple">A</button>
        <button class="soc f" data-act="social-login" aria-label="Facebook">f</button>
      </div>
      <div class="auth-foot">Don't have an account?<button data-act="go" data-id="7">Sign Up</button></div>
    </div>
  </div>`;
}

function renderSignup() {
  const u = state.user;
  return `<div class="scr">${hdr('New Account')}
    <div class="sheet">
      <div class="form-title">Create Your Account</div>
      <p class="form-sub">Join ${esc(CLIENT.name)} and get your first delivery fee on us.</p>
      <div class="fgroup mt10">
        ${fInput('Full name', 'user', 'signup.name', state.form['signup.name'] ?? u.name)}
        ${fInput('Password', 'lock', 'signup.pw', state.form['signup.pw'] ?? '', 'password')}
        ${fInput('Email', 'mail', 'signup.email', state.form['signup.email'] ?? u.email, 'email')}
        ${fInput('Mobile Number', 'phone', 'signup.phone', state.form['signup.phone'] ?? u.phone, 'tel')}
        ${fInput('Date of birth', 'clock', 'signup.dob', state.form['signup.dob'] ?? u.dob)}
      </div>
      <div class="foot-cta">
        <button class="btn btn-blue btn-block" data-act="signup-go">Sign Up</button>
        <div class="auth-foot" style="margin-top:0;padding-top:2px">Already have an account?<button data-act="go" data-id="5">Log In</button></div>
      </div>
    </div>
  </div>`;
}

const pwScore = pw => (pw.length >= 8 ? 1 : 0) + (/[A-Z]/.test(pw) ? 1 : 0) + (/[0-9]/.test(pw) ? 1 : 0) + (/[^A-Za-z0-9]/.test(pw) ? 1 : 0);

function renderSetpassword() {
  const pw = state.form['setpw.pw'] || '', cf = state.form['setpw.cf'] || '', score = pwScore(pw);
  const rule = (ok, txt) => `<span class="${ok ? 'ok' : ''}">${ic(ok ? 'check' : 'info')}${txt}</span>`;
  return `<div class="scr">${hdr('Set Password')}
    <div class="sheet">
      <div class="form-title">Create a new password</div>
      <p class="form-sub">Your new password must be different from passwords you have used before.</p>
      <div class="fgroup mt10">
        <div>
          <div class="fld-label">Password</div>
          <div class="field">${ic('lock')}<input data-bind="setpw.pw" type="password" placeholder="Enter new password" value="${esc(pw)}"></div>
          <div class="pw-meter mt10" id="pwMeter">${[0, 1, 2, 3].map(i => `<i class="${i < score ? 'on' : ''}"></i>`).join('')}</div>
        </div>
        <div><div class="fld-label">Confirm Password</div><div class="field">${ic('lock')}<input data-bind="setpw.cf" type="password" placeholder="Re-enter new password" value="${esc(cf)}"></div></div>
        <div class="pw-list" id="pwRules">
          ${rule(pw.length >= 8, 'At least 8 characters')}
          ${rule(/[A-Z]/.test(pw), 'One uppercase letter')}
          ${rule(/[0-9]/.test(pw), 'At least one number')}
          ${rule(pw && pw === cf, 'Passwords match')}
        </div>
      </div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="setpw-go" ${state.busy === 'signup' || state.busy === 'pw' ? 'disabled' : ''}>${state.pwReset ? (state.busy === 'pw' ? 'Updating…' : 'Save New Password') : (state.busy === 'signup' ? 'Creating account…' : 'Create New Password')}</button></div>
    </div>
  </div>`;
}

function renderFingerprint(p) {
  const blue = !!p.blue;
  return `<div class="scr fp">${statusbar()}
    <h1>Set Your Fingerprint</h1>
    <p>${blue ? `Fingerprint added! Use it to unlock ${esc(CLIENT.name)} and confirm payments in a single touch.` : 'Add a fingerprint to make your account more secure and sign in faster.'}</p>
    <div class="fp-art ${blue ? 'blue' : 'black'}"><div class="fp-ring r2"></div><div class="fp-ring"></div>${FP_SVG}</div>
    <div class="fp-cta">
      ${blue
        ? `<button class="btn btn-blue btn-block" data-act="go" data-id="11">Continue</button>`
        : `<button class="btn btn-blue btn-block" data-act="fp-use">Use Fingerprint</button><button class="fp-skip" data-act="go" data-id="11">Skip for now</button>`}
    </div>
  </div>`;
}

/* ---------------- home ---------------- */
function renderHome(p = {}) {
  const v = p.variant || 0;
  const cartN = state.cart.reduce((s, it) => s + it.qty, 0);
  const first = String(state.user.name || '').trim().split(/\s+/)[0] || '';
  const hour = new Date().getHours();
  const evening = v ? true : hour >= 17;
  const greet = evening ? 'Good Evening' : hour >= 12 ? 'Good Afternoon' : 'Good Morning';
  const sub = evening
    ? (first ? `Good evening, ${first}! What's for dinner tonight?` : "Good evening! What's for dinner tonight?")
    : (first ? `Hey, ${first}! What would you like to eat today?` : 'Hey there! What would you like to eat today?');
  const cards = v ? HOME_REC : HOME_CARDS;
  const catScreens = [57, 58, 59, 60, 61];
  const promoMain = Object.assign({ off: '30% OFF', title: 'Get 30% OFF on your first order', sub: `Use code ${CLIENT.promoCode || 'SAVE30'} at checkout` }, CLIENT.promos.main || {});
  const promoAlt = Object.assign({ off: '-30%', title: `Free delivery on orders over ${money(FREE_DELIVERY_FROM)}`, sub: 'Today only · Limited offer' }, CLIENT.promos.alt || {});
  const promo = v ? promoAlt : promoMain;
  return `<div class="scr home">${p.bare ? '' : ''}
    <div class="home-top">
      ${statusbar()}
      <div class="home-tools">
        <button class="search-pill" data-act="go" data-id="38"><span class="txt">Search dishes, drinks…</span><span class="go">${ic('filter')}</span></button>
        <button class="rbtn" data-act="go" data-id="31" aria-label="Notifications">${ic('bell')}<span class="ndot"></span></button>
        <button class="rbtn" data-act="go" data-id="62" aria-label="Favorites">${ic('heart')}</button>
        <button class="rbtn" data-act="cart-go" aria-label="Cart">${ic('bag')}${cartN ? `<span class="ncount">${cartN}</span>` : ''}</button>
      </div>
      <div class="home-greet"><div><h1>${greet}</h1><p>${sub}</p></div><button class="home-ava" data-act="go" data-id="12" aria-label="Account menu"><img src="${asset('avatar')}" alt=""></button></div>
    </div>
    <div class="sheet home-sheet">
      <div class="scroll-area">
        <div class="cats">
          ${CATS.slice(0, 5).map((c, i) => `<button class="cat-btn" data-act="go" data-id="${catScreens[i]}"><span class="cat-ic">${CAT_IC[c.icon]}</span><span>${c.name}</span></button>`).join('')}
        </div>
        <div class="home-rule"></div>
        <div class="sec-head"><h2>${v ? 'Recommended' : 'Best Seller'}</h2><button data-act="go" data-id="${v ? 55 : 53}">See All ${ic('chev')}</button></div>
        <div class="hscroll">
          ${cards.map(c => `<button class="hcard" data-act="go" data-id="${DISHES[c.dish].detail}" data-dish="${c.dish}"><span class="him"><img src="${asset(c.img)}" alt="${c.name}"></span><h3>${c.name}</h3><div class="hmeta"><span class="stars">${starsHTML(4.8)}</span><b>${money(c.price)}</b></div></button>`).join('')}
        </div>
        <button class="promo ${v ? 'alt' : ''}" data-act="go" data-id="${v ? 11 : 56}">
          <div class="p-off">${esc(promo.off)}</div>
          <div class="p-txt"><b>${esc(promo.title)}</b><span>${esc(promo.sub)}</span></div>
          <span class="p-go">${ic('chev')}</span>
        </button>
        <div class="sec-head"><h2>${v ? 'Best Seller' : 'Recommended'}</h2><button data-act="go" data-id="${v ? 53 : 55}">See All ${ic('chev')}</button></div>
        <div class="hscroll">
          ${(v ? HOME_CARDS : HOME_REC).map(c => `<button class="hcard" data-act="go" data-id="${DISHES[c.dish].detail}" data-dish="${c.dish}"><span class="him"><img src="${asset(c.img)}" alt="${c.name}"></span><h3>${c.name}</h3><div class="hmeta"><span class="stars">${starsHTML(4.7)}</span><b>${money(c.price)}</b></div></button>`).join('')}
        </div>
      </div>
    </div>
    ${bnav('home')}
    ${p.overlay || ''}
  </div>`;
}

function drawerHTML() {
  const item = (icon, label, id, danger = false) => `<button class="drawer-item ${danger ? 'danger' : ''}" data-act="go" data-id="${id}"><span class="dic">${ic(icon)}</span>${label}</button>`;
  const signedIn = !!state.user.email;
  const name = String(state.user.name || '').trim();
  return `<div class="overlay">
    <button class="scrim" data-act="close-drawer" aria-label="Close menu"></button>
    <aside class="drawer">
      <div class="drawer-head"><img src="${asset('avatar')}" alt=""><div><b>${esc(name || (signedIn ? 'My Account' : 'Welcome'))}</b><span>${esc(state.user.email || 'Log in or sign up')}</span></div></div>
      <div class="drawer-menu">
        ${signedIn ? '' : item('user', 'Log In / Sign Up', 5)}
        ${item('order', 'My Orders', 14)}
        ${state.isAdmin ? `<button class="drawer-item" data-act="open-admin"><span class="dic">${ic('shield')}</span>Admin Dashboard</button>` : ''}
        ${item('user', 'My Profile', 20)}
        ${item('pin', 'Delivery Address', 21)}
        ${item('card', 'Payment Methods', 23)}
        ${item('phone', 'Contact Us', 25)}
        ${item('help', 'Help & FAQs', 26)}
        ${item('sliders', 'Settings', 27)}
      </div>
      ${signedIn ? `<div class="drawer-menu" style="flex:none;padding-top:0">${item('logout', 'Log Out', 30, true)}</div>` : ''}
      <div class="drawer-foot">Powered by ${PLATFORM.name} · v${PLATFORM.version}</div>
    </aside>
  </div>`;
}

function notifHTML() {
  return `<div class="overlay">
    <button class="scrim" data-act="close-overlay" aria-label="Close notifications"></button>
    <aside class="npanel">
      <div class="hdr-row"><button class="hdr-back" data-act="close-overlay" aria-label="Close">${ic('back')}</button><h2>Notifications</h2></div>
      ${NOTIFICATIONS.map(n => `<button class="nitem" data-act="notif-open"><span class="nic">${ic(n.ic)}</span><span style="flex:1;min-width:0"><b>${n.title}</b><p>${n.text}</p><time>${n.time}</time></span></button>`).join('')}
      <div class="npanel-foot"><button data-act="notif-read">Mark all as read</button></div>
    </aside>
  </div>`;
}

function logoutModalHTML() {
  return `<div class="modal-wrap">
    <button class="scrim" data-act="modal-close" aria-label="Close"></button>
    <div class="modal-sheet">
      <div class="grab"></div>
      <div class="big-ic" style="background:var(--orange-l);color:var(--orange);margin-bottom:6px">${ic('logout')}</div>
      <h3>Log Out</h3>
      <p>Are you sure you want to log out of your account?</p>
      <div class="modal-actions">
        <button class="btn btn-dark" data-act="modal-close">Cancel</button>
        <button class="btn btn-blue" data-act="logout-yes">Yes, logout</button>
      </div>
    </div>
  </div>`;
}

function renderDrawer() { return renderHome({ variant: 0, overlay: drawerHTML() }); }
function renderNotifications() { return renderHome({ variant: 0, overlay: notifHTML() }); }
function renderLogout() { return renderHome({ variant: 0, overlay: drawerHTML() + logoutModalHTML() }); }
