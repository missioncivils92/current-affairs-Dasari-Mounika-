// W49 story reel: the Ganga Water Treaty ends on 12 Dec 2026 (decision 54: cartoon story reel, generic figures only).
//   node render.js <assets> <tl> scenes/short_kit.js,scenes/story_kit.js,scenes/short_ganga.js <out> --size 1080x1920
// Script: weeks/2026-W49/short-ganga-story/02-master-script.md. Words land on their spoken cue (s.w).
const SKYB = '#4CC9F0', YEL2 = '#FFD60A';
const GC = (s, w, d) => ecue(s, w, d);

SCENES.S1 = (ctx, s) => { vBase(ctx); camSpace(ctx, CAM_FACE); band(ctx, s, [['GANGA WATER TREATY', SKYB, 64, -1], ['ENDS 12 DEC', YEL2, 104, -0.8]]); };

SCENES.S2 = (ctx, s) => {                         // 1975: Farakka Barrage
  if (yearFlash(ctx, s, 'In', '1975', 0, GC(s, 'opened', 1.6) - 0.15)) return;
  ctx.save(); push(ctx, s);
  sky(ctx); sun(ctx, 860, 260, 70, s.t); cloud(ctx, 120, 300, 1); cloud(ctx, 560, 200, 0.8);
  hills(ctx, 1000); ground(ctx, 1000); water(ctx, 1080, 420, s.t);
  barrage(ctx, -40, 1180, W + 80, s.t);
  ground(ctx, 1500, '#C9DB8F', '#A8C66C'); palm(ctx, 120, 1640, 1.1, s.t); palm(ctx, 270, 1600, 0.8, s.t + 1); bush(ctx, 340, 1660, 0.9);
  sign(ctx, 440, 1490, ['RIVER GANGA'], { size: 30, post: 60 });
  figure(ctx, 920, 1840, { s: 1.15, shirt: '#2E86DE', lower: '#34495E', hat: 'hard', mood: 'happy', armL: 2.3, look: -1, t: s.t });
  ctx.restore();
  slam(ctx, s, 'FARAKKA BARRAGE', W / 2, 560, GC(s, 'farakka', 2.5), { size: 92 });
  hand(ctx, s, 'Murshidabad, West Bengal', W / 2, 700, GC(s, 'murshidabad', 4.5), { size: 70, align: 'center' });
  brand(ctx);
};

SCENES.S3 = (ctx, s) => {                         // the job: flush silt from Kolkata port
  ctx.save(); push(ctx, s);
  sky(ctx, '#9AD0EC', '#E8F4FA'); cloud(ctx, 700, 260, 0.9);
  ctx.fillStyle = '#9AA5B1'; [[40, 760, 120, 300], [180, 700, 90, 360], [290, 800, 140, 260], [760, 720, 110, 340], [890, 780, 150, 280]].forEach(([x, y, w, h]) => ctx.fillRect(x, y, w, h));
  crane(ctx, 640, 1060, 1); crane(ctx, 1000, 1060, 0.8);
  ground(ctx, 1040, '#B0B0B0', '#9A9A9A');
  water(ctx, 1100, 520, s.t, '#8C7B5B', '#6F6046');                     // muddy, silted river
  ctx.fillStyle = '#B89B6A'; [[300, 1420, 260, 60], [760, 1480, 300, 70]].forEach(([x, y, a, b]) => { ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, 0, 7); ctx.fill(); });
  ship(ctx, 560, 1360, 1.2, 0); ctx.restore();
  // fresh water from Farakka pushes in (arrow grows on "push")
  const k = easeOut(span(s.t, GC(s, 'push', 1) - 0.2, GC(s, 'push', 1) + 1.2));
  if (k > 0) { ctx.save(); ctx.strokeStyle = '#2E86DE'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-40, 1700); ctx.lineTo(-40 + 760 * k, 1700 - 160 * k); ctx.stroke();
    if (k > 0.95) { ctx.fillStyle = '#2E86DE'; ctx.beginPath(); ctx.moveTo(760, 1460); ctx.lineTo(700, 1590); ctx.lineTo(650, 1500); ctx.fill(); }
    ctx.restore(); hand(ctx, s, 'water from Farakka', 60, 1800, GC(s, 'push', 1) + 0.6, { size: 58, color: '#0B3D6B' }); }
  figure(ctx, 930, 1900, { s: 0.95, shirt: '#E67E22', lower: '#2C3E50', hat: 'hard', mood: 'worried', look: -1, armR: -0.4, t: s.t });
  hand(ctx, s, 'Hooghly river', W / 2, 560, GC(s, 'hooghly', 2), { size: 72, align: 'center' });
  slam(ctx, s, 'SAVE KOLKATA PORT', W / 2, 700, GC(s, 'kolkata', 4), { size: 90 });
  brand(ctx);
};

