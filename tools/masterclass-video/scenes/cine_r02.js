// W49 daily reel 2 (Mon 7 Dec): the strongest El Niño on record and our monsoon. Cinematic style (cine_kit.js).
// Schematic ocean and sky only; no map outline of India is drawn (Survey of India rule, §6.1).
//   node render.js <assets> <tl> scenes/short_kit.js,scenes/story_kit.js,scenes/cine_kit.js,scenes/cine_r02.js <out> --size 1080x1920

function sea(ctx, y, t, top = '#0E3A5C', bot = '#041726') {   // a gently moving sea surface
  const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, y + Math.sin(x / 90 + t * 1.3) * 10); ctx.lineTo(W, H); ctx.fill();
  ctx.strokeStyle = 'rgba(160,210,255,0.18)'; ctx.lineWidth = 2; for (let j = 1; j < 6; j++) { ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, y + j * 60 + Math.sin(x / 70 + t * 1.6 + j) * 6); ctx.stroke(); }
}
function cloud(ctx, x, y, s, a = 1, col = '#C9D4E0') { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.translate(x, y); ctx.scale(s, s);
  [[-90, 10, 70], [-30, -30, 90], [50, -10, 80], [110, 20, 60], [0, 30, 80]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(dx, dy, r, 0, 7); ctx.fill(); }); ctx.restore(); }
function rain(ctx, x, w, y0, y1, t, n, a) { ctx.save(); ctx.strokeStyle = `rgba(170,210,255,${a})`; ctx.lineWidth = 3;
  for (let i = 0; i < n; i++) { const xx = x + rnd(i) * w, yy = y0 + ((rnd(i + 4) * (y1 - y0) + t * 600) % (y1 - y0)); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - 6, yy + 30); ctx.stroke(); } ctx.restore(); }

SCENES.R2H = (ctx, s) => faceBand(ctx, s, [['STRONGEST EL NIÑO EVER', '#F5D300', 64], ['WHAT ABOUT OUR MONSOON?', '#FFFFFF', 56]]);

// P1 · WMO, 3 Dec: a thermometer rises out of a warming sea
SCENES.R2P1 = (ctx, s) => {
  const k = easeInOut(span(s.t, 0.5, 4));
  cineBg(ctx, '#1A0F14', '#2C1410'); ctx.save(); dolly(ctx, s, 0.08, W / 2, 1000);
  glow(ctx, W / 2, 1150, 700, 0.2 + 0.25 * k, '255,120,60'); sea(ctx, 1150, s.t, `rgb(${30 + 120 * k},${58 - 20 * k},${92 - 50 * k})`, '#1A0A08');
  const x = W / 2, top = 420, bot = 1050, lvl = bot - 60 - (bot - top - 120) * k;     // thermometer
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; rr(ctx, x - 40, top, 80, bot - top, 40); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5; rr(ctx, x - 40, top, 80, bot - top, 40); ctx.stroke();
  ctx.fillStyle = '#E5484D'; ctx.shadowColor = 'rgba(255,80,60,0.9)'; ctx.shadowBlur = 30; rr(ctx, x - 22, lvl, 44, bot - lvl, 22); ctx.fill(); ctx.beginPath(); ctx.arc(x, bot + 30, 70, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
  for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(x + 50, top + 60 + i * 70, 30, 4); }
  dust(ctx, s.t, 40, [0, 300, W, 900], 0.4); ctx.restore();
  glowTitle(ctx, s, 'STRONGEST', W / 2, 260, 1.5, { size: 100, color: '#FFD0B0', glow: 'rgba(255,110,60,0.9)' }); glowTitle(ctx, s, 'SINCE 1950', W / 2, 350, 2.2, { size: 70, color: '#FFFFFF', glow: 'rgba(255,110,60,0.9)' });
  factChip(ctx, s, 'WMO · 3 DECEMBER', 1330, 0.8, '#FFB08A'); vignette(ctx, 0.65); caption(ctx, s, 'WMO: the strongest since records began', 0.3);
};

