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
};
