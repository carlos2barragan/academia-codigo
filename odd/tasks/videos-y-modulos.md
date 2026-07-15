# videos-y-modulos
Objective: every exercise of every route gets its "video" (in-app animation walkthrough), more English modules, an architecture/API route and one big project.
Branch: videos-y-modulos (from aprender-mejor) · Delivery: ask-on-risk (chain choice asked only if a PR is requested) · Runner: `npm test`

## Specs
- S1. "ya hicistre cada ruta tenga los video osea todos los ejercvisio lo de ingles lo de backend basico y senior todos deber tener video": every challenge of every route has Mira → Entiende → Practica guiado → Misión. "Video" = in-app animation (decision of recorrido-aprender L2). It teaches with a similar example, never the solution.
- S2. "el de ingles tambien quiero que agregues mas modulos por que se con eso no creo que salga bien": new English modules (assumption: tenses, conversation, reading, writing, most used words, interview/remote work), each with lessons, challenges and videos.
- S3. "que agreuge muchismos proyecto grandes o uno bien grande uniendo todo lo de el modulo": one big story-driven project that unites everything, plus a closing project in each new English module.
- S4. "asi qaprender a saber que tipod e aruqitecturas hay que deberi de usar para las api y todo eso": lessons and challenges on architecture types, API styles and when to use each.
- S5. "quierop una ruta divertida" / "quieroq ue me enseñe todo lo posible aca": the new route is a story (a startup that grows) and covers the work practices behind each decision.
- Assumption: the new route is "Parte 4", always open, counts XP, and does not change when Parte 2 opens.

## Tasks
- T1 walkthrough engine for every language, per-track files, validator + tests (S1) · inline
- T2 videos for the 213 existing challenges (S1) · delegated (parallel writers, one file group each)
- T3 six new English modules, 36 challenges with videos (S2, S3) · delegated (2 writers)
- T4 route "Arquitectura y APIs" (S4) · delegated (1 writer)
- T5 big project route (S3, S5) · delegated (1 writer)
- T6 wire-up, Parte 4 in home, README, full test run, walk every route in the app (S1-S5) · inline

## Log
- L1 (2026-12-10): " quiero ser el mejor programado se que hay cosa que lo hacen en el trabajo pero quieroq ue me enseñe todo lo posible aca quierop una ruta divertida ya hicistre cada ruta tenga los video osea todos los ejercvisio lo de ingles lo de backend basico y  senior todos deber tener video el de ingles tambien quiero que agregues mas modulos por que se con eso no creo que salga bien que agreuge muchismos proyecto grandes o uno bien grande uniendo todo lo de el modulo y asi qaprender a saber que tipod e aruqitecturas hay que deberi de usar para las api y todo eso"
- L2: baseline: 233 challenges, 20 with walkthrough, npm test 43/43. Trigger for delegation: independent content units with disjoint files (parallel writers).
