# Forja personal learning workspace
feature/estudio-guiado | feature-branch-chain | node --test, npm test, browser checks
Forecast 3500+ authored lines. Baseline b9216ed with preexisting local header and content edits.
## Specs
S4 4. Introduciría una inteligencia artificial que actúe como profesor de verdad
Esta sería una de las grandes funcionalidades diferenciadoras de Forja.

Tendría un profesor que conociera mi evolución.
- Qué conceptos domino.
- Qué errores repito.
- Cuánto tiempo necesito para resolver problemas.
- Qué ejercicios resuelvo sin ayuda.
- Qué conceptos he olvidado.
- Qué proyectos he desarrollado.
- Qué tipo de explicación me resulta útil.
- Cuándo estoy preparado para avanzar.
El profesor tendría diferentes modos
Modo	Funcionamiento
Profesor	Explica conceptos paso a paso.
Sócrates	Me hace preguntas para que descubra la respuesta.
Compañero	Programa conmigo y discutimos decisiones.
Examinador	Evalúa sin proporcionar ayuda.
Revisor	Analiza mi código y propone mejoras.
Entrevistador	Simula una entrevista profesional.
Cliente	Solicita funcionalidades y cambios.
Mentor	Organiza mi aprendizaje semanal.
Algo fundamental que haría con la IA
Evitaría que entregue automáticamente la solución completa.

Por ejemplo, si escribo:
numero = input("Introduce un número: ")
print(numero + 5)
El profesor podría responder progresivamente.

Pista 1
¿Sabes qué tipo de dato devuelve input()?

Pista 2
Prueba a ejecutar print(type(numero)).

Pista 3
¿Cómo podrías convertir un texto en un número entero?

Pista 4

Mostraría un ejemplo diferente utilizando int().

Finalmente, si sigo bloqueado, mostraría la solución explicada y después me obligaría a resolver un ejercicio equivalente sin ayuda.

Esto es especialmente importante ahora que podemos generar programas enteros utilizando inteligencia artificial.

Puedes construir muchas cosas con IA y seguir teniendo dificultades para comprender cómo funcionan.
S5 5. Crearía un sistema de memoria y aprendizaje adaptativo
Esta sería otra de mis prioridades.

Implementaría repetición espaciada y recuperación activa de conocimientos.

Por ejemplo, si hoy aprendo bucles, Forja podría programar repasos inicialmente así.
Momento	Actividad
Hoy	Aprender y practicar
Mañana	Recordar sin consultar
En 3 días	Resolver otro problema
En 7 días	Aplicarlo a un proyecto
En 14 días	Encontrar errores
En 30 días	Evaluación sin ayuda
En 60 días	Problema combinado
Los intervalos se adaptarían según mis resultados.

Si fallo, volvería a practicar antes. Si demuestro dominio, el siguiente repaso se alejaría.
Crearía un mapa de conocimientos
PYTHON

Variables          ██████████  100%
Condicionales      █████████░   90%
Bucles             ███████░░░   70%
Listas             ██████░░░░   60%
Diccionarios       ████░░░░░░   40%
Funciones          ███░░░░░░░   30%
Clases             ░░░░░░░░░░    0%
Estos porcentajes serían estimaciones basadas en pruebas, con una explicación de cómo se calculan.

También distinguiría entre diferentes capacidades.
- Lo he visto.
- Lo entiendo.
- Puedo reconocerlo.
- Puedo escribirlo.
- Puedo utilizarlo sin ayuda.
- Puedo aplicarlo en otro contexto.
- Puedo explicárselo a otra persona.
Completar una clase marcaría que la he leído. El dominio habría que demostrarlo.
S6 6. Añadiría un simulador visual de ejecución de código
Si estuviera aprendiendo desde cero, esta sería posiblemente mi herramienta favorita.

Escribiría lo siguiente.
total = 0

for numero in [2, 4, 6]:
    total = total + numero

print(total)
Y podría ejecutarlo línea por línea.
Paso	numero	total
Inicial	—	0
Primera vuelta	2	2
Segunda vuelta	4	6
Tendría controles para:
- ▶️ Ejecutar.
- ⏸️ Pausar.
- ⏭️ Avanzar una línea.
- ⏮️ Retroceder.
- 🔄 Reiniciar.
- 🐢 Cambiar la velocidad.
Visualizaría también:
- Variables y valores.
- Listas.
- Diccionarios.
- Referencias a objetos.
- Llamadas a funciones.
- Pila de ejecución.
- Recursividad.
- Consultas SQL y sus resultados.
- Peticiones entre cliente y servidor.
Muchos conceptos de programación son difíciles porque los procesos que ocurren dentro del ordenador resultan invisibles para el estudiante.

Forja podría hacerlos visibles.
S7 7. Convertiría los proyectos en el centro del aprendizaje
Yo aprendería construyendo cosas que realmente me interesen.

