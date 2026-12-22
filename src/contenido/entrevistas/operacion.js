// Más casos: rendimiento, sistemas distribuidos, nube y Docker, Git y CI/CD, producción y diseño de sistemas.
const { idea, error, rama, turno, J, I, S } = require('./formato');

module.exports = [
  // ── Rendimiento ──
  {
    id: 'informe-gigante', tema: 'rendimiento', titulo: 'El informe que tumba el servidor', modos: ['charla', 'depuracion'],
    contexto: 'La aplicación permite exportar las ventas a un archivo CSV.',
    turnos: [
      turno('memoria', J, 'Con clientes pequeños funciona. Un cliente con dos millones de ventas pulsa «Exportar» y el servidor se queda sin memoria. ¿Qué ocurre y cómo lo resolverías?', [
        idea('todo', J, 'logica', 'Ver que se carga todo en memoria a la vez', 'en memoria|carga(?:r|ndo)? tod|todas las (?:filas|ventas)|de golpe', 'todo (?:a la vez|junto|de una)|demasiados datos', 'La memoria crece con los datos: funciona con mil filas y falla con dos millones.', '¿Dónde están las dos millones de filas justo antes de escribir el archivo?'),
        idea('lotes', J, 'tecnico', 'Procesar por lotes o en flujo', 'stream|flujo|lotes?|batch|cursor|chunk|pagina', 'por partes|poco a poco|de mil en mil|trozos', 'Si lees, escribes y sueltas mil filas cada vez, la memoria no depende del total.', '¿Cómo escribirías el archivo sin tener nunca más de mil filas en memoria?'),
        idea('fondo', I, 'criterio', 'Sacarlo de la petición web', 'segundo plano|background|cola|worker|asincron|job\\b', 'avisar(?:le)? cuando (?:este|termine)|mandar(?:lo|selo)? (?:por|al) correo|mas tarde', 'Una petición de varios minutos se corta y ocupa recursos de los demás.', 'El archivo tarda seis minutos en crearse. ¿Debe esperar el navegador?'),
      ], {
        errores: [error('ram', '(?:mas|aumentar|subir|ampliar) (?:la )?(?:memoria|ram)', 'Ganas tiempo hasta el siguiente cliente grande. El consumo sigue creciendo con los datos.')],
        pistas: ['¿Qué tiene de distinto ese cliente?', '¿Hace falta tener la última fila para escribir la primera?', '¿Cuánto espera un navegador antes de rendirse?'],
        respuesta: 'Se cargan todas las ventas en memoria antes de escribir el archivo. Lo haría por lotes, con un cursor que lee mil filas, las escribe y las suelta. Y como puede tardar minutos, lo pasaría a segundo plano y avisaría al cliente cuando el archivo esté listo.',
        porque: 'Convierte un coste que crece con los datos en uno constante.',
        alternativas: [['Comprar más memoria', 'Aplaza el fallo y lo encarece.'], ['Prohibir exportaciones grandes', 'Castiga a los clientes que más pagan.']],
        ejemplo: '2.000.000 filas × 1 KB = 2 GB de golpe; en lotes de 1.000 es 1 MB cada vez.', analogia: 'Vaciar una piscina con cubos en vez de intentar levantarla.',
        decir: '«El consumo crece con el tamaño del cliente. Lo paso a flujo para que sea constante y lo saco de la petición.»',
      }),
      turno('lunes', J, 'Ahora, cada lunes a las 9:00, cien gerentes piden el mismo informe y la base de datos se satura. ¿Qué harías?', [
        idea('reutilizar', J, 'tecnico', 'Calcularlo una vez y reutilizarlo', 'cache|precalcul|materializ|reutiliz|programad|cron', 'una (?:sola )?vez|guardar(?:lo)?|tenerlo (?:hecho|listo|preparado)|el mismo para todos|antes de las', 'Cien cálculos idénticos son noventa y nueve de más.', '¿En qué se diferencian los cien informes?'),
        idea('separar', I, 'tecnico', 'Llevar los informes a otra base o réplica', 'replica|almacen|warehouse|otra base|olap|lectura', 'aparte|en otro (?:sitio|servidor)|separar', 'Un informe pesado no debe competir con quien está comprando.', '¿Cómo evitarías que un informe afecte a las ventas de ese momento?'),
        idea('frescura', I, 'criterio', 'Preguntar qué antigüedad se acepta', 'frescura|antiguedad|actualizad|tiempo real|desactualiz|caduc', 'de (?:ayer|hace)|hasta que hora|como de (?:nuevo|reciente)', 'Si basta con datos hasta el domingo, el problema casi desaparece.', '¿Qué le preguntarías a los gerentes antes de programar nada?'),
      ], {
        pistas: ['¿Piden cosas distintas?', '¿Se puede hacer el trabajo antes de las 9:00?', '¿Necesitan las ventas de hace un minuto?'],
        respuesta: 'Como es el mismo informe, lo precalcularía a las 6:00 y lo serviría desde caché. Antes preguntaría qué antigüedad aceptan: si bastan los datos de ayer, es la opción más sencilla. Si necesitan consultas variadas, usaría una réplica de lectura para no competir con las ventas.',
        porque: 'Empieza por preguntar, y la respuesta puede ahorrar toda la infraestructura.',
        alternativas: [['Una base de datos más grande', 'Pagas toda la semana por diez minutos del lunes.'], ['Pedir que entren por turnos', 'Trasladas a las personas un problema del sistema.']],
        ejemplo: '6:00 se genera ventas-semana-14.csv. 9:00 cien descargas del mismo archivo.', analogia: 'La panadería hornea antes de abrir, no cuando entra cada cliente.',
        decir: '«Pregunto qué frescura necesitan. Si vale la de ayer, lo precalculo; si no, uso una réplica.»',
      }),
    ],
  },
  {
    id: 'portada-movil', tema: 'rendimiento', titulo: 'La portada que tarda doce segundos', modos: ['charla', 'depuracion'],
    contexto: 'En tu portátil la portada abre al instante. Muchos usuarios móviles se van antes de verla.',
    turnos: [
      turno('peso', J, 'En un móvil con conexión normal, la portada tarda doce segundos. ¿Qué mirarías y qué cambiarías primero?', [
        idea('medir', J, 'problemas', 'Medir en condiciones reales', 'lighthouse|pestana (?:de )?red|network|devtools|3g|4g|throttl|web vitals|lcp|simular', 'medir|probar(?:lo)? (?:con|en) un (?:movil|telefono)|conexion lenta|ver que (?:tarda|pesa)', 'Tu portátil con fibra no representa a tus usuarios.', '¿Cómo verías en tu equipo lo mismo que ve ese usuario?'),
        idea('imagenes', J, 'tecnico', 'Reducir el peso, sobre todo de imágenes', 'imagen|imagenes|comprim|webp|avif|peso|megas|mb\\b', 'fotos|mas pequen|pesa(?:n)? (?:mucho|menos)|tamano', 'Suelen ser lo más pesado. Una foto de 4 MB mostrada a 300 píxeles es puro desperdicio.', '¿Qué suele ocupar más bytes en una portada?'),
        idea('codigo', I, 'tecnico', 'Enviar menos JavaScript y dejar para luego lo que no se ve', 'javascript|js\\b|bundle|lazy|diferi|defer|scripts? de terceros|code.?split', 'cargar (?:despues|luego|mas tarde|solo lo)|lo que no se ve|primero lo (?:importante|visible)', 'El móvil no solo descarga el JavaScript, también debe ejecutarlo, y es más lento que tu portátil.', 'La descarga ya acabó, pero la página tarda 4 s más en responder. ¿Qué está haciendo el móvil?'),
        idea('cdn', S, 'tecnico', 'Acercar y guardar los archivos', 'cdn|cache|cloudfront|cloudflare|cache-control', 'mas cerca|guardar(?:los)? en el (?:movil|navegador)|no (?:volver a )?descargar', 'Reduce la distancia y evita repetir descargas en la segunda visita.', 'El usuario vuelve mañana. ¿Qué debería descargar otra vez?'),
      ], {
        errores: [error('servidor', '(?:mejorar|ampliar|cambiar) (?:el )?servidor', 'El servidor puede responder en 100 ms y la página tardar 12 s por lo que descarga y ejecuta el móvil.')],
        pistas: ['¿En qué se diferencian tu portátil y ese móvil?', 'Ordena los archivos por tamaño.', '¿Qué necesita el usuario en la primera pantalla?'],
        respuesta: 'Primero lo mediría con Lighthouse simulando un móvil y una red 4G. Luego miraría qué pesa más: comprimiría las imágenes y las serviría a su tamaño. Después reduciría el JavaScript inicial y cargaría en diferido lo que no se ve. Por último, usaría una CDN con caché.',
        porque: 'Mide como el usuario y ataca primero lo que más pesa.',
        alternativas: [['Una pantalla de carga más bonita', 'Sigue tardando doce segundos.'], ['Un servidor más potente', 'El tiempo se va en la red y en el móvil.']],
        ejemplo: 'Portada de 9 MB: 7,5 de imágenes. En WebP y a su tamaño, 0,6 MB.', analogia: 'Mandar una mudanza entera para entregar una carta.',
        decir: '«Reproduzco las condiciones del usuario, ordeno por peso y empiezo por las imágenes y el JavaScript.»',
      }),
      turno('promedio', I, 'Tras los cambios, el tiempo medio baja a dos segundos. Aun así, un grupo de usuarios sigue quejándose. ¿Cómo es posible y qué mirarías?', [
        idea('media', I, 'logica', 'Saber que la media esconde a los peores', 'percentil|p95|p99|media (?:esconde|oculta|engana)|distribucion|mediana', 'unos (?:pocos|van)|a algunos|la media no|promedio no', 'Nueve cargas de 1 s y una de 11 s dan una media de 2 s.', 'Nueve usuarios tardan 1 s y otro 11 s. ¿Cuál es la media y a quién describe?'),
        idea('segmentar', I, 'problemas', 'Comparar por grupos', 'segment|por (?:pais|region|dispositivo|navegador|operador)|agrup|filtrar por', 'que tienen en comun|se parecen|donde (?:viven|estan)|que (?:movil|telefono)', 'Lo que comparten los afectados señala la causa.', 'Sabes que son un 5 %. ¿Qué datos compararías para descubrir qué tienen en común?'),
        idea('reales', S, 'problemas', 'Medir a usuarios reales de forma continua', 'rum\\b|usuarios reales|monitor|continua|telemetria', 'todo el tiempo|cada visita|en produccion', 'Una prueba de laboratorio es una foto con un solo dispositivo.', 'Lighthouse dice que todo va bien. ¿Por qué puede no coincidir con las quejas?'),
      ], {
        errores: [error('ignorar', '(?:son pocos|no importa|ignorar|es normal|exager)', 'Un 5 % de cien mil usuarios son cinco mil personas.')],
        pistas: ['Inventa diez tiempos cuya media sea 2 s.', '¿Qué tienen en común quienes se quejan?', '¿De dónde sale tu medición: de tu equipo o del suyo?'],
        respuesta: 'La media esconde los extremos: miraría el percentil 95 para ver a los más lentos. Después segmentaría por país, dispositivo y navegador para encontrar qué tienen en común. Y mediría a usuarios reales de forma continua, porque el laboratorio solo prueba un dispositivo.',
        porque: 'Pasa de un número que tranquiliza a uno que muestra a quién le va mal.',
        alternativas: [['Celebrar la media', 'Las quejas continúan y no sabes por qué.'], ['Optimizar a ciegas otra vez', 'Puedes mejorar a quien ya iba bien.']],
        ejemplo: 'Media 2 s, p95 9 s. El 90 % de ese grupo usa móviles con 2 GB de memoria.', analogia: 'Un río con una profundidad media de un metro puede ahogarte.',
        decir: '«Miro percentiles, no medias, y segmento para encontrar qué comparten los afectados.»',
      }),
    ],
  },

  // ── Sistemas distribuidos ──
  {
    id: 'proveedor-caido', tema: 'distribuidos', titulo: 'Un proveedor lento detiene toda la web', modos: ['charla', 'arquitectura', 'depuracion'],
    contexto: 'La web pide recomendaciones a un servicio externo para mostrarlas en todas las páginas.',
    turnos: [
      turno('arrastre', J, 'El servicio de recomendaciones empieza a tardar 30 segundos y toda la web deja de responder, incluso el pago. ¿Por qué ocurre y cómo lo evitarías?', [
        idea('limite', J, 'tecnico', 'Poner un tiempo límite corto', 'timeout|tiempo (?:limite|maximo)|limite de tiempo', 'no (?:deberia |debe |tiene que |puede )?esperar (?:tanto|mas)|no (?:deberia |debe )?esperar tanto|cortar|dejar de esperar|esperar (?:solo|como mucho)', 'Sin límite, decides que un extraño controle tu tiempo de respuesta.', '¿Cuánto tiempo merece la pena esperar una recomendación?'),
        idea('sin-ella', J, 'criterio', 'Seguir funcionando sin esa parte', 'degrad|fallback|opcional|alternativa|valor por defecto|no es (?:esencial|critic|imprescindible)', 'sin (?:las )?recomendaciones|mostrar (?:otra cosa|los mas vendidos|la pagina)|que (?:lo demas|el resto) (?:siga|funcione)', 'Recomendar es opcional; pagar no. La página debe distinguirlos.', '¿Qué debería ver el cliente si las recomendaciones no llegan?'),
        idea('agota', I, 'logica', 'Explicar cómo se agotan los recursos', 'hilos|conexiones|pool|recursos|agota|acumul|cascada', 'todos (?:esperando|ocupados)|se (?:llena|quedan esperando)|cola', 'Cada petición retiene una conexión 30 s. Cuando se acaban, tampoco queda ninguna para el pago.', 'Tienes 100 conexiones y cada visita retiene una 30 s. ¿Cuántas visitas por segundo aguantas?'),
        idea('cortar', S, 'tecnico', 'Cortar las llamadas cuando falla de forma repetida', 'circuit.?breaker|cortacircuit|interruptor|disyuntor|bulkhead|mampar', 'dejar de (?:llamar|preguntar)|no (?:seguir )?llamar|un rato sin', 'Si han fallado las últimas cincuenta, la siguiente también fallará. Mejor no intentarlo y probar más tarde.', 'Las últimas cincuenta llamadas fallaron. ¿Tiene sentido hacer la siguiente?'),
      ], {
        errores: [error('reintento', 'reintentar(?:ia)? (?:hasta|muchas|varias|siempre|de inmediato)', 'Reintentar sin pausa multiplica la carga sobre un servicio que ya no puede.')],
        pistas: ['¿Qué hace tu servidor durante esos 30 segundos?', '¿Qué comparten el pago y las recomendaciones?', '¿Qué partes de la página podrían faltar sin problema?'],
        respuesta: 'Cada visita retiene una conexión mientras espera, se agotan y el pago tampoco encuentra ninguna. Pondría un timeout corto, de unos 300 ms, y degradaría: si no llegan, muestro los más vendidos. Además usaría un circuit breaker para dejar de llamar mientras siga fallando.',
        porque: 'Explica cómo un fallo pequeño se propaga y corta la propagación en varios puntos.',
        alternativas: [['Reintentar hasta que funcione', 'Aumenta la carga y las esperas.'], ['Añadir servidores', 'Se llenan igual, solo que un poco después.']],
        ejemplo: '100 conexiones ÷ 30 s = 3 visitas por segundo antes de colapsar. Con 0,3 s son 333.', analogia: 'Un camarero que espera en la mesa a que decidas el postre deja sin atender al resto.',
        decir: '«Un tercero opcional no puede tumbar el pago: timeout corto, alternativa y circuit breaker.»',
      }),
      turno('discrepa', I, 'Otro día, Pedidos dice «pagado» y Facturación dice «pendiente» para el mismo pedido. Se perdió un mensaje entre ambos. ¿Cómo lo arreglas y cómo evitas que se repita?', [
        idea('verdad', I, 'criterio', 'Decidir qué servicio tiene la verdad', 'fuente de (?:la )?verdad|source of truth|autoridad|manda|dueno', 'quien tiene (?:la )?razon|en cual (?:confiar|creer)|a cual', 'Sin esa decisión, cualquier corrección es una apuesta.', '¿Cómo sabes cuál de los dos tiene razón?'),
        idea('reconciliar', I, 'problemas', 'Comparar de forma periódica y corregir', 'reconcili|conciliac|periodic|comparar|job\\b|tarea programada', 'revisar cada (?:noche|dia|hora)|buscar (?:las )?diferencias|cotejar', 'Siempre se perderá algo. Un proceso que compara lo encuentra antes que el cliente.', '¿Cómo encontrarías los otros pedidos en la misma situación?'),
        idea('outbox', S, 'tecnico', 'Guardar el cambio y el mensaje juntos', 'outbox|misma transaccion|bandeja de salida|cdc\\b|transaccional', 'guardar(?:lo)? (?:junto|a la vez)|las dos cosas (?:a la vez|juntas)', 'Si el proceso cae entre guardar y publicar, el mensaje no existe. Guardándolo en la misma transacción siempre se puede enviar después.', 'El proceso guarda «pagado» y se apaga antes de publicar. ¿Quién recuerda que faltaba avisar?'),
      ], {
        errores: [error('mano', '(?:corregir|arreglar|cambiar)(?:lo)? a mano y (?:ya|listo)', 'Corrige un pedido. No encuentra los demás ni evita el siguiente.')],
        pistas: ['¿Quién recibió el dinero de verdad?', '¿Cuántos pedidos más estarán así?', '¿Qué pasa si el proceso cae entre guardar y avisar?'],
        respuesta: 'Primero decido cuál es la fuente de verdad: aquí, el registro del cobro. Con una tarea de reconciliación comparo ambos servicios y corrijo todas las diferencias. Para que no se repita, usaría el patrón outbox: guardo el cambio y el mensaje en la misma transacción y otro proceso lo publica con reintentos.',
        porque: 'Corrige lo que ya pasó, detecta lo que pasará y reduce la causa.',
        alternativas: [['Publicar primero y guardar después', 'Ahora puedes anunciar un pago que no se guardó.'], ['Una transacción entre los dos servicios', 'Los acopla y detiene ambos si uno cae.']],
        ejemplo: 'BEGIN; UPDATE pedidos…; INSERT INTO outbox…; COMMIT; → otro proceso lee outbox y publica.', analogia: 'Apuntas en tu agenda «llamar a Ana» en el mismo momento en que cierras el trato.',
        decir: '«Defino la fuente de verdad, reconcilio lo pasado y uso outbox para no perder mensajes.»',
      }),
    ],
  },

  // ── Cloud, AWS y Docker ──
  {
    id: 'una-maquina', tema: 'nube', titulo: 'Todo en una sola máquina', modos: ['charla', 'arquitectura'],
    contexto: 'Una empresa tiene la web, la base de datos y las fotos en una única máquina virtual de AWS.',
    turnos: [
      turno('punto-unico', J, 'Esa máquina se apagó anoche y la tienda estuvo seis horas caída. Con poco presupuesto, ¿qué cambiarías primero?', [
        idea('datos', J, 'criterio', 'Sacar los datos de la máquina', 'rds|gestionad|s3\\b|base de datos (?:aparte|fuera|separada)|almacenamiento', 'separar (?:la base|los datos|las fotos)|(?:datos|fotos) (?:fuera|en otro|aparte)|otro (?:sitio|lugar)', 'Si la máquina solo ejecuta código, la reemplazas en minutos. Si guarda datos, perderla es perderlo todo.', 'Si la máquina desaparece ahora mismo, ¿qué no podrías recuperar?'),
        idea('copias', J, 'problemas', 'Tener copias y probar que se restauran', 'copias?|backup|snapshot|respaldo', 'guardar (?:otra|una) (?:copia|vez)|recuperar', 'Es lo más barato y lo único que te salva de un borrado.', '¿Qué es lo mínimo que harías hoy, casi sin gastar?'),
        idea('dos', I, 'tecnico', 'Tener dos instancias tras un balanceador', 'balanceador|load balancer|alb\\b|dos (?:maquinas|instancias|servidores)|autoscal|zonas?', 'otra maquina|mas de una|si una (?:cae|falla)', 'Con dos en zonas distintas, la caída de una no se nota.', 'Los datos ya están fuera. ¿Cómo evitarías que la caída de la web dure horas?'),
        idea('coste', S, 'criterio', 'Relacionar el gasto con el coste de estar caído', 'coste|presupuesto|cuanto (?:cuesta|pierde|vale)|rto|rpo|merece', 'lo que se pierde|perder(?:ia|ian)? (?:en )?ventas|sale a cuenta', 'Seis horas sin vender tienen un precio. Es el argumento para decidir cuánto invertir.', '¿Cómo convencerías a dirección de pagar una segunda máquina?'),
      ], {
        errores: [error('grande', '(?:una )?maquina mas (?:grande|potente)', 'Una máquina mayor sigue siendo una sola: también se apaga.')],
        pistas: ['¿Qué no podrías volver a crear?', 'Ordena por lo que más protege con menos dinero.', '¿Cuánto cuesta una hora sin vender?'],
        respuesta: 'Primero protegería los datos: la base de datos a un servicio gestionado con copias automáticas y las fotos a S3. Así la máquina se puede reemplazar. Después pondría dos instancias pequeñas en zonas distintas tras un balanceador. Lo justificaría comparando el coste mensual con lo que se pierde en seis horas sin ventas.',
        porque: 'Ordena por daño evitado y ajusta el gasto a la realidad.',
        alternativas: [['Kubernetes en varias regiones', 'Resuelve problemas que esta empresa no tiene y exige un equipo que lo mantenga.'], ['Una máquina más grande', 'El punto único de fallo sigue ahí.']],
        ejemplo: 'Paso 1: copias hoy. Paso 2: base gestionada esta semana. Paso 3: dos instancias este mes.', analogia: 'Guardar las llaves, el dinero y el pasaporte en el mismo bolso.',
        decir: '«Primero protejo lo irrecuperable, después la disponibilidad, y ajusto el gasto a lo que cuesta una caída.»',
      }),
      turno('clave-publica', J, 'Un desarrollador subió por error una clave de acceso de AWS a un repositorio público hace veinte minutos. ¿Qué haces?', [
        idea('revocar', J, 'problemas', 'Revocar la clave de inmediato', 'revoc|desactiv|rotar|invalidar|inhabilit', 'cambi\\w* (?:la|esa|de) clave|anular|que (?:ya )?no (?:sirva|funcione)|cancelar', 'Hay programas que buscan claves en GitHub sin descanso. Tardan minutos, no días.', 'Borras el archivo del repositorio. ¿Sigue funcionando la clave?'),
        idea('revisar', J, 'problemas', 'Comprobar si alguien la usó', 'cloudtrail|registros|auditor|logs?\\b|factur|actividad', 'si alguien (?:la uso|entro)|que (?:hicieron|se hizo)|ver (?:si|el uso)|usado', 'Puede haber máquinas encendidas en otra región o datos copiados.', 'La clave ya no funciona. ¿Cómo sabes qué ocurrió en esos veinte minutos?'),
        idea('roles', I, 'tecnico', 'Sustituir claves fijas por roles temporales', 'rol\\b|roles|iam|temporal|oidc|secrets? manager|gestor de secretos', 'que caduque|no (?:tener|usar) claves|sin claves', 'Lo que no existe no se puede filtrar, y lo que caduca vale poco.', '¿Cómo daría permisos a su aplicación sin escribir ninguna clave?'),
        idea('minimo', S, 'criterio', 'Dar solo los permisos necesarios', 'minimo privilegio|minimos? permisos|permisos minimos|least privilege|limitar (?:los )?permisos', 'solo lo (?:que necesita|necesario|justo)', 'Si la clave solo podía leer una carpeta, el incidente es pequeño.', '¿De qué depende que esto sea un susto o una catástrofe?'),
      ], {
        errores: [error('borrar', '(?:borrar|eliminar|quitar)(?:ia)? el (?:archivo|commit|repositorio)(?: y ya)?', 'Borrarlo no la invalida: ya pudo copiarse y sigue en el historial.')],
        pistas: ['¿Borrar el mensaje deshace que lo hayan leído?', '¿Dónde quedan anotadas las acciones de una cuenta de AWS?', '¿Hacía falta que existiera esa clave?'],
        respuesta: 'Primero revocaría la clave, porque hay programas que las buscan en minutos. Después miraría los registros de CloudTrail y la facturación para ver si alguien la usó. Para que no se repita, cambiaría las claves fijas por roles IAM temporales con el mínimo privilegio, y añadiría un detector de secretos antes del commit.',
        porque: 'Corta el acceso, mide el daño y elimina la causa.',
        alternativas: [['Borrar el commit', 'La clave sigue siendo válida para quien la copió.'], ['Hacer privado el repositorio', 'Llegas tarde: veinte minutos bastan.']],
        ejemplo: 'aws iam update-access-key --access-key-id AKIA… --status Inactive', analogia: 'Publicas por error una foto de tu tarjeta: llamas al banco, no te limitas a borrar la foto.',
        decir: '«Una clave publicada está comprometida: la revoco, reviso su uso y paso a credenciales temporales.»',
      }),
    ],
  },
  {
    id: 'imagen-docker', tema: 'nube', titulo: 'Una imagen de 1,8 GB', modos: ['charla', 'depuracion'],
    contexto: 'Cada despliegue construye una imagen Docker de una API en Node.js.',
    turnos: [
      turno('peso', J, 'La imagen ocupa 1,8 GB y tarda doce minutos en construirse, aunque solo cambies una línea. ¿Qué revisarías en el Dockerfile?', [
        idea('orden', J, 'tecnico', 'Ordenar las instrucciones para aprovechar la caché', 'cache|capas?|orden|package\\.json|copiar (?:primero|antes)', 'primero lo que (?:no|menos) cambia|no (?:volver a |vuelva a )?instal|reutiliz', 'Si copias todo el código antes de instalar, cualquier línea cambiada repite la instalación.', '¿Por qué se reinstalan las dependencias si no han cambiado?'),
        idea('base', J, 'tecnico', 'Usar una imagen base ligera', 'alpine|slim|distroless|imagen base|base (?:mas )?(?:ligera|pequena)', 'algo mas (?:pequeno|ligero)|partir de una', 'La base completa trae compiladores y herramientas que la API no usa.', '¿Qué trae la imagen base que tu API no necesita?'),
        idea('etapas', I, 'tecnico', 'Construir en varias etapas', 'multi.?stage|varias etapas|dos etapas|etapa', 'solo (?:copiar )?(?:el resultado|lo compilado|lo necesario)|sin las herramientas', 'La etapa final recibe solo el resultado; las herramientas de compilar se quedan fuera.', 'Necesitas TypeScript para compilar. ¿Lo necesitas también para ejecutar?'),
        idea('raiz', S, 'criterio', 'No ejecutar como root ni incluir archivos sobrantes', 'root|usuario sin|dockerignore|superficie|vulnerab|escane', 'administrador|archivos que sobran|menos (?:cosas|programas)', 'Cuanto menos hay dentro y menos permisos tiene, menos aprovecha un atacante.', 'Además del tamaño, ¿qué riesgo tiene enviar de más a producción?'),
      ], {
        pistas: ['¿Qué línea se repite cuando solo cambias código?', 'Haz una lista de lo que hace falta para construir y otra para ejecutar.', '¿Qué hay en tu carpeta que no debería entrar?'],
        respuesta: 'Revisaría el orden: copiar package.json e instalar antes de copiar el código, para que la caché de capas funcione. Usaría una imagen base ligera, como alpine o slim, y una construcción multi-stage para dejar fuera las herramientas. Añadiría un .dockerignore y ejecutaría con un usuario que no sea root.',
        porque: 'Ataca las dos quejas, tiempo y tamaño, y de paso reduce riesgos.',
        alternativas: [['Una máquina de compilación más rápida', 'Sigues instalando lo mismo cada vez.'], ['Borrar archivos en una instrucción posterior', 'Las capas anteriores los conservan: la imagen no adelgaza.']],
        ejemplo: 'COPY package*.json ./\nRUN npm ci\nCOPY . .\n# cambiar código ya no repite npm ci', analogia: 'Hacer la maleta con la caja de herramientas con la que montaste el armario.',
        decir: '«Ordeno por frecuencia de cambio, separo construir de ejecutar y envío solo lo necesario.»',
      }),
      turno('eleccion', I, 'Quieren un proceso que redimensiona fotos: a veces llegan mil en un minuto y otras veces ninguna en toda la noche. ¿Lambda o contenedores siempre encendidos?', [
        idea('patron', I, 'logica', 'Decidir según el patrón de uso', 'picos?|intermitente|irregular|escala a cero|bajo demanda|patron|variable', 'a ratos|cuando (?:hay|lleguen)|solo (?:pagas|cuando)|parado', 'Con actividad irregular, pagar por uso evita mantener máquinas ociosas.', '¿Cuánto pagarías de madrugada en cada opción?'),
        idea('limites', I, 'criterio', 'Nombrar los límites de Lambda', 'arranque en frio|cold start|15 minutos|limite|duracion|memoria', 'tarda en arrancar|si (?:tarda|dura) mucho|fotos? muy grandes?', 'Tiene un máximo de 15 minutos por ejecución y un arranque más lento tras un rato parada.', '¿Qué fotos o tareas no encajarían en una función?'),
        idea('cola', I, 'tecnico', 'Poner una cola para absorber los picos', 'cola|sqs|evento|buffer|amortigu', 'ir (?:sacando|haciendo)|esperar (?:su )?turno|que esperen', 'Si llegan mil a la vez, la cola las guarda y se procesan al ritmo que aguantas.', 'Llegan mil fotos en un minuto y solo procesas cien. ¿Dónde esperan las demás?'),
        idea('cambiaria', S, 'criterio', 'Decir qué te haría cambiar de opinión', 'cambiaria|a partir de|si (?:el volumen|creciera|fuera constante|hubiera)|constante|depende', 'si (?:llegaran|hubiese) siempre|todo el dia', 'Con carga constante y alta, un contenedor suele salir más barato.', '¿Con qué volumen elegirías lo contrario?'),
      ], {
        errores: [error('siempre', '(?:siempre|todo) (?:es )?(?:mejor|con) (?:lambda|serverless|kubernetes|contenedores)', 'Ninguna opción gana siempre. Decide con la carga y los límites.')],
        pistas: ['Dibuja la carga de un día.', '¿Qué pasa si una foto tarda veinte minutos?', '¿Qué dato cambiaría tu respuesta?'],
        respuesta: 'Elegiría Lambda, porque la carga es irregular: escala con los picos y no cuesta nada cuando no hay fotos. Pondría una cola delante para absorber las mil de golpe. Tendría en cuenta el arranque en frío y el límite de 15 minutos. Cambiaría a contenedores si el volumen fuera constante todo el día.',
        porque: 'La decisión sale del patrón de carga, nombra límites y dice cuándo dejaría de valer.',
        alternativas: [['Contenedores encendidos', 'Funciona, pero pagas las noches vacías.'], ['Procesar al subir la foto', 'La persona espera, y mil a la vez saturan la web.']],
        ejemplo: 'S3 (foto nueva) → SQS → Lambda → S3 (miniatura).', analogia: 'Un taxi para dos viajes al mes; un coche propio si conduces cada día.',
        decir: '«Con carga irregular elijo pago por uso con una cola. Si fuera constante, volvería a hacer la cuenta.»',
      }),
    ],
  },

  // ── Git y CI/CD ──
  {
    id: 'rama-eterna', tema: 'git', titulo: 'La rama de tres semanas', modos: ['charla', 'depuracion'],
    contexto: 'Llevas tres semanas en una rama. Al integrarla aparecen conflictos en 40 archivos.',
    turnos: [
      turno('conflictos', J, '¿Cómo resolverías los conflictos sin romper el trabajo de los demás? ¿Qué harías distinto la próxima vez?', [
        idea('entender', J, 'logica', 'Entender ambos cambios antes de elegir', 'ambos|ambas|los dos (?:cambios|lados)|git (?:log|blame)|intencion|contexto', 'hablar con|preguntar(?:le)? a|por que (?:se )?cambi|que queria', 'Un conflicto son dos intenciones sobre la misma línea. Elegir «la mía» puede borrar un arreglo ajeno.', 'En un archivo, un compañero cambió la misma función que tú. ¿Qué necesitas saber para decidir?'),
        idea('probar', J, 'problemas', 'Ejecutar las pruebas tras resolver', 'pruebas|tests?\\b|ci\\b|compil', 'comprobar que (?:todo |sigue )?(?:funcion|va)|probar', 'Git une texto, no comprueba que el resultado funcione.', 'Git dice que ya no hay conflictos. ¿Significa que el programa funciona?'),
        idea('pequenas', J, 'criterio', 'Integrar a menudo y en partes pequeñas', 'a menudo|frecuente|cada dia|diari|pequen|trunk|rebase', 'mas seguido|no (?:esper|dej)\\w* tanto|por partes|poco a poco', 'Con cambios de un día, el conflicto es pequeño y recuerdas por qué escribiste cada línea.', '¿Por qué son 40 archivos y no dos?'),
        idea('flag', S, 'tecnico', 'Ocultar lo incompleto con un interruptor', 'feature flag|flag|interruptor|bandera|toggle', 'apagad|escondid|sin que (?:se vea|lo vean)', 'Permite integrar código a medias sin enseñarlo a los usuarios.', 'La función necesita tres semanas. ¿Cómo integrarías cada día sin publicarla a medias?'),
      ], {
        errores: [error('mia', '(?:quedarme|quedaria|aceptar|aceptaria|usar) (?:siempre |todo |con )?(?:lo mio|mi version|la mia|ours|mis cambios)', 'Aceptar siempre tu versión elimina en silencio el trabajo de otros.')],
        pistas: ['¿Quién escribió el otro lado y para qué?', '¿Qué comprueba Git y qué no?', '¿Cuándo empezó a ser grande el problema?'],
        respuesta: 'Revisaría archivo por archivo qué intención tienen ambos cambios, y hablaría con quien hizo el otro. Después ejecutaría todas las pruebas, porque Git une texto pero no comprueba el comportamiento. La próxima vez integraría cada día en partes pequeñas, con un feature flag para lo que no esté terminado.',
        porque: 'Resuelve con cuidado lo de hoy y elimina la causa: tres semanas sin integrar.',
        alternativas: [['Aceptar siempre mi versión', 'Borra arreglos de otras personas sin que nadie lo vea.'], ['Copiar mis archivos en una rama nueva', 'Es lo mismo, y además pierdes el historial.']],
        ejemplo: 'git fetch\ngit rebase origin/main   # cada mañana: uno o dos conflictos, no cuarenta', analogia: 'Fregar cada noche o esperar tres semanas.',
        decir: '«Resuelvo entendiendo las dos intenciones y pruebo. El problema de fondo es el tamaño: integraría a diario.»',
      }),
      turno('forzado', J, 'Un compañero ejecutó «git push --force» en la rama compartida y desaparecieron cinco commits tuyos. ¿Cómo los recuperas y cómo evitas que pase otra vez?', [
        idea('reflog', J, 'tecnico', 'Recuperarlos de una copia local', 'reflog|mi (?:copia|repositorio|rama) local|clon|sha|hash', 'todavia (?:los )?tengo|siguen (?:en|estando)|en mi (?:equipo|ordenador|maquina)|algun companero', 'Git no borra enseguida: los commits siguen en tu equipo y en el de quien los descargó.', 'El servidor ya no los muestra. ¿En qué otros sitios siguen existiendo?'),
        idea('proteger', J, 'criterio', 'Proteger la rama compartida', 'proteg|pull request|prohibir|bloquear|branch protection|reglas?', 'que no (?:se )?(?:pueda|deje)|no permitir|impedir', 'Una regla del servidor evita el accidente sin depender de la memoria de nadie.', '¿Qué podría haber rechazado ese push de forma automática?'),
        idea('lease', I, 'tecnico', 'Usar --force-with-lease en ramas propias', 'force.with.lease|lease|revert', 'comprobar (?:antes )?si (?:hay|alguien)|solo en (?:mi|su|ramas)', 'Rechaza el envío si en el servidor hay commits que no conoces.', 'A veces necesitas forzar tu propia rama. ¿Qué variante evita pisar a otros?'),
      ], {
        errores: [error('rehacer', '(?:volver a (?:hacer|escribir)|reescribir|rehacer) (?:los|el|todo)', 'Casi seguro que no hace falta: los commits siguen en tu copia local.')],
        pistas: ['¿Dónde estaban esos commits antes de subirlos?', 'Git guarda un diario de por dónde pasó tu rama.', '¿Quién debería impedirlo: una persona o el servidor?'],
        respuesta: 'Los commits siguen en mi repositorio local. Con git reflog encuentro el último, creo una rama desde ahí y los integro de nuevo. Para evitarlo, protegería la rama compartida: sin push forzado y solo con pull request. En ramas propias usaría --force-with-lease, que se niega si hay cambios que no conozco.',
        porque: 'Mantiene la calma: en Git casi nada se pierde si alguna vez hubo un commit.',
        alternativas: [['Volver a forzar con tu versión', 'Ahora borras los commits de tu compañero.'], ['Reescribir el trabajo', 'Pierdes un día en algo recuperable en un minuto.']],
        ejemplo: 'git reflog\ngit switch -c rescate HEAD@{3}\ngit push -u origin rescate', analogia: 'Alguien borra la pizarra, pero tú tienes la foto.',
        decir: '«Con reflog recupero los commits en una rama nueva. Después protejo la rama para que no dependa de la atención.»',
      }),
    ],
  },
  {
    id: 'despliegue-manual', tema: 'git', titulo: 'El despliegue de cuarenta pasos', modos: ['charla', 'arquitectura'],
    contexto: 'Publicar una versión exige que una persona siga un documento de cuarenta pasos un viernes por la noche.',
    turnos: [
      turno('automatizar', J, 'Uno de cada cuatro despliegues sale mal. ¿Cómo lo mejorarías y por dónde empezarías?', [
        idea('pipeline', J, 'tecnico', 'Automatizar los pasos en un pipeline', 'pipeline|ci/?cd|automatiz|github actions|script|jenkins', 'que lo haga (?:la maquina|el ordenador|solo)|con un boton|sin manos', 'Una máquina no se salta el paso 27, y el proceso queda escrito y revisado.', '¿Qué parte de esos cuarenta pasos necesita de verdad a una persona?'),
        idea('pruebas', J, 'problemas', 'Comprobar antes de publicar', 'pruebas|tests?\\b|staging|entorno de (?:prueba|pre)|preproduccion|validar', 'probar(?:lo)? antes|ensayar', 'Automatizar sin pruebas solo sirve para romper más deprisa.', 'Ya se publica con un botón. ¿Qué impide que ese botón publique un error?'),
        idea('volver', I, 'criterio', 'Poder volver atrás rápido', 'rollback|revertir|version anterior|volver atras|deshacer', 'volver a (?:la|lo) (?:de )?antes|dar marcha atras', 'Siempre habrá fallos. Volver en un minuto cambia un desastre por un susto.', 'La versión nueva falla a las 23:00. ¿Cuánto tardas en volver a la anterior?'),
        idea('poco', S, 'criterio', 'Publicar cambios pequeños y de forma gradual', 'canary|gradual|blue.?green|porcentaje|cambios pequenos|mas a menudo|frecuen', 'a unos pocos|poco a poco|cada dia', 'Un cambio pequeño tiene menos sitios donde fallar y es más fácil de investigar.', '¿Por qué publicar una vez al mes puede ser más peligroso que cada día?'),
      ], {
        errores: [error('documento', '(?:mejorar|ampliar|detallar)(?:ia)? (?:mas )?(?:el|la) (?:documento|documentacion|guia|lista)', 'Un documento mejor sigue dependiendo de que alguien cansado no se equivoque.')],
        pistas: ['¿Qué pasos son siempre iguales?', '¿Cómo te enteras hoy de que salió mal?', 'No lo automatices todo a la vez: ¿qué paso falla más?'],
        respuesta: 'Empezaría por convertir los pasos que más fallan en un script y luego en un pipeline de CI/CD completo. Antes de publicar ejecutaría las pruebas en un entorno de preproducción. Prepararía un rollback a la versión anterior con un solo comando y publicaría cambios pequeños más a menudo, primero al 5 % de usuarios.',
        porque: 'Mejora por partes y acepta que habrá fallos, así que los hace pequeños y reversibles.',
        alternativas: [['Una segunda persona que vigile', 'Duplica el coste y siguen siendo humanos a medianoche.'], ['Publicar menos', 'Cada versión acumula más cambios y falla más.']],
        ejemplo: 'commit → pruebas → imagen → preproducción → 5 % → 100 %', analogia: 'Una receta que sigues de memoria frente a una panificadora.',
        decir: '«Automatizo empezando por el paso que más falla, con pruebas, vuelta atrás rápida y entregas pequeñas.»',
      }),
      turno('lento', I, 'El pipeline ya existe, pero tarda 45 minutos y el equipo empieza a saltárselo. ¿Qué harías?', [
        idea('medir', I, 'problemas', 'Medir qué pasos tardan', 'medir|que paso|tiempos?|cuello de botella|metric|duracion de cada', 'que (?:es lo que )?(?:mas )?tarda|donde se va', 'Quizá 30 de los 45 minutos son un solo paso.', '¿Qué mirarías antes de cambiar nada?'),
        idea('paralelo', I, 'tecnico', 'Paralelizar y usar caché', 'paralel|cache|a la vez|simultane|concurren', 'al mismo tiempo|no (?:repetir|volver a)|reutiliz', 'Las pruebas independientes no tienen por qué esperar unas a otras.', 'Hay 2.000 pruebas independientes, una detrás de otra. ¿Qué cambiarías?'),
        idea('niveles', I, 'criterio', 'Ejecutar primero lo rápido', 'rapid(?:as|o) primero|primero (?:las|lo) rapid|unitarias|fallar pronto|fail fast|piramide|por niveles', 'lo (?:mas )?(?:importante|rapido) (?:primero|antes)|las lentas (?:despues|de noche)', 'Si el fallo se ve en dos minutos, nadie espera cuarenta y cinco para enterarse.', 'Un error de sintaxis se descubre en el minuto 40. ¿Qué orden propondrías?'),
        idea('confianza', S, 'criterio', 'Entender por qué se lo saltan y hacerlo obligatorio', 'obligatori|proteg|confianza|incentiv|inestable|flaky|cultura', 'por que se lo saltan|hablar con|escuchar', 'Si molesta más de lo que ayuda, la gente lo esquiva. Primero lo haces útil, luego obligatorio.', '¿Por qué crees que personas responsables se saltan el proceso?'),
      ], {
        errores: [error('quitar', '(?:quitar|eliminar|borrar|desactivar)(?:ia)? (?:las )?pruebas(?: lentas)?', 'Quitar pruebas acelera, pero también quita lo que te avisa. Muévelas, no las elimines sin mirar.')],
        pistas: ['¿Sabes en qué se van los 45 minutos?', '¿Qué pasos dependen de otros de verdad?', '¿En qué minuto te gustaría enterarte de un error simple?'],
        respuesta: 'Mediría primero cuánto dura cada paso para encontrar el cuello de botella. Después ejecutaría las pruebas en paralelo y guardaría en caché las dependencias. Pondría lo rápido primero, para fallar pronto, y las pruebas largas después. Cuando dé confianza y tarde menos de diez minutos, lo haría obligatorio.',
        porque: 'Trata el problema técnico y el humano: la gente evita lo que le estorba.',
        alternativas: [['Prohibir saltárselo sin más', 'El equipo pierde horas y buscará otra trampa.'], ['Eliminar las pruebas lentas', 'Suelen ser las que cubren los recorridos completos.']],
        ejemplo: 'Antes: 45 min en serie. Después: 2 min de análisis, 6 min de pruebas en 8 grupos.', analogia: 'Un control de aeropuerto con una sola fila: abres más filas, no quitas el control.',
        decir: '«Mido, paralelizo y ordeno para fallar pronto. Un control que tarda diez minutos se respeta.»',
      }),
    ],
  },

  // ── Producción ──
  {
    id: 'solo-algunos', tema: 'produccion', titulo: 'El error que solo ven algunos', modos: ['charla', 'depuracion'],
    contexto: 'El 2 % de los clientes ve «Algo salió mal» al guardar su perfil. En tu equipo funciona.',
    turnos: [
      turno('patron', J, 'No consigues reproducirlo. ¿Cómo encontrarías la causa?', [
        idea('comun', J, 'logica', 'Buscar qué tienen en común los afectados', 'en comun|patron|segment|agrup|comparar|coinciden', 'que (?:tienen|comparten)|se parecen|por que ellos|a quien(?:es)?', 'Un error que afecta a unos pocos depende de algo que solo ellos tienen.', '¿Qué datos compararías entre alguien que falla y alguien que no?'),
        idea('registros', J, 'problemas', 'Leer el error real en los registros', 'registros?|logs?\\b|traza|stack|sentry|excepcion', 'mensaje (?:real|completo|del servidor)|lo que dice el (?:error|servidor)|ver el error', '«Algo salió mal» es para el cliente. La causa está en el servidor.', '¿Dónde está el error de verdad, el que no ve el cliente?'),
        idea('datos', I, 'problemas', 'Reproducirlo con datos parecidos a los suyos', 'reproduc|mismos datos|datos (?:reales|parecidos|similares)|anonimiz|caso de prueba', 'probar con (?:su|sus|los|un)|usar (?:su|sus|el mismo)', 'Tu usuario de prueba tiene un perfil perfecto. Los reales tienen acentos, campos vacíos y diez años de historia.', '¿En qué se diferencia tu usuario de prueba de un cliente antiguo?'),
        idea('correlacion', S, 'tecnico', 'Seguir la petición con un identificador', 'correlac|request.?id|trace.?id|identificador (?:de|por) (?:peticion|solicitud)', 'un (?:numero|codigo) (?:de|para) (?:cada|seguir)', 'Permite unir la queja de una persona con su línea exacta en los registros.', 'Un cliente te llama ahora. ¿Cómo encuentras su error entre un millón de líneas?'),
      ], {
        errores: [error('funciona', 'en mi (?:maquina|equipo|ordenador) funciona(?:,? asi que| y)', 'Que te funcione a ti solo indica que tu entorno es distinto.')],
        pistas: ['¿Por qué ese 2 % y no otro?', '¿Qué ve el servidor cuando el cliente ve «Algo salió mal»?', 'Compara tu perfil de prueba con el de un cliente de hace diez años.'],
        respuesta: 'Buscaría en los registros el error real de esas peticiones y compararía qué tienen en común los afectados: país, navegador, antigüedad o algún campo. Con esa pista intentaría reproducirlo con datos similares y anonimizados. Añadiría un request ID al mensaje para unir cada queja con su traza.',
        porque: 'Usa la diferencia entre quien falla y quien no como principal pista.',
        alternativas: [['Cerrarlo por no reproducible', 'Para ese 2 % el producto está roto.'], ['Añadir un try/catch que lo oculte', 'El cliente cree que guardó y no es verdad.']],
        ejemplo: 'Los 340 afectados tienen el teléfono vacío. El código hace telefono.trim() y falla con null.', analogia: 'Solo enferman los que comieron el pescado: preguntas por el menú, no analizas a todo el restaurante.',
        decir: '«Comparo a los afectados con los demás. Lo que solo ellos tienen suele señalar la causa.»',
      }),
      turno('disco', J, 'A las 3:00 te despierta una alerta: el disco del servidor está al 100 % y la web no guarda nada. ¿Qué haces ahora y qué harás mañana?', [
        idea('liberar', J, 'problemas', 'Averiguar qué lo llena y liberar espacio con cuidado', 'que (?:lo )?(?:ocupa|llena)|du\\b|df\\b|archivos (?:grandes|temporales)|liberar|ampliar|registros antiguos', 'ver que (?:hay|pesa)|hacer (?:sitio|hueco|espacio)|borrar lo que', 'Borrar a ciegas a las 3:00 puede eliminar lo que necesitas. Mira primero qué crece.', '¿Qué comprobarías antes de borrar el primer archivo?'),
        idea('rotar', J, 'tecnico', 'Rotar los registros o limitar lo que crece', 'rotar|rotacion|logrotate|retencion|limite|caducidad|purgar', 'borr\\w* (?:solos|cada|automatic)|que no crezca', 'Todo archivo que solo crece acaba llenando el disco. Es cuestión de fecha.', 'Liberas 20 GB. ¿Cuándo volverá a sonar la alerta?'),
        idea('antes', I, 'criterio', 'Avisar antes de llegar al límite', 'alerta (?:al|a|en|antes|temprana)|80 ?%|umbral|tendencia|prevision|avis', 'enterarnos antes|que (?:me |nos )?avise|con tiempo', 'Una alerta al 80 % se atiende de día. Al 100 % ya es un incidente.', '¿Por qué te enteraste al 100 % y no al 80 %?'),
        idea('aprender', S, 'criterio', 'Escribir qué pasó y qué hacer la próxima vez', 'runbook|postmortem|documentar|procedimiento|automatiz', 'apuntar|dejar(?:lo)? escrito|que otro (?:pueda|sepa)', 'La próxima persona de guardia no debería empezar de cero.', 'La semana que viene le toca a otra persona. ¿Qué le dejas preparado?'),
      ], {
        errores: [error('ciegas', '(?:borrar|eliminar)(?:ia)? (?:todos los|todo|los) (?:logs|registros)(?: y ya)?', 'Puedes borrar justo la evidencia de por qué creció. Mira qué ocupa y guarda una muestra.')],
        pistas: ['Separa «ahora» de «mañana».', '¿Qué tipo de archivo crece todos los días?', '¿A qué porcentaje te habría gustado saberlo?'],
        respuesta: 'Ahora miraría qué ocupa el espacio y liberaría lo seguro, como archivos temporales o registros antiguos ya copiados, y comprobaría que la web vuelve a guardar. Mañana configuraría la rotación de registros con un límite, una alerta al 80 % y un runbook con los pasos para la siguiente guardia.',
        porque: 'Separa recuperar el servicio de eliminar la causa.',
        alternativas: [['Reiniciar el servidor', 'El disco seguirá lleno.'], ['Comprar un disco mayor y olvidarlo', 'Se llenará igual, dentro de unos meses.']],
        ejemplo: 'du -xh / --max-depth=2 | sort -h | tail  →  /var/log: 78 GB', analogia: 'Se inunda la cocina: cierras el grifo ahora y mañana llamas al fontanero.',
        decir: '«Primero recupero el servicio sin borrar a ciegas. Después corrijo lo que crece y adelanto la alerta.»',
      }),
    ],
  },

  // ── Diseño de sistemas ──
  {
    id: 'acortador', tema: 'diseno', titulo: 'Diseña un acortador de enlaces', modos: ['charla', 'arquitectura'],
    contexto: 'La empresa quiere enlaces cortos como fj.co/a8Kd2 para sus campañas.',
    turnos: [
      turno('base', J, '¿Qué preguntarías antes de empezar y cómo funcionaría lo esencial?', [
        idea('preguntar', J, 'problemas', 'Preguntar volumen y requisitos', 'cuant[oa]s|volumen|requisit|caduc|escala|lecturas', 'preguntar(?:ia)?|para que|quien lo', 'Mil enlaces al mes caben en cualquier sitio. Mil millones cambian todo el diseño.', '¿Qué dos números pedirías antes de dibujar nada?'),
        idea('mapa', J, 'tecnico', 'Guardar código → dirección y redirigir', 'redirig|redirec|30[12]|clave.valor|tabla|mapa', 'guardar (?:el|la|los|cada)|buscar (?:el|la) (?:codigo|direccion)|(?:lo|le) mand\\w* a|mandar(?:lo|le)? a', 'El núcleo es una búsqueda por clave y una redirección. Conviene decirlo antes de adornarlo.', 'Alguien abre fj.co/a8Kd2. Cuéntame paso a paso qué ocurre.'),
        idea('unico', I, 'logica', 'Generar códigos sin repetir', 'colision|unic|base.?62|aleatori|contador|secuencia', 'que no se repita|repetid|distint', 'Dos direcciones con el mismo código envían a tu cliente al sitio equivocado.', '¿Cómo garantizas que dos enlaces no reciban el mismo código?'),
        idea('cache', I, 'criterio', 'Aprovechar que se lee mucho más de lo que se escribe', 'cache|mas lecturas|lee(?:n)? mucho mas|cdn|replica', 'se (?:abre|usa|visita)n? mucho mas|tener a mano los', 'Un enlace se crea una vez y se abre miles. Esa proporción guía el diseño.', 'Por cada enlace creado hay mil visitas. ¿Qué optimizarías?'),
      ], {
        errores: [error('micro', 'microservicios|kubernetes', 'Todavía no sabes el volumen. Empieza por lo sencillo y justifica cada pieza que añadas.')],
        pistas: ['¿Cuántos enlaces y cuántas visitas?', 'En el fondo es un diccionario: ¿cuál es la clave?', '¿Qué ocurre más, crear o abrir?'],
        respuesta: 'Preguntaría cuántos enlaces y visitas esperan y si caducan. Lo esencial es una tabla código → dirección: al abrir el enlace, busco el código y redirijo. Generaría el código con un contador en base 62 o aleatorio con restricción única, para evitar colisiones. Como hay muchas más lecturas que escrituras, pondría una caché.',
        porque: 'Empieza por los números, explica el núcleo en una frase y añade solo lo que se justifica.',
        alternativas: [['Usar los primeros caracteres de un hash', 'Hay colisiones y tienes que detectarlas.'], ['Empezar por la infraestructura', 'Diseñas para un problema que aún no conoces.']],
        ejemplo: '62⁶ ≈ 57.000 millones de códigos de seis caracteres.', analogia: 'El guardarropa de un teatro: entregas el abrigo, recibes un número y con él lo recuperas.',
        decir: '«Pregunto volumen y caducidad, defino la búsqueda por clave y optimizo las lecturas, que son mayoría.»',
      }),
      turno('estadisticas', I, 'Marketing quiere saber cuántas visitas tiene cada enlace, casi al momento. ¿Cómo lo añades sin que la redirección se vuelva lenta?', [
        idea('aparte', I, 'tecnico', 'Registrar la visita fuera de la redirección', 'cola|asincron|segundo plano|evento|kafka|sqs', 'despues de (?:redirigir|responder)|sin (?:hacer )?esperar|aparte', 'La persona quiere llegar a la página. Contarla puede esperar un segundo.', '¿Tiene que esperar el visitante a que tú lo cuentes?'),
        idea('agregar', I, 'tecnico', 'Sumar por grupos en vez de fila a fila', 'agreg|por (?:minuto|hora|lotes)|contador|batch|lotes', 'ir sumando|de golpe|cada (?:minuto|rato)|juntar', 'Mil visitas pueden ser una sola escritura: «+1000».', 'Llegan 5.000 visitas por segundo al mismo enlace. ¿Harías 5.000 escrituras en la misma fila?'),
        idea('exactitud', I, 'criterio', 'Acordar qué precisión hace falta', 'aproximad|exact|precision|tolera|consistencia eventual|retraso', 'mas o menos|no (?:pasa|importa) (?:nada )?si|unos segundos', 'Para una campaña, 10.250 o 10.247 da igual. Para facturar por visita, no.', '¿Qué cambiaría si cobraran a sus clientes por cada visita?'),
        idea('privacidad', S, 'criterio', 'Recoger solo los datos necesarios', 'privacidad|anonim|ip\\b|datos personales|rgpd|consentimiento', 'no guardar (?:quien|datos)|solo (?:el numero|contar)', 'La IP y el dispositivo son datos personales en muchas leyes. Contar no exige identificar.', '¿Qué datos del visitante guardarías y cuáles no?'),
      ], {
        errores: [error('sincrono', '(?:update|sumar|escribir|guardar)\\w* .{0,30}antes de redirig', 'Cada visita esperaría a la base de datos, y un enlace popular bloquearía su propia fila.')],
        pistas: ['¿Qué necesita el visitante y qué necesita marketing?', '¿Una escritura por visita o por minuto?', '¿Sirve un número con un segundo de retraso?'],
        respuesta: 'La redirección solo publicaría un evento en una cola y respondería sin esperar. Otro proceso agregaría las visitas por minuto y actualizaría el contador en lotes. Acordaría con marketing un retraso de unos segundos y un número aproximado. No guardaría la IP si solo necesitan contar, por privacidad.',
        porque: 'Protege lo que ve el usuario y negocia la precisión en vez de suponerla.',
        alternativas: [['Sumar uno en la base en cada visita', 'El enlace más popular se convierte en el más lento.'], ['Leer los registros del servidor cada noche', 'Es barato, pero no llega «casi al momento».']],
        ejemplo: 'visita → cola → { a8Kd2, 10:41, 312 } → visitas += 312', analogia: 'El portero cuenta con un pulsador y apunta el total cada hora; no para a cada persona para anotarla.',
        decir: '«Separo la redirección del conteo, agrego por lotes y acuerdo cuánta precisión necesitan.»',
      }),
    ],
  },
  {
    id: 'chat', tema: 'diseno', titulo: 'Diseña un chat', modos: ['charla', 'arquitectura'],
    contexto: 'Una aplicación de clases quiere mensajes entre alumnos y profesores.',
    turnos: [
      turno('entrega', J, 'Ana escribe «Hola» a Luis. ¿Cómo llega el mensaje a la pantalla de Luis, y qué pasa si Luis no tiene conexión?', [
        idea('tiempo-real', J, 'tecnico', 'Mantener una conexión para enviar al momento', 'websocket|sse|push|tiempo real|conexion (?:abierta|persistente)|polling', 'avisar(?:le)? (?:al momento|enseguida)|preguntar cada|que el servidor (?:le )?(?:mande|envie|avise)', 'HTTP normal espera a que el cliente pregunte. Aquí es el servidor quien tiene algo que decir.', 'Luis no ha pulsado nada. ¿Cómo sabe su aplicación que hay un mensaje?'),
        idea('guardar', J, 'criterio', 'Guardar el mensaje antes de entregarlo', 'guard|persist|base de datos|almacen', 'que no se pierda|quede (?:escrito|registrado)', 'Si solo pasa por la conexión, un corte lo pierde para siempre.', 'El servidor se reinicia justo después de que Ana pulse enviar. ¿Dónde está su mensaje?'),
        idea('desconectado', J, 'problemas', 'Entregar lo pendiente al volver', 'pendiente|sincroniz|notificacion|ultimo (?:mensaje|id)|no leid|al (?:reconectar|volver)', 'cuando (?:vuelva|se conecte|entre)|lo que (?:se perdio|falta)', 'Al reconectar, Luis pide todo lo posterior al último mensaje que tiene.', 'Luis vuelve dos horas después. ¿Cómo sabe qué mensajes le faltan?'),
        idea('confirmar', S, 'tecnico', 'Confirmar la entrega y evitar duplicados', 'ack\\b|acuse|confirmacion|duplicad|idempoten|identificador (?:unico|del mensaje)', 'doble (?:check|tic)|visto|no (?:salga|llegue) dos veces', 'Si la confirmación se pierde, el móvil reenvía. El identificador evita ver «Hola» dos veces.', 'El móvil de Ana no recibe confirmación y reenvía. ¿Cuántas veces ve Luis «Hola»?'),
      ], {
        errores: [error('recargar', '(?:que )?(?:luis )?(?:recargue|actualice|refresque)', 'Obligar a recargar no es un chat. El servidor debe avisar.')],
        pistas: ['¿Quién inicia la comunicación hacia Luis?', '¿Qué pasa si el servidor se apaga en medio?', '¿Qué dato necesita Luis para pedir solo lo que le falta?'],
        respuesta: 'La aplicación de Ana envía el mensaje al servidor, que primero lo guarda en la base de datos. Si Luis está conectado, se lo envía por WebSocket. Si no, manda una notificación y, al reconectar, Luis pide los mensajes posteriores al último que tiene. Cada mensaje lleva un identificador único y un acuse de recibo para no duplicarlo.',
        porque: 'Sigue el recorrido de un solo mensaje y trata el corte como algo normal.',
        alternativas: [['Preguntar cada segundo', 'Con 10.000 alumnos son 10.000 peticiones por segundo, casi todas vacías.'], ['Entregar sin guardar', 'Cualquier corte pierde mensajes.']],
        ejemplo: 'Luis: «mi último es el 118» → servidor: 119, 120, 121.', analogia: 'El cartero deja la carta en el buzón si no estás; no la tira.',
        decir: '«Guardo antes de entregar, uso WebSocket si está conectado y sincronizo por el último identificador al volver.»',
      }),
      turno('clase', I, 'Ahora hay clases con 5.000 alumnos y varios servidores. El profesor escribe «Empezamos» y cada alumno está conectado a un servidor distinto. ¿Cómo lo haces llegar a todos?', [
        idea('intermediario', I, 'tecnico', 'Comunicar los servidores entre sí', 'pub.?sub|redis|kafka|broker|bus\\b|intermediari|fan.?out|difusion', 'avisar(?:se)? (?:a|entre) (?:los|todos los) (?:demas|otros|servidores)|que los servidores (?:hablen|se)', 'El servidor del profesor solo conoce a sus propios conectados.', 'El profesor está en el servidor A y Eva en el C. ¿Cómo se entera C?'),
        idea('una', I, 'criterio', 'Guardar el mensaje una vez, no 5.000', 'una (?:sola )?(?:vez|copia)|por (?:sala|clase|grupo|canal)|no (?:duplicar|copiar)', 'el mismo para todos|compartid', 'Copiarlo por alumno convierte una frase en 5.000 escrituras.', '¿Cuántas filas escribirías en la base de datos para ese mensaje?'),
        idea('orden', S, 'logica', 'Mantener el mismo orden para todos', 'orden|secuencia|numera|particion|marca de tiempo', 'en el mismo orden|uno detras de otro|desorden', 'Los relojes de cada móvil no coinciden. Un número por sala lo resuelve.', 'Dos alumnos ven «No» y «¿Hay clase?» en distinto orden. ¿Cómo lo evitas?'),
        idea('reconexion', S, 'problemas', 'Prever la reconexión masiva', 'reconex|reconect|jitter|avalancha|escalonad|estampida', 'todos (?:a la vez|de golpe)|repartir', 'Si un servidor cae, sus mil alumnos vuelven en el mismo segundo y pueden tumbar al siguiente.', 'Se cae un servidor con mil alumnos. ¿Qué pasa un segundo después?'),
      ], {
        errores: [error('uno', '(?:un|solo un|un unico) servidor (?:mas )?(?:grande|potente|para todos)', 'Tiene un techo y, si cae, se quedan todos fuera.')],
        pistas: ['¿Qué sabe cada servidor y qué no?', '¿Hace falta copiar el texto para cada alumno?', '¿Qué hacen mil aplicaciones cuando se corta la conexión?'],
        respuesta: 'El servidor que recibe el mensaje lo guarda una sola vez por sala, con un número de secuencia para mantener el orden. Luego lo publica en un sistema pub/sub, como Redis, al que están suscritos los demás servidores. Cada uno lo envía a sus conectados. Las reconexiones llevan una espera aleatoria para que no vuelvan todos a la vez.',
        porque: 'Reparte el trabajo entre servidores y piensa en lo que pasa cuando uno cae.',
        alternativas: [['Un servidor enorme', 'Un solo punto de fallo para 5.000 personas.'], ['Que cada servidor consulte la base cada segundo', 'Añade retraso y carga constante.']],
        ejemplo: 'A publica en «sala-9» → B, C y D lo reciben → cada uno avisa a sus 1.250 alumnos.', analogia: 'El director avisa por megafonía a cada aula; no va alumno por alumno.',
        decir: '«Un pub/sub entre servidores, el mensaje guardado una vez y numerado por sala, y reconexión escalonada.»',
      }),
    ],
  },
];
