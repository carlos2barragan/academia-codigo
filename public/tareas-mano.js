(() => {
  'use strict';

  // Keep the answer key out of the printable worksheet.
  const tareas = {
    'en-saludo': [
      "Dibuja dos carnés ficticios con nombre, ciudad de origen y residencia. Escribe seis turnos de presentación entre sus dueños.",
      "Usa “I’m from…” para el origen y “I live in…” para la residencia. Ambos deben preguntar y responder.",
    ],
    'en-cafe': [
      "Dibuja un menú con tres bebidas y precios. Escribe un pedido de dos bebidas, la pregunta sobre el tamaño y el total en palabras.",
      "Comprueba la suma. Incluye “Could I have…?” y una respuesta como “A small one, please.”",
    ],
    'en-hora': [
      "Traza dos agendas de lunes a miércoles. Tacha horarios incompatibles y escribe cuatro mensajes para confirmar una cita.",
      "La hora debe quedar libre en ambas agendas. Usa “on Tuesday” y “at half past six”.",
    ],
    'en-calle': [
      "Dibuja cuatro cuadras, una estación y una biblioteca. Escribe las indicaciones para llegar de una a otra y recorre la ruta con el lápiz.",
      "Comprueba cada giro según el sentido de marcha. Incluye “turn left”, “go straight” y un punto de referencia.",
    ],
    'en-deletreo': [
      "Inventa un apellido de seis letras. Escribe una llamada en la que alguien lo entiende mal, pide repetir y confirma letra por letra.",
      "Prueba “Could you spell that, please?” y comprueba que la última versión coincida con el apellido original.",
    ],
    'en-rutina': [
      "Divide la hoja entre un lunes habitual y hoy. Escribe cuatro parejas de frases que contrasten ambas columnas.",
      "Distingue hábitos y acciones en curso. Ejemplo: “I usually walk, but today I’m taking the bus.”",
    ],
    'en-fin-semana': [
      "Dibuja tres viñetas sobre un sábado. Escribe debajo seis frases en pasado y dos preguntas que podría hacer un amigo.",
      "Incluye dos verbos irregulares. Después de “Did you…?” usa la forma base, como en “Did you go?”",
    ],
    'en-ropa': [
      "Dibuja un recibo de una chaqueta talla M. Redacta seis intervenciones para cambiarla por otra talla cuando ya no queda el mismo color.",
      "Explica el problema y negocia otra opción. Distingue “too small” de “a smaller size”.",
    ],
    'en-invitacion': [
      "Escribe una invitación a cenar el viernes y dos respuestas distintas. Rechaza una con tacto y acepta la otra proponiendo hora.",
      "Agradece en ambas. Prueba “I’d love to, but…” y deja claro si vas o no.",
    ],
    'en-hotel': [
      "Dibuja un plano de una habitación. Señala dos averías y escribe un mensaje a recepción para pedir una solución antes de las ocho.",
      "Identifica la habitación, ambos problemas y la hora límite. “Could someone come by eight?” expresa el plazo.",
    ],
    'en-experiencia': [
      "Traza una línea del tiempo con dos trabajos terminados y uno actual. Escribe seis frases para una entrevista.",
      "Usa pasado simple con fechas cerradas y “I’ve worked here since…” para el empleo actual.",
    ],
    'en-paquete': [
      "Inventa una guía de envío, dos fechas y un artículo. Redacta una reclamación de 70 palabras por una entrega marcada como recibida.",
      "Contrasta el registro con lo ocurrido, pide que investiguen y evita acusaciones sin pruebas.",
    ],
    'en-consejo': [
      "Haz una tabla de ventajas y riesgos de estudiar de noche o de mañana. Redacta un consejo de 60 palabras para quien trabaja por la tarde.",
      "Justifica dos recomendaciones con “because” y una condición con “If I were you…”.",
    ],
    'en-averia': [
      "Marca tres momentos de un corte de internet. Escribe un informe de cinco frases sobre qué estabas haciendo, qué ocurrió y cómo terminó.",
      "“I was uploading a file when the connection dropped” combina la acción en curso y la interrupción.",
    ],
    'en-acuerdo': [
      "Dibuja una tabla semanal de tareas domésticas para tres personas. Escribe ocho intervenciones para resolver un conflicto de horarios.",
      "Incluye una objeción, una alternativa y la confirmación de quién hará cada tarea.",
    ],
    'en-plazo': [
      "Redacta un correo de 90 palabras para negociar una entrega del lunes al jueves. Añade una tabla con dos entregas parciales.",
      "Distingue lo confirmado de lo propuesto. “Would Thursday work for you?” invita a negociar.",
    ],
    'en-reunion': [
      "Resume una propuesta de eliminar reuniones. Escribe dos desacuerdos razonados y una versión final que incorpore una concesión.",
      "Reconoce el objetivo antes de objetar. Prueba “I see your point. My concern is…”.",
    ],
    'en-entrevista': [
      "Divide una hoja en situación, tarea, acción y resultado. Cuenta en 100 palabras cómo bajaste una espera de 15 a 9 minutos en un caso ficticio.",
      "La reducción es del 40 %. Explica tu contribución concreta y evita presentar los datos ficticios como experiencia real.",
    ],
    'en-incidente': [
      "Ordena el despliegue de las 9, la alerta de las 9:10 y la recuperación de las 9:30. Redacta dos hipótesis sin afirmar la causa.",
      "Usa “had already…” para el hecho anterior a la alerta y “might have…” para lo que no está confirmado.",
    ],
    'en-limites': [
      "Escribe dos respuestas a una petición de trabajar el domingo. Dirige una a un compañero y otra a un cliente. Ofrece una alternativa.",
      "Mantén el límite en ambas versiones. Cambia el registro y especifica cuándo sí puedes ayudar.",
    ],
    'en-subtexto': [
      "Analiza “That’s certainly ambitious given our staffing”. Escribe dos interpretaciones, una pregunta neutral y una réplica para cada interpretación.",
      "Puede indicar admiración o una reserva de capacidad. “Which part would you revisit?” ayuda a aclararlo.",
    ],
    'en-evidencia': [
      "En un piloto, 7 de 10 voluntarios prefieren una interfaz. Redacta un informe de 120 palabras que distinga hallazgo, limitaciones y siguiente estudio.",
      "Evita generalizar a todos los usuarios. Nombra la autoselección, el tamaño muestral y una forma de contrastar el resultado.",
    ],
    'en-registro': [
      "Pide acceso a un informe en un chat de equipo y en una carta institucional. Subraya cinco cambios y explica su efecto en español.",
      "Compara saludo, modalidad, contexto, plazo y cierre. La petición y la fecha deben coincidir.",
    ],
    'en-mediacion': [
      "Ventas pide lanzar mañana y soporte quiere otra semana. Escribe ocho turnos de mediación y un acta de 80 palabras.",
      "Reformula el interés de cada parte y concreta una condición verificable, un responsable y una fecha de revisión.",
    ],
    'en-replica': [
      "Defiende en 150 palabras una prueba piloto más larga. Incluye una objeción económica, una concesión y una condición con “Only if”.",
      "Comprueba la inversión en la oración principal. “Only if we test weekends can we assess peak demand.” Explica qué evidencia te haría cambiar de opinión.",
    ],
    'tasa': [
      "Una API recibe 360 solicitudes en 3 minutos y 450 en 5 minutos. Haz una tabla con total, tiempo y solicitudes por segundo. Compara los intervalos.",
      "360/180 = 2 solicitudes/s. 450/300 = 1,5 solicitudes/s. El primer intervalo tiene mayor tasa.",
    ],
    'capacidad': [
      "Cada tarea ocupa 7 MB. De 256 MB debes reservar 40 MB. Dibuja la memoria y calcula cuántas tareas completas caben y cuánto sobra.",
      "Quedan 216 MB. Caben 30 tareas y sobran 6 MB. Una más exigiría 217 MB.",
    ],
    'crecimiento': [
      "Un archivo de 800 MB crece un 25 % y después se reduce un 20 %. Dibuja barras para los tres tamaños y calcula el cambio neto.",
      "800 × 1,25 = 1000. Luego 1000 × 0,8 = 800 MB. El cambio neto es 0 %.",
    ],
    'divisiones': [
      "Dibuja las divisiones sucesivas de 96 elementos en mitades iguales hasta que queden 3. Escribe la ecuación que cuenta las divisiones.",
      "96 → 48 → 24 → 12 → 6 → 3. Se cumplen 96/2⁵ = 3 y log₂(96/3) = 5.",
    ],
    'limite': [
      "Para f(x) = (x² − 9)/(x − 3), calcula una tabla en 2,9 y 3,1. Factoriza, dibuja la recta con su hueco y estima el límite en 3.",
      "Para x distinto de 3 queda x + 3. La tabla da 5,9 y 6,1. El límite es 6 y hay un hueco en (3, 6).",
    ],
    'derivada': [
      "Una animación sigue x(t) = 2t² + 3t, en píxeles y segundos. Dibuja la curva entre 0 y 3 y su tangente en t = 2.",
      "x(2) = 14. La velocidad es 4t + 3 y vale 11 px/s. La tangente es x = 14 + 11(t − 2).",
    ],
    'cadena': [
      "Dibuja la cadena de operaciones de y = (3x + 1)². Deriva por capas y después desarrolla el cuadrado para verificar la pendiente en x = 1.",
      "La regla de la cadena da 2(3x + 1) × 3 = 18x + 6. En x = 1 la pendiente vale 24.",
    ],
    'minimo': [
      "El coste de un lote es C(n) = n + 36/n para n entero positivo. Calcula C para 4, 5, 6, 7 y 8. Justifica el mínimo con la derivada.",
      "C′ = 1 − 36/n² cambia de negativa a positiva en 6. El coste mínimo es 12. En 5 vale 12,2 y en 7 aproximadamente 12,14.",
    ],
    'integral': [
      "La tasa de entrada es 2t + 4 MB/s durante 3 segundos desde t = 0. Grafícala y calcula el total por áreas y por integración.",
      "Rectángulo de 12 MB y triángulo de 9 MB. La primitiva t² + 4t también da 21 MB entre 0 y 3.",
    ],
    'promedio': [
      "Un enlace entrega 2 MB/s durante 3 s y 8 MB/s durante 1 s. Dibuja el escalón y calcula el promedio temporal. Explica por qué no es 5.",
      "Se transfieren 6 + 8 = 14 MB en 4 s. El promedio es 3,5 MB/s porque las duraciones son distintas.",
    ],
    'trapecios': [
      "Un monitor marca 2, 6 y 4 MB/s en los segundos 0, 2 y 5. Dibuja los dos trapecios y estima el volumen transferido.",
      "El primero aporta (2 + 6) × 2/2 = 8 MB y el segundo (6 + 4) × 3/2 = 15 MB. Total estimado de 23 MB.",
    ],
    'gradiente': [
      "Para L(w) = (w − 5)², empieza en w = 1 y usa paso 0,25. Haz dos actualizaciones por descenso de gradiente y tabula w, derivada y pérdida.",
      "L′ = 2(w − 5). Los pesos son 1, 3 y 4. Las derivadas son −8, −4 y −2. Las pérdidas son 16, 4 y 1.",
    ],
    'norma': [
      "Dibuja el desplazamiento de (1, 2) a (7, 10). Calcula un vector de velocidad de 5 unidades/s hacia la meta y el tiempo de llegada.",
      "El desplazamiento es (6, 8), de longitud 10. La velocidad es (3, 4) y tarda 2 s.",
    ],
    'producto': [
      "Un personaje mira hacia (1, 0). Dibuja desde el origen los objetivos (2, 1), (0, 3) y (−1, 2). Clasifícalos por el signo del producto punto.",
      "Los productos son 2, 0 y −1. Están delante, justo de lado y detrás, respectivamente.",
    ],
    'matriz': [
      "Dibuja el triángulo de vértices (0, 0), (2, 0), (0, 1). Multiplica cada columna por la matriz de filas (0, −1) y (1, 0). Dibuja la imagen.",
      "La regla es (x, y) → (−y, x). Quedan (0, 0), (0, 2), (−1, 0). Es un giro antihorario de 90°.",
    ],
    'sistema': [
      "Dos lecturas y una escritura tardan 11 ms. Una lectura y dos escrituras tardan 13 ms. Plantea el sistema, elimina una variable y comprueba ambos totales.",
      "2L + E = 11 y L + 2E = 13. Al eliminar E resulta 3L = 9. Una lectura tarda 3 ms y una escritura 5 ms.",
    ],
    'probabilidad': [
      "Una petición falla con probabilidad 0,2. Dibuja un árbol con un único reintento independiente cuando hay fallo. Calcula el éxito total.",
      "Éxito inicial 0,8. Éxito tras fallo 0,2 × 0,8 = 0,16. Total 0,96. Fallan ambos intentos con probabilidad 0,04.",
    ],
    'condicionada': [
      "En 1000 operaciones hay 20 fallos. Una alerta detecta 18 y también se activa en 42 operaciones sanas. Dibuja una tabla de doble entrada y calcula la probabilidad de fallo dada una alerta.",
      "Con alerta hay 18 fallos y 42 sanas. Sin alerta hay 2 y 938. Entre las 60 alertas, 18/60 = 30 % corresponden a fallos.",
    ],
    'esperanza': [
      "Una caché responde en 4 ms en el 75 % de los casos. El resto tarda 44 ms en total. Dibuja las ramas y calcula el tiempo esperado para una consulta.",
      "0,75 × 4 + 0,25 × 44 = 14 ms. Los 44 ms ya incluyen la consulta inicial.",
    ],
    'dispersion': [
      "Compara las latencias A = (8, 10, 12) y B = (4, 10, 16) en ms. Calcula medias y varianzas poblacionales con una tabla de desviaciones.",
      "Ambas medias son 10. Divide entre 3. Las varianzas son 8/3 y 24 ms². B tiene mayor dispersión.",
    ],
    'percentil': [
      "Ordena 7, 1, 5, 2, 90, 3, 4, 8, 6 y 9 ms. Halla p90 y p95 usando el rango superior entero de p × n con posiciones desde 1.",
      "Los rangos son 9 y 10. Los valores son 9 y 90 ms. En muestras pequeñas un solo dato puede separar mucho los percentiles.",
    ],
    'biseccion': [
      "Para f(x) = x² − 2, parte de [1, 2]. Haz tres bisecciones. Anota extremos, punto medio, signo y nuevo intervalo. Acota el error del centro final.",
      "Prueba 1,5, 1,25 y 1,375. Queda [1,375; 1,5]. Su centro es 1,4375 con error máximo 0,0625.",
    ],
    'interpolacion': [
      "Un objeto pasa por 10 px en el segundo 2 y 34 px en el segundo 8. Dibuja el segmento y estima su posición en el segundo 5 suponiendo velocidad constante.",
      "La pendiente es 24/6 = 4 px/s. Desde el segundo 2 pasan 3 s. La posición es 10 + 3 × 4 = 22 px.",
    ],
    'error': [
      "El valor de referencia es 40. Compara 39,8 y 40,6. Tabula errores absolutos y relativos, y decide qué aproximación cumple un error relativo máximo del 1 %.",
      "Los errores absolutos son 0,2 y 0,6. Dividir entre 40 da 0,5 % y 1,5 %. Solo cumple 39,8.",
    ],
    'pruebas-fronteras': [
      "Un cupón funciona desde las 08:00 inclusive hasta las 18:00 exclusive, con precisión de minutos. Traza una tabla con seis pruebas de frontera y su resultado esperado.",
      "07:59 falla. 08:00 y 08:01 pasan. 17:59 pasa. 18:00 y 18:01 fallan.",
    ],
    'pruebas-integracion': [
      "Dibuja las tablas Asientos y Reservas antes y después de reservar el puesto 7. Simula un fallo entre ambas escrituras y anota qué debería permanecer guardado.",
      "Si las dos escrituras son una transacción, el fallo revierte ambas. El puesto sigue libre y no aparece una reserva nueva.",
    ],
    'arquitectura-puertos': [
      "Dibuja un servicio de tarifas que envía recibos por correo o mensaje de texto. Señala el puerto, los dos adaptadores y la dirección de las dependencias.",
      "El servicio conoce la interfaz de envío. Cada adaptador la implementa. Cambiar de proveedor no exige tocar el cálculo.",
    ],
    'arquitectura-modulos': [
      "Distribuye buscar viaje, bloquear silla, cobrar, devolver dinero y emitir boleto entre módulos. Dibuja sus conexiones e indica quién controla el estado de la silla.",
      "Una separación posible es catálogo, reservas, pagos y emisión. Solo reservas cambia la disponibilidad. Pagos comunica el resultado.",
    ],
    'distribuidos-reintentos': [
      "Dibuja un diagrama de secuencia con cliente, servidor y base de datos. El primer cobro se confirma pero la respuesta se pierde. Añade un reintento sin duplicar el cobro.",
      "Ambos intentos usan la misma clave de operación. El servidor recupera el resultado confirmado y devuelve el mismo recibo.",
    ],
    'distribuidos-replicas': [
      "Traza dos líneas de tiempo. El servidor principal confirma a las 10:00:00 y la réplica recibe el dato cuatro segundos después. Dibuja qué lee un usuario a los dos y cinco segundos.",
      "A los dos segundos la réplica aún puede mostrar el estado anterior. A los cinco ya recibió el cambio. Para confirmar inmediatamente se puede leer del principal.",
    ],
    'nube-capacidad': [
      "Cada instancia atiende 80 peticiones/s. Se esperan 250 peticiones/s. Dibuja un reparto que soporte perder una instancia sin superar el límite de las restantes.",
      "Se necesitan cuatro activas para atender la carga y una extra para tolerar el fallo. Con cuatro quedan 62,5 peticiones/s por instancia en promedio.",
    ],
    'nube-costos': [
      "Un laboratorio usa tres máquinas a 0,40 unidades por hora cada una. Compara en una tabla 24 horas diarias y 8 horas diarias durante 20 días. Ignora otros cargos.",
      "Los costes son 576 y 192 unidades. La diferencia es 384. Comprueba que multiplicaste por tres máquinas en ambos casos.",
    ],
    'entrega-pipeline': [
      "Dibuja un flujo desde un cambio hasta su publicación. Incluye pruebas automáticas, construcción del paquete, verificación y una rama de fallo en cada etapa.",
      "Ninguna rama fallida debe publicar. Identifica el paquete probado y conserva el identificador de la última versión estable.",
    ],
    'entrega-gradual': [
      "De 2000 solicitudes, el 10 % recibe una versión nueva. Se observan 8 errores en ese grupo y 18 en el resto. Calcula ambas tasas y decide si ampliar cuando el límite es 2 %.",
      "La versión nueva falla en 8/200 = 4 %. La anterior en 18/1800 = 1 %. Hay que detener la ampliación.",
    ],
    'observabilidad-trazas': [
      "Una búsqueda empieza con 20 ms de validación, consulta en paralelo precios durante 80 ms y rutas durante 120 ms, y termina con 10 ms de respuesta. Dibuja las barras y calcula la duración.",
      "El tramo paralelo dura 120 ms. Total de 150 ms. Acelerar solo precios no reduce el tiempo mientras rutas siga tardando más.",
    ],
    'observabilidad-percentiles': [
      "Dibuja barras para nueve peticiones de 100 ms y una de 1100 ms. Calcula la media y el p95 por rango superior entero. ¿Qué dato muestra mejor la espera extrema?",
      "La media es 200 ms. El rango de p95 es 10 y su valor es 1100 ms. Señala el tamaño pequeño de la muestra.",
    ],
    'experiencia-teclado': [
      "Dibuja una pantalla con cuatro asientos, uno ocupado y un botón de confirmación. Numera el recorrido por teclado e indica cómo comunicarías la selección sin usar color.",
      "Incluye foco visible, nombre de cada silla, estado ocupado y selección textual. La confirmación debe poder activarse con teclado.",
    ],
    'experiencia-errores': [
      "Dibuja un formulario de compra antes y después de escribir una fecha imposible. Redacta el error y marca dónde continuará la persona al corregirlo.",
      "Nombra el campo, explica el formato con una fecha válida y conserva los datos correctos. Vincula el mensaje al campo de fecha.",
    ],
    'compiladores-tokens': [
      "Separa “total = precio * 12 + 5” en piezas. Haz una tabla con posición inicial desde cero, texto y categoría de cada pieza. Ignora los espacios como piezas.",
      "Las posiciones son 0, 6, 8, 15, 17, 20 y 22. Hay dos identificadores, una asignación, dos operadores aritméticos y dos enteros.",
    ],
    'compiladores-arbol': [
      "Dibuja los árboles de 2 + 3 × 4 y (2 + 3) × 4. Evalúa de las hojas a la raíz y rodea la primera operación en cada uno.",
      "En el primero la raíz es la suma y el resultado es 14. En el segundo la raíz es la multiplicación y el resultado es 20.",
    ],
    'datos-granularidad': [
      "Una compra A incluye tres boletos de 10 y una B uno de 20. Dibuja una tabla por compra y otra por boleto. Calcula ingreso, compras y pasajeros si cada boleto corresponde a una persona distinta.",
      "Ingresos de 50, dos compras y cuatro pasajeros. No sumes el total de A tres veces al unir las tablas.",
    ],
    'datos-eventos': [
      "Una venta ocurre el lunes a las 23:58 y llega el martes a las 00:05 en la misma zona horaria. Dibuja ambos relojes y corrige un informe diario por fecha de venta.",
      "El retraso es de siete minutos. Actualiza el lunes y evita volver a contar el mismo identificador si se reenvía.",
    ],
    'gestion-flujo': [
      "Dibuja un tablero con dos tareas en desarrollo y una en revisión. El límite conjunto de trabajo iniciado es tres. Simula la llegada de una cuarta tarea y dos movimientos permitidos.",
      "La nueva tarea espera. Terminar la revisión libera un espacio y permite iniciar la cuarta. Mover entre estados activos no libera capacidad.",
    ],
    'gestion-alcance': [
      "Descompón la compra de un boleto en tres entregas útiles. Dibuja el recorrido mínimo de la primera y escribe dos criterios de aceptación comprobables.",
      "Una primera entrega puede permitir buscar viajes y ver cupos. Incluye tanto una búsqueda con resultados como otra sin coincidencias.",
    ],
    'etica-minimizacion': [
      "Diseña en papel una encuesta anónima de satisfacción de un viaje. Compara cinco campos posibles y justifica cuáles eliminarías para reducir la identificación.",
      "Una escala y categorías de mejora pueden bastar. Evita nombre, documento y teléfono. Considera si combinar ruta y hora exacta identificaría a alguien.",
    ],
    'etica-sesgo': [
      "En escritorio terminan la compra 90 de 100 personas y en celular 5 de 10. Dibuja barras por grupo, calcula el resultado agregado y plantea una investigación.",
      "Las tasas son 90 % y 50 %. En conjunto son 95/110 ≈ 86,36 %. La diferencia merece estudio y la muestra móvil es pequeña.",
    ],
    'mantenimiento-refactor': [
      "Una tarifa de 100 recibe 10 % de descuento desde los 60 años. Escribe dos versiones en pseudocódigo, una con condición y otra con función de descuento. Traza tres edades límite.",
      "Para 59, 60 y 61 años deben resultar 100, 90 y 90 en ambas versiones. Conserva la inclusión del límite.",
    ],
    'mantenimiento-incidente': [
      "Una venta repetida dejó el inventario en −1. Dibuja dos compradores intentando adquirir la última silla. Escribe una prueba que habría detectado el problema.",
      "Ambos leen una unidad. La reserva debe comprobar y descontar de forma indivisible. Exige una sola confirmación, un rechazo y saldo final cero.",
    ],
  };

  function ficha(t, esc) {
    const ingles = Boolean(t.palabras);
    const consigna = tareas[t.id][0];
    return `<div class="hoja-mano">
      <p class="solo-papel">Forja · ${esc(t.grupo)} · ${esc(t.titulo)}</p>
      <p class="solo-papel">Nombre __________________________ Fecha ______________</p>
      <h3>Tarea para el cuaderno</h3>
      <p>${esc(consigna)}</p>
      <p>${ingles
        ? 'Escribe en inglés. Subraya dos expresiones que quieras recordar y tradúcelas al español al final.'
        : 'Muestra el procedimiento o dibujo y explica en una frase cómo comprobaste tu respuesta.'}</p>
      <div class="solo-papel espacio-tarea"></div>
      <p class="solo-papel">Revisión personal · ¿Qué cambiarías después de comprobar tu trabajo?</p>
    </div>`;
  }

  if (typeof module !== 'undefined') {
    module.exports = { tareas, ficha };
    return;
  }

  window.tareaMano = (t, esc) => `<section class="tarea-mano">
    ${ficha(t, esc)}
    <button type="button" class="btn" data-imprimir-tarea>Imprimir tarea sin solución</button>
    <details><summary>Revisar después de resolver</summary>
      <p>${esc(tareas[t.id][1])}</p>
    </details>
  </section>`;
})();
