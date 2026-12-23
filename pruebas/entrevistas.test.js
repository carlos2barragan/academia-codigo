// Motor de entrevistas: conversación, adaptación, secreto de las respuestas y perfil calculado con datos reales.
const test = require('node:test');
const assert = require('node:assert/strict');
const m = require('../src/servidor/entrevistas');
const { evaluar } = require('../src/servidor/evaluador');
const { vistaPerfil, porReforzar } = require('../src/servidor/perfil_laboral');
const { opinar } = require('../src/servidor/entrevista_ia');
const { turnoDe, CASOS } = require('../src/contenido/entrevistas');

const azar = () => 0.5;
const nueva = (opciones) => {
  const db = {};
  const r = m.empezar(db, { modo: 'aprendizaje', nivel: 0, duracion: 8, ...opciones }, azar);
  assert.equal(r.error, undefined);
  return { db, s: r.s };
};
const contestar = (db, s, texto) => {
  m.registrar(db, s, texto, m.evaluarTexto(s.actual, texto, s.nivel), azar);
  return s.hechas.at(-1).ev;
};
const evalua = (caso, turno, texto, nivel = 0) => m.evaluarTexto({ caso, turno, tipo: 'base' }, texto, nivel);

test('el ejemplo del encargo: la hipótesis del servidor saturado lleva a los datos de CPU y memoria', () => {
  const { db, s } = nueva({ tema: 'rendimiento' });
  assert.match(m.vistaSesion(s).actual.pregunta, /200 milisegundos, pero ahora tarda cinco segundos/);
  contestar(db, s, 'Creo que el servidor está saturado por demasiadas solicitudes.');
  const v = m.vistaSesion(s);
  assert.match(v.conversacion[0].evaluacion.comentario, /hipótesis es válida.*CPU, memoria, concurrencia y registros/);
  m.avanzar(db, s);
  assert.match(m.vistaSesion(s).actual.pregunta, /CPU está al 15 %, la memoria al 30 %/);
});

test('reconoce ideas explicadas con palabras corrientes y les pone nombre', () => {
  const e = evalua('api-lenta', 'consultas', 'Está haciendo una consulta por cada pedido. Yo pediría todo junto en una sola consulta.');
  assert.deepEqual(e.bien, ['nmas1', 'join']);
  assert.ok(e.llanas.includes('nmas1'));
  assert.equal(e.puntaje, 100);
  const cola = evalua('colas-pedidos', 'correo-caido', 'La compra está esperando al correo y no debería. Lo mandaría más tarde.');
  assert.deepEqual(cola.bien, ['acople', 'cola']);
});

test('rechazar una idea no es proponerla, y corregir un error tampoco es cometerlo', () => {
  const ideas = [{ id: 'cache', nivel: 0, comp: 'tecnico', tecnico: 'cache', llano: '' }];
  const errores = [{ id: 'reinicio', senales: 'reiniciar' }];
  assert.deepEqual(evaluar({ ideas, errores }, 'No usaría caché aquí', 0).bien, []);
  assert.deepEqual(evaluar({ ideas, errores }, 'Usaría caché y también reiniciar', 0).errores, ['reinicio']);
  assert.deepEqual(evaluar({ ideas, errores }, 'Usaría caché en vez de reiniciar', 0).errores, []);
});

test('«no lo sé» puntúa cero sin inventar errores, pero explicar cómo averiguarlo sí cuenta', () => {
  const no = evalua('api-lenta', 'sintoma', 'No lo sé');
  assert.equal(no.noSabe, true);
  assert.equal(no.puntaje, 0);
  assert.equal(no.dims.comunicacion, undefined);
  const si = evalua('api-lenta', 'sintoma', 'No lo sé, pero primero miraría los registros y las métricas y preguntaría qué cambió ayer, porque así acoto el problema');
  assert.equal(si.noSabe, false);
  assert.equal(si.puntaje, 100);
});

test('mide comunicación y justificación, y en inglés pide contestar en inglés', () => {
  const corta = evalua('api-lenta', 'sintoma', 'métricas');
  const buena = evalua('api-lenta', 'sintoma', 'Primero miraría las métricas porque necesito datos. Después preguntaría qué cambió, por ejemplo un despliegue, aunque revertirlo tiene un coste.');
  assert.ok(buena.dims.comunicacion > corta.dims.comunicacion);
  assert.ok(buena.dims.justificar > corta.dims.justificar);
  const es = evalua('en-slow-page', 'checkout', 'Primero revisaría las metricas para ver que parte de la pagina tarda');
  assert.match(es.consejos[0], /Contesta en inglés/);
});