// P2 · until at least March 2027: calendar pages fly off
SCENES.R2P2 = (ctx, s) => {
  cineBg(ctx, '#14161E', '#0B0C11'); ctx.save(); dolly(ctx, s, 0.08, W / 2, 900); lightCone(ctx, W / 2, 0, 900, 1300, 0.25); glow(ctx, W / 2, 850, 450, 0.25);
  const M = ['DEC 2026', 'JAN 2027', 'FEB 2027', 'MAR 2027'], step = 1.1, t0 = 0.8;
  const idx = Math.min(3, Math.max(0, Math.floor((s.t - t0) / step))), fp = s.t < t0 ? 0 : ((s.t - t0) % step) / step;
  const page = (m, dx, dy, rot, a) => { ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2 + dx, 860 + dy); ctx.rotate(rot); softShadow(ctx, 0, 300, 280, 0.5);
    ctx.fillStyle = '#FBF7EE'; rr(ctx, -260, -280, 520, 560, 24); ctx.fill(); ctx.fillStyle = m === 'MAR 2027' ? '#E5484D' : '#2E3A52'; rr(ctx, -260, -280, 520, 130, 24); ctx.fill(); ctx.fillRect(-260, -180, 520, 30);
    ctx.fillStyle = '#FFFFFF'; ctx.font = F.head(70, 900); ctx.textAlign = 'center'; ctx.fillText(m, 0, -190);
    ctx.fillStyle = '#C9CED6'; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) ctx.fillRect(-220 + c * 75, -110 + r * 90, 55, 55); ctx.restore(); };
  page(M[idx], 0, 0, 0, 1);
  if (idx < 3 && s.t >= t0 && fp > 0.55) { const u = (fp - 0.55) / 0.45; page(M[idx], u * 700, -u * 300, u * 0.6, 1 - u); }
  ctx.restore();
  glowTitle(ctx, s, 'TILL AT LEAST', W / 2, 330, 0.3, { size: 70, color: '#FFFFFF' }); glowTitle(ctx, s, 'MARCH 2027', W / 2, 430, t0 + 3 * step, { size: 100 });
  dust(ctx, s.t, 30, [0, 300, W, 1000], 0.4); vignette(ctx, 0.6); caption(ctx, s, 'El Niño conditions likely till March 2027', 0.3);
};

// P3 · the warm pool: a schematic Pacific cross-section, warm water piling up in the east near South America
SCENES.R2P3 = (ctx, s) => {
  const k = easeInOut(span(s.t, 0.6, 4.5)); cineBg(ctx, '#0E1726', '#08101C'); ctx.save(); dolly(ctx, s, 0.05, W / 2, 1000);
  sea(ctx, 820, s.t, '#123E66', '#06182A');
  const cx = 300 + 480 * k; const g = ctx.createRadialGradient(cx, 900, 20, cx, 900, 420); g.addColorStop(0, 'rgba(255,90,50,0.85)'); g.addColorStop(0.5, 'rgba(255,150,60,0.45)'); g.addColorStop(1, 'rgba(255,150,60,0)');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, 820, W, 600); ctx.restore();
  ctx.fillStyle = '#3B3020'; ctx.beginPath(); ctx.moveTo(W, 700); ctx.lineTo(W - 90, 760); ctx.lineTo(W - 120, 1400); ctx.lineTo(W, 1400); ctx.fill();   // land edge, east
  ctx.fillStyle = '#2E3524'; ctx.beginPath(); ctx.moveTo(0, 720); ctx.lineTo(70, 780); ctx.lineTo(90, 1400); ctx.lineTo(0, 1400); ctx.fill();               // land edge, west
  ctx.restore();
  ctx.font = F.ui(34, 900); ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'left'; ctx.fillText('← ASIA', 30, 660); ctx.textAlign = 'right'; ctx.fillText('PERU →', W - 30, 660);
  ctx.textAlign = 'center'; ctx.font = F.ui(32, 800); ctx.fillStyle = '#A9C8FF'; ctx.fillText('PACIFIC OCEAN', W / 2, 1300);
  glowTitle(ctx, s, 'WARM WATER', W / 2, 360, 1.2, { size: 100, color: '#FFD0B0', glow: 'rgba(255,110,60,0.9)' }); glowTitle(ctx, s, 'CENTRAL & EASTERN PACIFIC', W / 2, 450, 2.0, { size: 50, color: '#FFFFFF' });
  vignette(ctx, 0.6); caption(ctx, s, 'The eastern Pacific turns unusually warm', 0.3);
};

