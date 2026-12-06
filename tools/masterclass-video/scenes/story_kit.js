// Cartoon story-reel kit (owner decision 54, 6 Dec 2026): Shorts/reels only. Our own canvas drawings, no AI images.
// Generic figures only (farmer, engineer, officer): never a real person. National flags drawn to their true design.
// Load after short_kit.js:  scenes/short_kit.js,scenes/story_kit.js,scenes/<reel>.js   --size 1080x1920
const INKS = '#1A1A1A', PAPER = '#FFFDF6';

// ---------- the "camera" ----------
function push(ctx, s, k = 0.05) { const z = 1 + k * easeOut(s.p ?? 0); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); }
function grey(ctx, a) { if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = a; ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// ---------- backdrops ----------
function sky(ctx, top = '#8FD3F4', bot = '#DFF3FB', h = H * 0.55) { const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, h + 2); }
function cloud(ctx, x, y, s = 1) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.92)'; [[0, 0, 60], [55, -20, 70], [120, 0, 55], [60, 20, 60]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, 7); ctx.fill(); }); ctx.restore(); }
function ground(ctx, y, col = '#B9D98A', col2 = '#9CC56B') { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, col); g.addColorStop(1, col2); ctx.fillStyle = g; ctx.fillRect(0, y, W, H - y); }
function hills(ctx, y, col = '#7FB069') { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, y); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, y - 40 - 35 * Math.sin(x / 140)); ctx.lineTo(W, y + 10); ctx.lineTo(0, y + 10); ctx.fill(); ctx.restore(); }
function water(ctx, y, h, t, col = '#4A90C2', col2 = '#2F6E9E') {
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, col); g.addColorStop(1, col2); ctx.fillStyle = g; ctx.fillRect(0, y, W, h);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { const x = ((i * 220 + r * 90 + t * 40 * (r % 2 ? 1 : -1)) % (W + 200)) - 100, yy = y + 30 + r * h / 5;
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + 25, yy - 10, x + 50, yy); ctx.stroke(); }
  ctx.restore();
}
function palm(ctx, x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#7A5230'; ctx.lineWidth = 22; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(25, -160, 10, -330); ctx.stroke();
  ctx.translate(10, -330); ctx.rotate(Math.sin(t * 1.3) * 0.04); ctx.fillStyle = '#3C8D2F';
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.rotate(-Math.PI + i * Math.PI / 6.5 - 0.1); ctx.beginPath(); ctx.ellipse(85, 0, 95, 20, 0.15, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function bush(ctx, x, y, s = 1, col = '#4E9A3A') { ctx.save(); ctx.fillStyle = col; [[0, 0, 40], [40, -15, 45], [85, 0, 38]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, 7); ctx.fill(); }); ctx.restore(); }
function sign(ctx, x, y, lines, o = {}) {           // a wooden board on a post, lines of text
  ctx.save(); ctx.font = F.ui(o.size || 30, 900); const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 44, h = lines.length * ((o.size || 30) + 10) + 26;
  ctx.fillStyle = '#6B4423'; ctx.fillRect(x + w / 2 - 7, y + h - 4, 14, o.post ?? 90);
  rr(ctx, x, y, w, h, 8); ctx.fillStyle = o.bg || '#F4E3C1'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#6B4423'; ctx.stroke();
  lines.forEach((l, i) => kt(ctx, l, x + w / 2, y + 22 + (i + 0.75) * ((o.size || 30) + 10) - 6, { font: F.ui(o.size || 30, 900), color: o.ink || '#3B2410', align: 'center' }));
  ctx.restore();
}

