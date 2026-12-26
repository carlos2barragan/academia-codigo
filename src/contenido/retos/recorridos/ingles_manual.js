// El recorrido "Mira → Entiende → Practica guiado" del módulo "El manual básico" (ing-manual).
// Cada ejemplo es PARECIDO al reto, nunca su solución. La forma está en FORMATO.md.

module.exports = {
  'ing-manual-1': {
    corto: 'Números y la hora',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: -teen y -ty',
        codigo: `thirteen, fourteen, fifteen      # 13, 14, 15
thirty, forty, fifty             # 30, 40, 50
I have sixteen books.            # Tengo dieciséis libros.
My father is sixty years old.    # Mi padre tiene sesenta años.`,
        subtitulos: [
          'De 13 a 19 el número acaba en -teen, con la fuerza al final.',
          'Las decenas acaban en -ty, con la fuerza al principio.',
          'La edad se dice con to be: is y el número, no con "tener".',
        ],
      },
      {
        titulo: 'Colores, días, meses y estaciones',
        codigo: `The car is red and the bike is blue.      # El carro es rojo y la bici es azul.
The snow is white.                        # La nieve es blanca.
The class is on Wednesday.                # La clase es el miércoles.
School starts in January.                 # Las clases empiezan en enero.
We swim in summer.                        # Nadamos en verano.`,
        subtitulos: [
          'El color va después de is, sin cambiar nunca.',
          'Con los días va on. Con los meses y las estaciones, in.',
          'Los días y los meses siempre se escriben con mayúscula.',
        ],
      },
      {
        titulo: 'La hora: past y to',
        codigo: `It is ten o'clock.              # Son las 10:00.
It is a quarter past six.       # Son las 6:15.
It is half past six.            # Son las 6:30.
It is a quarter to seven.       # Son las 6:45.
What time does it start?        # ¿A qué hora empieza?`,
        subtitulos: [
          'La hora siempre empieza con It is, también en plural.',
          'past son los minutos que ya pasaron. Un cuarto es a quarter.',
          'to son los que faltan, y se nombra la hora que viene.',
          'Para preguntar por la hora se usa What time.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `It is one o'clock.       # Bien. Mal: "Is the one."
I am forty.              # Bien. Mal: "I have fourty years."
See you on Friday.       # Bien. Mal: "See you the friday."`,
        subtitulos: [
          'El error más común: olvidar It al decir la hora.',
          'Cuarenta se escribe forty, sin la u de four.',
          'Con los días va on, y el día con mayúscula.',
        ],
      },
    ],
    traza: {
      codigo: `It is twenty past nine.
It is ten to nine.
The green bus comes on Monday.`,
      pasos: [
        { l: 1, m: [['minutos', 'twenty'], ['ya pasaron', 'past'], ['hora', 'nine']], nota: 'Pasaron veinte minutos de las nueve: 9:20.' },
        { l: 2, m: [['minutos', 'ten'], ['faltan', 'to'], ['hora', 'nine']], nota: 'Faltan diez para las nueve: 8:50.' },
        { l: 3, m: [['color', 'green'], ['cosa', 'bus'], ['día', 'on Monday']], nota: 'El color va delante de la cosa, y el día lleva on.' },
        { l: null, m: [['clave', 'past suma, to resta']], nota: 'Con esas dos palabras dices cualquier hora.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices que son las 4:45?',
      opciones: ['It is a quarter past four', 'It is a quarter to five', 'Is a quarter to five'],
      correcta: 1,
      porque: ['Eso son las 4:15: past son los minutos que pasaron.', 'Eso es: falta un cuarto para las cinco.', 'Falta el sujeto: siempre es It is.'],
    },
    guiado: {
      enunciado: 'Completa: tienes dieciocho años, la puerta es amarilla, la fiesta es el sábado y son las 2:30.',
      codigo: `I am ___ years old.
The door is ___.
The party is on ___.
It is ___ past two.`,
      huecos: [
        { ok: ['eighteen'], pista: 'ocho es eight; añade la terminación de 13 a 19.' },
        { ok: ['yellow'], pista: 'El color del sol y del plátano.' },
        { ok: ['Saturday'], pista: 'El día después de Friday.' },
        { ok: ['half', 'thirty'], pista: '"Media", sin nada delante.' },
      ],
    },
  },

  'ing-manual-2': {
    corto: 'Familia y profesiones',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: presentar a tu familia',
        codigo: `This is my mother.                 # Esta es mi madre.
My brother is young.               # Mi hermano es joven.
My grandfather lives with us.      # Mi abuelo vive con nosotros.
My aunt has one daughter.          # Mi tía tiene una hija.`,
        subtitulos: [
          'my es "mi" y también "mis": nunca cambia.',
          'brother es hermano y sister es hermana.',
          'aunt es tía, uncle es tío y daughter es hija.',
        ],
      },
      {
        titulo: 'Profesiones: a o an',
        codigo: `My sister is a doctor.         # Mi hermana es doctora.
My uncle is an actor.          # Mi tío es actor.
Leo is an electrician.         # Leo es electricista.
Ana is a journalist.           # Ana es periodista.
My son is a teacher.           # Mi hijo es maestro.`,
        subtitulos: [
          'En inglés la profesión lleva a o an delante. En español no lleva nada.',
          'an va delante de sonido de vocal: actor, electrician.',
          'La misma palabra sirve para hombre y para mujer.',
        ],
      },
      {
        titulo: 'Plurales que cambian por dentro',
        codigo: `one woman, five women          # una mujer, cinco mujeres
one child, three children      # un niño, tres niños
one tooth, ten teeth           # un diente, diez dientes
one foot, two feet             # un pie, dos pies
one hand, two hands            # una mano, dos manos`,
        subtitulos: [
          'Estos plurales no llevan s: cambian por dentro.',
          'hand sí es normal: solo se añade la s.',
          'Las partes del cuerpo llevan my o your, no the.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `She is a lawyer.             # Bien. Mal: "She is lawyer."
The women are happy.         # Bien. Mal: "The womans are happy."
Close your eyes.             # Bien. Mal: "Close the eyes."`,
        subtitulos: [
          'El error más común: olvidar a o an con la profesión.',
          'Los plurales irregulares nunca llevan s al final.',
          'Tu cuerpo es tuyo: en inglés hay que decirlo.',
        ],
      },
    ],
    traza: {
      codigo: `My father is an architect.
The children have white teeth.
Raise your left hand.`,
      pasos: [
        { l: 1, m: [['quién', 'My father'], ['artículo', 'an'], ['profesión', 'architect']], nota: 'architect empieza por vocal: an.' },
        { l: 2, m: [['quiénes', 'The children'], ['color', 'white'], ['qué', 'teeth']], nota: 'Dos plurales irregulares y ninguno lleva s.' },
        { l: 3, m: [['verbo', 'Raise'], ['de quién', 'your'], ['parte', 'left hand']], nota: 'Una orden: levanta tu mano izquierda.' },
        { l: null, m: [['clave', 'a / an + profesión']], nota: 'Ya puedes presentar a toda tu familia.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices "Mi tío es artista"?',
      opciones: ['My uncle is artist', 'My uncle is a artist', 'My uncle is an artist'],
      correcta: 2,
      porque: ['Falta el artículo delante de la profesión.', 'artist empieza por vocal: necesita an.', 'Eso es: an delante de sonido de vocal.'],
    },
    guiado: {
      enunciado: 'Completa: tu hermana es piloto, tu abuela es actriz, hay tres niños y te duelen los pies.',
      codigo: `My ___ is a pilot.
My grandmother is ___ actress.
I see three ___.
My ___ hurt.`,
      huecos: [
        { ok: ['sister'], pista: 'La pareja de brother.' },
        { ok: ['an'], pista: 'actress empieza por vocal.' },
        { ok: ['children', 'kids', 'boys'], pista: 'El plural de child.' },
        { ok: ['feet'], pista: 'El plural de foot cambia por dentro.' },
      ],
    },
  },

  'ing-manual-3': {
    corto: 'Cosas de cada día',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: lo que hay en casa',
        codigo: `The kitchen is big.                 # La cocina es grande.
Where is the spoon?                 # ¿Dónde está la cuchara?
The cat is on the bed.              # El gato está en la cama.
There is a tree in the garden.      # Hay un árbol en el jardín.`,
        subtitulos: [
          'the vale para el, la, los y las.',
          'spoon es cuchara, fork es tenedor y knife es cuchillo.',
          'in es dentro de un lugar; on es encima de algo.',
        ],
      },
      {
        titulo: 'Ropa, escuela y comida',
        codigo: `He is wearing a red hat.            # Él lleva un sombrero rojo.
This dress is beautiful.            # Este vestido es bonito.
I need new shoes.                   # Necesito zapatos nuevos.
The library is quiet.               # La biblioteca es silenciosa.
I like cheese and ham.              # Me gustan el queso y el jamón.`,
        subtitulos: [
          'Para la ropa que llevas puesta se usa wearing.',
          'library es biblioteca. La librería es bookstore.',
          'El queso y el pan no se cuentan: van sin a.',
        ],
      },
      {
        titulo: 'Plurales: tres casos',
        codigo: `one apple, six apples        # una manzana, seis manzanas
one box, two boxes           # una caja, dos cajas
one mouse, ten mice          # un ratón, diez ratones
one sheep, many sheep        # una oveja, muchas ovejas
one fish, four fish          # un pez, cuatro peces`,
        subtitulos: [
          'Lo normal es añadir s. Tras x, s, ch o sh se añade es.',
          'Algunos cambian por dentro, como el ratón.',
          'Y unos pocos no cambian nada: la oveja y el pez.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Five sheep are eating.        # Bien. Mal: "Five sheeps are eating."
I eat bread every day.        # Bien. Mal: "I eat a bread every day."
My jeans are blue.            # Bien. Mal: "My jeans is blue."`,
        subtitulos: [
          'El error más común: poner s a todos los plurales.',
          'El pan no se cuenta: no lleva a.',
          'Los pantalones siempre van en plural, con are.',
        ],
      },
    ],
    traza: {
      codigo: `The mice are in the kitchen.
She is wearing a green dress.
We have two dogs and three fish.`,
      pasos: [
        { l: 1, m: [['quiénes', 'The mice'], ['verbo', 'are'], ['dónde', 'in the kitchen']], nota: 'mice ya es plural, por eso va con are.' },
        { l: 2, m: [['quién', 'She'], ['lleva puesto', 'is wearing'], ['qué', 'a green dress']], nota: 'El color va antes de la prenda.' },
        { l: 3, m: [['normal', 'two dogs'], ['no cambia', 'three fish']], nota: 'Un plural con s y otro que se queda igual.' },
        { l: null, m: [['clave', 's, cambia o igual']], nota: 'Tres caminos para el plural.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es correcta?',
      opciones: ['I see two mouses', 'I see two mice', 'I see two mices'],
      correcta: 1,
      porque: ['El ratón no hace el plural con s.', 'Eso es: cambia por dentro.', 'mice ya es plural: no se le añade otra s.'],
    },
    guiado: {
      enunciado: 'Completa: el tenedor está en la mesa, llevas una corbata, comes dos huevos y ves cuatro peces.',
      codigo: `The ___ is on the table.
I am wearing a ___.
I eat two ___.
I see four ___.`,
      huecos: [
        { ok: ['fork'], pista: 'La pareja del cuchillo, knife.' },
        { ok: ['tie', 'necktie'], pista: 'Tres letras: va con el traje.' },
        { ok: ['eggs'], pista: 'egg, en plural normal.' },
        { ok: ['fish', 'fishes'], pista: 'Este plural no cambia.' },
      ],
    },
  },

  'ing-manual-4': {
    corto: 'Artículos y comparar',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: a o an lo decide el oído',
        codigo: `a house, a hotel, a banana       # la h suena: a
an apple, an egg, an hour        # suena vocal: an
a university                     # empieza sonando "iu": a
The hour is over.                # La hora terminó.`,
        subtitulos: [
          'No mires la letra: escucha el sonido.',
          'En hour la h es muda, así que suena vocal.',
          'the es para algo concreto que ya conocemos.',
        ],
      },
      {
        titulo: 'Los pronombres, según su lugar',
        codigo: `She lives here.                 # Ella vive aquí.
I work with her.                # Trabajo con ella.
Our dog is old.                 # Nuestro perro es viejo.
This phone is mine.             # Este teléfono es mío.
Those keys are yours.           # Esas llaves son tuyas.`,
        subtitulos: [
          'Delante del verbo: she. Después de with o for: her.',
          'Delante de un nombre: my, your, our. Si va solo: mine, yours, ours.',
          'Cerca: this y these. Lejos: that y those.',
        ],
      },
      {
        titulo: 'Comparar',
        codigo: `My bag is older than your bag.            # Mi bolsa es más vieja que tu bolsa.
Lima is bigger than Cusco.                # Lima es más grande que Cusco.
The movie is more interesting than that.  # La película es más interesante que eso.
This is the best day of the year.         # Este es el mejor día del año.
This is the worst coffee.                 # Este es el peor café.`,
        subtitulos: [
          'Adjetivo corto: añade er. Adjetivo largo: more delante.',
          '"Que" al comparar es than.',
          'good es irregular: better es mejor y the best es el mejor.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I have red gloves.             # Bien. Mal: "I have gloves reds."
He is taller than me.          # Bien. Mal: "He is more tall than me."
It is a friend of mine.        # Bien. Mal: "It is a friend of my."`,
        subtitulos: [
          'El error más común: poner el adjetivo detrás y en plural.',
          'Los adjetivos cortos no llevan more.',
          'Sin un nombre detrás se usa mine.',
        ],
      },
    ],
    traza: {
      codigo: `These white shirts are ours.
Her brother is younger than him.
It is the most famous song.`,
      pasos: [
        { l: 1, m: [['cerca', 'These'], ['color', 'white'], ['cosa', 'shirts'], ['de quién', 'ours']], nota: 'white no lleva s. ours va solo, sin nombre detrás.' },
        { l: 2, m: [['de quién', 'Her'], ['comparar', 'younger than'], ['con quién', 'him']], nota: 'Adjetivo corto: er más than.' },
        { l: 3, m: [['el más', 'the most'], ['adjetivo', 'famous']], nota: 'Adjetivo largo: the most delante.' },
        { l: null, m: [['clave', 'corto er, largo more']], nota: 'Adjetivo siempre delante y nunca en plural.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices "Este carro es nuestro"?',
      opciones: ['This car is our', 'This car is us', 'This car is ours'],
      correcta: 2,
      porque: ['our necesita un nombre detrás.', 'us es "a nosotros", no "nuestro".', 'Eso es: sin nombre detrás, ours.'],
    },
    guiado: {
      enunciado: 'Completa: comes una naranja, vas con él, esa casa es más pequeña que la mía.',
      codigo: `I eat ___ orange.
I go with ___.
That house is ___ than ___.`,
      huecos: [
        { ok: ['an', 'one'], pista: 'orange empieza por sonido de vocal.' },
        { ok: ['him'], pista: 'Después de with no va he.' },
        { ok: ['smaller'], pista: 'small es corto: añade la terminación.' },
        { ok: ['mine'], pista: '"La mía", sin nombre detrás.' },
      ],
    },
  },

  'ing-manual-5': {
    corto: 'Negar y preguntar',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: sujeto + verbo + resto',
        codigo: `The cat sleeps.                  # El gato duerme.
The cats sleep.                  # Los gatos duermen.
We were at school.               # Estábamos en la escuela.
She was tired.                   # Ella estaba cansada.
He is reading.                   # Él está leyendo.`,
        subtitulos: [
          'En presente, con he, she o it el verbo lleva una s.',
          'El pasado de is es was. El de are es were.',
          'Lo que pasa ahora: is más el verbo con ing.',
        ],
      },
      {
        titulo: 'Negar: el auxiliar hace el trabajo',
        codigo: `She does not smoke.              # Ella no fuma.
They do not work here.           # Ellos no trabajan aquí.
I did not hear you.              # No te oí.
You should sleep.                # Deberías dormir.
You should not drive.            # No deberías manejar.`,
        subtitulos: [
          'Con he, she o it se niega con does not. Con los demás, do not.',
          'En pasado, did not para todos.',
          'Un consejo se da con should.',
          'Después del auxiliar, el verbo va en su forma base.',
        ],
      },
      {
        titulo: 'Preguntar: el auxiliar pasa delante',
        codigo: `Do you like tea?                 # ¿Te gusta el té?
Did she write to you?            # ¿Ella te escribió?
Where do they work?              # ¿Dónde trabajan?
Where is the station?            # ¿Dónde está la estación?
Can you speak French?            # ¿Sabes hablar francés?`,
        subtitulos: [
          'Auxiliar, sujeto y verbo base: ese es el orden.',
          'where, what o when se ponen al principio del todo.',
          'Con is y are no hace falta do: solo cambian de sitio.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `He does not play.          # Bien. Mal: "He does not plays."
Did you eat?               # Bien. Mal: "Did you ate?"
Do you live near?          # Bien. Mal: "You live near?"`,
        subtitulos: [
          'El error más común: marcar el tiempo dos veces.',
          'Si ya hay does, el verbo pierde la s. Si ya hay did, pierde el pasado.',
          'Y no olvides el auxiliar al preguntar.',
        ],
      },
    ],
    traza: {
      codigo: `My sister drives.
My sister does not drive.
Does your sister drive?`,
      pasos: [
        { l: 1, m: [['sujeto', 'My sister'], ['verbo', 'drives']], nota: 'Ella en presente: el verbo lleva s.' },
        { l: 2, m: [['auxiliar', 'does not'], ['verbo', 'drive']], nota: 'La s se fue a does. El verbo queda limpio.' },
        { l: 3, m: [['auxiliar', 'Does'], ['sujeto', 'your sister'], ['verbo', 'drive']], nota: 'Para preguntar, does va delante.' },
        { l: null, m: [['clave', 'auxiliar + base']], nota: 'La misma idea vale para did, can y should.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo preguntas "¿Él trabaja aquí?"',
      opciones: ['Does he work here?', 'Does he works here?', 'He works here?'],
      correcta: 0,
      porque: ['Eso es: does, sujeto y verbo base.', 'La s ya está en does.', 'Falta el auxiliar delante.'],
    },
    guiado: {
      enunciado: 'Completa: yo estaba enfermo, ella no cocina, no llamé y preguntas dónde estudian.',
      codigo: `I ___ sick.
She ___ not cook.
I ___ not call.
Where ___ they study?`,
      huecos: [
        { ok: ['was'], pista: 'El pasado de am.' },
        { ok: ['does'], pista: 'El auxiliar del presente con she.' },
        { ok: ['did'], pista: 'El auxiliar del pasado.' },
        { ok: ['do', 'did'], pista: 'El auxiliar del presente con they.' },
      ],
    },
  },

  'ing-manual-6': {
    corto: 'Salir del paso',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: pedir que te ayuden a entender',
        codigo: `Excuse me, can you repeat that?           # Disculpe, ¿puede repetir eso?
Please drive slowly.                      # Maneje despacio, por favor.
How do you spell your surname?            # ¿Cómo se deletrea su apellido?
I do not know.                            # No sé.
They do not understand Spanish.           # Ellos no entienden español.`,
        subtitulos: [
          'Excuse me sirve para llamar la atención de alguien.',
          'can you más el verbo es la forma más fácil de pedir algo.',
          'spell es deletrear. understand es entender.',
          'Para negar con I se usa do not.',
        ],
      },
      {
        titulo: 'Cómo estoy: siempre I am',
        codigo: `I am thirsty.                    # Tengo sed.
I am sleepy.                     # Tengo sueño.
Are you hungry?                  # ¿Tienes hambre?
She is always in a hurry.        # Ella siempre tiene prisa.
We are lost.                     # Estamos perdidos.`,
        subtitulos: [
          'En español tienes hambre. En inglés estás con hambre.',
          'La prisa es una frase hecha: in a hurry.',
          'Con we se dice we are; contigo mismo, I am.',
        ],
      },
      {
        titulo: 'Contar un problema',
        codigo: `He missed his flight.            # Él perdió su vuelo.
She forgot her umbrella.         # Ella olvidó su paraguas.
I lost my wallet.                # Perdí mi cartera.
What is your address?            # ¿Cuál es su dirección?
My name is Rosa.                 # Me llamo Rosa.`,
        subtitulos: [
          'missed es perder un tren o un vuelo que se va.',
          'lost es perder una cosa que ya no encuentras.',
          'forgot es el pasado de forget, olvidar.',
          'Para el nombre se pregunta con What is, igual que con la dirección.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I am cold.                   # Bien. Mal: "I have cold."
I missed the bus.            # Bien. Mal: "I lost the bus."
What is his name?            # Se entiende también con her. Mal: "How is called?"`,
        subtitulos: [
          'El error más común: traducir "tengo" por have.',
          'El autobús no se pierde como unas llaves: se usa missed.',
          'Y el nombre se pregunta con What, no con How.',
        ],
      },
    ],
    traza: {
      codigo: `Excuse me, I am tired.
Can you call a taxi?
I forgot my phone.`,
      pasos: [
        { l: 1, m: [['atención', 'Excuse me'], ['estado', 'I am tired']], nota: 'Primero llamas la atención, después dices cómo estás.' },
        { l: 2, m: [['petición', 'Can you'], ['verbo', 'call'], ['qué', 'a taxi']], nota: 'can you y el verbo sin cambios.' },
        { l: 3, m: [['quién', 'I'], ['pasado', 'forgot'], ['qué', 'my phone']], nota: 'Explicas el problema en pasado.' },
        { l: null, m: [['clave', 'aviso + petición + motivo']], nota: 'Con tres frases cortas te ayudan.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices "Tengo sed"?',
      opciones: ['I have thirst', 'I am thirsty', 'I have thirsty'],
      correcta: 1,
      porque: ['En inglés la sed no se "tiene".', 'Eso es: I am y el adjetivo.', 'thirsty es un adjetivo: necesita am.'],
    },
    guiado: {
      enunciado: 'Completa: llamas la atención, dices que tienes sueño, que él perdió el autobús y que no recuerdas.',
      codigo: `___ me, sir.
I ___ sleepy.
He ___ the bus.
I ___ not remember.`,
      huecos: [
        { ok: ['Excuse', 'Pardon'], pista: 'La palabra para pedir atención con educación.' },
        { ok: ['am'], pista: 'El sueño no se tiene: se está.' },
        { ok: ['missed'], pista: 'Perder algo que se va: miss, en pasado.' },
        { ok: ['do', 'can', 'could', 'did'], pista: 'El auxiliar del presente con I.' },
      ],
    },
  },

  'ing-manual-7': {
    corto: 'De viaje',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: boletos y direcciones',
        codigo: `How much is this map?                 # ¿Cuánto cuesta este mapa?
Is this table taken?                  # ¿Está ocupada esta mesa?
How do I get to the museum?           # ¿Cómo llego al museo?
Turn left at the corner.              # Dé vuelta a la izquierda en la esquina.
The bank is on the right.             # El banco está a la derecha.`,
        subtitulos: [
          'El precio se pregunta con How much is.',
          'taken significa ocupado, hablando de un asiento o una mesa.',
          'get to es llegar a un lugar.',
          'left es izquierda y right es derecha.',
        ],
      },
      {
        titulo: 'Aduana y problemas',
        codigo: `I have nothing in my bag.             # No tengo nada en mi bolsa.
I want to declare this camera.        # Quiero declarar esta cámara.
The bus has broken down.              # El autobús se descompuso.
We take off from this airport.        # Despegamos desde este aeropuerto.`,
        subtitulos: [
          'nothing ya es negativo: no necesita otro "no".',
          'declare es declarar en la aduana.',
          'broken down se dice de un vehículo que dejó de funcionar.',
        ],
      },
      {
        titulo: 'Letreros y hotel',
        codigo: `EXIT          # salida
DANGER        # peligro
DETOUR        # desvío
We made a reservation online.             # Hicimos una reservación en línea.
I would like a table for two people.      # Quisiera una mesa para dos personas.
We need a room for three nights.          # Necesitamos un cuarto para tres noches.`,
        subtitulos: [
          'EXIT es salida, no éxito. Éxito es success.',
          'reservation es la reservación.',
          'I would like es la forma amable de decir "quiero".',
          'for dice cuántas noches te quedas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `How do I get there?              # Bien. Mal: "How I arrive there?"
I have nothing to say.           # Bien. Mal: "I don't have nothing to say."
My luggage is heavy.             # Bien. Mal: "My luggages are heavy."`,
        subtitulos: [
          'El error más común: olvidar do en la pregunta.',
          'Una sola negación por frase.',
          'El equipaje no lleva plural en inglés.',
        ],
      },
    ],
    traza: {
      codigo: `How do I get to the station?
Go straight ahead and turn left.
I would like a room for one night.`,
      pasos: [
        { l: 1, m: [['cómo', 'How'], ['auxiliar', 'do I'], ['llegar a', 'get to'], ['lugar', 'the station']], nota: 'Cambia el lugar y ya tienes otra pregunta.' },
        { l: 2, m: [['recto', 'straight ahead'], ['giro', 'turn left']], nota: 'Las direcciones se dan como órdenes, sin sujeto.' },
        { l: 3, m: [['amable', 'I would like'], ['qué', 'a room'], ['cuánto', 'for one night']], nota: 'La frase para llegar a cualquier hotel.' },
        { l: null, m: [['clave', 'get to = llegar a']], nota: 'Preguntas, llegas y te alojas.' },
      ],
    },
    quiz: {
      pregunta: 'Ves un letrero que dice EXIT. ¿Qué es?',
      opciones: ['La salida', 'Una felicitación por tu éxito', 'La entrada'],
      correcta: 0,
      porque: ['Eso es: por ahí se sale.', 'Éxito se dice success.', 'La entrada es ENTRANCE.'],
    },
    guiado: {
      enunciado: 'Completa: precio del taxi, cómo llegar al hotel, girar a la izquierda y no tener nada que pagar.',
      codigo: `How ___ is the taxi?
How do I ___ to the hotel?
Turn ___ here.
I have ___ to pay.`,
      huecos: [
        { ok: ['much'], pista: 'Para precios, no many.' },
        { ok: ['get', 'go'], pista: 'Tres letras: llegar.' },
        { ok: ['left'], pista: 'Lo contrario de right.' },
        { ok: ['nothing'], pista: '"Nada", en una sola palabra.' },
      ],
    },
  },

  'ing-manual-8': {
    corto: 'Comer, comprar, curarse',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: en el restaurante',
        codigo: `We have a table near the door.          # Tenemos una mesa cerca de la puerta.
Did you order the soup?                 # ¿Pediste la sopa?
I left a tip for the waiter.            # Dejé propina para el mesero.
Can you bring the check?                # ¿Puede traer la cuenta?`,
        subtitulos: [
          'table es mesa. order es pedir comida.',
          'tip es propina.',
          'check es la cuenta en Estados Unidos. En Reino Unido, bill.',
        ],
      },
      {
        titulo: 'De paseo y de compras',
        codigo: `The museum is open today.               # El museo está abierto hoy.
Try on the blue shirt.                  # Pruébate la camisa azul.
The dress is too long.                  # El vestido es demasiado largo.
These pants are short.                  # Estos pantalones son cortos.
I always pay by card.                   # Siempre pago con tarjeta.`,
        subtitulos: [
          'open es abierto y closed es cerrado.',
          'try on es probarse ropa. La prenda puede ir en medio.',
          'too delante del adjetivo significa demasiado.',
          'Con tarjeta se dice by card.',
        ],
      },
      {
        titulo: 'Explicar qué te duele',
        codigo: `My knee hurts.                          # Me duele la rodilla.
My feet hurt.                           # Me duelen los pies.
I have a fever.                         # Tengo fiebre.
She is a good doctor.                   # Ella es una buena doctora.
We need an ambulance.                   # Necesitamos una ambulancia.`,
        subtitulos: [
          'Una parte del cuerpo: hurts, con s. Varias: hurt.',
          'La fiebre y el resfriado sí se tienen: I have.',
          'need es necesitar, y va directo con la cosa.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `My head hurts.                # Bien. Mal: "Me hurts the head."
It is too small.              # Bien. Mal: "It is too much small."
Can I pay in cash?            # Bien. Mal: "I can pay in cash?"`,
        subtitulos: [
          'El error más común: traducir "me duele" palabra por palabra.',
          'Con un adjetivo basta too: el much sobra.',
          'En la pregunta, can va delante.',
        ],
      },
    ],
    traza: {
      codigo: `May I see the menu, please?
This jacket is too big.
My arm hurts a lot.`,
      pasos: [
        { l: 1, m: [['permiso', 'May I'], ['verbo', 'see'], ['cortesía', 'please']], nota: 'May I pide permiso con mucha educación.' },
        { l: 2, m: [['prenda', 'This jacket'], ['demasiado', 'too'], ['adjetivo', 'big']], nota: 'too va justo delante del adjetivo.' },
        { l: 3, m: [['parte', 'My arm'], ['duele', 'hurts'], ['cuánto', 'a lot']], nota: 'La parte del cuerpo es el sujeto.' },
        { l: null, m: [['clave', 'my + parte + hurts']], nota: 'Comer, comprar y pedir ayuda, resuelto.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices "Me duele el brazo"?',
      opciones: ['I hurt the arm', 'My arm hurts', 'My arm hurt me'],
      correcta: 1,
      porque: ['Eso dice que tú le haces daño al brazo.', 'Eso es: la parte del cuerpo hace de sujeto.', 'Sobra me, y falta la s de hurts.'],
    },
    guiado: {
      enunciado: 'Completa: pides pescado, el banco está abierto, el sombrero es demasiado grande y te duele el ojo.',
      codigo: `I want to ___ the fish.
The bank is ___ now.
This hat is ___ big.
My eye ___.`,
      huecos: [
        { ok: ['order', 'have', 'try', 'eat'], pista: 'El verbo de pedir en un restaurante.' },
        { ok: ['open'], pista: 'Lo contrario de closed.' },
        { ok: ['too'], pista: '"Demasiado", con dos oes.' },
        { ok: ['hurts', 'aches'], pista: 'Es un solo ojo: el verbo lleva s.' },
      ],
    },
  },

  'ing-manual-9': {
    corto: 'Verbos en acción',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: tres formas de cada verbo',
        codigo: `go, went, gone                      # ir, fue, ido
I go to work by bus.                # Voy al trabajo en autobús.
Yesterday I went by train.          # Ayer fui en tren.
She has gone home.                  # Ella se ha ido a casa.`,
        subtitulos: [
          'Cada verbo tiene forma base, pasado y participio.',
          'El pasado va solo, sin ayuda.',
          'El participio siempre va con have o has.',
        ],
      },
      {
        titulo: 'Regulares y familias de irregulares',
        codigo: `arrive, arrived, arrived       # llegar
buy, bought, bought            # comprar
bring, brought, brought        # traer
drink, drank, drunk            # beber
see, saw, seen                 # ver`,
        subtitulos: [
          'Los regulares añaden ed, o solo d si ya acaban en e.',
          'bought y brought se parecen: la r es la de bring.',
          'En drink cambia la vocal: i, a, u.',
        ],
      },
      {
        titulo: 'Los que acaban en n',
        codigo: `write, wrote, written          # escribir
eat, ate, eaten                # comer
forget, forgot, forgotten      # olvidar
break, broke, broken           # romper
He has broken his leg.         # Él se ha roto la pierna.`,
        subtitulos: [
          'En esta familia el participio acaba en n.',
          'El pasado no lleva la n: wrote, ate, broke.',
          'Con has va siempre la tercera forma.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Did you see it?            # Bien. Mal: "Did you saw it?"
I have eaten.              # Bien. Mal: "I have ate."
She bought a car.          # Bien. Mal: "She buyed a car."`,
        subtitulos: [
          'El error más común: poner el pasado después de did.',
          'Con have va el participio, no el pasado.',
          'Y a los irregulares no se les añade ed.',
        ],
      },
    ],
    traza: {
      codigo: `I wrote a postcard.
I have written ten postcards.
Did you write one?`,
      pasos: [
        { l: 1, m: [['quién', 'I'], ['pasado', 'wrote'], ['qué', 'a postcard']], nota: 'Sin auxiliar: segunda forma.' },
        { l: 2, m: [['auxiliar', 'have'], ['participio', 'written']], nota: 'Con have: tercera forma.' },
        { l: 3, m: [['auxiliar', 'Did'], ['base', 'write']], nota: 'Con did: primera forma.' },
        { l: null, m: [['clave', 'solo, have o did']], nota: 'Mira qué hay delante y sabrás qué forma toca.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es correcta?',
      opciones: ['She has wrote a book', 'She has written a book', 'She written a book'],
      correcta: 1,
      porque: ['wrote es el pasado: no va con has.', 'Eso es: has y el participio.', 'El participio no puede ir solo: falta has.'],
    },
    guiado: {
      enunciado: 'Completa con el verbo ver, comprar, beber y romper en la forma que toca.',
      codigo: `I ___ a movie yesterday.
They ___ a house last year.
He has ___ all the milk.
Did you ___ the window?`,
      huecos: [
        { ok: ['saw'], pista: 'see, en pasado.' },
        { ok: ['bought'], pista: 'buy, en pasado: se parece a brought.' },
        { ok: ['drunk'], pista: 'Tercera forma: i, a, u.' },
        { ok: ['break'], pista: 'Después de did va la forma base.' },
      ],
    },
  },
};
