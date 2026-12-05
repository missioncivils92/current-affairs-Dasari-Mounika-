# Daily flash cards

Owner request (28 Nov 2026): post flash cards every day on new topics, not the weekly ones.

- **Per day:** 2–4 topics from that day's news. **Default (owner, 28 Nov 2026): direct facts, no questions.** Set `mode: 'facts'`: ONE card per topic, with a picture where there is one, 5 key facts and one Prelims Trap. Leave `mode` out for the older front (questions) / back (answers) pair. Facts are checked against primary or reported sources, which are listed in the data file.
- **Data:** `tools/masterclass-video/scenes/daily/YYYY-MM-DD.js` sets `DAILY = { date, cards }`.
- **Pictures:** a real Sentinel-2 view (`sentinel.py`) or a Survey of India outline map where the topic is a place. Never a likeness of a real person.
- **Render:** from `tools/masterclass-video`, with a timeline that has enough rows (`scenes/daily/tl-6cards.json` has 6: in fact mode, take one still per topic at 4.96, 10.11, 15.27, ...):

```
node render.js <assets> scenes/daily/tl-6cards.json scenes/weekly48.js,scenes/pencil48.js,scenes/daily/2026-11-28.js,scenes/flashdaily.js <out> --strict --size 1080x1350 --stills 4.96,10.11,15.27
```

| Date | Topics |
|---|---|
| 28 Nov 2026 | Constitution (132nd Amendment) Bill / delimitation · RBI daily CRR back to 90% · Vindhyagiri completes Project 17A |

| Nov 4th week (weekly) | 12 W48 topics as fact cards: `scenes/daily/w48-facts.js` with `label: 'Weekly flash cards'`, rendered on `wk48/tl_flash.json`; images in `weeks/2026-W48/flash-cards-facts/` |

## 4 Dec 2026 (`2026-12-04/`)
1. RAPP-8, Rawatbhata: first criticality 30 Nov (DAE/NPCIL, as reported)
2. Great Nicobar township: ₹14,700 crore Cabinet approval (reported 3 Dec; PIB text not yet found)
3. Urban Challenge Fund: ₹6,100 crore cleared by the 6th National Apex Committee, 2 Dec (DD India)

## 5 Dec 2026 (`2026-12-05/`, news of 4 Dec)
1. RBI repo raised to 6% on 4 Dec (as reported; MPC vote split not stated because reports differ)
2. Panchayat Advancement Index 3.0, MoPR workshop 3–4 Dec
3. UN 2026 Water Conference, Abu Dhabi, 8–10 Dec (preview)

## 5 Dec 2026: HDI carousel (`2026-12-05-hdi-carousel/`)
Five-slide Instagram carousel in a newspaper-style layout (owner asked for this format): news, how India moved up, key markers, HDI basics, Prelims traps. Built from `tools/carousel/2026-12-05-hdi.html` with `shot.js` (Playwright; fonts from the asset kit). Figures: UNDP HDR 2026 as reported by The Hindu.

## 6 Dec 2026 (`2026-12-06/`, news of 4–5 Dec) · new newspaper-style cards
Owner liked the newspaper-style layout (5 Dec), so daily cards now use it: headline, Why in News, key facts, Prelims Trap. Source: `tools/carousel/2026-12-06-flash.html`.
1. NavIC restored: NVS-03 operational (ISRO, as reported 4 Dec)
2. Project Cheetah: 66 cheetahs, 47 India-born (MoEFCC, as reported by ANI)
3. RBI Single Access Route for FPI corporate debt (RBI, 4 Dec; detailed instructions awaited)
