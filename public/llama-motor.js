// Motor de "Mueve la llama". Lee el código del jugador, lo interpreta y devuelve todo lo que pasa, paso a paso.
// Nunca usa eval: solo entiende las instrucciones de este archivo. En el navegador corre en un Worker; el servidor lo usa para dar las estrellas.
// Nivel: { ordenes[], mapas: [{ direccion, filas[] }], exige?: { nodo, aviso }, lineas, ... }. Filas: # pared, . suelo, A salida, M meta, o brasa.
// Para añadir un lenguaje basta un lector que devuelva el mismo árbol: LENGUAJES.csharp = (codigo) => instrucciones.
(() => {
  'use strict';
  const MAX_PASOS = 2000, MAX_LLAMADAS = 60, MAX_CODIGO = 4000, MAX_FONDO = 40;
  const ORDENES = ['avanzar', 'girar_izquierda', 'girar_derecha', 'recoger', 'hay_pared'];
  const DIRECCIONES = ['norte', 'este', 'sur', 'oeste'];
  const MUEVE = [[0, -1], [1, 0], [0, 1], [-1, 0]];

  class Fallo extends Error {
    constructor(linea, texto, tipo = 'codigo') { super(texto); this.linea = linea; this.tipo = tipo; }
  }

  // Propone un nombre si solo hay una o dos letras de diferencia.
  function parecido(nombre, opciones) {
    const distancia = (a, b) => {
      let fila = Array.from({ length: b.length + 1 }, (_, i) => i);
      for (let i = 1; i <= a.length; i++) {
        const nueva = [i];
        for (let j = 1; j <= b.length; j++) nueva[j] = Math.min(fila[j] + 1, nueva[j - 1] + 1, fila[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        fila = nueva;
      }
      return fila[b.length];
    };
    const [mejor] = opciones.map((o) => [distancia(nombre.toLowerCase().slice(0, 30), o), o]).sort((a, b) => a[0] - b[0]);
    return mejor && mejor[0] <= 2 ? mejor[1] : null;
  }

  // ── Lector de Python (la parte que usa el juego) ────────
  const RESERVADAS = new Set(['if', 'elif', 'else', 'while', 'for', 'in', 'def', 'return', 'break', 'continue', 'pass', 'and', 'or', 'not', 'True', 'False', 'range']);
  function trozos(texto, linea) {
    const salida = [], re = /\s*(?:(\d+(?:\.\d+)?)|([\p{L}_][\p{L}\p{N}_]*)|(\/\/=|\/\/|==|!=|<=|>=|\+=|-=|\*=|[-+*/%<>=(),:]))/uy;
    let i = 0;
    while (i < texto.length) {
      if (!texto.slice(i).trim()) break;
      re.lastIndex = i;
      const m = re.exec(texto);
      if (!m) {
        const raro = texto.slice(i).trim()[0];
        if (raro === '"' || raro === "'") throw new Fallo(linea, 'Este juego no usa textos entre comillas: solo órdenes, números y variables.');
        throw new Fallo(linea, `No entiendo el símbolo ${raro} en esta línea.`);
      }
      i = re.lastIndex;
      if (m[1] && /[\p{L}_]/u.test(texto[i] || '')) throw new Fallo(linea, 'Un nombre no puede empezar por un número.');
      salida.push(m[1] ? { t: 'num', v: Number(m[1]) } : m[2] ? { t: RESERVADAS.has(m[2]) ? m[2] : 'nombre', v: m[2] } : { t: m[3], v: m[3] });
    }
    return salida;
  }

  function leePython(codigo) {
    const lineas = codigo.replace(/\r\n?/g, '\n').split('\n').map((bruta, i) => {
      const texto = bruta.replace(/#.*$/, '').trimEnd();
      const sangria = texto.match(/^[ \t]*/)[0].replace(/\t/g, '    ').length;
      return { n: i + 1, sangria, texto: texto.trim() };
    }).filter((l) => l.texto).map((l) => ({ ...l, trozos: trozos(l.texto, l.n) }));
    let k = 0;

    function lectorDe(l) {
      let i = 0, fondo = 0;
      const mira = () => l.trozos[i]?.t, toma = () => l.trozos[i++];
      const pide = (t, aviso) => { if (mira() !== t) throw new Fallo(l.n, aviso); return toma(); };
      const baja = (fn) => { if (++fondo > MAX_FONDO) throw new Fallo(l.n, 'Esta expresión es demasiado larga. Divídela en varias líneas.'); const r = fn(); fondo--; return r; };
      const binaria = (siguiente, signos) => () => {
        let a = siguiente();
        while (signos.includes(mira())) { const op = toma().t; a = { t: 'op', op, a, b: siguiente() }; }
        return a;
      };
      const atomo = () => baja(() => {
        const x = toma();
        if (!x) throw new Fallo(l.n, 'A esta línea le falta algo al final.');
        if (x.t === 'num') return { t: 'valor', v: x.v };
        if (x.t === 'True' || x.t === 'False') return { t: 'valor', v: x.t === 'True' };
        if (x.t === '-') return { t: 'menos', a: atomo() };
        if (x.t === '(') { const e = expresion(); pide(')', 'Falta cerrar un paréntesis: `)`.'); return e; }
        if (x.t === 'nombre') {
          if (mira() !== '(') return { t: 'nombre', nombre: x.v };
          return { t: 'llama', nombre: x.v, args: argumentos() };
        }
        if (x.t === 'range') throw new Fallo(l.n, '`range` se usa dentro de un `for`: `for i in range(3):`.');
        throw new Fallo(l.n, `No esperaba \`${x.v}\` en ese sitio.`);
      });
      const argumentos = () => {
        pide('(', 'Falta abrir un paréntesis: `(`.');
        const args = [];
        if (mira() !== ')') {
          do { args.push(expresion()); } while (mira() === ',' && toma());
        }
        pide(')', 'Falta cerrar un paréntesis: `)`.');
        return args;
      };
      const suma = binaria(binaria(atomo, ['*', '/', '//', '%']), ['+', '-']);
      const COMPARA = ['==', '!=', '<', '>', '<=', '>='];
      const compara = () => {
        let a = suma(), junto = null;
        while (COMPARA.includes(mira())) {
          const op = toma().t, b = suma(), c = { t: 'op', op, a, b };
          junto = junto ? { t: 'une', op: 'and', a: junto, b: c } : c;
          a = b;
        }
        if (mira() === '=') throw new Fallo(l.n, 'Para comparar se usan dos iguales: `==`.');
        return junto || a;
      };
      const niega = () => baja(() => (mira() === 'not' ? (toma(), { t: 'no', a: niega() }) : compara()));
      const une = (siguiente, op) => () => {
        let a = siguiente();
        while (mira() === op) { toma(); a = { t: 'une', op, a, b: siguiente() }; }
        return a;
      };
      const expresion = une(une(niega, 'and'), 'or');
      const fin = () => { if (i < l.trozos.length) throw new Fallo(l.n, `Sobra \`${mira()}\` en esta línea. Escribe una instrucción por línea.`.replace(/`(\w+)`/, () => `\`${l.trozos[i].v}\``)); };
      return { mira, toma, pide, expresion, argumentos, fin };
    }

    function cuerpoDe(l, lector, que, contexto) {
      lector.pide(':', `Faltan los dos puntos \`:\` al final del ${que}.`);
      if (lector.mira()) throw new Fallo(l.n, 'Después de los dos puntos, sigue en la línea de abajo.');
      const siguiente = lineas[k];
      if (!siguiente || siguiente.sangria <= l.sangria) throw new Fallo(l.n, `Falta el contenido del ${que}: escríbelo debajo, con cuatro espacios delante.`);
      return bloque(siguiente.sangria, contexto);
    }

    function bloque(sangria, contexto) {
      if (contexto.fondo > 12) throw new Fallo(lineas[k].n, 'Hay demasiados bloques unos dentro de otros.');
      const salida = [];
      while (k < lineas.length && lineas[k].sangria >= sangria) {
        const l = lineas[k];
        if (l.sangria > sangria) throw new Fallo(l.n, 'Esta línea tiene espacios de más al principio.');
        k += 1;
        salida.push(instruccion(l, { ...contexto, fondo: contexto.fondo + 1 }));
      }
      if (k < lineas.length && lineas[k].sangria > contexto.sangria && contexto.sangria >= 0) throw new Fallo(lineas[k].n, 'Los espacios del principio no coinciden con los de su bloque.');
      return salida;
    }

    function instruccion(l, contexto) {
      const x = lectorDe(l), linea = l.n, dentro = { ...contexto, sangria: l.sangria };
      const simple = (nodo) => { x.fin(); return { ...nodo, linea }; };
      switch (x.mira()) {
        case 'if': {
          x.toma();
          const ramas = [{ cond: x.expresion(), linea, cuerpo: cuerpoDe(l, x, '`if`', dentro) }];
          let sino = null;
          while (lineas[k]?.sangria === l.sangria && ['elif', 'else'].includes(lineas[k].trozos[0].t) && !sino) {
            const r = lineas[k++], y = lectorDe(r);
            if (y.toma().t === 'elif') ramas.push({ cond: y.expresion(), linea: r.n, cuerpo: cuerpoDe(r, y, '`elif`', dentro) });
            else {
              if (y.mira() === 'if') throw new Fallo(r.n, 'En Python, `else if` se escribe `elif`.');
              sino = { linea: r.n, cuerpo: cuerpoDe(r, y, '`else`', dentro) };
            }
          }
          return { t: 'si', ramas, sino, linea };
        }
        case 'elif': case 'else': throw new Fallo(linea, `Este \`${x.mira()}\` no tiene un \`if\` encima, a la misma altura.`);
        case 'while': { x.toma(); const cond = x.expresion(); return { t: 'mientras', cond, linea, cuerpo: cuerpoDe(l, x, '`while`', { ...dentro, bucle: true }) }; }
        case 'for': {
          x.toma();
          const variable = x.pide('nombre', 'Después de `for` va un nombre: `for i in range(3):`.').v;
          x.pide('in', 'Falta `in`: `for i in range(3):`.');
          x.pide('range', 'Aquí el `for` se usa con `range`: `for i in range(3):`.');
          const args = x.argumentos();
          if (!args.length || args.length > 3) throw new Fallo(linea, '`range` necesita un número: `range(3)`.');
          return { t: 'para', variable, args, linea, cuerpo: cuerpoDe(l, x, '`for`', { ...dentro, bucle: true }) };
        }
        case 'def': {
          x.toma();
          const nombre = x.pide('nombre', 'Después de `def` va el nombre de la función: `def subir():`.').v;
          if (ORDENES.includes(nombre)) throw new Fallo(linea, `\`${nombre}\` ya es una orden de la llama. Elige otro nombre.`);
          if (contexto.funcion || contexto.sangria >= 0) throw new Fallo(linea, 'Define las funciones al principio, sin espacios delante.');
          x.pide('(', 'Faltan los paréntesis: `def subir():`.');
          const params = [];
          while (x.mira() === 'nombre') { params.push(x.toma().v); if (x.mira() === ',') x.toma(); else break; }
          x.pide(')', 'Falta cerrar el paréntesis de la función: `)`.');
          return { t: 'define', nombre, params, linea, cuerpo: cuerpoDe(l, x, '`def`', { ...dentro, funcion: true, bucle: false }) };
        }
        case 'return':
          if (!contexto.funcion) throw new Fallo(linea, '`return` solo se usa dentro de una función.');
          x.toma();
          return simple({ t: 'devuelve', valor: x.mira() ? x.expresion() : null });
        case 'break': case 'continue': {
          const palabra = x.toma().t;
          if (!contexto.bucle) throw new Fallo(linea, `\`${palabra}\` solo se usa dentro de un bucle.`);
          return simple({ t: palabra === 'break' ? 'corta' : 'sigue' });
        }
        case 'pass': x.toma(); return simple({ t: 'nada' });
        default: {
          const segundo = l.trozos[1]?.t;
          if (x.mira() === 'nombre' && ['=', '+=', '-=', '*=', '//='].includes(segundo)) {
            const nombre = x.toma().v, op = x.toma().t;
            if (ORDENES.includes(nombre)) throw new Fallo(linea, `\`${nombre}\` es una orden de la llama. Usa otro nombre para tu variable.`);
            const valor = x.expresion();
            return simple({ t: 'asigna', nombre, valor: op === '=' ? valor : { t: 'op', op: op.slice(0, -1), a: { t: 'nombre', nombre }, b: valor } });
          }
          const valor = x.expresion();
          if (valor.t === 'nombre' && ORDENES.includes(valor.nombre)) throw new Fallo(linea, `Faltan los paréntesis: \`${valor.nombre}()\`.`);
          return simple({ t: 'orden', valor });
        }
      }
    }

    if (!lineas.length) return [];
    if (lineas[0].sangria) throw new Fallo(lineas[0].n, 'La primera línea no lleva espacios delante.');
    return bloque(0, { fondo: 0, sangria: -1, bucle: false, funcion: false });
  }

  // `csharp` está previsto: cuando tenga su lector, el resto del motor y los niveles no cambian.
  const LENGUAJES = { python: leePython };

  // ── El mundo ────────────────────────────────────────────
  function creaMundo({ direccion, filas }) {
    const busca = (letra) => filas.flatMap((f, y) => [...f].flatMap((c, x) => (c === letra ? [[x, y]] : [])));
    const [[x, y]] = busca('A'), [meta] = busca('M');
    return { filas, meta, x, y, dir: DIRECCIONES.indexOf(direccion), brasas: new Set(busca('o').map(String)) };
  }
  const esPared = (m, x, y) => (m.filas[y]?.[x] ?? '#') === '#';
  const enfrente = (m) => [m.x + MUEVE[m.dir][0], m.y + MUEVE[m.dir][1]];

  // ── Intérprete ──────────────────────────────────────────
  function ejecuta(programa, nivel, mapa) {
    const mundo = creaMundo(mapa), pasos = [], globales = new Map(), funciones = new Map();
    let cuenta = 0, fondo = 0, linea = 1, locales = null;
    const corta = Symbol('break'), sigue = Symbol('continue');

    const foto = (accion) => pasos.push({
      linea, accion, x: mundo.x, y: mundo.y, dir: mundo.dir, brasas: [...mundo.brasas],
      cajas: Object.fromEntries([...globales, ...(locales?.valores || [])].slice(0, 8)),
    });
    const pulso = () => {
      if (++cuenta > MAX_PASOS) throw new Fallo(linea, `El programa dio ${MAX_PASOS} pasos y no terminaba: revisa cuándo se detiene el bucle.`, 'infinito');
    };
    const entero = (v, que) => { if (!Number.isInteger(v)) throw new Fallo(linea, `${que} necesita un número entero.`); return v; };
    const numero = (v) => { if (typeof v === 'boolean') return Number(v); if (typeof v !== 'number') throw new Fallo(linea, 'Esta cuenta usa algo que no tiene valor. ¿Le falta un `return` a tu función?'); return v; };
    const verdad = (v) => Boolean(v);

    const natural = {
      avanzar(args) {
        const conPasos = nivel.ordenes.includes('avanzar(pasos)');
        if (args.length > (conPasos ? 1 : 0)) throw new Fallo(linea, conPasos ? '`avanzar` admite un solo número.' : 'En este nivel, `avanzar()` da un paso y no lleva nada entre paréntesis.');
        const veces = args.length ? entero(args[0], '`avanzar`') : 1;
        if (veces < 0) throw new Fallo(linea, 'La llama no camina hacia atrás: usa un número positivo.');
        if (!veces) foto('linea');
        for (let i = 0; i < veces; i++) {
          pulso();
          const [x, y] = enfrente(mundo);
          if (esPared(mundo, x, y)) { foto('choca'); throw new Fallo(linea, `La llama chocó: hay una pared al ${DIRECCIONES[mundo.dir]}.`, 'choque'); }
          mundo.x = x; mundo.y = y;
          foto('avanza');
        }
      },
      girar_izquierda() { mundo.dir = (mundo.dir + 3) % 4; foto('izquierda'); },
      girar_derecha() { mundo.dir = (mundo.dir + 1) % 4; foto('derecha'); },
      recoger() {
        if (!mundo.brasas.delete(`${mundo.x},${mundo.y}`)) { foto('vacio'); throw new Fallo(linea, 'Aquí no hay ninguna brasa que recoger.', 'choque'); }
        foto('recoge');
      },
      hay_pared() { return esPared(mundo, ...enfrente(mundo)); },
    };
    const permitidas = nivel.ordenes.map((o) => o.replace(/\(.*/, ''));

    function llama({ nombre, args }) {
      const suya = funciones.get(nombre), aqui = linea;
      if (!suya && !permitidas.includes(nombre)) {
        if (ORDENES.includes(nombre)) throw new Fallo(linea, `\`${nombre}()\` no está disponible en este nivel.`);
        const quiza = parecido(nombre, [...permitidas, ...funciones.keys()]);
        throw new Fallo(linea, `No existe la orden \`${nombre}()\`.${quiza ? ` ¿Querías escribir \`${quiza}()\`?` : ' Si es una función tuya, defínela más arriba.'}`);
      }
      const valores = args.map(evalua);
      if (!suya) {
        if (nombre !== 'avanzar' && valores.length) throw new Fallo(linea, `\`${nombre}()\` no lleva nada entre paréntesis.`);
        return natural[nombre](valores) ?? null;
      }
      if (valores.length !== suya.params.length) throw new Fallo(linea, `\`${nombre}\` espera ${suya.params.length} dato${suya.params.length === 1 ? '' : 's'} entre paréntesis y recibió ${valores.length}.`);
      if (++fondo > MAX_LLAMADAS) throw new Fallo(linea, `\`${nombre}\` se llama a sí misma sin parar.`, 'infinito');
      const antes = locales;
      locales = { valores: new Map(suya.params.map((p, i) => [p, valores[i]])), propias: suya.propias };
      const r = corre(suya.cuerpo);
      locales = antes;
      fondo -= 1;
      linea = aqui;
      return r && typeof r === 'object' ? r.devuelve : null;
    }

    function evalua(e) {
      switch (e.t) {
        case 'valor': return e.v;
        case 'nombre': {
          if (locales?.valores.has(e.nombre)) return locales.valores.get(e.nombre);
          if (locales?.propias.has(e.nombre)) throw new Fallo(linea, `Dentro de la función, \`${e.nombre}\` se usa antes de darle un valor.`);
          if (globales.has(e.nombre)) return globales.get(e.nombre);
          if (permitidas.includes(e.nombre) || funciones.has(e.nombre)) throw new Fallo(linea, `Faltan los paréntesis: \`${e.nombre}()\`.`);
          const quiza = parecido(e.nombre, [...globales.keys(), ...(locales?.valores.keys() || [])]);
          throw new Fallo(linea, `La variable \`${e.nombre}\` todavía no tiene valor.${quiza ? ` ¿Querías escribir \`${quiza}\`?` : ''}`);
        }
        case 'llama': pulso(); return llama(e);
        case 'menos': return -numero(evalua(e.a));
        case 'no': return !verdad(evalua(e.a));
        case 'une': { const a = evalua(e.a); return e.op === 'and' ? (verdad(a) ? evalua(e.b) : a) : (verdad(a) ? a : evalua(e.b)); }
        default: {
          const a = evalua(e.a), b = evalua(e.b);
          if (e.op === '==') return a === b || (typeof a !== typeof b && a !== null && b !== null && Number(a) === Number(b));
          if (e.op === '!=') return !(a === b || (typeof a !== typeof b && a !== null && b !== null && Number(a) === Number(b)));
          const [x, y] = [numero(a), numero(b)];
          if (['/', '//', '%'].includes(e.op) && y === 0) throw new Fallo(linea, 'No se puede dividir entre cero.');
          const r = { '+': () => x + y, '-': () => x - y, '*': () => x * y, '/': () => x / y, '//': () => Math.floor(x / y), '%': () => x - y * Math.floor(x / y), '<': () => x < y, '>': () => x > y, '<=': () => x <= y, '>=': () => x >= y }[e.op]();
          if (typeof r === 'number' && !(Math.abs(r) <= Number.MAX_SAFE_INTEGER)) throw new Fallo(linea, 'Ese número es demasiado grande para este juego.');
          return r;
        }
      }
    }

    const guarda = (nombre, v) => (locales ? locales.valores : globales).set(nombre, v);
    function corre(instrucciones) {
      for (const s of instrucciones) {
        linea = s.linea;
        pulso();
        let r;
        if (s.t === 'orden') {
          // Las órdenes de la llama ya dejan su propia foto.
          if (s.valor.t !== 'llama' || s.valor.nombre === 'hay_pared' || funciones.has(s.valor.nombre)) foto('linea');
          evalua(s.valor);
        } else if (s.t === 'asigna') { guarda(s.nombre, evalua(s.valor)); foto('linea');
        } else if (s.t === 'nada') foto('linea');
        else if (s.t === 'corta') { foto('linea'); return corta;
        } else if (s.t === 'sigue') { foto('linea'); return sigue;
        } else if (s.t === 'devuelve') { const v = s.valor ? evalua(s.valor) : null; foto('linea'); return { devuelve: v };
        } else if (s.t === 'define') {
          const propias = new Set(s.params);
          (function mira(cuerpo) {
            for (const i of cuerpo) {
              if (i.t === 'asigna') propias.add(i.nombre);
              if (i.t === 'para') propias.add(i.variable);
              for (const c of [i.cuerpo, i.sino?.cuerpo, ...(i.ramas || []).map((q) => q.cuerpo)]) if (c) mira(c);
            }
          })(s.cuerpo);
          funciones.set(s.nombre, { params: s.params, cuerpo: s.cuerpo, propias });
          foto('linea');
        } else if (s.t === 'si') {
          let rama = null;
          for (const q of s.ramas) {
            linea = q.linea;
            const si = verdad(evalua(q.cond));
            foto('linea');
            if (si) { rama = q; break; }
          }
          if (!rama && s.sino) rama = s.sino;
          if (rama) r = corre(rama.cuerpo);
        } else if (s.t === 'mientras') {
          for (;;) {
            linea = s.linea;
            pulso();
            const si = verdad(evalua(s.cond));
            foto('linea');
            if (!si) break;
            r = corre(s.cuerpo);
            if (r === corta) { r = undefined; break; }
            if (r === sigue) r = undefined;
            if (r) return r;
          }
        } else {
          const n = s.args.map((a) => entero(numero(evalua(a)), '`range`'));
          const [desde, hasta, salto] = n.length === 1 ? [0, n[0], 1] : [n[0], n[1], n[2] ?? 1];
          if (!salto) throw new Fallo(linea, 'El salto de `range` no puede ser cero.');
          for (let i = desde; salto > 0 ? i < hasta : i > hasta; i += salto) {
            linea = s.linea;
            pulso();
            guarda(s.variable, i);
            foto('linea');
            r = corre(s.cuerpo);
            if (r === corta) { r = undefined; break; }
            if (r === sigue) r = undefined;
            if (r) return r;
          }
        }
        if (r) return r;
      }
      return undefined;
    }

    let error = null;
    foto('inicio');
    try {
      corre(programa);
      const enMeta = mundo.x === mundo.meta[0] && mundo.y === mundo.meta[1], faltan = mundo.brasas.size;
      if (!enMeta) throw new Fallo(linea, 'El programa terminó, pero la llama no está en la fragua.', 'final');
      if (faltan) throw new Fallo(linea, `La llama llegó a la fragua, pero ${faltan === 1 ? 'falta 1 brasa' : `faltan ${faltan} brasas`} por recoger.`, 'final');
    } catch (e) {
      if (!(e instanceof Fallo)) throw e;
      error = { linea: e.linea, texto: e.message, tipo: e.tipo };
    }
    return { pasos, error, cajas: Object.fromEntries(globales) };
  }

  const usa = (programa, nodo) => programa.some((s) => s.t === nodo || [s.cuerpo, s.sino?.cuerpo, ...(s.ramas || []).map((r) => r.cuerpo)].some((c) => c && usa(c, nodo)));
  const cuentaLineas = (codigo) => codigo.split(/\r\n?|\n/).filter((l) => l.trim() && !/^\s*(#|\/\/)/.test(l)).length;

  // Resultado: { ok, lineas, mapas: [{ pasos, error }], error }. Se detiene en el primer mapa que falla.
  function simula(nivel, codigo, lenguaje = 'python') {
    const fuera = (linea, texto) => ({ ok: false, lineas: 0, mapas: [], error: { linea, texto, tipo: 'codigo' } });
    if (!Object.hasOwn(LENGUAJES, lenguaje)) return fuera(1, 'Ese lenguaje todavía no está disponible.');
    if (typeof codigo !== 'string' || codigo.length > MAX_CODIGO) return fuera(1, 'El programa es demasiado largo para este juego.');
    const lineas = cuentaLineas(codigo);
    let programa;
    try { programa = LENGUAJES[lenguaje](codigo); } catch (e) {
      if (!(e instanceof Fallo)) throw e;
      return { ...fuera(e.linea, e.message), lineas };
    }
    if (!programa.length) return fuera(1, 'Escribe al menos una orden para mover la llama.');
    const mapas = [];
    for (const mapa of nivel.mapas) {
      const r = ejecuta(programa, nivel, mapa);
      mapas.push(r);
      if (r.error) return { ok: false, lineas, mapas, error: r.error };
    }
    if (nivel.exige && !usa(programa, nivel.exige.nodo)) return { ok: false, lineas, mapas, error: { linea: null, texto: nivel.exige.aviso, tipo: 'exige' } };
    return { ok: true, lineas, mapas, error: null };
  }

  // Una por llegar, otra por no usar pistas y otra por escribir pocas líneas.
  const estrellas = (nivel, { lineas, pistas }) => 1 + (pistas ? 0 : 1) + (lineas <= nivel.lineas ? 1 : 0);

  const motor = { simula, estrellas, cuentaLineas, creaMundo, LENGUAJES, ORDENES, DIRECCIONES, MAX_PASOS };
  if (typeof module !== 'undefined') module.exports = motor;
  else if (typeof importScripts === 'function') self.onmessage = ({ data }) => self.postMessage(simula(data.nivel, data.codigo, data.lenguaje));
  else window.LlamaMotor = motor;
})();
