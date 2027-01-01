# Rediseño de Forja
Rama `rediseno-forja` (desde `ingenieria-software`, 1d06b6a). Una revisión del usuario al final de cada etapa; sin push ni mezcla.
Pruebas: `npm test` (base: 580/580) y revisión en Chrome a 1280 y 390px, en claro y en oscuro.

## Specs
S1 COLORES BASE
- Oscuro: fondo #160C2B, tarjeta #2A1C4B, texto #F6F3FF, secundario #C1B6E3
- Claro: fondo #EFEBFF, tarjeta #FFFFFF, texto #1B1030, secundario #5B4F78
- Botón principal: fondo #FFC91F con texto #1B1030. Racha: #FF5A1F.
- Conserva los significados: verde = correcto, coral = error, violeta = pista.
  No los comuniques solo con color: añade texto o icono.
- Cambia los valores de las variables que ya existen. Ojo: --amarillo es hoy el
  cian de la acción principal y también se usa como color de texto. En modo
  claro el amarillo no se lee como texto: usa ahí un tono oscuro o separa la
  variable. Revisa también los colores escritos a mano.

S2 LETRA Y FORMA
- Gabarito (Google Fonts) para títulos y textos; JetBrains Mono para el código.
- Títulos en peso 900, apretados y grandes. Texto normal de 17px, nunca menos
  de 14px.
- Bloques grandes con radio 28–36px y botones con 14–18px. Sin sombras,
  degradados ni bordes decorativos.
- Un solo botón principal por pantalla.

S3 IDEA
En una forja el metal cambia de color al calentarse. Aquí el color sube con el
nivel de inglés:
- A1–A2: #5A31F4, texto blanco
- B1: #C9157A, texto blanco
- B2: #FF5A1F, texto #1B1030
- C1: #FFC91F, texto #1B1030

S4 MENÚ (public/espacio.js)
- Barra lateral angosta con icono y nombre: Mi día, Mi ruta, Aprender,
  Practicar, Proyectos, Repasar, Profesor, Mundos, Apuntes y Estadísticas.
- "Mundos" es una pantalla nueva con bloques grandes: Aventura, Empresa virtual,
  Arquitectura, Ingeniería de Software, Las 7 habilidades, Pagos y Google,
  Inglés, Inglés para niños y Entrevistas.
- Recursos va dentro de Aprender y Ajustes en el menú de la cuenta.
- No cambies ni borres ninguna ruta: los enlaces actuales deben seguir abriendo.
- En el celular conserva la barra de abajo con 4 accesos y Menú.

S5 PANTALLAS
1. Mi día: bloque naranja "Enciende tu racha" con la llama, que crece al
   completar pasos. Usa los pasos reales de pasosDeHoy(), no inventes tareas.
   Conserva el modo examen, el diario, "Otras cosas" y la opción de ocultar
   la experiencia y los juegos.
2. Inglés: bloque violeta con la lección que sigue, el botón Continuar y un
   ejercicio rápido para tocar (She ___ a developer: am / is / are) al que la
   llama reacciona. Debajo, los niveles como escalera que crece de A1 a C1,
   con el avance real. Cada nivel debe seguir mostrando su lista de lecciones.
   Mantén los enlaces a las pruebas de B2 y C1, y Videos y juegos.
   "Pagos y Google" comparte los estilos de este camino: no lo rompas.
3. Aventura e Inglés para niños: el mismo estilo a todo color. Niños conserva
   su navegación propia.
4. Retos, editor, lecciones largas, lecturas y Arquitectura: tranquilas. Solo
   reciben la letra, los botones y los colores base; nada de bloques de color
   grandes junto al código.

S6 REGLAS TÉCNICAS
- HTML, CSS y JavaScript puros, sin npm ni frameworks.
- Respeta la CSP de src/servidor/server.js: sin scripts en línea ni recursos de
  otros sitios, salvo Google Fonts.
- No toques contenido, retos, servidor, cuentas ni progreso guardado.
- Conserva los id, data-* y aria-* que usan el código y las pruebas.
- Todo debe seguir funcionando en español e inglés y en la versión de iPhone.
- Contraste mínimo 4.5:1, foco visible, botones de al menos 44px, y respeta
  prefers-reduced-motion y la clase .menos-movimiento.
- Nada de emojis como iconos: usa los SVG que ya existen.