test('repregunta por lo que faltó antes de seguir con la historia', () => {
  const { db, s } = nueva({ tema: 'rendimiento' });
  contestar(db, s, 'Miraría los registros y las métricas para tener datos');
  assert.equal(s.siguiente.tipo, 'sigue');
  assert.equal(s.siguiente.idea, 'cambio');
  m.avanzar(db, s);
  assert.equal(m.vistaSesion(s).actual.pregunta, turnoDe('api-lenta', 'sintoma').ideas[1].repregunta);
});

test('el nivel sube con buenas respuestas y baja con dos flojas', () => {
  const { db, s } = nueva({ tema: 'rendimiento' });
  contestar(db, s, turnoDe('api-lenta', 'sintoma').respuesta); // completa y con ideas de más nivel
  assert.equal(s.nivel, 1);
  const { db: db2, s: s2 } = nueva({ nivel: 2 });
  contestar(db2, s2, 'Ni idea'); m.avanzar(db2, s2);
  assert.equal(s2.nivel, 2);
  contestar(db2, s2, 'Ni idea');
  assert.equal(s2.nivel, 1);
});

test('la solución no sale del servidor antes de contestar; en la entrevista real, hasta el informe', () => {
  const secreta = (v, t) => [t.respuesta, t.decir, t.porque, ...t.ideas.map((i) => i.porque)].some((x) => JSON.stringify(v).includes(JSON.stringify(x).slice(1, -1)));
  const { db, s } = nueva({ modo: 'real', tema: 'rendimiento' });
  const t = turnoDe('api-lenta', 'sintoma');
  assert.equal(secreta(m.vistaSesion(s), t), false);
  contestar(db, s, 'Creo que el servidor está saturado');
  let v = m.vistaSesion(s);
  assert.equal(v.fase, 'pregunta');
  assert.equal(v.conversacion[0].evaluacion, undefined);
  assert.equal(v.nivel, null);
  assert.equal(v.actual.quedanPistas, undefined);
  assert.equal(secreta(v, t), false);
  assert.doesNotMatch(JSON.stringify(v), /hipótesis es válida/);
  m.terminar(db, s);
  v = m.vistaSesion(s);
  assert.equal(v.fase, 'fin');
  assert.equal(secreta(v, t), true);
  assert.ok(v.informe.competencias.length);
});

test('ningún caso enseña la solución al abrirlo, tampoco los de código', () => {
  for (const c of CASOS) for (const t of c.turnos) {
    const v = m.vistaSesion({ id: 'x', modo: 'aprendizaje', fase: 'pregunta', max: 4, nivel: 0, hechas: [], casos: [], actual: { caso: c.id, turno: t.id, tipo: 'base', pistas: 0, intento: 1 } });
    for (const x of [t.respuesta, t.solucion, t.decir]) if (x) assert.ok(!JSON.stringify(v).includes(JSON.stringify(x).slice(1, -1)), `${c.id}/${t.id}`);
  }
});

test('reintentar oculta la solución, conserva la primera nota y no cuenta en el progreso', () => {
  const { db, s } = nueva({ tema: 'rendimiento' });
  contestar(db, s, 'Ni idea');
  const siguiente = { ...s.siguiente };
  m.reintentar(s);
  assert.equal(m.vistaSesion(s).conversacion.length, 0);
  contestar(db, s, turnoDe('api-lenta', 'sintoma').respuesta);
  assert.equal(s.hechas.length, 1);
  assert.equal(s.hechas[0].primero, 0);
  assert.equal(s.hechas[0].ev.puntaje, 100);
  assert.equal(db.entrevistas.registro.length, 1);
  assert.equal(db.entrevistas.registro[0].puntaje, 0);
  assert.deepEqual(s.siguiente, siguiente);
});

