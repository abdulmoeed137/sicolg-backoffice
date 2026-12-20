/* Tiny dependency-free SVG chart helpers */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const fmtK = (v) => v >= 1e6 ? (v / 1e6).toFixed(1) + 'M' : v >= 1e3 ? (v / 1e3).toFixed(v >= 1e4 ? 0 : 1) + 'k' : String(Math.round(v));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let tip;
  function tipEl() { if (!tip) { tip = document.createElement('div'); tip.className = 'tip'; document.body.appendChild(tip); } return tip; }
  function bindTips(root) {
    root.querySelectorAll('[data-tip]').forEach((el) => {
      el.addEventListener('mousemove', (e) => { const t = tipEl(); t.innerHTML = el.getAttribute('data-tip'); t.style.opacity = 1; t.style.left = (e.clientX + 12) + 'px'; t.style.top = (e.clientY - 34) + 'px'; });
      el.addEventListener('mouseleave', () => { tipEl().style.opacity = 0; });
    });
  }
  function divs(m) { const p = Math.pow(10, Math.floor(Math.log10(m))); const l = Math.round(m / p * 10) / 10; return l === 2 || l === 4 || l === 8 ? 4 : 5; }
  function niceMax(v, int) { if (int && v <= 40) return Math.max(4, Math.ceil(v / 4) * 4); const p = Math.pow(10, Math.floor(Math.log10(v))); const n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; }

  // Area + line with optional bars on secondary axis
  function line(o) {
    const W = o.w || 720, H = o.h || 240, P = { l: 44, r: o.bars ? 36 : 12, t: 12, b: 26 };
    const n = o.values.length, max = niceMax(Math.max(...o.values) * 1.08);
    const x = (i) => P.l + (i * (W - P.l - P.r)) / (n - 1), y = (v) => P.t + (H - P.t - P.b) * (1 - v / max);
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${o.id}g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${o.color || '#2D6CC0'}" stop-opacity=".28"/><stop offset="1" stop-color="${o.color || '#2D6CC0'}" stop-opacity="0"/></linearGradient></defs>`;
    const K1 = divs(max); for (let k = 0; k <= K1; k++) { const v = (max * k) / K1, yy = y(v); s += `<line x1="${P.l}" x2="${W - P.r}" y1="${yy}" y2="${yy}" stroke="#EDF1F6"/><text x="${P.l - 8}" y="${yy + 4}" text-anchor="end">${o.prefix || ''}${fmtK(v)}</text>`; }
    if (o.bars) {
      const bmax = niceMax(Math.max(...o.bars) * 1.6), bw = Math.max(3, (W - P.l - P.r) / n * 0.5);
      o.bars.forEach((b, i) => { const h = (H - P.t - P.b) * (b / bmax); s += `<rect x="${x(i) - bw / 2}" y="${H - P.b - h}" width="${bw}" height="${h}" rx="2" fill="${o.barColor || '#C9DDB0'}"/>`; });
      s += `<text x="${W - P.r + 8}" y="${P.t + 4}">${fmtK(bmax)}</text>`;
    }
    const pts = o.values.map((v, i) => `${x(i)},${y(v)}`);
    s += `<path d="M${pts[0]} L${pts.join(' L')} L${x(n - 1)},${H - P.b} L${x(0)},${H - P.b}Z" fill="url(#${o.id}g)"/>`;
    s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${o.color || '#2D6CC0'}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (o.compare) { const c = o.compare.map((v, i) => `${x(i)},${y(v)}`); s += `<polyline points="${c.join(' ')}" fill="none" stroke="#B8C2D1" stroke-width="1.6" stroke-dasharray="4 4"/>`; }
    const step = Math.ceil(n / 8);
    o.labels.forEach((l, i) => { if ((i % step === 0 && n - 1 - i >= step / 2) || i === n - 1) s += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${esc(l)}</text>`; });
    o.values.forEach((v, i) => { const cw = (W - P.l - P.r) / (n - 1);
      s += `<rect x="${x(i) - cw / 2}" y="${P.t}" width="${cw}" height="${H - P.t - P.b}" fill="transparent" data-tip="${esc(o.labels[i])}: <b>${o.prefix || ''}${v.toLocaleString('en-GB')}</b>${o.bars ? ' · ' + o.bars[i] + ' ' + (o.barName || '') : ''}"/>`; });
    s += `<circle cx="${x(n - 1)}" cy="${y(o.values[n - 1])}" r="4.5" fill="#fff" stroke="${o.color || '#2D6CC0'}" stroke-width="2.5"/></svg>`;
    return s;
  }

  function bars(o) { // vertical bars, optional stacked series [{name,color,values}]
    const W = o.w || 520, H = o.h || 220, P = { l: 40, r: 8, t: 10, b: 26 };
    const series = o.series || [{ values: o.values, color: o.color || '#2D6CC0', name: o.name || '' }];
    const n = o.labels.length, totals = o.labels.map((_, i) => o.grouped ? Math.max(...series.map((s) => s.values[i])) : series.reduce((a, s) => a + s.values[i], 0));
    const isInt = totals.every((t) => Number.isInteger(t)); const max = o.max || niceMax(Math.max(...totals) * 1.05, isInt), bw = ((W - P.l - P.r) / n) * (o.gap || 0.58);
    const x = (i) => P.l + ((i + 0.5) * (W - P.l - P.r)) / n, y = (v) => (H - P.t - P.b) * (v / max);
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}">`;
    const K2 = divs(max); for (let k = 0; k <= K2; k++) { const v = (max * k) / K2, yy = H - P.b - y(v); s += `<line x1="${P.l}" x2="${W - P.r}" y1="${yy}" y2="${yy}" stroke="#EDF1F6"/><text x="${P.l - 7}" y="${yy + 4}" text-anchor="end">${o.prefix || ''}${fmtK(v)}${o.suffix || ''}</text>`; }
    o.labels.forEach((l, i) => {
      if (o.grouped) { const gw = bw / series.length;
        series.forEach((se, k) => { const h = y(se.values[i]); s += `<rect x="${x(i) - bw / 2 + k * gw}" y="${H - P.b - h}" width="${gw - 2}" height="${Math.max(h, 0)}" rx="2" fill="${se.color}" data-tip="${esc(l)} · ${esc(se.name)}: <b>${se.values[i].toLocaleString('en-GB')}</b>"/>`; });
        s += `<text x="${x(i)}" y="${H - 7}" text-anchor="middle">${esc(l)}</text>`; return; }
      let acc = 0;
      series.forEach((se, k) => { const h = y(se.values[i]); const top = H - P.b - acc - h;
        s += `<rect x="${x(i) - bw / 2}" y="${top}" width="${bw}" height="${Math.max(h, 0)}" rx="${k === series.length - 1 ? 3 : 0}" fill="${se.colors ? se.colors[i] : se.color}" data-tip="${esc(l)}${se.name ? ' · ' + esc(se.name) : ''}: <b>${o.prefix || ''}${se.values[i].toLocaleString('en-GB')}${o.suffix || ''}</b>"/>`; acc += h; });
      s += `<text x="${x(i)}" y="${H - 7}" text-anchor="middle">${esc(l)}</text>`;
    });
    return s + '</svg>';
  }

  function hbars(o) { // horizontal bars with labels
    const rows = o.rows, W = o.w || 560, rh = o.rh || 26, lw = o.lw || 170, tw = o.tw || 70, H = rows.length * rh + 6;
    const max = o.max || Math.max(...rows.map((r) => r.value));
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}">`;
    rows.forEach((r, i) => { const y = i * rh + 4, w = Math.max(2, (W - lw - tw) * (r.value / max));
      s += `<text x="0" y="${y + rh / 2 + 1}" style="fill:#13213A;font-size:12px">${esc(r.label)}</text>`;
      s += `<rect x="${lw}" y="${y + 4}" width="${W - lw - tw}" height="${rh - 10}" rx="4" fill="#F0F3F8"/>`;
      s += `<rect x="${lw}" y="${y + 4}" width="${w}" height="${rh - 10}" rx="4" fill="${r.color || '#2D6CC0'}" data-tip="${esc(r.label)}: <b>${r.value.toLocaleString('en-GB')}${o.suffix || ''}</b>${r.extra ? ' · ' + r.extra : ''}"/>`;
      s += `<text x="${W}" y="${y + rh / 2 + 1}" text-anchor="end" style="fill:#13213A;font-weight:600;font-size:12px">${r.text || r.value.toLocaleString('en-GB')}</text>`; });
    return s + '</svg>';
  }

  function donut(o) {
    const S = o.size || 180, R = S / 2 - 6, r = R * (o.hole || 0.62), cx = S / 2, cy = S / 2;
    const tot = o.parts.reduce((a, p) => a + p.value, 0); let a0 = -Math.PI / 2;
    let s = `<svg class="ch" viewBox="0 0 ${S} ${S}" style="width:${S}px;max-width:100%">`;
    o.parts.forEach((p) => { const f = p.value / tot; if (f <= 0) return; const a1 = a0 + Math.max(f, 0.004) * Math.PI * 2 - 0.004;
      const L = a1 - a0 > Math.PI ? 1 : 0, P = (a, rad) => `${cx + rad * Math.cos(a)},${cy + rad * Math.sin(a)}`;
      s += `<path d="M${P(a0, R)} A${R},${R} 0 ${L} 1 ${P(a1, R)} L${P(a1, r)} A${r},${r} 0 ${L} 0 ${P(a0, r)}Z" fill="${p.color}" data-tip="${esc(p.label)}: <b>${(f * 100).toFixed(1)}%</b> · ${p.value.toLocaleString('en-GB')}"/>`; a0 = a1 + 0.004; });
    s += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" style="fill:#13213A;font-size:${S / 8}px;font-weight:800">${o.center || ''}</text><text x="${cx}" y="${cy + S / 11}" text-anchor="middle" style="font-size:${S / 16}px">${o.caption || ''}</text></svg>`;
    return s;
  }

  function spark(values, color, w = 90, h = 30) {
    const ratio = '';
    const max = Math.max(...values), min = Math.min(...values), n = values.length;
    const pts = values.map((v, i) => `${(i * w) / (n - 1)},${h - 3 - ((v - min) / (max - min || 1)) * (h - 6)}`);
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function gauge(o) {
    const W = 200, H = 116, cx = 100, cy = 104, R = 86, f = Math.min(1, o.value / o.max);
    const P = (a) => `${cx + R * Math.cos(a)},${cy + R * Math.sin(a)}`, a1 = Math.PI + f * Math.PI;
    return `<svg class="ch" viewBox="0 0 ${W} ${H}" style="max-width:220px;margin:auto"><path d="M${P(Math.PI)} A${R},${R} 0 0 1 ${P(2 * Math.PI)}" fill="none" stroke="#EDF1F6" stroke-width="16" stroke-linecap="round"/><path d="M${P(Math.PI)} A${R},${R} 0 0 1 ${P(a1)}" fill="none" stroke="${o.color}" stroke-width="16" stroke-linecap="round"/><text x="${cx}" y="${cy - 14}" text-anchor="middle" style="fill:#13213A;font-size:28px;font-weight:800">${o.label}</text><text x="${cx}" y="${cy + 6}" text-anchor="middle">${o.caption}</text></svg>`;
  }

  function heat(o) { // rows x cols heatmap
    const cw = o.cw || 26, ch = o.ch || 22, lw = 40, W = lw + o.cols.length * cw, H = 18 + o.rows.length * ch;
    const max = Math.max(...o.data.flat());
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}">`;
    o.cols.forEach((c, j) => { if (j % (o.colStep || 1) === 0) s += `<text x="${lw + j * cw + cw / 2}" y="11" text-anchor="middle" style="font-size:10px">${c}</text>`; });
    o.rows.forEach((r, i) => { s += `<text x="0" y="${18 + i * ch + ch / 2 + 4}" style="font-size:11px">${r}</text>`;
      o.cols.forEach((c, j) => { const v = o.data[i][j], a = 0.08 + 0.92 * (v / max);
        s += `<rect x="${lw + j * cw + 1}" y="${18 + i * ch + 1}" width="${cw - 2}" height="${ch - 2}" rx="4" fill="rgba(28,78,138,${a.toFixed(2)})" data-tip="${r} ${c}: <b>${v} orders</b>"/>`; }); });
    return s + '</svg>';
  }

  window.CH = { line, bars, hbars, donut, spark, gauge, heat, bindTips, fmtK, esc };
})();
