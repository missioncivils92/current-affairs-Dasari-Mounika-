// W49 weekly (weeks/2026-W49/weekly): "December 1st Week Current Affairs", 16:9, on camera at chosen rows (decision 41).
// Load: scenes/short_kit.js,scenes/story_kit.js,scenes/story49.js,scenes/w49maps.js,scenes/weekly49.js
// Building blocks from weekly48.js, wrapped in a closure so nothing clashes with the story and map kits.
// Numbers appear at their final values; maps are the Survey-of-India-outline maps of w49maps.js; photos are the
// licensed files in <assets>/photos (credit drawn from each file's .json). No satellite imagery (decision 53).
window.NO_PUSH = true; window.EX_LOGO = true;
(function () {
const YEL = '#FFD60A', INK = '#1B0B45', GRN = '#06D6A0', RED = '#E63946', SKY = '#4CC9F0', PNK = '#F9A8D4', VIO = '#7C3AED', TEAL = '#2BB3A3';
const PAL = { eco: EP.purple, pol: EP.violet, env: EP.teal, world: EP.blue, trap: EP.red, aptg: EP.teal };
const LABEL = { eco: 'ECONOMY', pol: 'POLITY & GOVERNANCE', soc: 'SOCIETY & DEVELOPMENT', env: 'SCIENCE & HEALTH', world: 'WORLD & GEOGRAPHY',
  def: 'SECURITY & DEFENCE', cul: 'ART & CULTURE', days: 'IMPORTANT DAYS', aptg: 'AP–TG DESK', misc: 'PERSONS & PLACES', vault: 'TRAP VAULT' };
const GRP = { soc: 'pol', def: 'world', cul: 'pol', days: 'pol', misc: 'world', vault: 'trap' };
const pal = g => PAL[g] || PAL[GRP[g]];
const bnc = (t, a, d = 0.6) => { const x = clamp((t - a) / d); return x <= 0 ? 0 : easeOut(x) + 0.12 * Math.sin(x * Math.PI); };
const T = (s, f) => f <= 0.1 ? Math.min(s.d * f, 0.3 + f * 3) : s.d * f; // first items land at once: no blank opening seconds

// ---------- building blocks ----------
function zoom(ctx, k, cx, cy, fn) { if (k <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy); fn(); ctx.restore(); }
function box(ctx, x, y, w, h, fill, lines, o = {}) {
  exBox(ctx, x, y, w, h, { fill, r: o.r ?? 22, bar: o.bar });
  const left = o.left, pad = o.pad ?? 26; let total = 0; const L = [];
  for (const [t, z, c, wt] of lines) { ctx.save(); ctx.font = F.ui(z, wt || 900); const n = wrap(ctx, t, w - pad * 2).length; ctx.restore(); L.push([t, z, c, wt, n]); total += n * z * 1.18 + z * 0.25; }
  let yy = y + (o.top ?? Math.max(pad, (h - total) / 2));
  for (let [t, z, c, wt, n] of L) { if (fill === GRN && c === VIO) c = '#053B2C'; yy += z * 0.95; kt(ctx, t, left ? x + pad : x + w / 2, yy, { font: F.ui(z, wt || 900), color: c, align: left ? 'left' : 'center', maxW: w - pad * 2, lh: z * 1.18 }); yy += (n - 1) * z * 1.18 + z * 0.4; }
}
function arrowR(ctx, x1, y, x2, a, col = '#FFFFFF') { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2 - 18, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x2, y); ctx.lineTo(x2 - 26, y - 16); ctx.lineTo(x2 - 26, y + 16); ctx.fill(); ctx.restore(); }
function head(ctx, s, c, label, sub) { exChip(ctx, label, 72, 44, '#FFFFFF', c.ink, 34, eia(s, 0.05)); if (sub) kt(ctx, sub, 76, 168, { font: F.ui(34, 700), color: 'rgba(255,255,255,0.9)', maxW: 1776, alpha: eia(s, 0.2) }); }
function source(ctx, s, t) { kt(ctx, 'Source: ' + t, 1848, 1052, { font: F.ui(24, 700), color: 'rgba(255,255,255,0.8)', align: 'right', alpha: eia(s, 0.6) }); }
function flow(ctx, s, items, y, h, fills) {
  const n = items.length, gap = 60, w = (1776 - gap * (n - 1)) / n;
  items.forEach((it, i) => {
    const x = 72 + i * (w + gap);
    zoom(ctx, bnc(s.t, T(s, it.f)), x + w / 2, y + h / 2, () => box(ctx, x, y, w, h, fills ? fills[i] : '#FFFFFF', it.lines));
    if (i < n - 1) arrowR(ctx, x + w + 6, y + h / 2, x + w + gap - 6, eia(s, T(s, items[i + 1].f) - 0.2));
  });
}
function vbars(ctx, s, x0, base, unit, bw, gap, data, f0, step = 0.08) {
  data.forEach(([lab, v, txt, col], i) => {
    const g = span(s.t, T(s, f0 + i * step), T(s, f0 + i * step) + 0.7); if (g <= 0) return;
    const x = x0 + i * (bw + gap), h = Math.max(64, v * unit) * easeOut(g);
    exBox(ctx, x, base - h, bw, h, { fill: col, r: 16 });
    if (g >= 1) kt(ctx, txt, x + bw / 2, base - h + 56, { font: F.ui(46, 900), color: INK, align: 'center' });
    kt(ctx, lab, x + bw / 2, base + 46, { font: F.ui(32, 900), color: '#FFFFFF', align: 'center', alpha: Math.min(1, g * 2) });
  });
}
function mind(ctx, s, centre, nodes) {
  const cx = 960, cy = 590;
  nodes.forEach((nd) => { const a = eia(s, T(s, nd.f) - 0.1); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(nd.x + nd.w / 2, nd.y + nd.h / 2); ctx.stroke(); ctx.restore(); } });
  zoom(ctx, bnc(s.t, 0.2), cx, cy, () => box(ctx, cx - 230, cy - 80, 460, 160, YEL, [[centre, 44, INK]]));
  nodes.forEach((nd) => zoom(ctx, bnc(s.t, T(s, nd.f)), nd.x + nd.w / 2, nd.y + nd.h / 2, () => box(ctx, nd.x, nd.y, nd.w, nd.h, nd.fill || '#FFFFFF', nd.lines)));
}
function dilemma(ctx, s, c, ttl, L, R, mid) {
  exSlide(ctx, c, null, null); head(ctx, s, c, ttl);
  zoom(ctx, bnc(s.t, T(s, 0.1)), 500, 480, () => box(ctx, 72, 190, 856, 560, '#FFFFFF', L, { bar: SKY }));
  zoom(ctx, bnc(s.t, T(s, 0.4)), 1420, 480, () => box(ctx, 992, 190, 856, 560, '#FFFFFF', R, { bar: PNK }));
  if (mid) zoom(ctx, bnc(s.t, T(s, 0.7)), 960, 890, () => box(ctx, 72, 800, 1776, 190, YEL, mid));
}
function trap(myth, truth, note) {
  return (ctx, s) => {
    exSlide(ctx, PAL.trap, null, null); exChip(ctx, 'PRELIMS TRAP', 72, 50, '#FFFFFF', '#B91C1C', 44, eia(s, 0.05));
    const tm = T(s, 0.05), tt = T(s, 0.45);
    if (myth) zoom(ctx, bnc(s.t, tm), 960, 330, () => {
      exBox(ctx, 72, 220, 1776, 220, { fill: '#FFFFFF', r: 26 }); kt(ctx, '✗  ' + myth, 120, 320, { font: F.ui(52, 900), color: '#4A0710', maxW: 1680, lh: 60 });
      const sp = span(s.t, tt - 0.3, tt + 0.1); if (sp > 0) { ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(110, 330); ctx.lineTo(110 + 1690 * sp, 330); ctx.stroke(); } });
    zoom(ctx, bnc(s.t, myth ? tt + 0.15 : tm), 960, 620, () => { exBox(ctx, 72, myth ? 490 : 230, 1776, myth ? 320 : 460, { fill: GRN, r: 26 }); kt(ctx, '✓  ' + truth, 120, myth ? 590 : 340, { font: F.ui(52, 900), color: '#053B2C', maxW: 1680, lh: 64 }); });
    if (note) kt(ctx, note, 72, 900, { font: F.ui(40, 800), color: '#FFFFFF', maxW: 1776, lh: 50, alpha: eia(s, (myth ? tt : tm) + 1.0) });
  };
}
// photo helpers: cover-fit with a slow push-in; credit from the file's .json
function photo(ctx, s, key, b, o = {}) {
  const img = A[key]; if (!img) return;
  const [x, y, w, h] = b, z = 1.02 + 0.06 * (s.p ?? 0), iw = img.width, ih = img.height, r = Math.max(w / iw, h / ih) * z;
  const sw = w / r, sh = h / r, sx = (iw - sw) * (o.fx ?? 0.5), sy = (ih - sh) * (o.fy ?? 0.5);
  ctx.save(); rr(ctx, x, y, w, h, o.r ?? 0); ctx.clip(); ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  if (o.dim) { ctx.fillStyle = `rgba(10,8,30,${o.dim})`; ctx.fillRect(x, y, w, h); }
  ctx.restore();
  const cr = (A[key + '_meta'] || {}).credit; if (cr) kt(ctx, cr, x + w - 16, y + h - 16, { font: F.ui(22, 700), color: '#FFFFFF', align: 'right', shadow: 6 });
}
// topic title card; with a photo key the photo fills the right half
function title(n, t, grp, sub, ph) {
  return (ctx, s) => {
    const c = pal(grp); exSlide(ctx, c, null, null);
    if (ph) { photo(ctx, s, ph, [960, 0, 960, 1080], { dim: 0.15 }); }
    zoom(ctx, bnc(s.t, 0.05), 230, 300, () => { ctx.beginPath(); ctx.arc(230, 300, 150, 0, 7); ctx.fillStyle = YEL; ctx.fill(); kt(ctx, String(n), 230, 356, { font: F.head(160, 900), color: c.ink, align: 'center' }); });
    exChip(ctx, LABEL[grp], 72, 520, '#FFFFFF', c.ink, 38, eia(s, 0.2));
    kt(ctx, t, 72, 700, { font: F.head(84, 900), color: '#FFFFFF', maxW: ph ? 860 : 1700, lh: 96, alpha: eia(s, 0.3) });
    if (sub) kt(ctx, sub, 72, 960, { font: F.ui(42, 800), color: YEL, maxW: ph ? 860 : 1700, lh: 52, alpha: eia(s, 0.6) });
  };
}
function band(lines, sub, grp = 'eco') {
  return (ctx, s) => {
    exSlide(ctx, pal(grp), null, null);
    lines.forEach(([t, col, z], i) => zoom(ctx, bnc(s.t, 0.2 + i * 0.35), 960, 380 + i * (z + 80), () => kt(ctx, t, 960, 380 + i * (z + 80) + z * 0.35, { font: F.head(z, 900), color: col, align: 'center', maxW: 1780 })));
    if (sub) kt(ctx, sub, 960, 900, { font: F.ui(44, 800), color: '#E9D5FF', align: 'center', alpha: eia(s, 1.2) });
  };
}
const pp = (ctx, s, f, x, y, w, h, fill, lines, o) => zoom(ctx, bnc(s.t, T(s, f)), x + w / 2, y + h / 2, () => box(ctx, x, y, w, h, fill, lines, o));
function grid(ctx, s, c, label, sub, items, cols, h = 230) {   // cards: [f, fill, lines]
  exSlide(ctx, c, null, null); head(ctx, s, c, label, sub);
  const w = (1776 - (cols - 1) * 36) / cols, y0 = sub ? 220 : 190;
  items.forEach(([f, fill, lines], i) => pp(ctx, s, f, 72 + (i % cols) * (w + 36), y0 + Math.floor(i / cols) * (h + 30), w, h, fill, lines));
}
function pcards(ctx, s, c, label, cards, cols) {
  exSlide(ctx, c, null, null); head(ctx, s, c, label);
  const n = cards.length, rows = Math.ceil(n / cols), w = (1776 - (cols - 1) * 36) / cols, h = (840 - (rows - 1) * 30) / rows;
  cards.forEach((cd, i) => { const x = 72 + (i % cols) * (w + 36), y = 190 + Math.floor(i / cols) * (h + 30);
    zoom(ctx, bnc(s.t, T(s, cd.f)), x + w / 2, y + h / 2, () => {
      exBox(ctx, x, y, w, h, { fill: '#FFFFFF', bar: cd.bar || YEL, r: 24 });
      kt(ctx, cd.tag, x + 40, y + 62, { font: F.ui(28, 900), color: '#2563EB' });
      kt(ctx, cd.name, x + 40, y + 122, { font: F.head(50, 900), color: INK, maxW: w - 80 });
      let yy = y + 182; for (const l of cd.lines) yy += kt(ctx, l, x + 40, yy, { font: F.ui(34, 800), color: '#4C1D95', maxW: w - 80, lh: 42 }) + 10;
    }); });
}
function mcqItems(ctx, s, m, answer) {
  let y = 300; const fs = m.items.length > 3 ? 38 : 42;
  m.items.forEach((t, i) => {
    const lab = m.kind === 'single' ? t : (i + 1) + '. ' + t;
    ctx.save(); ctx.font = F.ui(fs, 800); const n = wrap(ctx, lab, 1600).length; ctx.restore();
    const h = 40 + n * (fs + 12), a = answer ? 1 : eia(s, 0.25 + i * 0.25), ok = m.ok[i];
    exBox(ctx, 72, y, 1776, h, { fill: answer ? (ok ? '#D1FAE5' : '#FFE4E6') : '#FFFFFF', bar: answer ? (ok ? GRN : RED) : YEL, r: 20, alpha: a });
    kt(ctx, lab, 112, y + 20 + fs, { font: F.ui(fs, 800), color: INK, maxW: 1600, lh: fs + 12, alpha: a });
    if (answer) kt(ctx, ok ? '✓' : '✗', 1800, y + h / 2 + 22, { font: F.ui(60, 900), color: ok ? '#059669' : RED, align: 'center' });
    y += h + 18;
  });
  return y;
}
function mcqScene(m, answer) {
  return (ctx, s) => {
    exSlide(ctx, m.grp === 'aptg' ? PAL.aptg : PAL.eco, null, null);
    exChip(ctx, (answer ? 'ANSWER · ' : (m.g1 ? 'GROUP-1 STYLE · ' : 'PRACTICE MCQ · ')) + 'TOPIC ' + m.n, 72, 40, answer ? GRN : YEL, INK, 38, eia(s, 0.05));
    kt(ctx, m.stem, 72, 200, { font: F.head(46, 900), color: '#FFFFFF', maxW: 1776, lh: 54 });
    const y = mcqItems(ctx, s, m, answer);
    if (!answer) {
      if (m.opts) kt(ctx, m.opts, 72, Math.max(y + 50, 930), { font: F.ui(40, 900), color: YEL, maxW: 1600, alpha: eia(s, 1.2) });
      if (s.hold) { const p = span(s.t, s.hold.at, s.hold.at + s.hold.dur);
        if (p > 0 && p < 1) { ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.arc(1780, 960, 62, 0, 7); ctx.stroke(); ctx.strokeStyle = YEL; ctx.beginPath(); ctx.arc(1780, 960, 62, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * (1 - p)); ctx.stroke(); ctx.restore();
          kt(ctx, String(Math.ceil(s.hold.dur * (1 - p))), 1780, 984, { font: F.head(62, 900), color: '#FFFFFF', align: 'center' }); } }
    } else {
      ctx.save(); ctx.font = F.ui(34, 800); const wl = wrap(ctx, m.why, 1700).length; ctx.restore();
      const bh = 110 + wl * 42, yy = Math.min(Math.max(y + 20, 860), 1050 - bh);
      zoom(ctx, bnc(s.t, 0.2), 960, yy + bh / 2, () => { exBox(ctx, 72, yy, 1776, bh, { fill: YEL, r: 24 }); kt(ctx, 'Answer: ' + m.ans, 112, yy + 70, { font: F.ui(46, 900), color: INK, maxW: 1700 }); kt(ctx, m.why, 112, yy + 125, { font: F.ui(34, 800), color: '#4C1D95', maxW: 1700, lh: 42 }); });
    }
  };
}
function vaultCard(n, from, q, a) {
  return (ctx, s) => {
    exSlide(ctx, PAL.trap, null, null); exChip(ctx, 'TRAP VAULT · ' + n + ' of 5', 72, 44, '#FFFFFF', '#B91C1C', 40, eia(s, 0.05));
    exChip(ctx, from, 1250, 44, YEL, INK, 32, eia(s, 0.1));
    pp(ctx, s, 0.03, 72, 200, 1776, 330, '#FFFFFF', [[q, 54, INK]]);
    pp(ctx, s, 0.55, 72, 580, 1776, 330, GRN, [[a, 54, '#053B2C']]);
  };
}

