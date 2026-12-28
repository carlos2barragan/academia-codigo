// Deterministic teaching model. No network requests or real payment flows.
(() => {
  'use strict';
  const modules = {
    balance: 'Balanceador', cache:'Caché', queue:'Cola', split:'Microservicios',
  };
  const scenarios = [
    {id:'normal', name:'Compra normal', action:'direct', rule:'Compra un café por $5. Observa cuándo se registra el cobro.'},
    {id:'offline',name:'Base de datos caída',action:'buffer',rule:'La base de pedidos no responde. El cliente prefiere esperar antes que perder su pedido.'},
    {id:'timeout',name:'Pago lento',action:'confirm',rule:'La pasarela tarda más de dos segundos. Todavía desconoces el resultado del primer cargo.'},
    {id:'double',name:'Doble clic',action:'reuse',rule:'Dos solicitudes idénticas llegan con un milisegundo de diferencia. Solo hay una intención de compra.'},
    {id:'load',name:'4.000 clientes a la vez',action:'buffer',rule:'Cada servidor atiende 500 pedidos por turno. Un balanceador con cuatro réplicas permite atender 2.000. Hay que aceptar el resto.'},
    {id:'disconnect',name:'Conexión interrumpida',action:'lookup',rule:'El cliente pierde la respuesta después de enviar su pedido. ¿Ya se habrá cobrado?'},
    {id:'invalid',name:'Respuesta incorrecta',action:'validate',rule:'El catálogo responde con un importe negativo. La pasarela rechaza ese importe.'},
    {id:'stale',name:'Precio desactualizado',action:'refresh',rule:'La carta cambió de $2 a $5. La copia local, si existe, todavía muestra el precio antiguo.'},
  ];
  const actions = {
    direct:'Seguir con el flujo habitual', confirm:'Limitar la espera y verificar el pago después',
    reuse:'Deduplicar solicitudes por clave', lookup:'Consultar el estado por identificador',
    buffer:'Aceptar trabajo pendiente en una cola', validate:'Validar el contrato antes de guardar',
    refresh:'Revalidar el precio en el origen',
  };
  const topics = [
    ['Cliente y servidor','El cliente pide el café. El servidor calcula el precio y decide si puede aceptar el pedido.','user'],
    ['HTTP','POST /pedidos solicita una compra. El estado 201 indica creación y 202 indica aceptación para más tarde.','web'],
    ['APIs','La API define los campos del pedido y sus respuestas. Prueba qué ocurre con un precio inválido.','api'],
    ['Bases de datos','Guardar una intención pendiente permite rastrear un pedido antes de conocer el resultado del pago.','ordersDb'],
    ['Monolito','Quita los microservicios. Un mismo proceso coordina pedidos y cobros sin una llamada entre servicios.','mono'],
    ['Caché','Añade la caché. Una copia acelera las lecturas, pero debes saber cuándo renovarla.','cache'],
    ['Colas de mensajes','Añade la cola y elige guardar trabajo pendiente. El consumidor podrá atenderlo cuando vuelva la base de datos.','queue'],
    ['Balanceo de carga','Añade el balanceador. Compara la capacidad con cuatro réplicas frente a un servidor.','balance'],
    ['Microservicios','Separa los servicios. Cada uno mantiene sus datos y debe comunicar el resultado al otro.','orders'],
    ['Sistemas distribuidos','Prueba una desconexión. Una respuesta perdida no permite deducir si el servidor completó la operación.','payDb'],
  ];
  function buy(fault, action, active) {
    const has = key => active.includes(key);
    const split = has('split'), cache = has('cache');
    const order = split ? 'orders' : 'mono', pay = split ? 'pay' : 'mono';
    const orderDb = split ? 'ordersDb' : 'db', payDb = split ? 'payDb' : 'db';
    const steps = [];
    const count = fault === 'load' ? 4000 : 1;
    const capacity = has('balance') ? 2000 : 500;
    let elapsed = 0, charges = 0, pending = 0, rejected = 0, price = 5;
    const step = (node,note,cost = 10) => steps.push({node,note,elapsed:elapsed+=cost,charges,pending,rejected,price});
    function end(code, resolved, summary) {
      step('api','HTTP ' + code + ' · ' + summary);
      step('web','La interfaz recibe el resultado.');
      step('user',summary);
      return {steps,charges,pending,rejected,price,code,resolved,summary,elapsed};
    }
    step('user','Seleccionas un café por $5. Pedido C-42.');
    step('web',fault==='double' ? 'Dos clics envían dos POST /pedidos.' : 'POST /pedidos · un café por cliente.');
    if (has('balance')) step('balance','Se distribuyen las peticiones entre cuatro réplicas.');
    step('api',cache ? 'Se recibe la solicitud y se consulta el precio.' : 'Consulta directa al catálogo de origen.',cache ? 10 : 45);
    if (cache) {
      if (fault === 'stale') price = 2;
      step('cache','La copia del catálogo devuelve $' + price + '.',3);
      if (action === 'refresh') {
        price = 5;
        step('api','El origen confirma $5. Se actualiza la copia.',35);
      }
    }
    if (fault === 'invalid') {
      step('api','El catálogo envía precio = −5. El contrato exige un importe positivo.');
      if (action === 'validate') {
        rejected = 1;
        return end(502,true,'Se descartó el dato incorrecto antes de crear el pedido.');
      }
      price = -5;
    }
    if (count > capacity) {
      if (action === 'buffer' && has('queue')) {
        pending = count-capacity;
        step('queue',pending + ' solicitudes esperan al siguiente turno.');
      } else rejected = count-capacity;
    }
    if (fault === 'double' && action === 'reuse') {
      step('api','La clave C-42 identifica una sola operación. La segunda solicitud comparte su resultado.');
    }
    step(order,'Se prepara la compra. Capacidad en este turno: ' + capacity + '.');
    if (fault === 'offline') {
      step(orderDb,'Se agotó el tiempo de espera al guardar.',1200);
      if (action === 'buffer' && has('queue')) {
        pending = 1;
        step('queue','La cola duradera conserva la intención C-42 sin cobrarla.');
        return end(202,true,'Pedido en espera. Falta confirmar la escritura y el pago.');
      }
      rejected = 1;
      return end(503,false,'Pedido rechazado sin cobro. Una cola independiente permitiría aplazarlo.');
    }
    step(orderDb,'Se guarda la intención de compra.',25);
    step(pay,'Se solicita un cobro por $' + price + '.',split ? 20 : 2);
    if (fault === 'invalid') {
      rejected = 1;
      return end(422,false,'La pasarela rechazó el importe. Quedó una intención inválida que debes limpiar.');
    }
    if (fault === 'timeout') {
      step(pay,'No llegó confirmación tras dos segundos.',2000);
      pending = 1;
      if (action === 'confirm') {
        step(orderDb,'Se registra la verificación pendiente sin emitir un segundo cargo.');
        return end(202,true,'El cliente sabe que debe esperar. Falta conciliar el resultado del pago.');
      }
      return end(504,false,'El cliente ve un fallo aunque el cargo todavía podría realizarse.');
    }
    charges = Math.min(count,capacity);
    if (fault === 'double' && action !== 'reuse') charges++;
    step(payDb,charges + (charges === 1 ? ' cobro registrado.' : ' cobros registrados.'),30);
    step(orderDb,'Se actualizan los pedidos confirmados.',25);
    if (fault === 'disconnect') {
      step('api','El servidor envía 201, pero la conexión se interrumpe.');
      step('web','El cliente desconoce el estado real.');
      if (action === 'lookup') {
        step('api','GET /pedidos/C-42 recupera el pedido ya confirmado.');
        return end(200,true,'Se recuperó la confirmación original sin volver a cobrar.');
      }
      step('web','Este cliente reintenta automáticamente con un identificador nuevo.');
      charges++;
      step(payDb,'El reintento añade otro pago.');
      return end(201,false,'Dos cargos por un único pedido. Consulta el estado antes de repetir.');
    }
    if (fault === 'load') return end(201,!rejected, rejected ?
      rejected + ' solicitudes recibieron 429. Falta capacidad o una cola.' :
      pending + ' solicitudes recibieron 202. El resto terminó en este turno.');
    if (charges > 1) return end(201,false,'El doble clic cobró dos veces. Vincula ambos intentos a la misma operación.');
    if (price !== 5) return end(201,false,'El precio antiguo provocó un cobro de $2. Debían ser $5.');
    return end(201,true,'Café confirmado. Un solo cobro de $5.');
  }
  const labels = {
    user:'Usuario',web:'Frontend',balance:'Balanceador',api:'API',cache:'Caché',queue:'Cola',
    mono:'Monolito',db:'BD común',orders:'Pedidos',pay:'Pagos',ordersDb:'BD pedidos',payDb:'BD pagos',
  };
  function diagram(active, current, previous) {
    const nodes = {user:[75,39],web:[260,39],api:[260,177]};
    const links = [['user','web']];
    if (active.includes('balance')) {
      nodes.balance=[260,108];
      links.push(['web','balance'],['balance','api']);
    } else links.push(['web','api']);
    if (active.includes('cache')) {
      nodes.cache=[75,177]; links.push(['api','cache']);
    }
    if (active.includes('queue')) {
      nodes.queue=[445,177]; links.push(['api','queue']);
    }
    if (active.includes('split')) {
      Object.assign(nodes,{orders:[150,267],pay:[370,267],ordersDb:[150,350],payDb:[370,350]});
      links.push(['api','orders'],['api','pay'],['orders','pay'],['orders','ordersDb'],['pay','payDb']);
    } else {
      nodes.mono=[260,267]; nodes.db=[260,350];
      links.push(['api','mono'],['mono','db']);
    }
    if (nodes.queue) links.push(['queue',nodes.mono?'mono':'orders']);
    const paths = links.map(([a,b])=>{
      const [x,y]=nodes[a],[u,v]=nodes[b];
      const lit = (a===current&&b===previous)||(b===current&&a===previous);
      return `<path class="${lit?'fs-hot':''}" d="M${x} ${y} L${u} ${v}"/>`;
    }).join('');
    const boxes = Object.entries(nodes).map(([id,[x,y]])=>`<g transform="translate(${x} ${y})" class="${id===current?'fs-on':''}">
      <rect x="-69" y="-22" width="138" height="44" rx="11"/>
      <text text-anchor="middle" y="6">${labels[id]}</text>
    </g>`).join('');
    return `<svg viewBox="0 0 520 390" role="img" aria-label="Componentes: ${Object.keys(nodes).map(k=>labels[k]).join(', ')}. Activo: ${labels[current] || 'ninguno'}">${paths}${boxes}</svg>`;
  }
  function systems(ctx) {
    const { main, read, write } = ctx;
    const key='sistemas:cafe';
    const state=read(key,{});
    let active = Array.isArray(state.active) ? state.active.filter(id=>Object.hasOwn(modules,id)) : ['split','cache'];
    let fault=scenarios.find(s=>s.id===state.fault) || scenarios[0];
    let action=Object.hasOwn(actions,state.action)?state.action:'direct';
    let chapter=topics[state.chapter] ? Number(state.chapter) : 0;
    let result, at=-1, timer, last;
    main.innerHTML=`<section class="fsys">
      <a href="#/arquitectura">← Diseños de arquitectura</a>
      <h1>El viaje de un café</h1>
      <p>Construye el sistema y sigue un pedido desde el primer clic hasta el cobro. Son datos simulados, sin pagos reales.</p>
      <div class="fs-controls">
        <label>Escenario<select data-fault>${scenarios.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')}</select></label>
        <label>Tu decisión<select data-action>${Object.entries(actions).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
        <button class="btn primary" type="button" data-buy>Comprar un café</button>
      </div>
      <p data-brief></p>
      <div class="fs-grid">
        <div>
          <p>Arrastra un módulo al plano o pulsa su botón para añadirlo o quitarlo.</p>
          <div class="fs-parts">${Object.entries(modules).map(([id,name])=>`<button type="button" data-part="${id}">${name}</button>`).join('')}</div>
          <div class="fs-board"></div>
          <p data-topology role="status"></p>
        </div>
        <aside>
          <div class="fs-actions">
            <button type="button" data-prev>Anterior</button>
            <button type="button" data-play>Pausar</button>
            <button type="button" data-next>Siguiente</button>
          </div>
          <progress value="0" max="1" aria-label="Progreso del pedido"></progress>
          <div data-step role="status"></div>
          <dl data-stats></dl>
          <p data-delta></p>
          <details><summary>Historial de la petición</summary><ol data-history></ol></details>
        </aside>
      </div>
      <div class="fs-learn">
        <label>Explora el sistema<select data-topic>${topics.map(([name],i)=>`<option value="${i}">${i+1}. ${name}</option>`).join('')}</select></label>
        <p data-lesson></p>
      </div>
      <small>Modelo didáctico. El tiempo representa la ruta de un pedido, no una prueba de rendimiento real. En la simulación de carga el tablero muestra el primer turno.</small>
    </section>`;
    const root=main.querySelector('.fsys');
    const $=s=>root.querySelector(s);
    const board=$('.fs-board');
    const play=$('[data-play]');
    const save=()=>write(key,{active,action,fault:fault.id,chapter,at});
    function stop() {
      clearTimeout(timer);
      timer=null;
      play.textContent='Continuar';
    }
    function draw() {
      const step=result?.steps[at];
      const done=Boolean(step && at===result.steps.length-1);
      const node=step?.node || topics[chapter][2];
      board.innerHTML=diagram(active,node,result?.steps[at-1]?.node);
      $('[data-prev]').disabled=at<=0;
      $('[data-next]').disabled=play.disabled=!step||done;
      $('[data-buy]').textContent=result ? 'Repetir compra' : 'Comprar un café';
      $('progress').max=result?.steps.length||1;
      $('progress').value=at+1;
      const status=$('[data-step]');
      status.innerHTML=step ? `<h2>${at+1} / ${result.steps.length} · ${labels[node]}</h2><p>${step.note}</p>` :
        '<h2>Antes de comprar</h2><p>Elige una respuesta al escenario. Podrás detener el recorrido y cambiar el diseño para comparar.</p>';
      if (done) {
        status.innerHTML+=`<strong class="${result.resolved?'fs-ok':'fs-warn'}">${result.resolved?'Objetivo cumplido':'Revisa tu decisión'} · HTTP ${result.code}</strong>`;
      }
      $('[data-stats]').innerHTML=[['Tiempo',(step?.elapsed||0)+' ms'],['Cobros',step?.charges||0],['En espera',step?.pending||0],['Rechazos',step?.rejected||0]]
        .map(([name,value])=>`<div><dt>${name}</dt><dd>${value}</dd></div>`).join('');
      $('[data-history]').innerHTML=(result?.steps.slice(0,at+1)||[]).map(s=>`<li>${s.elapsed} ms · ${labels[s.node]} · ${s.note}</li>`).join('');
      $('[data-delta]').textContent=last&&done ? 'Compra anterior: ' + last.charges + ' cobros, ' + last.pending + ' en espera y ' + last.rejected + ' rechazos en ' + last.elapsed + ' ms.' : '';
      save();
    }
    function configure() {
      stop();
      if (result && at===result.steps.length-1) last=result;
      result=null;
      at=-1;
      $('[data-fault]').value=fault.id;
      $('[data-action]').value=action;
      $('[data-brief]').textContent=fault.rule;
      $('[data-topic]').value=chapter;
      $('[data-lesson]').textContent=topics[chapter][1];
      $('[data-topology]').textContent=(active.includes('split')?'Servicios independientes':'Monolito')+
        ' · '+(active.includes('balance')?'4 réplicas':'1 servidor')+
        ' · '+(active.includes('queue')?'Con cola':'Sin cola')+
        ' · '+(active.includes('cache')?'Con caché':'Sin caché');
      for(const part of root.querySelectorAll('[data-part]')) part.setAttribute('aria-pressed',String(active.includes(part.dataset.part)));
      draw();
    }
    function advance() {
      if(!root.isConnected || !result) return stop();
      at++;
      draw();
      if(at>=result.steps.length-1) return stop();
      play.textContent='Pausar';
      timer=setTimeout(advance,1050);
    }
    $('[data-fault]').onchange=e=>{
      fault=scenarios.find(s=>s.id===e.target.value);
      action='direct';
      last=null;
      result=null;
      configure();
    };
    $('[data-action]').onchange=e=>{ action=e.target.value;configure(); };
    $('[data-topic]').onchange=e=>{chapter=Number(e.target.value);configure();};
    $('[data-buy]').onclick=()=>{
      stop();
      if (result&&at===result.steps.length-1) last=result;
      result=buy(fault.id,action,active);
      at=-1;
      advance();
    };
    play.onclick=()=>timer ? stop() : advance();
    $('[data-next]').onclick=()=>{stop();at++;draw();};
    $('[data-prev]').onclick=()=>{stop();at--;draw();};
    for (const part of root.querySelectorAll('[data-part]')) {
      const id=part.dataset.part;
      let ignoreClick=false;
      part.onclick=event=>{
        if (ignoreClick && event.detail) return;
        active=active.includes(id) ? active.filter(k=>k!==id) : [...active,id];
        configure();
      };
      let moving = false;
      function inside(event) {
        const r = board.getBoundingClientRect();
        return event.clientX >= r.left && event.clientX <= r.right &&
          event.clientY >= r.top && event.clientY <= r.bottom;
      }
      part.onpointerdown = event => {
        if (event.button !== 0 || !event.isPrimary) return;
        moving = true;
        part.setPointerCapture(event.pointerId);
      };
      part.onpointermove = event => {
        if (moving) board.classList.toggle('fs-drop',inside(event));
      };
      part.onpointercancel = part.onlostpointercapture = () => {
        moving = false;
        board.classList.remove('fs-drop');
      };
      part.onpointerup = event => {
        const dropped = moving && inside(event);
        moving = false;
        board.classList.remove('fs-drop');
        if (!dropped) return;
        // Pointer capture sends a click to the source on release.
        ignoreClick = true;
        setTimeout(() => {ignoreClick = false;}, 300);
        if (!active.includes(id)) {
          active.push(id);
          configure();
        }
      };
    }
    configure();
    if (Number.isInteger(state.at)&&state.at>=0) {
      result=buy(fault.id,action,active);
      at=Math.min(state.at,result.steps.length-1);
      draw();
    }
    return stop;
  }

  if(typeof module!=='undefined') module.exports={buy,scenarios,topics,modules};
  else window.ForjaSistemas=systems;
})();