// ---------- a generic figure (round head, simple body) ----------
// o: { s, skin, shirt, lower, hat:'hard'|'gamcha'|null, mood:'happy'|'worried'|'neutral', look:-1..1, armL, armR (radians), t, walk }
function figure(ctx, x, y, o = {}) {
  const s = o.s || 1, t = o.t || 0, bob = o.walk ? Math.abs(Math.sin(t * 6)) * 6 : Math.sin(t * 2) * 2;
  ctx.save(); ctx.translate(x, y - bob); ctx.scale(s, s); ctx.lineCap = ctx.lineJoin = 'round';
  const skin = o.skin || '#E8B98A', line = (w) => { ctx.lineWidth = w; ctx.strokeStyle = INKS; };
  // legs
  const sw = o.walk ? Math.sin(t * 6) * 0.35 : 0;
  [[-18, sw], [18, -sw]].forEach(([dx, a]) => { ctx.save(); ctx.translate(dx, -120); ctx.rotate(a); ctx.fillStyle = o.lower || '#3B4A6B'; ctx.fillRect(-13, 0, 26, 112); line(4); ctx.strokeRect(-13, 0, 26, 112);
    ctx.fillStyle = '#2B2B2B'; ctx.beginPath(); ctx.ellipse(6, 116, 20, 9, 0, 0, 7); ctx.fill(); ctx.restore(); });
  if (o.lungi) { ctx.fillStyle = o.lower; ctx.beginPath(); ctx.moveTo(-40, -130); ctx.lineTo(40, -130); ctx.lineTo(48, -20); ctx.lineTo(-48, -20); ctx.closePath(); ctx.fill(); line(4); ctx.stroke(); }
  // body
  ctx.fillStyle = o.shirt || '#D9534F'; rr(ctx, -48, -250, 96, 135, 26); ctx.fill(); line(4); ctx.stroke();
  // arms
  [[-44, o.armL ?? 0.25, 1], [44, o.armR ?? -0.25, -1]].forEach(([dx, a]) => { ctx.save(); ctx.translate(dx, -235); ctx.rotate(a); ctx.fillStyle = o.shirt || '#D9534F'; rr(ctx, -12, 0, 24, 100, 12); ctx.fill(); line(4); ctx.stroke();
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, 106, 14, 0, 7); ctx.fill(); line(3); ctx.stroke(); ctx.restore(); });
  // head
  const lx = (o.look || 0) * 8; ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, -305, 58, 0, 7); ctx.fill(); line(4); ctx.stroke();
  ctx.fillStyle = INKS; ctx.beginPath(); ctx.arc(-20 + lx, -312, 6.5, 0, 7); ctx.arc(20 + lx, -312, 6.5, 0, 7); ctx.fill();
  line(4); ctx.beginPath();
  if (o.mood === 'worried') { ctx.moveTo(-34 + lx, -338); ctx.lineTo(-10 + lx, -330); ctx.moveTo(34 + lx, -338); ctx.lineTo(10 + lx, -330); ctx.moveTo(-14 + lx, -278); ctx.quadraticCurveTo(lx, -290, 14 + lx, -278); }
  else if (o.mood === 'happy') { ctx.moveTo(-18 + lx, -288); ctx.quadraticCurveTo(lx, -270, 18 + lx, -288); }
  else { ctx.moveTo(-12 + lx, -283); ctx.lineTo(12 + lx, -283); }
  ctx.stroke();
  if (o.hat === 'hard') { ctx.fillStyle = '#F5C518'; ctx.beginPath(); ctx.arc(0, -330, 56, Math.PI, 0); ctx.fill(); line(4); ctx.stroke(); ctx.fillRect(-72, -334, 144, 14); ctx.strokeRect(-72, -334, 144, 14); }
  if (o.hat === 'gamcha') { ctx.fillStyle = '#E94F37'; ctx.beginPath(); ctx.ellipse(0, -350, 60, 22, 0, 0, 7); ctx.fill(); line(3); ctx.stroke(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-50, -352); ctx.lineTo(50, -352); ctx.stroke(); }
  if (o.sweat) { ctx.fillStyle = '#7CC6F2'; ctx.beginPath(); ctx.moveTo(66, -350); ctx.quadraticCurveTo(80, -325, 66, -318); ctx.quadraticCurveTo(52, -325, 66, -350); ctx.fill(); }
  ctx.restore();
}

// ---------- props ----------
function flagIndia(ctx, x, y, w) {
  const h = w * 2 / 3, b = h / 3; ctx.save(); ctx.fillStyle = '#FF9933'; ctx.fillRect(x, y, w, b); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y + b, w, b); ctx.fillStyle = '#138808'; ctx.fillRect(x, y + 2 * b, w, b);
  const cx = x + w / 2, cy = y + h / 2, r = b * 0.42; ctx.strokeStyle = '#000080'; ctx.lineWidth = Math.max(1.5, w / 160); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
  ctx.lineWidth = Math.max(1, w / 320); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); ctx.stroke(); }
  ctx.fillStyle = '#000080'; ctx.beginPath(); ctx.arc(cx, cy, r * 0.18, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.restore();
}
function flagBangladesh(ctx, x, y, w) {   // 10:6, red disc of radius 1/5 of length, centred at 9/20 of the length
  const h = w * 0.6; ctx.save(); ctx.fillStyle = '#006A4E'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#F42A41'; ctx.beginPath(); ctx.arc(x + w * 0.45, y + h / 2, w * 0.2, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.restore();
}
function pole(ctx, x, y, h) { ctx.save(); ctx.fillStyle = '#8A8A8A'; ctx.fillRect(x - 5, y, 10, h); ctx.restore(); }
function ship(ctx, x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.5) * 3); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.fillStyle = '#C0392B'; ctx.beginPath(); ctx.moveTo(-230, -30); ctx.lineTo(230, -30); ctx.lineTo(190, 40); ctx.lineTo(-200, 40); ctx.closePath(); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INKS; ctx.stroke();
  ctx.fillStyle = '#F2F2F2'; ctx.fillRect(-210, -60, 420, 30); ctx.strokeRect(-210, -60, 420, 30);
  const cc = ['#2E86DE', '#F5B041', '#27AE60', '#8E44AD', '#E67E22'];
  for (let i = 0; i < 5; i++) { ctx.fillStyle = cc[i]; ctx.fillRect(-150 + i * 62, -115, 56, 55); ctx.strokeRect(-150 + i * 62, -115, 56, 55); }
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(150, -165, 60, 105); ctx.strokeRect(150, -165, 60, 105); ctx.fillStyle = '#5DADE2'; ctx.fillRect(160, -150, 40, 16);
  ctx.restore();
}
function crane(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#E67E22'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -380); ctx.lineTo(-220, -380); ctx.moveTo(0, -380); ctx.lineTo(70, -380); ctx.moveTo(0, -300); ctx.lineTo(-150, -380); ctx.stroke();
  ctx.lineWidth = 3; ctx.strokeStyle = INKS; ctx.beginPath(); ctx.moveTo(-180, -380); ctx.lineTo(-180, -250); ctx.stroke(); ctx.restore(); }