test('reclamar una idea la quita de los fallos y corrige nota, registro y siguiente pregunta', () => {
  const { db, s } = nueva({ tema: 'rendimiento' });
  contestar(db, s, 'Miraría los registros y las métricas para tener datos');
  assert.equal(m.reclamar(db, s, 0, 'no-existe', azar), false);
  assert.equal(m.reclamar(db, s, 0, 'cambio', azar), true);
  assert.equal(s.hechas[0].ev.puntaje, 100);
  assert.equal(db.entrevistas.registro[0].puntaje, 100);
  assert.deepEqual(db.entrevistas.registro[0].falta, []);
  assert.equal(s.siguiente.turno, 'recursos');
  assert.equal(m.vistaSesion(s).conversacion[0].evaluacion.reclamadas[0].id, 'cambio');
});

test('la entrevista termina en el máximo, guarda historial y no repite casos', () => {
  for (const modo of ['aprendizaje', 'real', 'arquitectura', 'depuracion', 'ingles']) for (const nivel of [0, 1, 2]) {
    const { db, s } = nueva({ modo, nivel, duracion: 12 });
    let vueltas = 0;
    while (s.fase !== 'fin' && vueltas++ < 40) {
      if (s.fase === 'evaluacion') m.avanzar(db, s);
      else if (m.guion(s.actual).tipo === 'codigo') m.registrar(db, s, 'x', m.evaluarCodigo({ tests: [{ name: 'a', ok: true }] }), azar);
      else contestar(db, s, turnoDe(s.actual.caso, s.actual.turno).respuesta);
      assert.doesNotThrow(() => JSON.stringify(m.vistaSesion(s)));
    }
    assert.equal(s.fase, 'fin');
    assert.ok(s.hechas.length >= 4 && s.hechas.length <= 12, `${modo} ${nivel}: ${s.hechas.length}`);
    assert.equal(new Set(s.casos).size, s.casos.length);
    assert.equal(db.entrevistas.historial.length, 1);
    if (modo === 'ingles') assert.ok(s.casos.every((c) => c.startsWith('en-')));
    else assert.ok(s.casos.every((c) => !c.startsWith('en-')));
  }
});

test('el perfil no afirma nada sin datos y el refuerzo sale de lo que se falló', () => {
  const { db, s } = nueva({ tema: 'rendimiento', duracion: 4 });
  let p = vistaPerfil(db);
  assert.equal(p.respuestas, 0);
  assert.deepEqual([p.fortalezas, p.debilidades, p.reforzar], [[], [], []]);
  assert.ok(p.competencias.every((c) => c.media === null));
  assert.match(m.empezar({}, { modo: 'refuerzo', nivel: 0, duracion: 4 }).error, /nada pendiente/);
  while (s.fase !== 'fin') { if (s.fase === 'evaluacion') m.avanzar(db, s); else contestar(db, s, 'No lo sé'); }
  p = vistaPerfil(db);
  assert.ok(p.debilidades.some((x) => x.id === 'rendimiento'));
  assert.ok(p.recurrentes.some((x) => x.tipo === 'idea' && x.n >= 2));
  const pendiente = p.reforzar[0].clave;
  const { s: r } = m.empezar(db, { modo: 'refuerzo', nivel: 0, duracion: 4 }, azar);
  assert.equal(`${r.actual.caso}/${r.actual.turno}/${r.actual.idea}`, pendiente);
});

test('una idea fallada se domina al acertarla en días distintos, no el mismo día ni con pistas', () => {
  const k = 'api-lenta/sintoma/medir';
  const en = (fecha, x) => ({ fecha: `${fecha}T12:00:00`, ...x });
  const pendientes = (registro) => porReforzar({ entrevistas: { registro } }, { hoy: '2027-03-01' }).length;
  const fallo = en('2027-01-01', { falta: [k] });
  assert.equal(pendientes([fallo]), 1);
  assert.equal(pendientes([fallo, ...[1, 1, 1, 1].map(() => en('2027-01-01', { bien: [k] }))]), 1);
  assert.equal(pendientes([fallo, en('2027-01-02', { bien: [k], pistas: 1 }), en('2027-01-05', { bien: [k], pistas: 1 }), en('2027-01-20', { bien: [k], pistas: 1 })]), 1);
  assert.equal(pendientes([fallo, en('2027-01-02', { bien: [k] }), en('2027-01-05', { bien: [k] }), en('2027-01-20', { bien: [k] })]), 0);
});

