// El recorrido "Mira → Entiende → Practica guiado" de Inglés básico (ing-base-1 a 6), para hispanohablantes.
// Las frases son distintas de las de los retos: enseñan el patrón y las palabras, no la respuesta.
// En "codigo", lo que va después de "#" es la traducción o la explicación y no se lee en voz alta.

module.exports = {
  'ing-base-1': {
    corto: 'To be: am, is, are',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: ser y estar en un solo verbo',
        codigo: `I am a nurse.               # soy enfermera
You are very kind.          # eres muy amable
He is a pilot.              # él es piloto
She is in the kitchen.      # ella está en la cocina
We are classmates.          # somos compañeros de clase
My parents are from Peru.   # mis padres son de Perú`,
        subtitulos: [
          'En inglés, ser y estar son el mismo verbo: to be.',
          'I va con am. He, she, it y una sola persona o cosa van con is.',
          'You, we, they y varias personas o cosas van con are.',
          'from dice de dónde es alguien: from Peru, de Perú.',
        ],
      },
      {
        titulo: 'Negar y preguntar',
        codigo: `He is not busy.               # no está ocupado
We are not from this city.    # no somos de esta ciudad
Is she your boss?             # ¿es ella tu jefa?
Where is the station?         # ¿dónde está la estación?
Where are my glasses?         # ¿dónde están mis gafas?
How is your mother?           # ¿cómo está tu madre?`,
        subtitulos: [
          'Para negar, pon not detrás de am, is o are.',
          'Para preguntar, el verbo salta delante del sujeto.',
          'Where es dónde y How es cómo. Van primero, luego el verbo y luego el sujeto.',
        ],
      },
      {
        titulo: 'Donde el español dice tener o hacer',
        codigo: `I am thirty years old.        # tengo 30 años
I am hungry.                  # tengo hambre
It is hot today.              # hoy hace calor
It is windy.                  # hace viento
ten, twenty, thirty           # 10, 20, 30
hot, cold, today              # calor, frío, hoy
here, there                   # aquí, allí
bathroom, restroom, toilet    # baño, aseo`,
        subtitulos: [
          'La edad se dice con to be: I am thirty years old. Nunca con have.',
          'Hambre, sed, frío o sueño también van con to be.',
          'Para el clima el sujeto es it: It is hot, It is windy.',
          'Apunta: cold es frío, today es hoy, here es aquí y bathroom es el baño.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: I have thirty years.
I am thirty years old.        # bien

# mal: Is very hot.
It is very hot.               # bien: el sujeto no se quita

# mal: They no are ready.
They are not ready.           # bien`,
        subtitulos: [
          'El error más común: decir la edad con have, como en español.',
          'Otro: quitar el sujeto. En inglés siempre se escribe, aunque sea it.',
          'Y para negar no vale no delante: es are not, detrás del verbo.',
        ],
      },
    ],
    traza: {
      codigo: `My cousins are from Chile.
She is not a doctor.
Is it far from here?
I am forty years old.`,
      pasos: [
        { l: 1, m: [['sujeto', 'My cousins'], ['verbo', 'are'], ['de dónde', 'from Chile']], nota: 'My cousins son varias personas, como they. Por eso are.' },
        { l: 2, m: [['sujeto', 'She'], ['verbo', 'is'], ['negación', 'not'], ['qué es', 'a doctor']], nota: 'She va con is, y not se pone justo detrás.' },
        { l: 3, m: [['verbo', 'Is'], ['sujeto', 'it'], ['resto', 'far from here']], nota: 'Es una pregunta: is va delante de it. far es lejos.' },
        { l: 4, m: [['sujeto', 'I'], ['verbo', 'am'], ['edad', 'forty years old']], nota: 'La edad usa am. En español diríamos: tengo cuarenta años.' },
        { l: null, m: [['I', 'am'], ['he, she, it', 'is'], ['you, we, they', 'are']], s: 'Mis primos son de Chile.\nElla no es doctora.\n¿Está lejos de aquí?\nTengo cuarenta años.', nota: 'Tres formas para ser y estar: am, is, are.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo se dice «Mi hermana tiene diez años»?',
      opciones: ['My sister has ten years.', 'My sister is ten years old.', 'My sister are ten years old.'],
      correcta: 1,
      porque: [
        'Eso es copiar el español. La edad no va con have: va con to be.',
        'Eso es. La edad usa to be, y my sister es una sola persona: is.',
        'My sister es una sola persona, como she. Le toca is, no are.',
      ],
    },
    guiado: {
      enunciado: 'Completa estas frases con **am**, **is** o **are**. Donde la pista lo diga, añade **not** o el sujeto.',
      codigo: `My dad ___ a cook.
His friends ___ from Cuba.
___ your sister at work?
I ___ ___ cold.                # no tengo frío
___ is very sunny today.       # hace mucho sol`,
      huecos: [
        { ok: ['is'], pista: 'My dad es una sola persona, como he.' },
        { ok: ['are'], pista: 'His friends son varias personas, como they.' },
        { ok: ['is'], pista: 'Es una pregunta sobre she: el verbo va delante.' },
        { ok: ['am'], pista: 'La forma que solo va con I.' },
        { ok: ['not'], pista: 'La palabra que niega.' },
        { ok: ['it'], pista: 'Para el clima el sujeto no se quita: dos letras.' },
      ],
    },
  },

  'ing-base-2': {
    corto: 'Presente simple: rutinas',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: rutinas y la -s',
        codigo: `I walk to school.             # voy andando
He walks to school.           # él va andando
The train arrives at noon.    # el tren llega a mediodía

live, lives                   # vive
wash, washes                  # lava
fly, flies                    # vuela
play, plays                   # juega
have, has                     # tiene`,
        subtitulos: [
          'El presente simple cuenta lo que pasa siempre: rutinas y hechos.',
          'Con he, she, it (o una sola persona o cosa) el verbo gana una -s.',
          'Tras s, sh, ch, x u o se añade -es. Consonante + y cambia a -ies.',
          'have es especial: con he, she, it se convierte en has.',
        ],
      },
      {
        titulo: 'Negar y preguntar con do y does',
        codigo: `I do not drink tea.               # no bebo té
They do not live here.            # no viven aquí
He does not drive.                # él no conduce
What time do you finish?          # ¿a qué hora terminas?
What time does the film begin?    # ¿a qué hora empieza la peli?
When does the shop close?         # ¿cuándo cierra la tienda?`,
        subtitulos: [
          'Para negar: do not. Con he, she, it: does not.',
          'Después de does not el verbo vuelve a su forma base, sin -s.',
          'Para preguntar: What time (a qué hora) + do o does + sujeto + verbo.',
          'start y begin significan los dos empezar.',
        ],
      },
      {
        titulo: 'Cada cuánto y palabras del día a día',
        codigo: `I usually get up at six.          # normalmente me levanto a las 6
We never smoke.                   # nunca fumamos
She normally walks.               # normalmente va andando

wake up, get up                   # despertarse, levantarse
eat, meat, watch TV               # comer, carne, ver la tele
leave, start, class               # salir, empezar, clase
my father, my dad                 # mi padre, mi papá
on Mondays, on Saturdays          # los lunes, los sábados`,
        subtitulos: [
          'always, usually, normally y never van antes del verbo.',
          'never ya niega: no le añadas not.',
          'Las horas van con at; los días de la semana, con on.',
          'on Saturdays, con -s, significa todos los sábados.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: He drive a bus.
He drives a bus.                  # bien

# mal: She does not drives.
She does not drive.               # bien

# mal: She no drinks tea.
She does not drink tea.           # bien`,
        subtitulos: [
          'El error más común: olvidar la -s con he, she, it.',
          'El segundo: dejar la -s después de does not.',
          'El tercero: negar solo con no. Hace falta do not o does not.',
        ],
      },
    ],
    traza: {
      codigo: `My uncle teaches math.
He does not wear glasses.
What time does the bank close?
We usually have dinner at nine.`,
      pasos: [
        { l: 1, m: [['sujeto', 'My uncle'], ['verbo', 'teaches'], ['qué', 'math']], nota: 'My uncle es como he. teach termina en ch, así que añade -es.' },
        { l: 2, m: [['sujeto', 'He'], ['ayudante', 'does not'], ['verbo base', 'wear']], nota: 'La marca de he ya está en does. Por eso wear no lleva -s.' },
        { l: 3, m: [['pregunta', 'What time'], ['ayudante', 'does'], ['sujeto', 'the bank'], ['verbo', 'close']], nota: 'the bank es una sola cosa: does. close es cerrar.' },
        { l: 4, m: [['sujeto', 'We'], ['cada cuánto', 'usually'], ['verbo', 'have dinner'], ['hora', 'at nine']], nota: 'usually va antes del verbo. Con we no hay -s.' },
        { l: null, m: [['he, she, it', 'verbo + s'], ['negar', 'do not / does not']], s: 'Mi tío enseña matemáticas.\nÉl no lleva gafas.\n¿A qué hora cierra el banco?\nNormalmente cenamos a las nueve.', nota: 'La -s aparece una sola vez: en el verbo o en does.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo se dice «Mi hermano no ve películas»?',
      opciones: ['My brother does not watches films.', 'My brother does not watch films.', 'My brother do not watch films.'],
      correcta: 1,
      porque: [
        'La -s ya está en does. Después, el verbo va sin nada.',
        'Eso es. my brother es como he: does not, y watch en forma base.',
        'my brother es una sola persona: le toca does, no do.',
      ],
    },
    guiado: {
      enunciado: 'Pon el verbo en **presente simple**. Fíjate en quién hace la acción.',
      codigo: `My mom ___ (cook) very well.
The shop ___ (close) at nine.
My dog ___ (try) to open the door.
We ___ (not / eat) fish.
Tom ___ (not / drive).
What time ___ the concert start?`,
      huecos: [
        { ok: ['cooks'], pista: 'my mom es como she: añade -s.' },
        { ok: ['closes'], pista: 'the shop es como it: añade -s.' },
        { ok: ['tries'], pista: 'Consonante + y: la y cambia a -ies.' },
        { ok: ['do not eat', "don't eat"], pista: 'we usa do not + verbo base.' },
        { ok: ['does not drive', "doesn't drive"], pista: 'Tom es como he: does not + verbo base.' },
        { ok: ['does'], pista: 'the concert es una sola cosa: el ayudante de he, she, it.' },
      ],
    },
  },

  'ing-base-3': {
    corto: 'Preguntas y negaciones',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un ayudante delante',
        codigo: `Do you cook?                     # ¿cocinas?
Do your parents drive?           # ¿conducen tus padres?
Does he smoke?                   # ¿él fuma?
Does your sister speak French?   # ¿habla francés tu hermana?`,
        subtitulos: [
          'En español basta cambiar la voz: ¿cocinas? En inglés va un ayudante delante.',
          'do va con I, you, we, they y con los plurales.',
          'does va con he, she, it y con una sola persona o cosa.',
          'Después del ayudante, el verbo va sin -s.',
        ],
      },
      {
        titulo: 'Palabras para preguntar',
        codigo: `Where do your cousins study?     # ¿dónde estudian?
What time does the bank close?   # ¿a qué hora cierra?
Who is that woman?               # ¿quién es esa mujer?
Why are you so quiet?            # ¿por qué estás tan callado?
How much does the ticket cost?   # ¿cuánto cuesta?
How many cousins do you have?    # ¿cuántos primos tienes?`,
        subtitulos: [
          'Orden: palabra para preguntar, ayudante, sujeto y verbo.',
          'Con to be (am, is, are) no hay do: el verbo va delante del sujeto.',
          'How much pregunta precio o algo que no se cuenta.',
          'How many pregunta cosas que se cuentan: primos, libros, hermanos.',
        ],
      },
      {
        titulo: 'Negar, contestar y vocabulario',
        codigo: `I do not smoke.                  # no fumo
She does not play tennis.        # ella no juega al tenis
Yes, I do.                       # sí
No, she does not.                # no

boy, man, guy, woman             # chico, hombre, tipo, mujer
sad, this, that                  # triste, esto, eso
brothers, sisters, siblings      # hermanos, hermanas, ambos
understand, cost                 # entender, costar`,
        subtitulos: [
          'Para negar: sujeto + do not o does not + verbo sin -s.',
          'La respuesta corta repite el ayudante: Yes, I do.',
          'siblings es hermanos y hermanas juntos.',
          'sad es triste; understand es entender.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: Where you study?
Where do you study?              # bien

# mal: Does he works at night?
Does he work at night?           # bien

# mal: Who did phone you?
Who phoned you?                  # bien: who ya es el sujeto

# mal: I no know.
I do not know.                   # bien`,
        subtitulos: [
          'El error más común: preguntar sin do o does.',
          'Otro: dejar la -s después de does.',
          'Si who es quien hace la acción, no se usa do.',
        ],
      },
    ],
    traza: {
      codigo: `Do you drink coffee?
Where does your aunt live?
Why is she angry?
He does not wear a hat.`,
      pasos: [
        { l: 1, m: [['ayudante', 'Do'], ['sujeto', 'you'], ['verbo', 'drink']], nota: 'Pregunta de sí o no: el ayudante abre la frase.' },
        { l: 2, m: [['pregunta', 'Where'], ['ayudante', 'does'], ['sujeto', 'your aunt'], ['verbo', 'live']], nota: 'your aunt es como she: does, y live sin -s.' },
        { l: 3, m: [['pregunta', 'Why'], ['verbo to be', 'is'], ['sujeto', 'she'], ['cómo está', 'angry']], nota: 'Con to be no hace falta do. angry es enfadada.' },
        { l: 4, m: [['sujeto', 'He'], ['negación', 'does not'], ['verbo base', 'wear']], nota: 'Para negar, does not y el verbo limpio.' },
        { l: null, m: [['otros verbos', 'do / does'], ['to be', 'sin ayudante']], s: '¿Bebes café?\n¿Dónde vive tu tía?\n¿Por qué está enfadada?\nÉl no lleva sombrero.', nota: 'Antes de preguntar mira el verbo: ¿es to be o es otro?' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo preguntas «¿Cuántos libros tienes?»?',
      opciones: ['How much books do you have?', 'How many books do you have?', 'How many books you have?'],
      correcta: 1,
      porque: [
        'Los libros se cuentan uno a uno: se usa How many.',
        'Eso es. How many + la cosa + do + you + verbo.',
        'Falta el ayudante do antes de you.',
      ],
    },
    guiado: {
      enunciado: 'Completa las preguntas y negaciones. Elige entre **do**, **does** o la palabra que pida la traducción.',
      codigo: `___ your friends play chess?
___ your dad cook?
Where ___ your sister study?
___ is your teacher?             # ¿quién es?
How ___ pets do you have?        # ¿cuántas mascotas?
We ___ ___ watch films.          # no vemos`,
      huecos: [
        { ok: ['do'], pista: 'your friends son varios: como they.' },
        { ok: ['does'], pista: 'your dad es uno: como he.' },
        { ok: ['does'], pista: 'your sister es como she.' },
        { ok: ['who'], pista: 'La palabra para preguntar por una persona.' },
        { ok: ['many'], pista: 'Las mascotas se cuentan.' },
        { ok: ['do'], pista: 'El ayudante de we.' },
        { ok: ['not'], pista: 'La palabra que niega.' },
      ],
    },
  },

  'ing-base-4': {
    corto: 'There is / there are y lugares',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: cómo se dice hay',
        codigo: `There is a lamp in my room.                # hay una lámpara
There is some water in the glass.          # hay agua
There are three chairs here.               # hay tres sillas
There are many cars in the city.           # hay muchos coches
There are lots of children in the park.    # hay muchos niños

people, street                             # gente, calle
many, a lot of, lots of                    # muchos`,
        subtitulos: [
          'El español dice hay. El inglés usa there is o there are.',
          'there is para una cosa, o para algo que no se cuenta, como el agua.',
          'there are para dos o más.',
          'people (gente) es plural en inglés: va con are.',
        ],
      },
      {
        titulo: 'some, any y nada',
        codigo: `Is there any juice?                    # ¿hay zumo?
Are there any eggs?                    # ¿hay huevos?
I need some salt.                      # necesito sal
He does not have any money.            # no tiene dinero
There is nothing on the desk.          # no hay nada
There is not anything on the desk.     # lo mismo

fridge, refrigerator                   # nevera`,
        subtitulos: [
          'En preguntas el verbo salta delante: Is there...?',
          'some se usa al afirmar; any, al preguntar y al negar.',
          'No hay nada: there is nothing, o there is not anything.',
          'fridge es la nevera; refrigerator es la palabra larga.',
        ],
      },
      {
        titulo: 'a / an y dónde están las cosas',
        codigo: `a pencil, a university            # un lápiz, una universidad
an orange, an hour                # una naranja, una hora

The dog is in the car.            # dentro del coche
The ball is inside the bag.       # dentro de la bolsa
Your keys are on the chair.       # encima de la silla
There is a clock on the wall.     # un reloj en la pared`,
        subtitulos: [
          'an va antes de un sonido de vocal; a, antes de un sonido de consonante.',
          'in e inside: dentro de algo.',
          'on: tocando una superficie, sea la silla o la pared.',
          'En español decimos en para casi todo; en inglés hay que elegir.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: Have a shop near here.
There is a shop near here.        # bien

# mal: There is five people.
There are five people.            # bien

# mal: There is a orange.
There is an orange.               # bien

# mal: There is not nothing.
There is nothing.                 # bien`,
        subtitulos: [
          'El error más común: traducir hay con have. Es there is o there are.',
          'Otro: usar is con varias cosas o con people.',
          'Y no juntes dos negaciones: not y nothing a la vez está mal.',
        ],
      },
    ],
    traza: {
      codigo: `There is an old bike in the garage.
Are there any buses at night?
We do not have any eggs.
There are lots of flowers in the park.`,
      pasos: [
        { l: 1, m: [['hay (uno)', 'There is'], ['artículo', 'an'], ['dónde', 'in the garage']], nota: 'Una bici: there is. old empieza por vocal, por eso an.' },
        { l: 2, m: [['pregunta', 'Are there'], ['cantidad', 'any'], ['cosa', 'buses']], nota: 'Plural y pregunta: Are there any.' },
        { l: 3, m: [['negación', 'do not have'], ['cantidad', 'any'], ['cosa', 'eggs']], nota: 'Después de not va any, no some.' },
        { l: 4, m: [['hay (varios)', 'There are'], ['muchos', 'lots of'], ['dónde', 'in the park']], nota: 'Muchas flores: there are + lots of.' },
        { l: null, m: [['uno', 'there is'], ['varios', 'there are']], s: 'Hay una bici vieja en el garaje.\n¿Hay autobuses por la noche?\nNo tenemos huevos.\nHay muchas flores en el parque.', nota: 'Mira lo que viene después para elegir is o are.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo se dice «Hay mucha gente en la playa»?',
      opciones: ['There is a lot of people on the beach.', 'There are a lot of people on the beach.', 'Have a lot of people on the beach.'],
      correcta: 1,
      porque: [
        'people es plural en inglés, aunque gente suene singular: va con are.',
        'Eso es. people es plural: there are.',
        'Hay no se dice con have: se dice there is o there are.',
      ],
    },
    guiado: {
      enunciado: 'Completa con **is / are**, **a / an**, **some**, **nothing** o la preposición que pida la pista.',
      codigo: `There ___ a dog under the bed.
There ___ four windows in this room.
___ there any rice?
I need ___ apple. (a / an)
He wants ___ water. (some / any)
There is ___ in my pocket. (nada)
The fish are ___ the water. (dentro de)`,
      huecos: [
        { ok: ['is'], pista: 'Un solo perro.' },
        { ok: ['are'], pista: 'Cuatro ventanas.' },
        { ok: ['is'], pista: 'rice no se cuenta: va con la forma del singular.' },
        { ok: ['an'], pista: 'apple empieza con sonido de vocal.' },
        { ok: ['some'], pista: 'Es una frase afirmativa.' },
        { ok: ['nothing'], pista: 'Una sola palabra que significa nada.' },
        { ok: ['in', 'inside'], pista: 'La preposición de dentro.' },
      ],
    },
  },
};
