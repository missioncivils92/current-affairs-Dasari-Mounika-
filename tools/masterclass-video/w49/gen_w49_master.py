# Build weeks/2026-W49/weekly/02-master-script.md from voice-over-script.md + camera-lines.md (W49).
# Story scenes (decision 55) take each part's opening story lines; study slides take the rest.
import re, sys
sys.path.insert(0, '/tmp/claude-0/-home-user-current-affairs-Dasari-Mounika-/26c940b1-5566-508a-9cda-c9b4cd7e5c14/scratchpad/tools')
from numwords import spell
R = '/home/user/current-affairs-Dasari-Mounika-/weeks/2026-W49/weekly/'
TEL = {'ఈ వారం చాలా important!': 'Ee vaaram chaala important!', 'మన class start చేద్దాం.': 'Mana class start cheddam.',
       'సగం అయిపోయింది! ఇక్కడ వరకు ఉంటే, మీరు serious aspirant!': 'Sagam aipoyindi! Ikkada varaku unte, meeru serious aspirant!',
       'మన states కి సంబంధించిన news!': 'Mana states ki sambandhinchina news!', 'మీ answer comments లో రాయండి.': 'Mee answer comments lo raayandi.'}
def roman(t):
    for k, v in TEL.items(): t = t.replace(k, v)
    return t
cam = {}
for blk in re.split(r'\n### ', open(R + 'camera-lines.md').read())[1:]:
    hd, body = blk.split('\n', 1); n = int(re.match(r'Take (\d+)', hd).group(1))
    cam[n] = ' '.join(roman(l.strip()) for l in body.strip().split('\n') if l.strip() and not l.startswith('<'))
vo = {}
for blk in re.split(r'\n### ', open(R + 'voice-over-script.md').read())[1:]:
    hd, body = blk.split('\n', 1); n = int(re.match(r'Part (\d+)', hd).group(1))
    vo[n] = [p.strip() for p in body.split('\n\n') if p.strip() and not p.startswith('>') and not p.startswith('*(')]

ROWS = []
def row(rid, sc, vis, nar): ROWS.append((rid, sc, vis, spell(nar)))
def cut(p, at):                                     # split paragraph p before the phrase `at`
    i = p.index(at); return p[:i].strip(), p[i:].strip()

TITLE = {1: (3, "850 seats and women's reservation"), 2: (4, 'The repo rate is 6%'), 3: (5, 'The Ganga Water Treaty'), 4: (6, 'India enters "high human development"'),
         5: (7, 'Choosing a DGP'), 6: (9, 'Navy Day'), 7: (10, "Henna on UNESCO's list"), 8: (11, 'A new test for HIV-2'), 9: (12, 'Days of the week'),
         10: (13, 'AP–TG Desk'), 11: (14, 'Persons and places in news'), 12: (15, 'Trap Vault')}
STORY = '`[STORY SCENE]` Cartoon story scene (decision 55; generic figures only), see `story-scenes.md`.'

row('W.0', 'S000', '`[FACE]` `[KINETIC TEXT]` Open band: "DECEMBER 1st WEEK · 11 STORIES · DATA + DIAGRAMS". *Voice: bright, warm.*', cam[1])
row('W.1', 'S001', '`[SPLIT]` `[MIND MAP]` Board: the week\'s 11 stories in three groups, then the AP–TG Desk, persons & places, Trap Vault.', cam[2])

def part(n, plan):
    """plan: list of (scene, visual, text) for the content; then trap/Q/A are added from the paragraphs."""
    take, ttl = TITLE[n]
    row(f'{n}.1', f'S{n:02d}0', f'`[SPLIT]` `[KINETIC TEXT]` Topic title: "{n} · {ttl.upper()}".', cam[take])
    for i, (sc, vis, txt) in enumerate(plan): row(f'{n}.{i + 2}', sc, vis, txt)

def tqa(n, trap_vis=True):
    ps = vo[n]; out = {}
    for p in ps:
        if p.startswith('Prelims trap'): out['T'] = p
    q = next(i for i, p in enumerate(ps) if re.match(r'(Your first question|Question \w+|Group-1 style question)', p))
    out['Q'] = ps[q]; out['A'] = ' '.join(ps[q + 1:])
    if 'T' in out and trap_vis: row(f'{n}.T', f'S{n:02d}7', '`[KINETIC TEXT]` Red PRELIMS TRAP card. *Voice: slower.*', out['T'])
    row(f'{n}.Q', f'S{n:02d}8', f'`[KINETIC TEXT]` Practice MCQ (Q{n}). HOLD 6 s', out['Q'])
    row(f'{n}.A', f'S{n:02d}9', f'`[KINETIC TEXT]` Answer card (Q{n}).', out['A'])

