# jaula-appcontainer
Objective: student Python/SQL/Java code runs inside a Windows AppContainer, so the OS (not only the in-process audit hook) blocks network and file access.
Branch: aprender-mejor · Delivery: ask-on-risk · Runner: `npm test` (node --test) · Risk: item 2 (sandbox)

## Specs
- S1. "arregla los puntos débiles de seguridad": fix the weaknesses listed in FORJA-material-para-analizar.md §7 "Puntos que conviene revisar".
- S2. Python and SQL exercises run in an AppContainer with no capabilities: no network (internet or loopback), no read/write outside the exercise folder and the Python install, besides the existing Job Object limits. The audit hook stays as an extra layer.
- S3. Java exercises (javac and java) run in the same AppContainer, so safety no longer depends on the deprecated SecurityManager.
- S4. User decision 2026-11-13: grant read-only "ALL APPLICATION PACKAGES" (S-1-15-2-1) on the Python and JDK folders; a script does it and the installer calls it; if missing, Forja fails closed with a clear message.
- S5. If the AppContainer cannot be created, the code does not run (fail closed).
- S6. Make it visible that, with an API key, the code is sent to Anthropic for grading.
- Not fixable as a vulnerability (documented): Windows-only execution (already fails closed); JS/TS execution (separate feature).

## Tasks
- T1 (S2,S5) lanzador_contenedor.py + runner.js Python/SQL through it · inline · done (3 new OS-layer tests; 93/93 reference solutions pass in the container)
- T2 (S3) Java (javac with -proc:none, and java) through the launcher · inline · done (6/6 Java solutions pass)
- T3 (S4) scripts/preparar-jaula.js + npm run preparar-jaula + installer + SIN_JAULA message · inline · done (ran on this machine: Python313 and jdk-21 now RX for S-1-15-2-1)
- T4 (S6) result says the code was sent to Anthropic; README Seguridad rewritten · inline · done
- T5 attack verification (independent) · delegated (auditor-ataque) · done: OS layer held everything (network, loopback, pipes, files, processes, memory, timeout, fail-closed); found result forgery (pre-existing) → T6
- T6 result forgery fix: marker and results only in a private audit hook, token-authenticated checks, tests parsed before student code runs, frame inspection blocked during student code, os._exit after results, single-marker rule · inline · done (8 cheat tests fail as expected; base reproduced the exploit; 93/93 solutions pass; npm test 36/36)

## Log
- L1 (2026-11-13): "arregla los puntos débiles de seguridad pero no veo el md donde lo dejaste_"
- L2: user chose "Sí, hazlo (Recomendado)" for granting read-only S-1-15-2-1 on Python313 and jdk-21.
- L3: ag-5 test used tempfile.mkdtemp(); Python 3.13 gives that folder an owner-only ACL, so the container could not write there. Test now uses a file in the exercise folder.
- L4: auditor result: CRITICAL result forgery via _forja_fin.__defaults__ + atexit (reproduced on base db66b6e). LOW: HKCU reads not blocked by the AppContainer itself, only by the audit hook (winreg prohibited).
- L5 (2026-11-13): "comitea y pushea"
- L6: Residual, documented: a student function can still return an object whose __eq__ always says True; closing that needs comparing plain data outside the student process (future redesign of the tests).
