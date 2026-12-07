# Flash cards for the Mon 7 Dec reels (Reel 1: Election Commission appointments; Reel 2: El Niño),
# current part + static part, with images taken from our own reel animations (img/).
# Owner, 7 Dec 2026: "these same reels content give me flash cards including static part ... add images also".
#   python3 make_flashcards.py   ->  Flash-Cards-EC-and-El-Nino.pdf (needs tools/pdf/render.js + Playwright)
import html, os, subprocess, pathlib

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[3]

# (kind, image, question, answer, tags)   kind: NEWS = this week's event · STATIC = the fixed fact behind it · TRAP
EC = [
 ('NEWS', 'bench', 'What does the Supreme Court Constitution Bench start hearing on 8 December 2026?',
  'Challenges to the 2023 law on appointing the Chief Election Commissioner (CEC) and the Election Commissioners (ECs). A 5-judge Bench led by Justice M.M. Sundresh hears it.', '#UPSC-Pre #UPSC-Mains-GS2'),
 ('STATIC', 'law', 'What is the full name of the 2023 law under challenge?',
  'The Chief Election Commissioner and Other Election Commissioners (Appointment, Conditions of Service and Term of Office) Act, 2023. It replaced the Election Commission (Conditions of Service of Election Commissioners and Transaction of Business) Act, 1991.', '#UPSC-Pre'),
 ('STATIC', 'panel', 'Who sits on the Selection Committee under the 2023 Act?',
  '1. Prime Minister (Chairperson)<br>2. Leader of the Opposition in the Lok Sabha (or the leader of the single largest opposition party)<br>3. A Union Cabinet Minister nominated by the PM<br>The President appoints on its recommendation.', '#UPSC-Pre #APPSC-G1-Pre #TGPSC-G1-Pre'),
 ('STATIC', 'panel', 'Who prepares the shortlist of names under the 2023 Act?',
  'A Search Committee headed by the Union Law Minister, with two Secretary-level officers, prepares a panel of five names. The Selection Committee may also consider a name outside this panel.', '#UPSC-Pre'),
 ('STATIC', 'law', 'What are the term and status of the CEC and ECs under the 2023 Act?',
  'Term: 6 years or until age 65, whichever is earlier. No reappointment. Salary: equal to the Cabinet Secretary (under the 1991 Act it was equal to a Supreme Court judge).', '#UPSC-Pre'),
 ('STATIC', 'cji', 'What did the Supreme Court rule in Anoop Baranwal v. Union of India (2 March 2023)?',
  'A 5-judge Constitution Bench said the CEC and ECs should be appointed on the advice of a panel of the PM, the Leader of the Opposition (or leader of the largest opposition party in the Lok Sabha) and the Chief Justice of India, until Parliament made a law.', '#UPSC-Pre #UPSC-Mains-GS2'),
 ('NEWS', 'sides', 'What are the two stated sides in the case?',
  'Petitioners: leaving the Chief Justice out of the panel hurts the Election Commission\'s independence.<br>Government: Parliament has made the law under Article 324(2), and it must prevail.<br>(The case is sub judice: no verdict yet.)', '#UPSC-Mains-GS2'),
 ('STATIC', 'law', 'What does Article 324 vest in the Election Commission?',
  'Superintendence, direction and control of the electoral rolls and of elections to Parliament, the State Legislatures, and the offices of President and Vice-President.', '#UPSC-Pre #APPSC-G1-Pre #TGPSC-G1-Pre'),
 ('TRAP', 'law', 'Prelims trap: does the Constitution fix who selects the CEC?',
  '<b>No.</b> Article 324(2): the EC has a CEC and as many ECs as the President fixes, and the President appoints them <b>subject to any law made by Parliament</b>. The Constitution fixes no selection committee, no qualifications and no term.', '#UPSC-Pre'),
 ('STATIC', 'bench', 'How can the CEC be removed? And the other ECs?',
  'CEC: only like a Supreme Court judge (Article 324(5)), on a resolution passed by a special majority in both Houses.<br>Other ECs: only on the recommendation of the CEC.', '#UPSC-Pre #UPSC-Mains-GS2'),
 ('STATIC', 'panel', 'When was the Election Commission set up, and when did it become multi-member?',
  'Set up on 25 January 1950 (now National Voters\' Day). Multi-member briefly from 16 October 1989 to January 1990, and permanently from 1 October 1993 (CEC + 2 ECs).', '#UPSC-Pre #CAPF'),
 ('TRAP', 'bench', 'Prelims trap: does the Election Commission of India conduct panchayat and municipal elections?',
  '<b>No.</b> State Election Commissions do: Article 243K (panchayats) and Article 243ZA (municipalities). The State Election Commissioner is appointed by the Governor.', '#UPSC-Pre #APPSC-G1-Pre #TGPSC-G1-Pre'),
]
EN = [
 ('NEWS', 'thermo', 'What did the WMO say on 3 December 2026?',
  'The current El Niño is the strongest since records began in 1950, and El Niño conditions are expected to continue until at least March 2027.', '#UPSC-Pre #UPSC-Mains-GS1'),
 ('STATIC', 'pacific', 'What is El Niño?',
  'Unusual warming of the sea surface in the central and eastern equatorial Pacific Ocean, off Peru and Ecuador. Spanish for "the little boy" (the Christ child): Peruvian fishermen noticed the warm water around Christmas.', '#UPSC-Pre #APPSC-G1-Pre'),
 ('STATIC', 'walker', 'What is the Walker circulation?',
  'An east–west loop of air over the equatorial Pacific: air rises over the warm western Pacific (Indonesia), flows east high up, sinks over the cool eastern Pacific, and returns west as the surface trade winds. In an El Niño year it weakens and the rising zone shifts east.', '#UPSC-Pre #UPSC-Mains-GS1'),
 ('STATIC', 'walker', 'What is ENSO? What is the Southern Oscillation?',
  'ENSO = El Niño–Southern Oscillation, the ocean and atmosphere acting together. The Southern Oscillation is a see-saw of air pressure between Tahiti (east Pacific) and Darwin (Australia). The Southern Oscillation Index is negative in El Niño.', '#UPSC-Pre'),
 ('STATIC', 'pacific', 'Why does El Niño hurt Peru\'s fisheries?',
  'Normally the cold Humboldt (Peru) Current and upwelling bring nutrient-rich cold water up, feeding plankton and anchovy. Warm El Niño water suppresses upwelling, so the fish catch falls.', '#UPSC-Pre #UPSC-Mains-GS1'),
 ('STATIC', 'dry', 'How does El Niño usually affect India?',
  'It often brings a weaker southwest monsoon, through a weaker Walker circulation and sinking air over our region. 2009 and 2015 were El Niño drought years. It is not automatic: other factors can offset it.', '#UPSC-Mains-GS1 #UPSC-Mains-GS3'),
 ('STATIC', 'iod', 'What is the Indian Ocean Dipole (IOD)?',
  'The difference in sea-surface temperature between the western Indian Ocean (Arabian Sea side) and the eastern Indian Ocean (south of Indonesia). <b>Positive IOD</b> = west warmer than east, usually good for India\'s monsoon. Example: 1997 had a very strong El Niño, but a positive IOD helped keep India\'s monsoon normal.', '#UPSC-Pre #UPSC-Mains-GS1'),
 ('TRAP', 'pacific', 'Prelims trap: El Niño and La Niña, which is warm and which is cool?',
  '<b>El Niño = warm</b> central and eastern Pacific, near South America; usually a weaker Indian monsoon.<br><b>La Niña = cool</b> phase, with stronger trade winds; usually helps our monsoon.', '#UPSC-Pre #APPSC-G1-Pre #TGPSC-G1-Pre'),
 ('STATIC', 'calendar', 'Which index region is watched to declare El Niño?',
  'The Niño 3.4 region of the central equatorial Pacific. NOAA counts El Niño when the sea-surface temperature there stays at least 0.5 °C above normal (its Oceanic Niño Index).', '#UPSC-Pre'),
 ('STATIC', 'thermo', 'What is the WMO? Where is it based?',
  'The World Meteorological Organization, a specialised agency of the United Nations, based in Geneva. Its Convention came into force on 23 March 1950 (World Meteorological Day). India\'s weather service, the IMD (1875), is under the Ministry of Earth Sciences.', '#UPSC-Pre #CAPF'),
]

