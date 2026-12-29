# Software curriculum in 100 lessons
feature/estudio-guiado | feature-branch-chain | node scripts/revisar.js and catalog assertions
T1–T4 commit b9216ed, 2805 insertions. Preserve existing lessons and working tree.
## Specs
S1 1. Fundamentos y lógica (1–12)
1. Pensamiento algorítmico y descomposición de problemas
2. Variables, tipos de datos y alcance (scope)
3. Operadores, condicionales y bucles
4. Funciones, recursividad y pureza
5. Sistemas numéricos (binario, octal, hexadecimal)
6. Manejo de memoria, stack y heap
7. Complejidad temporal y espacial (notación Big O)
8. Depuración (debugging) y lectura de stack traces
9. Expresiones regulares
10. Codificación de caracteres (ASCII, UTF-8)
11. Parsing y serialización (JSON, XML, YAML)
12. Paradigmas (imperativo, declarativo, funcional, orientado a objetos)
S2 2. Estructuras de datos y algoritmos (13–24)
13. Arreglos y cadenas
14. Listas enlazadas
15. Pilas (stacks) y colas (queues)
16. Tablas hash y conjuntos
17. Árboles (binarios, BST, AVL, tries)
18. Heaps y colas de prioridad
19. Grafos y representaciones
20. Búsqueda (binaria, DFS, BFS)
21. Ordenamiento (quicksort, mergesort, timsort)
22. Programación dinámica
23. Algoritmos voraces (greedy) y backtracking
24. Hashing consistente
S3 3. Lenguajes y entorno de desarrollo (25–33)
25. Compilación vs. interpretación vs. JIT
26. Tipado estático vs. dinámico y sistema de tipos
27. Gestión de paquetes y entornos virtuales
28. Terminal / línea de comandos (Bash, Zsh, PowerShell)
29. Editores e IDEs (atajos, linters, formatters)
30. Control de versiones con Git (ramas, rebase, cherry-pick)
31. Flujos de trabajo colaborativos (PRs, code review)
32. Gestión de dependencias y vulnerabilidades en librerías
33. Internacionalización (i18n) y localización (l10n)
S4 4. Desarrollo web y frontend (34–45)
34. Anatomía de HTTP/HTTPS, métodos, códigos de estado y headers
35. HTML semántico y accesibilidad (WCAG, ARIA)
36. CSS moderno (Flexbox, Grid, variables, responsive design)
37. Modelo de eventos del navegador, DOM y Web APIs
38. Asincronía (callbacks, promesas, async/await, event loop)
39. Gestión de estado en aplicaciones
40. Componentes, ciclo de vida y rendering (CSR, SSR, SSG)
41. Bundlers y herramientas de build
42. Rendimiento web (Core Web Vitals, lazy loading, caché)
43. WebSockets, SSE y polling
44. Almacenamiento en cliente (cookies, LocalStorage, IndexedDB)
45. SEO técnico básico
S5 5. Backend y APIs (46–57)
46. Arquitectura cliente-servidor y microservicios
47. Diseño de APIs REST
48. GraphQL y gRPC
49. Autenticación (sesiones, JWT, OAuth 2.0 / OIDC)
50. Autorización (RBAC, ABAC)
51. Validación, sanitización y manejo centralizado de errores
52. Rate limiting, throttling e idempotencia
53. Colas de mensajes y workers en segundo plano
54. Patrones de comunicación asíncrona y event-driven
55. Subida y procesamiento de archivos / streams
56. Webhooks y reintentos con backoff
57. Versionado de APIs y documentación (OpenAPI)
S6 6. Bases de datos (58–66)
58. Modelado relacional y normalización
59. SQL (joins, índices, transacciones, CTEs, window functions)
60. Motores NoSQL (documentos, clave-valor, columnas, grafos)
61. ACID vs. BASE y niveles de aislamiento
62. Indexación y lectura de planes de ejecución (EXPLAIN)
63. Migraciones de esquema y seeders
64. Caché en memoria (Redis, Memcached)
65. Replicación, sharding y respaldos
66. ORMs vs. consultas directas / query builders
S7 7. Arquitectura y diseño de software (67–75)
67. Principios SOLID y cohesión/acoplamiento
68. KISS, YAGNI y DRY
69. Patrones de diseño (creacionales, estructurales, de comportamiento)
70. Arquitectura en capas, hexagonal y Clean Architecture
71. Domain-Driven Design (DDD) básico
72. Deuda técnica y refactorización segura
73. Diseño de sistemas a escala (balanceo, CDN, tolerancia a fallos)
74. Observabilidad (logs estructurados, métricas, trazas distribuidas)
75. Feature flags y despliegues progresivos
S8 8. Pruebas, calidad y DevOps (76–86)
76. Pruebas unitarias, de integración y E2E
77. Mocks, stubs, fixtures y cobertura de pruebas
78. TDD y pruebas de contrato
79. Integración y despliegue continuos (CI/CD)
80. Contenedores (Docker) y orquestación básica (Kubernetes)
81. Infraestructura como código (Terraform, Ansible)
82. Fundamentos de cloud (cómputo, almacenamiento, IAM, VPC)
83. Redes básicas (DNS, TCP/UDP, TLS, proxies inversos, NAT)
84. Variables de entorno y gestión de secretos
85. Profiling y benchmarking
86. Automatización de tareas repetitivas
S9 9. Seguridad informática (87–92)
87. OWASP Top 10 (inyección, XSS, CSRF, SSRF)
88. Criptografía aplicada (simétrica, asimétrica, hashing de contraseñas)
89. Gestión de sesiones y CORS
90. Principio de menor privilegio
91. Auditoría de dependencias y firma de artefactos
92. Respuesta a incidentes y post-mortems
S10 10. IA, datos y habilidades profesionales (93–100)
93. Fundamentos de machine learning y evaluación de modelos
94. Integración de LLMs, prompting estructurado, RAG y evaluación
95. Privacidad de datos y cumplimiento básico
96. Lectura crítica de código ajeno y documentación
97. Estimación de tareas, scoping y gestión de expectativas
98. Metodologías ágiles (Scrum, Kanban) y trabajo en equipo
99. Comunicación técnica (RFCs, ADRs, READMEs claros)
100. Aprendizaje continuo y lectura de fuentes primarias
## Tasks
- T1 S1-S3 delegated parallel lessons 001-033 verified in loader and renderer
- T2 S4-S6 delegated parallel lessons 034-066 verified in loader
- T3 S7-S10 delegated parallel lessons 067-100 verified in loader and renderer
- T4 S1-S10 inline shared catalog and checks verified (RED missing groups, GREEN 100 ordered lessons)
## Log
L1 1. Fundamentos y lógica (1–12)

