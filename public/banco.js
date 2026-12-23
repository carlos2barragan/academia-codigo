(() => {
  const banco = [
    {
      tema: "Python",
      nivel: "Inicial",
      titulo: "Última venta",
      pregunta: "¿Qué imprime el programa?",
      codigo: "ventas = [12, 4, 8]\nprint(ventas[-1])",
      opciones: ["8","12","IndexError"],
      correcta: 0,
      pista: "Piensa desde el final de la lista.",
      explicacion: "El índice −1 devuelve el último elemento de una secuencia no vacía."
    },
    {
      tema: "Python",
      nivel: "Inicial",
      titulo: "Clientes únicos",
      pregunta: "¿Cuántos identificadores quedan?",
      codigo: "print(len(set([5, 7, 5])))",
      opciones: ["3","2","1"],
      correcta: 1,
      pista: "Un conjunto elimina duplicados.",
      explicacion: "El 5 aparece dos veces y se almacena una sola vez. Quedan 5 y 7."
    },
    {
      tema: "Python",
      nivel: "Intermedio",
      titulo: "Precios con descuento",
      pregunta: "¿Qué lista genera la expresión?",
      codigo: "[p - 2 for p in [10, 12, 20] if p != 12]",
      opciones: ["[8, 10, 18]","[10, 18]","[8, 18]"],
      correcta: 2,
      pista: "El filtro se evalúa antes de restar.",
      explicacion: "Solo pasan 10 y 20 porque la condición excluye el 12. Después se restan dos unidades."
    },
    {
      tema: "Python",
      nivel: "Intermedio",
      titulo: "Claves ausentes",
      pregunta: "¿Qué imprime el segundo acceso?",
      codigo: "datos = {\"edad\": None}\nprint(datos.get(\"peso\", 10))\nprint(datos.get(\"edad\", 10))",
      opciones: ["None","10","KeyError"],
      correcta: 0,
      pista: "Distingue una clave ausente de un valor nulo.",
      explicacion: "get usa el valor alternativo solo si falta la clave. Aquí la clave existe y contiene None."
    },
    {
      tema: "Python",
      nivel: "Avanzado",
      titulo: "Historial compartido",
      pregunta: "¿Qué imprime la segunda llamada?",
      codigo: "def guardar(n, historial=[]):\n    historial.append(n)\n    return historial\nguardar(1)\nprint(guardar(2))",
      opciones: ["[2]","[1, 2]","[]"],
      correcta: 1,
      pista: "¿Cuándo se evalúa el argumento por defecto?",
      explicacion: "La lista se crea al definir la función. Usa None y crea una lista dentro para separar las llamadas."
    },
    {
      tema: "Python",
      nivel: "Avanzado",
      titulo: "Generador agotado",
      pregunta: "¿Cuál es la salida?",
      codigo: "g = (x for x in [1, 2, 3])\nprint(sum(g), sum(g))",
      opciones: ["6 6","0 6","6 0"],
      correcta: 2,
      pista: "La primera suma consume elementos.",
      explicacion: "Un generador avanza hasta agotarse. La segunda suma recibe una secuencia vacía y devuelve cero."
    },
    {
      tema: "SQL",
      nivel: "Inicial",
      titulo: "Productos disponibles",
      pregunta: "¿Qué cláusula deja únicamente productos con existencias positivas?",
      codigo: "SELECT nombre FROM productos",
      opciones: ["ORDER BY stock","WHERE stock > 0","GROUP BY stock"],
      correcta: 1,
      pista: "Hay que filtrar filas individuales.",
      explicacion: "WHERE evalúa la condición para cada producto antes de agrupar."
    },
    {
      tema: "SQL",
      nivel: "Inicial",
      titulo: "Datos incompletos",
      pregunta: "¿Qué pares devuelve la consulta con tres filas y un correo nulo?",
      codigo: "SELECT COUNT(*), COUNT(email) FROM clientes",
      opciones: ["3 y 2","2 y 3","3 y 3"],
      correcta: 0,
      pista: "Observa qué columna recibe COUNT.",
      explicacion: "COUNT(*) cuenta todas las filas. COUNT(email) omite las que tienen email nulo."
    },
    {
      tema: "SQL",
      nivel: "Intermedio",
      titulo: "Clientes frecuentes",
      pregunta: "¿Cómo filtras los grupos de cinco o más compras?",
      codigo: "SELECT cliente, COUNT(*) FROM compras GROUP BY cliente",
      opciones: ["WHERE COUNT(*) >= 5","LIMIT 5","HAVING COUNT(*) >= 5"],
      correcta: 2,
      pista: "Necesitas el resultado agregado.",
      explicacion: "HAVING se aplica a los grupos formados y permite usar COUNT."
    },
    {
      tema: "SQL",
      nivel: "Intermedio",
      titulo: "Facturas pendientes",
      pregunta: "¿Qué condición selecciona las facturas sin fecha de pago?",
      opciones: ["pago = NULL","pago IS NULL","pago <> NULL"],
      correcta: 1,
      pista: "NULL representa información ausente.",
      explicacion: "Una comparación ordinaria con NULL produce un valor desconocido. IS NULL comprueba su ausencia."
    },
    {
      tema: "SQL",
      nivel: "Avanzado",
      titulo: "Ranking con empates",
      pregunta: "¿Qué posiciones reciben las puntuaciones 90, 90 y 80?",
      codigo: "SELECT DENSE_RANK() OVER (ORDER BY puntos DESC) FROM resultados",
      opciones: ["1, 1, 2","1, 2, 3","1, 1, 3"],
      correcta: 0,
      pista: "DENSE_RANK no deja huecos entre grupos.",
      explicacion: "Las dos puntuaciones de 90 comparten la primera posición y la de 80 ocupa la siguiente."
    },
    {
      tema: "SQL",
      nivel: "Avanzado",
      titulo: "Índice para pedidos",
      pregunta: "En PostgreSQL, ¿qué índice B-tree permite buscar por cliente y recorrer sus pedidos ya ordenados por fecha descendente?",
      codigo: "SELECT * FROM pedidos WHERE cliente = 12 ORDER BY fecha DESC LIMIT 5",
      opciones: ["(importe)","(fecha, importe)","(cliente, fecha DESC)"],
      correcta: 2,
      pista: "Empieza con la columna comparada por igualdad.",
      explicacion: "Al fijar cliente, la segunda columna entrega sus fechas en el orden solicitado, evitando un ordenamiento extra si se usa ese recorrido."
    },
    {
      tema: "NoSQL",
      nivel: "Inicial",
      titulo: "Catálogo flexible",
      pregunta: "¿Qué modelo permite guardar un producto con atributos anidados como color y talla en un único documento?",
      opciones: ["Documental","Grafo de enlaces sin propiedades","Cola de mensajes"],
      correcta: 0,
      pista: "Imagina un objeto JSON.",
      explicacion: "Una base documental permite incluir objetos anidados y variar atributos entre productos."
    },
    {
      tema: "NoSQL",
      nivel: "Inicial",
      titulo: "Consulta de caché",
      pregunta: "¿Qué modelo encaja con recuperar un resultado a partir de una clave exacta?",
      opciones: ["Grafo de rutas","Serie temporal por intervalo","Clave-valor"],
      correcta: 2,
      pista: "Recuerda el funcionamiento de un diccionario.",
      explicacion: "Un almacén clave-valor permite asociar un resultado a un identificador y consultarlo directamente."
    },
    {
      tema: "NoSQL",
      nivel: "Intermedio",
      titulo: "Carrito de compras",
      pregunta: "En MongoDB, ¿cómo actualizarías un contador en un documento sin leerlo primero en la aplicación?",
      codigo: "db.productos.updateOne({_id: 3}, {$inc: {ventas: 1}})",
      opciones: ["findOne y luego reemplazar todo","updateOne con $inc","deleteOne"],
      correcta: 1,
      pista: "Busca una operación de incremento.",
      explicacion: "$inc aplica la suma en el servidor como parte de una actualización atómica de un documento."
    },
    {
      tema: "NoSQL",
      nivel: "Intermedio",
      titulo: "Caché temporal",
      pregunta: "¿Cómo haces que una clave de Redis caduque automáticamente después de 60 segundos?",
      opciones: ["EXPIRE producto:8 60","GET producto:8","PERSIST producto:8"],
      correcta: 0,
      pista: "El tiempo de vida se puede expresar en segundos.",
      explicacion: "EXPIRE establece la caducidad en segundos para una clave existente. PERSIST quita esa caducidad."
    },
    {
      tema: "NoSQL",
      nivel: "Avanzado",
      titulo: "Partición saturada",
      pregunta: "Una tienda distribuye escrituras por país y el 99 % corresponde a un solo país. ¿Qué revisarías para repartir la carga?",
      opciones: ["El color del panel","La longitud de la descripción","La distribución de la clave de partición"],
      correcta: 2,
      pista: "Busca qué concentra las escrituras.",
      explicacion: "Una clave con mayor dispersión puede repartir la actividad. Comprueba también el coste de las consultas por país antes de cambiar el diseño."
    },
    {
      tema: "NoSQL",
      nivel: "Avanzado",
      titulo: "Lectura atrasada",
      pregunta: "Una réplica asíncrona devuelve el valor anterior justo después de una escritura. ¿Qué explica ese resultado?",
      opciones: ["Faltan campos anidados","Retraso de replicación","Hay demasiadas columnas"],
      correcta: 1,
      pista: "La confirmación puede llegar antes de la réplica.",
      explicacion: "La réplica puede estar aplicando cambios pendientes. Si necesitas leer tu escritura, elige una lectura con esa garantía."
    },
    {
      tema: "JavaScript",
      nivel: "Inicial",
      titulo: "Sumas inesperadas",
      pregunta: "¿Qué devuelve la expresión?",
      codigo: "\"5\" + 2",
      opciones: ["7","\"52\"","NaN"],
      correcta: 1,
      pista: "Observa el tipo del primer operando.",
      explicacion: "Con una cadena, el operador + concatena ambos valores como texto."
    },
    {
      tema: "JavaScript",
      nivel: "Intermedio",
      titulo: "Copia superficial",
      pregunta: "¿Qué muestra la consola?",
      codigo: "const a = { item: { n: 1 } };\nconst b = { ...a };\nb.item.n = 4;\nconsole.log(a.item.n);",
      opciones: ["1","undefined","4"],
      correcta: 2,
      pista: "La expansión copia solo el primer nivel.",
      explicacion: "Ambos objetos siguen compartiendo el mismo objeto interno."
    },
    {
      tema: "JavaScript",
      nivel: "Avanzado",
      titulo: "Orden de ejecución",
      pregunta: "¿En qué orden aparecen las letras?",
      codigo: "console.log(\"A\");\nPromise.resolve().then(() => console.log(\"B\"));\nconsole.log(\"C\");",
      opciones: ["A C B","A B C","B A C"],
      correcta: 0,
      pista: "Una promesa resuelta todavía programa una microtarea.",
      explicacion: "Se ejecutan primero las dos instrucciones síncronas. Al terminar la pila se procesa el callback de la promesa."
    },
    {
      tema: "Git",
      nivel: "Inicial",
      titulo: "Archivos modificados",
      pregunta: "¿Qué comando resume los cambios preparados y pendientes del directorio de trabajo?",
      opciones: ["git log","git branch","git status"],
      correcta: 2,
      pista: "Busca el estado actual.",
      explicacion: "git status muestra cambios preparados, pendientes y archivos nuevos sin seguimiento."
    },
    {
      tema: "Git",
      nivel: "Intermedio",
      titulo: "Revisión previa",
      pregunta: "¿Cómo revisas el parche preparado para el siguiente commit?",
      opciones: ["git diff --staged","git diff","git log -1"],
      correcta: 0,
      pista: "Necesitas comparar el índice con HEAD.",
      explicacion: "La variante --staged muestra los cambios que se incluirían al confirmar el índice actual."
    },
    {
      tema: "Git",
      nivel: "Avanzado",
      titulo: "Encontrar una regresión",
      pregunta: "Tienes un commit bueno, otro malo y una prueba reproducible. ¿Qué herramienta permite acotar el origen por búsqueda binaria?",
      opciones: ["git annotate","git bisect","git tag"],
      correcta: 1,
      pista: "Puedes reducir el intervalo a la mitad en cada ronda.",
      explicacion: "git bisect selecciona revisiones intermedias para clasificarlas como buenas o malas hasta identificar el cambio."
    },
    {
      tema: "Pruebas",
      nivel: "Inicial",
      titulo: "Precio límite",
      pregunta: "Se ofrece envío gratis desde 100 unidades enteras. ¿Qué casos cubren ambos lados y el límite exacto?",
      opciones: ["10, 20, 30","99, 100, 101","101, 102, 103"],
      correcta: 1,
      pista: "Prueba el umbral y sus vecinos.",
      explicacion: "Estos tres casos detectan errores como utilizar mayor estricto en lugar de mayor o igual."
    },
    {
      tema: "Pruebas",
      nivel: "Intermedio",
      titulo: "Reloj inestable",
      pregunta: "Una prueba falla solo a medianoche porque usa la fecha actual. ¿Cómo la estabilizas?",
      opciones: ["Repetirla hasta que pase","Quitar la comprobación","Inyectar un reloj controlable"],
      correcta: 2,
      pista: "Controla la fuente de variabilidad.",
      explicacion: "Un reloj simulado permite repetir las mismas fechas y probar explícitamente el cambio de día."
    },
    {
      tema: "Pruebas",
      nivel: "Avanzado",
      titulo: "Contratos entre servicios",
      pregunta: "¿Qué prueba comprueba que una API mantiene los campos y tipos que espera otro servicio?",
      opciones: ["Prueba de contrato","Prueba de carga","Prueba visual"],
      correcta: 0,
      pista: "Piensa en el acuerdo entre consumidor y proveedor.",
      explicacion: "Un contrato registra las expectativas de intercambio y comprueba que el proveedor las cumple."
    },
    {
      tema: "Docker",
      nivel: "Inicial",
      titulo: "Imagen y ejecución",
      pregunta: "¿Qué es un contenedor en ejecución?",
      opciones: ["Una instancia activa de una imagen","Un archivo Dockerfile","Un registro de imágenes"],
      correcta: 0,
      pista: "Distingue la plantilla del proceso activo.",
      explicacion: "La imagen contiene los archivos base. El contenedor ejecuta el proceso a partir de esa imagen."
    },
    {
      tema: "Docker",
      nivel: "Intermedio",
      titulo: "Puertos publicados",
      pregunta: "¿A qué puerto del equipo local se conecta el navegador en este ejemplo?",
      codigo: "docker run -p 127.0.0.1:8080:80 nginx",
      opciones: ["80","443","8080"],
      correcta: 2,
      pista: "Lee el formato anfitrión:contenedor.",
      explicacion: "La publicación asocia el puerto local 8080 al puerto 80 del contenedor."
    },
    {
      tema: "Docker",
      nivel: "Avanzado",
      titulo: "Caché de compilación",
      pregunta: "¿Cómo evitas reinstalar dependencias de Node al cambiar únicamente un archivo fuente?",
      opciones: ["Copiar todo antes de npm ci","Copiar primero los manifiestos, ejecutar npm ci y luego copiar el código","Reconstruir siempre sin caché"],
      correcta: 1,
      pista: "El orden de las capas determina qué se reutiliza.",
      explicacion: "Si package.json y el archivo de bloqueo siguen iguales, la capa que instala dependencias puede reutilizarse."
    },
    {
      tema: "Nube",
      nivel: "Inicial",
      titulo: "Archivos públicos",
      pregunta: "¿Qué servicio encaja para almacenar imágenes independientes recuperadas por identificador?",
      opciones: ["Cola de tareas","Almacenamiento de objetos","Procesador de eventos"],
      correcta: 1,
      pista: "Cada imagen es una unidad independiente.",
      explicacion: "El almacenamiento de objetos admite archivos y sus metadatos bajo claves independientes."
    },
    {
      tema: "Nube",
      nivel: "Intermedio",
      titulo: "Picos de visitas",
      pregunta: "¿Qué mecanismo aumenta automáticamente la cantidad de instancias al crecer la demanda?",
      opciones: ["Escalado horizontal automático","Copia nocturna","Registro de errores"],
      correcta: 0,
      pista: "Se necesitan más réplicas.",
      explicacion: "El escalado horizontal ajusta la cantidad de instancias según métricas como la profundidad de una cola."
    },
    {
      tema: "Nube",
      nivel: "Avanzado",
      titulo: "Mensajes repetidos",
      pregunta: "Una cola entrega una tarea al menos una vez. ¿Cómo evitas acreditar dos veces el mismo abono en tu base de datos?",
      opciones: ["Esperar más entre entregas","Cambiar el identificador en cada reintento","Registrar un ID único y aplicar el abono en la misma transacción"],
      correcta: 2,
      pista: "La misma tarea puede volver a llegar.",
      explicacion: "La transacción enlaza el abono con su identificador único. Una entrega repetida detecta el registro existente y evita aplicar el cambio otra vez."
    },
    {
      tema: "Estructuras de datos",
      nivel: "Inicial",
      titulo: "Deshacer cambios",
      pregunta: "¿Qué estructura recupera primero la última acción guardada?",
      opciones: ["Cola FIFO","Conjunto","Pila"],
      correcta: 2,
      pista: "Piensa en platos apilados.",
      explicacion: "Una pila utiliza el orden LIFO. Lo último que entra es lo primero que sale."
    },
    {
      tema: "Estructuras de datos",
      nivel: "Intermedio",
      titulo: "Turnos de atención",
      pregunta: "¿Qué estructura conserva el orden de llegada y permite extraer por el frente sin desplazar todos los elementos en Python?",
      opciones: ["collections.deque con append y popleft","list con pop(0)","set con pop"],
      correcta: 0,
      pista: "Busca una cola de doble extremo.",
      explicacion: "deque admite inserción y extracción eficientes por los extremos. Una lista desplaza elementos al quitar el primero."
    },
    {
      tema: "Estructuras de datos",
      nivel: "Avanzado",
      titulo: "Ruta mínima",
      pregunta: "En un grafo sin pesos, ¿qué recorrido garantiza un camino con el menor número de aristas entre dos nodos conectados?",
      opciones: ["Profundidad primero sin retroceso","Anchura primero con cola","Elegir el vecino de menor ID"],
      correcta: 1,
      pista: "Visita todos los vecinos a una distancia antes de aumentar esa distancia.",
      explicacion: "La búsqueda en anchura recorre niveles. Guarda el predecesor al descubrir cada nodo para reconstruir la ruta."
    },
    {
      tema: "Agilidad",
      nivel: "Inicial",
      titulo: "Objetivo de la daily",
      pregunta: "¿Para qué sirve la reunión diaria de un equipo Scrum?",
      opciones: ["Para que cada persona informe a su jefe","Para que el equipo ajuste el plan del día hacia su objetivo","Para resolver en detalle todos los problemas técnicos"],
      correcta: 1,
      pista: "Dura 15 minutos y es del equipo.",
      explicacion: "La daily sirve para inspeccionar el avance hacia el objetivo del sprint y replanificar. Los temas largos se tratan después, con quien haga falta."
    },
    {
      tema: "Agilidad",
      nivel: "Inicial",
      titulo: "Historia bien escrita",
      pregunta: "¿Cuál es la mejor historia de usuario?",
      opciones: ["Crear la tabla direcciones","Hacer la pantalla azul con dos botones","Como cliente, quiero guardar mi dirección para no escribirla en cada compra"],
      correcta: 2,
      pista: "Busca quién, qué y para qué.",
      explicacion: "Una historia expresa una necesidad y su motivo. La solución técnica se decide después, en equipo."
    },
    {
      tema: "Agilidad",
      nivel: "Intermedio",
      titulo: "Columna llena",
      pregunta: "La columna «En revisión» llegó a su límite de 3. Acabas de terminar tu tarea. ¿Qué haces?",
      opciones: ["Ayudas a revisar una de las tres","Empiezas otra tarea para no estar parado","Subes el límite a 4"],
      correcta: 0,
      pista: "El límite existe para llamar la atención sobre el atasco.",
      explicacion: "El límite de trabajo en curso dirige el esfuerzo a terminar. Revisar libera un hueco y entrega antes."
    },
    {
      tema: "Agilidad",
      nivel: "Intermedio",
      titulo: "Urgencia en el sprint",
      pregunta: "A mitad del sprint, con la capacidad completa, llega algo más importante. ¿Qué es lo más razonable?",
      opciones: ["Añadirlo y trabajar el fin de semana","Acordar con el Product Owner qué sale para que entre","Rechazarlo siempre hasta el próximo sprint"],
      correcta: 1,
      pista: "La capacidad no crece por aceptar más trabajo.",
      explicacion: "El alcance del sprint se puede renegociar con el Product Owner sin poner en peligro el objetivo. Lo que no se puede es sumar sin quitar."
    },
    {
      tema: "Agilidad",
      nivel: "Avanzado",
      titulo: "Velocidad mal usada",
      pregunta: "La dirección quiere premiar al equipo con más puntos de historia por sprint. ¿Qué ocurrirá probablemente?",
      opciones: ["Los equipos entregarán más valor","La calidad subirá por la competencia","Las estimaciones se inflarán y dejarán de servir"],
      correcta: 2,
      pista: "¿Quién decide cuántos puntos vale cada tarea?",
      explicacion: "Los puntos son relativos a cada equipo. Si se premian, se inflan: cuando una medida se convierte en objetivo, deja de ser una buena medida."
    },
    {
      tema: "Agilidad",
      nivel: "Avanzado",
      titulo: "Fecha inamovible",
      pregunta: "La fecha no se puede mover y no llegáis con todo. ¿Qué ajustas primero?",
      opciones: ["El alcance: entregar antes lo imprescindible","Las pruebas: hacerlas después de publicar","El equipo: añadir cinco personas la última semana"],
      correcta: 0,
      pista: "Fecha, alcance, calidad y personas: ¿cuál cede con menos daño?",
      explicacion: "Con la fecha fija, lo más seguro es reducir el alcance por prioridad. Recortar calidad aplaza el coste y añadir gente tarde suele retrasar más."
    }
  ];

  if (typeof window !== 'undefined') window.bancoForja = banco;
  if (typeof module !== 'undefined') module.exports = banco;
})();