Al iniciar Forja preguntaría qué quiero llegar a crear.
- 🎮 Videojuegos.
- 🤖 Inteligencia artificial.
- 🌐 Aplicaciones web.
- 📱 Aplicaciones móviles.
- 🖥️ Aplicaciones de escritorio.
- 📊 Análisis de datos.
- ⚙️ Automatizaciones.
- 💼 Conseguir mi primer empleo.
Después personalizaría los ejercicios.
Si elijo videojuegos
Concepto	Ejercicio
Variables	Vida y monedas del jugador
Condicionales	Comprobar si el personaje sigue vivo
Bucles	Sistema de combate por turnos
Listas	Inventario
Diccionarios	Características de las armas
Funciones	Sistema de daño
Clases	Jugadores y enemigos
Archivos	Guardar partida
SQL	Clasificación de jugadores
APIs	Estadísticas compartidas
Al terminar tendría un pequeño RPG funcional.
Si elijo inteligencia artificial
Concepto	Proyecto
Python	Asistente básico por terminal
Archivos	Lector de documentos
SQL	Memoria de conversaciones
APIs	Chat con un modelo
Vectores	Buscador semántico
RAG	Asistente sobre mis documentos
Evaluación	Comparador de respuestas
Interfaz	Aplicación de escritorio
Así tendría una razón para aprender cada concepto.
S8 8. Crearía una empresa virtual dentro de Forja
Esta es una de las ideas que más me entusiasma.

Una sección llamada, por ejemplo, Forja Studio.

El alumno entra como desarrollador en prácticas en una empresa ficticia.

Tiene compañeros simulados, un responsable técnico, clientes, reuniones y proyectos.
Primer día de trabajo
Bienvenido, Carlos. Tenemos una cafetería que necesita una aplicación para gestionar sus pedidos. Tu primera tarea es crear un programa que calcule el precio total de una compra.

Segundo encargo
El cliente quiere aplicar descuentos a los clientes habituales.

Tercer encargo
Los pedidos desaparecen cuando cerramos la aplicación. Necesitamos guardarlos.

Cuarto encargo
Hay un error cuando el cliente introduce cantidades negativas.

Quinto encargo
Otro desarrollador ha cambiado parte del programa. Revisa sus cambios antes de integrarlos.

Sexto encargo
La aplicación empieza a funcionar lentamente cuando tenemos miles de pedidos. Investiga qué ocurre.

Con esto aprenderías progresivamente:
- A interpretar requisitos.
- A preguntar cuando falta información.
- A leer código ajeno.
- A trabajar con Git.
- A investigar errores.
- A escribir pruebas.
- A documentar.
- A justificar decisiones.
- A mantener proyectos existentes.
Incluiría un tablero Kanban con tareas, incidencias, prioridades y revisiones.

Esto podría convertirse en uno de los mayores atractivos de Forja.
S9 9. Potenciaría muchísimo la sección de arquitectura
La parte del segundo 40 del vídeo, donde aparecen pedidos, pagos y servicios, es de las que más me ha gustado.

Aprovecharía esa base para hacer un simulador interactivo de sistemas.
           Usuario
              │
              ▼
          Frontend
              │
              ▼
             API
           /     \
          ▼       ▼
      Pedidos    Pagos
          │       │
          ▼       ▼
         BD      BD
Quiero poder pulsar un botón y comprar un café virtual.

Después ver cómo viaja la petición por todos los componentes.

También introduciría situaciones de fallo.
- La base de datos deja de responder.
- El servicio de pagos tarda demasiado.
- El usuario pulsa dos veces el botón de compra.
- Hay miles de usuarios simultáneos.
- Se pierde la conexión.
- Un servicio devuelve información incorrecta.
- La caché contiene información antigua.
El alumno tendría que decidir cómo actuar y observar las consecuencias.

Enseñaría progresivamente:
1. Cliente y servidor.
2. HTTP.
3. APIs.
4. Bases de datos.
5. Arquitectura monolítica.
6. Caché.
7. Colas de mensajes.
8. Balanceo de carga.
9. Microservicios.
10. Sistemas distribuidos.
Incluso permitiría montar arquitecturas arrastrando componentes y observar cómo se comportan bajo distintos escenarios simulados.
S10 10. Mejoraría la gamificación
Actualmente tienes experiencia, niveles, estrellas y aventuras. Mantendría esa filosofía.

Añadiría un árbol de habilidades inspirado en los RPG.
                    PROGRAMACIÓN
                         │
                  Pensamiento lógico
                         │
                       Python
                    /    │    \
                   /     │     \
               Datos   Backend  Juegos
                 │       │       │
                SQL     APIs    POO
                 │       │       │
                 IA    Docker   Motor 2D
                  \      │      /
                   \     │     /
                    Arquitectura
Con misiones especiales.
🏆 Logros
- Resolver mi primer problema sin pistas.
- Encontrar diez errores.
- Crear mi primera aplicación.
- Escribir mis primeras pruebas.
- Leer y comprender código ajeno.
- Resolver un problema de tres maneras.
- Mantener un proyecto durante un mes.
- Explicar un concepto en inglés.
- Superar una entrevista técnica simulada.
👹 Jefes finales
Al terminar cada módulo habría un desafío especial.

Por ejemplo, al terminar Python básico:
Construye un cajero automático que permita consultar saldo, ingresar dinero, retirar dinero y consultar movimientos.

