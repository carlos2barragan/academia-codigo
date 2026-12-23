(() => {
  function conectar(raiz) {
    let pedidos = 0;
    const salida = raiz.querySelector('output');
    raiz.querySelector('#sumar').onclick = () => {
      pedidos += 1;
      salida.textContent = pedidos;
    };
    raiz.querySelector('#limpiar').onclick = () => {
      pedidos = 0;
      salida.textContent = pedidos;
    };
  }

  const cuerpo = `<h3>Pedidos de café</h3>
<output>0</output>
<button id="sumar">Sumar pedido</button>
<button id="limpiar">Reiniciar</button>`;
  const estilo = 'output { display: block; font-size: 3rem; }';
  const programa = `<!doctype html>
<html lang="es">
<meta charset="utf-8">
<title>Mi cafetería</title>
<style>${estilo}</style>
<body>
${cuerpo}
<script>
${conectar.toString()}
conectar(document);
</script>
</body>
</html>`;

  if (typeof module !== 'undefined') {
    module.exports = { programa };
    return;
  }

  const pasos = [
    ['Define el problema', 'En la cafetería se pierde la cuenta de los pedidos. Queremos empezar en cero, sumar uno por pedido y volver a cero al cerrar. Prueba los dos botones de la maqueta.'],
    ['Dibuja la pantalla', 'HTML da estructura a la página. Un título explica qué contamos, output muestra el número y cada button representa una acción. CSS cambia el aspecto, por ejemplo el tamaño del número.', cuerpo + '\n<style>' + estilo + '</style>'],
    ['Programa la regla', 'JavaScript hace que la pantalla responda. La variable pedidos recuerda la cantidad. Cuando pulsas un botón, onclick ejecuta la regla y textContent actualiza el número.', conectar.toString()],
    ['Comprueba el resultado', 'Pulsa Reiniciar, luego Sumar pedido dos veces. Debes ver 2. Reinicia otra vez y comprueba que vuelve a 0. Si recargas, se pierde la cuenta porque este programa solo usa la memoria de la página.'],
    ['Crea tu propio archivo', 'Copia el código completo en un editor de texto. Guarda el archivo como index.html y ábrelo en tu navegador. Cambia el título, guarda y recarga. Para compartirlo por Internet, consulta la guía de publicación.', programa]
  ];

  window.mostrarFundamentosWeb = raiz => {
    raiz.innerHTML = `<h2>¿Qué diferencia hay entre software y desarrollo web?</h2>
      <p>El <strong>software</strong> es el conjunto de programas e instrucciones que hace funcionar una tarea en un dispositivo. Un juego de consola, el sistema operativo del móvil y esta academia son software.</p>
      <p><strong>Desarrollar software</strong> es diseñar, programar, probar y mantener esos programas. El <strong>desarrollo web</strong> es una rama de ese trabajo. Usas tecnologías de la web para crear sitios y aplicaciones como Forja.</p>
      <div class="fw-mapa">
        <strong>Desarrollo de software</strong>
        <div><span>Escritorio · editor de fotos</span><span>Móvil · alarma nativa</span><b>Web · Forja en el navegador</b></div>
      </div>
      <details><summary>¿Qué hacen el frontend y el backend?</summary>
        <p>El frontend es la parte que ves y usas en el navegador. El backend es el programa que atiende peticiones en un servidor. En Forja pulsas un botón en el frontend y el backend guarda tu avance. El contador de abajo funciona solo en el navegador.</p>
      </details>
      <h3>Tu primer programa web</h3>
      <div class="fw-taller">
        <div class="fw-ejemplo">${cuerpo}</div>
        <div class="fw-guia">
          <div aria-live="polite" aria-atomic="true"><small></small><h4></h4><p></p></div>
          <div class="fw-mandos"><button class="btn">Anterior</button><button class="btn primary">Siguiente paso</button></div>
        </div>
      </div>
      <pre tabindex="0"><code></code></pre>
      <a href="#/trabajo/nube">Cómo publicar tu aplicación</a>`;
    conectar(raiz);
    const [atras, avanzar] = raiz.querySelectorAll('.fw-mandos button');
    let indice = 0;
    function ver(i) {
      indice = i;
      const [titulo, texto, codigo] = pasos[i];
      raiz.querySelector('small').textContent = 'Paso ' + (i + 1) + ' de ' + pasos.length;
      raiz.querySelector('h4').textContent = titulo;
      raiz.querySelector('.fw-guia p').textContent = texto;
      raiz.querySelector('pre').hidden = !codigo;
      raiz.querySelector('code').textContent = codigo || '';
      raiz.querySelector('a').hidden = i !== pasos.length - 1;
      atras.disabled = i === 0;
      avanzar.textContent = i === pasos.length - 1 ? 'Volver al inicio' : 'Siguiente paso';
    }
    atras.onclick = () => ver(indice - 1);
    avanzar.onclick = () => ver((indice + 1) % pasos.length);
    ver(0);
  };
})();
