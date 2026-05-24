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
- S7. "agregarlo loq ue sea nesesario para aprencer todo muy bien": keep it within the above; no unrequested features. (Assumption.)

## Tasks
- T1 (S2,S3,S4) guia_reto.js + challengeView field + UI panel · inline · done (npm test 29/29, revisar OK)
- T2 (S5,S6) English listen/speak panel in challenge UI + dictation challenges · inline · done (tests de dictado y voz bloqueada)
- T3 (S1,S5,S6) lessons l-en-escuchar, l-en-hablar; update l-en-metodo · inline · done (revisar OK); plus 6-step method on Aprender page

## Log
- L1 (2026-11-08): "revisa la parte de como aprender quiero que en cada ejercisio me eneseñe me muestren como deberia de hacer mini trampas no se en la parte de ingles tambien revisa speaking tambien como lo escuchamos apra entedner mejor als cosas agregarlo loq ue sea nesesario para aprencer todo muy bien"
- L2: Route inline (no writer trigger: one coherent feature, units depend on each other).
- L3: Done. Browser UI (Oír/Lento/Decirlo, panels) not checked in a real browser in-session.
