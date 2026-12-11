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
- T1 walkthrough engine for every language, per-track files, validator + tests (S1) · inline · done 237edd0
- T2 videos for the 213 existing challenges (S1) · delegated (parallel writers, one file group each) · done 8b0cc4c
- T3 six new English modules, 36 challenges with videos (S2, S3) · delegated (2 writers) · done b30b700
- T4 route "Arquitectura y APIs" (S4) · delegated (1 writer) · done 432c776
- T5 big project route (S3, S5) · delegated (1 writer) · done 909999f
- T6 wire-up, Parte 4 in home, README, full test run, walk every route in the app (S1-S5) · inline · done f1880e1

## Log
- L1 (2026-12-10): " quiero ser el mejor programado se que hay cosa que lo hacen en el trabajo pero quieroq ue me enseñe todo lo posible aca quierop una ruta divertida ya hicistre cada ruta tenga los video osea todos los ejercvisio lo de ingles lo de backend basico y  senior todos deber tener video el de ingles tambien quiero que agregues mas modulos por que se con eso no creo que salga bien que agreuge muchismos proyecto grandes o uno bien grande uniendo todo lo de el modulo y asi qaprender a saber que tipod e aruqitecturas hay que deberi de usar para las api y todo eso"
- L2: baseline: 233 challenges, 20 with walkthrough, npm test 43/43. Trigger for delegation: independent content units with disjoint files (parallel writers).
- L3 (2026-12-11): "quiero que sigas con las mejoras qdel proyecyto porfa acuerdate que todo debe tener video echo con ia no desargargados ni nada echos por nosyotros y eso". Reading: S1 stands; the video is the in-app animation written by us with AI, with no downloaded or external video files (recorrido-aprender L2).
- L4 (2026-12-11): resumed from the uncommitted tree: 210/284 challenges with walkthrough, npm test 38/43. Pending: videos for backend, agentes, sys, datos, antojo and the six new English tracks; arq challenges (arq-1..arq-12, listed by the 43-arq lessons) and tests; lessons l-antojo-historia/api/plataforma; prod-5 guided practice fails. Six parallel writers, disjoint files.
- L5 (2026-12-11): all tasks done on videos-y-modulos, not pushed. Observed: npm test 45/45; revisar --todo OK (296 challenges, 145 lessons); headless Chrome walked video and practice of 296/296 with no failures. Found and fixed: video page crashed for every route without level names (progreso.recorridoView), bk-1 rejected single quotes or another order, prod-5 guided practice, English answer lists. antojo had no executable tests; added 119. Native assess of 237edd0..f1880e1: medium, under_budget, no review. 237edd0 (engine) alone remains unreviewed; the whole range e33bc7b..HEAD is high and far over the review context budget. Risk: none.
