// Carga las lecciones escritas en lessons_md/*.md (un archivo por lección, ordenados por nombre).
// Formato de cada archivo:
//   ---
//   id: l-ejemplo
//   grupo: sql
//   min: 9
//   titulo: Título de la lección
//   resumen: Una frase que aparece en el índice.
//   practica: sql-1, sql-2
//   objetivos:
//   - Lo que sabrás hacer al terminar (opcional).
//   clave:
//   - Idea para recordar uno.
//   - Idea para recordar dos.
//   ---
//   Cuerpo con ## títulos, listas "- ", tablas con |, bloques ~~~ y `código`.
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, 'lessons_md');

const grupos = [
  { id: 'empezar', nombre: 'Empieza aquí', texto: 'Cómo sacarle el máximo a esta plataforma y cómo estudiar para que se te quede.' },
  { id: 'proyectos', nombre: 'Proyectos para tu GitHub', texto: 'Un proyecto pequeño al final de cada etapa, para subir a GitHub y enseñar en una entrevista. Empieza por cómo subirlos.' },
  { id: 'fundamentos', nombre: 'Fundamentos: escribir tu primer código', texto: 'Variables, bloques, bucles, funciones, errores y peticiones HTTP. Lo que necesitas saber escribir antes de hacer el primer reto.' },
  { id: 'terminal', nombre: 'La terminal desde cero', texto: 'Moverte por carpetas, crear, buscar, unir comandos, dar permisos y escribir tus primeros scripts. En Linux, Mac, Git Bash y PowerShell.' },
  { id: 'sql', nombre: 'Bases de datos y SQL', texto: 'Preguntarle datos a una base de datos: filtrar, unir tablas y agrupar. Prepara los retos de la ruta SQL.' },
  { id: 'front', nombre: 'Frontend y Node: JavaScript, React y Express', texto: 'Lo que más piden las ofertas de desarrollo web: cómo funciona una web, JavaScript moderno, React, APIs con Node y Express, y qué más aprender para tu primer trabajo.' },
  { id: 'java', nombre: 'Java', texto: 'Clases, colecciones, interfaces y concurrencia con ejemplos de aplicaciones empresariales.' },
  { id: 'python', nombre: 'Python', texto: 'Procesar texto y datos, y las herramientas que hacen a Python elegante: decoradores, generadores y asyncio.' },
  { id: 'estructuras', nombre: 'Estructuras de datos y diseño', texto: 'Las piezas con las que se construye todo: pilas, cachés, grafos, y cómo pasar de un problema a un diseño.' },
  { id: 'diseno', nombre: 'Diseño de código: estructura, paradigmas y objetos', texto: 'Cómo ordenar un proyecto para no tener archivos regados, las formas de pensar el código (imperativo, funcional, objetos, eventos) y cómo crear y usar clases.' },
  { id: 'arqdoc', nombre: 'Arquitectura y documentación', texto: 'Leer diagramas y documentación técnica sin perderte, conocer los tipos de arquitectura con sus dibujos, y aprender a documentar: casos de uso, casos de fallo y decisiones.' },
  { id: 'docker', nombre: 'Docker desde cero', texto: 'Qué es un contenedor, los comandos del día a día, cómo escribir un Dockerfile y cómo levantar varios servicios con Compose.' },
  { id: 'cloud', nombre: 'La nube: AWS, Azure y Google Cloud', texto: 'Lo que piden muchísimas ofertas de trabajo: servicios, permisos, redes, desplegar tu contenedor y cómo prepararte para el empleo.' },
  { id: 'kubernetes', nombre: 'Kubernetes desde cero', texto: 'Pods, Deployments, Services, configuración, salud, actualizaciones sin cortes e Ingress, con un clúster en tu propio PC.' },
  { id: 'terraform', nombre: 'Terraform desde cero', texto: 'Infraestructura como código: crear, cambiar y borrar infraestructura con archivos .tf, gratis en tu PC con Docker y después en la nube.' },
  { id: 'infra', nombre: 'Infraestructura y despliegue', texto: 'Contenedores, automatización, CI/CD, Kubernetes y Terraform: llevar tu código a producción.' },
  { id: 'arqapi', nombre: 'Arquitectura y APIs: cuál usar y cuándo', texto: 'Monolito, capas, hexagonal, microservicios, eventos y serverless; REST, GraphQL, gRPC, WebSocket y colas, y cómo elegir sin seguir modas.' },
  { id: 'antojo', nombre: 'Gran proyecto: Antojo, una app de pedidos', texto: 'Una empresa que crece desde un script hasta una plataforma: en cada etapa aparece un problema nuevo y la arquitectura que lo resuelve.' },
  { id: 'web', nombre: 'HTML, CSS y landing pages', texto: 'Las etiquetas, los estilos y el diseño para el móvil, hasta publicar una landing page que convence.' },
  { id: 'wordpress', nombre: 'WordPress y Elementor', texto: 'Montar una web con WordPress, diseñar landings con Elementor y programar tu propio tema, plugin y widget.' },
  { id: 'frameworks', nombre: 'Frameworks de Python y JavaScript', texto: 'Qué es un framework y cómo se trabaja con Flask, FastAPI, Django, Vue, Next.js y Angular.' },
  { id: 'dotnet', nombre: 'C# y .NET', texto: 'El lenguaje C#, LINQ, APIs con ASP.NET Core, Entity Framework y pruebas con xUnit.' },
  { id: 'oficio', nombre: 'El oficio: APIs, pruebas, depuración y equipo', texto: 'Consumir APIs sin sustos, probar, leer, depurar y documentar código, trabajar con Scrum y Kanban, y CI/CD.' },
  { id: 'pagos', nombre: 'Pagos, Google y microservicios', texto: 'Cobrar con una pasarela desde el front y el back, confirmar pagos con webhooks, entrar con Google y separar todo en microservicios.' },
  { id: 'seguro', nombre: 'Seguridad: proteger lo que construyes', texto: 'Pensar como quien ataca, comprobar lo que entra, cuentas y permisos seguros, secretos y librerías, y una lista para revisar cualquier proyecto tuyo.' },
  { id: 'revisa', nombre: 'Revisa el código de la IA', texto: 'Un método para revisar en cinco pasadas, los fallos que más se repiten, pruebas que de verdad pueden fallar y cómo pedir cambios fáciles de revisar.' },
  { id: 'lista', nombre: 'Listo para aplicar: .NET con BusTicket', texto: 'Seis lecciones para completar lo que piden las ofertas de backend, aplicadas en un mismo proyecto, y un mapa rápido de tecnologías para la entrevista.' },
  { id: 'ruta-01', nombre: 'Ruta 100 · Fundamentos y lógica (1–12)', texto: 'Descompón un problema, sigue los valores en memoria y compara el coste de dos soluciones.' },
  { id: 'ruta-02', nombre: 'Ruta 100 · Estructuras de datos y algoritmos (13–24)', texto: 'Elige cómo guardar, recorrer, buscar y ordenar los datos según la operación que más repites.' },
  { id: 'ruta-03', nombre: 'Ruta 100 · Lenguajes y entorno de desarrollo (25–33)', texto: 'Prepara el entorno, colabora con Git y adapta una aplicación a distintos idiomas.' },
  { id: 'ruta-04', nombre: 'Ruta 100 · Desarrollo web y frontend (34–45)', texto: 'Sigue una petición desde el navegador hasta una interfaz accesible, rápida y fácil de encontrar.' },
  { id: 'ruta-05', nombre: 'Ruta 100 · Backend y APIs (46–57)', texto: 'Diseña contratos, controla el acceso y procesa tareas que pueden tardar o repetirse.' },
  { id: 'ruta-06', nombre: 'Ruta 100 · Bases de datos (58–66)', texto: 'Modela relaciones, interpreta consultas y decide cómo conservar y recuperar tus datos.' },
  { id: 'ruta-07', nombre: 'Ruta 100 · Arquitectura y diseño de software (67–75)', texto: 'Separa responsabilidades, compara diseños y observa qué ocurre al cambiar un sistema.' },
  { id: 'ruta-08', nombre: 'Ruta 100 · Pruebas, calidad y DevOps (76–86)', texto: 'Prueba el comportamiento de una aplicación y sigue su recorrido hasta producción.' },
  { id: 'ruta-09', nombre: 'Ruta 100 · Seguridad informática (87–92)', texto: 'Protege datos, limita permisos y practica cómo responder a un incidente.' },
  { id: 'ruta-10', nombre: 'Ruta 100 · IA, datos y habilidades profesionales (93–100)', texto: 'Evalúa modelos y fuentes, estima tareas y explica decisiones técnicas a tu equipo.' },
  { id: 'en-manual', nombre: 'Inglés: el manual básico', texto: 'Vocabulario, gramática esencial y frases para el día a día y los viajes, siguiendo el manual de Hanna Jaff Bosdet.' },
  { id: 'en-tiempos', nombre: 'Inglés: todos los tiempos verbales', texto: 'El mapa completo de los tiempos y cómo elegir.' },
  { id: 'en-conversa', nombre: 'Inglés: conversación de cada día', texto: 'Las frases que sostienen una conversación real.' },
  { id: 'en-lectura', nombre: 'Inglés: lectura y comprensión', texto: 'Estrategias para entender textos sin traducir todo.' },
  { id: 'en-escritura', nombre: 'Inglés: escritura', texto: 'Mensajes, emails, commits y pull requests.' },
  { id: 'en-palabras', nombre: 'Inglés: las palabras más usadas', texto: 'Vocabulario por temas, siempre en frases.' },
  { id: 'en-entrevista', nombre: 'Inglés: entrevista y trabajo remoto', texto: 'Contar lo que sabes y trabajar con un equipo de fuera.' },
  { id: 'en-avanzado', nombre: 'Inglés: del B2 al C1', texto: 'Hablar de lo que no pasó, conectar ideas, oír a velocidad normal, leer entre líneas, dar énfasis y argumentar.' },
  { id: 'iaauto', nombre: 'IA y automatizaciones desde cero', texto: 'Qué significa cada palabra (RAG, MCP, harness, agente, skill), prompts, usar la API con JSON fiable, construir tu harness, automatizaciones, contexto y memoria, modelos y cómo medir que todo funciona.' },
  { id: 'agentes', nombre: 'Agentes de IA', texto: 'Llamar a un LLM, darle herramientas y rodearlo de un arnés fiable y medible.' },
  { id: 'prod', nombre: 'Senior: código de producción', texto: 'Resiliencia, rendimiento y pruebas que atrapan bugs. Para la Parte 2.' },
  { id: 'sis', nombre: 'Senior: sistemas y datos', texto: 'Diseño de sistemas distribuidos y bases de datos avanzadas. Para la Parte 2.' },
  { id: 'opsec', nombre: 'Senior: seguridad y operación', texto: 'Seguridad, Kubernetes en serio, observabilidad e incidentes. Para la Parte 2.' },
  { id: 'iaavz', nombre: 'Senior: IA aplicada', texto: 'RAG, defensa contra prompt injection, costes y evaluación fiable. Para la Parte 2.' },
  { id: 'lider', nombre: 'Senior: liderazgo técnico', texto: 'Revisar código, estimar, comunicar y guiar a otros. Lo que más cambia al pasar a senior. Para la Parte 2.' },
  { id: 'discretas', nombre: 'Ingeniería 1: matemáticas discretas', texto: 'Lógica, conjuntos, relaciones, combinatoria, inducción y grafos, con ejercicios resueltos y un mini parcial. Para prepararte antes de la carrera.' },
  { id: 'algoritmos', nombre: 'Ingeniería 2: estructuras y algoritmos', texto: 'Big O, recursión, mergesort, listas enlazadas, tablas hash, árboles, BFS y DFS hechos a mano, con ejercicios resueltos y un mini parcial.' },
  { id: 'computador', nombre: 'Ingeniería 3: cómo funciona el computador', texto: 'Binario, CPU, caché, stack y heap, procesos, interbloqueos y memoria virtual, con ejercicios resueltos y un mini parcial.' },
  { id: 'matematicas', nombre: 'Ingeniería 4: matemáticas para la carrera', texto: 'Ecuaciones, potencias, ángulos, límites, derivadas, vectores y matrices, con ejercicios resueltos y un mini parcial.' },
  { id: 'basesredes', nombre: 'Ingeniería 5: bases de datos y redes', texto: 'Modelo entidad-relación, tablas, normalización, direcciones IP, DNS, TCP, TLS y HTTP, con ejercicios resueltos y un mini parcial.' },
  { id: 'requisitos', nombre: 'Ingeniería 6: requisitos y diseño', texto: 'Requisitos, casos de uso, UML, estimación, ruta crítica y ciclo de vida con BusTicket, con ejercicios resueltos y un mini parcial.' },
];