// ---------- open ----------
SCENES.S000 = band([['DECEMBER 1st WEEK', YEL, 116], ['11 stories · data · diagrams', '#FFFFFF', 70]], 'Decode UPSC with Mounika · Week of 30 Nov – 5 Dec 2026');
SCENES.S001 = (ctx, s) => {
  exSlide(ctx, PAL.world, null, null); kt(ctx, "TODAY'S 11 STORIES", 72, 120, { font: F.head(60, 900), color: '#FFFFFF', alpha: eia(s, 0.05) });
  const G = { b: YEL, n: SKY, d: GRN };
  const L = [['Delimitation amendment', 'b'], ['RBI repo to 6%', 'b'], ['Ganga Water Treaty', 'b'], ['India in "high" HDI', 'n'], ['Choosing a DGP', 'n'], ['Navy Day · Urja Suraksha', 'n'],
    ['Henna on UNESCO list', 'n'], ['HIV-2 test', 'n'], ['Days of the week', 'd'], ['AP–TG Desk', 'd'], ['Persons & places', 'd'], ['Trap Vault', 'd']];
  L.forEach(([nm, g], i) => { const col = Math.floor(i / 4), row = i % 4, x = 72 + col * 610, y = 190 + row * 150;
    zoom(ctx, bnc(s.t, 0.3 + i * (s.d * 0.6 / 12)), x + 285, y + 55, () => { exBox(ctx, x, y, 570, 120, { fill: '#FFFFFF', bar: G[g], r: 22 }); kt(ctx, i < 11 ? String(i + 1) : '★', x + 56, y + 80, { font: F.head(50, 900), color: VIO, align: 'center' }); kt(ctx, nm, x + 108, y + 78, { font: F.ui(36, 900), color: INK, maxW: 440 }); }); });
  [['Three big stories', YEL], ['Court · Navy · health · culture', SKY], ['Days · AP–TG · revision', GRN]].forEach(([t, c2], i) => exChip(ctx, t, 72 + i * 600, 830, c2, INK, 30, eia(s, 0.4)));
};

