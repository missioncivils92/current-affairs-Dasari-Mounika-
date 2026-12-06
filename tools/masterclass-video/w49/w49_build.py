# W48: assemble the as-recorded programme (17 camera takes + 4 voice-over files) into one source clock,
# write the as-recorded script (layout tags only on camera rows), align.json, full49.wav (natural voice, decision 50)
# and cam_full.mp4 (graded camera on the same clock, black during voice-over).
import json, re, subprocess, sys, difflib
from pathlib import Path
R = Path('/home/user/current-affairs-Dasari-Mounika-'); W = Path(sys.argv[1])
CAM, VO = W.parent / 'w49cam', W.parent / 'w49cam'
G = "curves=master='0/0 0.25/0.33 0.5/0.62 0.75/0.85 1/1',eq=saturation=1.12:contrast=1.02,unsharp=5:5:0.6"
L = "curves=master='0/0.03 0.3/0.42 0.6/0.74 1/1',colorbalance=rm=0.02:bm=-0.015"
MASK = W / 'mask.png'
VOICE = "highpass=f=80,equalizer=f=3000:t=o:w=1.2:g=1.5"
TAKES = dict(zip(['W.0','W.1','1.1','2.1','3.1','4.1','5.1','B.1','6.1','7.1','8.1','9.1','10.1','11.1','12.1','M.1','W.9'], ['k%02d' % i for i in range(1, 18)]))
SPAN = {'W.0': (0.0, 43.35)}
CUTS = {}
CUTS_VO = {}
PART_FILE = {1: 2, 2: 2, 3: 2, 4: 2, 5: 3, 6: 3, 7: 3, 8: 3, 9: 4, 10: 4, 11: 4, 12: 4}

def run(c): subprocess.run(c, check=True)
def dur(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)], capture_output=True, text=True).stdout)
NUMW = set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand lakh crore and point per cent oh'.split())
def words(t): return [w for w in re.findall(r"[a-z]+", t.lower()) if w not in NUMW and not w.endswith('th') or w in ('the', 'with', 'both', 'north', 'south')]

# ---- master rows
md = (R / 'weeks/2026-W49/weekly/02-master-script.md').read_text()
rows = [(m.group(1), m.group(2), m.group(3), m.group(4)) for m in re.finditer(r"^\| ([\w.]+) \| \*\*(S\d+)\*\* (.*?) \| (.*?) \|$", md, re.M)]
VOtext = {}
for blk in re.split(r'\n### ', (R / 'weeks/2026-W49/weekly/voice-over-script.md').read_text())[1:]:
    hd, body = blk.split('\n', 1); n = int(re.match(r'Part (\d+)', hd).group(1)); VOtext[n] = [p.strip() for p in body.split('\n\n') if p.strip() and not p.startswith('>') and not p.startswith('*(')]

# ---- VO: find each row's start in its file by matching the row's opening words against the fine transcript
asr = {i: json.load(open(VO / f'asr{i}.json'))['chunks'] for i in (2, 3, 4)}
def stream(i):
    out = []
    for a, b, t in asr[i]:
        ws = words(t)
        for k, w in enumerate(ws): out.append((w, a + (b - a) * k / max(1, len(ws)), a))
    return out
S = {i: stream(i) for i in asr}
pos = {i: 0 for i in asr}
def find(i, text, n=7):
    q = words(text)[:n]; st = S[i]; best, bi = 0, None
    for j in range(pos[i], min(len(st), pos[i] + 900)):
        r = difflib.SequenceMatcher(None, ' '.join(q), ' '.join(w for w, *_ in st[j:j + n])).ratio()
        if r > best + 0.02: best, bi = r, j
        if best > 0.85: break
    if bi is None or best < 0.35: raise SystemExit(f'no match for: {text[:60]} (file {i}, best {best:.2f})')
    pos[i] = bi + 1; print('  match', i, round(st[bi][1],1), round(best,2), ' '.join(q), '|', ' '.join(w for w,*_ in st[bi:bi+n]))
    w, t, chunk_start = st[bi]
    return chunk_start if abs(t - chunk_start) < 0.8 else t, best

vo_rows = {}                                              # row id -> (file, start)
for rid, sc, vis, nar in rows:
    a = rid.split('.')[0]
    if not a.isdigit() or rid.endswith('.1'): continue
    n = int(a); f = PART_FILE[n]
    vo_rows[rid] = (f, *find(f, nar if not rid.endswith('.Q') else nar))
