// W50 weekly (weeks/2026-W50/weekly): "December 2nd Week Current Affairs", 16:9, VOICE ONLY (decision 56).
// Look: the owner's reference "story explainer" reels, a dark navy stage with drifting smoke and gold dust, gold serif titles between
// thin gold rules, cards that pop in with a gold border, links that draw themselves with a travelling spark, big-number cards, a hand-drawn
// question mark, and a few story scenes (generic figures and objects only, decisions 54–56; never a real person's likeness).
// Every build lands on a fraction of its row (rows are timed to her recording); numbers are drawn at their final values; no burned-in captions.
// Load: scenes/story_kit.js,scenes/weekly50.js
window.NO_PUSH = true; window.EX_LOGO = true;
(function () {
const GOLD = '#E9C46A', GOLD2 = '#F5D300', CREAM = '#F6EBD3', NAVY = '#0A1530', NAVY2 = '#132449', INK = '#0A1530', RED = '#E5484D', TEAL = '#2BB3A3', SKY = '#7CC4F0', GRN = '#3DDC97';
const T = (s, f) => f <= 0.04 ? Math.min(s.d * f, 0.25) : s.d * f;              // fraction of the row → seconds
const ap = (s, f, d = 0.5) => clamp(pop(s.t, T(s, f), d));                     // pop-in amount for a fraction
const fa = (s, f, d = 0.5) => easeOut(span(s.t, T(s, f), T(s, f) + d));        // fade-in amount
function zoom(ctx, k, cx, cy, fn) { if (k <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy); fn(); ctx.restore(); }

// ---------- stage ----------
function stage(ctx, s, tint) {
  const g = ctx.createRadialGradient(W * 0.5, H * 0.42, 80, W * 0.5, H * 0.5, W * 0.75);
  g.addColorStop(0, tint || NAVY2); g.addColorStop(1, '#040915'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const t = GT;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) {                                                 // drifting smoke
    const x = (W * (0.15 + 0.17 * i) + Math.sin(t * 0.07 + i * 1.7) * 160) % (W + 300) - 150, y = H * (0.25 + 0.5 * ((i * 0.37) % 1)) + Math.cos(t * 0.05 + i) * 60;
    const r = 380 + 90 * Math.sin(i * 2.1), sg = ctx.createRadialGradient(x, y, 0, x, y, r);
    sg.addColorStop(0, 'rgba(120,140,190,0.07)'); sg.addColorStop(1, 'rgba(120,140,190,0)'); ctx.fillStyle = sg; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  for (let i = 0; i < 46; i++) {                                                // gold dust
    const sx = (i * 397.3) % W, sy = (i * 211.7 + t * (8 + (i % 5) * 3)) % H, a = 0.25 + 0.35 * Math.abs(Math.sin(t * 0.8 + i));
    ctx.fillStyle = `rgba(233,196,106,${a * 0.5})`; ctx.beginPath(); ctx.arc(sx, H - sy, 1.4 + (i % 3) * 0.7, 0, 7); ctx.fill();
  }
  ctx.restore();
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.72); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
function rule(ctx, y, a = 1, x0 = 120, x1 = W - 120) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const g = ctx.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, 'rgba(233,196,106,0)'); g.addColorStop(0.2, GOLD); g.addColorStop(0.8, GOLD); g.addColorStop(1, 'rgba(233,196,106,0)');
  ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + (x1 - x0) * a, y); ctx.stroke(); ctx.restore();
}
function spaced(ctx, str, x, y, size, col, a = 1, align = 'center') { text(ctx, str.toUpperCase(), x, y, { font: F.ui(size, 800), color: col, align, alpha: a }); }
// the heading of every study slide: small gold label + big serif line between rules
function heading(ctx, s, label, big, o = {}) {
  const a = fa(s, 0.0, 0.6);
  rule(ctx, 70, a); spaced(ctx, label, W / 2, 112, 26, GOLD, a);
  if (big) text(ctx, big, W / 2, 190, { font: F.head(o.size || 62, 800), color: CREAM, align: 'center', alpha: a, maxW: 1700 });
  rule(ctx, o.ruleY || 228, a);
}
// gold-bordered card; lines: [text, size, colour, font?]
function card(ctx, s, f, x, y, w, h, lines, o = {}) {
  const k = ap(s, f); if (k <= 0) return;
  zoom(ctx, k, x + w / 2, y + h / 2, () => {
    ctx.save(); ctx.shadowColor = o.glow || 'rgba(233,196,106,0.35)'; ctx.shadowBlur = 26;
    rr(ctx, x, y, w, h, 18); ctx.fillStyle = o.fill || 'rgba(12,24,54,0.92)'; ctx.fill(); ctx.restore();
    rr(ctx, x, y, w, h, 18); ctx.lineWidth = 3; ctx.strokeStyle = o.edge || GOLD; ctx.stroke();
    if (o.inner !== false) { rr(ctx, x + 9, y + 9, w - 18, h - 18, 12); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(233,196,106,0.35)'; ctx.stroke(); }
    let tot = 0; const L = lines.map(([t, z, c, fn]) => { ctx.save(); ctx.font = (fn || F.ui)(z, 800); const n = wrap(ctx, t, w - 56).length; ctx.restore(); tot += n * z * 1.2 + z * 0.3; return [t, z, c, fn, n]; });
    let yy = y + Math.max(26, (h - tot) / 2);
    for (const [t, z, c, fn, n] of L) { yy += z * 0.98; text(ctx, t, o.left ? x + 30 : x + w / 2, yy, { font: (fn || F.ui)(z, 800), color: c || CREAM, align: o.left ? 'left' : 'center', maxW: w - 56, lh: z * 1.2 }); yy += (n - 1) * z * 1.2 + z * 0.32; }
  });
}
const SER = (z, wt) => F.head(z, wt);
// a link that draws itself, with a spark running along it while it grows
function link(ctx, s, f, x1, y1, x2, y2, o = {}) {
  const k = easeOut(span(s.t, T(s, f), T(s, f) + 0.6)); if (k <= 0) return;
  const x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k;
  ctx.save(); ctx.strokeStyle = o.col || GOLD; ctx.lineWidth = o.w || 4; if (o.dash) ctx.setLineDash([12, 10]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
  if (k < 1) { const g = ctx.createRadialGradient(x, y, 0, x, y, 26); g.addColorStop(0, 'rgba(255,240,190,1)'); g.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = g; ctx.fillRect(x - 26, y - 26, 52, 52); }
  else if (o.head !== false) { const an = Math.atan2(y2 - y1, x2 - x1); ctx.fillStyle = o.col || GOLD; ctx.translate(x2, y2); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-22, -12); ctx.lineTo(-22, 12); ctx.fill(); }
  if (o.label && k >= 1) text(ctx, o.label, (x1 + x2) / 2 + (o.lx || 0), (y1 + y2) / 2 + (o.ly ?? -14), { font: F.ui(24, 800), color: o.col || GOLD, align: 'center' });
  ctx.restore();
}
function cross(ctx, s, f, x, y, z = 40) {                                        // red ✗ stamped on a link
  const k = ap(s, f); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-z, -z); ctx.lineTo(z, z); ctx.moveTo(z, -z); ctx.lineTo(-z, z); ctx.stroke(); ctx.restore();
}
// big gold number with its label (final value, no count-up)
function bignum(ctx, s, f, num, label, x = W / 2, y = 560, z = 230) {
  const k = ap(s, f, 0.6); if (k <= 0) return;
  zoom(ctx, k, x, y - z * 0.35, () => {
    ctx.save(); ctx.font = F.head(z, 800); ctx.textAlign = 'center'; ctx.shadowColor = 'rgba(245,211,0,0.55)'; ctx.shadowBlur = 40;
    const g = ctx.createLinearGradient(0, y - z, 0, y); g.addColorStop(0, '#FFF1B8'); g.addColorStop(0.55, GOLD2); g.addColorStop(1, '#B8860B'); ctx.fillStyle = g; ctx.fillText(num, x, y); ctx.restore();
    if (label) spaced(ctx, label, x, y + 80, Math.round(z * 0.2), CREAM);
  });
}
// hand-drawn question mark (stroke grows) for the question cards
function qmark(ctx, s, f, x, y, sc = 1) {
  const k = easeOut(span(s.t, T(s, f), T(s, f) + 0.9)); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); ctx.moveTo(-70, -90); ctx.bezierCurveTo(-70, -180, 90, -190, 90, -95); ctx.bezierCurveTo(90, -30, 0, -20, 0, 50); };
  ctx.setLineDash([900 * k, 900]); ctx.lineWidth = 70; ctx.strokeStyle = '#111'; path(); ctx.stroke(); ctx.lineWidth = 44; ctx.strokeStyle = CREAM; path(); ctx.stroke(); ctx.setLineDash([]);
  if (k > 0.85) { ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(0, 130, 40, 0, 7); ctx.fill(); ctx.fillStyle = CREAM; ctx.beginPath(); ctx.arc(0, 130, 27, 0, 7); ctx.fill(); }
  ctx.restore();
}
function source(ctx, t) { text(ctx, 'Source: ' + t, W - 72, H - 34, { font: F.ui(24, 600), color: 'rgba(246,235,211,0.75)', align: 'right' }); }
function chip(ctx, str, x, y, bg, fg, z = 28, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = F.ui(z, 800); const w = ctx.measureText(str).width + z * 1.2, h = z * 1.7;
  rr(ctx, x, y, w, h, h / 2); ctx.fillStyle = bg; ctx.fill(); ctx.fillStyle = fg; ctx.textBaseline = 'middle'; ctx.fillText(str, x + z * 0.6, y + h / 2 + 1); ctx.restore(); return w;
}

