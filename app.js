/* SicolG Back Office — clickable prototype by Meezotech. Sample data only. */
(function () {
  const D = window.DATA, C = window.CH, $ = (s, r = document) => r.querySelector(s);
  const gbp = (v, d = 0) => '£' + Number(v).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
  const n = (v) => Number(v).toLocaleString('en-GB');
  const pct = (v, d = 1) => Number(v).toFixed(d) + '%';
  const esc = C.esc;

  const I = {
    dash: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    box: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
    up: '<path d="M12 16V4M6 10l6-6 6 6"/><path d="M4 20h16"/>',
    tag: '<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    sync: '<path d="M20 11A8 8 0 0 0 5.6 6.6L3 9"/><path d="M3 4v5h5"/><path d="M4 13a8 8 0 0 0 14.4 4.4L21 15"/><path d="M21 20v-5h-5"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.5L21 8H6"/>',
    ret: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.7"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    rep: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    seo: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/><path d="M8 11h6M11 8v6"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9h18a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', dl: '<path d="M12 4v12M6 10l6 6 6-6"/><path d="M4 20h16"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>'
  };
  const ic = (k, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;

  const NAV = [
    ['Overview', [['dashboard', 'Dashboard', 'dash'], ['insights', 'Catalogue insights', 'chart'], ['reports', 'Sales reports', 'rep']]],
    ['Catalogue', [['products', 'Products', 'box', '190k'], ['import', 'Import & export', 'up'], ['pricing', 'Pricing rules', 'tag'], ['feeds', 'Supplier feeds', 'sync', '1', 'r'], ['seo', 'SEO & AI search', 'seo']]],
    ['Sales', [['orders', 'Orders', 'cart', '19'], ['quotes', 'Quotes', 'doc', '4'], ['returns', 'Returns / RMA', 'ret', '5'], ['customers', 'Customers', 'users', '7']]],
    ['System', [['integrations', 'Integrations', 'plug'], ['users', 'Users & audit log', 'shield'], ['portal', 'Trade portal (preview)', 'store']]]
  ];

  function shell() {
    document.body.innerHTML = `<div class="app"><aside class="side" id="side">
      <div class="brand"><div><div class="logo">SICOL<b>G</b></div><small>Back office</small></div></div>
      <nav class="nav">${NAV.map(([h, items]) => `<h6>${h}</h6>` + items.map(([k, l, i, p, t]) => `<a href="#/${k}" data-k="${k}">${ic(i)}<span>${l}</span>${p ? `<span class="pill ${t || ''}">${p}</span>` : ''}</a>`).join('')).join('')}</nav>
      <div class="side-foot">Clickable prototype · sample data<br>Designed &amp; built by <b>Meezotech</b></div></aside>
      <div class="scrim" id="scrim"></div>
      <div class="main"><header class="top"><button class="burger" id="burger" aria-label="Menu">${ic('menu', 'x')}</button>
        <div class="search">${ic('search', 'x')}<input id="gsearch" placeholder="Search products, MPN, EAN, orders, customers…"></div>
        <div class="sp"></div><span class="chip-env">Prototype · sample data</span>
        <div class="bell">${ic('bell', 'x')}<i></i></div>
        <div class="avatar">SG</div><div class="who"><b>Sicol Admin</b><span class="muted">Owner · 2FA on</span></div></header>
        <div class="page" id="page"></div></div></div>`;
    document.querySelectorAll('.burger svg,.search svg,.bell svg').forEach((s) => { s.style.width = '20px'; s.style.height = '20px'; });
    const side = $('#side'), scrim = $('#scrim');
    $('#burger').onclick = () => { side.classList.add('open'); scrim.classList.add('open'); };
    scrim.onclick = () => { side.classList.remove('open'); scrim.classList.remove('open'); };
    $('#gsearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') { location.hash = '#/products?q=' + encodeURIComponent(e.target.value); } });
  }

  const head = (title, sub, actions = '', crumb = '') => `<div class="ph"><div>${crumb ? `<div class="crumb">${crumb}</div>` : ''}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div><div class="act">${actions}</div></div>`;
  const card = (title, body, opts = {}) => `<div class="card ${opts.cls || ''}">${title ? `<div class="hd"><h3>${title}</h3>${opts.sub ? `<span class="sub">${opts.sub}</span>` : ''}${opts.right ? `<div class="r">${opts.right}</div>` : ''}</div>` : ''}<div class="bd ${opts.np ? 'np' : ''}">${body}</div></div>`;
  const kpi = (l, v, d, sp, col) => `<div class="card kpi"><div class="l">${l}</div><div class="v num">${v}</div><div class="d">${d}</div>${sp ? `<div class="spark">${C.spark(sp, col || '#2D6CC0')}</div>` : ''}</div>`;
  const badge = (t, tone) => `<span class="b ${tone}">${t}</span>`;
  const toneOf = (s) => ({ OK: 'ok', Review: 'warn', Failed: 'bad', Live: 'ok', Hidden: 'mute', Sent: 'info', Accepted: 'ok', Draft: 'mute', Expired: 'mute', 'Needs approval': 'warn' }[s] || 'info');

  /* ---------- Views ---------- */
  const V = {};

  V.dashboard = () => {
    const days = D.days, rev = days.map((d) => d.revenue), today = days[days.length - 1];
    const mtd = days.filter((d) => d.date.getMonth() === 11).reduce((a, d) => a + d.revenue, 0);
    const ordersMtd = days.filter((d) => d.date.getMonth() === 11).reduce((a, d) => a + d.orders, 0);
    const prev = rev.map((v, i) => Math.round(v * (0.82 + ((i * 7) % 10) / 50)));
    const dTot = D.deptMonthly.reduce((a, d) => a + d.values[5], 0);
    const deptRev = D.deptMonthly.map((d) => ({ label: d.name, value: Math.round((d.values[5] / dTot) * mtd), color: d.color }));
    const hours = ['08', '09', '10', '11', '12', '13', '14', '15', '16', '17'];
    const heat = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((_, i) => hours.map((h, j) => Math.round((4 + 10 * Math.sin((j + 1) / 3.2) + (j === 7 ? 6 : 0)) * (i === 4 ? 0.8 : 1) + ((i * 3 + j * 5) % 4))));
    const top = D.products.slice().sort((a, b) => b.price * (60 - Math.min(b.stock, 50)) - a.price * (60 - Math.min(a.stock, 50))).slice(0, 6);
    return head('Good afternoon, Sicol team', 'Sunday 20 December 2026 · catalogue last synced 14:21 · all figures are sample data',
      `<a class="btn" href="#/import">${ic('up', 'x')}Import CSV</a><a class="btn p" href="#/product">${ic('plus', 'x')}New product</a>`) +
      `<div class="g g6">
        ${kpi('Sales today (ex VAT)', gbp(today.revenue), `<span class="up">▲ 12.4%</span> vs last Sun`, rev.slice(-14), '#2D6CC0')}
        ${kpi('Sales month to date', gbp(mtd), `<span class="up">▲ 8.1%</span> vs Nov`, rev.slice(-20), '#2D6CC0')}
        ${kpi('Orders today', today.orders, `${ordersMtd} this month`, days.slice(-14).map((d) => d.orders), '#7AB929')}
        ${kpi('Avg order value', gbp(mtd / ordersMtd), `<span class="up">▲ £18</span> vs Nov`, days.slice(-14).map((d) => d.revenue / d.orders), '#8E5CD9')}
        ${kpi('Gross margin MTD', '16.9%', `<span class="dn">▼ 0.4 pt</span> · target 17%`, days.slice(-14).map((d) => d.margin), '#F2A93B')}
        ${kpi('Live products', n(D.totals.products), `${n(D.real.stock.local)} in UK stock (23%)`, [189200, 189400, 189650, 189800, 190020, 190110], '#7AB929')}
      </div>
      <div class="g g21 mt">
        ${card('Revenue, last 30 days', C.line({ id: 'rev', values: rev, compare: prev, labels: days.map((d) => d.label), prefix: '£', bars: days.map((d) => d.orders), barName: 'orders', h: 300 }) + `<div class="mini"><div>Avg per weekday<b>${gbp(Math.round(days.filter((d) => d.date.getDay() % 6).reduce((a, d) => a + d.revenue, 0) / days.filter((d) => d.date.getDay() % 6).length))}</b></div><div>Best day<b>${gbp(Math.max(...rev))}</b></div><div>Trade share<b>78%</b></div><div>Repeat customers<b>64%</b></div></div>`, { sub: 'ex VAT · bars = orders · dashed = previous 30 days', right: '<span class="tag">30 d</span><span class="tag" style="opacity:.5">90 d</span><span class="tag" style="opacity:.5">12 m</span>' })}
        ${card('Needs attention', `<div class="alerts">
          ${[['bad', '16', 'Catalogue is 16 days old', 'Live site still uses the EET file of 4 Dec · 190,110 prices not refreshed', 'feeds'], ['bad', '!', 'Supplier B feed failed at 06:00', 'File missing on FTP · 18,190 products not updated', 'feeds'],
             ['warn', '%', '412 price changes paused', 'Moved more than 15% in one run — review before publish', 'feeds'],
             ['info', '7', 'Trade applications to review', 'Companies House + VAT checks done', 'customers'],
             ['warn', '5', 'Returns awaiting inspection', 'Received in warehouse, not yet graded', 'returns'],
             ['bad', '3', 'Credit accounts on hold', 'Over limit or overdue · 4 orders blocked', 'customers'],
             ['info', '4', 'Quote requests to price', '1 needs margin approval (11.2%)', 'quotes']]
            .map(([t, s, b, sp, go]) => `<div class="al"><div class="dot" style="background:var(--${t}bg);color:var(--${t})">${s}</div><div><b>${b}</b><span>${sp}</span></div><a class="go" href="#/${go}">Open →</a></div>`).join('')}
        </div>`, { np: true })}
      </div>
      <div class="g g3 mt">
        ${card('Sales by department (Dec)', `<div class="donut-wrap">${C.donut({ parts: deptRev, center: gbp(deptRev.reduce((a, b) => a + b.value, 0) / 1000) + 'k', caption: 'month to date', size: 170 })}<div class="legend">${deptRev.map((p) => `<span><span><i style="background:${p.color}"></i>${p.label}</span><em>${gbp(p.value / 1000)}k</em></span>`).join('')}</div></div>`)}
        ${card('When trade customers order', C.heat({ rows: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], cols: hours, data: heat, cw: 30 }) + '<div class="hint">Peak 14:00–15:00 — one hour before the 16:00 dispatch cut-off.</div><dl class="kv mt"><dt>Busiest day</dt><dd>Wednesday</dd><dt>Orders after 16:00</dt><dd>9% (ship next day)</dd><dt>Weekend share</dt><dd>6%</dd><dt>Suggested staffing</dt><dd>2 pickers 13:00–16:00</dd></dl>', { sub: 'orders by hour, last 4 weeks' })}
        ${card('Dispatch before 16:00 cut-off', C.gauge({ value: 13, max: 19, color: '#7AB929', label: '13 / 19', caption: 'orders picked' }) + `<div class="kv mt"><dt>Awaiting dispatch</dt><dd>19</dd><dt>Must ship today</dt><dd>6</dd><dt>Awaiting supplier</dt><dd>8</dd><dt>On-time dispatch (30 d)</dt><dd style="color:var(--ok)">97.8%</dd></div>`)}
      </div>
      <div class="g g2 mt">
        ${card('Latest orders', `<div class="tw"><table class="t"><thead><tr><th>Order</th><th>Customer</th><th>Status</th><th class="r">Total ex VAT</th></tr></thead><tbody>${D.orders.slice(0, 6).map((o) => `<tr class="clk" onclick="location.hash='#/order'"><td><a>${o.id}</a><div class="sm">${o.placed}</div></td><td>${esc(o.customer)}<div class="sm">${o.channel}</div></td><td>${badge(o.status, o.tone)}</td><td class="r num">${gbp(o.total, 2)}</td></tr>`).join('')}</tbody></table></div>`, { np: true, right: '<a href="#/orders" class="btn s">All orders</a>' })}
        ${card('Supplier feed health', `<div class="tw"><table class="t"><thead><tr><th>Feed</th><th>Last run</th><th>Rows changed (6 runs)</th><th>Status</th></tr></thead><tbody>${D.feeds.map((f) => `<tr><td><b>${esc(f.name)}</b><div class="sm">${f.type} · ${f.every}</div></td><td class="num">${f.last}</td><td>${C.spark(f.history, f.status === 'Failed' ? '#D23B32' : '#2D6CC0', 80, 24)} <span class="sm num">${n(f.rows)}</span></td><td>${badge(f.status, toneOf(f.status))}</td></tr>`).join('')}</tbody></table></div>`, { np: true, right: '<a href="#/feeds" class="btn s">Manage feeds</a>' })}
      </div>
      <div class="g g2 mt">
        ${card('Best sellers this week', `<div class="tw"><table class="t"><thead><tr><th>Product</th><th class="r">Units</th><th class="r">Revenue</th><th class="r">Margin</th><th class="r">Stock</th></tr></thead><tbody>${top.map((p, i) => `<tr><td class="w"><b>${esc(p.name)}</b><div class="sm">${p.mpn}</div></td><td class="r num">${[3, 11, 4, 2, 9, 14][i]}</td><td class="r num">${gbp(p.price * [3, 11, 4, 2, 9, 14][i])}</td><td class="r num">${pct(p.margin)}</td><td class="r num" style="color:${p.stock < 5 ? 'var(--bad)' : 'inherit'}">${p.stock}</td></tr>`).join('')}</tbody></table></div>`, { np: true })}
        ${card('Catalogue health (real data)', C.hbars({ rows: [{ label: 'In UK stock now', value: D.real.stock.local, color: '#7AB929' }, { label: 'Remote stock only', value: D.real.stock.remoteOnly, color: '#2D6CC0' }, { label: 'No stock anywhere', value: D.real.stock.none, color: '#D23B32' }, { label: 'Missing image', value: D.real.quality.noImg, color: '#F2A93B' }, { label: 'Missing EAN', value: D.real.quality.noEan, color: '#F2A93B' }, { label: 'No size / weight', value: D.real.quality.noDims, color: '#B8C2D1' }], lw: 170, w: 560, max: 190110 }) + `<div class="insight"><b>Only 23% of the catalogue can ship from UK stock today.</b>55% is remote stock with longer delivery and 22% has no stock at all, but every product is shown the same way. Source: sicolg.co.uk products.json, 190,110 rows.</div><a class="btn s" href="#/insights">Open full analysis</a>`, { sub: 'from products.json' })}
      </div>`;
  };

  V.insights = () => {
    const R = D.real, tot = D.totals.products, deps = D.departments;
    const top5 = D.categories.slice(0, 5).reduce((a, c) => a + c[1], 0);
    const hhi = deps.reduce((a, d) => a + Math.pow((d.count / tot) * 100, 2), 0);
    const pctOf = (v) => pct((v / tot) * 100);
    return head('Catalogue insights', 'Full analysis of all 190,110 products in sicolg.co.uk/products.json (built 9 Dec 2026 from the EET file of 4 Dec)', `<a class="btn">${ic('dl', 'x')}Export PDF</a>`) +
      `<div class="g g6">
        ${kpi('Products', n(tot), '8 departments · 388 categories')}
        ${kpi('Brands', '407', 'top 10 = ' + pctOf(R.brands.top10))}
        ${kpi('Ship from UK stock', pctOf(R.stock.local), n(R.stock.local) + ' products')}
        ${kpi('Median price', gbp(R.price.med, 2), 'mean ' + gbp(R.price.mean) + ' (skewed)')}
        ${kpi('Missing image', pctOf(R.quality.noImg), n(R.quality.noImg) + ' products')}
        ${kpi('Missing EAN', pctOf(R.quality.noEan), n(R.quality.noEan) + ' products')}
      </div>
      <div class="g g21 mt">
        ${card('Products by department', C.hbars({ rows: deps.map((d) => ({ label: d.name, value: d.count, color: d.color, text: n(d.count) + ' · ' + pct((d.count / tot) * 100) })), lw: 210, w: 700, rh: 34, tw: 120 }), { sub: 'HHI ' + n(Math.round(hhi)) + ' — highly concentrated' })}
        ${card('Stock availability', `<div class="donut-wrap" style="justify-content:center">${C.donut({ parts: [{ label: 'In UK stock', value: R.stock.local, color: '#7AB929' }, { label: 'Remote stock only', value: R.stock.remoteOnly, color: '#2D6CC0' }, { label: 'No stock', value: R.stock.none, color: '#D23B32' }], center: '23%', caption: 'ship today', size: 190 })}</div><div class="legend" style="justify-content:center;margin-top:8px"><span><i style="background:#7AB929"></i>UK stock ${n(R.stock.local)}</span><span><i style="background:#2D6CC0"></i>Remote ${n(R.stock.remoteOnly)}</span><span><i style="background:#D23B32"></i>None ${n(R.stock.none)}</span></div>`)}
      </div>
      <div class="g g2 mt">
        ${card('Stock availability by department', C.bars({ labels: ['Parts', 'Network', 'Consumer', 'POS', 'ProAV', 'Security', 'Cables'], max: 100, series: [{ name: 'UK stock', color: '#7AB929', values: R.deptStock.map((x) => +(x[0] / (x[0] + x[1] + x[2]) * 100).toFixed(1)) }, { name: 'Remote only', color: '#2D6CC0', values: R.deptStock.map((x) => +(x[1] / (x[0] + x[1] + x[2]) * 100).toFixed(1)) }, { name: 'No stock', color: '#E2574C', values: R.deptStock.map((x) => +(x[2] / (x[0] + x[1] + x[2]) * 100).toFixed(1)) }], suffix: '%', h: 240 }) + '<div class="legend"><span><i style="background:#7AB929"></i>UK stock</span><span><i style="background:#2D6CC0"></i>Remote only</span><span><i style="background:#E2574C"></i>No stock</span></div><div class="insight"><b>Parts: only 19% in UK stock, 59% remote.</b>The biggest department needs clear lead times on every page, or next-day promises will be broken.</div>')}
        ${card('Price distribution — all 190,110 products', C.bars({ labels: R.bands.map((b) => b[0]), values: R.bands.map((b) => b[1]), color: '#1C4E8A', h: 210 }) + `<div class="kv mt"><dt>10th / 25th percentile</dt><dd>${gbp(R.price.p10)} / ${gbp(R.price.p25)}</dd><dt>Median / 75th</dt><dd>${gbp(R.price.med)} / ${gbp(R.price.p75)}</dd><dt>90th / 99th percentile</dt><dd>${gbp(R.price.p90)} / ${gbp(R.price.p99)}</dd><dt>Under £1 / over £50,000</dt><dd style="color:var(--bad)">${R.price.under1} / ${R.price.over50k} — check</dd></div>`)}
      </div>
      <div class="g g2 mt">
        ${card('Median and 90th-percentile price by department', C.bars({ grouped: true, labels: ['Security', 'ProAV', 'Network', 'Parts', 'POS', 'Consumer', 'Cables'], series: [{ name: 'Median', color: '#7AB929', values: R.deptPrice.map((d) => d[1]) }, { name: '90th percentile', color: '#1C4E8A', values: R.deptPrice.map((d) => d[2]) }], prefix: '£', h: 230 }) + '<div class="legend"><span><i style="background:#7AB929"></i>Median</span><span><i style="background:#1C4E8A"></i>90th percentile</span></div>')}
        ${card('Top 12 brands by product count', C.hbars({ rows: R.brands.top.map((b, i) => ({ label: b[0], value: b[1], color: i < 4 ? '#1C4E8A' : '#7FA3D1', text: n(b[1]) + ' · ' + pctOf(b[1]) })), lw: 110, w: 560, rh: 25, tw: 110 }) + `<div class="hint">${R.brands.under10} of 407 brands have fewer than 10 products.</div>`)}
      </div>
      <div class="g g2 mt">
        ${card('Data quality — what the feed is missing', C.hbars({ rows: [{ label: 'No size / weight', value: R.quality.noDims, color: '#B8C2D1' }, { label: 'No product type', value: R.quality.noType, color: '#B8C2D1' }, { label: 'No EAN barcode', value: R.quality.noEan, color: '#F2A93B' }, { label: 'No image', value: R.quality.noImg, color: '#F2A93B' }, { label: 'Name cut at 28+ chars', value: R.quality.longNames, color: '#E2574C' }, { label: 'Duplicate MPN', value: R.quality.dupMpn, color: '#E2574C' }].map((r) => ({ ...r, text: n(r.value) + ' · ' + pctOf(r.value) })), lw: 160, w: 600, max: tot, tw: 120 }) + '<div class="insight"><b>Names stop at 43 characters</b>e.g. “65W AC adapter with”, “Flush mount accessory for”. They read as broken on the site and in Google. The back office keeps a full name that feeds cannot overwrite.</div>')}
        ${card('Category long tail', C.hbars({ rows: D.categories.slice(0, 12).map((c) => ({ label: c[0], value: c[1], color: (deps.find((d) => d.short === c[2]) || {}).color })), lw: 170, w: 600, rh: 25 }) + `<div class="kv mt"><dt>Top 5 categories</dt><dd>${pctOf(top5)} of products</dd><dt>Largest leaf category</dt><dd>${n(R.leaves.max)} products</dd><dt>Median leaf category</dt><dd>${R.leaves.median} products</dd><dt>Leaf categories with < 10 products</dt><dd>${R.leaves.under10} of 388</dd></div>`)}
      </div>
      <div class="g g4 mt">
        ${card('Site download', `<div class="big">${R.jsonMB} MB</div><div class="muted">products.json loaded by every visitor (${R.jsonBrMB} MB compressed, ~${R.jsonLoadS} s). An API sends only the 24 products on screen — about 15 KB.</div>`)}
        ${card('Product page size', `<div class="big">${R.productPageKB} KB</div><div class="muted">per product HTML page. Generating 190k of these on every price change does not scale; server rendering with cache does.</div>`)}
        ${card('Manual effort today', `<div class="big">${n(Math.round((tot * 30) / 3600))} h</div><div class="muted">to touch every product once at 30 s each (~${Math.round((tot * 30) / 3600 / 7.5)} working days). Rules and feeds do it in minutes.</div>`)}
        ${card('Checks per day', `<div class="big">${C.fmtK(tot * 12)}</div><div class="muted">stock and price checks if feeds run every 2 hours. Needs background workers and change detection.</div>`)}
      </div>`;
  };

  V.reports = () => {
    const m = D.months, s = D.deptMonthly, tot = m.map((_, i) => s.reduce((a, d) => a + d.values[i], 0));
    return head('Sales reports', 'Six months by department, margin and customer · sample data', `<select class="sel"><option>Last 6 months</option><option>Year to date</option></select><a class="btn">${ic('dl', 'x')}Export to Excel</a>`) +
      `<div class="g g4">${kpi('Revenue, 6 months', gbp(tot.reduce((a, b) => a + b, 0)), '<span class="up">▲ 22%</span> vs previous 6', tot, '#2D6CC0')}${kpi('Orders', n(5912), 'avg 33 a day')}${kpi('Gross margin', '16.7%', 'cost incl. carriage')}${kpi('Trade share of sales', '78%', '214 active trade accounts')}</div>
      <div class="g g21 mt">${card('Revenue by department', C.bars({ labels: m, series: s, prefix: '£', h: 260 }) + `<div class="legend mt">${s.map((d) => `<span><i style="background:${d.color}"></i>${d.name}</span>`).join('')}</div>`)}
      ${card('Margin by department', C.hbars({ rows: D.departments.slice(0, 7).map((d) => ({ label: d.short, value: d.margin, color: d.margin < 15 ? '#F2A93B' : '#7AB929', text: pct(d.margin) })), lw: 120, w: 420, max: 35 }) + '<div class="insight"><b>Parts sell most but earn least.</b>Server & PC parts run at 14.2% margin vs 32.5% on cables. A small rule change on parts moves the whole P&amp;L.</div>')}</div>
      <div class="g g2 mt">${card('Top customers by spend', `<div class="tw"><table class="t"><thead><tr><th>Customer</th><th>Type</th><th class="r">Orders</th><th class="r">Spend (12 m)</th><th>Share</th></tr></thead><tbody>${D.customers.slice(0, 8).map((c) => `<tr><td><b>${esc(c.name)}</b></td><td>${c.type}</td><td class="r num">${c.orders}</td><td class="r num">${gbp(c.spend)}</td><td style="width:140px"><div class="bar"><i style="width:${(c.spend / D.customers[0].spend) * 100}%;background:var(--blue2)"></i></div></td></tr>`).join('')}</tbody></table></div>`, { np: true })}
      ${card('Orders by channel', `<div class="donut-wrap">${C.donut({ parts: [{ label: 'Website', value: 52, color: '#1C4E8A' }, { label: 'Trade portal', value: 27, color: '#7AB929' }, { label: 'Quotes', value: 14, color: '#F2A93B' }, { label: 'API / EDI', value: 7, color: '#8E5CD9' }], center: '5,912', caption: 'orders', size: 170 })}<div class="legend"><span><span><i style="background:#1C4E8A"></i>Website</span><em>52%</em></span><span><span><i style="background:#7AB929"></i>Trade portal</span><em>27%</em></span><span><span><i style="background:#F2A93B"></i>Quotes</span><em>14%</em></span><span><span><i style="background:#8E5CD9"></i>API / EDI</span><em>7%</em></span></div></div>`)}</div>`;
  };

  V.products = (q) => {
    const query = (q.get('q') || '').toLowerCase();
    const deps = [...new Set(D.products.map((p) => p.dept))];
    setTimeout(() => {
      const tb = $('#ptb'), f = { q: $('#pq'), d: $('#pd'), s: $('#ps'), m: $('#pm') };
      const draw = () => {
        const rows = D.products.filter((p) => (!f.q.value || (p.name + p.mpn + p.sku + p.ean + p.brand).toLowerCase().includes(f.q.value.toLowerCase())) && (!f.d.value || p.dept === f.d.value) && (!f.s.value || (f.s.value === 'low' ? p.stock <= 5 : p.status === f.s.value)) && (!f.m.value || p.margin < 10));
        $('#pcount').textContent = rows.length + ' shown of 190,110';
        tb.innerHTML = rows.map((p) => `<tr class="clk"><td><input type="checkbox" class="pc"></td><td class="w" onclick="location.hash='#/product?id=${p.id}'"><div class="pcell">${p.img ? `<img class="thumb" src="${p.img}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'thumb'}))">` : '<div class="thumb" style="display:grid;place-items:center;font-size:10px;color:var(--bad)">no img</div>'}<div><b>${esc(p.brand)} ${esc(p.name)}</b> ${p.locked.length ? `<span class="lock">🔒 ${p.locked.join(', ')}</span>` : ''}<div class="sm">${p.sku} · MPN ${p.mpn} · ${p.ean ? 'EAN ' + p.ean : '<span style="color:var(--bad)">no EAN</span>'} · ${esc(p.leaf)}</div></div></div></td><td>${esc(p.brand)}</td><td><span class="tag">${p.dept}</span></td><td class="r num">${gbp(p.cost, 2)}</td><td class="r num"><b>${gbp(p.price, 2)}</b></td><td class="r num" style="color:${p.margin < 10 ? 'var(--bad)' : 'var(--ok)'};font-weight:600">${pct(p.margin)}</td><td class="r num" style="color:${p.stock <= 5 ? 'var(--bad)' : 'inherit'}">${p.stock >= 500 ? '500+' : p.stock}${p.remote ? `<div class="sm">+${p.remote} remote</div>` : ''}</td><td class="sm">${p.supplier}</td><td>${badge(p.status, toneOf(p.status))}</td></tr>`).join('');
        tb.querySelectorAll('.pc').forEach((c) => c.onchange = () => { const k = tb.querySelectorAll('.pc:checked').length; $('#bulk').classList.toggle('on', k > 0); $('#bulkn').textContent = k + ' selected'; });
      };
      Object.values(f).forEach((el) => el.addEventListener('input', draw)); f.q.value = query; draw();
    });
    return head('Products', '190,110 products · 407 brands · 388 categories — the rows below are real products from sicolg.co.uk', `<a class="btn" href="#/import">${ic('up', 'x')}Bulk import</a><a class="btn">${ic('dl', 'x')}Export</a><a class="btn p" href="#/product">${ic('plus', 'x')}New product</a>`) +
      `<div class="g g4" style="margin-bottom:16px">${kpi('In UK stock', '43,845', '23.1% of catalogue')}${kpi('Missing image', '90,601', '47.7% — fix with supplier images')}${kpi('Missing EAN', '100,218', '52.7% — blocks Google Shopping')}${kpi('Duplicate MPNs', '6,397', 'refurb + new under one part no.')}</div>
      <div class="card"><div class="filters"><input class="inp" id="pq" placeholder="Search name, SKU, MPN, EAN, brand" style="flex:1;min-width:220px"><select class="sel" id="pd"><option value="">All departments</option>${deps.map((d) => `<option>${d}</option>`).join('')}</select><select class="sel" id="ps"><option value="">Any status</option><option>Live</option><option>Hidden</option><option value="low">Stock ≤ 5</option></select><select class="sel" id="pm"><option value="">Any margin</option><option value="low">Below 10%</option></select><span class="muted" id="pcount" style="align-self:center;font-size:12px"></span></div>
      <div class="bulk" id="bulk"><b id="bulkn"></b><button class="btn s">Change category</button><button class="btn s">Apply margin rule</button><button class="btn s">Add to price list</button><button class="btn s">Hide from site</button><button class="btn s">Generate SEO text (AI)</button></div>
      <div class="tw"><table class="t"><thead><tr><th></th><th>Product</th><th>Brand</th><th>Department</th><th class="r">Cost</th><th class="r">Sell ex VAT</th><th class="r">Margin</th><th class="r">Stock</th><th>Source</th><th>Status</th></tr></thead><tbody id="ptb"></tbody></table></div></div>`;
  };

  V.product = (q) => {
    const p = D.products.find((x) => x.id === +q.get('id')) || D.products[0];
    const inc = p.price * 1.2;
    return head(esc(p.name), `${p.sku} · MPN ${p.mpn} · last feed update today 14:00`, `<a class="btn" href="https://sicolg.co.uk" target="_blank">View on site ↗</a><a class="btn">Duplicate</a><a class="btn p">Save changes</a>`, '<a href="#/products">Products</a> / Edit') +
      `<div class="tabs"><a class="on">General</a><a>Pricing</a><a>Stock</a><a>Specifications</a><a>Images (4)</a><a>SEO</a><a>History</a></div>
      <div class="g g21"><div class="g">
        ${card('Details', `${p.img ? `<div style="display:flex;gap:14px;align-items:center;margin-bottom:14px"><img src="${p.img}" alt="" onerror="this.style.visibility='hidden'" style="width:96px;height:96px;object-fit:contain;border:1px solid var(--line);border-radius:10px;background:#fff"><div class="sm">Image from supplier feed · <a>Replace</a> · <a>Add more</a></div></div>` : ''}<div class="g g2"><div class="field"><label>Product name <span class="lock">🔒 locked — feed will not overwrite</span></label><input class="inp" value="${esc(p.brand)} ${esc(p.name)}"><div class="hint">Feed name is cut at ${p.name.length} characters: “${esc(p.name)}”. <a>✨ Write full name with AI</a></div></div><div class="field"><label>Brand</label><input class="inp" value="${esc(p.brand)}"></div><div class="field"><label>MPN</label><input class="inp" value="${p.mpn}"></div><div class="field"><label>EAN</label><input class="inp" value="${p.ean}"></div><div class="field"><label>Department</label><select class="sel"><option>${p.dept}</option></select></div><div class="field"><label>Category</label><select class="sel"><option>${esc(p.leaf)}</option></select></div></div>
          <div class="field"><label>Description <a style="float:right;font-weight:600">✨ Rewrite with AI</a></label><textarea rows="4">${esc(p.name)} — professional-grade ${p.dept.toLowerCase()} product from ${esc(p.brand)}. Trade pricing available; next-day dispatch on stocked items ordered by 4 pm.</textarea></div>`)}
        ${card('Price history (90 days)', C.line({ id: 'ph', values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => +(p.price * (1.06 - i * 0.006 + (i % 3) * 0.004)).toFixed(2)), labels: ['Sep 21', '', '', 'Oct 12', '', '', 'Nov 2', '', '', 'Nov 23', '', '', 'Dec 20'], prefix: '£', h: 180, color: '#7AB929' }), { sub: 'sell price ex VAT' })}
      </div><div class="g">
        ${card('Price breakdown', `<dl class="kv"><dt>Best cost (EET Europarts)</dt><dd>${gbp(p.cost, 2)}</dd><dt>Rule applied</dt><dd><span class="tag">ProAV · brand ${esc(p.brand)} · +${pct(p.margin, 0)}</span></dd><dt>Sell ex VAT</dt><dd>${gbp(p.price, 2)}</dd><dt>Sell inc VAT (20%)</dt><dd>${gbp(inc, 2)}</dd><dt>Margin</dt><dd style="color:var(--ok)">${gbp(p.price - p.cost, 2)} · ${pct(p.margin)}</dd></dl><hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><b style="font-size:12px">Trade tiers</b><dl class="kv" style="margin-top:6px"><dt>Trade (standard)</dt><dd>${gbp(p.price * 0.97, 2)}</dd><dt>Reseller gold</dt><dd>${gbp(p.price * 0.94, 2)}</dd><dt>Contract — Northgate DC</dt><dd>${gbp(p.price * 0.92, 2)} 🔒</dd></dl>`)}
        ${card('Stock by source', `<table class="t"><thead><tr><th>Source</th><th class="r">Qty</th><th class="r">Lead</th></tr></thead><tbody><tr><td>Own warehouse · bin A-14-3</td><td class="r">${Math.min(p.stock, 3)}</td><td class="r">Same day</td></tr><tr><td>EET Europarts</td><td class="r">${p.stock}</td><td class="r">1–2 days</td></tr><tr><td>Supplier B</td><td class="r">0</td><td class="r">—</td></tr></tbody></table><div class="callout info mt">Site shows <b>&nbsp;“${p.stock} in stock — next-day dispatch”</b></div>`, { np: true })}
      </div></div>`;
  };

  V.import = () => head('Import & export', 'Update thousands of rows from Excel or CSV — preview before anything is saved', '<a class="btn">Templates</a><a class="btn">Export catalogue</a>') +
    `<div class="steps card" style="padding:16px 10px;margin-bottom:16px">${['Upload', 'Map columns', 'Preview', 'Import', 'Report'].map((s, i) => `<div class="step ${i < 2 ? 'done' : i === 2 ? 'cur' : ''}"><div class="o">${i < 2 ? '✓' : i + 1}</div>${s}</div>`).join('')}</div>
    <div class="g g12"><div class="g">${card('File', `<div class="drop"><b>eet_pricelist_dec20.xlsx</b><div class="muted">48,212 rows · 14 columns · 6.4 MB</div><button class="btn s mt">Replace file</button></div>`)}
      ${card('Column mapping', ['Item No.→ SKU', 'Manufacturer Part→ MPN', 'EAN→ EAN', 'Description→ Name', 'Cost GBP→ Cost price', 'Qty→ Stock (supplier)', 'Brand→ Brand'].map((m) => { const [a, b] = m.split('→'); return `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #EEF1F6;font-size:13px"><span class="muted">${a}</span><b>→ ${b}</b></div>`; }).join('') + '<div class="hint">Saved as “EET price list” — reused automatically next time.</div>')}</div>
      <div class="g">${`<div class="g g4">${kpi('Will update', '45,904', 'price or stock changed')}${kpi('New products', '1,630', 'created as hidden')}${kpi('Unchanged', '540', 'skipped')}${kpi('Errors', '138', 'listed below')}</div>`}
      ${card('Preview of changes', `<div class="tw"><table class="t"><thead><tr><th>Row</th><th>SKU</th><th>Field</th><th class="r">Now</th><th class="r">New</th><th>Check</th></tr></thead><tbody>${[[2, 'SG-204810', 'Cost', '£6,214.00', '£6,180.40', 'ok'], [3, 'SG-205032', 'Stock', '14', '0', 'warn'], [7, 'SG-206118', 'Cost', '£41.20', '£58.90', 'warn'], [12, '—', 'EAN', '', '5099206071', 'bad'], [15, 'SG-204958', 'Name', 'locked', '(kept)', 'info'], [21, 'SG-209441', 'Sell', '£19.80', '£17.10', 'bad']].map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="r num">${r[3]}</td><td class="r num"><b>${r[4]}</b></td><td>${badge({ ok: 'OK', warn: r[2] === 'Stock' ? 'Now out of stock' : 'Cost +43%', bad: r[2] === 'EAN' ? 'Duplicate EAN' : 'Below cost', info: 'Manual lock' }[r[5]], r[5])}</td></tr>`).join('')}</tbody></table></div>`, { np: true, right: '<button class="btn s">Download error report</button><button class="btn s p">Import 47,534 rows</button>' })}</div></div>`;

  V.pricing = () => {
    setTimeout(() => { const sl = $('#msl'), out = () => { const m = +sl.value; $('#mv').textContent = m + '%'; const avg = 14.2 + (m - 14) * 0.92; $('#mavg').textContent = pct(avg); $('#mchg').textContent = n(60331 - Math.abs(m - 14) * 120); $('#mrev').textContent = (m >= 14 ? '+' : '') + gbp((m - 14) * 2410) + '/month';
        $('#mchart').innerHTML = C.bars({ grouped: true, labels: ['<8%', '8–12%', '12–16%', '16–20%', '20–25%', '>25%'], series: [{ name: 'Now', values: [38, 9200, 31400, 12900, 4800, 1993], color: '#C9D4E6' }, { name: 'After', values: [m > 9 ? 0 : 38, Math.max(0, 9200 - (m - 14) * 2200), Math.max(0, 31400 - (m - 14) * 5200), 12900 + (m - 14) * 5600, 4800 + (m - 14) * 1500, 1993 + (m - 14) * 300], color: '#2D6CC0' }], h: 200 }); C.bindTips($('#mchart')); };
      sl.oninput = out; out(); });
    return head('Pricing rules', 'The most specific rule wins: product → contract → category → brand → supplier → default', '<a class="btn">Price lists</a><a class="btn p">New rule</a>') +
      `<div class="g g21"><div>${card('Rules', `<div class="tw"><table class="t"><thead><tr><th>Priority</th><th>Applies to</th><th>Rule</th><th class="r">Products</th><th>Guard</th><th>Status</th></tr></thead><tbody>${[[1, 'Product override', 'Fixed price', '1,214', 'Never below cost', 'Live'], [2, 'Contract · Northgate DC', 'Cost + 8%', '3,402', 'Min £1 margin', 'Live'], [3, 'Category · Notebooks & Spare Parts', 'Cost + 14%', '60,331', 'Round to .99', 'Live'], [4, 'Brand · Ubiquiti', 'Cost + 18%', '1,108', 'MAP respected', 'Live'], [5, 'Category · Cables', 'Cost + 35%', '740', '—', 'Live'], [6, 'Supplier · Supplier B', 'Cost + 16%', '18,190', '—', 'Draft'], [7, 'Default', 'Cost + 15%', 'rest', 'Never below cost', 'Live']].map((r) => `<tr><td><span class="tag">${r[0]}</span></td><td><b>${r[1]}</b></td><td>${r[2]}</td><td class="r num">${r[3]}</td><td class="sm">${r[4]}</td><td>${badge(r[5], r[5] === 'Live' ? 'ok' : 'mute')}</td></tr>`).join('')}</tbody></table></div>`, { np: true })}
      ${card('How one price is worked out', `<div class="steps" style="margin-top:6px">${[['Supplier cost', '£1,781.78'], ['Best of 3 sources', 'EET'], ['Rule: ProAV +11%', '£1,977.78'], ['Guard checks', 'above cost ✓'], ['Rounding', '.78 kept'], ['Live on site', '£1,977.78']].map((s, i) => `<div class="step done"><div class="o">${i + 1}</div><b style="font-size:12px">${s[0]}</b><div class="sm" style="font-size:11.5px">${s[1]}</div></div>`).join('')}</div><div class="hint mt">Example: AVer PTZ330UV2B. Every price on the site can show which rule set it, and staff can see the reason on the product page.</div>`, { cls: 'mt' })}</div>
      <div>${card('Impact simulator', `<div class="field"><label>Notebooks & Spare Parts — margin <b id="mv" style="float:right"></b></label><input type="range" min="8" max="24" value="16" class="slider" id="msl"></div><dl class="kv"><dt>Products repriced</dt><dd id="mchg"></dd><dt>Avg department margin</dt><dd id="mavg"></dd><dt>Est. gross profit change</dt><dd id="mrev" style="color:var(--ok)"></dd></dl><div id="mchart" class="mt"></div><div class="legend"><span><i style="background:#C9D4E6"></i>Now</span><span><i style="background:#2D6CC0"></i>After change</span></div><div class="callout warn mt">Feed runs pause automatically if more than 5% of prices move in one run.</div>`, { sub: 'drag to preview' })}</div></div>`;
  };

  V.feeds = () => head('Supplier feeds', 'Today the site is rebuilt by hand from one EET file (4 Dec). This page replaces that with scheduled, checked syncs.', '<a class="btn">Run all now</a><a class="btn p">Add supplier</a>') +
    `<div class="g g4">${kpi('Products synced', '190,110', 'from 3 sources')}${kpi('Rows changed today', '18,406', 'stock 15,920 · cost 2,486')}${kpi('Avg run time', '4 m 12 s', 'full catalogue 11 m')}${kpi('Failed runs (7 d)', '1', 'Supplier B · 06:00 today')}</div>
    <div class="g g2 mt">${D.feeds.map((f) => card(esc(f.name), `<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:180px"><dl class="kv"><dt>Method</dt><dd>${f.type}</dd><dt>Schedule</dt><dd>${f.every}</dd><dt>Products</dt><dd>${n(f.total)}</dd><dt>Last run</dt><dd>${f.last} · ${n(f.rows)} rows changed</dd></dl></div><div style="width:240px">${C.bars({ labels: ['-5', '-4', '-3', '-2', '-1', 'last'], values: f.history, color: f.status === 'Failed' ? '#D23B32' : '#2D6CC0', h: 120, w: 260 })}</div></div>${f.note ? `<div class="callout ${f.status === 'Failed' ? 'warn' : 'info'} mt">${f.note} <a style="margin-left:auto;font-weight:600">${f.status === 'Failed' ? 'Retry' : 'Review 412 →'}</a></div>` : ''}`, { right: badge(f.status, toneOf(f.status)) })).join('')}</div>
    ${card('Run log', `<div class="tw"><table class="t"><thead><tr><th>Time</th><th>Feed</th><th class="r">Read</th><th class="r">Changed</th><th class="r">Errors</th><th>Duration</th><th>Result</th></tr></thead><tbody>${[['14:21', 'Own warehouse — stock', '2,140', '61', '0', '3 s', 'OK'], ['14:00', 'EET Europarts — stock & cost', '171,920', '2,814', '0', '3 m 58 s', 'OK'], ['12:00', 'EET Europarts — stock & cost', '171,920', '2,710', '4', '4 m 06 s', 'OK'], ['06:00', 'Supplier B — full catalogue', '0', '0', '1', '2 s', 'Failed'], ['02:00', 'EET Europarts — full catalogue', '171,920', '412', '0', '11 m 02 s', 'Review']].map((r) => `<tr><td class="num">${r[0]}</td><td>${r[1]}</td><td class="r num">${r[2]}</td><td class="r num">${r[3]}</td><td class="r num">${r[4]}</td><td>${r[5]}</td><td>${badge(r[6], toneOf(r[6]))}</td></tr>`).join('')}</tbody></table></div>`, { np: true, cls: 'mt' })}`;

  V.orders = () => {
    setTimeout(() => { const c = $('#ocard'); c.querySelectorAll('.tabs a').forEach((a) => a.onclick = () => { c.querySelectorAll('.tabs a').forEach((x) => x.classList.remove('on')); a.classList.add('on'); c.querySelectorAll('tbody tr').forEach((r) => r.style.display = !a.dataset.f || r.dataset.s === a.dataset.f ? '' : 'none'); }); });
    const cnt = (s) => D.orders.filter((o) => o.status === s).length;
    return head('Orders', 'Card and credit-account orders, from basket to invoice', '<a class="btn">Export</a><a class="btn p">Create order</a>') +
      `<div class="g g4" style="margin-bottom:16px">${kpi('Open orders', '58', '£41,220 ex VAT')}${kpi('Ship today', '19', '6 before 16:00')}${kpi('Awaiting supplier', '8', 'POs sent')}${kpi('On credit hold', '4', '£9,870 blocked')}</div>
      <div class="card" id="ocard"><div class="tabs" style="padding:0 12px;margin:0">${[['All', D.orders.length], ['Picking', cnt('Picking')], ['Awaiting supplier', cnt('Awaiting supplier')], ['Packed', cnt('Packed')], ['Shipped', cnt('Shipped')], ['Credit hold', cnt('Credit hold')]].map((t, i) => `<a class="${i ? '' : 'on'}" data-f="${i ? t[0] : ''}">${t[0]}<span class="c">${t[1]}</span></a>`).join('')}</div>
      <div class="tw"><table class="t"><thead><tr><th>Order</th><th>Customer</th><th>Placed</th><th>Channel</th><th class="r">Lines</th><th>Payment</th><th>Fulfilment</th><th class="r">Total ex VAT</th></tr></thead><tbody>${D.orders.map((o) => `<tr class="clk" data-s="${o.status}" onclick="location.hash='#/order'"><td><a><b>${o.id}</b></a></td><td>${esc(o.customer)} <span class="sm">${o.type}</span></td><td class="sm">${o.placed}</td><td><span class="tag">${o.channel}</span></td><td class="r">${o.lines}</td><td class="sm">${o.payment}</td><td>${badge(o.status, o.tone)}</td><td class="r num"><b>${gbp(o.total, 2)}</b></td></tr>`).join('')}</tbody></table></div></div>`;
  };

  V.order = () => {
    const lines = [[D.products[0], 2, 'EET UK stock', 'Picked'], [D.products[28], 10, 'EET UK stock', 'Picked'], [D.products[23], 1, 'Drop-ship from EET', 'PO sent'], [D.products[17], 4, 'EET UK stock', 'To pick']];
    const sub = lines.reduce((a, l) => a + l[0].price * l[1], 0), cost = lines.reduce((a, l) => a + l[0].cost * l[1], 0);
    return head('Order SO-104260', 'Kent IT Solutions Ltd · placed today 11:42 via trade portal · PO KIT-7781', '<a class="btn">Print pick list</a><a class="btn">Split shipment</a><a class="btn p">Mark packed</a>', '<a href="#/orders">Orders</a> / SO-104260') +
      `<div class="card" style="padding:16px 10px"><div class="steps">${['Placed', 'Credit check', 'Stock reserved', 'Picking', 'Shipped', 'Invoiced'].map((s, i) => `<div class="step ${i < 3 ? 'done' : i === 3 ? 'cur' : ''}"><div class="o">${i < 3 ? '✓' : i + 1}</div>${s}<div class="sm" style="font-size:11px">${['11:42', '11:42 · passed', '11:43', 'now', '', ''][i]}</div></div>`).join('')}</div></div>
      <div class="g g21 mt">${card('Lines', `<div class="tw"><table class="t"><thead><tr><th>Product</th><th class="r">Qty</th><th>Source</th><th class="r">Cost</th><th class="r">Sell</th><th class="r">Margin</th><th>Status</th></tr></thead><tbody>${lines.map(([p, q, s, st]) => `<tr><td class="w"><b>${esc(p.name)}</b><div class="sm">${p.mpn}</div></td><td class="r">${q}</td><td class="sm">${s}</td><td class="r num">${gbp(p.cost * q, 2)}</td><td class="r num">${gbp(p.price * q, 2)}</td><td class="r num">${pct(p.margin)}</td><td>${badge(st, st === 'Picked' ? 'ok' : st.startsWith('PO') ? 'info' : 'warn')}</td></tr>`).join('')}</tbody></table></div><div style="padding:12px 16px;display:flex;justify-content:flex-end"><dl class="kv" style="min-width:280px"><dt>Subtotal ex VAT</dt><dd>${gbp(sub, 2)}</dd><dt>Delivery</dt><dd>Free (over £250)</dd><dt>VAT 20%</dt><dd>${gbp(sub * 0.2, 2)}</dd><dt>Total</dt><dd style="font-size:16px">${gbp(sub * 1.2, 2)}</dd><dt>Gross profit</dt><dd style="color:var(--ok)">${gbp(sub - cost, 2)} · ${pct(((sub - cost) / sub) * 100)}</dd></dl></div>`, { np: true })}
      <div class="g">${card('Customer & credit', `<dl class="kv"><dt>Account</dt><dd>Kent IT Solutions Ltd</dd><dt>Terms</dt><dd>30 days</dd><dt>Credit limit</dt><dd>£25,000</dd><dt>Used incl. this order</dt><dd>£17,940</dd></dl><div class="bar mt"><i style="width:72%;background:var(--warn)"></i></div><div class="hint">72% used · no overdue invoices</div>`)}
      ${card('Shipments', `<div class="kc"><b>Shipment 1 · own stock</b><span class="sm">3 lines · DPD next day · label ready</span></div><div class="kc"><b>Shipment 2 · drop-ship</b><span class="sm">Cambium EX3030RM-P · from EET · ETA 23 Dec</span></div>`)}
      ${card('Activity', `<div class="sm">11:43 Stock reserved (3 lines) · 11:43 PO-88213 emailed to EET · 11:42 Credit check passed · 11:42 Order placed by J. Turner</div>`)}</div></div>`;
  };

  V.customers = () => head('Customers & trade accounts', '214 trade accounts · 7 applications waiting', '<a class="btn">Export</a><a class="btn p">Add account</a>') +
    `<div class="g g4">${kpi('Credit extended', '£1.42M', 'across 214 accounts')}${kpi('Credit used', '£688k', '48% utilisation')}${kpi('Overdue', '£23,410', '3 accounts · on hold', [12, 14, 9, 18, 22, 23], '#D23B32')}${kpi('Days sales outstanding', '34 days', 'target 30')}</div>
    <div class="g g21 mt">${card('Accounts', `<div class="tw"><table class="t"><thead><tr><th>Company</th><th>Terms</th><th>Credit used</th><th class="r">Overdue</th><th class="r">Orders</th><th>Manager</th></tr></thead><tbody>${D.customers.map((c) => { const u = c.used / c.limit; return `<tr><td><b>${esc(c.name)}</b><div class="sm">${c.id} · ${c.contacts} contacts · since ${c.since}</div></td><td>${c.terms}</td><td style="min-width:170px"><div class="bar"><i style="width:${Math.min(100, u * 100)}%;background:${u > 1 ? 'var(--bad)' : u > 0.8 ? 'var(--warn)' : 'var(--ok)'}"></i></div><div class="sm num">${gbp(c.used)} of ${gbp(c.limit)}</div></td><td class="r num" style="color:${c.overdue ? 'var(--bad)' : 'inherit'}">${c.overdue ? gbp(c.overdue) : '—'}</td><td class="r">${c.orders}</td><td class="sm">${c.manager}</td></tr>`; }).join('')}</tbody></table></div>`, { np: true })}
    <div class="g">${card('Trade applications', ['Ridgeway Computers Ltd|12841092|Active · 9 yrs|VAT ✓', 'Folkestone Tech Hub|14550218|Active · 2 yrs|VAT ✓', 'Quantum Prints|—|Not found|VAT ✗'].map((r) => { const [a, b, c, d] = r.split('|'); const ok = c.startsWith('Active'); return `<div class="kc"><b>${a}</b><span class="sm">Companies House ${b} · ${c} · ${d}</span><div style="margin-top:8px;display:flex;gap:6px"><button class="btn s ${ok ? 'g' : ''}">${ok ? 'Approve' : 'Ask for documents'}</button><button class="btn s">Decline</button></div></div>`; }).join(''))}
    ${card('Credit utilisation spread', C.bars({ labels: ['<25%', '25–50%', '50–80%', '80–100%', '>100%'], values: [61, 72, 49, 29, 3], series: [{ values: [61, 72, 49, 29, 3], colors: ['#7AB929', '#7AB929', '#2D6CC0', '#F2A93B', '#D23B32'] }], h: 170 }))}</div></div>`;

  V.quotes = () => head('Quotes', 'Project pricing that turns into an order in one click', '<a class="btn p">New quote</a>') +
    `<div class="g g4">${kpi('Open quote value', '£170,950', '6 quotes')}${kpi('Win rate (90 d)', '38%', '<span class="up">▲ 6 pt</span>')}${kpi('Avg time to price', '3.2 h', 'target 4 h')}${kpi('Needs approval', '1', 'margin under 12%')}</div>
    <div class="g g21 mt">${card('Quote list', `<div class="tw"><table class="t"><thead><tr><th>Quote</th><th>Customer</th><th class="r">Value ex VAT</th><th class="r">Margin</th><th>Expires</th><th>Status</th></tr></thead><tbody>${D.quotes.map((q) => `<tr><td><b>${q.id}</b><div class="sm">${esc(q.title)}</div></td><td>${esc(q.customer)}<div class="sm">${q.lines} lines</div></td><td class="r num">${gbp(q.value)}</td><td class="r num" style="color:${q.margin < 12 ? 'var(--bad)' : 'inherit'}">${pct(q.margin)}</td><td>${q.expires}</td><td>${badge(q.status, toneOf(q.status))}</td></tr>`).join('')}</tbody></table></div>`, { np: true })}
    ${card('Q-2291 · line pricing', `<div class="qrow h"><span>MPN</span><span>Item</span><span>Qty</span><span>Cost</span><span>Quote</span></div>${[['P52534-B21', 'HPE DL380 Gen11 8SFF', 12, 4980, 5390], ['P49610-B21', 'Xeon Gold 6430 kit', 12, 1620, 1760], ['P43328-B21', '32GB DDR5 RDIMM', 96, 104, 118]].map((r) => `<div class="qrow"><span class="sm">${r[0]}</span><span>${r[1]}</span><span>${r[2]}</span><span class="num">${gbp(r[3])}</span><span class="num"><b>${gbp(r[4])}</b></span></div>`).join('')}<div class="callout warn" style="margin:12px">Margin 11.2% is below the 12% floor — sent to pricing manager.</div><div style="padding:0 12px 12px;display:flex;gap:8px"><button class="btn s g">Approve & send</button><button class="btn s">Edit</button></div>`, { np: true })}</div>`;

  V.returns = () => head('Returns / RMA', 'Request → approve → receive → inspect → resolve, each step emailed to the customer', '<a class="btn p">New RMA</a>') +
    `<div class="g g4" style="margin-bottom:16px">${kpi('Open RMAs', '8', '5 awaiting inspection')}${kpi('Return rate (90 d)', '1.3%', 'of order lines')}${kpi('Avg resolution', '4.1 days', 'target 5')}${kpi('Top reason', 'Faulty', '44% of returns')}</div>
    <div class="kb">${Object.entries(D.rmas).map(([k, list]) => `<div class="col"><h4>${k}<span class="tag">${list.length}</span></h4>${list.map((r) => `<div class="kc"><span class="sm">${r[0]}</span><b>${esc(r[1])}</b><span class="sm">${esc(r[2])} · ${esc(r[3])}</span>${k === 'Received' ? '<div style="margin-top:8px;display:flex;gap:6px"><button class="btn s">Refund</button><button class="btn s">Replace</button><button class="btn s">Credit note</button></div>' : ''}</div>`).join('')}</div>`).join('')}</div>`;

  V.seo = () => head('SEO & AI search', '190,506 indexable pages — product schema, sitemaps, Google Merchant and AI answer engines', '<a class="btn">Submit sitemaps</a><a class="btn p">✨ Bulk generate meta</a>') +
    `<div class="g g4">${kpi('Pages with meta description', '31%', '58,934 of 190,110', [12, 15, 18, 22, 27, 31], '#7AB929')}${kpi('Product schema (JSON-LD)', '100%', 'price, stock, GTIN, brand')}${kpi('Sitemap files', '4', '50,000 URLs each')}${kpi('Merchant Center feed', '186,912', 'approved items')}</div>
    <div class="g g2 mt">${card('Content coverage', C.hbars({ rows: [{ label: 'Title tag', value: 100, color: '#7AB929', text: '100%' }, { label: 'Meta description', value: 31, color: '#F2A93B', text: '31%' }, { label: 'Product image', value: 96, color: '#7AB929', text: '96%' }, { label: 'Specs table', value: 82, color: '#2D6CC0', text: '82%' }, { label: 'Long description', value: 18, color: '#D23B32', text: '18%' }, { label: 'FAQ / Q&A (for AI answers)', value: 4, color: '#D23B32', text: '4%' }], lw: 190, w: 560, max: 100 }))}
    ${card('AI meta generator', `<div class="field"><label>Product</label><input class="inp" value="AVer PTZ330UV2B 4Kp60 30X Zoom"></div><div class="field"><label>Generated title (58 chars)</label><input class="inp" value="AVer PTZ330UV2B 4K PTZ Camera, 30x Zoom | Trade Price UK"></div><div class="field"><label>Generated description (152 chars)</label><textarea rows="3">Buy the AVer PTZ330UV2B 4Kp60 PTZ camera with 30x optical zoom. Trade pricing ex VAT, in stock with next-day UK dispatch on orders by 4pm.</textarea></div><div style="display:flex;gap:8px"><button class="btn s g">Approve</button><button class="btn s">Regenerate</button><span class="muted" style="font-size:12px;align-self:center">Brand voice & banned words set in settings</span></div>`)}</div>`;

  V.integrations = () => {
    const L = [['EET Europarts', 'Supplier feed · API + SFTP', '#1C4E8A', 'EET', 1], ['Supplier B', 'Supplier feed · FTP XML', '#5D6B82', 'SB', 1], ['Stripe', 'Card payments, refunds, 3-D Secure', '#635BFF', 'S', 1], ['Xero', 'Invoices, credit notes, payments', '#13B5EA', 'X', 1], ['DPD / Royal Mail', 'Labels and tracking', '#DC0032', 'DPD', 1], ['Companies House', 'Trade application checks', '#0B0C0C', 'CH', 1], ['HMRC VAT check', 'Validate VAT numbers', '#00703C', 'VAT', 1], ['Algolia / Meilisearch', 'Instant search, MPN & EAN lookup', '#5468FF', 'Q', 1], ['Google Merchant Center', 'Shopping feed, free listings', '#4285F4', 'G', 1], ['Postmark', 'Order, quote and RMA emails', '#FFDE00', 'PM', 1], ['Reseller data feed', 'CSV/XML feed for your resellers', '#7AB929', 'RF', 0], ['Webhooks', 'Send events to a CRM or ERP', '#8E5CD9', 'WH', 0]];
    setTimeout(() => document.querySelectorAll('.sw').forEach((s) => s.onclick = () => s.classList.toggle('on')));
    return head('Integrations', 'Every outside service on one page — switch on, set keys, read the log') + `<div class="g g3">${L.map((l) => `<div class="card intg"><div class="lg" style="background:${l[2]};color:${l[2] === '#FFDE00' ? '#000' : '#fff'}">${l[3]}</div><div><h4>${l[0]}</h4><p>${l[1]}</p><p style="margin-top:6px"><a>Settings</a> · <a>Log</a></p></div><button class="sw ${l[4] ? 'on' : ''}" aria-label="toggle"></button></div>`).join('')}</div>`;
  };

  V.users = () => {
    const roles = ['Owner', 'Catalogue', 'Pricing', 'Sales', 'Warehouse', 'Accounts'];
    const perms = [['Products — edit', 1, 1, 1, 0, 0, 0], ['Prices & rules', 1, 0, 1, 0, 0, 0], ['Orders — view', 1, 1, 1, 1, 1, 1], ['Orders — refund', 1, 0, 0, 0, 0, 1], ['Credit limits', 1, 0, 0, 0, 0, 1], ['Quotes — approve low margin', 1, 0, 1, 0, 0, 0], ['Integrations & keys', 1, 0, 0, 0, 0, 0]];
    return head('Users, roles & audit log', 'Two-factor login, role-based access and a full change history', '<a class="btn p">Invite user</a>') +
      `<div class="g g2">${card('Role permissions', `<div class="tw"><table class="t matrix"><thead><tr><th>Permission</th>${roles.map((r) => `<th>${r}</th>`).join('')}</tr></thead><tbody>${perms.map((p) => `<tr><td>${p[0]}</td>${p.slice(1).map((v) => `<td class="${v ? 'yes' : 'no'}">${v ? '✓' : '–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`, { np: true })}
      ${card('Audit log', `<div class="tw"><table class="t"><thead><tr><th>When</th><th>Who</th><th>Change</th></tr></thead><tbody>${[['14:22', 'Sarah K.', 'Locked name on SG-205032'], ['14:05', 'System', 'Feed EET stock — 2,814 rows'], ['13:51', 'James P.', 'Rule “Brand · Ubiquiti” 16% → 18%'], ['13:10', 'Ayesha R.', 'Approved trade account Ridgeway Computers'], ['12:40', 'Owner', 'Refund £86.88 on RMA-5512'], ['11:02', 'James P.', 'Imported eet_pricelist_dec20.xlsx (47,534 rows)']].map((r) => `<tr><td class="num">${r[0]}</td><td>${r[1]}</td><td class="w">${r[2]} <a class="sm">undo</a></td></tr>`).join('')}</tbody></table></div>`, { np: true })}</div>`;
  };

  V.portal = () => {
    setTimeout(() => { const ta = $('#qo'), go = () => { const lines = ta.value.split('\n').map((l) => l.trim()).filter(Boolean);
        let tot = 0; $('#qr').innerHTML = lines.map((l) => { const [code, qty] = l.split(/[\s,;]+/); const p = D.products.find((x) => [x.mpn, x.sku, x.ean].map((s) => s.toLowerCase()).includes((code || '').toLowerCase())); const q = +qty || 1;
          if (!p) return `<tr><td>${esc(code)}</td><td colspan="4" style="color:var(--bad)">Not found — check the code</td></tr>`; const pr = p.price * 0.97; tot += pr * q;
          return `<tr><td>${p.mpn}</td><td class="w">${esc(p.name)}</td><td class="r">${q}</td><td class="r">${p.stock >= q ? badge(p.stock >= 500 ? '500+' : p.stock + ' in stock', 'ok') : badge('Only ' + p.stock, 'warn')}</td><td class="r num"><b>${gbp(pr * q, 2)}</b></td></tr>`; }).join('');
        $('#qt').textContent = gbp(tot, 2); $('#qv').textContent = gbp(tot * 1.2, 2); };
      ta.oninput = go; go(); });
    return head('Trade portal — quick order', 'What your trade customers see after login · paste part numbers and quantities', '', 'Customer view') +
      `<div class="g g12"><div class="g">${card('Kent IT Solutions Ltd', `<dl class="kv"><dt>Price list</dt><dd>Trade standard (−3%)</dd><dt>Available credit</dt><dd style="color:var(--ok)">£7,060</dd><dt>Terms</dt><dd>30 days</dd><dt>Account manager</dt><dd>Sarah K.</dd></dl>`)}
        ${card('Paste codes', `<textarea id="qo" rows="7" class="num">PROHDMIHD12.5 4\nUC0066-5G-USB-C-4IN1 10\n5A11J75646 2\n03183-001 1\nXYZ-123 3</textarea><div class="hint">SKU, MPN or EAN, then quantity. One per line.</div>`)}</div>
        ${card('Your order', `<div class="tw"><table class="t"><thead><tr><th>MPN</th><th>Product</th><th class="r">Qty</th><th class="r">Stock</th><th class="r">Line ex VAT</th></tr></thead><tbody id="qr"></tbody></table></div><div style="display:flex;gap:16px;align-items:center;padding:14px 16px;flex-wrap:wrap"><div class="field" style="margin:0"><label>Your PO number</label><input class="inp" placeholder="e.g. KIT-7790"></div><dl class="kv" style="margin-left:auto;min-width:220px"><dt>Total ex VAT</dt><dd id="qt"></dd><dt>Inc VAT</dt><dd id="qv"></dd></dl></div><div style="padding:0 16px 16px;display:flex;gap:8px;justify-content:flex-end"><button class="btn">Save as quote request</button><button class="btn g">Place order on account</button></div>`, { np: true })}</div>`;
  };

  /* ---------- Router ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, '') || 'dashboard';
    const [k, qs] = h.split('?');
    const key = V[k] ? k : 'dashboard';
    const page = $('#page');
    page.innerHTML = V[key](new URLSearchParams(qs || '')) + '<div class="foot">SicolG back office · clickable prototype with sample data · catalogue counts from sicolg.co.uk (Dec 2026) · designed and built by Meezotech</div>';
    document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('on', a.dataset.k === key || (key === 'product' && a.dataset.k === 'products') || (key === 'order' && a.dataset.k === 'orders')));
    $('#side').classList.remove('open'); $('#scrim').classList.remove('open');
    window.scrollTo(0, 0);
    setTimeout(() => C.bindTips(page), 0);
  }
  shell(); window.addEventListener('hashchange', route); route();
})();
