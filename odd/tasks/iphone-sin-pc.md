# iphone-sin-pc
Objective: Forja as an iPhone app that works with the PC off and without internet, hosted on Cloudflare Pages.
Branch: iphone-sin-pc (from frameworks-web-movil) · Delivery: ask-on-risk · Runner: `npm test`

## Specs
- S1. "y quiero qeu se pueda usar sin que el p este encendido quiero mi app para iphone": every page works from the phone alone.
- S2. "si, preparala con Cloudflare Pages porfa": a folder ready to upload to Cloudflare Pages. Assumption agreed in chat: nothing is published before the user sees it and says so.
- S3. Offline after installing it from Safari with "Añadir a pantalla de inicio".
- S4. Progress is copied once from the PC to the phone; afterwards each keeps its own. No account, password or progress is ever in the published folder.
- S5. Python and SQL run in the browser. The 22 Java and Git challenges cannot run there: they are graded with the rubric and the app says so (they are in Parte 1; leaving them closed would lock Parte 2). No AI grading on the phone.
- Assumption: the PC version keeps behaving the same, except for a new "download my progress" option.

## Tasks
- [x] T1 engine: the real server modules bundled, with phone adapters (S1, S5) · inline
- [x] T2 Python worker (S5) · inline
- [x] T3 offline, install, update, phone page (S3) · inline
- [x] T4 export on the PC, import on the phone (S4) · inline
- [x] T5 build script, headers, tests, docs (S2) · inline

## Log
- L1 (2026-12-25): "y quiero qeu se pueda usar sin que el p este encendido quiero mi app para iphone"
- L2 (2026-12-25): "si, preparala con Cloudflare Pages porfa"
- L3 Feasibility: Pyodide 314.0.8 (Python 3.14) in Node passes 125 of 126 Python/SQL reference solutions; py-6 needed its own asyncio loop.
- L4 (2026-12-25) Browser walk at 390 px with the static server closed: Python, SQL, English and rubric challenges graded, infinite loop cut at 15 s, 13 pages opened, progress kept after reload, no console errors. Suite 136/136, including all 126 Python/SQL solutions under Pyodide.
- L5 public/arquitectura.* and pruebas/arquitectura.test.js were being edited by another session: left out of the commit, and the folder to upload is built from a clean checkout.
- L6 Security check: nothing private in the folder. Two blockers fixed and reproduced as closed in the browser: a damaged progress file could lock the app (now tried in memory first, with a way back), and Python could reach IndexedDB through pyodide_js (removed from the worker). 
- L7 (2026-12-25) User: "puedes ahcerlo tu lo vinculas con mi google no?"; then logged in with wrangler. Project name offered: forja-codigo.
- L8 Not verified: real iPhone and Safari, Cloudflare Pages itself. Nothing has been published.
- L9 Second security pass: Python fence holds; a list in a numeric field still got through, fixed in 3930dfe with a test. The recheck of that last variant was run by the author, not by the independent reviewer. Suite 138/138.
- L10 (2026-12-25) Published from a clean checkout of 3930dfe (version bf321eb149e9) to Cloudflare Pages, project forja-codigo, https://forja-codigo.pages.dev. 50/50 files identical, headers active, full browser walk passes with the network cut. `pages project create` needed --force: without it wrangler delegates to Workers and fails. Not verified: a real iPhone.
- L11 (2026-12-25) User: "agrele segurida para que no tenga hackeo ni ni bloqueos ni cobro por que qeu alguien malintencionado quiso hacer algo". Added HSTS, COOP, CORP and Permissions-Policy, dropped the open CORS header (e6ca449), republished and rechecked live: 50/50 files identical, browser walk passes offline, POST/PUT/DELETE get 405. No Functions, so there is nothing metered to run up. Wrangler session closed afterwards. Suite 139/139.
