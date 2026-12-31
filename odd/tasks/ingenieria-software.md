# ingenieria-software
Objective: error pages for any address that does not exist, and the "Ingeniería de Software" section with module 1 complete.
Branch: ingenieria-software (from feature/estudio-guiado) · Delivery: no commit or push until the user asks · Runner: `npm test`

## Specs
- S1. "cual;quier ruta no disponible tendra su apgina de erorr": web addresses (with or without the installed app, status 404) and internal `#/` routes, including lessons and challenges that do not exist.
- S2. "deben de estar portegidas": auditor-ataque checks a local copy; confirmed flaws are fixed.
- S3. Section "Ingeniería de Software", route `#/ingenieria`, own menu entry: modules in order, progress in each, "Continuar" to the next pending. Modules 2 to 6 show "Próximamente".
- S4. Parte 6, open from the start, own header in the map. Does not lock Parte 2 nor change existing progress. XP counts for the rank like Partes 4 and 5 (plan approved by the user).
- S5. Module 1, Matemáticas discretas: 6 lessons with a worked example and exercises with solutions, 9 Python challenges with real tests and animation (the ninth is the exam one), and "Un mini parcial al final, como los de la universidad".
- S6. Reuse, do not repeat: basic truth table (l-condiciones), l-ruta-019, l-ruta-020 and l-est-grafos-diseno are linked. BFS and DFS in depth stay for module 2.
- S7. "Español sencillo, con frases cortas y ejemplos cotidianos. Explica cada símbolo matemático la primera vez que aparezca." No npm dependencies; light, dark, mobile and iPhone. "No toques `data/` ni cambies los ids que ya existen." "Comprueba cada resultado matemático ejecutándolo. No inventes datos."
- S8. Checks: `pruebas/ingenieria.test.js` in `npm test`, `npm run trazas`, `npm run revisar:todo`, `npm run revisa:recorrido`, `npm test`; then revisor-contenido and alumno-prueba, and fix what they find. "Detente ahí para que yo lo pruebe."

- S9. "agreges en la parte de la ia como deberia de ser los promps formtato como se dividide para que sea un buen promp y entendido apra la ia": lesson l-ia-prompts and challenges ai-19 and ai-20, right after ai-1.
- S10. Module 2, "Estructuras y algoritmos a mano: lista enlazada, pila y cola, tabla hash, árbol binario de búsqueda, BFS y DFS, mergesort, recursión, y calcular el Big O." Track and lesson group `algoritmos`: 6 lessons and an exam, ea-1..ea-8. Linked instead of repeated: log-5, est-1, est-5, l-recursion, l-ruta-017.
- S11. Module 3, "Cómo funciona el computador: binario y complemento a dos, CPU y ciclo de instrucción, jerarquía de memoria, stack y heap, procesos e hilos, planificación, interbloqueos, memoria virtual." Track and lesson group `computador`: 6 lessons and an exam, co-1..co-8. Linked instead of repeated: l-ruta-005, l-ruta-006, est-4, l-java-concurrencia.

## Tasks
- [x] T1 error pages (S1) · inline
- [x] T2 attack audit and fixes (S2) · auditor-ataque + inline
- [x] T3 section, Parte 6 and menu (S3, S4) · inline
- [x] T4 module 1 lessons, challenges, tests, animations, exam (S5, S6, S7) · inline
- [x] T6 prompts lesson and two challenges (S9) · inline, built; reviewed
- [x] T5 checks and the two reviewers (S8) · inline + agents
- [x] T7 module 2, Estructuras y algoritmos a mano (S10) · inline + agents, built, reviewed, published (6dfa28f)
- [x] T8 module 3, Cómo funciona el computador (S11) · inline + agents, built and reviewed, uncommitted