Sin ejercicios guiados y con requisitos concretos.
Cambiaría también el bloqueo de contenido
En el segundo 10 aparece la parte Senior cerrada hasta superar los 184 retos anteriores.

Yo permitiría:
- Explorar cualquier contenido.
- Realizar una prueba de nivel.
- Saltar conceptos que ya domino.
- Desbloquear módulos mediante demostraciones prácticas.
- Recibir recomendaciones sobre conocimientos previos.
Y evitaría equiparar automáticamente completar un curso con alcanzar el nivel profesional de un desarrollador senior. Esa experiencia también requiere enfrentarse durante tiempo a sistemas reales, decisiones y responsabilidades.
S11 11. Qué cambiaría visualmente
El diseño oscuro me gusta. Tiene personalidad y los colores permiten identificar las diferentes áreas.

Sin embargo, veo demasiadas opciones simultáneamente y bastante texto pequeño.
Simplificaría la navegación
Actualmente aparecen Inicio, Aprender, Aventura, Inglés, Guía, Arquitectura, Trabajo, Niños y Notas.

Yo utilizaría una barra lateral.
🔥 FORJA

🏠  Mi día
🗺️  Mi ruta
📚  Aprender
💻  Practicar
🛠️  Proyectos
🧠  Repasar

───────────────

🎮  Aventura
🏢  Empresa virtual
🏗️  Arquitectura
🇬🇧  Inglés
💼  Entrevistas

───────────────

📝  Apuntes
📊  Estadísticas
⚙️  Ajustes
Otros cambios
- Más espacio entre elementos.
- Aumentar el tamaño de los textos secundarios.
- Mejorar el contraste de algunos grises.
- Reducir el número de tarjetas visibles simultáneamente.
- Unificar los iconos.
- Mantener un botón principal destacado por pantalla.
- Añadir búsqueda global.
- Incorporar un modo concentración a pantalla completa.
- Permitir ocultar la experiencia y los elementos de juego.
- Añadir atajos de teclado.
- Recuperar exactamente el punto donde dejé una actividad.
Separaría el modo infantil
La sección de niños que aparece alrededor del segundo 50 tiene sentido como producto educativo.

Le daría su propio entorno, navegación y estilo visual, seleccionable desde el perfil.

Así podrías tener dos experiencias bien diferenciadas.
- Forja para aprendizaje técnico y profesional.
- Forja Kids para aprendizaje infantil mediante juegos.
S12 12. Cómo aprendería inglés mientras programo
Integraría el inglés dentro de las clases de programación.

Por ejemplo, al estudiar funciones aprendería también:
Inglés	Español
Function	Función
Return value	Valor de retorno
Argument	Argumento
Parameter	Parámetro
Statement	Sentencia
Undefined	No definido
Expected	Se esperaba
Unexpected	Inesperado
Cada error real de Python sería una oportunidad para aprender inglés.
NameError: name 'edad' is not defined
El profesor explicaría el mensaje, su pronunciación, su significado y cómo interpretarlo.

Añadiría también:
- Lectura de documentación técnica original.
- Conversaciones con compañeros virtuales.
- Explicación oral de mi propio código.
- Escritura de mensajes de commit.
- Entrevistas en inglés.
- Simulaciones de reuniones de trabajo.
- Comprensión de incidencias escritas en inglés.
La sección de entrevistas en inglés que muestras en el segundo 44 ya va en una dirección muy buena.
S13 13. Añadiría un laboratorio de errores
Gran parte del trabajo cotidiano de un programador consiste en entender por qué algo falla.

Crearía una sección específica para entrenar esa capacidad.
Ejercicios de depuración
- Código que no ejecuta.
- Código que ejecuta pero devuelve resultados incorrectos.
- Programas que fallan únicamente con determinados datos.
- Consultas SQL incorrectas.
- Aplicaciones que consumen demasiada memoria.
- Interfaces que no actualizan su estado.
- Pruebas que están fallando.
- Errores introducidos por cambios recientes.
El estudiante tendría herramientas como:
- Consola.
- Depurador.
- Puntos de interrupción.
- Inspección de variables.
- Registros de ejecución.
- Pruebas automatizadas.
- Comparación de versiones.
Y tendría que responder cuatro preguntas.
1. ¿Qué está ocurriendo?
2. ¿Por qué ocurre?
3. ¿Cómo lo soluciono?
4. ¿Cómo evito que vuelva a suceder?
Ya tienes un modo de depuración en Trabajo. Lo extendería hasta convertirlo en una práctica habitual desde los primeros módulos.
S14 14. Crearía un historial personal de errores
Una especie de memoria individual del estudiante.
Error recurrente	Veces	Estado
Confundir = y ==	8	Practicar
Olvidar return	5	Mejorando
Confundir índices	4	Practicar
Olvidar convertir tipos	3	Mejorando
Errores de indentación	12	Dominado
Cada semana recibiría un informe personalizado.
Carlos, esta semana has mejorado en funciones y listas. Sigues teniendo dificultades para dividir problemas grandes en funciones pequeñas. La próxima semana vamos a trabajar especialmente esa capacidad.

El sistema generaría ejercicios específicos a partir de mis errores anteriores.

