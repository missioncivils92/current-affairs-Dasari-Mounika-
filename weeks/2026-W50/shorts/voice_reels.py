# W50 voice-only story reels (owner, 13 Dec 2026: "this week I want to give one voice over ... this kind of videos").
# Style from the owner's two reference reels: no face; one story or diagram builds on screen while the voice explains,
# with a big title card, a big-number card, a principle card and a closing question. Every caption is a keyword line, never karaoke (CLAUDE.md §6.2),
# and there are no drawn portraits of real people (owner rule): only generic figures, places, documents and diagrams.
# English with Telugu key lines (decision 42): the master keeps romanised Telugu; the recording PDF shows Telugu script.
#   python3 voice_reels.py      (run from this folder) -> 05-voice-story-reels.md + Voice-Story-Reels-Dec-2nd-Week.pdf
import sys, subprocess, os
sys.path.insert(0, '../../../tools'); from vo_numbers import to_digits

# each beat: (visual cue, narration, Telugu-script version of the Telugu line or '')
R = [
 dict(n='V1', title='Whose Seats Does the 10% EWS Quota Take?', tags='#UPSC-Pre #UPSC-Mains-GS2 #APPSC-G1-Pre #TGPSC-G1-Pre',
  facts='SC, Dec 2026: EWS 10% only from the open (unreserved) pool; SC/ST/OBC candidates cannot claim EWS; Patna HC judgment set aside, remanded (W50 brief, verification log). Static: 103rd Amendment 2019, Arts 15(6) and 16(6); Janhit Abhiyan v Union of India, 7 Nov 2022, 5 judges, 3:2. 101st = GST; 102nd = NCBC constitutional status.',
  beats=[
   ('`[KINETIC TEXT]` Title card, slate and gold: "100 SEATS. 10% EWS. WHOSE SEATS?" A college gate drawn in gold line.',
    "Imagine one hundred seats in a college, and ten of them go to the economically weaker sections. But whose seats are these ten? Ee prashnake Supreme Court ee vaaram answer ichindi.", 'ఈ ప్రశ్నకే Supreme Court ఈ వారం answer ఇచ్చింది.'),
   ('`[MIND MAP]` A block of 100 seat-dots splits into two halves, landing on the words: "RESERVED: SC · ST · OBC" and "OPEN CATEGORY".',
    "Out of the hundred, the seats reserved for Scheduled Castes, Scheduled Tribes and Other Backward Classes stay exactly as they are. The rest is the open category, which anyone can compete for.", ''),
   ('`[MIND MAP]` 10 dots lift out of the OPEN half only and turn gold: "EWS 10% = FROM OPEN POOL". A red cross on an arrow from the reserved half.',
    "This week the Supreme Court made it clear that the ten per cent EWS quota comes out of that open category only. And candidates who already have SC, ST or OBC reservation cannot claim EWS seats.", ''),
   ('`[KINETIC TEXT]` Constitution book opens: "103rd AMENDMENT · 2019" then "ARTICLE 15(6) · ARTICLE 16(6)".',
    "The EWS quota came through the one hundred and third Constitution Amendment of twenty nineteen, which added Article fifteen, clause six, for education, and Article sixteen, clause six, for public jobs.", ''),
   ('`[KINETIC TEXT]` Big number card on a bench of five chairs: "3 : 2" then "JANHIT ABHIYAN · 2022".',
    "In twenty twenty-two, in the Janhit Abhiyan case, a five-judge bench upheld it by a majority of three to two.", ''),
   ('`[KINETIC TEXT]` Red "PRELIMS TRAP" card: three stacked rows "101st = GST · 102nd = NCBC · 103rd = EWS". *Voice: slower.*',
    "Prelims trap: the one hundred and first amendment brought GST, the one hundred and second gave constitutional status to the Backward Classes Commission, and the one hundred and third brought EWS. Ee order gurtupettukondi!", 'ఈ order గుర్తుపెట్టుకోండి!'),
   ('`[KINETIC TEXT]` A large hand-drawn question mark, then "COMMENT YOUR ANSWER".',
    "One question for you: for EWS in central government jobs, what is the family income limit per year? Comment lo cheppandi.", 'కామెంట్‌లో చెప్పండి.'),
  ]),
 dict(n='V2', title='Bat, Toddy Pot, Human: How Nipah Spreads', tags='#UPSC-Pre #UPSC-Mains-GS3 #TGPSC-G1-Pre #APPSC-G1-Pre #TS-G2',
  facts='Telangana Health Dept bulletin, 9 Dec 2026: first outbreak, Jagtial + Karimnagar; suspected bat-contaminated palm toddy (reported). Static: reservoir Pteropus fruit bats (asymptomatic); spillover via contaminated sap/fruit; person-to-person by close contact; Malaysia 1999 (Sungai Nipah; pigs intermediate); India: Siliguri 2001; no licensed vaccine.',
  beats=[
   ('`[STORY SCENE]` Night, a palm tree with a clay pot tied under the cut; a fruit bat (generic) lands on the pot. Title: "BAT → POT → PERSON".',
    "At night, a fruit bat lands on a toddy pot tied to a palm tree. By morning, that pot can carry a virus. Ee chain ela pani chestundo chuddam.", 'ఈ chain ఎలా పని చేస్తుందో చూద్దాం.'),
   ('`[MIND MAP]` Node 1 "FRUIT BAT = HOST (does not fall sick)" → node 2 "SALIVA, URINE ON SAP".',
    "Fruit bats lick the sweet sap flowing into the pot. The bat itself does not fall sick, but its saliva and urine can carry the Nipah virus.", ''),
   ('`[MIND MAP]` Node 3 "RAW TODDY → HUMAN" → node 4 "CLOSE CONTACT → FAMILY, NURSES". Arrows draw on the words.',
    "In the morning, someone drinks that raw toddy, and the virus jumps into a human. From that patient, it can then pass to family members and nurses through close contact.", ''),
   ('`[GIS MAP]` Terrain map of north Telangana, labels "JAGTIAL · KARIMNAGAR" (no national outline). Caption "FIRST OUTBREAK IN TELANGANA".',
    "This week, Telangana reported its first Nipah outbreak, in Jagtial and Karimnagar districts, and officials suspect exactly this toddy route.", ''),
   ('`[TIMELINE]` A gold timeline: "1999 MALAYSIA (pigs = bridge)" → "2001 SILIGURI" → "2026 TELANGANA". Then a card "NO APPROVED VACCINE".',
    "Nipah was first identified in Malaysia in nineteen ninety-nine, where pigs were the bridge between bats and farmers. In India, it first appeared in Siliguri in two thousand one, and there is still no approved vaccine.", ''),
   ('`[KINETIC TEXT]` Calm teal card: "COVER THE POT · AVOID BAT-BITTEN FRUIT · REPORT FEVER EARLY". *Voice: warm, no alarm.*',
    "So the answer is not panic. Cover the pots, avoid fruit bitten by bats, and report fever with confusion or breathing trouble early.", ''),
   ('`[KINETIC TEXT]` Red "PRELIMS TRAP" card: "HOST = FRUIT BAT (Pteropus) · NOT THE PIG". *Voice: slower.*',
    "Prelims trap: the natural host of Nipah is the fruit bat of the genus Pteropus, not the pig. Idi gurtupettukondi!", 'ఇది గుర్తుపెట్టుకోండి!'),
   ('`[KINETIC TEXT]` Question mark card: "NIPAH IS NAMED AFTER A VILLAGE IN ... ?"',
    "Your question: the name Nipah comes from a village in which country? Comment lo cheppandi.", 'కామెంట్‌లో చెప్పండి.'),
  ]),
 dict(n='V3', title='Zero Duty, Still a Charge: India–EU Deal vs CBAM', tags='#UPSC-Pre #UPSC-Mains-GS2 #UPSC-Mains-GS3 #RBI-ESI',
  facts='Council of the EU approved signing, 9 Dec 2026; signing set for 16 Dec, Brussels; needs European Parliament consent. CBAM covers iron and steel, aluminium, cement, fertilisers, hydrogen, electricity; EU: no CBAM exemption under the FTA; India contesting CBAM/EUDR at WTO (W50 brief). CBDR principle (UNFCCC). The Odisha steel coil is an illustrative example, introduced with "imagine".',
  beats=[
   ('`[KINETIC TEXT]` Title card: "ZERO DUTY. STILL A CHARGE?" A steel coil drawn in gold line.',
    "A free trade deal removes customs duty. So why will Indian steel still pay a charge at Europe's border? Ikkade asalu twist undi.", 'ఇక్కడే అసలు twist ఉంది.'),
   ('`[STORY SCENE]` A steel coil on a truck → a ship → a European port gate. Caption "INDIA → EU".',
    "Imagine a steel coil leaving a plant in Odisha for a port in Europe. Under the India–EU free trade agreement, whose signing is set for December sixteenth in Brussels, its customs duty can fall to zero.", ''),
   ('`[MIND MAP]` At the port gate, two checkpoints: "1. CUSTOMS DUTY → 0 (FTA)" and "2. CARBON CHARGE → CBAM". The second lights up.',
    "But at the border, Europe asks a second question: how much carbon was emitted to make this steel? That charge is called CBAM, the Carbon Border Adjustment Mechanism.", ''),
   ('`[KINETIC TEXT]` Six tiles land one by one: "IRON & STEEL · ALUMINIUM · CEMENT · FERTILISERS · HYDROGEN · ELECTRICITY".',
    "It covers six sectors: iron and steel, aluminium, cement, fertilisers, hydrogen and electricity. The EU says the trade deal gives no exemption from it, and India is contesting it at the World Trade Organization.", ''),
   ('`[SPLIT]`-style dilemma, two halves: "EU: CLIMATE RULE" vs "INDIA: COMMON BUT DIFFERENTIATED RESPONSIBILITIES".',
    "India's stated argument rests on a climate principle called common but differentiated responsibilities: countries that polluted first should not make developing countries pay at the border.", ''),
   ('`[KINETIC TEXT]` Red "PRELIMS TRAP" card, three rows: "COUNCIL OF THE EU = MINISTERS · EUROPEAN COUNCIL = HEADS · EU PARLIAMENT = ELECTED". *Voice: slower.*',
    "Prelims trap: the Council of the EU is ministers, the European Council is heads of government, and only the European Parliament is directly elected. Ee moodu confuse avvakandi!", 'ఈ మూడు confuse అవ్వకండి!'),
   ('`[KINETIC TEXT]` Question mark card: "WHICH EU BODY MUST STILL CONSENT?"',
    "Your question: which EU body must still give its consent before this deal can enter into force? Comment lo cheppandi.", 'కామెంట్‌లో చెప్పండి.'),
  ]),
 dict(n='V4', title='Who Owns the Sea Beyond 200 Miles? BBNJ Explained', tags='#UPSC-Pre #UPSC-Mains-GS2 #UPSC-Mains-GS3 #CAPF',
  facts='Union Cabinet approved ratification, 10 Dec 2026. Static: territorial sea 12 nm, EEZ 200 nm (UNCLOS 1982); high seas about two-thirds of the ocean; BBNJ adopted June 2023, in force 17 Jan 2026; third UNCLOS implementing agreement (1994 Part XI seabed; 1995 fish stocks); nodal ministry in India: Ministry of Earth Sciences.',
  beats=[
   ('`[KINETIC TEXT]` Title card over dark ocean: "200 MILES OUT. WHOSE SEA?"',
    "Who owns the sea two hundred nautical miles beyond our coast? Evaroo kaadu! And that is exactly why this treaty matters.", 'ఎవరూ కాదు!'),
   ('`[MIND MAP]` Cross-section from the beach outwards; bands draw on the words: "12 nm TERRITORIAL SEA" → "200 nm EEZ" → "HIGH SEAS".',
    "Start at the beach. Up to twelve nautical miles is India's territorial sea. Up to two hundred nautical miles is our Exclusive Economic Zone, where we control fishing and resources. Beyond that lie the high seas, which belong to no country.", ''),
   ('`[KINETIC TEXT]` Big number card: "2/3 OF THE OCEAN" then "NO SINGLE LAW... UNTIL NOW".',
    "The high seas cover about two-thirds of the ocean, and until now no single law protected life there.", ''),
   ('`[MIND MAP]` Centre "BBNJ = HIGH SEAS TREATY"; four branches: "MARINE PROTECTED AREAS · IMPACT ASSESSMENT · GENETIC RESOURCES · TECHNOLOGY TRANSFER".',
    "On December tenth, the Union Cabinet approved India's ratification of the BBNJ Agreement, the High Seas Treaty. It can create protected areas on the high seas, require impact assessments, and share the benefits of marine genetic resources.", ''),
   ('`[TIMELINE]` "UNCLOS 1982" → "1994 SEABED" → "1995 FISH STOCKS" → "BBNJ = 3rd AGREEMENT". Card: "NODAL: MINISTRY OF EARTH SCIENCES".',
    "It is the third implementing agreement under UNCLOS, the nineteen eighty-two Law of the Sea convention. It came into force on January seventeenth, twenty twenty-six, and in India the nodal ministry is the Ministry of Earth Sciences.", ''),
   ('`[KINETIC TEXT]` Red "PRELIMS TRAP" card: "BBNJ ≠ INSIDE INDIA\'S EEZ · ONLY BEYOND IT". *Voice: slower.*',
    "Prelims trap: BBNJ does not apply inside India's Exclusive Economic Zone, only beyond it. Gurtupettukondi!", 'గుర్తుపెట్టుకోండి!'),
   ('`[KINETIC TEXT]` Question mark card: "THE OTHER TWO UNCLOS AGREEMENTS?"',
    "Your question: the other two UNCLOS agreements, of nineteen ninety-four and nineteen ninety-five, were about what? Comment lo cheppandi.", 'కామెంట్‌లో చెప్పండి.'),
  ]),
 dict(n='V5', title="Why India's Farms Are Shrinking: Agri Census", tags='#UPSC-Pre #UPSC-Mains-GS3 #APPSC-G1-Pre #TGPSC-G1-Pre #RBI-ESI',
  facts='11th Agricultural Census 2021–22 (provisional), released Dec 2026: about 16.8 crore operational holdings; average 1.08 ha (2015–16) → 0.96 ha; marginal (<1 ha) about 72%; women-operated share about 14% → 19.5%; cropping intensity 137% → 146%. Static: every 5 years, MoA&FW, FAO World Programme. The grandfather story is illustrative.',
  beats=[
   ('`[STORY SCENE]` A generic farmer figure stands on one large green field; the field splits into smaller plots as generic children figures appear. Title "ONE FARM → MANY PLOTS".',
    "A grandfather farms one big field. Two generations later, his grandchildren each farm a small strip of it. Mana polalu enduku chinnavi avutunnayi?", 'మన పొలాలు ఎందుకు చిన్నవి అవుతున్నాయి?'),
   ('`[MIND MAP]` The field divides again on the word "divided": "LAND DIVIDED AMONG CHILDREN → SMALLER FARMS".',
    "When land is divided among children, generation after generation, every farm gets smaller. The eleventh Agricultural Census, for the year twenty twenty-one to twenty-two, released this week with provisional figures, shows exactly this.", ''),
   ('`[DATA CHART]` Two bars at final values: "2015–16: 1.08 ha" → "2021–22: 0.96 ha". Caption "BELOW 1 HECTARE: A FIRST". Source line: Ministry of Agriculture (provisional).',
    "India now has about sixteen point eight crore farm holdings, but the average holding has fallen from one point zero eight hectares to zero point nine six hectares, below one hectare for the first time.", ''),
   ('`[KINETIC TEXT]` Big number card: "72% = MARGINAL (< 1 ha)". Then a gold card "WOMEN: 19.5% OF HOLDINGS".',
    "About seventy-two per cent of all holdings are now marginal, that is, less than one hectare. The good news: the share of holdings in women's names has risen to nineteen point five per cent.", ''),
   ('`[KINETIC TEXT]` Card: "AGRICULTURE CENSUS · EVERY 5 YEARS · MINISTRY OF AGRICULTURE · FAO PROGRAMME".',
    "The Agricultural Census is held every five years by the Ministry of Agriculture and Farmers Welfare, following the FAO's world programme.", ''),
   ('`[KINETIC TEXT]` Red "PRELIMS TRAP" card: "MARGINAL < 1 ha · SMALL = 1–2 ha". *Voice: slower.*',
    "Prelims trap: marginal means less than one hectare, while small means one to two hectares. Ee difference gurtupettukondi!", 'ఈ difference గుర్తుపెట్టుకోండి!'),
   ('`[KINETIC TEXT]` Question mark card: "CROPPING INTENSITY = ? ÷ ? × 100".',
    "Your question: cropping intensity rose from one hundred thirty-seven to one hundred forty-six per cent. How is cropping intensity calculated? Comment lo cheppandi.", 'కామెంట్‌లో చెప్పండి.'),
  ]),
]
ANSWERS = {'V1': 'Gross annual family income below 8 lakh rupees (DoPT Office Memorandum, 31 Jan 2019).',
           'V2': 'Malaysia (Sungai Nipah).', 'V3': 'The European Parliament.', 'V4': '1994: deep seabed mining (Part XI); 1995: straddling and highly migratory fish stocks.',
           'V5': 'Gross cropped area ÷ net sown area × 100.'}

