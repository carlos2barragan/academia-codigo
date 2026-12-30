# IA: RAG, MCP, harness and the rest of the vocabulary
Objective: extend the AI route with what these concepts are and how they work. Branch: `feature/estudio-guiado`. Delivery: local commits, no push.
Runner: `node --test`, `node scripts/revisar.js --todo`, `node scripts/revisa-recorrido.js <file>`.

## Specs
- S1: "en la parte de ia agregues lo que es informaciond e que son los rag los mpcs los harness todo ese tipo de cosas agrega mas y asi". Lessons in the existing group `iaauto`.
- S2 (assumption): each new lesson has one practice challenge in `iabase`, with its own in-app animation.
- S3 (assumption): do not repeat what `agentes` (tool loop, evals) and `iaavz` (cosine, chunking, injection) already teach; link to it.

## Tasks
- [x] T1 (S1-S3) 7 lessons `59-ia-0-mapa` and `59-ia-7a..7f` · inline · commits "add the AI map lesson" and "teach RAG, context, MCP..."
- [x] T2 (S2) challenges ai-12..ai-18, tests and videos · inline · commit "teach RAG, context, MCP..."

## Log
- L1 (2026-12-30, verbatim): "tambien quieroq ue en la parte de ia agregues lo que es informaciond e que son los rag los mpcs los harness todo ese tipo de cosas agrega mas y asi"
- L2: MCP facts come from the official specification 2026-07-28 (changelog, tools, basic): no handshake, no sessions, `resultType` required, unknown tool is a protocol error.
- L3: `npm test` 481 pass, 0 fail; the 275 challenges with real tests pass (solution approved, starter rejected); Chrome at 1280 and 390 px opened the 7 lessons and 7 videos with no errors or overflow (before the rubrics were added).
