// W49 weekly masterclass: cartoon story scenes (decision 55), 16:9. Generic figures only; no real person drawn.
//   load after scenes/short_kit.js,scenes/story_kit.js   (story_kit draws figures, flags, water, barrage, words)
// Rows: weeks/2026-W49/weekly/story-scenes.md. Every build is keyed to a spoken word (s.w), with a fallback time.
const Q = (s, w, d) => ecue(s, w, d);
const Y2 = '#FFD60A';
function brand(ctx) { exLogo(ctx, 70, H - 62, 38); kt(ctx, '@decodeupscwithmounika', 122, H - 52, { font: F.ui(26, 800), color: '#FFFFFF', shadow: 8 }); }   // 16:9: bottom-left, clear of the titles

function headsArc(ctx, cx, cy, r0, rows, bench, t) {        // horseshoe of benches with generic round-head members
  for (let r = 0; r < rows; r++) { const R = r0 + r * 62;
    ctx.strokeStyle = bench; ctx.lineWidth = 34; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    const n = Math.round(R / 22); for (let i = 0; i <= n; i++) { const a = Math.PI * 1.07 + (Math.PI * 0.86) * i / n, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a) - 22 + Math.sin(t * 2 + i) * 1.2;
      ctx.fillStyle = ['#E8B98A', '#C98E5E', '#A86F45', '#F0C9A0'][(i + r) % 4]; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INKS; ctx.stroke(); } }
}
function board(ctx, x, y, w, h, lines, k) {               // a scoreboard that pops in
  if (k <= 0) return; ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-x - w / 2, -y - h / 2);
  rr(ctx, x, y, w, h, 18); ctx.fillStyle = '#111827'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#6B7280'; ctx.stroke();
  lines.forEach(([t, c], i) => kt(ctx, t, x + w / 2, y + 78 + i * 76, { font: F.ui(56, 900), color: c, align: 'center' })); ctx.restore();
}
function policeCap(ctx, x, y, s) { ctx.save(); ctx.fillStyle = '#2C3E50'; ctx.beginPath(); ctx.ellipse(x, y - 352 * s, 62 * s, 22 * s, 0, 0, 7); ctx.fill(); ctx.fillRect(x - 52 * s, y - 372 * s, 104 * s, 22 * s); ctx.fillStyle = '#D4AF37'; ctx.beginPath(); ctx.arc(x, y - 362 * s, 8 * s, 0, 7); ctx.fill(); ctx.restore(); }
function badge(ctx, str, x, y, col) { ctx.save(); ctx.font = F.ui(24, 900); const w = ctx.measureText(str).width + 24; rr(ctx, x - w / 2, y, w, 38, 8); ctx.fillStyle = col; ctx.fill(); kt(ctx, str, x, y + 28, { font: F.ui(24, 900), color: '#111', align: 'center' }); ctx.restore(); }
function hand2(ctx, x, y, s, flip, k) {                     // an open palm (generic) with henna lines drawing themselves (k 0..1)
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s); ctx.fillStyle = '#E2A97A'; ctx.strokeStyle = INKS; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(0, 0, 120, 150, 0, 0, 7); ctx.fill(); ctx.stroke();
  [[-95, -120, -0.35, 150], [-38, -170, -0.1, 190], [22, -175, 0.05, 200], [80, -150, 0.2, 170]].forEach(([fx, fy, a, l]) => { ctx.save(); ctx.translate(fx, fy); ctx.rotate(a); rr(ctx, -24, -l + 60, 48, l, 24); ctx.fillStyle = '#E2A97A'; ctx.fill(); ctx.stroke(); ctx.restore(); });
  ctx.save(); ctx.translate(125, 20); ctx.rotate(0.9); rr(ctx, -24, -120, 48, 140, 24); ctx.fillStyle = '#E2A97A'; ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#8B3A0E'; ctx.fillStyle = '#8B3A0E'; ctx.lineWidth = 5;
  const n = Math.floor(14 * k); for (let i = 0; i < n; i++) { const a = i * Math.PI / 7; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 48, Math.sin(a) * 48, 16, 7, a, 0, 7); ctx.stroke(); }
  if (k > 0.3) { ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.fill(); }
  if (k > 0.6) for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-100 + i * 60, 100); ctx.quadraticCurveTo(-70 + i * 60, 130, -40 + i * 60, 100); ctx.stroke(); }
  if (k > 0.8) [[-38, -250], [22, -260], [80, -225], [-95, -190]].forEach(([fx, fy]) => { ctx.beginPath(); ctx.arc(fx, fy, 14, 0, 7); ctx.fill(); });
  ctx.restore();
}

