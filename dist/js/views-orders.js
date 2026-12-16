'use strict';
/* ================= Views: orders, cancel, review, results, history, tracking ================= */

function ordersFor(tab, p) {
  if (tab === 'active') {
    if (p.forceEmpty) return [];
    let list = state.ordersActive.slice();
    if (p.full) list = list.concat(clone(ACTIVE_EXTRA));
    return list;
  }
  if (tab === 'completed') return clone(ORDERS_COMPLETED);
  return clone(ORDERS_CANCELLED).concat(state.cancelledExtra);
}

function orderCardHTML(o, tab, i) {
  const total = o.price * (o.qty || 1);
  const icn = o.status === 'completed' ? 'check' : o.status === 'cancelled' ? 'close' : 'clock';
  let acts = '';
  if (tab === 'active') {
    acts = `<button class="btn btn-ink btn-xs" data-act="go" data-id="15">Cancel Order</button><button class="btn btn-ink btn-xs" data-act="go" data-id="37">Track Order</button>`;
  } else if (tab === 'completed') {
    acts = `<button class="btn btn-ink btn-xs" data-act="reorder" data-dish="${o.dish}" data-qty="${o.qty || 1}">Order Again</button><button class="btn btn-ink btn-xs" data-act="go" data-id="18">Leave a Review</button>`;
  } else {
    acts = `<button class="btn btn-ink btn-xs" data-act="reorder" data-dish="${o.dish}" data-qty="${o.qty || 1}">Order Again</button>`;
  }
  return `<article class="ord-card" style="animation-delay:${i * 0.04}s">
    <img class="ord-thumb" src="${asset(o.img)}" alt="${o.name}">
    <div class="ord-main">
      <div class="ord-top">
        <div>
          <h3>${o.name}</h3>
          <div class="ord-date">${ic('clock')}${o.date}</div>
          <div class="ord-status ${o.status}">${ic(icn)}${o.note}</div>
        </div>
        <div class="ord-price"><b>${money(total)}</b><span>${o.qty || 1} item${(o.qty || 1) > 1 ? 's' : ''}</span></div>
      </div>
      <div class="ord-actions">${acts}</div>
    </div>
  </article>`;
}

function emptyOrdersHTML() {
  return `<div class="ord-empty">
    <div class="oe-art">${ic('receipt')}</div>
    <h3>No Active Orders</h3>
    <p>You don't have any active orders at this time. Browse the menu and treat yourself to something delicious.</p>
    <button class="btn btn-blue btn-sm" data-act="go" data-id="11">Browse Menu</button>
  </div>`;
}

