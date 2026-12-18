'use strict';
/* ================= AmaByte · receipt: paints an order as a shareable PNG ================= */
window.Receipt = (function () {
  const W = 760, PAD = 34, CW = W - PAD * 2, SCALE = 2;
  const COL = {
    navy: '#03045E', blue: '#0077B6', cyan: '#00B4D8', ice: '#CAF0F8',
    ink: '#0B1F4B', body: '#3D5A73', mute: '#7F95A9', line: '#D6EEF5', pale: '#F1F9FD', white: '#FFFFFF',
  };
  const H_FONT = '"Baloo 2","Quicksand","Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif';
  const B_FONT = '"Quicksand","Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif';
  const hf = (w, px) => `${w} ${px}px ${H_FONT}`;
  const bf = (w, px) => `${w} ${px}px ${B_FONT}`;
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function norm(o) {
    o = o || {};
    const lines = (Array.isArray(o.lines) ? o.lines : []).map(l => ({
      name: String((l && (l.name || l.id)) || 'Item'),
      qty: Math.max(1, parseInt(l && l.qty, 10) || 1),
      opt: String((l && l.opt) || '').trim(),
      total: Number(l && l.total) || 0,
    }));
    const t = o.t || {};
    const at = o.at ? new Date(o.at) : new Date();
    return {
      no: String(o.no || '').trim(),
      name: String(o.name || '').trim(),
      phone: String(o.phone || '').trim(),
      email: String(o.email || '').trim(),
      addr: String(o.addr || '').trim(),
      payment: String(o.payment || '').trim(),
      lines,
      totals: { sub: Number(t.sub) || 0, tax: Number(t.tax) || 0, del: Number(t.del) || 0, total: Number(t.total) || 0 },
      items: lines.reduce((s, l) => s + l.qty, 0),
      date: isNaN(at.getTime()) ? new Date() : at,
    };
  }

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function dataUrlToBlob(d) {
    try {
      const parts = String(d || '').split(',');
      if (parts.length < 2) return null;
      const bin = atob(parts[1]);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new Blob([arr], { type: 'image/png' });
    } catch (e) { return null; }
  }

  function fontsReady() {
    try {
      if (typeof document === 'undefined' || !document.fonts || !document.fonts.load) return Promise.resolve();
      return Promise.all(['700 18px "Baloo 2"', '800 32px "Baloo 2"', '600 15px "Quicksand"', '700 15px "Quicksand"']
        .map(f => document.fonts.load(f).catch(() => {})));
    } catch (e) { return Promise.resolve(); }
  }

  /* Runs the whole layout; in dry mode it only measures and returns the canvas height. */
  function run(ctx, o, dry, H) {
    const isDry = !!dry;
    const setF = (f, c, align) => { ctx.font = f; ctx.fillStyle = c; ctx.textAlign = align || 'left'; ctx.textBaseline = 'alphabetic'; };
    const tw = (s, f) => { ctx.font = f; return ctx.measureText(String(s)).width; };
    const T = (s, x, y, f, c, align) => { if (isDry) return; setF(f, c, align); ctx.fillText(String(s), x, y); };
    const RR = (x, y, w, h, r, fill, stroke, lw) => {
      if (isDry) return;
      roundRect(ctx, x, y, w, h, r);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
    };
    const LINE = (x1, y1, x2, y2, c, lw, dash) => {
      if (isDry) return;
      ctx.save(); ctx.beginPath(); if (dash) ctx.setLineDash(dash);
      ctx.strokeStyle = c; ctx.lineWidth = lw || 1; ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
    };
    const wrap = (s, f, maxW) => {
      ctx.font = f;
      const words = String(s == null ? '' : s).split(/\s+/).filter(Boolean);
      const out = []; let cur = '';
      words.forEach(w => {
        const t = cur ? cur + ' ' + w : w;
        if (!cur || ctx.measureText(t).width <= maxW) cur = t;
        else { out.push(cur); cur = w; }
      });
      if (cur) out.push(cur);
      return out;
    };
    const fit = (s, mk, px, maxW) => {
      let p = px;
      while (p > 11 && tw(s, mk(p)) > maxW) p -= 1;
      return p;
    };

    const name0 = String(CLIENT.name || 'Order');
    const sub0 = String(CLIENT.sub || '');
    const initials = String(CLIENT.logoText || name0.split(/\s+/).filter(Boolean).slice(0, 3).map(w => w[0]).join('')).toUpperCase().slice(0, 3) || 'AB';

    const HEAD = 170, sheetY = 140;
    let y = sheetY + 36;

    /* ---- header band ---- */
    if (!isDry) {
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, W, HEAD); ctx.clip();
      const g = ctx.createLinearGradient(0, 0, W, HEAD);
      g.addColorStop(0, COL.navy); g.addColorStop(0.5, '#004E9A'); g.addColorStop(1, COL.cyan);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, HEAD);
      ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.beginPath(); ctx.arc(W - 40, 0, 140, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(202,240,248,.14)'; ctx.beginPath(); ctx.arc(W - 230, HEAD + 4, 84, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    const pillTxt = 'ORDER RECEIPT';
    const pillW = Math.round(tw(pillTxt, bf(700, 11.5))) + 28;
    const brandMaxW = (W - PAD - pillW - 18) - (PAD + 74);
    const brandPx = fit(name0, p => hf(800, p), 33, brandMaxW);
    const logoPx = initials.length > 2 ? 22 : 28;
    RR(PAD, 30, 60, 60, 18, '#FFFFFF');
    T(initials, PAD + 30, 30 + 30 + logoPx * 0.35, hf(800, logoPx), COL.blue, 'center');
    T(name0, PAD + 74, 63, hf(800, brandPx), '#FFFFFF');
    if (sub0) T(sub0, PAD + 74, 86, bf(700, 13.5), 'rgba(255,255,255,.85)');
    RR(W - PAD - pillW, 34, pillW, 27, 13.5, COL.ice);
    T(pillTxt, W - PAD - pillW / 2, 34 + 13.5 + 4, bf(700, 11.5), COL.navy, 'center');
    const d = o.date, hh = d.getHours();
    const dateStr = `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()} · ${hh % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${hh >= 12 ? 'pm' : 'am'}`;
    T(dateStr, W - PAD, 88, bf(700, 13), 'rgba(255,255,255,.92)', 'right');

    /* ---- white sheet ---- */
    if (!isDry) {
      roundRect(ctx, 0, sheetY, W, H - sheetY + 40, 34);
      ctx.fillStyle = COL.white; ctx.fill();
    }

    /* ---- order strip ---- */
    const stripY = y, stripH = 76;
    RR(PAD, stripY, CW, stripH, 20, COL.pale, COL.line, 1.5);
    T('ORDER NUMBER', PAD + 22, stripY + 27, bf(700, 11), COL.mute);
    const chipTxt = 'AWAITING CONFIRMATION';
    const chipW = Math.round(tw(chipTxt, bf(700, 10.5))) + 36;
    const chipX = W - PAD - 16 - chipW, chipY = stripY + (stripH - 30) / 2;
    RR(chipX, chipY, chipW, 30, 15, '#E2F5EC');
    if (!isDry) { ctx.beginPath(); ctx.arc(chipX + 15, chipY + 15, 4, 0, Math.PI * 2); ctx.fillStyle = '#25A06A'; ctx.fill(); }
    T(chipTxt, chipX + 25, chipY + 15 + 3.7, bf(700, 10.5), '#1B7A50');
    const codeTxt = o.no ? '#' + o.no : 'ORDER RECEIPT';
    const codePx = fit(codeTxt, p => hf(800, p), 29, chipX - (PAD + 22) - 14);
    T(codeTxt, PAD + 22, stripY + 58, hf(800, codePx), COL.navy);
    y = stripY + stripH + 24;

    const section = (label, rightTxt) => {
      const sy = y;
      RR(PAD, sy + 1.5, 5, 15, 2.5, COL.cyan);
      T(label, PAD + 13, sy + 15, bf(700, 12), COL.blue);
      if (rightTxt) T(rightTxt, W - PAD, sy + 15, bf(700, 12), COL.mute, 'right');
      y = sy + 27;
    };

    /* ---- customer details (bold navy panel) ---- */
    section('CUSTOMER DETAILS');
    const cpX = PAD, cpW = CW, cpPad = 24, cpInX = cpX + cpPad, cpInW = cpW - cpPad * 2;
    const cpY = y, pT = 24, pB = 24;
    const cLabelBase = pT + 11;
    const nameTxt = o.name || 'Customer';
    const namePx = fit(nameTxt, p => hf(800, p), 36, cpInW);
    const nameFont = hf(800, namePx);
    const nameLines = wrap(nameTxt, nameFont, cpInW);
    const nameLH = Math.round(namePx * 1.14);
    const nameBase0 = cLabelBase + 14 + namePx * 0.82;
    const nameEnd = nameBase0 + (nameLines.length - 1) * nameLH + namePx * 0.22;
    let rel = nameEnd + 14;
    const divRel = rel;
    const det = [];
    if (o.phone) det.push(['PHONE', o.phone]);
    if (o.email) det.push(['EMAIL', o.email]);
    if (o.addr) det.push(['DELIVER TO', o.addr]);
    if (o.payment) det.push(['PAYMENT', o.payment]);
    const dFont = bf(700, 20), dLH = 27, detX = 118;
    const blocks = [];
    if (det.length) {
      rel += 20;
      det.forEach(r => {
        const lines = wrap(r[1], dFont, cpInW - detX);
        blocks.push({ label: r[0], lines, top: rel });
        rel += lines.length * dLH + 13;
      });
      rel -= 13;
    }
    const cpH = rel + pB;
    if (!isDry) {
      ctx.save();
      roundRect(ctx, cpX, cpY, cpW, cpH, 26);
      const cg = ctx.createLinearGradient(cpX, cpY, cpX + cpW, cpY + cpH);
      cg.addColorStop(0, COL.navy); cg.addColorStop(0.55, '#00458C'); cg.addColorStop(1, COL.blue);
      ctx.fillStyle = cg; ctx.fill();
      ctx.clip();
      ctx.fillStyle = 'rgba(144,224,239,.13)'; ctx.beginPath(); ctx.arc(cpX + cpW - 30, cpY + 6, 96, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.beginPath(); ctx.arc(cpX + cpW - 150, cpY + cpH + 16, 76, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    T('CUSTOMER', cpInX, cpY + cLabelBase, bf(700, 11), 'rgba(202,240,248,.82)');
    nameLines.forEach((ln, i) => T(ln, cpInX, cpY + nameBase0 + i * nameLH, nameFont, '#FFFFFF'));
    if (blocks.length) {
      LINE(cpInX, cpY + divRel, cpInX + cpInW, cpY + divRel, 'rgba(255,255,255,.2)', 1);
      blocks.forEach(b => {
        T(b.label, cpInX, cpY + b.top + 19, bf(700, 11), 'rgba(202,240,248,.82)');
        b.lines.forEach((ln, i) => T(ln, cpInX + detX, cpY + b.top + 20 + i * dLH, dFont, '#FFFFFF'));
      });
    }
    y = cpY + cpH + 26;

    /* ---- items ---- */
    if (o.lines.length) {
      section('ORDER ITEMS', `${o.items} item${o.items === 1 ? '' : 's'}`);
      const itemsY = y, padI = 18;
      const rowX = PAD + padI, rowRight = W - PAD - padI, nameX = rowX + 54;
      const maxNameW = rowRight - nameX - 116;
      const iFont = hf(700, 19), oFont = bf(700, 12.5), pFont = hf(800, 19);
      const iLH = 23, oLH = 17;
      const rows = o.lines.map(l => {
        const nl = wrap(l.name, iFont, maxNameW);
        const ol = l.opt ? wrap(l.opt, oFont, maxNameW) : [];
        let h = 20 + (nl.length - 1) * iLH;
        h += ol.length ? 19 + (ol.length - 1) * oLH + 5 : 9;
        return { l, nl, ol, h: Math.max(45, h), price: money(l.total) };
      });
      let inner = 12;
      rows.forEach((r, i) => {
        r.top = inner;
        inner += r.h;
        if (i < rows.length - 1) inner += 28;
      });
      inner += 10;
      const itemsH = inner;
      RR(PAD, itemsY, CW, itemsH, 24, '#FFFFFF', COL.line, 1.5);
      rows.forEach((r, i) => {
        const ry = itemsY + r.top;
        RR(rowX, ry, 40, 40, 13, '#E1F3FC');
        T(r.l.qty + '×', rowX + 20, ry + 20 + 5, hf(800, 15), COL.blue, 'center');
        r.nl.forEach((ln, k) => T(ln, nameX, ry + 20 + k * iLH, iFont, COL.ink));
        const optBase = ry + 20 + (r.nl.length - 1) * iLH + 19;
        r.ol.forEach((ln, k) => T(ln, nameX, optBase + k * oLH, oFont, COL.blue));
        T(r.price, rowRight, ry + 20, pFont, COL.navy, 'right');
        if (i < rows.length - 1) LINE(rowX, ry + r.h + 14, rowRight, ry + r.h + 14, '#E7F2F8', 1.5);
      });
      y = itemsY + itemsH + 26;
    }

    /* ---- totals ---- */
    const tRows = [
      ['Subtotal', money(o.totals.sub)],
      [VAT_LABEL, money(o.totals.tax)],
      ['Delivery', o.totals.del ? money(o.totals.del) : 'Free'],
    ];
    const totPad = 18, rowH = 31, barH = 64;
    const totH = totPad + tRows.length * rowH + 12 + barH + totPad;
    const totY = y;
    RR(PAD, totY, CW, totH, 24, COL.pale, COL.line, 1.5);
    tRows.forEach((r, i) => {
      const by = totY + totPad + 20 + i * rowH;
      T(r[0], PAD + 22, by, bf(700, 14.5), COL.body);
      T(r[1], W - PAD - 22, by, bf(700, 15), COL.ink, 'right');
    });
    const barX = PAD + 12, barY = totY + totPad + tRows.length * rowH + 12, barW = CW - 24;
    if (!isDry) {
      ctx.save();
      roundRect(ctx, barX, barY, barW, barH, 20);
      const bg = ctx.createLinearGradient(barX, barY, barX + barW, barY + barH);
      bg.addColorStop(0, COL.navy); bg.addColorStop(0.55, '#005BA8'); bg.addColorStop(1, COL.cyan);
      ctx.fillStyle = bg; ctx.fill();
      ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,.09)'; ctx.beginPath(); ctx.arc(barX + barW - 44, barY + barH / 2, 72, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    T('TOTAL', barX + 24, barY + barH / 2 + 5.5, bf(700, 15), '#FFFFFF');
    T(money(o.totals.total), barX + barW - 24, barY + barH / 2 + 11, hf(800, 31), '#FFFFFF', 'right');
    y = totY + totH + 24;

    /* ---- footer ---- */
    LINE(PAD, y, W - PAD, y, COL.line, 1.5, [5, 6]);
    y += 26;
    const foot = [];
    foot.push([`Thank you for ordering from ${name0}!`, hf(700, 17), COL.ink]);
    const bits = [];
    const cts = CLIENT.contact || {};
    if (cts.phone) bits.push('Call ' + cts.phone);
    if (cts.whatsapp) bits.push('WhatsApp ' + cts.whatsapp);
    if (bits.length) foot.push([bits.join('  ·  '), bf(700, 12.5), COL.mute]);
    foot.push([`Powered by ${typeof PLATFORM !== 'undefined' ? PLATFORM.name : 'AmaByte'}`, bf(700, 12), COL.blue]);
    foot.forEach((f, i) => {
      T(f[0], W / 2, y + 15, f[1], f[2], 'center');
      y += i === 0 ? 27 : 22;
    });
    y += 20;
    return y;
  }

  function key(order) {
    order = order || {};
    const t = order.t || {};
    return [order.id || '', order.no || '', (order.lines || []).length, t.total || 0, order.name || '', order.addr || ''].join('|');
  }

  function fileName(o) {
    const brand = String(CLIENT.name || 'Order').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'Order';
    const no = String(o.no || 'order').replace(/[^A-Za-z0-9-]+/g, '') || 'order';
    return `${brand}-Receipt-${no}.png`;
  }

  function caption(order) {
    order = order || {};
    const n = Array.isArray(order.lines) ? order.lines.length : 0;
    const tot = order.t && order.t.total ? money(order.t.total) : '';
    return `New order${order.no ? ' #' + order.no : ''} from ${order.name || 'a customer'} — ${n} item${n === 1 ? '' : 's'}${tot ? ' · ' + tot : ''}.\nOrder receipt attached.`;
  }

  function build(order) {
    const o = norm(order);
    return fontsReady().then(() => {
      const probe = document.createElement('canvas').getContext('2d');
      const H = Math.ceil(run(probe, o, true, 0));
      const cv = document.createElement('canvas');
      cv.width = W * SCALE; cv.height = H * SCALE;
      const ctx = cv.getContext('2d');
      ctx.scale(SCALE, SCALE);
      run(ctx, o, false, H);
      let dataUrl = '';
      try { dataUrl = cv.toDataURL('image/png'); } catch (e) {}
      return new Promise(resolve => {
        const finish = blob => resolve({
          key: key(order), dataUrl, blob: blob || dataUrlToBlob(dataUrl),
          fileName: fileName(o), width: cv.width, height: cv.height, order: o,
        });
        if (cv.toBlob) { try { cv.toBlob(b => finish(b), 'image/png'); return; } catch (e) {} }
        finish(null);
      });
    });
  }

  function save(res) {
    try {
      const href = res.dataUrl || '';
      if (!href) return false;
      const a = document.createElement('a');
      a.href = href; a.download = res.fileName; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
      return true;
    } catch (e) { return false; }
  }

  /* Hands the PNG to WhatsApp (or any app): native bridge in the APK, Web Share on the web, file download as a last resort. */
  function share(res, order) {
    order = order || {};
    if (!res) return Promise.resolve('failed');
    const text = caption(order);
    const title = `Order${order.no ? ' #' + order.no : ''} — ${CLIENT.name}`;
    const bridge = window.AmaByte;
    if (bridge && typeof bridge.shareImage === 'function') {
      let ok = false;
      try { ok = bridge.shareImage(res.dataUrl, res.fileName, text); } catch (e) { ok = false; }
      return Promise.resolve(ok ? 'shared' : 'failed');
    }
    const blob = res.blob || dataUrlToBlob(res.dataUrl);
    let file = null;
    if (blob) { try { file = new File([blob], res.fileName, { type: 'image/png' }); } catch (e) { file = null; } }
    let can = false;
    if (file && navigator.share && navigator.canShare) {
      try { can = navigator.canShare({ files: [file] }); } catch (e) { can = false; }
    }
    if (can) {
      return navigator.share({ files: [file], title, text }).then(() => 'shared').catch(err => {
        if (err && err.name === 'AbortError') return 'cancelled';
        return save(res) ? 'saved' : 'failed';
      });
    }
    return Promise.resolve(save(res) ? 'saved' : 'failed');
  }

  return { key, build, share, caption };
})();
