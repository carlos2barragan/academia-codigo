(() => {
  // Coordenadas del centro de cada componente. Las flechas representan el flujo de ejecución.
  const estilos = [
    {
      id: 'modular', nombre: 'Monolito modular',
      motivo: 'La cafetería abre mañana. Un solo despliegue te permite probar el menú y los pedidos juntos sin configurar llamadas de red entre módulos.',
      alternativa: 'Si Pagos necesita publicar cambios por separado, evalúa extraer solo ese módulo.',
      uso: 'Empieza aquí si trabajas solo o en un equipo pequeño. Los módulos viven en una aplicación que publicas de una vez.',
      limite: 'Un cambio en el menú exige volver a publicar toda la aplicación.',
      marco: [10, 77, 340, 113, 'Una aplicación'],
      pasos: [
        ['Cliente', 'Envía un pedido de dos cafés con POST /pedidos.', 180, 35, 'Envía el código del café y la cantidad por HTTPS. El servidor obtiene la identidad de la sesión y calcula el precio.'],
        ['Pedidos', 'El módulo Pedidos valida las dos unidades y consulta al Menú cuánto cuesta cada café.', 95, 132, 'Comprueba que el cliente pueda usar esa cuenta. Rechaza cantidades fuera del rango de 1 a 10 antes de reservar existencias.'],
        ['Menú', 'El Menú devuelve el precio unitario a Pedidos. Dos cafés de $4.000 suman $8.000.', 265, 132, 'Busca el producto en el catálogo de la tienda. Si está agotado o ya no existe, detén la compra.'],
        ['Registro', 'Pedidos guarda el total en la base común.', 95, 264, 'Guarda el pedido y sus líneas en una transacción. Si falla una línea, revierte la operación completa.']
      ], conexiones: [[0,1],[1,2],[2,1,3],[1,3]],
      incidente: ["El navegador manda un total de $1. ¿Cuánto cobras?","El Menú fija cada café en $4.000. Pedidos multiplica por dos y cobra $8.000 aunque cambien el formulario.","La flecha discontinua devuelve el precio a Pedidos."],
      reto: '¿Cómo cambiarías el precio sin tocar Pedidos?', respuesta: 'Cambia los datos del Menú y conserva el contrato de su función de consulta.'
    },
    {
      id: 'capas', nombre: 'Por capas',
      motivo: 'El formulario cambia cada semana. Al separar la entrada de las reglas, puedes rediseñarlo sin tocar el cálculo del total.',
      alternativa: 'Para una página que solo muestra el horario, basta un archivo estático.',
      uso: 'Separa responsabilidades dentro de una aplicación. Encaja cuando tienes formularios, reglas y operaciones de base de datos.',
      limite: 'Evita crear capas vacías que solo repitan llamadas.',
      pasos: [
        ['Controlador', 'Convierte la solicitud HTTP en datos y rechaza cantidades que no sean números enteros.', 180, 34, 'Limita el tamaño del cuerpo y acepta solo los campos previstos. Rechaza una cantidad como «2 cafés» antes de llamar al servicio.'],
        ['Servicio', 'El servicio crearPedido exige entre una y diez unidades y calcula el total con precios del servidor.', 180, 112, 'Verifica que la dirección de entrega pertenezca al cliente autenticado, incluso si el formulario ya filtró las opciones.'],
        ['Repositorio', 'Encapsula el acceso a datos en guardar(pedido).', 180, 190, 'Pasa los valores como parámetros de SQL. Así, las comillas de una nota se almacenan como texto y no cambian la consulta.'],
        ['Base de datos', 'Inserta la fila y devuelve el identificador al servicio. El controlador responde con HTTP 201.', 180, 268, 'Concede a la aplicación solo los permisos necesarios sobre sus tablas. Crear pedidos no requiere poder borrar tablas.']
      ], conexiones: [[0,1],[1,2],[2,3]],
      incidente: ["Ana intenta usar la dirección privada de Luis. ¿Qué capa lo impide?","El servicio comprueba la propiedad antes de guardar. Prueba que el repositorio no reciba ninguna llamada si el acceso falla.","La solicitud baja por las capas. El identificador vuelve por la misma ruta."],
      reto: '¿Dónde impondrías el máximo de diez cafés por compra?', respuesta: 'En el servicio. Así una compra desde otra interfaz sigue respetando la regla.'
    },
    {
      id: 'hexagonal', nombre: 'Hexagonal',
      motivo: 'La base de pruebas tarda en arrancar. Con un puerto de guardado puedes verificar descuentos en memoria en cada cambio.',
      alternativa: 'Si solo lees una tabla y no hay reglas propias, empieza con un repositorio sencillo.',
      uso: 'Protege las reglas del negocio frente a cambios de interfaz o base de datos. Un puerto define lo que necesitas y un adaptador lo implementa.',
      limite: 'Tiene un coste inicial de diseño. Resulta útil si quieres probar las reglas sin herramientas externas.',
      marco: [102, 66, 156, 148, 'Núcleo'],
      pasos: [
        ['Adaptador web', 'Traduce el pedido de la web a una llamada al puerto de entrada crearPedido.', 180, 36, 'Verifica la sesión y entrega al núcleo una identidad comprobada. Ignora cualquier rol que venga en el formulario.'],
        ['Caso de uso', 'Valida y calcula el pedido sin importar código HTTP ni SQL.', 180, 116, 'Comprueba aquí el permiso para comprar. Así la misma regla protege tanto la web como una futura aplicación móvil.'],
        ['Puerto de salida', 'Define guardar(pedido) dentro del núcleo. El caso de uso recibe esa operación como dependencia.', 180, 190, 'Define los datos mínimos que admite guardar. Deja fuera las cookies y las credenciales de sesión.'],
        ['Adaptador SQL', 'En producción conecta una implementación que guarda en SQL.', 86, 263, 'Usa consultas parametrizadas y traduce los errores internos a mensajes que no revelen tablas ni credenciales.'],
        ['En memoria', 'En pruebas sustituye el adaptador SQL por una lista. Ambas opciones implementan el mismo puerto.', 274, 263, 'Usa clientes ficticios y una lista nueva por prueba. Comprueba que un pedido sin permiso deje la lista vacía.']
      ], conexiones: [[0,1],[1,2],[2,3],[2,4]],
      incidente: ["Una aplicación móvil se salta el formulario web. ¿Puede pedir 200 cafés?","El caso de uso aplica el máximo de diez en todas las interfaces. Con el adaptador en memoria puedes verificar que no guardó nada.","Elige una sola salida por ejecución. SQL en producción o memoria en pruebas."],
      reto: '¿Necesitas levantar la base para probar el total?', respuesta: 'No. Inyecta el adaptador en memoria y comprueba que recibió un pedido de $8.000.'
    },
    {
      id: 'servicios', nombre: 'Microservicios',
      motivo: 'Cada viernes se saturan los pagos. Puedes añadir capacidad solo a Pagos y dejar intacto el servicio de Menú.',
      alternativa: 'Si ambos equipos siempre publican juntos, prueba primero con módulos en una sola aplicación.',
      uso: 'Permite que equipos distintos publiquen y escalen servicios de forma independiente. Cada servicio controla sus propios datos.',
      limite: 'Las llamadas por red pueden fallar. Define límites de espera y una forma de consultar operaciones pendientes.',
      pasos: [
        ['Entrada web', 'Recibe la compra y envíala al servicio de pedidos.', 92, 36, 'Valida la sesión y limita la frecuencia de solicitudes por cuenta para contener compras automatizadas.'],
        ['Pedidos', 'Guarda el pedido pendiente con un identificador único.', 92, 147, 'Vincula la referencia al cliente y al importe calculado. Rechaza un reintento que cambie el importe con la misma clave.'],
        ['Pagos', 'Solicita el cobro usando el identificador para reconocer reintentos. Confirma el pedido solo al verificar el pago.', 268, 147, 'Autentica al servicio que solicita el cobro. Usa una clave de idempotencia para que repetir la solicitud no duplique el cargo.'],
        ['Datos de pago', 'Pagos registra el resultado en su almacén y expone una consulta por identificador.', 268, 265, 'Conserva la referencia del proveedor y el estado del pago. Evita copiar datos de tarjeta en la base o los registros.'],
        ['Datos de venta', 'Pedidos consulta el resultado y actualiza su propio registro a confirmado.', 92, 265, 'Antes de confirmar, compara la referencia, el importe y la moneda con el pedido pendiente. Si difieren, detén la entrega.']
      ], conexiones: [[0,1],[1,2],[2,1,4],[2,3],[1,4]],
      incidente: ["El pago figura como aprobado por $4.000. ¿Preparas ambos cafés?","Mantén el pedido pendiente. Faltan $4.000 y debes conciliar el pago con el proveedor antes de confirmar.","La línea discontinua lleva el resultado a Pedidos. Cada servicio escribe en su propio almacén."],
      reto: '¿Qué haces si se pierde la respuesta del cobro?', respuesta: 'Mantén el pedido pendiente y consulta el estado con la misma referencia antes de intentar otro cobro.'
    },
    {
      id: 'eventos', nombre: 'Por eventos',
      motivo: 'El correo tarda un minuto. Al publicar el pedido confirmado, Cocina recibe su copia y empieza a trabajar sin esperar el recibo.',
      alternativa: 'Si necesitas saber el precio antes de cobrar, consulta el menú directamente.',
      uso: 'Deja que varios procesos reaccionen al mismo hecho a su propio ritmo. Sirve cuando una tarea secundaria puede esperar.',
      limite: 'Los mensajes pueden repetirse o llegar tarde. Cada consumidor debe reconocer los que ya procesó.',
      pasos: [
        ['Pedidos', 'Guarda el pedido confirmado y un mensaje PedidoCreado en la misma transacción.', 180, 35, 'Incluye solo los datos necesarios en el mensaje. Una referencia de pedido evita difundir la dirección del cliente a toda la cocina.'],
        ['Publicador', 'Lee los mensajes pendientes y publica cada uno con su identificador.', 180, 106, 'Permite publicar en este canal solo a emisores autorizados. Usa una identidad propia para el publicador.'],
        ['Distribuidor', 'Configura dos suscripciones a PedidoCreado para entregar una copia a cada destino.', 180, 177, 'Restringe cada suscripción a su consumidor. Cocina solo necesita leer su propia cola.'],
        ['Cocina', 'Crea una comanda por pedido. Si llega la misma referencia otra vez, reutiliza la comanda.', 86, 265, 'Valida el formato y exige una referencia única en la tabla de comandas. Dos entregas simultáneas deben producir una sola comanda.'],
        ['Correo', 'Envía el comprobante por separado. Cocina puede empezar aunque el correo falle.', 274, 265, 'Consulta el destinatario verificado a partir del pedido. Evita enviar el recibo a una dirección arbitraria incluida en el mensaje.']
      ], conexiones: [[0,1],[1,2],[2,3],[2,4]],
      incidente: ["El mismo mensaje llega dos veces a Cocina. ¿Preparas cuatro cafés?","Prepara dos. Usa el identificador del pedido como clave única al crear la comanda y reconoce la entrega repetida.","Ambas ramas reciben una copia. Correo puede terminar antes que Cocina."],
      reto: '¿Por qué separar Cocina y Correo?', respuesta: 'Cada suscripción puede reintentar sus propios mensajes sin volver a activar la otra.'
    }
  ];

  const node = typeof module !== 'undefined';
  const cases = node ? require('./arq-casos.js') : casosForja;
  for (const style of estilos) style.lab = cases[style.id];
  estilos.push(...(node ? require('./arq-extra.js') : estilosExtra));

  const modes = {
    diagrama: 'Diagrama', explorador: 'Explorador', codigo: 'Código', recorrido: 'Recorrido',
    decisiones: 'Decisiones', errores: 'Errores', practica: 'Práctica', blurting: 'Blurting'
  };

  function escapeCode(text) {
    return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  }

  function fileTree(files) {
    const root = new Map();
    files.forEach(([path], index) => {
      const parts = path.split('/');
      const name = parts.pop();
      let folder = root;
      for (const part of parts) {
        if (!folder.has(part)) folder.set(part, new Map());
        folder = folder.get(part);
      }
      folder.set(name, index);
    });
    function render(folder) {
      return Array.from(folder, ([name, item]) => item instanceof Map
        ? `<details open><summary translate="no">${name}/</summary>${render(item)}</details>`
        : `<button type="button" data-file="${item}" translate="no">${name}</button>`).join('');
    }
    return render(root);
  }

  function plano(estilo, activo) {
    const { pasos, conexiones, marco } = estilo;
    const enlaces = conexiones.map(([a,b,retorno]) => {
      const actual = (retorno ?? b) === activo;
      const [,,x,y] = pasos[a], [,,u,v] = pasos[b];
      const dx = u-x, dy = v-y;
      const margen = Math.min(69/Math.abs(dx), 20/Math.abs(dy));
      const offset = conexiones.some(([i,j]) => i===b && j===a) ? Math.sign(dx)*7 : 0;
      return `<path d="M${x+dx*margen} ${y+dy*margen+offset} L${u-dx*margen} ${v-dy*margen+offset}" stroke-dasharray="${retorno ? '4 3' : 'none'}" stroke="${actual?'#22d3ee':'#9aa8bd'}" stroke-width="2" marker-end="url(#arq-punta${actual ? '-activa' : ''})"/>`;
    }).join('');
    return `<svg viewBox="0 0 360 305" role="img" aria-label="Flujo de ${estilo.nombre}. ${conexiones.map(([a,b]) => pasos[a][0]+' hacia '+pasos[b][0]).join('. ')}">
      <defs><marker id="arq-punta" markerWidth="4" markerHeight="4" refX="4" refY="2" orient="auto"><path d="M0 0L4 2L0 4Z" fill="#9aa8bd"/></marker><marker id="arq-punta-activa" markerWidth="4" markerHeight="4" refX="4" refY="2" orient="auto"><path d="M0 0L4 2L0 4Z" fill="#22d3ee"/></marker></defs>
      ${marco ? `<rect x="${marco[0]}" y="${marco[1]}" width="${marco[2]}" height="${marco[3]}" rx="14" stroke="#a78bfa" stroke-dasharray="5 4" fill="#181d38"/><text x="${marco[0]===10?245:180}" y="${marco[1]+20}" fill="#ddd6fe">${marco[4]}</text>` : ''}
      ${enlaces}
    </svg>
      ${pasos.map(([nombre,,x,y],i) => `<button type="button" data-paso="${i}" aria-pressed="${i===activo}" style="left:${x/3.6}%;top:${y*100/305}%">${nombre}</button>`).join('')}`;
  }

  function mostrarArquitectura(main, slug) {
    if (slug && !estilos.some(e => e.id === slug)) return window.paginaError(main);
    const estilo = estilos.find(e => e.id === slug) || estilos[0];
    const { files, question, target, explanation, error, fix } = estilo.lab;
    const folders = files.map(([path]) => path.slice(0, path.lastIndexOf('/')));
    const options = [...new Set(folders)].sort().map(folder =>
      `<option value="${folder}">${folder}/</option>`).join('');
    const get = selector => main.querySelector(selector);
    main.innerHTML = `<section class="arq">
      <h1>Arquitectura de software</h1>
      <p>Sigue un pedido de dos cafés. Si es tu primera vez, empieza por el monolito modular. Luego compara cómo viaja el mismo pedido en cada diseño.</p>
      <nav aria-label="Tipos de arquitectura">${estilos.map(e => `<a href="#/arquitectura/${e.id}" ${e===estilo?'aria-current="page"':''}>${e.nombre}</a>`).join('')}</nav>
      <h2>${estilo.nombre}</h2>
      <div class="arq-modes" role="group" aria-label="Laboratorio de arquitectura">
        ${Object.entries(modes).map(([key, name]) => `<button type="button" class="mode-${key}">${name}</button>`).join('')}
      </div>
      <div class="arq-reference">
      <div class="arq-about"><p>${estilo.uso}</p>
      <details class="arq-decision">
        <summary>¿Por qué elegir este diseño?</summary>
        <p>${estilo.motivo}</p>
        <p>${estilo.alternativa}</p>
      </details>
      </div>
      <div class="arq-mesa"><div class="arq-map"><div class="arq-plano"></div><p class="arq-clave">Selecciona un componente para explorarlo. ${estilo.incidente[2]}</p></div>
      <div class="arq-tree"><strong>tienda/</strong>${fileTree(files)}</div>
      <div class="arq-inspector">
        <div class="arq-editor">
          <code class="arq-path" translate="no"></code>
          <p class="arq-why"></p>
          <pre tabindex="0" aria-label="Fragmento del archivo"><code class="arq-source" translate="no"></code></pre>
          <small>Fragmento de ejemplo. La línea resaltada conecta este archivo con el paso seleccionado.</small>
        </div>
        <div class="arq-paso" aria-live="polite" aria-atomic="true"></div>
        <div class="arq-controles"><button class="btn arq-atras">Anterior</button><button class="btn primary arq-avanza"></button></div>
        <button class="btn arq-open">Ver en carpetas</button>
      </div></div>
      <div class="arq-decisions">
        <p><strong>Ten en cuenta</strong> · ${estilo.limite}</p>
      <details><summary>${estilo.reto}</summary><p>${estilo.respuesta}</p></details>
      <p>Puedes combinar estilos. Por ejemplo, una cafetería puede publicar un monolito, organizar cada módulo por capas y usar eventos para enviar correos.</p>
      <p>Las flechas muestran lo que ocurre al ejecutar el pedido. Para saber qué código depende de otro, mira los tipos que usa cada archivo. Por ejemplo, el servicio puede llamar a un repositorio sin conocer la clase que ejecuta SQL.</p>
      </div>
      <div class="arq-errors">
        <h3>¿Qué falla aquí?</h3><p>${error}</p>
        <details><summary>Ver cómo corregirlo</summary><p>${fix}</p></details>
        <details><summary>Reto de seguridad · ${estilo.incidente[0]}</summary><p>${estilo.incidente[1]}</p></details>
      </div>
      <div class="arq-practice">
        <h3>Arma el proyecto</h3>
        <p>Coloca cada archivo en su carpeta según el diseño que acabas de explorar. En otro equipo los nombres pueden cambiar. Lo importante es qué responsabilidad separas.</p>
        ${files.map(([path], i) => `<label class="arq-assignment"><code>${path.split('/').pop()}</code>
          <select class="folder-${i}"><option value="">Elige una carpeta</option>${options}</select></label>`).join('')}
        <button class="btn primary arq-build">Comprobar carpetas</button>
        <p class="arq-result" role="status"></p>
        <details><summary>Practicar un cambio de requisitos</summary>
        <h3>${question}</h3>
        <div class="arq-choices">${files.map(([path], i) => `<button type="button" data-choice="${i}" translate="no">${path}</button>`).join('')}</div>
        <p class="arq-feedback" role="status"></p>
        </details>
      </div>
      </div>
      <div class="arq-recall">
        <label for="arq-memory">Reconstruye la tienda de memoria. Escribe una ruta por línea, explica qué hace cada archivo y cómo viaja el pedido de dos cafés.</label>
        <textarea class="arq-memory" id="arq-memory" rows="7" spellcheck="false"></textarea>
        <button class="btn primary arq-check">Comparar con el proyecto</button>
        <pre class="arq-solution"></pre>
        <p>Corrige tu respuesta aquí. Para conservarla al salir, cópiala en Mis notas.</p>
      </div>
    </section>`;
    function switchMode(mode) {
      for (const key of Object.keys(modes)) get('.mode-' + key).setAttribute?.('aria-pressed', String(key === mode));
      const diagram = mode === 'diagrama';
      const walk = mode === 'recorrido';
      const explore = mode === 'explorador';
      const recall = mode === 'blurting';
      get('.arq-reference').hidden = recall;
      get('.arq-recall').hidden = !recall;
      get('.arq-about').hidden = !diagram && mode !== 'decisiones';
      get('.arq-decision').open = mode === 'decisiones';
      get('.arq-mesa').hidden = !(diagram || explore || walk || mode === 'codigo');
      get('.arq-map').hidden = !diagram && !walk;
      get('.arq-tree').hidden = !explore && !walk;
      get('.arq-editor').hidden = diagram;
      get('.arq-open').hidden = explore || walk;
      get('.arq-decisions').hidden = !diagram && mode !== 'decisiones';
      get('.arq-errors').hidden = !diagram && mode !== 'errores';
      get('.arq-practice').hidden = mode !== 'practica';
      if (recall) {
        get('.arq-solution').hidden = true;
        get('.arq-memory').focus();
      }
    }
    for (const key of Object.keys(modes)) get('.mode-' + key).onclick = () => switchMode(key);
    get('.arq-open').onclick = () => {
      switchMode('explorador');
      get('.mode-explorador').focus();
    };
    get('.arq-tree').onclick = event => {
      const button = event.target.closest('[data-file]');
      if (button) ver(Number(button.dataset.file));
    };
    get('.arq-build').onclick = () => {
      const wrong = folders.findIndex((folder, i) => get('.folder-' + i).value !== folder);
      get('.arq-result').textContent = wrong < 0
        ? 'Proyecto completo. Ahora intenta el cambio de requisitos.'
        : 'Revisa ' + files[wrong][0].split('/').pop() + '. ' + files[wrong][1];
    };
    get('.arq-choices').onclick = event => {
      const button = event.target.closest('[data-choice]');
      if (!button) return;
      const index = Number(button.dataset.choice);
      get('.arq-feedback').textContent = index === target ? 'Correcto. ' + explanation
        : 'Intenta de nuevo. ' + files[index][1];
      ver(index);
    };
    get('.arq-check').onclick = () => {
      const answer = get('.arq-memory').value.trim();
      const solution = get('.arq-solution');
      solution.hidden = false;
      solution.textContent = answer ? 'Compara tus rutas y revisa tú mismo las explicaciones.\n\n' +
        files.map(([path, why]) => (answer.includes(path) ? '✓ ' : 'Revisa · ') + path + '\n' + why).join('\n\n')
        : 'Escribe primero lo que recuerdas.';
    };
    switchMode('diagrama');
    const anterior = main.querySelector('.arq-atras'), siguiente = main.querySelector('.arq-avanza');
    const mapa = main.querySelector('.arq-plano');
    mapa.onclick = event => {
      const boton = event.target.closest('[data-paso]');
      if (!boton) return;
      ver(Number(boton.dataset.paso));
      mapa.querySelector?.('[aria-pressed="true"]').focus({ preventScroll: true });
    };
    function ver(i) {
      const [path, why, code, line] = files[i];
      get('.arq-path').textContent = path;
      get('.arq-why').textContent = why;
      get('.arq-source').innerHTML = code.split('\n').map((raw, index) => {
        const text = escapeCode(raw);
        return `<span>${index + 1}</span>${index + 1 === line ? '<mark>' + text + '</mark>' : text}`;
      }).join('\n');
      get('.arq-tree').querySelectorAll?.('[data-file]').forEach(button => {
        const selected = Number(button.dataset.file) === i;
        button.setAttribute('aria-pressed', String(selected));
        if (selected) {
          let folder = button.closest('details');
          while (folder) {
            folder.open = true;
            folder = folder.parentElement.closest('details');
          }
        }
      });
      const [nombre, texto,,, defensa] = estilo.pasos[i];
      mapa.innerHTML = plano(estilo, i);
      main.querySelector('.arq-paso').innerHTML = `<small>Paso ${i+1} de ${estilo.pasos.length}</small><h3>${nombre}</h3><p>${texto}</p><div class="arq-defensa"><strong>Seguridad en ${nombre}</strong><p>${defensa}</p></div>`;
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