function renderOrders(p) {
  const tab = p.tab || 'active';
  const list = ordersFor(tab, p);
  const empty = tab === 'active' && list.length === 0;
  let body;
  if (empty) body = emptyOrdersHTML();
  else if (!list.length) body = `<div class="ord-empty"><div class="oe-art">${ic('receipt')}</div><h3>Nothing here yet</h3><p>You don't have any ${tab} orders at the moment.</p><button class="btn btn-blue btn-sm" data-act="go" data-id="11">Browse Menu</button></div>`;
  else body = `<div class="ord-list">${list.map((o, i) => orderCardHTML(o, tab, i)).join('')}</div>`;
  return `<div class="scr">${hdr('My Orders')}
    <div class="sheet">
      <div class="tabs ord-tabs">
        ${['active', 'completed', 'cancelled'].map(t => `<button class="tab ${t === tab ? 'on' : ''}" data-act="orders-tab" data-tab="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}
      </div>
      ${body}
    </div>
  </div>`;
}

function renderCancel(p) {
  const yellow = !!p.yellow;
  const sel = state.ui.cancelReason ?? 0;
  const active = state.ordersActive[0] || flat[0] || {};
  return `<div class="scr">${hdr('Cancel Order', { cls: yellow ? '' : 'navy' })}
    <div class="sheet">
      <div class="form-title">Why are you cancelling?</div>
      <p class="form-sub">Your feedback helps us improve. Order #0094711 · ${esc(active.name || '')}</p>
      <div class="cancel-reasons mt10">
        ${CANCEL_REASONS.map((r, i) => `<button class="reason ${sel === i ? 'on' : ''}" data-act="cancel-reason" data-i="${i}"><i></i><span>${r}</span></button>`).join('')}
      </div>
      <div class="fld-label mt14">Tell us more (optional)</div>
      <textarea class="field" data-bind="cancel.note" placeholder="Share your reason with us…">${esc(state.form['cancel.note'] || '')}</textarea>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="cancel-submit" data-yellow="${yellow ? 1 : 0}">Submit</button></div>
    </div>
  </div>`;
}

function renderCancelledResult(p) {
  const y = !!p.yellow;
  const o = state.cancelledExtra[0];
  const amt = o ? o.price * (o.qty || 1) : 0;
  const card4 = state.card ? state.card.last4 : '4242';
  return `<div class="scr result ${y ? 'yellow' : ''}">${statusbar()}
    <div class="result-art"><div class="ring"></div><div class="dot bad">${ic('close')}</div></div>
    <h1>Order Cancelled!</h1>
    <p>We're sorry to see this order go. ${amt ? `Your refund of ${money(amt)} will be back on your Visa card •••• ${card4} within 3–5 business days.` : 'Any payment made will be refunded within 3–5 business days.'}</p>
    <button class="btn btn-blue" data-act="go" data-id="11">Back to Home</button>
    <button class="res-link" data-act="go" data-id="72">Contact Support</button>
  </div>`;
}

function renderReview() {
  const rating = state.ui.rating ?? 5;
  const rd = DISHES[REVIEW_DISH] || flat[0];
  return `<div class="scr">${hdr('Leave a Review')}
    <div class="sheet">
      <div class="review-photo"><img src="${asset(rd.img)}" alt="${esc(rd.name)}"></div>
      <div class="review-title"><h3>${esc(rd.name)}</h3><p>How was your order from ${esc(CLIENT.name)}?</p></div>
      <div class="rate-row stars btn-stars">
        ${[1, 2, 3, 4, 5].map(n => `<button class="${n <= rating ? 'on' : ''}" data-act="rate" data-n="${n}" aria-label="${n} stars">★</button>`).join('')}
      </div>
      <div class="fld-label mt10">Your review</div>
      <textarea class="field" data-bind="review.text" placeholder="Share your experience with this dish…">${esc(state.form['review.text'] || '')}</textarea>
      <div class="review-actions"><button class="btn btn-dark" data-act="review-cancel">Cancel</button><button class="btn btn-blue" data-act="review-submit">Submit</button></div>
    </div>
  </div>`;
}

/* ---------------- history & details ---------------- */
function renderHistory() {
  return `<div class="scr">${hdr('Order History')}
    <div class="sheet">
      <div class="stack">
        ${HISTORY.map((h, i) => {
          const t = orderTotal(h.items);
          return `<button class="sum-card" style="text-align:left;width:100%" data-act="go" data-id="67" data-idx="${i}">
            <div class="sum-head" style="margin-bottom:6px"><h4>Order No. ${h.no}</h4><span style="font-family:var(--h);font-size:10.5px;font-weight:700;background:#E4F6EE;color:var(--green);padding:3px 9px;border-radius:7px">${h.status}</span></div>
            <p style="font-size:12px;color:#9A9A9A;font-weight:600;line-height:1.5">${h.items.map(it => `${DISHES[it.dish].name} × ${it.qty}`).join(' · ')}</p>
            <div class="sum-div"></div>
            <div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:11.5px;color:#9A9A9A;font-weight:600">${h.date}</span><b style="font-family:var(--h);font-size:16px;color:var(--blue-d)">${money(t.total)}</b></div>
          </button>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

function renderOrderdetails(p) {
  const idx = Math.min(HISTORY.length - 1, Math.max(0, p.idx || 0));
  const h = HISTORY[idx], t = orderTotal(h.items);
  return `<div class="scr">${hdr('Order Details')}
    <div class="sheet">
      <div class="sum-card">
        <div class="sum-head" style="margin-bottom:4px"><h4>Order No. ${h.no}</h4><span style="font-family:var(--h);font-size:10.5px;font-weight:700;background:#E4F6EE;color:var(--green);padding:3px 9px;border-radius:7px">${h.status}</span></div>
        <p style="font-size:12px;color:#9A9A9A;font-weight:600">Placed on ${h.date} · Paid with Visa •••• ${state.card ? state.card.last4 : '4242'}</p>
      </div>
      <div class="sum-card mt10">
        <div class="sum-head"><h4>Items</h4></div>
        <div class="sum-items">
          ${h.items.map(it => {
            const d = DISHES[it.dish];
            return `<div class="sum-item"><img src="${asset(d.img)}" alt=""><div class="si-main"><b>${d.name}</b><span>${it.qty} × ${money(it.price)}</span></div><span class="si-price">${money(it.qty * it.price)}</span></div>`;
          }).join('')}
        </div>
        <div class="sum-div"></div>
        ${totalsRowsHTML(t)}
      </div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="reorder-order" data-idx="${idx}">Order Again</button></div>
    </div>
  </div>`;
}

/* ---------------- live tracking & delivered ---------------- */
function renderTracking() {
  return `<div class="scr">
    <div class="track-top">
      ${hdr('Live Tracking')}
      <div class="track-map">
        <img src="${asset('map_track')}" alt="Live courier map">
        <span class="track-pin" style="left:24%;top:26%;background:#00B4D8;color:#03045E;box-shadow:0 0 0 7px rgba(0,180,216,.25),0 10px 18px -8px rgba(3,4,94,.55)">${ic('pin')}</span>
        <span class="track-pin" style="left:58%;top:44%">${ic('truck')}</span>
      </div>
    </div>
    <div class="sheet track-sheet">
      <div class="eta-strip"><div class="es-l"><span class="aic">${ic('clock')}</span><div><b>Estimated Delivery</b><span>Arriving in 12 minutes</span></div></div><span class="es-r">12 min</span></div>
      <div class="courier">
        <img src="${asset(CLIENT.courier.photo || 'rider')}" alt="${esc(CLIENT.courier.name)}">
        <div><b>${esc(CLIENT.courier.name)}</b><span>${ic('truck', 'xs')} Your courier · 4.9 / 5</span></div>
        <div class="cbtns">
          <button class="cb alt" data-act="toast" data-msg="Calling ${esc(String(CLIENT.courier.name).split(' ')[0])}…" aria-label="Call courier">${ic('phone')}</button>
          <button class="cb" data-act="go" data-id="73" aria-label="Chat with courier">${ic('chat')}</button>
        </div>
      </div>
      <div class="prog-track"><i></i></div>
      <div class="prog-labels"><span class="on">Confirmed</span><span class="on">Preparing</span><span class="on">On the way</span><span>Delivered</span></div>
      <div class="empty-note" style="text-align:left;padding:8px 2px 0">Your courier has picked up your order and is heading your way. Please be ready at the door.</div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="go" data-id="69">I Received My Order</button></div>
    </div>
  </div>`;
}

function renderDelivered() {
  const rating = state.ui.deliveryRating ?? 0;
  return `<div class="scr result yellow">${statusbar()}
    <div class="result-art"><div class="ring"></div><div class="dot good">${ic('check')}</div></div>
    <h1>Order Delivered!</h1>
    <p>Enjoy your meal! Your order arrived right on time. How was your delivery experience?</p>
    <div class="stars btn-stars" style="display:flex;margin-top:16px">
      ${[1, 2, 3, 4, 5].map(n => `<button class="${n <= rating ? 'on' : ''}" data-act="rate-delivery" data-n="${n}" aria-label="${n} stars">★</button>`).join('')}
    </div>
    <button class="btn btn-blue" data-act="go" data-id="11">Done</button>
    <button class="res-link" data-act="go" data-id="66">View order history</button>
  </div>`;
}
