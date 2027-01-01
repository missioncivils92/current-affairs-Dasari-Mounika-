# 3D story scenes (three.js, rendered headless)

Cartoon 3D story scenes for the opening lines of each part (decisions 54–55: generic figures only, never a real person; no newspaper screenshots).

- `appsc-amaravati.html`: APPSC Part 1 opening sample (3 shots, 18 s). Each page exposes `window.frame(t)`.
- `record.js`: `node record.js <frames> <page.html> <out.mp4>` renders at 25 fps through Playwright (SwiftShader WebGL) into ffmpeg. About 2.5 min for 18 s on this container.
- Needs `three` installed next to this folder: `cd tools/masterclass-video && npm i three@0.170`.