v = vo
# 1 · delimitation
p1a, p1b = cut(v[1][0], 'In both Houses'); p2a, p2b = cut(v[1][1], 'and the government says')
part(1, [('S301', STORY, p1a), ('S011', '`[KINETIC TEXT]` Special-majority card with the Lok Sabha chamber photo (Wikimedia Commons) + companion bills.', p1b),
         ('S302', STORY, p2a), ('S012', '`[MIND MAP]` Path: Delimitation Commission (2011 Census) → women\'s one-third → 2029 target; chip "state shares frozen till 2051 (reported)".', p2b),
         ('S013', '`[MIND MAP]` History ladder: 131st Bill failed 17 Apr (298–230) · 106th Amendment Act 2023: Art 330A, 332A, 334A.', v[1][2]),
         ('S014', '`[MIND MAP]` Dilemma: southern states\' fear vs uniform +50%; INDIA bloc\'s stated position.', v[1][3]),
         ('S015', '`[DATA CHART]` Telugu States Lens (teal) seat bar: AP 25 → about 38 · TG 17 → about 26 (projections).', v[1][4]),
         ('S016', '`[MIND MAP]` Steps left: half the state legislatures ratify (Art 368(2) proviso) → President\'s assent.', v[1][5])])
tqa(1)
# 2 · repo
a, b = cut(v[2][0], 'In Week 43'); c, d = cut(v[2][1], 'The GDP data')
part(2, [('S303', STORY, a), ('S021', '`[DATA CHART]` Corridor at final values: SDF 5.75 · Repo 6.00 · MSF = Bank Rate 6.25; chip "Oct +25 · Dec +50 = 75 bps"; RBI photo (Source: RBI).', b),
         ('S304', STORY, c), ('S022', '`[DATA CHART]` GDP Q2 bars: overall 7.9 · manufacturing 9.3 · farm 2.1; forecast 7.1 → 7.5.', d),
         ('S023', '`[MIND MAP]` MPC board: Sec 45ZB · 6 members (3 RBI incl. Governor, casting vote; 3 Centre) · target 4% ± 2% · Sec 45ZN report.', v[2][2])])
tqa(2)
# 3 · Ganga
a, b = cut(v[3][0], 'Bangladesh says')
part(3, [('S305', STORY, a), ('S031', '`[KINETIC TEXT]` Talks card: Bangladesh wrote 3 times, wants guarantee clause · MEA, 1 Dec: Joint Rivers Commission (1972).', b),
         ('S032', '`[GIS MAP]` Flat map M2 (Survey of India outline): Farakka, feeder canal, Hooghly, Padma, Kolkata Port, Dhaka.', v[3][1]),
         ('S033', '`[DATA CHART]` Sharing formula table at final values; chip "West Bengal\'s voice · Teesta pending since 2011".', v[3][2])])
tqa(3)
# 4 · HDI
part(4, [('S306', STORY, v[4][0]), ('S041', '`[DATA CHART]` IHDI 0.700 → 0.490 (−30%); neighbours\' ranks bar chart.', v[4][1]),
         ('S042', '`[MIND MAP]` Three dimensions board + "1990 · Mahbub ul Haq · Amartya Sen".', v[4][2])])
tqa(4)
# 5 · DGP
a, rest = cut(v[5][0], 'A state can no longer'); b, c = cut(rest, 'Level 15 officers')
part(5, [('S051', '`[GIS MAP]` Flat map M1: Supreme Court, New Delhi + judgment card (1 Dec · 3 judges · Odisha case · nationwide).', a), ('S307', STORY, b),
         ('S052', '`[MIND MAP]` Flow: Level 16 first → Level 15 only if none, reasons in writing → UPSC 8 weeks.', c), ('S308', STORY, v[5][1]),
         ('S053', '`[MIND MAP]` Prakash Singh (2006) directions board + 2018: names 3 months before vacancy.', v[5][2])])
tqa(5)
row('B.1', 'S900', '`[FACE]` `[KINETIC TEXT]` Bridge band: "HALF-WAY · 5 BIG STORIES DONE". *Voice: warm.*', cam[8])
# 6 · Navy
a, b = cut(v[6][1], 'It began in March')
part(6, [('S061', '`[REAL FOOTAGE]` INS Vikrant photo (Indian Navy · Wikimedia Commons) + card "4 Dec · Operation Trident · 1971 · Karachi".', v[6][0]), ('S309', STORY, a),
         ('S062', '`[MIND MAP]` Route card: Gulf of Oman → Hormuz → Western Arabian Sea → India; chips "since March 2026 · crude · LPG · LNG · 33 vessels".', b),
         ('S063', '`[MIND MAP]` Continuity: last week — Hormuz + Visakhapatnam SPR; "reserve = days · escort = every day"; Vindhyagiri, Project 17A; 230 ships (reported).', v[6][2])])
