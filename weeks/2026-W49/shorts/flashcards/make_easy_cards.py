# Easy flash cards (owner, 7 Dec 2026: "more good ones please which has to be understood easily").
# One idea per card: a short question, a drawn diagram, the answer in plain words, and a memory trick.
# Output: easy-cards/card-01.png ... (1080x1350, phone / Telegram / Instagram) + Easy-Flash-Cards-EC-and-El-Nino.pdf
#   python3 make_easy_cards.py
import html, subprocess, pathlib

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE / 'easy-cards'; OUT.mkdir(exist_ok=True)
Y, RED, BLUE, TEAL, SL, WH = '#F5D300', '#E5484D', '#4A90C2', '#2BB3A3', '#1E2228', '#FFFFFF'
WARM, COOL = '#F08A4B', '#5DA9E9'

# ---------- tiny SVG helpers (diagram panel is 960 x 560) ----------
def box(x, y, w, h, fill, lines, fg=SL, size=30, bold=True, stroke=None, r=18):
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}"' + (f' stroke="{stroke}" stroke-width="4"' if stroke else '') + '/>'
    n = len(lines); y0 = y + h / 2 - (n - 1) * size * 0.6
    for i, t in enumerate(lines):
        s += f'<text x="{x + w / 2}" y="{y0 + i * size * 1.2 + size * 0.35}" text-anchor="middle" font-size="{size}" font-weight="{700 if bold else 400}" fill="{fg}">{html.escape(t)}</text>'
    return s
def arrow(x1, y1, x2, y2, col='#9AA3AE', w=6):
    import math
    a = math.atan2(y2 - y1, x2 - x1); L = 6 + w * 2.6; ex, ey = x2 - L * 0.6 * math.cos(a), y2 - L * 0.6 * math.sin(a)
    p = [(x2, y2), (x2 - L * math.cos(a - 0.45), y2 - L * math.sin(a - 0.45)), (x2 - L * math.cos(a + 0.45), y2 - L * math.sin(a + 0.45))]
    return (f'<line x1="{x1}" y1="{y1}" x2="{ex:.1f}" y2="{ey:.1f}" stroke="{col}" stroke-width="{w}" stroke-linecap="round"/>'
            f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in p)}" fill="{col}"/>')
def txt(x, y, t, size=28, col=SL, anchor='middle', bold=True):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" font-weight="{700 if bold else 400}" fill="{col}">{html.escape(t)}</text>'
def svg(body):
    return ('<svg viewBox="0 0 960 560" width="960" height="560" xmlns="http://www.w3.org/2000/svg" font-family="DejaVu Sans, Arial">'
            '<defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">'
            '<path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>' + body + '</svg>')
def img(name):
    return f'<img class="pic" src="img/{name}.jpg">'

def ocean(x, y, w, warm_at, label_l='ASIA · INDIA SIDE', label_r='PERU · S. AMERICA'):
    """schematic Pacific cross-section (no map outline): sea band with a warm pool centred at fraction warm_at"""
    cx = x + w * warm_at
    return (f'<defs><radialGradient id="wp{int(warm_at*100)}" cx="{cx}" cy="{y+70}" r="{w*0.32}" gradientUnits="userSpaceOnUse">'
            f'<stop offset="0" stop-color="{WARM}"/><stop offset="1" stop-color="{WARM}" stop-opacity="0"/></radialGradient></defs>'
            f'<rect x="{x}" y="{y}" width="{w}" height="140" rx="10" fill="#1F5F8B"/>'
            f'<rect x="{x}" y="{y}" width="{w}" height="140" rx="10" fill="url(#wp{int(warm_at*100)})"/>'
            + txt(x + 10, y + 175, label_l, 22, '#5A636E', 'start') + txt(x + w - 10, y + 175, label_r, 22, '#5A636E', 'end'))
def cloud(x, y, k=1.0, rain=True):
    s = ''.join(f'<circle cx="{x+dx*k}" cy="{y+dy*k}" r="{r*k}" fill="#B8C4D2"/>' for dx, dy, r in [(-40, 0, 34), (0, -18, 44), (42, 0, 34), (0, 12, 36)])
    if rain: s += ''.join(f'<line x1="{x-36*k+i*18*k}" y1="{y+40*k}" x2="{x-44*k+i*18*k}" y2="{y+80*k}" stroke="{COOL}" stroke-width="5"/>' for i in range(5))
    return s