def cards(title, colour, items, start):
    out = [f'<h2 style="border-color:{colour}">{title}</h2>']
    for i, (k, img, q, a, tags) in enumerate(items, start):
        out.append(f'''<div class="card {k.lower()}"><img src="img/{img}.jpg"><div class="body">
<div class="top"><span class="no">{i}</span><span class="kind">{ {"NEWS": "THIS WEEK", "STATIC": "STATIC", "TRAP": "PRELIMS TRAP"}[k] }</span></div>
<div class="q">{html.escape(q)}</div><div class="fold">answer · fold here</div><div class="a">{a}</div><div class="tags">{tags}</div></div></div>''')
    return '\n'.join(out)

CSS = '''
@font-face { font-family: "Noto Sans Telugu"; src: url("../../../../tools/pdf/fonts/NotoSansTelugu.ttf"); }
body { font-family: "DejaVu Sans", Arial, sans-serif; color: #1E2228; font-size: 9.2pt; line-height: 1.38; }
.cover { background: #1E2228; color: #fff; border-radius: 10px; padding: 14px 18px; margin-bottom: 10px; }
.cover h1 { margin: 0; font-size: 18pt; color: #F5D300; } .cover p { margin: 4px 0 0; font-size: 9pt; color: #E6EAEE; }
.key span { display: inline-block; padding: 2px 8px; border-radius: 3px; margin-right: 6px; font-weight: 700; font-size: 8pt; }
h2 { font-size: 12.5pt; border-left: 6px solid; padding-left: 8px; margin: 12px 0 8px; page-break-after: avoid; }
.card { display: flex; gap: 10px; border: 1.4px solid #CBD2D9; border-radius: 8px; padding: 8px; margin-bottom: 9px; page-break-inside: avoid; border-left-width: 6px; }
.card.news { border-left-color: #F5D300; } .card.static { border-left-color: #4A90C2; } .card.trap { border-left-color: #E5484D; background: #FFF6F6; }
.card img { width: 34mm; height: 38mm; object-fit: cover; border-radius: 6px; flex: none; }
.body { flex: 1; } .top { margin-bottom: 3px; }
.no { display: inline-block; background: #1E2228; color: #F5D300; font-weight: 700; border-radius: 50%; width: 20px; height: 20px; text-align: center; line-height: 20px; font-size: 8pt; margin-right: 6px; }
.kind { font-size: 7.5pt; font-weight: 700; letter-spacing: .5px; color: #555; }
.trap .kind { color: #E5484D; } .news .kind { color: #8A7400; } .static .kind { color: #2F6E9C; }
.q { font-weight: 700; font-size: 10.2pt; margin-bottom: 4px; }
.fold { border-top: 1.2px dashed #9AA3AE; font-size: 6.8pt; color: #8A929B; text-transform: uppercase; letter-spacing: 1px; padding-top: 1px; margin-bottom: 3px; }
.tags { font-size: 7pt; color: #6B7480; margin-top: 4px; }
.foot { font-size: 7.5pt; color: #6B7480; margin-top: 10px; }
'''