// ---------- reusable slide shapes ----------
const CAT = { nat: ['NATIONAL', GOLD2], int: ['INTERNATIONAL', SKY], env: ['ENVIRONMENT', GRN], aptg: ['AP–TG DESK', TEAL], misc: ['DAYS IN NEWS', CREAM], upd: ['UPDATE DESK', '#C4B5FD'], vault: ['TRAP VAULT', RED] };
function title(n, t, cat, sub) {
  return (ctx, s) => {
    stage(ctx, s);
    const [lab, col] = CAT[cat]; const a = fa(s, 0.0, 0.7);
    if (n === 1) { spaced(ctx, 'DECODE UPSC WITH MOUNIKA · DECEMBER 2nd WEEK · 7–12 DEC 2026', W / 2, 90, 26, GOLD, a); }
    rule(ctx, 300, a); spaced(ctx, (n < 13 ? 'PART ' + n + ' · ' : '') + lab, W / 2, 360, 34, col, a);
    zoom(ctx, ap(s, 0.03, 0.7), W / 2, 520, () => text(ctx, t, W / 2, 520, { font: F.head(104, 800), color: CREAM, align: 'center', maxW: 1700, lh: 118 }));
    rule(ctx, 700 + (t.length > 30 ? 60 : 0), a);
    if (sub) text(ctx, sub, W / 2, 790 + (t.length > 30 ? 60 : 0), { font: F.ui(40, 700), color: GOLD, align: 'center', alpha: fa(s, 0.25), maxW: 1600 });
  };
}
// flow of cards left→right with self-drawing links: items [f, lines, opts]
function flow(ctx, s, items, y, h, o = {}) {
  const n = items.length, gap = o.gap ?? 70, w = (W - 144 - gap * (n - 1)) / n;
  items.forEach(([f, lines, op], i) => { const x = 72 + i * (w + gap); card(ctx, s, f, x, y, w, h, lines, op || {});
    if (i < n - 1) link(ctx, s, items[i + 1][0] - 0.03, x + w + 6, y + h / 2, x + w + gap - 6, y + h / 2); });
}
// central node with branches that draw out to their cards: nodes [f, x, y, w, h, lines, opts]
function mind(ctx, s, centre, nodes, cx = W / 2, cy = 600) {
  nodes.forEach(([f, x, y, w, h]) => link(ctx, s, f - 0.04, cx, cy, x + w / 2, y + h / 2, { head: false, dash: true }));
  card(ctx, s, 0.02, cx - 250, cy - 80, 500, 160, [[centre, 44, INK, SER]], { fill: GOLD, edge: '#FFF1B8', inner: false });
  nodes.forEach(([f, x, y, w, h, lines, op]) => card(ctx, s, f, x, y, w, h, lines, op || {}));
}
function dilemma(ctx, s, label, big, L, R, bottom) {
  stage(ctx, s); heading(ctx, s, label, big);
  card(ctx, s, 0.05, 72, 280, 860, 470, L, { edge: SKY });
  card(ctx, s, 0.35, 988, 280, 860, 470, R, { edge: '#F4A261' });
  const va = fa(s, 0.3); if (va > 0) { ctx.save(); ctx.globalAlpha *= va; ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(W / 2, 515, 46, 0, 7); ctx.fill(); ctx.restore(); text(ctx, 'VS', W / 2, 530, { font: F.head(40, 800), color: INK, align: 'center', alpha: va }); }
  if (bottom) card(ctx, s, 0.7, 72, 800, 1776, 190, bottom, { fill: GOLD, edge: '#FFF1B8', inner: false });
}
function trap(myth, truth, note) {
  return (ctx, s) => {
    stage(ctx, s, '#3A0E16');
    const a = fa(s, 0.0); rule(ctx, 70, a); spaced(ctx, '⚠  PRELIMS TRAP', W / 2, 118, 40, '#FF8A8F', a); rule(ctx, 150, a);
    card(ctx, s, 0.04, 120, 230, 1680, 230, [['✗  ' + myth, 50, '#FFD6D8']], { edge: RED, glow: 'rgba(229,72,77,0.5)' });
    const sp = span(s.t, T(s, 0.4) - 0.3, T(s, 0.4) + 0.1); if (sp > 0) { ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(170, 345); ctx.lineTo(170 + 1580 * sp, 345); ctx.stroke(); ctx.restore(); }
    card(ctx, s, 0.45, 120, 510, 1680, 300, [['✓  ' + truth, 52, INK]], { fill: GRN, edge: '#C9FFE6', inner: false, glow: 'rgba(61,220,151,0.45)' });
    if (note) text(ctx, note, W / 2, 900, { font: F.ui(38, 700), color: CREAM, align: 'center', maxW: 1700, alpha: fa(s, 0.7) });
  };
}
function mcq(m, answer) {
  return (ctx, s) => {
    stage(ctx, s, m.grp === 'aptg' ? '#0B3B3A' : null);
    const a = fa(s, 0.0); rule(ctx, 64, a);
    spaced(ctx, (answer ? 'ANSWER · ' : m.g1 ? 'GROUP-1 STYLE QUESTION · ' : 'PRACTICE QUESTION · ') + 'PART ' + m.n, W / 2, 106, 30, answer ? GRN : GOLD, a); rule(ctx, 132, a);
    const sh = text(ctx, m.stem, 96, 210, { font: F.head(48, 800), color: CREAM, maxW: 1728, lh: 58 });
    let y = 210 + sh + 10; const fs = m.items.length > 3 ? 38 : 42;
    m.items.forEach((t, i) => {
      const lab = m.kind === 'single' ? t : (i + 1) + '.  ' + t; ctx.save(); ctx.font = F.ui(fs, 700); const n = wrap(ctx, lab, 1560).length; ctx.restore();
      const h = 36 + n * (fs + 12), al = answer ? 1 : fa(s, 0.08 + i * 0.12), ok = m.ok[i];
      ctx.save(); ctx.globalAlpha *= al; rr(ctx, 96, y, 1728, h, 16); ctx.fillStyle = answer ? (ok ? 'rgba(61,220,151,0.18)' : 'rgba(229,72,77,0.16)') : 'rgba(12,24,54,0.9)'; ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = answer ? (ok ? GRN : RED) : 'rgba(233,196,106,0.7)'; ctx.stroke(); ctx.restore();
      text(ctx, lab, 130, y + 16 + fs, { font: F.ui(fs, 700), color: CREAM, maxW: 1560, lh: fs + 12, alpha: al });
      if (answer) text(ctx, ok ? '✓' : '✗', 1772, y + h / 2 + 22, { font: F.ui(60, 900), color: ok ? GRN : RED, align: 'center' });
      y += h + 16;
    });
    if (!answer) {
      if (m.opts) text(ctx, m.opts, 96, Math.max(y + 50, 930), { font: F.ui(40, 800), color: GOLD, maxW: 1560, alpha: fa(s, 0.45) });
      if (s.hold) { const p = span(s.t, s.hold.at, s.hold.at + s.hold.dur);
        if (p > 0 && p < 1) { ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.beginPath(); ctx.arc(1770, 960, 62, 0, 7); ctx.stroke(); ctx.strokeStyle = GOLD2; ctx.beginPath(); ctx.arc(1770, 960, 62, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * (1 - p)); ctx.stroke(); ctx.restore();
          text(ctx, String(Math.ceil(s.hold.dur * (1 - p))), 1770, 984, { font: F.head(62, 800), color: CREAM, align: 'center' }); } }
    } else {
      ctx.save(); ctx.font = F.ui(34, 700); const wl = wrap(ctx, m.why, 1660).length; ctx.restore();
      const bh = 110 + wl * 42, yy = Math.min(Math.max(y + 20, 850), 1040 - bh);
      card(ctx, s, 0.03, 96, yy, 1728, bh, [['Answer: ' + m.ans, 46, INK], [m.why, 34, '#2A2140']], { fill: GOLD, edge: '#FFF1B8', inner: false, left: true });
    }
  };
}
// a closing question in the reference style: a hand-drawn "?" and one line
function question(line, sub) {
  return (ctx, s) => { stage(ctx, s); qmark(ctx, s, 0.02, W / 2, 470, 1.6); text(ctx, line, W / 2, 860, { font: F.head(56, 800), color: CREAM, align: 'center', maxW: 1700, alpha: fa(s, 0.3) });
    if (sub) text(ctx, sub, W / 2, 950, { font: F.ui(36, 700), color: GOLD, align: 'center', alpha: fa(s, 0.5) }); };
}
function grid(ctx, s, label, big, items, cols, y0 = 290, h = 300) {         // items [f, lines, opts]
  stage(ctx, s); heading(ctx, s, label, big);
  const w = (W - 144 - (cols - 1) * 36) / cols;
  items.forEach(([f, lines, op], i) => card(ctx, s, f, 72 + (i % cols) * (w + 36), y0 + Math.floor(i / cols) * (h + 30), w, h, lines, op || {}));
}
const GOLDC = { fill: GOLD, edge: '#FFF1B8', inner: false };

