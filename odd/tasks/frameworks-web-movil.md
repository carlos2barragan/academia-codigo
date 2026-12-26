# frameworks-web-movil
Objective: new Parte 5 (web and landings, WordPress and Elementor, frameworks, C#/.NET, the craft) and Forja usable from an iPhone.
Branch: frameworks-web-movil (from entrevistas-tecnicas) · Delivery: ask-on-risk (chain choice asked only if a PR is requested) · Runner: `npm test`

## Specs
- S1. "agregues tambien lo que son frameworks": route `fw`, Python and JavaScript frameworks. React and Express already exist in route `front` and are not repeated.
- S2. "tambien sobre net": route `net`, C# and .NET.
- S3. "lo que es hacer landigs y cosa en  WordPress y el plugin Elementor": routes `web` (HTML, CSS, landings) and `wp` (WordPress, Elementor).
- S4. The pasted list: "Programación en Python o JavaScript y sus frameworks", "HTML, CSS y desarrollo web", "SQL y bases de datos relacionales", "Control de versiones con Git y GitHub", "Consumo e integración de APIs", "Pruebas unitarias", "Lectura, depuración y documentación de código", "Nociones de Scrum y Kanban", "Nociones de integración y despliegue continuo (CI/CD)". SQL and Git already have routes; the rest that is missing goes to `oficio`.
- S5. "quiero qeu lo hagas apliacion de movil porfa para usarlo en mi ipgone": Forja works on an iPhone. Assumption: a web app added to the Home Screen and served by the PC (a native app needs a Mac and a paid Apple account).
- S6. Standing rule: every challenge has its own in-app video (recorridos/FORMATO.md), nothing downloaded.
- Assumption: the routes are "Parte 5", open from the start, count XP and do not change when Parte 2 opens.

## Tasks
- [x] T0 shared wiring: languages, groups, stubs (S1-S4) · inline · 5fb0683
- [x] T1 route `web` + lessons 77a-web-* (S3, S4, S6) · delegated (parallel writer) · 5fb0683
- [x] T2 route `wp` + lessons 77b-wp-* (S3, S6) · delegated (parallel writer) · 5fb0683
- [x] T3 route `fw` + lessons 77c-fw-* (S1, S6) · delegated (parallel writer) · 5fb0683
- [x] T4 route `net` + lessons 77d-net-* (S2, S6) · delegated (parallel writer) · 5fb0683
- [x] T5 route `oficio` + lessons 77e-oficio-* + tests (S4, S6) · delegated (parallel writer) · 5fb0683
- [x] T6 iPhone: network launcher, phone layout, editor keys, live preview (S5) · inline · iPhone commit (branch head)
- [x] T7 Parte 5 in home, guide, README, traces, full suite, browser walk (S1-S6) · inline · 5fb0683 and the iPhone commit

## Log
- L1 (2026-12-25): "claude quiero que en este proyecto agregues tambien lo que son frameworks  tambien sobre net tambien quiero que me ense;es tambien lo que es hacer landigs y cosa en  WordPress y el plugin Elementor esto tambien" + pasted list (quoted in S4) + "agrega todo esto porfa  y tambien quiero qeu lo hagas apliacion de movil porfa para usarlo en mi ipgone"
- L2: delegation reason: five independent content units with disjoint files, several minutes each (parallel writers).
- L3 (2026-12-25) Content: 55 challenges (net has 12, not 11, to avoid merging unrelated topics) and 29 lessons. Every reference solution scores 10 through the API; all video, practice, challenge and lesson pages opened at 390 px with no overflow and no console errors.
- L4 (2026-12-25) Independent security check found 3 blockers, all fixed and rechecked: movil.ps1 always failed on activation (variable shadowing a parameter); Forja would listen on any private network (now bound to the Windows network id where it was activated); parallel password attempts bypassed the limit (attempt now reserved before hashing, PC and network counted apart). Its 3 follow-up advisories are fixed too (periodic recheck, public network warning).
- L5 Not verified: real iPhone, Safari, the administrator prompt and firewall rule, a real Wi-Fi change. PHP was never executed.