## Log
- L1 (2026-12-30) User request, verbatim:
  > agrega pagionas de error cual;quier ruta no disponible tendra su apgina de erorr por que entre diugamos a https://forja-codigo.pages.dev./admin y no me dio error siguio eso puede hacer que ataquen mi pagina cosas asi deben de estar portegidas y tambien ademas de eso en la parte de serguridad deber estar esto 
  > 
  > 
  > Quiero agregar a Forja una sección nueva y aparte llamada **"Ingeniería de Software"**, para prepararme antes de entrar a la carrera en Colombia.
  > 
  > ## Para quién es
  > Soy Carlos. Ya programo (Python, C#/.NET, SQL, Git), pero me falta la base teórica de la universidad. Quiero entender y practicar, no solo leer.
  > 
  > ## Cómo debe quedar
  > - Opción propia en el menú, con ruta `#/ingenieria`. Usa "Pagos y Google" como modelo: `destinations` en `public/espacio.js`, la ruta en `public/app.js`, un `public/ingenieria.js` y su `<script>` en `public/index.html`.
  > - Su página muestra los módulos en orden, mi avance en cada uno y un botón "Continuar" que lleva a lo siguiente pendiente.
  > - Los retos van en una **Parte 6** nueva, abierta desde el principio. No bloquea la Parte 2 ni cambia el progreso que ya tengo. Revisa todo lo que use `part` y los rangos.
  > - En el mapa de retos, la Parte 6 lleva su propio encabezado.
  > 
  > ## Módulos
  > 1. **Matemáticas discretas:** lógica proposicional y tablas de verdad, conjuntos, relaciones y funciones, combinatoria, inducción, grafos.
  > 2. **Estructuras y algoritmos a mano:** lista enlazada, pila y cola, tabla hash, árbol binario de búsqueda, BFS y DFS, mergesort, recursión, y calcular el Big O.
  > 3. **Cómo funciona el computador:** binario y complemento a dos, CPU y ciclo de instrucción, jerarquía de memoria, stack y heap, procesos e hilos, planificación, interbloqueos, memoria virtual.
  > 4. **Matemáticas para la carrera:** precálculo, límites y derivadas básicas, vectores, matrices y sistemas de ecuaciones.
  > 5. **Bases de datos y redes:** modelo entidad-relación, pasar del modelo a tablas, normalización, y el viaje completo de una petición (DNS, TCP, TLS, HTTP).
  > 6. **Ingeniería de requisitos y diseño:** requisitos funcionales y no funcionales, casos de uso, UML (clases, secuencia, actividades), estimación y ciclo de vida. Usa BusTicket como ejemplo.
  > 
  > ## No repitas lo que ya existe
  > Forja ya tiene lógica, Git, terminal, SQL, pruebas, depuración, APIs y la Ruta 100. Antes de crear una lección, busca si el tema ya está. Si está, enlázala y crea solo lo que falte: más profundidad o retos. Las lecciones de la Ruta 100 son cortas y no tienen retos enlazados, así que ahí el hueco es la práctica.
  > 
  > ## Cada módulo lleva
  > - De 4 a 6 lecciones en `src/contenido/lecciones/lessons_md/`, con el mismo encabezado que las demás, un ejemplo resuelto a mano y ejercicios con solución.
  > - De 6 a 8 retos de dificultad creciente, casi todos en Python y con pruebas reales. Sigue el patrón de la ruta `seguro` (commit 25d1440): `challenges_*.js`, `tests_*.js`, `recorridos/*.js`, y su registro en `challenges.js`, `tests.js` y `lessons_md.js`.
  > - El recorrido animado de cada reto, según `src/contenido/retos/recorridos/FORMATO.md`.
  > - Un mini parcial al final, como los de la universidad.
  > 
  > ## Reglas
  > - Español sencillo, con frases cortas y ejemplos cotidianos. Explica cada símbolo matemático la primera vez que aparezca.
  > - Sin dependencias de npm. Respeta el estilo, el modo claro y oscuro, el móvil y la versión de iPhone.
  > - No toques `data/` ni cambies los ids que ya existen.
  > - Comprueba cada resultado matemático ejecutándolo. No inventes datos.
  > 
  > ## Cómo trabajar
  > 1. Lee el código y muéstrame un plan corto: archivos que tocas, lecciones, retos y qué vas a reutilizar. **Espera mi aprobación.**
  > 2. Haz primero la sección completa con **solo el módulo 1**. Los demás aparecen como "Próximamente".
  > 3. Agrega pruebas en `pruebas/ingenieria.test.js`, inclúyelas en `npm test` y regenera las trazas con `npm run trazas`.
  > 4. Ejecuta `npm run revisar:todo`, `npm run revisa:recorrido` y `npm test`. Muéstrame el resultado real, también si algo falla.
  > 5. Pásale el módulo a los agentes `revisor-contenido` y `alumno-prueba`, y corrige lo que encuentren.
  > 6. Trabaja en una rama nueva. No hagas commit ni push hasta que yo lo pida.
  > 7. Detente ahí para que yo lo pruebe. Después seguimos con el módulo 2, uno por uno.
- L2 (2026-12-30) Plan shown; user: "agregalo comienza con todo".
- L3 Finding: https://forja-codigo.pages.dev/admin already answers 404. The installed app's service worker answered every navigation with the home page, which hid it.
- L4 (2026-12-30) User, while working: "tambien quiero que agreges en la parte de la ia como deberia de ser los promps formtato como se dividide para que sea un buen promp y entendido apra la ia". Added S9. Source for the advice: platform.claude.com prompting best practices.
- L5 Decisions: one track per module (`discretas`, md-1..md-9); lesson group with the same id at the end of the list, so the daily mission does not change. The 404 HTML travels inside sw.js because Cloudflare redirects /404.html and that would break the install. "Saltar al contenido" (#main) used to leave the page; fixed.
- L6 Checks: 525 tests pass; browser walk of the built app at 390 and 1280 px, light and dark: 44 valid routes open, 19 invalid ones show the error page, /admin with the app installed answers 404, no console errors.
- L7 Reviews. auditor-ataque: nothing critical, high or medium; fixed `//admin`, `/%zz` in the preview server, missing headers in the service worker 404, `#/jefe/99` and Windows file names. alumno-prueba: passed the 12 challenges; fixed the off-topic guide, missing practice for exam questions 2 and 3, algebra steps, lambda order. revisor-contenido: 6 real errors fixed (md-6 accepted decimal division, md-3/md-6 bans did not fail, md-7 hidden rule, ai-20 escaping, italics, cycle definition) and its suggestions.
- L8 Final checks: npm test 529 pass, 0 fail (52 files); revisar:todo OK (425 challenges, 348 lessons, 294 with real tests); revisa:recorrido 425 OK (without files it used to check nothing); trazas 156. Nothing committed, pushed or published. Next: the user tries module 1; Cloudflare needs `npx wrangler login`.
- L9 (2026-12-30) User: "sigue ya revise y sigue", after logging in to Cloudflare. Read as: module 1 reviewed, make the commits offered, publish and go on with module 2. Commits 2968b34, 3f51c57, 80cdf2c, c6de72d, c0bff55. Published to Cloudflare Pages (version b5aed98d2e83): 106 of 106 files match and /admin answers 404. Not pushed to GitHub.
- L10 Module 2 built, uncommitted. 530 tests pass, 8 walkthroughs OK, 24 of 24 pages open at 390 px. Speed is tested by counting operations, not seconds.
- L11 Module 2 reviews. alumno-prueba: passed the 8 challenges; ea-8 gave 10 to a DFS that only looked at the first requirement (fixed), no DFS nor method examples (added), queue arrows drawn backwards (fixed), linked lists missing from the exam (added), failing tests now listed in order in every track. revisor-contenido: 8 real errors fixed; bans are now checked on compiled code (`pruebas/uso_python.js`), also in md-3 and md-6; lesson links to challenges and pages were shown raw in the whole app (fixed and pinned by a test).
- L12 Final checks: npm test 531 pass, 0 fail; revisar:todo OK (433 challenges, 355 lessons); revisa:recorrido 433 OK; the 17 challenges of modules 1 and 2 give 10 in the iPhone build too. Not done, needs the user's decision: messages with "expected X, got Y", which affects every track. Next: the user tries module 2; no commit until then.
- L13 (2026-12-30) User: "si" to committing and publishing module 2. Commits e6aba40, f191150, fc05ab3, 6dfa28f, 6a413cc. Published version 51d08115e297: 107 of 107 files match, /admin answers 404. Not pushed. Next: the user tries module 2 and says when to start module 3.
- L14 (2026-12-30) User: "sigue", after module 2 was published. Module 3 built. Reviews: alumno-prueba passed the 8 challenges; wrong code got 10 in co-5 (everyone queued before arriving) and co-8 (LFU, FIFO against LRU), fixed with tests, and the wording "menos usada" that led to it. revisor-contenido: a helper named `_x` escaped the bans, also in modules 1 and 2 (published); `uso_python.js` now records the student's names first. It must be the first thing in the tests.
- L15 Final checks: npm test 532 pass, 0 fail; revisar:todo OK (441 challenges, 362 lessons); revisa:recorrido 441 OK; 172 traces; the 25 challenges of modules 1 to 3 give 10 in the iPhone build; 24 of 24 pages open at 390 px. Next: the user tries module 3; no commit or publishing until they say so.