S7 FORMA DE TRABAJO
Ve por etapas y para al final de cada una para que yo la revise:
  1) colores y letra  2) menú y Mundos  3) Mi día  4) Inglés
  5) Aventura y Niños  6) repaso del resto
En cada etapa: ejecuta npm test, abre la app y revisa a 1280px y 390px, en claro
y en oscuro, y haz un commit pequeño. Si una prueba falla por un cambio de
diseño intencional, explícamelo antes de modificarla. No uses --no-verify, no
hagas push y no mezcles la rama.
Al terminar cada etapa dime qué cambió, qué probaste y qué quedó pendiente.

## Tasks
- [x] T1 Colores y letra (S1, S2, S3, S6, en el propio hilo)
- [x] T2 Menú y Mundos (S4, S6, en el propio hilo)
- [x] T3 Mi día (S5.1, S6, en el propio hilo)
- [x] T4 Inglés (S3, S5.2, S6, en el propio hilo)
- [x] T5 Aventura y Niños (S5.3, S6, en el propio hilo)
- [x] T6 Repaso del resto (S5.4, S6, en el propio hilo)

## Log
L1 Petición literal:

Rediseña la interfaz de Forja, mi academia de programación. Debe sentirse hecha
para gente joven: bloques de color planos, letra muy gruesa, poco texto y la
llama como personaje. Modo oscuro por defecto; el claro también debe quedar bien.

ANTES DE EMPEZAR
- Crea la rama "rediseno-forja" desde la actual.
- Lee README.md, la sección "Qué cambiaría visualmente" de
  odd/tasks/forja-personal.md, y en public/: index.html, styles.css, tema.css,
  cabecera.css, espacio.css, movil.css, espacio.js, ruta-personal.js,
  camino-ingles.js, ingles.js e ingles.css.
- Ejecuta npm test y anota el resultado inicial.
- Muéstrame un plan corto con los archivos que tocarás y espera mi visto bueno.

IDEA
En una forja el metal cambia de color al calentarse. Aquí el color sube con el
nivel de inglés:
- A1–A2: #5A31F4, texto blanco
- B1: #C9157A, texto blanco
- B2: #FF5A1F, texto #1B1030
- C1: #FFC91F, texto #1B1030

COLORES BASE
- Oscuro: fondo #160C2B, tarjeta #2A1C4B, texto #F6F3FF, secundario #C1B6E3
- Claro: fondo #EFEBFF, tarjeta #FFFFFF, texto #1B1030, secundario #5B4F78
- Botón principal: fondo #FFC91F con texto #1B1030. Racha: #FF5A1F.
- Conserva los significados: verde = correcto, coral = error, violeta = pista.
  No los comuniques solo con color: añade texto o icono.
- Cambia los valores de las variables que ya existen. Ojo: --amarillo es hoy el
  cian de la acción principal y también se usa como color de texto. En modo
  claro el amarillo no se lee como texto: usa ahí un tono oscuro o separa la
  variable. Revisa también los colores escritos a mano.

LETRA Y FORMA
- Gabarito (Google Fonts) para títulos y textos; JetBrains Mono para el código.
- Títulos en peso 900, apretados y grandes. Texto normal de 17px, nunca menos
  de 14px.
- Bloques grandes con radio 28–36px y botones con 14–18px. Sin sombras,
  degradados ni bordes decorativos.
- Un solo botón principal por pantalla.

MENÚ (public/espacio.js)
- Barra lateral angosta con icono y nombre: Mi día, Mi ruta, Aprender,
  Practicar, Proyectos, Repasar, Profesor, Mundos, Apuntes y Estadísticas.
- "Mundos" es una pantalla nueva con bloques grandes: Aventura, Empresa virtual,
  Arquitectura, Ingeniería de Software, Las 7 habilidades, Pagos y Google,
  Inglés, Inglés para niños y Entrevistas.
- Recursos va dentro de Aprender y Ajustes en el menú de la cuenta.
- No cambies ni borres ninguna ruta: los enlaces actuales deben seguir abriendo.
- En el celular conserva la barra de abajo con 4 accesos y Menú.

PANTALLAS
1. Mi día: bloque naranja "Enciende tu racha" con la llama, que crece al
   completar pasos. Usa los pasos reales de pasosDeHoy(), no inventes tareas.
   Conserva el modo examen, el diario, "Otras cosas" y la opción de ocultar
   la experiencia y los juegos.