SCENES.S301 = (ctx, s) => {                                   // Parliament votes
  ctx.save(); push(ctx, s, 0.04); ctx.fillStyle = '#F2E6CF'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#E3D2B0'; for (let x = 0; x < W; x += 120) ctx.fillRect(x, 0, 6, 560);
  headsArc(ctx, W / 2, 1180, 360, 5, '#2E7D4F', s.t);
  ctx.fillStyle = '#7B4A2A'; rr(ctx, W / 2 - 150, 860, 300, 120, 12); ctx.fill(); sign(ctx, W / 2 - 110, 880, ['LOK SABHA'], { size: 34, post: 0 });
  ctx.restore();
  slam(ctx, s, '132nd AMENDMENT BILL', W / 2, 140, Q(s, 'amendment', 1.5), { size: 92 });
  board(ctx, 1380, 260, 460, 190, [['AYES 363', '#4ADE80'], ['NOES 166', '#F87171']], bounce(s.t, Q(s, 'votes', 3)));
  hand(ctx, s, 'Rajya Sabha: 177 – 65', 80, 340, Q(s, 'rajya', 6), { size: 74 });
  brand(ctx);
};

SCENES.S302 = (ctx, s) => {                                   // up to 850 seats
  ctx.save(); push(ctx, s, 0.04); ctx.fillStyle = '#EFF4EA'; ctx.fillRect(0, 0, W, H);
  // 543 today (dark) · +50% ≈ 815 (light, grows on "every") · the new ceiling of 850 shown as outlined seats (on "maximum")
  const cols = 34, tot = 850, grow = span(s.t, Q(s, 'every', 9) - 0.2, Q(s, 'every', 9) + 2.2), shown = 543 + Math.round(272 * grow), ceil = eia(s, Q(s, 'maximum', 2));
  for (let i = 0; i < tot; i++) { const r = Math.floor(i / cols), c = i % cols, x = 330 + c * 38, y = 360 + r * 26; rr(ctx, x, y, 30, 18, 5);
    if (i < 543) { ctx.fillStyle = '#2E7D4F'; ctx.fill(); } else if (i < shown) { ctx.fillStyle = '#86C99A'; ctx.fill(); }
    else if (ceil > 0) { ctx.save(); ctx.globalAlpha = ceil; ctx.setLineDash([5, 4]); ctx.lineWidth = 2; ctx.strokeStyle = '#2E7D4F'; ctx.stroke(); ctx.restore(); } }
  ctx.restore();
  kt(ctx, 'today: 543 (ceiling now 550)', 470, 1045, { font: F.ui(32, 800), color: '#2E7D4F' });
  kt(ctx, 'dotted = new ceiling, 850', 1620, 1045, { font: F.ui(32, 800), color: '#2E7D4F', align: 'right', alpha: ceil });
  slam(ctx, s, 'UP TO 850 SEATS', W / 2, 150, Q(s, 'maximum', 2), { size: 104 });
  hand(ctx, s, 'every state +50% → about 815', W / 2, 330, Q(s, 'every', 9), { size: 58, align: 'center' });
  hand(ctx, s, "then: women's reservation", W / 2, 260, Q(s, 'women', 22), { size: 58, align: 'center', color: '#7B1F5A' });
  brand(ctx);
};

