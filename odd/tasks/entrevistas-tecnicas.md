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
- [ ] T1 S1 S3 S5 S6 inline: engine, evaluator, profile, API and tests.
- [ ] T2 S2 S3 S6 inline: scenario content and code exercises (reference solutions executed).
- [ ] T3 S1 S5 S6 inline: interview and progress UI, voice.
- [ ] T4 S4 inline: enriched multiple choice.
- [ ] T5 S7 inline: docs, browser check, full suite.
## Log
L1 (2026-12-23) Request: "en las entrevisata tecnica quiero qeu transforme" plus the pasted seven-section brief; the distinctive fragments are quoted verbatim in S1-S7.
L2 No writer or explorer delegated: one coupled behaviour, no named reason.
