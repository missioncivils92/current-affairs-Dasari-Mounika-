// Cinematic reel kit (owner, 6 Dec 2026: "edit in this format, lively", after a cinematic animated story ad).
// Our own canvas drawings, no AI images: warm light cones, floating dust, depth blur, slow camera moves,
// one short white caption line at the bottom (never more than about 8 words, §6.2) and a glowing logo reveal.
// Load after short_kit.js and story_kit.js; render with --size 1080x1920.

function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function cineBg(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function dolly(ctx, s, k = 0.08, cx = W / 2, cy = H * 0.45) { const z = 1 + k * easeInOut(s.p ?? 0); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function easeInOut(p) { return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
// a cone of warm light from (x, y) downwards, widening to `w` at depth `d`
function lightCone(ctx, x, y, w, d, a = 0.35, col = '255,214,150') {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(0, y, 0, y + d); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.lineTo(x + 30, y); ctx.lineTo(x + w / 2, y + d); ctx.lineTo(x - w / 2, y + d); ctx.closePath(); ctx.fill(); ctx.restore();
}
function glow(ctx, x, y, r, a = 0.5, col = '255,200,120') {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
}
function dust(ctx, t, n = 40, box = [0, 0, W, H], a = 0.55) {     // slow floating specks caught in the light
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const x = box[0] + ((rnd(i) * box[2] + t * (8 + rnd(i + 9) * 14)) % box[2]), y = box[1] + ((rnd(i + 3) * box[3] - t * (6 + rnd(i + 5) * 10) + box[3] * 10) % box[3]);
    const r = 1.5 + rnd(i + 7) * 3.5, tw = 0.5 + 0.5 * Math.sin(t * 2 + i);
    ctx.fillStyle = `rgba(255,236,200,${a * tw})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
function vignette(ctx, k = 0.65) { const g = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.2, W / 2, H * 0.5, H * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function softShadow(ctx, x, y, w, a = 0.45) { ctx.save(); const g = ctx.createRadialGradient(x, y, 0, x, y, w); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.scale(1, 0.22); ctx.beginPath(); ctx.arc(x, y / 0.22, w, 0, 7); ctx.fill(); ctx.restore(); }
function blurred(ctx, px, fn) { ctx.save(); ctx.filter = `blur(${px}px)`; fn(); ctx.restore(); }
// a box with lit top, front and side faces (gives depth to simple props)
function box3(ctx, x, y, w, h, d, cols) {
  const [top, front, side] = cols; ctx.save();
  let g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, front[0]); g.addColorStop(1, front[1]); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = top; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + d, y - d * 0.6); ctx.lineTo(x + w + d, y - d * 0.6); ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = side; ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w + d, y - d * 0.6); ctx.lineTo(x + w + d, y + h - d * 0.6); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// the one-line white caption, low on the frame like a film subtitle (keyword length)
function caption(ctx, s, text, at = 0.2, until = 99) {
  const a = Math.min(span(s.t, at, at + 0.35), 1 - span(s.t, until - 0.3, until)); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.font = F.ui(50, 700); ctx.textAlign = 'center'; ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 3;
  const lines = wrap(ctx, text, W - 160); lines.forEach((l, i) => ctx.fillText(l, W / 2, 1560 - (lines.length - 1 - i) * 64)); ctx.restore();
}
// glowing label that lands on a word (title card inside the scene)
function glowTitle(ctx, s, text, x, y, at, o = {}) {
  const k = easeOut(span(s.t, at, at + 0.6)); if (k <= 0) return; const size = o.size || 84;
  ctx.save(); ctx.globalAlpha = k; ctx.translate(x, y + (1 - k) * 30); ctx.font = F.head(size, 900); ctx.textAlign = 'center';
  ctx.shadowColor = o.glow || 'rgba(255,200,90,0.9)'; ctx.shadowBlur = 40; ctx.fillStyle = o.color || '#FFE7A8'; ctx.fillText(text, 0, 0);
  ctx.shadowBlur = 0; ctx.fillText(text, 0, 0); ctx.restore();
}
// the brand reveal: a comet of light draws the yellow swoosh, then the name settles in
function logoReveal(ctx, s, t0 = 0) {
  cineBg(ctx, '#20242C', '#14171C'); const t = s.t - t0;
  for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = 0.05; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 300 + i * 260 + Math.sin(i) * 40, W, 2); ctx.restore(); }   // chalkboard texture lines
  const cx = W / 2, cy = 900, k = easeInOut(span(t, 0.2, 1.4));
  const P = u => [cx - 330 + 660 * u, cy + 120 + Math.sin(u * Math.PI) * 70];                 // the smile-shaped swoosh under the name
  if (k > 0) {
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#F5D300'; ctx.lineWidth = 16; ctx.shadowColor = 'rgba(245,211,0,0.9)'; ctx.shadowBlur = 30;
    ctx.beginPath(); for (let u = 0; u <= k; u += 0.01) { const [x, y] = P(u); u === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
    if (k < 1) { const [x, y] = P(k); glow(ctx, x, y, 140, 0.9, '255,220,120'); glow(ctx, x, y, 40, 1, '255,255,255'); }
  }
  const a = easeOut(span(t, 0.9, 1.7)); if (a > 0) {
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.font = F.head(150, 900); ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(255,255,255,0.5)'; ctx.shadowBlur = 30;
    ctx.fillText('DECODE', cx, cy - 40); ctx.font = F.ui(64, 800); ctx.fillStyle = '#F5D300'; ctx.shadowBlur = 0; ctx.fillText('UPSC  ·  with Mounika', cx, cy + 50); ctx.restore();
    exLogo(ctx, cx, cy - 330, 90, a);
  }
  dust(ctx, s.t, 30, [0, 400, W, 1000], 0.35); vignette(ctx, 0.55);
}
// [FACE] row of a cinematic reel: the camera fills the top 1080×1500 (compose lays it in); a keyword band sits below.
// trap = true turns the band alert red (§6.5: red only for Prelims Trap cards).
function faceBand(ctx, s, lines, trap = false) {
  vBase(ctx); camSpace(ctx, CAM_FACE);
  ctx.fillStyle = trap ? 'rgba(60,8,12,0.96)' : 'rgba(11,8,32,0.94)'; ctx.fillRect(0, CAM_FACE, W, H - CAM_FACE);
  ctx.fillStyle = trap ? '#E5484D' : '#F5D300'; ctx.fillRect(0, CAM_FACE, W, 10);
  let y = CAM_FACE + 60;
  lines.forEach(([t, col, size, at], i) => {
    y += size + 30; const yy = y, k = bounce(s.t, (at ?? 0.2 + i * 0.5) - 0.1); if (k <= 0) return;
    ctx.save(); ctx.translate(W / 2, yy - size * 0.35); ctx.scale(k, k);
    kt(ctx, t, 0, size * 0.35, { font: F.ui(size, 900), color: col, align: 'center' }); ctx.restore();
  });
}
// a small chip that slides in mid-scene with a second fact (keeps long rows moving)
function factChip(ctx, s, text, y, at, col = '#F5D300') {
  const k = easeOut(span(s.t, at, at + 0.5)); if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = k; ctx.font = F.ui(40, 900); const w = ctx.measureText(text).width + 70, x = (W - w) / 2 + (1 - k) * 80;
  ctx.fillStyle = 'rgba(10,12,18,0.82)'; rr(ctx, x, y, w, 76, 38); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; rr(ctx, x, y, w, 76, 38); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.fillText(text, x + w / 2, y + 52); ctx.restore();
}
