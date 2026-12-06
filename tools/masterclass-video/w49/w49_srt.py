import json, re, sys, textwrap
W = sys.argv[1]; out = sys.argv[2]
tl = json.load(open(f'{W}/tl.json')); log = json.load(open(f'{W}/srclog.json')); caps = json.load(open(f'{W}/cam_caps.json'))
rows = {m.group(1): m.group(2) for m in re.finditer(r"^\| ([\w.]+) \| \*\*S\d+\*\* .*? \| (.*?) \|$", open(f'{W}/rows_digits.md').read(), re.M)}
segs, o = [], 0.0
for op in tl['audio_plan']:
    if op[0] == 'src': segs.append((op[1], op[2], o)); o += op[2] - op[1]
    else: o += op[1]
def M(t):
    for a, b, oo in segs:
        if a - 1e-3 <= t <= b + 1e-3: return oo + (t - a)
    best = min(segs, key=lambda s: min(abs(t - s[0]), abs(t - s[1]))); return best[2] + (min(max(t, best[0]), best[1]) - best[0])
def pieces(text, n=84):
    out = []
    for sent in re.split(r'(?<=[.?!])\s+', text.strip()):
        if len(sent) <= n: out.append(sent); continue
        parts = re.split(r'(?<=,)\s+', sent); cur = ''
        for p in parts:
            if cur and len(cur) + len(p) + 1 > n: out.append(cur); cur = p
            else: cur = (cur + ' ' + p).strip()
        while len(cur) > n:
            k = cur.rfind(' ', 0, n); out.append(cur[:k]); cur = cur[k + 1:]
        if cur: out.append(cur)
    return [p for p in out if p]
cues = []
for rid, (take, a, st, en) in log['cam'].items():
    for t0, t1, txt in caps[take]:
        s0, s1 = max(st, st + t0 - a), min(en, st + t1 - a)
        if s1 - s0 < 0.3: continue
        ps = pieces(txt); L = sum(len(p) for p in ps)
        x = s0
        for p in ps: d = (s1 - s0) * len(p) / L; cues.append((M(x), M(x + d), p)); x += d
for rid, (f, a0, st, en) in log['vo'].items():
    ps = pieces(rows[rid]); L = sum(len(p) for p in ps); x = st + 0.1; span = en - st - 0.3
    for p in ps: d = span * len(p) / L; cues.append((M(x), M(x + d), p)); x += d
cues.sort()
def ts(t): h, r = divmod(t, 3600); m, s = divmod(r, 60); return f'{int(h):02d}:{int(m):02d}:{int(s):02d},{int(round((s % 1) * 1000)) % 1000:03d}'
with open(out, 'w') as fo:
    for i, (a, b, p) in enumerate(cues, 1):
        b = min(b, cues[i][0] - 0.02) if i < len(cues) else b
        fo.write(f'{i}\n{ts(a)} --> {ts(b)}\n' + '\n'.join(textwrap.wrap(p, 44)) + '\n\n')
print(len(cues), 'cues')