def wc(s): return len(s.split())

# 1. master script (romanised Telugu, numbers in words)
pack = ['# Voice-Only Story Reels — 2026-W50 (Mon 7 – Sat 12 Dec 2026)', '',
 '**Owner request, Sun 13 Dec 2026:** "This week I want to give one voice over, this kind of videos." Reference reels: a case-story explainer (cream diagram that builds character by character) and a dark gold "constitutional battle" explainer (title card → document → big-number card → principle flowchart → closing question).', '',
'**Use (decision 56):** these five story chains are the visual plan for the voice-only weekly (Parts 7, 1, 2, 3 and 5). Daily reels keep the camera-plus-voice format, so these are not recorded as separate reels.', '',
 '**Format for all five:** voice only, no camera. Each reel follows one story chain: title-card hook → story scene → the diagram builds node by node on its keyword → big-number card → static fact → red Prelims Trap → closing question for comments. Captions are keyword lines (2–6 words), not word-by-word (§6.2). There are no drawn faces of real people, only generic figures, places, documents and diagrams. English with Telugu key lines (decision 42).', '',
 '**Creative idea logged for the Monday review:** the "closing comment question": every reel ends on an open question whose answer we pin after 24 h, to test whether comments lift reach.', '']
for r in R:
  words = sum(wc(b[1]) for b in r['beats'])
  pack += [f"## Reel {r['n']} · {r['title']}", '', f"**Tags:** {r['tags']}", '', f"**Facts and sources:** {r['facts']}", '',
           '| # | Visual cue | Narration (verbatim) |', '|---|---|---|']
  pack += [f"| {r['n']}.{i} | {v} | {t} |" for i, (v, t, _) in enumerate(r['beats'], 1)]
  pack += ['', f"*{words} words · about {round(words / 2.3)} s*", '', f"**Pinned answer:** {ANSWERS[r['n']]}", '',
           f"**YouTube Shorts title:** {r['title'][:46]} #UPSC #Shorts", '']