// ---------- story drawings (generic, our own) ----------
function nightSky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#081028'); g.addColorStop(1, '#1D2B55'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { ctx.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * Math.abs(Math.sin(t + i))})`; ctx.fillRect((i * 271) % W, (i * 137) % (H * 0.6), 2, 2); }
  ctx.fillStyle = '#FFF4C8'; ctx.beginPath(); ctx.arc(1620, 170, 70, 0, 7); ctx.fill(); ctx.fillStyle = '#081028'; ctx.beginPath(); ctx.arc(1650, 150, 62, 0, 7); ctx.fill();
  ctx.fillStyle = '#16223F'; ctx.fillRect(0, H * 0.8, W, H * 0.2);
}
function bat(ctx, x, y, sc, t) {
  const f = Math.sin(t * 14) * 0.5; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.fillStyle = '#3A2A22'; ctx.strokeStyle = '#120C08'; ctx.lineWidth = 3;
  [-1, 1].forEach(d => { ctx.save(); ctx.scale(d, 1); ctx.rotate(-f); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(60, -50, 120, -20); ctx.quadraticCurveTo(100, 0, 110, 20); ctx.quadraticCurveTo(70, 5, 60, 25); ctx.quadraticCurveTo(35, 5, 0, 15); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); });
  ctx.fillStyle = '#5A3E2E'; ctx.beginPath(); ctx.ellipse(0, 5, 18, 28, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -22, 16, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFE08A'; ctx.beginPath(); ctx.arc(-6, -24, 3, 0, 7); ctx.arc(6, -24, 3, 0, 7); ctx.fill(); ctx.restore();
}
function pot(ctx, x, y, sc) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.fillStyle = '#B5653A'; ctx.strokeStyle = '#4A2512'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(0, 0, 46, 52, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillRect(-22, -62, 44, 16); ctx.strokeRect(-22, -62, 44, 16); ctx.restore();
}
function coil(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y); const g = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r); g.addColorStop(0, '#5E6B78'); g.addColorStop(0.35, '#D5DDE5'); g.addColorStop(1, '#8794A1');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#2C3440'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#1C222B'; ctx.beginPath(); ctx.arc(0, 0, r * 0.32, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(44,52,64,0.4)'; ctx.lineWidth = 2; for (let k = 0.45; k < 1; k += 0.1) { ctx.beginPath(); ctx.arc(0, 0, r * k, 0, 7); ctx.stroke(); } ctx.restore();
}
function brandStamp(ctx) { text(ctx, 'Illustration · our own drawing', W - 40, H - 30, { font: F.ui(22, 600), color: 'rgba(255,255,255,0.55)', align: 'right' }); }

// =============== PART 1 · NIPAH ===============
SCENES.S010 = title(1, 'Nipah reaches Telangana', 'nat', 'Jagtial · Karimnagar · state bulletin, 9 Dec 2026');
SCENES.S011 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'TELANGANA HEALTH BULLETIN · 9 DEC 2026', 'The first outbreak in the state');
  bignum(ctx, s, 0.0, '6', 'CONFIRMED CASES', 420, 560, 240); bignum(ctx, s, 0.06, '5', 'DEATHS', 960, 560, 240); bignum(ctx, s, 0.18, '~700', 'CONTACTS MONITORED', 1500, 560, 200);
  card(ctx, s, 0.45, 72, 740, 860, 210, [['SUSPECTED SOURCE', 26, GOLD], ['palm toddy contaminated by fruit bats', 38, CREAM]]);
  card(ctx, s, 0.72, 988, 740, 860, 210, [['CENTRAL JOINT TEAM', 26, GOLD], ['"the outbreak is under control"', 38, CREAM]]);
  source(ctx, 'Telangana Health Department bulletin, 9 Dec 2026; officials as reported');
};
SCENES.S012 = (ctx, s) => {                                     // the story chain: bat → pot → person → family
  const t = GT; nightSky(ctx, t); palm(ctx, 330, H * 0.82, 1.5, t);
  pot(ctx, 380, 600, 1.0);
  const kb = easeOut(span(s.t, T(s, 0.05), T(s, 0.2)));
  bat(ctx, lerp(1300, 470, kb), lerp(140, 560, kb) + Math.sin(t * 3) * 6, 0.9, t);
  if (kb >= 1) for (let i = 0; i < 3; i++) { const dy = ((t * 60 + i * 40) % 120); ctx.fillStyle = `rgba(160,220,255,${1 - dy / 120})`; ctx.beginPath(); ctx.arc(383, 650 + dy, 6, 0, 7); ctx.fill(); }
  const fx = 1450; if (s.t > T(s, 0.5)) { figure(ctx, fx, H * 0.86, { s: 0.95, t, shirt: '#E07A5F', lower: '#3D5A80' }); }
  if (s.t > T(s, 0.78)) { figure(ctx, fx + 190, H * 0.86, { s: 0.8, t, shirt: '#81B29A', lower: '#3D405B' }); figure(ctx, fx + 330, H * 0.86, { s: 0.85, t, shirt: '#F2CC8F', lower: '#5B5F97' }); }
  const nodes = [[0.12, 'FRUIT BAT = NATURAL HOST', 'does not fall sick'], [0.32, 'SALIVA · URINE ON SAP OR FRUIT', 'the virus waits in the food'], [0.52, 'PERSON EATS OR DRINKS IT', 'animal → human'], [0.76, 'CLOSE CONTACT', 'family caregivers · hospital staff']];
  nodes.forEach(([f, a, b], i) => card(ctx, s, f, 640, 120 + i * 190, 620, 160, [[a, 30, GOLD], [b, 30, CREAM]]));
  for (let i = 0; i < 3; i++) link(ctx, s, nodes[i + 1][0] - 0.03, 950, 280 + i * 190, 950, 310 + i * 190);
  chip(ctx, 'ZOONOTIC: JUMPS FROM ANIMALS TO PEOPLE', 72, 40, GOLD, INK, 30, fa(s, 0.02)); brandStamp(ctx);
};
SCENES.S013 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'THE HISTORY · UPSC LOVES THE "FIRST"', 'From a Malaysian village to Telangana');
  const P = [[0.02, '1999', 'MALAYSIA', 'Sungai Nipah village gives the name · pigs were the bridge'], [0.4, '2001', 'SILIGURI', 'first in India · West Bengal'], [0.55, '2007', 'NADIA', 'West Bengal'], [0.66, '2018 →', 'KERALA', 'several outbreaks'], [0.82, '2026', 'TELANGANA', 'first state outside these two']];
  const y = 560; rule(ctx, y, fa(s, 0.02, 1.2), 120, W - 120);
  P.forEach(([f, yr, pl, note], i) => { const x = 210 + i * 375, k = ap(s, f);
    if (k > 0) { ctx.save(); ctx.fillStyle = i === 4 ? GOLD2 : GOLD; ctx.beginPath(); ctx.arc(x, y, 16 * k, 0, 7); ctx.fill(); ctx.restore(); }
    card(ctx, s, f, x - 170, i % 2 ? 600 : 250, 340, 270, [[yr, 54, GOLD2, SER], [pl, 30, CREAM], [note, 24, 'rgba(246,235,211,0.85)']]); });
};
SCENES.S014 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'WHY DOCTORS WORRY', 'No vaccine · no specific medicine');
  bignum(ctx, s, 0.3, '40–75%', 'FATALITY RATE · WHO', 600, 560, 190);
  card(ctx, s, 0.05, 1180, 270, 668, 160, [['NO APPROVED VACCINE', 34, CREAM]]);
  card(ctx, s, 0.12, 1180, 450, 668, 160, [['Treatment: supportive care', 34, CREAM]]);
  card(ctx, s, 0.55, 1180, 630, 668, 160, [['WHO priority disease', 26, GOLD], ['for research', 32, CREAM]]);
  card(ctx, s, 0.75, 72, 800, 1776, 170, [['Samples confirmed at ICMR–National Institute of Virology, Pune', 38, INK], ['one of India\'s highest-containment laboratories', 28, '#2A2140']], GOLDC);
};
SCENES.S015 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'MAINS LENS · ONE HEALTH', 'People, animals and the environment are linked');
  const pts = [[W / 2, 330, 'PEOPLE', 0.1], [560, 800, 'ANIMALS', 0.2], [1360, 800, 'ENVIRONMENT', 0.3]];
  for (let i = 0; i < 3; i++) { const a = pts[i], b = pts[(i + 1) % 3]; link(ctx, s, 0.35 + i * 0.05, a[0], a[1], b[0], b[1], { head: false, w: 5 }); }
  pts.forEach(([x, y, l, f]) => card(ctx, s, f, x - 210, y - 70, 420, 140, [[l, 40, GOLD2, SER]]));
  card(ctx, s, 0.6, 610, 520, 700, 170, [['Forests shrink → bats come closer to farms and toddy palms', 32, CREAM]], { edge: GRN });
};
SCENES.S016 = (ctx, s) => {
  stage(ctx, s, '#0B3B3A'); heading(ctx, s, 'TELUGU STATES LENS', 'Toddy tapping is a livelihood: guard it, don\'t blame it');
  [['COVER THE POTS', 0.3], ['AVOID FRUIT BITTEN BY BATS', 0.45], ['REPORT FEVER WITH CONFUSION OR BREATHING TROUBLE EARLY', 0.62]].forEach(([l, f], i) =>
    card(ctx, s, f, 72 + i * 600, 340, 576, 420, [[String(i + 1), 80, TEAL, SER], [l, 38, CREAM]], { edge: TEAL, glow: 'rgba(43,179,163,0.45)' }));
};
SCENES.S017 = trap('The natural host of Nipah is the pig', 'The fruit bat (genus Pteropus) is the natural host', 'In Malaysia, pigs were only the bridge to humans');

