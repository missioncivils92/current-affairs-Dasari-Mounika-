# W50 reels: one data source -> 04-shorts-pack.md (master, Telugu romanised) + one recording PDF per reel.
# Same format as W49 (decisions 42, 47, 54): hook (FACE) -> 5 points (voice) -> point 6 = Prelims trap (FACE).
# The two trap takes end with a "remember" line, so no separate close (as recorded in W49).
#   python3 reels.py            (run from this folder)
import sys, subprocess, os
sys.path.insert(0, '../../../tools'); from vo_numbers import to_digits

R = [
 dict(n=13, day='Fri 11 Dec', slug='Nipah-Telangana', title='Nipah Reaches Telangana: What Is This Virus?',
  tags='#UPSC-Pre #UPSC-Mains-GS2 #UPSC-Mains-GS3 #TGPSC-G1-Pre #APPSC-G1-Pre #TS-G2',
  hook=("A virus that comes from fruit bats has reached Telangana for the first time. Asalu Nipah ante enti? Bhayapadakandi, ardham chesukundam!",
        "అసలు Nipah అంటే ఏంటి? భయపడకండి, అర్థం చేసుకుందాం!"),
  pts=["Telangana has reported its first Nipah outbreak, in Jagtial and Karimnagar districts. The state's bulletin of December ninth confirmed six cases, including five deaths.",
       "Officials suspect palm toddy contaminated by fruit bats. Nearly seven hundred people are being monitored, and the central response team says the outbreak is under control.",
       "Nipah is a zoonotic virus, which means it jumps from animals to people. Its natural host is the fruit bat, also called the flying fox, and it can also spread from person to person through close contact.",
       "It was first identified in Malaysia in nineteen ninety-nine. In India, it first appeared in Siliguri in two thousand one, and Kerala has seen several outbreaks since two thousand eighteen.",
       "There is no approved vaccine or specific medicine yet. Samples are confirmed at ICMR's National Institute of Virology in Pune, and the WHO lists Nipah as a priority disease."],
  trap=("Prelims trap: the natural host of Nipah is the fruit bat, not the pig. In Malaysia, pigs were only the bridge to humans. Idi gurtupettukondi!",
        "ఇది గుర్తుపెట్టుకోండి!"),
  facts='Telangana Health Dept bulletin (Wed 9 Dec 2026): 6 confirmed, 5 deaths, Jagtial + Karimnagar; ~700 under surveillance; suspected bat-contaminated palm toddy (reported); NJORT: under control (South First, Down To Earth, AIR). Static: Henipavirus (Paramyxoviridae); reservoir Pteropus fruit bats; Malaysia 1998–99 (pigs as intermediate host), named 1999; India: Siliguri 2001, Nadia 2007, Kerala 2018 onwards; ICMR-NIV Pune; WHO R&D Blueprint priority disease; no licensed vaccine or specific antiviral.'),
]

def wc(s): return len(s.split())
def fix(t): return to_digits(t)

# 1. master shorts pack (append-only table per reel)
pack = ['# Shorts Pack — 2026-W50 (Mon 7 – Sat 12 Dec 2026)', '',
 '**Week covered:** Mon 7 – Sat 12 Dec 2026. W49\'s 12 daily reels (7–12 Dec) keep running; W50 adds reels on the week\'s most-searched exam topics (owner, 11 Dec: "last week I got only 30 views, do more deep search").', '']
for r in R:
  words = wc(r['hook'][0]) + sum(map(wc, r['pts'])) + wc(r['trap'][0])
  pack += [f"## Reel {r['n']} · {r['day']} · {r['title']}", '', f"**Tags:** {r['tags']}", '', f"**Facts and sources:** {r['facts']}", '',
    '| # | Visual cue | Narration (verbatim) |', '|---|---|---|',
    f"| {r['n']}.H | `[FACE]` `[KINETIC TEXT]` Hook band. *Voice: calm, curious; no alarm.* | {r['hook'][0]} |"]
  pack += [f"| {r['n']}.{i} | `[STORY SCENE]` Point {i}: cinematic scene + one caption line. | {p} |" for i, p in enumerate(r['pts'], 1)]
  pack += [f"| {r['n']}.6 | `[FACE]` Red band \"PRELIMS TRAP\". *Voice: slower.* | {r['trap'][0]} |", '',
    f"*{words} words · about {round(words / 2.3)} s*", '', f"**YouTube Shorts title:** {r['title'][:46]} #UPSC #Shorts", '']
open('04-shorts-pack.md', 'w').write('\n'.join(pack))

# 2. one recording PDF per reel: camera lines first, then the voice-over (numbers as digits, decision 38)
css = '<style>body{font-size:13pt;line-height:1.5} .te{font-family:"Noto Sans Telugu";color:#B45309;font-size:14pt;font-weight:700} .tag{display:inline-block;background:#F5D300;color:#1E2228;font-weight:800;padding:1px 8px;border-radius:4px;font-size:10pt}</style>'
for r in R:
  md = [css, '<div class="cover">', '<div class="brand">DECODE UPSC <span>with Mounika</span></div>', f"<h1>Reel: {r['title']}</h1>",
        f"<p class=\"sub\">{r['day']} 2026 · 2 camera takes + 1 voice-over · about 75 s</p>", '</div>', '',
        '**How to record:** 2 small camera takes (the hook and the trap), then read the 5 voice points in one go with a small pause between them. Calm and warm, no alarm. Your own words are fine if the facts stay the same.', '',
        '## 🎥 Camera take 1: Hook', '', '<span class="tag">HOOK</span>', '', fix(r['hook'][0]), '', f"<span class=\"te\">{r['hook'][1]}</span>", '',
        '## 🎙️ Voice-over: points 1 to 5', ''] + [f"{i}. {fix(p)}" for i, p in enumerate(r['pts'], 1)] + ['',
        '## 🎥 Camera take 2: Prelims trap', '', '<span class="tag">TRAP</span>', '', fix(r['trap'][0]), '', f"<span class=\"te\">{r['trap'][1]}</span>", '']
  name = f"rec-{r['n']}"; open(name + '.md', 'w').write('\n'.join(md))
  html = os.path.abspath(f'../../../tools/pdf/{name}.html'); out = os.path.abspath(f"Reel-{r['n']}-{r['slug']}-Recording.pdf")
  subprocess.run(['pandoc', name + '.md', '-f', 'markdown-fancy_lists', '-t', 'html5', '-s', '--css', 'style.css', '--metadata', 'pagetitle=Decode UPSC reel', '-o', html], check=True)
  subprocess.run(['node', 'render.js', html, out, 'Week 50, 2026'], cwd='../../../tools/pdf', check=True); os.remove(html); os.remove(name + '.md')
  print(out)