def sun(x, y): return f'<circle cx="{x}" cy="{y}" r="34" fill="#F7B733"/>' + ''.join(f'<line x1="{x}" y1="{y-48}" x2="{x}" y2="{y-62}" stroke="#F7B733" stroke-width="6" transform="rotate({a} {x} {y})"/>' for a in range(0, 360, 45))

# ---------- the cards: (kind, question, visual, simple answer, remember) ----------
EC = 'Reel 1 · Polity GS-2'
EN = 'Reel 2 · Geography GS-1'
C = []

C.append(('NEWS', EC, 'What is happening in the Supreme Court?', img('bench'),
  'From <b>8 December 2026</b>, a <b>5-judge Constitution Bench</b> led by Justice M.M. Sundresh hears challenges to the 2023 law on how election commissioners are chosen.',
  '5 judges · 8 Dec · one question: who picks the referees of our elections?'))

C.append(('STATIC', EC, 'Who chooses the CEC and Election Commissioners today?', svg(
  box(40, 40, 260, 140, Y, ['Prime', 'Minister']) + txt(170, 215, 'Chairperson', 24, '#5A636E', bold=False) +
  box(350, 40, 260, 140, '#DCE8F5', ['Leader of', 'Opposition']) + txt(480, 215, 'Lok Sabha', 24, '#5A636E', bold=False) +
  box(660, 40, 260, 140, '#DCE8F5', ['Union', 'Minister']) + txt(790, 215, 'chosen by the PM', 24, '#5A636E', bold=False) +
  arrow(480, 245, 480, 345) + box(280, 360, 400, 120, SL, ['PRESIDENT', 'appoints'], WH, 32) +
  txt(480, 530, 'Selection Committee under the 2023 Act', 26, SL)),
  'A <b>3-member committee</b> recommends the names: the <b>PM</b>, the <b>Leader of the Opposition</b> and a <b>Union Cabinet Minister</b> picked by the PM. The <b>President</b> then appoints.',
  'P · L · M: PM, LoP, Minister. Two of the three are from the government side.'))

C.append(('STATIC', EC, 'What changed from 2023 verdict to 2023 law?', svg(
  txt(240, 45, 'COURT · MARCH 2023', 28, SL) + txt(720, 45, 'PARLIAMENT · 2023 ACT', 28, SL) +
  box(90, 80, 300, 90, '#DCE8F5', ['PM']) + box(570, 80, 300, 90, '#DCE8F5', ['PM']) +
  box(90, 190, 300, 90, '#DCE8F5', ['Leader of Opposition'], size=26) + box(570, 190, 300, 90, '#DCE8F5', ['Leader of Opposition'], size=26) +
  box(90, 300, 300, 90, '#FFE9A8', ['Chief Justice', 'of India'], size=28, stroke=Y) + box(570, 300, 300, 90, '#FFD3D4', ['Union Minister'], size=28, stroke=RED) +
  arrow(405, 345, 555, 345, RED) + txt(480, 440, 'the 3rd seat changed', 28, RED) +
  txt(480, 500, 'Anoop Baranwal case → Parliament made its own law', 24, '#5A636E', bold=False)),
  'In the <b>Anoop Baranwal</b> case (2 March 2023), the court put the <b>Chief Justice</b> on the panel <b>until Parliament made a law</b>. The 2023 Act put a <b>Union Minister</b> in that seat instead.',
  'Same first two chairs. Third chair: CJI → Minister. That swap is what is being challenged.'))

