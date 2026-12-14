# ingles-ninos
Objective: fix the English grader and add an English world for children (map, drawings, in-app videos, minigames, review).
Branch: ingles-ninos (from main) · Delivery: ask-on-risk (chain choice asked only if a PR is requested) · Runner: `npm test`

## Specs
- S1. "arreglalo": `If I'd known about the bug I would have fixed it earlier` is accepted; `'d` before a past participle reads as "had", `'d like` still reads as "would".
- S2. "para que un niño cualquiera aprenda dibujitos mapas": section "Niños" with a map of worlds; every word has a drawing, Spanish meaning and audio. Assumption: drawings are emoji and our own SVG, nothing downloaded.
- S3. "videos": every world has an animated story inside the app, narrated by the browser voice. No video files or external links (recorrido-aprender L2).
- S4. "minijuegos": listen and tap, memory pairs, build the word, say it. Stars are saved per account.
- S5. "todo lo que seas apara aprender": failed words come back for review; English shows up in the daily missions once the user has practiced it. Assumption: users who never touched English see the same missions as before.

## Tasks
- T1 grader `'d` + test (S1) · inline · pending
- T2 world content, progress and API + tests (S2, S4, S5) · inline · pending
- T3 map, word cards and stories (S2, S3) · inline · pending
- T4 minigames and review (S4, S5) · inline · pending
- T5 daily mission, README (S5) · inline · pending
- T6 full test run and walk in a headless browser (S1-S5) · inline · pending

## Log
- L1 (2026-12-13): "arreglalo quiero salir con un ingles muy bueno arreglalo y todo lo que quieras para que un niño cualquiera aprenda dibujitos mapas videos minijuegos todo lo que seas apara aprender"
- L2: no delegation: one behavior chain sharing app.js, server.js and progreso.js.