function stall(ctx, s, k) {                                 // market stall, shopper and the PRICES balloon
  sky(ctx, '#BDE3F5', '#F3FAFD', 800); ground(ctx, 800, '#D9CBA9', '#C8B68E');
  ctx.fillStyle = '#C0392B'; for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#FFFFFF' : '#C0392B'; ctx.fillRect(160 + i * 80, 470, 80, 70); }
  ctx.fillStyle = '#8D6E63'; ctx.fillRect(170, 540, 620, 260); ctx.fillStyle = '#F4E3C1'; rr(ctx, 230, 580, 500, 120, 10); ctx.fill();
  kt(ctx, 'Tomato · Dal · Oil', 480, 655, { font: F.ui(40, 900), color: '#3B2410', align: 'center' });
  figure(ctx, 980, 1010, { s: 0.85, shirt: '#8E44AD', lower: '#34495E', mood: 'worried', look: -1, armR: -0.5, t: s.t });
  ctx.setLineDash([18, 14]); ctx.strokeStyle = '#E5484D'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1150, 380); ctx.lineTo(1880, 380); ctx.stroke(); ctx.setLineDash([]);
  kt(ctx, '6% upper limit', 1870, 365, { font: F.ui(32, 800), color: '#E5484D', align: 'right' });
  const by = 300 + 120 * k + Math.sin(s.t * 1.5) * 8; ctx.strokeStyle = INKS; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1450, by + 110); ctx.lineTo(1450, 790); ctx.stroke();
  ctx.fillStyle = '#E5484D'; ctx.beginPath(); ctx.ellipse(1450, by, 95, 115, 0, 0, 7); ctx.fill(); ctx.stroke(); kt(ctx, 'PRICES', 1450, by + 14, { font: F.ui(40, 900), color: '#FFFFFF', align: 'center' });
}
SCENES.S303 = (ctx, s) => {
  ctx.save(); push(ctx, s, 0.04); stall(ctx, s, 0); ctx.restore();
  slam(ctx, s, 'REPO: 5.50% → 6%', W / 2, 150, Q(s, 'raised', 2), { size: 100 });
  hand(ctx, s, '+50 basis points', 1500, 560, Q(s, 'basis', 4), { size: 60, align: 'center' });
  brand(ctx);
};
SCENES.S304 = (ctx, s) => {
  const k = easeOut(span(s.t, Q(s, 'growth', 6) - 3, Q(s, 'growth', 6)));
  ctx.save(); push(ctx, s, 0.04); stall(ctx, s, k);
  if (k > 0.2) { ctx.save(); ctx.globalAlpha = Math.min(1, k * 2); ctx.fillStyle = '#F5D300'; rr(ctx, 1360, 700, 180, 54, 10); ctx.fill(); kt(ctx, 'REPO 6%', 1450, 740, { font: F.ui(32, 900), color: INKS, align: 'center' }); ctx.restore(); }
  ctx.restore();
  slam(ctx, s, 'CPI INFLATION 6.09%', W / 2, 150, Q(s, 'inflation', 1.5), { size: 96 });
  hand(ctx, s, 'but growth is strong: 7.9%', 230, 300, Q(s, 'growth', 6), { size: 62 });
  brand(ctx);
};

SCENES.S305 = (ctx, s) => {                                   // the Ganga splits at Farakka
  ctx.save(); push(ctx, s, 0.04); sky(ctx, '#9FD8F2', '#E6F6FC', 380); ground(ctx, 380);
  ctx.lineCap = 'round'; const flow = (pts, w) => { ctx.strokeStyle = '#4A90C2'; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 5; ctx.setLineDash([26, 36]); ctx.lineDashOffset = -s.t * 100; ctx.stroke(); ctx.setLineDash([]); };
  flow([[-40, 560], [760, 600], [1960, 640]], 140); flow([[640, 610], [520, 820], [470, 1120]], 70);
  ctx.save(); ctx.translate(760, 600); ctx.rotate(Math.PI / 2); barrage(ctx, -110, 0, 220, s.t); ctx.restore();
  pole(ctx, 260, 820, 220); flagIndia(ctx, 265, 820, 150); pole(ctx, 1640, 760, 220); flagBangladesh(ctx, 1645, 760, 150);
  ctx.restore();
  kt(ctx, 'FARAKKA', 760, 470, { font: F.ui(40, 900), color: INKS, align: 'center' });
  kt(ctx, 'Feeder canal → Hooghly → Kolkata port', 540, 1050, { font: F.ui(34, 800), color: '#0B3D6B' });
  kt(ctx, 'Padma → Bangladesh', 1880, 560, { font: F.ui(34, 800), color: '#0B3D6B', align: 'right' });
  hand(ctx, s, 'signed 12 Dec 1996 · for 30 years', W / 2, 300, Q(s, 'signed', 3), { size: 58, align: 'center' });
  slam(ctx, s, 'EXPIRES 12 DEC 2026', W / 2, 150, Q(s, 'expires', 7), { size: 100 });
  brand(ctx);
};

