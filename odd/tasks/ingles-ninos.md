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
- T1 grader `'d` + test (S1) · inline · done 8c54a27
- T2 world content, progress and API + tests (S2, S4, S5) · inline · done af2c7cc
- T3 map, word cards and stories (S2, S3) · inline · done 9eac0e9
- T4 minigames and review (S4, S5) · inline · done 9eac0e9
- T5 daily mission, README (S5) · inline · done 9eac0e9
- T6 full test run and walk in a headless browser (S1-S5) · inline · done

## Log
- L1 (2026-12-13): "arreglalo quiero salir con un ingles muy bueno arreglalo y todo lo que quieras para que un niño cualquiera aprenda dibujitos mapas videos minijuegos todo lo que seas apara aprender"
- L2: no delegation: one behavior chain sharing app.js, server.js and progreso.js.
- L3 (2026-12-13): T1-T6 done, not pushed. Observed: RED then GREEN for S1; npm test 52/52; all 69 official English solutions still pass; pre-commit OK. Headless Chrome with temporary data: 10 islands, 10 cards and 5 story scenes per world, toca/arma/parejas finished and saved, no console errors, no horizontal overflow at 390px. Not checked: audio output, microphone recognition, a real child using it. Risk: none (new saved records and endpoints behind the existing session; daily missions unchanged for users without English activity).
- L4 (2026-12-13): "haberquiero que arregles las voces no se arreglala parecen arsquerosas". The browser default was used. public/voz.js now picks the natural voice (local fallback). Observed: RED then GREEN, npm test 53/53, Edge headless used Ava (en) and Salome (es-CO) and both finished speaking. Not checked: how it sounds. Risk: none.
- L5 (2026-12-13): pasted bug report, narration in the lesson player does not match the subtitles. Cause (measured in Edge): subtitle slots are estimated and the voice needs about twice as long, so each sentence was cancelled mid-way. The clock now waits for the voice (with a time limit), pause/seek/chapter/speed cancel and restart the current subtitle, "Oír en inglés" follows the speed. Observed: RED 3 of 6 then GREEN, npm test 59/59, Edge said 4 sentences whole. Not checked: how it sounds; English words inside Spanish sentences are read by the Spanish voice. Risk: none.
- L6 (2026-12-13): "si" to reading the English words inside Spanish subtitles with the English voice. public/voz.js partes() splits the sentence (word list; words valid in both languages only next to English). Observed: RED then GREEN, npm test 63/63, all 977 English subtitles keep their exact text, Edge alternated es-CO and en-US. Each voice change adds a short pause (online voices pad each utterance). The word list is static. Not checked: how it sounds. Risk: none.