test('Claude (simulado aquí): solo valen ideas del guion y su pregunta sustituye a la repregunta', async () => {
  const { db, s } = nueva({ tema: 'rendimiento' });
  const g = m.guion(s.actual);
  const opinion = await opinar(g, 'caso', 'texto', async () => ({ cumplidas: ['medir', 'inventada'], comentario: 'Bien', comunicacion: 180, justificar: 40, pregunta: '¿Y a qué hora empezó?' }));
  assert.deepEqual(opinion.cumplidas, ['medir']);
  assert.equal(opinion.comunicacion, 100);
  m.registrar(db, s, 'vería los números', m.evaluarTexto(s.actual, 'vería los números', 0, opinion), azar);
  assert.equal(s.siguiente.texto, '¿Y a qué hora empezó?');
  await assert.rejects(opinar(g, 'caso', 'texto', async () => ({})));
});

test('una hipótesis razonable sin comprobar suma puntos, también al reclamar una idea', () => {
  const { db, s } = nueva({ tema: 'rendimiento' });
  const e = contestar(db, s, 'Creo que el servidor está saturado');
  assert.equal(e.puntaje, 40);
  assert.equal(e.dims.logica, 40);
  m.reclamar(db, s, 0, 'medir', azar);
  assert.ok(s.hechas[0].ev.puntaje >= 50);
  assert.ok(evalua('api-lenta', 'sintoma', 'Reiniciaría el servidor por si acaso').puntaje < 40);
});

test('el código sin tocar o que falla el caso principal no puntúa por pruebas que pasan de casualidad', () => {
  const run = { tests: [{ name: 'principal', ok: false }, { name: 'vacía', ok: true }] };
  assert.equal(m.evaluarCodigo(run).puntaje, 0);
  const parcial = { tests: [{ name: 'principal', ok: true }, { name: 'borde', ok: false }] };
  assert.equal(m.evaluarCodigo(parcial).puntaje, 50);
  const t = turnoDe('dep-descuento', CASOS.find((c) => c.id === 'dep-descuento').turnos[0].id);
  assert.equal(m.evaluarCodigo(parcial, t, `${t.inicial}\n`).puntaje, 0);
});

test('entiende respuestas sencillas y en condicional, y no premia las que esquivan el problema', () => {
  const puntos = (caso, turno, texto) => evalua(caso, turno, texto).puntaje;
  assert.equal(puntos('borrado-sin-where', 'recuperar', 'Pararía la tienda y avisaría. Luego cogería la copia de anoche para volver a poner las direcciones'), 100);
  assert.equal(puntos('una-maquina', 'clave-publica', 'Cambiaría la clave ya mismo y miraría si alguien la usó'), 100);
  assert.equal(puntos('informe-gigante', 'memoria', 'Está cogiendo demasiados datos de golpe. Los sacaría por partes'), 100);
  assert.equal(puntos('en-api', 'protect', 'The order is not theirs. I would make sure they only see their orders'), 100);
  assert.equal(puntos('tabla-congelada', 'donde', 'Reiniciaría todo y compraría un servidor más potente'), 0);
});

test('cada tema tiene al menos tres casos y todos los temas de cada modo se pueden empezar en junior', () => {
  const { TEMAS, MODOS } = require('../src/contenido/entrevistas');
  for (const t of Object.keys(TEMAS)) assert.ok(CASOS.filter((c) => c.tema === t).length >= 3, t);
  for (const [modo, { pide }] of Object.entries(MODOS)) for (const t of Object.keys(TEMAS)) {
    const casos = CASOS.filter((c) => c.tema === t && c.modos.includes(pide));
    if (casos.length) assert.ok(casos.some((c) => c.turnos.some((x) => x.desde === 0)), `${modo} ${t}`);
  }
});

test('descartar una mala idea en condicional no resta puntos', () => {
  const inicio = 'Primero miraría si hay esperas en la base de datos, con las consultas lentas. ';
  for (const fin of ['Tampoco escalaría el servidor, porque la CPU está libre.', 'No tocaría la CPU, ni escalaría el servidor.']) {
    const ev = evalua('api-lenta', 'recursos', inicio + fin);
    assert.deepEqual([ev.puntaje, ev.errores], [100, []], fin);
  }
});
