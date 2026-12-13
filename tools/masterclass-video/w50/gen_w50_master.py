# Build weeks/2026-W50/weekly/02-master-script.md from voice-over-script.md (W50: voice only, decision 56).
# Each part: title row (she read the part heading + first sentence) → study/story rows → trap → MCQ → answer.
# As-recorded edits: five misread phrases are cut from the audio (see EDITS); the narration below matches what is kept.
import re, sys, json
sys.path.insert(0, '/tmp/claude-0/-home-user-current-affairs-Dasari-Mounika-/26c940b1-5566-508a-9cda-c9b4cd7e5c14/scratchpad/tools')
from numwords import spell
R = '/home/user/current-affairs-Dasari-Mounika-/weeks/2026-W50/weekly/'
vo, head = {}, {}
for blk in re.split(r'\n### ', open(R + 'voice-over-script.md').read())[1:]:
    hd, body = blk.split('\n', 1); n = int(re.match(r'Part (\d+)', hd).group(1)); head[n] = hd.split('·', 1)[1].strip()
    vo[n] = [p.strip() for p in body.split('\n\n') if p.strip() and not p.startswith('>') and not p.startswith('*(')]
# as-recorded edits (the cut audio spans are in w50_build.py CUTS_VO)
EDITS = [
 (8, 'First, a new coral. Scientists of the Zoological Survey of India have described a new stony coral, Blastomussa angularis,', 'First, a new coral: Blastomussa angularis,'),
 (8, ' The Zoological Survey of India works under the Ministry of Environment, Forest and Climate Change.', ''),
 (8, 'Second, ozone. A 2026 assessment reported that about 70% of India\'s land area had peak-season ground-level ozone above 110 micrograms per cubic metre. Remember,', 'Second, ozone. Remember,'),
 (6, ': 12,428 rupees a quintal for milling copra and 12,917 rupees for ball copra.', ': 12,428 rupees a quintal for milling copra.'),
 (3, 'after 60 countries ratified it, and the first conference of its parties is due in January 2027.', 'after 60 countries ratified it.'),
 (11, 'The answer is B, 1948. 1966 is the year of the two international covenants, and 1993 is our Protection of Human Rights Act.', 'The answer is B, 1948.'),
]
for n, a, b in EDITS:
    hit = [i for i, p in enumerate(vo[n]) if a in p]; assert hit, (n, a); vo[n][hit[0]] = vo[n][hit[0]].replace(a, b)

ROWS = []
def row(rid, sc, vis, nar): ROWS.append((rid, sc, vis, spell(nar)))
def cut(p, at): i = p.index(at); return p[:i].strip(), p[i:].strip()
def first(p): m = re.match(r'(.+?[.?!])\s+(.*)', p, re.S); return (m.group(1), m.group(2)) if m else (p, '')
def part(n, tvis, plan, trap=True, title_text=None):
    ps = vo[n]; t0 = title_text if title_text is not None else first(ps[0])[0]
    row(f'{n}.1', f'S{n:02d}0', f'`[KINETIC TEXT]` Title card, gold serif between rules: "{tvis}".', head[n] + ('' if head[n][-1] in '?!.' else '.') + ' ' + t0)
    for i, (sc, vis, txt) in enumerate(plan): row(f'{n}.{i + 2}', sc, vis, txt)
    T = next((p for p in ps if p.startswith('Prelims trap')), None)
    if trap and T: row(f'{n}.T', f'S{n:02d}7', '`[KINETIC TEXT]` Red PRELIMS TRAP card: myth struck through → fact. *Voice: slower.*', T)
    q = next((i for i, p in enumerate(ps) if re.match(r'(Question \d+|Group-1 style question)', p)), None)
    if q is not None:
        row(f'{n}.Q', f'S{n:02d}8', f'`[KINETIC TEXT]` Practice MCQ (Q{n}) on screen; options read silently. HOLD 5 s', ps[q])
        row(f'{n}.A', f'S{n:02d}9', f'`[KINETIC TEXT]` Answer card (Q{n}): ✓/✗ per item + reason.', ' '.join(ps[q + 1:]))