Eso tendría muchísimo valor para mí.
S15 15. Qué estudiaría yo y en qué orden
Si empezara hoy desde cero y mi objetivo fuera ser capaz de desarrollar aplicaciones completas, seguiría esta ruta.

Los tiempos son orientativos y avanzaría según lo que sea capaz de demostrar.
Etapa	Duración orientativa	Contenido
1	2 semanas	Lógica y pensamiento computacional
2	4 semanas	Python fundamental
3	3 semanas	Funciones, estructuras y archivos
4	2 semanas	Git, GitHub y terminal
5	3 semanas	Programación orientada a objetos
6	3 semanas	SQL y bases de datos
7	4 semanas	Backend, HTTP y APIs
8	4 semanas	HTML, CSS y JavaScript
9	4 semanas	TypeScript y React
10	3 semanas	Testing, Docker y despliegue
11	4 semanas	Arquitectura y rendimiento
12	Continua	Proyectos, especialización y entrevistas
Iría utilizando Git y haciendo pruebas sencillas desde las primeras semanas, aunque después tuvieran módulos dedicados.

Durante todo el recorrido practicaría inglés técnico.

Evitaría aprender Python, Java, JavaScript y C++ simultáneamente al principio.

Primero aprendería a resolver problemas utilizando un lenguaje. Después ampliaría conocimientos.
S16 16. Mi rutina diaria si utilizara Forja
Si tuviera dos horas disponibles al día, las distribuiría así.
Tiempo	Actividad
10 min	Recordar conceptos anteriores sin mirar apuntes
20 min	Aprender algo nuevo
30 min	Programar sin ayuda
15 min	Depurar código
30 min	Construir un proyecto personal
10 min	Inglés técnico
5 min	Explicar y registrar lo aprendido
Mi semana
Día	Objetivo
Lunes	Conceptos nuevos
Martes	Ejercicios y aplicación
Miércoles	Conceptos nuevos y depuración
Jueves	Proyecto personal
Viernes	Problemas combinados
Sábado	Examen práctico y proyecto
Domingo	Descanso o repaso ligero
Cada domingo me haría estas preguntas.
- ¿Qué puedo construir ahora que antes no podía?
- ¿Qué puedo hacer sin consultar la solución?
- ¿Qué sigo sin entender?
- ¿Qué errores repito?
- ¿Podría explicarle lo aprendido a otra persona?
S17 17. Cómo utilizaría la inteligencia artificial para aprender yo
Personalmente establecería tres modalidades de trabajo.
🟢 Modo libre
Puedo utilizar IA, documentación, ejemplos y cualquier herramienta para construir algo.
🟡 Modo entrenamiento
La IA puede explicarme conceptos, hacerme preguntas y darme pistas, pero mantengo la responsabilidad de escribir el código.
🔴 Modo examen
Sin IA, sin soluciones y con las condiciones de consulta establecidas para la prueba.

Alternaría los tres.

Además, cada vez que la IA me generase código importante intentaría:
1. Leerlo completamente.
2. Explicar qué hace cada parte.
3. Modificar su comportamiento.
4. Introducir un error deliberadamente y repararlo.
5. Reconstruir la parte principal sin mirar.
6. Aplicar lo aprendido a otro problema.
Esto te ayudaría a aprovechar la velocidad de la IA mientras desarrollas autonomía.
S18 18. Funcionalidades que añadiría a largo plazo
Funcionalidad	Prioridad
Profesor personal adaptativo	🔴 Muy alta
Plan diario automático	🔴 Muy alta
Evaluación inicial de nivel	🔴 Muy alta
Repetición espaciada	🔴 Muy alta
Programación desde cero	🔴 Muy alta
Proyectos progresivos	🔴 Muy alta
Historial inteligente de errores	🔴 Muy alta
Visualizador de ejecución	🔴 Muy alta
Laboratorio de depuración	🟠 Alta
Empresa virtual	🟠 Alta
Arquitectura interactiva	🟠 Alta
Árbol de habilidades	🟠 Alta
Revisión automática de código	🟠 Alta
Conversaciones técnicas por voz	🟠 Alta
Integración con un editor como VS Code	🟠 Alta
Importación de proyectos propios	🟠 Alta
Portafolio de proyectos	🟠 Alta
Generación de ejercicios personalizados	🟠 Alta
Modo concentración	🟡 Media
Personalización visual	🟡 Media
Avatares y recompensas	🟡 Media
Clasificaciones entre usuarios	🟢 Baja
Algunas de estas funcionalidades podrían existir ya parcialmente. El recorrido del vídeo no permite comprobar su funcionamiento completo.
## Tasks
T1 S6 S13 delegated parallel execution and debugging verified 6/6 scoped tests
T2 S7 S8 S18 delegated parallel projects, Studio, portfolio and editor verified 6/6 scoped tests, local prototypes
T3 S4 S5 S14 S17 S18 delegated parallel learning engine and tutor verified 6/6 scoped tests, optional on-device model
T4 S11 S18 inline shell, routing, search and Kids verified in Chrome at 1280, 820, 390 and 320 px
T5 S9 delegated parallel systems simulation verified, scoped tests and browser purchase
T6 S10 S15 S16 S18 delegated parallel skills, assessment and daily routine verified, scoped tests and page load
T7 S12 S18 delegated parallel technical English verified, scoped tests and page load, microphone not tested
T8 S4 S5 S10 S11 S12 S14 S17 S18 inline event integration, exploration and verification done, uncommitted
## Log
L1 4. Introduciría una inteligencia artificial que actúe como profesor de verdad
Esta sería una de las grandes funcionalidades diferenciadoras de Forja.

