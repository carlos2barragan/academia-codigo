# diseno-codigo
Objective: new "Diseño de código" lessons (clean project structure, programming paradigms, OOP) with challenges, and every challenge's "Cómo se hace" guide gains a diagram, a code model and tips.
Branch: aprender-mejor · Delivery: ask-on-risk · Runner: `npm test` (node --test) + `npm run revisar:todo`

## Specs
- S1. "como deberia ser una estructura limpia par ano tenre miles de archivos reguieados": lesson on organizing a project's folders and files, with diagrams, "así sí / así no" and practice challenges.
- S2. "donde esta los modelos de programcion": lesson on programming paradigms (imperative, procedural, OOP, functional, event-driven): what each is, when to use it, with diagrams and challenges.
- S3. "donde esta tambien lo orientado a los objetos como crealos usarlo y como todo": OOP lesson (classes, objects, encapsulation, inheritance vs composition, polymorphism, SOLID basics) in Python with Java equivalents, with diagrams and challenges.
- S4. "en cada ejercisio deberia de haber algo de modelos todo lo nesesarios dibujos tips cosas asi en cada ejercisio" — option (c) chosen: (a) every challenge's guide shows a per-topic diagram, a code model/template and a link to the related lesson; then (b) hand-written per-challenge diagram and tips, starting with the hardest challenges.
- S5. Assumption: lessons go in a new lesson group "diseno" after "estructuras"; challenges in a new track "diseno" (Python) right after "estructuras".

## Tasks
- T1 (S1,S2,S3,S5) three lessons + group + track "diseno" (dc-1..dc-9) with tests; brief renderer gains ~~~ and tables; lesson renderer gains ### · inline · done (revisar:todo 215 retos OK, npm test 29/29, existing briefs render identically)
- T2 (S4a) per-route diagram + code model (guia_dibujos.js, 22 routes + language fallback) + related-lesson link in the "Cómo se hace" panel; c.guia override {dibujo, modelo, tips} ready for T3 · inline · done (npm test 30/30, revisar OK)
- T3 (S4b) per-challenge c.guia (diagram + tips) for the hardest challenges, in batches · inline · pending: waiting for the user to check the T2 format in the browser

## Log
- L1 (2026-11-10): "en que aprte estan la parte de como deberia ser una estructura limpia par ano tenre miles de archivos reguieados? donde estan lo de los modelos o los agentes de ia para un proyecto productivos como se crean como usan como crearlos tambien quiero saber donde esta los modelos de programcion donde esta tambien lo orientado a los objetos como crealos usarlo y como todo tambien quiero que en cada ejercisio deberia de haber algo  de modelos todo lo nesesarios dibujos tips cosas asi en cada ejercisio"
- L2 (2026-11-10): "la c, y sí empieza con las tres lecciones"
- L3: Found: AI agents already covered (59-ia-*, 60/61-agentes, 75, proy-9). Missing: folder-structure lesson, paradigms lesson, Python OOP (only Java 20-java-clases).
- L4: Route inline (no writer trigger: content units are small and sequential).
- L5: Found and fixed while doing T1: lessons using "###" rendered the hashes as text (lessonBody had no h3); challenge briefs could not show ~~~ drawings or tables (needed for S4). Verified 0 existing briefs change output.
- L6: T2 RED not observed first: the override test was written after the code (it passes); every non-English challenge is asserted to have a diagram and a model.