v = vo
# 1 · Nipah
a, b = first(v[1][0])
part(1, 'NIPAH REACHES TELANGANA', [
  ('S011', '`[DATA CHART]` Bulletin board: big numbers 6 · 5 · ~700; cards "suspected source: bat-contaminated palm toddy" + "central team: under control".', b),
  ('S012', '`[STORY SCENE]` Night palm, toddy pot, a fruit bat lands; chain cards build: bat = host → saliva on sap → person → close contact (generic figures).', v[1][1]),
  ('S013', '`[MIND MAP]` Timeline river: 1999 Malaysia (Sungai Nipah, pigs) → 2001 Siliguri → 2007 Nadia → 2018 Kerala → 2026 Telangana.', v[1][2]),
  ('S014', '`[DATA CHART]` Big number "40–75%" (WHO) + cards: no vaccine · supportive care · WHO priority disease · NIV Pune.', v[1][3]),
  ('S015', '`[MIND MAP]` One Health triangle: people · animals · environment; "forests shrink → bats closer".', v[1][4]),
  ('S016', '`[KINETIC TEXT]` Telugu States Lens (teal): cover the pots · avoid bat-bitten fruit · report fever early.', v[1][5])])
# 2 · India–EU
a, b = first(v[2][0]); c, d = cut(v[2][3], 'The second is')
part(2, 'INDIA–EU TRADE DEAL', [
  ('S021', '`[MIND MAP]` Flow: Jan 2026 concluded → 9 Dec Council approves → 16 Dec signing, Brussels → European Parliament consent still needed.', b),
  ('S022', '`[DATA CHART]` Two panels: India opens ~93% of EU imports · EU opens for textiles, leather, gems, engineering goods.', v[2][1]),
  ('S023', '`[KINETIC TEXT]` Three look-alike bodies: Council of the EU = ministers · European Council = heads · European Parliament = elected.', v[2][2]),
  ('S024', '`[STORY SCENE]` A steel coil rolls to Europe\'s border: check 1 customs duty → 0 · check 2 carbon charge = CBAM; six sector chips.', c),
  ('S025', '`[KINETIC TEXT]` EUDR: coffee · rubber · cocoa; "not grown on land cleared after 2020".', d),
  ('S026', '`[MIND MAP]` Split-screen dilemma: EU climate measure vs India\'s stated argument; gold band: common but differentiated responsibilities.', v[2][4])])
# 3 · BBNJ
part(3, 'INDIA TO RATIFY THE HIGH SEAS TREATY', [
  ('S031', '`[MIND MAP]` Ocean cross-section from the coast: 12 nm territorial sea → 200 nm EEZ → high seas, about two-thirds of the ocean.', v[3][1]),
  ('S032', '`[MIND MAP]` Four pillars around "BBNJ Agreement": genetic resources · area-based tools · impact assessment · capacity + technology.', v[3][2]),
  ('S033', '`[MIND MAP]` Timeline: Jun 2023 adopted → Sep 2024 India signs → 17 Jan 2026 in force → Jan 2027 first COP; nodal: Ministry of Earth Sciences.', v[3][3]),
  ('S034', '`[MIND MAP]` UNCLOS 1982 family tree: 1994 seabed · 1995 fish stocks · BBNJ = 3rd.', v[3][4])], title_text=v[3][0])
# 4 · Updates
part(4, 'UPDATES ON OUR STORIES', [
  ('S041', '`[KINETIC TEXT]` Ganga treaty: expires 12 Dec · no date for talks · India: Joint Rivers Commission · Bangladesh: guarantee clause.', v[4][1]),
  ('S042', '`[DATA CHART]` Ratification tracker: 8 state cards (7 Dec, 9 Dec) · progress bar 8 of 14 · Art 368(2) proviso.', v[4][2]),
  ('S043', '`[KINETIC TEXT]` Correction card: "we said: heard on 8 Dec" struck → "not heard on merits · hearing 19–21 Jan 2027".', v[4][3])], trap=False, title_text=v[4][0])