1. Pensamiento algorítmico y descomposición de problemas
2. Variables, tipos de datos y alcance (scope)
3. Operadores, condicionales y bucles
4. Funciones, recursividad y pureza
5. Sistemas numéricos (binario, octal, hexadecimal)
6. Manejo de memoria, stack y heap
7. Complejidad temporal y espacial (notación Big O)
8. Depuración (debugging) y lectura de stack traces
9. Expresiones regulares
10. Codificación de caracteres (ASCII, UTF-8)
11. Parsing y serialización (JSON, XML, YAML)
12. Paradigmas (imperativo, declarativo, funcional, orientado a objetos)

2. Estructuras de datos y algoritmos (13–24)

13. Arreglos y cadenas
14. Listas enlazadas
15. Pilas (stacks) y colas (queues)
16. Tablas hash y conjuntos
17. Árboles (binarios, BST, AVL, tries)
18. Heaps y colas de prioridad
19. Grafos y representaciones
20. Búsqueda (binaria, DFS, BFS)
21. Ordenamiento (quicksort, mergesort, timsort)
22. Programación dinámica
23. Algoritmos voraces (greedy) y backtracking
24. Hashing consistente

3. Lenguajes y entorno de desarrollo (25–33)

25. Compilación vs. interpretación vs. JIT
26. Tipado estático vs. dinámico y sistema de tipos
27. Gestión de paquetes y entornos virtuales
28. Terminal / línea de comandos (Bash, Zsh, PowerShell)
29. Editores e IDEs (atajos, linters, formatters)
30. Control de versiones con Git (ramas, rebase, cherry-pick)
31. Flujos de trabajo colaborativos (PRs, code review)
32. Gestión de dependencias y vulnerabilidades en librerías
33. Internacionalización (i18n) y localización (l10n)

4. Desarrollo web y frontend (34–45)

34. Anatomía de HTTP/HTTPS, métodos, códigos de estado y headers
35. HTML semántico y accesibilidad (WCAG, ARIA)
36. CSS moderno (Flexbox, Grid, variables, responsive design)
37. Modelo de eventos del navegador, DOM y Web APIs
38. Asincronía (callbacks, promesas, async/await, event loop)
39. Gestión de estado en aplicaciones
40. Componentes, ciclo de vida y rendering (CSR, SSR, SSG)
41. Bundlers y herramientas de build
42. Rendimiento web (Core Web Vitals, lazy loading, caché)
43. WebSockets, SSE y polling
44. Almacenamiento en cliente (cookies, LocalStorage, IndexedDB)
45. SEO técnico básico

