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

  'ing-conversa-3': {
    corto: 'Orientarte y pedir ayuda',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: preguntar el camino',
        codigo: `Excuse me, how can I get to the museum?   # ¿cómo llego al museo?
Turn right at the traffic lights.         # gira a la derecha
Walk straight on.                         # sigue recto
It is on your left.                       # está a tu izquierda
The bakery is next to the library.        # al lado de la biblioteca
Where's the nearest cash machine?         # el cajero más cercano`,
        subtitulos: [
          'Empieza con Excuse me para parar a alguien con educación.',
          'get to significa «llegar a».',
          'right es derecha y left es izquierda.',
          'the nearest o the closest es «el más cercano».',
        ],
      },
      {
        titulo: 'Cuando no entiendes',
        codigo: `Sorry, I didn't catch your name.          # no pillé tu nombre
Could you repeat the number, please?      # ¿puede repetirlo?
Could you walk more slowly? You are fast. # ¿más despacio?
Could you speak a bit louder?             # ¿un poco más alto?
What does "queue" mean?                   # ¿qué significa?
How do you say "mechero" in English?      # ¿cómo se dice?`,
        subtitulos: [
          'catch es «pillar» lo que alguien dice.',
          'Could you…? pide algo con educación.',
          'speak es hablar; slowly es despacio; more slowly, más despacio.',
          'mean es significar; say es decir.',
        ],
      },
      {
        titulo: 'Explica tu problema',
        codigo: `My German is not very good yet.           # todavía no es muy bueno
My cooking still isn't very good.         # sigue sin serlo
I've lost my keys. Can you help me?       # he perdido las llaves
I have left my bag on the train.          # me he dejado el bolso`,
        subtitulos: [
          'yet va al final de la negación y significa «todavía».',
          'still significa «todavía, aún» y va antes del verbo negado.',
          'Para un problema de ahora: I have + participio.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: How do you call this in English?
How do you say this in English?           # bien

# mal: What means this word?
What does this word mean?                 # bien

# mal: Can you explain me the way?
Can you explain the way to me?            # bien`,
        subtitulos: [
          'El error más común: calcar el orden del español en las preguntas.',
          '«¿Cómo se dice?» usa say, no call.',
          'La pregunta por el significado lleva does y termina en mean.',
        ],
      },
    ],
    traza: {
      codigo: `Excuse me, where is the closest chemist's?
Take the second street on the right.
Sorry, could you repeat that slowly?
It is next to the post office.`,
      pasos: [
        { l: 1, m: [['llamar', 'Excuse me'], ['más cercano', 'the closest']], nota: 'Así se para a alguien y se pregunta.' },
        { l: 2, m: [['calle', 'the second street'], ['lado', 'on the right']], nota: 'Take es «coge» y right «derecha».' },
        { l: 3, m: [['petición', 'could you repeat'], ['modo', 'slowly']], nota: 'Mejor pedirlo que asentir sin entender.' },
        { l: 4, m: [['posición', 'next to'], ['referencia', 'the post office']], nota: 'next to = al lado de.' },
        { l: null, m: [['pedir', 'Could you…?'], ['situar', 'next to']], s: 'Perdone, ¿la farmacia más cercana?\nCoja la segunda calle a la derecha.\nPerdón, ¿puede repetirlo despacio?\nEstá al lado de correos.', nota: 'Preguntar, entender y confirmar.' },
      ],
    },
    quiz: {
      pregunta: 'No sabes qué significa una palabra. ¿Qué preguntas?',
      opciones: ['What means this word?', 'What does this word mean?', 'How do you say this word?'],
      correcta: 1,
      porque: [
        'Falta el auxiliar does; es el orden del español.',
        'Eso es: What does… mean?',
        'Eso pregunta cómo se dice o pronuncia, no qué significa.',
      ],
    },
    guiado: {
      enunciado: 'Completa para orientarte y salir del apuro.',
      codigo: `How can I ___ to the park? (llegar)
Turn ___ at the church. (derecha)
The cinema is next ___ the hotel.
I did not ___ your address. (pillar)
What ___ "exit" mean?
Where is the ___ metro station? (más cercana)
My French is not very good ___ . (todavía)`,
      huecos: [
        { ok: ['get'], pista: 'get to = llegar a.' },
        { ok: ['right'], pista: 'Lo contrario de left.' },
        { ok: ['to'], pista: 'next … = al lado de.' },
        { ok: ['catch', 'get', 'understand', 'hear'], pista: 'El verbo de «pillar» lo que oyes.' },
        { ok: ['does'], pista: '"exit" es como it.' },
        { ok: ['nearest', 'closest'], pista: 'near o close con -est.' },
        { ok: ['yet'], pista: 'Va al final de una frase negativa.' },
      ],
    },
  },

  'ing-conversa-4': {
    corto: 'Opinar y reaccionar',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: pide y da tu opinión',
        codigo: `What do you think of my haircut?        # ¿qué te parece?
I think it suits you.                   # creo que te sienta bien
In my opinion, the queue is too long.
I'm not so sure.                        # no lo tengo tan claro
The answer depends on the day.          # depende del día`,
        subtitulos: [
          'What do you think of…? pide una opinión.',
          'Para opinar: I think… o In my opinion…',
          'sure y certain significan «seguro».',
          'depend es depender; lleva -s con it o that.',
        ],
      },
      {
        titulo: 'Estar de acuerdo o no',
        codigo: `I agree with my sister.                 # estoy de acuerdo
I don't agree.                          # no estoy de acuerdo
She is right about the price.           # tiene razón
I think they are wrong.                 # se equivocan
I can swim. So can I.                   # yo también
He wants to go too.                     # él también quiere ir`,
        subtitulos: [
          'agree es un verbo: I agree, sin am. Y se acuerda with alguien.',
          '«Tener razón» es be right; equivocarse, be wrong.',
          'too al final significa «también».',
          'So + auxiliar + I también dice «yo también».',
        ],
      },
      {
        titulo: 'Reaccionar a las noticias',
        codigo: `I got the job! Well done! Congratulations!
# ¡me han cogido! ¡enhorabuena!
We lost the match. I'm sorry to hear that.
# lo siento
How about a picnic? That sounds fun.    # suena divertido
This restaurant is too noisy.           # demasiado ruidoso`,
        subtitulos: [
          'Buena noticia: Congratulations, en plural.',
          'Mala noticia: I am sorry to hear that.',
          'sounds + adjetivo: «suena…».',
          'too delante de un adjetivo es «demasiado»; very es «muy».',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I am agree.
I agree.                                # bien

# mal: She has reason.
She is right.                           # bien (ser + right)

# mal: It's too good! (para «muy bueno»)
It's very good!                         # bien`,
        subtitulos: [
          'El error más común: I am agree. agree ya es el verbo.',
          '«Tener razón» no usa have: usa el verbo be.',
          'too suena a exceso; para elogiar se usa very.',
        ],
      },
    ],
    traza: {
      codigo: `What do you think of the new sofa?
In my opinion, it is very comfortable.
I agree with you, but it is too big.
That depends on the room.`,
      pasos: [
        { l: 1, m: [['pedir opinión', 'What do you think of']], nota: 'La pregunta de siempre para saber qué opina alguien.' },
        { l: 2, m: [['opinión', 'In my opinion'], ['grado', 'very']], nota: 'very = muy.' },
        { l: 3, m: [['acuerdo', 'I agree with you'], ['exceso', 'too big']], nota: 'too = demasiado: es una pega.' },
        { l: 4, m: [['verbo', 'depends'], ['de', 'on']], nota: 'depender de = depend on.' },
        { l: null, m: [['acuerdo', 'I agree'], ['reaccionar', 'That sounds…']], s: '¿Qué te parece el sofá nuevo?\nEn mi opinión, es muy cómodo.\nEstoy de acuerdo, pero es demasiado grande.\nDepende de la habitación.', nota: 'Escucha, opina y añade un motivo.' },
      ],
    },
    quiz: {
      pregunta: 'Una amiga dice: «I passed my exam!». ¿Qué respondes?',
      opciones: ['I am so sorry.', 'Congratulations!', 'Congratulation!'],
      correcta: 1,
      porque: [
        'Eso es para malas noticias.',
        'Eso es: enhorabuena, siempre en plural.',
        'Le falta la -s: se dice en plural.',
      ],
    },
    guiado: {
      enunciado: 'Completa las reacciones.',
      codigo: `What do you think ___ this painting?
I ___ with my father. (estoy de acuerdo)
Are you ___ about that? (¿seguro?)
My grandma is in hospital. I'm so ___ .
A day at the lake? That ___ lovely!
Your friend is ___ : the shop is closed. (tiene razón)
This box is ___ heavy to carry. (demasiado)`,
      huecos: [
        { ok: ['of', 'about'], pista: 'La preposición de What do you think … ?' },
        { ok: ['agree'], pista: 'Es un verbo: no lleva am.' },
        { ok: ['sure', 'certain'], pista: '«Seguro».' },
        { ok: ['sorry'], pista: 'La palabra para «lo siento».' },
        { ok: ['sounds'], pista: '«Suena», con -s porque va con that.' },
        { ok: ['right', 'correct'], pista: 'be + la palabra de «razón».' },
        { ok: ['too'], pista: 'Exceso: delante del adjetivo.' },
      ],
    },
  },

  'ing-conversa-5': {
    corto: 'Quedar con alguien',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: invitar y proponer',
        codigo: `Would you like to have lunch with us?     # ¿te gustaría comer?
How about playing cards after dinner?     # ¿y si jugamos?
How about Monday?                         # ¿qué tal el lunes?
Why don't we take the bus?                # ¿por qué no…?
Does Sunday work for you?                 # ¿te viene bien?`,
        subtitulos: [
          'Would you like to + verbo: la invitación educada.',
          'How about + verbo con -ing, o + un día: proponer.',
          'Why don’t we + verbo: «¿y si…?».',
          'Las tres son sugerencias, no órdenes.',
        ],
      },
      {
        titulo: 'Día y hora',
        codigo: `Are you free on Tuesday morning?          # ¿estás libre?
The party is on the tenth of May.         # el 10 de mayo
Let's meet at quarter past six.           # a las seis y cuarto
We train in the evening.                  # por la tarde
I was born in July.                       # en julio`,
        subtitulos: [
          'on con días y fechas.',
          'at con las horas.',
          'in con meses y partes del día: in July, in the evening.',
        ],
      },
      {
        titulo: 'Decir sí, decir no y avisar',
        codigo: `I'd love to join you.                     # me encantaría ir con vosotros
I'm afraid I'm busy.                      # me temo que estoy ocupado
Sorry, I can't make it this morning. Maybe another day?
# no llego esta mañana, ¿otro día?
I'm running five minutes late.            # llego cinco minutos tarde`,
        subtitulos: [
          'would love = me encantaría.',
          'I am afraid suaviza un «no».',
          'Orden para rechazar: perdón, no puedo y otra opción.',
          'Para avisar de un retraso: I am running… late.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: How about to swim?
How about swimming?                       # bien

# mal: See you in Friday at the 5.
See you on Friday at five.                # bien

# mal: I arrive late ten minutes.
I will be ten minutes late.               # bien`,
        subtitulos: [
          'El error más común: poner to detrás de How about.',
          'on para el día, at para la hora.',
          'El tiempo del retraso va delante de late.',
        ],
      },
    ],
    traza: {
      codigo: `Would you like to visit the market on Sunday?
I'm afraid I can't on Sunday.
How about going on Monday?
Great, see you at eleven.`,
      pasos: [
        { l: 1, m: [['invitación', 'Would you like to'], ['día', 'on Sunday']], nota: 'Verbo con to, y on con el día.' },
        { l: 2, m: [['suavizar', "I'm afraid"], ['no puedo', "I can't"]], nota: 'Así el «no» no suena seco.' },
        { l: 3, m: [['propuesta', 'How about'], ['verbo', 'going']], nota: 'Tras How about va -ing.' },
        { l: 4, m: [['hora', 'at eleven']], nota: 'at con las horas.' },
        { l: null, m: [['invitar', 'Would you like to'], ['proponer', 'How about']], s: '¿Te gustaría ir al mercado el domingo?\nMe temo que el domingo no puedo.\n¿Y si vamos el lunes?\nGenial, nos vemos a las once.', nota: 'Si dices que no, ofrece otra opción.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál está bien dicha?',
      opciones: ['How about to eat out?', 'How about eating out?', 'How about we eating out?'],
      correcta: 1,
      porque: [
        'Detrás de How about no va to.',
        'Eso es: How about + -ing.',
        'Con we haría falta el verbo sin -ing; no se mezclan las dos formas.',
      ],
    },
    guiado: {
      enunciado: 'Completa los mensajes para quedar.',
      codigo: `___ you like to see our new house? (¿te gustaría?)
How about ___ (walk) to the beach?
Why ___ we order a pizza? (¿y si…?)
Are you busy ___ Thursday?
The match starts ___ nine.
I'd love to, but I'm ___ I have an exam. (me temo)
Sorry, I'm ___ twenty minutes late. (voy)`,
      huecos: [
        { ok: ['Would'], pista: 'La palabra de la invitación educada.' },
        { ok: ['walking'], pista: 'Tras How about, -ing.' },
        { ok: ["don't", 'do not'], pista: 'Why + negación con we.' },
        { ok: ['on'], pista: 'Delante de un día.' },
        { ok: ['at'], pista: 'Delante de una hora.' },
        { ok: ['afraid'], pista: 'Literalmente «tengo miedo»: suaviza el no.' },
        { ok: ['running'], pista: 'El verbo «correr» con -ing.' },
      ],
    },
  },

  'ing-conversa-6': {
    corto: 'Una tarde entera en inglés',
    min: 12,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la charla va por bloques',
        codigo: `Hi, I'm Lucia. Great to meet you.          # hola, soy Lucía
Where is your family from?                 # ¿de dónde es tu familia?
I have been in Madrid for a month.         # llevo un mes
At the moment I am learning to cook.       # ahora mismo estoy aprendiendo
Do you like your new job?                  # ¿te gusta?`,
        subtitulos: [
          'Bloques: saludo, nombre y «encantado».',
          'Luego preguntas, respondes con un detalle y preguntas otra vez.',
          'Lo que empezó y sigue: I have been…',
          'Lo temporal de ahora: am / is / are + -ing.',
        ],
      },
      {
        titulo: 'En la barra e invitando',
        codigo: `Would you like something to eat?           # ¿quieres comer algo?
Can I have three teas, please?             # tres tés
Could you say your surname again?          # ¿puede repetirlo?
Eat here, or to go?                        # ¿aquí o para llevar?
The music is too loud.                     # demasiado alta
Would you like to go to the beach on Sunday?`,
        subtitulos: [
          'Ofrecer: Would you like + cosa, o + to + verbo.',
          'Pedir: Can I have + cantidad + please.',
          'say… again pide que repitan.',
          'too + adjetivo es «demasiado».',
        ],
      },
      {
        titulo: 'Quedar y despedirse',
        codigo: `Let's meet at nine outside the cinema.     # quedamos a las nueve
I have to catch my bus.                    # tengo que coger el bus
I enjoy talking to my neighbours.          # me gusta charlar
It was great seeing you.                   # me alegró verte
Have a good weekend!                       # buen fin de semana
Good evening!                              # buenas tardes-noches`,
        subtitulos: [
          'Let us meet: propone hora (at) y lugar.',
          'have to + verbo: «tengo que». go es irse.',
          'Después de It was nice o It was great va el verbo con -ing.',
          'evening es la última parte del día, antes de dormir.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I live here since one year.
I have lived here for one year.            # bien

# mal: I have that go.
I have to leave.                           # bien

# mal: It was a pleasure to talking.
It was a pleasure talking.                 # bien`,
        subtitulos: [
          'El error más común: contar «llevo» con el presente.',
          '«Tengo que» es have to, no have that.',
          'No mezcles to con -ing en la despedida.',
        ],
      },
    ],
    traza: {
      codigo: `Hello, my name is Pablo. Pleased to meet you.
I have been studying music since March.
Do you fancy coming to a play on Friday?
I must head off. It was lovely chatting with you.`,
      pasos: [
        { l: 1, m: [['saludo', 'Hello'], ['presentación', 'my name is']], nota: 'Pleased to meet you es «encantado».' },
        { l: 2, m: [['llevo', 'have been studying'], ['desde', 'since March']], nota: 'Detalle que anima a preguntar más.' },
        { l: 3, m: [['invitar', 'Do you fancy'], ['verbo', 'coming']], nota: 'fancy va con -ing y es muy británico.' },
        { l: 4, m: [['irse', 'I must head off'], ['despedida', 'lovely chatting']], nota: 'Avisas, agradeces el rato y te despides.' },
        { l: null, m: [['bloques', 'saludo, preguntas, plan, adiós']], s: 'Hola, me llamo Pablo. Encantado.\nEstudio música desde marzo.\n¿Te apetece venir al teatro el viernes?\nTengo que irme. Ha sido un gusto charlar.', nota: 'Una conversación completa en cuatro turnos.' },
      ],
    },
    quiz: {
      pregunta: 'Quieres irte sin cortar de golpe. ¿Qué dices?',
      opciones: ['I go now. Bye.', 'I have to go. It was nice talking.', 'I have that go.'],
      correcta: 1,
      porque: [
        'Se entiende, pero suena seco y el tiempo no es el natural.',
        'Eso es: avisas y dices que te gustó la charla.',
        '«Tengo que» no es have that.',
      ],
    },
    guiado: {
      enunciado: 'Completa tu tarde en el intercambio de idiomas.',
      codigo: `Hello, ___ name is Irene. (mi)
I have been in this city ___ two weeks.
Would you ___ a glass of water? (quieres)
Could I have three juices, ___ ?
Sorry, could you say the price ___ ? (otra vez)
This soup is ___ hot. I can't eat it. (demasiado)
I'm sorry, I have ___ go.
It was great ___ (meet) you.`,
      huecos: [
        { ok: ['my'], pista: 'El posesivo de I.' },
        { ok: ['for'], pista: 'two weeks es cuánto tiempo.' },
        { ok: ['like'], pista: 'El verbo de Would you …' },
        { ok: ['please'], pista: 'La palabra de «por favor».' },
        { ok: ['again'], pista: '«Otra vez».' },
        { ok: ['too'], pista: 'Exceso delante de un adjetivo.' },
        { ok: ['to'], pista: 'have … + verbo.' },
        { ok: ['meeting'], pista: 'Tras It was great, -ing.' },
      ],
    },
  },

  // ───────────── LECTURA Y COMPRENSIÓN ─────────────
  'ing-lectura-1': {
    corto: 'Leer un perfil',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la pregunta te dice qué buscar',
        codigo: `What?         # qué, cuál
Where?        # dónde
Who?          # quién
How old?      # qué edad
How?          # cómo
What time?    # a qué hora
Which day?    # qué día`,
        subtitulos: [
          'No traduzcas todo: lee primero la pregunta.',
          'La palabra de pregunta dice qué dato buscas.',
          'Where pide un lugar; What time, una hora; Which day, un día.',
        ],
      },
      {
        titulo: 'Busca la palabra clave',
        codigo: `Paul is 41 and he lives in Bilbao.
# tiene 41 años y vive en Bilbao
He has a cat called Nube.         # un gato que se llama Nube
He is a taxi driver.              # es taxista
He starts work at ten at night.   # empieza a las diez
He goes to work by bike.          # va en bici`,
        subtitulos: [
          'La edad se dice con be: he is 41.',
          'called significa «que se llama».',
          'Para trabajos: be a + profesión.',
          'go by bike es ir en bici; on foot, a pie.',
        ],
      },
      {
        titulo: 'Sí, no, gustos y odios',
        codigo: `His flat is far from the centre.  # lejos
The park is near his flat.        # cerca
He doesn't work on Sundays.       # no trabaja los domingos
He likes reading and running.     # le gusta
He hates ironing.                 # odia planchar`,
        subtitulos: [
          'near es cerca y far es lejos: son contrarios.',
          'doesn’t work: no trabaja. Fíjate siempre en el not.',
          'like y hate van con verbos en -ing.',
          'Puedes contestar con las mismas palabras del texto.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Is the station far from his house?
No, it is near.                   # fíjate: la pregunta usa lo contrario

# mal: leer «doesn't like» como «like»
She doesn't like coffee, but she likes tea.`,
        subtitulos: [
          'El error más común: ver una palabra conocida y no leer la frase.',
          'La pregunta puede usar far y el texto near: la respuesta es no.',
          'Un not cambia todo el sentido.',
        ],
      },
    ],
    traza: {
      codigo: `Rosa is a vet and she works in a small village.
She usually drives to the farms.
On Mondays she stays at home.
She loves gardening but she can't stand shopping.`,
      pasos: [
        { l: 1, m: [['What is her job?', 'a vet'], ['Where?', 'a small village']], nota: 'vet es veterinaria. Dos datos en una línea.' },
        { l: 2, m: [['How?', 'drives']], nota: 'usually = normalmente. drives: va en coche.' },
        { l: 3, m: [['Which day?', 'Mondays'], ['qué hace', 'stays at home']], nota: 'El lunes no va a las granjas.' },
        { l: 4, m: [['le gusta', 'gardening'], ['no soporta', 'shopping']], nota: 'but anuncia el contraste.' },
        { l: null, m: [['paso 1', 'leer la pregunta'], ['paso 2', 'buscar el dato']], s: 'Rosa es veterinaria y trabaja en un pueblo pequeño.\nSuele ir en coche a las granjas.\nLos lunes se queda en casa.\nLe encanta la jardinería, pero no soporta ir de compras.', nota: 'Leer para sacar datos, no para traducir.' },
      ],
    },
    quiz: {
      pregunta: 'El texto dice: «The school is near my house.» ¿Es verdad que «The school is far»?',
      opciones: ['Yes', 'No', 'El texto no lo dice'],
      correcta: 1,
      porque: [
        'near significa cerca, justo lo contrario de far.',
        'Eso es: está cerca, así que no está lejos.',
        'Sí lo dice, con la palabra near.',
      ],
    },
    guiado: {
      enunciado: 'Lee «Eva, a chef from Cádiz, is 35. She goes to work on foot. She doesn’t work on Tuesdays. She likes dancing.» y completa.',
      codigo: `Eva is a ___ . (su trabajo)
She is ___ years old.
She goes to work on ___ . (a pie)
___ day does she not work? Tuesdays.
___ is she from? From Cádiz.
She likes ___ .`,
      huecos: [
        { ok: ['chef'], pista: 'La palabra que sigue a «Eva, a».' },
        { ok: ['35', 'thirty-five', 'thirty five'], pista: 'El número del texto.' },
        { ok: ['foot'], pista: 'on …: la parte del cuerpo con la que andas.' },
        { ok: ['Which', 'What'], pista: 'La palabra para preguntar «qué» día.' },
        { ok: ['Where'], pista: 'La respuesta es un lugar.' },
        { ok: ['dancing'], pista: 'La actividad con -ing.' },
      ],
    },
  },

  'ing-lectura-2': {
    corto: 'Avisos y chats',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: leer un cartel',
        codigo: `PRINTER
The printer is out of order.             # está averiada
Please use the one on the second floor.  # use la de la 2.ª planta
Do not leave paper on the tray.          # no deje papel

Please switch off the lights.            # apague las luces
Wash your plate before you go.           # friega tu plato`,
        subtitulos: [
          'Please + verbo: algo que tienes que hacer.',
          'Do not + verbo: algo prohibido.',
          'out of order significa averiado, que no funciona.',
        ],
      },
      {
        titulo: 'Cuándo pasará algo',
        codigo: `The door will be repaired next week.     # la arreglarán
Old boxes will be thrown out on Monday.  # las tirarán
Anything left here will be removed.      # lo que quede se retirará
over the weekend                         # durante el finde
until three                              # hasta las tres`,
        subtitulos: [
          'will be + participio: algo que le harán a la cosa.',
          'throw away o throw out es tirar a la basura.',
          'until significa «hasta».',
        ],
      },
      {
        titulo: 'Un chat informal',
        codigo: `Mia: Anyone up for coffee at ten?        # ¿alguien se apunta?
Joe: I can't, I've got a call.           # no puedo, tengo llamada
Sam: Count me in!                        # cuenta conmigo
Zoe: I'm in. See you by the lift.        # me apunto, junto al ascensor`,
        subtitulos: [
          'Anyone…? pregunta si alguien quiere.',
          'I am in y Count me in significan «me apunto».',
          'I have got = I have: «tengo».',
          'Mira el nombre delante de cada mensaje para saber quién habla.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Do not park here at weekends.            # NO aparques

Bea: Fancy a pizza tonight?
Max: Not tonight, sorry. But enjoy it!   # no va
Pia: Sounds good!                        # sí va`,
        subtitulos: [
          'El error más común: saltarse el not y entender lo contrario.',
          'En un chat, mira quién dice sí y quién dice no.',
          'Pregunta quién propone y quién acepta: no son la misma persona.',
        ],
      },
    ],
    traza: {
      codigo: `Please do not use the back door.
It will be painted this afternoon.
Rob: Anyone for a walk at two?
Ivy: Sorry, I'm on a call until three.
Kim: I'm in!`,
      pasos: [
        { l: 1, m: [['prohibido', 'use the back door']], nota: 'Please do not: no lo hagas.' },
        { l: 2, m: [['forma', 'will be painted'], ['cuándo', 'this afternoon']], nota: 'La van a pintar.' },
        { l: 3, m: [['propone', 'Rob'], ['plan', 'a walk at two']], nota: 'Anyone for…? es una invitación.' },
        { l: 4, m: [['no va', 'Ivy'], ['motivo', 'on a call']], nota: 'until three: hasta las tres.' },
        { l: 5, m: [['sí va', 'Kim']], nota: 'I am in = me apunto.' },
        { l: null, m: [['avisos', 'qué hacer o no'], ['chat', 'quién y por qué']], s: 'No use la puerta trasera.\nLa pintarán esta tarde.\n¿Alguien para pasear a las dos?\nPerdón, estoy en una llamada hasta las tres.\n¡Me apunto!', nota: 'El sentido sale de la línea de antes y la de después.' },
      ],
    },
    quiz: {
      pregunta: 'Alguien pregunta por un plan y otro escribe «I’m in!». ¿Qué quiere decir?',
      opciones: ['Que está dentro de la oficina', 'Que se apunta', 'Que no puede'],
      correcta: 1,
      porque: [
        'Es el significado literal; en un chat de planes no es eso.',
        'Eso es: me apunto.',
        'Para eso diría Sorry o I can’t.',
      ],
    },
    guiado: {
      enunciado: 'Completa los avisos y el chat.',
      codigo: `The coffee machine is out of ___ . (averiada)
Please use the ___ , not the lift. (escaleras)
___ not open this window. (prohibido)
The car park will be ___ (close) on Sunday.
Count me ___ ! (me apunto)
I'm busy ___ five. (hasta)`,
      huecos: [
        { ok: ['order'], pista: 'out of …: la palabra de «orden».' },
        { ok: ['stairs'], pista: 'Por donde se sube andando.' },
        { ok: ['Do'], pista: '… not + verbo.' },
        { ok: ['closed'], pista: 'will be + participio.' },
        { ok: ['in'], pista: 'La misma palabra de I am … !' },
        { ok: ['until', 'till'], pista: '«Hasta» una hora.' },
      ],
    },
  },

  'ing-lectura-3': {
    corto: 'Seguir una historia',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: quién hizo qué y en qué orden',
        codigo: `Last Friday the booking app stopped working.   # dejó de funcionar
At first, Ivan thought it was the network.     # al principio
After a while, he found the cause.             # al cabo de un rato
The disk had filled up the night before.       # se había llenado antes
Since then, they have checked it every day.    # desde entonces`,
        subtitulos: [
          'Una historia se cuenta en pasado simple.',
          'had + participio marca lo que había pasado antes.',
          'At first, After y Since then ordenan los hechos.',
        ],
      },
      {
        titulo: 'Los conectores',
        codigo: `but, however            # pero, sin embargo
because                 # porque
so                      # así que
so that                 # para que

The site was slow. However, nobody complained.
She added an alarm so that they would know.`,
        subtitulos: [
          'but y however anuncian un giro.',
          'because da la causa; so, la consecuencia.',
          'so that dice el objetivo: para que.',
        ],
      },
      {
        titulo: 'A quién señala el pronombre',
        codigo: `Lucy checked the printer. She restarted it.
# she = Lucy, it = la impresora

The password had expired, so Omar changed it.
# it = la contraseña

The shop is back online.     # vuelve a funcionar
The server is down.          # está caído`,
        subtitulos: [
          'she, he, it y they señalan algo dicho justo antes.',
          'Busca hacia atrás y prueba a sustituirlo.',
          'down es caído; back online, funcionando otra vez.',
          'expired significa caducado.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Ana thought the cable was broken, but it was fine.
# «thought» = creía; no era verdad

Tom found a bug. It was in the login page.
# it = el bug, no Tom ni la página`,
        subtitulos: [
          'El error más común: tomar como un hecho lo que alguien solo creyó.',
          'Después de thought suele venir un but con la verdad.',
          'it nunca es una persona.',
        ],
      },
    ],
    traza: {
      codigo: `On Wednesday the emails stopped going out.
Carla thought the code was wrong. However, it was fine.
The account had reached its limit.
She raised it so that it would not happen again.`,
      pasos: [
        { l: 1, m: [['cuándo', 'On Wednesday'], ['problema', 'emails stopped']], nota: 'Primero: cuándo y qué falló.' },
        { l: 2, m: [['creencia', 'code was wrong'], ['giro', 'However']], nota: 'it = the code: estaba bien.' },
        { l: 3, m: [['causa real', 'limit'], ['antes', 'had reached']], nota: 'had: ya había pasado.' },
        { l: 4, m: [['she', 'Carla'], ['it', 'el límite'], ['objetivo', 'so that']], nota: 'raise it = subirlo.' },
        { l: null, m: [['orden', 'problema, duda, causa, arreglo']], s: 'El miércoles dejaron de salir los correos.\nCarla creyó que el código fallaba. Sin embargo, estaba bien.\nLa cuenta había llegado a su límite.\nLo subió para que no volviera a pasar.', nota: 'Casi todos los informes de fallos siguen este orden.' },
      ],
    },
    quiz: {
      pregunta: 'En «Sam opened the file and read it», ¿qué es «it»?',
      opciones: ['Sam', 'the file', 'the book'],
      correcta: 1,
      porque: [
        'Sam es una persona: sería he.',
        'Eso es: it señala el archivo, nombrado justo antes.',
        'No aparece ningún libro en la frase.',
      ],
    },
    guiado: {
      enunciado: 'Completa con el conector o la palabra que falta.',
      codigo: `The app was slow. ___ , users did not leave. (sin embargo)
We waited ___ the update was running. (porque)
He wrote a note ___ that nobody would forget. (para que)
___ first, I thought it was my laptop.
The licence ___ (expire) the week before. (ya había pasado)
After the fix, the site was ___ online. (de nuevo)`,
      huecos: [
        { ok: ['However'], pista: 'El conector de giro formal.' },
        { ok: ['because'], pista: 'Da la causa.' },
        { ok: ['so'], pista: '… that = para que.' },
        { ok: ['At'], pista: '«Al principio».' },
        { ok: ['had expired', "'d expired"], pista: 'had + participio.' },
        { ok: ['back'], pista: 'La palabra de «de vuelta».' },
      ],
    },
  },

  'ing-lectura-4': {
    corto: 'Leer documentación',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: requisitos y pasos',
        codigo: `PhotoBox: Getting started
Requirements: Python 3.11 or later.   # versión mínima
A paid plan is not required.          # no hace falta pagar
1. Install:  pip install photobox     # instalar
2. Log in:   photobox login           # entrar
3. New album: photobox new holidays   # crear un álbum`,
        subtitulos: [
          'Requirements es lo que necesitas antes de empezar.',
          '«or later» significa «o posterior»: es la versión mínima.',
          'required es obligatorio.',
          'Los pasos numerados dicen qué comando hace cada cosa.',
        ],
      },
      {
        titulo: 'Las opciones de configuración',
        codigo: `quality (optional): image quality. Default: 80.
# opcional; si no la pones, vale 80
Maximum: 100. Minimum: 10.            # máximo y mínimo
folder (required): where to save.     # obligatoria`,
        subtitulos: [
          'optional: puedes no ponerla.',
          'default es el valor que se usa si no configuras nada.',
          'maximum es el tope: no se puede pasar.',
        ],
      },
      {
        titulo: 'Advertencias y cosas antiguas',
        codigo: `Warning: "photobox wipe" removes every album.
It cannot be undone.                  # no se puede deshacer
"photobox sync" is deprecated.        # antiguo: evítalo
Use "photobox push" instead.          # usa este en su lugar`,
        subtitulos: [
          'Warning avisa de algo peligroso.',
          'cannot be undone: no hay vuelta atrás.',
          'deprecated: todavía existe, pero es antiguo y no se debe usar.',
          'instead señala el sustituto recomendado.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Default: 5. Maximum: 20.
# mal: pensar que se usan 20 si no pones nada
# bien: se usan 5; 20 es solo el tope

The "old" command is deprecated; use "new" instead.
# se usa "new"`,
        subtitulos: [
          'El error más común: confundir default con maximum.',
          'Otro: copiar el comando antiguo porque se lee primero.',
          'Lee la frase de aviso entera antes de ejecutar nada.',
        ],
      },
    ],
    traza: {
      codigo: `Requirements: Git 2.40 or later.
timeout (optional). Default: 30. Maximum: 90.
Warning: "mytool purge" deletes the cache.
"mytool up" is deprecated; use "mytool serve" instead.`,
      pasos: [
        { l: 1, m: [['necesitas', 'Git'], ['mínimo', '2.40']], nota: 'Una versión más nueva también vale.' },
        { l: 2, m: [['obligatorio', 'no'], ['si no pones nada', '30'], ['tope', '90']], nota: 'Tres datos en una línea.' },
        { l: 3, m: [['peligro', 'borra la caché'], ['comando', 'mytool purge']], nota: 'delete es borrar.' },
        { l: 4, m: [['evitar', 'mytool up'], ['usar', 'mytool serve']], nota: 'instead indica el bueno.' },
        { l: null, m: [['claves', 'required, default, maximum, deprecated']], s: 'Requisito: Git 2.40 o posterior.\ntimeout es opcional: por defecto 30, máximo 90.\nAviso: «mytool purge» borra la caché.\n«mytool up» está obsoleto; usa «mytool serve».', nota: 'Con estas palabras se lee casi cualquier guía.' },
      ],
    },
    quiz: {
      pregunta: 'Ves «size (optional). Default: 10. Maximum: 50». No configuras nada. ¿Qué valor se usa?',
      opciones: ['50', '10', 'Ninguno: da error'],
      correcta: 1,
      porque: [
        '50 es el tope que puedes pedir, no lo que se usa solo.',
        'Eso es: default es el valor por defecto.',
        'Es optional, así que no hace falta ponerlo.',
      ],
    },
    guiado: {
      enunciado: 'Completa las palabras típicas de una guía.',
      codigo: `Node.js 18 or ___ . (o posterior)
An email address is ___ . (obligatoria)
theme (___): light or dark. (opcional)
___ : "light". (valor por defecto)
Warning: this action cannot be ___ . (deshacer)
This flag is ___ ; do not use it in new code. (obsoleta)
Use the new one ___ . (en su lugar)`,
      huecos: [
        { ok: ['later', 'higher', 'newer'], pista: 'La palabra de «más tarde».' },
        { ok: ['required'], pista: 'La de los Requirements.' },
        { ok: ['optional'], pista: 'Puedes ponerlo o no.' },
        { ok: ['Default'], pista: 'Lo que vale si no dices nada.' },
        { ok: ['undone'], pista: 'do, did, done… con un- delante.' },
        { ok: ['deprecated'], pista: 'Existe, pero se va a quitar.' },
        { ok: ['instead'], pista: '«En su lugar».' },
      ],
    },
  },

  'ing-lectura-5': {
    corto: 'Leer un correo de cliente',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: qué pide, para cuándo y a quién',
        codigo: `Subject: Login screen (urgent)        # asunto
Hi Sofia,                             # para quién
Could you check it before the 5th?    # qué pide y plazo
Best wishes,
Mark                                  # quién escribe`,
        subtitulos: [
          'Arriba, después de Hi, está quien recibe el correo.',
          'Abajo, en la firma, está quien lo escribe.',
          'Could you…? es la petición.',
          'before o by marcan el plazo.',
        ],
      },
      {
        titulo: 'El tono: lo bueno y el «pero»',
        codigo: `Overall, we are pleased with the design.   # en general, contentos
That said, the search is really slow.      # dicho esto…
It takes about thirty seconds.             # tarda
It is driving us a bit mad.                # nos está desesperando
It's not urgent.                           # no corre prisa`,
        subtitulos: [
          'Overall resume la opinión general.',
          'That said avisa de que ahora viene la queja.',
          'Un adverbio como painfully o really sube el enfado.',
          'take se usa para lo que algo tarda.',
        ],
      },
      {
        titulo: 'Plan B y cambios de tema',
        codigo: `If it turns out to be complicated, let me know.   # si resulta que…
We could use a workaround for now.                # un apaño
Incidentally, I'm on holiday next week.           # un tema aparte
On another note, thanks for the call.             # cambiando de tema
Meanwhile, ask Leo.                               # mientras tanto`,
        subtitulos: [
          'turns out es «resulta que».',
          'workaround: una solución provisional.',
          'Para decir «por cierto», el inglés abre el párrafo con una expresión corta.',
          'Cuando veas que cambia el asunto, fíjate en cómo empieza.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Subject: Invoices (not urgent)
Thanks, it all works. That said, the PDF looks odd.
Could you fix it by the 15th?
# no es para hoy, pero sí hay fecha`,
        subtitulos: [
          'El error más común: quedarse con los elogios y perder la queja.',
          'No urgente no significa sin plazo.',
          'Lee hasta el final: allí suele estar a quién preguntar.',
        ],
      },
    ],
    traza: {
      codigo: `Hi Grace,
We love the new menu, but the photos load very slowly.
Could you have a look before the 10th?
I'm away on Monday, so please email Raj.
Thanks, Nina`,
      pasos: [
        { l: 1, m: [['para', 'Grace']], nota: 'El saludo dice quién lo recibe.' },
        { l: 2, m: [['bien', 'the new menu'], ['mal', 'photos load slowly']], nota: 'but separa el elogio del problema.' },
        { l: 3, m: [['petición', 'have a look'], ['plazo', 'before the 10th']], nota: 'have a look = echar un vistazo.' },
        { l: 4, m: [['ausente', 'Monday'], ['contacto', 'Raj']], nota: 'away = fuera. so = así que.' },
        { l: 5, m: [['de', 'Nina']], nota: 'La firma dice quién escribe.' },
        { l: null, m: [['qué', 'las fotos'], ['cuándo', 'antes del 10'], ['quién', 'Raj']], s: 'Hola Grace:\nNos encanta el menú nuevo, pero las fotos cargan muy lento.\n¿Puedes mirarlo antes del 10?\nEl lunes no estoy; escribe a Raj.\nGracias, Nina', nota: 'Con esas tres cosas ya puedes actuar.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué anuncia «That said» después de un elogio?',
      opciones: ['Más elogios', 'Un pero: viene un problema', 'La despedida'],
      correcta: 1,
      porque: [
        'Significa «dicho esto», y gira hacia otra cosa.',
        'Eso es: prepara la queja o la pega.',
        'La despedida usa Best regards o Thanks.',
      ],
    },
    guiado: {
      enunciado: 'Completa el correo.',
      codigo: `___ , we are happy with the work. (en general)
That ___ , the video is very slow. (dicho esto)
It ___ (take) a minute to load.
Could you look ___ it? (investigarlo)
Please send it ___ Friday. (como muy tarde)
I'll be out of ___ tomorrow. (fuera de la oficina)`,
      huecos: [
        { ok: ['Overall'], pista: 'La palabra que resume: over + all.' },
        { ok: ['said'], pista: 'El pasado de say.' },
        { ok: ['takes'], pista: 'it: verbo con -s.' },
        { ok: ['into', 'at'], pista: 'look … = investigar o mirar.' },
        { ok: ['by', 'before'], pista: 'La preposición del plazo.' },
        { ok: ['office'], pista: 'out of …: donde trabajas.' },
      ],
    },
  },

  'ing-lectura-6': {
    corto: 'Tu primer día: README, error y correo',
    min: 12,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: leer un README',
        codigo: `=== README ===
ShopAPI helps bakeries take orders.        # ayuda a panaderías
You need Node.js to run it locally.        # para ejecutarlo en tu equipo
Copy the file config.sample to config and fill in your key.
The server listens on port 3000.           # puerto
Never share your secret key.               # nunca
Tests must pass before you push.           # antes de subir`,
        subtitulos: [
          'La primera línea dice qué es y a quién ayuda.',
          'run it locally es ejecutarlo en tu ordenador.',
          'fill in es rellenar; commit y push, guardar y subir código.',
          'Never y must son órdenes: léelas dos veces.',
        ],
      },
      {
        titulo: 'Leer un error de la terminal',
        codigo: `Error: Cannot find module 'express'
    at loadApp (src/app.js:3)
Hint: did you run "npm install"?

# 1. la primera línea dice QUÉ falló
# 2. "at ... (archivo:línea)" dice DÓNDE
# 3. "Hint" es una pista para arreglarlo`,
        subtitulos: [
          'Empieza por la línea que dice Error.',
          'Entre paréntesis van el archivo y, tras los dos puntos, la línea.',
          'ECONNREFUSED significa que nadie contesta en esa dirección.',
        ],
      },
      {
        titulo: 'El encargo y la respuesta',
        codigo: `From: Dana (team lead)
The welcome page shows the wrong price.    # precio equivocado
It should say 10 euros, but it says 12.    # debería poner
Please fix it by Monday.                   # arréglalo
If you get stuck, ask Hugo.                # si te atascas
Thanks, Dana. I'll send it before lunch.   # respuesta corta`,
        subtitulos: [
          'It should say es lo que debe poner; it says, lo que pone ahora.',
          'by Monday es el plazo.',
          'get stuck es atascarse; stand-up, la reunión corta de cada día.',
          'Contesta: gracias, qué harás y para cuándo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `It should say 6, but it says 7.
# hay que dejar 6, no 7

You don't need to change the design.       # NO hace falta
Never delete the database.                 # nunca`,
        subtitulos: [
          'El error más común: confundir lo que pone con lo que debe poner.',
          'don’t need to significa que no hace falta.',
          'No leas los tres textos de golpe: ve al que toca.',
        ],
      },
    ],
    traza: {
      codigo: `You need Python to run the project.
Error: port 3000 is already in use
    at startServer (src/server.py:27)
Please fix the broken link by Wednesday.
Thanks, Dana. I'll do it before Wednesday.`,
      pasos: [
        { l: 1, m: [['texto', 'README'], ['herramienta', 'Python']], nota: 'You need = necesitas.' },
        { l: 2, m: [['qué falló', 'port in use']], nota: 'El puerto ya está ocupado.' },
        { l: 3, m: [['archivo', 'src/server.py'], ['línea', '27']], nota: 'Después de los dos puntos va la línea.' },
        { l: 4, m: [['tarea', 'fix the link'], ['plazo', 'Wednesday']], nota: 'broken = roto.' },
        { l: 5, m: [['gracias', 'Thanks'], ['promesa', "I'll do it"], ['antes de', 'before']], nota: 'Respuesta corta: I will + verbo + plazo.' },
        { l: null, m: [['README', 'cómo se ejecuta'], ['error', 'qué y dónde'], ['correo', 'qué y cuándo']], s: 'Necesitas Python.\nEl puerto 3000 ya está en uso, en la línea 27.\nArregla el enlace roto para el miércoles.\nGracias, Dana. Lo haré antes del miércoles.', nota: 'Así es un primer día real.' },
      ],
    },
    quiz: {
      pregunta: 'En «at getUser (src/users.js:42)», ¿qué es 42?',
      opciones: ['El puerto', 'La línea del archivo', 'El número de errores'],
      correcta: 1,
      porque: [
        'El puerto se anuncia con la palabra port.',
        'Eso es: archivo, dos puntos y línea.',
        'Es la posición en el código, no una cantidad.',
      ],
    },
    guiado: {
      enunciado: 'Completa el README, el correo y tu respuesta.',
      codigo: `___ commit your passwords. (nunca)
The app ___ on port 5000. (escucha)
It ___ say 8 pm, but it says 7 pm. (debería)
Please fix it ___ Tuesday. (para)
If you get ___ , ask a teammate. (atascado)
Thanks. I will send the change ___ lunch. (antes de)`,
      huecos: [
        { ok: ['Never'], pista: '«Nunca», delante del verbo.' },
        { ok: ['listens'], pista: 'listen con -s.' },
        { ok: ['should'], pista: 'El modal de «debería».' },
        { ok: ['by', 'before'], pista: 'La preposición del plazo.' },
        { ok: ['stuck'], pista: 'La palabra de «get …».' },
        { ok: ['before'], pista: 'Lo contrario de after.' },
      ],
    },
  },
};
