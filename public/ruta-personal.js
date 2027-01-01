(() => {
  'use strict';
  const stages = [
    [2,'Lógica y pensamiento computacional','l-ruta-001','log-1',
      '¿Qué valor final tiene x si comienza en 4, se duplica y luego se le resta 3?', ['5'],
      'El coste de un pedido','Separa descuentos, envío y subtotal. Prueba el umbral exacto de envío gratis y un peso menos.','log-3'],
    [4,'Python fundamental','l-fund-variables','pb-1',
      'Escribe la expresión que multiplica por 3 el entero leído con input() sin mensaje. Empieza por la conversión.', ['int(input())*3'],
      'Cajero automático','Construye un cajero automático para consultar saldo, ingresar dinero, retirar dinero y consultar movimientos. Rechaza importes no positivos y retiros superiores al saldo sin alterar el historial.','dc-7'],
    [3,'Funciones, estructuras y archivos','l-fund-funciones','py-3',
      'Dentro de una función, devuelve la longitud de la lista datos en una línea de Python.', ['return len(datos)'],
      'Archivo de ventas','Lee ventas de un archivo, agrupa por cliente y guarda un resumen. Prueba un archivo vacío y una fila dañada.','pb-m4'],
    [2,'Git, GitHub y terminal','l-git-basico','git-1',
      'Escribe el comando de Git que prepara únicamente el archivo app.py para el próximo commit.', ['git add app.py','git add ./app.py'],
      'Entrega en equipo','Crea una rama, cambia el README y prepara una propuesta de revisión con dos commits y pruebas reproducibles.','git-14'],
    [3,'Programación orientada a objetos','l-diseno-poo','dc-7',
      'Escribe la línea de Python que asigna el argumento saldo al atributo del mismo nombre en self.', ['self.saldo=saldo'],
      'Biblioteca','Modela usuarios, libros y préstamos. Comprueba que un ejemplar no se preste dos veces y que pueda devolverse.','dc-9'],
    [3,'SQL y bases de datos','l-ruta-059','sql-3',
      'Escribe una consulta SQL con COUNT(*) que cuente las filas de pedidos.', ['select count(*) from pedidos'],
      'Informe de pedidos','Entrega clientes con su número de pedidos, incluidos quienes no tienen compras. Contrasta el resultado con datos de prueba.','sql-5'],
    [4,'Backend, HTTP y APIs','l-http','bk-1',
      'Indica el código HTTP que expresa que se creó un recurso correctamente.', ['201','201 created'],
      'API de tareas','Diseña y prueba alta, consulta y borrado. Documenta errores de validación y qué ocurre al pedir una tarea inexistente.','bk-6'],
    [4,'HTML, CSS y JavaScript','l-front-web','web-1',
      'Escribe el selector CSS para elegir el elemento cuyo id es pedido.', ['#pedido'],
      'Tienda accesible','Publica en local una portada adaptable con formulario, etiquetas y mensajes de error. Verifica navegación con teclado.','web-10'],
    [4,'TypeScript y React','l-front-pro','fe-6',
      'Declara en TypeScript una constante total de tipo number con valor 3. Escribe el tipo explícito.', ['const total:number=3'],
      'Inventario interactivo','Crea componentes tipados para buscar y editar productos. Comprueba el estado vacío y evita existencias negativas.','fe-10'],
    [3,'Testing, Docker y despliegue','l-docker-que-es','dk-1',
      'Escribe la instrucción inicial de un Dockerfile para usar la imagen python:3.12-slim.', ['FROM python:3.12-slim'],
      'Entrega reproducible','Define pruebas, un contenedor y una condición que impida el despliegue si falla una prueba. Simula una regresión.','of-12'],
    [4,'Arquitectura y rendimiento','l-arqdoc-arquitecturas','sys-1',
      'Una API recibe 30 solicitudes por segundo. Cada instancia admite 8. ¿Cuántas instancias necesitas como mínimo con reparto uniforme?', ['4'],
      'Pedidos resistentes','Compara monolito y servicios. Justifica una decisión con latencia, fallos y un mecanismo para no cobrar dos veces.','sys-4'],
    [null,'Proyectos, especialización y entrevistas','l-proy-github','pr-1',
      'En un repositorio Git, escribe el comando para listar de forma compacta los últimos tres commits usando --oneline y -3.', ['git log --oneline -3','git log -3 --oneline'],
      'Entrega de portafolio','Presenta una aplicación con README, pruebas, historial y una decisión técnica defendible. Incluye un problema que no pudiste resolver.','pr-8']
  ].map(([weeks,title,lesson,challenge,question,answers,boss,brief,proof],i)=>
    ({id:i+1,weeks,title,lesson,challenge,question,answers,boss,brief,proof}));

  const routine = [[10,'Recordar sin apuntes','repasos'],[20,'Aprender algo nuevo','leccion'],
    [30,'Programar sin ayuda','reto'],[15,'Depurar código','laboratorio'],[30,'Construir mi proyecto','proyectos'],
    [10,'Practicar inglés técnico','tecnico'],[5,'Explicar y registrar lo aprendido','diario']];
  const week = ['Descanso o repaso ligero','Conceptos nuevos','Ejercicios y aplicación',
    'Conceptos nuevos y depuración','Proyecto personal','Problemas combinados','Examen práctico y proyecto'];
  const reflection = ['¿Qué puedo construir ahora que antes no podía?', '¿Qué puedo hacer sin consultar la solución?',
    '¿Qué sigo sin entender?', '¿Qué errores repito?', '¿Podría explicarle lo aprendido a otra persona?'];
  const goals = {juego:'videojuegos',ia:'inteligencia artificial',web:'aplicaciones web',movil:'aplicaciones móviles',
    escritorio:'aplicaciones de escritorio',datos:'análisis de datos',auto:'automatizaciones',empleo:'mi primer empleo'};

  function dateKey(d) {
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  }
  function correct(s, text) {
    const normalize = t => {
      const value=t.trim().replace(/;$/,'').replace(/\s+/g,' ').replace(/\s*([.:=*()])\s*/g,'$1');
      return s.id===6 ? value.toLowerCase() : value;
    };
    return s.answers.some(a=>normalize(a)===normalize(text));
  }
  function demonstrated(s,events) {
    return events.some(e=>e.ok && !e.help && (
      (e.kind==='placement' && e.id==='stage-'+s.id) ||
      (e.kind==='challenge' && e.id===s.challenge) ||
      (e.kind==='boss' && e.id==='boss-'+s.id)));
  }
  function next(events) {
    const i=stages.findIndex(s=>!demonstrated(s,events));
    return i<0 ? stages.length-1 : i;
  }
  function cash(initial, values) {
    let balance=initial;
    const moves=[];
    for(const value of values) {
      if (!Number.isSafeInteger(value) || !value || balance+value<0) continue;
      balance+=value;
      moves.push(value);
    }
    return {balance,moves};
  }
  function badges(events) {
    const passed=events.filter(e=>e.ok);
    const achievements=new Map();
    const projects=new Map();
    for(const e of passed) {
      if (e.kind==='challenge' && e.method) {
        if (!achievements.has(e.id)) achievements.set(e.id,new Set());
        achievements.get(e.id).add(e.method);
      }
      if (e.kind==='project') {
        const list=projects.get(e.id)||[];
        list.push(e.at);
        projects.set(e.id,list);
      }
    }
    return [
      ['Primer problema sin pistas',passed.some(e=>e.kind==='challenge'&&!e.help)],
      ['Diez errores distintos corregidos',new Set(passed.filter(e=>e.kind==='debug').map(e=>e.id)).size>=10],
      ['Primera aplicación',projects.size>0],
      ['Primeras pruebas',passed.some(e=>e.kind==='tests'||e.id==='of-5')],
      ['Código ajeno comprendido',passed.some(e=>e.kind==='review'||e.id==='of-8')],
      ['Un reto, tres enfoques',Array.from(achievements.values()).some(set=>set.size>=3)],
      ['Proyecto mantenido durante 30 días',Array.from(projects.values()).some(list=>list.at(-1)-list[0]>=30*86400000)],
      ['Concepto explicado en inglés',passed.some(e=>e.kind==='english'&&/explica|explain|oral|voice/i.test(e.title+' '+e.id))],
      ['Entrevista técnica superada',passed.some(e=>e.kind==='interview'||String(e.id).startsWith('ing-entrevista-'))]
    ].map(([name,won])=>({name,won}));
  }

  const link=(path,label,main=false)=>'<a class="btn'+(main?' primary':'')+'" href="#/'+path+'">'+label+'</a>';
  const box=(heading,body)=>'<section class="rp-personal"><h1>'+heading+'</h1>'+body+'</section>';
  const stageNo=ctx=>stages[Number(ctx.parts[0])-1]||stages[next(ctx.read('events',[]))];
  const saved=(ctx,key)=>ctx.esc(ctx.read(key,''));
  const goal=ctx=>goals[ctx.read('goal','')]||'proyectos';
  const actions=items=>'<div class="rp-buttons">'+items.join('')+'</div>';
  function journal(ctx,key,label) {
    return '<label>'+label+'<textarea rows="3" maxlength="2000" data-journal="'+key+'">'+saved(ctx,key)+'</textarea></label>';
  }
  function bindJournal(ctx) {
    for(const area of ctx.main.querySelectorAll('[data-journal]')) area.oninput=()=>ctx.write(area.dataset.journal,area.value);
  }

  // Para el día sin ganas: una sola lección corta en cartas, sin plan ni casillas.
  function sinGanas({state,esc},stage) {
    const pendiente=(state.hoy?.misiones||[]).find(m=>m.tipo==='leccion'&&!m.done);
    const id=pendiente?.id||stage.lesson;
    return '<a class="rp-poco" href="#/leccion/'+esc(id)+'"><b>¿Hoy no tienes ganas? Lee solo tres cartas</b>'+
      '<span>'+(pendiente?esc(pendiente.titulo)+'. ':'')+'Para cuando quieras: se guarda por dónde vas.</span></a>';
  }

  // Los pasos de hoy, en orden. En las cinco semanas de "Listo para aplicar" son los de ese plan y comparten sus marcas;
  // fuera de esas fechas, la rutina de siempre. `leidas` es null mientras no se sabe qué lecciones están leídas.
  function pasosDeHoy({memoria,dia,hechos,leidas,done,labels,href=(p)=>p}) {
    const recordar=memoria?[{id:'memoria',min:10,nombre:'De memoria',detalle:memoria.titulo,href:'reto/'+memoria.id+'/memoria',hecho:memoria.hecho}]:[];
    if(!dia) {
      return [...(labels.includes(0)?recordar:[]),...labels.filter(i=>i||!memoria).map(i=>{
        const [min,nombre,path]=routine[i];
        return {id:i,min,nombre,detalle:'',href:href(path),hecho:done.includes(i)};
      })];
    }
    const paso=(k,min,nombre,detalle,destino,hecho=false)=>({id:dia.i+'-'+k,min,nombre,detalle,href:destino,hecho:hecho||Boolean(hechos[dia.i+'-'+k])});
    const ingles=paso(2,20,'Inglés','','leccion/l-'+dia.ingles);
    if(dia.cierre) return [...recordar,paso(0,45,'Entrega',dia.bus,'lista'),paso(1,30,'Simulacro','Responde en voz alta y grábate.','lista'),ingles];
    const falta=dia.lecciones.find(id=>!leidas?.has('l-'+id));
    return [...recordar,
      {...paso(0,25,'Lección','','leccion/l-'+(falta||dia.lecciones[0]),!falta),leccion:'l-'+(falta||dia.lecciones[0])},
      paso(1,65,'BusTicket',dia.bus,dia.guia?'lista/entrega-'+dia.guia:'lista'),ingles];
  }

  // La llama crece con los pasos hechos: de media altura, dormida, a entera.
  const tamano=(hechos,total)=>total?.5+.5*hechos/total:1;

  function daily(ctx) {
    const {main,read,write,esc,state}=ctx;
    const now=new Date();
    const key='ruta:day:'+dateKey(now);
    const day=now.getDay();
    const events=read('events',[]);
    const stage=stages[next(events)];
    const labels=day===0 && !read(key+':full',false) ? [0,6] : [0,1,2,3,4,5,6];
    const missed=events.slice().reverse().find(e=>e.ok===false&&e.kind==='challenge'&&/^[\w-]+$/.test(e.id)&&
      !events.some(later=>later.id===e.id&&later.ok&&later.at>e.at));
    const route=(path)=>({leccion:'leccion/'+stage.lesson,reto:'reto/'+(missed?.id||stage.challenge),
      diario:'',proyectos:day===6?'jefe/'+stage.id:'proyectos'})[path]??path;
    const intro='<p>'+esc(state.usuario)+', '+now.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'})+'</p>';
    if (ctx.mode==='examen') {
      main.innerHTML=box('Mi día',intro+'<p>El modo examen mantiene las ayudas cerradas.</p>'+link('jefe/'+stage.id,'Abrir desafío sin pistas',true));
      return;
    }
    const dia=window.ForjaListaDia?.(now)||null;
    let lecciones=null, antes=null;
    main.innerHTML=box('Mi día',intro+'<section class="rp-hoy"></section>'+
      '<details class="rp-mas"><summary>Otras cosas</summary><div data-mas>'+sinGanas(ctx,stage)+
      actions([link('ruta','Mi ruta'),link('nivel','Medir mi nivel'),...(dia?[link('lista','Plan de cinco semanas')]:[])])+
      (day===0&&!dia?'<button type="button" class="btn" data-sunday>'+(labels.length===2?'Ver las dos horas':'Volver al repaso ligero')+'</button>':'')+
      '<details class="rp-journal"><summary>'+(day===0?'Revisión del domingo':'Diario de aprendizaje')+'</summary>'+
      (day===0?reflection:['¿Qué aprendí hoy y cómo lo usaré mañana?']).map((q,i)=>journal(ctx,key+':note:'+i,q)).join('')+'</details>'+
      (dia?'':'<details><summary>Mi semana</summary><ol>'+[1,2,3,4,5,6,0].map(d=>'<li>'+['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'][d]+' · '+week[d]+'</li>').join('')+'</ol></details>')+
      (read('calm',false)?'':'<details><summary>Misiones y racha</summary>'+ctx.todayHtml()+'</details>')+'</div></details>');
    const hoy=main.querySelector('.rp-hoy');
    function pinta() {
      const leidas=lecciones&&new Set(lecciones.filter(l=>l.leida).map(l=>l.id));
      const pasos=pasosDeHoy({memoria:state.hoy?.memoria,dia,hechos:read('lista:dias',{}),leidas,done:read(key,[]),labels,href:route});
      const titulo=id=>lecciones?.find(l=>l.id===id)?.titulo||'';
      const detalle=p=>esc(p.leccion?titulo(p.leccion):p.detalle).replace(/`([^`]+)`/g,'<code>$1</code>');
      const n=pasos.findIndex(p=>!p.hecho), sig=pasos[n];
      const abre=(p,texto,clase)=>p.href?'<a'+clase+' href="#/'+esc(p.href)+'">'+texto+'</a>':'<button type="button"'+clase+' data-reflect>'+texto+'</button>';
      const hechos=pasos.filter(p=>p.hecho).length, ahora=tamano(hechos,pasos.length);
      const reto=read('calm',false)?'Lo de hoy':'Enciende tu racha';
      hoy.innerHTML='<div class="rp-fuego"><div class="rp-llama'+(hechos?' viva':'')+'" style="--antes:'+(antes??ahora)+';--ahora:'+ahora+'">'+(window.chispa?.(hechos>0)||'')+'</div><div>'+
        (sig?'<h2>'+reto+'</h2><p class="rp-paso"><b>'+sig.nombre+'</b> <span>Paso '+(n+1)+' de '+pasos.length+' · '+sig.min+' min</span></p>'+(detalle(sig)?'<p>'+detalle(sig)+'</p>':'')+abre(sig,hechos?'Continuar':'Empezar',' class="btn primary"')
        :'<h2>Terminaste lo de hoy</h2><p>Descansa. Mañana sigues desde aquí.</p>')+'</div></div>'+
        '<ol class="rp-routine">'+pasos.map(p=>'<li><input type="checkbox" data-task="'+p.id+'" aria-label="Completar '+p.nombre+'"'+(p.hecho?' checked':'')+(p.id==='memoria'?' disabled':'')+'>'+
          '<span>'+p.min+' min</span>'+abre(p,p.nombre,'')+'</li>').join('')+'</ol>';
      antes=ahora;
      for(const input of hoy.querySelectorAll('[data-task]')) input.onchange=()=>{
        const id=input.dataset.task;
        if(dia) write('lista:dias',{...read('lista:dias',{}),[id]:input.checked});
        else write(key,input.checked?[...read(key,[]),Number(id)]:read(key,[]).filter(x=>x!==Number(id)));
        pinta();
        hoy.querySelector('[data-task="'+id+'"]').focus({preventScroll:true});
      };
      for(const button of hoy.querySelectorAll('[data-reflect]')) button.onclick=()=>{
        main.querySelector('.rp-mas').open=main.querySelector('.rp-journal').open=true;
        main.querySelector('.rp-journal textarea').focus();
      };
    }
    pinta();
    if(dia) ctx.api('/api/lessons').then(r=>{lecciones=r.lecciones;if(hoy.isConnected)pinta();}).catch(()=>{ /* sin títulos, los pasos siguen sirviendo */ });
    main.querySelector('[data-sunday]')?.addEventListener('click',()=>{write(key+':full',labels.length===2);daily(ctx);});
    bindJournal(ctx);
  }

  function routePage(ctx) {
    const events=ctx.read('events',[]);
    const active=next(events);
    const exam=ctx.mode==='examen';
    const calm=ctx.read('calm',false);
    const total=stages.filter(s=>demonstrated(s,events)).length;
    const links=[link('nivel','Prueba de nivel',true),link('estadisticas','Cuánto me falta')];
    if(!exam&&!calm) links.push(link('logros','Árbol de habilidades'));
    if(!exam) links.push(link('lista','Listo para aplicar: 5 semanas'));
    if(!exam) links.push(link('proyectos','Proyecto de '+goal(ctx)));
    ctx.main.innerHTML=box('Mi ruta','<p>'+total+' de 12 etapas con evidencia. El tiempo es orientativo. Puedes explorar cualquier etapa. El dominio profesional también requiere experiencia real.</p>'+
      actions(links)+
      (!exam?'<p>Comienza con Python. Desde la primera semana guarda tus cambios con <a href="#/leccion/l-git-basico">Git</a>, añade <a href="#/reto/of-5">pruebas</a> y explica una decisión en <a href="#/tecnico">inglés técnico</a>.</p>':'')+
      stages.map((s,i)=>{
        const status=demonstrated(s,events)?'Con evidencia':i===active?'Recomendada':'Explorar';
        return '<details '+(i===active?'open':'')+'><summary><strong>'+s.id+'. '+s.title+'</strong> · '+status+'</summary>'+
          '<p>'+(s.weeks?s.weeks+' semanas':'Continua')+' · '+(i?'Antes conviene practicar '+stages[i-1].title+'.':'Empieza por descomponer un problema.')+'</p>'+
          actions([...(exam?[]:[link('leccion/'+s.lesson,'Estudiar')]),link('reto/'+s.challenge,'Practicar'),link('jefe/'+s.id,'Desafío final')])+
          '<p>Prueba una respuesta de nivel o completa la práctica sin pistas para avanzar. Una lectura por sí sola no cuenta.</p></details>';
      }).join(''));
  }

  function placement(ctx) {
    const {main,read,write,record}=ctx;
    const results=read('ruta:assessment',[]);
    const index=results.length;
    const stage=stages[index];
    if (!stage) {
      const recommended=stages[next(read('events',[]))];
      main.innerHTML=box('Resultado de nivel','<p>'+results.filter(Boolean).length+' de 12 comprobaciones superadas en esta ronda.</p>'+
        '<h2>Siguiente práctica</h2><p>'+recommended.title+'</p>'+actions([link('ruta','Ver etapas',true),'<button class="btn" data-retake>Repetir evaluación</button>'])+
        '<p>La evaluación es orientativa. Confirma cada habilidad con el desafío de la etapa.</p>');
      main.querySelector('[data-retake]').onclick=()=>{write('ruta:assessment',[]);placement(ctx);};
      return;
    }
    const started=Date.now();
    main.innerHTML=box('Prueba de nivel','<p>Pregunta '+stage.id+' de 12 · '+stage.title+'</p>'+
      '<progress value="'+index+'" max="12"></progress><form class="rp-lead"><label>'+stage.question+
      '<input autocomplete="off" spellcheck="false" translate="no" maxlength="300" required value="'+saved(ctx,'ruta:placement')+'"></label>'+
      actions(['<button class="btn primary">Responder</button>','<button type="button" class="btn" data-pass>Pasar</button>',link('ruta','Seguir después')])+'</form>'+
      '<p>Usa solo lo que recuerdes. Tus respuestas quedan en este navegador. Pasar una pregunta no registra un fallo.</p>');
    const input=main.querySelector('input');
    input.oninput=()=>write('ruta:placement',input.value);
    function advance(skip) {
      const ok=!skip&&correct(stage,input.value);
      if (!skip) record({kind:'placement',id:'stage-'+stage.id,ok,seconds:Math.round((Date.now()-started)/1000),
        concept:stage.title,title:stage.title,error:ok?'':'Revisar etapa '+stage.id});
      write('ruta:placement','');
      write('ruta:assessment',[...results,ok]);
      placement(ctx);
      main.querySelector('input, button')?.focus();
    }
    main.querySelector('form').onsubmit=e=>{e.preventDefault();advance(false);};
    main.querySelector('[data-pass]').onclick=()=>advance(true);
  }

  function boss(ctx) {
    const s=stageNo(ctx);
    const {main,read,write,esc}=ctx;
    const codeKey='ruta:boss:'+s.id;
    const verified=read('events',[]).some(e=>e.kind==='challenge' && e.id===s.proof && e.ok&&!e.help);
    const submitted=read(codeKey+':submitted',false);
    const proof=ctx.state.tracks.flatMap(t=>t.challenges).find(c=>c.id===s.proof);
    const balance=100;
    const values=[60,-25,-200,0,15];
    const expected=cash(balance,values);
    const atm=s.id===2;
    main.innerHTML=box('Desafío final · '+s.boss,
      '<p>Etapa '+s.id+' · Sin ejemplos ni pistas. Conserva tu trabajo y ejecuta tus propias pruebas en el editor de tu elección.</p>'+
      '<form><section class="rp-lead"><h2>Requisitos</h2><p>'+s.brief+'</p>'+
      '<label>Tu implementación o entrega<textarea rows="9" spellcheck="false" translate="no" minlength="35" maxlength="20000" required data-journal="'+codeKey+'">'+saved(ctx,codeKey)+'</textarea></label>'+
      journal(ctx,codeKey+':proof','Qué probaste y qué ocurrió')+
      (atm?'<p>Comprueba tu programa con saldo inicial de '+balance+'. Ingresa 60, retira 25, intenta retirar 200, intenta ingresar 0 e ingresa 15.</p>'+
        '<label>Saldo final<input name="balance" type="number" required></label><label>Movimientos aceptados separados por comas, con signo negativo para retiros<input name="moves" required></label>':'')+
      '<p>La entrega se guarda en este dispositivo. La revisión del código es tuya. Forja solo comprueba '+(atm?'la traza del cajero y ':'')+'la prueba independiente asociada.</p>'+
      '<button class="btn primary">Registrar entrega</button><p role="status">'+(submitted?'Entrega guardada.':'')+'</p></section></form>'+
      '<h2>Comprobación independiente</h2><p>'+(verified?'Superada sin ayuda.':'Completa este reto asociado sin ayuda. Después vuelve a esta pantalla.')+'</p>'+
      actions([link('reto/'+s.proof,esc(proof?.title||s.proof)),link('ruta','Mi ruta')]));
    bindJournal(ctx);
    const form=main.querySelector('form');
    const status=form.querySelector('[role=status]');
    form.oninput=()=>{write(codeKey+':submitted',false);status.textContent='Borrador guardado.';};
    form.onsubmit=e=>{
      e.preventDefault();
      const [code,tests]=form.querySelectorAll('textarea');
      if(code.value.trim().length<35||tests.value.trim().length<10) {
        status.textContent='Incluye tu trabajo y evidencia de la prueba.';
        return;
      }
      if(atm) {
        const moves=form.elements.moves.value.split(',').map(x=>Number(x.trim()));
        if(Number(form.elements.balance.value)!==expected.balance||moves.join(',')!==expected.moves.join(',')) {
          status.textContent='La traza no coincide con los requisitos.';
          return;
        }
      }
      write(codeKey+':submitted',true);
      status.textContent=verified?'Entrega registrada con prueba independiente superada.':'Entrega guardada. Falta superar la comprobación independiente.';
      if (verified&&!read(codeKey+':earned',false)) {
        ctx.record({kind:'boss',id:'boss-'+s.id,title:s.boss,concept:s.title,ok:true,help:false});
        write(codeKey+':earned',true);
      }
    };
  }

  function skills(ctx) {
    const events=ctx.read('events',[]);
    const nodes=[
      [['Datos',6],['SQL',6],['IA',12]],
      [['Backend',7],['APIs',7],['Docker',10]],
      [['Juegos',3],['POO',5],['Motor 2D',12]]
    ];
    const node=([name,i])=>'<a href="#/jefe/'+i+'">'+name+'<small>Etapa '+i+'</small></a>';
    const awards=badges(events);
    ctx.main.innerHTML=box('Árbol de habilidades',
      '<p>Explora las ramas. Cada nodo te lleva a una etapa relacionada para demostrar lo que sabes.</p>'+
      '<div class="rp-tree"><b>Programación</b>'+node(['Pensamiento lógico',1])+node(['Python',2])+
      '<div>'+nodes.map(branch=>'<section>'+branch.map(node).join('')+'</section>').join('')+'</div>'+
      node(['Arquitectura',11])+'</div>'+
      '<h2>Logros · '+awards.filter(a=>a.won).length+' de '+awards.length+'</h2>'+
      '<ul class="rp-awards">'+awards.map(a=>'<li>'+a.name+'<b>'+(a.won?'Conseguido':'Pendiente')+'</b></li>').join('')+'</ul>'+
      actions([link('ruta','Mi ruta',true),link('clasificacion','Clasificación')]));
  }

  function mount(ctx) {
    if(ctx.route==='dia') return daily(ctx);
    if(ctx.route==='ruta'||ctx.route==='logros'&&ctx.read('calm',false)) return routePage(ctx);
    if(ctx.route==='nivel') return placement(ctx);
    if(ctx.route==='logros') return skills(ctx);
    return boss(ctx);
  }
  if (typeof module!=='undefined') module.exports={tamano,stages,routine,pasosDeHoy,week,reflection,dateKey,correct,next,badges,cash,mount};
  else window.ForjaRuta=mount;
})();