Tendría un profesor que conociera mi evolución.
- Qué conceptos domino.
- Qué errores repito.
- Cuánto tiempo necesito para resolver problemas.
- Qué ejercicios resuelvo sin ayuda.
- Qué conceptos he olvidado.
- Qué proyectos he desarrollado.
- Qué tipo de explicación me resulta útil.
- Cuándo estoy preparado para avanzar.
El profesor tendría diferentes modos
Modo	Funcionamiento
Profesor	Explica conceptos paso a paso.
Sócrates	Me hace preguntas para que descubra la respuesta.
Compañero	Programa conmigo y discutimos decisiones.
Examinador	Evalúa sin proporcionar ayuda.
Revisor	Analiza mi código y propone mejoras.
Entrevistador	Simula una entrevista profesional.
Cliente	Solicita funcionalidades y cambios.
Mentor	Organiza mi aprendizaje semanal.
Algo fundamental que haría con la IA
Evitaría que entregue automáticamente la solución completa.

Por ejemplo, si escribo:
numero = input("Introduce un número: ")
print(numero + 5)
El profesor podría responder progresivamente.

Pista 1
¿Sabes qué tipo de dato devuelve input()?

Pista 2
Prueba a ejecutar print(type(numero)).

Pista 3
¿Cómo podrías convertir un texto en un número entero?

Pista 4

Mostraría un ejemplo diferente utilizando int().

Finalmente, si sigo bloqueado, mostraría la solución explicada y después me obligaría a resolver un ejercicio equivalente sin ayuda.

Esto es especialmente importante ahora que podemos generar programas enteros utilizando inteligencia artificial.

Puedes construir muchas cosas con IA y seguir teniendo dificultades para comprender cómo funcionan.
5. Crearía un sistema de memoria y aprendizaje adaptativo
Esta sería otra de mis prioridades.

Implementaría repetición espaciada y recuperación activa de conocimientos.

Por ejemplo, si hoy aprendo bucles, Forja podría programar repasos inicialmente así.
Momento	Actividad
Hoy	Aprender y practicar
Mañana	Recordar sin consultar
En 3 días	Resolver otro problema
En 7 días	Aplicarlo a un proyecto
En 14 días	Encontrar errores
En 30 días	Evaluación sin ayuda
En 60 días	Problema combinado
Los intervalos se adaptarían según mis resultados.

Si fallo, volvería a practicar antes. Si demuestro dominio, el siguiente repaso se alejaría.
Crearía un mapa de conocimientos
PYTHON

Variables          ██████████  100%
Condicionales      █████████░   90%
Bucles             ███████░░░   70%
Listas             ██████░░░░   60%
Diccionarios       ████░░░░░░   40%
Funciones          ███░░░░░░░   30%
Clases             ░░░░░░░░░░    0%
Estos porcentajes serían estimaciones basadas en pruebas, con una explicación de cómo se calculan.

También distinguiría entre diferentes capacidades.
- Lo he visto.
- Lo entiendo.
- Puedo reconocerlo.
- Puedo escribirlo.
- Puedo utilizarlo sin ayuda.
- Puedo aplicarlo en otro contexto.
- Puedo explicárselo a otra persona.
Completar una clase marcaría que la he leído. El dominio habría que demostrarlo.
6. Añadiría un simulador visual de ejecución de código
Si estuviera aprendiendo desde cero, esta sería posiblemente mi herramienta favorita.

Escribiría lo siguiente.
total = 0

for numero in [2, 4, 6]:
    total = total + numero

print(total)
Y podría ejecutarlo línea por línea.
Paso	numero	total
Inicial	—	0
Primera vuelta	2	2
Segunda vuelta	4	6
Tendría controles para:
- ▶️ Ejecutar.
- ⏸️ Pausar.
- ⏭️ Avanzar una línea.
- ⏮️ Retroceder.
- 🔄 Reiniciar.
- 🐢 Cambiar la velocidad.
Visualizaría también:
- Variables y valores.
- Listas.
- Diccionarios.
- Referencias a objetos.
- Llamadas a funciones.
- Pila de ejecución.
- Recursividad.
- Consultas SQL y sus resultados.
- Peticiones entre cliente y servidor.
Muchos conceptos de programación son difíciles porque los procesos que ocurren dentro del ordenador resultan invisibles para el estudiante.

Forja podría hacerlos visibles.
7. Convertiría los proyectos en el centro del aprendizaje
Yo aprendería construyendo cosas que realmente me interesen.