page = f'''<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<div class="cover"><h1>Flash Cards · 7 December 2026</h1>
<p>Decode UPSC with Mounika · Reel 1: Who picks India's Election Commissioners? · Reel 2: The strongest El Niño and our monsoon</p>
<p>How to use: read the question, cover the answer (or fold along the dashed line), say it aloud, then check.</p></div>
<div class="key"><span style="background:#F5D300">THIS WEEK</span><span style="background:#4A90C2;color:#fff">STATIC</span><span style="background:#E5484D;color:#fff">PRELIMS TRAP</span></div>
{cards('Reel 1 · Election Commission appointments (Polity, GS-2)', '#F5D300', EC, 1)}
{cards('Reel 2 · El Niño and the Indian monsoon (Geography, GS-1)', '#4A90C2', EN, len(EC) + 1)}
<div class="foot">Sources: Constitution of India (Arts 324, 243K, 243ZA); CEC and Other ECs (Appointment, Conditions of Service and Term of Office) Act, 2023; Anoop Baranwal v. Union of India (2023); Supreme Court cause list; WMO El Niño/La Niña Update (3 Dec 2026); NOAA Climate Prediction Center; IMD. Images: our own illustrations from the reels.</div>
</body></html>'''

out_html = HERE / 'flashcards.html'   # temporary; removed after the PDF is built
out_html.write_text(page, encoding='utf-8')
pdf = HERE / 'Flash-Cards-EC-and-El-Nino.pdf'
subprocess.run(['node', str(ROOT / 'tools/pdf/render.js'), str(out_html), str(pdf)], check=True, cwd=ROOT)
out_html.unlink(); print(pdf)
