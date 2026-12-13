# W50 captions: one .srt from the timeline (rows timed to her recording), text from the master narration with
# numbers as digits (human-corrected spelling of names; the misread phrases are already cut from audio and script).
#   python3 -I w50_srt.py <tl.json> <out.srt>
import json, re, sys, textwrap
sys.path.insert(0, '/home/user/current-affairs-Dasari-Mounika-/tools'); from vo_numbers import to_digits, value, suffix, MONTHS
tl = json.load(open(sys.argv[1]))
def pieces(text, n=84):
    out = []
    for sent in re.split(r'(?<=[.?!])\s+', text.strip()):
        if len(sent) <= n: out.append(sent); continue
        cur = ''
        for p in re.split(r'(?<=[,:;])\s+', sent):
            if cur and len(cur) + len(p) + 1 > n: out.append(cur); cur = p
            else: cur = (cur + ' ' + p).strip()
        while len(cur) > n: k = cur.rfind(' ', 0, n); out.append(cur[:k]); cur = cur[k + 1:]
        if cur: out.append(cur)
    return [p for p in out if p]
cues = []
for r in tl['rows']:
    txt = to_digits(r['text'])
    txt = re.sub(MONTHS + r" ((?:[a-z]+-)?[a-z]+(?:st|nd|rd|th))\b", lambda m: (lambda v: m.group(0).split(' ')[0] + ' ' + str(v[0]) + suffix(v[0]) if v and v[1] else m.group(0))(value([m.group(1)])), txt)
    ps = pieces(txt)
    if not ps: continue
    a = r['start'] + (r['wt'][0][1] if r['wt'] else 0) + 0.05; b = r['start'] + (r['wt'][-1][1] if r['wt'] else r['end'] - r['start']) + 0.5
    b = min(b, r['end'] - 0.05); L = sum(len(p) for p in ps); x = a
    for p in ps: d = (b - a) * len(p) / L; cues.append((x, x + d, p)); x += d
INTRO = 3.5   # the logo intro clip is prepended to the final video (13 Dec), so every cue moves by its length
def ts(t): t += INTRO; h, rm = divmod(t, 3600); m, s = divmod(rm, 60); return f'{int(h):02d}:{int(m):02d}:{int(s):02d},{int(round((s % 1) * 1000)) % 1000:03d}'
with open(sys.argv[2], 'w') as fo:
    for i, (a, b, p) in enumerate(cues, 1):
        if i < len(cues): b = min(b, cues[i][0] - 0.02)
        fo.write(f'{i}\n{ts(a)} --> {ts(b)}\n' + '\n'.join(textwrap.wrap(p, 44)) + '\n\n')
print(len(cues), 'cues')