C.append(('STATIC', EC, 'Who makes the shortlist of names?', svg(
  box(30, 170, 250, 200, '#DCE8F5', ['Search', 'Committee', '', 'Law Minister', '+ 2 Secretaries'], size=26) +
  arrow(290, 270, 370, 270) + box(380, 200, 180, 140, Y, ['5', 'names'], size=36) +
  arrow(570, 270, 650, 270) + box(660, 170, 270, 200, '#DCE8F5', ['Selection', 'Committee', '', 'PM · LoP', '· Minister'], size=26) +
  txt(760, 430, '→ President appoints', 26, SL) +
  txt(480, 510, 'The Selection Committee can also pick someone outside the 5', 24, '#5A636E', bold=False)),
  'A <b>Search Committee</b> under the <b>Law Minister</b>, with two Secretaries, prepares <b>5 names</b>. The Selection Committee chooses, and the President appoints.',
  'Two steps: SEARCH (shortlist) → SELECT (choose).'))

C.append(('STATIC', EC, 'What does the Election Commission of India look after?', svg(
  box(60, 40, 400, 110, Y, ['Lok Sabha &', 'Rajya Sabha'], size=30) + box(500, 40, 400, 110, Y, ['State Assemblies', '(and Councils)'], size=28) +
  box(60, 170, 400, 110, Y, ['President'], size=32) + box(500, 170, 400, 110, Y, ['Vice-President'], size=32) +
  txt(480, 330, 'NOT under the ECI', 28, RED) +
  box(60, 360, 400, 130, '#FFD3D4', ['Panchayat polls', 'Art 243K'], size=28, stroke=RED) + box(500, 360, 400, 130, '#FFD3D4', ['Municipal polls', 'Art 243ZA'], size=28, stroke=RED) +
  txt(480, 535, 'these are run by State Election Commissions', 24, '#5A636E', bold=False)),
  '<b>Article 324</b>: the ECI controls elections to <b>Parliament</b>, <b>State Legislatures</b>, and the offices of <b>President</b> and <b>Vice-President</b>. Local body polls are run by the <b>State Election Commission</b>.',
  'Big four = ECI. Village and town polls = State EC (appointed by the Governor).'))

C.append(('TRAP', EC, 'Trap: does the Constitution say who selects the CEC?', svg(
  box(60, 40, 840, 170, '#F3F4F6', ['Article 324(2)', '"…appointed by the President, subject to', 'any law made by Parliament"'], size=30) +
  txt(480, 270, 'The Constitution does NOT fix:', 30, RED) +
  box(60, 300, 260, 110, '#FFD3D4', ['who selects'], size=30, stroke=RED) + box(350, 300, 260, 110, '#FFD3D4', ['qualifications'], size=30, stroke=RED) + box(640, 300, 260, 110, '#FFD3D4', ['term'], size=30, stroke=RED) +
  txt(480, 480, 'It leaves these to Parliament\'s law', 28, SL)),
  '<b>No.</b> The Constitution only says the President appoints them, <b>subject to a law made by Parliament</b>. The committee comes from the <b>2023 Act</b>, not the Constitution.',
  'The Constitution built the house. Parliament decides who gets the keys.'))

C.append(('STATIC', EC, 'How long do they serve, and how can they be removed?', svg(
  box(40, 40, 420, 230, '#DCE8F5', ['TERM', '6 years', 'or age 65', '(whichever first)'], size=30) +
  box(500, 40, 420, 230, '#DCE8F5', ['NO', 'reappointment', '', 'Pay = Cabinet Secretary'], size=28) +
  box(40, 300, 420, 220, Y, ['Remove the CEC', 'like a Supreme Court', 'judge · Art 324(5)'], size=28) +
  box(500, 300, 420, 220, '#F3F4F6', ['Remove an EC', 'only on the CEC\'s', 'recommendation'], size=28)),
  'They serve <b>6 years or until 65</b>. The <b>CEC</b> can be removed only <b>like a Supreme Court judge</b> (special majority in both Houses). An <b>EC</b> can be removed only on the <b>CEC\'s recommendation</b>.',
  'CEC = judge-level protection. ECs = protected through the CEC.'))

