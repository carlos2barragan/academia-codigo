# Las 7 habilidades y "Revisa el código de la IA"
Objective: teach how to review AI-written code, and gather the 7 skills in one page. Branch: `siete-habilidades` (own worktree, because another session is editing the main checkout). Delivery: local commits, no push.
Runner: `npm test`, `node scripts/revisar.js --todo`, `node scripts/revisa-recorrido.js <file>`.

## Specs
- S1: route "Revisa el código de la IA": code that looks right, and the learner finds the fault ("un caso límite, una inyección SQL, una consulta lentísima, una función inventada o una prueba que no prueba nada").
- S2: page "Las 7 habilidades" that orders what already exists and shows the progress in each one.
- S3: two challenges: Docker multi-stage, and monitoring ("lees registros y métricas para descubrir qué se rompió").
- S4: each with its lessons, tests and an in-app animation of our own.

## Tasks
- [x] T1 (S1, S4) route `revisa`: rv-1..rv-8, 4 lessons, tests, animations · inline · 128a02b
- [x] T2 (S3, S4) dk-10 and cl-11 with a lesson each · inline · 128a02b
- [x] T3 (S2) page `#/habilidades` and menu entry · inline · 7bd2d90

## Log
- L1 (2026-12-31, verbatim): "si, crea la ruta, la página y los dos retos"
- L2 (2026-12-31): verified. `npm test` 565/565; solutions pass and starters fail in all 355 runnable challenges; 487 animations valid; the 10 new solutions score 10 in the phone build in Chrome. dk-10 is graded by rubric only, because building images needs Docker. Walked 15 screens at 320 px, Pixel 7 and 1280 px: no overflow. `#lineas` keyboard focus and `#gutter` contrast are flagged by axe in the shared challenge screen, not touched here.
- Next: merge into `ingenieria-software` once the other session commits its work.
