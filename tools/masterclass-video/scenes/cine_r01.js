// W49 daily reel 1 (Mon 7 Dec): who appoints the Election Commissioners? Cinematic style (cine_kit.js).
// Generic props and figures only: no real judge, minister or building is drawn (decision 54).
//   node render.js <assets> <tl> scenes/short_kit.js,scenes/story_kit.js,scenes/cine_kit.js,scenes/cine_r01.js <out> --size 1080x1920

function ballotBox(ctx, x, y, s = 1) {               // a steel ballot box with a paper going in
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  softShadow(ctx, 0, 40, 330, 0.6);
  box3(ctx, -230, -300, 400, 330, 120, ['#C9CED6', ['#9AA3AE', '#5D6672'], '#6E7682']);
  ctx.fillStyle = '#1B1F26'; ctx.beginPath(); ctx.moveTo(-60, -336); ctx.lineTo(80, -336); ctx.lineTo(96, -346); ctx.lineTo(-44, -346); ctx.closePath(); ctx.fill();   // slot on the lid
  ctx.fillStyle = '#F5D300'; ctx.font = F.ui(44, 900); ctx.textAlign = 'center'; ctx.fillText('BALLOT', -30, -130);
  ctx.restore();
}
function chair(ctx, x, y, s, col, empty) {           // a high-backed bench chair; `empty` = glowing outline only
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (empty) {
    ctx.setLineDash([18, 14]); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,214,120,0.95)'; ctx.shadowColor = 'rgba(255,200,90,1)'; ctx.shadowBlur = 25;
    rr(ctx, -70, -330, 140, 250, 30); ctx.stroke(); ctx.strokeRect(-85, -90, 170, 40); ctx.restore(); return;
  }
  softShadow(ctx, 0, 0, 120, 0.5);
  let g = ctx.createLinearGradient(-70, -330, 70, -80); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]);
  ctx.fillStyle = g; rr(ctx, -70, -330, 140, 250, 30); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; rr(ctx, -52, -310, 34, 200, 16); ctx.fill();                  // highlight
  ctx.fillStyle = col[1]; ctx.fillRect(-85, -90, 170, 40); ctx.fillStyle = '#3A2414'; ctx.fillRect(-70, -50, 18, 50); ctx.fillRect(52, -50, 18, 50);
  ctx.restore();
}
function bench(ctx, y) {                              // long wooden bench front, lit from above
  let g = ctx.createLinearGradient(0, y, 0, y + 330); g.addColorStop(0, '#7A4A2A'); g.addColorStop(1, '#3B2214');
  ctx.fillStyle = g; ctx.fillRect(-40, y, W + 80, 330); ctx.fillStyle = '#A8693E'; ctx.fillRect(-40, y - 26, W + 80, 30);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 6; i++) ctx.fillRect(40 + i * 190, y + 50, 150, 230);
}
function scales(ctx, x, y, s, t) {                   // golden scales of justice, gently swinging
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const a = Math.sin(t * 1.4) * 0.06;
  ctx.strokeStyle = '#E9B949'; ctx.fillStyle = '#E9B949'; ctx.lineWidth = 8; ctx.shadowColor = 'rgba(255,200,90,0.8)'; ctx.shadowBlur = 20;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 170); ctx.stroke(); ctx.fillRect(-50, 165, 100, 14);
  ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(-130, 10); ctx.lineTo(130, 10); ctx.stroke();
  [-130, 130].forEach(px => { ctx.beginPath(); ctx.moveTo(px, 10); ctx.lineTo(px - 40, 90); ctx.moveTo(px, 10); ctx.lineTo(px + 40, 90); ctx.stroke(); ctx.beginPath(); ctx.ellipse(px, 92, 48, 12, 0, 0, Math.PI); ctx.fill(); });
  ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 12, 0, 7); ctx.fill(); ctx.restore();
}

