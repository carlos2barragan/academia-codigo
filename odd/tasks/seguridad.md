# Seguridad: proteger lo que construyes
Objective: teach how to build things that are secure. Branch: `feature/estudio-guiado`. Delivery: local commits, no push.
Runner: `node --test`, `node scripts/revisar.js --todo`, `node scripts/revisa-recorrido.js <file>`.

## Specs
- S1: "en los temas se habla de seguridad? si no agregalo si ya hay aumenta lo que sea para que teng auuna buena seguridad lo que ghaga". It exists but is scattered (l-seguridad, l-web-seguridad, ruta-09, l-sen-seguridad-ops), so extend it.
- S2 (assumption): new route `seguro` with lessons, challenges and an in-app animation per challenge.
- S3 (assumption): every guided project (90-proy-1..9) gets its own security section before delivery.
- S4: do not repeat bk-5 (rate limit), bk-7 and ops-1 (SQL), antojo-7 (IDOR), ops-4 (containers), ia-3 (prompt injection); link to them.

## Tasks
- [x] T1 (S1, S2, S4) route `seguro`: 6 lessons, sg-1..sg-9, tests, videos · inline
- [x] T2 (S1, S3) security section in the 9 projects · inline
- [x] T3 (S1) fix the reviewers' findings in payments and AI; `imprescindible` rubric option so insecure code cannot pass · inline

## Log
- L1 (2026-12-30, verbatim): "en los temas se habla de seguridad? si no agregalo si ya hay aumenta lo que sea para que teng auuna buena seguridad lo que ghaga"
- 2026-12-30: RED 21 failing tests (insecure variants of pg-1, pg-3, pg-9, pg-12 passed; correct variants penalised), then GREEN. `npm test` 502 pass, 0 fail; 284 executable challenges OK; `revisar.js` 414 challenges and 340 lessons OK; Chrome 21 pages at 1280 and 390 px without errors or overflow.
- 2026-12-30, user: "si, lanza los revisores y arreglalo". iPhone build now bundles `recorridos/*.js` (d595fa0, 4cfa1fb). Both Forja reviewers ran; findings fixed. 516 tests pass, 284 executable challenges OK. Not published.