Al iniciar Forja preguntaría qué quiero llegar a crear.
- 🎮 Videojuegos.
- 🤖 Inteligencia artificial.
- 🌐 Aplicaciones web.
- 📱 Aplicaciones móviles.
- 🖥️ Aplicaciones de escritorio.
- 📊 Análisis de datos.
- ⚙️ Automatizaciones.
- 💼 Conseguir mi primer empleo.
Después personalizaría los ejercicios.
Si elijo videojuegos
Concepto	Ejercicio
Variables	Vida y monedas del jugador
Condicionales	Comprobar si el personaje sigue vivo
Bucles	Sistema de combate por turnos
Listas	Inventario
Diccionarios	Características de las armas
Funciones	Sistema de daño
Clases	Jugadores y enemigos
Archivos	Guardar partida
SQL	Clasificación de jugadores
APIs	Estadísticas compartidas
Al terminar tendría un pequeño RPG funcional.
Si elijo inteligencia artificial
Concepto	Proyecto
Python	Asistente básico por terminal
Archivos	Lector de documentos
SQL	Memoria de conversaciones
APIs	Chat con un modelo
Vectores	Buscador semántico
RAG	Asistente sobre mis documentos
Evaluación	Comparador de respuestas
Interfaz	Aplicación de escritorio
Así tendría una razón para aprender cada concepto.
8. Crearía una empresa virtual dentro de Forja
Esta es una de las ideas que más me entusiasma.

Una sección llamada, por ejemplo, Forja Studio.

El alumno entra como desarrollador en prácticas en una empresa ficticia.

Tiene compañeros simulados, un responsable técnico, clientes, reuniones y proyectos.
Primer día de trabajo
Bienvenido, Carlos. Tenemos una cafetería que necesita una aplicación para gestionar sus pedidos. Tu primera tarea es crear un programa que calcule el precio total de una compra.

Segundo encargo
El cliente quiere aplicar descuentos a los clientes habituales.

Tercer encargo
Los pedidos desaparecen cuando cerramos la aplicación. Necesitamos guardarlos.

Cuarto encargo
Hay un error cuando el cliente introduce cantidades negativas.

Quinto encargo
Otro desarrollador ha cambiado parte del programa. Revisa sus cambios antes de integrarlos.

Sexto encargo
La aplicación empieza a funcionar lentamente cuando tenemos miles de pedidos. Investiga qué ocurre.

Con esto aprenderías progresivamente:
- A interpretar requisitos.
- A preguntar cuando falta información.
- A leer código ajeno.
- A trabajar con Git.
- A investigar errores.
- A escribir pruebas.
- A documentar.
- A justificar decisiones.
- A mantener proyectos existentes.
Incluiría un tablero Kanban con tareas, incidencias, prioridades y revisiones.

Esto podría convertirse en uno de los mayores atractivos de Forja.
9. Potenciaría muchísimo la sección de arquitectura
La parte del segundo 40 del vídeo, donde aparecen pedidos, pagos y servicios, es de las que más me ha gustado.

Aprovecharía esa base para hacer un simulador interactivo de sistemas.
           Usuario
              │
              ▼
          Frontend
              │
              ▼
             API
           /     \
          ▼       ▼
      Pedidos    Pagos
          │       │
          ▼       ▼
         BD      BD
Quiero poder pulsar un botón y comprar un café virtual.

Después ver cómo viaja la petición por todos los componentes.

También introduciría situaciones de fallo.
- La base de datos deja de responder.
- El servicio de pagos tarda demasiado.
- El usuario pulsa dos veces el botón de compra.
- Hay miles de usuarios simultáneos.
- Se pierde la conexión.
- Un servicio devuelve información incorrecta.
- La caché contiene información antigua.
El alumno tendría que decidir cómo actuar y observar las consecuencias.

Enseñaría progresivamente:
1. Cliente y servidor.
2. HTTP.
3. APIs.
4. Bases de datos.
5. Arquitectura monolítica.
6. Caché.
7. Colas de mensajes.
8. Balanceo de carga.
9. Microservicios.
10. Sistemas distribuidos.
Incluso permitiría montar arquitecturas arrastrando componentes y observar cómo se comportan bajo distintos escenarios simulados.
10. Mejoraría la gamificación
Actualmente tienes experiencia, niveles, estrellas y aventuras. Mantendría esa filosofía.

Añadiría un árbol de habilidades inspirado en los RPG.
                    PROGRAMACIÓN
                         │
                  Pensamiento lógico
                         │
                       Python
                    /    │    \
                   /     │     \
               Datos   Backend  Juegos
                 │       │       │
                SQL     APIs    POO
                 │       │       │
                 IA    Docker   Motor 2D
                  \      │      /
                   \     │     /
                    Arquitectura
Con misiones especiales.
🏆 Logros
- Resolver mi primer problema sin pistas.
- Encontrar diez errores.
- Crear mi primera aplicación.
- Escribir mis primeras pruebas.
- Leer y comprender código ajeno.
- Resolver un problema de tres maneras.
- Mantener un proyecto durante un mes.
- Explicar un concepto en inglés.
- Superar una entrevista técnica simulada.
👹 Jefes finales
Al terminar cada módulo habría un desafío especial.

Por ejemplo, al terminar Python básico:
Construye un cajero automático que permita consultar saldo, ingresar dinero, retirar dinero y consultar movimientos.