tqa(6)
# 7 · Henna
a, b = cut(v[7][0], 'Henna was first')
part(7, [('S310', STORY, a), ('S071', '`[MIND MAP]` Timeline: Dec 2024 henna inscribed (16 Arab states) → Dec 2025 Deepavali, 16th (Red Fort) → 3 Dec 2026 India joins: 17th (Xiamen).', b),
         ('S072', '`[KINETIC TEXT]` "A living practice, not a monument" card.', v[7][1]),
         ('S073', '`[MIND MAP]` 2003 Convention · India ratified 2005 · three lists · Sangeet Natak Akademi (Ministry of Culture).', v[7][2])])
tqa(7)
# 8 · HIV-2
a, b = cut(v[8][0], 'It works on')
part(8, [('S311', STORY, a), ('S081', '`[KINETIC TEXT]` Test card: whole blood · no HIV-1 cross-reaction · replaces Western Blot · ICMR invites companies.', b),
         ('S082', '`[MIND MAP]` HIV-1 vs HIV-2 split card; NNRTI resistance (nevirapine, efavirenz).', v[8][1]),
         ('S083', '`[MIND MAP]` NACO (Health Ministry) · HIV and AIDS Act 2017 · 95-95-95.', v[8][2])])
tqa(8)
# 9 · days
a, b = cut(v[9][0], 'The hornbill is chosen')
part(9, [('S312', STORY, a), ('S091', '`[REAL FOOTAGE]` Kisama photo (© Tourism Nagaland) + hornbill folklore line.', b),
         ('S092', '`[GIS MAP]` Flat map M5: Bhopal + card "2–3 Dec 1984 · methyl isocyanate · Union Carbide → Environment Protection Act 1986".', v[9][1]),
         ('S093', '`[KINETIC TEXT]` RPwD Act 2016: 21 disabilities (7 in 1995) · 4% jobs.', v[9][2]), ('S094', '`[KINETIC TEXT]` World Soil Day · FAO · since 2014.', v[9][3])])
tqa(9)
# 10 · AP-TG
part(10, [('S101', '`[DATA CHART]` Teal seat bar: AP 25 → ~38 · TG 17 → ~26 (projections).', v[10][0]),
          ('S102', '`[KINETIC TEXT]` AP local bodies: MCC lifted 3 Dec, 1 pm · MPP elections 10 Dec (reported) · Art 243K / 243ZA.', v[10][1]),
          ('S103', '`[KINETIC TEXT]` Critical-mineral processing parks: AP · Gujarat · Maharashtra · Odisha; AP = rare earths, titanium, zirconium (beach sands).', v[10][2]),
          ('S104', '`[KINETIC TEXT]` APPSC Group-1 Screening Test: 24 Jan 2027 (reported) · check psc.ap.gov.in.', v[10][3])])
tqa(10)
# 11 · persons and places
part(11, [('S111', '`[KINETIC TEXT]` Persons cards: Warren Buffett (fact card, no likeness) · Greg Abel · Sandhya Purecha.', v[11][0]),
          ('S112', '`[KINETIC TEXT]` Places cards: Anini · Xiamen · Farakka · Kisama.', v[11][1])])
tqa(11)
# 12 · Trap Vault
part(12, [(f'S12{i + 1}', '`[KINETIC TEXT]` Trap Vault card ' + str(i), p) for i, p in enumerate(v[12])])
row('M.1', 'S992', '`[SPLIT]` `[KINETIC TEXT]` Mains question card: GS-2 · 15 marks · 250 words.', cam[16])
row('W.9', 'S999', '`[FACE]` `[KINETIC TEXT]` End band. End screen 18 s.', cam[17])

hdr = """# Master Script — 2026-W49 Weekly: December 1st Week Current Affairs

**Week covered:** Mon 30 Nov – Sat 5 Dec 2026.
**Release:** Sun 6 Dec 2026 · 16:9 · on camera at chosen rows (decision 41), natural voice (decision 50), cartoon story scenes over each part's opening lines (decision 55).
**Narration:** follows `voice-over-script.md` and `camera-lines.md` (numbers spelled out here); the rows are timed to the owner's recordings of 6 Dec.
**Facts:** see `01-research-brief.md` and the fact check in `story-scenes.md`. Telugu lines are romanised.

## WEEKLY — December 1st week

| # | Visual cue | Narration (verbatim) |
|---|---|---|
"""
body = ''.join(f'| {r} | **{sc}** {vv} | {nar} |\n' for r, sc, vv, nar in ROWS)
nw = sum(len(n.split()) for *_, n in ROWS)
open(R + '02-master-script.md', 'w').write(hdr + body + f'\n*Running count: about {nw} words · about {nw / 135:.1f} min at 135 wpm, plus MCQ holds.*\n')
print('rows', len(ROWS), 'words', nw)