# part ends: the start of the next part's heading (first chunk before the next part's first content row), else file end
ends = {}
order = [r for r, *_ in rows if r in vo_rows]
for k, rid in enumerate(order):
    f, t, sc_ = vo_rows[rid]
    nxt = next((vo_rows[r] for r in order[k + 1:] if vo_rows[r][0] == f), None)
    if nxt and order[k + 1].split('.')[0] == rid.split('.')[0]: ends[rid] = nxt[1]
    else:                                                 # last row of a part: end at the chunk before the next part heading
        nxt_part = next((vo_rows[r] for r in order[k + 1:] if vo_rows[r][0] == f), None)
        if nxt_part:
            heads = [c for c in asr[f] if c[0] < nxt_part[1] - 0.1]
            ends[rid] = heads[-1][0] if heads and heads[-1][0] > t + 2 else nxt_part[1]
        else: ends[rid] = asr[f][-1][1] if not asr[f][-1][2].startswith('[') else asr[f][-1][0]
for rid in order: print(rid, vo_rows[rid][0], round(vo_rows[rid][1], 2), round(ends[rid], 2), round(vo_rows[rid][2], 2))

# ---- programme: items in order, each processed to a part wav (+ camera part video)
(W / 'parts').mkdir(exist_ok=True)
items, clock, out_rows = [], 0.0, []
def add_audio(src, a, b, name, cam=None, cuts=None):
    global clock
    pa = W / 'parts' / f'{name}.wav'; tmp = W / 'parts' / f'{name}_t.wav'
    if cuts:   # several spans of one camera clip, joined with tiny fades
        fl = ';'.join(f"[0:a]atrim={x}:{y},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={y-x-0.012}:d=0.012[a{k}]" for k, (x, y) in enumerate(cuts))
        run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(src), '-filter_complex', fl + ';' + ''.join(f'[a{k}]' for k in range(len(cuts))) + f'concat=n={len(cuts)}:v=0:a=1,{VOICE}[o]', '-map', '[o]', '-ar', '48000', '-ac', '1', '-c:a', 'pcm_f32le', str(tmp)])
    else:
        run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', str(src), '-af', VOICE + ',afade=t=in:d=0.015', '-ar', '48000', '-ac', '1', '-c:a', 'pcm_f32le', str(tmp)])
    o = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', str(tmp), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = float([l for l in o.splitlines() if l.strip().startswith('I:')][-1].split()[1])
    run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(tmp), '-af', f'volume={-14 - I:.2f}dB,alimiter=limit=0.89:level=false', '-c:a', 'pcm_f32le', str(pa)])
    d = dur(pa); pv = W / 'parts' / f'{name}.mp4'; nfr = round(d * 30)
    if cam is not None:
        vf = f"scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,{G},fps=30"
        if cuts:
            fl = ';'.join(f"[0:v]trim={x}:{y},setpts=PTS-STARTPTS[v{k}]" for k, (x, y) in enumerate(cuts))
            run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(src), '-filter_complex', fl + ';' + ''.join(f'[v{k}]' for k in range(len(cuts))) + f'concat=n={len(cuts)}:v=1:a=0,{vf}[o]', '-map', '[o]', '-frames:v', str(nfr), '-c:v', 'libx264', '-crf', '15', '-preset', 'fast', '-pix_fmt', 'yuv420p', str(pv)])
        else:
            fc = f"[0:v]scale=1920:1080,{G},setsar=1,fps=30,split[a][b];[b]{L}[l];[1:v]format=gray[m];[l][m]alphamerge[x];[a][x]overlay=shortest=1,format=yuv420p[o]"
            run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-i', str(src), '-loop', '1', '-i', str(MASK), '-filter_complex', fc, '-map', '[o]', '-frames:v', str(nfr), '-c:v', 'libx264', '-crf', '15', '-preset', 'fast', str(pv)])
    else:
        run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=black:s=1920x1080:r=30', '-frames:v', str(nfr), '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', str(pv)])
    items.append((pa, pv)); st = clock; clock += nfr / 30
    # pad audio to the exact frame length
    return st, clock

def speech_span(f):          # trim leading/trailing silence of a camera take
    import numpy as np
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
    w = 320; e = np.array([np.sqrt(np.mean(x[i:i + w] ** 2)) for i in range(0, len(x) - w, w)]); thr = max(np.percentile(e, 30) * 2, 0.005)
    on = np.where(e > thr)[0]; return max(0, on[0] * 0.02 - 0.25), min(len(x) / 16000, on[-1] * 0.02 + 0.45)