2. Inglés: bloque violeta con la lección que sigue, el botón Continuar y un
   ejercicio rápido para tocar (She ___ a developer: am / is / are) al que la
   llama reacciona. Debajo, los niveles como escalera que crece de A1 a C1,
   con el avance real. Cada nivel debe seguir mostrando su lista de lecciones.
   Mantén los enlaces a las pruebas de B2 y C1, y Videos y juegos.
   "Pagos y Google" comparte los estilos de este camino: no lo rompas.
3. Aventura e Inglés para niños: el mismo estilo a todo color. Niños conserva
   su navegación propia.
4. Retos, editor, lecciones largas, lecturas y Arquitectura: tranquilas. Solo
   reciben la letra, los botones y los colores base; nada de bloques de color
   grandes junto al código.

REGLAS TÉCNICAS
- HTML, CSS y JavaScript puros, sin npm ni frameworks.
- Respeta la CSP de src/servidor/server.js: sin scripts en línea ni recursos de
  otros sitios, salvo Google Fonts.
- No toques contenido, retos, servidor, cuentas ni progreso guardado.
- Conserva los id, data-* y aria-* que usan el código y las pruebas.
- Todo debe seguir funcionando en español e inglés y en la versión de iPhone.
- Contraste mínimo 4.5:1, foco visible, botones de al menos 44px, y respeta
  prefers-reduced-motion y la clase .menos-movimiento.
- Nada de emojis como iconos: usa los SVG que ya existen.

FORMA DE TRABAJO
Ve por etapas y para al final de cada una para que yo la revise:
  1) colores y letra  2) menú y Mundos  3) Mi día  4) Inglés
  5) Aventura y Niños  6) repaso del resto
En cada etapa: ejecuta npm test, abre la app y revisa a 1280px y 390px, en claro
y en oscuro, y haz un commit pequeño. Si una prueba falla por un cambio de
diseño intencional, explícamelo antes de modificarla. No uses --no-verify, no
hagas push y no mezcles la rama.
Al terminar cada etapa dime qué cambió, qué probaste y qué quedó pendiente.

L2 El usuario aprueba el plan: "dale".

L3 Decisiones del plan: el amarillo del botón vive en `--boton`; `--amarillo` queda como acento legible (ocre #7A4B00 en claro). En el móvil, Mundos ocupa el sitio de Inglés. Con la experiencia oculta, el bloque de Mi día dice "Lo de hoy" y Aventura no sale en Mundos.

L4 Etapa 1. `--racha` es texto (en claro #A83600, porque #FF5A1F no se lee) y `--racha-fondo` es el naranja pedido. Pendiente para su etapa: dos botones principales en Inglés, Profesor y las lecciones con recorrido; Aventura y Niños conservan sus colores antiguos hasta la etapa 5.

L5 El usuario, tras la etapa 1: "sigue y acaba las etapas  pero ahablame de este archivo" (Manual básico para aprender inglés). Autoriza hacer las etapas 2 a 6 seguidas, sin parar en cada una.

L6 Etapa 2. `destinations` conserva todas las secciones (las usan las pruebas, el buscador y Mundos); `railIds` elige las diez del menú.

- 2026-12-31 (usuario, literal): "sigue y acaba las etapas" → T4, T5 y T6 terminadas seguidas, sin parar entre etapas.
- T4 36f88f1, T5 04338a9, T6 b982c03. Suite 590/590. Revisadas a 1280 y 390 px en claro y oscuro (desborde, contraste, tamaño de texto y botones).
- Error anterior al rediseño, corregido en T6: en el móvil los niveles de «Mueve la llama» no cargaban (movil.js buscaba `.editor`). Comprobado en una copia de 1d06b6a.
- 2026-12-31 (usuario, literal): "adem,as de eso quiero que me hagas como un seguimiento visual de cuanto me hace falta en cada cosa cuanto para ser ya un c1 un programador y asi" → `public/avance.js`, arriba de Estadísticas. Supuesto: «programador junior» = programar, diseño, terminal y Git, SQL, web y APIs, y proyectos.
- Revisión de seguridad de 18 puntos pedida por el usuario: solo tabla; las correcciones esperan su aprobación.
