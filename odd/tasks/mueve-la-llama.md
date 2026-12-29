# Mueve la llama
Objective: a game inside Aventura where the Forja mascot follows the player's code on a 2D map.
Branch: feature/estudio-guiado · Delivery: local commits after approval, no push · Tests: `node --test pruebas/llama.test.js`

## Specs
- S1 Screen: "editor a la izquierda y mapa animado a la derecha. En celular, mapa arriba y editor abajo. Botones: Ejecutar, Paso a paso, Reiniciar y Pista."
- S2 "Al ejecutar, resalta la línea actual mientras la llama se mueve. Si falla, detenla en el lugar del error y explica la causa en una frase."
- S3 "Órdenes: avanzar(), girar_izquierda(), girar_derecha(), recoger(), hay_pared(). Usa Python primero y deja preparado C#."
- S4 "Crea un solo motor que lea los niveles desde archivos de datos: mapa, objetivo, órdenes permitidas, pistas y solución. No programes cada nivel por separado."
- S5 "mundo Laberinto con 10 niveles: secuencias (2), variables (1), if (2), bucles (3) y funciones (2). Cada nivel dura de 2 a 5 minutos."
- S6 "Estrellas: 1 por llegar, 2 por hacerlo sin pistas, 3 por usar pocas líneas. Sin vidas ni castigos." Assumption: each star is earned separately.
- S7 "Al ganar: explica en 2 frases el concepto y enlaza su lección. El resultado suma al progreso y al repaso."
- S8 "Ejecuta el código aislado, con límite de tiempo, para que un bucle infinito no congele la app."
- S9 "Gráficos y sonidos originales, sonido apagado al inicio, control por teclado y opción de reducir animaciones."
- S10 "Comprueba que los 10 niveles se puedan ganar con su solución. Muéstrame el juego y espera mi aprobación antes de crear los mundos SQL, HTTP, Seguridad, Docker e Inglés."

## Tasks
- [x] T1 (S3 S4 S8) `public/llama-motor.js`: parser and interpreter without eval, run in a Worker · inline · committed with the game
- [x] T2 (S4 S5) `src/contenido/aventura/llama/laberinto.json` · inline · committed with the game
- [x] T3 (S6 S7) `src/servidor/llama.js` and `/api/aventura/llama` · inline · committed with the game
- [x] T4 (S1 S2 S9) `public/llama.js`, `public/llama.css` · inline · committed with the game
- [x] T5 (S10) tests and Chrome check · inline · committed with the game
- [ ] T6 SQL, HTTP, Seguridad, Docker and Inglés worlds · blocked until the user approves the game

## Log
- L1 2026-12-28: the request is quoted in full in S1-S10.
- L2: the server runs the program again before giving stars; the solution is never sent to the browser.
- L3: the interpreter matches real Python on the 10 solutions and 18 harder programs.
- L4: the 2 to 5 minute target (S5) has not been measured with a real learner.
- L5: C# needs a reader in `LENGUAJES` that returns the same tree, plus `inicial`, `solucion`, hints and `exige` text for C#.
