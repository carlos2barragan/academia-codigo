// Catálogo de casos de entrevista, con sus temas, modos y lecciones de apoyo.
const CASOS = [...require('./sistemas'), ...require('./web'), ...require('./plataforma'), ...require('./producto'), ...require('./operacion'), ...require('./agil'), ...require('./ingles'), ...require('./codigo')];

const TEMAS = {
  web: { nombre: 'Backend y frontend', lecciones: ['l-front-async', 'l-backend'] },
  apis: { nombre: 'Diseño de APIs REST', lecciones: ['l-rest', 'l-arq-apis'] },
  datos: { nombre: 'Bases de datos SQL y NoSQL', lecciones: ['l-sql-consultas', 'l-sen-datos'] },
  arquitectura: { nombre: 'Arquitectura de software', lecciones: ['l-arq-monolito', 'l-arq-elegir'] },
  seguridad: { nombre: 'Seguridad y autenticación', lecciones: ['l-seguridad', 'l-sen-seguridad-ops'] },
  rendimiento: { nombre: 'Optimización y rendimiento', lecciones: ['l-sen-rendimiento'] },
  distribuidos: { nombre: 'Sistemas distribuidos', lecciones: ['l-arq-eventos', 'l-sen-sistemas'] },
  nube: { nombre: 'Cloud, AWS y Docker', lecciones: ['l-docker-que-es', 'l-cloud-iam-redes'] },
  ia: { nombre: 'IA, agentes, MCP y RAG', lecciones: ['l-ia-mcp', 'l-sen-ia'] },
  algoritmos: { nombre: 'Algoritmos y estructuras de datos', lecciones: ['l-patrones', 'l-est-fundamentos'] },
  git: { nombre: 'Git y CI/CD', lecciones: ['l-git-deshacer', 'l-git-flujo'] },
  produccion: { nombre: 'Errores en producción', lecciones: ['l-sen-produccion', 'l-depurar'] },
  diseno: { nombre: 'Diseño de sistemas', lecciones: ['l-sen-sistemas', 'l-arq-escalar'] },
  agil: { nombre: 'Metodologías ágiles', lecciones: ['l-agil', 'l-sen-liderazgo'] },
  ingles: { nombre: 'Entrevista técnica en inglés', lecciones: ['l-en-entrevista-1', 'l-en-entrevista-2'] },
};

// `pide` es la marca que debe tener el caso en `modos`.
const MODOS = {
  aprendizaje: { nombre: 'Aprendizaje', pide: 'charla', detalle: 'Evaluación y explicación tras cada respuesta. Con pistas y reintentos.' },
  real: { nombre: 'Entrevista real', pide: 'charla', detalle: 'Sin pistas ni correcciones hasta el informe final.' },
  prueba: { nombre: 'Prueba técnica', pide: 'prueba', detalle: 'Escribes código en Python o SQL, se ejecuta de verdad y defiendes tu solución.' },
  arquitectura: { nombre: 'Arquitectura', pide: 'arquitectura', detalle: 'Diseñas sistemas y justificas qué ganas y qué pierdes.' },
  depuracion: { nombre: 'Depuración', pide: 'depuracion', detalle: 'Investigas fallos y corriges código roto.' },
  ingles: { nombre: 'Entrevista en inglés', pide: 'ingles', detalle: 'Preguntas y respuestas en inglés, explicaciones en español.' },
};

const NIVELES = ['Junior', 'Intermedio', 'Senior'];

const casoPorId = new Map(CASOS.map((c) => [c.id, c]));
const turnoDe = (caso, turno) => casoPorId.get(caso)?.turnos.find((t) => t.id === turno);

// Todas las ideas, con su clave estable "caso/turno/idea": es lo que se guarda en el progreso.
const IDEAS = new Map(CASOS.flatMap((c) => c.turnos.flatMap((t) => (t.ideas || []).map((i) => [`${c.id}/${t.id}/${i.id}`, { ...i, caso: c.id, turno: t.id, tema: c.tema }]))));
const ERRORES = new Map(CASOS.flatMap((c) => c.turnos.flatMap((t) => (t.errores || []).map((e) => [`${c.id}/${t.id}/${e.id}`, { ...e, tema: c.tema }]))));

module.exports = { CASOS, TEMAS, MODOS, NIVELES, IDEAS, ERRORES, casoPorId, turnoDe };