// P4 · the Walker loop weakens and the rain cloud over our side shrinks
SCENES.R2P4 = (ctx, s) => {
  const wk = easeInOut(span(s.t, 0.5, 0.5 + 4)); cineBg(ctx, '#0E1726', '#08101C');
  ctx.save(); dolly(ctx, s, 0.05, W / 2, 1000); sea(ctx, 1150, s.t, '#123E66', '#06182A');
  const a = 1 - 0.7 * wk; ctx.save(); ctx.strokeStyle = `rgba(245,211,0,${a})`; ctx.lineWidth = 14 - 8 * wk; ctx.setLineDash(wk > 0.3 ? [30, 22] : []); ctx.lineDashOffset = -s.t * 120 * (1 - 0.7 * wk);
  ctx.shadowColor = 'rgba(245,211,0,0.8)'; ctx.shadowBlur = 25 * a; ctx.beginPath(); ctx.ellipse(W / 2, 760, 380, 260, 0, 0, 7); ctx.stroke(); ctx.restore();   // the circulation loop
  const ar = (x, y, r) => { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(r); ctx.fillStyle = '#F5D300'; ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(-18, -20); ctx.lineTo(-18, 20); ctx.fill(); ctx.restore(); };
  ar(W / 2, 500, Math.PI); ar(W / 2, 1020, 0); ar(W / 2 - 380, 760, -Math.PI / 2); ar(W / 2 + 380, 760, Math.PI / 2);
  const cs = 1.25 - 0.6 * wk; cloud(ctx, 210, 520, cs, 1, '#B8C4D2'); rain(ctx, 110, 220 * cs, 600, 1150, s.t, Math.round(40 * (1 - 0.8 * wk)), 0.7);
  ctx.restore();
  ctx.font = F.ui(32, 900); ctx.textAlign = 'center'; ctx.fillStyle = '#A9C8FF'; ctx.fillText('RISING AIR · RAIN', 210, 1240); ctx.fillText('SINKING AIR · DRY', W - 210, 1240);
  ctx.font = F.ui(30, 800); ctx.fillStyle = '#FFFFFF'; ctx.fillText('OUR SIDE (WEST)', 210, 1290); ctx.fillText('EAST PACIFIC', W - 210, 1290);
  glowTitle(ctx, s, 'WALKER CIRCULATION', W / 2, 300, 0.3, { size: 80 }); factChip(ctx, s, 'WEAKENS IN AN EL NIÑO YEAR', 1340, 0.5 + 1.5, '#FFB08A');
  vignette(ctx, 0.6); caption(ctx, s, 'The rain-bringing wind loop weakens', 0.3);
};

// P5 · a dry field under a thin monsoon; a positive IOD brings some rain back
SCENES.R2P5 = (ctx, s) => {
  const iod = easeInOut(span(s.t, 5.6, 5.6 + 2.5));
  cineBg(ctx, '#2A2218', '#3A2A18'); ctx.save(); dolly(ctx, s, 0.07, W / 2, 1000);
  ctx.save(); ctx.globalAlpha = iod; cineBg(ctx, '#1E2632', '#2B2A22'); ctx.restore();
  glow(ctx, 860, 420, 300, 0.45 * (1 - iod), '255,200,120');                                          // harsh sun fading as clouds come
  const f = ctx.createLinearGradient(0, 1080, 0, H); f.addColorStop(0, '#8A6A3C'); f.addColorStop(1, '#4A3620'); ctx.fillStyle = f; ctx.fillRect(0, 1080, W, H - 1080);
  ctx.strokeStyle = 'rgba(40,24,10,0.6)'; ctx.lineWidth = 3; for (let i = 0; i < 26; i++) { const x = rnd(i) * W, y = 1120 + rnd(i + 2) * 400; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 40 - rnd(i + 5) * 80, y + 30); ctx.lineTo(x + 70 - rnd(i + 6) * 100, y + 50); ctx.stroke(); }   // cracked soil
  for (let i = 0; i < 9; i++) { const x = 90 + i * 115, h = 50 + 70 * iod; ctx.strokeStyle = iod > 0.4 ? '#5E8C3A' : '#8F8A4A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, 1180); ctx.quadraticCurveTo(x + 12, 1180 - h * 0.6, x + 4, 1180 - h); ctx.stroke(); }   // crop rows
  cloud(ctx, 320, 480, 0.8, 0.8, '#C9D4E0'); cloud(ctx, 380 + 300 * iod, 560, 1.1 * iod, iod, '#9FB2C8'); rain(ctx, 300, 500 * iod, 620, 1170, s.t, Math.round(40 * iod), 0.6);
  ctx.restore();
  glowTitle(ctx, s, 'WEAKER MONSOON', W / 2, 300, 0.4, { size: 90, color: '#FFD0B0', glow: 'rgba(255,140,60,0.9)' });
  factChip(ctx, s, '+ POSITIVE IOD CAN SOFTEN IT', 1340, 5.6 + 0.3, '#7FD3FF');
  vignette(ctx, 0.6); caption(ctx, s, 'Often a weaker monsoon for India', 0.3, 5.6); caption(ctx, s, 'Indian Ocean Dipole: a possible cushion', 5.6 + 0.3);
};
SCENES.R2T = (ctx, s) => faceBand(ctx, s, [['PRELIMS TRAP', '#FFB4B6', 50], ['EL NIÑO = WARM PACIFIC', '#FFFFFF', 62], ['LA NIÑA = COOL PHASE', '#7FD3FF', 56]], true);
SCENES.C4 = SCENES.C4 || ((ctx, s) => { logoReveal(ctx, s, 0); caption(ctx, s, 'Decode UPSC with Mounika', 1.6); });