C.append(('STATIC', EC, 'Election Commission: the timeline', svg(
  f'<line x1="60" y1="280" x2="900" y2="280" stroke="{SL}" stroke-width="8"/>' +
  ''.join(f'<circle cx="{x}" cy="280" r="18" fill="{c}"/>' + txt(x, 190 if i % 2 == 0 else 350, yr, 34, SL) + ''.join(txt(x, (226 if i % 2 == 0 else 385) + 0 + j * 30, l, 22, '#5A636E', bold=False) for j, l in enumerate(d))
          for i, (x, c, yr, d) in enumerate([(80, Y, '1950', ['set up 25 Jan']), (260, BLUE, '1989', ['multi-member']), (440, BLUE, '1993', ['CEC + 2 ECs']), (620, Y, '2023', ['verdict + Act']), (840, RED, '2026', ['Bench from 8 Dec'])])) +
  txt(480, 520, '25 January = National Voters\' Day', 28, SL)),
  'Set up on <b>25 January 1950</b> with one CEC. Briefly multi-member in <b>1989</b>, permanently <b>3 members since 1993</b>. The 2023 verdict and Act came next, and now the <b>2026 Bench</b>.',
  '1950 → 1989 → 1993 → 2023 → 2026. One member became three.'))

# ---- El Niño ----
C.append(('NEWS', EN, 'What did the WMO announce?', img('thermo'),
  'On <b>3 December 2026</b>, the <b>World Meteorological Organization</b> said this is the <b>strongest El Niño since records began in 1950</b>, likely to last until <b>at least March 2027</b>.',
  'Strongest since 1950 · till March 2027 · WMO is a UN agency in Geneva.'))

C.append(('STATIC', EN, 'Normal year vs El Niño year: what changes?', svg(
  txt(480, 36, 'NORMAL YEAR', 28, SL) + ocean(40, 60, 880, 0.15) + cloud(150, 50, 0.8) + arrow(800, 110, 560, 110, WH) + txt(680, 165, 'trade winds blow west', 22, WH) +
  txt(480, 300, 'EL NIÑO YEAR', 28, RED) + ocean(40, 320, 880, 0.78) + cloud(760, 310, 0.8) + sun(150, 350) + arrow(560, 370, 680, 370, WH) + txt(500, 410, 'winds weaken, warm water drifts east', 22, WH)),
  'Normally, winds push warm water (and the rain) towards <b>our side</b>. In El Niño, the winds weaken, the <b>warm water moves east towards Peru</b>, and the rain follows it.',
  'Like water in a bathtub: when the push stops, the warm water sloshes back east.'))

C.append(('STATIC', EN, 'What is the Walker circulation?', img('walker'),
  'A big <b>loop of air</b> over the Pacific: air <b>rises</b> over the warm west (rain), flows east high up, <b>sinks</b> over the cool east (dry), and returns west as the <b>trade winds</b>. El Niño <b>weakens</b> this loop.',
  'Rise = rain, sink = dry. Weak loop = less rain on our side.'))

C.append(('TRAP', EN, 'Trap: El Niño or La Niña, which is which?', svg(
  box(40, 30, 420, 90, WARM, ['EL NIÑO'], WH, 40) + box(500, 30, 420, 90, COOL, ['LA NIÑA'], WH, 40) +
  ''.join(box(40, 140 + i * 95, 420, 80, '#FCE3D3', [a], size=26) + box(500, 140 + i * 95, 420, 80, '#DCEBFA', [b], size=26)
          for i, (a, b) in enumerate([('WARM east Pacific', 'COOL east Pacific'), ('trade winds weaker', 'trade winds stronger'), ('monsoon often weaker', 'monsoon often better'), ('drier India, wetter Peru', 'wetter India, drier Peru')]))),
  '<b>El Niño = warm phase</b>: the east Pacific heats up and India\'s monsoon is often weaker. <b>La Niña = cool phase</b>: stronger trade winds, often a better monsoon.',
  'Niño → "No" good rain (often). Niña → "Nice" rain (often).'))