5. Backend y APIs (46–57)

46. Arquitectura cliente-servidor y microservicios
47. Diseño de APIs REST
48. GraphQL y gRPC
49. Autenticación (sesiones, JWT, OAuth 2.0 / OIDC)
50. Autorización (RBAC, ABAC)
51. Validación, sanitización y manejo centralizado de errores
52. Rate limiting, throttling e idempotencia
53. Colas de mensajes y workers en segundo plano
54. Patrones de comunicación asíncrona y event-driven
55. Subida y procesamiento de archivos / streams
56. Webhooks y reintentos con backoff
57. Versionado de APIs y documentación (OpenAPI)

6. Bases de datos (58–66)

58. Modelado relacional y normalización
59. SQL (joins, índices, transacciones, CTEs, window functions)
60. Motores NoSQL (documentos, clave-valor, columnas, grafos)
61. ACID vs. BASE y niveles de aislamiento
62. Indexación y lectura de planes de ejecución (EXPLAIN)
63. Migraciones de esquema y seeders
64. Caché en memoria (Redis, Memcached)
65. Replicación, sharding y respaldos
66. ORMs vs. consultas directas / query builders

7. Arquitectura y diseño de software (67–75)

67. Principios SOLID y cohesión/acoplamiento
68. KISS, YAGNI y DRY
69. Patrones de diseño (creacionales, estructurales, de comportamiento)
70. Arquitectura en capas, hexagonal y Clean Architecture
71. Domain-Driven Design (DDD) básico
72. Deuda técnica y refactorización segura
73. Diseño de sistemas a escala (balanceo, CDN, tolerancia a fallos)
74. Observabilidad (logs estructurados, métricas, trazas distribuidas)
75. Feature flags y despliegues progresivos

8. Pruebas, calidad y DevOps (76–86)

76. Pruebas unitarias, de integración y E2E
77. Mocks, stubs, fixtures y cobertura de pruebas
78. TDD y pruebas de contrato
79. Integración y despliegue continuos (CI/CD)
80. Contenedores (Docker) y orquestación básica (Kubernetes)
81. Infraestructura como código (Terraform, Ansible)
82. Fundamentos de cloud (cómputo, almacenamiento, IAM, VPC)
83. Redes básicas (DNS, TCP/UDP, TLS, proxies inversos, NAT)
84. Variables de entorno y gestión de secretos
85. Profiling y benchmarking
86. Automatización de tareas repetitivas

9. Seguridad informática (87–92)

87. OWASP Top 10 (inyección, XSS, CSRF, SSRF)
88. Criptografía aplicada (simétrica, asimétrica, hashing de contraseñas)
89. Gestión de sesiones y CORS
90. Principio de menor privilegio
91. Auditoría de dependencias y firma de artefactos
92. Respuesta a incidentes y post-mortems

10. IA, datos y habilidades profesionales (93–100)

93. Fundamentos de machine learning y evaluación de modelos
94. Integración de LLMs, prompting estructurado, RAG y evaluación
95. Privacidad de datos y cumplimiento básico
96. Lectura crítica de código ajeno y documentación
97. Estimación de tareas, scoping y gestión de expectativas
98. Metodologías ágiles (Scrum, Kanban) y trabajo en equipo
99. Comunicación técnica (RFCs, ADRs, READMEs claros)
100. Aprendizaje continuo y lectura de fuentes primarias agrega todo esto
L2 Assumption: Spanish Markdown lessons in ten groups with worked examples and self-checks. Initial catalog 201, no numbered route. Passive content checked through actual loader.
L3 T1 verified all 33 titles, lesson structure, answers and cards. Native assessment unassessable, review enabled.
L4 T2 verified 33 lessons and code fences. Existing exercises untouched.
L5 T3 completed. Across the route the loader and UI rendered 100 lessons with exact titles, 200 usable review cards and 400 estimated minutes.
L6 Existing repaso test required three ideas. Added a third to all 100 lessons and the eight prior local lessons (kept separate). Final count 300 route cards, 301 total lessons, 374 challenges. Focused 33 pass, 3 skipped. Full suite 166 pass, 5 skip, 5 failures (api:145,269, entrevistas-contenido:59, recorrido:13,17). One catalog slice to keep all ten groups, ordering test and required content consistent.
L7 Local commit b9216ed passed staged validation (293 lessons without eight prior untracked lessons). Native review unavailable, immutable_review_transport_unsupported. No settings changed. No publication.
