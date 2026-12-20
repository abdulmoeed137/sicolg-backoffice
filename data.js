/* SicolG Back Office prototype — sample data.
   Catalogue counts are taken from sicolg.co.uk (Dec 2026). Sales, orders and customers are sample data. */
(function () {
  let seed = 20261220;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const ri = (a, b) => Math.floor(a + rnd() * (b - a + 1));

  const departments = [
    { name: 'Server, Computer & Printer Parts', short: 'Server & PC Parts', count: 162134, margin: 14.2, color: '#1C4E8A' },
    { name: 'Network', short: 'Network', count: 8252, margin: 18.6, color: '#7AB929' },
    { name: 'Consumer Electronics', short: 'Consumer Elec.', count: 7178, margin: 16.1, color: '#F2A93B' },
    { name: 'POS & Auto-ID', short: 'POS & Auto-ID', count: 5119, margin: 19.4, color: '#8E5CD9' },
    { name: 'ProAV Solutions', short: 'ProAV', count: 3505, margin: 21.3, color: '#2BB3C0' },
    { name: 'Surveillance & Security', short: 'Surveillance', count: 3180, margin: 20.2, color: '#E2574C' },
    { name: 'Cables', short: 'Cables', count: 740, margin: 32.5, color: '#5D6B82' },
    { name: 'Other', short: 'Other', count: 2, margin: 12.0, color: '#B8C2D1' }
  ];

  const categories = [
    ['Notebooks & Spare Parts', 60331, 'Server & PC Parts'], ['Servers & Computers', 39695, 'Server & PC Parts'],
    ['Data Storage Devices', 19820, 'Server & PC Parts'], ['Printers & Spare Parts', 15293, 'Server & PC Parts'],
    ['Cables (Server & PC)', 7334, 'Server & PC Parts'], ['Home Office', 3998, 'Consumer Elec.'],
    ['Wired Network', 3091, 'Network'], ['Chassis Components', 2576, 'Server & PC Parts'],
    ['Infrastructure', 1790, 'Network'], ['Smart Devices', 1682, 'Consumer Elec.'],
    ['Mobility', 1419, 'POS & Auto-ID'], ['POS & Peripherals', 1233, 'POS & Auto-ID'],
    ['Wireless Network', 955, 'Network'], ['Label Printers', 939, 'POS & Auto-ID'],
    ['Mobile & Tablet Parts', 826, 'Server & PC Parts'], ['Cables (Network)', 811, 'Network'],
    ['Cables (ProAV)', 779, 'ProAV'], ['Mounts & Furnitures', 769, 'ProAV'],
    ['Cameras', 704, 'Surveillance'], ['Racks & Enclosures', 699, 'Network']
  ];

  // Real products from the sicolg.co.uk catalogue feed (products.json, built 2026-12-09): MPN, brand, name as listed, dept, leaf category, price ex VAT, stock, remote stock, EAN, image. Cost is sample.
  const realRows = [["CCR2216-1G-12XS-2XQ", "MikroTik", "Cloud Core Router", 1, "Wired Routers", 2254.48, 3, 34, "4752224000026", "Img_28591057.jpg"], ["AL5SCSC15I/5I", "LOGON PROFESSIONAL", "Fiber Patch Cable 50/125 -", 1, "Fibre Optic Cables", 25.67, 1, 0, "5420016860880", "Img_31929663.jpg"], ["J9778A-RFB", "Hewlett Packard Enterprise", "Procurve 2530-48-PoE+ Switch", 1, "Network Switches", 114.86, 2, 0, "5706998578594", "Img_32543061.jpg"], ["RAB400BL", "Lanview", "1U 19\" SNAP LOCKING, VENTED", 1, "Rack Accessories", 12.08, 5, 0, "5420016840226", "Img_31933554.jpg"], ["FRU00HM665", "Lenovo", "65W USB-C AC adapter for", 2, "Notebook Accessories", 31.8, 0, 116, "5711783901167", "Img_32628293.jpg"], ["463958-001-RFB", "HP", "SPS-AC ADAPTER,65W,3P/RC", 2, "Notebook Accessories", 29.42, 0, 45, "5712505366431", "Img_9057546.jpg"], ["5A11J75646", "Lenovo", "65W AC adapter with", 2, "Notebook Accessories", 30.61, 188, 0, "5715063713259", "Img_38722175.jpg"], ["ES67120020-BULK", "eSTUFF", "INFINITE (GRS) RIGA iPhone SE", 2, "Smart Phones & Accessories", 14.71, 45, 0, "5715063115886", "Img_33581076.jpg"], ["RE67BL004229", "dbramante1928", "Bulk Nuuk iPhone 15 Plus,", 2, "Smart Phones & Accessories", 13.45, 5, 0, "5711428042293", "Img_32539015.jpg"], ["PM45A10000000300", "Brady", "PM45A, Full Touch Display,", 3, "Label Printers", 1764.83, 5, 0, "5704174892243", "Img_28082065.jpg"], ["RAM-HOL-TAB19-CUPSU", "RAM Mounts", "UNPKD RAM TAB-TITE CUPS", 3, "Mounting Kits", 14.96, 0, 36, "793442944024", "Img_9267448.jpg"], ["RAM-D-246HU", "RAM Mounts", "UNPKD VESA BRACKET W/ 1Inch", 3, "Mounting Kits", 113.74, 0, 3, "793442224638", "Img_24884981.jpg"], ["SPV1101-FX-02", "Ergonomic Solutions", "New VESA 75/100 Pole Mount -", 3, "POS System Accessories", 72.59, 5, 0, "5704174471318", "SPV1101-FX.jpg"], ["RAM-234-S2U", "RAM Mounts", "RAM LAPTOP SCREEN SUPPORT", 3, "General", 16.21, 0, 1, "793442910944", "Img_24880548.jpg"], ["855408", "Brodit", "Proclip - Center mount", 3, "Holders", 21.42, 0, 2, "7320288554082", "85540842140.jpg"], ["83Z45AA#ABU", "HP", "Studio X30 All-In-One Video", 4, "Meeting Room Cameras", 515.27, 9, 9, "197497448719", "Img_33536970.jpg"], ["PROHDMIHD12.5", "Vivolink", "Pro HDMI Cable 12.5m Ultra", 4, "HDMI", 57.55, 75, 0, "5711783406297", "Img_26410866.jpg"], ["4X81U29637", "Lenovo", "Stylus Pen 13.5 G Black", 4, "Projector Accessories", 29.75, 0, 51, "195892134015", "Img_37718662.jpg"], ["AUDIOPACK-IC2", "Vivolink", "Audiopack Subwoofer + 2 x Pro", 4, "Speakers", 207.44, 32, 0, "5715328213456", "Img_37514731.jpg"], ["77P35AA", "HP", "Sync 40 Microsoft Teams", 4, "Meeting Room Speakerphones", 129.71, 3, 311, "197029590473", "Img_33405336.jpg"], ["75WM6FE", "Hisense", "75\" GoBoard PRO Touch, Camera", 4, "General", 1007.93, 1, 0, "6973172947463", "Img_37881136.jpg"], ["R8N86A#ABB-RFB", "Hewlett Packard Enterprise", "Aruba 6000 48G 4SFP Managed", 5, "Wired Network", 575.96, 1, 1, "5715328061231", "Img_28049942.jpg"], ["03183-001", "Axis", "P1487-LE", 5, "IP Cameras", 892.5, 82, 0, "7331021090330", "Img_37242487.jpg"], ["5700-371", "Axis", "SPR CONN PUSH PULL PLUG IDC-8", 5, "Installation Accessories", 48.79, 27, 0, "7331021029866", "Img_35911012.jpg"], ["02898-001", "Axis", "P3748-PLVE", 5, "IP Cameras", 2362.15, 8, 0, "7331021086142", "Img_35912941.jpg"], ["UACC-G5-DOME-ULTRA-FM-W", "Ubiquiti", "Flush mount accessory for", 5, "Accessories", 32.07, 152, 0, "810084694411", "Img_34600843.jpg"], ["01211-001", "Axis", "T90D20 POE IR-LED", 5, "Accessories", 470.05, 32, 0, "7331021062177", "Img_35911353.jpg"], ["UC0066-5G-USB-C-4IN1", "MicroConnect", "Premium 4-port USB hub 2x", 6, "Interface Hubs", 16.21, 235, 0, "5715063352151", "Img_36789387.jpg"], ["DANARBC084", "Dell", "Cable Display Port DVI Adaptor", 6, "Video Adapters", 11.9, 14, 0, "5712505743249", "Img_28859511.jpg"], ["P7Z54AA#ABB", "HP", "USB-C to VGA Adapter EU", 6, "Video Adapters", 17.85, 202, 100, "5711783253792", "Img_34250455.jpg"], ["UACC-CRB", "Ubiquiti", "A protective raceway", 6, "Cable Sleeves & Trays", 20.68, 6, 0, "810084691489", "Img_32670683.jpg"], ["MC-DP-HDMI-10004K", "MicroConnect", "4K Displayport 1.4 to HDMI", 6, "Video Adapters", 22.48, 73, 0, "5704174833468", "Img_28482108.jpg"], ["UACC-WP-TH", "Ubiquiti", "Universal Paintable", 6, "Wall Plates & Switch Covers", 12.42, 29, 0, "810177166757", "Img_38299989.jpg"]];
  const deptShort = ['Server & PC Parts', 'Network', 'Consumer Elec.', 'POS & Auto-ID', 'ProAV', 'Surveillance', 'Cables'];
  const products = realRows.map((p, i) => {
    const margin = +(9 + rnd() * 18).toFixed(1) - (i % 11 === 4 ? 5 : 0);
    const cost = +(p[5] / (1 + margin / 100)).toFixed(2);
    const stock = p[6], remote = p[7];
    return {
      id: 1000 + i, name: p[2], brand: p[1], dept: deptShort[p[3]], leaf: p[4], mpn: p[0], sku: 'SG-' + (204810 + i * 37),
      ean: p[8] || '', img: p[9] ? 'https://product-images.eetgroup.com/images/1400px_jpg/' + p[9] : '',
      price: p[5], cost, margin: +(((p[5] - cost) / p[5]) * 100).toFixed(1), stock, remote,
      supplier: stock > 0 ? 'EET UK stock' : 'EET remote', status: !p[9] ? 'Hidden' : 'Live',
      locked: i % 5 === 0 ? ['name'] : (i % 7 === 0 ? ['price'] : [])
    };
  });

  // Full-catalogue analysis of products.json (190,110 rows), run 20 Dec 2026
  const real = {
    built: '2026-12-09', source: 'EET price & product file, 4 Dec 2026', jsonMB: 21.2, jsonBrMB: 7.4, jsonLoadS: 4.4, productPageKB: 634,
    stock: { local: 43845, remoteOnly: 105038, none: 41227 },
    deptStock: [[30981, 95496 - 0, 35657], [3448, 2960, 1844], [4529, 1468, 1181], [1115, 2883, 1121], [2203, 911, 391], [1049, 1187, 944], [520, 132, 88]],
    price: { p10: 13.71, p25: 28.56, med: 72.59, p75: 199.92, p90: 711.62, p99: 6040.44, max: 1439582.27, mean: 736, under1: 526, over10k: 1022, over50k: 324 },
    bands: [['< £10', 13028], ['£10–25', 29312], ['£25–50', 32949], ['£50–100', 40096], ['£100–250', 33668], ['£250–500', 15862], ['£500–1k', 11060], ['£1k–5k', 11788], ['> £5k', 2347]],
    deptPrice: [['Surveillance', 222.53, 2339.54], ['ProAV', 105.91, 1554.72], ['Network', 75.59, 1817.75], ['Server & PC Parts', 74.97, 690.2], ['POS & Auto-ID', 50.73, 358.19], ['Consumer Elec.', 36.56, 146.04], ['Cables', 15.53, 74.97]],
    quality: { noEan: 100218, noImg: 90601, noDims: 143413, noType: 117450, longNames: 56467, maxName: 43, dupMpn: 6397, dupEan: 388, noMpn: 13 },
    brands: { count: 407, top: [['Lenovo', 40487], ['HP', 24312], ['HPE', 18803], ['Dell', 18271], ['IBM', 9809], ['Acer', 7474], ['OKI', 3488], ['CoreParts', 3387], ['MicroConnect', 3314], ['Fujitsu', 3060], ['Asus', 2521], ['Cisco', 2516]], top10: 132405, under10: 192 },
    leaves: { count: 388, max: 37136, median: 25, under10: 132 }
  };

  // 30 days of sales (sample)
  const days = [];
  for (let d = 29; d >= 0; d--) {
    const dt = new Date(2026, 11, 20 - d);
    const wd = dt.getDay();
    const base = wd === 0 ? 4200 : wd === 6 ? 6800 : 14500 + d * -90;
    const rev = Math.round(base * (0.8 + rnd() * 0.45));
    days.push({ date: dt, label: dt.getDate() + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][dt.getMonth()],
      revenue: rev, orders: Math.max(6, Math.round(rev / (360 + rnd() * 120))), margin: +(15 + rnd() * 5).toFixed(1) });
  }
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const deptMonthly = departments.slice(0, 7).map((d, k) => ({
    name: d.short, color: d.color,
    values: months.map((m, i) => Math.round([168000, 26000, 21000, 14500, 17200, 9800, 4100][k] * (0.85 + i * 0.05 + rnd() * 0.12)))
  }));

  const companies = ['Kent IT Solutions Ltd', 'Medway Networks', 'Brightline Systems', 'Canterbury Schools Trust', 'Northgate Data Centre', 'Thames Office Supplies', 'Ashford Print Services', 'Cobalt MSP Ltd', 'Harbour Retail Group', 'Orbit AV Installers', 'Maidstone Council IT', 'Pinnacle Reseller UK', 'Swale Security Ltd', 'Westfield Labs', 'Riverbank Clinics'];
  const customers = companies.map((c, i) => {
    const limit = [5000, 10000, 15000, 25000, 50000][i % 5];
    const used = Math.round(limit * (0.15 + rnd() * 0.95));
    return { id: 'C' + (3100 + i), name: c, type: i % 4 === 3 ? 'Retail' : 'Trade', contacts: ri(1, 6), limit, used: Math.min(used, Math.round(limit * 1.08)),
      overdue: i % 6 === 2 ? Math.round(limit * 0.18) : 0, orders: ri(4, 160), spend: ri(3, 240) * 1000, manager: pick(['Sarah K.', 'James P.', 'Ayesha R.']),
      terms: i % 4 === 3 ? 'Card' : '30 days', since: 2019 + (i % 7) };
  }).sort((a, b) => b.spend - a.spend);

  const statuses = [['Picking', 'warn'], ['Awaiting supplier', 'info'], ['Shipped', 'ok'], ['Credit hold', 'bad'], ['Packed', 'info'], ['Delivered', 'ok']];
  const orders = [];
  for (let i = 0; i < 24; i++) {
    const c = i === 3 ? customers.find((x) => x.type === 'Trade') : customers[ri(0, customers.length - 1)];
    let st = i === 3 ? statuses[3] : statuses[ri(0, 5)]; if (c.type === 'Retail' && st[0] === 'Credit hold') st = statuses[0];
    orders.push({ id: 'SO-' + (104260 - i), customer: c.name, type: c.type, placed: (i < 9 ? 'Today ' : i < 17 ? 'Yesterday ' : '18 Dec ') + String(ri(8, 17)).padStart(2, '0') + ':' + String(ri(0, 59)).padStart(2, '0'),
      lines: ri(1, 9), total: Math.round((120 + rnd() * 4800) * 100) / 100, payment: c.type === 'Retail' ? 'Card · paid' : (st[0] === 'Credit hold' ? 'On account · hold' : 'On account'), status: st[0], tone: st[1], channel: pick(['Web', 'Web', 'Trade portal', 'Quote', 'API']) });
  }

  const feeds = [
    { name: 'EET Europarts — stock & cost', type: 'API', every: 'Every 2 h', last: '14:00', status: 'OK', rows: 2814, total: 171920, history: [3120, 2988, 2650, 3402, 2710, 2814] },
    { name: 'EET Europarts — full catalogue', type: 'SFTP · CSV', every: 'Daily 02:00', last: '02:00', status: 'Review', rows: 412, total: 171920, history: [180, 240, 215, 390, 260, 412], note: '412 prices moved > 15% — paused for review' },
    { name: 'Supplier B — full catalogue', type: 'FTP · XML', every: 'Daily 06:00', last: '06:00', status: 'Failed', rows: 0, total: 18190, history: [1200, 1150, 1310, 1240, 1180, 0], note: 'File missing on FTP' },
    { name: 'Own warehouse — stock', type: 'Internal', every: 'Real time', last: '14:21', status: 'OK', rows: 61, total: 2140, history: [40, 52, 70, 33, 58, 61] }
  ];

  const quotes = [
    { id: 'Q-2291', customer: 'Northgate Data Centre', title: '12x HPE DL380 Gen11 refresh', lines: 18, value: 84250, margin: 11.2, status: 'Needs approval', expires: '27 Dec' },
    { id: 'Q-2290', customer: 'Canterbury Schools Trust', title: 'Meeting rooms — 6 sites', lines: 22, value: 31480, margin: 19.8, status: 'Sent', expires: '03 Jan' },
    { id: 'Q-2289', customer: 'Cobalt MSP Ltd', title: 'Ubiquiti campus Wi-Fi', lines: 9, value: 12960, margin: 17.5, status: 'Accepted', expires: '—' },
    { id: 'Q-2288', customer: 'Harbour Retail Group', title: 'POS + label printers, 14 stores', lines: 11, value: 22740, margin: 21.0, status: 'Draft', expires: '—' },
    { id: 'Q-2287', customer: 'Swale Security Ltd', title: 'Axis cameras + NVR', lines: 7, value: 9380, margin: 23.4, status: 'Sent', expires: '29 Dec' },
    { id: 'Q-2286', customer: 'Kent IT Solutions Ltd', title: 'Notebook spares — annual', lines: 48, value: 18120, margin: 15.6, status: 'Expired', expires: '15 Dec' }
  ];

  const rmas = {
    Requested: [['RMA-5531', 'Dell 240W AC Adapter', 'Medway Networks', 'Faulty on arrival']],
    Approved: [['RMA-5529', 'Ubiquiti 1G SFP to RJ45', 'Cobalt MSP Ltd', 'Wrong item'], ['RMA-5528', 'HP 65W AC Adapter', 'Thames Office Supplies', 'Not needed']],
    Received: [['RMA-5524', 'Yealink UH42 Headset', 'Orbit AV Installers', 'Faulty'], ['RMA-5522', 'Lenovo 135W Adapter', 'Brightline Systems', 'Damaged in transit'], ['RMA-5521', 'MikroTik hAP be Lite', 'Westfield Labs', 'Faulty'], ['RMA-5520', 'eSTUFF iPhone 15 Case', 'Retail customer', 'Changed mind'], ['RMA-5519', 'Lanview SFP', 'Pinnacle Reseller UK', 'Incompatible']],
    Resolved: [['RMA-5515', 'Planet IP30 Switch', 'Kent IT Solutions Ltd', 'Replacement sent'], ['RMA-5512', 'Vivolink HDMI 12.5m', 'Retail customer', 'Refunded £86.88']]
  };

  window.DATA = { real, departments, categories, products, days, months, deptMonthly, customers, orders, feeds, quotes, rmas,
    totals: { products: 190110, categories: 388, departments: 8, inStock: 43845, brandsNamed: 407 } };
})();
