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

  // Real products from the sicolg.co.uk homepage (price ex VAT, stock), with sample cost.
  const realProducts = [
    ['KIOXIA 2.5" 1.92TB SAS SSD', 'KIOXIA', 'Server & PC Parts', 'KPM7XRUG1T92', 7336.35, 4],
    ['Cambium Networks cnMatrix EX3030RM-P', 'Cambium Networks', 'Network', 'MXEX3030RMPA00', 3469.99, 6],
    ['AVer PTC500S PTZ Pro Track Camera', 'AVer', 'ProAV', '61S5000000AK', 3221.33, 2],
    ['AVer PTZ330UV2B 4Kp60 30X Zoom', 'AVer', 'ProAV', '61S3320000A4', 1977.78, 3],
    ['Google Pixel 10 Pro XL', 'Google', 'Consumer Elec.', 'GA10021-GB', 1488.36, 11],
    ['Lenovo ThinkVision P49W-30 LED', 'Lenovo', 'ProAV', '63DBRAT6UK', 1309.00, 5],
    ['Yealink MSFT-VC Accessories UVC86', 'Yealink', 'ProAV', 'UVC86-B', 1268.54, 9],
    ['Planet IP30 Industrial Switch', 'Planet', 'Network', 'IGS-4215-4P4T2S', 332.63, 25],
    ['C-Pen ReaderPen (class pack)', 'C-Pen', 'Consumer Elec.', 'CPEN-RP2-10', 266.00, 14],
    ['Lanview 19" 16U Wall Mount Rack', 'Lanview', 'Network', 'RWP16U56BL', 237.89, 19],
    ['Ubiquiti UI Care 5-year Warranty', 'Ubiquiti', 'Network', 'UICARE-UXG-MAX-EU-D', 220.31, 1],
    ['Neomounts D775 White Monitor Arm', 'Neomounts', 'ProAV', 'NM-D775WHITEPLUS', 146.25, 1],
    ['Yealink Rugged DECT Handset', 'Yealink', 'Consumer Elec.', 'W59R', 141.28, 30],
    ['Vivolink USB-A to USB-C 7.5m', 'Vivolink', 'Cables', 'PROUSBCAMM7.5A', 130.94, 2],
    ['Cisco Meraki Rackmount Kit', 'Cisco Meraki', 'Network', 'RM-CI-T24', 112.48, 25],
    ['Vivolink PRO HDMI Metal Head 12.5m', 'Vivolink', 'Cables', 'PROHDMIHDM12.5', 72.40, 75],
    ['CoreParts Projector Lamp (Mitsubishi)', 'CoreParts', 'ProAV', 'ML10818', 71.52, 1],
    ['MikroTik hAP be Lite', 'MikroTik', 'Network', 'A42G-HBEP', 70.83, 4],
    ['Brady Label Cartridge', 'Brady', 'POS & Auto-ID', 'M4-49-417', 66.07, 7],
    ['Dell 240W AC Adapter', 'Dell', 'Server & PC Parts', 'PHF5J', 65.12, 500],
    ['Ubiquiti OS2 Single-mode Fiber 0.5m', 'Ubiquiti', 'Network', 'UACC-OFC-SA-MPMP-0.5M', 57.84, 47],
    ['Lenovo 135W Adapter', 'Lenovo', 'Server & PC Parts', '5A10W86326', 50.84, 91],
    ['HP 705 Rechargeable Multi Pen', 'HP', 'ProAV', '93Z28AA', 48.79, 14],
    ['Yealink UH42 Mono USB Headset', 'Yealink', 'ProAV', '1308240', 38.08, 20],
    ['HP 65W AC Adapter', 'HP', 'Server & PC Parts', 'L24008-001', 35.37, 26],
    ['CoreParts Power Adapter for HP', 'CoreParts', 'Server & PC Parts', 'MBXHP-AC0040', 30.11, 500],
    ['Sandberg Wireless Travel Headset', 'Sandberg', 'Consumer Elec.', '126-53', 29.43, 163],
    ['Vivolink Keystone USB3.0 Black', 'Vivolink', 'Cables', 'PROKEYUSB3AFM3B', 28.87, 50],
    ['Lanview HP JD118B-compatible SFP', 'Lanview', 'Network', 'MO-SFP2192H', 25.41, 142],
    ['CoreParts Power Adapter for Medion', 'CoreParts', 'Server & PC Parts', 'MBA2110', 25.21, 200],
    ['Vivolink XLR F-M 10m', 'Vivolink', 'Cables', 'PROAUDXLRMF10', 17.90, 150],
    ['Ubiquiti 1G SFP to RJ45 Module', 'Ubiquiti', 'Network', 'UACC-CM-RJ45-1G', 17.48, 145],
    ['CoreParts Universal Tablet Holder', 'CoreParts', 'Consumer Elec.', 'MSPP1955', 16.01, 128],
    ['eSTUFF iPhone 16 Screen Protector', 'eSTUFF', 'Consumer Elec.', 'ES530421', 15.60, 250],
    ['eSTUFF iPhone 15 Case', 'eSTUFF', 'Consumer Elec.', 'ES67120026', 15.34, 40],
    ['HPE 8Gb FC SFP (refurb)', 'Hewlett Packard Enterprise', 'Server & PC Parts', '670504-001-RFB', 11.33, 12]
  ];
  const suppliers = ['EET Europarts', 'Supplier B', 'Own warehouse'];
  const products = realProducts.map((p, i) => {
    const margin = +(8 + rnd() * 20).toFixed(1) - (i % 9 === 4 ? 4 : 0);
    const cost = +(p[4] / (1 + margin / 100)).toFixed(2);
    return {
      id: 1000 + i, name: p[0], brand: p[1], dept: p[2], mpn: p[3], sku: 'SG-' + (204810 + i * 37),
      ean: '50' + String(Math.floor(rnd() * 1e11)).padStart(11, '0'),
      price: p[4], cost, margin: +(((p[4] - cost) / p[4]) * 100).toFixed(1), stock: p[5],
      supplier: p[5] > 100 ? 'EET Europarts' : pick(suppliers), status: i % 13 === 7 ? 'Hidden' : 'Live',
      locked: i % 5 === 0 ? ['name'] : (i % 7 === 0 ? ['price'] : [])
    };
  });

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
    const c = customers[ri(0, customers.length - 1)];
    const st = i === 3 ? statuses[3] : statuses[ri(0, 5)];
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

  window.DATA = { departments, categories, products, days, months, deptMonthly, customers, orders, feeds, quotes, rmas,
    totals: { products: 190110, categories: 388, departments: 8, inStock: 173380, brandsNamed: 37 } };
})();