SCENES.S306 = (ctx, s) => {                                   // the HDI staircase
  ctx.save(); push(ctx, s, 0.04); ctx.fillStyle = '#F4F0FA'; ctx.fillRect(0, 0, W, H);
  const steps = [['LOW', '#C0392B'], ['MEDIUM', '#E67E22'], ['HIGH', '#27AE60'], ['VERY HIGH', '#2E86DE']];
  steps.forEach(([l, c], i) => { const x = 260 + i * 360, h = 140 + i * 130; ctx.fillStyle = c; ctx.fillRect(x, 1080 - h, 360, h); kt(ctx, l, x + 180, 1080 - h + 60, { font: F.ui(40, 900), color: '#FFFFFF', align: 'center' }); });
  const kk = easeOut(span(s.t, Q(s, 'first', 14) - 1, Q(s, 'first', 14) + 0.6)), fx = 260 + 180 + 360 * (1 + kk), fy = 1080 - (270 + 130 * kk) + 0;
  figure(ctx, fx, fy, { s: 0.7, shirt: '#F5D300', lower: '#34495E', mood: kk > 0.9 ? 'happy' : 'neutral', walk: kk > 0 && kk < 1, armL: kk >= 1 ? 2.6 : 0.25, t: s.t });
  ctx.restore();
  slam(ctx, s, '127th of 193', W / 2, 150, Q(s, 'ranks', 5), { size: 104 });
  hand(ctx, s, 'HDI 0.700 = the line for "high"', W / 2, 290, Q(s, 'value', 9), { size: 60, align: 'center' });
  brand(ctx);
};

function office(ctx, s) {
  ctx.fillStyle = '#EDE3D1'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#B08D63'; ctx.fillRect(0, 900, W, 180);
  ctx.fillStyle = '#6B3E26'; rr(ctx, 1460, 460, 260, 360, 30); ctx.fill(); ctx.fillStyle = '#8B5A3C'; ctx.fillRect(1430, 700, 320, 60); ctx.fillRect(1450, 760, 24, 150); ctx.fillRect(1706, 760, 24, 150);
  sign(ctx, 1520, 520, ['DGP'], { size: 46, post: 0 });
  [[200, 'LEVEL 15', '#F59E0B'], [420, 'LEVEL 15', '#F59E0B'], [730, 'LEVEL 16', '#4ADE80'], [950, 'LEVEL 16', '#4ADE80'], [1170, 'LEVEL 16', '#4ADE80']].forEach(([x, l, c], i) => {
    figure(ctx, x, 1030, { s: 1.05, shirt: '#C2A36B', lower: '#7A6A4F', mood: 'neutral', look: 1, t: s.t + i }); policeCap(ctx, x, 1030, 1.05); badge(ctx, l, x, 820, c); });
}
SCENES.S307 = (ctx, s) => {
  ctx.save(); push(ctx, s, 0.04); office(ctx, s); ctx.restore();
  hand(ctx, s, 'no mixed list to UPSC', W / 2, 300, Q(s, 'mixed', 1.5), { size: 64, align: 'center' });
  slam(ctx, s, 'LEVEL 16 FIRST', W / 2, 150, Q(s, 'considered', 5), { size: 108 });
  brand(ctx);
};
SCENES.S308 = (ctx, s) => {
  ctx.save(); push(ctx, s, 0.04); office(ctx, s); ctx.restore();
  hand(ctx, s, 'police = State List, entry 2', W / 2, 300, Q(s, 'police', 1), { size: 64, align: 'center' });
  slam(ctx, s, 'NO "ACTING DGP"', W / 2, 150, Q(s, 'repeated', 8), { size: 108, color: '#B91C1C' });
  hand(ctx, s, 'till the regular DGP: senior-most holds charge', W / 2, 420, Q(s, 'repeated', 8) + 1.2, { size: 50, align: 'center', color: '#3B2410' });
  brand(ctx);
};