// ---------- 1 · Delimitation amendment ----------
SCENES.S010 = title(1, 'The delimitation amendment clears Parliament', 'pol', '132nd Amendment Bill · LS 1 Dec · RS 3 Dec', 'ph_parliament_house');
SCENES.S011 = (ctx, s) => {
  const c = PAL.pol; exSlide(ctx, c, null, null); head(ctx, s, c, 'ARTICLE 368 · SPECIAL MAJORITY', 'Both conditions, in each House');
  photo(ctx, s, 'ph_lok_sabha_chamber', [72, 230, 560, 330], { r: 20 }); photo(ctx, s, 'ph_rajya_sabha_chamber', [72, 600, 560, 330], { r: 20 });
  pp(ctx, s, 0.05, 680, 230, 1168, 150, YEL, [['Lok Sabha 363 – 166  ·  Rajya Sabha 177 – 65', 46, INK]]);
  pp(ctx, s, 0.3, 680, 410, 570, 220, '#FFFFFF', [['1', 40, VIO], ['majority of the total membership', 38, INK]]);
  pp(ctx, s, 0.42, 1278, 410, 570, 220, '#FFFFFF', [['2', 40, VIO], ['two-thirds of members present and voting', 38, INK]]);
  pp(ctx, s, 0.7, 680, 670, 1168, 260, '#E9D5FF', [['Companion bills also passed', 34, VIO], ['Delimitation (Second) Bill', 40, INK], ['Union Territories Laws (Amendment) Second Bill', 36, INK]]);
};
SCENES.S012 = (ctx, s) => {
  const c = PAL.pol; exSlide(ctx, c, null, null); head(ctx, s, c, 'WHAT HAPPENS NEXT', 'The order of steps after the amendment');
  flow(ctx, s, [{ f: 0.0, lines: [['Delimitation Commission', 38, VIO], ['on the 2011 Census', 40, INK]] },
    { f: 0.05, lines: [['First delimitation', 38, VIO], ['then women\'s one-third reservation', 38, INK]] },
    { f: 0.15, lines: [['Target', 38, VIO], ['before the 2029 general election', 40, INK]] }], 260, 380, ['#FFFFFF', YEL, '#FFFFFF']);
  pp(ctx, s, 0.5, 72, 720, 1776, 200, '#FFFFFF', [['Share of seats among states: frozen until 2051', 46, INK], ['as reported', 30, VIO, 800]]);
};
SCENES.S013 = (ctx, s) => {
  const c = PAL.pol; exSlide(ctx, c, null, null); head(ctx, s, c, 'THE HISTORY', 'Why delimitation and women\'s reservation travel together');
  flow(ctx, s, [{ f: 0.05, lines: [['17 April 2026', 38, VIO], ['131st Bill fails in Lok Sabha', 40, INK], ['298 – 230 · short of two-thirds', 34, RED]] },
    { f: 0.32, lines: [['106th Amendment Act, 2023', 38, VIO], ['Articles 330A and 332A', 44, INK], ['women\'s reservation', 34, INK, 800]] },
    { f: 0.6, lines: [['Article 334A', 44, VIO], ['starts only after delimitation on a census taken after the Act', 36, INK]] }], 240, 520, ['#FFFFFF', '#FFFFFF', YEL]);
};
SCENES.S014 = (ctx, s) => dilemma(ctx, s, PAL.pol, 'THE FEDERAL QUESTION',
  [['SOUTHERN STATES\' FEAR', 34, VIO], ['A population-based recount', 50, INK], ['would cut their share of seats', 44, INK, 800]],
  [['THE ANSWER IN THE BILL', 34, VIO], ['A uniform +50% for every state', 50, INK], ['keeps every state\'s share the same', 44, INK, 800]],
  [['INDIA bloc\'s stated position: reservation within the present strength of the House', 40, INK]]);
function seatBars(ctx, s, c, label, f0) {
  exSlide(ctx, c, null, null); head(ctx, s, c, label, 'Lok Sabha seats if every state rises by 50%');
  vbars(ctx, s, 170, 870, 15, 300, 60, [['AP today', 25, '25', '#FFFFFF'], ['AP about', 38, '38', TEAL], ['TG today', 17, '17', '#FFFFFF'], ['TG about', 26, '26', TEAL]], f0, 0.1);
  kt(ctx, 'Reported projections · the Delimitation Commission fixes the final numbers', 72, 985, { font: F.ui(32, 800), color: YEL, alpha: eia(s, T(s, f0 + 0.4)) });
}
SCENES.S015 = (ctx, s) => seatBars(ctx, s, PAL.aptg, 'TELUGU STATES LENS', 0.03);
SCENES.S016 = (ctx, s) => {
  const c = PAL.pol; exSlide(ctx, c, null, null); head(ctx, s, c, 'NOT LAW YET', 'Proviso to Article 368(2): it changes the representation of states');
  flow(ctx, s, [{ f: 0.0, lines: [['✓ Done', 38, '#059669'], ['Both Houses of Parliament', 40, INK]] },
    { f: 0.3, lines: [['Next', 38, VIO], ['Ratified by at least half of the state legislatures', 38, INK], ['14 of 28', 44, RED]] },
    { f: 0.7, lines: [['Then', 38, VIO], ['President\'s assent', 44, INK]] }], 260, 480, ['#D1FAE5', YEL, '#FFFFFF']);
};
SCENES.S017 = trap('Orders of the Delimitation Commission can be challenged in the High Courts', 'They have the force of law and cannot be questioned in any court', 'Article 329 · bar on courts in electoral matters');