SCENES.S4 = (ctx, s) => {                         // downstream: the Padma runs low
  ctx.save(); push(ctx, s, 0.06);
  sky(ctx, '#F7D9A6', '#FBEBD0'); sun(ctx, 820, 300, 95, s.t);
  hills(ctx, 1000, '#C9A86A'); ctx.fillStyle = '#6FA8C7'; ctx.fillRect(0, 1010, W, 40);         // a thin river
  crackedField(ctx, 1050, H - 1050);
  sign(ctx, 90, 1080, ['PADMA', 'BANGLADESH'], { size: 34, post: 80 });
  ctx.strokeStyle = '#7A5C2E'; ctx.lineWidth = 6; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(120 + i * 70, 1560); ctx.lineTo(110 + i * 70, 1500); ctx.lineTo(135 + i * 70, 1480); ctx.stroke(); }  // dry stalks
  figure(ctx, 720, 1820, { s: 1.2, shirt: '#F4F1E8', lower: '#2E7D4F', lungi: true, hat: 'gamcha', mood: 'worried', look: -1, armL: 0.6, armR: -2.6, sweat: true, t: s.t });
  ctx.restore();
  grey(ctx, 0.75 * span(s.t, GC(s, 'less', 4) - 1.2, GC(s, 'less', 4) + 0.5));
  hand(ctx, s, 'the same river = Padma', W / 2, 520, GC(s, 'padma', 2), { size: 70, align: 'center' });
  slam(ctx, s, 'LESS WATER', W / 2, 660, GC(s, 'less', 4), { size: 104 });
  slam(ctx, s, 'DOWNSTREAM', W / 2, 790, GC(s, 'less', 4) + 0.25, { size: 104 });
  brand(ctx);
};

SCENES.S5 = (ctx, s) => {                         // 1996: the treaty
  if (yearFlash(ctx, s, 'In', '1996', 0, GC(s, 'signed', 1.8) - 0.15)) return;
  ctx.save(); push(ctx, s);
  ctx.fillStyle = '#EADBC0'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#D9C6A3'; for (let y = 0; y < 1200; y += 80) ctx.fillRect(0, y, W, 4);
  pole(ctx, 170, 560, 640); flagIndia(ctx, 175, 560, 240); pole(ctx, 670, 560, 640); flagBangladesh(ctx, 675, 560, 240);
  ctx.fillStyle = '#7B4A2A'; ctx.fillRect(0, 1180, W, 740); ctx.fillStyle = '#5E3820'; ctx.fillRect(0, 1180, W, 30);
  ctx.save(); ctx.translate(W / 2, 1420); ctx.rotate(-0.04); ctx.fillStyle = PAPER; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.fillRect(-300, -200, 600, 420); ctx.shadowBlur = 0;
  kt(ctx, 'GANGA WATER TREATY', 0, -130, { font: F.head(46, 800), color: INKS, align: 'center' }); kt(ctx, 'India · Bangladesh · 12 Dec 1996', 0, -80, { font: F.ui(26, 700), color: '#555', align: 'center' });
  ctx.fillStyle = '#C9C2B2'; for (let i = 0; i < 6; i++) ctx.fillRect(-240, -40 + i * 34, 480 - (i % 3) * 60, 10);
  ctx.strokeStyle = '#1F3A93'; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i < 40; i++) ctx.lineTo(-240 + i * 5, 170 + Math.sin(i * 0.9) * 8); ctx.stroke();
  ctx.beginPath(); for (let i = 0; i < 40; i++) ctx.lineTo(60 + i * 5, 170 + Math.cos(i * 0.8) * 8); ctx.stroke(); ctx.restore();
  ctx.restore();
  slam(ctx, s, '30-YEAR TREATY', W / 2, 380, GC(s, 'treaty', 3), { size: 96 });
  const kj = bounce(s.t, GC(s, 'january', 5)); if (kj > 0) { ctx.save(); ctx.translate(W / 2, 1810); ctx.scale(kj, kj); exChip(ctx, 'Dry season: 1 January – 31 May', -330, -40, YEL2, INKS, 40); ctx.restore(); }
  brand(ctx);
};

