# Entrevistas técnicas adaptativas
Objective: turn Trabajo into a reasoning trainer. Branch entrevistas-tecnicas (from ingles-ninos). Delivery: single-pr, commits by work unit. Runner: npm test, npm run revisar.
Constraint: no paid services. Local engine by default; the existing Claude integration is reused only with the user's own key AND an explicit opt-in per interview.
## Specs
S1 Simulator: "Presentarme un problema real", "responda libremente por escrito o por voz", "No mostrarme la respuesta correcta antes de que responda", "Analizar mi razonamiento, incluso cuando no conozca los términos técnicos", what was right / wrong / missing, correct answer and why, why other solutions fail, examples and analogies, "cómo debería responder esa pregunta en una entrevista laboral", a new question related to the previous answer, progressive difficulty.
S2 Real scenarios on: "Backend y frontend", "Diseño de APIs REST", "Bases de datos SQL y NoSQL", "Arquitectura de software", "Seguridad y autenticación", "Optimización y rendimiento", "Sistemas distribuidos", "Cloud, AWS y Docker", "Inteligencia artificial, agentes, MCP y RAG", "Algoritmos y estructuras de datos", "Git y CI/CD", "Resolución de errores en producción", "Diseño de sistemas", "Entrevistas técnicas en inglés". "No quiero únicamente preguntas de definiciones."
S3 Example: "Una API normalmente responde en 200 milisegundos, pero ahora tarda cinco segundos. ¿Qué revisarías?" / "Creo que el servidor está saturado por demasiadas solicitudes." / "Tu hipótesis es válida, pero necesitas comprobarla mediante métricas de CPU, memoria, concurrencia y registros." / "La CPU está al 15 %, la memoria al 30 % y no han aumentado las solicitudes. ¿Qué revisarías ahora?"
S4 Multiple choice: keep it, add free answer before options, progressive hints, explanation of every option, code examples where relevant, business use cases, common mistakes, why, retry.
S5 Evaluate: "Razonamiento lógico", "Conocimiento técnico", "Resolución de problemas", "Comunicación profesional", "Criterio de ingeniería", "Capacidad de justificar decisiones". Record strengths, weaknesses, recurring errors, progress per topic. Personalised exercises for what is not mastered.
S6 Modes: aprendizaje, entrevista real ("sin ayudas hasta finalizar"), prueba técnica (code), arquitectura, depuración, entrevista en inglés. Levels junior, intermedio, senior.
S7 "No elimines funcionalidades actuales ni utilices datos simulados como si fueran funcionalidades reales." "No contrates servicios ni integres APIs de pago sin mi autorización." Coherent UI, tests, docs.
## Tasks
- [x] T1 S1 S3 S5 S6 inline: engine, evaluator, profile, API and tests. Commits: 4edde29, a85a7fd.
- [x] T2 S2 S3 S6 inline: scenario content and code exercises (reference solutions executed). Commits: 4edde29, a85a7fd.
- [x] T3 S1 S5 S6 inline: interview and progress UI, voice. Commits: a85a7fd.
- [x] T4 S4 inline: enriched multiple choice. Commits: a85a7fd.
- [x] T5 S7 inline: docs, browser check, full suite.
## Log
L1 (2026-12-23) Request: "en las entrevisata tecnica quiero qeu transforme" plus the pasted seven-section brief; the distinctive fragments are quoted verbatim in S1-S7.
L2 No writer or explorer delegated: one coupled behaviour, no named reason.
L3 Browser run (Edge, isolated data): 20 flow checks passed; screenshots exposed two unfair scores, fixed test-first: a valid unverified hypothesis scores 40, untouched code or a failing main case scores 0.
L4 Windows sandbox sometimes fails closed when several launch at once: CreateAppContainerProfile 0x8000FFFF or CreateProcess error 2 (pre-existing, lanzador_contenedor.py, also affects challenges). Launcher untouched; the content test retries once and prints a diagnostic.
L5 npm test: 110 pass, 0 fail. Native assess over both commits: medium, review not due (under_budget). Risk item 3 (runner.js and calificar.js are shared with challenge grading): verified in L7.
L7 Independent verifier: shared grading and Claude request identical to baseline. Two blockers fixed test-first: profile leaked results during an open real interview; stale tabs could answer another question (steps now carry the turn they saw). Also: an open interview is not replaced, array modes rejected, Claude receives the case text.
L6 Assumption: Trabajo now opens on Entrevistas instead of Lenguajes. Claude path tested only with a stub.
L8 (2026-12-23) User re-sent the same brief with "agrega", then answered "si" to adding cases until every theme has at least three. Reopened T2 only: 24 new cases (23 → 47) in producto.js, operacion.js, ingles.js and codigo.js; no theme/mode pair lacks a junior start. Evaluator signals now also accept the conditional ("guardaría"). Checked with 35 plain answers (34 full score) and 164 evasive ones (none reaches 50); npm test 113 pass.
L9 (2026-12-23) User: "y quieroq eu agregues como un metodolosgias agiles y eso pero no veo lo que agregaste" (screenshot: "No encontrado" in Entrevistas). Cause: the hidden server started on 22 Dec never restarts, so it lacked the new API. abrir-forja.ps1 now restarts Forja's own server when src/ or public/ is newer than the process, and the page explains the situation. Added theme `agil` (4 cases, 8 questions, agil.js), lesson l-agil and 6 quiz questions. Fixed pruebas/api.test.js, which failed at random since L8 because "rendimiento" now has three cases.
