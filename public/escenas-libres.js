(() => {
  'use strict';

  const escenas = [];
  const turnos = new Map();

  function escena(id, nivel, titulo, meta, inicio, modelo, segundo, tercero) {
    escenas.push({ id, nivel, titulo, meta, inicio, modelo });
    turnos.set(id, [segundo, tercero]);
  }

  // Each turn has two topic cues and a clarification for other answers.
  function seguir(escena, respuestas) {
    const n = respuestas.length;
    if (!n) return escena.inicio;
    if (n >= 3) return null;
    const texto = respuestas[n - 1].toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9']+/g, ' ').trim();
    const [a, b, alternativa] = turnos.get(escena.id)[n - 1];
    if (a[0].test(texto)) return a[1];
    if (b[0].test(texto)) return b[1];
    return alternativa;
  }

  escena('saludo', 'A1', 'Tu primer día en clase',
    'Preséntate a un compañero y hazle una pregunta sobre su vida.',
    ['Hi, I’m Alex. What’s your name? Where are you from?', 'Hola, soy Alex. ¿Cómo te llamas? ¿De dónde eres?'],
    'Hi, I’m Dani. I’m from Colombia. Nice to meet you!', [
      [/\b(from|born|colombia)\b/, ['Do you live near the school now?', '¿Ahora vives cerca de la escuela?']],
      [/\b(name|i'm|i am|call me)\b/, ['Nice to meet you! Is this your first class?', '¡Mucho gusto! ¿Es tu primera clase?']],
      ['Can you spell your first name for me?', '¿Puedes deletrearme tu nombre?'],
    ], [
      [/\b(yes|yeah|near|close)\b/, ['Great! I live nearby. What would you like to know about me?', '¡Genial! Vivo cerca. ¿Qué quieres saber de mí?']],
      [/\b(no|far|not)\b/, ['I take the bus. Can you ask me about my trip to school?', 'Yo tomo el bus. ¿Puedes preguntarme cómo llego a la escuela?']],
      ['Now it’s your turn. Can you ask me where I’m from?', 'Ahora te toca a ti. ¿Puedes preguntarme de dónde soy?'],
    ]);

  escena('cafe', 'A1', 'En la cafetería',
    'Pide una bebida, elige dónde tomarla y termina el pedido.',
    ['Good morning! What would you like to drink?', '¡Buenos días! ¿Qué te gustaría tomar?'],
    'A small coffee, please.', [
      [/\b(coffee|latte|espresso)\b/, ['Would you like milk? Is it for here or to go?', '¿Quieres leche? ¿Es para tomar aquí o para llevar?']],
      [/\b(tea|chai)\b/, ['Would you like lemon? For here or to go?', '¿Quieres limón? ¿Para tomar aquí o para llevar?']],
      ['We have cold drinks too. Is your order for here or to go?', 'También tenemos bebidas frías. ¿Tu pedido es para tomar aquí o para llevar?'],
    ], [
      [/\b(to go|take ?away|take ?out)\b/, ['Do you need a bag for your order?', '¿Necesitas una bolsa para tu pedido?']],
      [/\b(here|stay|inside)\b/, ['You can sit by the window. Would you like a cookie?', 'Puedes sentarte junto a la ventana. ¿Quieres una galleta?']],
      ['That’s three dollars. Cash or card?', 'Son tres dólares. ¿Efectivo o tarjeta?'],
    ]);

  escena('reloj', 'A1', 'Una cita en la biblioteca',
    'Acuerda un día, una hora y un lugar para estudiar.',
    ['Can we study together on Monday or Tuesday?', '¿Podemos estudiar juntos el lunes o el martes?'],
    'Tuesday is good for me.', [
      [/\btuesday\b/, ['On Tuesday I’m free after lunch. What time is good for you?', 'El martes estoy libre después del almuerzo. ¿Qué hora te viene bien?']],
      [/\bmonday\b/, ['I can meet on Monday morning. Is nine too early?', 'Puedo el lunes por la mañana. ¿Las nueve es demasiado temprano?']],
      ['What about Saturday at ten?', '¿Qué tal el sábado a las diez?'],
    ], [
      [/\b(early|late|busy|can't|cannot|sorry)\b/, ['What time works better for you? Where can we meet?', '¿Qué hora te conviene más? ¿Dónde podemos vernos?']],
      [/\b(yes|fine|good|great|ok|okay)\b/, ['Shall we meet at the library or at the café?', '¿Nos vemos en la biblioteca o en la cafetería?']],
      ['Can you repeat the time and tell me where to meet?', '¿Puedes repetir la hora y decirme dónde nos vemos?'],
    ]);

  escena('hotel', 'A2', 'Cambiar de habitación',
    'Explica qué falla en tu habitación y negocia una solución.',
    ['Good evening. Is there a problem with your room?', 'Buenas noches. ¿Hay algún problema con tu habitación?'],
    'Yes, it’s very noisy. Can I change rooms?', [
      [/\b(noisy|noise|loud|music)\b/, ['Is the noise coming from the street or the next room?', '¿El ruido viene de la calle o de la habitación de al lado?']],
      [/\b(cold|hot|heating|shower|water)\b/, ['Can someone come up to check it now, or would you prefer to move?', '¿Puede subir alguien a revisarlo ahora o prefieres cambiarte?']],
      ['There’s another room upstairs. Would you like to see it?', 'Hay otra habitación arriba. ¿Quieres verla?'],
    ], [
      [/\b(street|outside|traffic)\b/, ['We have a room facing the garden. Would you like help with your bags?', 'Tenemos una habitación que da al jardín. ¿Quieres ayuda con las maletas?']],
      [/\b(next|neighbor|neighbour|music)\b/, ['I can call the guests next door. How long have you heard the noise?', 'Puedo llamar a los huéspedes de al lado. ¿Desde cuándo oyes el ruido?']],
      ['Before I check the options, could you confirm your room number?', 'Antes de revisar las opciones, ¿podrías confirmar el número de habitación?'],
    ]);

  escena('boletos', 'A2', 'Comprar un boleto',
    'Compra un billete de tren y resuelve un cambio de horario.',
    ['Are you looking for a single or a return ticket to York?', '¿Buscas un billete de ida o de ida y vuelta a York?'],
    'I’d like a return ticket to York, please.', [
      [/\b(return|round trip|both)\b/, ['Will you be coming back today or tomorrow?', '¿Volverás hoy o mañana?']],
      [/\b(single|one way)\b/, ['The next train is full. Could you leave tomorrow?', 'El próximo tren está lleno. ¿Podrías salir mañana?']],
      ['We have a special fare for tomorrow. Which day do you need?', 'Tenemos una tarifa especial para mañana. ¿Qué día necesitas?'],
    ], [
      [/\b(tomorrow|next day)\b/, ['Tomorrow’s first train leaves at six. Is that too early?', 'El primer tren de mañana sale a las seis. ¿Es demasiado temprano?']],
      [/\b(today|tonight|this evening)\b/, ['There’s a train at eight tonight with one change. Will that work?', 'Hay un tren a las ocho de esta noche con un transbordo. ¿Te sirve?']],
      ['Could you confirm your travel date and ask me the price?', '¿Podrías confirmar la fecha de viaje y preguntarme el precio?'],
    ]);

  escena('tienda', 'A2', 'Una compra que no sirve',
    'Devuelve una prenda, explica el motivo y pide otra opción.',
    ['What seems to be wrong with the jacket?', '¿Qué problema tiene la chaqueta?'],
    'It’s too small. Do you have a larger size?', [
      [/\b(small|tight|large|larger|big|size)\b/, ['We have other sizes in blue. Would that colour be all right?', 'Tenemos otras tallas en azul. ¿Te sirve ese color?']],
      [/\b(broken|zip|zipper|hole|torn)\b/, ['I’m sorry about that. Would you like a refund or a replacement?', 'Lo siento. ¿Quieres un reembolso o una prenda de reemplazo?']],
      ['We can offer a different jacket or store credit. Which would you prefer?', 'Podemos ofrecerte otra chaqueta o crédito en la tienda. ¿Qué prefieres?'],
    ], [
      [/\b(refund|money back|cash)\b/, ['Did you pay by card? Do you have the receipt?', '¿Pagaste con tarjeta? ¿Tienes el recibo?']],
      [/\b(yes|blue|replacement|another)\b/, ['Would you like to try it on first?', '¿Quieres probártela primero?']],
      ['What would you like us to do instead?', '¿Qué te gustaría que hiciéramos en su lugar?'],
    ]);

  escena('equipaje', 'B1', 'Equipaje extraviado',
    'Describe tu maleta y acuerda dónde recuperarla. Usa datos ficticios.',
    ['What does your missing bag look like?', '¿Cómo es la maleta que te falta?'],
    'It’s a black suitcase with a yellow ribbon on the handle.', [
      [/\b(ribbon|sticker|tag|label)\b/, ['That will help us identify it. Do you have the baggage receipt?', 'Eso nos ayudará a identificarla. ¿Tienes el comprobante de equipaje?']],
      [/\b(black|blue|red|green|grey|gray|brown)\b/, ['We have several that colour. Is there a name tag or a special mark?', 'Tenemos varias de ese color. ¿Hay una etiqueta con nombre o una marca especial?']],
      ['Is it a hard suitcase or a soft bag? How many wheels does it have?', '¿Es una maleta rígida o un bolso blando? ¿Cuántas ruedas tiene?'],
    ], [
      [/\b(lost|don't|no|can't|missing)\b/, ['We can use your flight number instead. Where should we send the bag if we find it?', 'Podemos usar el número del vuelo. ¿Dónde enviamos la maleta si la encontramos?']],
      [/\b(receipt|number|yes|tag)\b/, ['We may have a match. Could you collect it tonight, or do you need delivery?', 'Puede que tengamos una coincidencia. ¿Podrías recogerla esta noche o necesitas que la enviemos?']],
      ['If the bag arrives tomorrow, how would you like us to contact you?', 'Si la maleta llega mañana, ¿cómo quieres que te contactemos?'],
    ]);

  escena('cuenta', 'B1', 'Revisar una cuenta',
    'Señala un error en la cuenta del restaurante y pide una corrección con tacto.',
    ['You asked to see the manager. What happened?', 'Pediste hablar con el encargado. ¿Qué pasó?'],
    'I think we were charged twice for the main course.', [
      [/\b(twice|double|extra|two)\b/, ['We entered two orders. Were you sharing a dish, or did one never arrive?', 'Registramos dos pedidos. ¿Compartieron un plato o uno nunca llegó?']],
      [/\b(price|expensive|menu|discount)\b/, ['The lunch discount ends at two. When did you place your order?', 'El descuento del almuerzo termina a las dos. ¿A qué hora hicieron el pedido?']],
      ['Could you point to the item and tell me what you expected to pay?', '¿Podrías señalar el artículo y decirme cuánto esperabas pagar?'],
    ], [
      [/\b(shared|sharing|one dish|together)\b/, ['I’ll check the duplicate. Would you like one bill or separate bills?', 'Voy a revisar el duplicado. ¿Quieren una cuenta o cuentas separadas?']],
      [/\b(never|missing|not arrive|didn't arrive)\b/, ['I apologise. Would you prefer the missing dish to go or a corrected bill?', 'Lo siento. ¿Prefieres el plato que falta para llevar o la cuenta corregida?']],
      ['I can check with the kitchen. How would you like this resolved?', 'Puedo consultarlo con la cocina. ¿Cómo te gustaría resolverlo?'],
    ]);

  escena('escuela', 'B1', 'Una entrega de clase',
    'Explica por qué falta tu tarea y acuerda una entrega realista.',
    ['Your project wasn’t in my inbox this morning. What happened?', 'Tu proyecto no estaba en mi correo esta mañana. ¿Qué pasó?'],
    'My laptop stopped working, but I saved a copy online.', [
      [/\b(laptop|computer|file|internet|connection)\b/, ['Can you access a backup from a school computer today?', '¿Puedes acceder hoy a una copia de seguridad desde un computador de la escuela?']],
      [/\b(forgot|deadline|date|time)\b/, ['How will you keep track of the next deadline?', '¿Cómo vas a recordar la próxima fecha de entrega?']],
      ['Which part of the project still needs work?', '¿Qué parte del proyecto te falta terminar?'],
    ], [
      [/\b(no|can't|cannot|unable)\b/, ['Would a printed copy tomorrow be possible? Explain what help you need.', '¿Sería posible entregar una copia impresa mañana? Explica qué ayuda necesitas.']],
      [/\b(today|tonight|now|yes)\b/, ['Please give me an exact time and explain how you’ll confirm delivery.', 'Dime una hora exacta y explica cómo confirmarás la entrega.']],
      ['What can you send me by Friday, and what will have to wait?', '¿Qué puedes enviarme antes del viernes y qué tendrá que esperar?'],
    ]);

  escena('plazo', 'B2', 'Renegociar un lanzamiento',
    'Propón una alternativa al lanzamiento del viernes sin perder la confianza del cliente.',
    ['The client expects everything on Friday. How would you handle the delay?', 'El cliente espera todo el viernes. ¿Cómo manejarías el retraso?'],
    'I’d propose a phased release so the client can test the core features on Friday.', [
      [/\b(phased|partial|pilot|core|stages|scope)\b/, ['Which features would you leave out, and how would you justify that decision?', '¿Qué funciones dejarías fuera y cómo justificarías esa decisión?']],
      [/\b(postpone|extend|extension|monday|delay)\b/, ['What evidence would convince the client to accept a later date?', '¿Qué pruebas convencerían al cliente de aceptar una fecha posterior?']],
      ['What is the biggest risk in your proposal, and how would you reduce it?', '¿Cuál es el mayor riesgo de tu propuesta y cómo lo reducirías?'],
    ], [
      [/\b(test|tests|testing|quality|bugs)\b/, ['Which test result would make you stop the release?', '¿Qué resultado de las pruebas te haría detener el lanzamiento?']],
      [/\b(cost|money|budget|price)\b/, ['How would you explain the extra cost without blaming the team?', '¿Cómo explicarías el coste adicional sin culpar al equipo?']],
      ['Give me the two sentences you’d actually say to the client.', 'Dime las dos frases que le dirías al cliente.'],
    ]);

  escena('turnos', 'B2', 'Acordar horarios internacionales',
    'Defiende un reparto justo de las reuniones entre tres zonas horarias.',
    ['Our weekly call is always at midnight for one team. What could we change?', 'Para un equipo la llamada semanal siempre es a medianoche. ¿Qué podemos cambiar?'],
    'We could rotate the meeting time so nobody has to stay up every week.', [
      [/\b(rotate|rotating|rotation|alternate|turns)\b/, ['How would you handle a colleague who cannot attend late calls at all?', '¿Qué harías si un colega no pudiera asistir nunca a llamadas nocturnas?']],
      [/\b(async|asynchronous|written|notes|recordings|record)\b/, ['If we rely on written updates, how will we resolve urgent disagreements?', 'Si usamos informes escritos, ¿cómo resolveremos desacuerdos urgentes?']],
      ['A colleague says that would make planning harder. How would you respond?', 'Un colega dice que eso dificultaría la planificación. ¿Qué responderías?'],
    ], [
      [/\b(record|recording|minutes|notes)\b/, ['Who would prepare the summary and check that everyone had a say?', '¿Quién prepararía el resumen y comprobaría que todos participaron?']],
      [/\b(urgent|emergency|call|phone)\b/, ['Define which situations would justify an out-of-hours call.', 'Define qué situaciones justificarían una llamada fuera del horario laboral.']],
      ['Suggest a two-week trial and a concrete way to judge whether it works.', 'Propón una prueba de dos semanas y una manera concreta de evaluar si funciona.'],
    ]);

  escena('proveedor', 'B2', 'Negociar con un proveedor',
    'Responde a un aumento del 15 % conservando la relación comercial.',
    ['We’re raising prices by fifteen percent next month. What would help you renew?', 'Subiremos los precios un quince por ciento el próximo mes. ¿Qué te ayudaría a renovar?'],
    'Could you offer a discount if we sign a longer contract?', [
      [/\b(longer|annual|year|years|term)\b/, ['We could freeze the price for two years. What flexibility would you still need?', 'Podríamos congelar el precio dos años. ¿Qué flexibilidad seguirías necesitando?']],
      [/\b(discount|lower|reduce|price)\b/, ['We could lower the fee if you gave up weekend support. Is that acceptable?', 'Podríamos bajar la tarifa si renunciaras al soporte de fin de semana. ¿Te sirve?']],
      ['Which matters more to you right now, predictable costs or faster support?', '¿Qué te importa más ahora, costes previsibles o soporte más rápido?'],
    ], [
      [/\b(cancel|exit|terminate|cancellation)\b/, ['How much notice would you be willing to give before leaving?', '¿Con cuánta anticipación estarías dispuesto a avisar antes de irte?']],
      [/\b(support|response|weekend)\b/, ['What minimum response time commitment would you put in writing?', '¿Qué compromiso mínimo sobre el tiempo de respuesta dejarías por escrito?']],
      ['Could you summarise your counteroffer and give me a deadline to reply?', '¿Podrías resumir tu contrapropuesta y darme un plazo para responder?'],
    ]);

  escena('evidencia', 'C1', 'Cuestionar una conclusión',
    'Distingue correlación y causa sin desacreditar al equipo que hizo el estudio.',
    ['Sales rose after the redesign. Why shouldn’t we credit the new layout and move on?', 'Las ventas subieron tras el rediseño. ¿Por qué no atribuirlo al nuevo diseño y pasar a otra cosa?'],
    'The timing is suggestive, but without a control group we can’t rule out a seasonal effect.', [
      [/\b(control|comparison|baseline|experiment)\b/, ['A controlled trial would postpone expansion. What would count as persuasive interim evidence?', 'Un ensayo controlado retrasaría la expansión. ¿Qué considerarías evidencia provisional convincente?']],
      [/\b(seasonal|holiday|promotion|advertising|discount)\b/, ['How would you disentangle that factor from the effect of the redesign with the records we already have?', '¿Cómo separarías ese factor del efecto del rediseño con los registros disponibles?']],
      ['What assumption in my argument would you challenge first, and on what grounds?', '¿Qué supuesto de mi argumento cuestionarías primero y por qué?'],
    ], [
      [/\b(last year|historical|previous|trend)\b/, ['Our customer base changed substantially last year. How would you qualify your comparison?', 'La clientela cambió mucho el año pasado. ¿Qué matiz introducirías en la comparación?']],
      [/\b(survey|interviews|feedback|customers)\b/, ['Only enthusiastic customers tend to respond. How would you address that bias?', 'Suelen responder solo los clientes entusiastas. ¿Cómo abordarías ese sesgo?']],
      ['Give me a cautious headline for the board, then defend the caveat you chose.', 'Dame un titular prudente para la junta y defiende la salvedad que elegiste.'],
    ]);

  escena('mediacion', 'C1', 'Mediar en un conflicto',
    'Representa a dos partes con intereses opuestos y formula un compromiso verificable.',
    ['Residents want silence after eight. Musicians depend on evening audiences. Where is there room for compromise?', 'Los vecinos quieren silencio después de las ocho. Los músicos dependen del público nocturno. ¿Dónde cabe un acuerdo?'],
    'I’d distinguish amplified performances from acoustic sets and propose a trial with an agreed noise limit.', [
      [/\b(noise|volume|acoustic|decibels|amplified)\b/, ['A resident argues that even a quiet performance draws a noisy crowd. How do you account for that?', 'Un vecino alega que hasta una actuación tranquila atrae público ruidoso. ¿Cómo tendrías eso en cuenta?']],
      [/\b(earlier|hours|schedule|weekends|time)\b/, ['The musicians say an earlier slot would halve their income. How would you test that claim fairly?', 'Los músicos dicen que empezar antes reduciría sus ingresos a la mitad. ¿Cómo comprobarías esa afirmación de forma justa?']],
      ['Restate each side’s strongest objection in terms the other side might accept.', 'Reformula la objeción más sólida de cada parte de modo que la otra pueda aceptarla.'],
    ], [
      [/\b(measure|data|monitor|survey|records)\b/, ['Who should oversee the evidence, and how would you safeguard their independence?', '¿Quién debería supervisar las pruebas y cómo protegerías su independencia?']],
      [/\b(trial|pilot|temporary|experiment)\b/, ['Specify one condition that would justify ending the trial early.', 'Especifica una condición que justificaría terminar la prueba antes de tiempo.']],
      ['Draft the closing statement aloud, acknowledging the cost of the compromise to each side.', 'Formula en voz alta una declaración final que reconozca el coste del acuerdo para cada parte.'],
    ]);

  escena('liderazgo', 'C1', 'Discrepar con la dirección',
    'Interpreta una reserva implícita, formula una pregunta diplomática y defiende una decisión.',
    ['Your proposal is certainly ambitious, given our current staffing. How do you take that remark?', 'Tu propuesta es sin duda ambiciosa, dada nuestra plantilla actual. ¿Cómo interpretas ese comentario?'],
    'It may be a polite way of questioning our capacity, though I wouldn’t rule out genuine praise.', [
      [/\b(concern|capacity|doubt|reservation|questioning|criticism)\b/, ['How would you probe that concern without putting words in the director’s mouth?', '¿Cómo explorarías esa inquietud sin atribuirle a la directora palabras que no ha dicho?']],
      [/\b(praise|positive|compliment|support|enthusiasm)\b/, ['What makes you confident it was praise rather than a diplomatic warning?', '¿Qué te hace pensar que fue un elogio y no una advertencia diplomática?']],
      ['Give me two plausible readings and a neutral question that could distinguish between them.', 'Dame dos interpretaciones plausibles y una pregunta neutral que ayude a distinguirlas.'],
    ], [
      [/\b(staff|people|hiring|resources|team)\b/, ['Assume no additional staff are available. What would you scale back, and why?', 'Supón que no hay más personal disponible. ¿Qué reducirías y por qué?']],
      [/\b(deadline|schedule|time|timeline)\b/, ['The deadline is fixed. How would you challenge the scope while preserving trust?', 'El plazo es fijo. ¿Cómo cuestionarías el alcance sin perder la confianza?']],
      ['Now address the director directly. Acknowledge the ambiguity and propose a concrete next step.', 'Ahora dirígete directamente a la directora. Reconoce la ambigüedad y propón un paso concreto.'],
    ]);

  if (typeof module !== 'undefined') module.exports = { escenas, seguir };
  else window.dialogoLibre = { escenas, seguir };
})();