// =============== PART 2 · INDIA–EU FTA ===============
SCENES.S020 = title(2, 'India–EU trade deal: free trade or green walls?', 'int', 'Council of the EU approved the signing · 9 Dec 2026');
SCENES.S021 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'WHERE THE DEAL STANDS', 'Signing is not the end');
  flow(ctx, s, [[0.03, [['JANUARY 2026', 26, GOLD], ['concluded at the India–EU summit', 34, CREAM]]], [0.2, [['9 DECEMBER', 26, GOLD], ['Council of the EU approves signing', 34, CREAM]]],
    [0.5, [['16 DECEMBER', 26, GOLD], ['signing in Brussels', 34, CREAM]], GOLDC.fill && { edge: GOLD2 }], [0.8, [['STILL NEEDED', 26, '#FF8A8F'], ['consent of the European Parliament', 34, CREAM]], { edge: RED }]], 380, 360, { gap: 50 });
};
SCENES.S022 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'WHO OPENS WHAT', 'One of India\'s largest trading partners');
  card(ctx, s, 0.15, 72, 290, 860, 560, [['INDIA OPENS', 30, GOLD], ['about 93%', 120, GOLD2, SER], ['of what it imports from the EU', 36, CREAM]]);
  card(ctx, s, 0.5, 988, 290, 860, 560, [['THE EU OPENS FOR', 30, GOLD], ['textiles', 50, CREAM, SER], ['leather', 50, CREAM, SER], ['gems', 50, CREAM, SER], ['engineering goods', 50, CREAM, SER]]);
};
SCENES.S023 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'THREE LOOK-ALIKE BODIES', 'Do not mix them up');
  [['COUNCIL OF THE EU', 'ministers of member states', 0.35], ['EUROPEAN COUNCIL', 'heads of government', 0.55], ['EUROPEAN PARLIAMENT', 'directly elected by the people', 0.75]].forEach(([a, b, f], i) =>
    card(ctx, s, f, 72 + i * 600, 330, 576, 420, [[a, 40, GOLD2, SER], [b, 36, CREAM]], i === 2 ? { edge: GRN } : {}));
  card(ctx, s, 0.05, 72, 800, 1776, 150, [['The deal still needs the European Parliament\'s consent to enter into force', 36, INK]], GOLDC);
};
SCENES.S024 = (ctx, s) => {                                      // story: a steel coil meets two checkpoints at Europe's border
  stage(ctx, s); const t = GT;
  chip(ctx, 'THE TWIST · CBAM', 72, 40, GOLD, INK, 32, fa(s, 0.0));
  const k = easeOut(span(s.t, T(s, 0.02), T(s, 0.3)));
  const cx = lerp(220, 760, k); coil(ctx, cx, 600, 120);
  text(ctx, 'INDIAN STEEL', cx, 780, { font: F.ui(28, 800), color: CREAM, align: 'center' });
  // the border gate: two booths
  const gx = 1000;
  card(ctx, s, 0.12, gx, 300, 380, 230, [['CHECK 1', 26, GOLD], ['Customs duty', 40, CREAM, SER], ['→ 0 under the FTA', 32, GRN]]);
  card(ctx, s, 0.3, gx + 440, 300, 380, 230, [['CHECK 2', 26, '#FF8A8F'], ['Carbon charge', 40, CREAM, SER], ['CBAM', 44, GOLD2, SER]], { edge: RED });
  const sec = ['IRON & STEEL', 'ALUMINIUM', 'CEMENT', 'FERTILISERS', 'HYDROGEN', 'ELECTRICITY'];
  sec.forEach((l, i) => chip(ctx, l, 1000 + (i % 3) * 290, 600 + Math.floor(i / 3) * 80, 'rgba(233,196,106,0.18)', CREAM, 26, fa(s, 0.55 + i * 0.05)));
  card(ctx, s, 0.82, 1000, 790, 820, 160, [['Carbon Border Adjustment Mechanism', 30, GOLD], ['a charge on the carbon emitted to make imports', 30, CREAM]]);
  brandStamp(ctx);
};
SCENES.S025 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'THE SECOND RULE · EUDR', 'The EU deforestation regulation');
  ['COFFEE', 'RUBBER', 'COCOA'].forEach((l, i) => card(ctx, s, 0.15 + i * 0.1, 72 + i * 600, 320, 576, 260, [[l, 60, GOLD2, SER]]));
  card(ctx, s, 0.5, 72, 640, 1776, 280, [['Proof needed:', 34, GOLD], ['not grown on land cleared after 2020', 56, CREAM, SER]]);
};
SCENES.S026 = (ctx, s) => dilemma(ctx, s, 'THE REAL QUESTION', 'Can free trade work when climate rules act like walls?',
  [['THE EU', 28, SKY], ['a climate measure at the border', 46, CREAM, SER]],
  [['INDIA\'S STATED ARGUMENT', 28, '#F4A261'], ['those who polluted first should not make developing countries pay at the border', 38, CREAM, SER]],
  [['Common but differentiated responsibilities (climate treaties)', 40, INK]]);
SCENES.S027 = trap('The free trade deal exempts Indian goods from CBAM', 'No exemption: an FTA removes customs duty, but CBAM is treated as a climate measure', 'EU position, as stated');

// =============== PART 3 · BBNJ ===============
SCENES.S030 = title(3, 'India to ratify the High Seas Treaty', 'int', 'BBNJ Agreement · Union Cabinet, 10 Dec 2026');
SCENES.S031 = (ctx, s) => {                                        // ocean cross-section from the beach
  stage(ctx, s, '#06223F'); heading(ctx, s, 'WHO OWNS THE SEA?', 'Start at the beach and move out');
  const y0 = 470, h = 300; ctx.save(); const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#2E7DB5'); g.addColorStop(1, '#0B2D52'); ctx.fillStyle = g; ctx.fillRect(220, y0, W - 292, h); ctx.restore();
  ctx.fillStyle = '#D9B77E'; ctx.fillRect(72, y0 - 10, 150, h + 10); text(ctx, 'COAST', 147, y0 + h + 50, { font: F.ui(28, 800), color: CREAM, align: 'center' });
  const Z = [[0.08, 220, 380, '12 nm', 'TERRITORIAL SEA'], [0.3, 380, 900, '200 nm', 'EXCLUSIVE ECONOMIC ZONE'], [0.62, 900, W - 72, 'BEYOND', 'HIGH SEAS · NO COUNTRY']];
  Z.forEach(([f, a, b, l1, l2], i) => { const k = fa(s, f, 0.7); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = ['rgba(245,211,0,0.30)', 'rgba(124,196,240,0.25)', 'rgba(61,220,151,0.18)'][i]; ctx.fillRect(a, y0, (b - a) * k, h);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(b, y0 - 30); ctx.lineTo(b, y0 + h + 10); ctx.stroke(); ctx.restore();
    text(ctx, l1, (a + b) / 2, y0 + 120, { font: F.head(i === 0 ? 44 : 60, 800), color: CREAM, align: 'center', alpha: k });
    text(ctx, l2, (a + b) / 2, y0 + 180, { font: F.ui(i === 0 ? 22 : 30, 800), color: GOLD, align: 'center', alpha: k, maxW: b - a - 20, lh: 30 }); });
  card(ctx, s, 0.82, 1100, 830, 748, 150, [['about two-thirds of the ocean', 40, INK, SER]], GOLDC);
  card(ctx, s, 0.4, 220, 830, 700, 150, [['EEZ: India controls fishing and resources', 30, CREAM]]);
};
SCENES.S032 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'THE FOUR PILLARS', 'What the treaty does on the high seas');
  mind(ctx, s, 'BBNJ Agreement', [[0.1, 72, 290, 640, 200, [['MARINE GENETIC RESOURCES', 28, GOLD], ['share the benefits · new medicines', 32, CREAM]]],
    [0.35, 1208, 290, 640, 200, [['AREA-BASED TOOLS', 28, GOLD], ['marine protected areas', 34, CREAM]]],
    [0.55, 72, 760, 640, 200, [['IMPACT ASSESSMENT', 28, GOLD], ['for activities on the high seas', 32, CREAM]]],
    [0.72, 1208, 760, 640, 200, [['CAPACITY + TECHNOLOGY', 28, GOLD], ['transfer to developing countries', 32, CREAM]]]], W / 2, 620);
};
SCENES.S033 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'THE TIMELINE · VERY TESTABLE', 'Nodal ministry in India: Ministry of Earth Sciences');
  flow(ctx, s, [[0.05, [['JUNE 2023', 30, GOLD], ['adopted at the UN', 34, CREAM]]], [0.2, [['SEPT 2024', 30, GOLD], ['India signs', 34, CREAM]]],
    [0.38, [['17 JAN 2026', 30, GOLD], ['in force after 60 ratifications', 32, CREAM]]], [0.6, [['JAN 2027', 30, GOLD], ['first conference of the parties', 32, CREAM]]]], 330, 330, { gap: 50 });
  card(ctx, s, 0.8, 72, 740, 1776, 200, [['NODAL MINISTRY', 28, '#2A2140'], ['Ministry of Earth Sciences', 56, INK, SER]], GOLDC);
};
SCENES.S034 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'THE UNCLOS FAMILY', 'BBNJ is the third implementing agreement');
  card(ctx, s, 0.05, 610, 270, 700, 170, [['UNCLOS · 1982', 50, INK, SER], ['UN Convention on the Law of the Sea', 28, '#2A2140']], GOLDC);
  [[0.4, '1994', 'deep seabed mining'], [0.6, '1995', 'fish stocks'], [0.15, 'BBNJ', 'high seas biodiversity']].forEach(([f, a, b], i) => {
    const x = 72 + i * 600; link(ctx, s, f - 0.03, W / 2, 440, x + 288, 600, { head: true });
    card(ctx, s, f, x, 600, 576, 300, [[['1st', '2nd', '3rd'][i] + ' AGREEMENT', 28, GOLD], [a, 70, i === 2 ? GOLD2 : CREAM, SER], [b, 34, CREAM]], i === 2 ? { edge: GOLD2 } : {}); });
};
SCENES.S037 = trap('The BBNJ treaty applies inside India\'s Exclusive Economic Zone', 'It covers only areas beyond national jurisdiction: the high seas and the deep seabed');