SCENES.S6 = (ctx, s) => {                         // the formula, as a river that splits
  ctx.save(); push(ctx, s, 0.04);
  ctx.fillStyle = '#F3EEDF'; ctx.fillRect(0, 0, W, H);
  const t = s.t; ctx.lineCap = 'round';
  const flow = (pts, w) => { ctx.strokeStyle = '#4A90C2'; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 6; ctx.setLineDash([30, 40]); ctx.lineDashOffset = -t * 120; ctx.stroke(); ctx.setLineDash([]); };
  flow([[540, 330], [540, 900]], 150); flow([[540, 880], [300, 1150], [250, 1500]], 100); flow([[540, 880], [780, 1150], [830, 1500]], 100);
  ctx.restore();
  hand(ctx, s, 'Ganga at Farakka', 650, 330, 0, { size: 60 });
  pole(ctx, 120, 1450, 150); flagIndia(ctx, 125, 1450, 120); pole(ctx, 840, 1450, 150); flagBangladesh(ctx, 845, 1450, 120);
  kt(ctx, 'INDIA', 250, 1620, { font: F.ui(44, 900), color: INKS, align: 'center' }); kt(ctx, 'BANGLADESH', 830, 1620, { font: F.ui(44, 900), color: INKS, align: 'center' });
  hand(ctx, s, '70,000 cusecs or less', W / 2, 560, GC(s, 'seventy', 0.3), { size: 70, align: 'center' });
  slam(ctx, s, '50 : 50', W / 2, 1010, GC(s, 'half', 2.5), { size: 150, color: '#0B4F8A' });
  slam(ctx, s, '35,000 cusecs each', W / 2, 1740, GC(s, 'thirty-five', 6), { size: 74 });
  hand(ctx, s, 'in turns, in the driest weeks', W / 2, 1850, GC(s, 'thirty-five', 6) + 0.6, { size: 54, align: 'center' });
  { const a = eia(s, GC(s, 'cusecs', 1)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; rr(ctx, 270, 660, 540, 60, 14); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.restore(); kt(ctx, 'cusec = cubic foot per second', W / 2, 702, { font: F.ui(32, 700), color: '#333', align: 'center', alpha: a }); } }
  brand(ctx);
};

SCENES.S7 = (ctx, s) => {                         // the deadline
  ctx.save(); push(ctx, s);
  ctx.fillStyle = '#F6EAD7'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#C9A77C'; ctx.fillRect(0, 1500, W, 420);
  ctx.save(); ctx.translate(W / 2, 760); ctx.rotate(Math.sin(s.t * 1.2) * 0.01); ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 24; ctx.fillRect(-300, -280, 600, 600); ctx.shadowBlur = 0;
  ctx.fillStyle = '#C0392B'; ctx.fillRect(-300, -280, 600, 140); kt(ctx, 'DECEMBER 2026', 0, -195, { font: F.ui(56, 900), color: '#FFFFFF', align: 'center' });
  kt(ctx, '12', 0, 140, { font: F.head(300, 800), color: INKS, align: 'center' });
  const rc = span(s.t, GC(s, 'twelfth', 1.5), GC(s, 'twelfth', 1.5) + 0.8); if (rc > 0) { ctx.strokeStyle = '#E5484D'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(0, 40, 200, 170, 0, -1.6, -1.6 + rc * 6.3); ctx.stroke(); }
  ctx.restore();
  figure(ctx, 210, 1800, { s: 1, shirt: '#2E86DE', lower: '#34495E', hat: 'hard', mood: 'worried', look: 1, t: s.t });
  figure(ctx, 870, 1800, { s: 1, shirt: '#F4F1E8', lower: '#2E7D4F', lungi: true, hat: 'gamcha', mood: 'worried', look: -1, t: s.t + 1 });
  ctx.restore();
  hand(ctx, s, 'the treaty ends', W / 2, 330, GC(s, 'ends', 1), { size: 76, align: 'center' });
  slam(ctx, s, 'WHAT COMES NEXT?', W / 2, 1320, GC(s, 'next', 4), { size: 96 });
  brand(ctx);
};

SCENES.S8 = (ctx, s) => { vBase(ctx); camSpace(ctx, CAM_FACE); band(ctx, s, [['PRELIMS TRAP', '#FF6B6B', 60, 'trap'], ['FARAKKA IS IN INDIA', YEL2, 82, 'india']]); };
SCENES.S9 = (ctx, s) => { vBase(ctx); camSpace(ctx, CAM_FACE); band(ctx, s, [['FOLLOW FOR MORE STORIES', '#FFFFFF', 58, -1], ['DECODE UPSC', YEL2, 104, -0.8]]); };
