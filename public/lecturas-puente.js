(() => {
  'use strict';
  const items = [
    {
      id: 'puente-1', nivel: 'A1', titulo: 'A Blue Bag',
      texto: [
        'Hello! My name is Sam. I am new at this school. My English class is in room six. I sit next to Mia. We both have blue bags.',
        'After class I open my bag. There is a red book inside. My book is green! Mia has my bag. We laugh and give the bags back.'
      ],
      glosario: [
        ['new', 'nuevo', 'I have a new phone.'],
        ['next to', 'al lado de', 'The shop is next to the park.'],
        ['both', 'los dos', 'We both like music.'],
        ['inside', 'dentro', 'My keys are inside.']
      ],
      preguntas: [
        ['Where is the class?', ['In room nine', 'In room six', 'In a shop'], 1, 'Sam dice “in room six”. Six es seis.'],
        ['Who sits next to Sam?', ['Mia', 'A teacher', 'A brother'], 0, 'Sam se sienta junto a Mia.'],
        ['What is blue?', ['The books', 'The room', 'The bags'], 2, '“We both have blue bags” describe las dos mochilas.'],
        ['What colour is Sam’s book?', ['Red', 'Green', 'Blue'], 1, 'Sam encuentra un libro rojo, pero dice “My book is green!”.'],
        ['What do they do at the end?', ['Buy new bags', 'Go home', 'Give the bags back'], 2, 'La última frase dice que se devuelven las mochilas.']
      ],
      foco: 'My indica que algo es mío. Usa my antes del objeto y mine si omites el objeto. “This is my pen. The red pen is mine.”',
      oral: 'En 20 segundos, preséntate y describe dos objetos por su color.',
      escrito: 'Escribe entre 20 y 30 palabras para presentarte a un compañero y describir tu mochila y un objeto.',
      modelo: 'Hi, I am Eva. I am in your English class. My bag is black. There is a yellow pencil inside.',
      criterios: ['Di tu nombre.', 'Describe la mochila con un color.', 'Indica qué llevas dentro.']
    },
    {
      id: 'puente-2', nivel: 'A1', titulo: 'Breakfast on Sunday',
      texto: [
        'On Sunday, I have breakfast with Dad. We walk to a small café near the river. Dad wants tea and two eggs. I want hot chocolate and bread.',
        'The café opens at eight. It is seven thirty now. We have time for a walk. We see three birds on the water. At eight we go back to the café. The door is open.'
      ],
      glosario: [
        ['breakfast', 'desayuno', 'Breakfast is at seven.'],
        ['near', 'cerca de', 'I live near a school.'],
        ['seven thirty', 'las siete y media', 'Our train leaves at seven thirty.'],
        ['go back', 'volver', 'We go back to school on Monday.']
      ],
      preguntas: [
        ['Who goes to the café with the writer?', ['Dad', 'A friend', 'Mum'], 0, 'La primera frase dice “with Dad”.'],
        ['What does Dad want to drink?', ['Hot chocolate', 'Water', 'Tea'], 2, 'Dad quiere té y dos huevos. El chocolate es para quien cuenta la historia.'],
        ['When does the café open?', ['At seven thirty', 'At eight', 'At nine'], 1, '“Opens at eight” indica la hora de apertura.'],
        ['How long do they have before it opens?', ['Thirty minutes', 'Ten minutes', 'One hour'], 0, 'De las siete y media a las ocho hay treinta minutos.'],
        ['What do they see on the water?', ['Two birds', 'Three birds', 'Three boats'], 1, 'El texto dice “three birds”.']
      ],
      foco: 'Usa on para un día y at para una hora. “On Saturday I play football at ten.” Con he o she, play pasa a plays.',
      oral: 'Durante 30 segundos, pide el desayuno en inglés y pregunta a qué hora abre el café.',
      escrito: 'Escribe entre 25 y 35 palabras para invitar a alguien a desayunar. Incluye el día, la hora y lo que quieres pedir.',
      modelo: 'Hello, May! Can we have breakfast on Saturday at nine? I want coffee and a small cake. The café is near my house. See you there!',
      criterios: ['Invita con una pregunta.', 'Usa on con el día y at con la hora.', 'Menciona una bebida y un alimento.']
    },
    {
      id: 'puente-3', nivel: 'A2', titulo: 'A Different Way Home',
      texto: [
        'I usually take the number ten bus home from work. Yesterday I left the office at five and walked to the bus stop. There was a sign on the wall. The road was closed for repairs.',
        'A woman at the stop told me about a train. The station was only five minutes away. I bought a ticket and found a seat by the window. I got home ten minutes earlier than usual. Tomorrow I want to try the train again.'
      ],
      glosario: [
        ['bus stop', 'parada de autobús', 'Meet me at the bus stop.'],
        ['closed for repairs', 'cerrado por obras', 'The bridge is closed for repairs.'],
        ['by the window', 'junto a la ventana', 'Our table is by the window.'],
        ['earlier than usual', 'más temprano de lo habitual', 'She went to bed earlier than usual.']
      ],
      preguntas: [
        ['How does the writer normally travel home?', ['By train', 'On foot', 'By bus'], 2, 'Usually describe el hábito de tomar el autobús número diez.'],
        ['Why did the writer change the journey?', ['The road was closed', 'The office moved', 'The bus was full'], 0, 'El aviso mencionaba obras en la vía.'],
        ['Who suggested the train?', ['An office worker at a desk', 'A woman at the stop', 'The train driver'], 1, 'La persona que dio la idea estaba en la parada.'],
        ['What took five minutes?', ['The train ride', 'Buying a ticket', 'Getting to the station'], 2, 'La estación quedaba a cinco minutos de la parada.'],
        ['Why might the writer take the train again?', ['It was free', 'It saved time', 'The station was at home'], 1, 'Llegó diez minutos antes y tuvo que comprar un billete.']
      ],
      foco: 'Contrasta una rutina con un hecho terminado. “I usually drive, but last week I took a taxi.” Took es el pasado irregular de take.',
      oral: 'En 40 segundos, explica cómo vas normalmente a clase y qué hiciste la última vez que cambió tu ruta.',
      escrito: 'En 35 a 50 palabras, cuenta cómo un imprevisto cambió tu viaje de ayer y explica el resultado.',
      modelo: 'I usually cycle to school. Yesterday it rained, so I left my bike at home and took the bus. I met a friend on the bus. We arrived just in time for our first class.',
      criterios: ['Distingue rutina y pasado.', 'Conecta la causa y el cambio de transporte.', 'Cuenta cómo terminó el viaje.']
    },
    {
      id: 'puente-4', nivel: 'A2', titulo: 'The Garden Swap',
      texto: [
        'Last month our neighbours started a garden club. This Saturday the club is holding a plant swap in the school yard. You can bring a small plant and take a different one home. Please write the name of your plant on a card.',
        'Do you want to come but have nothing to exchange? Help us put the tables outside at nine and choose a free plant before the doors open at ten. Bring a box to carry it home. If it rains, we will use the school hall. The times will stay the same.'
      ],
      glosario: [
        ['swap', 'intercambio', 'Our book swap starts today.'],
        ['take', 'llevarse', 'You can take a map home.'],
        ['carry', 'transportar', 'I can carry your suitcase.'],
        ['stay the same', 'seguir igual', 'The prices will stay the same.']
      ],
      preguntas: [
        ['What is the main purpose of the notice?', ['To sell tables', 'To invite people to an event', 'To close a school'], 1, 'El aviso presenta el evento y explica cómo participar.'],
        ['What goes on the card?', ['The school address', 'Your phone number', 'The plant name'], 2, 'Se pide el nombre de la planta.'],
        ['How can you get a plant without bringing one?', ['Help set up the tables', 'Buy a box', 'Wait for rain'], 0, 'Quienes ayuden a colocar las mesas pueden elegir una planta.'],
        ['When should helpers arrive?', ['At ten', 'At nine', 'After ten'], 1, 'La preparación comienza a las nueve, antes de la apertura.'],
        ['What changes if it rains?', ['The date', 'The opening time', 'The place'], 2, 'El evento se traslada al salón y conserva el horario.']
      ],
      foco: 'Para una condición futura posible, combina if + presente con will + verbo. “If the bus is late, we will walk.”',
      oral: 'En 45 segundos, invita a una amiga sin plantas. Explica cómo puede participar y qué pasará si llueve.',
      escrito: 'Redacta un aviso de 40 a 55 palabras para un intercambio de libros. Incluye hora, lugar, una instrucción y un plan para la lluvia.',
      modelo: 'Come to our book swap on Friday at four in the park. Bring one book and write a short note about it. You can choose another book to take home. If it rains, we will meet in the library instead.',
      criterios: ['Indica dónde y cuándo reunirse.', 'Incluye una instrucción directa.', 'Usa if y will para el plan alternativo.']
    },
    {
      id: 'puente-5', nivel: 'B1', titulo: 'The Repair Table',
      texto: [
        'When I joined the neighbourhood repair group, I expected to spend my evenings fixing lamps. Instead, the organiser handed me a notebook. My job was to ask visitors what had happened to each object before it stopped working.',
        'At first I felt disappointed. Then a man arrived with a radio that went silent every afternoon. While we were talking, he mentioned that he always moved it to the kitchen after lunch. A volunteer tested the radio in two different rooms and found that the reception changed.',
        'We showed him how to move the radio closer to a window. He went home smiling, and I started to see why the notebook mattered. Sometimes a good question saves everyone an hour of work.'
      ],
      glosario: [
        ['instead', 'en cambio', 'I wanted soup. Instead, I ordered a salad.'],
        ['handed me', 'me entregó', 'The guard handed me a badge.'],
        ['went silent', 'dejó de sonar', 'The crowd went silent.'],
        ['reception', 'recepción de la señal', 'The phone has poor reception here.']
      ],
      preguntas: [
        ['What had the writer planned to do?', ['Repair lamps', 'Organise visitors', 'Sell radios'], 0, 'Expected to expresa la expectativa inicial de reparar lámparas.'],
        ['Why did the man mention the kitchen?', ['He wanted a new radio there', 'It was the meeting place', 'He was describing his routine'], 2, 'La conversación revela el traslado habitual después del almuerzo.'],
        ['What did the volunteer change during the test?', ['The batteries', 'The location', 'The station'], 1, 'Probó la misma radio en dos habitaciones.'],
        ['What does “it” refer to in “he always moved it”?', ['The notebook', 'The window', 'The radio'], 2, 'El objeto que el visitante trasladaba era su radio.'],
        ['How does the writer feel at the end?', ['The task has real value', 'The group needs more tools', 'Visitors take too long'], 0, 'La frase final reconoce el tiempo que ahorra una buena pregunta.']
      ],
      foco: 'Usa el pasado continuo para el contexto y el pasado simple para el hecho puntual. “While we were checking the screen, the sound came back.”',
      oral: 'En 60 segundos, entrevista a alguien sobre un fallo. Formula tres preguntas que aclaren cuándo y dónde ocurre.',
      escrito: 'Cuenta en 55 a 75 palabras una experiencia en la que cambiaste de opinión sobre una tarea. Incluye un hecho que explique el cambio.',
      modelo: 'I thought taking notes during meetings was a waste of time. Last week, while we were planning a trip, two friends gave us different dates. I checked my notes and found the day everyone had agreed on. We booked the right tickets without calling everyone again. Now I understand why a short written record can be useful.',
      criterios: ['Explica tu primera opinión.', 'Combina contexto y acción con dos tiempos pasados.', 'Justifica la opinión final con un hecho.']
    },
    {
      id: 'puente-6', nivel: 'B1', titulo: 'A Quiet Hour',
      texto: [
        'Our team has tried a quiet hour every morning for the past month. Between nine and ten, we turn off chat notifications and work on a task that needs our full attention. Anyone who has an urgent problem can still call the person on duty.',
        'I have finished my weekly reports earlier since the change. However, my colleague Ravi has had a different experience. He works with a supplier whose office closes at ten in our time zone. If he waits until the quiet hour ends, he often has to wait another day for an answer.',
        'At our next meeting I will suggest that each person choose a quiet hour and share it on the team calendar. That way, Ravi can speak to the supplier in the morning, and I can keep the routine that works for me.'
      ],
      glosario: [
        ['turn off', 'desactivar', 'We turn off our phones during dinner.'],
        ['on duty', 'de turno', 'Who is on duty this evening?'],
        ['supplier', 'proveedor', 'Our supplier sent the wrong boxes.'],
        ['time zone', 'zona horaria', 'My cousin lives in a different time zone.']
      ],
      preguntas: [
        ['How long has the team tested this routine?', ['One morning', 'One month', 'One year'], 1, '“For the past month” da la duración de la prueba.'],
        ['What can someone do in an emergency?', ['Call the person on duty', 'Wait until the next day', 'Cancel the reports'], 0, 'La llamada a quien está de turno sigue disponible.'],
        ['Why is the current schedule difficult for Ravi?', ['He cannot use the calendar', 'He works only at night', 'His supplier closes when the quiet hour ends'], 2, 'Los dos momentos coinciden a las diez en la zona horaria del equipo.'],
        ['Which change is still only a proposal?', ['Turning off chat', 'Choosing individual quiet hours', 'Making emergency calls'], 1, '“I will suggest” anticipa una propuesta que todavía no se ha adoptado.'],
        ['What is the writer trying to balance?', ['Focus and availability', 'Pay and working hours', 'Travel and family life'], 0, 'Quiere conservar la concentración y permitir el contacto con el proveedor.']
      ],
      foco: 'For mide una duración y since marca un inicio. “I have worked here for six weeks. I have known Ravi since May.” Ambos conectan el pasado con el presente.',
      oral: 'Durante 75 segundos, presenta en una reunión un beneficio, una dificultad y un ajuste posible al horario.',
      escrito: 'Escribe un correo de 60 a 80 palabras a tu equipo. Propón una mejora al horario, explica por qué y pide opiniones.',
      modelo: 'Hi everyone, I have enjoyed our quiet mornings since we started the trial. However, some clients can only call us before ten. Could we try two different schedules next week? One group could work quietly at nine and the other at eleven. We could then compare the number of calls we missed. Please let me know which time works better for you.',
      criterios: ['Describe una experiencia que llega al presente.', 'Propón un cambio específico y explica su motivo.', 'Pide una respuesta al equipo.']
    },
    {
      id: 'puente-7', nivel: 'B2', titulo: 'Seats at the Back',
      texto: [
        'When our local theatre introduced a cheaper ticket for the back three rows, the director described the move as a way to reach people who had never been to a play. By the end of the season, those seats had sold out for almost every performance. The theatre promptly announced that its new policy had worked.',
        'As a regular visitor, I welcomed the discount. So did several friends who used to sit near the front. We were happy to give up a slightly better view in exchange for a second night at the theatre. Whether we were the audience the director had in mind is another matter.',
        'A short survey at the exit might tell us how many visitors were attending for the first time. Even that would leave out people who could afford a ticket but had no way of getting home after the last bus. Before we celebrate wider access, we should probably ask who is still missing.'
      ],
      glosario: [
        ['sold out', 'se agotaron', 'The tickets sold out in minutes.'],
        ['give up', 'renunciar a', 'I would give up a window seat for more space.'],
        ['in exchange for', 'a cambio de', 'She offered lessons in exchange for vegetables.'],
        ['leave out', 'dejar por fuera', 'An online poll may leave out some residents.']
      ],
      preguntas: [
        ['What was the stated aim of the policy?', ['To attract first-time visitors', 'To sell two tickets to each regular', 'To improve the view'], 0, 'El director menciona específicamente a quienes nunca habían visto una obra.'],
        ['What did the sales figures actually establish?', ['The audience was younger', 'Most buyers were new', 'The discounted seats were popular'], 2, 'Las ventas miden ocupación, sin identificar la experiencia previa de quienes compraron.'],
        ['What does “So did several friends” mean?', ['They worked at the theatre', 'They also welcomed the discount', 'They disliked the new seats'], 1, 'So did retoma la acción anterior, welcomed the discount.'],
        ['What is the main limitation of the proposed survey?', ['It would only reach people who attended', 'It could not count seats', 'It would be conducted before the play'], 0, 'Una encuesta a la salida excluye a quienes no pudieron acudir.'],
        ['Which phrase best captures the writer’s attitude?', ['Entirely opposed to discounts', 'Pleased but unconvinced by the claim', 'Certain that the policy failed'], 1, 'Disfruta el descuento, pero cuestiona si las ventas demuestran mayor acceso.']
      ],
      foco: 'So + auxiliar + sujeto evita repetir una afirmación. “I enjoyed the concert. So did my sister.” Conserva el tiempo verbal. En presente perfecto dirías “So has my sister”.',
      oral: 'Durante 90 segundos, defiende el descuento y después explica por qué las cifras de ventas no bastan para valorar el acceso.',
      escrito: 'En 75 a 95 palabras, escribe una carta al teatro. Reconoce un logro, cuestiona una conclusión y propone otra forma de medir el acceso.',
      modelo: 'Dear Director, I was delighted to see the back rows full this season. My neighbours enjoyed the cheaper tickets, and so did I. Yet a full theatre does not necessarily mean a broader audience. Could you ask local community groups to distribute a short questionnaire to residents who rarely attend? Their answers might reveal whether ticket prices, transport or performance times matter most. This would help the theatre decide where to invest its limited resources next season.',
      criterios: ['Separa el dato observado de la conclusión.', 'Incluye una forma cortés de cuestionar la afirmación.', 'Propón cómo escuchar a quienes no asistieron.']
    },
    {
      id: 'puente-8', nivel: 'B2', titulo: 'Who Gets to Switch Off?',
      texto: [
        'A small design studio recently announced that Friday afternoons would be free of meetings. In a message to staff, its founder wrote that the change would give everyone a chance to concentrate on creative work before the weekend. Within weeks, designers were sharing photographs of finished projects that had previously sat untouched for months.',
        'The reception team welcomed the quieter building, although their afternoons were anything but quiet. Clients who could no longer reach a designer called the front desk instead. Receptionists began keeping detailed notes so that designers could return calls on Monday. By the end of the trial, the notes had grown into a second inbox that nobody had formally agreed to manage.',
        'At the review meeting, one receptionist proposed that a different designer handle enquiries each Friday. The founder worried that the arrangement would interrupt creative work. It was a reasonable concern, the receptionist replied, and precisely the one she had been trying to raise. The room fell silent. A week later, a rota appeared beside the coffee machine.'
      ],
      glosario: [
        ['anything but quiet', 'todo menos tranquilas', 'The streets were anything but quiet after the match.'],
        ['front desk', 'recepción', 'Leave your key at the front desk.'],
        ['handle enquiries', 'atender consultas', 'Two volunteers handle enquiries by email.'],
        ['rota', 'cuadro de turnos', 'We need a new rota for the weekend.']
      ],
      preguntas: [
        ['What initially suggested that the change was working?', ['Fewer clients called', 'Designers completed neglected projects', 'Receptionists took Fridays off'], 1, 'Las fotos muestran proyectos terminados después de meses sin avances.'],
        ['What does “anything but quiet” imply?', ['The building became noisy', 'The staff refused to speak', 'The receptionists were extremely busy'], 2, 'El contraste es entre la tranquilidad del edificio y la carga de llamadas.'],
        ['What is the “second inbox”?', ['A collection of messages requiring follow-up', 'A new email application', 'A box for finished designs'], 0, 'La expresión convierte las notas pendientes en una bandeja de entrada adicional.'],
        ['Why does the receptionist call the concern reasonable?', ['She wants all calls cancelled', 'She wants the founder to notice whose work is interrupted', 'She agrees that only designers need focus'], 1, 'Acepta que las interrupciones importan y aplica ese criterio también a recepción.'],
        ['What does the ending most strongly suggest?', ['The founder resigned', 'Meetings resumed immediately', 'Responsibility will be shared on a schedule'], 2, 'El cuadro de turnos sugiere que se acogió la propuesta. No demuestra aún su eficacia.']
      ],
      foco: 'El pasado perfecto marca una situación anterior a otra ya pasada. “By the time we met, the team had already changed the timetable.” Reconstruye los dos momentos antes de traducir.',
      oral: 'Durante 2 minutos, representa a recepción y responde a la objeción del fundador con una propuesta que distribuya las interrupciones.',
      escrito: 'Redacta una recomendación de 85 a 105 palabras. Contrasta las dos perspectivas, plantea una prueba temporal y explica cómo evaluarías el resultado.',
      modelo: 'The studio should protect creative time while recognising the extra work that has fallen on reception. Designers have completed valuable projects, yet their fewer interruptions have come at a cost to colleagues. I suggest a four-week trial in which one designer takes urgent calls each Friday and the others work uninterrupted. Reception could record the number of outstanding enquiries at closing time. Designers could report how much focused work they completed. Comparing both measures with the previous month would help us decide whether the new arrangement distributes the workload more fairly.',
      criterios: ['Explica el beneficio y quién asume el coste.', 'Define una medida temporal con responsables.', 'Evalúa los efectos en ambos equipos.']
    }
  ];

  if (typeof module !== 'undefined') module.exports = items;
  else window.lecturasPuente = items;
})();