// =============== PART 4 · UPDATES ===============
SCENES.S040 = title(4, 'Updates on our stories', 'upd', 'Three stories we decoded earlier have moved');
SCENES.S041 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'UPDATE 1 · GANGA WATER TREATY', 'Expires 12 December 2026, after 30 years');
  card(ctx, s, 0.05, 72, 280, 1776, 140, [['As of this week: no date fixed for talks', 42, CREAM, SER]]);
  card(ctx, s, 0.25, 72, 460, 860, 300, [['INDIA · MEA', 28, '#F4A261'], ['river issues go to the Joint Rivers Commission', 38, CREAM]], { edge: '#F4A261' });
  card(ctx, s, 0.45, 988, 460, 860, 300, [['BANGLADESH', 28, GRN], ['wants a new agreement with a guarantee clause', 38, CREAM]], { edge: GRN });
  card(ctx, s, 0.7, 72, 800, 1776, 170, [['The water doesn\'t stop: what ends is the agreed formula for the dry-season flow at Farakka', 34, INK]], GOLDC);
};
SCENES.S042 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'UPDATE 2 · RATIFYING THE DELIMITATION AMENDMENT', 'Needs 14 of the 28 states, then the President\'s assent');
  const st = [['Andhra Pradesh', 0.2], ['Assam', 0.25], ['Bihar', 0.3], ['Madhya Pradesh', 0.35], ['Manipur', 0.4], ['Mizoram', 0.6], ['Meghalaya', 0.65], ['Arunachal Pradesh', 0.7]];
  st.forEach(([n, f], i) => card(ctx, s, f, 72 + (i % 4) * 450, 290 + Math.floor(i / 4) * 190, 420, 160, [[i < 5 ? '7 DEC' : '9 DEC', 24, GOLD], [n, 34, CREAM, SER]], n === 'Andhra Pradesh' ? { edge: TEAL } : {}));
  const k = fa(s, 0.8, 0.8); ctx.save(); rr(ctx, 72, 720, 1776, 60, 30); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fill();
  rr(ctx, 72, 720, 1776 * (8 / 14) * k, 60, 30); ctx.fillStyle = GOLD; ctx.fill(); ctx.restore();
  text(ctx, '8 of the 14 needed (as of 9 Dec)', 960, 860, { font: F.head(52, 800), color: CREAM, align: 'center', alpha: k });
  text(ctx, 'Proviso to Article 368(2)', 960, 930, { font: F.ui(32, 700), color: GOLD, align: 'center', alpha: k });
};
SCENES.S043 = (ctx, s) => {
  stage(ctx, s, '#2A1A3A'); heading(ctx, s, 'UPDATE 3 · A CORRECTION', 'Election Commissioners\' law, Constitution Bench');
  card(ctx, s, 0.08, 72, 290, 860, 430, [['WE SAID ON MONDAY', 28, '#FF8A8F'], ['the case was heard on 8 December', 42, CREAM, SER]], { edge: RED });
  const sp = span(s.t, T(s, 0.3), T(s, 0.36)); if (sp > 0) { ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(130, 520); ctx.lineTo(130 + 740 * sp, 520); ctx.stroke(); ctx.restore(); }
  card(ctx, s, 0.35, 988, 290, 860, 430, [['WHAT HAPPENED', 28, GRN], ['not heard on merits · recall applications closed', 34, CREAM], ['full hearing: 19–21 January 2027', 44, GOLD2, SER]], { edge: GRN });
};

// =============== PART 5 · AGRICULTURE CENSUS ===============
SCENES.S050 = title(5, 'India\'s farms are getting smaller', 'nat', '11th Agricultural Census · 2021–22 · provisional');
SCENES.S051 = (ctx, s) => {                                        // story: one field splits into smaller and smaller plots
  stage(ctx, s); const t = GT;
  const x0 = 110, y0 = 300, w = 820, h = 560, parts = s.t < T(s, 0.3) ? 1 : s.t < T(s, 0.55) ? 3 : 7;
  for (let i = 0; i < parts; i++) { const pw = w / parts; ctx.fillStyle = ['#6BAA4B', '#7FBF5A', '#5E9C43', '#89C66A', '#6BAA4B', '#7FBF5A', '#5E9C43'][i];
    ctx.fillRect(x0 + i * pw + 3, y0, pw - 6, h); ctx.strokeStyle = '#3D2B1F'; ctx.lineWidth = 4; ctx.strokeRect(x0 + i * pw + 3, y0, pw - 6, h);
    ctx.strokeStyle = 'rgba(40,70,25,0.5)'; ctx.lineWidth = 2; for (let r = 30; r < h; r += 40) { ctx.beginPath(); ctx.moveTo(x0 + i * pw + 10, y0 + r); ctx.lineTo(x0 + (i + 1) * pw - 10, y0 + r); ctx.stroke(); } }
  figure(ctx, x0 + w / 2, y0 + h + 120, { s: 0.6, t, shirt: '#F4F1DE', lower: '#E07A5F', lungi: true });
  text(ctx, ['ONE FAMILY FIELD', 'DIVIDED AMONG CHILDREN', 'GENERATION AFTER GENERATION'][parts === 1 ? 0 : parts === 3 ? 1 : 2], x0 + w / 2, 250, { font: F.ui(32, 800), color: GOLD, align: 'center' });
  card(ctx, s, 0.05, 1000, 260, 848, 180, [['OPERATIONAL HOLDINGS', 26, GOLD], ['about 16.8 crore · up ~15% from 2015–16', 36, CREAM, SER]]);
  card(ctx, s, 0.35, 1000, 470, 848, 260, [['AVERAGE HOLDING', 26, GOLD], ['1.08 ha → 0.96 ha', 64, GOLD2, SER], ['below 1 hectare for the first time', 30, CREAM]], { edge: GOLD2 });
  card(ctx, s, 0.72, 1000, 760, 848, 180, [['MARGINAL (< 1 ha)', 26, GOLD], ['about 72% of all holdings', 44, CREAM, SER]]);
  brandStamp(ctx);
};
SCENES.S052 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'THE GOOD NEWS', 'Provisional figures, 2021–22');
  [['WOMEN-OPERATED HOLDINGS', '~14% → 19.5%', 0.05], ['IRRIGATED SHARE OF AREA', 'about 63%', 0.4], ['CROPPING INTENSITY', '137% → 146%', 0.6]].forEach(([a, b, f], i) =>
    card(ctx, s, f, 72 + i * 600, 320, 576, 360, [[a, 28, GOLD], [b, 64, GOLD2, SER]]));
  card(ctx, s, 0.75, 72, 740, 1776, 200, [['Cropping intensity = times the same land is cropped in a year', 38, INK]], GOLDC);
};
SCENES.S053 = (ctx, s) => dilemma(ctx, s, 'THE STATIC BASE', 'Two censuses, two different departments',
  [['AGRICULTURAL CENSUS', 28, SKY], ['every 5 years · Ministry of Agriculture and Farmers Welfare', 38, CREAM, SER], ['follows the FAO World Programme', 30, GOLD]],
  [['LIVESTOCK CENSUS', 28, '#F4A261'], ['Department of Animal Husbandry and Dairying', 40, CREAM, SER]], null);
SCENES.S054 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'MAINS LENS', 'Small farms need to act big');
  for (let i = 0; i < 6; i++) { const x = 180 + i * 140; figure(ctx, x, 760, { s: 0.42, t: GT + i, shirt: ['#E07A5F', '#81B29A', '#F2CC8F', '#3D5A80', '#E07A5F', '#81B29A'][i], lower: '#3D405B' });
    link(ctx, s, 0.45, x, 600, 1140, 520, { head: false, col: 'rgba(233,196,106,0.7)', w: 3 }); }
  card(ctx, s, 0.2, 72, 280, 900, 170, [['Smaller farms → less room for machines and credit', 34, CREAM]]);
  card(ctx, s, 0.5, 1140, 400, 708, 260, [['FARMER PRODUCER ORGANISATION', 28, GOLD], ['buy and sell together', 46, GOLD2, SER]], { edge: GOLD2 });
};
SCENES.S057 = trap('Cropping intensity is the share of land that is irrigated', 'Cropping intensity = gross cropped area ÷ net sown area × 100');

// =============== PART 6 · CABINET ===============
SCENES.S060 = title(6, 'Cabinet decisions of the week', 'nat', 'Union Cabinet · 9 and 10 December 2026');
SCENES.S061 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'DECISION 1 · SAGARMALA 2.0', 'Ministry of Ports, Shipping and Waterways · first Sagarmala in 2015');
  bignum(ctx, s, 0.02, '₹8,873 cr', 'OVER 10 YEARS', 520, 520, 150);
  card(ctx, s, 0.2, 1040, 280, 808, 140, [['port-led industrial zones', 36, CREAM]]);
  card(ctx, s, 0.3, 1040, 440, 808, 140, [['island projects', 36, CREAM]]);
  card(ctx, s, 0.4, 1040, 600, 808, 140, [['rail and road links to ports', 36, CREAM]]);
  card(ctx, s, 0.6, 72, 780, 1776, 180, [['Maritime research institute at LOTHAL, Gujarat', 44, INK, SER], ['the Harappan dockyard', 30, '#2A2140']], GOLDC);
};
SCENES.S062 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'DECISION 2 · HERITAGE PUBLIC–PRIVATE PARTNERSHIPS', 'Private firms run visitor facilities; conservation stays with the government');
  bignum(ctx, s, 0.3, '144 → 500', 'TICKETED MONUMENTS', 960, 520, 170);
  card(ctx, s, 0.55, 72, 720, 860, 230, [['ARCHAEOLOGICAL SURVEY OF INDIA', 26, GOLD], ['Ministry of Culture', 44, CREAM, SER]]);
  card(ctx, s, 0.7, 988, 720, 860, 230, [['PROTECTED UNDER', 26, GOLD], ['AMASR Act, 1958', 44, CREAM, SER]]);
};
SCENES.S063 = (ctx, s) => grid(ctx, s, 'DECISION 3 · PM-DevINE 2.0', 'For the North East', [
  [0.08, [['merges', 28, GOLD], ['3 schemes', 52, CREAM, SER]]], [0.3, [['period', 28, GOLD], ['2026–27 to 2030–31', 44, CREAM, SER]]],
  [0.5, [['funding', 28, GOLD], ['100% by the Centre', 44, CREAM, SER]]], [0.7, [['nodal ministry', 28, GOLD], ['Development of North Eastern Region', 34, CREAM, SER]]]], 2, 300, 300);
