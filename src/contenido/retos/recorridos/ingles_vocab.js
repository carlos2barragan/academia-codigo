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
};