function barrage(ctx, x, y, w, t) {              // deck + piers + open gates with white water
  const n = 9, gw = w / n; ctx.save();
  ctx.fillStyle = '#CFCFCF'; ctx.fillRect(x, y - 70, w, 40); ctx.lineWidth = 4; ctx.strokeStyle = INKS; ctx.strokeRect(x, y - 70, w, 40);
  for (let i = 0; i <= n; i++) { ctx.fillStyle = '#B5B5B5'; ctx.fillRect(x + i * gw - 14, y - 30, 28, 130); ctx.strokeRect(x + i * gw - 14, y - 30, 28, 130); }
  for (let i = 0; i < n; i++) { const gx = x + i * gw + 14, ww = gw - 28; ctx.fillStyle = '#7F8C8D'; ctx.fillRect(gx, y - 30, ww, 30);
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; for (let k = 0; k < 3; k++) { const yy = y + 10 + ((t * 120 + k * 33 + i * 7) % 90); ctx.fillRect(gx + 6 + k * ww / 3, yy, ww / 4, 10); } }
  ctx.fillStyle = '#E74C3C'; for (let i = 0; i < n; i += 2) ctx.fillRect(x + i * gw - 4, y - 100, 8, 30);
  ctx.restore();
}
function crackedField(ctx, y, h) { ctx.save(); ctx.fillStyle = '#D8B47A'; ctx.fillRect(0, y, W, h); ctx.strokeStyle = '#8B6B3E'; ctx.lineWidth = 4;
  for (let i = 0; i < 26; i++) { let px = (i * 167) % W, py = y + 20 + (i * 97) % (h - 40); ctx.beginPath(); ctx.moveTo(px, py); for (let k = 0; k < 4; k++) { px += 30 + (k * 17 + i * 13) % 40 - 20; py += (k % 2 ? -1 : 1) * (12 + (i * 7) % 18); ctx.lineTo(px, py); } ctx.stroke(); }
  ctx.restore(); }
function sun(ctx, x, y, r, t) { ctx.save(); ctx.fillStyle = '#FFC93C'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#FFC93C'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * 0.2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * (r + 15), y + Math.sin(a) * (r + 15)); ctx.lineTo(x + Math.cos(a) * (r + 45), y + Math.sin(a) * (r + 45)); ctx.stroke(); } ctx.restore(); }

// ---------- words ----------
// a handwritten line that writes itself (left to right) from `at`; ≤ 8 words (§6.2)
function hand(ctx, s, str, x, y, at, o = {}) {
  const k = span(s.t, at, at + (o.dur || 0.9)); if (k <= 0) return; ctx.save(); ctx.font = F.hand(o.size || 64, 700); const w = ctx.measureText(str).width, x0 = o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 20, y - (o.size || 64) * 1.2, (w + 40) * k, (o.size || 64) * 1.8); ctx.clip();
  ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = o.halo || 'rgba(255,255,255,0.95)'; ctx.strokeText(str, x0, y); ctx.fillStyle = o.color || INKS; ctx.fillText(str, x0, y); ctx.restore();
}
// a big bold keyword that slams in (the reference's "HINDU MUTT" style): dark red with a white edge and a shadow
function slam(ctx, s, str, x, y, at, o = {}) {
  const k = bounce(s.t, at, 0.45); if (k <= 0) return; const size = o.size || 96;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot ?? -0.03); ctx.font = `900 ${size}px Inter`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.lineWidth = 18; ctx.strokeStyle = o.edge || '#FFFFFF'; ctx.strokeText(str, 0, 0); ctx.shadowColor = 'transparent';
  ctx.fillStyle = o.color || '#8B1A1A'; ctx.fillText(str, 0, 0); ctx.restore();
}
// the white "In 1975" year flash (handwritten), shown from `a` to `b`
function yearFlash(ctx, s, word, year, a, b) {
  if (s.t < a || s.t > b) return false; ctx.save(); ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
  const k = span(s.t, a, a + 0.5); kt(ctx, word, W / 2, H * 0.36, { font: F.hand(120, 700), color: INKS, align: 'center' });
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * Math.min(1, k * 1.2 + 0.05), H); ctx.clip(); kt(ctx, year, W / 2, H * 0.52, { font: F.hand(300, 700), color: INKS, align: 'center' }); ctx.restore();
  ctx.restore(); return true;
}
function brand(ctx) {                          // channel mark, kept away from the reel UI (bottom-right buttons)
  exLogo(ctx, 90, 120, 50); kt(ctx, '@decodeupscwithmounika', 160, 132, { font: F.ui(30, 800), color: '#FFFFFF', shadow: 8 });
}
