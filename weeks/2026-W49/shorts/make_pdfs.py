# Build the two recording PDFs (camera lines, voice-over) from reels.py. Numbers as digits (decision 38).
import sys, subprocess, os
sys.path.insert(0, '../../../tools'); from vo_numbers import to_digits
src = open('reels.py').read().split("def wc(s)")[0]; ns = {}; exec(src, ns); R, CLOSE = ns['R'], ns['CLOSE']
css = '<style>body{font-size:13pt;line-height:1.5} .te{font-family:"Noto Sans Telugu";color:#B45309;font-size:14pt;font-weight:700} .tag{display:inline-block;background:#F5D300;color:#1E2228;font-weight:800;padding:1px 8px;border-radius:4px;font-size:10pt}</style>'
def cover(t, sub): return [css, '<div class="cover">', '<div class="brand">DECODE UPSC <span>with Mounika</span></div>', f'<h1>{t}</h1>', f'<p class="sub">{sub}</p>', '</div>', '']
def fix(t): return to_digits(t).replace('NVS-zero-three', 'NVS-03').replace('Article 324 two', 'Article 324(2)')
def te(eng, tel): return [fix(eng), '', f'<span class="te">{tel}</span>', '']
cam = cover('12 Daily Reels: Camera Lines', 'Mon 7 – Sat 12 Dec 2026 · say each line into the lens · each is one small take')
cam += ['**How to use:** 2 small takes per reel, the hook and the trap, plus the close, which is the same for all 12 reels: record it **once**. Your own words are fine if the facts stay the same.', '', '### Close (record once, for all 12 reels)', ''] + te(*CLOSE)
for r in R:
    cam += [f"### Reel {r['n']} · {r['day']} · {r['title']}", '', '<span class="tag">HOOK</span>', ''] + te(*r['hook']) + ['<span class="tag">TRAP</span>', ''] + te(*r['trap'])
vo = cover('12 Daily Reels: Voice-Over Script', 'Mon 7 – Sat 12 Dec 2026 · voice only · points 1 to 5 of each reel')
vo += ["**How to use:** read each reel's five points in one go, with a small pause between points. Slow down a little on numbers and names. One audio file per reel is perfect (Reel 1, Reel 2 …).", '']
for r in R:
    vo += [f"### Reel {r['n']} · {r['day']} · {r['title']}", ''] + [f"{i}. {fix(p)}" for i, p in enumerate(r['pts'], 1)] + ['']
for name, body, out in [('camera-lines', cam, 'Reels-Camera-Lines-Dec-2nd-Week.pdf'), ('voice-over-script', vo, 'Reels-Voice-Over-Dec-2nd-Week.pdf')]:
    open(name + '.md', 'w').write('\n'.join(body))
    html = os.path.abspath(f'../../../tools/pdf/{name}.html')
    subprocess.run(['pandoc', name + '.md', '-f', 'markdown-fancy_lists', '-t', 'html5', '-s', '--css', 'style.css', '--metadata', 'pagetitle=Decode UPSC reels', '-o', html], check=True)
    subprocess.run(['node', 'render.js', html, os.path.abspath(out), 'Week 49, 2026'], cwd='../../../tools/pdf', check=True); os.remove(html)
print('ok')