C.append(('STATIC', EN, 'What is the Southern Oscillation?', svg(
  f'<polygon points="480,420 440,500 520,500" fill="{SL}"/><line x1="120" y1="360" x2="840" y2="480" stroke="{SL}" stroke-width="14" stroke-linecap="round"/>' +
  box(40, 220, 220, 120, '#DCE8F5', ['DARWIN', '(Australia)'], size=28) + txt(150, 200, 'pressure HIGH ↑', 26, RED) +
  box(700, 340, 220, 120, '#DCE8F5', ['TAHITI', '(east Pacific)'], size=28) + txt(810, 320, 'pressure LOW ↓', 26, BLUE) +
  txt(480, 60, 'In an El Niño year', 32, SL) + txt(480, 110, 'Southern Oscillation Index (SOI) = NEGATIVE', 28, RED) +
  txt(480, 545, 'ENSO = El Niño (ocean) + Southern Oscillation (air)', 24, '#5A636E', bold=False)),
  'It is a <b>see-saw of air pressure</b> between <b>Tahiti</b> and <b>Darwin</b>. In El Niño, pressure is higher at Darwin and lower at Tahiti, so the <b>SOI is negative</b>. Ocean + air together = <b>ENSO</b>.',
  'El Niño ↔ negative SOI. Ocean and air move together.'))

C.append(('STATIC', EN, 'What is the Indian Ocean Dipole (IOD)?', svg(
  txt(480, 45, 'Positive IOD = west side warmer', 32, SL) +
  box(40, 90, 400, 200, '#FCE3D3', ['WEST', 'Arabian Sea side', 'WARMER'], size=30, stroke=WARM) + box(520, 90, 400, 200, '#DCEBFA', ['EAST', 'south of Indonesia', 'COOLER'], size=30, stroke=COOL) +
  cloud(240, 360, 0.9) + txt(240, 490, 'more monsoon rain for India', 26, SL) +
  box(560, 340, 340, 150, Y, ['1997: strong El Niño', 'but normal monsoon', '(positive IOD helped)'], size=24)),
  'The IOD compares sea temperatures on the <b>west</b> and <b>east</b> of the Indian Ocean. A <b>positive IOD</b> (west warmer) usually <b>helps India\'s monsoon</b> and can soften an El Niño.',
  'Positive IOD = India\'s backup bowler when El Niño is bowling against us.'))

C.append(('STATIC', EN, 'Why do Peru\'s fishermen fear El Niño?', svg(
  txt(240, 45, 'NORMAL', 30, SL) + txt(720, 45, 'EL NIÑO', 30, RED) +
  f'<rect x="40" y="70" width="400" height="330" rx="14" fill="#1F5F8B"/><rect x="520" y="70" width="400" height="330" rx="14" fill="#C8683A"/>' +
  ''.join(arrow(120 + i * 80, 380, 120 + i * 80, 200, '#BFE3FF', 7) for i in range(4)) + txt(240, 110, 'cold water wells UP', 26, WH) +
  ''.join(f'<circle cx="{110 + (i*53)%300}" cy="{175 + (i*37)%40}" r="7" fill="#9BE58A"/>' for i in range(10)) +
  txt(720, 220, 'warm lid on top', 28, WH) + txt(720, 260, 'upwelling stops', 28, WH) +
  txt(240, 460, 'plankton → plenty of fish', 26, SL) + txt(720, 460, 'little food → fish catch falls', 26, RED) +
  txt(480, 530, 'Cold current here: Humboldt (Peru) Current', 24, '#5A636E', bold=False)),
  'Normally, <b>cold, nutrient-rich water rises</b> (upwelling) off Peru and feeds plankton and fish. El Niño puts a <b>warm layer on top</b>, upwelling stops and the <b>fish catch falls</b>.',
  'No upwelling = no plankton = no fish.'))

C.append(('STATIC', EN, 'Who measures it, and who announced it?', svg(
  box(40, 40, 280, 300, '#DCE8F5', ['WMO', '', 'UN agency', 'Geneva', 'since 1950'], size=28) +
  box(340, 40, 280, 300, '#FFE9A8', ['IMD', '', 'India, 1875', 'Ministry of', 'Earth Sciences'], size=28) +
  box(640, 40, 280, 300, '#F3F4F6', ['NOAA (USA)', '', 'watches', 'Niño 3.4 region', '+0.5 °C = El Niño'], size=26) +
  txt(480, 420, '23 March = World Meteorological Day', 28, SL) +
  txt(480, 480, '(the WMO Convention came into force on 23 March 1950)', 22, '#5A636E', bold=False)),
  'The <b>WMO</b> (UN, Geneva) gave the global update. India\'s forecasts come from the <b>IMD</b> (Ministry of Earth Sciences). El Niño is tracked in the <b>Niño 3.4</b> region: about <b>0.5 °C above normal</b> or more.',
  'WMO = world · IMD = India · Niño 3.4 = the thermometer spot.'))