Sin ejercicios guiados y con requisitos concretos.
Cambiaría también el bloqueo de contenido
En el segundo 10 aparece la parte Senior cerrada hasta superar los 184 retos anteriores.

Yo permitiría:
- Explorar cualquier contenido.
- Realizar una prueba de nivel.
- Saltar conceptos que ya domino.
- Desbloquear módulos mediante demostraciones prácticas.
- Recibir recomendaciones sobre conocimientos previos.
Y evitaría equiparar automáticamente completar un curso con alcanzar el nivel profesional de un desarrollador senior. Esa experiencia también requiere enfrentarse durante tiempo a sistemas reales, decisiones y responsabilidades.
11. Qué cambiaría visualmente
El diseño oscuro me gusta. Tiene personalidad y los colores permiten identificar las diferentes áreas.

Sin embargo, veo demasiadas opciones simultáneamente y bastante texto pequeño.
Simplificaría la navegación
Actualmente aparecen Inicio, Aprender, Aventura, Inglés, Guía, Arquitectura, Trabajo, Niños y Notas.

Yo utilizaría una barra lateral.
🔥 FORJA

🏠  Mi día
🗺️  Mi ruta
📚  Aprender
💻  Practicar
🛠️  Proyectos
🧠  Repasar

───────────────

🎮  Aventura
🏢  Empresa virtual
🏗️  Arquitectura
🇬🇧  Inglés
💼  Entrevistas

───────────────

📝  Apuntes
📊  Estadísticas
⚙️  Ajustes
Otros cambios
- Más espacio entre elementos.
- Aumentar el tamaño de los textos secundarios.
- Mejorar el contraste de algunos grises.
- Reducir el número de tarjetas visibles simultáneamente.
- Unificar los iconos.
- Mantener un botón principal destacado por pantalla.
- Añadir búsqueda global.
- Incorporar un modo concentración a pantalla completa.
- Permitir ocultar la experiencia y los elementos de juego.
- Añadir atajos de teclado.
- Recuperar exactamente el punto donde dejé una actividad.
Separaría el modo infantil
La sección de niños que aparece alrededor del segundo 50 tiene sentido como producto educativo.

Le daría su propio entorno, navegación y estilo visual, seleccionable desde el perfil.

Así podrías tener dos experiencias bien diferenciadas.
- Forja para aprendizaje técnico y profesional.
- Forja Kids para aprendizaje infantil mediante juegos.
12. Cómo aprendería inglés mientras programo
Integraría el inglés dentro de las clases de programación.

Por ejemplo, al estudiar funciones aprendería también:
Inglés	Español
Function	Función
Return value	Valor de retorno
Argument	Argumento
Parameter	Parámetro
Statement	Sentencia
Undefined	No definido
Expected	Se esperaba
Unexpected	Inesperado
Cada error real de Python sería una oportunidad para aprender inglés.
NameError: name 'edad' is not defined
El profesor explicaría el mensaje, su pronunciación, su significado y cómo interpretarlo.

Añadiría también:
- Lectura de documentación técnica original.
- Conversaciones con compañeros virtuales.
- Explicación oral de mi propio código.
- Escritura de mensajes de commit.
- Entrevistas en inglés.
- Simulaciones de reuniones de trabajo.
- Comprensión de incidencias escritas en inglés.
La sección de entrevistas en inglés que muestras en el segundo 44 ya va en una dirección muy buena.
13. Añadiría un laboratorio de errores
Gran parte del trabajo cotidiano de un programador consiste en entender por qué algo falla.

Crearía una sección específica para entrenar esa capacidad.
Ejercicios de depuración
- Código que no ejecuta.
- Código que ejecuta pero devuelve resultados incorrectos.
- Programas que fallan únicamente con determinados datos.
- Consultas SQL incorrectas.
- Aplicaciones que consumen demasiada memoria.
- Interfaces que no actualizan su estado.
- Pruebas que están fallando.
- Errores introducidos por cambios recientes.
El estudiante tendría herramientas como:
- Consola.
- Depurador.
- Puntos de interrupción.
- Inspección de variables.
- Registros de ejecución.
- Pruebas automatizadas.
- Comparación de versiones.
Y tendría que responder cuatro preguntas.
1. ¿Qué está ocurriendo?
2. ¿Por qué ocurre?
3. ¿Cómo lo soluciono?
4. ¿Cómo evito que vuelva a suceder?
Ya tienes un modo de depuración en Trabajo. Lo extendería hasta convertirlo en una práctica habitual desde los primeros módulos.
14. Crearía un historial personal de errores
Una especie de memoria individual del estudiante.
Error recurrente	Veces	Estado
Confundir = y ==	8	Practicar
Olvidar return	5	Mejorando
Confundir índices	4	Practicar
Olvidar convertir tipos	3	Mejorando
Errores de indentación	12	Dominado
Cada semana recibiría un informe personalizado.
Carlos, esta semana has mejorado en funciones y listas. Sigues teniendo dificultades para dividir problemas grandes en funciones pequeñas. La próxima semana vamos a trabajar especialmente esa capacidad.

El sistema generaría ejercicios específicos a partir de mis errores anteriores.

