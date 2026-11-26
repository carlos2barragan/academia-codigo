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

  'ing-tiempos-5': {
    corto: 'Los futuros',
    min: 11,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la intención elige el futuro',
        codigo: `The phone is ringing. I will answer it.   # lo decido ahora
I am going to learn to swim.              # plan ya pensado
Look at that sky. It is going to snow.    # se ve venir
The shop opens at nine tomorrow.          # horario oficial
We are meeting Sam on Monday.             # cita ya acordada`,
        subtitulos: [
          'Decisión del momento, oferta o promesa: will + verbo.',
          'Plan pensado o algo que se ve venir: be going to + verbo.',
          'Horarios de trenes, tiendas o clases: presente simple.',
          'Cita ya organizada: presente continuo.',
        ],
      },
      {
        titulo: 'will be + -ing y will have + participio',
        codigo: `At ten tonight I will be working.
# a las diez estaré trabajando (a mitad de ello)

By June I will have saved enough money.
# para junio ya habré ahorrado bastante`,
        subtitulos: [
          'will be + -ing: en ese momento estarás a mitad de la acción.',
          'will have + participio: antes de ese momento ya estará hecho.',
          'by significa «para antes de»: pide will have.',
        ],
      },
      {
        titulo: 'Después de when e if, presente',
        codigo: `I will call you when the film ends.
# te llamaré cuando acabe la película

If she has time, she will help us.
# si tiene tiempo, nos ayudará

I think he will love the present.         # creo que le va a encantar
I will not invite anyone.                 # no invitaré a nadie`,
        subtitulos: [
          'Detrás de when o if no se pone will, aunque hables del futuro.',
          'El will va en la otra parte de la frase.',
          'Para predicciones con I think, will o going to.',
          'Con una negación, «nadie» se dice anyone.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: When I will arrive, I will eat.
When I arrive, I will eat.                # bien

# mal: Tonight I go to dance.
Tonight I am going to dance.              # bien

# mal: I will to help you.
I will help you.                          # bien`,
        subtitulos: [
          'El error más común: meter will después de when o if.',
          'Otro: traducir «voy a» con el verbo go y olvidar going to.',
          'Después de will va el verbo solo, sin to.',
        ],
      },
    ],
    traza: {
      codigo: `Nora is going to move house in May.
Her new lease starts on the first.
When she gets the keys, she will paint.
By July she will have unpacked everything.`,
      pasos: [
        { l: 1, m: [['intención', 'plan'], ['forma', 'is going to move']], nota: 'Ya lo tiene pensado: going to.' },
        { l: 2, m: [['intención', 'fecha fijada'], ['forma', 'starts']], nota: 'Lo marca un contrato, como un horario: presente simple.' },
        { l: 3, m: [['tras when', 'gets'], ['resultado', 'will paint']], nota: 'Presente detrás de when; will en la otra parte.' },
        { l: 4, m: [['límite', 'By July'], ['forma', 'will have unpacked']], nota: 'Antes de julio ya estará hecho.' },
        { l: null, m: [['pista', 'la intención'], ['when / if', 'presente']], s: 'Nora se va a mudar en mayo.\nSu contrato empieza el día uno.\nCuando tenga las llaves, pintará.\nPara julio ya habrá desempaquetado todo.', nota: 'Cuatro futuros, cuatro motivos.' },
      ],
    },
    quiz: {
      pregunta: 'Un amigo carga muchas cajas y decides ayudar en ese momento. ¿Qué dices?',
      opciones: ['I am helping you on Friday.', 'I will help you.', 'I help you.'],
      correcta: 1,
      porque: [
        'Eso es una cita ya acordada, no una decisión de ahora.',
        'Eso es: decisión u oferta del momento, will.',
        'El presente simple no sirve para ofrecer ayuda.',
      ],
    },
    guiado: {
      enunciado: 'Elige el futuro según la pista.',
      codigo: `The doorbell! I ___ (open) the door. (decides ahora)
He has bought paint: he ___ (paint) his room. (plan)
The class ___ (begin) at five on Tuesday. (horario)
If it ___ (snow), we will stay in.
At nine tomorrow I ___ (take) an exam. (estarás a mitad)
By Sunday she ___ (read) the whole book. (ya estará leído)`,
      huecos: [
        { ok: ['will open', "'ll open"], pista: 'Decisión del momento: will + verbo.' },
        { ok: ['is going to paint', "'s going to paint"], pista: 'Plan con prueba a la vista: is going to.' },
        { ok: ['begins'], pista: 'Horario: presente simple con -s.' },
        { ok: ['snows'], pista: 'Detrás de if no va will.' },
        { ok: ['will be taking', "'ll be taking"], pista: 'will be + -ing; take pierde la e.' },
        { ok: ['will have read', "'ll have read"], pista: 'will have + participio de read.' },
      ],
    },
  },

  'ing-tiempos-6': {
    corto: 'Un día con todos los tiempos',
    min: 12,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: cada línea trae su pista',
        codigo: `Omar opens his bakery at five every day.     # every day: simple
Yesterday he opened late.                    # yesterday: pasado
Right now he is kneading bread.              # now: continuo
While he was cleaning, a client came in.     # while: a medias`,
        subtitulos: [
          'No adivines el tiempo: busca la pista en la frase.',
          'every day es rutina; yesterday es terminado; now es continuo.',
          'while y when cuentan algo a medias y algo que lo interrumpe.',
        ],
      },
      {
        titulo: 'Lo que conecta dos momentos',
        codigo: `Have you called the supplier?                # ¿has llamado?
I have been baking since six.                # llevo desde las seis
The queue had already formed when he arrived.
# la cola ya se había formado
They were still arguing at noon.             # seguían discutiendo`,
        subtitulos: [
          'Sin fecha y con efecto hoy: have / has + participio.',
          'since o «llevar»: have been + -ing.',
          'Antes de otro momento del pasado: had + participio.',
          'still (todavía) va entre was / were y el verbo con -ing.',
        ],
      },
      {
        titulo: 'Mirando hacia delante',
        codigo: `I will carry that for you.                   # me ofrezco ahora
I am going to see my aunt on Sunday.         # plan
If the shop closes early, he will go home.
By noon he will have sold all the bread.
I have never seen such a big dog.            # un perro tan grande
begin, began, begun                          # empezar
get up later                                 # levantarse más tarde`,
        subtitulos: [
          'Ofrecerse o decidir en el momento: will.',
          'Plan: going to. Tras if, presente.',
          'by + hora: will have + participio.',
          '«Nunca he visto algo tan…» = I have never + participio + such a…',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: This morning at six she wakes up.
This morning at six she woke up.             # bien

# mal: If she will have time, she will swim.
If she has time, she will swim.              # bien

# mal: I never had a so long trip.
I have never had such a long trip.           # bien`,
        subtitulos: [
          'El error más común: quedarse en presente al contar lo que ya pasó.',
          'Otro: poner will después de if.',
          '«Un viaje tan largo» se dice such a long trip.',
        ],
      },
    ],
    traza: {
      codigo: `Omar usually closes at two.
Today the oven broke at noon.
He has been repairing it since then.
It is nearly four: by six he will have fixed it.`,
      pasos: [
        { l: 1, m: [['pista', 'usually'], ['verbo', 'closes']], nota: 'Rutina: presente simple con -s.' },
        { l: 2, m: [['pista', 'at noon'], ['verbo', 'broke']], nota: 'Un momento terminado: pasado simple.' },
        { l: 3, m: [['pista', 'since then'], ['verbo', 'has been repairing']], nota: 'Empezó y sigue.' },
        { l: 4, m: [['pista', 'by six'], ['verbo', 'will have fixed']], nota: 'Antes de las seis estará arreglado.' },
        { l: null, m: [['truco', 'pista primero'], ['luego', 'forma del verbo']], s: 'Omar suele cerrar a las dos.\nHoy el horno se rompió a mediodía.\nLleva arreglándolo desde entonces.\nPara las seis lo habrá arreglado.', nota: 'Léelo seguido: es una sola historia.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo se dice «Cuando llegué, el tren ya había salido»?',
      opciones: ['When I arrived, the train has already left.', 'When I arrived, the train had already left.', 'When I arrive, the train already left.'],
      correcta: 1,
      porque: [
        'has already left mira desde hoy; aquí se mira desde tu llegada.',
        'Eso es: salió antes de llegar tú, had + participio.',
        'arrive está en presente y la historia es pasada.',
      ],
    },
    guiado: {
      enunciado: 'Completa la tarde de Omar: en cada línea, busca la pista.',
      codigo: `Omar ___ (read) the news every evening.
Last night he ___ (go) to bed early.
Look! He ___ (water) the plants.
He ___ (not / eat) anything since lunch.
While he ___ (cook), the lights went off.
"That bag looks heavy. I ___ (hold) it," he said. (se ofrece)
By nine he ___ (finish) dinner. (ya estará hecho)`,
      huecos: [
        { ok: ['reads'], pista: 'every evening: presente simple con -s.' },
        { ok: ['went'], pista: 'Pasado irregular de go.' },
        { ok: ['is watering', "'s watering"], pista: 'Look!: está pasando ahora.' },
        { ok: ['has not eaten', "hasn't eaten"], pista: 'since: has not + participio.' },
        { ok: ['was cooking'], pista: 'Acción a medias: was + -ing.' },
        { ok: ['will hold', "'ll hold"], pista: 'Oferta del momento: will.' },
        { ok: ['will have finished', "'ll have finished"], pista: 'by nine: will have + participio.' },
      ],
    },
  },

  // ───────────── CONVERSACIÓN DE CADA DÍA ─────────────
  'ing-conversa-1': {
    corto: 'Romper el hielo',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: contesta corto y devuelve',
        codigo: `Hello, how are you today?             # hola, ¿qué tal hoy?
I am very well, thank you.            # muy bien, gracias
Good, thanks.                         # bien, gracias
How is work going?                    # ¿qué tal va el trabajo?
Pretty good. What about your week?    # bastante bien. ¿Y tu semana?`,
        subtitulos: [
          'A un saludo se contesta corto y se dan las gracias.',
          'Después se devuelve la pregunta para que la charla siga.',
          'How is + algo + going? pregunta cómo va ese algo.',
          'What about…? sirve para devolver la pregunta.',
        ],
      },
      {
        titulo: 'Preguntas para conocer a alguien',
        codigo: `Who is your teacher?                  # who = quién
What is your job?                     # what = qué, cuál
Where is your family from?            # where = dónde
I am from Chile. I am a dentist.
How long have you been working at the bank?
# ¿cuánto llevas trabajando en el banco?`,
        subtitulos: [
          'La pregunta empieza por what, where, who o how, y luego el verbo.',
          'Con you se usa are; con una cosa o persona, is.',
          'En presente, las demás preguntas usan do: Where do you live?',
          '«¿Cuánto tiempo llevas…?» = How long have you been + -ing?',
        ],
      },
      {
        titulo: 'Presentar y despedirse',
        codigo: `This is my brother Marco.             # este es mi hermano Marco
Have a good weekend. You too!         # igualmente
I am from Quito as well.              # yo también soy de Quito
It was great seeing you. See you soon!
# me alegró verte, hasta pronto`,
        subtitulos: [
          'Para presentar a alguien: This is…, no He is…',
          'too y as well significan «también» y van al final.',
          'Para decir hasta luego: See you + cuándo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: What is your work? (para preguntar a qué se dedica)
What do you do?                       # bien

# mal: She is my friend, I present you.
This is my friend.                    # bien

# mal: How much time do you live here?
How long have you lived here?         # bien`,
        subtitulos: [
          'El error más común: traducir palabra por palabra.',
          'El primer do es auxiliar; el segundo es «hacer»: dedicarse.',
          '«Cuánto tiempo» sobre una duración se dice How long.',
        ],
      },
    ],
    traza: {
      codigo: `This is my neighbour Tom.
Where is he from?
How long has he been living in your building?
It was good to see you both.`,
      pasos: [
        { l: 1, m: [['fórmula', 'This is'], ['quién', 'my neighbour Tom']], nota: 'Así se presenta a una persona.' },
        { l: 2, m: [['pregunta', 'Where'], ['verbo', 'is'], ['final', 'from']], nota: 'from se queda al final de la pregunta.' },
        { l: 3, m: [['cuánto', 'How long'], ['forma', 'has he been living']], nota: 'Empezó antes y sigue: have o has + been + -ing.' },
        { l: 4, m: [['despedida', 'It was good to see you']], nota: 'Una despedida amable dice que te gustó el rato.' },
        { l: null, m: [['presentar', 'This is'], ['devolver', 'What about…?']], s: 'Este es mi vecino Tom.\n¿De dónde es?\n¿Cuánto lleva viviendo en tu edificio?\nMe alegró veros a los dos.', nota: 'Saludo, preguntas y despedida: ya tienes una charla.' },
      ],
    },
    quiz: {
      pregunta: 'Te preguntan «What do you do?». ¿Qué contestas?',
      opciones: ['I am a cook.', 'I am doing fine.', 'I do well, thanks.'],
      correcta: 0,
      porque: [
        'Eso es: preguntan a qué te dedicas.',
        'Eso contestaría a «¿cómo estás?».',
        'No preguntan cómo haces las cosas, sino en qué trabajas.',
      ],
    },
    guiado: {
      enunciado: 'Completa la conversación.',
      codigo: `___ is that man? He is my uncle. (¿quién?)
Where ___ your parents from?
What ___ your sister do? She is a pilot.
Have a nice day! You ___ . (igualmente)
___ is my colleague Ana. (para presentar)
How ___ have you been learning to dance? (cuánto tiempo)`,
      huecos: [
        { ok: ['who'], pista: 'La palabra para preguntar «quién».' },
        { ok: ['are'], pista: 'your parents son varios.' },
        { ok: ['does'], pista: 'your sister es como she.' },
        { ok: ['too'], pista: 'Significa «también».' },
        { ok: ['This'], pista: 'La palabra para «esta es».' },
        { ok: ['long'], pista: 'How + la palabra de duración.' },
      ],
    },
  },

  'ing-conversa-2': {
    corto: 'Cafetería y tienda',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: pide preguntando',
        codigo: `Can I get an orange juice, please?      # ¿me pones un zumo?
Could I have the menu, please?          # ¿me trae la carta?
I would like a slice of cake.           # me gustaría un trozo de tarta
I'd like three cans of lemonade, please.
# quisiera tres latas de limonada`,
        subtitulos: [
          'En inglés no se pide con órdenes: se pregunta o se usa «would like».',
          'Can I have…? y Can I get…? son las dos fórmulas de cada día.',
          'would like es más educado que want.',
          'please va al final.',
        ],
      },
      {
        titulo: 'En la barra y en la caja',
        codigo: `Would you like something else?          # ¿quieres algo más?
Eat in, or a pizza to go?               # ¿para aquí o para llevar?
How much are these socks?               # ¿cuánto cuestan?
I usually pay in cash.                  # en efectivo
He pays by phone.                       # con el móvil
She paid with a gift card.              # con una tarjeta regalo`,
        subtitulos: [
          'else significa «más» o «además».',
          'to go es «para llevar»; en Reino Unido se dice take away.',
          'How much is…? para una cosa; How much are…? para varias.',
          'Con el modo de pago: by phone, with a card, in cash.',
        ],
      },
      {
        titulo: 'En la tienda de ropa',
        codigo: `Do you have these shoes in a size thirty-eight?
# ¿tiene estos zapatos en el 38?
Have you got this jacket in blue?       # ¿la tiene en azul?
I'm just checking the price.            # solo estoy mirando el precio
These trousers look nice. Can I try them on?
# ¿puedo probármelos?`,
        subtitulos: [
          'Para tallas y colores: in + talla o color.',
          'I am just + -ing significa «solo estoy…».',
          'try on es probarse; it o them van en medio: try them on.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I want a tea. (suena brusco)
I would like a tea, please.             # bien

# mal: How much it costs?
How much does it cost?                  # bien

# mal: Can I try on them?
Can I try them on?                      # bien`,
        subtitulos: [
          'El error más común: pedir con I want, que suena a exigencia.',
          'En las preguntas el verbo va antes del sujeto, o se usa does.',
          'Con it o them, la palabra on va detrás.',
        ],
      },
    ],
    traza: {
      codigo: `Could I get a bowl of soup, please?
How much is that scarf?
Have you got it in green?
I would like to try it on.`,
      pasos: [
        { l: 1, m: [['pedir', 'Could I get'], ['cortesía', 'please']], nota: 'Pregunta educada para pedir comida.' },
        { l: 2, m: [['precio', 'How much'], ['verbo', 'is']], nota: 'Una sola bufanda: is.' },
        { l: 3, m: [['tienes', 'Have you got'], ['color', 'in green']], nota: 'Have you got es como Do you have.' },
        { l: 4, m: [['quiero', 'I would like to'], ['probarse', 'try it on']], nota: 'would like + to + verbo.' },
        { l: null, m: [['pedir', 'Can I have / get'], ['educado', 'would like']], s: '¿Me pone un bol de sopa?\n¿Cuánto cuesta esa bufanda?\n¿La tiene en verde?\nMe gustaría probármela.', nota: 'Con cuatro fórmulas te mueves por cualquier tienda.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es la forma educada de pedir un té?',
      opciones: ['Give me a tea.', 'Could I have a tea, please?', 'I want tea now.'],
      correcta: 1,
      porque: [
        'Es una orden: suena brusco.',
        'Eso es: pregunta educada y please.',
        'I want y now suenan a exigencia.',
      ],
    },
    guiado: {
      enunciado: 'Completa lo que dices en la cafetería y en la tienda.',
      codigo: `Could I ___ the bill, please? (traer, tener)
I would ___ to sit by the window. (me gustaría)
Is there anything ___ on the menu? (algo más)
How much ___ those boots?
Can I pay ___ phone? (con el móvil)
I like these boots. Can I try them ___ ? (probármelos)`,
      huecos: [
        { ok: ['have', 'get'], pista: 'El verbo de Can I … a coffee.' },
        { ok: ['like', 'love'], pista: 'would + este verbo.' },
        { ok: ['else'], pista: 'La palabra para «más, además».' },
        { ok: ['are'], pista: 'boots son dos.' },
        { ok: ['by', 'with'], pista: 'Como «by phone».' },
        { ok: ['on'], pista: 'try … = probarse.' },
      ],
    },
  },
};
