'use strict';

// One ticketing service connects the cases across subjects. Includes standalone exercises.
window.tallerIngenieria = [
  {
    id: 'pruebas-fronteras', grupo: 'Pruebas de software', titulo: 'El cupón que vence un minuto antes',
    idea: 'Una frontera es el punto donde cambia una regla. Prueba justo antes, en el límite y justo después. Así descubres si escribiste < cuando necesitabas <=.',
    ejemplo: [
      'El cupón se acepta hasta 30 minutos antes de la salida, inclusive. Mide el tiempo restante en minutos enteros.',
      'Con 29 minutos se rechaza. Con 30 y con 31 se acepta.',
      'Si el código dice restantes > 30, solo el caso de 30 revela el error. La condición correcta es restantes >= 30.'
    ],
    pregunta: 'Un niño viaja gratis hasta los 5 años inclusive. ¿Qué edades prueban la frontera superior?',
    opciones: ['0, 2 y 4', '4, 5 y 6', '6, 7 y 8'], correcta: 1,
    razon: 'Con 4 y 5 años viaja gratis. Con 6 paga. Las otras ternas solo cubren un lado del cambio.',
    practica: 'Una reserva admite de 1 a 6 puestos. Hay puestos de sobra. Escribe los casos de borde y lo que debe pasar.',
    modelo: 'Pruebo 0, 1 y 2 para el mínimo, después 5, 6 y 7 para el máximo. Rechazo 0 y 7. Acepto los otros cuatro. Compruebo además que los rechazos no reduzcan los puestos disponibles.'
  },
  {
    id: 'pruebas-integracion', grupo: 'Pruebas de software', titulo: 'Una reserva, dos tablas',
    idea: 'Una prueba unitaria aísla una regla. Una de integración reúne piezas reales para comprobar que coinciden al intercambiar datos. Elige según el fallo que quieres detectar.',
    ejemplo: [
      'Una función calcula dos pasajes de $18.000 y devuelve $36.000. Prueba esa regla sin una base de datos.',
      'Al confirmar, el sistema crea una reserva y ocupa dos puestos. Usa una base de prueba con el mismo esquema que la aplicación.',
      'Provoca un fallo al ocupar el segundo puesto. Desde otra conexión verifica que la transacción no dejó reserva ni el primer puesto ocupado.'
    ],
    pregunta: '¿Qué prueba detecta que el programa escribe en una columna inexistente?',
    opciones: ['Simular una escritura exitosa', 'Probar el cálculo del total', 'Ejecutar la escritura con el esquema real de prueba'], correcta: 2,
    razon: 'La base evalúa la consulta contra las columnas existentes. Una simulación que siempre acepta la escritura oculta esa incompatibilidad.',
    practica: 'Diseña una prueba de integración para cancelar una reserva y recuperar dos puestos.',
    modelo: 'Preparo un viaje de 10 puestos con una reserva de dos. Cancelo, vuelvo a leer la base y espero 10 disponibles y una reserva cancelada. Repito la cancelación y verifico que sigan siendo 10.'
  },
  {
    id: 'arquitectura-puertos', grupo: 'Arquitectura de software', titulo: 'Cambiar de proveedor sin tocar la tarifa',
    idea: 'Un puerto describe una operación que necesita tu aplicación. Un adaptador traduce esa operación al formato de una herramienta externa. Así puedes cambiar de herramienta conservando la regla del negocio.',
    ejemplo: [
      'La regla dice que una compra confirmada debe generar un aviso. El cálculo de la tarifa no necesita conocer el servicio de correo.',
      'Define el puerto enviarAviso(destino, mensaje). Un adaptador convierte esos dos valores en la petición que entiende el proveedor.',
      'Para probar la regla, conecta un adaptador que registre los avisos en memoria. Verifica que una compra rechazada no envíe ninguno.'
    ],
    pregunta: 'El proveedor cambia el nombre del campo recipient por to. ¿Dónde haces el ajuste?',
    opciones: ['En el adaptador de correo', 'En la regla de tarifas', 'En cada pantalla de compra'], correcta: 0,
    razon: 'Solo la traducción al formato externo depende de esos nombres. El puerto conserva el significado de destino.',
    practica: 'Diseña un puerto para consultar la hora límite de una reserva sin depender del reloj del equipo.',
    modelo: 'Inyecto un reloj con ahora(). En uso normal devuelve la hora actual. En la prueba devuelve las 08:59 y luego las 09:00. Si el plazo termina a las 09:00 en punto, pruebo que se pueda pagar primero y después ya no.'
  },
  {
    id: 'arquitectura-modulos', grupo: 'Arquitectura de software', titulo: 'Dividir por responsabilidad',
    idea: 'La cohesión indica cuánto se relacionan las tareas dentro de un módulo. El acoplamiento indica cuánto depende de los detalles de otros. Busca que cada regla tenga un dueño claro.',
    ejemplo: [
      'La taquilla y la página web calculan el descuento por separado. Una aplica el 10 % y la otra conserva el 8 % anterior.',
      'Traslada el cálculo a Tarifas. Taquilla y web solicitan una cotización y muestran el mismo resultado.',
      'Reservas conserva el precio acordado al comprar. Consultar un recibo antiguo no debe recalcularlo con la promoción de hoy.'
    ],
    pregunta: '¿Quién debería decidir si hay puestos suficientes para reservar?',
    opciones: ['Cada formulario por separado', 'El módulo que controla el inventario', 'El generador de recibos'], correcta: 1,
    razon: 'El módulo de inventario puede verificar y descontar puestos en una sola operación. El formulario podría mostrar datos antiguos.',
    practica: 'Un cambio de color en los boletos obliga a editar la lógica de descuentos. Explica cómo separar ambas tareas.',
    modelo: 'Tarifas devuelve importe y nombre del descuento. La plantilla del boleto elige colores y tipografía. Pruebo el importe con números y la presentación con un boleto de ejemplo.'
  },
  {
    id: 'distribuidos-reintentos', grupo: 'Sistemas distribuidos', titulo: 'La respuesta que nunca llegó',
    idea: 'Una operación idempotente puede repetirse con el mismo efecto que una sola ejecución. Es útil cuando el servidor termina el trabajo pero la red pierde la respuesta.',
    ejemplo: [
      'El teléfono manda una reserva con la clave R41. El servidor la guarda y la conexión se corta antes de devolver el número de boleto.',
      'El teléfono reintenta con R41. El servidor reconoce la misma intención y devuelve el resultado guardado.',
      'Para dos peticiones simultáneas, usa una restricción única por cliente y clave. Guarda la clave y la reserva en la misma transacción.'
    ],
    pregunta: 'La misma persona reenvía R41 con otra fecha de viaje. ¿Qué debe hacer el sistema?',
    opciones: ['Reservar la nueva fecha', 'Borrar la reserva inicial', 'Avisar que la clave ya identifica otros datos'], correcta: 2,
    razon: 'Una clave debe representar una sola intención. Comparar los datos evita confundir un cambio real con un reintento.',
    practica: 'Dibuja la secuencia de dos intentos de reservar y una compra nueva para otro pasajero.',
    modelo: 'Intento A con R41 y respuesta perdida. Reintento A con R41 y recibo el boleto original. Compra B con R42 y recibo un segundo boleto. Al final hay dos reservas para tres mensajes.'
  },
  {
    id: 'distribuidos-replicas', grupo: 'Sistemas distribuidos', titulo: '¿Por qué mi boleto aún no aparece?',
    idea: 'Una réplica es una copia de los datos. Si se actualiza con retraso, una lectura puede devolver la versión anterior. La consistencia que necesitas depende de la tarea.',
    ejemplo: [
      'A las 10:00:00 el servidor principal guarda la compra 73. Su copia de lectura recibe el cambio tres segundos después.',
      'A las 10:00:01 la copia aún responde que no existe. El retraso no demuestra que falló el pago.',
      'Muestra el resultado confirmado y consulta el principal para la verificación inmediata. Un informe mensual puede esperar a que se actualice la copia.'
    ],
    pregunta: '¿Qué operación tolera mejor unos segundos de retraso?',
    opciones: ['Mostrar la tendencia mensual de visitas', 'Asignar el último puesto', 'Confirmar una cancelación recién enviada'], correcta: 0,
    razon: 'Un informe de tendencia apenas cambia en segundos. Asignar un puesto exige controlar el inventario actual y una cancelación requiere mostrar su estado confirmado.',
    practica: 'Una réplica se actualiza cada 10 segundos, en los segundos 0, 10 y 20. La venta ocurre en el segundo 12. ¿Qué verá una consulta a los 15 y a los 21?',
    modelo: 'A los 15 la copia refleja el segundo 10 y no muestra la venta. A los 21 ya procesó la actualización del segundo 20 y sí la muestra, suponiendo que cada actualización termina al instante.'
  },
  {
    id: 'nube-capacidad', grupo: 'Computación en la nube', titulo: 'Preparar el puente festivo',
    idea: 'Escalar verticalmente significa dar más recursos a una máquina. Escalar horizontalmente significa repartir la carga entre varias. Una prueba de carga permite estimar cuántas hacen falta.',
    ejemplo: [
      'Una instancia atiende 40 búsquedas por segundo dentro del tiempo objetivo. En el puente se esperan 130 por segundo.',
      'Divide 130 entre 40. El resultado es 3,25, así que necesitas al menos 4 instancias si el reparto es uniforme y no hay otro cuello de botella.',
      'Para soportar la caída de una, prepara 5. Comprueba con una prueba conjunta que la base de datos también aguante.'
    ],
    pregunta: 'Cada máquina atiende 25 solicitudes por segundo. ¿Cuál es el mínimo que instalas para atender 100 aunque falle una?',
    opciones: ['4', '5', '6'], correcta: 1,
    razon: 'Cuatro máquinas sanas atienden 100 solicitudes. Una quinta mantiene esa capacidad cuando se pierde una. Seis darían margen adicional.',
    practica: 'El tráfico sube a 180 solicitudes por segundo y cada instancia soporta 50. Calcula el mínimo y el total con una de reserva.',
    modelo: '180 ÷ 50 = 3,6. Redondeo hacia arriba a 4 y sumo una de reserva. Con 5 instaladas y una caída quedan 4 × 50 = 200 solicitudes por segundo.'
  },
  {
    id: 'nube-costos', grupo: 'Computación en la nube', titulo: 'El costo de dejar el laboratorio encendido',
    idea: 'En un servicio medido, el costo depende de la tarifa y las unidades consumidas. Distingue los recursos que dejan de cobrarse al apagar una máquina de los que permanecen.',
    ejemplo: [
      'Usa tarifas ficticias. Un servidor cuesta 2 créditos por hora y su disco 12 créditos al mes. El mes tiene 30 días.',
      'Encendido todo el mes consume 30 × 24 × 2 + 12 = 1.452 créditos.',
      'Usado 6 horas diarias consume 30 × 6 × 2 + 12 = 372. El disco sigue guardando el proyecto al apagar el servidor.'
    ],
    pregunta: 'Si apagas el servidor 8 horas al día durante 30 días, ¿cuánto ahorras con esas tarifas?',
    opciones: ['240 créditos', '492 créditos', '480 créditos'], correcta: 2,
    razon: 'Evitas 8 × 30 = 240 horas a 2 créditos por hora. El disco sigue activo en ambos escenarios y se cancela en la resta.',
    practica: 'Dos servidores cuestan 3 créditos por hora cada uno. Los usas 5 horas al día durante 20 días. Cada disco cuesta 10 créditos por el periodo. Estima el total.',
    modelo: 'Cada servidor consume 5 × 20 = 100 horas. El cómputo de ambos cuesta 2 × 100 × 3 = 600. Los dos discos suman 20. Total estimado de 620 créditos.'
  },
  {
    id: 'entrega-pipeline', grupo: 'Integración y despliegue', titulo: 'Del cambio de código a la entrega',
    idea: 'La integración continua comprueba cada cambio al incorporarlo. Un proceso de entrega toma la versión comprobada y la prepara para instalarla en otro entorno.',
    ejemplo: [
      'Alguien cambia la búsqueda de destinos. Primero se ejecutan las pruebas rápidas de la función de búsqueda.',
      'Se construye el paquete v18 y se prueba con rutas de ejemplo en un entorno de ensayo. Se confirma que Bogotá y Bogota devuelvan el mismo destino.',
      'Se conserva el identificador del paquete aprobado para instalar exactamente esa versión. El proceso se detiene si una prueba obligatoria falla.'
    ],
    pregunta: 'Tras aprobar v18 se añade otro cambio al código. ¿Qué paquete corresponde a esa aprobación?',
    opciones: ['El v18 que pasó las pruebas', 'Una compilación del código más reciente', 'El último paquete disponible, sea cual sea'], correcta: 0,
    razon: 'La evidencia corresponde al paquete examinado. Una compilación nueva podría incluir el cambio posterior y necesita sus propias pruebas.',
    practica: 'Propón tres comprobaciones para una mejora del buscador que ordena los viajes por hora.',
    modelo: 'Primero pruebo la comparación de 09:30 con 10:00. Después consulto una base de ensayo con horas desordenadas. Finalmente abro la pantalla y compruebo que al cambiar de fecha se conserve el orden.'
  },
  {
    id: 'entrega-gradual', grupo: 'Integración y despliegue', titulo: 'Probar una versión con poco tráfico',
    idea: 'Un despliegue gradual empieza con una fracción de las solicitudes. Compara la versión nueva con la actual usando tasas, porque el número de solicitudes de cada grupo es diferente.',
    ejemplo: [
      'La versión actual recibe 9.000 solicitudes y falla 90 veces. Su tasa de error es 90 ÷ 9.000 = 1 %.',
      'La nueva recibe 1.000 y falla 40 veces. Aunque el número de fallos es menor, la tasa es 4 %.',
      'Se había acordado parar si la tasa nueva superaba a la anterior en más de un punto porcentual. La diferencia es de tres puntos. Se suspende la ampliación.'
    ],
    pregunta: 'La versión actual falla en 20 de 2.000 solicitudes. La nueva en 9 de 300. ¿Cuál es la diferencia?',
    opciones: ['La nueva mejora en 11 puntos', 'La nueva empeora en 2 puntos porcentuales', 'La tasa es igual en ambas'], correcta: 1,
    razon: '20 ÷ 2.000 es 1 % y 9 ÷ 300 es 3 %. Restar los fallos sin mirar cuántos intentos hubo cambia la conclusión.',
    practica: 'Define una condición para ampliar la nueva versión y otra para detenerla.',
    modelo: 'Tras 2.000 búsquedas comparables por versión, amplío si ambas tienen menos del 1 % de errores y la nueva mantiene el tiempo objetivo. Si la nueva supera el 2 %, detengo el despliegue. En la zona intermedia sigo observando.'
  },
  {
    id: 'observabilidad-trazas', grupo: 'Observabilidad', titulo: 'Seguir una búsqueda lenta',
    idea: 'Una métrica resume muchas operaciones. Una traza reconstruye las etapas de una petición. Un registro describe un evento concreto. Usa cada uno para responder una pregunta distinta.',
    ejemplo: [
      'La métrica muestra que la búsqueda tardaba 300 ms y ahora tarda 900 ms en una franja concreta.',
      'Una traza de 900 ms separa tres tareas sucesivas. Preparar filtros toma 50 ms, consultar rutas 800 ms y dibujar resultados 50 ms.',
      'Busca los registros de esa consulta con el identificador de la traza. Descubres que volvió a cargar todas las rutas. Repite la medición después de corregirlo.'
    ],
    pregunta: '¿Qué dato permite ver en qué parte de una petición se gastó el tiempo?',
    opciones: ['El total diario de visitas', 'El número de servidores', 'La duración de cada etapa en su traza'], correcta: 2,
    razon: 'Las duraciones permiten ubicar el tramo lento. Los totales dan contexto pero no explican qué pasó dentro de esa petición.',
    practica: 'Dos consultas de 120 y 200 ms empiezan a la vez. La página espera ambas y luego tarda 30 ms en mostrarse. Calcula el tiempo total ideal.',
    modelo: 'La primera termina a los 120 ms y la segunda a los 200. Como se solapan, la espera es el máximo de ambas. Sumo los 30 ms finales y obtengo 230 ms.'
  },
  {
    id: 'observabilidad-percentiles', grupo: 'Observabilidad', titulo: 'El promedio que esconde una fila lenta',
    idea: 'Un percentil indica hasta qué valor llega una proporción de las mediciones ordenadas. Usaremos el método de rango más cercano, que redondea la posición hacia arriba y cuenta desde uno.',
    ejemplo: [
      'Ordena estos tiempos en milisegundos. 10, 10, 10, 10, 10, 10, 10, 10, 80, 900.',
      'Para el percentil 90 calcula 0,90 × 10 = 9. El noveno tiempo es 80 ms. Nueve solicitudes tardaron como máximo ese tiempo.',
      'Para el percentil 95 resulta 9,5. Redondea a 10 y obtienes 900 ms. Con pocas muestras una sola observación pesa mucho.'
    ],
    pregunta: 'Para 40 tiempos ordenados, ¿qué posición describe el percentil 95 con este método?',
    opciones: ['38', '39', '40'], correcta: 0,
    razon: '0,95 × 40 = 38. Ya es un entero. El resultado indica una posición de la lista, no un tiempo de 38 ms.',
    practica: 'Calcula el percentil 75 de 40, 20, 60, 10, 50 y 30 ms.',
    modelo: 'Ordeno 10, 20, 30, 40, 50, 60. La posición es 0,75 × 6 = 4,5. Subo al quinto dato y obtengo 50 ms.'
  },
  {
    id: 'experiencia-teclado', grupo: 'Usabilidad y accesibilidad', titulo: 'Elegir un puesto sin ratón',
    idea: 'Un control accesible informa qué hace, cuál es su estado y dónde está el foco. Distingue el foco, que indica dónde actúa el teclado, de la selección, que conserva la elección.',
    ejemplo: [
      'En el plano del bus, una persona pulsa Tab y llega al puesto 8. Un borde visible marca el foco.',
      'Un botón con el nombre «Puesto 8, ventana» comunica su función. Al pulsar Espacio cambia su estado aria-pressed de false a true.',
      'Al mover el foco al puesto 9, el 8 conserva una marca de selección y el resumen dice «Puesto 8 elegido». El color no es la única pista.'
    ],
    pregunta: '¿Qué comprueba mejor que la selección funciona usando solo el teclado?',
    opciones: ['Hacer clic en cada puesto', 'Revisar una captura del plano', 'Llegar con Tab, activar con Espacio y verificar el resumen'], correcta: 2,
    razon: 'El recorrido verifica acceso, activación y resultado. Una captura no demuestra que se pueda llegar al control ni cambiar su estado.',
    practica: 'Describe cómo retirarías un puesto seleccionado sin usar el ratón.',
    modelo: 'Vuelvo al botón del puesto con Tab o Mayús + Tab, pulso Espacio y observo que se borre la marca. Verifico que se anuncie el estado sin seleccionar, se actualice el total y se conserve el foco.'
  },
  {
    id: 'experiencia-errores', grupo: 'Usabilidad y accesibilidad', titulo: 'Un mensaje que permite continuar',
    idea: 'Un error útil identifica el campo, explica la regla y propone una corrección que la persona puede realizar. Conserva el resto de los datos para que el intento siguiente cueste menos.',
    ejemplo: [
      'Una persona indica salida el 12 de junio y regreso el 10. El mensaje «Datos inválidos» la obliga a adivinar el motivo.',
      'Junto al regreso escribe «El regreso debe ser el 12 de junio o después». Relaciona el texto con el campo para que también lo lea la ayuda de voz.',
      'Conserva el origen y el destino. Comprueba que al corregir la fecha desaparezca el aviso y se pueda buscar.'
    ],
    pregunta: '¿Qué mensaje ayuda a corregir un campo que exige seis dígitos?',
    opciones: ['Escribe los seis dígitos de la reserva, por ejemplo 004217.', 'La operación terminó con el error 22.', 'Revisa el formulario e inténtalo de nuevo.'], correcta: 0,
    razon: 'La primera opción da una regla verificable y un ejemplo que conserva los ceros iniciales. Las demás dejan abierta la causa.',
    practica: 'El formulario exige de uno a cuatro pasajeros y alguien escribe cinco. Redacta el aviso y una prueba con otra persona.',
    modelo: '«Elige entre 1 y 4 pasajeros por reserva. Para 5, haz dos reservas». Pido a otra persona completar la compra con cinco viajeros. Observo si entiende cuántas reservas necesita sin darle pistas.'
  },
  {
    id: 'compiladores-tokens', grupo: 'Compiladores e intérpretes', titulo: 'Separar una fórmula en piezas',
    idea: 'El analizador léxico recorre caracteres y los agrupa en unidades llamadas tokens. Cada unidad conserva su tipo y el fragmento original. La etapa siguiente comprueba si el orden forma una expresión válida.',
    ejemplo: [
      'Toma la fórmula base + 12 * km. El nombre base es un identificador. El signo + es un operador.',
      'Los caracteres 1 y 2 forman un solo número, 12. Después aparecen el operador * y el identificador km. En total hay cinco tokens.',
      'Si escribes base + * km, cada símbolo es conocido pero faltó un valor entre los operadores. Ese problema corresponde al análisis sintáctico de esta gramática.'
    ],
    pregunta: 'Si los identificadores admiten dígitos después de la primera letra, ¿cuántos tokens hay en bus2 + 100?',
    opciones: ['4', '3', '6'], correcta: 1,
    razon: 'bus2 es un solo identificador, + es un operador y 100 es un número. Los espacios se ignoran en esta fórmula.',
    practica: 'Enumera los tipos y textos de los tokens de precio * (adultos + 2).',
    modelo: 'Identificador precio, operador *, apertura (, identificador adultos, operador +, número 2 y cierre ). Obtengo siete unidades. Los paréntesis sí cuentan porque cambian el agrupamiento.'
  },
  {
    id: 'compiladores-arbol', grupo: 'Compiladores e intérpretes', titulo: 'El árbol que decide qué calcular primero',
    idea: 'Un árbol de sintaxis representa cómo se agrupan las operaciones. Las hojas guardan valores y los nodos internos combinan resultados. Para evaluar, resuelve primero los hijos de cada nodo.',
    ejemplo: [
      'En 8 + 3 * 2, la multiplicación tiene mayor prioridad. La raíz es + y sus hijos son 8 y el subárbol 3 * 2.',
      'Calcula 3 * 2 = 6 y luego 8 + 6 = 14. La raíz se evalúa al final.',
      'En (8 + 3) * 2 la raíz cambia a *. Su hijo izquierdo vale 11 y el derecho vale 2. El resultado pasa a 22.'
    ],
    pregunta: '¿Qué operación queda en la raíz de (6 + 2) * (9 - 4)?',
    opciones: ['La suma', 'La resta', 'La multiplicación'], correcta: 2,
    razon: 'Las dos operaciones entre paréntesis producen 8 y 5. La multiplicación combina esos dos resultados y devuelve 40.',
    practica: 'Escribe dos árboles para 20 - 5 - 3 cambiando los paréntesis. Evalúalos y explica por qué importa el orden.',
    modelo: 'En (20 - 5) - 3 el hijo izquierdo vale 15 y obtengo 12. En 20 - (5 - 3) el hijo derecho vale 2 y obtengo 18. La resta no es asociativa.'
  },
  {
    id: 'datos-granularidad', grupo: 'Ingeniería de datos', titulo: '¿Cuentas ventas o pasajeros?',
    idea: 'La granularidad describe qué representa una fila. Antes de sumar columnas, identifica la unidad de cada tabla. Al unir una venta con sus pasajeros, el importe total se repite una vez por persona.',
    ejemplo: [
      'La venta A cuesta $60.000 y cubre tres pasajeros. La venta B cuesta $20.000 y cubre uno. Ingresaron $80.000.',
      'Una unión por pasajero produce tres filas con $60.000 y una con $20.000. Sumarlas da $200.000, porque la venta A se contó tres veces.',
      'Suma los importes en la tabla de ventas. Para el número de pasajeros cuenta las filas de la otra tabla. Reporta dos ventas y cuatro pasajeros.'
    ],
    pregunta: 'Dos ventas distintas cuestan $30.000 cada una. ¿Qué método conserva ambas sin duplicarlas?',
    opciones: ['Sumar una vez por identificador de venta', 'Sumar únicamente importes distintos', 'Sumar cada fila de pasajero'], correcta: 0,
    razon: 'El identificador reconoce la venta. Dos ventas pueden compartir importe. Eliminar importes repetidos borraría una operación legítima.',
    practica: 'La venta X incluye dos pasajeros por $40.000 en total. La Y incluye tres por $90.000 en total. Calcula ingresos y precio medio por pasajero.',
    modelo: 'Sumo $40.000 + $90.000 = $130.000. Viajan 2 + 3 = 5 personas. Divido el ingreso total entre cinco y obtengo $26.000 por pasajero.'
  },
  {
    id: 'datos-eventos', grupo: 'Ingeniería de datos', titulo: 'El viaje que llegó al informe de ayer',
    idea: 'La hora del evento dice cuándo ocurrió algo. La hora de llegada dice cuándo lo recibió el sistema. Para que un informe sea reproducible, define qué reloj usa y cómo admite correcciones.',
    ejemplo: [
      'El conductor registra una salida el lunes a las 23:58 sin conexión. El equipo envía el registro el martes a las 00:05, en la misma zona horaria.',
      'Si el informe cuenta salidas por día de viaje, asigna el registro al lunes. Si mide actividad del receptor, cuenta la llegada el martes.',
      'Actualiza el lunes usando el identificador del evento. Si llega dos veces el mismo mensaje, conserva una sola salida.'
    ],
    pregunta: '¿Qué campo permite reconstruir cuántos buses salieron el lunes aunque los mensajes se retrasaran?',
    opciones: ['Fecha de recepción', 'Fecha de salida en la zona del viaje', 'Fecha de la última consulta'], correcta: 1,
    razon: 'El día de salida se determina por el momento del viaje. Los otros relojes dependen de la red o de quien consulta.',
    practica: 'El informe preliminar muestra 46 salidas. Después llegan los mensajes A, A y B del mismo día. Ambos identificadores eran nuevos. Corrige el informe.',
    modelo: 'Agrupo por identificador. A añade una salida y B añade otra. El nuevo total es 48. Registro la hora de revisión y verifico que repetir la carga conserve 48.'
  },
  {
    id: 'gestion-flujo', grupo: 'Gestión de proyectos', titulo: 'Terminar antes de empezar más',
    idea: 'El trabajo en curso reúne tareas empezadas y aún sin terminar. Un límite hace visible dónde se acumula la espera. Cuando se llena una etapa, ayuda a terminar lo que ya entró.',
    ejemplo: [
      'El tablero muestra dos cambios en desarrollo y tres esperando revisión. La revisión admite como máximo tres.',
      'Una persona termina otro cambio. Antes de abrir una tarea nueva, ayuda a repetir las pruebas de uno de los pendientes.',
      'Una revisión termina y se libera un lugar. Entra el cambio listo. La próxima semana compara el tiempo desde el inicio hasta la entrega.'
    ],
    pregunta: 'Cinco tareas esperan pruebas, el límite acordado es cinco y hay una persona disponible. ¿Qué reduce directamente la cola?',
    opciones: ['Abrir dos tareas nuevas', 'Subir el límite a diez', 'Completar una prueba pendiente'], correcta: 2,
    razon: 'Completar una prueba libera un lugar. Elevar el límite permite acumular más y empezar trabajo añade demanda futura.',
    practica: 'El lunes hay cuatro tareas en revisión. Entran tres y salen cinco durante el día. ¿Cuántas quedan? ¿Puedes saber cuánto esperó cada una?',
    modelo: 'Quedan 4 + 3 - 5 = 2. Los totales no muestran cuánto esperó cada tarea. Para medirlo necesito la hora de entrada y salida de cada una.'
  },
  {
    id: 'gestion-alcance', grupo: 'Gestión de proyectos', titulo: 'Entregar una función de principio a fin',
    idea: 'Una entrega vertical cubre un recorrido pequeño pero utilizable. Incluye interfaz, reglas y almacenamiento cuando hacen falta. Así puedes observar si la función resuelve el problema antes de ampliarla.',
    ejemplo: [
      'El equipo quiere permitir cambios de fecha para diez operadores. Empieza con un operador, un pasajero y viajes de igual precio.',
      'La pantalla ofrece fechas, el servidor comprueba cupo y guarda el cambio. Si se acaba el cupo, conserva el viaje original.',
      'Pide a tres personas que cambien su reserva. Observa dónde dudan antes de añadir diferencias de precio y viajes con conexiones.'
    ],
    pregunta: '¿Qué primera entrega permite probar si alguien logra descargar su boleto?',
    opciones: ['Descarga completa de un boleto sencillo', 'Diseños de todas las pantallas sin descarga', 'Una tabla nueva sin acceso desde la aplicación'], correcta: 0,
    razon: 'La descarga completa permite observar si la persona encuentra, obtiene y abre el archivo. Las piezas aisladas no cubren el recorrido.',
    practica: 'Recorta una función de avisos de retrasos a una primera versión útil. Incluye un criterio para aceptarla.',
    modelo: 'Empiezo con avisos dentro de la aplicación para una ruta. Cuando el operador cambia la salida de las 14:00 a las 14:30, el pasajero con reserva ve ambas horas. Quien viaja en otra ruta no recibe ese aviso.'
  },
  {
    id: 'etica-minimizacion', grupo: 'Ética tecnológica', titulo: 'Preguntar solo lo necesario',
    idea: 'Antes de añadir un dato al formulario, escribe qué decisión permite tomar. Si el objetivo puede lograrse con información menos detallada, compara las alternativas desde la perspectiva de quien entrega los datos.',
    ejemplo: [
      'La empresa quiere saber en qué franjas se usa más una ruta. Una propuesta guarda el nombre y la ubicación exacta de cada viajero.',
      'Para contar salidas por hora bastan la ruta, la franja y la cantidad. El informe no necesita nombres ni coordenadas.',
      'Evita publicar desgloses que permitan reconocer a un viajero único en una ruta poco frecuente. Considera agrupar varias franjas.'
    ],
    pregunta: 'Para contar búsquedas por destino en una semana, ¿qué conjunto mínimo permite armar el resumen?',
    opciones: ['Nombre, destino y teléfono', 'Semana, destino y cantidad de búsquedas', 'Destino y dirección de cada persona'], correcta: 1,
    razon: 'El resumen necesita conocer el periodo, la categoría y el conteo. El contacto personal no ayuda a calcular esa cifra.',
    practica: 'Diseña una encuesta para saber si fue fácil encontrar el botón de descarga. Elige dos datos y descarta uno.',
    modelo: 'Pregunto si se encontró el botón y en qué tipo de dispositivo se intentó. Comparo la proporción de éxito por dispositivo. Descarto el número de documento porque no ayuda a valorar la interfaz.'
  },
  {
    id: 'etica-sesgo', grupo: 'Ética tecnológica', titulo: '¿A quién deja fuera el promedio?',
    idea: 'Una cifra global mezcla grupos de tamaños distintos. Comparar tasas por contexto ayuda a localizar barreras. Una diferencia observada orienta la investigación pero por sí sola no identifica la causa.',
    ejemplo: [
      'En computador, 90 de 100 personas descargan el boleto. En teléfonos sencillos lo logran 5 de 10.',
      'El total es 95 de 110, cerca del 86 %. Por separado aparecen tasas del 90 % y del 50 %. El grupo pequeño pesa poco en el total.',
      'Observa sesiones de ambos grupos con permiso. Comprueba si falla la descarga o si el botón queda fuera de la pantalla. Amplía la muestra antes de generalizar.'
    ],
    pregunta: '¿Qué puedes concluir directamente de una diferencia de 40 puntos porcentuales entre los grupos observados?',
    opciones: ['El dispositivo causó todos los fallos', 'Cada teléfono fallará la mitad de las veces', 'En la muestra hubo una brecha que merece investigación'], correcta: 2,
    razon: 'La comparación describe lo observado. También podrían influir la conexión o la experiencia de uso. Necesitas más evidencia para distinguir causas.',
    practica: 'De 80 personas con conexión estable terminan 72. Con conexión intermitente terminan 12 de 20. Calcula la brecha y plantea una prueba.',
    modelo: 'Las tasas son 90 % y 60 %. La brecha es de 30 puntos porcentuales. Repito la misma tarea en el mismo teléfono con dos condiciones de red y observo si se pierde el avance.'
  },
  {
    id: 'mantenimiento-refactor', grupo: 'Mantenimiento de software', titulo: 'Cambiar la estructura sin alterar resultados',
    idea: 'Refactorizar significa cambiar la estructura interna conservando el comportamiento observable. Antes de tocar código antiguo, registra qué hace con ejemplos representativos y distingue los errores conocidos.',
    ejemplo: [
      'Dos pantallas forman códigos de reserva añadiendo ceros hasta completar seis dígitos. Una tercera pantalla necesita la misma regla.',
      'Registra que 7 se muestra como 000007 y 123456 conserva sus seis dígitos. Revisa también el comportamiento con entradas inválidas.',
      'Extrae una función compartida y cambia una pantalla a la vez. Compara los textos anteriores y actuales. Acuerda por separado cualquier cambio de regla.'
    ],
    pregunta: '¿Qué modificación conserva el comportamiento que ya usa la gente?',
    opciones: ['Extraer el formateo manteniendo los seis dígitos', 'Mostrar cinco dígitos para ahorrar espacio', 'Quitar los ceros iniciales'], correcta: 0,
    razon: 'Solo la extracción mantiene los valores visibles. Las otras propuestas cambian los códigos que las personas copian y comparan.',
    practica: 'Dos pantallas presentan horas en formato de 24 horas. Propón cuatro casos para extraer el formateo a una sola función.',
    modelo: 'Compruebo 00:00, 09:05, 12:00 y 23:59. Cubren medianoche, ceros iniciales, mediodía y fin del día. Comparo ambos formatos antes y después en cada pantalla.'
  },
  {
    id: 'mantenimiento-incidente', grupo: 'Mantenimiento de software', titulo: 'De un incidente a una prueba permanente',
    idea: 'Un informe de incidente separa síntomas, evidencia y causas comprobadas. Convierte cada corrección en una acción observable con responsable y una forma de verificarla.',
    ejemplo: [
      'A las 08:10 llegan avisos de boletos duplicados. El registro muestra dos solicitudes con la misma referencia separadas por cinco segundos.',
      'En un entorno de prueba reproduce una respuesta perdida. El segundo intento crea otra reserva. Confirma el defecto contando los registros.',
      'Tras corregir el manejo de reintentos, conserva el caso automático. Revisa también que dos compras distintas sigan generando dos boletos.'
    ],
    pregunta: '¿Qué evidencia muestra mejor que la corrección resolvió el caso reproducido?',
    opciones: ['Que se publicó la nueva versión', 'Que la misma secuencia ahora deja una sola reserva', 'Que nadie informó errores en cinco minutos'], correcta: 1,
    razon: 'Repetir la secuencia que antes fallaba permite comparar el resultado. Publicar o dejar de recibir avisos no demuestra que se haya ejercitado ese caso.',
    practica: 'Proyecto final. Un bus tiene un último puesto y dos personas intentan comprarlo. Propón una regla, una prueba, un mensaje y una señal de seguimiento.',
    modelo: 'Inventario confirma el puesto a una sola reserva mediante una operación atómica. Lanzo dos solicitudes distintas al mismo tiempo y compruebo una confirmación, un rechazo y cero puestos libres. A quien no consiguió el puesto le ofrezco otra salida. Registro cuántos viajes tienen más reservas confirmadas que puestos y espero cero.'
  }
];
