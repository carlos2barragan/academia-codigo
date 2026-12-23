(() => {
  // Coordenadas del centro de cada componente. Las flechas representan el flujo de ejecución.
  const estilos = [
    {
      id: 'modular', nombre: 'Monolito modular',
      uso: 'Empieza aquí si trabajas solo o en un equipo pequeño. Los módulos viven en una aplicación que publicas de una vez.',
      limite: 'Un cambio en el menú exige volver a publicar toda la aplicación.',
      marco: [10, 77, 340, 113, 'Una aplicación'],
      pasos: [
        ['Cliente', 'Envía un pedido de dos cafés con POST /pedidos.', 180, 35],
        ['Pedidos', 'Crea el módulo Pedidos. Comprueba que la cantidad sea positiva.', 95, 132],
        ['Menú', 'Pide el precio al módulo Menú mediante una función pública. Dos cafés de $4.000 suman $8.000.', 265, 132],
        ['Registro', 'Devuelve el precio a Pedidos y guarda el total en la base común.', 95, 264]
      ], conexiones: [[0,1],[1,2],[2,1],[1,3]],
      reto: '¿Cómo cambiarías el precio sin tocar Pedidos?', respuesta: 'Cambia los datos del Menú y conserva el contrato de su función de consulta.'
    },
    {
      id: 'capas', nombre: 'Por capas',
      uso: 'Separa responsabilidades dentro de una aplicación. Encaja cuando tienes formularios, reglas y operaciones de base de datos.',
      limite: 'Evita crear capas vacías que solo repitan llamadas.',
      pasos: [
        ['Controlador', 'Convierte la solicitud HTTP en datos y rechaza cantidades que no sean números enteros.', 180, 34],
        ['Servicio', 'Escribe crearPedido. Exige al menos una unidad y calcula el total con precios del servidor.', 180, 112],
        ['Repositorio', 'Encapsula el acceso a datos en guardar(pedido).', 180, 190],
        ['Base de datos', 'Inserta la fila y devuelve el identificador al servicio. El controlador responde con HTTP 201.', 180, 268]
      ], conexiones: [[0,1],[1,2],[2,3]],
      reto: '¿Dónde impondrías el máximo de diez cafés por compra?', respuesta: 'En el servicio. Así una compra desde otra interfaz sigue respetando la regla.'
    },
    {
      id: 'hexagonal', nombre: 'Hexagonal',
      uso: 'Protege las reglas del negocio frente a cambios de interfaz o base de datos. Un puerto define lo que necesitas y un adaptador lo implementa.',
      limite: 'Tiene un coste inicial de diseño. Resulta útil si quieres probar las reglas sin herramientas externas.',
      marco: [102, 86, 156, 128, 'Núcleo'],
      pasos: [
        ['Adaptador web', 'Traduce el pedido de la web a una llamada al puerto de entrada crearPedido.', 180, 36],
        ['Caso de uso', 'Valida y calcula el pedido sin importar código HTTP ni SQL.', 180, 141],
        ['Puerto de salida', 'Define guardar(pedido) dentro del núcleo. El caso de uso recibe esa operación como dependencia.', 180, 190],
        ['Adaptador SQL', 'En producción conecta una implementación que guarda en SQL.', 86, 263],
        ['En memoria', 'En pruebas sustituye el adaptador SQL por una lista. Ambas opciones implementan el mismo puerto.', 274, 263]
      ], conexiones: [[0,1],[1,2],[2,3],[2,4]],
      reto: '¿Necesitas levantar la base para probar el total?', respuesta: 'No. Inyecta el adaptador en memoria y comprueba que recibió un pedido de $8.000.'
    },
    {
      id: 'servicios', nombre: 'Microservicios',
      uso: 'Permite que equipos distintos publiquen y escalen servicios de forma independiente. Cada servicio controla sus propios datos.',
      limite: 'Las llamadas por red pueden fallar. Define límites de espera y una forma de consultar operaciones pendientes.',
      pasos: [
        ['Entrada web', 'Recibe la compra y envíala al servicio de pedidos.', 92, 36],
        ['Pedidos', 'Guarda el pedido pendiente con un identificador único.', 92, 147],
        ['Pagos', 'Solicita el cobro usando el identificador para reconocer reintentos. Confirma el pedido solo al verificar el pago.', 268, 147],
        ['Datos de pago', 'Pagos registra el resultado en su almacén y expone una consulta por identificador.', 268, 265],
        ['Datos de venta', 'Pedidos consulta el resultado y actualiza su propio registro a confirmado.', 92, 265]
      ], conexiones: [[0,1],[1,2],[2,3],[1,4]],
      reto: '¿Qué haces si se pierde la respuesta del cobro?', respuesta: 'Mantén el pedido pendiente y consulta el estado con la misma referencia antes de intentar otro cobro.'
    },
    {
      id: 'eventos', nombre: 'Por eventos',
      uso: 'Deja que varios procesos reaccionen al mismo hecho a su propio ritmo. Sirve cuando una tarea secundaria puede esperar.',
      limite: 'Los mensajes pueden repetirse o llegar tarde. Cada consumidor debe reconocer los que ya procesó.',
      pasos: [
        ['Pedidos', 'Guarda el pedido confirmado y un mensaje PedidoCreado en la misma transacción.', 180, 35],
        ['Publicador', 'Lee los mensajes pendientes y publica cada uno con su identificador.', 180, 106],
        ['Distribuidor', 'Configura dos suscripciones a PedidoCreado para entregar una copia a cada destino.', 180, 177],
        ['Cocina', 'Crea una comanda por pedido. Si llega la misma referencia otra vez, reutiliza la comanda.', 86, 265],
        ['Correo', 'Envía el comprobante por separado. Cocina puede empezar aunque el correo falle.', 274, 265]
      ], conexiones: [[0,1],[1,2],[2,3],[2,4]],
      reto: '¿Por qué separar Cocina y Correo?', respuesta: 'Cada suscripción puede reintentar sus propios mensajes sin volver a activar la otra.'
    }
  ];

  function plano(estilo, activo) {
    const { pasos, conexiones, marco } = estilo;
    const enlaces = conexiones.map(([a,b]) => {
      const [,,x,y] = pasos[a], [,,u,v] = pasos[b];
      const dx = u-x, dy = v-y;
      const margen = Math.min(69/Math.abs(dx), 20/Math.abs(dy));
      const offset = conexiones.some(([i,j]) => i===b && j===a) ? Math.sign(dx)*7 : 0;
      return `<path d="M${x+dx*margen} ${y+dy*margen+offset} L${u-dx*margen} ${v-dy*margen+offset}" stroke="${b===activo?'#22d3ee':'#9aa8bd'}" stroke-width="2" marker-end="url(#arq-punta)"/>`;
    }).join('');
    return `<svg viewBox="0 0 360 305" role="img" aria-label="Flujo de ${estilo.nombre}. ${conexiones.map(([a,b]) => pasos[a][0]+' hacia '+pasos[b][0]).join('. ')}">
      <defs><marker id="arq-punta" markerWidth="4" markerHeight="4" refX="4" refY="2" orient="auto"><path d="M0 0L4 2L0 4Z" fill="#9aa8bd"/></marker></defs>
      ${marco ? `<rect x="${marco[0]}" y="${marco[1]}" width="${marco[2]}" height="${marco[3]}" rx="14" stroke="#a78bfa" stroke-dasharray="5 4" fill="#181d38"/><text x="${marco[0]===10?245:180}" y="${marco[1]+20}" fill="#ddd6fe">${marco[4]}</text>` : ''}
      ${enlaces}
      ${pasos.map(([nombre,,x,y],i) => `<g transform="translate(${x} ${y})">
        <rect x="-69" y="-20" width="138" height="40" rx="9" fill="${i===activo?'#22d3ee':'#121b2e'}" stroke="#7d99b5"/>
        <text y="5" fill="${i===activo?'#06121c':'#e6edf7'}">${nombre}</text></g>`).join('')}
    </svg>`;
  }

  function mostrarArquitectura(main, slug) {
    const estilo = estilos.find(e => e.id === slug) || estilos[0];
    main.innerHTML = `<section class="arq">
      <h1>Arquitectura de software</h1>
      <p>Sigue un pedido de dos cafés. Si es tu primera vez, empieza por el monolito modular. Luego compara cómo viaja el mismo pedido en cada diseño.</p>
      <nav aria-label="Tipos de arquitectura">${estilos.map(e => `<a href="#/arquitectura/${e.id}" ${e===estilo?'aria-current="page"':''}>${e.nombre}</a>`).join('')}</nav>
      <h2>${estilo.nombre}</h2><p>${estilo.uso}</p>
      <div class="arq-mesa"><div class="arq-plano"></div><div>
        <div class="arq-paso" aria-live="polite" aria-atomic="true"></div>
        <div class="arq-controles"><button class="btn arq-atras">Anterior</button><button class="btn primary arq-avanza"></button></div>
        <p><strong>Ten en cuenta</strong> · ${estilo.limite}</p>
      </div></div>
      <details><summary>${estilo.reto}</summary><p>${estilo.respuesta}</p></details>
      <p>Puedes combinar estilos. Por ejemplo, una cafetería puede publicar un monolito, organizar cada módulo por capas y usar eventos para enviar correos.</p>
    </section>`;
    const anterior = main.querySelector('.arq-atras'), siguiente = main.querySelector('.arq-avanza');
    function ver(i) {
      const [nombre, texto] = estilo.pasos[i];
      main.querySelector('.arq-plano').innerHTML = plano(estilo, i);
      main.querySelector('.arq-paso').innerHTML = `<small>Paso ${i+1} de ${estilo.pasos.length}</small><h3>${nombre}</h3><p>${texto}</p>`;
      anterior.disabled = i === 0;
      anterior.onclick = () => ver(Math.max(0,i-1));
      siguiente.textContent = i === estilo.pasos.length-1 ? 'Volver al inicio' : 'Siguiente paso';
      siguiente.onclick = () => ver((i+1)%estilo.pasos.length);
    }
    ver(0);
  }

  if (typeof module !== 'undefined') module.exports = { estilos, mostrarArquitectura };
  else window.mostrarArquitectura = mostrarArquitectura;
})();
