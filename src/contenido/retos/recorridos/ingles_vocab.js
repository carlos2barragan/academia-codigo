// El recorrido "Mira → Entiende → Practica guiado" de Vocabulario y expresiones (ing-vocab-1 a 6).
// Las frases son distintas de las de los retos: enseñan las palabras y el patrón, no la respuesta.
// En "codigo", lo que va después de "#" es la traducción o la explicación y no se lee en voz alta.

module.exports = {
  'ing-vocab-1': {
    corto: 'Falsos amigos',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: palabras disfrazadas',
        codigo: `embarrassed                          # avergonzado (no embarazada)
pregnant                             # embarazada
He was embarrassed when he fell.     # le dio vergüenza caerse
My cousin is pregnant.               # está embarazada

constipated                          # estreñido (no resfriado)
cold                                 # resfriado
She has a cold.                      # está resfriada`,
        subtitulos: [
          'Un falso amigo se parece al español pero significa otra cosa.',
          'embarrassed es avergonzado. Embarazada se dice pregnant.',
          'constipated no es resfriado: es estreñido.',
          'Estar resfriado se dice tener un cold: She has a cold.',
        ],
      },
      {
        titulo: 'Lugares y personas',
        codigo: `library                              # biblioteca
bookstore, bookshop                  # librería
We study in the library.             # estudiamos en la biblioteca
There is a bookshop on my street.    # hay una librería en mi calle

colleague, coworker                  # compañero de trabajo
classmate                            # compañero de clase
I had lunch with a colleague.        # comí con un compañero`,
        subtitulos: [
          'library es la biblioteca: allí te prestan libros.',
          'La librería, donde los compras, es bookstore o bookshop.',
          'Compañero de trabajo es colleague o coworker.',
          'Para el de clase se dice classmate.',
        ],
      },
      {
        titulo: 'Actualmente, asistir, sensible',
        codigo: `currently, nowadays, at the moment    # actualmente
actually                              # en realidad
attend, attended                      # asistir, asistió
realize, realized                     # darse cuenta (realise)
sensitive                             # sensible, que se emociona
sensible                              # sensato

Currently she works in Quito.         # actualmente trabaja en Quito
He attended the course.               # asistió al curso`,
        subtitulos: [
          'actually no es actualmente: significa en realidad.',
          'attend es asistir a algo. En pasado, attended.',
          'realize es darse cuenta. En inglés británico se escribe realise.',
          'sensitive es sensible; sensible es sensato. Se cruzan: cuidado.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I assisted to the concert.
I attended the concert.                 # bien

# mal: He is constipated, he needs tissues.
He has a cold, he needs tissues.        # bien

# mal: Actually I work in a hotel.   (querías decir actualmente)
Currently I work in a hotel.            # bien

# mal: a very sensible baby   (que llora por todo)
a very sensitive baby                   # bien`,
        subtitulos: [
          'El error más común: traducir por el parecido.',
          'assist es ayudar; ir a un evento es attend.',
          'Si una palabra se parece mucho al español, compruébala en un diccionario.',
        ],
      },
    ],
    traza: {
      codigo: `I was so embarrassed in class.
Nowadays many people work from home.
We realised we were lost.
He is a sensitive and sensible man.`,
      pasos: [
        { l: 1, m: [['palabra', 'embarrassed'], ['significa', 'avergonzado']], nota: 'Habla de vergüenza, no de embarazo.' },
        { l: 2, m: [['palabra', 'Nowadays'], ['significa', 'hoy en día']], nota: 'Otra forma de decir actualmente.' },
        { l: 3, m: [['palabra', 'realised'], ['significa', 'nos dimos cuenta']], nota: 'No es realizar. Aquí está escrito a la británica.' },
        { l: 4, m: [['sensitive', 'sensible'], ['sensible', 'sensato']], nota: 'Las dos juntas para ver la diferencia.' },
        { l: null, m: [['regla', 'se parece, pero no es igual']], s: 'Pasé mucha vergüenza en clase.\nHoy en día mucha gente trabaja desde casa.\nNos dimos cuenta de que nos habíamos perdido.\nEs un hombre sensible y sensato.', nota: 'Aprende cada palabra dentro de una frase.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices «Mi hermana está embarazada»?',
      opciones: ['My sister is embarrassed.', 'My sister is pregnant.', 'My sister is constipated.'],
      correcta: 1,
      porque: [
        'Eso dice que tu hermana está avergonzada.',
        'Eso es. Embarazada es pregnant.',
        'Eso dice que tu hermana está estreñida.',
      ],
    },
    guiado: {
      enunciado: 'Elige la palabra inglesa correcta. La pista en español va entre paréntesis.',
      codigo: `Tom forgot my name and felt very ___. (avergonzado)
You can borrow that novel from the ___. (biblioteca)
Stay in bed if you have a ___. (resfriado)
___ they are painting the school. (actualmente)
Think first. Be ___. (sensato)
Be kind to her: she is very ___. (sensible)
Did you ___ the class? (asistir a)
Did you ___ the door was open? (darte cuenta)`,
      huecos: [
        { ok: ['embarrassed'], pista: 'Se parece a embarazada, pero es de vergüenza.' },
        { ok: ['library'], pista: 'Donde prestan libros.' },
        { ok: ['cold'], pista: 'La misma palabra que frío.' },
        { ok: ['currently', 'nowadays', 'at the moment'], pista: 'No es actually.' },
        { ok: ['sensible'], pista: 'La que se parece a sensible significa otra cosa.' },
        { ok: ['sensitive'], pista: 'Termina en -tive.' },
        { ok: ['attend'], pista: 'No es assist.' },
        { ok: ['realize', 'realise'], pista: 'Se parece a realizar.' },
      ],
    },
  },

  'ing-vocab-2': {
    corto: 'Frases para el día a día',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'Presentarte',
        codigo: `Hi, I am Pedro.                  # hola, soy Pedro
Hello, my name is Lucia.         # me llamo Lucía
Nice to see you again.           # qué bueno volver a verte
Pleased to hear that.            # me alegra oírlo

meet                             # conocer a alguien`,
        subtitulos: [
          'Hi es informal; Hello sirve siempre.',
          'Me llamo se dice my name is. También vale I am.',
          'La cortesía usa Nice to o Pleased to, seguido de un verbo.',
          'meet es conocer por primera vez; see es volver a ver.',
        ],
      },
      {
        titulo: 'Pedir con cortesía',
        codigo: `I would like a glass of water, please.     # quisiera agua
Could I have a tea, please?                # ¿me pone un té?
The menu, please.                          # la carta, por favor
bill, check                                # cuenta
Excuse me, could you spell that, please?   # ¿puede deletrearlo?
sorry, repeat                              # perdón, repetir
How long does it take to walk to the zoo?  # ¿cuánto se tarda?
get to, airport                            # llegar a, aeropuerto`,
        subtitulos: [
          'I would like es quisiera. Suena mucho mejor que I want.',
          'Could I have pide algo. Could you pide que hagan algo.',
          'La cuenta es the bill; en Estados Unidos, the check.',
          'How long does it take to + verbo pregunta cuánto se tarda.',
        ],
      },
      {
        titulo: 'Salir de un apuro',
        codigo: `I do not cook very well.            # no cocino muy bien
I do not speak much French.         # no hablo mucho francés
lost, passport                      # perdido, pasaporte
She is looking for her glasses.     # busca sus gafas
I have a toothache.                 # me duelen las muelas
My back hurts.                      # me duele la espalda
head, headache                      # cabeza, dolor de cabeza`,
        subtitulos: [
          'very well (muy bien) va al final de la frase.',
          'Buscar es look for: am, is o are + looking for.',
          'No digas me duele: di I have a + dolor, o My + parte + hurts.',
          'lost es perdido y se usa con am, como un adjetivo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I want a juice.
I would like a juice, please.        # bien: más amable

# mal: He is looking his coat.
He is looking for his coat.          # bien

# mal: It hurts me the knee.
My knee hurts.                       # bien

# mal: I speak not well Italian.
I do not speak Italian very well.    # bien`,
        subtitulos: [
          'El error más común: pedir con I want, que suena exigente.',
          'Otro: olvidar el for de look for.',
          'Y me duele no se traduce palabra por palabra.',
        ],
      },
    ],
    traza: {
      codigo: `Good evening, my name is Sara.
Could I have a table for two, please?
How long does it take to drive to the beach?
Sorry, my knee hurts.`,
      pasos: [
        { l: 1, m: [['saludo', 'Good evening'], ['nombre', 'my name is Sara']], nota: 'Saludo de tarde o noche y presentación.' },
        { l: 2, m: [['petición', 'Could I have'], ['qué', 'a table for two'], ['cortesía', 'please']], nota: 'Pides algo para ti con Could I have.' },
        { l: 3, m: [['pregunta', 'How long does it take'], ['acción', 'to drive'], ['destino', 'to the beach']], nota: 'El primer to va con el verbo; el segundo, con el lugar.' },
        { l: 4, m: [['disculpa', 'Sorry'], ['parte', 'my knee'], ['dolor', 'hurts']], nota: 'El sujeto es la rodilla: ella es la que duele.' },
        { l: null, m: [['pedir', 'I would like / Could I have'], ['dolor', 'my ... hurts']], s: 'Buenas noches, me llamo Sara.\n¿Tiene una mesa para dos?\n¿Cuánto se tarda en coche hasta la playa?\nPerdón, me duele la rodilla.', nota: 'Aprende cada frase como un bloque y cambia solo una pieza.' },
      ],
    },
    quiz: {
      pregunta: 'Quieres pedir un té con educación. ¿Cuál suena mejor?',
      opciones: ['Give me a tea.', 'I would like a tea, please.', 'I want a tea now.'],
      correcta: 1,
      porque: [
        'Es una orden: suena brusco.',
        'Eso es. I would like y please suenan amables.',
        'I want con now suena exigente.',
      ],
    },
    guiado: {
      enunciado: 'Completa con la palabra que falta en cada frase útil.',
      codigo: `Hello, ___ name is Marcos.
Excuse me, ___ you help us, please?
I would ___ an orange juice.
How long does it ___ to cycle to work?
We are looking ___ the train station.
My ___ hurts. (espalda)
I have a ___. (dolor de muelas)`,
      huecos: [
        { ok: ['my'], pista: 'La palabra que significa mi.' },
        { ok: ['could', 'can', 'would'], pista: 'Un modal para pedir un favor.' },
        { ok: ['like'], pista: 'El verbo de quisiera.' },
        { ok: ['take'], pista: 'El verbo de tardar: cuatro letras.' },
        { ok: ['for'], pista: 'Sin esta palabra, look es solo mirar.' },
        { ok: ['back'], pista: 'Cuatro letras, empieza por b.' },
        { ok: ['toothache'], pista: 'tooth (diente) + ache (dolor), todo junto.' },
      ],
    },
  },

  'ing-vocab-3': {
    corto: 'Phrasal verbs',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la palabrita cambia todo',
        codigo: `Turn on the TV.              # enciende la tele
Turn off the TV.             # apaga la tele
Turn up the radio.           # sube el volumen
Turn down the radio.         # baja el volumen
Turn it off.                 # apágalo
Take off your shoes.         # quítate los zapatos`,
        subtitulos: [
          'Un phrasal verb es un verbo más una palabrita, y juntos cambian de sentido.',
          'turn on enciende y turn off apaga. up sube y down baja.',
          'off también sirve para quitar: take off es quitarse la ropa.',
          'Con it o them, la palabrita va al final: turn it off.',
        ],
      },
      {
        titulo: 'Buscar, cuidar, averiguar, llevarse',
        codigo: `We are looking for a hotel.             # buscamos un hotel
My aunt looks after my dog.             # cuida a mi perro
Let us find out the price.              # averigüemos el precio
Do you get on with your neighbours?     # ¿te llevas bien?
I get along with everyone.              # me llevo bien con todos`,
        subtitulos: [
          'look for es buscar; look after es cuidar. Solo cambia la palabrita.',
          'find out es averiguar, descubrir un dato.',
          'get on o get along (with) es llevarse bien.',
        ],
      },
      {
        titulo: 'Crecer, acabarse, rendirse, aplazar',
        codigo: `I grew up on a farm.                   # me crié en una granja
The car ran out of fuel.               # se quedó sin gasolina
Never give up your dreams.             # no renuncies a tus sueños
They put off the trip until June.      # aplazaron el viaje
The school called off the party.       # cancelaron la fiesta`,
        subtitulos: [
          'grow up es crecer; give up es rendirse o abandonar.',
          'run out of es quedarse sin algo.',
          'put off aplaza: se hará más tarde.',
          'call off cancela: ya no se hace.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: Turn off it.
Turn it off.                     # bien

# mal: I am looking my phone.
I am looking for my phone.       # bien

# mal: She looks after of the baby.
She looks after the baby.        # bien

# mal: Close the light.
Turn off the light.              # bien`,
        subtitulos: [
          'El error más común: decir cerrar la luz. Las luces se apagan con turn off.',
          'Con it, la palabrita va al final.',
          'No quites ni añadas palabritas: cada phrasal va tal cual.',
        ],
      },
    ],
    traza: {
      codigo: `Please take off your hat.
I will look after your plants.
We ran out of time.
Do not put it off.`,
      pasos: [
        { l: 1, m: [['verbo', 'take'], ['palabrita', 'off'], ['juntos', 'quitarse']], nota: 'take solo es coger; con off es quitarse.' },
        { l: 2, m: [['verbo', 'look'], ['palabrita', 'after'], ['juntos', 'cuidar']], nota: 'look solo es mirar; con after es cuidar.' },
        { l: 3, m: [['verbo', 'ran (run)'], ['palabrita', 'out of'], ['juntos', 'quedarse sin']], nota: 'run es irregular: en pasado, ran.' },
        { l: 4, m: [['verbo', 'put'], ['objeto', 'it'], ['palabrita', 'off']], nota: 'Con it, la palabrita se va al final.' },
        { l: null, m: [['off', 'apagar, quitar, aplazar'], ['out', 'acabarse, descubrir']], s: 'Quítate el sombrero, por favor.\nCuidaré tus plantas.\nNos quedamos sin tiempo.\nNo lo aplaces.', nota: 'Apréndelos dentro de una frase, no en una lista suelta.' },
      ],
    },
    quiz: {
      pregunta: 'En casa ya no queda café. ¿Qué dices?',
      opciones: ['We have run out of coffee.', 'We have called off coffee.', 'We have grown up of coffee.'],
      correcta: 0,
      porque: [
        'Eso es. run out of es quedarse sin algo.',
        'call off es cancelar un plan o un evento.',
        'grow up es crecer: aquí no tiene sentido.',
      ],
    },
    guiado: {
      enunciado: 'Completa con la palabrita correcta: **on, off, up, down, out, for, after**.',
      codigo: `It is dark. Turn ___ the lamp. (encender)
The radio is too loud. Turn it ___. (bajar)
I am looking ___ a new job. (buscar)
Who looks ___ your grandma? (cuidar)
Did you find ___ his address? (averiguar)
They put ___ the exam until May. (posponer)
My brother never gives ___. (rendirse)`,
      huecos: [
        { ok: ['on'], pista: 'Lo contrario de apagar.' },
        { ok: ['down'], pista: 'Lo contrario de subir.' },
        { ok: ['for'], pista: 'look + esta palabra = buscar.' },
        { ok: ['after'], pista: 'Normalmente significa después.' },
        { ok: ['out'], pista: 'Fuera: sacar un dato a la luz.' },
        { ok: ['off'], pista: 'La misma de apagar.' },
        { ok: ['up'], pista: 'La misma de subir.' },
      ],
    },
  },

  'ing-vocab-4': {
    corto: 'make, do, take, have',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'make: crear o producir',
        codigo: `make a cake                       # preparar un pastel
make a noise                      # hacer ruido
You made a good decision.         # tomaste una buena decisión
My son made a mistake.            # cometió un error
We made a plan for Sunday.        # hicimos un plan

make, made, made`,
        subtitulos: [
          'En español casi todo se hace. El inglés reparte entre make y do.',
          'make es crear o producir algo que antes no estaba.',
          'decision, mistake, plan, noise y cake van con make.',
          'En pasado, make es made.',
        ],
      },
      {
        titulo: 'do: tareas y actividades',
        codigo: `Who does the dishes at home?      # ¿quién friega?
Have you done your homework?      # ¿has hecho los deberes?
Could you do us a favor?          # ¿nos haces un favor?
I did well in the race.           # me fue bien
We do the shopping on Fridays.    # hacemos la compra

do, did, done`,
        subtitulos: [
          'do es para tareas y actividades que ya existen.',
          'dishes, homework, shopping y favor van con do.',
          'do well es irle bien a alguien. En pasado: did well.',
          'do cambia a does, did y done.',
        ],
      },
      {
        titulo: 'take, have y pay',
        codigo: `I always have a break at ten.       # descanso a las diez
Take a look at this photo.          # echa un vistazo
She has a shower every morning.     # se ducha cada mañana
Pay attention to the road.          # presta atención
Take care of your teeth.            # cuida tus dientes`,
        subtitulos: [
          'break, shower y look van con take o con have: las dos valen.',
          'La atención en inglés se paga: pay attention.',
          'take care of es cuidar de algo o de alguien.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I did a mistake.
I made a mistake.              # bien

# mal: Make your homework.
Do your homework.              # bien

# mal: Put attention.
Pay attention.                 # bien`,
        subtitulos: [
          'El error más común: traducir hacer siempre igual.',
          'Los deberes van con do; los errores, con make.',
          'Prestar o poner atención es pay, nunca put.',
        ],
      },
    ],
    traza: {
      codigo: `I have to make a phone call.
He does exercise before work.
Let us take a photo.
Please pay attention to me.`,
      pasos: [
        { l: 1, m: [['verbo', 'make'], ['con', 'a phone call']], nota: 'La llamada no existía: la produces. make.' },
        { l: 2, m: [['verbo', 'does'], ['con', 'exercise']], nota: 'El ejercicio es una actividad: do, aquí does.' },
        { l: 3, m: [['verbo', 'take'], ['con', 'a photo']], nota: 'Las fotos van con take.' },
        { l: 4, m: [['verbo', 'pay'], ['con', 'attention']], nota: 'Bloque fijo: pay attention.' },
        { l: null, m: [['make', 'crear'], ['do', 'tarea'], ['take / have', 'momentos'], ['pay', 'atención']], s: 'Tengo que hacer una llamada.\nHace ejercicio antes de trabajar.\nHagamos una foto.\nPréstame atención, por favor.', nota: 'Apunta cada sustantivo junto con su verbo.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es natural para decir «hacer la compra»?',
      opciones: ['make the shopping', 'do the shopping', 'take the shopping'],
      correcta: 1,
      porque: [
        'make es crear algo, y la compra es una tarea.',
        'Eso es. Las tareas de casa van con do.',
        'take no se usa con shopping para este sentido.',
      ],
    },
    guiado: {
      enunciado: 'Elige el verbo natural: **make, do, take** o **pay**. Ojo con el pasado.',
      codigo: `Stop it! You always ___ noise.
My dad ___ the dishes yesterday. (do, en pasado)
Can I ___ a photo of you?
You never ___ attention to me.
We ___ a big mistake last year. (make, en pasado)
Just ___ your best. (haz todo lo que puedas)`,
      huecos: [
        { ok: ['make'], pista: 'El ruido se produce.' },
        { ok: ['did'], pista: 'El pasado de do.' },
        { ok: ['take'], pista: 'El verbo de las fotos.' },
        { ok: ['pay'], pista: 'El mismo verbo que pagar.' },
        { ok: ['made'], pista: 'El pasado de make.' },
        { ok: ['do'], pista: 'your best es esfuerzo, una actividad.' },
      ],
    },
  },

  'ing-vocab-5': {
    corto: 'Preposiciones dependientes',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: cada palabra trae la suya',
        codigo: `My uncle is interested in history.     # interesado en
He is good at drawing.                 # se le da bien dibujar
She is afraid of the dark.             # le da miedo
We are proud of our team.              # orgullosos de
They are tired of the noise.           # hartos de`,
        subtitulos: [
          'Muchos adjetivos exigen una preposición concreta.',
          'No traduzcas la del español: bueno en es good at.',
          'interested va con in; afraid, proud y tired van con of.',
          'Apréndelas pegadas, como si fueran una sola palabra.',
        ],
      },
      {
        titulo: 'Verbos con preposición',
        codigo: `It depends on the price.              # depende del precio
She apologized for her mistake.       # se disculpó por su error
I look forward to the holidays.       # tengo ganas de vacaciones
We arrived at the station late.       # llegamos a la estación
They arrived in Peru on Monday.       # llegaron a Perú`,
        subtitulos: [
          'depend va con on, aunque en español sea de.',
          'apologize for: disculparse por algo.',
          'look forward to: tener muchas ganas de algo.',
          'arrive at un sitio concreto; arrive in una ciudad o un país.',
        ],
      },
      {
        titulo: 'Casado, responsable, distinto',
        codigo: `Tom is married to a nurse.              # casado con
Who is responsible for the kitchen?     # responsable de
Your phone is different from mine.      # distinto del mío
I am good at fixing things.             # se me da bien arreglar
She is tired of cooking every day.      # harta de cocinar`,
        subtitulos: [
          'married to es casado con. responsible for es responsable de.',
          'different from es lo más usado.',
          'También se oye different to y different than.',
          'Después de una preposición, el verbo va en -ing.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: It depends of you.
It depends on you.               # bien

# mal: He is married with Ana.
He is married to Ana.            # bien

# mal: We arrived to the park.
We arrived at the park.          # bien

# mal: She is good in tennis.
She is good at tennis.           # bien`,
        subtitulos: [
          'El error más común: copiar la preposición del español.',
          'Depende de es depends on; casado con es married to.',
          'Llegar a un sitio nunca es arrive to.',
        ],
      },
    ],
    traza: {
      codigo: `I am interested in your offer.
The ticket price depends on the day.
He apologized for shouting.
She is looking forward to the trip.`,
      pasos: [
        { l: 1, m: [['palabra', 'interested'], ['preposición', 'in']], nota: 'Interesado en: aquí coincide con el español.' },
        { l: 2, m: [['palabra', 'depends'], ['preposición', 'on']], nota: 'En español es de, pero en inglés es on.' },
        { l: 3, m: [['palabra', 'apologized'], ['preposición', 'for'], ['verbo', 'shouting']], nota: 'Después de for, el verbo lleva -ing. shout es gritar.' },
        { l: 4, m: [['palabra', 'looking forward'], ['preposición', 'to']], nota: 'Este to es una preposición: tiene ganas del viaje.' },
        { l: null, m: [['regla', 'palabra + su preposición']], s: 'Me interesa tu oferta.\nEl precio del billete depende del día.\nSe disculpó por gritar.\nTiene muchas ganas del viaje.', nota: 'Memoriza el bloque entero.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo se dice «Mi tía tiene miedo de los perros»?',
      opciones: ['My aunt is afraid to dogs.', 'My aunt is afraid of dogs.', 'My aunt has afraid of dogs.'],
      correcta: 1,
      porque: [
        'afraid no se une a una cosa con to.',
        'Eso es. be afraid of.',
        'afraid es un adjetivo: va con to be, no con have.',
      ],
    },
    guiado: {
      enunciado: 'Escribe la preposición que exige cada palabra.',
      codigo: `My kids are interested ___ space.
My sister is good ___ chess.
Our plans depend ___ money.
I am afraid ___ flying.
We look forward ___ your visit.
She apologized ___ the delay.
We arrived ___ the cinema at nine.
Laura is married ___ an engineer.`,
      huecos: [
        { ok: ['in'], pista: 'La que va con interested.' },
        { ok: ['at'], pista: 'Se te da bien algo: no es in.' },
        { ok: ['on'], pista: 'depend no usa of.' },
        { ok: ['of'], pista: 'La de tener miedo.' },
        { ok: ['to'], pista: 'La de tener ganas: dos letras.' },
        { ok: ['for'], pista: 'Disculparse por.' },
        { ok: ['at'], pista: 'Llegar a un sitio concreto.' },
        { ok: ['to'], pista: 'Casado con no usa with.' },
      ],
    },
  },

  'ing-vocab-6': {
    corto: 'Idioms',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: frases hechas',
        codigo: `The test was a piece of cake.         # facilísimo
It was raining cats and dogs.         # llovía a cántaros
She is under the weather today.       # está algo enferma
That phone cost an arm and a leg.     # carísimo

cake, dogs, weather                   # pastel, perros, clima
arm, leg                              # brazo, pierna`,
        subtitulos: [
          'Un idiom es una frase hecha: no se entiende palabra por palabra.',
          'En español pasa igual con estar chupado o costar un ojo de la cara.',
          'piece of cake es muy fácil; under the weather, sentirse mal.',
          'En inglés lo carísimo cuesta un brazo y una pierna.',
        ],
      },
      {
        titulo: 'Trabajo, turnos y secretos',
        codigo: `It is late. We called it a day.             # lo dejamos por hoy
I made my offer. The ball is in his court.  # le toca a él
Who spilled the beans?                      # ¿quién se fue de la lengua?

day, court, beans                           # día, cancha, frijoles`,
        subtitulos: [
          'call it a day es dar por terminado el trabajo.',
          'court es la cancha: la pelota en tu cancha significa tu turno de decidir.',
          'spill the beans es derramar los frijoles: soltar un secreto.',
        ],
      },
      {
        titulo: 'Suerte, rarezas y valor',
        codigo: `break, leg               # romper, pierna: ¡mucha suerte!
once, blue, moon         # una vez, azul, luna: muy rara vez
bite, bullet             # morder, bala: aguantar y hacerlo
better, late, never      # mejor, tarde, nunca: más vale tarde`,
        subtitulos: [
          'Antes de actuar se desea suerte pidiendo, en broma, romperse una pierna.',
          'Lo que pasa muy rara vez ocurre cuando la luna es azul.',
          'Atreverse por fin con algo desagradable es morder la bala.',
          'Más vale tarde que nunca se arma con better, late y never.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: It costs an eye of the face.
It costs a fortune.             # bien: o usa el idiom inglés

# mal: It is raining to jugs.
It is raining very hard.        # bien

# mal: Today I stop the day.
I will stop for today.          # bien`,
        subtitulos: [
          'El error más común: traducir tu refrán palabra por palabra.',
          'Un ojo de la cara, en inglés, es un brazo y una pierna.',
          'Si no recuerdas el idiom, di la idea con palabras sencillas.',
        ],
      },
    ],
    traza: {
      codigo: `Fixing my bike was a piece of cake.
I think we can call it a day.
He felt under the weather yesterday.
Our new sofa cost an arm and a leg.`,
      pasos: [
        { l: 1, m: [['idiom', 'a piece of cake'], ['significa', 'muy fácil']], nota: 'No se habla de comida: arreglar la bici fue fácil.' },
        { l: 2, m: [['idiom', 'call it a day'], ['significa', 'dejarlo por hoy']], nota: 'Se dice al acabar de trabajar o estudiar.' },
        { l: 3, m: [['idiom', 'under the weather'], ['significa', 'pachucho']], nota: 'weather es el clima, pero aquí habla de salud.' },
        { l: 4, m: [['idiom', 'an arm and a leg'], ['significa', 'carísimo']], nota: 'Nadie paga con un brazo: costó muchísimo.' },
        { l: null, m: [['regla', 'aprende la frase entera']], s: 'Arreglar la bici fue pan comido.\nCreo que podemos dejarlo por hoy.\nAyer se sentía mal.\nEl sofá nuevo costó un ojo de la cara.', nota: 'Cada idiom tiene una imagen: dibújala en tu cabeza.' },
      ],
    },
    quiz: {
      pregunta: 'Alguien dice «The ball is in her court». ¿Qué quiere decir?',
      opciones: ['Ella está jugando al tenis.', 'Le toca a ella decidir.', 'Ella ha perdido una pelota.'],
      correcta: 1,
      porque: [
        'Es un idiom: no habla de deporte de verdad.',
        'Eso es. El siguiente paso depende de ella.',
        'La pelota está en su lado: nadie la ha perdido.',
      ],
    },
    guiado: {
      enunciado: 'Reconstruye cada idiom con la palabra que falta.',
      codigo: `This recipe is a ___ of cake.
It was ___ cats and dogs.
I feel ___ the weather.
Stop now and ___ it a day.
The ___ is in his court.
Who ___ the beans?
That watch cost an ___ and a leg.`,
      huecos: [
        { ok: ['piece'], pista: 'Un trozo o porción.' },
        { ok: ['raining'], pista: 'Lo que hace la lluvia, con -ing.' },
        { ok: ['under'], pista: 'La preposición de debajo.' },
        { ok: ['call'], pista: 'El verbo de llamar.' },
        { ok: ['ball'], pista: 'La pelota.' },
        { ok: ['spilled', 'spilt'], pista: 'El pasado de derramar: spill.' },
        { ok: ['arm'], pista: 'El brazo.' },
      ],
    },
  },
};
