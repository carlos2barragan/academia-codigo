# listo-para-aplicar
Objective: 5-week route (2026-12-28 to 2027-01-31) that reuses lessons, plus 6 new visual lessons and one quick map, all applied to BusTicket.
Branch: feature/estudio-guiado · Delivery: ask-on-risk · Runner: `npm test`

## Specs
- S1. "Máximo 6 lecciones nuevas": S1 "normalización, ACID y migraciones; problema N+1 y rendimiento"; S2 "OpenAPI, cookies y tokens; HTTPS/TLS, CORS, CSP y bcrypt"; S4 "caché HTTP y Redis; IA en una API con streaming, salidas estructuradas y function calling".
- S2. "Una lección "Mapa rápido": Kafka, RabbitMQ, WebSockets, SSE, gRPC, GraphQL, Nginx, Elasticsearch, observabilidad, throttling, circuit breaker, replicación, sharding y CAP. Para cada uno: qué es, cuándo usarlo y una pregunta de entrevista."
- S3. "Cada lección nueva se aplica en BusTicket."
- S4. "Agrega un mapa de progreso con tres estados: "Lo domino", "Lo entiendo" y "Después"."
- S5. "No agregues más temas a esta ruta hasta el 31 de enero."
- S6. "Revisa antes odd/inventario-visual.md y Ruta 100: si ya existen, enlázalos."
- S7. Daily split "1 h de lección, 1 h 40 min de BusTicket y 20 min de inglés"; every week closes with a GitHub delivery and a mock interview.
- S8. Applications board: "empresa, cargo, stack, salario, fecha, estado y siguiente paso".
- S9. "Semana 3: agrega las entregas de BusTicket que falten: pruebas, Dockerfile y Compose, GitHub Actions, y despliegue con URL pública."
- S10. "Añade una sección corta sobre la Ley 1581 en "HTTPS, CORS, CSP y bcrypt", basada en fuentes oficiales."
- S11. "Haz una revisión de seguridad de BusTicket: autenticación, permisos, inyección, secretos y dependencias. Dame los hallazgos por gravedad antes de corregir."

## Tasks
- T1 lessons: public/visual-lista.js, public/busticket.js, 79lista-*.md (S1-S3, S6) · inline · done · d6b5f40
- T2 route page: public/lista.{js,css}, #/lista (S4, S5, S7, S8) · inline · done · 0c1cf04
- T3 run BusTicket against real PostgreSQL and Redis containers · done, fixes in a5f4e38
- T4 (S9) guided deliveries 5-8: public/entregas.js, #/lista/entrega-N · inline · done
- T5 (S10) Ley 1581 section in 79lista-4-seguridad.md · inline · done
- T6 (S11) BusTicket security review · findings 1-6 fixed with tests (14 of 14); 7-9 (registration reveals an e-mail, sessions lost with the container, unpinned versions) stay documented here

## Log
- L1 (2026-12-28): the specs quote the user's pasted requests. Assumption, told to the user: this message approved the merged route.
- L2: decision: the limit of 6 new lessons and S5 replace the earlier separate "Seguridad backend" module. Its topics link to existing lessons. Ley 1581 has no lesson.
- L3: evidence: the code of each delivery is rebuilt from the previous one by a test (BUSTICKET_DIR=<dir> writes every stage). All 6 stages and the C# challenge solutions compile on .NET 10. The API ran with SQLite and in-memory cache: 401/403/201, 409 with 6 purchases for 2 seats, ETag 304, SSE. EF migrations and SQL were generated for PostgreSQL but not applied.
- L4: route marks, map and applications are stored in the browser per account, like the personal route.
- L5 (2026-12-28): user: "apruebo los commits, sin push, y sigue con la semana 3". 11 commits, 8f61ad0..0c1cf04.
- L6: PostgreSQL 17 and Redis 7: 6 deliveries pass; 20 rounds of 50 purchases for 2 seats sold exactly 2 every time (a read-then-write version oversold in 20 of 20).
- L7: cache and AI deliveries became 9 and 10. Without a Redis connection string the cache now uses memory, so tests and the deployment need no extra service.
- L8: evidence for S9: 10 of 10 tests at delivery 8 and at the final stage; Compose starts, migrates and keeps data; the image ran in Production behind simulated HTTPS headers. Not run: GitHub Actions and Render themselves.
- L9: Ley 1581 and Decreto 1377 read at alcaldiabogota.gov.co and normograma.mintic.gov.co.