open('05-voice-story-reels.md', 'w').write('\n'.join(pack))

# 2. one recording PDF for all five (numbers as digits, decision 38; Telugu in Telugu script)
css = '<style>body{font-size:13pt;line-height:1.55} .te{font-family:"Noto Sans Telugu";color:#B45309;font-size:14pt;font-weight:700} .tag{display:inline-block;background:#F5D300;color:#1E2228;font-weight:800;padding:1px 8px;border-radius:4px;font-size:10pt} h2{page-break-before:auto}</style>'
md = [css, '<div class="cover">', '<div class="brand">DECODE UPSC <span>with Mounika</span></div>', '<h1>Voice-Only Story Reels</h1>',
      '<p class="sub">December 2nd Week · 5 reels · voice only, no camera · about 80 s each</p>', '</div>', '',
      '**How to record:** voice only, so no camera this week. You can record all 5 reels in one file: say "Reel 1", "Reel 2" and so on before each, and leave a 2-second pause between paragraphs, so I can cut each line onto its picture. Tell it like a story, warm and calm, as if you are explaining to one student. Read the Telugu lines just as you say them in class. Your own words are fine if the facts stay the same.', '']
for k, r in enumerate(R, 1):
  md += [f"## Reel {k} · {r['title']}", '']
  for v, t, te in r['beats']:
    md += [to_digits(t), '']
    if te: md += [f'<span class="te">{te}</span>', '']
open('rec-voice.md', 'w').write('\n'.join(md))
html = os.path.abspath('../../../tools/pdf/rec-voice.html'); out = os.path.abspath('Voice-Story-Reels-Dec-2nd-Week.pdf')
subprocess.run(['pandoc', 'rec-voice.md', '-f', 'markdown-fancy_lists', '-t', 'html5', '-s', '--css', 'style.css', '--metadata', 'pagetitle=Decode UPSC reels', '-o', html], check=True)
subprocess.run(['node', 'render.js', html, out, 'Week 50, 2026'], cwd='../../../tools/pdf', check=True); os.remove(html); os.remove('rec-voice.md')
print(out)