SCENES.S309 = (ctx, s) => {                                   // escort through Hormuz
  ctx.save(); push(ctx, s, 0.04); sky(ctx, '#F6B26B', '#FCE5CD', 520); sun(ctx, 1600, 400, 70, s.t); water(ctx, 520, 560, s.t, '#2F6E9E', '#1D4E79');
  const dx = (s.t * 18) % 200;
  ctx.save(); ctx.translate(820 + dx, 760); ctx.fillStyle = '#7B241C'; ctx.beginPath(); ctx.moveTo(-420, -40); ctx.lineTo(420, -40); ctx.lineTo(380, 50); ctx.lineTo(-400, 50); ctx.closePath(); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INKS; ctx.stroke();
  ctx.fillStyle = '#ECECEC'; ctx.fillRect(250, -150, 120, 110); ctx.strokeRect(250, -150, 120, 110); ctx.fillStyle = '#C9C9C9'; ctx.fillRect(-380, -70, 600, 30);
  kt(ctx, 'CRUDE · LPG · LNG', -80, 25, { font: F.ui(36, 900), color: '#FFFFFF', align: 'center' }); ctx.restore();
  ctx.save(); ctx.translate(300 + dx, 900); ctx.fillStyle = '#7F8C8D'; ctx.beginPath(); ctx.moveTo(-260, -30); ctx.lineTo(300, -30); ctx.lineTo(240, 40); ctx.lineTo(-230, 40); ctx.closePath(); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INKS; ctx.stroke();
  ctx.fillStyle = '#95A5A6'; ctx.fillRect(-120, -110, 200, 80); ctx.strokeRect(-120, -110, 200, 80); ctx.fillRect(-30, -180, 40, 70); ctx.strokeRect(-30, -180, 40, 70);
  ctx.strokeStyle = '#555'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(180, -30); ctx.lineTo(260, -60); ctx.stroke(); ctx.restore();
  sign(ctx, 1500, 560, ['STRAIT OF HORMUZ'], { size: 32, post: 60 });
  ctx.restore();
  slam(ctx, s, 'OPERATION URJA SURAKSHA', W / 2, 150, Q(s, 'urja', 6), { size: 92 });
  hand(ctx, s, '20 naval ships deployed', W / 2, 290, Q(s, 'naval', 3), { size: 62, align: 'center' });
  brand(ctx);
};

SCENES.S310 = (ctx, s) => {                                  // henna
  ctx.save(); push(ctx, s, 0.04); ctx.fillStyle = '#FBEFE3'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#F3D9C0'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.arc(160 * i + 80, 1040, 60, 0, 7); ctx.fill(); }
  const k = span(s.t, Q(s, 'henna', 6) - 1, Q(s, 'henna', 6) + 5);
  hand2(ctx, 720, 720, 1, false, k); hand2(ctx, 1200, 720, 1, true, k);
  ctx.restore();
  slam(ctx, s, 'HENNA · UNESCO LIST', W / 2, 150, Q(s, 'henna', 6), { size: 100 });
  hand(ctx, s, "India's 17th element", W / 2, 300, Q(s, 'representative', 12), { size: 64, align: 'center' });
  brand(ctx);
};