// ---------- 2 · RBI ----------
SCENES.S020 = title(2, 'RBI raises the repo rate to 6%', 'eco', 'MPC · 4 Dec 2026 · +50 basis points', 'ph_rbi_mumbai');
SCENES.S021 = (ctx, s) => {
  const c = PAL.eco; exSlide(ctx, c, null, null); head(ctx, s, c, 'THE RATE CORRIDOR · 4 DEC 2026', 'Week 43: +25 bps (Oct) · now +50 bps · total +75 bps in two meetings');
  const rows = [[0.55, 'Marginal Standing Facility · Bank Rate', '6.25%', '#FFFFFF'], [0.0, 'Repo rate', '6.00%', YEL], [0.4, 'Standing Deposit Facility (floor)', '5.75%', '#FFFFFF']];
  rows.forEach(([f, l, v, fill], i) => pp(ctx, s, f, 72, 260 + i * 190, 1300, 160, fill, [[l + '   ' + v, 46, INK]]));
  pp(ctx, s, 0.25, 1420, 260, 428, 540, GRN, [['STANCE', 34, '#053B2C'], ['"calibrated tightening"', 46, INK]]);
  source(ctx, s, 'Reserve Bank of India, Monetary Policy Statement, 4 Dec 2026');
};
SCENES.S022 = (ctx, s) => {
  const c = PAL.eco; exSlide(ctx, c, null, null); head(ctx, s, c, 'GROWTH IS STRONG · PRICES ARE HIGH', 'GDP, July–September 2026 (released 30 Nov) · real growth');
  vbars(ctx, s, 120, 820, 42, 280, 60, [['GDP', 7.9, '7.9%', GRN], ['Manufacturing', 9.3, '9.3%', GRN], ['Farm', 2.1, '2.1%', '#FFB3B9']], 0.02, 0.1);
  pp(ctx, s, 0.45, 1180, 230, 668, 260, YEL, [['RBI growth forecast', 34, VIO], ['7.1% → 7.5%', 64, INK]]);
  pp(ctx, s, 0.0, 1180, 530, 668, 260, '#FFFFFF', [['Retail inflation, October', 34, VIO], ['6.09%', 64, RED], ['above the 6% upper limit', 32, INK, 800]]);
  source(ctx, s, 'MoSPI (GDP, 30 Nov 2026); RBI');
};
SCENES.S023 = (ctx, s) => grid(ctx, s, PAL.eco, 'THE STATIC BASE · RBI ACT, 1934', null, [
  [0.03, YEL, [['Section 45ZB', 36, VIO], ['MPC: 6 members', 48, INK]]],
  [0.12, '#FFFFFF', [['3 from the RBI', 44, INK], ['incl. the Governor · casting vote', 34, VIO, 800]]],
  [0.2, '#FFFFFF', [['3 appointed by', 40, INK], ['the Central Government', 40, INK]]],
  [0.4, YEL, [['Inflation target (set by the government)', 32, VIO], ['4% ± 2%', 64, INK]]],
  [0.62, '#FFFFFF', [['Section 45ZN', 36, VIO], ['outside the band for 3 quarters in a row', 34, INK]]],
  [0.75, '#FFFFFF', [['then', 32, VIO], ['RBI reports to the government why', 38, INK]]],
], 3, 340);
SCENES.S027 = trap('The fixed-rate reverse repo is the floor of the corridor', 'The Standing Deposit Facility is the floor: 25 basis points below the repo rate (5.75%)', 'SDF replaced the reverse repo as the floor in April 2022');

// ---------- 3 · Ganga Water Treaty ----------
SCENES.S030 = title(3, 'The Ganga Water Treaty is about to expire', 'world', 'Signed 12 Dec 1996 · for 30 years · ends 12 Dec 2026', 'ph_padma_river');
SCENES.S031 = (ctx, s) => {
  const c = PAL.world; exSlide(ctx, c, null, null); head(ctx, s, c, 'BEFORE 12 DECEMBER', 'Two positions, one mechanism');
  pp(ctx, s, 0.03, 72, 230, 860, 430, '#FFFFFF', [['BANGLADESH', 34, '#047857'], ['wrote to India 3 times for talks', 42, INK], ['wants a long-term deal with a guarantee clause', 36, INK, 800]], { bar: GRN });
  pp(ctx, s, 0.45, 988, 230, 860, 430, '#FFFFFF', [['INDIA · MEA, 1 Dec', 34, '#C2410C'], ['a mechanism already exists', 42, INK]], { bar: '#FF9933' });
  pp(ctx, s, 0.7, 72, 720, 1776, 220, YEL, [['India–Bangladesh Joint Rivers Commission', 50, INK], ['set up in 1972', 40, VIO]]);
};
SCENES.S032 = (ctx, s) => SCENES.M2(ctx, s);
SCENES.S033 = (ctx, s) => {
  const c = PAL.world; exSlide(ctx, c, null, null); head(ctx, s, c, 'THE SHARING FORMULA AT FARAKKA', 'Lean season, 1 January – 31 May · in 10-day periods');
  const rows = [[0.03, 'Flow at Farakka 70,000 cusecs or less', 'India 50%  ·  Bangladesh 50%'], [0.32, '70,000 – 75,000 cusecs', 'Bangladesh 35,000  ·  India the rest'], [0.52, 'More than 75,000 cusecs', 'India 40,000  ·  Bangladesh the rest']];
  rows.forEach(([f, a, b], i) => { pp(ctx, s, f, 72, 230 + i * 175, 800, 150, '#FFFFFF', [[a, 38, INK]]); pp(ctx, s, f + 0.04, 912, 230 + i * 175, 936, 150, YEL, [[b, 42, INK]]); });
  pp(ctx, s, 0.75, 72, 790, 1776, 190, '#E0F2FE', [['West Bengal has a big say in any renewal', 42, INK], ['as on the Teesta deal, pending since 2011', 36, VIO, 800]]);
  source(ctx, s, 'Ganges Water Sharing Treaty, 1996 (MEA)');
};
SCENES.S037 = (ctx, s) => {
  exSlide(ctx, PAL.trap, null, null); exChip(ctx, 'PRELIMS TRAP', 72, 50, '#FFFFFF', '#B91C1C', 44, eia(s, 0.05));
  kt(ctx, 'One river, many names', 72, 220, { font: F.head(56, 900), color: '#FFFFFF', alpha: eia(s, 0.1) });
  flow(ctx, s, [{ f: 0.03, lines: [['Ganga', 52, INK], ['in India', 32, VIO]] }, { f: 0.2, lines: [['Padma', 52, INK], ['in Bangladesh', 32, VIO]] },
    { f: 0.4, lines: [['+ Brahmaputra', 40, INK], ['called the Jamuna there', 32, VIO]] }, { f: 0.6, lines: [['+ Meghna', 48, INK], ['→ Bay of Bengal', 32, VIO]] }], 330, 340, [YEL, GRN, '#FFFFFF', '#FFFFFF']);
};

// ---------- 4 · HDI ----------
SCENES.S040 = title(4, 'India enters "high human development"', 'soc', 'UNDP · Human Development Report 2026 · 1 Dec');
SCENES.S041 = (ctx, s) => {
  const c = PAL.pol; exSlide(ctx, c, null, null); head(ctx, s, c, 'THE WARNING INSIDE THE GOOD NEWS', 'India: 127th of 193 (up from 130th) · "high" starts at exactly 0.700');
  pp(ctx, s, 0.0, 72, 230, 520, 280, GRN, [['HDI', 36, '#053B2C'], ['0.700', 90, INK]]);
  pp(ctx, s, 0.05, 72, 550, 520, 280, '#FFB3B9', [['Inequality-adjusted', 32, '#7F1D1D'], ['0.490', 90, INK], ['about 30% lost', 32, RED]]);
  const N = [['China', 74], ['Sri Lanka', 91], ['Bhutan', 125], ['India', 127], ['Bangladesh', 134], ['Nepal', 144], ['Pakistan', 166]];
  N.forEach(([n, r], i) => pp(ctx, s, 0.25 + i * 0.06, 660, 230 + i * 112, 1188, 96, n === 'India' ? YEL : '#FFFFFF', [[n + ' · ' + r + (r % 10 === 1 && r !== 111 ? 'st' : r % 10 === 4 || r % 10 === 5 || r % 10 === 6 ? 'th' : 'th'), 40, INK]], { r: 16 }));
  source(ctx, s, 'UNDP, Human Development Report 2026');
};
SCENES.S042 = (ctx, s) => {
  const c = PAL.pol; exSlide(ctx, c, null, null); head(ctx, s, c, 'THE STATIC BASE · WHAT THE HDI MEASURES');
  mind(ctx, s, 'HDI: 3 dimensions', [
    { f: 0.1, x: 72, y: 200, w: 560, h: 230, lines: [['A long and healthy life', 34, VIO], ['life expectancy at birth', 40, INK]] },
    { f: 0.25, x: 1288, y: 200, w: 560, h: 230, lines: [['Knowledge', 34, VIO], ['mean + expected years of schooling', 38, INK]] },
    { f: 0.45, x: 72, y: 760, w: 560, h: 240, fill: YEL, lines: [['Standard of living', 34, VIO], ['GNI per person (PPP), not GDP', 38, INK]] },
    { f: 0.72, x: 1288, y: 760, w: 560, h: 240, lines: [['First report, 1990', 34, VIO], ['Mahbub ul Haq · Amartya Sen\'s capability approach', 34, INK]] }]);
};
SCENES.S047 = trap('The HDI uses GDP per capita', 'It uses Gross National Income (GNI) per capita, in purchasing power parity');

