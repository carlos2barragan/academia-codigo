// Metodologías ágiles: situaciones de equipo en las que hay que decidir, no recitar definiciones.
const { idea, error, rama, turno, J, I, S } = require('./formato');

module.exports = [
  {
    id: 'urgencia-sprint', tema: 'agil', titulo: 'Una urgencia a mitad del sprint', modos: ['charla'],
    contexto: 'Tu equipo trabaja en sprints de dos semanas. Es miércoles de la primera semana.',
    turnos: [
      turno('urgente', J, 'El director comercial te escribe directamente: necesita un informe nuevo para el viernes. El sprint ya está lleno. ¿Qué haces?', [
        idea('dueno', J, 'criterio', 'Llevar la decisión al Product Owner', 'product owner|\\bpo\\b|dueno del producto|responsable del producto|prioriz|prioridad', 'hablar(?:lo)? con (?:quien|el|mi|la)|quien decide|no (?:lo )?decid|el equipo', 'Si cada persona acepta encargos por su cuenta, nadie sabe en qué trabaja el equipo ni por qué.', '¿Quién debería decidir si ese informe es más importante que lo que ya estaba planificado?'),
        idea('cambio', J, 'logica', 'Si algo entra, algo sale', 'a cambio|capacidad|alcance|sacar|intercambi|reemplaz|negoci', 'quitar (?:algo|otra|una)|dejar (?:algo|otra|una)|que (?:sale|dejamos|quitamos)|en lugar de', 'El tiempo no crece. Aceptar sin quitar nada significa que algo fallará, sin decir qué.', 'El sprint está lleno. Si aceptas el informe, ¿qué ocurre con lo demás?'),
        idea('necesidad', I, 'problemas', 'Preguntar qué necesita de verdad y para qué', 'para que (?:lo|necesita|quiere)|necesidad|objetivo|version (?:minima|reducida|sencilla)|minimo|mvp', 'que (?:necesita|quiere) (?:de verdad|realmente)|algo mas (?:simple|sencillo)|basta(?:ria)? con|preguntar(?:le)? (?:para|que|por)', 'Quizá basta una consulta de diez minutos en lugar de un informe automático.', '¿Qué le preguntarías antes de estimar el informe?'),
        idea('objetivo', S, 'criterio', 'Proteger el objetivo del sprint', 'objetivo del sprint|sprint goal|meta del sprint', 'lo que (?:prometimos|nos comprometimos)|la meta', 'El plan puede cambiar durante el sprint; lo que se protege es el objetivo.', 'Si entra el informe, ¿seguís pudiendo cumplir el objetivo del sprint? ¿Cómo lo decides?'),
      ], {
        errores: [error('callar', '(?:lo haria|hacerlo|trabajar) (?:en |por )?(?:la noche|las noches|el fin de semana|horas extra)', 'Trabajar a escondidas oculta el problema: la próxima urgencia llegará igual y el equipo no lo sabrá.')],
        pistas: ['¿Es una decisión tuya?', 'Imagina una maleta llena: ¿cómo metes unos zapatos más?', '¿Sabes qué va a hacer con el informe el viernes?'],
        respuesta: 'Le agradecería el aviso y le preguntaría para qué lo necesita, porque quizá baste una versión reducida. Después lo llevaría al Product Owner, que es quien prioriza. Le mostraría que el sprint está lleno: si entra el informe, hay que sacar otra tarea de tamaño parecido. Y comprobaría que seguimos cumpliendo el objetivo del sprint.',
        porque: 'No rechazas ni aceptas a ciegas: haces visible el coste y dejas que decida quien debe.',
        alternativas: [['Decir que sí y callarte', 'El sprint falla y nadie entiende por qué.'], ['Decir «no, el sprint está cerrado»', 'Usas el proceso como muro. Quizá el informe valga más que lo planificado.']],
        ejemplo: '«Podemos tenerlo el viernes si el filtro de búsqueda pasa al sprint siguiente. ¿Cuál prefieres?»',
        analogia: 'Una maleta llena: para meter unos zapatos, sacas otra cosa.',
        decir: '«Aclaro la necesidad, muestro qué tendría que salir y dejo que priorice el Product Owner.»',
      }),
      turno('siempre', J, 'Resulta que ocurre en todos los sprints: siempre entran tres o cuatro urgencias y nunca termináis lo planificado. ¿Qué propondrías?', [
        idea('datos', J, 'problemas', 'Registrar las urgencias para ver el patrón', 'medir|registr|datos|cuant[ao]s|patron|de donde vienen|histor|causa', 'apuntar|anotar|contar(?:las)?|ver (?:por que|quien|cuales)', 'Con datos, la conversación pasa de «nos interrumpen mucho» a «perdemos un 30 % en soporte».', '¿Cómo demostrarías que las urgencias son un problema y no una sensación?'),
        idea('reserva', J, 'criterio', 'Reservar capacidad para lo imprevisto', 'reserv|margen|colchon|capacidad|buffer|planificar menos|\\d+ ?%', 'dejar (?:un )?(?:hueco|espacio|tiempo)|no llenar(?:lo)?|menos tareas', 'Si cada sprint llegan urgencias, son parte del trabajo previsible.', 'Si sabes que cada sprint entran tres urgencias, ¿por qué planificas como si no fueran a llegar?'),
        idea('flujo', I, 'tecnico', 'Valorar Kanban o una persona de guardia', 'kanban|wip|flujo continuo|guardia|rotar|rotativ|turno', 'una persona (?:para|que)|alguien (?:para|que) (?:atienda|se encargue)|sin sprints', 'Si el trabajo llega sin avisar, un flujo con límites encaja mejor que un plan cerrado.', '¿Encaja un plan de dos semanas en un equipo que vive de lo que llega cada día?'),
      ], {
        errores: [error('prohibir', '(?:prohibir|rechazar|no aceptar) (?:todas )?(?:las )?urgencias', 'Algunas son reales, como una caída. Hace falta un criterio, no una prohibición.')],
        pistas: ['¿Cuántas fueron el mes pasado y de quién?', '¿Es imprevisto algo que pasa siempre?', '¿Tiene que atenderlas todo el equipo a la vez?'],
        respuesta: 'Primero registraría las urgencias durante dos sprints: cuántas son, de dónde vienen y cuánto cuestan. Con esos datos reservaría un margen, por ejemplo un 25 % de la capacidad. También pondría una persona de guardia rotativa para que el resto no se interrumpa. Si la mayoría del trabajo llega sin avisar, propondría pasar a Kanban.',
        porque: 'Adapta el proceso a la realidad del equipo, con datos.',
        alternativas: [['Pedir más esfuerzo', 'La carga sigue ahí y el equipo se quema.'], ['Alargar el sprint', 'Con más semanas entran más urgencias.']],
        ejemplo: 'Últimos 4 sprints: 14 urgencias, 11 de soporte. Se reserva un 25 % y una persona rota cada semana.',
        analogia: 'Un hospital no programa el quirófano al 100 %: sabe que habrá urgencias.',
        decir: '«Lo que pasa en cada sprint no es imprevisto. Lo mido, reservo capacidad y adapto el método.»',
      }),
    ],
  },
  {
    id: 'tablero-atascado', tema: 'agil', titulo: 'Todo empezado y nada terminado', modos: ['charla'],
    contexto: 'Un equipo de cinco personas tiene 14 tareas «En curso» y 9 «En revisión». En dos semanas solo entregó una.',
    turnos: [
      turno('atasco', J, 'Todos trabajan mucho y, aun así, no se entrega casi nada. ¿Qué ves en ese tablero y qué cambiarías?', [
        idea('muchas', J, 'logica', 'Ver que hay demasiado trabajo a medias', 'demasiad|a medias|en paralelo|multitarea|wip|cambio de contexto|cuello de botella|atasc', 'muchas (?:cosas|tareas)|a la vez|empieza(?:n)? (?:y no|sin)|sin (?:acabar|terminar)', 'Cada persona salta entre tres tareas. Cada salto cuesta tiempo y retrasa todas.', 'Son cinco personas y 23 tareas abiertas. ¿Qué te dice esa división?'),
        idea('limite', J, 'tecnico', 'Limitar el trabajo en curso', 'limit|wip|maximo', 'no empezar|terminar (?:antes|primero|lo)|acabar (?:antes|primero|lo)|menos (?:cosas|tareas)', 'Un límite obliga a terminar antes de empezar. Lo entregado sirve; lo empezado, no.', '¿Qué regla impediría que alguien empezara la tarea número 24?'),
        idea('revision', J, 'problemas', 'Desatascar la revisión entre todos', 'revis(?:ar|ion|iones)|code review|pull request|ayudar', 'echar una mano|entre todos|los que (?:estan|esten) libres', 'Nueve tareas esperan solo que alguien las mire. Es la forma más rápida de entregar algo.', '¿Qué nueve tareas están más cerca de llegar al cliente?'),
        idea('tiempo', I, 'criterio', 'Medir el tiempo de ciclo', 'tiempo de ciclo|cycle time|lead time|metric|medir|throughput', 'cuanto (?:tarda|pasa)|cuantos dias', 'Estar ocupado no es avanzar. Cuánto tarda una tarea en llegar al cliente sí lo mide.', '¿Con qué número demostrarías dentro de un mes que ha mejorado?'),
      ], {
        errores: [error('gente', '(?:contratar|anadir|meter|poner) (?:a )?(?:mas )?(?:gente|personas|programadores|desarrolladores)', 'Más personas abrirían más tareas. El atasco está en terminar, no en empezar.')],
        pistas: ['Divide las tareas abiertas entre las personas.', '¿Qué columna está más cerca de «Hecho»?', '¿Quién decide si se empieza algo nuevo?'],
        respuesta: 'Veo demasiado trabajo a medias: 23 tareas para cinco personas, y un cuello de botella en la revisión. Primero dejaría de empezar cosas y revisaríamos entre todos lo que espera. Después pondría un límite, por ejemplo cinco en curso y tres en revisión. Mediría el tiempo de ciclo para comprobar que mejora.',
        porque: 'Se centra en terminar, que es lo que da valor, y pone una regla para que no se repita.',
        alternativas: [['Pedir que trabajen más deprisa', 'Ya están ocupados: el problema es el reparto, no el esfuerzo.'], ['Nombrar a una sola persona para revisar', 'Ella pasa a ser el atasco.']],
        ejemplo: 'Tiempo de ciclo: de 16 días a 5, con las mismas personas.',
        analogia: 'Una autopista llena: si dejas entrar más coches, todos van más despacio.',
        decir: '«Hay mucho empezado y poco terminado. Limito el trabajo en curso y vacío primero la revisión.»',
      }),
      turno('resistencia', I, 'Pones el límite y un compañero protesta: «Estoy parado porque la columna está llena. Esto es perder el tiempo». ¿Qué le contestas?', [
        idea('ayudar', I, 'problemas', 'Proponerle ayudar a terminar otra tarea', 'ayud|revis|pareja|pair|prob(?:ar|ando)|desbloque|colabor', 'echar una mano|con otra persona|terminar (?:la|lo) de', 'El límite no pide parar: pide mover lo que ya está cerca del final.', 'La columna de revisión está llena. ¿Qué podría hacer ahora mismo, aparte de esperar?'),
        idea('global', I, 'logica', 'Explicar que se optimiza el equipo, no a una persona', 'equipo|flujo|en conjunto|global|ocupad|entreg', 'todos|no (?:cada uno|uno solo)|llegue (?:antes )?al cliente', 'Una persona al 100 % puede retrasar a todos si produce trabajo que nadie puede revisar.', '¿Es mejor que todos estén ocupados o que salgan más tareas?'),
        idea('escuchar', S, 'criterio', 'Escuchar y revisar el límite con datos', 'escuch|ajustar|experiment|retro|revisar el limite|quiza el limite|datos', 'puede (?:que )?(?:tener|tenga) razon|probar(?:lo)? (?:dos|unas|un)|preguntar(?:le)?', 'El límite es una hipótesis. Quizá tres es poco, y su queja es información.', '¿Y si tiene razón y el límite está mal puesto? ¿Cómo lo sabrías?'),
      ], {
        errores: [error('norma', '(?:porque )?(?:es la norma|son las reglas|lo dice (?:kanban|scrum|el metodo))', 'Apelar a la norma no convence. Explica qué problema evita.')],
        pistas: ['¿Está parado o hay algo que terminar?', '¿Qué ocurre si produce tres tareas más para una cola llena?', '¿Podría tener parte de razón?'],
        respuesta: 'Le diría que entiendo la molestia. Si empieza otra tarea, se sumará a una cola que ya no avanza, así que lo más útil ahora es ayudar a revisar o probar lo que espera. Buscamos que el equipo entregue más, no que cada uno esté ocupado. Y propondría probarlo dos semanas y ajustar el límite con datos en la retrospectiva.',
        porque: 'Reconoce la molestia, da una alternativa concreta y trata el proceso como un experimento.',
        alternativas: [['«Son las reglas»', 'Cumplirá sin creer en ello, o se lo saltará.'], ['Quitar el límite al primer conflicto', 'Vuelves a las 23 tareas abiertas.']],
        ejemplo: '«¿Revisamos juntos la de pagos? Así se libera un hueco y además sale hoy.»',
        analogia: 'En una cocina, si los platos se acumulan sin servir, cocinar más no ayuda: hay que llevarlos a la mesa.',
        decir: '«El límite no te detiene, te dirige a lo que está más cerca de entregarse. Probémoslo y ajustemos con datos.»',
      }),
    ],
  },
  {
    id: 'casi-terminado', tema: 'agil', titulo: 'Lleva tres semanas al 90 %', modos: ['charla'],
    contexto: 'En la daily, una compañera repite cada día que su tarea está «casi terminada». Nadie pregunta más.',
    turnos: [
      turno('noventa', J, '¿Qué crees que está pasando y cómo ayudarías sin hacerla sentir juzgada?', [
        idea('bloqueo', J, 'logica', 'Sospechar un bloqueo o una tarea demasiado grande', 'bloque|atasc|demasiado grande|muy grande|incertidumbre|dependencia|complej', 'no sabe (?:como|que)|le da (?:verguenza|miedo)|necesita ayuda|algo (?:la )?(?:frena|falla)', 'Tres semanas al 90 % casi nunca es pereza: suele haber algo que no se atreve a decir o que nadie midió.', '¿Por qué diría «casi» quince días seguidos una persona responsable?'),
        idea('hablar', J, 'criterio', 'Hablar en privado y ofrecer ayuda concreta', 'privado|aparte|a solas|pareja|pair|ofrecer|ayud', 'preguntar(?:le)? (?:como|que|si)|sentar(?:me|nos)|hablar con ella|echar(?:le)? una mano', 'Ante todos se defenderá. A solas, y con una pregunta abierta, contará qué ocurre.', '¿Se lo dirías en la daily, delante de todos? ¿Con qué palabras?'),
        idea('dividir', J, 'problemas', 'Dividir la tarea en partes que se puedan entregar', 'divid|part(?:ir|es)|mas pequen|trocear|desglos|incremental', 'por (?:trozos|pasos)|poco a poco|algo que (?:se )?pueda', 'Una tarea de un día no puede estar tres semanas al 90 %.', '¿Qué parte de esa tarea podría estar en manos de un usuario mañana?'),
        idea('terminado', I, 'criterio', 'Acordar qué significa «terminado»', 'definicion de (?:terminado|hecho)|definition of done|\\bdod\\b|criterios de aceptacion|que significa terminad', 'que (?:es|quiere decir) (?:estar )?terminad|acordar (?:cuando|que)', 'Para ella puede faltar «solo probar», y eso puede ser la mitad del trabajo.', '¿Qué falta exactamente en ese 10 %? ¿Lo entendéis todos igual?'),
      ], {
        errores: [error('presion', '(?:presionar|exigir|amenazar|decir(?:le)?selo al jefe|quejar(?:me|se))', 'La presión hace que oculte mejor el problema, no que lo resuelva.')],
        pistas: ['¿Qué puede haber detrás de «casi»?', '¿Dónde contarías tú que estás atascado?', '¿Qué tamaño tendría que tener para acabarla en un día?'],
        respuesta: 'Creo que está bloqueada o que la tarea es demasiado grande y no se atreve a decirlo. Hablaría con ella a solas y le preguntaría qué parte se le resiste, ofreciéndole trabajar en pareja una hora. Dividiríamos la tarea en partes que se puedan entregar. Con el equipo acordaría una definición de terminado, para que «casi» deje de ser una respuesta.',
        porque: 'Cuida a la persona y corrige lo que permitió que pasara: tareas grandes y un «terminado» ambiguo.',
        alternativas: [['Preguntarle en la daily por qué tarda', 'Se sentirá señalada y mañana dirá «ya casi».'], ['Quitarle la tarea', 'Pierdes lo que ya sabe y dañas su confianza.']],
        ejemplo: '«A mí también se me atascan. ¿Qué es lo que más te está costando? ¿Lo vemos juntas una hora?»',
        analogia: 'Subir un sofá por una escalera estrecha: no necesita que le griten «¡empuja!», sino otra persona o desmontarlo.',
        decir: '«Supongo un bloqueo, no falta de interés. Ayudo en privado, divido la tarea y aclaro qué es terminado.»',
      }),
      turno('retro', J, 'En la retrospectiva salen las mismas quejas que hace tres meses y la gente ya no quiere asistir. ¿Cómo la harías útil?', [
        idea('accion', J, 'problemas', 'Salir con una sola acción, con responsable y fecha', 'accion(?:es)? concreta|una (?:sola )?(?:accion|cosa|mejora)|responsable|fecha|compromiso', 'quien (?:lo )?(?:hace|hara)|para cuando|elegir (?:una|solo)|alguien (?:encargado|que)', 'Diez propósitos sin dueño no cambian nada. Uno con nombre y fecha, sí.', 'La reunión termina con ocho ideas en una pizarra. ¿Quién hace qué el lunes?'),
        idea('revisar', J, 'criterio', 'Empezar revisando la acción anterior', 'revis(?:ar|ando|aria)|seguimiento|la (?:accion )?anterior|cumpl', 'que paso con|si (?:se hizo|lo hicimos|funciono)|lo de (?:la )?(?:ultima|otra) vez', 'Si nadie mira lo que se decidió, el mensaje es que no importa.', '¿Cómo empezaría la próxima retrospectiva para demostrar que la anterior sirvió?'),
        idea('seguridad', I, 'criterio', 'Crear un ambiente en el que se pueda hablar', 'seguridad psicologica|sin (?:culpa|juzgar|buscar culpables)|anonim|confianza', 'que (?:nadie|no) (?:se sienta|tenga miedo)|hablar sin miedo|escribir(?:lo)? antes', 'Si señalar un problema tiene consecuencias, solo se hablará del café.', '¿Qué temas importantes crees que nadie se atreve a mencionar?'),
        idea('alcance', S, 'criterio', 'Escalar lo que el equipo no puede cambiar', 'escalar|direccion|fuera del equipo|no depende|alcance del equipo|control', 'lo que (?:si )?podemos (?:cambiar|hacer)|hablar con (?:el jefe|los jefes)|no esta en nuestr', 'Repetir una queja que no depende del equipo agota. Alguien debe llevarla a quien sí puede resolverla.', 'La queja repetida es «las pruebas las hace otro departamento». ¿Qué haces con ella?'),
      ], {
        errores: [error('eliminar', '(?:quitar|eliminar|cancelar|dejar de hacer) (?:la|las) (?:retro|retrospectiva|reunion)', 'Si no funciona, cámbiala. Sin ella, tampoco habrá un momento para mejorar el resto.')],
        pistas: ['¿Qué cambió después de la última?', '¿Cuántas mejoras puede sacar adelante un equipo en dos semanas?', '¿Depende del equipo resolver esa queja?'],
        respuesta: 'Empezaría revisando qué pasó con la acción de la última vez. Luego elegiríamos una sola mejora, con responsable y fecha, y la pondría en el tablero como cualquier tarea. Dejaría escribir de forma anónima al principio, para que se hable sin buscar culpables. Lo que no depende del equipo lo escalaría a dirección con datos.',
        porque: 'La gente vuelve cuando ve que lo que dice cambia algo.',
        alternativas: [['Cambiar el juego o la plantilla', 'Entretiene, pero sin acciones el resultado es el mismo.'], ['Apuntar todas las quejas', 'Una lista de veinte es la forma más segura de no hacer ninguna.']],
        ejemplo: 'Acción: «Ninguna revisión espera más de un día. Responsable: Leo. Se comprueba el día 15».',
        analogia: 'Ir al médico cada mes a contar lo mismo y no tomar nunca el tratamiento.',
        decir: '«Una mejora, un responsable y una fecha, y la siguiente retro empieza comprobándola.»',
      }),
    ],
  },
  {
    id: 'elegir-metodo', tema: 'agil', titulo: '¿Scrum, Kanban o ninguno?', modos: ['charla', 'arquitectura'],
    contexto: 'Entras en una empresa pequeña sin ningún método. Un equipo crea un producto nuevo y otro atiende averías de clientes.',
    turnos: [
      turno('eleccion', J, 'Te piden que propongas cómo organizar a los dos equipos. ¿Usarías lo mismo para ambos? ¿Por qué?', [
        idea('distinto', J, 'logica', 'Elegir según cómo llega el trabajo', 'depende|segun|tipo de trabajo|imprevis|distint|diferent|predecib', 'no (?:es|son) (?:lo mismo|igual)|cada (?:uno|equipo)|sin avisar|llega(?:n)? (?:cada|de)', 'El producto se puede planificar por semanas; las averías llegan sin avisar.', '¿En qué se diferencia la semana de quien crea un producto de la de quien atiende averías?'),
        idea('scrum', J, 'tecnico', 'Ciclos con objetivo para el producto', 'scrum|sprint|iteraci', 'ciclos|cada (?:dos|2) semanas|ensenar(?:lo|selo)? (?:cada|a)', 'Permite enseñar algo cada dos semanas y corregir el rumbo.', '¿Cómo sabría el equipo del producto, dentro de dos semanas, si va en la buena dirección?'),
        idea('kanban', J, 'tecnico', 'Flujo continuo con límites para las averías', 'kanban|flujo continuo|limite|wip|tablero', 'segun (?:van )?(?:llegan|llegando)|por orden|lo mas (?:urgente|grave) primero', 'Una avería no puede esperar al próximo sprint.', 'Llega una avería grave un martes. ¿Tiene sentido esperar a planificarla?'),
        idea('empezar', I, 'criterio', 'Empezar sencillo y ajustar', 'empezar (?:con|por) (?:poco|algo|lo)|sencill|simple|gradual|ajustar|retro|experiment', 'probar|poco a poco|ir (?:viendo|cambiando)|sin (?:pasarse|complicar)', 'Implantar todo el primer día genera rechazo y no sabes qué práctica ayudó.', '¿Qué es lo mínimo que pondrías en marcha el primer lunes?'),
      ], {
        errores: [error('puro', '(?:scrum|kanban) (?:para todo|para (?:los )?(?:dos|ambos)|siempre)', 'Un mismo método para trabajos distintos hace que uno de los dos equipos luche contra el proceso.')],
        pistas: ['¿Cuánto sabe cada equipo hoy de lo que hará la semana que viene?', '¿Quién puede proteger un objetivo durante dos semanas?', '¿Qué harías la primera semana?'],
        respuesta: 'No, porque el trabajo llega de forma distinta. Para el producto usaría sprints de dos semanas con una demostración al final, para aprender pronto. Para las averías usaría Kanban: un tablero, prioridades claras y un límite de trabajo en curso. Empezaría sencillo en los dos y ajustaría cada dos semanas en una retrospectiva.',
        porque: 'La elección sale del tipo de trabajo, no de la moda.',
        alternativas: [['Scrum completo para los dos', 'Averías estaría rompiendo su sprint a diario.'], ['Copiar el método de una empresa enorme', 'Resuelve problemas de coordinación que aquí no existen.']],
        ejemplo: 'Averías: máximo 2 por persona, las graves pasan delante. Producto: demostración cada dos viernes.',
        analogia: 'Un tren con horario y una ambulancia: los dos son transporte, y ninguno sirve para lo del otro.',
        decir: '«Miro cómo llega el trabajo: con objetivo estable, sprints; con llegada imprevisible, flujo continuo.»',
      }),
      turno('fecha', I, 'La dirección dice: «Muy bien, pero necesito saber qué día exacto estará terminado el producto». ¿Qué contestas?', [
        idea('rango', I, 'logica', 'Dar un rango con supuestos y no un día', 'rango|entre .{1,25} y|supuesto|probab|incertidumbre|estimaci|aproximad', 'mas o menos|no (?:se )?(?:puedo|puede) (?:saber|asegurar|prometer)|depende', 'Una fecha exacta al principio es una adivinanza que luego se trata como promesa.', '¿Qué confianza tienes hoy en una fecha exacta? ¿Cómo lo expresarías?'),
        idea('alcance', I, 'criterio', 'Fijar la fecha y negociar el alcance', 'alcance|fijar la fecha|fecha fija|prioriz|mvp|version minima|lo esencial|imprescindible', 'que (?:entra|cabe|es lo mas importante)|lo mas importante (?:primero|antes)|quitar', 'Si la fecha importa, por ejemplo por una feria, se puede cumplir variando lo que entra.', 'La fecha no se puede mover porque hay una feria. ¿Qué sí se puede mover?'),
        idea('avance', I, 'problemas', 'Mostrar avances reales y actualizar la previsión', 'velocidad|demo|avance|cada sprint|actualizar|burn|previsi|progreso', 'ensenar(?:les)?|cada (?:dos|2) semanas|ir (?:diciendo|avisando|informando)', 'Tras tres sprints sabes cuánto terminas de verdad, y la previsión mejora.', '¿Cuándo podrías dar una fecha más fiable y en qué te basarías?'),
      ], {
        errores: [error('no-fechas', '(?:en )?(?:agil|scrum) no (?:hay|se dan|damos|existen) (?:fechas|plazos)', 'Es una excusa. La dirección necesita planificar: da una previsión honesta y cómo la irás afinando.')],
        pistas: ['¿Por qué necesitan la fecha?', 'Fecha, alcance y calidad: ¿cuál puede ceder?', '¿Qué sabrás dentro de tres sprints que hoy no sabes?'],
        respuesta: 'Preguntaría para qué necesitan la fecha. Hoy daría un rango, por ejemplo entre tres y cinco meses, con sus supuestos. Si hay una fecha fija, la respetaría y negociaría el alcance: primero lo imprescindible. Cada dos semanas enseñaría el avance y actualizaría la previsión con la velocidad real del equipo.',
        porque: 'Responde a la necesidad de planificar sin prometer algo que nadie sabe.',
        alternativas: [['Dar una fecha para salir del paso', 'Se convierte en un compromiso y la calidad pagará la diferencia.'], ['«En ágil no hay fechas»', 'Pierdes la confianza de quien paga el proyecto.']],
        ejemplo: '«Para la feria de mayo tendremos catálogo y pago. Las reseñas entrarán si la velocidad se mantiene».',
        analogia: 'El navegador del coche: da una hora de llegada y la corrige según el tráfico.',
        decir: '«Doy un rango con supuestos. Si la fecha es fija, lo flexible es el alcance, nunca la calidad.»',
      }),
    ],
  },
];
