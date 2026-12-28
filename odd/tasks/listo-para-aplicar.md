# listo-para-aplicar
Objective: 5-week route (2026-12-28 to 2027-01-31) that reuses lessons, plus 6 new visual lessons and one quick map, all applied to BusTicket.
Branch: feature/estudio-guiado (shared with uncommitted user work, so nothing is committed) · Delivery: ask-on-risk · Runner: `npm test`

## Specs
- S1. "Máximo 6 lecciones nuevas": S1 "normalización, ACID y migraciones; problema N+1 y rendimiento"; S2 "OpenAPI, cookies y tokens; HTTPS/TLS, CORS, CSP y bcrypt"; S4 "caché HTTP y Redis; IA en una API con streaming, salidas estructuradas y function calling".
- S2. "Una lección "Mapa rápido": Kafka, RabbitMQ, WebSockets, SSE, gRPC, GraphQL, Nginx, Elasticsearch, observabilidad, throttling, circuit breaker, replicación, sharding y CAP. Para cada uno: qué es, cuándo usarlo y una pregunta de entrevista."
- S3. "Cada lección nueva se aplica en BusTicket."
- S4. "Agrega un mapa de progreso con tres estados: "Lo domino", "Lo entiendo" y "Después"."
- S5. "No agregues más temas a esta ruta hasta el 31 de enero."
- S6. "Revisa antes odd/inventario-visual.md y Ruta 100: si ya existen, enlázalos."
- S7. Daily split "1 h de lección, 1 h 40 min de BusTicket y 20 min de inglés"; every week closes with a GitHub delivery and a mock interview.
- S8. Applications board: "empresa, cargo, stack, salario, fecha, estado y siguiente paso".

## Tasks
- T1 lessons: public/visual-lista.js, public/busticket.js, 79lista-*.md (S1-S3, S6) · inline · done, uncommitted
- T2 route page: public/lista.{js,css}, #/lista (S4, S5, S7, S8) · inline · done, uncommitted
- T3 run BusTicket against real PostgreSQL and Redis containers · pending: Docker Desktop was off

## Log
- L1 (2026-12-28): the specs quote the user's pasted requests. Assumption, told to the user: this message approved the merged route.
- L2: decision: the limit of 6 new lessons and S5 replace the earlier separate "Seguridad backend" module. Its topics link to existing lessons. Ley 1581 has no lesson.
- L3: evidence: the code of each delivery is rebuilt from the previous one by a test (BUSTICKET_DIR=<dir> writes every stage). All 6 stages and the C# challenge solutions compile on .NET 10. The API ran with SQLite and in-memory cache: 401/403/201, 409 with 6 purchases for 2 seats, ETag 304, SSE. EF migrations and SQL were generated for PostgreSQL but not applied.
- L4: route marks, map and applications are stored in the browser per account, like the personal route.