SCENES.S064 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'DECISION 4 · COPRA MSP, 2027 SEASON', 'per quintal');
  card(ctx, s, 0.08, 72, 290, 860, 330, [['MILLING COPRA', 30, GOLD], ['₹12,428', 96, GOLD2, SER]]);
  card(ctx, s, 0.2, 988, 290, 860, 330, [['BALL COPRA', 30, GOLD], ['₹12,917', 96, GOLD2, SER]]);
  flow(ctx, s, [[0.55, [['CACP', 48, CREAM, SER], ['recommends', 30, GOLD]]], [0.7, [['CCEA', 48, CREAM, SER], ['approves', 30, GOLD]]]], 680, 260, { gap: 120 });
};
SCENES.S067 = trap('Lothal, the site of the new maritime institute, is in Rajasthan', 'Lothal is in Gujarat: the Harappan dockyard town');

// =============== PART 7 · EWS ===============
SCENES.S070 = title(7, 'The Supreme Court on the EWS quota', 'nat', 'Whose seats does the 10% come from?');
SCENES.S071 = (ctx, s) => {                                       // story: 100 seats; 10 lift out of the open half only
  stage(ctx, s); heading(ctx, s, '100 SEATS', 'The 10% comes only from the open category');
  const cols = 20, sz = 56, x0 = 400, y0 = 300;
  for (let i = 0; i < 100; i++) { const c = i % cols, r = Math.floor(i / cols), x = x0 + c * sz, y = y0 + r * sz, open = c >= 10;
    const isE = open && r < 1, lift = isE ? easeOut(span(s.t, T(s, 0.3), T(s, 0.45))) : 0, a = fa(s, 0.02 + i * 0.002);
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = isE && lift > 0 ? GOLD2 : open ? '#7CC4F0' : '#C4B5FD'; ctx.beginPath(); ctx.arc(x + sz / 2, y + sz / 2 - lift * 0, 20, 0, 7); ctx.fill(); ctx.restore(); }
  text(ctx, 'RESERVED: SC · ST · OBC', x0 + 280, y0 + 330, { font: F.ui(30, 800), color: '#C4B5FD', align: 'center', alpha: fa(s, 0.1) });
  text(ctx, 'OPEN CATEGORY · 50%', x0 + 840, y0 + 330, { font: F.ui(30, 800), color: SKY, align: 'center', alpha: fa(s, 0.12) });
  card(ctx, s, 0.32, 1520, 270, 330, 140, [['EWS 10%', 44, INK, SER], ['from the open pool', 24, '#2A2140']], GOLDC);
  link(ctx, s, 0.5, 680, 420, 1520, 360, { col: RED, head: false }); cross(ctx, s, 0.55, 1100, 390);
  card(ctx, s, 0.55, 72, 730, 1776, 120, [['SC, ST and OBC candidates cannot claim EWS seats', 38, CREAM]], { edge: RED });
  card(ctx, s, 0.82, 72, 880, 1776, 110, [['Patna High Court judgment set aside · matter sent back', 32, INK]], GOLDC);
};
SCENES.S072 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'THE STATIC BASE', '103rd Constitution Amendment, 2019');
  card(ctx, s, 0.05, 72, 290, 860, 200, [['ARTICLE 15(6)', 52, GOLD2, SER], ['education', 32, CREAM]]);
  card(ctx, s, 0.12, 988, 290, 860, 200, [['ARTICLE 16(6)', 52, GOLD2, SER], ['public employment', 32, CREAM]]);
  bignum(ctx, s, 0.6, '3 : 2', 'JANHIT ABHIYAN · NOVEMBER 2022 · 5-JUDGE BENCH', W / 2, 800, 210);
};
SCENES.S077 = trap('SC, ST and OBC candidates can also claim EWS seats', 'EWS is for those not already covered by SC, ST or OBC reservation', 'Applies to education and initial appointments in public employment');

// =============== PART 8 · ENVIRONMENT DESK ===============
SCENES.S080 = title(8, 'Environment desk', 'env', 'Coral · ozone · cyclone · water · Aravallis');
SCENES.S081 = (ctx, s) => {                                        // a new coral: underwater drawing + facts
  const t = GT, g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0E5A86'); g.addColorStop(1, '#04213D'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.beginPath(); ctx.moveTo(150 + i * 200 + Math.sin(t * 0.4 + i) * 40, 0); ctx.lineTo(210 + i * 200, 0); ctx.lineTo(120 + i * 200, H); ctx.lineTo(60 + i * 200, H); ctx.fill(); }
  ctx.fillStyle = '#C9B38A'; ctx.beginPath(); ctx.ellipse(470, 1050, 560, 120, 0, 0, 7); ctx.fill();
  const k = easeOut(span(s.t, T(s, 0.05), T(s, 0.4)));
  ctx.save(); ctx.translate(470, 930); ctx.scale(k, k);
  ctx.fillStyle = '#C8553D'; ctx.strokeStyle = '#6B2A1C'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 300, 210, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let r = 0; r < 5; r++) for (let c = -6; c <= 6; c++) {
    const x = c * 44 + (r % 2) * 22, y = -30 - r * 38; if ((x * x) / (290 * 290) + (y * y) / (200 * 200) > 0.86) continue;
    const pr = 17 + 2 * Math.sin(t * 2 + r + c); ctx.fillStyle = (r + c) % 2 ? '#F4A261' : '#E9C46A'; ctx.beginPath(); ctx.arc(x, y, pr, 0, 7); ctx.fill(); ctx.strokeStyle = '#8A3B22'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = '#8A3B22'; ctx.lineWidth = 2; for (let j = 0; j < 6; j++) { const an = j * Math.PI / 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * pr * 0.8, y + Math.sin(an) * pr * 0.8); ctx.stroke(); }
  }
  ctx.restore();
  if (k > 0.9) text(ctx, 'a stony coral (illustration)', 470, 1010, { font: F.ui(24, 700), color: CREAM, align: 'center' });
  for (let i = 0; i < 12; i++) { const by = H - ((t * 50 + i * 90) % H); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(300 + (i * 53) % 400, by, 5 + (i % 3) * 3, 0, 7); ctx.stroke(); }
  chip(ctx, 'NEW STONY CORAL · ZOOLOGICAL SURVEY OF INDIA', 72, 40, GOLD, INK, 30, fa(s, 0.0));
  card(ctx, s, 0.08, 1000, 180, 848, 190, [['Blastomussa angularis', 56, GOLD2, SER]], { edge: GOLD2 });
  card(ctx, s, 0.3, 1000, 400, 848, 160, [['about 35 m deep · off Bangaram Island, Lakshadweep', 32, CREAM]]);
  card(ctx, s, 0.55, 1000, 590, 848, 150, [['first record of this genus in Lakshadweep', 32, CREAM]]);
  card(ctx, s, 0.78, 1000, 770, 848, 170, [['ZSI works under the', 28, '#2A2140'], ['Environment Ministry (MoEFCC)', 38, INK]], GOLDC);
  brandStamp(ctx);
};
SCENES.S082 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'OZONE: TWO FACES', 'A 2026 assessment: about 70% of India\'s land above 110 µg/m³ (peak season)');
  card(ctx, s, 0.15, 72, 290, 860, 300, [['HIGH UP · STRATOSPHERE', 28, SKY], ['protects us', 56, CREAM, SER]], { edge: SKY });
  card(ctx, s, 0.3, 988, 290, 860, 300, [['NEAR THE GROUND', 28, '#FF8A8F'], ['a pollutant', 56, CREAM, SER]], { edge: RED });
  flow(ctx, s, [[0.5, [['NITROGEN OXIDES', 34, CREAM, SER]]], [0.58, [['VOLATILE ORGANIC COMPOUNDS', 30, CREAM, SER]]], [0.68, [['+ SUNLIGHT', 34, GOLD2, SER]]], [0.78, [['OZONE', 44, INK, SER], ['peaks on hot, sunny afternoons', 24, '#2A2140']], GOLDC]], 650, 230, { gap: 60 });
};
SCENES.S083 = (ctx, s) => {
  stage(ctx, s, '#0B2240'); heading(ctx, s, 'CYCLONE KAANI', 'Formed over the equatorial Indian Ocean');
  const t = GT, cx = 520, cy = 600, k = fa(s, 0.05, 1);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-t * 0.8); ctx.globalAlpha *= k;
  for (let a = 0; a < 3; a++) { ctx.rotate(Math.PI * 2 / 3); ctx.strokeStyle = 'rgba(230,240,255,0.8)'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); for (let r = 20; r < 230; r += 6) { const an = r / 60; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.stroke(); }
  ctx.fillStyle = '#0B2240'; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); ctx.fill(); ctx.restore();
  link(ctx, s, 0.3, 780, 640, 1100, 760, { label: 'towards the Maldives', ly: -24 });
  card(ctx, s, 0.5, 1150, 290, 698, 280, [['IMD WARNED FISHERMEN OFF', 26, GOLD], ['Kerala · Lakshadweep · south Tamil Nadu', 38, CREAM, SER]]);
  card(ctx, s, 0.8, 1150, 620, 698, 200, [['no heavy rain expected over India', 34, INK]], GOLDC);
};
SCENES.S084 = (ctx, s) => grid(ctx, s, 'UN WATER CONFERENCE · ABU DHABI', '8–10 December 2026 · to speed up SDG 6', [
  [0.1, [['co-hosts', 28, GOLD], ['UAE + Senegal', 52, CREAM, SER]]], [0.3, [['goal', 28, GOLD], ['SDG 6 · clean water and sanitation', 38, CREAM, SER]]],
  [0.55, [['India\'s delegation led by', 28, GOLD], ['Jal Shakti Minister C R Patil', 38, CREAM, SER]]], [0.78, [['previous conference', 28, GOLD], ['New York, 2023', 50, CREAM, SER]]]], 2, 300, 300);
