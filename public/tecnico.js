(() => {
  'use strict';

  const vocabulary = [
    ['Function','Función','This function counts the items.'],
    ['Return value','Valor de retorno','The return value is an integer.'],
    ['Argument','Argumento','Pass a list as the argument.'],
    ['Parameter','Parámetro','The parameter is called items.'],
    ['Statement','Sentencia','The last statement returns the total.'],
    ['Undefined','No definido','That variable is undefined.'],
    ['Expected','Se esperaba','Expected a number.'],
    ['Unexpected','Inesperado','Unexpected end of input.'],
    ['Loop','Bucle','The loop runs twice.'],
    ['Index','Índice','The first index is zero.'],
    ['List','Lista','Add an item to the list.'],
    ['Dictionary','Diccionario','The dictionary has two keys.'],
    ['Query','Consulta','This query returns one row.'],
    ['Request','Petición','Send a request to the server.'],
    ['Response','Respuesta','Check the response status.'],
    ['Branch','Rama','Create a new branch.'],
    ['Test','Prueba','The test failed.'],
    ['Issue','Incidencia','Can you reproduce this issue?']
  ];

  const errors = {
    NameError:['Name error','El nombre no está definido en este ámbito. Comprueba la escritura y si se definió antes del uso.'],
    TypeError:['Type error','La operación no admite ese tipo de dato. Inspecciona los tipos de los operandos.'],
    ValueError:['Value error','El tipo puede ser válido y el valor incompatible. Revisa la entrada.'],
    IndexError:['Index error','El índice no corresponde a una posición existente. Compara el índice con la longitud.'],
    KeyError:['Key error','Falta una clave en el diccionario. Compara sus claves con la que pediste.'],
    AttributeError:['Attribute error','El objeto no ofrece ese atributo. Confirma el tipo y el nombre del método.'],
    IndentationError:['Indentation error','La sangría no forma un bloque válido. Comprueba los espacios después de los dos puntos.'],
    SyntaxError:['Syntax error','Python no entiende la estructura. Mira la línea marcada y la anterior.'],
    ZeroDivisionError:['Zero division error','El divisor vale cero. Decide cómo manejar ese caso antes de dividir.'],
    ModuleNotFoundError:['Module not found error','Python no localizó el módulo. Compara su nombre y el entorno activo.'],
    FileNotFoundError:['File not found error','No se encontró el archivo. Comprueba la ruta y el directorio de trabajo.'],
    UnboundLocalError:['Unbound local error','La variable local todavía no tiene un valor en ese camino de ejecución.']
  };

  function diagnose(raw) {
    const message=String(raw || '').split('\n').reverse().find(s=>/\b[A-Z]\w*Error:/.test(s));
    if (!message) return null;
    const [,kind,detail]=message.match(/\b([A-Z]\w*Error):\s*(.*)/);
    const [name,tip]=errors[kind] || [kind.replace(/Error$/, ' error'),'Lee el nombre del error y el detalle tras los dos puntos. Revisa la última línea de tu programa en la traza.'];
    return {kind,message:message.trim().slice(0,360),tip,speech:name+'. '+detail.slice(0,280)};
  }

  const modules = [
    {
      id:'docs',name:'Documentación',speaker:'Python · len',
      task:'Lee el extracto de la documentación de Python. Describe el resultado en inglés.',
      source:'https://docs.python.org/3/library/functions.html#len',
      turns:[
        {line:'“Return the length (the number of items) of an object.” What does len return?',
          rule:/\b(length|number of items|item count)\b/i,example:'It returns the length.',hint:'Nombra lo que cuenta len. Busca la explicación entre paréntesis.'},
        {line:'What does len(["blue", "green"]) return?',
          rule:/\b(two|2)\b/i,short:true,example:'It returns two.',hint:'Cuenta los elementos, no las letras.'}
      ]
    },
    {
      id:'colega',name:'Compañero',speaker:'Alex · Desarrollo',
      task:'El importador falla con un archivo vacío. Pide ayuda a un compañero y acuerda una acción.',
      turns:[
        {line:'What happened with the import?', rule:/\b(empty|blank)\s+(csv|file|input)/i,
          example:'It fails on an empty file.',hint:'Incluye el tipo de entrada que provoca el fallo.'},
        {line:'Can we reproduce it before making changes?',rule:/\b(test|reproduce|replicate|try)\b/i,
          example:'I will write a test first.',hint:'Propón una prueba para repetir el fallo.'}
      ]
    },
    {
      id:'explicar',name:'Explicar código',speaker:'Sam · Revisión',
      task:'Usa tu último reto o piensa en una función que hayas escrito. Explica en voz alta qué recibe y qué devuelve.',
      turns:[
        {line:'What input does your function take?',rule:/\b(takes?|accepts?|receives?|reads?)\s+\S+/i,
          example:'It takes a list of prices.',hint:'Usa un verbo para recibir o leer y nombra un dato.'},
        {line:'What does it return or display?',rule:/\b(returns?|displays?|prints?|outputs?)\s+\S+/i,
          example:'It returns the total price.',hint:'Explica el resultado con un verbo y el dato de salida.'}
      ]
    },
    {
      id:'commit',name:'Commits',speaker:'Alex · Repositorio',
      task:'Corregiste una división por cero. Escribe un mensaje de commit en inglés que describa el cambio.',
      turns:[
        {line:'Write a one-line commit starting with fix: and mention the zero divisor.',
          rule:/^fix:\s+\w+[^\n]*\bzero\b[^\n]*$/i,example:'fix: prevent division by zero',hint:'Empieza por fix: y describe la causa incluyendo zero.'}
      ]
    },
    {
      id:'entrevista',name:'Entrevista',speaker:'Taylor · Entrevista',
      task:'En una prueba técnica te preguntan cómo localizarías un fallo intermitente.',
      turns:[
        {line:'How would you investigate an intermittent failure?',rule:/\b(reproduce|logs?|trace|debugger|investigate|isolate)\b/i,
          example:'I would inspect the logs and reproduce the failure.',hint:'Indica con qué evidencia empezarías.'},
        {line:'How would you make sure the bug does not come back?',rule:/\b(tests?|regression|testing)\b/i,
          example:'I would add a regression test.',hint:'Menciona una prueba que proteja el cambio.'}
      ]
    },
    {
      id:'reunion',name:'Reunión',speaker:'Jordan · Equipo',
      task:'En la reunión diaria, informa de tu avance, el plan de hoy y un bloqueo.',
      turns:[
        {line:'What did you work on yesterday?',rule:/\b(fixed|worked|wrote|reviewed|built|added|tested|finished|completed|implemented)\b/i,
          example:'I reviewed the payment code.',hint:'Cuenta algo concreto usando el pasado.'},
        {line:'What are you going to do today?',rule:/\b(will|plan to|going to)\s+\w+/i,
          example:'I will add more tests.',hint:'Expresa una acción futura.'},
        {line:'Do you need anything from the team?',rule:/\b(need|blocked|waiting|help|no blockers)\b/i,
          example:'I need help with the test data.',hint:'Identifica un bloqueo o indica que no tienes ninguno.'}
      ]
    },
    {
      id:'incidencia',name:'Incidencias',speaker:'Maya · Soporte',
      task:'Lee el reporte del cliente. Contesta qué ocurrió y qué debía ocurrir.',
      turns:[
        {line:'“I clicked Pay twice and got two receipts.” What went wrong?',rule:/\b(twice|duplicate|duplicated|two receipts|two payments)\b/i,
          example:'The user received two receipts.',hint:'Describe la duplicación observada sin inventar un cobro.'},
        {line:'What was the expected result?',rule:/\b(one|single)\s+(receipt|confirmation)\b/i,
          example:'The user should get one receipt.',hint:'Indica cuántos comprobantes esperaba recibir.'}
      ]
    }
  ];

  function assess(turn, answer, exam=false) {
    const brief=!turn.short && answer.trim().split(/\s+/).length<3;
    const ok=!brief && turn.rule.test(answer.trim());
    const hint=brief?'Escribe una frase de al menos tres palabras.':turn.hint;
    return {ok,feedback:ok?'La respuesta contiene la idea buscada.':exam?'Respuesta incompleta.':hint};
  }

  // A browser without an installed language pack must stay in text-only mode.
  async function listen(Recognition, result, finish, active=()=>true) {
    if (!Recognition?.available) return null;
    const rec=new Recognition();
    if (!('processLocally' in rec)) return null;
    rec.processLocally=true;
    rec.lang='en-US';
    if (await Recognition.available({langs:[rec.lang],processLocally:true}) !== 'available' || !active()) return null;
    rec.onresult=e=>{ if(active()) result(e.results[0][0].transcript); };
    rec.onerror=()=>finish('No se pudo transcribir. Revisa el permiso del micrófono o escribe la respuesta.');
    rec.onend=()=>finish();
    rec.start();
    return rec;
  }

  function say(ctx,text,rate=.86) {
    const hasVoice=window.speechSynthesis?.getVoices().some(v=>v.localService && /^en\b/i.test(v.lang));
    if (!hasVoice || !ctx.decir) return ctx.toast('No se encontró una voz inglesa instalada en este dispositivo.');
    ctx.decir(text,'en',rate,true);
  }

  function words(entries) {
    return entries.map(([term,meaning,sample])=>`<div><dt lang="en">${term}</dt><dd>${meaning}</dd>
      <dd lang="en">${sample}</dd><dd><button type="button" data-say="${term}. ${sample}">Escuchar</button></dd></div>`).join('');
  }

  function glossary(ctx,node) {
    if (ctx.mode==='examen' || !node || node.querySelector('.tec-mini')) return;
    const text=node.textContent.toLowerCase();
    const entries=vocabulary.filter(([term,meaning])=>text.includes(term.toLowerCase()) || text.includes(meaning.toLowerCase()));
    if (/funci[oó]n|function/.test(text)) entries.unshift(...vocabulary.slice(0,4));
    const subset=[...new Set([...entries,...vocabulary])].slice(0,4);
    const box=document.createElement('details');
    box.className='tec-mini';
    box.innerHTML=`<summary>Inglés técnico de esta clase</summary>
      <dl class="tec-words">${words(subset)}</dl><a href="#/tecnico">Practicar una conversación</a>`;
    box.onclick=e=>{if(e.target.dataset.say) say(ctx,e.target.dataset.say);};
    node.insertBefore(box,node.querySelector(':scope > .lbody'));
  }

  function technical(ctx) {
    const {main,esc,read,write,record}=ctx;
    const exam=ctx.mode==='examen';
    const draft=read('draft',{})||{};
    const real=diagnose(draft.error);
    const error=real||diagnose("NameError: name 'edad' is not defined");
    const key=exam?'tecnico:exam':'tecnico:work';
    let saved=read(key,{module:0,index:0,answers:[],completed:[]});
    let recognition, session=0, started=Date.now();
    let root;
    if(typeof document!=='undefined') document.title='Inglés técnico · Forja';
    function stop() {
      session++;
      recognition?.abort();
      recognition=null;
    }
    function render() {
      stop();
      const scenario=modules[saved.module],turn=scenario.turns[saved.index];
      const nav=modules.map((m,i)=>`<button data-index="${i}" ${saved.module===i?'aria-current="true"':''}>
        ${saved.completed.includes(m.id)?'✓ ':''}${m.name}</button>`).join('');
      const history=saved.answers.map((a,i)=>`<p lang="en">${esc(scenario.turns[i].line)}</p><p lang="en" class="tec-me">${esc(a)}</p>`).join('');
      main.innerHTML=`<section class="tec"><h1>Inglés técnico</h1>
        <p>${saved.completed.length} de ${modules.length} prácticas completadas. Cada ejercicio comprueba expresiones clave. La pronunciación y la gramática completa requieren revisión humana.</p>
        <nav aria-label="Prácticas de inglés">${nav}</nav>
        <article><h2>${scenario.name}</h2><p>${scenario.task}</p>
        ${scenario.source&&!exam?`<p><a target="_blank" rel="noopener noreferrer" href="${scenario.source}">Documentación original de Python</a></p>`:''}
        ${scenario.id==='explicar'&&draft.code&&!exam?`<details><summary>Tu último código</summary><pre translate="no">${esc(String(draft.code).slice(0,5000))}</pre></details>`:''}
        <p><b>${scenario.speaker}</b></p>${history}
        ${turn?`<blockquote lang="en">${esc(turn.line)}</blockquote>
          <button data-play>Escuchar pregunta</button>
          <form><label>Tu respuesta en inglés<textarea lang="en" rows="2" maxlength="600" required>${esc(saved.draft||'')}</textarea></label>
          <button type="button" data-mic>Dictar en el dispositivo</button>
          <button class="btn primary">Responder</button></form>
          <p role="status"></p><p class="tec-speech" aria-live="polite"></p>
          ${!exam?'<details data-example><summary>Ver una respuesta posible</summary><p lang="en">'+esc(turn.example)+'</p></details>':''}`
          : `<p role="status">Práctica completada.</p><button class="btn primary" data-index="${(saved.module+1)%modules.length}">Siguiente práctica</button> <button data-index="${saved.module}">Repetir</button>`}
        </article>
        ${exam?'':`<article><h2>${real?'Tu último error de Python':'Interpreta un error de Python'}</h2>
          <pre lang="en">${esc(error.message)}</pre><p>${esc(error.tip)}</p>
          <button data-error>Escuchar el mensaje</button> <button data-slow>Más despacio</button></article>
          <details><summary>Glosario técnico</summary><dl class="tec-words">${words(vocabulary)}</dl></details>`}
      </section>`;
      root=main.querySelector('.tec');
      const field=root.querySelector('textarea');
      const example=root.querySelector('[data-example]');
      if(example) example.ontoggle=()=>{
        if(example.open){ saved.help=true;write(key,saved); }
      };
      root.oninput=()=>{saved.draft=field.value;write(key,saved);};
      root.onclick=async e=>{
        const d=e.target.dataset;
        if(d.index!==undefined) {
          saved={module:Number(d.index),index:0,answers:[],completed:saved.completed};
          started=Date.now();
          write(key,saved);
          render();
        } else if(d.play!==undefined) say(ctx,turn.line);
        else if(d.error!==undefined || d.slow!==undefined) say(ctx,error.speech,d.slow !== undefined ? .62 : .86);
        else if(d.say) say(ctx,d.say);
        else if(d.mic!==undefined) {
          if(recognition) { recognition.stop();return; }
          const token=++session;
          const active=()=>token===session && root.isConnected;
          const button=e.target;
          const status=root.querySelector('.tec-speech');
          function finish(message='') {
            if(!active()) return;
            if(message) status.textContent=message;
            else if(status.textContent==='Escuchando…') status.textContent='Comprueba la transcripción antes de responder.';
            button.textContent='Dictar en el dispositivo';
            button.disabled=false;
            recognition=null;
          }
          button.disabled=true;
          try {
            const engine=await listen(window.SpeechRecognition||window.webkitSpeechRecognition,text=>{
              field.value=text.slice(0,600);
              saved.draft=field.value;
              write(key,saved);
            },finish,active);
            if(!active()) return;
            recognition=engine;
            if(!recognition) return finish('No hay dictado local en inglés disponible. Puedes practicar en voz alta y escribir aquí.');
            status.textContent='Escuchando…';
            button.disabled=false;
            button.textContent='Terminar dictado';
          } catch {finish('Dictado local no disponible. Puedes responder por escrito.');}
        }
      };
      root.onsubmit=e=>{
        e.preventDefault();
        const answer=field.value.trim();
        const {ok,feedback}=assess(turn,answer,exam);
        if(!ok) {
          root.querySelector('[role=status]').textContent=feedback;
          field.focus();
          return;
        }
        saved.answers.push(answer);
        saved.index++;
        saved.draft='';
        if(saved.index===scenario.turns.length) {
          saved.completed=[...new Set([...saved.completed,scenario.id])];
          record({id:scenario.id,concept:'Inglés técnico',kind:scenario.id==='entrevista'?'interview':'english',
            ok:true,help:Boolean(saved.help||example?.open),seconds:Math.round((Date.now()-started)/1000),error:''});
        }
        write(key,saved);
        render();
        root.querySelector('textarea,.btn.primary')?.focus();
      };
    }
    render();
    return stop;
  }

  if(typeof module!=='undefined') module.exports={vocabulary,diagnose,modules,assess,listen,technical,glossary};
  else Object.assign(window,{ForjaTecnico:technical,ForjaGlosario:glossary});
})();

