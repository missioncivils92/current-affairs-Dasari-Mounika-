# Explainer slides (the owner's chosen style, Jan 2027)

Animated title + sliding fact cards + tick/cross traps + keyword tag + MCQ with countdown and reveal, over a blurred 3D mood background (desk, road, river, coast, city, globe, stadium, parliament). No people on screen (the owner rejected the cartoon-figure tests).

- `engine.html` reads `spec.js` (`window.SPEC.slides`). Item times are fractions of each slide; `?v=1` renders 9:16.
- `p1.js`, `p2.js`: APPSC special Part 1 (AP) and Part 2 (National). Slide durations are estimates; re-time them to the recorded voice before the final render.
- `story.js <spec> <out-prefix> [v]`: one still per slide (storyboard). Render video with `../record.js`.

- `clay-appsc-p1.html`: bright clay-3D explainer animations (capital star, pension notes, coin towers), the owner's ask for lively animated classes (Jan 2027). `window.TOTAL` = 25.5 s.