layout_new = {}; CAMLOG = {}; VOLOG = {}
k = 0
for rid, sc, vis, nar in rows:
    k += 1; name = f'{k:03d}_{rid.replace(".", "_")}'
    if rid in TAKES:
        src = CAM / f'{TAKES[rid]}.mp4'
        if rid in CUTS: st, en = add_audio(src, 0, 0, name, cam=True, cuts=CUTS[rid])
        else: a, b = SPAN.get(rid) or speech_span(src); st, en = add_audio(src, a, b, name, cam=True); CAMLOG[rid] = [TAKES[rid], a, st, en]
        out_rows.append((rid, sc, st, en)); layout_new[rid] = 'SPLIT' if rid[0].isdigit() or rid in ('M.1', 'W.1') else 'FACE'
    elif rid in vo_rows:
        f, a, _ = vo_rows[rid]; b = ends[rid]
        keep = [(a, b)]
        for x, y in CUTS_VO.get(f, []):
            nk = []
            for p0, p1 in keep:
                if y <= p0 or x >= p1: nk.append((p0, p1)); continue
                if x > p0: nk.append((p0, x))
                if y < p1: nk.append((y, p1))
            keep = [k2 for k2 in nk if k2[1] - k2[0] > 0.15]
        tot = sum(q - p for p, q in keep)
        if tot < 0.5:     # the whole row was a slip: keep its card on screen for 3 s of silence
            pa = W / 'parts' / f'{name}.wav'; run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono', '-t', '3', '-c:a', 'pcm_f32le', str(pa)])
            pv = W / 'parts' / f'{name}.mp4'; run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=black:s=1920x1080:r=30', '-frames:v', '90', '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', str(pv)])
            items.append((pa, pv)); st = clock; clock += 3.0; en = clock
        elif len(keep) == 1: st, en = add_audio(VO / f'vo{f}.mp3', keep[0][0], keep[0][1], name)
        else: st, en = add_audio(VO / f'vo{f}.mp3', 0, 0, name, cuts=keep)
        print('  row', rid, 'file', f, [(round(p, 2), round(q, 2)) for p, q in keep])
        out_rows.append((rid, sc, st, en)); layout_new[rid] = None; VOLOG[rid] = [f, keep[0][0], st, en]
    else: raise SystemExit('unmapped row ' + rid)

# ---- join
(W / 'alist.txt').write_text(''.join(f"file '{a}'\n" for a, _ in items)); (W / 'vlist.txt').write_text(''.join(f"file '{v}'\n" for _, v in items))
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(W / 'alist.txt'), '-c:a', 'pcm_f32le', str(W / 'full49.wav')])
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(W / 'vlist.txt'), '-c', 'copy', str(W / 'cam_full.mp4')])
# ---- as-recorded script: same rows, layout only on camera rows
lines = []
for rid, sc, vis, nar in rows:
    v = re.sub(r"`\[(FACE|SPLIT|CORNER)\]` ", '', vis)
    if layout_new[rid]: v = f'`[{layout_new[rid]}]` ' + v
    lines.append(f'| {rid} | **{sc}** {v} | {nar} |')
hdr = md.split('| # | Visual cue')[0].replace('# Master Script', '# As-Recorded Script').replace('**Facts:**', '**As recorded:** (6 Dec 2026): rows timed to the owner\'s takes and voice-over; narration kept as scripted for the timeline (her wording differs slightly; captions follow her actual words).\n**Facts:**')
(R / 'weeks/2026-W49/weekly/02b-as-recorded-script.md').write_text(hdr + '| # | Visual cue | Narration (verbatim) |\n|---|---|---|\n' + '\n'.join(lines) + '\n')
# ---- align.json (words spread evenly over each row; builds are fraction-timed)
AR = []
for (rid, sc, st, en), (_, _, _, nar) in zip(out_rows, rows):
    ws = re.findall(r"[A-Za-z0-9']+", nar.lower()); a0, a1 = st + 0.05, en - 0.05; d = (a1 - a0) / max(1, len(ws))
    AR.append({'scene': sc, 'start': a0, 'end': a1, 'sent_starts': [a0], 'words': [[w, round(a0 + j * d, 3), round(a0 + (j + 0.9) * d, 3)] for j, w in enumerate(ws)]})
json.dump({'audio': 'full49.wav', 'duration': clock, 'method': 'manual (camera takes + fine Whisper chunks)', 'anchor_share': 0, 'fallback_chunks': 0, 'chunks': [], 'rows': AR}, open(W / 'align.json', 'w'))
json.dump({'cam': CAMLOG, 'vo': VOLOG}, open(W / 'srclog.json', 'w'), indent=0)
print('total', round(clock, 1), 's ·', len(out_rows), 'rows')
