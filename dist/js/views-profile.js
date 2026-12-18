'use strict';
/* ================= Views: profile, addresses, payments, settings, help & chat ================= */

function renderProfile() {
  const u = state.user;
  const val = (k, d) => state.form[k] ?? d;
  const name = String(u.name || '').trim();
  const needName = BACKEND_ON && !name;
  return `<div class="scr">${hdr('My Profile')}
    <div class="sheet">
      <div class="profile-avatar">
        <img src="${asset('avatar')}" alt="${esc(name || 'Avatar')}">
        <button class="cam" data-act="toast" data-msg="Choose a new photo" aria-label="Change photo">${ic('cam')}</button>
      </div>
      <div class="form-title" style="text-align:center">${esc(name || 'My Profile')}</div>
      <p class="form-sub" style="text-align:center">${needName ? 'Add your full name so the kitchen knows who the order is from.' : 'Keep your personal details up to date.'}</p>
      <div class="fgroup mt10">
        ${fInput('Full name', 'user', 'profile.name', val('profile.name', u.name))}
        ${fInput('Date of birth', 'clock', 'profile.dob', val('profile.dob', u.dob))}
        ${fInput('Email', 'mail', 'profile.email', val('profile.email', u.email), 'email')}
        ${fInput('Mobile Number', 'phone', 'profile.phone', val('profile.phone', u.phone), 'tel')}
      </div>
      <div class="foot-cta">
        <button class="btn btn-blue btn-block" data-act="profile-save" ${state.busy === 'profile' ? 'disabled' : ''}>${state.busy === 'profile' ? 'Saving…' : 'Save Changes'}</button>
        ${!BACKEND_ON || u.email ? `<button class="btn btn-logout btn-block" data-act="logout-ask">${ic('logout')} Log Out</button>` : ''}
      </div>
    </div>
    ${state.modal === 'logout' ? logoutModalHTML() : ''}
  </div>`;
}

/* ---------------- addresses ---------------- */
function renderAddress() {
  return `<div class="scr">${hdr('Delivery Address')}
    <div class="sheet">
      <div class="form-title">My Addresses</div>
      <p class="form-sub">Select the address where you want your order delivered.</p>
      <div class="stack mt10">
        ${state.addresses.map((a, i) => `<button class="addr-card ${state.address === i ? 'on' : ''}" data-act="select-address" data-i="${i}">
          <span class="aic">${ic('pin')}</span>
          <span style="flex:1;min-width:0"><b>${esc(a.label)}${a.tag ? `<span class="tag">${esc(a.tag)}</span>` : ''}</b><p>${esc(a.line)}</p></span>
          <span class="pick">${ic('check')}</span>
        </button>`).join('')}
      </div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="go" data-id="22">${ic('plus')} Add New Address</button></div>
    </div>
  </div>`;
}

function renderAddAddress() {
  const val = (k, d) => state.form[k] ?? d;
  return `<div class="scr">${hdr('Add New Address')}
    <div class="sheet">
      <div class="form-title">Add New Address</div>
      <p class="form-sub">Tell us where to deliver your next delicious meal.</p>
      <div class="fgroup mt10">
        ${fInput('Address label', 'pin', 'addr.label', val('addr.label', ''))}
        ${fInput('Street address', 'home', 'addr.line', val('addr.line', ''))}
        ${fInput('City / State / Area', 'globe', 'addr.city', val('addr.city', ''))}
      </div>
      <div class="fld-label mt14">Save as</div>
      <div class="chips mt6">
        ${['Home', 'Office', 'Other'].map((t, i) => `<button class="chip ${(state.form['addr.tag'] ?? 'Home') === t ? 'on' : ''}" data-act="addr-tag" data-t="${t}">${t}</button>`).join('')}
      </div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="add-address">Save Address</button></div>
    </div>
  </div>`;
}

/* ---------------- payments ---------------- */
function cardLast4() {
  return state.card ? state.card.last4 : '4242';
}

function paySub(pm) {
  if (pm.key === 'visa' && state.card) return `•••• •••• •••• ${state.card.last4}`;
  return pm.sub;
}

