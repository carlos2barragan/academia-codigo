// El recorrido "Mira → Entiende → Practica guiado" de Gramática B1–B2 (ing-gram-1 a 6), para hispanohablantes.
// Las frases son distintas de las de los retos: enseñan el patrón y las palabras, no la respuesta.
// En "codigo", lo que va después de "#" es la traducción o la explicación y no se lee en voz alta.

module.exports = {
  'ing-gram-1': {
    corto: 'Present perfect',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un puente entre el pasado y hoy',
        codigo: `I have lost my umbrella.        # he perdido (y sigo sin él)
She has broken her arm.         # se ha roto el brazo

live, lived, lived              # vivir
finish, finished, finished      # terminar
be, was, been                   # ser, estar
see, saw, seen                  # ver
eat, ate, eaten                 # comer
know, knew, known               # saber, conocer`,
        subtitulos: [
          'El present perfect habla de algo del pasado que todavía importa hoy.',
          'Fórmula: have + participio. Con he, she, it se usa has.',
          'El participio es la tercera forma. En los regulares es igual al pasado.',
          'Memoriza los irregulares: been, seen, eaten, known.',
        ],
      },
      {
        titulo: 'ever, never, just, already y yet',
        codigo: `Have you ever flown a kite?       # ¿alguna vez has volado una cometa?
My dad has never been to Asia.    # nunca ha estado en Asia
They have just arrived.           # acaban de llegar
I have already paid.              # ya he pagado
Has the bus left yet?             # ¿ya se ha ido el autobús?
We have not eaten yet.            # todavía no hemos comido
snow, rain                        # nieve, lluvia`,
        subtitulos: [
          'ever (alguna vez) pregunta; never (nunca) niega. Van antes del participio.',
          'just es acabar de: They have just arrived.',
          'already es ya, en frases afirmativas.',
          'yet va al final: ya (en preguntas) o todavía (en negativas).',
        ],
      },
      {
        titulo: 'for y since',
        codigo: `He has been here for two hours.         # hace dos horas que está
He has been here since nine.            # está desde las nueve
I have had this car since 2015.         # tengo este coche desde 2015
They have studied French for a year.    # estudian francés hace un año
We have been waiting since Monday.      # esperando desde el lunes`,
        subtitulos: [
          'Si algo empezó antes y sigue, el español usa presente: tengo, estoy.',
          'El inglés usa el present perfect: I have had, I have been.',
          'for + cuánto dura: two hours, a year. since + cuándo empezó: nine, 2015.',
          'have been + -ing insiste en que lleva un buen rato pasando.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I am here since May.
I have been here since May.        # bien

# mal: I have seen her yesterday.
I saw her yesterday.               # bien: fecha terminada, pasado simple

# mal: He has went home.
He has gone home.                  # bien

# mal: since three days
for three days                     # bien`,
        subtitulos: [
          'El error más común: usar presente con since o for, como en español.',
          'Con ayer o una fecha terminada va el pasado simple.',
          'Después de have va el participio: gone, no went.',
        ],
      },
    ],
    traza: {
      codigo: `My sister has never driven a truck.
I have just made dinner.
She has been a nurse for six years.
Have they called yet?`,
      pasos: [
        { l: 1, m: [['auxiliar', 'has'], ['nunca', 'never'], ['participio', 'driven']], nota: 'my sister es como she: has. drive, drove, driven.' },
        { l: 2, m: [['auxiliar', 'have'], ['acabo de', 'just'], ['participio', 'made']], nota: 'just va entre have y el participio.' },
        { l: 3, m: [['auxiliar', 'has'], ['participio', 'been'], ['duración', 'for six years']], nota: 'Sigue siendo enfermera. Seis años es una duración: for.' },
        { l: 4, m: [['pregunta', 'Have they'], ['participio', 'called'], ['ya', 'yet']], nota: 'En la pregunta, have va delante y yet al final.' },
        { l: null, m: [['forma', 'have/has + participio'], ['duración', 'for'], ['inicio', 'since']], s: 'Mi hermana nunca ha conducido un camión.\nAcabo de hacer la cena.\nLleva seis años siendo enfermera.\n¿Ya han llamado?', nota: 'Todas conectan el pasado con el momento de ahora.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo se dice «Trabajo aquí desde marzo»?',
      opciones: ['I work here since March.', 'I have worked here since March.', 'I have worked here for March.'],
      correcta: 1,
      porque: [
        'Es el calco del español. Con since hace falta el present perfect.',
        'Eso es. Empezó en marzo y sigue: have + participio, con since.',
        'March es el momento en que empezó, no una duración: since.',
      ],
    },
    guiado: {
      enunciado: 'Completa con **have / has + participio**, o elige **for** o **since**.',
      codigo: `We ___ (be) friends for a long time.
My brother ___ (just / leave).
Have you ever ___ (drive) a bus?
She ___ (not / call) me yet.
They have lived there ___ April. (for / since)
I have waited ___ twenty minutes. (for / since)`,
      huecos: [
        { ok: ['have been', "'ve been"], pista: 'we + have + el participio de be.' },
        { ok: ['has just left'], pista: 'my brother es como he: has, luego just y el participio de leave.' },
        { ok: ['driven'], pista: 'La tercera forma de drive.' },
        { ok: ['has not called', "hasn't called"], pista: 'has + not + participio regular.' },
        { ok: ['since'], pista: 'April es cuando empezó.' },
        { ok: ['for'], pista: 'twenty minutes es cuánto dura.' },
      ],
    },
  },

  'ing-gram-2': {
    corto: 'Futuro: will, going to y más',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'will: lo decides ahora o lo supones',
        codigo: `It is cold. I will close the window.      # la cierro (lo decido ya)
That bag looks heavy. I will help you.    # te ayudo
I think they will win.                    # creo que ganarán
I will phone you tonight.                 # te llamaré esta noche

call, phone, ring                         # llamar por teléfono
later, soon, tonight                      # luego, pronto, esta noche`,
        subtitulos: [
          'El inglés tiene varias formas de futuro: dependen de la intención.',
          'will + verbo base: decisión del momento, oferta o promesa.',
          'También para lo que crees que pasará: I think...',
          'will es igual para todas las personas: nunca lleva -s.',
        ],
      },
      {
        titulo: 'going to y continuo: ya está planeado',
        codigo: `I am going to learn French.              # voy a aprender francés
She is going to study law.               # va a estudiar derecho
Be careful! You are going to fall.       # te vas a caer
We are flying to Cusco on Friday.        # volamos el viernes
What are you doing tonight?              # ¿qué haces esta noche?

medicine, law, weekend                   # medicina, derecho, finde`,
        subtitulos: [
          'going to es el plan que ya tenías decidido.',
          'También cuando ves venir algo: alguien a punto de caerse.',
          'El presente continuo sirve para citas ya cerradas, con día o billete.',
          'this weekend es este fin de semana.',
        ],
      },
      {
        titulo: 'Quizás y los días libres',
        codigo: `It might snow tonight.              # puede que nieve
She may be late.                    # quizá llegue tarde
Maybe he will come.                 # quizá venga
Perhaps we will stay.               # quizá nos quedemos
I am not going out tomorrow.        # mañana no salgo
I have the day off on Monday.       # el lunes libro`,
        subtitulos: [
          'may y might significan quizá. Después va el verbo base, sin to.',
          'maybe y perhaps van al principio y la frase sigue con will.',
          'Un plan negativo para mañana: am not + verbo con -ing.',
          'have the day off es tener el día libre.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I will to help you.
I will help you.                        # bien

# mal: She might to come.
She might come.                         # bien

# mal: Tomorrow I go to the party.
Tomorrow I am going to the party.       # bien

# mal: Text me when you will arrive.
Text me when you arrive.                # bien`,
        subtitulos: [
          'El error más común: poner to después de will o might.',
          'Mañana voy no se dice I go: usa un futuro.',
          'Después de when o if no se pone will.',
        ],
      },
    ],
    traza: {
      codigo: `We are going to paint the house.
I think it will be easy.
The doorbell is ringing. I will get it.
Maybe they will not come.`,
      pasos: [
        { l: 1, m: [['forma', 'are going to'], ['intención', 'plan'], ['verbo', 'paint']], nota: 'Ya lo habíais decidido antes: going to.' },
        { l: 2, m: [['forma', 'will'], ['intención', 'opinión'], ['verbo', 'be']], nota: 'I think anuncia una suposición: will.' },
        { l: 3, m: [['forma', 'will'], ['intención', 'decido ahora'], ['verbo', 'get']], nota: 'Suena el timbre y lo decides en ese instante: will.' },
        { l: 4, m: [['quizá', 'Maybe'], ['forma', 'will not'], ['verbo', 'come']], nota: 'Maybe abre la frase y luego va un futuro normal.' },
        { l: null, m: [['plan', 'going to'], ['cita fija', 'am/is/are + -ing'], ['ahora o suposición', 'will'], ['quizá', 'might / may']], s: 'Vamos a pintar la casa.\nCreo que será fácil.\nLlaman al timbre. Ya voy yo.\nQuizá no vengan.', nota: 'Antes de elegir, pregúntate cuándo se decidió y cuán seguro estás.' },
      ],
    },
    quiz: {
      pregunta: 'Llaman a la puerta y decides abrir en ese momento. ¿Qué dices?',
      opciones: ['I am going to open it.', 'I will open it.', 'I open it.'],
      correcta: 1,
      porque: [
        'going to es para algo que ya tenías planeado, y esto lo decides ahora.',
        'Eso es. Una decisión del momento lleva will.',
        'El presente simple no sirve para anunciar lo que vas a hacer ya.',
      ],
    },
    guiado: {
      enunciado: 'Elige la forma de futuro que pide cada situación.',
      codigo: `I think you ___ love this city. (will, predicción)
Careful! That glass ___ fall. (se ve venir, con going to)
This box is heavy. I ___ carry it for you. (decido ahora)
We ___ (have) dinner with Ana on Friday. (cita fija)
She ___ (not / come) to class tomorrow. (plan)
It ___ be a good idea. (quizá)`,
      huecos: [
        { ok: ['will'], pista: 'La palabra de las predicciones.' },
        { ok: ['is going to'], pista: 'that glass es como it: is + going to.' },
        { ok: ['will', "'ll"], pista: 'Es una oferta que haces en ese momento.' },
        { ok: ['are having'], pista: 'Presente continuo: are + have con -ing (cae la e).' },
        { ok: ['is not coming', "isn't coming"], pista: 'is + not + come con -ing.' },
        { ok: ['might', 'may', 'could'], pista: 'El modal de la posibilidad.' },
      ],
    },
  },

  'ing-gram-3': {
    corto: 'Condicionales',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'Lo que sí puede pasar',
        codigo: `If you freeze water, it becomes ice.       # siempre pasa
If I am tired, I go to bed.                # costumbre
If you practise, you will improve.         # si practicas, mejorarás
If it is sunny, we will walk.              # si hace sol, iremos a pie
You will pass the test if you work hard.   # aprobarás si te esfuerzas`,
        subtitulos: [
          'Un condicional tiene dos partes: la condición (con if) y el resultado.',
          'Hechos que siempre pasan: presente en las dos partes.',
          'Algo posible en el futuro: if + presente, y will + verbo base.',
          'pass es aprobar. La parte del if puede ir al principio o al final.',
        ],
      },
      {
        titulo: 'Imaginar algo irreal ahora',
        codigo: `If I had a boat, I would fish every day.         # si tuviera un barco
If he were taller, he would play basketball.     # si fuera más alto
If we knew his number, we would call him.        # si supiéramos
I would visit Japan if I had more holidays.      # visitaría Japón

money, travel, world                             # dinero, viajar, mundo`,
        subtitulos: [
          'Para imaginar: if + pasado, y would + verbo base.',
          'El verbo está en pasado, pero habla de ahora: tuviera, supiera, fuera.',
          'Con to be se usa were para todos: if I were, if he were.',
          'would es el visitaría o compraría del español.',
        ],
      },
      {
        titulo: 'El pasado que no fue, y unless',
        codigo: `If we had left earlier, we would have arrived.     # si hubiéramos salido
He would have won if he had trained.               # habría ganado
If I had seen you, I would have waved.             # si te hubiera visto
Unless we leave now, we will be late.              # a menos que salgamos`,
        subtitulos: [
          'El pasado que no ocurrió: if + had + participio, y would have + participio.',
          'had left es hubiéramos salido; would have arrived, habríamos llegado.',
          'unless significa a menos que, o si no: ya lleva el no dentro.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: If I will see her, I will tell her.
If I see her, I will tell her.                # bien

# mal: If I would have a dog, I would walk more.
If I had a dog, I would walk more.            # bien

# mal: If I would have known, I would go.
If I had known, I would have gone.            # bien`,
        subtitulos: [
          'El error más común: poner will o would justo después de if.',
          'En español no es si tendría, es si tuviera: if I had.',
          'En el pasado irreal cambian las dos partes.',
        ],
      },
    ],
    traza: {
      codigo: `If you mix blue and yellow, you get green.
If we finish early, we will have a drink.
If I lived by the sea, I would swim daily.
If she had asked, I would have helped.`,
      pasos: [
        { l: 1, m: [['condición', 'presente: mix'], ['resultado', 'presente: get']], nota: 'Es un hecho que siempre ocurre.' },
        { l: 2, m: [['condición', 'presente: finish'], ['resultado', 'will have']], nota: 'Puede pasar. El futuro va solo en el resultado.' },
        { l: 3, m: [['condición', 'pasado: lived'], ['resultado', 'would swim']], nota: 'No vivo junto al mar: es imaginación.' },
        { l: 4, m: [['condición', 'had asked'], ['resultado', 'would have helped']], nota: 'Ya pasó: no preguntó y no ayudé.' },
        { l: null, m: [['hecho', 'presente / presente'], ['posible', 'presente / will'], ['irreal', 'pasado / would'], ['pasado irreal', 'had + part. / would have']], s: 'Si mezclas azul y amarillo, sale verde.\nSi acabamos pronto, tomaremos algo.\nSi viviera junto al mar, nadaría cada día.\nSi hubiera preguntado, la habría ayudado.', nota: 'Cuanto menos real, más atrás va el verbo.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo se dice «Si tuviera un jardín, plantaría tomates»?',
      opciones: ['If I would have a garden, I would grow tomatoes.', 'If I had a garden, I would grow tomatoes.', 'If I have a garden, I would grow tomatoes.'],
      correcta: 1,
      porque: [
        'Detrás de if no va would: la condición va en pasado.',
        'Eso es. if + pasado, would + verbo base.',
        'Con would en el resultado, la condición tiene que ir en pasado: had.',
      ],
    },
    guiado: {
      enunciado: 'Mira las dos partes de cada frase y pon el verbo en su forma.',
      codigo: `If you press this button, the light ___ (turn) on.
If it ___ (snow) tomorrow, we will stay in.
If I ___ (have) a car, I would drive to work.
If they invited me, I ___ (go).
If he ___ (call), I would have answered.
___ you wear a coat, you will get cold. (a menos que)`,
      huecos: [
        { ok: ['turns'], pista: 'Hecho que siempre pasa: presente, y the light es como it.' },
        { ok: ['snows'], pista: 'Detrás de if va presente, no will.' },
        { ok: ['had'], pista: 'El resultado lleva would: la condición va en pasado.' },
        { ok: ['would go', "'d go"], pista: 'Resultado imaginario: would + verbo base.' },
        { ok: ['had called'], pista: 'El resultado es would have: la condición es had + participio.' },
        { ok: ['unless'], pista: 'Una sola palabra que significa si no.' },
      ],
    },
  },

  'ing-gram-4': {
    corto: 'Verbos modales',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'Obligación, prohibido y no hace falta',
        codigo: `You must stop at a red light.          # tienes que parar
I have to work tomorrow.               # tengo que trabajar
You must not park here.                # prohibido aparcar
Children cannot enter.                 # no pueden entrar
Dogs are not allowed to come in.       # no se permiten perros
You do not have to cook.               # no hace falta que cocines
You do not need to wait.               # no hace falta que esperes`,
        subtitulos: [
          'Un modal va delante de otro verbo, que se queda tal cual.',
          'must y have to: es obligatorio.',
          'must not, cannot y are not allowed to: está prohibido.',
          'do not have to o do not need to: no hace falta.',
        ],
      },
      {
        titulo: 'Consejo y deducción',
        codigo: `You should drink more water.             # deberías beber más agua
You ought to phone your mum.             # deberías llamar a tu madre
You had better leave now.                # más te vale irte
He runs marathons. He must be fit.       # debe de estar en forma
That cannot be true.                     # eso no puede ser verdad
It could be a mistake.                   # podría ser un error
She might know. It may snow later.       # quizá`,
        subtitulos: [
          'should es el consejo: deberías. ought to y had better también valen.',
          'must también deduce: debe de ser.',
          'cannot o could not: imposible, no puede ser.',
          'might, may y could: es posible, quizá.',
        ],
      },
      {
        titulo: 'Permiso, favores y el pasado',
        codigo: `Can I sit here?                          # ¿puedo sentarme?
May I use your phone?                    # ¿me permite el teléfono?
Could you pass me the salt, please?      # ¿me pasas la sal?
Would you mind closing the door?         # ¿te importaría cerrar?
I could not sleep last night.            # no pude dormir
She was not able to open the box.        # no fue capaz de abrirla

rest, help, doctor                       # descansar, ayudar, médico`,
        subtitulos: [
          'Para pedir permiso: Can I, Could I o May I.',
          'Para pedir un favor: Could you... please?',
          'could not o was not able to: no pude.',
          'rest es descansar y help es ayudar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: You must to wait.
You must wait.                 # bien

# mal: He cans cook.
He can cook.                   # bien

# mal: You must not pay.   (si es gratis)
You do not have to pay.        # bien`,
        subtitulos: [
          'El error más común: poner to después de must, can o should.',
          'Los modales nunca llevan -s: he can, no he cans.',
          'must not es prohibido; do not have to es que no hace falta.',
        ],
      },
    ],
    traza: {
      codigo: `Pilots must sleep before a flight.
You should wear a hat today.
He cannot be asleep. I can hear him.
We do not need to hurry.`,
      pasos: [
        { l: 1, m: [['modal', 'must'], ['idea', 'obligación'], ['verbo base', 'sleep']], nota: 'Es una norma: must, y sleep sin to.' },
        { l: 2, m: [['modal', 'should'], ['idea', 'consejo'], ['verbo base', 'wear']], nota: 'No es obligatorio, solo recomendable.' },
        { l: 3, m: [['modal', 'cannot'], ['idea', 'imposible'], ['prueba', 'I can hear him']], nota: 'Si lo oigo, es imposible que duerma.' },
        { l: 4, m: [['forma', 'do not need to'], ['idea', 'no hace falta'], ['verbo', 'hurry']], nota: 'Puedes correr si quieres, pero no es necesario.' },
        { l: null, m: [['obligación', 'must / have to'], ['consejo', 'should'], ['prohibido', 'must not'], ['no hace falta', 'do not have to']], s: 'Los pilotos deben dormir antes de volar.\nHoy deberías llevar sombrero.\nNo puede estar dormido. Lo oigo.\nNo hace falta que corramos.', nota: 'Primero piensa la idea; después elige el modal.' },
      ],
    },
    quiz: {
      pregunta: 'La entrada es gratis. ¿Cómo dices «No tienes que pagar»?',
      opciones: ['You must not pay.', 'You do not have to pay.', 'You do not must pay.'],
      correcta: 1,
      porque: [
        'Eso significaría que está prohibido pagar.',
        'Eso es. do not have to quiere decir que no hace falta.',
        'must no usa do: y además aquí no se prohíbe nada.',
      ],
    },
    guiado: {
      enunciado: 'Escribe el modal que pide cada situación.',
      codigo: `You ___ show your passport. It is the rule. (obligación)
You ___ use your phone during the exam. (prohibido)
You look tired. You ___ go to bed. (consejo)
That ___ be my bag. Mine is red. (imposible)
___ I borrow your pen? (pedir permiso)
Last week I ___ go out. (no pude)`,
      huecos: [
        { ok: ['must', 'have to'], pista: 'Cuatro letras, o have + to.' },
        { ok: ['must not', "mustn't", 'cannot', 'can not', "can't", 'are not allowed to', "aren't allowed to"], pista: 'El modal de obligación, pero en negativo.' },
        { ok: ['should', 'ought to', 'had better'], pista: 'La palabra de deberías.' },
        { ok: ['cannot', 'can not', "can't", 'could not', "couldn't"], pista: 'No puede ser.' },
        { ok: ['can', 'may', 'could'], pista: 'Uno de los tres modales de permiso.' },
        { ok: ['could not', "couldn't", 'was not able to', "wasn't able to"], pista: 'El pasado de can, en negativo.' },
      ],
    },
  },

  'ing-gram-5': {
    corto: 'Voz pasiva',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: importa lo que pasa, no quién',
        codigo: `Someone paints the wall.        # alguien pinta la pared
The wall is painted.            # la pared se pinta
Rice is grown in Asia.          # el arroz se cultiva en Asia
These bags are sold here.       # estas bolsas se venden aquí`,
        subtitulos: [
          'En la pasiva, lo que recibe la acción pasa a ser el sujeto.',
          'Fórmula: be + participio.',
          'El que lo hace (someone, they) desaparece; by lo añade si importa.',
          'Muchas veces equivale al se del español.',
        ],
      },
      {
        titulo: 'El participio',
        codigo: `speak, spoke, spoken             # hablar
break, broke, broken             # romper
make, made, made                 # fabricar, hacer
build, built, built              # construir
steal, stole, stolen             # robar
find, found, found               # encontrar
solve, clean, repair             # resolver, limpiar, reparar
wallet, purse                    # cartera, monedero o bolso`,
        subtitulos: [
          'El participio es la tercera forma del verbo.',
          'En los regulares es igual al pasado: solved, cleaned, repaired.',
          'Los irregulares se memorizan: spoken, broken, made, built, stolen.',
          'wallet es la cartera; purse, el monedero o el bolso.',
        ],
      },
      {
        titulo: 'El tiempo se ve en be',
        codigo: `The door is locked at night.             # presente
The letter was sent last week.           # pasado
The winner will be chosen on Friday.     # futuro
The lights have been repaired.           # present perfect
My bike was stolen.                      # me robaron la bici`,
        subtitulos: [
          'Presente: am, is, are. Pasado: was, were.',
          'Futuro: will be. Present perfect: has been o have been.',
          'Si el sujeto es plural: are, were, have been.',
          'Me robaron algo se dice empezando por la cosa: fue robada.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: The song was wrote by her.
The song was written by her.           # bien

# mal: The shop closed by the police.
The shop was closed by the police.     # bien

# mal: Me stole the phone.
My phone was stolen.                   # bien

# mal: Here sells bread.
Bread is sold here.                    # bien`,
        subtitulos: [
          'El error más común: usar el pasado en vez del participio.',
          'Otro: olvidar be. Sin be no hay pasiva.',
          'No traduzcas me robaron palabra por palabra.',
        ],
      },
    ],
    traza: {
      codigo: `Coffee is grown in Colombia.
The bridge was opened in 1990.
Your order will be sent on Monday.
The tickets have been sold.`,
      pasos: [
        { l: 1, m: [['sujeto', 'Coffee'], ['be', 'is'], ['participio', 'grown']], nota: 'Es algo general: be en presente.' },
        { l: 2, m: [['sujeto', 'The bridge'], ['be', 'was'], ['participio', 'opened']], nota: 'Pasó en 1990: be en pasado.' },
        { l: 3, m: [['sujeto', 'Your order'], ['be', 'will be'], ['participio', 'sent']], nota: 'Aún no ha pasado: will be.' },
        { l: 4, m: [['sujeto', 'The tickets'], ['be', 'have been'], ['participio', 'sold']], nota: 'Ya está hecho y se nota ahora: have been, en plural.' },
        { l: null, m: [['pasiva', 'be + participio'], ['el tiempo', 'lo marca be']], s: 'El café se cultiva en Colombia.\nEl puente se inauguró en 1990.\nTu pedido se enviará el lunes.\nLas entradas ya se han vendido.', nota: 'El participio no cambia; lo que cambia es be.' },
      ],
    },
    quiz: {
      pregunta: 'Pasa a pasiva: «Someone washed the car.»',
      opciones: ['The car is washed.', 'The car was washed.', 'The car was wash.'],
      correcta: 1,
      porque: [
        'washed está en pasado, así que be también: was.',
        'Eso es. be en pasado + participio.',
        'Falta el participio: washed, no wash.',
      ],
    },
    guiado: {
      enunciado: 'Forma la **pasiva** con el tiempo que pida cada frase.',
      codigo: `Many emails ___ (send) every day.
This poem ___ (write) in 1890.
The new school ___ (open) next year.
The keys ___ (find) already.
Thieves stole my phone. → My phone ___.`,
      huecos: [
        { ok: ['are sent'], pista: 'Presente y plural: are + participio de send.' },
        { ok: ['was written'], pista: 'Pasado: was + participio de write.' },
        { ok: ['will be opened'], pista: 'Futuro: will be + participio.' },
        { ok: ['have been found'], pista: 'already: have been + participio de find.' },
        { ok: ['was stolen', 'got stolen', 'has been stolen'], pista: 'stole está en pasado: be en pasado + participio de steal.' },
      ],
    },
  },

  'ing-gram-6': {
    corto: 'Estilo indirecto y relativos',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'Contar lo que alguien dijo',
        codigo: `"I am hungry," Leo said.
Leo said he was hungry.               # dijo que tenía hambre
"I work in a bank," she said.
She said she worked in a bank.        # dijo que trabajaba
"I will help," he said.
He said he would help.                # dijo que ayudaría
"I have lost my keys," Eva said.
Eva said she had lost her keys.       # dijo que había perdido`,
        subtitulos: [
          'Al contar lo que otro dijo, el verbo da un paso hacia atrás.',
          'am e is pasan a was. will pasa a would.',
          'El presente pasa a pasado (work, worked) y have pasa a had.',
          'También cambian las personas: I pasa a he o she.',
        ],
      },
      {
        titulo: 'Preguntas, órdenes, say y tell',
        codigo: `"Are you ready?" he asked me.
He asked me if I was ready.            # me preguntó si
She asked me whether I could swim.     # whether también es si
"Sit down," she told me.
She told me to sit down.               # que me sentara
He said that he did not understand.    # que no entendía
He told me that he was busy.           # que estaba ocupado

know, understand                       # saber, entender`,
        subtitulos: [
          'Una pregunta de sí o no se cuenta con if o whether, sin orden de pregunta.',
          'Una orden se cuenta con told + persona + to + verbo.',
          'said no lleva persona detrás; told sí: told me.',
          'No sabía o no entendía: did not + verbo.',
        ],
      },
      {
        titulo: 'who, that, which, where',
        codigo: `The woman who sells fruit is my aunt.       # la señora que...
The phone which I bought is new.            # el móvil que...
The film that we saw was long.              # la película que...
The town where she grew up is quiet.        # el pueblo donde...`,
        subtitulos: [
          'El español usa que para casi todo; el inglés mira de qué se habla.',
          'who o that para personas.',
          'which o that para cosas.',
          'where para el lugar donde pasa algo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: He said me that he was busy.
He told me that he was busy.          # bien

# mal: She asked me did I have a car.
She asked me if I had a car.          # bien

# mal: He told me open the window.
He told me to open the window.        # bien

# mal: the girl which sings
the girl who sings                    # bien`,
        subtitulos: [
          'El error más común: said me. Con persona se usa told.',
          'Al contar una pregunta no se usa do ni did delante.',
          'which es para cosas; para personas, who.',
        ],
      },
    ],
    traza: {
      codigo: `"I am studying," Marta said.
Marta said she was studying.
"Do you have a car?" he asked.
He asked if I had a car.
The boy who called is my cousin.`,
      pasos: [
        { l: 1, m: [['frase directa', 'I am studying'], ['quién', 'Marta']], nota: 'Estas son las palabras exactas de Marta.' },
        { l: 2, m: [['sujeto', 'she (era I)'], ['verbo', 'was studying (era am)']], nota: 'Un paso atrás: am se convierte en was.' },
        { l: 3, m: [['pregunta', 'Do you have'], ['tipo', 'sí o no']], nota: 'Una pregunta de sí o no, con do.' },
        { l: 4, m: [['unión', 'if'], ['verbo', 'had (era have)']], nota: 'Desaparece do, entra if y el verbo retrocede.' },
        { l: 5, m: [['persona', 'The boy'], ['relativo', 'who'], ['qué hizo', 'called']], nota: 'who une las dos ideas porque habla de una persona.' },
        { l: null, m: [['am/is', 'was'], ['will', 'would'], ['have', 'had'], ['personas', 'who'], ['lugares', 'where']], s: 'Marta dijo que estaba estudiando.\nÉl preguntó si yo tenía coche.\nEl chico que llamó es mi primo.', nota: 'Primero cambia la persona, después el tiempo.' },
      ],
    },
    quiz: {
      pregunta: '«I will pay», said Dan. ¿Cómo lo cuentas?',
      opciones: ['Dan said he would paid.', 'Dan said he would pay.', 'Dan told he would pay.'],
      correcta: 1,
      porque: [
        'Después de would va el verbo base: pay.',
        'Eso es. will retrocede a would y pay se queda igual.',
        'told necesita una persona detrás: told me. Aquí es said.',
      ],
    },
    guiado: {
      enunciado: 'Pasa a **estilo indirecto** o completa con la palabra de relativo.',
      codigo: `"I am busy," Tom said. → Tom said he ___ busy.
"I have a dog," she said. → She said she ___ a dog.
"We will wait," they said. → They said they ___ wait.
"Can you cook?" he asked me. → He asked me ___ I could cook.
"Open your book," she told me. → She told me ___ my book.
The house ___ my grandma lives is very old.
The nurse ___ helped me was kind.`,
      huecos: [
        { ok: ['was'], pista: 'El paso atrás de am con he.' },
        { ok: ['had'], pista: 'El pasado de have.' },
        { ok: ['would'], pista: 'El paso atrás de will.' },
        { ok: ['if', 'whether'], pista: 'La palabra que significa si.' },
        { ok: ['to open'], pista: 'Una orden se cuenta con to + verbo.' },
        { ok: ['where'], pista: 'Es un lugar donde pasa algo.' },
        { ok: ['who', 'that'], pista: 'Habla de una persona.' },
      ],
    },
  },
};