# 5 · Agri census
a, b = first(v[5][0])
part(5, "INDIA'S FARMS ARE GETTING SMALLER", [
  ('S051', '`[STORY SCENE]` One family field splits into 3, then 7 plots; cards: 16.8 crore holdings · 1.08 → 0.96 ha · 72% marginal.', b + ' ' + v[5][1]),
  ('S052', '`[DATA CHART]` Good news: women ~14% → 19.5% · irrigated ~63% · cropping intensity 137% → 146%.', v[5][2]),
  ('S053', '`[MIND MAP]` Two censuses: Agricultural (every 5 yrs, MoA&FW, FAO) vs Livestock (DAHD).', v[5][3]),
  ('S054', '`[STORY SCENE]` Small farmers (generic figures) link into one Farmer Producer Organisation.', v[5][4])])
# 6 · Cabinet
part(6, 'CABINET DECISIONS OF THE WEEK', [
  ('S061', '`[DATA CHART]` Sagarmala 2.0: ₹8,873 cr over 10 years · zones · islands · links · Lothal institute.', v[6][1]),
  ('S062', '`[DATA CHART]` Heritage PPP: 144 → 500 ticketed monuments · ASI = Ministry of Culture · AMASR Act 1958.', v[6][2]),
  ('S063', '`[KINETIC TEXT]` PM-DevINE 2.0 grid: 3 schemes merged · 2026–27 to 2030–31 · 100% central · MDoNER.', v[6][3]),
  ('S064', '`[DATA CHART]` Copra MSP 2027: milling ₹12,428 · ball ₹12,917 per quintal · CACP recommends → CCEA approves.', v[6][4])], title_text=v[6][0])
# 7 · EWS
a, b = first(v[7][0])
part(7, 'THE SUPREME COURT ON THE EWS QUOTA', [
  ('S071', '`[STORY SCENE]` 100 seat-dots: reserved half vs open half; 10 turn gold in the open half only; red ✗ from the reserved half; Patna HC set aside.', b),
  ('S072', '`[KINETIC TEXT]` 103rd Amendment 2019 · Art 15(6) education · Art 16(6) public employment · big "3 : 2" Janhit Abhiyan 2022.', v[7][1])])
# 8 · Environment
part(8, 'ENVIRONMENT DESK', [
  ('S081', '`[STORY SCENE]` Underwater drawing of a stony coral; cards: Blastomussa angularis · 35 m · Bangaram, Lakshadweep · ZSI under MoEFCC.', v[8][1]),
  ('S082', '`[MIND MAP]` Ozone: stratosphere protects vs ground-level pollutant; NOx + VOCs + sunlight → ozone; on-screen fact: ~70% of land > 110 µg/m³.', v[8][2]),
  ('S083', '`[MIND MAP]` Cyclone Kaani swirl → towards the Maldives; IMD warning card (Kerala, Lakshadweep, south Tamil Nadu).', v[8][3]),
  ('S084', '`[KINETIC TEXT]` UN Water Conference grid: Abu Dhabi 8–10 Dec · UAE + Senegal · SDG 6 · C R Patil · New York 2023.', v[8][4]),
  ('S085', '`[MIND MAP]` Aravallis split: UCIL may proceed (national interest) vs private miners refused.', v[8][5])], title_text=v[8][0])
# 9 · World
part(9, 'INDIA AND THE WORLD', [
  ('S091', '`[MIND MAP]` Tour flow: Czech Republic (first PM visit) → Canada → USA (21st G20, Miami) → Belgium (FTA signing).', v[9][1]),
  ('S092', '`[MIND MAP]` Energy Security Partnership: oil & gas · grids & storage · civil nuclear · NEW: critical minerals.', v[9][2]),
  ('S093', '`[KINETIC TEXT]` Nobel Peace Prize 2026: Navi Pillay (fact card, no likeness) · Oslo vs Stockholm.', v[9][3])], trap=False, title_text=v[9][0])