function renderPayments() {
  return `<div class="scr">${hdr('Payment Methods')}
    <div class="sheet">
      <div class="form-title">Your Payment Methods</div>
      <p class="form-sub">Choose how you would like to pay for your orders.</p>
      <div class="stack mt10">
        ${PAY_METHODS.map((pm, i) => `<button class="pm-row ${state.payMethod === i ? 'on' : ''}" data-act="select-pm" data-i="${i}">
          <span class="pm-logo ${pm.cls}">${pm.logo}</span>
          <span style="flex:1;min-width:0"><b>${pm.name}</b><span>${paySub(pm)}</span></span>
          <span class="pick">${ic('check')}</span>
        </button>`).join('')}
      </div>
      <div class="foot-cta">
        ${PAY_METHODS.some(pm => pm.key === 'visa') ? `<button class="btn btn-blue btn-block" data-act="go" data-id="24">${ic('plus')} Add New Card</button>` : ''}
      </div>
    </div>
  </div>`;
}

function cardPreviewHTML() {
  const num = (state.form['card.num'] || '').replace(/\D/g, '').padEnd(16, '•');
  const grouped = [0, 4, 8, 12].map(i => num.slice(i, i + 4)).join(' ');
  const name = (state.form['card.name'] || '').trim() || 'Your Name';
  const exp = state.form['card.exp'] || 'MM/YY';
  const cvv = state.form['card.cvv'] || '•••';
  return `<div class="bank-card">
    <div class="bc-top"><span class="bc-chip"></span><span class="bc-brand">VISA</span></div>
    <div class="bc-num" id="bcNum">${esc(grouped)}</div>
    <div class="bc-bottom">
      <div><small>Card holder</small><b id="bcName">${esc(name)}</b></div>
      <div><small>Expires</small><b id="bcExp">${esc(exp)}</b></div>
      <span class="bc-cvv" id="bcCvv">${esc(cvv)}</span>
    </div>
  </div>`;
}

function renderAddCard() {
  const val = (k) => state.form[k] ?? '';
  return `<div class="scr">${hdr('Add New Card')}
    <div class="sheet">
      <div class="form-title">Add a New Card</div>
      <p class="form-sub">Your card details are encrypted and kept safe.</p>
      <div class="mt10">${cardPreviewHTML()}</div>
      <div class="fgroup mt14">
        ${fInput('Card holder name', 'user', 'card.name', val('card.name'))}
        ${fInput('Card number', 'card', 'card.num', val('card.num'))}
        <div style="display:flex;gap:10px">
          <div style="flex:1">${fInput('Expiry date', 'clock', 'card.exp', val('card.exp'))}</div>
          <div style="flex:1">${fInput('CVV', 'lock', 'card.cvv', val('card.cvv'))}</div>
        </div>
      </div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="save-card">Save Card</button></div>
    </div>
  </div>`;
}

/* ---------------- contact / faq ---------------- */
function contactRowsHTML() {
  return `<div class="stack">${CONTACT_ROWS.map((c, i) => `<button class="help-row" data-act="contact-row" data-msg="${esc(c.msg)}" data-href="${esc(c.href || '')}">
    <span class="hic ${c.tint}">${ic(c.ic)}</span>
    <span style="flex:1;min-width:0"><b>${esc(c.title)}</b><span>${esc(c.sub)}</span></span>
    <span class="chev">${ic('chev')}</span>
  </button>`).join('')}</div>`;
}

function faqListHTML(pill, openKey) {
  const list = FAQS[pill] || FAQS.General;
  return `<div>${list.map(([q, a], i) => {
    const k = `${pill}-${i}`, open = openKey === k;
    return `<div class="faq ${open ? 'open' : ''}">
      <button class="faq-q" data-act="toggle-faq" data-k="${k}"><span class="qic">${ic('chevD')}</span><span style="flex:1">${q}</span></button>
      <div class="faq-a"><p>${a}</p></div>
    </div>`;
  }).join('')}</div>`;
}