SCENES.S311 = (ctx, s) => {                                  // the HIV-2 test
  ctx.save(); push(ctx, s, 0.04); ctx.fillStyle = '#EAF4F4'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#B8C7C9'; ctx.fillRect(0, 760, W, 320); ctx.fillStyle = '#9AAEB0'; ctx.fillRect(0, 760, W, 22);
  figure(ctx, 640, 1040, { s: 1.05, shirt: '#FFFFFF', lower: '#34495E', mood: 'happy', look: 1, armR: -1.2, t: s.t });
  ctx.fillStyle = '#E2E8F0'; rr(ctx, 900, 520, 420, 240, 18); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INKS; ctx.stroke(); kt(ctx, 'PCR', 980, 600, { font: F.ui(44, 900), color: INKS });
  const ok = s.t > Q(s, 'confirms', 10); rr(ctx, 1110, 560, 180, 90, 10); ctx.fillStyle = ok ? '#16A34A' : '#1F2937'; ctx.fill(); kt(ctx, ok ? 'HIV-2 ✓' : '...', 1200, 620, { font: F.ui(36, 900), color: '#FFFFFF', align: 'center' });
  for (let i = 0; i < 6; i++) { ctx.fillStyle = ['#E5484D', '#F5D300', '#4A90C2'][i % 3]; rr(ctx, 1420 + i * 50, 640, 30, 120, 12); ctx.fill(); ctx.strokeStyle = INKS; ctx.lineWidth = 3; ctx.stroke(); }
  ctx.fillStyle = '#6B7280'; ctx.fillRect(1400, 700, 320, 20);
  ctx.restore();
  slam(ctx, s, 'MADE-IN-INDIA HIV-2 TEST', W / 2, 150, Q(s, 'test', 6), { size: 92 });
  hand(ctx, s, 'ICMR-NITVAR, Pune', W / 2, 300, Q(s, 'pune', 9), { size: 64, align: 'center' });
  brand(ctx);
};

SCENES.S312 = (ctx, s) => {                                  // Nagaland and the hornbill
  ctx.save(); push(ctx, s, 0.04); sky(ctx, '#A7D8F0', '#EAF7FB', 600); hills(ctx, 640, '#5E9E5A'); hills(ctx, 760, '#3F7D3B'); ground(ctx, 760, '#4F8F45', '#3B6E33');
  ctx.strokeStyle = '#5B3A1E'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(900, 720); ctx.quadraticCurveTo(1300, 640, 1900, 680); ctx.stroke();
  ctx.save(); ctx.translate(1380, 600 + Math.sin(s.t * 2) * 3);
  ctx.fillStyle = '#1F1F1F'; ctx.beginPath(); ctx.ellipse(0, 0, 130, 70, -0.15, 0, 7); ctx.fill();
  ctx.fillStyle = '#F5F5F5'; ctx.fillRect(110, -10, 190, 40); ctx.fillStyle = '#1F1F1F'; ctx.fillRect(170, -10, 50, 40);           // tail with black band
  ctx.fillStyle = '#F2E8C9'; ctx.beginPath(); ctx.ellipse(-120, -60, 55, 60, 0, 0, 7); ctx.fill();                                    // pale head and neck
  ctx.fillStyle = '#F2B705'; ctx.beginPath(); ctx.moveTo(-160, -70); ctx.quadraticCurveTo(-300, -40, -330, 10); ctx.quadraticCurveTo(-250, -20, -160, -40); ctx.fill();   // bill
  ctx.beginPath(); ctx.moveTo(-150, -95); ctx.quadraticCurveTo(-240, -130, -280, -60); ctx.lineTo(-170, -70); ctx.fill();                                                  // casque
  ctx.fillStyle = INKS; ctx.beginPath(); ctx.arc(-120, -70, 9, 0, 7); ctx.fill();
  ctx.fillStyle = '#F5F5F5'; ctx.beginPath(); ctx.ellipse(20, 10, 90, 30, -0.1, 0, Math.PI); ctx.fill(); ctx.restore();
  ctx.restore();
  slam(ctx, s, 'HORNBILL FESTIVAL · 1–10 DEC', W / 2, 150, Q(s, 'hornbill', 6), { size: 88 });
  hand(ctx, s, 'Nagaland: 16th state, 1963', 120, 320, Q(s, 'became', 2), { size: 62 });
  hand(ctx, s, 'Kisama, near Kohima', 120, 420, Q(s, 'kisama', 9), { size: 56 });
  brand(ctx);
};
