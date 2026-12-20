/* Modals, toasts and button actions for the SicolG prototype */
(function () {
  const D = window.DATA, $ = (s, r = document) => r.querySelector(s);
  const gbp = (v, d = 2) => '£' + Number(v).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const deps = ['Server, Computer & Printer Parts', 'Network', 'Consumer Electronics', 'POS & Auto-ID', 'ProAV Solutions', 'Surveillance & Security', 'Cables'];
  const trade = D.customers.filter((c) => c.type === 'Trade');

  function toast(msg) {
    let w = $('.toast-w'); if (!w) { w = document.createElement('div'); w.className = 'toast-w'; document.body.appendChild(w); }
    const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `<i>✓</i><span>${msg}</span>`; w.appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }

  function open(title, sub, body, foot, opts = {}) {
    let bg = $('#mo-bg');
    if (!bg) { bg = document.createElement('div'); bg.id = 'mo-bg'; bg.className = 'mo-bg'; document.body.appendChild(bg);
      bg.addEventListener('click', (e) => { if (e.target === bg) close(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && bg.classList.contains('on')) close(); }); }
    bg.innerHTML = `<div class="mo ${opts.wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="mo-h"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="mo-x" aria-label="Close">×</button></div><div class="mo-b">${body}</div><div class="mo-f">${foot}</div></div>`;
    bg.classList.add('on'); bg.querySelector('.mo-x').onclick = close;
    bg.querySelectorAll('[data-close]').forEach((b) => b.onclick = () => { close(); if (b.dataset.close) toast(b.dataset.close); });
    bg.querySelectorAll('.seg').forEach((s) => s.querySelectorAll('button').forEach((b) => b.onclick = () => { s.querySelectorAll('button').forEach((x) => x.classList.remove('on')); b.classList.add('on'); }));
    const f = bg.querySelector('input,select,textarea'); if (f) setTimeout(() => f.focus(), 50);
    if (opts.init) opts.init(bg);
  }
  function close() { const bg = $('#mo-bg'); if (bg) bg.classList.remove('on'); }
  const fld = (l, input, hint) => `<div class="field"><label>${l}</label>${input}${hint ? `<div class="hint">${hint}</div>` : ''}</div>`;
  const inp = (id, ph = '', v = '', t = 'text') => `<input class="inp" id="${id}" type="${t}" placeholder="${esc(ph)}" value="${esc(v)}">`;
  const sel = (id, opts) => `<select class="sel" id="${id}">${opts.map((o) => `<option>${esc(o)}</option>`).join('')}</select>`;
  const foot = (primary, msg, extra = '') => `${extra}<button class="btn" data-close>Cancel</button><button class="btn p" data-close="${esc(msg)}">${primary}</button>`;

  const M = {};

  M.newProduct = () => open('New product', 'Created as hidden until it has a price, stock source and image', `
    <div class="g g2">${fld('Product name', inp('np-name', 'e.g. Ubiquiti UniFi U7 Pro Access Point'))}${fld('Brand', `<input class="inp" list="np-brands" placeholder="Start typing — 407 brands"><datalist id="np-brands">${D.real.brands.top.map((b) => `<option value="${b[0]}">`).join('')}</datalist>`)}
    ${fld('MPN (manufacturer part no.)', inp('np-mpn', 'U7-PRO'), 'Checked for duplicates as you type')}${fld('EAN / barcode', inp('np-ean', '13 digits'), '52.7% of the current catalogue has no EAN')}
    ${fld('Department', sel('np-dep', deps))}${fld('Category', sel('np-cat', ['Wireless Access Points', 'Network Switches', 'Wired Routers', 'Fibre Optic Cables', 'Rack Accessories']))}</div>
    <div class="g g2">${fld('Cost price (ex VAT)', inp('np-cost', '0.00', '120.00', 'number'))}${fld('Pricing rule', sel('np-rule', ['Brand · Ubiquiti — cost + 18%', 'Category default — cost + 15%', 'Fixed price (lock)']))}</div>
    <div class="calc" id="np-calc"></div>
    <div class="g g2 mt">${fld('Stock source', sel('np-src', ['EET UK stock', 'EET remote', 'Own warehouse', 'Supplier B']))}${fld('Opening stock', inp('np-stock', '0', '25', 'number'))}</div>
    ${fld('Images', '<div class="drop" style="padding:16px"><b>Drop images here</b><div class="muted">or paste an image URL · JPG, PNG, WebP</div></div>')}
    <label class="chk"><input type="checkbox" checked> Lock name and description so supplier feeds don't overwrite them</label>
    <label class="chk"><input type="checkbox" checked> ✨ Write SEO title, description and specs with AI after saving</label>`,
    `<span class="l">Draft autosaved</span><button class="btn" data-close>Cancel</button><button class="btn" data-close="Saved as hidden draft">Save draft</button><button class="btn p" data-close="Product published — live on sicolg.co.uk within 1 minute">Publish</button>`,
    { wide: true, init: (bg) => { const calc = () => { const c = +$('#np-cost', bg).value || 0, r = $('#np-rule', bg).selectedIndex, m = [18, 15, 0][r]; const s = r === 2 ? c : c * (1 + m / 100);
      $('#np-calc', bg).innerHTML = `<dl class="kv"><dt>Sell price ex VAT</dt><dd>${gbp(s)}</dd><dt>Inc VAT (20%)</dt><dd>${gbp(s * 1.2)}</dd><dt>Margin</dt><dd style="color:${m < 8 ? 'var(--bad)' : 'var(--ok)'}">${gbp(s - c)} · ${s ? ((s - c) / s * 100).toFixed(1) : 0}%</dd></dl>`; };
      $('#np-cost', bg).oninput = calc; $('#np-rule', bg).onchange = calc; calc(); } });

  M.newOrder = () => open('Create order', 'Phone or email order on behalf of a customer', `
    <div class="g g2">${fld('Customer', sel('no-cust', trade.map((c) => c.name)))}${fld('Customer PO number', inp('no-po', 'e.g. KIT-7790'))}</div>
    <div class="calc" id="no-credit" style="margin-bottom:14px"></div>
    <label style="font-size:12px;font-weight:600;color:#40506A">Lines — type an MPN or SKU</label>
    <div id="no-lines" class="mt"></div><button class="btn s" id="no-add">+ Add line</button>
    <div class="g g2 mt">${fld('Delivery', sel('no-del', ['DPD next day (free over £250)', 'Royal Mail Tracked 48', 'Collection', 'Drop-ship from supplier']))}${fld('Payment', sel('no-pay', ['On account (30 days)', 'Card — send payment link', 'Bank transfer — pro forma']))}</div>
    <div class="calc" id="no-tot"></div>`,
    `<span class="l">Stock is reserved when the order is created</span><button class="btn" data-close>Cancel</button><button class="btn" data-close="Saved as quote Q-2292">Save as quote</button><button class="btn p" data-close="Order SO-104261 created · confirmation emailed">Create order</button>`,
    { wide: true, init: (bg) => {
      const lines = [['PROHDMIHD12.5', 4], ['UC0066-5G-USB-C-4IN1', 10]];
      const draw = () => {
        $('#no-lines', bg).innerHTML = lines.map((l, i) => { const p = D.products.find((x) => x.mpn.toLowerCase() === String(l[0]).toLowerCase());
          return `<div class="lines-row"><input class="inp" data-i="${i}" data-k="0" value="${esc(l[0])}"><input class="inp" type="number" data-i="${i}" data-k="1" value="${l[1]}"><span style="font-size:12.5px">${p ? `<b>${gbp(p.price * l[1])}</b> <span class="muted">· ${p.stock ? p.stock + ' in stock' : 'remote ' + p.remote}</span>` : '<span style="color:var(--bad)">Not found</span>'}</span><button class="btn s" data-rm="${i}" aria-label="Remove line">×</button></div>`; }).join('');
        $('#no-lines', bg).querySelectorAll('input').forEach((x) => x.onchange = () => { lines[x.dataset.i][x.dataset.k] = x.dataset.k === '1' ? +x.value : x.value; draw(); });
        $('#no-lines', bg).querySelectorAll('[data-rm]').forEach((b) => b.onclick = () => { lines.splice(+b.dataset.rm, 1); draw(); });
        const sub = lines.reduce((a, l) => { const p = D.products.find((x) => x.mpn.toLowerCase() === String(l[0]).toLowerCase()); return a + (p ? p.price * l[1] : 0); }, 0);
        $('#no-tot', bg).innerHTML = `<dl class="kv"><dt>Subtotal ex VAT</dt><dd>${gbp(sub)}</dd><dt>Delivery</dt><dd>${sub >= 250 ? 'Free' : gbp(9.95)}</dd><dt>VAT 20%</dt><dd>${gbp((sub + (sub >= 250 ? 0 : 9.95)) * 0.2)}</dd><dt>Total</dt><dd style="font-size:16px">${gbp((sub + (sub >= 250 ? 0 : 9.95)) * 1.2)}</dd></dl>`;
        credit();
      };
      const credit = () => { const c = trade[$('#no-cust', bg).selectedIndex]; const left = c.limit - c.used;
        $('#no-credit', bg).innerHTML = `<dl class="kv"><dt>Credit limit</dt><dd>${gbp(c.limit, 0)}</dd><dt>Available</dt><dd style="color:${left < 0 ? 'var(--bad)' : 'var(--ok)'}">${gbp(left, 0)}</dd><dt>Overdue</dt><dd style="color:${c.overdue ? 'var(--bad)' : 'inherit'}">${c.overdue ? gbp(c.overdue, 0) + ' — order will go on hold' : 'None'}</dd></dl>`; };
      $('#no-cust', bg).onchange = credit; $('#no-add', bg).onclick = () => { lines.push(['', 1]); draw(); }; draw(); } });

  M.newRule = () => open('New pricing rule', 'The most specific rule wins. You will see the impact before it goes live.', `
    <div class="g g2">${fld('Applies to', sel('nr-type', ['Category', 'Brand', 'Supplier', 'Customer contract', 'Single product']))}${fld('Which one', `<input class="inp" id="nr-val" value="Notebook Accessories">`)}</div>
    <div class="g g2">${fld('Method', sel('nr-m', ['Cost + margin %', 'Cost + fixed £', 'Fixed sell price', 'Match RRP minus %']))}${fld('Margin %', inp('nr-pct', '', '16', 'number'))}</div>
    ${fld('Rounding', `<div class="seg"><button class="on">None</button><button>.99</button><button>.49 / .99</button><button>Whole £</button></div>`)}
    <label class="chk"><input type="checkbox" checked> Never sell below cost</label><label class="chk"><input type="checkbox" checked> Keep at least £1.00 margin per unit</label><label class="chk"><input type="checkbox"> Respect brand minimum advertised price (MAP)</label>
    <div class="callout info mt" id="nr-imp"></div>`, foot('Save rule & preview', 'Rule saved as draft — review the impact before publishing'),
    { init: (bg) => { const f = () => { const p = +$('#nr-pct', bg).value; $('#nr-imp', bg).innerHTML = `Affects <b>&nbsp;37,136&nbsp;</b> products · average margin ${(p * 0.94).toFixed(1)}% · ${p < 14 ? 'prices go down' : 'prices go up'} on ${p < 14 ? '21,400' : '15,736'} items`; }; $('#nr-pct', bg).oninput = f; f(); } });

  M.addSupplier = () => open('Add supplier feed', 'Connect a distributor so stock and cost update on their own', `
    <div class="g g2">${fld('Supplier name', inp('as-n', 'e.g. Ingram Micro UK'))}${fld('Connection', sel('as-c', ['REST API', 'SFTP (CSV / XML)', 'FTP', 'File URL (HTTPS)', 'Email attachment']))}</div>
    <div class="g g2">${fld('Host / URL', inp('as-h', 'sftp.supplier.com'))}${fld('Username', inp('as-u', 'sicolg'))}</div>
    ${fld('Password or API key', '<input class="inp" type="password" placeholder="Stored encrypted, never shown again">')}
    <div class="g g2">${fld('Schedule', sel('as-s', ['Stock every 2 hours, full file daily 02:00', 'Every hour', 'Every 4 hours', 'Daily']))}${fld('Column mapping', sel('as-m', ['Detect automatically', 'Use template: EET price list', 'Map manually']))}</div>
    <label class="chk"><input type="checkbox" checked> Pause the run if more than 5% of prices move by over 15%</label><label class="chk"><input type="checkbox" checked> New products arrive hidden until reviewed</label>`,
    `<button class="btn" data-close="Connection OK — 18,190 rows found, 14 columns">Test connection</button><button class="btn" data-close>Cancel</button><button class="btn p" data-close="Supplier added — first sync starts in 2 minutes">Add supplier</button>`);

  M.newQuote = () => open('New quote', 'Price a project, then send it — the customer accepts online and it becomes an order', `
    <div class="g g2">${fld('Customer', sel('nq-c', trade.map((c) => c.name)))}${fld('Valid until', inp('nq-v', '', '2027-01-03', 'date'))}</div>
    ${fld('Quote title', inp('nq-t', 'e.g. Meeting rooms refresh — 6 sites'))}
    ${fld('Lines (paste MPN and qty, one per line)', '<textarea rows="4">03183-001 6\n83Z45AA#ABU 6\nPROHDMIHD12.5 12</textarea>')}
    <div class="calc"><dl class="kv"><dt>Cost</dt><dd>£9,152.40</dd><dt>Quote total ex VAT</dt><dd>£10,454.40</dd><dt>Margin</dt><dd style="color:var(--ok)">12.5% — above the 12% floor</dd></dl></div>`,
    `<button class="btn" data-close>Cancel</button><button class="btn" data-close="Draft quote Q-2292 saved">Save draft</button><button class="btn p" data-close="Quote Q-2292 emailed to the customer with an accept link">Send quote</button>`);

  M.newRMA = () => open('New return (RMA)', 'Staff can raise one here; customers can also request it from their account', `
    <div class="g g2">${fld('Order number', inp('nr-o', 'SO-104260', 'SO-104260'))}${fld('Line', sel('nr-l', ['Pro HDMI Cable 12.5m Ultra × 4', 'Premium 4-port USB hub × 10', 'Axis P1487-LE × 1']))}</div>
    <div class="g g2">${fld('Quantity', inp('nr-q', '', '1', 'number'))}${fld('Reason', sel('nr-r', ['Faulty', 'Damaged in transit', 'Wrong item sent', 'Ordered in error', 'Not compatible']))}</div>
    ${fld('Customer wants', `<div class="seg"><button class="on">Refund</button><button>Replacement</button><button>Credit note</button></div>`)}
    ${fld('Notes', '<textarea rows="3" placeholder="Fault description, serial number…"></textarea>')}
    <label class="chk"><input type="checkbox" checked> Email the customer a prepaid returns label</label>`, foot('Create RMA', 'RMA-5532 created — label emailed to the customer'));

  M.addAccount = () => open('Add trade account', 'Company details are checked with Companies House and HMRC', `
    <div class="g g2">${fld('Company number', `<div style="display:flex;gap:6px"><input class="inp" id="aa-ch" value="12841092" style="flex:1"><button class="btn s" id="aa-look" type="button">Look up</button></div>`)}${fld('VAT number', inp('aa-vat', 'GB 123 4567 89'))}</div>
    <div id="aa-res"></div>
    <div class="g g2">${fld('Credit limit', sel('aa-l', ['None — card only', '£5,000', '£10,000', '£25,000', '£50,000']))}${fld('Terms', sel('aa-t', ['Card / pro forma', '30 days end of month', '30 days from invoice']))}</div>
    <div class="g g2">${fld('Price list', sel('aa-p', ['Trade standard (−3%)', 'Reseller gold (−6%)', 'Education', 'Contract']))}${fld('Account manager', sel('aa-m', ['Sarah K.', 'James P.', 'Ayesha R.']))}</div>
    ${fld('First contact (email)', inp('aa-e', 'buyer@company.co.uk'))}`, foot('Create account', 'Account created — welcome email with portal login sent'),
    { init: (bg) => { $('#aa-look', bg).onclick = () => { $('#aa-res', bg).innerHTML = '<div class="callout ok" style="margin-bottom:12px">✓ RIDGEWAY COMPUTERS LTD · Active · incorporated 2017 · 14 Mill Lane, Ashford TN24 8AA · no insolvency notices</div>'; }; } });

  M.export = (t) => open(t || 'Export', 'Download what you see, or schedule it by email', `
    ${fld('What', sel('ex-w', ['Products — current filter', 'Whole catalogue (190,110 rows)', 'Orders — last 30 days', 'Customers & credit', 'Price changes — last 7 days']))}
    ${fld('Format', '<div class="seg"><button class="on">Excel (.xlsx)</button><button>CSV</button><button>PDF report</button></div>')}
    ${fld('Columns', ['SKU', 'MPN', 'EAN', 'Name', 'Brand', 'Category', 'Cost', 'Sell ex VAT', 'Margin', 'Stock', 'Supplier'].map((c, i) => `<label class="chk" style="display:inline-flex;margin-right:12px"><input type="checkbox" ${i < 10 ? 'checked' : ''}> ${c}</label>`).join(''))}
    <label class="chk"><input type="checkbox"> Email this export every Monday 08:00</label>`, foot('Download', 'Export ready — download started'));

  M.import = () => open('Import products or prices', 'Excel or CSV · nothing changes until you confirm the preview', `
    <div class="drop"><b>Drop a file here</b><div class="muted">.xlsx, .csv or .xml · up to 200 MB</div><button class="btn s mt" type="button">Choose file</button></div>
    ${fld('Update', '<div class="seg"><button class="on">Prices & stock</button><button>Full product data</button><button>New products only</button></div>')}
    ${fld('Column template', sel('im-t', ['EET price list (saved)', 'Detect automatically', 'New template…']))}`,
    `<button class="btn" data-close>Cancel</button><a class="btn p" href="#/import" data-close>Continue to preview</a>`);

  M.runFeeds = () => open('Run all feeds now?', '', '<p style="margin:0">This reads all 3 sources (about 190,110 rows). It takes around 11 minutes. Price changes over 15% will still pause for review.</p>', foot('Run now', 'Feed runs started — you will get a notification when they finish'));
  M.priceLists = () => open('Price lists', 'Each trade account is on one list; contract prices beat list prices', `<table class="t"><thead><tr><th>List</th><th>Rule</th><th class="r">Accounts</th></tr></thead><tbody>${[['Retail', 'Sell price', '—'], ['Trade standard', '−3% off sell', '161'], ['Reseller gold', '−6% off sell', '38'], ['Education', '−5%, free delivery', '12'], ['Contract — Northgate DC', 'Cost + 8%', '1']].map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class="r">${r[2]}</td></tr>`).join('')}</tbody></table>`, foot('New price list', 'Price list created'));
  M.templates = () => open('Import templates', '', `<table class="t"><tbody>${['EET price list · 14 columns · used 41 times', 'Supplier B XML · 22 fields', 'Stock-only CSV · SKU, Qty', 'New products starter (.xlsx)'].map((r) => `<tr><td>${r}</td><td class="r"><a>Download</a></td></tr>`).join('')}</tbody></table>`, '<button class="btn" data-close>Close</button>');
  M.bulk = (t) => open(t, 'Applies to the selected products', `${fld('Selection', '<div class="calc">3 products selected · or apply to all 36 matching the filter</div>')}${t.includes('category') ? fld('New category', sel('b-c', ['Network › Wired Routers', 'Network › Network Switches', 'Cables › Video Adapters'])) : t.includes('margin') ? fld('Rule', sel('b-r', ['Cost + 15%', 'Cost + 18%', 'Cost + 22%'])) : t.includes('price list') ? fld('Price list', sel('b-p', ['Trade standard', 'Reseller gold', 'Education'])) : t.includes('SEO') ? '<div class="callout info">AI writes a title (≤60 chars), a meta description (≤155 chars) and a spec table for each product. You approve them before they go live.</div>' : '<div class="callout warn">Hidden products stay in the admin and feeds keep updating them.</div>'}`, foot('Apply', t + ' — done for 3 products'));
  M.split = () => open('Split shipment', 'Send what is in stock now; the rest follows', `<table class="t"><thead><tr><th>Line</th><th>Now</th><th>Later</th></tr></thead><tbody><tr><td>Cloud Core Router × 2</td><td>2</td><td>0</td></tr><tr><td>Premium 4-port USB hub × 10</td><td>10</td><td>0</td></tr><tr><td>Axis P1487-LE × 1</td><td>0</td><td>1 (drop-ship, ETA 23 Dec)</td></tr></tbody></table>`, foot('Split', 'Order split into 2 shipments'));
  M.rma = (t) => open(t + ' — RMA-5524', 'Yealink UH42 Headset · Orbit AV Installers', `${fld('Inspection result', sel('r-i', ['Faulty — confirmed', 'No fault found', 'Damaged by customer']))}${fld('Returned unit goes to', '<div class="seg"><button class="on">Back on sale</button><button>Quarantine</button><button>Back to supplier</button></div>')}${t === 'Refund' ? '<div class="calc"><dl class="kv"><dt>Refund to card</dt><dd>£45.70 inc VAT</dd></dl></div>' : t === 'Credit note' ? '<div class="calc">Credit note CN-1182 for £45.70 inc VAT is sent to Xero</div>' : '<div class="calc">A replacement order SO-104262 is created at £0.00</div>'}`, foot(t, `${t} issued — customer emailed`));
  M.placeOrder = () => open('Place order on account?', 'Kent IT Solutions Ltd · Trade standard', '<div class="calc"><dl class="kv"><dt>Order total inc VAT</dt><dd id="po-t"></dd><dt>Available credit after</dt><dd>£5,940.00</dd><dt>Delivery</dt><dd>Free · next working day</dd></dl></div><div class="hint mt">One line was not found and is left out.</div>', foot('Place order', 'Order SO-104263 placed — confirmation sent to j.turner@kentit.co.uk'), { init: (bg) => { $('#po-t', bg).textContent = ($('#qv') || {}).textContent || ''; } });
  M.integration = (n) => open(n + ' settings', 'Keys are stored encrypted', `${fld('Status', '<span class="b ok">Connected</span>')}${fld('API key', '<input class="inp" type="password" value="••••••••••••••••">', 'Last used 2 minutes ago')}${fld('Mode', '<div class="seg"><button class="on">Live</button><button>Test</button></div>')}<h4 style="margin:14px 0 6px;font-size:13px">Recent log</h4><table class="t"><tbody><tr><td class="num">14:20</td><td>OK · 200</td></tr><tr><td class="num">14:02</td><td>OK · 200</td></tr><tr><td class="num">13:41</td><td>Retry · 429, then OK</td></tr></tbody></table>`, foot('Save', n + ' settings saved'));
  M.invite = () => open('Invite user', 'They get an email to set a password and turn on two-factor login', `${fld('Email', inp('iu-e', 'name@sicolg.co.uk'))}${fld('Role', sel('iu-r', ['Catalogue', 'Pricing', 'Sales', 'Warehouse', 'Accounts', 'Owner']))}`, foot('Send invite', 'Invite sent'));
  M.review = () => open('Review 412 paused price changes', 'EET Europarts — full catalogue · 02:00 run', `<table class="t"><thead><tr><th>Product</th><th class="r">Was</th><th class="r">New</th><th class="r">Change</th></tr></thead><tbody>${D.products.slice(0, 6).map((p, i) => { const ch = [22, -18, 41, 17, -26, 19][i]; return `<tr><td><b>${esc(p.brand)} ${esc(p.name)}</b><div class="sm">${p.mpn}</div></td><td class="r num">${gbp(p.price)}</td><td class="r num">${gbp(p.price * (1 + ch / 100))}</td><td class="r" style="color:${ch > 0 ? 'var(--bad)' : 'var(--ok)'};font-weight:700">${ch > 0 ? '+' : ''}${ch}%</td></tr>`; }).join('')}</tbody></table><div class="hint mt">Showing 6 of 412</div>`,
    `<button class="btn" data-close="412 changes rejected — old prices kept">Reject all</button><button class="btn" data-close>Close</button><button class="btn p" data-close="412 price changes published">Approve all</button>`, { wide: true });
  M.notif = () => open('Notifications', '', `<div class="alerts">${[['bad', 'Supplier B feed failed at 06:00', '2 h ago'], ['warn', '412 price changes paused for review', '12 h ago'], ['info', 'New trade application: Ridgeway Computers Ltd', '3 h ago'], ['ok', 'Quote Q-2289 accepted by Cobalt MSP Ltd — order created', 'yesterday']].map(([t, b, s]) => `<div class="al"><div class="dot" style="background:var(--${t}bg);color:var(--${t})">•</div><div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div>`, '<button class="btn" data-close="All marked as read">Mark all read</button>');

  // Button text → action
  const MAP = {
    'New product': ['newProduct'], 'Create order': ['newOrder'], 'New rule': ['newRule'], 'Add supplier': ['addSupplier'], 'New quote': ['newQuote'], 'New RMA': ['newRMA'], 'Add account': ['addAccount'],
    'Export': ['export'], 'Export to Excel': ['export', 'Export sales report'], 'Export catalogue': ['export', 'Export catalogue'], 'Export PDF': ['export', 'Export insights'],
    'Import CSV': ['import'], 'Bulk import': ['import'], 'Replace file': ['import'], 'Run all now': ['runFeeds'], 'Price lists': ['priceLists'], 'Templates': ['templates'],
    'Change category': ['bulk', 'Change category'], 'Apply margin rule': ['bulk', 'Apply margin rule'], 'Add to price list': ['bulk', 'Add to price list'], 'Hide from site': ['bulk', 'Hide from site'], 'Generate SEO text (AI)': ['bulk', 'Generate SEO text (AI)'], '✨ Bulk generate meta': ['bulk', 'Generate SEO text (AI)'],
    'Split shipment': ['split'], 'Refund': ['rma', 'Refund'], 'Replace': ['rma', 'Replacement'], 'Credit note': ['rma', 'Credit note'], 'Place order on account': ['placeOrder'], 'Invite user': ['invite'], 'Review 412 →': ['review'], 'Settings': ['integration'],
  };
  const TOAST = {
    'Save changes': 'Product saved · name stays locked when feeds run', 'Duplicate': 'Copy created as a hidden draft', 'Mark packed': 'SO-104260 packed · DPD label printed', 'Print pick list': 'Pick list sent to the warehouse printer',
    'Approve': 'Approved', 'Decline': 'Declined — applicant emailed', 'Ask for documents': 'Email sent asking for company documents', 'Approve & send': 'Q-2291 approved and emailed to Northgate Data Centre', 'Edit': 'Editing Q-2291',
    'Submit sitemaps': '5 sitemap files submitted to Google Search Console', 'Regenerate': 'New title and description written', 'Download error report': 'error-report.xlsx downloaded (138 rows)', 'Import 47,534 rows': 'Import running in the background — 47,534 rows',
    'Save as quote request': 'Quote request sent to your account manager', 'Retry': 'Supplier B feed retried — file still missing, supplier emailed', 'Log': 'Opening log…'
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.btn, .intg a, .callout a, .bell');
    if (!b || b.closest('.mo')) return;
    if (b.classList.contains('bell')) { M.notif(); return; }
    const t = b.textContent.trim();
    if (MAP[t]) { e.preventDefault(); const [k, a] = MAP[t]; M[k](k === 'integration' ? b.closest('.intg').querySelector('h4').textContent : a); return; }
    if (TOAST[t] && !b.getAttribute('href')) { e.preventDefault(); toast(TOAST[t]); }
  });
  window.MODALS = { toast, open: (k, a) => M[k](a) };
})();
