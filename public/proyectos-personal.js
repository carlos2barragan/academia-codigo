(() => {
  'use strict';

  // Each exercise contributes one line or block to a downloadable project.
  // Only approved tokens enter generated files. The browser never evaluates user code.
  const goals = {
    juego: {
      name: 'Videojuegos', title: 'El guardián del bosque', file: 'guardian.py',
      intro: 'Construye un RPG por turnos. Tienes una poción y debes sobrevivir a cuatro ataques.',
      steps: [
        ['Variables', 'Empieza con doce puntos de vida y ninguna moneda.', 'vida, monedas = ___, 0', '12'],
        ['Condicionales', 'La función debe devolver verdadero si la vida supera cero. Escribe el operador.', 'def vivo(vida):\n    return vida ___ 0', '>'],
        ['Bucles', 'Repite mientras ambos sigan vivos. Usa el bucle que comprueba una condición.', 'def combate():\n    ___ vivo(hero.vida) and vivo(rival.vida):\n        jugar()', 'while'],
        ['Listas', 'Crea un inventario con una sola poción. Escribe el nombre del objeto en minúsculas.', 'bolsa = ["___"]', 'poción'],
        ['Diccionarios', 'La espada debe quitar tres puntos de vida.', 'armas = {"espada": ___}', '3'],
        ['Funciones', 'Para que el daño no deje vida negativa, elige la función que devuelve el mayor valor.', 'def dano(valor):\n    return ___(0, valor - armas["espada"])', 'max'],
        ['Clases', 'Define una clase para ambos personajes. ¿Qué palabra reservada la declara?',
          '___ Personaje:\n    def __init__(self, puntos):\n        self.vida = puntos\nhero, rival = Personaje(vida), Personaje(11)', 'class'],
        ['Archivos', 'Completa el módulo de Python para guardar la partida en JSON.',
          'import ___\nfrom pathlib import Path\npartida = Path("bosque.partida.json")\ndef guardar():\n    partida.write_text(json.dumps([hero.vida, rival.vida, bolsa, monedas]))', 'json'],
        ['SQL', 'Ordena de mayor a menor el marcador de SQLite. Escribe la dirección en mayúsculas.',
          'import sqlite3\nranking = sqlite3.connect("bosque.db")\nranking.execute("CREATE TABLE IF NOT EXISTS puntos (monedas INTEGER)")\ndef tabla():\n    return ranking.execute("SELECT monedas FROM puntos ORDER BY monedas ___ LIMIT 5").fetchall()', 'DESC'],
        ['APIs', 'Tu API local de estadísticas devuelve texto JSON. ¿Qué función serializa un objeto a una cadena?',
          'def estadisticas():\n    return json.___({"clasificacion": tabla()})', 'dumps']
      ],
      finish: `def jugar():
    global monedas
    print("Vida", hero.vida, "Guardián", rival.vida, "Inventario", bolsa)
    accion = input("Atacar [a] o curarse [c]: ").lower()
    if accion == "c" and bolsa:
        bolsa.pop()
        hero.vida = min(12, hero.vida + 8)
    elif accion == "a":
        rival.vida = dano(rival.vida)
    else:
        return
    if vivo(rival.vida):
        hero.vida = max(0, hero.vida - 4)
    else:
        monedas += 5
    guardar()

if partida.exists() and input("¿Continuar partida? [s/n]: ").lower() == "s":
    datos = json.loads(partida.read_text())
    if datos[0] and datos[1]:
        hero.vida, rival.vida, bolsa, monedas = datos
combate()
ranking.execute("INSERT INTO puntos VALUES (?)", (monedas,))
ranking.commit()
print("Victoria" if vivo(hero.vida) else "Fin de partida", estadisticas())
ranking.close()`
    },
    ia: {
      name:'Inteligencia artificial', title:'Archivo de respuestas', file:'asistente.py',
      intro:'Construye un asistente de escritorio que recupera citas de un documento. Usarás un modelo local de coincidencia de palabras como punto de partida.',
      steps:[
        ['Python', 'Captura una pregunta desde la terminal.', 'def terminal():\n    print(chat(___("Pregunta: ")))','input'],
        ['Archivos','Elige el método de Path que lee un archivo de texto completo.',
          'from pathlib import Path\ndef leer(ruta):\n    return Path(ruta).___(encoding="utf-8").splitlines()','read_text'],
        ['SQL','Crea la tabla de historial. Escribe el verbo SQL en mayúsculas.',
          'import sqlite3\ndb = sqlite3.connect("historial.db")\ndb.execute("___ TABLE IF NOT EXISTS chat(pregunta TEXT, respuesta TEXT)")','CREATE'],
        ['APIs','El contrato del modelo local recibe una pregunta y el contexto. Devuelve el resultado al cliente.',
          'def chat(pregunta):\n    respuesta = modelo(pregunta, documentos)\n    db.execute("INSERT INTO chat VALUES (?,?)", (pregunta, respuesta))\n    db.commit()\n    ___ respuesta','return'],
        ['Vectores','El vector binario representa cada palabra una sola vez. ¿Qué colección de Python elimina duplicados?',
          'import re\ndef vector(texto):\n    return ___(re.findall(r"\\w+", texto.lower()))','set'],
        ['RAG','Recupera el fragmento con mayor coincidencia usando la función que toma el máximo. Aquí generamos una cita mediante una plantilla.',
          'def modelo(pregunta, textos):\n    opciones = [(len(vector(pregunta) & vector(t)), t) for t in textos]\n    puntos, texto = ___(opciones, default=(0, ""))\n    return "Según el texto: " + texto if puntos else "Sin evidencia"','max'],
        ['Evaluación','Compara el resultado sin evidencia con la salida esperada. Usa el operador de igualdad.',
          'assert modelo("luna", ["sol"]) ___ "Sin evidencia"\nassert "sol" in modelo("sol", ["sol", "luna"])','=='],
        ['Interfaz','Crea un botón en Tkinter. Escribe el nombre del componente que recibe el comando.',
          'import sys\nimport tkinter as tk\nfrom tkinter.filedialog import askopenfilename\ndocumentos = ["La tienda abre a las nueve.", "Vendemos té."]\nif "--terminal" in sys.argv:\n    terminal()\nelse:\n    app = tk.Tk()\n    app.title("Archivo de respuestas")\n    ruta = askopenfilename()\n    if ruta:\n        documentos = leer(ruta)\n    campo = tk.Entry(app)\n    campo.pack()\n    salida = tk.Label(app, wraplength=420)\n    tk.___(app, text="Consultar", command=lambda: salida.config(text=chat(campo.get()))).pack()\n    salida.pack()\n    app.mainloop()\ndb.close()','Button']
      ]
    },
    web: {
      name:'Aplicaciones web', title:'Carta del día', file:'carta.html', intro:'Crea una carta accesible con un contador de pedidos.',
      steps:[
        ['HTML','Usa el encabezado principal de primer nivel.', '<!doctype html><html lang="es"><meta charset="utf-8"><title>Carta</title><___>Café del puerto</h1>', 'h1'],
        ['CSS','Cambia el color del texto con la propiedad correspondiente.', '<style>body{font:22px system-ui;___:teal;padding:2em}button{font:inherit}</style>', 'color'],
        ['Estado','Al comenzar tienes cero pedidos.', '<button id="pedir">Pedir café</button> <output id="cantidad">0</output><script>\nlet pedidos = ___;', '0'],
        ['Eventos','Escucha el clic del botón con el nombre de evento en inglés.',
          'document.querySelector("#pedir").addEventListener("___", () => { document.querySelector("#cantidad").textContent = ++pedidos; });\n</script></html>', 'click']
      ]
    },
    movil: {
      name:'Aplicaciones móviles', title:'Paseo diario', file:'paseo.html', intro:'Construye una web para móvil que registra caminatas en el dispositivo.',
      steps:[
        ['Pantalla','Configura el ancho de viewport para el dispositivo.', '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=___, initial-scale=1"><title>Paseos</title>', 'device-width'],
        ['Interacción','El botón se debe poder tocar con comodidad. Usa una altura mínima de 48 píxeles.', '<style>body{font:22px system-ui;padding:1em}button{font:inherit;min-height:___px}</style><h1>Paseos</h1><button>Sumar paseo</button><p></p>', '48'],
        ['Persistencia','Convierte el valor recuperado a número con el constructor de JavaScript.', '<script>let n = ___(localStorage.getItem("paseos") || 0);', 'Number'],
        ['Actualización','Guarda el contador en el almacenamiento local. Completa el método de escritura.', 'function pintar(){document.querySelector("p").textContent = n + " paseos";}\npintar();document.querySelector("button").onclick = () => {localStorage.___("paseos", ++n);pintar()};</script></html>', 'setItem']
      ]
    },
    escritorio: {
      name:'Aplicaciones de escritorio', title:'Bloc de bolsillo', file:'bloc.py', intro:'Diseña una ventana de notas y exporta tu primer archivo de texto.',
      steps:[
        ['Ventana','Crea la raíz de Tkinter con su constructor de dos letras.', 'import tkinter as tk\nfrom tkinter.filedialog import asksaveasfilename\napp = tk.___()', 'Tk'],
        ['Editor','Usa el widget de texto multilínea.', 'nota = tk.___(app)\nnota.pack()', 'Text'],
        ['Archivos','Selecciona el modo de escritura de texto para guardar la nota.', 'def guardar():\n    ruta = asksaveasfilename(defaultextension=".txt")\n    if ruta:\n        with open(ruta, "___", encoding="utf-8") as archivo:\n            archivo.write(nota.get("1.0", "end-1c"))', 'w'],
        ['Eventos','Inicia el bucle principal de la interfaz.', 'tk.Button(app, text="Guardar como", command=guardar).pack()\napp.___()', 'mainloop']
      ]
    },
    datos: {
      name:'Análisis de datos', title:'Ventas por barrio', file:'ventas.py', intro:'Convierte una tabla de ventas en un informe ordenado por facturación.',
      steps:[
        ['Lectura','Separa el texto en filas con el método de cadenas adecuado.', 'ventas = "Sur,9\\nNorte,13\\nSur,7".___()', 'splitlines'],
        ['Limpieza','Convierte las cifras enteras de cada fila a un número.', 'datos = [(b, ___(v)) for b,v in (fila.split(",") for fila in ventas)]', 'int'],
        ['Agrupación','Acumula los importes de cada barrio con el operador de suma.', 'total = {}\nfor barrio, valor in datos:\n    total[barrio] = total.get(barrio, 0) ___ valor', '+'],
        ['Informe','Para ver la facturación mayor primero, activa el orden inverso.', 'for barrio, valor in sorted(total.items(), key=lambda par: par[1], reverse=___):\n    print(barrio, valor)', 'True']
      ]
    },
    auto: {
      name:'Automatizaciones', title:'Inventario de archivos', file:'inventario.py', intro:'Genera un listado de archivos por extensión sin mover ni borrar los originales.',
      steps:[
        ['Rutas','Usa un punto para indicar la carpeta actual.', 'from pathlib import Path\nfrom collections import Counter\ncarpeta = Path("___")', '.'],
        ['Recorrido','Enumera el contenido inmediato de esa carpeta.', 'entradas = carpeta.___()', 'iterdir'],
        ['Filtrado','Excluye directorios mediante el método de Path que detecta archivos.', 'extensiones = [f.suffix.lower() for f in entradas if f.___()]', 'is_file'],
        ['Conteo','Usa la clase de collections que cuenta repeticiones.', 'for ext,n in ___(extensiones).most_common():\n    print(ext or "sin extensión", n)', 'Counter']
      ]
    },
    empleo: {
      name:'Primer empleo', title:'Gestor de candidaturas', file:'candidaturas.py', intro:'Modela tu búsqueda laboral y comprueba la regla de seguimiento con pruebas.',
      steps:[
        ['Datos','Empieza una colección vacía y ordenada con el constructor de listas.', 'vacantes = ___()', 'list'],
        ['Funciones','Añade una candidatura al final de la lista.', 'def solicitar(nombre):\n    vacantes.___({"empresa":nombre, "fase":"enviada"})', 'append'],
        ['Filtros','Devuelve las candidaturas pendientes. Escribe el operador de igualdad.', 'def pendientes():\n    return [v for v in vacantes if v["fase"] ___ "enviada"]', '=='],
        ['Pruebas','Comprueba que una única candidatura sigue pendiente con la palabra reservada para una aserción.', 'solicitar("Café Azul")\nsolicitar("Luna")\nvacantes[0]["fase"] = "entrevista"\n___ len(pendientes()) == 1\nprint(pendientes())', 'assert']
      ]
    }
  };

  function check(step, input) {
    return typeof input === 'string' && input.trim() === step[3];
  }

  function compile(goal, answers) {
    if (!goal.steps.every((step, i) => check(step, answers[i]))) return null;
    return goal.steps.map(step => step[2].replace('___', step[3])).concat(goal.finish || '').join('\n');
  }

  function turn(game, action) {
    if (!game.life || !game.foe) return game;
    const next = {...game};
    if (action === 'heal' && next.potions) {
      next.potions--;
      next.life = Math.min(12, next.life + 8);
    } else if (action === 'hit') next.foe = Math.max(0, next.foe - 3);
    else return game;
    if (!next.foe) next.coins += 5;
    else next.life = Math.max(0, next.life - 4);
    return next;
  }

  function question(doc, query) {
    const words = s => new Set(s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().match(/\p{L}{3,}/gu));
    const terms = words(query);
    let matching = 0, result = null;
    doc.split('\n').forEach((text, i) => {
      const score = [...words(text)].filter(w => terms.has(w)).length;
      if (score > matching) {
        matching = score;
        result = {line: i+1, text};
      }
    });
    return result;
  }

  const tickets = [
    {
      title:'Cobrar un pedido', type:'Función', priority:'Alta', concept:'Operadores',
      client:'Necesitamos calcular el precio total de una compra.',
      ask:'¿Los precios incluyen impuestos?', reply:'Sí. Todos los valores se expresan en pesos enteros.',
      patch:'def total(precio, cantidad):\n    return precio ___ cantidad',
      task:'Completa el operador para cobrar todas las unidades.',
      answer:'*', proof:'assert total(3500, 3) == ___', test:'10500',
      note:'Multiplicar el precio por las unidades mantiene el precio unitario intacto.'
    },
    {
      title:'Premiar la fidelidad', type:'Cambio', priority:'Media', concept:'Condicionales',
      client:'El cliente quiere aplicar descuentos a los clientes habituales.',
      ask:'¿Cuánto ahorra un cliente habitual?', reply:'El 10 % del total. Redondeamos el importe final hacia abajo.',
      patch:'def cobrar(total, habitual):\n    return total * ___ // 100 if habitual else total',
      task:'Escribe el porcentaje que se cobra.', answer:'90', proof:'assert cobrar(8500, True) == ___',test:'7650',
      note:'Al cobrar el 90 % aplicas una rebaja del 10 %. Falta confirmar que el resto pague el total.'
    },
    {
      title:'Conservar pedidos', type:'Incidencia', priority:'Alta', concept:'Archivos',
      client:'Los pedidos desaparecen cuando cerramos la aplicación. Necesitamos guardarlos.',
      ask:'¿Reemplazamos el archivo al cerrar?', reply:'Cada pedido agrega una línea. Deben conservarse las anteriores.',
      patch:'def guardar(importe):\n    with open("pedidos.txt", "___") as f:\n        print(importe, file=f)',
      task:'Escribe la letra del modo de apertura que añade al final.',answer:'a',
      proof:'Partimos de 2 líneas. Tras guardar(3000), ¿cuántas habrá?',test:'3',
      note:'Abrir en modo de anexado preserva los registros anteriores.'
    },
    {
      title:'Validar cantidades', type:'Incidencia', priority:'Crítica', concept:'Validación',
      client:'Hay un error cuando el cliente introduce cantidades negativas.',
      ask:'¿Puedo pedir cero cafés?',reply:'Un pedido válido empieza en una unidad. Rechaza también el cero.',
      patch:'def valida(cantidad):\n    if cantidad ___ 0:\n        raise ValueError("Cantidad no válida")',
      task:'Completa la comparación que rechaza los valores inválidos.',answer:'<=',
      proof:'¿Qué excepción concreta debe comprobar la prueba de valida(-1)?',test:'ValueError',
      note:'Añade un caso para el cero y otro para una unidad. Así proteges el límite.'
    },
    {
      title:'Revisar el cambio de Ana', type:'Revisión',priority:'Alta', concept:'Lectura de código',
      client:'Otro desarrollador ha cambiado parte del programa. Revisa sus cambios antes de integrarlos.',
      ask:'¿Quién tiene derecho al descuento?',reply:'Solo las personas registradas como habituales.',
      patch:'- return cobrar(total, habitual)\n+ return cobrar(total, True)',
      task:'Escribe aprobar o rechazar según la regla acordada.',answer:'rechazar',
      proof:'Sin descuento, ¿cuánto se debe cobrar por una cuenta de 7000?',test:'7000',
      note:'El cambio aplica el descuento a todas las personas. Pide restaurar la condición y adjuntar una prueba.'
    },
    {
      title:'Diagnosticar la demora', type:'Rendimiento',priority:'Media', concept:'Complejidad',
      client:'La aplicación empieza a funcionar lentamente cuando tenemos miles de pedidos. Investiga qué ocurre.',
      ask:'¿Qué parte tarda más?',reply:'Para cada pedido se vuelve a sumar toda la lista. Con 1000 pedidos son 1 000 000 de lecturas.',
      patch:'for p in pedidos:\n    mostrar(p, sum(pedidos))',
      task:'La colección no cambia. ¿Calcularías la suma antes o dentro del bucle? Escribe una palabra.',answer:'antes',
      proof:'Con 1000 pedidos, ¿cuántas veces se ejecutaría sum tras la mejora?',test:'1',
      note:'Calcula el total una vez y reutilízalo. Compara el tiempo con la misma entrada y verifica que la salida no cambie.'
    }
  ];
  const columns = ['Pendiente','En curso','En revisión','Aceptado'];

  function transition(ticket, state, action, evidence) {
    if (!state && action === 'start') return 1;
    const complete = ['answer','test','reason','commit'].every(k => evidence[k]?.trim());
    if (state === 1 && action === 'submit' && complete) return 2;
    if (state === 2 && action === 'accept') {
      return evidence.answer.trim() === ticket.answer && evidence.test.trim() === ticket.test ? 3 : 1;
    }
    return state;
  }

  async function importFile(file) {
    if (file.size > 64000 || file.name.length > 120 ||
        !/^[^./\\\x00-\x1f][^/\\\x00-\x1f]*\.(py|md|txt|js|ts|html|css|sql|java|csv|json|cpp|cs)$/i.test(file.name)) {
      throw Error('Usa un archivo de código o texto de hasta 64 KB, sin rutas ni archivos ocultos.');
    }
    const text = await file.text();
    if (text.includes('\0')) throw Error('Este archivo contiene datos binarios. Importa texto UTF-8.');
    return {name:file.name, text};
  }

  function download(name, text) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'}));
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  function projects(ctx) {
    const {main, route, read, write, esc, toast, record, state} = ctx;
    const requested = ctx.parts?.[0];
    if (route === 'proyectos' && Object.hasOwn(goals, requested)) write('goal',requested);
    else if (requested) return window.paginaError(main);
    const header = [
      ['proyectos','Proyectos'],['studio','Forja Studio'],['portafolio','Portafolio']
    ].map(([id,label])=>`<a href="#/${id}" ${route===id?'aria-current="page"':''}>${label}</a>`).join('');
    const title = route === 'studio' ? 'Forja Studio' : route === 'portafolio' ? 'Mi portafolio' : 'Mis proyectos';
    if (typeof document !== 'undefined') document.title = title + ' · Forja';
    const section = (body) => {
      main.innerHTML = `<section class="pj"><nav aria-label="Proyectos">${header}</nav>${body}</section>`;
      return main.querySelector('.pj');
    };
    const event = (kind,id,concept,title,started,ok=true) => record({
      kind,id,concept,title,ok,seconds:Math.round((Date.now()-started)/1000),help:false,
      error:ok ? '' : 'Revisar ' + concept
    });
    const completed = key => compile(goals[key],read('projects:'+key,{}).answers || []);
    let started = Date.now();
    const exam = ctx.mode === 'examen';

    function workshop() {
      const chosen = read('goal','');
      const key = Object.hasOwn(goals, chosen) ? chosen : 'juego';
      const goal = goals[key];
      const store = 'projects:' + key;
      const progress = read(store,{answers:[],index:0});
      const {steps} = goal;
      const solved = steps.filter((s,i)=>check(s,progress.answers[i])).length;
      const done = solved === steps.length;
      const index = Math.min(progress.index,steps.length-1);
      const [concept,task,code] = steps[index];
      const options = Object.entries(goals).map(([k,g])=>`<option value="${k}" ${key===k?'selected':''}>${g.name}</option>`);
      const timeline = steps.map(([name],i)=>`<button data-stage="${i}" ${i===index?'aria-current="step"':''} ${i>solved?'disabled':''}><b>${i<solved?'✓':i+1}</b> ${name}</button>`);
      const activity = done && !exam
        ? `<p>Ya puedes descargar el proyecto en tu portafolio. Guarda el archivo en una carpeta nueva para proteger tus datos.</p>
           <a href="#/portafolio" class="btn primary">Abrir mi proyecto</a>
           <section class="pj-demo"></section>`
        : '';
      const root = section(`<label class="pj-choice">Quiero crear <select data-goal>${options.join('')}</select></label>
        <h1>${goal.title}</h1><p>${goal.intro}</p>
        <div class="pj-progress"><progress value="${solved}" max="${steps.length}"></progress> ${solved} de ${steps.length} pasos</div>
        <div class="pj-work"><aside aria-label="Pasos del proyecto">${timeline.join('')}</aside>
          <article><h2>${concept}</h2><p>${task}</p>
          <pre translate="no">${esc(code)}</pre>
          <form><label>Completa el hueco <input translate="no" name="token" autocomplete="off" maxlength="48" ${index<solved?'readonly':''} required value="${esc(progress.answers[index] || progress.draft || '')}"></label>
          <button class="btn primary" ${index<solved?'disabled':''}>${index<solved?'Comprobado':'Comprobar'}</button></form>
          <div role="status">${index<solved&&!done?'<button class="btn" data-stage="'+solved+'">Seguir con el proyecto</button>':''}</div>
          ${activity}</article></div>
          <p>¿Ya tienes un repositorio? <a href="#/reto/pr-1">Practica la entrega de un README</a>.</p>`);
      root.onchange = e => {
        if (!e.target.matches('[data-goal]')) return;
        write('goal',e.target.value);
        if (requested) location.hash = '#/proyectos';
        else workshop();
      };
      root.onclick = e => {
        const button = e.target.closest('[data-stage]');
        if (!button || button.disabled) return;
        progress.index = Number(button.dataset.stage);
        write(store,progress);
        workshop();
      };
      root.oninput = e => {
        if (e.target.name !== 'token' || index < solved) return;
        progress.draft = e.target.value;
        write(store,progress);
      };
      root.onsubmit = e => {
        e.preventDefault();
        if (index !== solved || done) return;
        const input = e.target.elements.token;
        if (!check(steps[index],input.value)) {
          event('practice',key+'-'+index,concept,goal.title,started,false);
          root.querySelector('[role=status]').textContent = exam ? 'Respuesta incorrecta.' : 'Vuelve a leer el requisito. Escribe solo lo que falta, respetando las mayúsculas.';
          input.focus();
          return;
        }
        progress.answers[index]=input.value.trim();
        progress.draft='';
        progress.index=index+1;
        write(store,progress);
        event(index+1===steps.length?'project':'practice',key+'-'+index,concept,goal.title,started);
        started=Date.now();
        workshop();
        const next = main.querySelector('.pj input');
        if (next) next.focus();
      };
      if (done && !exam) demo(root.querySelector('.pj-demo'), key);
    }

    function demo(area,key) {
      if (key === 'juego') {
        const initial = {life:12, foe:11, coins:0, potions:1};
        const game = read('projects:game',initial);
        const finished = !game.life || !game.foe;
        area.innerHTML = `<h3>${!game.life?'Fin de la partida':!game.foe?'¡Has ganado!':'Turno de combate'}</h3>
          <label>Tu vida <meter min="0" max="12" value="${game.life}"></meter> ${game.life}</label>
          <label>Guardián <meter min="0" max="11" value="${game.foe}"></meter> ${game.foe}</label>
          <p>Monedas ganadas · ${game.coins}</p>
          <button class="btn" data-action="hit" ${finished?'disabled':''}>Espada · 3 de daño</button>
          <button class="btn" data-action="heal" ${finished||!game.potions?'disabled':''}>Poción · ${game.potions}</button>
          <button class="btn" data-action="restart">Nueva partida</button>`;
        area.onclick = e => {
          const action = e.target.dataset.action;
          if (!action) return;
          write('projects:game',action==='restart'?initial:turn(game,action));
          demo(area,key);
        };
      } else if (key === 'ia') {
        area.innerHTML = `<h3>Consulta un texto</h3><p>Prueba local por coincidencia de palabras. Las respuestas citan una línea del texto.</p>
          <label>Documento <textarea>La cafetería abre los lunes.
El té cuesta 3000 pesos.</textarea></label>
          <label>Pregunta <input value="¿Cuándo abre?"></label>
          <button type="button" class="btn">Buscar una cita</button><p role="status"></p>`;
        area.querySelector('button').onclick = () => {
          const match = question(area.querySelector('textarea').value,area.querySelector('input').value);
          area.querySelector('[role=status]').textContent = match ? 'Línea ' + match.line + ' · ' + match.text : 'Sin evidencia';
        };
      }
    }

    function studio() {
      const board = read('projects:studio',{active:0,work:tickets.map(()=>({status:0}))});
      const {active,work} = board;
      const save = () => write('projects:studio',board);
      const ticket = tickets[active], item = work[active];
      const boardHTML = columns.map((col,stage)=>{
        const cards = tickets.map((t,i)=> work[i].status===stage ? `<button data-card="${i}" ${i===active?'aria-current="true"':''}>
          <small>CAF-${i+1} · ${t.priority}</small>${t.title}</button>` : '').join('');
        return `<section><h3>${col}</h3>${cards||'<span aria-label="Vacío">—</span>'}</section>`;
      });
      const blocked = active>0 && work[active-1].status!==3;
      const field = (id,label,max=60) => `<label>${label}<input name="${id}" value="${esc(item[id] || '')}" maxlength="${max}" required ${item.status!==1?'readonly':''}></label>`;
      const task = item.status === 0
        ? blocked ? '<p>Antes de empezar, completa el encargo anterior.</p>' : '<button data-action="start" class="btn primary">Empezar tarea</button>'
        : `<p><b>Ana · Desarrollo</b></p><pre translate="no">${esc(ticket.patch)}</pre>
          <form>${field('answer',ticket.task)}${field('test',ticket.proof)}
          ${field('reason','Documenta por qué tu cambio cumple el requisito.',300)}
          ${field('commit','Mensaje de commit para la rama cafe/'+(active+1),120)}
          ${item.status===1?'<button class="btn primary">Enviar a revisión</button>':''}</form>
          ${item.status===2?'<button data-action="accept" class="btn primary">Ver revisión de Leo</button>':''}
          ${item.status===3?`<p><b>Leo · Aceptado</b> ${ticket.note}</p>
            ${active+1<tickets.length?`<button class="btn primary" data-card="${active+1}">Siguiente encargo</button>`:'<p>Entrega final aceptada. Tu informe está en el portafolio.</p>'}`:''}`;
      const root = section(`<h1>Forja Studio</h1>
        <p>Bienvenido, ${esc(state.usuario)}. Tenemos una cafetería que necesita una aplicación para gestionar sus pedidos.</p>
        <div class="pj-board" aria-label="Tablero Kanban">${boardHTML.join('')}</div>
        <article class="pj-ticket" tabindex="-1">
          <small>CAF-${active+1} · ${ticket.type} · ${columns[item.status]}</small><h2>${ticket.title}</h2>
          <p><b>Inés · Cafetería</b> ${ticket.client}</p>
          <details><summary>Reunión de requisitos · ${ticket.ask}</summary><p>${ticket.reply}</p></details>
          <p><b>Leo · Responsable técnico</b> Adjunta el cambio, la prueba y la justificación. Aquí simulamos la revisión sin modificar Git.</p>
          <p role="status">${esc(item.feedback||'')}</p>${task}
        </article>`);
      function refresh() {
        save();
        studio();
        main.querySelector('.pj-ticket').focus();
      }
      function move(action) {
        const next = transition(ticket,item.status,action,item);
        item.feedback='';
        if (action==='start') item.started=Date.now();
        if (action==='accept') {
          if (next===1) {
            item.feedback = exam?'Revisión pendiente de correcciones.':
              (item.answer.trim()!==ticket.answer?'Leo pide revisar el cambio con los requisitos de Inés.':'Leo pide corregir el resultado esperado de la prueba.');
          }
          event(active===4?'review':'tests','studio-'+active,ticket.concept,ticket.title,item.started,next===3);
        }
        if (action==='submit' && next===1) item.feedback='Completa los cuatro campos antes de entregar.';
        item.status=next;
        refresh();
      }
      root.oninput=e=>{
        if (e.target.name) {
          item[e.target.name]=e.target.value;
          save();
        }
      };
      root.onsubmit=e=>{e.preventDefault();move('submit');};
      root.onclick=e=>{
        const target=e.target.closest('button');
        if (!target) return;
        if (target.dataset.card!==undefined) {
          board.active=Number(target.dataset.card);
          refresh();
        } else if (target.dataset.action) move(target.dataset.action);
      };
    }

    function portfolio() {
      const saved=read('projects:files',[]);
      const list=Object.entries(goals).flatMap(([key,goal])=>{
        const text=completed(key);
        return text ? [{name:goal.file,text,title:goal.title}] : [];
      });
      const work=read('projects:studio',{}).work || [];
      if(work.length===tickets.length && work.every(t=>t.status===3)) {
        list.push({name:'studio.md',title:'Informe de cafetería',text:work.map((w,i)=>
          `## ${tickets[i].title}\n\n${w.commit}\n\n${w.reason}\n\nCambio: ${w.answer}\nPrueba: ${w.test}`).join('\n\n')});
      }
      const all=list.concat(saved);
      const cards=all.map((entry,i)=>`<article>
        <h2>${esc(entry.title || entry.name)}</h2>
        <p>${entry.title?'Completado en Forja':'Importación local'} · ${esc(entry.name)}</p>
        <details><summary>Leer el archivo</summary><pre translate="no">${esc(entry.text)}</pre></details>
        <button class="btn" data-export="${i}">Descargar ${esc(entry.name)}</button>
        ${i>=list.length?`<button class="btn" data-remove="${i-list.length}">Quitar del portafolio</button>`:''}
      </article>`);
      const root=section(`<h1>Mi portafolio</h1>
        <p>Completa los pasos de un proyecto para obtener su archivo. Tus entregas se conservan en este navegador.</p>
        ${exam ? '<p>El material de consulta queda oculto durante el examen.</p>' : `<details open><summary>Abrir en VS Code</summary>
        <ol>
          <li>Descarga el archivo en una carpeta nueva y ábrela desde Archivo → Abrir carpeta en VS Code.</li>
          <li>Revisa el código antes de ejecutarlo. Para un proyecto Python usa <code>python nombre.py</code> en la terminal. Abre los archivos HTML en el navegador.</li>
          <li>Modifica tu archivo y vuelve a importarlo para comparar versiones. Cada importación guarda una copia independiente.</li>
        </ol></details>
        <label>Importa uno o varios archivos de texto
          <input type="file" multiple accept=".py,.md,.txt,.js,.ts,.html,.css,.sql,.java,.csv,.json,.cpp,.cs">
        </label>
        <p>Hasta 64 KB por archivo y 20 copias. Evita incluir contraseñas y datos personales. Forja conserva el texto localmente sin ejecutarlo.</p>
        <p role="status"></p>
        ${cards.join('')||'<a href="#/proyectos" class="btn primary">Crear mi primer proyecto</a>'}`}`);
      root.onchange=async e=>{
        const files=[...e.target.files];
        if(!files.length) return;
        try {
          if(files.length + saved.length > 20) throw Error('El portafolio permite hasta 20 copias. Quita alguna antes de importar.');
          const entries=await Promise.all(files.map(importFile));
          if(!root.isConnected) return;
          if(write('projects:files',saved.concat(entries))===false) throw Error('No se pudo guardar. Comprueba el espacio local disponible.');
          portfolio();
        } catch(error) {
          root.querySelector('[role=status]').textContent=error.message;
          e.target.value='';
        }
      };
      root.onclick=e=>{
        const {export:idx, remove} = e.target.dataset;
        if (idx!==undefined) download(all[idx].name,all[idx].text);
        if (remove!==undefined && window.confirm('¿Quitar esta copia del portafolio? El archivo original se conservará.')) {
          write('projects:files',saved.filter((_,i)=>i!==Number(remove)));
          portfolio();
        }
      };
    }

    if (route==='studio') studio();
    else if(route==='portafolio') portfolio();
    else workshop();
  }

  if (typeof module !== 'undefined') module.exports = {goals,compile,check,turn,question,transition,tickets,importFile,projects};
  else window.ForjaProyectos = projects;
})();