CSS = f'''
@font-face {{ font-family: "Noto Sans Telugu"; src: url("../../../../tools/pdf/fonts/NotoSansTelugu.ttf"); }}
* {{ box-sizing: border-box; }} body {{ margin: 0; font-family: "DejaVu Sans", Arial, sans-serif; background: #333; }}
.card {{ width: 1080px; height: 1350px; background: {SL}; color: {WH}; padding: 46px 60px; position: relative; page-break-after: always; overflow: hidden; }}
.top {{ display: flex; align-items: center; gap: 16px; font-size: 24px; color: #C9CED6; }}
.no {{ background: {Y}; color: {SL}; font-weight: 800; border-radius: 30px; padding: 4px 18px; font-size: 26px; }}
.kind {{ font-weight: 800; letter-spacing: 1.5px; padding: 4px 14px; border-radius: 8px; font-size: 22px; }}
.NEWS .kind {{ background: {Y}; color: {SL}; }} .STATIC .kind {{ background: {BLUE}; color: {WH}; }} .TRAP .kind {{ background: {RED}; color: {WH}; }}
.reel {{ margin-left: auto; font-size: 21px; }}
h1 {{ font-size: 52px; line-height: 1.18; margin: 26px 0 26px; color: {WH}; }}
.TRAP h1 {{ color: #FFB4B6; }}
.panel {{ background: #FBF8F1; border-radius: 26px; height: 600px; display: flex; align-items: center; justify-content: center; overflow: hidden; }}
.pic {{ width: 100%; height: 100%; object-fit: cover; }}
.ans {{ font-size: 33px; line-height: 1.42; margin-top: 30px; color: #EEF1F4; }} .ans b {{ color: {Y}; }}
.rem {{ position: absolute; left: 60px; right: 60px; bottom: 96px; background: rgba(245,211,0,0.12); border-left: 8px solid {Y}; border-radius: 12px; padding: 16px 22px; font-size: 29px; line-height: 1.35; color: {WH}; }}
.rem span {{ color: {Y}; font-weight: 800; }}
.foot {{ position: absolute; left: 60px; right: 60px; bottom: 34px; font-size: 21px; color: #8A929B; display: flex; justify-content: space-between; }}
'''

def card(i, k, reel, q, vis, ans, rem):
    return f'''<div class="card {k}"><div class="top"><span class="no">{i}/{len(C)}</span><span class="kind">{ {"NEWS": "THIS WEEK", "STATIC": "STATIC", "TRAP": "PRELIMS TRAP"}[k] }</span><span class="reel">{html.escape(reel)}</span></div>
<h1>{html.escape(q)}</h1><div class="panel">{vis}</div><div class="ans">{ans}</div>
<div class="rem"><span>Remember:</span> {rem}</div><div class="foot"><span>DECODE UPSC with Mounika</span><span>7 Dec 2026 · UPSC · APPSC · TGPSC</span></div></div>'''

page = f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>' + ''.join(card(i + 1, *c) for i, c in enumerate(C)) + '</body></html>'
h = HERE / '_easy.html'; h.write_text(page, encoding='utf-8')
js = HERE / '_shot.js'
js.write_text('''const { chromium } = require('playwright'); const [,, html, dir, pdf] = process.argv;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + html, { waitUntil: 'load' }); const cards = await p.$$('.card');
  for (let i = 0; i < cards.length; i++) await cards[i].screenshot({ path: `${dir}/card-${String(i + 1).padStart(2, '0')}.png` });
  await p.pdf({ path: pdf, width: '1080px', height: '1350px', printBackground: true, margin: { top: 0, bottom: 0, left: 0, right: 0 } }); await b.close(); })();''')
pdf = HERE / 'Easy-Flash-Cards-EC-and-El-Nino.pdf'
subprocess.run(['node', str(js), str(h), str(OUT), str(pdf)], check=True)
h.unlink(); js.unlink(); print(pdf, len(C), 'cards')
