'use strict';
/* ================= Views: category menu, dish detail, grids, filter, cart, checkout ================= */

function renderCategory(p) {
  const ci = Math.max(0, Math.min(CATS.length - 1, p.cat ?? 0)), cat = CATS[ci];
  return `<div class="scr">${hdr(null, {
    extra: `<div class="cat-head">
      <button class="hdr-back" style="position:static;transform:none;margin-left:-6px" data-act="back" aria-label="Back">${ic('back')}</button>
      <button class="search-pill" data-act="go" data-id="38"><span class="txt">Search dishes…</span><span class="go">${ic('filter')}</span></button>
      <button class="rbtn" data-act="go" data-id="31" aria-label="Notifications">${ic('bell')}</button>
      <button class="rbtn" data-act="go" data-id="62" aria-label="Favorites">${ic('heart')}</button>
    </div>`
  })}
    <div class="cat-strip">
      ${CATS.map((c, i) => `<button class="cat-tab ${i === ci ? 'on' : ''}" data-act="cat-tab" data-i="${i}"><span class="ct-ic">${CAT_IC[c.icon]}</span><span>${c.name}</span></button>`).join('')}
    </div>
    <div class="cat-body">
      <div class="cat-body-head"><b>Sort by · <i>${cat.name}</i></b><button class="fbtn" data-act="go" data-id="38" aria-label="Filter">${ic('filter')}</button></div>
      <div class="cat-list">
        ${cat.dishes.map((d, i) => {
          const x = DISHES[d];
          return `<button class="dish-row" style="animation-delay:${i * 0.06}s" data-act="go" data-id="${x.detail}" data-dish="${d}">
            <span class="drim"><img src="${asset(x.listImg)}" alt="${x.name}"></span>
            <span class="dr-info">
              <span class="dr-badge">${ic('fire', 'xs')} Best Seller</span>
              <h3>${x.name}</h3>
              <span class="dr-meta">${x.desc}</span>
              <span class="dr-foot"><span class="dr-price">${money(x.price)}</span><span class="add">${ic('plus')}</span></span>
            </span>
          </button>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

function renderDish(p) {
  const d = DISHES[p.dish] || flat[0];
  const qty = state.dishQty[d.id] ?? (d.qty || 1);
  const optIdx = Math.min(d.options.length - 1, Math.max(0, state.dishOpt[d.id] ?? 0));
  const fav = state.favs.includes(d.id);
  const unit = d.price + ((d.options[optIdx] || [])[1] || 0);
  const base = d.sizeOpts ? unit : d.price;
  const old = Math.round(base * 1.3 / 100) * 100;
  return `<div class="scr">${hdr(null, {
    extra: `<div class="dish-hdr">
      <button class="hdr-back" style="position:static;transform:none;margin-top:4px" data-act="back" aria-label="Back">${ic('back')}</button>
      <div class="htxt">
        <h1>${d.name}</h1>
        <div class="hmeta"><span class="rate-pill">${ic('star', 'sm fill')} ${d.rating}<i>(${120 + d.name.length * 7} reviews)</i></span><span class="kcal">${d.kcal} kcal</span></div>
      </div>
      <button class="favbtn ${fav ? 'on' : ''}" data-act="toggle-fav" data-dish="${d.id}" aria-label="Favorite">${ic('heart', fav ? 'fill' : '')}</button>
    </div>`
  })}
    <div class="sheet" style="padding:16px 18px 0">
      <div class="dish-photo"><img src="${asset(d.img)}" alt="${d.name}"><span class="burst">-30%</span></div>
      <div class="dish-price-row">
        <div class="dish-price">${money(base)}<small>${money(old)}</small></div>
        <div class="stepper lg"><button class="minus" data-act="dish-qty" data-dir="-1" aria-label="Decrease">${ic('minus')}</button><span class="qty">${qty}</span><button class="plus" data-act="dish-qty" data-dir="1" aria-label="Increase">${ic('plus')}</button></div>
      </div>
      <div class="dish-sec"><h4>Description</h4><p>${d.desc}</p></div>
      <div class="dish-sec">
        <h4>${d.optTitle}</h4>
        <div class="opt-list">
          ${d.options.map((o, i) => `<button class="opt ${optIdx === i ? 'on' : ''}" data-act="dish-opt" data-i="${i}"><i></i><span>${esc(o[0])}</span><span class="oprice">${d.sizeOpts ? money(d.price + o[1]) : (o[1] ? '+' + money(o[1]) : 'Free')}</span></button>`).join('')}
        </div>
      </div>
      <div style="height:18px;flex:none"></div>
    </div>
    <div class="dish-cta"><button class="btn btn-blue btn-block" data-act="add-cart" data-dish="${d.id}">Add to Cart · ${money(unit * qty)}</button></div>
  </div>`;
}

/* ---------------- filter ---------------- */
function renderFilter() {
  const f = state.filter;
  const pills = ['All', 'Popular', 'New', 'Fast Delivery', 'Offers'];
  const pct = Math.round(((f.price - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100);
  const starHint = f.stars >= 5 ? 'Top rated only' : f.stars >= 4 ? 'Highly rated (4 stars & up)' : `Showing ${f.stars}-star dishes and up`;
  return `<div class="scr">${hdr('Filter', { act: `<button class="hdr-act" style="width:auto;padding:0 6px;font-family:var(--h);font-weight:700;font-size:13.5px" data-act="filter-reset">Reset</button>` })}
    <div class="sheet">
      <div class="filt-sec">
        <h4>Categories</h4>
        <div class="cats">
          ${CATS.map((c, i) => `<button class="cat-btn ${f.cat === i ? 'on' : ''}" data-act="filter-cat" data-i="${i}"><span class="cat-ic">${CAT_IC[c.icon]}</span><span>${c.name}</span></button>`).join('')}
        </div>
      </div>
      <div class="filt-sec">
        <h4>Sort by</h4>
        <div class="stars btn-stars" style="display:flex;gap:6px">
          ${[1, 2, 3, 4, 5].map(n => `<button class="${n <= f.stars ? 'on' : ''}" style="font-size:32px" data-act="filter-star" data-n="${n}" aria-label="${n} stars">★</button>`).join('')}
        </div>
        <p class="hint" style="padding:6px 2px 0">${starHint}</p>
      </div>
      <div class="filt-sec">
        <h4>Category</h4>
        <div class="chips">${pills.map((pl, i) => `<button class="chip ${f.pill === i ? 'on' : ''}" data-act="filter-pill" data-i="${i}">${pl}</button>`).join('')}</div>
      </div>
      <div class="filt-sec">
        <h4>Price Range</h4>
        <div class="range-wrap"><input class="range" type="range" min="${PRICE_MIN}" max="${PRICE_MAX}" step="100" value="${f.price}" data-act-input="filter-price" style="--p:${pct}%" aria-label="Maximum price"></div>
        <div class="range-lbl"><span>${money(PRICE_MIN)}</span><b>Up to ${money(f.price)}</b><span>${money(PRICE_MAX)}</span></div>
      </div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="filter-apply">Apply Filters</button></div>
    </div>
  </div>`;
}

/* ---------------- grids ---------------- */
function gcardHTML(item, idx) {
  const target = (DISHES[item.dish] && DISHES[item.dish].detail) || 44;
  return `<button class="gcard" style="animation-delay:${idx * 0.04}s" data-act="go" data-id="${target}" data-dish="${item.dish}">
    <span class="gimg"><img src="${asset(item.img)}" alt="${item.name}"></span>
    <h3>${item.name}</h3>
    <p>${item.desc}</p>
    <span class="gmeta"><span class="stars">${starsHTML(item.rating || 4.8)}</span><span class="price">${money(item.price)}</span></span>
  </button>`;
}

function renderBestseller() {
  return `<div class="scr">${hdr('Best Seller')}
    <div class="sheet">
      <div class="grid-sub">Discover our most popular dishes!</div>
      <div class="ggrid">${GRID_BEST.map((it, i) => gcardHTML(it, i)).join('')}</div>
    </div>
  </div>`;
}

function renderRecommendations() {
  const hero = DISHES[HERO] || flat[0];
  return `<div class="scr">${hdr('Recommendations')}
    <div class="sheet">
      <div class="grid-sub">Discover the dishes recommended by the chef</div>
      <button class="gfeat" data-act="go" data-id="${hero.detail}" data-dish="${hero.id}"><img src="${asset(hero.img)}" alt="New Product — ${esc(hero.name)}"></button>
      <div class="ggrid">${GRID_REC.map((it, i) => gcardHTML(it, i)).join('')}</div>
    </div>
  </div>`;
}

function renderFavorites() {
  return `<div class="scr">${hdr('Favorites')}
    <div class="sheet">
      <div class="grid-sub">It's time to buy your favorite dish.</div>
      <div class="ggrid">${GRID_FAV.map((it, i) => gcardHTML(it, i)).join('')}</div>
    </div>
  </div>`;
}

/* ---------------- cart ---------------- */
function renderCart(p) {
  const empty = p.forceEmpty || state.cart.length === 0;
  return `<div class="scr cart-scr">${statusbar(false)}
    <div style="padding:0 16px"><div class="cart-sh"><button class="hdr-back" data-act="back" aria-label="Back">${ic('back')}</button><h2>My Cart</h2></div></div>
    <div class="cart-body">${empty ? cartEmptyHTML() : cartFilledHTML()}</div>
  </div>`;
}

function cartEmptyHTML() {
  return `<div class="cart-empty">
    <div class="ce-art">${ic('bag')}</div>
    <h3>Your cart is empty</h3>
    <p>Looks like you haven't added anything yet. Explore the menu and find something delicious.</p>
    <button class="ce-plus" data-act="go" data-id="11" aria-label="Add something">${ic('plus')}</button>
    <button class="ce-link" data-act="go" data-id="11">Want To Add Something?</button>
  </div>`;
}

function cartFilledHTML() {
  const t = cartTotals();
  return `<div class="cart-scroll">
    ${state.cart.map((it, i) => {
      const d = DISHES[it.id];
      return `<div class="cart-item" style="animation-delay:${i * 0.04}s">
        <img src="${asset(d.img)}" alt="${d.name}">
        <div class="ci-main"><h3>${d.name}</h3><div class="ci-price">${money(cartUnit(it) * it.qty)}</div>${it.opt ? `<div class="ci-opt">${esc(it.opt)}</div>` : ''}</div>
        <div class="stepper"><button class="minus" data-act="cart-dec" data-id="${it.id}" data-opt="${esc(it.opt || '')}" aria-label="Decrease">${ic('minus')}</button><span class="qty">${it.qty}</span><button class="plus" data-act="cart-inc" data-id="${it.id}" data-opt="${esc(it.opt || '')}" aria-label="Increase">${ic('plus')}</button></div>
      </div>`;
    }).join('')}
    <div class="totals mt6">
      <div class="tot-row"><span>Subtotal</span><b>${money(t.sub)}</b></div>
      <div class="tot-row"><span>${VAT_LABEL}</span><b>${money(t.tax)}</b></div>
      <div class="tot-row"><span>Delivery</span><b>${money(t.del)}</b></div>
      <div class="tot-row total"><span>Total</span><b>${money(t.total)}</b></div>
    </div>
  </div>
  <div class="cart-foot"><button class="btn btn-blue btn-block" data-act="go" data-id="34">Checkout ${ic('arrowR')}</button></div>`;
}

function cartSummaryItemsHTML() {
  return state.cart.map(it => {
    const d = DISHES[it.id];
    return `<div class="sum-item"><img src="${asset(d.img)}" alt=""><div class="si-main"><b>${d.name}</b><span>${it.qty} × ${money(cartUnit(it))}${it.opt ? ' · ' + esc(it.opt) : ''}</span></div><span class="si-price">${money(cartUnit(it) * it.qty)}</span></div>`;
  }).join('');
}

function addrCardInner(a) {
  return `<span class="aic">${ic('pin')}</span><span style="flex:1;min-width:0"><b>${esc(a.label)}${a.tag ? ` · ${esc(a.tag)}` : ''}</b><p>${esc(a.line)}</p></span>`;
}

/* ---------------- checkout ---------------- */
function renderConfirm() {
  const t = cartTotals(), a = state.addresses[state.address];
  const items = state.cart.length ? cartSummaryItemsHTML() : `<p class="empty-note">Your cart is empty — <button class="link" data-act="go" data-id="11">browse the menu</button></p>`;
  return `<div class="scr">${hdr('Confirm Order')}
    <div class="sheet">
      <div class="stack">
        <div class="sum-card">
          <div class="sum-head"><h4>Delivery Address</h4><button data-act="go" data-id="21">Change</button></div>
          <div class="sum-addr">${addrCardInner(a)}</div>
        </div>
        <div class="sum-card">
          <div class="sum-head"><h4>Order Summary</h4><button data-act="go" data-id="33">Edit Cart</button></div>
          <div class="sum-items">${items}</div>
          <div class="sum-div"></div>
          ${totalsRowsHTML(t)}
        </div>
        ${BACKEND_ON && !state.user.email ? `<div class="sum-card"><div class="sum-addr"><span class="aic">${ic('user')}</span><span style="flex:1;min-width:0"><b>Log in to order</b><p>You'll be asked to log in or create a free account before placing your order.</p></span></div></div>` : ''}
        ${BACKEND_ON && state.user.email && !(state.user.name || '').trim() ? `<div class="sum-card"><div class="sum-addr"><span class="aic">${ic('user')}</span><span style="flex:1;min-width:0"><b>Add your full name</b><p>The kitchen needs your real name on the order. <button class="link" data-act="go" data-id="20">Open profile</button></p></span></div></div>` : ''}
      </div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="go" data-id="35" ${state.cart.length ? '' : 'disabled'}>Place Order</button></div>
    </div>
  </div>`;
}

function renderPayment() {
  const t = cartTotals(), a = state.addresses[state.address];
  const pm = PAY_METHODS[state.payMethod] || PAY_METHODS[0] || { key: '', cls: '', logo: '', name: 'Pay on Delivery', extra: '' };
  const online = ['visa', 'opay', 'paystack'].includes(pm.key);
  const busy = state.busy === 'order';
  const items = state.cart.length ? cartSummaryItemsHTML() : `<p class="empty-note">No items in this order — <button class="link" data-act="go" data-id="11">browse the menu</button></p>`;
  return `<div class="scr">${hdr('Payment')}
    <div class="sheet">
      <div class="stack">
        <div class="sum-card"><div class="sum-head"><h4>Delivery Address</h4><button data-act="go" data-id="21">Change</button></div><div class="sum-addr">${addrCardInner(a)}</div></div>
        <div class="sum-card"><div class="sum-head"><h4>Order Summary</h4><button data-act="go" data-id="33">Edit Cart</button></div><div class="sum-items">${items}</div><div class="sum-div"></div>${totalsRowsHTML(t)}</div>
        <div class="sum-card">
          <div class="sum-head"><h4>Payment Method</h4><button data-act="go" data-id="23">Change</button></div>
          <div class="sum-pm"><span class="pm-logo ${pm.cls}">${pm.logo}</span><div><b>${esc(pm.name)} ${pm.key === 'visa' ? '•••• ' + (state.card ? state.card.last4 : '4242') : ''}</b><span>${esc(pm.extra || '')}</span></div></div>
        </div>
        <div class="sum-card">
          <div class="sum-head" style="margin-bottom:8px"><h4>Delivery Time</h4><span class="tag" style="font-family:var(--h);font-size:11px;font-weight:700;background:#E4F6EE;color:var(--green);padding:3px 8px;border-radius:7px">Standard</span></div>
          <div class="sum-eta"><span class="aic">${ic('clock')}</span><div><b>25 mins</b><span>Estimated arrival at your door</span></div></div>
        </div>
      </div>
      <div class="foot-cta"><button class="btn btn-blue btn-block" data-act="pay-now" ${busy ? 'disabled' : ''}>${busy ? 'Placing your order…' : `${online ? 'Pay Now' : 'Place Order'} · ${money(t.total)}`}</button></div>
    </div>
  </div>`;
}

function renderConfirmed() {
  const a = state.addresses[state.address];
  const order = state.lastOrder || {};
  const hasLines = Array.isArray(order.lines) && order.lines.length > 0;
  const rkey = hasLines && window.Receipt ? Receipt.key(order) : '';
  const cached = rkey && state.receipt && state.receipt.key === rkey && state.receipt.dataUrl ? state.receipt : null;
  const where = order.addr || (a ? `${a.label} — ${a.line.split(',')[0]}` : '');
  return `<div class="scr result yellow${hasLines ? ' rcpt-scr' : ''}">${statusbar()}
    <div class="result-art"><div class="ring"></div><div class="dot orange">${ic('check')}</div></div>
    <h1>Order Confirmed!</h1>
    <p>Your order${order.no ? ` <b>#${esc(order.no)}</b>` : ''} has been placed successfully and sent to ${esc(CLIENT.name)}. Sit tight — your food will arrive hot at your door in about 25 minutes.</p>
    <div class="res-extra"><span class="re-ic">${ic('clock')}</span><div><b>Estimated delivery · 25 mins</b><span>Delivering to ${esc(where)}</span></div></div>
    ${hasLines ? `<button class="btn btn-wa" data-act="send-receipt">${ic('chat')} Send receipt on WhatsApp</button>` : ''}
    <button class="btn btn-blue" data-act="go" data-id="37">Track my order</button>
    <button class="res-link" data-act="go" data-id="11">Back to Home</button>
    ${hasLines ? `<div class="rcpt-head"><b>Your order receipt</b><span>The kitchen gets this image with everything you ordered and your delivery details in bold.</span></div>
    <div class="rcpt-card${cached ? ' ready' : ''}" id="receiptCard">
      <img id="receiptImg" class="rcpt-img${cached ? ' ready' : ''}" alt="Order receipt"${cached ? ` src="${esc(cached.dataUrl)}"` : ''}>
      <div class="rcpt-load"><span class="rcpt-spin"></span><span class="rcpt-msg">Designing your order receipt…</span></div>
    </div>` : ''}
  </div>`;
}

function renderDeliverytime() {
  const a = state.addresses[state.address];
  return `<div class="scr">${hdr('Delivery Time')}
    <div class="sheet">
      <div class="sum-card"><div class="sum-addr">${addrCardInner(a)}</div></div>
      <div class="map-card mt10"><img src="${asset('map_delivery')}" alt="Delivery route map" style="aspect-ratio:1020/600"></div>
      <div class="eta-strip mt14"><div class="es-l"><span class="aic">${ic('clock')}</span><div><b>Delivery Time</b><span>Courier is on the way</span></div></div><span class="es-r">25 mins</span></div>
      <div class="sum-card">
        <div class="steps">
          <div class="step done"><span class="sdot">${ic('check')}</span><div><b>Order Confirmed</b><span>We received your order</span></div></div>
          <div class="step done"><span class="sdot">${ic('check')}</span><div><b>Preparing</b><span>The kitchen is cooking your meal</span></div></div>
          <div class="step now"><span class="sdot"></span><div><b>On the Way</b><span>Your courier picked up the order</span></div></div>
          <div class="step pending"><span class="sdot"></span><div><b>Delivered</b><span>Enjoy your meal!</span></div></div>
        </div>
      </div>
      <div class="foot-cta" style="flex-direction:row"><button class="btn btn-dark" style="flex:1" data-act="go" data-id="11">Return Home</button><button class="btn btn-blue" style="flex:1" data-act="go" data-id="68">Track Order</button></div>
    </div>
  </div>`;
}