SCENES.S085 = (ctx, s) => dilemma(ctx, s, 'THE ARAVALLIS · SUPREME COURT, 8 DEC', 'Same hills, two different answers',
  [['URANIUM CORPORATION OF INDIA', 28, GRN], ['may move ahead with its environmental study', 40, CREAM, SER], ['"national interest"', 32, GOLD]],
  [['PRIVATE MINERS', 28, '#FF8A8F'], ['the same relief refused', 44, CREAM, SER]], null);
SCENES.S087 = trap('Ground-level ozone is a primary pollutant emitted by vehicles', 'It is a secondary pollutant: formed in the air from NOx and VOCs in sunlight');

// =============== PART 9 · INDIA AND THE WORLD ===============
SCENES.S090 = title(9, 'India and the world', 'int', 'A four-nation tour · an energy partnership · the Nobel Peace Prize');
SCENES.S091 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'THE PRIME MINISTER\'S 4-NATION TOUR', 'Began 10 December 2026');
  flow(ctx, s, [[0.05, [['CZECH REPUBLIC', 34, GOLD2, SER], ['first visit by an Indian PM', 28, CREAM]]], [0.15, [['CANADA', 40, CREAM, SER]]],
    [0.4, [['UNITED STATES', 36, CREAM, SER], ['21st G20 summit · Miami · 14–15 Dec', 28, GOLD]]], [0.75, [['BELGIUM', 40, CREAM, SER], ['India–EU deal signing', 28, GOLD]]]], 360, 360, { gap: 50 });
};
SCENES.S092 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'INDIA–US ENERGY SECURITY PARTNERSHIP', 'Launched 10 December 2026');
  mind(ctx, s, 'Energy security', [[0.15, 72, 290, 600, 180, [['crude oil and gas trade', 34, CREAM]]], [0.25, 1248, 290, 600, 180, [['power grids and storage', 34, CREAM]]],
    [0.35, 72, 790, 600, 180, [['civil nuclear energy', 34, CREAM]]], [0.45, 1248, 790, 600, 180, [['NEW PILLAR', 26, GOLD], ['critical minerals', 40, GOLD2, SER]], { edge: GOLD2 }]], W / 2, 630);
  card(ctx, s, 0.75, 560, 470, 800, 90, [['US = India\'s largest LNG and LPG supplier (ambassador)', 26, CREAM]], { inner: false });
};
SCENES.S093 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, 'NOBEL PEACE PRIZE 2026', 'Presented on 10 December');
  card(ctx, s, 0.08, 72, 290, 1776, 250, [['Navi Pillay · South Africa', 64, GOLD2, SER], ['former UN High Commissioner for Human Rights · former ICC judge', 32, CREAM]], { edge: GOLD2 });
  card(ctx, s, 0.6, 72, 600, 860, 330, [['PEACE PRIZE', 30, GOLD], ['Oslo, Norway', 64, CREAM, SER]]);
  card(ctx, s, 0.7, 988, 600, 860, 330, [['ALL OTHER PRIZES', 30, GOLD], ['Stockholm, Sweden', 60, CREAM, SER]]);
};

// =============== PART 10 · AP–TG DESK ===============
SCENES.S100 = title(10, 'AP–TG Desk', 'aptg', 'Water · defence · investment · sport · drought');
const TG = (ctx, s) => stage(ctx, s, '#0B3B3A');
SCENES.S101 = (ctx, s) => {
  TG(ctx, s); heading(ctx, s, 'AP–TG DESK · 1 · KRISHNA WATER', 'Krishna River Management Board · 7 December');
  bignum(ctx, s, 0.05, '4.4 TMC', 'EACH TO TELANGANA AND ANDHRA PRADESH', W / 2, 500, 190);
  card(ctx, s, 0.3, 72, 620, 860, 200, [['from Nagarjuna Sagar', 40, CREAM, SER], ['for drinking needs until February', 30, GOLD]], { edge: TEAL });
  card(ctx, s, 0.6, 988, 620, 860, 200, [['KRMB and GRMB created under the', 28, '#0B3B3A'], ['AP Reorganisation Act, 2014', 40, INK, SER]], GOLDC);
};
SCENES.S102 = (ctx, s) => grid(ctx, s, 'AP–TG DESK · 2 · DRDO IN HYDERABAD', 'Opened by the Defence Minister', [
  [0.05, [['SRIJAN', 60, GOLD2, SER], ['Missile Technology Start-up Village', 32, CREAM]], { edge: TEAL }], [0.3, [['at the', 28, GOLD], ['Dr APJ Abdul Kalam Missile Complex', 36, CREAM, SER]], { edge: TEAL }],
  [0.5, [['19 start-ups', 60, GOLD2, SER], ['given missile technology projects', 30, CREAM]], { edge: TEAL }], [0.7, [['high-dynamic-pressure wind tunnel', 36, CREAM, SER], ['tests missile control surfaces', 28, GOLD]], { edge: TEAL }]], 2, 300, 300);
SCENES.S103 = (ctx, s) => {
  TG(ctx, s); heading(ctx, s, 'AP–TG DESK · 3 · INVEST TELANGANA GLOBAL SUMMIT', 'Bharat Future City · 7–9 December');
  bignum(ctx, s, 0.35, '₹9.7 lakh cr', 'INVESTMENT COMMITMENTS', W / 2, 600, 170);
  card(ctx, s, 0.7, 560, 760, 800, 130, [['the state government\'s claim', 38, INK]], GOLDC);
};
SCENES.S104 = (ctx, s) => grid(ctx, s, 'AP–TG DESK · 4 · KHELO INDIA YOUTH GAMES', 'The 8th edition, in Telangana', [
  [0.08, [['began', 28, GOLD], ['11 December', 52, CREAM, SER]], { edge: TEAL }], [0.3, [['venues', 28, GOLD], ['6 cities incl. Hyderabad, Karimnagar', 36, CREAM, SER]], { edge: TEAL }],
  [0.7, [['mascot', 28, GOLD], ['Neelamani', 60, GOLD2, SER]], { edge: TEAL }]], 3, 330, 380);
SCENES.S105 = (ctx, s) => {
  TG(ctx, s); heading(ctx, s, 'AP–TG DESK · 5 · DROUGHT IN TELANGANA', 'State declaration');
  bignum(ctx, s, 0.05, '365', 'MANDALS DROUGHT-HIT', 560, 560, 220); bignum(ctx, s, 0.15, '111', 'SEVERE', 1360, 560, 220);
  card(ctx, s, 0.45, 72, 730, 860, 210, [['central team: drought found severe', 34, CREAM], ['(reported)', 26, GOLD]], { edge: TEAL });
  card(ctx, s, 0.7, 988, 730, 860, 210, [['State seeks help from the', 28, '#0B3B3A'], ['National Disaster Response Fund', 38, INK, SER]], GOLDC);
};
SCENES.S106 = (ctx, s) => { TG(ctx, s); heading(ctx, s, 'REMEMBER PART 4', null);
  card(ctx, s, 0.05, 160, 360, 1600, 360, [['Andhra Pradesh', 80, GOLD2, SER], ['among the first five states to ratify the delimitation amendment · 7 December', 40, CREAM]], { edge: TEAL }); };

// =============== PART 11 · DAYS ===============
SCENES.S110 = title(11, 'Days of the week', 'misc', 'Three days with testable facts');
SCENES.S111 = (ctx, s) => {
  stage(ctx, s); heading(ctx, s, '10 DECEMBER · HUMAN RIGHTS DAY', 'Universal Declaration of Human Rights');
  bignum(ctx, s, 0.08, '1948', 'UN GENERAL ASSEMBLY · PARIS', 560, 560, 220);
  card(ctx, s, 0.45, 1100, 290, 748, 300, [['NATIONAL HUMAN RIGHTS COMMISSION', 26, GOLD], ['Protection of Human Rights Act, 1993', 40, CREAM, SER]]);
  card(ctx, s, 0.75, 1100, 630, 748, 260, [['chief guest this year', 26, GOLD], ['Vice President C P Radhakrishnan', 38, CREAM, SER]]);
};
SCENES.S112 = (ctx, s) => grid(ctx, s, '11 DECEMBER · INTERNATIONAL MOUNTAIN DAY', 'Coordinated by the FAO', [
  [0.1, [['theme', 28, GOLD], ['mountain pastoralists', 50, CREAM, SER]]], [0.5, [['2026 is the', 28, GOLD], ['International Year of Rangelands and Pastoralists', 40, CREAM, SER]]]], 2, 320, 420);