// ---------- 5 · DGP ----------
SCENES.S050 = title(5, 'The Supreme Court tightens the rules for choosing a DGP', 'pol', '1 Dec 2026 · directions for every state');
// Our own drawing of the Supreme Court building (no photo): it assembles piece by piece, then the scene hands over to the map.
function scBuilding(ctx, s) {
  const t = s.t, rise = k => easeOut(span(t, k, k + 0.8));
  ctx.save(); push(ctx, s, 0.06);
  sky(ctx, '#7CC6EE', '#E3F4FB', H * 0.68); cloud(ctx, 260 + t * 8, 150, 1.1); cloud(ctx, 1450 - t * 6, 120, 0.9);
  ground(ctx, H * 0.68, '#9ED36A', '#6FAF45');
  const cx = 960, base = 735, cream = '#F3E6CF', sand = '#B5543C', line = '#5B3A2A';
  const block = (x, y, w, h, fill, k) => { if (k <= 0) return; ctx.save(); ctx.fillStyle = fill; ctx.strokeStyle = line; ctx.lineWidth = 4; ctx.fillRect(x, y + h * (1 - k), w, h * k); ctx.strokeRect(x, y + h * (1 - k), w, h * k); ctx.restore(); };
  // long wings (left and right), red sandstone plinth, cream upper floors, window rows
  const kw = rise(0.2);
  [[cx - 760, 520], [cx + 240, 520]].forEach(([x, w]) => {
    block(x, base - 40, w, 40, sand, kw); block(x, base - 190, w, 150, cream, kw);
    if (kw > 0.95) { ctx.fillStyle = '#7A5A44'; for (let i = 0; i < 12; i++) { const wx = x + 20 + i * 42; ctx.fillRect(wx, base - 170, 18, 40); ctx.fillRect(wx, base - 110, 18, 40); } }
  });
  // central block with the colonnaded porch
  const kc = rise(0.5); block(cx - 260, base - 60, 520, 60, sand, kc); block(cx - 240, base - 260, 480, 200, cream, kc);
  if (kc > 0.95) {
    ctx.fillStyle = '#FFF8EA'; ctx.strokeStyle = line; ctx.lineWidth = 3;
    for (let i = 0; i < 9; i++) { const px = cx - 200 + i * 50; ctx.fillRect(px, base - 230, 16, 170); ctx.strokeRect(px, base - 230, 16, 170); }
    ctx.fillStyle = cream; ctx.beginPath(); ctx.moveTo(cx - 250, base - 260); ctx.lineTo(cx, base - 330); ctx.lineTo(cx + 250, base - 260); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // the dark dome drops into place, with its drum and finial
  const kd = easeOut(span(t, 0.9, 1.6));
  if (kd > 0) { ctx.save(); ctx.translate(0, (1 - kd) * -260); ctx.globalAlpha = kd;
    ctx.fillStyle = cream; ctx.strokeStyle = line; ctx.lineWidth = 4; ctx.fillRect(cx - 95, base - 400, 190, 80); ctx.strokeRect(cx - 95, base - 400, 190, 80);
    ctx.fillStyle = '#2E3A3A'; ctx.beginPath(); ctx.moveTo(cx - 110, base - 400); ctx.bezierCurveTo(cx - 110, base - 520, cx - 30, base - 560, cx, base - 565); ctx.bezierCurveTo(cx + 30, base - 560, cx + 110, base - 520, cx + 110, base - 400); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#C9A227'; ctx.fillRect(cx - 5, base - 615, 10, 52); ctx.beginPath(); ctx.arc(cx, base - 620, 10, 0, 7); ctx.fill(); ctx.restore(); }
  // flag on the dome, lawn, fountain, bushes
  if (t > 1.6) { pole(ctx, cx + 170, base - 470, 210); flagIndia(ctx, cx + 175, base - 470 + Math.sin(t * 3) * 3, 96); }
  const kl = rise(1.2); if (kl > 0) { ctx.save(); ctx.globalAlpha = kl;
    ctx.fillStyle = '#8A8A8A'; ctx.beginPath(); ctx.ellipse(cx, 875, 220, 50, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#5FA8D3'; ctx.beginPath(); ctx.ellipse(cx, 870, 190, 38, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 5; for (let i = -3; i <= 3; i++) { const h = 70 + 18 * Math.sin(t * 6 + i); ctx.beginPath(); ctx.moveTo(cx, 866); ctx.quadraticCurveTo(cx + i * 20, 866 - h, cx + i * 38, 866 - 10); ctx.stroke(); }
    [[170, 790], [520, 780], [1300, 780], [1650, 790]].forEach(([x, y]) => bush(ctx, x, y, 1.1)); ctx.restore(); }
  ctx.restore();
  // labels (outside the push so text stays sharp)
  exChip(ctx, 'SUPREME COURT OF INDIA · NEW DELHI', 72, 50, '#FFFFFF', INK, 40, eia(s, 0.08));
  kt(ctx, 'Illustration · our own drawing', 1848, 1052, { font: F.ui(22, 700), color: 'rgba(0,0,0,0.55)', align: 'right' });
  pp(ctx, s, 0.22, 410, 935, 1100, 110, YEL, [['1 Dec 2026 · 3-judge Bench · CJI Surya Kant', 38, INK]]);
}
SCENES.S051 = (ctx, s) => {
  const cut = T(s, 0.6);
  if (s.t < cut) { scBuilding(ctx, s); return; }
  SCENES.M1(ctx, s);
  const fade = span(s.t, cut, cut + 0.5); if (fade < 1) { ctx.save(); ctx.globalAlpha = 1 - fade; scBuilding(ctx, s); ctx.restore(); }
  pp(ctx, s, 0.62, 1370, 150, 500, 280, '#FFFFFF', [['1 Dec 2026', 34, VIO], ['3-judge Bench · CJI Surya Kant', 38, INK], ['Odisha DGP case → directions for all states', 32, INK, 800]], { bar: YEL });
};
SCENES.S052 = (ctx, s) => {
  const c = PAL.pol; exSlide(ctx, c, null, null); head(ctx, s, c, 'THE NEW ORDER OF CHOICE', 'No combined list of senior and junior officers');
  flow(ctx, s, [{ f: 0.0, lines: [['FIRST', 36, '#053B2C'], ['Level 16 · DGP rank', 46, INK]] },
    { f: 0.1, lines: [['ONLY IF none eligible or suitable', 32, RED], ['Level 15 · Additional DGPs', 40, INK], ['reasons in writing', 32, VIO]] },
    { f: 0.6, lines: [['UPSC', 36, VIO], ['updates its guidelines in 8 weeks', 40, INK]] }], 260, 480, [GRN, '#FFFFFF', YEL]);
};
SCENES.S053 = (ctx, s) => grid(ctx, s, PAL.pol, 'THE STATIC BASE · PRAKASH SINGH, 2006', '7 directions: the ones to remember', [
  [0.08, '#FFFFFF', [['State Security Commission', 40, INK]]],
  [0.15, YEL, [['DGP chosen by the state from 3 senior-most officers empanelled by UPSC', 34, INK]]],
  [0.28, '#FFFFFF', [['Minimum tenure', 34, VIO], ['2 years', 56, INK]]],
  [0.36, '#FFFFFF', [['Separate investigation and law-and-order wings', 36, INK]]],
  [0.45, '#FFFFFF', [['Police Establishment Board', 38, INK], ['transfers', 32, VIO]]],
  [0.53, '#FFFFFF', [['Police Complaints Authorities', 40, INK]]],
  [0.68, '#E9D5FF', [['2018: names to UPSC 3 months before the vacancy', 34, INK]]],
  [0.85, '#FFE4E6', [['Police: State List, entry 2', 36, INK], ['no "acting DGP"', 34, RED]]],
], 4, 330);
SCENES.S057 = trap('UPSC appoints the state DGP', 'UPSC only prepares the panel of three; the state government makes the appointment');

// ---------- bridge ----------
SCENES.S900 = band([['HALF-WAY · 5 STORIES DONE', YEL, 100], ['Next: Navy · culture · health · days', '#FFFFFF', 64]], 'Stay with me: the AP–TG Desk is coming up');

// ---------- 6 · Navy Day ----------
SCENES.S060 = title(6, 'Navy Day and Operation Urja Suraksha', 'def', '20 ships guarding India\'s energy route', 'ph_ins_vikrant');
SCENES.S061 = (ctx, s) => {
  ctx.fillStyle = '#0B1220'; ctx.fillRect(0, 0, W, H); photo(ctx, s, 'ph_ins_vikrant', [0, 0, W, H], { dim: 0.1 });
  const g = ctx.createLinearGradient(0, 560, 0, 1080); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(8,10,30,0.85)'); ctx.fillStyle = g; ctx.fillRect(0, 560, W, 520);
  exChip(ctx, 'NAVY DAY · 4 DECEMBER', 72, 60, YEL, INK, 42, eia(s, 0.05));
  kt(ctx, 'Marks Operation Trident, 1971', 72, 860, { font: F.head(72, 900), color: '#FFFFFF', alpha: eia(s, T(s, 0.2)) });
  kt(ctx, 'Indian missile boats struck Karachi harbour', 72, 950, { font: F.ui(44, 800), color: YEL, alpha: eia(s, T(s, 0.5)) });
  kt(ctx, 'INS Vikrant (photo)', 72, 1030, { font: F.ui(24, 700), color: '#FFFFFF', alpha: 0.85 });
};
SCENES.S062 = (ctx, s) => {
  const c = PAL.world; exSlide(ctx, c, null, null); head(ctx, s, c, 'OPERATION URJA SURAKSHA', '"Urja Suraksha" = energy security · Navy Chief, 2 Dec 2026');
  flow(ctx, s, [{ f: 0.0, lines: [['March 2026', 38, VIO], ['West Asia conflict makes tankers a target', 34, INK]] },
    { f: 0.3, lines: [['20 ships', 52, INK], ['Western Arabian Sea', 34, VIO]] },
    { f: 0.5, lines: [['escort crude · LPG · LNG', 36, INK], ['Hormuz → Gulf of Oman', 32, VIO]] },
    { f: 0.8, lines: [['33 vessels', 52, INK], ['crossed Hormuz safely', 32, VIO]] }], 280, 420, ['#FFFFFF', YEL, '#FFFFFF', GRN]);
  source(ctx, s, 'Indian Navy, Navy Day press conference, 2 Dec 2026 (as reported)');
};
SCENES.S063 = (ctx, s) => dilemma(ctx, s, PAL.world, 'TWO HALVES OF ONE STORY',
  [['LAST WEEK · THE RESERVE', 34, VIO], ['Oil cavern at Visakhapatnam', 46, INK], ['helps only for a few days', 40, INK, 800]],
  [['THIS WEEK · THE ESCORT', 34, VIO], ['Navy ships on the route', 46, INK], ['keeps the oil moving every day', 40, INK, 800]],
  [['Vindhyagiri completed Project 17A · Navy goal: about 230 ships (as reported)', 38, INK]]);
SCENES.S067 = (ctx, s) => {
  exSlide(ctx, PAL.trap, null, null); exChip(ctx, 'PRELIMS TRAP · LEARN THEM TOGETHER', 72, 50, '#FFFFFF', '#B91C1C', 44, eia(s, 0.05));
  [['Army Day', '15 January'], ['Air Force Day', '8 October'], ['Navy Day', '4 December']].forEach(([a, b], i) =>
    pp(ctx, s, 0.04 + i * 0.25, 72 + i * 600, 300, 576, 460, i === 2 ? YEL : '#FFFFFF', [[a, 48, VIO], [b, 64, INK]]));
};

// ---------- 7 · Henna ----------
SCENES.S070 = title(7, 'Henna joins UNESCO\'s list', 'cul', 'Intangible Cultural Heritage · India\'s 17th element');
SCENES.S071 = (ctx, s) => {
  const c = PAL.pol; exSlide(ctx, c, null, null); head(ctx, s, c, 'HOW INDIA JOINED', '21st session, Intergovernmental Committee · Xiamen, China · 3 Dec 2026');
  flow(ctx, s, [{ f: 0.0, lines: [['Dec 2024', 38, VIO], ['Henna inscribed', 40, INK], ['joint nomination of 16 Arab countries', 32, INK, 800]] },
    { f: 0.2, lines: [['3 Dec 2026', 38, VIO], ['India joins the element', 40, INK]] },
    { f: 0.4, lines: [['India\'s', 34, VIO], ['17th element', 56, INK]] }], 260, 400, ['#FFFFFF', '#FFFFFF', YEL]);
  pp(ctx, s, 0.6, 72, 730, 1776, 200, '#E9D5FF', [['16th: Deepavali', 48, INK], ['inscribed in 2025 at the session India hosted at the Red Fort', 34, VIO, 800]]);
};
SCENES.S072 = (ctx, s) => dilemma(ctx, s, PAL.pol, 'WHAT KIND OF HERITAGE?',
  [['INTANGIBLE', 34, VIO], ['A living social practice', 50, INK], ['weddings · festivals · family life', 40, INK, 800]],
  [['NOT', 34, RED], ['a monument or a place', 50, INK]], null);
SCENES.S073 = (ctx, s) => grid(ctx, s, PAL.pol, 'THE STATIC BASE · UNESCO 2003 CONVENTION', 'Safeguarding of the Intangible Cultural Heritage', [
  [0.03, YEL, [['Adopted 2003', 46, INK], ['India ratified 2005', 40, VIO]]],
  [0.2, '#FFFFFF', [['List 1', 32, VIO], ['Representative List', 44, INK]]],
  [0.3, '#FFFFFF', [['List 2', 32, VIO], ['Need of Urgent Safeguarding', 42, INK]]],
  [0.4, '#FFFFFF', [['List 3', 32, VIO], ['Register of Good Safeguarding Practices', 38, INK]]],
  [0.7, '#E9D5FF', [['Nodal body in India', 32, VIO], ['Sangeet Natak Akademi · Ministry of Culture', 36, INK]]],
], 3, 330);
SCENES.S077 = trap('Hampi is on UNESCO\'s intangible heritage list', 'Intangible = living practices (Garba, Kumbh Mela, Yoga) · World Heritage = places (Hampi, Western Ghats)');

// ---------- 8 · HIV-2 test ----------
SCENES.S080 = title(8, 'A new Indian test for HIV-2', 'env', 'ICMR-NITVAR, Pune · around World AIDS Day, 1 Dec');
SCENES.S081 = (ctx, s) => grid(ctx, s, PAL.env, 'THE TEST · ICMR-NITVAR, PUNE', 'A DNA-based PCR test that confirms HIV-2', [
  [0.03, '#FFFFFF', [['works on', 32, VIO], ['whole blood', 48, INK]]],
  [0.2, '#FFFFFF', [['no cross-reaction', 40, INK], ['with HIV-1', 36, VIO]]],
  [0.42, YEL, [['can replace the costly', 34, VIO], ['Western Blot', 48, INK]]],
  [0.7, '#D1FAE5', [['ICMR invites companies', 40, INK], ['to take up the technology', 34, VIO]]],
], 2, 340);
SCENES.S082 = (ctx, s) => dilemma(ctx, s, PAL.env, 'WHY THE TYPE CHANGES THE MEDICINE',
  [['HIV-1', 44, VIO], ['most infections in the world', 44, INK]],
  [['HIV-2', 44, VIO], ['mainly West Africa', 44, INK], ['usually progresses more slowly', 36, INK, 800]],
  [['HIV-2 is naturally resistant to non-nucleoside drugs (nevirapine, efavirenz) → right test, right medicine', 36, INK]]);
SCENES.S083 = (ctx, s) => grid(ctx, s, PAL.env, 'THE STATIC BASE', null, [
  [0.03, '#FFFFFF', [['NACO', 50, INK], ['National AIDS Control Organisation · Health Ministry', 32, VIO, 800]]],
  [0.25, YEL, [['HIV and AIDS (Prevention and Control) Act, 2017', 36, INK], ['bans discrimination in jobs, schools, health care', 30, VIO, 800]]],
  [0.55, GRN, [['Global goal', 34, '#053B2C'], ['95 – 95 – 95', 64, INK], ['know status · on treatment · virus suppressed', 30, INK, 800]]],
], 3, 520);

// ---------- 9 · Days ----------
SCENES.S090 = title(9, 'The days of the week', 'days', 'Nagaland · Bhopal · disability · soil', 'ph_kisama');
SCENES.S091 = (ctx, s) => {
  ctx.fillStyle = '#0B1220'; ctx.fillRect(0, 0, W, H); photo(ctx, s, 'ph_kisama', [0, 0, W, H], { dim: 0.05 });
  const g = ctx.createLinearGradient(0, 600, 0, 1080); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(8,10,30,0.85)'); ctx.fillStyle = g; ctx.fillRect(0, 600, W, 480);
  exChip(ctx, 'KISAMA HERITAGE VILLAGE · NEAR KOHIMA', 72, 60, YEL, INK, 40, eia(s, 0.05));
  kt(ctx, 'Hornbill Festival · 1–10 December', 72, 880, { font: F.head(68, 900), color: '#FFFFFF', alpha: eia(s, 0.2) });
  kt(ctx, 'The hornbill: in the folklore of almost every Naga tribe', 72, 970, { font: F.ui(42, 800), color: YEL, alpha: eia(s, T(s, 0.3)) });
};
SCENES.S092 = (ctx, s) => {
  ctx.fillStyle = '#1E2228'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#475569'; ctx.fillRect(0, 0, W, 120);
  kt(ctx, 'Bhopal, Madhya Pradesh · 2–3 December 1984', 60, 78, { font: F.ui(52, 900), color: '#FFFFFF' });
  exMap(ctx, { ...s, t: Math.max(s.t, 5) }, [40, 160, 900, 880], EP.blue, { bounds: [68, 6, 98, 37], focus: { 'Madhya Pradesh': '#CBD5E1' }, credit: 'Boundaries: Survey of India outline · our own map',
    pins: [['Bhopal', [77.41, 23.26], [-120, -60], 0, { bg: '#475569', fg: '#FFFFFF' }]] });
  pp(ctx, s, 0.05, 990, 180, 860, 230, '#FFFFFF', [['Gas: methyl isocyanate (MIC)', 42, INK], ['Union Carbide plant · world\'s worst industrial disaster', 30, VIO, 800]]);
  pp(ctx, s, 0.45, 990, 440, 860, 230, YEL, [['2 December', 36, VIO], ['National Pollution Control Day', 42, INK]]);
  pp(ctx, s, 0.75, 990, 700, 860, 230, '#FFFFFF', [['It led to the', 32, VIO], ['Environment (Protection) Act, 1986', 40, INK]]);
};
SCENES.S093 = (ctx, s) => grid(ctx, s, PAL.pol, '3 DECEMBER · INTERNATIONAL DAY OF PERSONS WITH DISABILITIES', 'Rights of Persons with Disabilities Act, 2016', [
  [0.05, YEL, [['Types of disability', 34, VIO], ['21', 110, INK], ['in the 2016 Act', 32, INK, 800]]],
  [0.5, '#FFFFFF', [['under the 1995 Act', 34, VIO], ['7', 110, INK]]],
  [0.75, GRN, [['Government jobs reserved', 34, '#053B2C'], ['4%', 110, INK]]],
], 3, 500);
SCENES.S094 = (ctx, s) => {
  const c = PAL.env; exSlide(ctx, c, null, null); head(ctx, s, c, '5 DECEMBER');
  pp(ctx, s, 0.05, 72, 280, 1776, 420, YEL, [['World Soil Day', 90, INK], ['Food and Agriculture Organization (FAO) · since 2014', 44, VIO]]);
};
SCENES.S097 = trap('The Bhopal gas was chlorine or carbon monoxide', 'It was methyl isocyanate (MIC)');

// ---------- 10 · AP–TG Desk ----------
SCENES.S100 = title(10, 'AP–TG Desk', 'aptg', 'Our seats · our local body elections · our beach-sand minerals');
SCENES.S101 = (ctx, s) => seatBars(ctx, s, PAL.aptg, 'AP–TG DESK · 1 · OUR SEATS', 0.03);
SCENES.S102 = (ctx, s) => {
  const c = PAL.aptg; exSlide(ctx, c, null, null); head(ctx, s, c, 'AP–TG DESK · 2 · AP LOCAL BODY ELECTIONS', 'Second phase complete');
  flow(ctx, s, [{ f: 0.03, lines: [['3 Dec · 1 p.m.', 38, VIO], ['Model Code of Conduct lifted', 40, INK]] },
    { f: 0.2, lines: [['10 Dec (reported)', 38, VIO], ['Mandal Parishad President elections', 38, INK]] }], 220, 280);
  pp(ctx, s, 0.4, 72, 560, 860, 220, YEL, [['Article 243K', 56, INK], ['State Election Commission · panchayats', 32, VIO, 800]]);
  pp(ctx, s, 0.55, 988, 560, 860, 220, '#FFFFFF', [['Article 243ZA', 56, INK], ['extends it to municipalities', 32, VIO, 800]]);
  pp(ctx, s, 0.75, 72, 810, 1776, 170, '#FFFFFF', [['State Election Commissioner: removed only like a High Court judge', 40, INK]]);
};
SCENES.S103 = (ctx, s) => {
  const c = PAL.aptg; exSlide(ctx, c, null, null); head(ctx, s, c, 'AP–TG DESK · 3 · CRITICAL MINERAL PROCESSING PARKS', 'Four states chosen by the Centre');
  ['Andhra Pradesh', 'Gujarat', 'Maharashtra', 'Odisha'].forEach((n, i) => pp(ctx, s, 0.02 + i * 0.08, 72 + i * 450, 240, 420, 160, i === 0 ? YEL : '#FFFFFF', [[n, 40, INK]]));
  pp(ctx, s, 0.5, 72, 450, 1776, 260, '#FFFFFF', [['AP park: from our beach sands', 36, VIO], ['rare earths · titanium · zirconium', 54, INK]]);
  pp(ctx, s, 0.8, 72, 750, 1776, 180, '#D1FAE5', [['Mines Ministry: AP at an advanced stage of securing land', 40, INK]]);
};
SCENES.S104 = (ctx, s) => {
  const c = PAL.aptg; exSlide(ctx, c, null, null); head(ctx, s, c, 'FOR APPSC ASPIRANTS');
  pp(ctx, s, 0.05, 72, 260, 1776, 440, YEL, [['APPSC Group-1 Screening Test', 60, INK], ['24 January 2027 (reported)', 72, INK], ['check the date on psc.ap.gov.in', 40, VIO]]);
};

// ---------- 11 · Persons and places ----------
SCENES.S110 = title(11, 'Persons and places in news', 'misc', 'The quick Prelims round');
SCENES.S111 = (ctx, s) => pcards(ctx, s, PAL.world, 'PERSONS IN NEWS', [
  { f: 0.03, tag: 'UNITED STATES', name: 'Warren Buffett', lines: ['1930–2026', 'Berkshire Hathaway · Omaha, Nebraska', 'died 1 Dec, aged 96 · Giving Pledge (2010)'] },
  { f: 0.6, tag: 'UNITED STATES', name: 'Greg Abel', lines: ['succeeded Buffett as Berkshire CEO'], bar: SKY },
  { f: 0.75, tag: 'INDIA', name: 'Sandhya Purecha', lines: ['Chairperson, Sangeet Natak Akademi', 'led India\'s delegation for henna'], bar: GRN },
], 3);
SCENES.S112 = (ctx, s) => pcards(ctx, s, PAL.world, 'PLACES IN NEWS', [
  { f: 0.03, tag: 'ARUNACHAL PRADESH', name: 'Anini', lines: ['Dibang Valley', 'Northeast\'s first astro-tourism observatory'] },
  { f: 0.38, tag: 'CHINA', name: 'Xiamen', lines: ['Fujian province', 'UNESCO intangible heritage committee'], bar: PNK },
  { f: 0.6, tag: 'WEST BENGAL', name: 'Farakka', lines: ['Murshidabad district', 'barrage at the heart of the Ganga treaty'], bar: SKY },
  { f: 0.82, tag: 'NAGALAND', name: 'Kisama', lines: ['near Kohima', 'Hornbill Festival'], bar: GRN },
], 2);

// ---------- 12 · Trap Vault ----------
SCENES.S120 = title(12, 'Trap Vault', 'vault', '5 quick traps · this week and earlier weeks');
SCENES.S121 = band([['TRAP VAULT', YEL, 120], ['Say each answer aloud before I do', '#FFFFFF', 64]], 'Spaced recall: this week · last week · four weeks ago', 'trap');
SCENES.S122 = vaultCard(1, 'THIS WEEK', 'Does an amendment that changes the representation of states need ratification by the states?', 'Yes: by at least half of the state legislatures');
SCENES.S123 = vaultCard(2, 'THIS WEEK', 'What is the floor of the RBI\'s interest-rate corridor?', 'Standing Deposit Facility · now 5.75%');
SCENES.S124 = vaultCard(3, 'LAST WEEK', 'Which two seas does the Strait of Hormuz join?', 'The Persian Gulf and the Gulf of Oman');
SCENES.S125 = vaultCard(4, 'LAST WEEK', 'How many Indian states border Nepal?', 'Five: Uttarakhand · Uttar Pradesh · Bihar · West Bengal · Sikkim');
SCENES.S126 = vaultCard(5, 'FOUR WEEKS AGO', 'Energy storage targeted by the ₹14,500 crore viability gap funding?', '92 GWh: 60 pumped storage · 30 batteries · 2 newer technologies');
SCENES.S127 = band([['4 OUT OF 5?', YEL, 120], ['You are revising well', '#FFFFFF', 70]], null, 'trap');

// ---------- Mains + close ----------
SCENES.S992 = (ctx, s) => {
  exSlide(ctx, PAL.pol, null, null); exChip(ctx, "THIS WEEK'S MAINS QUESTION", 72, 40, YEL, INK, 40, eia(s, 0.05));
  zoom(ctx, bnc(s.t, T(s, 0.05)), 960, 420, () => { exBox(ctx, 72, 180, 1776, 560, { fill: '#FFFFFF', bar: YEL, r: 26 }); kt(ctx, 'GS-2 · 15 marks · 250 words', 120, 260, { font: F.ui(42, 900), color: VIO });
    kt(ctx, 'Parliament has raised the size of the Lok Sabha by half, keeping every state\'s share the same. Discuss whether this resolves the tension between population and federal balance in India\'s representation.', 120, 360, { font: F.ui(48, 900), color: INK, maxW: 1680, lh: 62 }); });
  kt(ctx, 'Write it in 15 minutes · post it in the comments', 72, 830, { font: F.ui(48, 900), color: YEL, alpha: eia(s, T(s, 0.6)) });
  kt(ctx, 'All 11 MCQs with answers: practice sheet in the description', 72, 920, { font: F.ui(40, 800), color: '#FFFFFF', maxW: 1776, alpha: eia(s, T(s, 0.75)) });
};
SCENES.S999 = band([['11 STORIES · DATA · DIAGRAMS', YEL, 100], ['Share with one friend · Subscribe', '#FFFFFF', 64]], 'A new class every Sunday, 6 PM');

// ---------- MCQs (as recorded in voice-over-script.md) ----------
const HM = '(a) Only one   (b) Only two   (c) All three   (d) None', HM4 = '(a) Only one   (b) Only two   (c) Only three   (d) All four';
const MCQS = [
 { n: 1, kind: 'howmany', stem: 'How many of the following statements are correct?', items: ['The 132nd Amendment Bill proposes a maximum Lok Sabha strength of 850.', 'It must be ratified by at least half of the state legislatures.', 'Orders of the Delimitation Commission can be challenged in the High Courts.'], opts: HM, ans: '(b) Only two', ok: [1, 1, 0], why: 'Delimitation orders cannot be questioned in any court (Article 329).' },
 { n: 2, kind: 'pairs', stem: 'How many of the following pairs are correctly matched?', items: ['Repo rate — 6.00%', 'Standing Deposit Facility — 6.25%', 'Marginal Standing Facility — 6.25%'], opts: HM, ans: '(b) Only two', ok: [1, 0, 1], why: 'The Standing Deposit Facility is 5.75%, 25 basis points below the repo rate.' },
 { n: 3, kind: 'single', stem: 'Which of the statements given below are correct?', items: ['1. The Farakka Barrage is in Bihar.', '2. The Ganga Water Treaty of 1996 was signed for 30 years.', '3. The treaty shares water during the lean season from January to May.'], opts: '(a) 1 and 2 only   (b) 2 and 3 only   (c) 1 and 3 only   (d) 1, 2 and 3', ans: '(b) 2 and 3 only', ok: [0, 1, 1], why: 'Farakka is in the Murshidabad district of West Bengal.' },
 { n: 4, kind: 'howmany', stem: 'How many of these are used to calculate the Human Development Index?', items: ['Life expectancy at birth', 'Expected years of schooling', 'GDP per capita', 'Infant mortality rate'], opts: HM4, ans: '(b) Only two', ok: [1, 1, 0, 0], why: 'The index uses Gross National Income, not GDP; infant mortality is not part of it.' },
 { n: 5, kind: 'single', stem: 'Which of the statements given below are correct?', items: ['1. Under the Prakash Singh directions, UPSC empanels 3 officers and the state picks the DGP.', '2. A DGP gets a minimum tenure of 2 years.', '3. Police is a subject in the Concurrent List.'], opts: '(a) 1 only   (b) 1 and 2 only   (c) 2 and 3 only   (d) 1, 2 and 3', ans: '(b) 1 and 2 only', ok: [1, 1, 0], why: 'Police is in the State List (List II, entry 2).' },
 { n: 6, kind: 'pairs', stem: 'How many of the following pairs are correctly matched?', items: ['Navy Day — Operation Trident', 'Army Day — 8 October', 'Operation Urja Suraksha — escorting energy cargo to India'], opts: HM, ans: '(b) Only two', ok: [1, 0, 1], why: 'Army Day is 15 January; 8 October is Air Force Day.' },
 { n: 7, kind: 'howmany', stem: "How many of these are on UNESCO's intangible heritage list from India?", items: ['Garba of Gujarat', 'Kumbh Mela', 'Hampi', 'Henna'], opts: HM4, ans: '(c) Only three', ok: [1, 1, 0, 1], why: 'Hampi is a World Heritage Site: a place, not intangible heritage.' },
 { n: 8, kind: 'single', stem: 'Which of the statements given below are correct?', items: ['1. HIV-2 is found mainly in West Africa.', '2. HIV-2 is naturally resistant to non-nucleoside drugs such as nevirapine.', '3. ICMR-NITVAR is located in Hyderabad.'], opts: '(a) 1 only   (b) 1 and 2 only   (c) 2 and 3 only   (d) 1, 2 and 3', ans: '(b) 1 and 2 only', ok: [1, 1, 0], why: 'ICMR-NITVAR is in Pune.' },
 { n: 9, kind: 'pairs', stem: 'How many of the following pairs are correctly matched?', items: ['Hornbill Festival — Nagaland', 'Bhopal gas leak — methyl isocyanate', 'Rights of Persons with Disabilities Act, 2016 — 7 disabilities'], opts: HM, ans: '(b) Only two', ok: [1, 1, 0], why: 'The 2016 Act recognises 21 disabilities; 7 was the 1995 Act.' },
 { n: 10, g1: true, grp: 'aptg', kind: 'single', stem: 'Which Article of the Constitution provides for a State Election Commission for panchayats?', items: ['(a) Article 243B', '(b) Article 243K', '(c) Article 243ZA', '(d) Article 324'], opts: '', ans: '(b) Article 243K', ok: [0, 1, 0, 0], why: 'Article 243ZA applies it to municipalities; Article 324 is the Election Commission of India.' },
 { n: 11, kind: 'pairs', stem: 'How many of the following pairs are correctly matched?', items: ['Anini — Arunachal Pradesh', 'Farakka — Bihar', 'Xiamen — Fujian province'], opts: HM, ans: '(b) Only two', ok: [1, 0, 1], why: 'Farakka is in West Bengal.' },
];
MCQS.forEach(m => { const id = 'S' + String(m.n).padStart(2, '0'); SCENES[id + '8'] = mcqScene(m, false); SCENES[id + '9'] = mcqScene(m, true); });
})();
// The channel handle sits bottom-left (story49 override); on FACE rows that strip holds the lower-third, so only the logo shows there.
function brand(ctx) {
  const r = (typeof TL !== 'undefined' && typeof GT !== 'undefined') ? TL.rows.find(x => GT >= x.start && GT < x.end) : null;
  if (r && (r.layout === 'FACE' || /^S3\d\d$/.test(r.scene) || (r.scene === 'S051' && GT < r.start + (r.end - r.start) * 0.6))) return; // story scenes: keep the drawing clean
  exLogo(ctx, 70, H - 62, 38); kt(ctx, '@decodeupscwithmounika', 122, H - 52, { font: F.ui(26, 800), color: '#FFFFFF', shadow: 8 });
}