function parse(raw, file) {
  const m = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: falta el bloque --- inicial`);
  // Una clave sin valor seguida de líneas "- " es una lista (clave, objetivos).
  const meta = { clave: [], objetivos: [] };
  let lista = null;
  for (const line of m[1].split('\n')) {
    if (lista && line.startsWith('- ')) { meta[lista].push(line.slice(2).trim()); continue; }
    const i = line.indexOf(':');
    if (i < 1) continue;
    const k = line.slice(0, i).trim(), v = line.slice(i + 1).trim();
    lista = v ? null : k;
    if (lista) meta[k] = meta[k] || [];
    else meta[k] = v;
  }
  for (const k of ['id', 'grupo', 'min', 'titulo', 'resumen']) if (!meta[k]) throw new Error(`${file}: falta "${k}"`);
  if (!Number.isFinite(Number(meta.min))) throw new Error(`${file}: "min" debe ser un número de minutos`);
  // "practica:" puede venir con valor ("a, b"), como lista ("- a") o vacía (una lección sin retos).
  const practica = Array.isArray(meta.practica) ? meta.practica : String(meta.practica || '').split(',');
  return {
    id: meta.id, grupo: meta.grupo, min: Number(meta.min), titulo: meta.titulo, resumen: meta.resumen,
    cuerpo: m[2].trim() + '\n', clave: meta.clave, objetivos: meta.objetivos,
    practica: practica.map((s) => s.trim()).filter(Boolean),
  };
}

const lecciones = fs.existsSync(DIR)
  ? fs.readdirSync(DIR).filter((f) => f.endsWith('.md')).sort().map((f) => parse(fs.readFileSync(path.join(DIR, f), 'utf8'), f))
  : [];

module.exports = { grupos, lecciones };