function renderHelpfaq() {
  const pills = Object.keys(FAQS);
  const pill = state.ui.helpPill || 'General';
  return `<div class="scr">${hdr('Help & FAQ')}
    <div class="sheet">
      <div class="seg">${['Contact Us', 'FAQ'].map((t, i) => `<button data-act="go" data-id="${i === 0 ? 25 : 26}" class="${i === 1 ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div class="search-box mt14">${ic('search')}<input data-bind="help.q" placeholder="Search questions…" value="${esc(state.form['help.q'] || '')}"></div>
      <div class="chips mt14">${pills.map(p => `<button class="chip ${p === pill ? 'on' : ''}" data-act="help-pill" data-p="${p}">${p}</button>`).join('')}</div>
      <div class="mt14">${faqListHTML(pill, state.ui.faqOpen)}</div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="go" data-id="73">${ic('chat')} Still need help? Contact us</button></div>
    </div>
  </div>`;
}

function renderContact() {
  return `<div class="scr">${hdr('Contact Us')}
    <div class="sheet">
      <div class="seg">${['Contact Us', 'FAQ'].map((t, i) => `<button data-act="go" data-id="${i === 0 ? 25 : 26}" class="${i === 0 ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div class="form-title mt18">We're here to help</div>
      <p class="form-sub">Reach us any time — our team replies within minutes.</p>
      <div class="mt10">${contactRowsHTML()}</div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="go" data-id="73">${ic('chat')} Chat with Support</button></div>
    </div>
  </div>`;
}

/* ---------------- settings ---------------- */
function renderSettings() {
  const row = (icon, title, sub, attrs, danger = false, tail = `<span class="chev">${ic('chev')}</span>`) => `<button class="set-row ${danger ? 'danger' : ''}" ${attrs}><span class="sic">${ic(icon)}</span><span style="flex:1;min-width:0"><b>${title}</b><span>${sub}</span></span>${tail}</button>`;
  return `<div class="scr">${hdr('Settings')}
    <div class="sheet">
      <div class="stack">
        ${state.isAdmin ? row('shield', 'Admin Dashboard', 'See and manage incoming orders', 'data-act="open-admin"') : ''}
        ${row('bell', 'Notification Settings', 'Choose which alerts you receive', 'data-act="go" data-id="28"')}
        ${row('lock', 'Password Settings', 'Change your account password', 'data-act="go" data-id="29"')}
        ${row('card', 'Payment Methods', 'Manage cards and wallets', 'data-act="go" data-id="23"')}
        ${row('help', 'Help & Support', 'FAQs and contact options', 'data-act="go" data-id="72"')}
        ${!BACKEND_ON || state.user.email ? row('logout', 'Log Out', 'Sign out of your account on this device', 'data-act="logout-ask"') : ''}
        ${row('doc', 'Terms & Privacy', 'Read our policies', 'data-act="toast" data-msg="Opening Terms & Privacy…"')}
        ${row('trash', 'Delete Account', 'Permanently remove your account', 'data-act="delete-ask"', true)}
      </div>
    </div>
    ${state.modal === 'delete' ? deleteModalHTML() : state.modal === 'logout' ? logoutModalHTML() : ''}
  </div>`;
}

function deleteModalHTML() {
  return `<div class="modal-wrap">
    <button class="scrim" data-act="modal-close" aria-label="Close"></button>
    <div class="modal-sheet">
      <div class="grab"></div>
      <div class="big-ic" style="background:#FDECEC;color:var(--red)">${ic('trash')}</div>
      <h3>Delete Account</h3>
      <p>This will permanently remove your account, orders and saved addresses. This action cannot be undone.</p>
      <div class="modal-actions">
        <button class="btn btn-dark" data-act="modal-close">Cancel</button>
        <button class="btn btn-orange" data-act="delete-yes">Yes, delete</button>
      </div>
    </div>
  </div>`;
}

function renderNotifsetting() {
  const row = (k, title, sub) => `<button class="set-row" data-act="toggle-set" data-k="${k}">
    <span class="sic">${ic(k === 'general' ? 'bell' : k === 'sound' ? 'headset' : k === 'call' ? 'phone' : k === 'vibrate' ? 'order' : k === 'offers' ? 'gift' : k === 'payments' ? 'card' : k === 'promo' ? 'fire' : 'wallet')}</span>
    <span style="flex:1;min-width:0"><b>${title}</b><span>${sub}</span></span>
    <span class="tgl ${state.toggles[k] ? 'on' : ''}"></span>
  </button>`;
  return `<div class="scr">${hdr('Notification Settings')}
    <div class="sheet">
      <div class="form-title">Notify me about</div>
      <p class="form-sub">Pick the updates you want to hear about.</p>
      <div class="stack mt10">${NOTIF_ROWS.map(([k, t, s]) => row(k, t, s)).join('')}</div>
    </div>
  </div>`;
}

function renderPwsetting() {
  const val = k => state.form[k] ?? '';
  return `<div class="scr">${hdr('Password Settings')}
    <div class="sheet">
      <div class="form-title">Change Password</div>
      <p class="form-sub">Your new password must be different from passwords you have used before.</p>
      <div class="fgroup mt10">
        ${fInput('Current password', 'lock', 'pwset.cur', val('pwset.cur'), 'password')}
        ${fInput('New password', 'lock', 'pwset.new', val('pwset.new'), 'password')}
        ${fInput('Confirm new password', 'lock', 'pwset.cf', val('pwset.cf'), 'password')}
      </div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="change-pw" ${state.busy === 'pw' ? 'disabled' : ''}>${state.busy === 'pw' ? 'Updating…' : 'Update Password'}</button></div>
    </div>
  </div>`;
}

/* ---------------- help, chat, help center ---------------- */
function renderHelp() {
  return `<div class="scr">${hdr('Help & Support')}
    <div class="sheet">
      <div class="big-ic">${ic('headset')}</div>
      <div class="form-title" style="text-align:center">How can we help?</div>
      <p class="form-sub" style="text-align:center">We're around the clock to help with your orders.</p>
      <div class="stack mt14">
        <button class="help-row" data-act="go" data-id="73"><span class="hic">${ic('chat')}</span><span style="flex:1;min-width:0"><b>Chat with Support</b><span>Average reply under 2 minutes</span></span><span class="chev">${ic('chev')}</span></button>
        <button class="help-row" data-act="go" data-id="74"><span class="hic blue">${ic('help')}</span><span style="flex:1;min-width:0"><b>Help Center</b><span>Browse FAQs and guides</span></span><span class="chev">${ic('chev')}</span></button>
        <button class="help-row" data-act="go" data-id="20"><span class="hic green">${ic('user')}</span><span style="flex:1;min-width:0"><b>My Profile</b><span>Account and personal details</span></span><span class="chev">${ic('chev')}</span></button>
        <button class="help-row" data-act="go" data-id="23"><span class="hic purple">${ic('card')}</span><span style="flex:1;min-width:0"><b>Payment Methods</b><span>Refunds and payment issues</span></span><span class="chev">${ic('chev')}</span></button>
      </div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="go" data-id="73">${ic('chat')} Start Support Chat</button></div>
    </div>
  </div>`;
}

function renderChat() {
  const msgs = state.chat.map(m => `<div class="bubble ${m.me ? 'me' : 'bot'}">${esc(m.text)}<time>${m.time}</time></div>`).join('');
  return `<div class="scr chat-screen">${hdr(null, {
    extra: `<div class="chat-head">
      <button class="hdr-back" style="position:static;transform:none" data-act="back" aria-label="Back">${ic('back')}</button>
      <img src="${asset(CLIENT.support.photo || 'support')}" alt="${esc(CLIENT.support.name)}">
      <div class="ch-t"><b>${esc(CLIENT.support.name)} · ${esc(CLIENT.name)}</b><span>Online now</span></div>
    </div>`
  })}
    <div class="chat-body" id="chatBody">${msgs}</div>
    <div class="quick-row">
      ${['Where is my order?', 'Cancel my order', 'Refund status', 'Payment issue'].map(q => `<button class="quick" data-act="quick-reply" data-text="${q}">${q}</button>`).join('')}
    </div>
    <div class="chat-input">
      <div class="field">${ic('chat')}<input data-bind="chat.msg" data-enter="chat-send" placeholder="Type your message…" value="${esc(state.form['chat.msg'] || '')}"></div>
      <button class="send" data-act="chat-send" aria-label="Send">${ic('send')}</button>
    </div>
  </div>`;
}

function renderHelpcenter(p) {
  const tab = p.tab || 'faq';
  const pills = Object.keys(FAQS);
  const pill = state.ui.hcPill || 'General';
  const faqPane = `<div class="search-box mt14">${ic('search')}<input data-bind="hc.q" placeholder="Search questions…" value="${esc(state.form['hc.q'] || '')}"></div>
    <div class="chips mt14">${pills.map(pl => `<button class="chip ${pl === pill ? 'on' : ''}" data-act="hc-pill" data-p="${pl}">${pl}</button>`).join('')}</div>
    <div class="mt14">${faqListHTML(pill, state.ui.hcOpen)}</div>`;
  const contactPane = `<div class="form-title mt18">We're here to help</div>
    <p class="form-sub">Reach us any time — our team replies within minutes.</p>
    <div class="mt10">${contactRowsHTML()}</div>
    <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="go" data-id="73">${ic('chat')} Send us a message</button></div>`;
  return `<div class="scr">${hdr('Help Center')}
    <div class="sheet">
      <div class="seg">
        <button class="${tab === 'faq' ? 'on' : ''}" data-act="hc-tab" data-t="faq">FAQ</button>
        <button class="${tab === 'contact' ? 'on' : ''}" data-act="hc-tab" data-t="contact">Contact Us</button>
      </div>
      ${tab === 'faq' ? faqPane : contactPane}
    </div>
  </div>`;
}
