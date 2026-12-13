# W50 (voice only, decision 56): lay the owner's 4 voice files onto the master rows.
# Each row's start is found by matching its opening words against the fine Whisper transcript (asr<i>.json);
# a row ends where the next row in the same file starts. CUTS_VO removes the five misread phrases.
# Writes <W>/full50.wav, <W>/align.json (words spread evenly in each row) and <W>/srclog.json.
#   python3 -I w50_build.py <W>      (W holds vo/r1..r4.mp3 and vo/asr1..4.json)
import json, re, subprocess, sys, difflib
from pathlib import Path
R = Path('/home/user/current-affairs-Dasari-Mounika-'); W = Path(sys.argv[1]); VO = W / 'vo'
VOICE = "highpass=f=80,equalizer=f=3000:t=o:w=1.2:g=1.5"
PART_FILE = {1: 1, 2: 1, 3: 1, 4: 1, 5: 2, 6: 2, 7: 2, 8: 3, 9: 3, 10: 3, 11: 4, 12: 4}
CUTS_VO = {3: [(5.60, 11.23), (22.49, 28.04), (29.20, 40.95)],   # "Geological" ×2 · ozone "75%" sentence
           2: [(200.85, 203.78)],                                 # ball copra "12,197"
           1: [(383.40, 388.28)],                                 # BBNJ first COP "January 2026"
           4: [(67.30, 73.86)]}                                   # covenants "1996"
def run(c): subprocess.run(c, check=True)
def dur(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)], capture_output=True, text=True).stdout)
NUMW = set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand lakh crore and point per cent oh'.split())
def words(t): return [w for w in re.findall(r"[a-z]+", t.lower()) if w not in NUMW]

md = (R / 'weeks/2026-W50/weekly/02-master-script.md').read_text()
rows = [(m.group(1), m.group(2), m.group(3), m.group(4)) for m in re.finditer(r"^\| ([\w.]+) \| \*\*(S\d+)\*\* (.*?) \| (.*?) \|$", md, re.M)]
asr = {i: json.load(open(VO / f'asr{i}.json'))['chunks'] for i in (1, 2, 3, 4)}
def stream(i):
    out = []
    for a, b, t in asr[i]:
        ws = words(t)
        for k, w in enumerate(ws): out.append((w, a + (b - a) * k / max(1, len(ws)), a))
    return out
S = {i: stream(i) for i in asr}; pos = {i: 0 for i in asr}
def find(i, text, n=7):
    q = words(text)[:n]; st = S[i]; best, bi = 0, None
    for j in range(pos[i], min(len(st), pos[i] + 600)):
        r = difflib.SequenceMatcher(None, ' '.join(q), ' '.join(w for w, *_ in st[j:j + n])).ratio()
        if r > best + 0.02: best, bi = r, j
        if best > 0.85: break
    if bi is None or best < 0.4: raise SystemExit(f'no match for: {text[:60]} (file {i}, best {best:.2f})')
    pos[i] = bi + 1; w, t, c0 = st[bi]
    print(f'  match f{i} {t:7.2f} {best:.2f} | {" ".join(q)} | {" ".join(x for x, *_ in st[bi:bi + n])}')
    return c0 if abs(t - c0) < 0.8 else t
start = {}
OVERRIDE = {'8.2': 4.24, '8.3': 28.04}                          # "First, a new coral" / "Second, ozone" open their own rows
for rid, sc, vis, nar in rows:
    f = PART_FILE[int(rid.split('.')[0])]; t = find(f, nar); start[rid] = (f, OVERRIDE.get(rid, t))
order = [r for r, *_ in rows]; ends = {}
for k, rid in enumerate(order):
    f, t = start[rid]; nxt = next((start[r][1] for r in order[k + 1:] if start[r][0] == f), None)
    ends[rid] = nxt if nxt is not None else max(c[1] for c in asr[f] if c[2] and not c[2].startswith(('[', '(')))
(W / 'parts').mkdir(exist_ok=True)
items, clock, out, LOG = [], 0.0, [], {}
for k, (rid, sc, vis, nar) in enumerate(rows, 1):
    f, a = start[rid]; b = ends[rid]; keep = [(a, b)]
    for x, y in CUTS_VO.get(f, []):
        nk = []
        for p0, p1 in keep:
            if y <= p0 or x >= p1: nk.append((p0, p1)); continue
            if x > p0: nk.append((p0, x))
            if y < p1: nk.append((y, p1))
        keep = [q for q in nk if q[1] - q[0] > 0.15]
    name = f'{k:03d}_{rid.replace(".", "_")}'; tmp = W / 'parts' / f'{name}_t.wav'; pa = W / 'parts' / f'{name}.wav'; src = VO / f'r{f}.mp3'
    fl = ';'.join(f"[0:a]atrim={x}:{y},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={max(0, y - x - 0.03)}:d=0.03[a{j}]" for j, (x, y) in enumerate(keep))
    run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(src), '-filter_complex', fl + ';' + ''.join(f'[a{j}]' for j in range(len(keep))) + f'concat=n={len(keep)}:v=0:a=1,{VOICE}[o]', '-map', '[o]', '-ar', '48000', '-ac', '1', '-c:a', 'pcm_f32le', str(tmp)])
    o = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', str(tmp), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = float([l for l in o.splitlines() if l.strip().startswith('I:')][-1].split()[1]); g = max(-6, min(12, -15 - I))
    run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(tmp), '-af', f'volume={g:.2f}dB,alimiter=limit=0.89:level=false', '-c:a', 'pcm_f32le', str(pa)])
    d = dur(pa); st = clock; clock += d; items.append(pa); out.append((rid, sc, st, clock)); LOG[rid] = [f, [list(map(lambda v: round(v, 2), q)) for q in keep], round(st, 2), round(clock, 2)]
    print(f'{rid:6s} f{f} {a:7.2f}-{b:7.2f} → {st:7.2f}-{clock:7.2f}' + ('  cuts' if len(keep) > 1 or keep[0] != (a, b) else ''))
(W / 'alist.txt').write_text(''.join(f"file '{p}'\n" for p in items))
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(W / 'alist.txt'), '-c:a', 'pcm_f32le', str(W / 'full50.wav')])
AR = []
for (rid, sc, st, en), (_, _, _, nar) in zip(out, rows):
    ws = re.findall(r"[A-Za-z0-9']+", nar.lower()); a0, a1 = st + 0.05, en - 0.05; d = (a1 - a0) / max(1, len(ws))
    AR.append({'scene': sc, 'start': a0, 'end': a1, 'sent_starts': [a0], 'words': [[w, round(a0 + j * d, 3), round(a0 + (j + 0.9) * d, 3)] for j, w in enumerate(ws)]})
json.dump({'audio': 'full50.wav', 'duration': clock, 'method': 'manual (fine Whisper chunks)', 'anchor_share': 0, 'fallback_chunks': 0, 'chunks': [], 'rows': AR}, open(W / 'align.json', 'w'))
json.dump(LOG, open(W / 'srclog.json', 'w'), indent=0)
print('total', round(clock, 1), 's ·', len(out), 'rows')