SCENES.S113 = (ctx, s) => grid(ctx, s, '7 DECEMBER · SWASTHYA SANGAM', 'National digital register for allied and healthcare professionals', [
  [0.1, [['professions', 28, GOLD], ['57', 110, GOLD2, SER]]], [0.4, [['such as', 28, GOLD], ['physiotherapists · lab technicians · optometrists', 34, CREAM, SER]]],
  [0.7, [['under the', 28, GOLD], ['NCAHP Act, 2021', 46, CREAM, SER]]]], 3, 320, 420);

// =============== PART 12 · TRAP VAULT + CLOSE ===============
SCENES.S120 = title(12, 'Trap Vault', 'vault', 'Say each answer aloud before I do');
function vault(n, from, q, a) {
  return (ctx, s) => {
    stage(ctx, s, '#3A0E16'); const al = fa(s, 0.0); rule(ctx, 70, al); spaced(ctx, 'TRAP VAULT · ' + n + ' OF 5 · ' + from, W / 2, 118, 32, '#FF8A8F', al); rule(ctx, 150, al);
    card(ctx, s, 0.03, 120, 240, 1680, 320, [[q, 52, CREAM, SER]], { edge: RED });
    card(ctx, s, 0.55, 120, 620, 1680, 300, [[a, 50, INK, SER]], { fill: GRN, edge: '#C9FFE6', inner: false });
  };
}
SCENES.S121 = vault(1, 'THIS WEEK', 'What is the natural host of the Nipah virus?', 'The fruit bat, not the pig');
SCENES.S122 = vault(2, 'THIS WEEK', 'Does the BBNJ treaty apply inside India\'s Exclusive Economic Zone?', 'No: only beyond national jurisdiction');
SCENES.S123 = vault(3, 'LAST WEEK', 'In which state is the Farakka Barrage?', 'West Bengal · Murshidabad district');
SCENES.S124 = vault(4, 'LAST WEEK', 'Which Article bars courts from questioning delimitation orders?', 'Article 329');
SCENES.S125 = vault(5, 'FIVE WEEKS AGO', 'Article 22(2): when does the 24-hour clock start?', 'From the moment of detention, not the formal arrest');
SCENES.S126 = (ctx, s) => {
  stage(ctx, s); qmark(ctx, s, 0.0, 420, 520, 1.3);
  text(ctx, '4 out of 5?', 1200, 420, { font: F.head(110, 800), color: GOLD2, align: 'center', alpha: fa(s, 0.05) });
  text(ctx, 'You are revising well', 1200, 520, { font: F.head(56, 800), color: CREAM, align: 'center', alpha: fa(s, 0.12) });
  rule(ctx, 600, fa(s, 0.3), 760, 1640);
  text(ctx, 'Practice sheet with all 11 questions: in the description', 1200, 680, { font: F.ui(34, 700), color: CREAM, align: 'center', alpha: fa(s, 0.35), maxW: 900 });
  text(ctx, 'Subscribe · a new class every Sunday, 6 PM', 1200, 790, { font: F.ui(40, 800), color: GOLD, align: 'center', alpha: fa(s, 0.45) });
};

// ---------- MCQs (as in voice-over-script.md) ----------
const HM = '(a) Only one   (b) Only two   (c) All three   (d) None';
const Q = [
 { n: 1, kind: 'howmany', stem: 'How many of these statements are correct?', items: ['The natural reservoir of the Nipah virus is the fruit bat of the genus Pteropus.', 'Nipah was first identified in Kerala in 2018.', 'There is no licensed vaccine for Nipah in India.'], opts: HM, ans: '(b) Only two', ok: [1, 0, 1], why: 'Nipah was first identified in Malaysia, in 1999.' },
 { n: 2, kind: 'pairs', stem: 'How many of these pairs are correctly matched?', items: ['Council of the European Union — ministers of the member states', 'European Council — directly elected by EU citizens', 'CBAM — covers cement and fertilisers'], opts: HM, ans: '(b) Only two', ok: [1, 0, 1], why: 'The European Parliament, not the European Council, is directly elected.' },
 { n: 3, kind: 'single', stem: 'Which one of these is the nodal ministry for the BBNJ Agreement in India?', items: ['(a) Ministry of External Affairs', '(b) Ministry of Environment, Forest and Climate Change', '(c) Ministry of Earth Sciences', '(d) Ministry of Fisheries'], opts: '', ans: '(c) Ministry of Earth Sciences', ok: [0, 0, 1, 0], why: 'The Ministry of Earth Sciences is India\'s nodal ministry for the treaty.' },
 { n: 4, kind: 'single', stem: 'Ratification of a Constitution amendment by the states is needed under which provision?', items: ['(a) Article 368(2), proviso', '(b) Article 249', '(c) Article 252', '(d) Article 356'], opts: '', ans: '(a) Article 368(2), proviso', ok: [1, 0, 0, 0], why: 'Amendments that change the representation of states need ratification by at least half the states.' },
 { n: 5, kind: 'howmany', stem: 'How many are correct, as per the provisional 11th Agricultural Census?', items: ['The average size of an operational holding is now below 1 hectare.', 'Marginal holdings are less than 2 hectares.', 'The share of holdings operated by women has increased.'], opts: HM, ans: '(b) Only two', ok: [1, 0, 1], why: 'Marginal holdings are less than 1 hectare; 1 to 2 hectares is small.' },
 { n: 6, kind: 'pairs', stem: 'How many of these pairs are correctly matched?', items: ['Sagarmala — Ministry of Ports, Shipping and Waterways', 'Archaeological Survey of India — Ministry of Tourism', 'PM-DevINE — Ministry of Development of North Eastern Region'], opts: HM, ans: '(b) Only two', ok: [1, 0, 1], why: 'The ASI is under the Ministry of Culture.' },
 { n: 7, kind: 'single', stem: 'Which Constitution amendment introduced the EWS reservation?', items: ['(a) 101st', '(b) 102nd', '(c) 103rd', '(d) 104th'], opts: '', ans: '(c) 103rd Amendment, 2019', ok: [0, 0, 1, 0], why: 'The 101st brought GST; the 102nd gave constitutional status to the National Commission for Backward Classes.' },
 { n: 8, kind: 'howmany', stem: 'How many of these statements are correct?', items: ['Ground-level ozone is a primary pollutant emitted by vehicles.', 'Blastomussa angularis is a new coral described from Lakshadweep.', 'The 2026 UN Water Conference was co-hosted by the UAE and Senegal.'], opts: HM, ans: '(b) Only two', ok: [0, 1, 1], why: 'Ground-level ozone is a secondary pollutant.' },
 { n: 9, kind: 'single', stem: 'Where is the Nobel Peace Prize presented?', items: ['(a) Stockholm', '(b) Oslo', '(c) Geneva', '(d) The Hague'], opts: '', ans: '(b) Oslo', ok: [0, 1, 0, 0], why: 'The other Nobel Prizes are presented in Stockholm.' },
 { n: 10, g1: true, grp: 'aptg', kind: 'single', stem: 'The Krishna River Management Board was constituted under which law?', items: ['(a) Inter-State River Water Disputes Act, 1956', '(b) River Boards Act, 1956', '(c) Andhra Pradesh Reorganisation Act, 2014', '(d) National Water Policy, 2012'], opts: '', ans: '(c) Andhra Pradesh Reorganisation Act, 2014', ok: [0, 0, 1, 0], why: 'The Krishna and Godavari boards were created under the 2014 Act.' },
 { n: 11, kind: 'single', stem: 'The Universal Declaration of Human Rights was adopted in which year?', items: ['(a) 1945', '(b) 1948', '(c) 1966', '(d) 1993'], opts: '', ans: '(b) 1948', ok: [0, 1, 0, 0], why: '1966: the two international covenants · 1993: India\'s Protection of Human Rights Act.' },
];
// ---------- thumbnail (render as a still from a one-row timeline; scale to 1280×720) ----------
SCENES.THUMB = (ctx, s) => {
  const t = 2; nightSky(ctx, t);
  const v = ctx.createLinearGradient(0, 0, W * 0.62, 0); v.addColorStop(0, 'rgba(5,10,26,0.92)'); v.addColorStop(1, 'rgba(5,10,26,0)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  palm(ctx, 1480, H * 0.98, 2.3, t); pot(ctx, 1560, 520, 2.0); bat(ctx, 1330, 430, 2.1, 0.05);
  ctx.save(); ctx.font = F.head(250, 800); ctx.shadowColor = 'rgba(245,211,0,0.6)'; ctx.shadowBlur = 40;
  const g = ctx.createLinearGradient(0, 120, 0, 340); g.addColorStop(0, '#FFF1B8'); g.addColorStop(0.6, GOLD2); g.addColorStop(1, '#C99700'); ctx.fillStyle = g; ctx.fillText('NIPAH', 80, 330); ctx.restore();
  text(ctx, '+ EU DEAL', 90, 520, { font: F.head(170, 800), color: '#FFFFFF', shadow: 20 });
  rule(ctx, 600, 1, 90, 1000);
  chip(ctx, 'DECODE UPSC', 70, 960, GOLD2, INK, 44);
};
Q.forEach(m => { const id = 'S' + String(m.n).padStart(2, '0'); SCENES[id + '8'] = mcq(m, false); SCENES[id + '9'] = mcq(m, true); });
})();
// channel handle bottom-left on every slide except the story drawings
function brand(ctx) {
  const r = (typeof TL !== 'undefined' && typeof GT !== 'undefined') ? TL.rows.find(x => GT >= x.start && GT < x.end) : null;
  if (r && ['S012', 'S024', 'S051', 'S081', 'THUMB'].includes(r.scene)) return;
  exLogo(ctx, 70, H - 52, 30); text(ctx, '@decodeupscwithmounika', 112, H - 42, { font: F.ui(24, 800), color: 'rgba(246,235,211,0.85)' });
}
