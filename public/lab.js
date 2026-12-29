// The teaching language below is intentionally small. No source is executed by the host.
(() => {
  'use strict';
  const samples = {
    total: { name: 'Python · bucles', code: 'total = 0\n\nfor numero in [2, 4, 6]:\n    total = total + numero\n\nprint(total)' },
    objetos: { name: 'Python · referencias', code: 'lista = [5, 6]\notra = lista\notra[0] = 9\ncaja = {"uds": lista[0]}\nprint(caja["uds"])' },
    factorial: { name: 'Python · recursividad', code: 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(4))' },
    sql: { name: 'SQL · filtrar pedidos', lang: 'sql', code: 'SELECT id, total\nFROM pedidos\nWHERE total >= 30' },
    http: { name: 'HTTP · consultar un pedido', lang: 'http', code: 'GET /pedidos/2' },
  };
  const orders = [{id: 1, total: 12}, {id: 2, total: 30}, {id: 3, total: 48}];
  const fail = msg => { throw new Error(msg); };
  const object = x => x !== null && typeof x === 'object';
  const show = x => x === null ? 'None' : typeof x === 'boolean' ? (x ? 'True' : 'False') :
    typeof x === 'string' ? x : JSON.stringify(x);
  const ops = new Map([
    ['==', (a,b) => a === b], ['!=', (a,b) => a !== b], ['<=', (a,b) => a <= b],
    ['>=', (a,b) => a >= b], ['<', (a,b) => a < b], ['>', (a,b) => a > b],
    ['+', (a,b) => a+b], ['-', (a,b) => a-b], ['*', (a,b) => a*b], ['/', (a,b) => a/b],
    ['%', (a,b) => ((a%b)+b)%b],
  ]);
  const priority = { '+': 2, '-': 2, '*': 3, '/': 3, '%': 3 };
  function bounded(value) {
    if (typeof value === 'number' && !Number.isFinite(value)) fail('Número fuera de rango o división por cero.');
    if (object(value) || typeof value === 'string') {
      if (JSON.stringify(value).length > 1024) fail('Reduce la colección o el texto a 1024 caracteres.');
    }
    return value;
  }
  function indexOf(container, key, writing = false) {
    if (!object(container) && typeof container !== 'string') fail('Ese valor no admite índices.');
    if (Array.isArray(container) || typeof container === 'string') {
      if (!Number.isInteger(key)) fail('Usa un índice entero.');
      if (key < 0) key += container.length;
      if (key < 0 || key >= container.length) fail('IndexError: índice fuera de rango.');
      if (writing && typeof container === 'string') fail('El texto es inmutable.');
    } else {
      if (typeof key !== 'string') fail('Usa una clave de texto.');
      if (!writing && !Object.hasOwn(container, key)) fail('KeyError: falta la clave ' + key);
    }
    return key;
  }

  // Pratt-style expression parser. Calls resolve only to our own functions.
  function expression(text, read, call) {
    const tokens = [];
    const token = /\s*("[^"\\]*"|'[^'\\]*'|[A-Za-z_]\w*|\d+(?:\.\d+)?|==|!=|<=|>=|[-+*/%<>()\[\]{},:])/y;
    while (token.lastIndex < text.length) {
      const m = token.exec(text);
      if (!m || tokens.length > 120) fail('Expresión desconocida o demasiado larga.');
      tokens.push(m[1]);
    }
    let at = 0;
    const take = s => tokens[at] === s && (++at > 0);
    const need = s => take(s) || fail('Falta ' + s);
    function parse(min = 1) {
      const t = tokens[at++];
      let v;
      if (!t) fail('Falta un valor.');
      if (t === '(') { v = parse(); need(')'); }
      else if (t === '-') {
        v = parse(4);
        if (typeof v !== 'number') fail('Se esperaba un número.');
        v = -v;
      } else if (t === '[' || t === '{') {
        const list = t === '[';
        const end = list ? ']' : '}';
        v = list ? [] : Object.create(null);
        if (!take(end)) {
          do {
            const item = parse();
            if (list) v.push(item);
            else {
              if (typeof item !== 'string') fail('La clave debe ser texto.');
              need(':');
              v[item] = parse();
            }
            bounded(v);
          } while (take(','));
          need(end);
        }
      } else if (/^["']/.test(t)) v = t.slice(1,-1);
      else if (/^\d/.test(t)) v = bounded(Number(t));
      else if (t === 'True' || t === 'False') v = t === 'True';
      else if (/^[A-Za-z_]/.test(t)) {
        if (take('(')) {
          const arg = parse();
          need(')');
          v = call(t, arg);
        } else v = read(t);
      } else fail('Revisa la expresión cerca de ' + t);
      while (take('[')) {
        const idx = parse();
        need(']');
        v = v[indexOf(v, idx)];
      }
      while (ops.has(tokens[at]) && (priority[tokens[at]] || 1) >= min) {
        const op = tokens[at++];
        const right = parse((priority[op] || 1) + 1);
        if (op === '+' && typeof v === 'string' && typeof right === 'string') v = bounded(v + right);
        else {
          if (typeof v !== 'number' || typeof right !== 'number') fail('Usa números en esa operación.');
          v = bounded(ops.get(op)(v, right));
        }
      }
      return v;
    }
    const value = parse();
    if (at !== tokens.length) fail('Sobra ' + tokens[at]);
    return value;
  }

  function simulate(lang, code) {
    const frames = [];
    const stack = [{name:'Inicio', env:Object.create(null)}];
    const ids = new WeakMap();
    let line = 1, out = '', nextId = 1, memory = 0;
    const env = () => stack.at(-1).env;
    function snapshot(note, error = false) {
      const refs = Object.create(null);
      for (const [key,v] of Object.entries(env())) {
        if (!object(v)) continue;
        if (!ids.has(v)) ids.set(v, nextId++);
        refs[key] = ids.get(v);
      }
      const raw = JSON.stringify(stack);
      memory += raw.length + out.length;
      if (!error && (frames.length >= 300 || memory > 500000 || out.length > 4096)) fail('Se alcanzó el límite de simulación. Acorta el programa.');
      const copy = JSON.parse(raw);
      frames.push({line, env:copy.at(-1).env, refs, stack:copy, out, note, error});
    }
    const step = (n, name, vars, note, output = '') => {
      line = n;
      stack[0] = {name, env:vars};
      out = output;
      snapshot(note);
    };
    const functions = new Map();
    const read = key => {
      if (Object.hasOwn(env(), key)) return env()[key];
      if (Object.hasOwn(stack[0].env,key)) return stack[0].env[key];
      fail('NameError: name \'' + key + '\' is not defined');
    };
    function call(name, arg) {
      if (name === 'len') {
        if (typeof arg === 'string' || Array.isArray(arg)) return arg.length;
        if (object(arg)) return Object.keys(arg).length;
        fail('len necesita una colección.');
      }
      if (name === 'range') {
        if (!Number.isInteger(arg) || arg > 100) fail('range acepta un entero hasta 100.');
        return Array.from({length: Math.max(0,arg)}, (_,i) => i);
      }
      if (!functions.has(name)) fail('Función desconocida: ' + name);
      if (stack.length >= 18) fail('Demasiadas llamadas. Revisa el caso base.');
      const {param,body} = functions.get(name);
      const caller = line;
      const local = Object.create(null);
      local[param] = arg;
      stack.push({name,env:local});
      snapshot('Entra en ' + name + ' con ' + param + ' = ' + show(arg));
      const value = run(body) ?? null;
      stack.pop();
      line = caller;
      snapshot(name + ' devuelve ' + show(value));
      return value;
    }
    const expr = text => expression(text.trim(), read, call);
    function run(block) {
      for (const row of block) {
        line = row.line;
        const text = row.text;
        let m;
        if ((m = text.match(/^def +([a-z_]\w*)\(([a-z_]\w*)\) *:$/i))) {
          functions.set(m[1], {param:m[2],body:row.body});
          snapshot('Define ' + m[1] + ' sin ejecutarla aún.');
        } else if ((m = text.match(/^for +([a-z_]\w*) +in +(.+):$/i))) {
          const list = expr(m[2]);
          if (!Array.isArray(list)) fail('Recorre una lista o un range.');
          if (!list.length) snapshot('Lista vacía.');
          for (const item of list) {
            line = row.line;
            env()[m[1]] = item;
            snapshot('Siguiente valor de ' + m[1] + ' = ' + show(item));
            const result = run(row.body);
            if (result !== undefined) return result;
          }
        } else if ((m = text.match(/^if +(.+):$/))) {
          const value = expr(m[1]);
          const yes = object(value) ? Object.keys(value).length > 0 : Boolean(value);
          snapshot('Condición ' + (yes ? 'verdadera' : 'falsa'));
          if (yes) {
            const result = run(row.body);
            if (result !== undefined) return result;
          }
        } else if ((m = text.match(/^return +(.+)$/))) {
          if (stack.length === 1) fail('return solo funciona dentro de una función.');
          const value = expr(m[1]);
          snapshot('Retorna ' + show(value));
          return value;
        } else if ((m = text.match(/^print\((.*)\)$/))) {
          const value = expr(m[1]);
          out += (out ? '\n' : '') + show(value);
          snapshot('Escribe en la consola.');
        } else if ((m = text.match(/^([a-z_]\w*)(?:\[(.+)\])? *=([^=].*)$/i))) {
          const value = expr(m[3]);
          if (!m[2]) env()[m[1]] = value;
          else {
            if (object(value)) fail('Actualiza la posición con un dato simple.');
            const obj = read(m[1]);
            obj[indexOf(obj, expr(m[2]), true)] = value;
            bounded(obj);
          }
          snapshot('Guarda ' + show(value) + ' en ' + m[1]);
        } else fail('Instrucción desconocida. Revisa la sintaxis y los ejemplos.');
      }
    }
    try {
      if (!code.trim() || code.length > 4096 || code.split('\n').length > 100) fail('Escribe entre 1 y 100 líneas, hasta 4096 caracteres.');
      if (lang === 'python') {
        const block = [];
        const levels = [{indent:0, block}];
        for (const [i,raw] of code.split('\n').entries()) {
          const text = raw.trim();
          if (!text || text.startsWith('#')) continue;
          line = i+1;
          const indent = raw.length - raw.trimStart().length;
          const prev = levels.at(-1).block.at(-1);
          if (prev?.text.endsWith(':')) {
            if (indent <= levels.at(-1).indent) fail('IndentationError: falta sangría.');
            levels.push({indent,block:prev.body});
          }
          while (levels.at(-1).indent > indent) levels.pop();
          if (levels.at(-1).indent !== indent) fail('IndentationError: revisa los espacios.');
          levels.at(-1).block.push({text,line,body:[]});
        }
        if (!block.length || levels.at(-1).block.at(-1).text.endsWith(':')) fail('Falta el cuerpo del programa.');
        run(block);
      } else if (lang === 'sql') {
        const match = code.trim().toLowerCase().match(/^select\s+([a-z*,\s]+?)\s+from\s+pedidos(?:\s+where\s+(id|total)\s*(>=|<=|=|>|<|!=)\s*(\d+))?\s*;?$/);
        if (!match) fail('Usa SELECT id, total FROM pedidos WHERE total >= 30.');
        const cols = match[1] === '*' ? ['id','total'] : match[1].split(',').map(c=>c.trim());
        if (cols.some(c=>!['id','total'].includes(c))) fail('Las columnas disponibles son id y total.');
        const position = word => code.split('\n').findIndex(s => s.toLowerCase().includes(word)) + 1;
        step(position('from'),'FROM',{pedidos:orders},'Lee la tabla de ejemplo.');
        const selected = [];
        for (const row of orders) {
          const ok = !match[2] || ops.get(match[3] === '=' ? '==' : match[3])(row[match[2]], Number(match[4]));
          if (ok) selected.push(row);
          if (match[2]) step(position('where'),'WHERE',{fila:row,aceptada:ok},ok?'Conserva esta fila.':'Descarta esta fila.');
        }
        const result = [cols.join(' | '), ...selected.map(row=>cols.map(c=>row[c]).join(' | '))].join('\n');
        step(position('select'),'SELECT',{filas:selected.length},'Proyecta las columnas solicitadas.',result);
      } else if (lang === 'http') {
        const match = code.trim().match(/^GET \/pedidos\/(\d+)$/);
        if (!match) fail('Usa GET /pedidos/2. Simulación local sin red.');
        const id = Number(match[1]), pedido = orders.find(r=>r.id === id);
        step(1,'Cliente',{ruta:code},'El cliente prepara una solicitud GET.');
        step(1,'Servidor',{id},'El servidor interpreta la ruta.');
        step(1,'Base de datos',{pedido:pedido || null},'Busca el identificador en pedidos.');
        const estado = pedido ? '200 OK' : '404 Not Found';
        step(1,'Cliente',{estado},'El cliente recibe la respuesta.',estado + '\n' + JSON.stringify(pedido || {error:'No existe'}));
      } else fail('Elige un lenguaje disponible.');
    } catch (e) { snapshot(e.message,true); }
    return frames;
  }

  function nextPause(frames, index, points) {
    for (let i=index+1; i<frames.length; i++) if (points.includes(frames[i].line)) return i;
    return frames.length-1;
  }

  const bugs = [
    { name:'El programa se detiene', concept:'Variables', task:'Muestra el precio guardado en la primera línea.',
      code:'precio = 18\nprint(preico)', wrong:'print(preico)', verify:[['18','18'], ['27','27']] },
    { name:'Cobro equivocado', concept:'Operadores', task:'Calcula el subtotal de todas las unidades.',
      code:'precio = 7\ncantidad = 3\nprint(precio + cantidad)', wrong:'precio + cantidad', verify:[['7','21'], ['12','36']] },
    { name:'Falla con un solo elemento', concept:'Listas', task:'Devuelve el último dato para cualquier lista no vacía.',
      code:'datos = [9]\nprint(datos[1])', wrong:'1', verify:[['[9]','9'], ['[4, 7, 3]','3'], ['[3, 6]','6']] },
    { name:'Pedidos perdidos', concept:'SQL', lang:'sql', task:'Incluye los pedidos con total mínimo de 30. Usa la misma comparación para otros mínimos.',
      code:'SELECT id FROM pedidos\nWHERE total > 30', wrong:'> 30', verify:[['30','id\n2\n3'], ['12','id\n1\n2\n3'], ['50','id']] },
    { name:'Memoria creciente', concept:'Bucles', task:'Suma los enteros desde cero hasta el límite excluido. Usa un acumulador numérico sin crear una lista por vuelta.',
      code:'suma = 0\nfor n in range(5):\n    suma = [suma, n]\nprint(suma)', wrong:'suma = [suma, n]',
      verify:[['5','10'],['10','45'],['1','0']], noLists:true },
    { name:'Vista desactualizada', concept:'Estado', task:'La pantalla debe mostrar el nuevo contador tras un clic. La variable vista representa el número que se dibuja.',
      code:'contador = 2\nvista = contador\ncontador = contador + 1\nvista = vista\nprint(vista)', wrong:'vista = vista',
      verify:[['2','3'],['8','9']], mirror:true },
    { name:'Una prueba falla', concept:'Funciones', task:'La función doble debe devolver el doble de su argumento y la consola debe imprimirlo una sola vez.',
      code:'def doble(x):\n    print(x * 2)\nprint(doble(6))', wrong:'print(x * 2)', verify:[['6','12'],['3','6']] },
    { name:'Regresión tras un cambio', concept:'Regresión', task:'Antes solo cobrábamos el precio. Ahora se resta un descuento fijo sin cambiar el tipo de dato.',
      code:'precio = 40\ndescuento = 5\nprint(precio + descuento)', wrong:'precio + descuento',
      previous:'precio = 40\nprint(precio)', verify:[['40','35'],['5','0'],['14','9']] },
  ];

  function check(task, code) {
    const [prefix,suffix] = task.code.split(task.wrong);
    // Keep the fixtures and output harness fixed. Only the faulty statement changes.
    const intact = code.startsWith(prefix) && code.endsWith(suffix) &&
      !code.slice(prefix.length, suffix ? -suffix.length : undefined).includes('\n');
    const results = task.verify.map(([input,expected]) => {
      const candidate = code.replace(task.verify[0][0], input);
      const frames = simulate(task.lang || 'python',candidate);
      const last = frames.at(-1);
      const shape = (!task.noLists || !frames.some(s => Object.values(s.env).some(object))) &&
        (!task.mirror || last.env.vista === last.env.contador);
      return {input,expected,actual:last.error ? last.note : last.out,
        ok:intact && !last.error && shape && last.out === expected};
    });
    return {ok:results.every(r=>r.ok), intact, results};
  }
  function lab(ctx, chosen) {
    const {main, esc, read, write} = ctx;
    const debug = ctx.route === 'laboratorio';
    const cases = debug ? Object.entries(bugs) : Object.entries(samples);
    const key = 'lab:' + ctx.route;
    const [id, task] = cases.find(([id]) => id === (chosen ?? read(key, ''))) || cases[0];
    const lang = task.lang || 'python';
    const progress = key + ':' + id;
    const saved = read(progress, {});
    const started = Date.now();
    let clean;
    const points = new Set(saved.points || []);
    const report = saved.report || [];
    const prompts = ['¿Qué está ocurriendo?', '¿Por qué ocurre?', '¿Cómo lo soluciono?', '¿Cómo evito que vuelva a suceder?'];
    let timer, frames, code = saved.code ?? task.code;
    let cursor = saved.cursor ?? -1, elapsed = saved.seconds || 0;
    let fixed = Boolean(saved.fixed);
    const explanation = lang === 'python'
      ? 'Simulador de Python básico. Admite números, texto simple, listas, diccionarios, índices, operaciones numéricas, if, for, range, len, print y funciones de un argumento. Hasta 300 pasos.'
      : lang === 'sql' ? 'Usa SELECT con id, total o * sobre pedidos y un filtro WHERE opcional. Datos de prueba: pedido 1 por 12, pedido 2 por 30, pedido 3 por 48.'
      : 'Envía GET /pedidos/1, /2 o /3 y prueba otro identificador. Todos los intercambios se simulan aquí, sin conexión de red.';
    const seconds = () => elapsed + Math.round((Date.now() - started) / 1000);
    main.innerHTML = `<section class="flab">
      <nav><a href="#/simulador" ${debug ? '' : 'aria-current="page"'}>Simulador</a>
        <a href="#/laboratorio" ${debug ? 'aria-current="page"' : ''}>Laboratorio de errores</a></nav>
      <h1>${debug ? 'Encuentra y corrige el fallo' : 'Ejecuta paso a paso'}</h1>
      <label>${debug ? 'Incidencia' : 'Ejemplo'}
        <select data-case>${cases.map(([value,t],i)=>`<option value="${value}" ${value===id?'selected':''}>${debug ? (read(key+':'+value,{}).fixed ? '✓ ' : '') + (i+1)+'. ' : ''}${esc(t.name)}</option>`).join('')}</select>
      </label>
      <p>${esc(debug ? task.task + ' Modifica solo la parte defectuosa de una línea.' : explanation)}</p>
      <div class="flab-stage">
        <div>
          <details data-editor><summary>Editar ${lang.toUpperCase()}</summary>
            <label>Programa o consulta
            <textarea rows="7" spellcheck="false" autocomplete="off" maxlength="4096" autocapitalize="off" translate="no"></textarea></label>
            <button type="button" data-restore>Restaurar original</button>
            ${debug ? '<p>' + esc(explanation) + '</p>' : ''}
          </details>
          <div class="flab-code" translate="no"></div>
          <small>Pulsa una línea para detenerte en ella.</small>
          <div class="flab-actions">
            <button type="button" data-go>▶ Ejecutar</button>
            <button type="button" data-back aria-label="Retroceder" title="Retroceder">◀</button>
            <button type="button" data-next>Avanzar ▸</button>
            <button type="button" data-reset>↺ Reiniciar</button>
            <label>Velocidad
              <select data-speed>
                <option value="1600">0,5×</option><option value="800" selected>1×</option><option value="400">2×</option><option value="200">4×</option>
              </select>
            </label>
          </div>
          <label class="flab-seek"><span data-progress></span><input type="range" min="-1" aria-label="Paso"></label>
        </div>
        <div class="flab-state">
          <div role="status" data-note></div>
          <h2>${lang === 'python' ? 'Pila de ejecución' : 'Componente actual'}</h2>
          <ol data-stack></ol>
          <h2>Variables y valores</h2>
          <dl data-env translate="no"></dl>
          <h2>Consola</h2>
          <pre data-out translate="no"></pre>
        </div>
      </div>
      <details><summary>Registro de ejecución</summary><ol data-log></ol></details>
      ${debug ? `
        <details><summary>Comparar versiones</summary><div class="flab-diff" translate="no"></div></details>
        <form>
          <h2>Informe de la incidencia</h2>
          <p>Responde las cuatro preguntas y comprueba la corrección con datos diferentes. Las pruebas verifican el código, no califican tu redacción.</p>
          <div class="flab-report">${prompts.map((s,i)=>`<label>${i+1}. ${s}<textarea rows="2" maxlength="600" required>${esc(report[i] || '')}</textarea></label>`).join('')}</div>
          <button type="submit" class="btn primary">Verificar corrección</button>
          <div data-result role="status"></div>
        </form>` : ''}
    </section>`;
    const root = main.querySelector('.flab');
    const $ = s => root.querySelector(s);
    const editor = $('textarea');
    const slider = $('input[type=range]');
    const run = $('[data-go]');
    const answers = [...root.querySelectorAll('form textarea')];
    const save = () => write(progress, {code, cursor, points:[...points], report:answers.map(t=>t.value), seconds:seconds(), fixed});
    editor.value = code;
    function stop() {
      clearTimeout(timer);
      timer = null;
      run.textContent = '▶ Ejecutar';
    }
    function draw() {
      const frame = frames[cursor];
      const prev = frames[cursor-1];
      slider.value = cursor;
      $('[data-progress]').textContent = 'Paso ' + (cursor+1) + ' de ' + frames.length;
      $('[data-back]').disabled = cursor < 0;
      $('[data-next]').disabled = cursor >= frames.length-1;
      for (const button of root.querySelectorAll('[data-line]')) {
        const n = Number(button.dataset.line);
        button.setAttribute('aria-pressed', String(points.has(n)));
        button.classList.toggle('flab-current', n === frame?.line);
        if (n === frame?.line) {
          const parent = button.parentNode;
          const offset = button.offsetTop - parent.scrollTop;
          if (offset < 0 || offset + button.offsetHeight > parent.clientHeight) parent.scrollTop = button.offsetTop - 50;
        }
      }
      const note = $('[data-note]');
      note.classList.toggle('flab-error', Boolean(frame?.error));
      note.textContent = frame ? 'Línea ' + frame.line + ' · ' + frame.note : 'Pulsa Avanzar para ver el primer paso.';
      $('[data-stack]').innerHTML = (frame?.stack || []).map(({name,env})=>`<li>${esc(name)}${name !== 'Inicio' && lang === 'python' ? ' (' + Object.entries(env).map(([k,v])=>esc(k+'='+show(v))).join(', ') + ')' : ''}</li>`).join('');
      const env = Object.entries(frame?.env || {});
      $('[data-env]').innerHTML = env.map(([name,value])=>{
        const changed = JSON.stringify(prev?.env[name]) !== JSON.stringify(value);
        const ref = frame.refs[name];
        return `<dt>${esc(name)}</dt><dd class="${changed ? 'flab-changed' : ''}">${ref ? '<b>↗ #' + ref + '</b> ' : ''}${esc(show(value))}</dd>`;
      }).join('');
      $('[data-out]').textContent = frame?.error ? [frame.out,frame.note].filter(Boolean).join('\n') : frame?.out || '…';
      $('[data-log]').innerHTML = frames.slice(0,cursor+1).map((s,i)=>`<li><button type="button" data-jump="${i}">L${s.line} · ${esc(s.note)}</button></li>`).join('');
    }
    function prepare() {
      frames = simulate(lang,code);
      cursor = Math.min(cursor, frames.length-1);
      slider.max = frames.length-1;
      $('.flab-code').innerHTML = code.split('\n').map((s,i)=>
        `<button type="button" data-line="${i+1}" aria-label="Punto de interrupción en línea ${i+1}: ${esc(s)}"><span>${i+1}</span><code>${esc(s)}</code></button>`
      ).join('');
      if (debug) {
        const version = (label,source,base) => '<div><b>' + label + '</b><pre>' +
          source.split('\n').map((s,i)=>base[i] === s ? esc(s) : '<mark>' + esc(s) + '</mark>').join('\n') + '</pre></div>';
        const old = task.previous || task.code;
        $('.flab-diff').innerHTML = version(task.previous ? 'Versión anterior' : 'Original',old,code.split('\n')) + version('Tu versión', code,old.split('\n'));
        $('[data-result]').textContent = fixed ? '✓ Incidencia resuelta.' : '';
      }
      draw();
    }
    function move(index) { stop(); cursor = index; draw(); save(); }
    function start() {
      if (timer) return stop();
      if (cursor === frames.length-1) cursor = -1;
      const until = nextPause(frames,cursor,[...points]);
      function tick() {
        if (!root.isConnected) return stop();
        cursor++;
        draw();
        save();
        if (cursor >= until) stop();
        else {
          run.textContent = 'Ⅱ Pausar';
          timer = setTimeout(tick, Number($('[data-speed]').value));
        }
      }
      tick();
    }
    editor.oninput = () => {
      stop();
      code = editor.value;
      cursor = -1;
      fixed = false;
      save();
      prepare();
    };
    editor.onkeydown = event => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        editor.blur();
        start();
      }
    };
    $('[data-restore]').onclick = () => {
      editor.value = task.code;
      editor.oninput();
    };
    $('[data-case]').onchange = e => {
      stop();
      save();
      write(key,e.target.value);
      clean = lab(ctx,e.target.value);
    };
    $('.flab-code').onclick = e => {
      const line = Number(e.target.closest('[data-line]')?.dataset.line);
      if (!line) return;
      stop();
      if (points.has(line)) points.delete(line);
      else points.add(line);
      draw();
      save();
    };
    $('[data-log]').onclick = e => {
      const button = e.target.closest('[data-jump]');
      if (button) move(Number(button.dataset.jump));
    };
    run.onclick = start;
    $('[data-back]').onclick = () => move(Math.max(-1,cursor-1));
    $('[data-next]').onclick = () => move(Math.min(frames.length-1,cursor+1));
    $('[data-reset]').onclick = () => move(-1);
    slider.oninput = () => move(Number(slider.value));
    if (debug) {
      for (const field of answers) field.oninput = save;
      $('form').onsubmit = event => {
        event.preventDefault();
        stop();
        const result = $('[data-result]');
        if (answers.some(field=>!field.value.trim())) {
          result.textContent = 'Completa el informe antes de verificar.';
          return;
        }
        const verdict = check(task,code);
        const already = fixed;
        fixed = verdict.ok;
        save();
        if (!already) ctx.record({kind:'debug',id:'lab-'+id,concept:task.concept,ok:fixed,seconds:seconds(),
          help:false,error:fixed ? '' : task.name});
        result.innerHTML = '<p>' + (fixed ? '✓ Corrección verificada.' :
          verdict.intact ? 'Revisa el comportamiento con estos datos.' : 'Conserva el resto del programa. Cambia solo la parte defectuosa.') +
          '</p>' + verdict.results.map(r=>`<p>${r.ok ? '✓' : '✕'} Entrada ${esc(r.input)} · Esperado ${esc(r.expected)} · Obtenido ${esc(r.actual || 'sin salida')}</p>`).join('');
      };
    }
    prepare();
    return () => { stop(); clean?.(); };
  }

  if (typeof module !== 'undefined') module.exports = {simulate, samples, bugs, check, nextPause};
  else window.ForjaLab = lab;
})();