// C1 · the question: a lone ballot box under a warm light in a dark hall
SCENES.C1 = (ctx, s) => {
  cineBg(ctx, '#1A1410', '#2B1E14');
  ctx.save(); dolly(ctx, s, 0.12, W / 2, 1000);
  blurred(ctx, 6, () => { for (let i = 0; i < 5; i++) { ctx.fillStyle = `rgba(120,80,40,${0.25 + 0.1 * (i % 2)})`; ctx.fillRect(i * 230 - 40, 380, 150, 900); } });   // soft pillars behind
  lightCone(ctx, W / 2, 0, 900, 1400, 0.32); glow(ctx, W / 2, 1050, 520, 0.28);
  ctx.fillStyle = '#3A2A1C'; ctx.fillRect(0, 1180, W, H - 1180);
  ballotBox(ctx, W / 2, 1180, 1.25);
  const k = easeOut(span(s.t, 0.4, 1.6));                                                     // a ballot paper slides into the slot
  ctx.save(); ctx.translate(W / 2 + 10, 700 + k * 150); ctx.rotate(-0.08); ctx.globalAlpha = 1 - span(s.t, 1.5, 1.8); ctx.fillStyle = '#FDFBF4'; ctx.fillRect(-90, -120, 180, 150); ctx.fillStyle = '#2E86DE'; ctx.beginPath(); ctx.arc(40, -40, 22, 0, 7); ctx.fill(); ctx.restore();
  dust(ctx, s.t, 60, [200, 200, 680, 1100], 0.7); ctx.restore();
  vignette(ctx, 0.7);
  caption(ctx, s, 'Who chooses the referees of our elections?', 0.3);
};

// C2 · the court: five empty high-backed chairs behind the bench
SCENES.C2 = (ctx, s) => {
  cineBg(ctx, '#2A1B12', '#140D08');
  ctx.save(); dolly(ctx, s, 0.08, W / 2, 900);
  blurred(ctx, 4, () => { ctx.fillStyle = '#4A2E1C'; for (let i = 0; i < 7; i++) ctx.fillRect(i * 170 - 20, 200, 120, 760); });       // panelled wall
  glow(ctx, W / 2, 520, 600, 0.3); scales(ctx, W / 2, 330, 0.9, s.t);
  [-2, -1, 0, 1, 2].forEach((i, n) => chair(ctx, W / 2 + i * 205, 1080, 0.95, ['#8E2B2B', '#4E1414'], false));
  bench(ctx, 1080);
  ctx.restore();
  glowTitle(ctx, s, '5 JUDGES', W / 2, 1230, 0.4, { size: 110 }); glowTitle(ctx, s, 'FROM 8 DECEMBER', W / 2, 1320, 0.8, { size: 60, color: '#FFFFFF' });
  dust(ctx, s.t, 40, [0, 300, W, 900], 0.5); vignette(ctx, 0.6);
  caption(ctx, s, 'A Constitution Bench hears it from tomorrow', 0.3);
};

// C3 · the committee: three chairs, and one empty chair where the CJI used to be
SCENES.C3 = (ctx, s) => {
  cineBg(ctx, '#151A24', '#0C0F15');
  ctx.save(); dolly(ctx, s, 0.06, W / 2, 1000);
  lightCone(ctx, W / 2, 0, 1100, 1300, 0.22, '200,220,255');
  ctx.fillStyle = '#20283A'; ctx.beginPath(); ctx.ellipse(W / 2, 1150, 470, 120, 0, 0, 7); ctx.fill();                      // round table
  ctx.fillStyle = '#2E3A52'; ctx.beginPath(); ctx.ellipse(W / 2, 1130, 470, 120, 0, 0, 7); ctx.fill();
  const lab = [['PM', -330], ['LEADER OF\nOPPOSITION', -110], ['MINISTER', 110]];
  lab.forEach(([t, dx], i) => { const k = easeOut(span(s.t, 0.3 + i * 0.35, 0.9 + i * 0.35)); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; chair(ctx, W / 2 + dx, 1060, 0.8, ['#3B5BA9', '#1E2F5E'], false);
    ctx.font = F.ui(30, 900); ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; t.split('\n').forEach((l, j) => ctx.fillText(l, W / 2 + dx, 760 + j * 36)); ctx.restore(); });
  const ke = span(s.t, 1.5, 2.1); if (ke > 0) { ctx.save(); ctx.globalAlpha = ke; chair(ctx, W / 2 + 330, 1060, 0.8, null, true); ctx.font = F.ui(34, 900); ctx.fillStyle = '#FFD98A'; ctx.textAlign = 'center'; ctx.fillText('CJI?', W / 2 + 330, 760); ctx.restore(); }
  dust(ctx, s.t, 35, [100, 300, 880, 900], 0.45); ctx.restore();
  glowTitle(ctx, s, '2023 LAW', W / 2, 520, 0.2, { size: 96, color: '#DCE8FF', glow: 'rgba(150,190,255,0.9)' });
  vignette(ctx, 0.65);
  caption(ctx, s, 'Three chairs on the panel, and one left empty', 0.3);
};

// C4 · brand reveal
SCENES.C4 = (ctx, s) => { logoReveal(ctx, s, 0); caption(ctx, s, 'Decode UPSC with Mounika', 1.6); };