# 10 · AP–TG
part(10, 'AP–TG DESK', [
  ('S101', '`[DATA CHART]` Teal: 4.4 TMC each from Nagarjuna Sagar · KRMB under AP Reorganisation Act 2014.', v[10][1]),
  ('S102', '`[KINETIC TEXT]` DRDO SRIJAN start-up village · APJ Abdul Kalam Missile Complex · 19 start-ups · wind tunnel.', v[10][2]),
  ('S103', '`[DATA CHART]` Invest Telangana Global Summit: ₹9.7 lakh crore (the state\'s claim).', v[10][3]),
  ('S104', '`[KINETIC TEXT]` 8th Khelo India Youth Games · from 11 Dec · 6 cities · mascot Neelamani.', v[10][4]),
  ('S105', '`[DATA CHART]` Drought: 365 mandals · 111 severe · NDRF request.', v[10][5]),
  ('S106', '`[KINETIC TEXT]` Recall card: AP among the first five states to ratify (7 Dec).', v[10][6])], trap=False, title_text=v[10][0])
# 11 · Days
part(11, 'DAYS OF THE WEEK', [
  ('S111', '`[DATA CHART]` Human Rights Day: big "1948" · NHRC under PHRA 1993 · chief guest.', v[11][1]),
  ('S112', '`[KINETIC TEXT]` International Mountain Day: FAO · mountain pastoralists · 2026 International Year of Rangelands and Pastoralists.', v[11][2]),
  ('S113', '`[KINETIC TEXT]` Swasthya Sangam: 57 professions · NCAHP Act 2021.', v[11][3])], trap=False, title_text=v[11][0])
# 12 · Trap Vault
part(12, 'TRAP VAULT', [(f'S12{i}', f'`[KINETIC TEXT]` Trap Vault card {i} of 5: question, then the answer in green.', p) for i, p in enumerate(v[12][1:6], 1)]
     + [('S126', '`[KINETIC TEXT]` Close: hand-drawn "?" · "4 out of 5?" · practice sheet · Subscribe, Sundays 6 PM. HOLD 14 s', v[12][6])], trap=False, title_text=v[12][0])

hdr = """# Master Script — 2026-W50 Weekly: December 2nd Week Current Affairs

**Week covered:** Mon 7 – Sat 12 Dec 2026.
**Release:** Sun 13 Dec 2026 · 16:9 · **voice only** (decision 56): story-explainer look (navy and gold, self-building diagrams, big-number and question cards, generic story drawings; no likeness of any real person).
**Narration:** as recorded by the owner on 13 Dec (4 files); numbers spelled out here. **As-recorded edits (five misread phrases cut from the audio; the screen keeps the correct fact):** "Geological Survey of India" (×2, should be Zoological: both sentences cut) · ozone "75%" (should be about 70%: sentence cut, figure stays on screen) · ball copra "12,197" (should be ₹12,917: phrase cut, figure on screen) · BBNJ first COP "January 2026" (should be January 2027: clause cut, date on screen) · covenants "1996" (should be 1966: clause cut, answer card shows 1966). Women-held share was read as "19%"; the screen shows the census figure, 19.5%.
**Facts:** see `01-research-brief.md` (verification log).

## WEEKLY — December 2nd week

| # | Visual cue | Narration (verbatim) |
|---|---|---|
"""
body = ''.join(f'| {r} | **{sc}** {vv} | {nar} |\n' for r, sc, vv, nar in ROWS)
nw = sum(len(n.split()) for *_, n in ROWS)
open(R + '02-master-script.md', 'w').write(hdr + body + f'\n*Running count: about {nw} words · about {nw / 135:.1f} min at 135 wpm, plus MCQ holds.*\n')
print('rows', len(ROWS), 'words', nw)
