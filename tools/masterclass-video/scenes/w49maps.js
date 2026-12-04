// W49 locator maps for the slots with no licensed photo (owner, 4 Dec 2026: "Use maps for the rest").
// Flat Survey-of-India-outline maps only, no satellite imagery (decision 53). Rows M1..M8.
// node render.js <assets> <tl> scenes/w49maps.js <out> --size 1920x1080 --stills ...
(function () {
  const RIVER = '#1E88E5';
  function line(ctx, proj, pts, o = {}) {
    ctx.save(); ctx.strokeStyle = o.color || RIVER; ctx.lineWidth = o.lw || 7; ctx.lineCap = ctx.lineJoin = 'round'; if (o.dash) ctx.setLineDash(o.dash);
    ctx.beginPath(); pts.map(p => proj(p)).forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.stroke(); ctx.restore();
  }
  const MAPS = [
    { t: 'Supreme Court, New Delhi', sub: 'Part 5 · Choosing a DGP · "Police" is in the State List (List II)', col: '#7C3AED',
      m: { bounds: [66, 6, 99, 37.5], focus: { Delhi: '#7C3AED' }, pins: [['Supreme Court · New Delhi', [77.21, 28.61], [190, -60]]] } },
    { t: 'Farakka Barrage and the Ganga–Padma', sub: 'Part 3 · Ganga Water Treaty, 1996 · expires 12 Dec 2026 · rivers drawn schematically', col: '#0F766E',
      m: { bounds: [85.2, 21.3, 92.8, 26.6], focus: { 'West Bengal': '#BFE6DF' }, highlight: { BGD: '#E8F3D6' },
        labels: [['BANGLADESH', [90.9, 24.6], 34], ['WEST BENGAL', [87.0, 23.2], 28], ['Bay of Bengal', [89.4, 21.6], 28, '#FFFFFF']],
        draw: (ctx, proj) => {
          line(ctx, proj, [[85.6, 25.5], [86.6, 25.3], [87.6, 25.2], [87.92, 24.80]]);                                  // Ganga
          line(ctx, proj, [[87.92, 24.80], [88.6, 24.35], [89.2, 24.05], [89.75, 23.8], [90.3, 23.45], [90.6, 23.2], [90.75, 22.6], [90.8, 22.2]], { lw: 9 }); // Padma → Meghna
          line(ctx, proj, [[87.92, 24.80], [88.05, 24.2], [88.25, 23.4], [88.36, 22.57], [88.1, 21.8]], { lw: 5 });       // Bhagirathi–Hooghly
          for (const [s, ll, off] of [['Padma', [89.0, 24.15], [0, -36]], ['Hooghly', [88.25, 23.0], [-80, 0]], ['Ganga', [86.6, 25.3], [0, -34]]]) {
            const [x, y] = proj(ll); kt(ctx, s, x + off[0], y + off[1], { font: F.ui(28, 800), color: '#0B4F8A', align: 'center' }); }
        },
        pins: [['Farakka Barrage (1975) · Murshidabad, WB', [87.92, 24.80], [-330, 70]], ['Kolkata Port', [88.36, 22.57], [-170, 40]], ['Dhaka', [90.41, 23.81], [110, 70]]] } },
    { t: 'Xiamen, China', sub: 'Part 7 · Henna inscribed on UNESCO\'s intangible heritage list · 21st session, 3 Dec', col: '#B45309',
      m: { bounds: [66, 4, 128, 42], highlight: { CHN: '#F7D9B5' }, labels: [['CHINA', [104, 33], 36]],
        pins: [['Xiamen · Fujian', [118.09, 24.48], [-40, 110]], ['New Delhi', [77.21, 28.61], [0, -70]]] } },
    { t: 'Kisama, Nagaland', sub: 'Part 9 · Hornbill Festival, 1–10 Dec · Nagaland became the 16th state on 1 Dec 1963', col: '#BE123C',
      m: { bounds: [88, 21.5, 98.5, 29.6], focus: { Nagaland: '#F9A8B8' }, labels: [['MYANMAR', [96.6, 23.6], 30]],
        pins: [['Kisama Heritage Village, near Kohima', [94.16, 25.63], [-300, 80]]] } },
    { t: 'Bhopal, Madhya Pradesh', sub: 'Part 9 · 2 Dec, National Pollution Control Day · MIC gas leak, 1984', col: '#475569',
      m: { bounds: [68, 14, 90, 31], focus: { 'Madhya Pradesh': '#CBD5E1' }, labels: [['MADHYA PRADESH', [78.6, 22.3], 28]],
        pins: [['Bhopal', [77.41, 23.26], [-150, -70]]] } },
    { t: 'ICMR-NITVAR, Pune', sub: 'Part 8 · New PCR test for HIV-2 · 1 Dec, World AIDS Day', col: '#DC2626',
      m: { bounds: [66, 6, 99, 37.5], focus: { Maharashtra: '#FECACA' }, pins: [['ICMR-NITVAR · Pune', [73.86, 18.52], [-60, 120]]] } },
    { t: 'Anini, Arunachal Pradesh', sub: 'Part 11 · Places in news · headquarters of Dibang Valley district', col: '#15803D',
      m: { bounds: [88.5, 24.5, 98.5, 30.4], labels: [['ARUNACHAL PRADESH', [94.0, 28.0], 28], ['ASSAM', [92.6, 26.2], 28]],
        pins: [['Anini', [95.89, 28.80], [-120, -60]]] } },
    { t: 'Warren Buffett (1930–2026)', sub: 'Part 11 · Persons in news', col: '#1D4ED8',
      card: ['Died on 1 Dec 2026, aged 96', 'Built Berkshire Hathaway · Omaha, Nebraska (USA)', 'Started the Giving Pledge in 2010 with Bill and Melinda Gates', 'Successor as Berkshire CEO: Greg Abel'] },
  ];
  MAPS.forEach((d, i) => {
    SCENES['M' + (i + 1)] = (ctx, s) => {
      ctx.fillStyle = '#1E2228'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = d.col; ctx.fillRect(0, 0, W, 120);
      kt(ctx, d.t, 60, 78, { font: F.ui(52, 900), color: '#FFFFFF' });
      kt(ctx, d.sub, 60, 172, { font: F.ui(30, 700), color: '#F5D300', maxW: W - 120 });
      if (d.card) { let y = 330; d.card.forEach(t => { ctx.beginPath(); ctx.arc(110, y - 12, 12, 0, 7); ctx.fillStyle = '#F5D300'; ctx.fill();
        kt(ctx, t, 150, y, { font: F.ui(50, 800), color: '#FFFFFF', maxW: W - 260 }); y += 150; }); return; }
      const st = { ...s, t: Math.max(s.t, 5) };
      exMap(ctx, st, [60, 210, W - 120, H - 250], EP.blue,
        { ...d.m, credit: 'Boundaries: Survey of India outline · our own map', pins: (d.m.pins || []).map(([l, ll, off]) => [l, ll, off, 0, { bg: d.col, fg: '#FFFFFF' }]) });
    };
  });
})();
