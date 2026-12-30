// Comprueba recorridos: forma, que no enseñen la solución y que lo que explican sea lo que de verdad pasa.
//   node scripts/revisa-recorrido.js src/contenido/retos/recorridos/sql.js     (uno o varios archivos; sin ninguno, todos)
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const vm = require('node:vm');

const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
const llano = (s) => norm(String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?¿¡,;:"]/g, ' '));
const texto = (x) => typeof x === 'string' && x.trim().length > 0;
const rellena = (g) => { let i = 0; return g.codigo.replace(/___/g, () => g.huecos[i++]?.ok?.[0] ?? '___'); };

function revisaForma(id, r, reto, lang) {
  const e = [];
  const falta = (cond, que) => { if (!cond) e.push(`${id}: ${que}`); return cond; };
  if (!falta(texto(r.corto) && r.min > 0, 'falta "corto" o "min"')) return e;
  if (!falta(Array.isArray(r.video) && r.video.length === 4, 'el video son 4 capítulos')) return e;
  for (const c of r.video) falta(texto(c.titulo) && texto(c.codigo) && c.subtitulos?.length >= 2 && c.subtitulos.every(texto), `capítulo incompleto (${c.titulo})`);
  falta(r.video[3].titulo === 'El error más común', 'el último capítulo se llama "El error más común"');

  const t = r.traza;
  if (!falta(t && texto(t.codigo), 'falta traza.codigo')) return e;
  const lineas = t.codigo.split('\n').length;
  if (t.pasos) {
    falta(t.pasos.length >= 3, 'la traza a mano lleva al menos 3 pasos');
    for (const [i, p] of t.pasos.entries()) {
      falta(p.l === null || (Number.isInteger(p.l) && p.l >= 1 && p.l <= lineas), `paso ${i + 1}: línea fuera del código`);
      falta(Array.isArray(p.m) && p.m.every((par) => Array.isArray(par) && par.length === 2 && par.every((x) => typeof x === 'string')), `paso ${i + 1}: "m" son pares [nombre, valor] de texto`);
      falta(texto(p.nota), `paso ${i + 1}: falta la nota`);
    }
  } else {
    falta(lang === 'python', 'solo Python se ejecuta solo: escribe traza.pasos a mano');
    falta(t.notas && texto(t.notas.fin), 'faltan traza.notas (con "fin")');
  }

  const q = r.quiz;
  falta(q && texto(q.pregunta) && q.opciones?.length === 3 && q.porque?.length === 3 && q.porque.every(texto), 'la pregunta lleva 3 opciones y un porqué para cada una');
  falta([0, 1, 2].includes(q?.correcta), 'quiz.correcta es 0, 1 o 2');
  falta(new Set(q?.opciones).size === 3, 'las 3 opciones tienen que ser distintas');
  if (q?.expr) falta(lang === 'python' && !t.pasos, 'quiz.expr solo vale con Python ejecutado');

  const g = r.guiado;
  if (!falta(g && texto(g.enunciado) && texto(g.codigo) && Array.isArray(g.huecos) && g.huecos.length >= 1, 'falta la práctica guiada')) return e;
  falta(g.codigo.split('___').length - 1 === g.huecos.length, 'cada ___ necesita su hueco');
  for (const [i, h] of g.huecos.entries()) falta(h.ok?.length >= 1 && h.ok.every(texto) && texto(h.pista), `hueco ${i + 1}: falta "ok" o "pista"`);
  if (g.comprueba) falta(lang === 'python' || lang === 'javascript', 'guiado.comprueba solo vale en Python o JavaScript');
  else falta(!['python', 'javascript'].includes(lang) || Boolean(t.pasos), 'en Python y JavaScript la práctica lleva "comprueba"');

  // Nunca la solución del reto.
  const todo = [...r.video.flatMap((c) => [c.codigo, ...c.subtitulos]), t.codigo, rellena(g), g.enunciado];
  if (reto.materia === 'ingles') {
    const junto = llano(todo.join(' \n '));
    for (const v of reto.voz || []) {
      const frase = llano(v.texto);
      falta(frase.split(' ').length < 3 || !junto.includes(frase), `enseña una respuesta del reto: "${v.texto}"`);
    }
  } else {
    falta(!norm(todo.join(' | ')).includes(norm(reto.solution)), 'enseña la solución del reto');
  }
  return e;
}

// Todo lo de Python se ejecuta en un solo proceso, cada trozo en su propio espacio de nombres.
const ARNES = `
import ast, contextlib, io, json, sys
def corre(t):
    ns = {'__name__': '__main__'}
    with contextlib.redirect_stdout(io.StringIO()):
        exec(compile(t['codigo'], 'ejemplo', 'exec'), ns)
        return [bool(eval(x, ns)) for x in t['expr']]
sal = []
for t in json.loads(sys.stdin.buffer.read().decode('utf-8')):
    try:
        sal.append({'ok': corre(t)})
    except BaseException as ex:
        sal.append({'error': f'{type(ex).__name__}: {ex}'})
sys.stdout.buffer.write(json.dumps(sal).encode('utf-8'))
`;

function ejecutaPython(tareas) {
  if (!tareas.length) return [];
  const [cmd, pre] = process.platform === 'win32' ? ['py', ['-3']] : ['python3', []];
  return JSON.parse(execFileSync(cmd, [...pre, '-I', '-X', 'utf8', '-c', ARNES], { input: JSON.stringify(tareas), encoding: 'utf8', timeout: 120000 }));
}

// entradas: { id: recorrido }. Devuelve la lista de problemas (vacía si todo está bien).
function revisa(entradas, { CHALLENGES, langOf }) {
  const errores = [];
  const tareas = [];
  for (const [id, r] of Object.entries(entradas)) {
    const reto = CHALLENGES.find((c) => c.id === id);
    if (!reto) { errores.push(`${id}: no existe el reto`); continue; }
    const lang = r.lang || langOf(reto);
    const forma = revisaForma(id, r, reto, lang);
    errores.push(...forma);
    if (forma.length) continue;
    const g = r.guiado;
    if (lang === 'python') {
      if (!r.traza.pasos && r.quiz.expr) {
        tareas.push({ id, que: 'quiz', codigo: r.traza.codigo, expr: r.quiz.opciones.map((o) => `(${r.quiz.expr}) == (${o})`), espera: [0, 1, 2].map((i) => i === r.quiz.correcta) });
      }
      if (g.comprueba) tareas.push({ id, que: 'práctica guiada', codigo: rellena(g), expr: [g.comprueba], espera: [true] });
    } else if (lang === 'javascript' && g.comprueba) {
      try {
        const ok = vm.runInNewContext(`${rellena(g)}\n;Boolean(${g.comprueba})`, { console: { log() {} } }, { timeout: 2000 });
        if (ok !== true) errores.push(`${id}: práctica guiada: "comprueba" da false`);
      } catch (ex) { errores.push(`${id}: práctica guiada: ${ex.message}`); }
    }
  }
  const res = ejecutaPython(tareas);
  tareas.forEach((t, i) => {
    if (res[i].error) errores.push(`${t.id}: ${t.que}: ${res[i].error}`);
    else if (JSON.stringify(res[i].ok) !== JSON.stringify(t.espera)) errores.push(`${t.id}: ${t.que}: Python da ${res[i].ok}, se esperaba ${t.espera}`);
  });
  return errores;
}

module.exports = { revisa };

if (require.main === module) {
  const catalogo = require('../src/servidor/catalogo');
  const { trazar } = require('./genera-trazas');
  const CARPETA = path.join(__dirname, '../src/contenido/retos/recorridos');
  const todos = require('node:fs').readdirSync(CARPETA).filter((f) => f.endsWith('.js')).map((f) => path.join(CARPETA, f));
  const entradas = Object.assign({}, ...(process.argv.length > 2 ? process.argv.slice(2) : todos).map((f) => require(path.resolve(f))));
  const errores = revisa(entradas, catalogo);
  // Los ejemplos que Python ejecuta paso a paso: tienen que correr y cada línea necesita su nota.
  for (const [id, r] of Object.entries(entradas)) {
    if (r.traza?.pasos || !r.traza?.codigo || !r.traza.notas) continue;
    try {
      for (const p of trazar({ [id]: r.traza.codigo })[id]) if (!r.traza.notas[p.l ?? 'fin']) errores.push(`${id}: falta la nota de la línea ${p.l ?? 'fin'}`);
    } catch (ex) { errores.push(`${id}: la traza no se puede ejecutar: ${String(ex.stderr || ex.message).trim().split('\n').pop()}`); }
  }
  for (const err of [...new Set(errores)]) console.log(`- ${err}`);
  console.log(errores.length ? `✗ ${errores.length} problema(s)` : `✓ ${Object.keys(entradas).length} recorridos correctos`);
  process.exit(errores.length ? 1 : 0);
}
