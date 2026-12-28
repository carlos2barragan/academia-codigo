# leccion-visual
Objective: one data-driven "LecciónVisual" component (code left, synchronized animated diagram right) for every lesson. Pilot: "Docker en 5 conceptos".
Branch: feature/estudio-guiado (shared with uncommitted user work, so nothing is committed) · Delivery: ask-on-risk · Runner: `npm test`

## Specs
- S1. "Revisa el proyecto y lista todos los cursos y lecciones que existen. Para cada lección propón los conceptos clave (máximo 5) y el tipo de visual. Muéstrame la lista y espera mi aprobación. No borres contenido, ejercicios ni progreso de usuarios."
- S2. "Crea un solo componente "LecciónVisual" que lea los datos de cada lección. No programes cada lección por separado. Campos: título, gancho, idea clave, código, pasos (línea activa + estado del diagrama + explicación), salida, error común, reto, pista y solución."
- S3. "Código + diagrama, con Anterior, Siguiente y Reproducir"; "En celular, código arriba y diagrama abajo. Respeta "reducir movimiento"."; explanation "de máximo 3 frases con analogía cotidiana".
- S4. "Reto: alternar "escríbelo tú" con "arregla lo que escribió la IA""; "Consola de salida y pruebas bajo el editor. "Ejecutar" separado de "Corregir"; ejecutar no cuenta como intento. Checklist de pasos."
- S5. "Fondo #0B1220, tarjetas #121B2E, bordes #1F2B45, texto #E6EDF7, secundario #9AA8BD. Cian #22D3EE solo para la acción principal y la pestaña activa. Correcto #34D399, error #F87171, pistas #A78BFA, logros #FBBF24. Conserva la mascota."
- S6. Pilot "Docker en 5 conceptos": gancho "¿Sientes que eres malísimo en Docker?"; modules 1 images/containers (build, run, ps, stop), 2 Dockerfile (FROM, WORKDIR, COPY, RUN, CMD), 3 ports (`docker run -d --name web1 -p 8080:80 web`, `docker port web1`, `curl localhost:8080`; "8080 afuera, 80 adentro"), 4 volumes (docker volume create, -v), 5 Compose (web + base de datos; up -d, down).
- S7. Pilot closing: "Quiz de 5 preguntas con retroalimentación", "Proyecto final: app web + base de datos con Compose", "Hoja de referencia descargable: comando, para qué sirve y ejemplo". "Simula la terminal; no ejecutes Docker real."
- S8. "Haz primero UNA lección piloto y espera mi visto bueno. Luego sigue curso por curso, comprobando que el código y los ejercicios funcionen. Todo en español, con textos y diagramas originales."

## Tasks
- T1 inventory in odd/inventario-visual.md (S1) · inline · done, approved by the user 2026-12-28
- T2 component public/leccion-visual.{js,css} + tests (S2-S5) · inline · done, uncommitted
- T3 pilot data public/visual-docker.js + lesson 45-docker-5-conceptos.md (S6, S7) · inline · done, uncommitted, approved by the user 2026-12-28
- T4a Fundamentos, 11 lessons: public/visual-fundamentos.js and -2.js (S8) · inline · done, uncommitted
- T4b next course: Pensar como programador (S8) · pending
- T5 routes "Backend .NET + IA" and "Listo para aplicar: 5 semanas" · merged into one route, see odd/tasks/listo-para-aplicar.md

## Log
- L1 (2026-12-28): request 1 is quoted by section in S1-S5 and S8 (visual per topic: variables=cajas, condicionales=caminos, bucles=contador, funciones=entrada/proceso/salida, listas=casillas, errores=línea que falla, terminal=árbol, Git=commits, HTTP=cliente/servidor, SQL=tablas, HTML/CSS/JS=vista previa, Docker=host/puertos/volúmenes, IA=código con bug). Request 2, sent while the inventory was running, is quoted in S6-S7.
- L2 (2026-12-28): decision: request 2 is the pilot of request 1. Baseline before any change: npm test 223/223.
- L3 (2026-12-28): RED (module missing) then GREEN. Suite 233/233, npm run revisar ok (374 challenges, 302 lessons). Headless Chrome on an isolated copy: all challenges, quiz, project, progress after reload, 390 and 320 px, reduced motion, light theme, a normal lesson unchanged, no console errors. Compose files pass `docker compose config`; containers were not run (Docker Desktop was off).
- L4: diagram states are generic rows of pieces plus arrows. Other topics need new piece classes (table, code preview, timeline), not a new component. Next: user approval of T1 and T3, then T4.
- L5 (2026-12-28): user: "apruebo el piloto y el inventario, sigue con Fundamentos", plus two pasted requests (T5). Both say to show exists/incomplete/missing and wait for approval; both ask for one pilot module first.
- L6: Python challenges now run for real: POST /api/run accepts { libre: true, code, ejemplos } and uses the same jail, login, size limit and one-at-a-time limit. HTTP uses practice data and Java is checked with patterns. Fundamentos keeps the full written lesson below the visual one (`lectura: true`).
- L7: evidence: 323 tests pass, npm run revisar ok, every Python sample, error and solution executed in the jail, Java samples and solutions compiled with the local JDK, headless Chrome solved all 11 lessons, 390 and 320 px without overflow, no console errors.
