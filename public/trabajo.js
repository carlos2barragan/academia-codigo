'use strict';

(() => {
  const lenguajes = [
    {
      nombre: 'Go', rol: 'Servicios backend', salida: '7',
      idea: 'Suma las ventas de un servicio. Con := Go deduce el tipo. range entrega el índice y el valor de cada venta. El guion bajo descarta el índice.',
      codigo: `package main
import "fmt"

func main() {
    total := 0
    for _, venta := range []int{4, 3} {
        total += venta
    }
    fmt.Println(total)
}`,
      pasos: [['Inicio', '0', 'Reserva un entero para el total.'], ['Venta 1', '4', 'Suma 4 al acumulador.'], ['Venta 2', '7', 'Añade 3 al total anterior.'], ['Salida', '7', 'Println muestra la suma.']],
      practica: 'Añade una devolución de −2. ¿Qué imprime ahora? ¿Qué ocurriría con una lista vacía?',
      solucion: 'Imprime 5. Sin ventas, el bucle no se ejecuta y el total conserva el 0 inicial.',
      enlace: 'https://go.dev/play/'
    },
    {
      nombre: 'Rust', rol: 'Sistemas y herramientas', salida: '3',
      idea: 'Valida el stock antes de reservar. Un entero sin signo no admite negativos. checked_sub devuelve Some si puede restar y None si el pedido supera las existencias.',
      codigo: `fn main() {
    let stock: u32 = 8;
    let saldo = stock.checked_sub(5);
    match saldo {
        Some(n) => println!("{n}"),
        None => println!("Sin stock"),
    }
}`,
      pasos: [['Stock', '8', 'Define una cantidad sin signo.'], ['Reserva', '−5', 'Intenta reservar cinco unidades.'], ['Resultado', 'Some(3)', 'La resta cabe en el tipo u32.'], ['Salida', '3', 'match extrae el saldo e imprime el valor.']],
      practica: 'Prueba con pedidos de 8 y 9. ¿Por qué no conviene usar 0 como señal de error?',
      solucion: 'Reservar 8 da Some(0), un pedido válido. Reservar 9 da None e imprime Sin stock.',
      enlace: 'https://play.rust-lang.org/'
    },
    {
      nombre: 'Kotlin', rol: 'Android y JVM', salida: 'Ana',
      idea: 'Prepara el nombre que verá el usuario. String? permite un valor ausente. El operador ?. llama al método solo si hay texto y ?: ofrece una alternativa.',
      codigo: `fun main() {
    val nombre: String? = " Ana "
    val limpio = nombre?.trim()
    val saludo = limpio?.takeIf {
        it.isNotEmpty()
    } ?: "Visitante"
    println(saludo)
}`,
      pasos: [['Entrada', '" Ana "', 'El nombre contiene espacios.'], ['trim', '"Ana"', 'Quita espacios de ambos extremos.'], ['takeIf', 'true', 'La condición se cumple, se conserva el texto.'], ['Salida', 'Ana', 'El valor existe y se muestra.']],
      practica: 'Sustituye el nombre por null y después por tres espacios. Predice cada salida.',
      solucion: 'Ambos muestran Visitante. Con null se omiten las llamadas. Con espacios, trim deja texto vacío y takeIf devuelve null.',
      enlace: 'https://play.kotlinlang.org/'
    }
  ];

  const retos = [
    {
      tema: 'Algoritmos', titulo: 'Dos precios, un presupuesto',
      pregunta: 'Con [3, 3, 7] y objetivo 6, devuelve dos índices distintos. ¿Cómo lo harías en tiempo lineal promedio?',
      opciones: ['Buscar cada pareja con dos bucles', 'Buscar el complemento en un mapa antes de guardar el precio', 'Guardar el precio y luego buscar su complemento sin comprobar el índice'],
      correcta: 1, pista: '¿Podrías comprar dos veces el mismo artículo si solo llega un 3?',
      explicacion: 'Busca 6 − precio entre los anteriores. El segundo 3 encuentra el índice 0 y devuelve [0, 1]. El mapa usa O(n) espacio y evita reutilizar la posición actual.'
    },
    {
      tema: 'SQL', titulo: 'Clientes sin pedidos',
      pregunta: 'Muestra todos los clientes con su número de pedidos, incluido cero. pedidos.id nunca es nulo. ¿Qué combinación usarías al agrupar por cliente?',
      opciones: ['INNER JOIN y COUNT(*)', 'LEFT JOIN y COUNT(*)', 'LEFT JOIN y COUNT(pedidos.id)'],
      correcta: 2, pista: 'Piensa en la fila que queda cuando no hay coincidencias.',
      explicacion: 'LEFT JOIN conserva cada cliente. COUNT(pedidos.id) ignora los valores nulos de la derecha. COUNT(*) contaría una fila incluso sin pedidos.'
    },
    {
      tema: 'Diseño de API', titulo: 'Un cobro duplicado',
      pregunta: 'Tras un corte de red, el cliente reintenta un pago confirmado por el servidor. ¿Qué diseño permite reconocer el mismo intento?',
      opciones: ['Reutilizar una clave de idempotencia y registrar la operación de forma atómica', 'Generar una clave distinta por envío', 'Esperar tres segundos antes de repetir'],
      correcta: 0, pista: 'El servidor necesita reconocer una única intención de compra.',
      explicacion: 'Asocia la clave al cliente y a los datos de la compra. Devuelve el resultado previo ante una repetición idéntica. Protege la unicidad y propaga la clave al proveedor de pagos.'
    },
    {
      tema: 'Depuración', titulo: 'Un descuento invisible',
      pregunta: 'En JavaScript, descuento || 10 aplica un 10 % cuando el descuento válido es 0. ¿Cómo usarías el valor por defecto solo ante null o undefined?',
      opciones: ['descuento && 10', 'descuento ?? 10', 'descuento > 0 ? descuento : 10'],
      correcta: 1, pista: 'Distingue un cero de un dato ausente.',
      explicacion: 'El operador ?? conserva el cero. Prueba 0, 15, null y undefined. Debes obtener 0, 15, 10 y 10.'
    }
  ];

  const nivelesBase = ['Intermedio', 'Intermedio', 'Avanzado', 'Inicial'];
  retos.forEach((reto, i) => { reto.nivel = nivelesBase[i]; });
  retos.push(...(typeof module === 'undefined' ? window.bancoForja : require('./banco.js')));

  const extra = typeof module === 'undefined' ? window.bancoExtra : require('./banco-extra.js');
  retos.forEach(r => Object.assign(r, extra[r.titulo]));

  function seleccionar(tema, nivel, limite = retos.length) {
    const lista = retos.filter(r => (!tema || tema === r.tema) && (!nivel || nivel === r.nivel));
    for (let i = lista.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lista[i], lista[j]] = [lista[j], lista[i]];
    }
    return lista.slice(0, limite);
  }

  function evaluar(reto, indice) {
    return indice === reto.correcta;
  }

  function estimar(minutos, gb) {
    if (![minutos, gb].every(n => Number.isFinite(n) && n >= 0)) return null;
    return minutos * 0.01 + gb * 0.15;
  }

  if (typeof module !== 'undefined') {
    module.exports = { estimar, evaluar, retos, lenguajes, seleccionar };
    return;
  }

  const link = (url, texto) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${texto} ↗</a>`;
  const escapar = texto => texto.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

  function cursos(panel) {
    panel.innerHTML = `<h2>Lenguajes en el trabajo</h2>
      <div class="oficios">${lenguajes.map(l => `<button class="btn">${l.nombre}</button>`).join('')}</div>
      <article></article>
      <h3>Menciones en 5.446 ofertas técnicas</h3>
      <p>Muestra de 56 empresas, diciembre de 2026. Una oferta puede mencionar varios lenguajes. No es un ranking de Colombia.</p>
      ${[['Go',931],['TypeScript',664],['Rust',611]].map(([nombre,n]) => `<div class="demanda"><b>${nombre}</b><meter min="0" max="1000" value="${n}">${n}</meter> ${n}</div>`).join('')}
      ${link('https://dev.to/rentleyai/which-programming-languages-do-tech-job-posts-ask-for-i-read-5446-engineering-postings-4c87','Consultar el estudio')}`;
    const botones = panel.querySelectorAll('.oficios button');
    const articulo = panel.querySelector('article');
    function abrir(i) {
      botones.forEach((b,j) => b.setAttribute('aria-pressed', i === j));
      const l = lenguajes[i];
      articulo.innerHTML = `<h3>${l.nombre} · ${l.rol}</h3><p>${l.idea}</p>
        <div class="banco"><pre><code>${escapar(l.codigo)}</code></pre>
        <div><h4>Recorre los datos</h4><div class="flujo">${l.pasos.map(([nombre,valor]) =>
          `<button><small>${nombre}</small><strong>${valor}</strong></button>`).join('')}</div>
        <p role="status"></p><button class="btn avance">Siguiente paso</button></div></div>
        <h4>Ahora tú</h4><p>${l.practica}</p><details><summary>Ver respuesta</summary>${l.solucion}</details>
        ${link(l.enlace,'Abrir editor de '+l.nombre)} · Copia el ejemplo para ejecutarlo allí.`;
      const nodos = articulo.querySelectorAll('.flujo button');
      const avance = articulo.querySelector('.avance');
      function paso(j) {
        nodos.forEach((b,k) => b.setAttribute('aria-pressed', j === k));
        articulo.querySelector('[role=status]').textContent = l.pasos[j][2];
        avance.textContent = j === nodos.length - 1 ? 'Reiniciar recorrido' : 'Siguiente paso';
        avance.onclick = () => paso((j+1) % nodos.length);
      }
      nodos.forEach((b,j) => b.onclick = () => paso(j));
      paso(0);
    }
    botones.forEach((b,i) => b.onclick = () => abrir(i));
    abrir(0);
  }

  function pruebas(panel) {
    const temas = [...new Set(retos.map(r => r.tema))].sort((a,b) => a.localeCompare(b,'es'));
    panel.innerHTML = `<h2>Pruebas técnicas</h2>
      <p>Practica con ${retos.length} preguntas de ${temas.length} temas. Elige una especialidad o combina varias en un simulacro.</p>
      <form class="filtros-prueba">
        <label>Tema<select name="tema"><option value="">Todos los temas</option>
          ${temas.map(t => `<option>${escapar(t)}</option>`).join('')}</select></label>
        <label>Nivel<select name="nivel"><option value="">Todos los niveles</option>
          <option>Inicial</option><option>Intermedio</option><option>Avanzado</option></select></label>
        <label>Duración<select name="cantidad"><option value="5">Hasta 5 preguntas</option>
          <option value="10">Hasta 10 preguntas</option><option value="${retos.length}">Todas las disponibles</option></select></label>
        <label class="ent-ia"><span><input type="checkbox" name="libre" checked> Contestar con mis palabras antes de ver las opciones</span></label>
        <output></output><button class="btn primary">Empezar simulacro</button>
      </form>
      <h3>Practicar por tema</h3><div class="temas-prueba">${temas.map(t =>
        `<button class="btn">${escapar(t)} <small>${retos.filter(r => r.tema === t).length}</small></button>`).join('')}</div>`;
    const form = panel.querySelector('form');
    const {tema, nivel, cantidad, libre} = form.elements;
    function actualizar() {
      const n = seleccionar(tema.value, nivel.value, Number(cantidad.value)).length;
      form.querySelector('output').textContent = n ? `${n} ${n === 1 ? 'pregunta' : 'preguntas'} en esta ronda` :
        'No hay preguntas para esta combinación. Cambia el nivel o el tema.';
      form.querySelector('button').disabled = !n;
    }
    form.onchange = actualizar;
    form.onsubmit = e => {
      e.preventDefault();
      const lista = seleccionar(tema.value, nivel.value, Number(cantidad.value));
      if (lista.length) ronda(panel, lista, libre.checked);
    };
    panel.querySelectorAll('.temas-prueba button').forEach((b,i) => {
      b.onclick = () => ronda(panel, seleccionar(temas[i], ''), libre.checked);
    });
    actualizar();
    // Las falladas en días anteriores, según el progreso guardado.
    api('/api/entrevistas').then(({ perfil }) => {
      const lista = retos.filter(r => perfil.preguntasFalladas.includes(r.titulo));
      if (!lista.length || !form.isConnected) return;
      form.insertAdjacentHTML('afterend', `<div class="actions"><button class="btn falladas">Repasar preguntas falladas (${lista.length})</button></div>`);
      panel.querySelector('.falladas').onclick = () => ronda(panel, lista, libre.checked);
    }).catch(() => { /* sin conexión: el simulacro funciona igual */ });
  }

  // Guarda la respuesta para el progreso por tema. Si falla la conexión, la práctica sigue.
  function guardarRespuesta(titulo, indice) {
    postJson('/api/entrevistas/pregunta', { titulo, indice }).catch(() => toast('No se pudo guardar esta respuesta en tu progreso.'));
  }

  const explicacion = (r, elegida, razonamiento) => `
    ${razonamiento ? `<h4>Tu razonamiento</h4><p>${escapar(razonamiento)}</p><p>Compáralo con la explicación. ¿Llegaste por el mismo motivo?</p>` : ''}
    <h4>Por qué</h4><p>${escapar(r.explicacion)}</p>
    <h4>Cada opción</h4><ul class="explica-opciones">${r.opciones.map((o, j) =>
      `<li><b>${escapar(o)}</b> · ${j === r.correcta ? 'correcta' : 'incorrecta'}${j === elegida ? ' · tu elección' : ''}<br>${escapar(r.porque[j])}</li>`).join('')}</ul>
    <h4>Error común</h4><p>${escapar(r.error)}</p>
    <h4>En una empresa</h4><p>${escapar(r.caso)}</p>
    <h4>Ejemplo</h4><pre class="codigo-prueba"><code>${escapar(r.ejemplo)}</code></pre>`;

  function ronda(panel, lista, libre = true) {
    let aciertos = 0;
    const repasar = [];
    // `reintento`: ya vio la solución, así que no cambia el resultado ni el progreso.
    function mostrar(i, reintento = false) {
      const r = lista[i];
      if (!r) {
        panel.innerHTML = `<h2 tabindex="-1">Resultado · ${aciertos} de ${lista.length}</h2>
          <p>${repasar.length ? 'Repasa ' + [...new Set(repasar.map(x => escapar(x.tema)))].join(', ') : '¡Pleno! Ahora explica cada solución en voz alta.'}</p>
          <div class="actions">
            ${repasar.length ? '<button class="btn primary fallos">Practicar errores</button>' : ''}
            <button class="btn repetir">Repetir simulacro</button>
            <button class="btn elegir">Elegir temas</button>
          </div>`;
        if (repasar.length) panel.querySelector('.fallos').onclick = () => ronda(panel, repasar, libre);
        panel.querySelector('.repetir').onclick = () => ronda(panel, lista, libre);
        panel.querySelector('.elegir').onclick = () => pruebas(panel);
        panel.querySelector('h2').focus();
        return;
      }
      const pistas = [r.pista, r.pista2];
      panel.innerHTML = `<h2>Pruebas técnicas</h2>
        <progress aria-label="Preguntas completadas" value="${i}" max="${lista.length}"></progress>
        ${i+1} de ${lista.length} · ${escapar(r.tema)} · ${r.nivel}
        <h3 tabindex="-1">${escapar(r.titulo)}</h3><p>${escapar(r.pregunta)}</p>
        ${r.codigo ? `<pre class="codigo-prueba"><code>${escapar(r.codigo)}</code></pre>` : ''}
        <div class="pistas-opcion" aria-live="polite"></div>
        <button class="btn pista">Pedir pista (${pistas.length})</button>
        <form class="libre" ${libre ? '' : 'hidden'}><label for="libre-respuesta">Contesta con tus palabras antes de ver las opciones</label>
          <textarea id="libre-respuesta" rows="3" maxlength="2000" placeholder="Creo que… porque…"></textarea>
          <div class="actions"><button class="btn primary">Ver las opciones</button></div></form>
        <div class="respuestas" ${libre ? 'hidden' : ''}>${r.opciones.map(o => `<button class="btn">${escapar(o)}</button>`).join('')}</div>
        <p role="status"></p><div class="explicacion"></div>
        <div class="actions"><button class="btn primary siguiente" hidden>${i+1 === lista.length ? 'Ver resultado' : 'Siguiente pregunta'}</button>
        <button class="btn otra" hidden>Volver a intentarla</button>
        <button class="btn elegir">Cambiar simulacro</button></div>`;
      panel.querySelector('h3').focus();
      panel.querySelector('.elegir').onclick = () => pruebas(panel);
      const opciones = panel.querySelectorAll('.respuestas button');
      const siguiente = panel.querySelector('.siguiente');
      const otra = panel.querySelector('.otra');
      const formLibre = panel.querySelector('.libre');
      const pedir = panel.querySelector('.pista');
      let dadas = 0;
      pedir.onclick = () => {
        panel.querySelector('.pistas-opcion').insertAdjacentHTML('beforeend', `<p><b>Pista ${dadas + 1}.</b> ${escapar(pistas[dadas++])}</p>`);
        pedir.textContent = `Pedir pista (${pistas.length - dadas})`;
        pedir.hidden = dadas === pistas.length;
      };
      formLibre.onsubmit = e => {
        e.preventDefault();
        formLibre.querySelector('textarea').readOnly = true;
        formLibre.querySelector('.actions').hidden = true;
        panel.querySelector('.respuestas').hidden = false;
        opciones[0].focus();
      };
      opciones.forEach((b,j) => b.onclick = () => {
        const bien = evaluar(r,j);
        if (!reintento) {
          if (bien) aciertos++; else repasar.push(r);
          guardarRespuesta(r.titulo, j);
        }
        if (!bien) b.classList.add('incorrecta');
        panel.querySelector('progress').value = i+1;
        opciones.forEach(o => o.disabled = true);
        opciones[r.correcta].classList.add('correcta');
        panel.querySelector('[role=status]').textContent = bien ? '¡Correcto!' : 'La respuesta correcta es «'+r.opciones[r.correcta]+'».';
        panel.querySelector('.explicacion').innerHTML = explicacion(r, j, formLibre.querySelector('textarea').value.trim());
        pedir.hidden = true;
        siguiente.hidden = false;
        otra.hidden = false;
        siguiente.focus({ preventScroll: true });
      });
      siguiente.onclick = () => mostrar(i+1);
      otra.onclick = () => mostrar(i, true);
    }
    mostrar(0);
  }

  function nube(panel) {
    panel.innerHTML = `<h2>Publica tu primera aplicación</h2>
      <p>Ejemplo con un portafolio estático en Vite. Forja necesita su servidor local para corregir retos. Estas instrucciones son para tu propio proyecto frontend.</p>
      <ol class="pipeline"><li>Repositorio</li><li>Compilación</li><li>Carpeta dist</li><li>Web HTTPS</li></ol>
      <p>Ejecuta <code>npm ci</code> con tu archivo de bloqueo, luego <code>npm run build</code>. Comprueba que existe <code>dist/index.html</code>. Guarda el código en un repositorio Git sin claves ni archivos .env. Las variables VITE_ son públicas.</p>
      <h3>Cloudflare Pages · USD 0 para estáticos dentro del plan Free</h3>
      <ol><li>En Workers &amp; Pages, elige Create application, Pages e importa el repositorio.</li>
      <li>Selecciona la rama de producción, usa <code>npm run build</code> y salida <code>dist</code>.</li>
      <li>Pulsa Save and Deploy y prueba la URL pages.dev. Los recursos estáticos tienen solicitudes gratuitas ilimitadas. Pages Functions comparte cuotas con Workers.</li></ol>
      ${link('https://developers.cloudflare.com/pages/get-started/git-integration/','Guía de Pages')} · ${link('https://developers.cloudflare.com/pages/functions/pricing/','Tarifas')}
      <h3>Vercel · Hobby USD 0 para uso personal no comercial</h3>
      <ol><li>En New Project, importa tu repositorio y selecciona la carpeta que contiene package.json.</li>
      <li>Confirma el preset Vite y la salida dist. Pulsa Deploy y revisa la URL vercel.app.</li>
      <li>Para trabajo comercial considera Pro desde USD 20 al mes más consumo adicional. Revisa Usage antes de compartir el enlace.</li></ol>
      ${link('https://vercel.com/docs/getting-started-with-vercel/import','Guía de Vercel')} · ${link('https://vercel.com/pricing','Planes')}
      <h3>AWS Amplify Hosting · pago por consumo</h3>
      <ol><li>En Amplify crea una aplicación, conecta el proveedor Git y selecciona repositorio y rama.</li>
      <li>Revisa la configuración de compilación. Usa npm ci, npm run build y dist como directorio de artefactos.</li>
      <li>Guarda y despliega. Abre el dominio generado y verifica el registro de compilación. Configura alertas en AWS Budgets. Una alerta por sí sola no detiene el gasto.</li></ol>
      ${link('https://docs.aws.amazon.com/amplify/latest/userguide/getting-started.html','Guía de Amplify')} · ${link('https://aws.amazon.com/amplify/amplifyhosting/','Tarifas')}
      <fieldset><legend>Estimación mensual de Amplify</legend>
        <label>Minutos de compilación estándar<input type="number" min="0" value="100" step="any"></label>
        <label>GB servidos<input type="number" min="0" value="20" step="any"></label>
        <output></output>
        <small>USD 0,01/min + USD 0,15/GB. Estimación parcial sin descuentos ni capa gratuita. Faltan almacenamiento, cómputo del servidor, dominio e impuestos. Tarifas consultadas en diciembre de 2026.</small>
      </fieldset>
      <h3>Comprueba el despliegue</h3><p>Abre la web en incógnito y recarga una ruta interna. Si da 404 en una aplicación de página única, revisa la reescritura hacia index.html. Si falta CSS, comprueba la ruta base y el directorio publicado.</p>`;
    function actualizar() {
      const total = estimar(...Array.from(panel.querySelectorAll('input'), input => input.valueAsNumber));
      panel.querySelector('output').textContent = total === null ? 'Ingresa dos números no negativos.' :
        'Subtotal mensual · USD ' + total.toLocaleString('es-CO', {minimumFractionDigits:2, maximumFractionDigits:2});
    }
    panel.querySelector('fieldset').oninput = actualizar;
    actualizar();
  }

  window.mostrarTrabajo = (main, ruta) => {
    const secciones = [['entrevistas','Entrevistas',ForjaEntrevista.entrevista],['lenguajes','Lenguajes',cursos],['pruebas','Pruebas técnicas',pruebas],['progreso','Mi progreso',ForjaEntrevista.progreso],['nube','Publicación y costos',nube]];
    if (ruta && !secciones.some(s => s[0] === ruta)) return window.paginaError(main);
    const activa = secciones.find(s => s[0] === ruta) || secciones[0];
    main.innerHTML = `<section class="trabajo"><h1>Trabajo</h1>
      <nav aria-label="Preparación laboral">${secciones.map(s =>
        `<a href="#/trabajo/${s[0]}" ${s === activa ? 'aria-current="page"' : ''}>${s[1]}</a>`).join('')}</nav>
      <div class="panel"></div></section>`;
    activa[2](main.querySelector('.panel'));
  };
})();
