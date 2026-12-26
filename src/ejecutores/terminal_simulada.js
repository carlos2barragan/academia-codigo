// Una terminal de Linux en miniatura: entiende las órdenes básicas de bash sobre un disco que solo existe en
// memoria. No lanza ningún programa ni toca los archivos del equipo, así que también funciona en el iPhone.
// Partes: lexer (texto → piezas), parser (piezas → árbol), órdenes (ORDENES) y Terminal (ejecuta el árbol).

const CASA = '/home/ana';
const TOPE = { pasos: 3000, archivo: 100_000, salida: 200_000, codigo: 20_000, anidado: 8 };

// Fallo: la terminal para y se lo cuenta al estudiante. Salir: la orden exit.
class Fallo extends Error {}
class Salir extends Error { constructor(code) { super('exit'); this.code = code; this.out = ''; } }

// ── Lexer ─────────────────────────────────────────────────
// Una palabra es una lista de trozos: { lit, q } texto, { v, q } variable, { cmd, q } $(orden). q = entre comillas.
function lexer(src) {
  const toks = [];
  let i = 0, partes = null, ini = 0;
  const lit = (s, q) => {
    partes ??= [];
    const u = partes.at(-1);
    if (u && u.lit !== undefined && u.q === q) u.lit += s; else partes.push({ lit: s, q });
  };
  const cierra = () => { if (partes) toks.push({ w: partes, ini, fin: i }); partes = null; };
  const op = (v) => { cierra(); toks.push({ op: v, ini: i, fin: i + v.length }); i += v.length; };
  const dolar = (q) => {
    if (src.startsWith('$((', i)) throw new Fallo('Las cuentas con $(( )) no están en esta terminal de práctica.');
    if (src[i + 1] === '(') {
      let n = 1, j = i + 2, com = null;
      for (; j < src.length && n; j++) {
        const ch = src[j];
        if (com) { if (ch === com) com = null; } else if (ch === '"' || ch === "'") com = ch; else if (ch === '(') n++; else if (ch === ')') n--;
      }
      if (n) throw new Fallo('Te falta cerrar el paréntesis de $( ).');
      (partes ??= []).push({ cmd: src.slice(i + 2, j - 1), q });
      i = j;
      return;
    }
    const m = src.slice(i).match(/^\$(?:\{([A-Za-z_]\w*|\d|[@#?])\}|([A-Za-z_]\w*|\d|[@#?]))/);
    if (m) { (partes ??= []).push({ v: m[1] ?? m[2], q }); i += m[0].length; return; }
    if (src[i + 1] === '{') throw new Fallo('Dentro de ${ } aquí solo va el nombre de una variable.');
    lit('$', q); i++;
  };
  while (i < src.length) {
    const ch = src[i];
    if (!partes) ini = i;
    if (ch === '\\') {
      if (src[i + 1] === '\n') { i += 2; continue; }
      lit(src[i + 1] ?? '', true); i += 2;
    } else if (ch === "'") {
      const j = src.indexOf("'", i + 1);
      if (j === -1) throw new Fallo('Te falta cerrar unas comillas simples (\').');
      lit(src.slice(i + 1, j), true); i = j + 1;
    } else if (ch === '"') {
      lit('', true); i++;
      while (src[i] !== '"') {
        if (i >= src.length) throw new Fallo('Te falta cerrar unas comillas dobles (").');
        if (src[i] === '\\' && '$"\\`'.includes(src[i + 1] ?? ' ')) { lit(src[i + 1], true); i += 2; }
        else if (src[i] === '$') dolar(true);
        else if (src[i] === '`') throw new Fallo('En lugar de `orden`, usa $(orden).');
        else lit(src[i++], true);
      }
      i++;
    } else if (ch === '$') dolar(false);
    else if (ch === '`') throw new Fallo('En lugar de `orden`, usa $(orden).');
    else if (ch === '\n') op('\n');
    else if (/\s/.test(ch)) { cierra(); i++; }
    else if (ch === '#' && !partes) { while (i < src.length && src[i] !== '\n') i++; }
    else if (!partes && src.startsWith('2>&1', i)) op('2>&1');
    else if (!partes && src.startsWith('2>', i)) op('2>');
    else if (src.startsWith('||', i) || src.startsWith('&&', i) || src.startsWith('>>', i)) op(src.slice(i, i + 2));
    else if (src.startsWith('<<', i)) throw new Fallo('Los textos con << no están en esta terminal: usa echo y >.');
    else if ('|;><'.includes(ch)) op(ch);
    else if ('&()'.includes(ch)) throw new Fallo(`El símbolo ${ch} suelto no está en esta terminal de práctica.${ch === '&' ? ' ¿Querías escribir &&?' : ''}`);
    else { lit(ch, false); i++; }
  }
  cierra();
  return toks;
}

// ── Parser ────────────────────────────────────────────────
const RESERVADAS = new Set(['for', 'do', 'done', 'if', 'then', 'elif', 'else', 'fi', 'while', 'until', 'case', 'function']);

function parser(src) {
  const toks = lexer(src);
  let p = 0;
  const es = (v) => toks[p]?.op === v;
  const clave = () => { const w = toks[p]?.w; return w?.length === 1 && w[0].q === false && RESERVADAS.has(w[0].lit) ? w[0].lit : null; };
  const separadores = () => { while (es(';') || es('\n')) p++; };
  const exige = (k) => { separadores(); if (clave() !== k) throw new Fallo(`Falta la palabra "${k}".`); p++; };
  const redirecciones = (cmd) => {
    while (toks[p]?.op && ['>', '>>', '<', '2>', '2>&1'].includes(toks[p].op)) {
      const o = toks[p++].op;
      if (o === '2>&1') { cmd.redir.push({ o }); continue; }
      if (!toks[p]?.w) throw new Fallo(`Después de ${o} va el nombre de un archivo.`);
      cmd.redir.push({ o, w: toks[p++].w });
    }
  };
  function lista(hasta = []) {
    const r = [];
    for (separadores(); p < toks.length && !hasta.includes(clave()); separadores()) {
      const ini = toks[p].ini, n = cadena();
      r.push({ ...n, texto: src.slice(ini, toks[p - 1].fin) });
      if (p < toks.length && !es(';') && !es('\n') && !hasta.includes(clave())) throw new Fallo('No entiendo esa línea: revisa los símbolos.');
    }
    return r;
  }
  function cadena() {
    const pasos = [{ une: null, tubo: tuberia() }];
    while (es('&&') || es('||')) { const une = toks[p++].op; while (es('\n')) p++; pasos.push({ une, tubo: tuberia() }); }
    return { pasos };
  }
  function tuberia() {
    const cmds = [orden()];
    while (es('|')) { p++; while (es('\n')) p++; cmds.push(orden()); }
    return cmds;
  }
  function orden() {
    const k = clave();
    const cmd = { tipo: 'simple', palabras: [], redir: [] };
    if (k === 'for') {
      p++;
      const nombre = toks[p]?.w?.[0]?.lit;
      if (!/^[A-Za-z_]\w*$/.test(nombre || '')) throw new Fallo('Después de for va el nombre de una variable: for archivo in *.txt');
      p++;
      if (toks[p]?.w?.[0]?.lit !== 'in') throw new Fallo('Al for le falta la palabra in: for archivo in *.txt');
      p++;
      while (toks[p]?.w) cmd.palabras.push(toks[p++].w);
      exige('do');
      Object.assign(cmd, { tipo: 'for', nombre, cuerpo: lista(['done']) });
      exige('done');
    } else if (k === 'if') {
      p++;
      Object.assign(cmd, { tipo: 'if', ramas: [], sino: null });
      for (;;) {
        const si = lista(['then']); exige('then');
        cmd.ramas.push({ si, haz: lista(['elif', 'else', 'fi']) });
        if (clave() !== 'elif') break;
        p++;
      }
      if (clave() === 'else') { p++; cmd.sino = lista(['fi']); }
      exige('fi');
    } else if (k) throw new Fallo(['while', 'until', 'case', 'function'].includes(k) ? `"${k}" no está en esta terminal de práctica.` : `La palabra "${k}" está fuera de sitio.`);
    redirecciones(cmd);
    if (cmd.tipo === 'simple') {
      while (toks[p]?.w) { cmd.palabras.push(toks[p++].w); redirecciones(cmd); }
      if (!cmd.palabras.length && !cmd.redir.length) throw new Fallo(p < toks.length ? `Falta una orden antes de ${toks[p].op === '\n' ? 'terminar la línea' : toks[p].op}.` : 'La línea termina a medias: falta una orden.');
    }
    return cmd;
  }
  const r = lista();
  if (p < toks.length) throw new Fallo(`La palabra "${clave()}" está fuera de sitio.`);
  return r;
}

// ── Ayudas de las órdenes ─────────────────────────────────
const lineas = (t) => { const l = t.split('\n'); if (l.at(-1) === '') l.pop(); return l; };
const junta = (l) => l.map((x) => x + '\n').join('');
const bien = (out = '') => ({ code: 0, out, err: '' });
const mal = (err, code = 1, out = '') => ({ code, out, err: err + '\n' });
const compara = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const escapa = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Opciones cortas, sueltas o juntas (-la). `conValor` son las que llevan un dato (-n 5 o -n5).
function opciones(nombre, args, sueltas, conValor = '') {
  const f = new Set(), v = {}, pos = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--') { pos.push(...args.slice(i + 1)); break; }
    if (a[0] !== '-' || a === '-') { pos.push(a); continue; }
    if (a.startsWith('--')) throw new Fallo(`${nombre}: aquí se usan las opciones cortas (una letra), no ${a}.`);
    for (let j = 1; j < a.length; j++) {
      if (sueltas.includes(a[j])) f.add(a[j]);
      else if (conValor.includes(a[j])) {
        const dato = a.slice(j + 1) || args[++i];
        if (dato === undefined) throw new Fallo(`${nombre}: option requires an argument -- '${a[j]}'`);
        v[a[j]] = dato;
        break;
      } else throw new Fallo(`${nombre}: invalid option -- '${a[j]}'\n(Esa opción no existe o no está en esta terminal de práctica.)`);
    }
  }
  return { f, v, pos };
}

// Un patrón de nombres (*.txt) como expresión regular. La barra invertida protege el carácter siguiente.
function patronNombre(p) {
  let r = '';
  for (let i = 0; i < p.length; i++) {
    if (p[i] === '\\') r += escapa(p[++i] ?? '');
    else r += p[i] === '*' ? '.*' : p[i] === '?' ? '.' : escapa(p[i]);
  }
  return new RegExp(`^${r}$`);
}

// grep sin -E: + ? | ( ) { } son letras normales, y con \ delante son especiales. Con -E, al revés.
function patronGrep(texto, { f }) {
  let r = texto;
  if (f.has('F')) r = escapa(texto);
  else if (!f.has('E')) r = texto.replace(/\\?[+?|(){}]/g, (m) => (m.length === 2 ? m[1] : `\\${m}`));
  if (f.has('w')) r = `(?<![\\p{L}\\d_])(?:${r})(?![\\p{L}\\d_])`;
  try { return new RegExp(r, f.has('w') ? (f.has('i') ? 'iu' : 'u') : f.has('i') ? 'i' : ''); } catch { throw new Fallo(`grep: no entiendo el patrón "${texto}"`); }
}

const permisos = (n) => (n.d ? 'd' : '-') + [6, 3, 0].map((s) => ((n.m >> s) & 4 ? 'r' : '-') + ((n.m >> s) & 2 ? 'w' : '-') + ((n.m >> s) & 1 ? 'x' : '-')).join('');
const peso = (n) => (n.d ? 4096 : bytes(n.t));
function bytes(t) { let n = 0; for (const c of t) { const p = c.codePointAt(0); n += p < 128 ? 1 : p < 2048 ? 2 : p < 65536 ? 3 : 4; } return n; }

// Lee los archivos dados o, si no hay, lo que llega por la tubería.
function entradas(T, nombre, pos, entrada) {
  if (!pos.length) {
    if (entrada === null) throw new Fallo(`${nombre} se queda esperando texto: dile qué archivo leer.`);
    return { textos: [{ n: '', t: entrada }], err: '' };
  }
  const textos = []; let err = '';
  for (const n of pos) {
    const x = n === '-' ? { t: entrada ?? '' } : T.nodo(n);
    if (!x) err += `${nombre}: ${n}: No such file or directory\n`;
    else if (x.d) err += `${nombre}: ${n}: Is a directory\n`;
    else textos.push({ n, t: x.t });
  }
  return { textos, err };
}
const fin = (out, err) => ({ code: err ? 1 : 0, out, err });

function copiaNodo(n) { return n.d ? { d: new Map([...n.d].map(([k, x]) => [k, copiaNodo(x)])), m: n.m } : { ...n }; }

function extremo(nombre, args, desdeElFinal, T, entrada) {
  const { v, pos, f } = opciones(nombre, args.map((a) => (/^-\d+$/.test(a) ? `-n${a.slice(1)}` : a)), desdeElFinal ? 'f' : '', 'n');
  if (f.has('f')) throw new Fallo('tail -f se queda esperando líneas nuevas para siempre (se sale con Ctrl + C). Aquí usa tail sin -f.');
  const crudo = v.n ?? '10', n = Number(crudo);
  if (!Number.isInteger(n)) return mal(`${nombre}: invalid number of lines: '${crudo}'`);
  const { textos, err } = entradas(T, nombre, pos, entrada);
  const corta = (l) => (!desdeElFinal ? l.slice(0, n) : crudo[0] === '+' ? l.slice(Math.max(0, n - 1)) : n === 0 ? [] : l.slice(-Math.abs(n)));
  return fin(textos.map((x, i) => (textos.length > 1 ? `${i ? '\n' : ''}==> ${x.n} <==\n` : '') + junta(corta(lineas(x.t)))).join(''), err);
}

function copiarOMover(nombre, args, T) {
  const { f, pos } = opciones(nombre, args, nombre === 'cp' ? 'rRafv' : 'fv');
  if (!pos.length) return mal(`${nombre}: missing file operand`);
  if (pos.length === 1) return mal(`${nombre}: missing destination file operand after '${pos[0]}'`);
  const destino = pos.pop(), aCarpeta = Boolean(T.nodo(destino)?.d);
  if (pos.length > 1 && !aCarpeta) return mal(`${nombre}: target '${destino}' is not a directory`);
  let err = '';
  for (const o of pos) {
    const n = T.nodo(o);
    if (!n) { err += `${nombre}: cannot stat '${o}': No such file or directory\n`; continue; }
    if (n.d && nombre === 'cp' && !['r', 'R', 'a'].some((x) => f.has(x))) { err += `cp: -r not specified; omitting directory '${o}'\n`; continue; }
    const de = T.abs(o), a = aCarpeta ? `${T.abs(destino)}/${de.split('/').at(-1)}`.replace('//', '/') : T.abs(destino);
    if (de === a) { err += `${nombre}: '${o}' and '${destino}' are the same file\n`; continue; }
    if (n.d && `${a}/`.startsWith(`${de}/`)) { err += `${nombre}: cannot ${nombre === 'cp' ? 'copy' : 'move'} a directory, '${o}', into itself, '${destino}'\n`; continue; }
    if (!aCarpeta && destino.endsWith('/') && !n.d) { err += `${nombre}: cannot create regular file '${destino}': Not a directory\n`; continue; }
    const previo = T.nodo(a);
    if (previo && Boolean(previo.d) !== Boolean(n.d)) { err += `${nombre}: cannot overwrite '${a}'\n`; continue; }
    const e = T.pon(a, nombre === 'cp' ? copiaNodo(n) : n) || (nombre === 'mv' && T.quita(de));
    if (e) err += `${nombre}: cannot ${nombre === 'cp' ? 'create' : 'move to'} '${destino}': ${e}\n`;
  }
  return fin('', err);
}

function prueba(args, T) {
  if (args[0] === '!') return !prueba(args.slice(1), T);
  const [a, b, c] = args;
  if (args.length === 0) return false;
  if (args.length === 1) return a !== '';
  if (args.length === 2) {
    const n = T.nodo(b);
    const U = { '-f': () => n && !n.d, '-d': () => n?.d, '-e': () => n, '-x': () => n && n.m & 0o100, '-s': () => n && (n.d || n.t), '-z': () => b === '', '-n': () => b !== '' };
    if (U[a]) return Boolean(U[a]());
  }
  if (args.length === 3) {
    const D = { '=': () => a === c, '==': () => a === c, '!=': () => a !== c };
    if (D[b]) return D[b]();
    const N = { '-eq': (x, y) => x === y, '-ne': (x, y) => x !== y, '-lt': (x, y) => x < y, '-le': (x, y) => x <= y, '-gt': (x, y) => x > y, '-ge': (x, y) => x >= y };
    if (N[b]) {
      if (![a, c].every((x) => /^-?\d+$/.test(x))) throw new Fallo(`[: ${/^-?\d+$/.test(a) ? c : a}: integer expression expected`);
      return N[b](Number(a), Number(c));
    }
  }
  throw new Fallo('[: no entiendo esa condición. Ejemplos: [ -f archivo ], [ "$a" = "hola" ]. Deja un espacio a cada lado de los corchetes.');
}

// ── Las órdenes. Reciben (argumentos, terminal, entrada de la tubería o null, ¿sale a la pantalla?) ──
const ORDENES = {
  pwd: (a, T) => bien(T.cwd + '\n'),
  cd(args, T) {
    if (args.length > 1) return mal('bash: cd: too many arguments');
    const d = args[0] === '-' ? T.anterior : args[0] ?? CASA, n = T.nodo(d);
    if (!n) return mal(`bash: cd: ${d}: No such file or directory`);
    if (!n.d) return mal(`bash: cd: ${d}: Not a directory`);
    const antes = T.cwd;
    T.cwd = T.abs(d); T.anterior = antes;
    return bien(args[0] === '-' ? T.cwd + '\n' : '');
  },
  ls(args, T, _, pantalla) {
    const { f, pos } = opciones('ls', args, 'laA1hrRFd');
    let err = '';
    const una = (n, x) => (f.has('l') ? `${permisos(x)} 1 ana ana ${String(peso(x)).padStart(5)} ene 15 09:00 ${n}` : n + (f.has('F') && x.d ? '/' : ''));
    const pinta = (pares) => {
      const l = pares.sort((x, y) => compara(x[0], y[0])).map(([n, x]) => una(n, x));
      if (f.has('r')) l.reverse();
      return f.has('l') || f.has('1') || !pantalla ? junta(l) : l.length ? l.join('  ') + '\n' : '';
    };
    const sueltos = [], carpetas = [];
    for (const n of pos.length ? pos : ['.']) {
      const x = T.nodo(n);
      if (!x) err += `ls: cannot access '${n}': No such file or directory\n`;
      else if (x.d && !f.has('d')) carpetas.push([n, x]); else sueltos.push([n, x]);
    }
    const bloques = [];
    if (sueltos.length) bloques.push(pinta(sueltos));
    const carpeta = ([n, x], titulo) => {
      const pares = [...x.d].filter(([k]) => f.has('a') || f.has('A') || k[0] !== '.');
      if (f.has('a')) pares.push(['.', x], ['..', T.nodo(`${n}/..`)]);
      bloques.push((titulo ? `${n}:\n` : '') + (f.has('l') ? `total ${pares.length * 4}\n` : '') + pinta(pares));
      if (f.has('R')) for (const [k, h] of [...x.d].sort((a, b) => compara(a[0], b[0]))) if (h.d && (k[0] !== '.' || f.has('a'))) carpeta([`${n}/${k}`, h], true);
    };
    for (const c of carpetas) carpeta(c, carpetas.length + sueltos.length > 1 || f.has('R'));
    return { code: err ? 2 : 0, out: bloques.join('\n'), err };
  },
  mkdir(args, T) {
    const { f, pos } = opciones('mkdir', args, 'pv');
    if (!pos.length) return mal('mkdir: missing operand');
    let err = '';
    for (const d of pos) {
      const ruta = T.abs(d);
      if (T.nodo(ruta)) { if (!f.has('p') || !T.nodo(ruta).d) err += `mkdir: cannot create directory '${d}': File exists\n`; continue; }
      const partes = ruta.split('/').slice(1);
      for (let i = f.has('p') ? 1 : partes.length; i <= partes.length; i++) {
        const r = '/' + partes.slice(0, i).join('/');
        if (T.nodo(r)?.d) continue;
        const e = T.pon(r, { d: new Map(), m: 0o755 });
        if (e) { err += `mkdir: cannot create directory '${d}': ${e}\n`; break; }
      }
    }
    return fin('', err);
  },
  rmdir(args, T) {
    let err = '';
    for (const d of opciones('rmdir', args, '').pos) {
      const n = T.nodo(d);
      const e = !n ? 'No such file or directory' : !n.d ? 'Not a directory' : n.d.size ? 'Directory not empty' : T.quita(T.abs(d));
      if (e) err += `rmdir: failed to remove '${d}': ${e}\n`;
    }
    return fin('', err);
  },
  touch(args, T) {
    const { pos } = opciones('touch', args, '');
    if (!pos.length) return mal('touch: missing file operand');
    let err = '';
    for (const a of pos) { const e = !T.nodo(a) && T.escribe(a, ''); if (e) err += `touch: cannot touch '${a}': ${e}\n`; }
    return fin('', err);
  },
  rm(args, T) {
    const { f, pos } = opciones('rm', args, 'rRfv');
    if (!pos.length) return f.has('f') ? bien() : mal('rm: missing operand');
    let err = '';
    for (const a of pos) {
      const n = T.nodo(a), ruta = T.abs(a);
      if (!n) { if (!f.has('f')) err += `rm: cannot remove '${a}': No such file or directory\n`; continue; }
      if (n.d && !f.has('r') && !f.has('R')) { err += `rm: cannot remove '${a}': Is a directory\n`; continue; }
      if (ruta === '/') { err += "rm: it is dangerous to operate recursively on '/'\n"; continue; }
      if (`${T.cwd}/`.startsWith(`${ruta}/`)) { err += `rm: refusing to remove '${a}': you are inside it\n`; continue; }
      const e = T.quita(ruta);
      if (e) err += `rm: cannot remove '${a}': ${e}\n`;
    }
    return fin('', err);
  },
  cp: (args, T) => copiarOMover('cp', args, T),
  mv: (args, T) => copiarOMover('mv', args, T),
  echo(args) {
    let a = args, salto = '\n', especial = false;
    while (/^-[neE]+$/.test(a[0] || '')) { if (a[0].includes('n')) salto = ''; if (a[0].includes('e')) especial = true; a = a.slice(1); }
    const t = a.join(' ');
    return bien((especial ? t.replace(/\\n/g, '\n').replace(/\\t/g, '\t') : t) + salto);
  },
  cat(args, T, entrada) {
    const { f, pos } = opciones('cat', args, 'n');
    const { textos, err } = entradas(T, 'cat', pos, entrada);
    const t = textos.map((x) => x.t).join('');
    return fin(f.has('n') ? junta(lineas(t).map((l, i) => `${String(i + 1).padStart(6)}\t${l}`)) : t, err);
  },
  head: (args, T, e) => extremo('head', args, false, T, e),
  tail: (args, T, e) => extremo('tail', args, true, T, e),
  wc(args, T, entrada) {
    const { f, pos } = opciones('wc', args, 'lwc');
    const { textos, err } = entradas(T, 'wc', pos, entrada);
    const que = ['l', 'w', 'c'].filter((x) => !f.size || f.has(x));
    const cuenta = (t) => ({ l: t.split('\n').length - 1, w: t.split(/\s+/).filter(Boolean).length, c: bytes(t) });
    const filas = textos.map((x) => ({ n: x.n, ...cuenta(x.t) }));
    if (filas.length > 1) filas.push(filas.reduce((s, x) => ({ n: 'total', l: s.l + x.l, w: s.w + x.w, c: s.c + x.c })));
    const ancho = que.length === 1 && filas.length === 1 ? 0 : String(Math.max(0, ...filas.map((x) => x.c))).length;
    return fin(junta(filas.map((x) => que.map((q) => String(x[q]).padStart(ancho)).join(' ') + (x.n ? ` ${x.n}` : ''))), err);
  },
  grep(args, T, entrada) {
    const o = opciones('grep', args, 'incvrRlEFwhoH', 'e'), { f, v } = o;
    const pos = [...o.pos], patron = v.e ?? pos.shift();
    if (patron === undefined) throw new Fallo('grep: falta lo que buscas. Ejemplo: grep "error" registro.txt');
    const re = patronGrep(patron, o), recursivo = f.has('r') || f.has('R');
    let textos = [], err = '';
    if (recursivo) {
      const baja = (n, x) => { if (!x.d) textos.push({ n, t: x.t }); else for (const [k, h] of x.d) baja(`${n.replace(/\/$/, '')}/${k}`, h); };
      for (const n of pos.length ? pos : ['.']) { const x = T.nodo(n); if (x) baja(n, x); else err += `grep: ${n}: No such file or directory\n`; }
      if (!pos.length) textos = textos.map((x) => ({ ...x, n: x.n.replace(/^\.\//, '') }));
    } else ({ textos, err } = entradas(T, 'grep', pos, entrada));
    const conNombre = !f.has('h') && (f.has('H') || recursivo || pos.length > 1);
    let hay = false; const sale = [];
    for (const { n, t } of textos) {
      const van = lineas(t).map((l, i) => [i + 1, l]).filter(([, l]) => re.test(l) !== f.has('v'));
      if (van.length) hay = true;
      const pre = conNombre ? `${n}:` : '';
      if (f.has('l')) { if (van.length) sale.push(n); } else if (f.has('c')) sale.push(pre + van.length);
      else for (const [i, l] of van) {
        const trozos = f.has('o') && !f.has('v') ? [...l.matchAll(new RegExp(re.source, `${re.flags}g`))].map((m) => m[0]).filter(Boolean) : [l];
        for (const x of trozos) sale.push(`${pre}${f.has('n') ? `${i}:` : ''}${x}`);
      }
    }
    return { code: err ? 2 : hay ? 0 : 1, out: junta(sale), err };
  },
  sort(args, T, entrada) {
    const { f, v, pos } = opciones('sort', args, 'nruf', 'kt');
    const { textos, err } = entradas(T, 'sort', pos, entrada);
    const k = v.k && Number.parseInt(v.k, 10);
    if (v.k && !(k > 0)) return mal(`sort: invalid number at field start: '${v.k}'`);
    const campo = (l) => (!k ? l : (v.t ? l.split(v.t) : l.trim().split(/\s+/)).slice(k - 1).join(v.t || ' '));
    const llave = (l) => { const c = campo(l); return f.has('n') || /n/.test(v.k || '') ? Number.parseFloat(c) || 0 : f.has('f') ? c.toUpperCase() : c; };
    const inversa = f.has('r') || /r/.test(v.k || '');
    let l = textos.flatMap((x) => lineas(x.t)).sort((a, b) => compara(llave(a), llave(b)) || (f.has('u') ? 0 : compara(a, b)));
    if (f.has('u')) l = l.filter((x, i) => !i || compara(llave(x), llave(l[i - 1])));
    return fin(junta(inversa ? l.reverse() : l), err);
  },
  uniq(args, T, entrada) {
    const { f, pos } = opciones('uniq', args, 'cdu');
    const { textos, err } = entradas(T, 'uniq', pos.slice(0, 1), entrada);
    const g = [];
    for (const l of textos.flatMap((x) => lineas(x.t))) { if (g.at(-1)?.l === l) g.at(-1).n++; else g.push({ l, n: 1 }); }
    const van = g.filter((x) => (!f.has('d') || x.n > 1) && (!f.has('u') || x.n === 1));
    return fin(junta(van.map((x) => (f.has('c') ? `${String(x.n).padStart(7)} ${x.l}` : x.l))), err);
  },
  cut(args, T, entrada) {
    const { v, pos } = opciones('cut', args, '', 'df');
    if (!/^\d+(-\d*)?(,\d+(-\d*)?)*$/.test(v.f || '')) return mal('cut: you must specify a list of fields (por ejemplo: cut -d "," -f 1)');
    const { textos, err } = entradas(T, 'cut', pos, entrada), sep = v.d ?? '\t';
    if (sep.length !== 1) return mal('cut: the delimiter must be a single character');
    const rangos = v.f.split(',').map((r) => { const [a, b] = r.split('-'); return [Number(a), b === undefined ? Number(a) : Number(b) || Infinity]; });
    const corta = (l) => (l.includes(sep) ? l.split(sep).filter((_, i) => rangos.some(([a, b]) => i + 1 >= a && i + 1 <= b)).join(sep) : l);
    return fin(junta(textos.flatMap((x) => lineas(x.t)).map(corta)), err);
  },
  find(args, T) {
    const desde = [], filtros = []; let borra = false, i = 0, err = '';
    while (i < args.length && args[i][0] !== '-') desde.push(args[i++]);
    for (; i < args.length; i++) {
      const o = args[i];
      if (o === '-delete') { if (i !== args.length - 1) throw new Fallo('find: -delete va al final. Delante borraría sin filtrar.'); borra = true; continue; }
      if (o === '-print') continue;
      if (!['-name', '-iname', '-type'].includes(o)) throw new Fallo(`find: ${o} no está en esta terminal de práctica. Puedes usar -name, -iname, -type y -delete.`);
      const dato = args[++i];
      if (dato === undefined) return mal(`find: missing argument to '${o}'`);
      if (o === '-type') { if (!['f', 'd'].includes(dato)) return mal(`find: Unknown argument to -type: ${dato}`); filtros.push((n, x) => Boolean(x.d) === (dato === 'd')); }
      else { const re = patronNombre(o === '-iname' ? dato.toLowerCase() : dato); filtros.push((n) => re.test(o === '-iname' ? n.toLowerCase() : n)); }
    }
    const sale = [];
    const baja = (ruta, x) => {
      if (x.d) for (const [k, h] of [...x.d].sort((a, b) => compara(a[0], b[0]))) if (borra) baja(`${ruta.replace(/\/$/, '')}/${k}`, h);
      if (filtros.every((f) => f(ruta.split('/').filter(Boolean).at(-1) || '/', x))) {
        if (!borra) sale.push(ruta);
        else if (ruta !== '.') { const e = x.d?.size ? 'Directory not empty' : T.quita(T.abs(ruta)); if (e) err += `find: cannot delete '${ruta}': ${e}\n`; }
      }
      if (x.d && !borra) for (const [k, h] of [...x.d].sort((a, b) => compara(a[0], b[0]))) baja(`${ruta.replace(/\/$/, '')}/${k}`, h);
    };
    for (const d of desde.length ? desde : ['.']) { const x = T.nodo(d); if (x) baja(d, x); else err += `find: '${d}': No such file or directory\n`; }
    return fin(junta(sale), err);
  },
  chmod(args, T) {
    const recursivo = args[0] === '-R';
    const [modo, ...pos] = recursivo ? args.slice(1) : args;
    if (!modo || !pos.length) return mal('chmod: missing operand');
    const cambia = (m, d) => {
      if (/^[0-7]{3,4}$/.test(modo)) return Number.parseInt(modo, 8) & 0o777;
      for (const parte of modo.split(',')) {
        const x = parte.match(/^([ugoa]*)([+=-])([rwxX]*)$/);
        if (!x) return null;
        const quien = !x[1] || x[1].includes('a') ? 'ugo' : x[1];
        let bits = 0;
        for (const l of x[3]) bits |= { r: 4, w: 2, x: 1, X: d ? 1 : 0 }[l];
        for (const q of quien) {
          const s = { u: 6, g: 3, o: 0 }[q];
          m = x[2] === '+' ? m | (bits << s) : x[2] === '-' ? m & ~(bits << s) : (m & ~(7 << s)) | (bits << s);
        }
      }
      return m;
    };
    let err = '';
    const aplica = (n) => { n.m = cambia(n.m, n.d); if (recursivo && n.d) n.d.forEach(aplica); };
    if (cambia(0, false) === null) return mal(`chmod: invalid mode: '${modo}'`);
    for (const a of pos) {
      const n = T.nodo(a);
      if (!n) err += `chmod: cannot access '${a}': No such file or directory\n`;
      else if (!T.mia(T.abs(a))) err += `chmod: changing permissions of '${a}': Operation not permitted\n`;
      else aplica(n);
    }
    return fin('', err);
  },
  export(args, T) {
    for (const a of args) {
      const [, n, , val] = a.match(/^([A-Za-z_]\w*)(=([\s\S]*))?$/) || [];
      if (!n) return mal(`bash: export: '${a}': not a valid identifier`);
      if (val !== undefined) T.vars.set(n, val);
      T.exportadas.add(n);
    }
    return bien();
  },
  env: (args, T) => bien(junta([...T.exportadas].filter((n) => T.vars.has(n)).map((n) => `${n}=${T.vars.get(n)}`))),
  bash(args, T, entrada) {
    if (!args.length) return bien();
    const n = T.nodo(args[0]);
    if (!n) return mal(`bash: ${args[0]}: No such file or directory`, 127);
    if (n.d) return mal(`bash: ${args[0]}: Is a directory`, 126);
    return T.guion(n.t, args, entrada);
  },
  exit(args, T) { throw new Salir(args[0] === undefined ? T.code : Number(args[0]) || 0); },
  whoami: () => bien('ana\n'),
  true: () => bien(), false: () => ({ code: 1, out: '', err: '' }), clear: () => bien(),
  test: (args, T) => ({ code: prueba(args, T) ? 0 : 1, out: '', err: '' }),
  '['(args, T) { if (args.at(-1) !== ']') throw new Fallo('[: falta el corchete de cierre, con un espacio delante: [ -f archivo ]'); return ORDENES.test(args.slice(0, -1), T); },
  '[['(args, T) { if (args.at(-1) !== ']]') throw new Fallo('[[: faltan los corchetes de cierre, con un espacio delante.'); return ORDENES.test(args.slice(0, -1), T); },
};
ORDENES.sh = ORDENES.bash;

const AJENAS = {
  nano: 'Los editores no funcionan aquí. Crea archivos con echo "texto" > archivo.', vim: 'Los editores no funcionan aquí. Crea archivos con echo "texto" > archivo.',
  code: 'Los editores no funcionan aquí. Crea archivos con echo "texto" > archivo.', sudo: 'Aquí no hace falta sudo: todo lo que necesitas está en tu carpeta.',
  man: 'El manual no está aquí. La lección del reto explica las opciones que necesitas.', git: 'Git tiene su propia ruta en Forja.',
  dir: 'En Linux se usa ls.', cls: 'En Linux se usa clear.', del: 'En Linux se usa rm.', copy: 'En Linux se usa cp.', move: 'En Linux se usa mv.', type: 'En Linux se usa cat.',
};
const EXPLICA = [
  [/No such file or directory/, 'No existe con ese nombre en esta carpeta. Comprueba dónde estás con pwd y qué hay con ls.'],
  [/Not a directory|not a directory/, 'Eso es un archivo, no una carpeta.'],
  [/Is a directory|-r not specified/, 'Eso es una carpeta: para copiarla o borrarla entera hace falta -r.'],
  [/File exists/, 'Ya existe. Con mkdir -p no se queja.'],
  [/not empty/, 'La carpeta tiene cosas dentro.'],
  [/Permission denied/, 'No tienes permiso. Si es un script tuyo, dale permiso de ejecución con chmod +x.'],
  [/command not found/, 'Esa orden no existe o no está en esta terminal de práctica. Revisa cómo está escrita.'],
];
const conExplicacion = (err) => { const e = EXPLICA.find(([re]) => re.test(err)); return err.trim() + (e ? `\n(${e[1]})` : ''); };

// ── La terminal ───────────────────────────────────────────
class Terminal {
  // `disco`: { 'ruta desde la casa': 'texto' }, con "carpeta/" para una carpeta vacía o { t, m } para fijar permisos.
  constructor(disco = {}) {
    this.raiz = { d: new Map(), m: 0o755 };
    this.cwd = this.anterior = CASA;
    this.vars = new Map([['HOME', CASA], ['USER', 'ana'], ['PATH', '/usr/local/bin:/usr/bin:/bin']]);
    this.exportadas = new Set(this.vars.keys());
    this.args = ['bash'];
    this.code = 0; this.tolera = 0; this.nivel = 0;
    this.comun = { pasos: 0, salida: '', usadas: [] };
    for (const c of ['/etc', '/tmp', CASA]) this.siembra(c, null);
    this.siembra('/etc/hostname', 'forja\n');
    for (const [r, x] of Object.entries(disco)) this.siembra(`${CASA}/${r}`, r.endsWith('/') ? null : x);
  }
  siembra(ruta, x) {
    const partes = ruta.split('/').filter(Boolean), ultimo = x === null ? null : partes.pop();
    let n = this.raiz;
    for (const p of partes) { if (!n.d.has(p)) n.d.set(p, { d: new Map(), m: 0o755 }); n = n.d.get(p); }
    if (ultimo) n.d.set(ultimo, typeof x === 'string' ? { t: x, m: 0o644 } : { ...x });
  }

  // Rutas y disco. Las funciones que escriben devuelven el texto del error, o '' si todo fue bien.
  abs(r) {
    const p = [];
    for (const x of (r[0] === '/' ? r : `${this.cwd}/${r}`).split('/')) { if (x === '..') p.pop(); else if (x && x !== '.') p.push(x); }
    return '/' + p.join('/');
  }
  nodo(r) {
    if (r === '') return null;
    let n = this.raiz;
    for (const p of this.abs(r).split('/').filter(Boolean)) { n = n.d?.get(p); if (!n) return null; }
    return r.endsWith('/') && !n.d ? null : n;
  }
  mia(ruta) { return ruta.startsWith(`${CASA}/`) || ruta.startsWith('/tmp/'); }
  pon(r, n) {
    const ruta = this.abs(r), corte = ruta.lastIndexOf('/'), padre = this.nodo(ruta.slice(0, corte) || '/');
    if (!padre) return 'No such file or directory';
    if (!padre.d) return 'Not a directory';
    if (!this.mia(ruta)) return 'Permission denied';
    padre.d.set(ruta.slice(corte + 1), n);
    return '';
  }
  quita(ruta) {
    if (!this.mia(ruta)) return 'Permission denied';
    const corte = ruta.lastIndexOf('/');
    this.nodo(ruta.slice(0, corte)).d.delete(ruta.slice(corte + 1));
    return '';
  }
  escribe(r, texto, sumar = false) {
    if (r === '/dev/null') return '';
    const n = this.nodo(r);
    if (n?.d || r.endsWith('/')) return 'Is a directory';
    const t = (sumar && n ? n.t : '') + texto;
    if (t.length > TOPE.archivo) throw new Fallo('Ese archivo se hace demasiado grande para esta terminal.');
    if (!n) return this.pon(r, { t, m: 0o644 });
    if (!this.mia(this.abs(r))) return 'Permission denied';
    n.t = t;
    return '';
  }

  // De palabra a argumentos: variables, $(orden), ~ y nombres con * o ?.
  valor(n) {
    if (n === '?') return String(this.code);
    if (n === '#') return String(this.args.length - 1);
    if (n === '@') return this.args.slice(1).join(' ');
    return (/^\d$/.test(n) ? this.args[Number(n)] : this.vars.get(n)) ?? '';
  }
  sustituye(src) {
    const s = this.hija();
    const r = s.hastaSalir(parser(src));
    this.code = r.code;
    return r.out.replace(/\n+$/, '');
  }
  campos(partes) {
    const van = []; let c = null; // c: { s: texto, p: patrón, g: ¿tiene comodines? }
    const suma = (s, q) => {
      c ??= { s: '', p: '', g: false };
      c.s += s; c.p += q ? s.replace(/[*?\\]/g, '\\$&') : s.replace(/\\/g, '\\\\');
      if (!q && /[*?]/.test(s)) c.g = true;
      if (c.s.length > TOPE.archivo) throw new Fallo('Ese texto es demasiado largo para esta terminal.');
    };
    partes.forEach((x, i) => {
      if (x.lit !== undefined) {
        const casa = i === 0 && !x.q && /^~(?=\/|$)/.test(x.lit);
        if (casa) suma(CASA, true);
        suma(casa ? x.lit.slice(1) : x.lit, x.q);
        return;
      }
      if (x.v === '@' && x.q) { this.args.slice(1).forEach((a, j) => { if (j) { van.push(c); c = null; } suma(a, true); }); return; }
      const t = x.v !== undefined ? this.valor(x.v) : this.sustituye(x.cmd);
      if (x.q) return void suma(t, true);
      t.split(/(\s+)/).forEach((s) => { if (/^\s+$/.test(s)) { if (c) van.push(c); c = null; } else if (s) suma(s, false); });
    });
    if (c) van.push(c);
    return van.flatMap((x) => (x.g ? this.comodin(x) : [x.s]));
  }
  comodin({ s, p }) {
    let van = [p[0] === '/' ? '/' : ''];
    const tramos = p.split('/').filter(Boolean);
    tramos.forEach((tramo, i) => {
      const re = patronNombre(tramo), literal = !/(^|[^\\])[*?]/.test(tramo);
      van = van.flatMap((base) => {
        const d = this.nodo(base || '.');
        if (!d?.d) return [];
        const pasa = (k, n) => re.test(k) && (tramo[0] === '.' || k[0] !== '.') && (i === tramos.length - 1 || n.d);
        const nombres = literal ? [tramo.replace(/\\(.)/g, '$1')].filter((k) => k === '.' || k === '..' || d.d.has(k)) : [...d.d].filter(([k, n]) => pasa(k, n)).map(([k]) => k).sort(compara);
        return nombres.map((k) => base + k + (i < tramos.length - 1 ? '/' : ''));
      });
    });
    return van.length ? van : [s];
  }

  hija() {
    if (this.nivel >= TOPE.anidado) throw new Fallo('Hay demasiadas órdenes una dentro de otra.');
    const s = Object.create(Terminal.prototype);
    return Object.assign(s, this, { vars: new Map(this.vars), exportadas: new Set(this.exportadas), nivel: this.nivel + 1 });
  }
  guion(texto, args, entrada) {
    const s = this.hija();
    for (const n of s.vars.keys()) if (!s.exportadas.has(n)) s.vars.delete(n);
    s.args = args; s.code = 0;
    return s.hastaSalir(parser(texto), entrada);
  }
  // exit termina el script entero, y lo que ya había escrito se conserva (viaja dentro de Salir).
  hastaSalir(nodos, entrada = null) {
    try { return this.lista(nodos, entrada); } catch (e) {
      if (!(e instanceof Salir)) throw e;
      return { code: e.code, out: e.out, err: '' };
    }
  }

  lista(nodos, entrada = null, pantalla = false) {
    let out = '', err = '';
    try {
      for (const n of nodos) {
        const r = this.cadena(n, entrada, pantalla);
        out += r.out; err += r.err;
        if (out.length > TOPE.salida) throw new Fallo('Sale demasiado texto por la pantalla.');
        if (r.err && !this.tolera && !n.pasos.some((p) => p.une === '||')) throw new Fallo(`Falló: ${n.texto}\n${conExplicacion(r.err)}`);
      }
    } catch (e) {
      if (e instanceof Salir) e.out = out + e.out;
      throw e;
    }
    return { code: this.code, out, err };
  }
  cadena({ pasos }, entrada, pantalla) {
    let out = '', err = '';
    for (const { une, tubo } of pasos) {
      if (une === '&&' && this.code || une === '||' && !this.code) continue;
      const r = this.tuberia(tubo, entrada, pantalla);
      out += r.out; err += r.err; this.code = r.code;
    }
    return { out, err };
  }
  tuberia(cmds, entrada, pantalla) {
    let r = { code: 0, out: '', err: '' }, err = '', e = entrada;
    cmds.forEach((c, i) => {
      // Cada parte de una tubería corre en su propia copia: un cd ahí dentro no mueve tu terminal.
      const quien = cmds.length > 1 ? this.hija() : this;
      r = quien.orden(c, e, pantalla && i === cmds.length - 1);
      err += r.err; e = r.out;
    });
    return { ...r, err };
  }
  orden(c, entrada, pantalla) {
    if (++this.comun.pasos > TOPE.pasos) throw new Fallo('Demasiados pasos: ¿hay un script que se llama a sí mismo?');
    let e = entrada;
    const salidas = [];
    let juntas = false;
    for (const { o, w } of c.redir) {
      if (o === '2>&1') { juntas = true; continue; }
      const [archivo, ...mas] = this.campos(w);
      if (!archivo || mas.length) return mal(`bash: ${archivo || ''}: ambiguous redirect`);
      if (o === '<') {
        const n = this.nodo(archivo);
        if (!n || n.d) return mal(`bash: ${archivo}: ${n ? 'Is a directory' : 'No such file or directory'}`);
        e = n.t;
      } else salidas.push({ o, archivo });
    }
    // La terminal vacía el archivo de > ANTES de ejecutar la orden: por eso "sort a > a" lo deja vacío.
    for (const { o, archivo } of salidas) {
      const x = this.escribe(archivo, '', o === '>>');
      if (x) return mal(`bash: ${archivo}: ${x}`);
    }
    const aArchivo = salidas.some((s) => s.o !== '2>');
    const r = c.tipo === 'for' ? this.para(c, e) : c.tipo === 'if' ? this.si(c, e) : this.simple(c, e, pantalla && !aArchivo);
    if (juntas) { r.out += r.err; r.err = ''; }
    for (const [cual, ops] of [['out', ['>', '>>']], ['err', ['2>']]]) {
      const s = salidas.filter((x) => ops.includes(x.o)).at(-1);
      if (s) { this.escribe(s.archivo, r[cual], s.o === '>>'); r[cual] = ''; }
    }
    return r;
  }
  para(c, entrada) {
    let out = '', err = '';
    this.code = 0;
    for (const x of c.palabras.flatMap((w) => this.campos(w))) {
      this.vars.set(c.nombre, x);
      let r;
      try { r = this.lista(c.cuerpo, entrada); } catch (e) { if (e instanceof Salir) e.out = out + e.out; throw e; }
      out += r.out; err += r.err;
    }
    return { code: this.code, out, err };
  }
  si(c, entrada) {
    let out = '';
    for (const { si, haz } of c.ramas) {
      this.tolera++;
      let r;
      try { r = this.lista(si, entrada); } finally { this.tolera--; }
      out += r.out;
      if (!r.code) { r = this.lista(haz, entrada); return { ...r, out: out + r.out }; }
    }
    this.code = 0;
    const r = c.sino ? this.lista(c.sino, entrada) : bien();
    return { ...r, out: out + r.out };
  }
  simple(c, entrada, pantalla) {
    const palabras = [...c.palabras];
    const nuevas = [];
    while (palabras[0]?.[0].lit !== undefined && !palabras[0][0].q) {
      const m = palabras[0][0].lit.match(/^([A-Za-z_]\w*)=/);
      if (!m) break;
      const [pri, ...resto] = palabras.shift();
      // El valor de una asignación no se parte por los espacios ni busca archivos.
      const v = [{ lit: pri.lit.slice(m[0].length), q: false }, ...resto].map((x) => (x.lit !== undefined ? x.lit : x.v !== undefined ? this.valor(x.v) : this.sustituye(x.cmd))).join('');
      nuevas.push([m[1], v.replace(/^~(?=\/|$)/, CASA)]);
    }
    const argv = palabras.flatMap((w) => this.campos(w));
    for (const [n, v] of nuevas) this.vars.set(n, v);
    if (!argv.length) return bien();
    const [nombre, ...args] = argv;
    this.comun.usadas.push(argv);
    if (nombre.includes('/')) {
      const n = this.nodo(nombre);
      if (!n) return mal(`bash: ${nombre}: No such file or directory`, 127);
      if (n.d) return mal(`bash: ${nombre}: Is a directory`, 126);
      if (!(n.m & 0o100)) return mal(`bash: ${nombre}: Permission denied`, 126);
      return this.guion(n.t, argv, entrada);
    }
    if (!Object.hasOwn(ORDENES, nombre)) {
      if (nuevas.length === 0 && args[0]?.[0] === '=') throw new Fallo(`Para guardar una variable no van espacios alrededor del =: ${nombre}=valor`);
      return Object.hasOwn(AJENAS, nombre) ? mal(`${nombre}: ${AJENAS[nombre]}`, 127) : mal(`bash: ${nombre}: command not found`, 127);
    }
    return ORDENES[nombre](args, this, entrada, pantalla);
  }
}

// Lo que ven las comprobaciones de un reto (tests_terminal.js).
const vista = (T) => ({
  carpeta: T.cwd.replace(CASA, '~'),
  salida: T.comun.salida,
  existe: (r) => Boolean(T.nodo(`${CASA}/${r}`)),
  esCarpeta: (r) => Boolean(T.nodo(`${CASA}/${r}`)?.d),
  lee: (r) => T.nodo(`${CASA}/${r}`)?.t ?? null,
  modo: (r) => (T.nodo(`${CASA}/${r}`)?.m ?? 0).toString(8),
  hay: (r) => [...(T.nodo(`${CASA}/${r}`)?.d?.keys() ?? [])].sort(),
  uso: (nombre) => T.comun.usadas.some((a) => a[0] === nombre),
});

// `t` = { disco, verify(v) → [[nombre, () => bool]] }. Devuelve { tests, salida } o { error }.
function runTerminal(code, t) {
  if (code.length > TOPE.codigo) return { error: 'Son demasiadas órdenes para esta terminal.' };
  const T = new Terminal(t.disco);
  let pantalla = '';
  try {
    for (const n of parser(code.replace(/\r\n?/g, '\n'))) {
      pantalla += `ana@forja:${T.cwd.replace(CASA, '~')}$ ${n.texto}\n`;
      const { out } = T.lista([n], null, true);
      T.comun.salida += out; pantalla += out && !out.endsWith('\n') ? `${out}\n` : out;
      if (T.comun.salida.length > TOPE.salida) throw new Fallo('Sale demasiado texto por la pantalla.');
    }
  } catch (e) {
    if (e instanceof RangeError) return { error: 'Tus órdenes están demasiado anidadas.' };
    if (e instanceof Fallo) return { error: e.message };
    if (!(e instanceof Salir)) throw e;
    T.comun.salida += e.out; pantalla += e.out;
  }
  const v = vista(T);
  const tests = t.verify(v).map(([name, fn]) => { let ok = false; try { ok = Boolean(fn()); } catch { ok = false; } return { name, ok }; });
  return { tests, salida: pantalla.slice(0, 4000) };
}

// Modo proceso aparte: node terminal_simulada.js <id>, con las órdenes por la entrada estándar. Así una expresión
// regular o un bucle muy lentos no bloquean el servidor: runner.js corta por tiempo.
function comoProceso() {
  const fs = require('node:fs');
  const t = require('../contenido/pruebas/tests_terminal')[process.argv[2]];
  let res;
  try { res = t ? runTerminal(fs.readFileSync(0, 'utf8'), t) : { error: 'Reto de terminal desconocido.' }; } catch (e) { res = { error: 'No se pudo ejecutar: ' + e.message }; }
  process.stdout.write(JSON.stringify(res));
}
if (require.main === module) comoProceso();

module.exports = { runTerminal };
