# aprender-mejor
Objective: every challenge teaches how to solve it (steps, worked example, tricks, traps); English adds listening and speaking practice.
Branch: aprender-mejor · Delivery: ask-on-risk · Runner: `npm test` (node --test)

## Specs
- S1. "revisa la parte de como aprender": review the "Aprender" section and the English method lesson; update it to point to the new practice.
- S2. "quiero que en cada ejercisio me eneseñe me muestren como deberia de hacer": every challenge (all 203) shows a "Cómo se hace" guide: step-by-step plan built from what the challenge checks.
- S3. "mini trampas": each guide shows tricks (trucos/atajos) and common traps for its language.
- S4. "en la parte de ingles tambien": English challenges get a worked example and English-specific steps, tricks and traps.
- S5. "revisa speaking tambien": add a speaking lesson and in-challenge practice: say the sentence aloud and compare with what the browser heard.
- S6. "como lo escuchamos apra entedner mejor als cosas": add a listening lesson, a listen button per line (normal and slow), and dictation challenges.
- S8. "tengoq eu ahcer demasiadoscrol para leer todo pierdo la continuidad arregla eso": on wide screens the instructions and the editor stay on screen, each column scrolls on its own; instructions split into tabs (El reto / Aprende cómo / Pistas).
- S9. "quiero que si entro a un ejercisio pues yo entienda y aprenda a hacerlo con las misma instruciones dentro del ejercicio": the "Aprende cómo" tab teaches in order: the idea, a similar solved example (not the challenge solution), then the step-by-step plan; reference material (drawing, template, tricks and traps) folded. Per-challenge idea and example written for the 20 pybase challenges.
- S10. "tambien agrega otra seccion de front para aprender sobre frameworks mas iusados reac node todo lo nesesario apra avanzar en mi bvida profesional": new frontend/JS section with lessons and challenges (JavaScript, React, Node).
- S7. "agregarlo loq ue sea nesesario para aprencer todo muy bien": keep it within the above; no unrequested features. (Assumption.)

## Tasks
- T1 (S2,S3,S4) guia_reto.js + challengeView field + UI panel · inline · done (npm test 29/29, revisar OK)
- T2 (S5,S6) English listen/speak panel in challenge UI + dictation challenges · inline · done (tests de dictado y voz bloqueada)
- T3 (S1,S5,S6) lessons l-en-escuchar, l-en-hablar; update l-en-metodo · inline · done (revisar OK); plus 6-step method on Aprender page

- T4 (S8,S9) challenge page tabs + sticky columns + aprende_pybase.js · inline · done (npm test 31/31, revisar OK, checked in headless Chrome 1920x960 and 400px)
- T5 (S10) front section: track "Frontend y Node" (14 rubric challenges fe-1..fe-14, each with Aprende cómo) + lesson group "front" (7 lessons) · inline · done (npm test 31/31, revisar OK: 229 retos, 117 lecciones; JS examples run in node; checked in headless Chrome)

- T6 (S11,S12) challenge page "Chispa te guía": mission line + "con esto aprendes", opens on "Aprende cómo" the first time, steps as a tick-list with progress bar, a live "qué hago ahora" message (inicio / vas / casi / error / ok), code colours (highlight.js vendored in public/vendor) in editor and examples, "Lo esencial" from the lesson for every challenge without its own "Aprende"; home: one big "Empezar mi primera misión" button + "Empieza aquí" on Python paso a paso · inline · done (npm test 37/37, revisar OK, checked in headless Chrome 1440x900 and 390px)

## Log
- L1 (2026-11-08): "revisa la parte de como aprender quiero que en cada ejercisio me eneseñe me muestren como deberia de hacer mini trampas no se en la parte de ingles tambien revisa speaking tambien como lo escuchamos apra entedner mejor als cosas agregarlo loq ue sea nesesario para aprencer todo muy bien"
- L2: Route inline (no writer trigger: one coherent feature, units depend on each other).
- L3: Done. Browser UI (Oír/Lento/Decirlo, panels) not checked in a real browser in-session.
- L4 (2026-11-13): "mira que estaba pues usando forja quiero que la experiencia de usario sea mejor lo qie es esto mira [captura] tengoq eu ahcer demasiadoscrol para leer todo pierdo la continuidad arregla eso tambien siento que no aprendo osea esta como todo miuy revuelto revisa eso quiero que si entro a un ejercisio pues yo entienda y aprenda a hacerlo con las misma instruciones dentro del ejercicio"
- L5 (2026-11-13): "tambien agrega otra  seccion de front para aprender sobre frameworks mas iusados reac node    todo lo nesesario apra avanzar en mi bvida profesional"
- L6: T4 also fixed a horizontal overflow on phones (grid column grew with wide code blocks).
- L8 (2026-12-09): "revisda este proyecto cada que entro no me dan ganas de aprender quieroq eu uno entre a un ejercicio pues como darme a enterder como hacerlo una guia como aprender osea quiero que sea algo que den ganas cambias los colores cambia lo que quiera usa libreria usa cosa que den mejores experiencias osea me da pereza entra y no enteder nada por que no en cada ejerciisio no me enseña lo que se hace si no que no se hace nada" (S11 = enter an exercise and understand how to do it with a guide; S12 = something that makes you want to learn: colours, libraries, better experience)
- L7: Front challenges are graded by rubric, not executed: running user JavaScript needs a sandboxed runner (security-sensitive); offered as a follow-up.
- L9 (2026-12-10): "pues arreglalo y comitea" (T6 review warnings). Fixed: stored step state that is not a list no longer breaks the challenge page; the colour layer is sized to the textarea's visible area. RED/GREEN in headless Chrome (stored 5/null/object; 30px scrollbar drift 14px → 0); npm test 37/37. No automated test: the repo has no browser harness. Seen, not fixed (already at 72f0891): code past the editor's 62vh is clipped.
- L10 (2026-12-10): "si" (fix the clipped editor and push). Fixed: the editor row respects the 62vh limit and scrolls inside; gutter bottom padding keeps line numbers aligned. RED/GREEN in headless Chrome 1440x900 and 390px (60 lines: ~1000px clipped → 0); npm test 37/37.
