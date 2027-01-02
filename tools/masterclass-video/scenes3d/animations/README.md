# Explainer animations (clay-3D)

Bright, colourful animated moments that *show* the fact, one per idea, for lively classes (owner request, Jan 2027).

- `reel.html?m=p1` plays the moments in `moments-p1.js`, and `?m=p2` those in `moments-p2.js`. Add `&v=1` for the vertical 1080×1920 version.
- `reel.html` holds the kit: buildings, coins, notes, tanks, bars, trees, stars, bursts, rivers, labels, counter and key tag. Each moment exports `{id, sec, dur, bg, kick, title, cam, build(S) → (L, api) => {...}}`.
- `node sb.js p1 out/p1 .85` writes storyboard stills.
- `node recr.js "reel.html?m=p1" <startFrame> <endFrame> out.mp4 [v]` records at 25 fps; run 4 chunks in parallel and concatenate them.
- `python3 bed.py "[durations]" bed.wav` makes the preview music bed. In the final video her voice replaces it, and each moment is re-timed to her line.
- Setup: run `npm i three@0.170` in `tools/masterclass-video` first.

Moments: APPSC Special Part 1 (19: capital star, first woman CJ, 28 districts, budget gap, Vizag belt, rare-earth corridor, SPRs, pension split, Talliki Vandanam, Annadata, free bus and gas, P4, 125 days, Polavaram link, 4.4 TMC, Arnab/Akvan, drought, wetlands, award + GI) and Part 2 (15: +50% seats, 132nd Bill → 107th Act, AP/TG seats, fiscal deficit, new base years, repo, Keralam, EWS + Art 22, digital census, BRICS chair, India–EU FTA, HDI, high seas/ICJ, Farakka, T20).

No real people, no flags, no maps of India; generic figures and objects only.
