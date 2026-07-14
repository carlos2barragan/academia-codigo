# recorrido-aprender
Objective: learning by doing in "Python paso a paso" (Mira → Entiende → Practica guiado → Misión) and a decluttered exercise screen.
Branch: aprender-mejor · Delivery: ask-on-risk (chain choice asked only if a PR is requested) · Runner: `npm test`
Design reference: `Pantalla de ejercicio rediseñada - Paso 1 Aprende (antes del ejercicio).html` on the user's Desktop (read it, never copy it into the repo).

## Specs
- S1. Route header "Mira → Entiende → Practica guiado → Misión": "Siempre se ve en qué paso estás". Button "Ya lo entendí, a practicar"; link "Ver el video otra vez". Whoever already knows goes straight to the editor.
- S2. "Video corto (3 min) con capítulos: "La idea", "Tu primera función", "return vs print" y "El error más común"". User's decision: in-app animation (code writes and highlights itself), subtitles (CC), optional browser voice, chapters, speed. No video files.
- S3. "Míralo funcionar, paso a paso: avanzas con las flechas, se resalta la línea que corre y se ve qué guarda la memoria (nombre = "Ana", luego "Hola, Ana")". Subtitle "Avanza y mira qué hace Python en cada línea.", "Paso 1 de 5", "MEMORIA", "Todavía vacía."
- S4. "¿Lo entendiste? Una pregunta rápida": three options; "Si fallas, te explica por qué."
- S5. "Practica guiado": assumption (not in the mockup): a similar problem with blanks to fill, with a hint per blank.
- S6. "Tu camino": module list, done lessons, "Estás aquí", "2 de 5 lecciones · unos 25 min más", "Meta del módulo" (module 1: "Construir tu primer programa: una calculadora de propinas."). The goal is a real challenge at the end of each of the 4 modules (assumption).
- S7. Scope: all 20 "Python paso a paso" challenges. New curriculum topics (AI bug missions, APIs, agents, deploy) are a later delivery.
- S8. Less cyan: only the main action ("Corregir mi código") and the active tab. Palette: background #0B1220, cards #121B2E, borders #1F2B45, text #E6EDF7, secondary #9AA8BD, main action #22D3EE, correct #34D399, error #F87171, hints #A78BFA, streak #FBBF24. Higher contrast for secondary text.
- S9. One small line instead of the 5 pills, e.g. "Lección 1 · Paso 1 de 5".
- S10. Short mission on top; "La idea" and the example as folding accordions.
- S11. Console under the editor with output and tests (✅ saludo("Ana") → "Hola, Ana" / ❌ saludo("Luis") → devolvió None); locked solution is a small button.
- S12. "Separaría "Ejecutar" de "Corregir"": run print() and experiment without counting an attempt (Python challenges).
- S13. "Empezar de nuevo" is a ghost button / ↺ and asks for confirmation.
- S14. Checklist (✓ definir función, ✓ usar return…) that ticks as you write, instead of the "0 de 5 pasos" bar.
- S15. No "Vas bien" banner before anything is done; at the start "Escribe tu código y pulsa Corregir"; feedback only after correcting.

## Tasks
- T1 palette, fonts, flatter cards (S8) · inline · done 3e4c421
- T2 exercise screen: header line, accordions, checklist, reset, banner (S9,S10,S13,S14,S15) · inline · done 3e4c421
- T3 `POST /api/run` + console (S11,S12) · inline · done b27e258, 399baf5 · verifier: no blockers, advisories fixed
- T4 learn page: path sidebar, animation, step-through, quiz, trace generator, pb-1 content (S1-S4,S6) · inline · done cb967aa (npm test 43/43, checked in headless Chrome)
- T5 guided practice page with blanks (S5) · inline · done (same commit as T4)
- T6 content pb-2..pb-10 (S2-S5) · delegated (parallel writers) · done (npm test 43/43, all 20 routes walked in headless Chrome)
- T7 content pb-11..pb-20 (S2-S5) · delegated (parallel writers) · done (same commit as T6)
- T8 four module goal challenges (S6) · inline · done 399baf5

## Log
- L1 (2026-12-10): "creque que una persona aprende asi ? quiero que mejores la forma de aprender quiero que uno aprenda no que lea por que tyodo esta muy regado" + "asi quiero esto" (mockup path) + two pasted blocks: 9 screen changes, suggested palette, curriculum ideas ("Idea clave: Alternar misiones de "escríbelo tú" con misiones de "arregla lo que escribió la IA"") and the description of the mockup (quoted in S1-S15).
- L2 (2026-12-10): decisions: animation in the app; all 20 Python challenges; new topics later.
- L3: supersedes the tabs of `aprender-mejor` T4 (S10 asks for accordions).
- L4 (2026-12-10): T1-T8 done on aprender-mejor, not pushed. Seen once: api test 'un envío vacío no borra…' failed in one run and passed in the following ones (not investigated). The pb-7 and pb-20 trace examples are 10 lines (guide said 5-9).