Eso tendría muchísimo valor para mí.
15. Qué estudiaría yo y en qué orden
Si empezara hoy desde cero y mi objetivo fuera ser capaz de desarrollar aplicaciones completas, seguiría esta ruta.

Los tiempos son orientativos y avanzaría según lo que sea capaz de demostrar.
Etapa	Duración orientativa	Contenido
1	2 semanas	Lógica y pensamiento computacional
2	4 semanas	Python fundamental
3	3 semanas	Funciones, estructuras y archivos
4	2 semanas	Git, GitHub y terminal
5	3 semanas	Programación orientada a objetos
6	3 semanas	SQL y bases de datos
7	4 semanas	Backend, HTTP y APIs
8	4 semanas	HTML, CSS y JavaScript
9	4 semanas	TypeScript y React
10	3 semanas	Testing, Docker y despliegue
11	4 semanas	Arquitectura y rendimiento
12	Continua	Proyectos, especialización y entrevistas
Iría utilizando Git y haciendo pruebas sencillas desde las primeras semanas, aunque después tuvieran módulos dedicados.

Durante todo el recorrido practicaría inglés técnico.

Evitaría aprender Python, Java, JavaScript y C++ simultáneamente al principio.

Primero aprendería a resolver problemas utilizando un lenguaje. Después ampliaría conocimientos.
16. Mi rutina diaria si utilizara Forja
Si tuviera dos horas disponibles al día, las distribuiría así.
Tiempo	Actividad
10 min	Recordar conceptos anteriores sin mirar apuntes
20 min	Aprender algo nuevo
30 min	Programar sin ayuda
15 min	Depurar código
30 min	Construir un proyecto personal
10 min	Inglés técnico
5 min	Explicar y registrar lo aprendido
Mi semana
Día	Objetivo
Lunes	Conceptos nuevos
Martes	Ejercicios y aplicación
Miércoles	Conceptos nuevos y depuración
Jueves	Proyecto personal
Viernes	Problemas combinados
Sábado	Examen práctico y proyecto
Domingo	Descanso o repaso ligero
Cada domingo me haría estas preguntas.
- ¿Qué puedo construir ahora que antes no podía?
- ¿Qué puedo hacer sin consultar la solución?
- ¿Qué sigo sin entender?
- ¿Qué errores repito?
- ¿Podría explicarle lo aprendido a otra persona?
17. Cómo utilizaría la inteligencia artificial para aprender yo
Personalmente establecería tres modalidades de trabajo.
🟢 Modo libre
Puedo utilizar IA, documentación, ejemplos y cualquier herramienta para construir algo.
🟡 Modo entrenamiento
La IA puede explicarme conceptos, hacerme preguntas y darme pistas, pero mantengo la responsabilidad de escribir el código.
🔴 Modo examen
Sin IA, sin soluciones y con las condiciones de consulta establecidas para la prueba.

Alternaría los tres.

Además, cada vez que la IA me generase código importante intentaría:
1. Leerlo completamente.
2. Explicar qué hace cada parte.
3. Modificar su comportamiento.
4. Introducir un error deliberadamente y repararlo.
5. Reconstruir la parte principal sin mirar.
6. Aplicar lo aprendido a otro problema.
Esto te ayudaría a aprovechar la velocidad de la IA mientras desarrollas autonomía.
18. Funcionalidades que añadiría a largo plazo
Funcionalidad	Prioridad
Profesor personal adaptativo	🔴 Muy alta
Plan diario automático	🔴 Muy alta
Evaluación inicial de nivel	🔴 Muy alta
Repetición espaciada	🔴 Muy alta
Programación desde cero	🔴 Muy alta
Proyectos progresivos	🔴 Muy alta
Historial inteligente de errores	🔴 Muy alta
Visualizador de ejecución	🔴 Muy alta
Laboratorio de depuración	🟠 Alta
Empresa virtual	🟠 Alta
Arquitectura interactiva	🟠 Alta
Árbol de habilidades	🟠 Alta
Revisión automática de código	🟠 Alta
Conversaciones técnicas por voz	🟠 Alta
Integración con un editor como VS Code	🟠 Alta
Importación de proyectos propios	🟠 Alta
Portafolio de proyectos	🟠 Alta
Generación de ejercicios personalizados	🟠 Alta
Modo concentración	🟡 Media
Personalización visual	🟡 Media
Avatares y recompensas	🟡 Media
Clasificaciones entre usuarios	🟢 Baja
Algunas de estas funcionalidades podrían existir ya parcialmente. El recorrido del vídeo no permite comprobar su funcionamiento completo.
L2 1
L3 All five phases approved. Reuse study memory, keep private evidence in browser per account. No remote authorization. Local capabilities only.
L4 RED missing modules then 18/18 focused tests. Chrome smoke covered lab, studio, professor and account-scoped views. Native assessment unavailable in active runtime. No external services or credentials used.
L5 2026-12-26 Resumed. Fixed two failing rules (seven review formats, assisted replays never count as independent) and the menu button that stayed hidden below 980 px. Added the seven test files to npm test and a README section. Evidence stays in one browser and is not backed up. Teacher is rule-based unless the browser offers an on-device model.
