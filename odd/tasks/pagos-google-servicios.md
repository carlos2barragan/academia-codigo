# Pagos, Google y microservicios
Objective: a new option that teaches payment gateways (front and back), Google sign-in and microservices.
Branch: feature/estudio-guiado · Delivery: local commits, no push · Tests: `node --test pruebas/pagos.test.js`, `npm test`, `npm run revisar:todo`

## Specs
- S1 "agregues una nueva opcion [de] como hacer pasarelas de pagos por parte de front y backend"
- S2 "y tambien microservicios"
- S3 "como conectar cuentas de google para iniciar sesion y todo eso"
- S4 Standing rule: every challenge has its own in-app video (recorridos/FORMATO.md).
- Assumption: "opcion" is a menu entry (`#/pagos`) plus a route with lessons and challenges. Forja itself does not charge or add Google sign-in.
- Assumption: idempotency keys, gateway, circuit breaker and queues stay in `arq` and `antojo`; this route links to them.

## Tasks
- [x] T1 (S1-S4) route `pagos`: 12 challenges, tests, videos, 6 lessons · inline · commit "add the payments, Google sign-in and microservices route"
- [x] T2 (S1-S3) menu entry and page `#/pagos` · inline · commit "add Payments and Google to the menu"

## Log
- L1 2026-12-30: "quieroq eu agregues una nueva opciond e como hacer apsarelas de pagos por parte de front y backend y tambien microservisioc y lo que es cono conectar cuantas de google par ainiciar sesion y todo eso"
- L2: `npm test` 480 pass, 0 fail, 1 skipped; `node scripts/revisar.js --todo` runs every reference solution; Chrome at 1280 and 390 px opened the page, 6 lessons and 12 videos with no console errors or overflow.
- L3: the JavaScript and YAML challenges (pg-1, pg-3, pg-9, pg-12) are graded by rubric; their code was not run against Stripe, Google or Docker.
