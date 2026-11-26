// El recorrido "Mira → Entiende → Practica guiado" de Todos los tiempos, Conversación de cada día y Lectura.
// Las frases y los textos son distintos de los de los retos: enseñan el patrón y las palabras, no la respuesta.
// En "codigo", lo que va después de "#" es la traducción o la explicación y no se lee en voz alta.

module.exports = {
  // ───────────── TODOS LOS TIEMPOS VERBALES ─────────────
  'ing-tiempos-1': {
    corto: 'Presente simple y continuo',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: foto o película',
        codigo: `I cook dinner every night.        # cocino la cena cada noche (rutina)
I am cooking dinner right now.    # estoy cocinando ahora mismo

He walks to school.               # va andando (siempre)
He is walking to school.          # está yendo andando (ahora)`,
        subtitulos: [
          'El presente simple cuenta lo de siempre: rutinas, hechos y gustos.',
          'El presente continuo cuenta lo que pasa ahora o solo por un tiempo.',
          'Continuo = am / is / are + verbo con -ing.',
        ],
      },
      {
        titulo: 'La -s, don’t y doesn’t',
        codigo: `My mum sells flowers.             # vende flores
My mum does not sell fruit.       # no vende fruta
Does your mum sell plants?        # ¿vende plantas?

We do not watch TV.               # no vemos la tele
Do they study French?             # ¿estudian francés?`,
        subtitulos: [
          'Con he, she, it el verbo lleva -s en las frases afirmativas.',
          'Para negar: do not o does not + el verbo sin cambios.',
          'Para preguntar: Do o Does delante del sujeto.',
          'Cuando aparece does, la -s ya está en does: sell, no sells.',
        ],
      },
      {
        titulo: 'Las pistas y los verbos sin -ing',
        codigo: `always, usually, often, on Mondays      # pistas de rutina
now, today, at the moment, Look!        # pistas de ahora

I know your brother.              # conozco a tu hermano
She wants a new phone.            # quiere un móvil nuevo
He likes this song.               # le gusta esta canción
get up                            # levantarse`,
        subtitulos: [
          'Antes de escribir, busca la palabra que dice cuándo pasa.',
          'Look! o Listen! avisan de que está pasando en este momento.',
          'know, want, like y understand casi nunca llevan -ing.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: She work in a bank.
She works in a bank.              # bien

# mal: He doesn't likes milk.
He does not like milk.            # bien

# mal: I am knowing the answer.
I know the answer.                # bien

# mal: Look! It rains.
Look! It is raining.              # bien`,
        subtitulos: [
          'El error más común: olvidar la -s con he, she, it.',
          'O ponerla dos veces: doesn’t ya la lleva.',
          'Y usar el presente simple para algo que está pasando ahora.',
        ],
      },
    ],
    traza: {
      codigo: `My uncle grows tomatoes.
Today he is helping a neighbour.
He does not sell them.
Do you know him?`,
      pasos: [
        { l: 1, m: [['sujeto', 'My uncle'], ['verbo', 'grows']], nota: 'Es su costumbre: presente simple, y con -s porque es he.' },
        { l: 2, m: [['pista', 'Today'], ['verbo', 'is helping']], nota: 'Solo hoy: is + -ing.' },
        { l: 3, m: [['negación', 'does not'], ['verbo', 'sell']], nota: 'Con does, el verbo va sin -s.' },
        { l: 4, m: [['auxiliar', 'Do'], ['verbo', 'know']], nota: 'know es un estado: presente simple.' },
        { l: null, m: [['siempre', 'presente simple'], ['ahora', 'be + -ing']], s: 'Mi tío cultiva tomates.\nHoy está ayudando a un vecino.\nNo los vende.\n¿Lo conoces?', nota: 'La pista de tiempo decide.' },
      ],
    },
    quiz: {
      pregunta: 'Ves a tu gato dormir en este momento. ¿Cómo lo dices?',
      opciones: ['The cat sleeps now.', 'The cat is sleeping now.', 'The cat sleeping now.'],
      correcta: 1,
      porque: [
        'now pide presente continuo, no presente simple.',
        'Eso es: pasa ahora, así que is + sleeping.',
        'Falta is. La -ing sola no forma un verbo completo.',
      ],
    },
    guiado: {
      enunciado: 'Completa con **presente simple** o **presente continuo**.',
      codigo: `My sister ___ (study) at the library today.
She usually ___ (study) at home.
He ___ (not / play) golf.
___ your dog bite? (do / does)
Listen! The neighbours ___ (sing).
I ___ (not / want) more soup.`,
      huecos: [
        { ok: ['is studying', "'s studying"], pista: 'today: solo hoy. is + -ing.' },
        { ok: ['studies'], pista: 'usually: rutina. Con she, study cambia la y por ies.' },
        { ok: ['does not play', "doesn't play"], pista: 'he + negación en presente simple.' },
        { ok: ['does'], pista: 'your dog es como it.' },
        { ok: ['are singing', "'re singing"], pista: 'Listen! y varios vecinos.' },
        { ok: ['do not want', "don't want"], pista: 'want no lleva -ing. Con I se niega con do not.' },
      ],
    },
  },

  'ing-tiempos-2': {
    corto: 'Pasado simple y continuo',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: lo que terminó y lo que estaba a medias',
        codigo: `I painted the door yesterday.     # pinté la puerta ayer (terminado)
I was painting the door at five.  # a las cinco la estaba pintando

go, went                          # ir
see, saw                          # ver
hear, heard                       # oír
come, came                        # venir`,
        subtitulos: [
          'El pasado simple cuenta algo terminado.',
          'El pasado continuo cuenta algo que estaba a medias en un momento.',
          'Continuo = was / were + -ing. Was con I, he, she, it.',
          'Los irregulares se memorizan: went, saw, heard, came.',
        ],
      },
      {
        titulo: 'Negar y preguntar con did',
        codigo: `She did not answer the phone.     # no contestó el teléfono
Did she read the note?            # ¿leyó la nota?
Where did you park?               # ¿dónde aparcaste?
What was he doing at noon?        # ¿qué estaba haciendo a mediodía?`,
        subtitulos: [
          'Para negar en pasado: did not + el verbo en su forma básica.',
          'Para preguntar: Did + sujeto + verbo básico.',
          'En el continuo no hay did: was o were van delante.',
        ],
      },
      {
        titulo: 'when y while: la interrupción',
        codigo: `I was walking home when my phone rang.
# iba andando cuando sonó el móvil

While we were eating, the dog barked.
# mientras comíamos, ladró el perro`,
        subtitulos: [
          'La acción larga, la de fondo, va en continuo.',
          'La acción corta que la interrumpe va en pasado simple.',
          'when suele ir antes de la corta; while, antes de la larga.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I didn't saw him.
I did not see him.                # bien

# mal: Did you went to class?
Did you go to class?              # bien

# mal: She was cook at eight.
She was cooking at eight.         # bien`,
        subtitulos: [
          'El error más común: dejar el verbo en pasado después de did.',
          'did ya marca el pasado: el verbo se queda sin cambiar.',
          'Después de was o were, para una acción a medias, va la -ing.',
        ],
      },
    ],
    traza: {
      codigo: `Marta was having a shower when the doorbell rang.
She did not hear it.
Did the postman leave a note?`,
      pasos: [
        { l: 1, m: [['larga', 'was having'], ['corta', 'rang']], nota: 'La ducha estaba a medias; el timbre la interrumpe.' },
        { l: 2, m: [['negación', 'did not'], ['verbo', 'hear']], nota: 'Después de did not, hear sin cambiar.' },
        { l: 3, m: [['auxiliar', 'Did'], ['sujeto', 'the postman'], ['verbo', 'leave']], nota: 'Pregunta en pasado: Did delante y verbo básico.' },
        { l: null, m: [['terminado', 'pasado simple'], ['a medias', 'was / were + -ing']], s: 'Marta se estaba duchando cuando sonó el timbre.\nNo lo oyó.\n¿El cartero dejó una nota?', nota: 'Así se cuenta una historia en pasado.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál dice «Estaba leyendo cuando llamaste»?',
      opciones: ['I read when you were calling.', 'I was reading when you called.', 'I was read when you called.'],
      correcta: 1,
      porque: [
        'Está al revés: leer es la acción larga y llamar la corta.',
        'Eso es: la larga en continuo y la corta en simple.',
        'Después de was, para una acción a medias, hace falta -ing.',
      ],
    },
    guiado: {
      enunciado: 'Completa con **pasado simple** o **pasado continuo**.',
      codigo: `Last night I ___ (finish) the book.
He ___ (not / come) to class on Monday.
___ they win the game? (auxiliar)
We ___ (sleep) when the alarm went off.
While she ___ (run), she lost an earring.
I ___ (find) a coin two days ago.`,
      huecos: [
        { ok: ['finished'], pista: 'Verbo regular terminado: añade -ed.' },
        { ok: ['did not come', "didn't come"], pista: 'did not + forma básica.' },
        { ok: ['did'], pista: 'El auxiliar de las preguntas en pasado.' },
        { ok: ['were sleeping'], pista: 'Acción larga con we: were + -ing.' },
        { ok: ['was running'], pista: 'while va con la acción larga; run dobla la n.' },
        { ok: ['found'], pista: 'Pasado irregular de find.' },
      ],
    },
  },

  'ing-tiempos-3': {
    corto: 'Past simple o present perfect',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: ¿importa cuándo o importa hoy?',
        codigo: `I broke my glasses on Monday.      # las rompí el lunes (cuándo)
I have broken my glasses.          # las he roto (y hoy no veo)

She visited Lima in 2019.          # visitó Lima en 2019
She has visited Lima twice.        # ha estado dos veces (experiencia)`,
        subtitulos: [
          'Si la frase dice cuándo pasó, va pasado simple.',
          'Si importa el resultado o la experiencia, va present perfect.',
          'Present perfect = have / has + participio.',
        ],
      },
      {
        titulo: 'Las palabras que deciden',
        codigo: `yesterday, last month, ago, in 2020     # pasado simple
ever, never, already, yet, since        # present perfect

Have you ever ridden a horse?      # ¿alguna vez has montado a caballo?
I have already done my homework.   # ya he hecho los deberes
He has not called yet.             # todavía no ha llamado
Today I have made two cakes.       # hoy (sigue siendo hoy)`,
        subtitulos: [
          'Con un momento terminado, siempre pasado simple.',
          'ever, never, already y yet suelen ir con present perfect.',
          'Si el periodo no ha acabado (hoy, esta semana), present perfect.',
          'already va antes del participio; yet, al final.',
        ],
      },
      {
        titulo: 'Participios que necesitas',
        codigo: `be, was, been                      # estar
lose, lost, lost                   # perder
eat, ate, eaten                    # comer
see, saw, seen                     # ver
write, wrote, written              # escribir
know, knew, known                  # conocer

I have had this bike since May.    # tengo esta bici desde mayo`,
        subtitulos: [
          'La segunda forma es el pasado simple; la tercera, el participio.',
          'Algo que empezó antes y sigue: en inglés, have + participio.',
          '«Nunca he estado en un sitio» se dice con been to.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I have seen him yesterday.
I saw him yesterday.               # bien

# mal: I know her since 2018.
I have known her since 2018.       # bien

# mal: He has wrote a book.
He has written a book.             # bien`,
        subtitulos: [
          'El error más común: present perfect con ayer o una fecha terminada.',
          'Otro: usar presente con since, como en español.',
          'Después de have va el participio, no el pasado.',
        ],
      },
    ],
    traza: {
      codigo: `My brother has lost his keys.
He lost them at the gym last night.
Has he checked the car yet?
He has never been so careless.`,
      pasos: [
        { l: 1, m: [['auxiliar', 'has'], ['participio', 'lost']], nota: 'Hoy sigue sin llaves: importa el resultado.' },
        { l: 2, m: [['cuándo', 'last night'], ['verbo', 'lost']], nota: 'Ya dice cuándo: pasado simple.' },
        { l: 3, m: [['pregunta', 'Has he'], ['participio', 'checked'], ['ya', 'yet']], nota: 'En la pregunta, has va delante.' },
        { l: 4, m: [['nunca', 'never'], ['participio', 'been']], nota: 'never va entre has y el participio.' },
        { l: null, m: [['con fecha', 'pasado simple'], ['sin fecha', 'have + participio']], s: 'Mi hermano ha perdido sus llaves.\nLas perdió anoche en el gimnasio.\n¿Ya ha mirado en el coche?\nNunca había sido tan descuidado.', nota: 'La misma noticia cambia de tiempo cuando dices cuándo.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo se dice «Compré el móvil hace un año»?',
      opciones: ['I have bought the phone a year ago.', 'I bought the phone a year ago.', 'I have buy the phone a year ago.'],
      correcta: 1,
      porque: [
        'ago cierra el momento: no admite present perfect.',
        'Eso es: hay ago, así que pasado simple.',
        'Ni el tiempo ni la forma: tras have iría el participio, y aquí hay ago.',
      ],
    },
    guiado: {
      enunciado: 'Elige **pasado simple** o **have / has + participio**.',
      codigo: `Oh no! I ___ (break) a plate. Look at the floor.
I ___ (break) a plate on Sunday.
Have you ever ___ (see) a whale?
She ___ (not / answer) my message yet.
They ___ (open) the shop in 2017.
He ___ (be) a teacher since 2010.`,
      huecos: [
        { ok: ['have broken', "'ve broken"], pista: 'Se ve el resultado ahora: have + participio de break.' },
        { ok: ['broke'], pista: 'on Sunday dice cuándo.' },
        { ok: ['seen'], pista: 'La tercera forma de see.' },
        { ok: ['has not answered', "hasn't answered"], pista: 'yet + she: has not + participio.' },
        { ok: ['opened'], pista: 'in 2017 es un momento terminado.' },
        { ok: ['has been', "'s been"], pista: 'Sigue siéndolo: has + participio de be.' },
      ],
    },
  },

  'ing-tiempos-4': {
    corto: 'Llevar y haber hecho antes',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: llevo un rato haciéndolo',
        codigo: `I have been cooking for an hour.      # llevo una hora cocinando
It has been snowing since noon.       # lleva nevando desde mediodía
Your eyes are red. Have you been crying?
# ¿has estado llorando?`,
        subtitulos: [
          '«Llevo un rato haciendo algo» = have been + verbo con -ing.',
          'Con he, she, it: has been + -ing.',
          'También explica algo que se nota ahora: ojos rojos, ropa mojada.',
        ],
      },
      {
        titulo: 'for, since y How long',
        codigo: `for ten minutes, for a month         # cuánto dura
since Tuesday, since 2020            # desde cuándo

How long have you been playing chess?
# ¿cuánto llevas jugando al ajedrez?
I have been living in this flat for two years.
# llevo dos años viviendo en este piso`,
        subtitulos: [
          'for va con una cantidad de tiempo.',
          'since va con el punto en que empezó.',
          '«¿Cuánto llevas…?» = How long have you been + -ing?',
        ],
      },
      {
        titulo: 'had + participio: antes de otro pasado',
        codigo: `When I got there, the shop had already closed.
# cuando llegué, la tienda ya había cerrado

She was hungry because she had skipped lunch.
# tenía hambre porque se había saltado la comida

I had never seen snow before.         # nunca había visto nieve`,
        subtitulos: [
          'Hay dos momentos del pasado: had marca el que ocurrió primero.',
          'had es igual para todas las personas.',
          'already y never van entre had y el participio.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I am waiting since nine.
I have been waiting since nine.       # bien

# mal: I live here since three years.
I have lived here for three years.    # bien

# mal: When we arrived, he already left.
When we arrived, he had already left. # mejor`,
        subtitulos: [
          'El error más común: traducir «llevo» con el presente.',
          'Otro: usar since con una cantidad; ahí va for.',
          'Si algo pasó antes de otro pasado, had lo deja claro.',
        ],
      },
    ],
    traza: {
      codigo: `Leo has been studying maps all morning.
He has been studying them since eight.
He was lost yesterday because he had taken the wrong road.`,
      pasos: [
        { l: 1, m: [['forma', 'has been studying'], ['periodo', 'all morning']], nota: 'Empezó antes y sigue: has been + -ing.' },
        { l: 2, m: [['desde', 'since eight'], ['porque', 'es una hora de inicio']], nota: 'since señala cuándo empezó.' },
        { l: 3, m: [['pasado', 'was lost'], ['antes aún', 'had taken']], nota: 'Primero cogió mal el camino y después se perdió.' },
        { l: null, m: [['llevo', 'have been + -ing'], ['había', 'had + participio']], s: 'Leo lleva toda la mañana estudiando mapas.\nLleva desde las ocho.\nAyer se perdió porque había cogido el camino equivocado.', nota: 'Mira siempre desde qué momento cuentas.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo se dice «Llevo una semana durmiendo mal»?',
      opciones: ['I am sleeping badly since a week.', 'I have been sleeping badly for a week.', 'I have been sleeping badly since a week.'],
      correcta: 1,
      porque: [
        'El presente no sirve para «llevo», y since no va con cantidades.',
        'Eso es: have been + -ing, y for con «una semana».',
        'El verbo está bien, pero «una semana» es una cantidad: for.',
      ],
    },
    guiado: {
      enunciado: 'Completa con **have been + -ing**, **had + participio**, **for** o **since**.',
      codigo: `He ___ (drive) since six o'clock, and he is still on the road. (have been + -ing)
Your hands are black. ___ you been painting? (auxiliar)
I have had this watch ___ my birthday. (for / since)
We have known them ___ ten years. (for / since)
When I woke up, everyone ___ (already / leave).
She did not eat because she ___ (cook) nothing.`,
      huecos: [
        { ok: ['has been driving', "'s been driving"], pista: 'he: has been + -ing. drive pierde la e.' },
        { ok: ['have'], pista: 'Con you, el auxiliar de been.' },
        { ok: ['since'], pista: 'my birthday es un punto de inicio.' },
        { ok: ['for'], pista: 'ten years es una cantidad.' },
        { ok: ['had already left'], pista: 'Pasó antes de despertar: had + already + participio de leave.' },
        { ok: ['had cooked', "'d cooked"], pista: 'Antes de no comer: had + participio.' },
      ],
    },
  },
};
