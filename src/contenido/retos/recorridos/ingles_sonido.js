// El recorrido "Mira → Entiende → Practica guiado" de los retos de pronunciación, ortografía y dictado
// (ing-sonido-1 a 9). Se enseña la regla y el truco de oído con palabras y frases DISTINTAS de las del reto.
// En "codigo", lo que va antes de "#" se lee en voz alta; lo de después es la explicación en español.

module.exports = {
  'ing-sonido-1': {
    corto: 'Los sonidos de -ed',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una terminación, tres sonidos',
        codigo: `looked     # suena "lukt": t
called     # suena "cold": d
started    # suena "star-tid": id`,
        subtitulos: [
          '-ed marca el pasado de los verbos regulares, y casi nunca se lee "ed".',
          'Tiene tres sonidos: t, d o id.',
          'Lo decide el último SONIDO del verbo sin -ed, no la última letra.',
          'Solo con id aparece una sílaba nueva.',
        ],
      },
      {
        titulo: 'Truco: la mano en la garganta',
        codigo: `helped     # help acaba en p: t
missed     # miss acaba en s: t
laughed    # gh suena f: t
pushed     # sh: t
fixed      # x suena ks: t`,
        subtitulos: [
          'Pon dos dedos en la garganta y di el último sonido del verbo: sss, fff, sh.',
          'Si la garganta no vibra, es un sonido sordo y -ed suena t.',
          'Sordos: p, k, s, f, sh, ch (y la x, que suena ks).',
        ],
      },
      {
        titulo: 'Si vibra, d. Tras t o d, id',
        codigo: `opened     # n vibra: d
loved      # v vibra: d
tried      # acaba en vocal: d
waited     # wait acaba en t: id
added      # add acaba en d: id`,
        subtitulos: [
          'Si la garganta vibra (l, m, n, v, vocales...), -ed suena d.',
          'Si el verbo ya acaba en sonido t o d, -ed suena id: si no, no se podría pronunciar.',
          'Orden para decidir: primero mira si es t o d; después, si vibra o no.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `asked      # "askt", una sílaba. Mal: "as-ked"
planned    # "pland". Mal: "pla-ned"
merged     # "merdch" y una d suave. Mal: "mer-ged"
tested     # "tes-tid": aquí sí, porque acaba en t`,
        subtitulos: [
          'El error más común: leer la e como en español.',
          'Fuera de t y d, la e es muda: no añadas sílabas.',
          'Ojo: love se escribe con e al final, pero su último sonido es v.',
        ],
      },
    ],
    traza: {
      titulo: 'Decide el sonido, paso a paso',
      codigo: `helped
opened
tested
laughed`,
      pasos: [
        { l: 1, m: [['último sonido', 'p (no vibra)'], ['-ed suena', 't']], nota: 'help acaba en un golpe de aire sin voz: helpt.' },
        { l: 2, m: [['último sonido', 'n (vibra)'], ['-ed suena', 'd']], nota: 'La n hace vibrar la garganta: opend.' },
        { l: 3, m: [['último sonido', 't'], ['-ed suena', 'id']], nota: 'Dos t seguidas no se pueden decir: aparece la sílaba id.' },
        { l: 4, m: [['letras', 'gh'], ['sonido real', 'f (no vibra)'], ['-ed suena', 't']], nota: 'Manda el sonido: gh aquí suena f. Se dice "laft".' },
      ],
    },
    quiz: {
      pregunta: '¿En cuál la terminación -ed añade una sílaba?',
      opciones: ['missed', 'loved', 'ended'],
      correcta: 2,
      porque: [
        'miss acaba en s, que no vibra: suena t, sin sílaba nueva.',
        'love acaba en sonido v, que vibra: suena d, sin sílaba nueva.',
        'Eso es: end acaba en d, así que se dice "en-did".',
      ],
    },
    guiado: {
      enunciado: 'Escribe **t**, **d** o **id** según suene la terminación de cada verbo.',
      codigo: `kissed  → ___
turned  → ___
painted → ___
cooked  → ___
enjoyed → ___
visited → ___`,
      huecos: [
        { ok: ['t'], pista: 'kiss acaba en s: ¿vibra la garganta?' },
        { ok: ['d'], pista: 'turn acaba en n, que vibra.' },
        { ok: ['id'], pista: 'paint ya acaba en t.' },
        { ok: ['t'], pista: 'cook acaba en k: golpe de aire sin voz.' },
        { ok: ['d'], pista: 'enjoy acaba en vocal, y las vocales vibran.' },
        { ok: ['id'], pista: 'visit acaba en t.' },
      ],
    },
  },

  'ing-sonido-2': {
    corto: 'Ortografía',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la i antes de la e',
        codigo: `piece      # i antes de e
field      # i antes de e
ceiling    # después de c: e antes de i
deceive    # después de c: e antes de i`,
        subtitulos: [
          'El inglés no se escribe como suena, pero tiene trucos que ayudan.',
          'Cuando suena como una i larga: primero i, luego e.',
          'La excepción es detrás de c: ahí va e y luego i.',
        ],
      },
      {
        titulo: 'Cuándo se doblan las letras',
        codigo: `beginning    # begin: la fuerza al final, doble n
preferred    # prefer: la fuerza al final, doble r
visiting     # visit: la fuerza al principio, no se dobla
address      # doble d y doble s
committee    # doble m, doble t y doble e`,
        subtitulos: [
          'Si el verbo acaba en consonante-vocal-consonante y la fuerza cae al final, la última letra se dobla.',
          'Si la fuerza cae antes, no se dobla.',
          'Entre vocales, ss suena s (message); una sola s suele sonar z (reason).',
          'Algunas llevan dos parejas de dobles: míralas bien y apúntalas.',
        ],
      },
      {
        titulo: 'Arma la palabra por piezas',
        codigo: `today          # to + day, sin doblar nada
useful         # use + ful, con una sola l
almost         # all pierde una l al pegarse delante
infinitely     # infinite + ly: la raíz no cambia
white, while   # empiezan por wh y la h no se oye
similarity     # aquí sí se oye la vocal de similar`,
        subtitulos: [
          'Muchas palabras son piezas pegadas: escribe cada pieza entera.',
          'Como final de palabra, full se queda en -ful.',
          'Palabras como when, why o white llevan una h que casi no se oye.',
          'Si una vocal casi no se oye, busca una palabra de la familia donde sí suene.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `business     # Mal: "bussines"
tonight      # Mal: "tonnight"
different    # Mal: "diferent"
writing      # Mal: "writting" (write solo pierde la e)`,
        subtitulos: [
          'El error más común: escribirlo como suena.',
          'O poner dobles donde no tocan, o quitarlas donde sí.',
          'Lee cada palabra letra a letra antes de enviar.',
        ],
      },
    ],
    traza: {
      titulo: 'Revisa la palabra, paso a paso',
      codigo: `sitting
opening
receipt
successful`,
      pasos: [
        { l: 1, m: [['base', 'sit'], ['final', 'consonante-vocal-consonante'], ['resultado', 'dobla la t']], nota: 'Una sola sílaba, así que la fuerza está al final: se dobla.' },
        { l: 2, m: [['base', 'open'], ['fuerza', 'al principio'], ['resultado', 'no se dobla']], nota: 'O-pen carga en la primera sílaba: solo se añade -ing.' },
        { l: 3, m: [['letra anterior', 'c'], ['orden', 'e + i']], nota: 'Después de c va ei. La p no suena.' },
        { l: 4, m: [['piezas', 'success + ful'], ['dobles', 'cc y ss'], ['final', 'una sola l']], nota: 'Palabra larga: pártela y revisa cada trozo.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál está bien escrita ("principiante")?',
      opciones: ['beginer', 'beginner', 'begginner'],
      correcta: 1,
      porque: [
        'Falta una n: begin carga al final, así que se dobla.',
        'Eso es: begin + n + er.',
        'La g no se dobla: solo la última consonante.',
      ],
    },
    guiado: {
      enunciado: 'Completa las letras que faltan en cada palabra.',
      codigo: `p___ce      (trozo)
c___ling    (techo)
swi___ing   (nadando, de swim)
care___     (cuidadoso)
___ere      (dónde)
admi___ed   (admitido, de admit)`,
      huecos: [
        { ok: ['ie'], pista: 'Suena i larga y no hay c delante: ¿qué va primero?' },
        { ok: ['ei'], pista: 'Va detrás de c: el orden se invierte.' },
        { ok: ['mm'], pista: 'swim es consonante-vocal-consonante.' },
        { ok: ['ful'], pista: 'La terminación "lleno de", con una sola l.' },
        { ok: ['wh'], pista: 'Las preguntas empiezan por w y una letra muda.' },
        { ok: ['tt'], pista: 'ad-MIT carga al final.' },
      ],
    },
  },

  'ing-sonido-3': {
    corto: 'Rimas y sonidos',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: fíate del oído',
        codigo: `blue, shoe, new    # riman las tres: acaban en "u"
meat, meet         # suenan igual
home, come         # se parecen y no riman`,
        subtitulos: [
          'Rimar es sonar igual desde la vocal fuerte hasta el final.',
          'Letras distintas pueden rimar, y letras iguales pueden no rimar.',
          'Pulsa "Oír en inglés" y di solo el final de cada palabra: ¿suena igual?',
        ],
      },
      {
        titulo: 'La familia -ough',
        codigo: `dough      # "dou": rima con so
rough      # "raf": rima con stuff
thought    # "zot": rima con bought
drought    # "draut": rima con out`,
        subtitulos: [
          'Las mismas cuatro letras, o u g h, suenan de varias formas.',
          'No se adivina: cada una se aprende junto a una palabra fácil que rime con ella.',
          'A veces gh es muda y a veces suena f.',
        ],
      },
      {
        titulo: 'Otras letras traicioneras',
        codigo: `pear, wear      # suenan como air
dear, near      # suenan "ia"
bread, head     # "e", como said
bead, speak     # "i" larga
town, brown     # "au"
snow, grow      # "ou"
map, hand       # a abierta y corta
car, farm       # a larga
book, look      # u corta
pool, school    # u larga`,
        subtitulos: [
          'ear, ead y ow tienen dos sonidos cada una: apréndelas por parejas.',
          'La a de map no es la de car. La oo de book no es la de pool.',
          'La u corta se corta en seco; la larga se estira.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `love, above      # riman. Mal: rimarlo con stove
height, light    # riman. Mal: rimarlo con weight
tear             # lágrima "tia" o romper "ter"
month, won       # la o suena como una a corta`,
        subtitulos: [
          'El error más común: decidir mirando las letras.',
          'Hay palabras escritas igual que se dicen distinto según el significado.',
          'Si dudas, escucha el audio en un diccionario.',
        ],
      },
    ],
    traza: {
      titulo: '¿Riman? Compara los finales',
      codigo: `dough, so
height, light
love, stove
foot, boot`,
      pasos: [
        { l: 1, m: [['final 1', 'ou'], ['final 2', 'ou'], ['¿riman?', 'sí']], nota: 'Se escriben muy distinto y suenan igual.' },
        { l: 2, m: [['final 1', 'ait'], ['final 2', 'ait'], ['¿riman?', 'sí']], nota: 'La gh es muda en las dos.' },
        { l: 3, m: [['final 1', 'av'], ['final 2', 'ouv'], ['¿riman?', 'no']], nota: 'Acaban en las mismas letras, pero la o suena distinta.' },
        { l: 4, m: [['final 1', 'u corta'], ['final 2', 'u larga'], ['¿riman?', 'no']], nota: 'oo tiene dos sonidos: el corto y el largo.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál rima con "pool"?',
      opciones: ['foot', 'rule', 'blood'],
      correcta: 1,
      porque: [
        'foot tiene una u corta y acaba en t.',
        'Eso es: pool y rule acaban en u larga + l, aunque se escriban distinto.',
        'blood suena con una a corta: "blad".',
      ],
    },
    guiado: {
      enunciado: 'Escribe solo la palabra que se pide.',
      codigo: `Rima con dough:  toe / stuff / town      → ___
Rima con rough:  dough / stuff / thought → ___
Rima con wear:   dear / chair / near     → ___
Suena distinto:  map / hand / farm       → ___
Suena distinto:  book / look / school    → ___
Rima con town:   snow / brown / grow     → ___`,
      huecos: [
        { ok: ['toe'], pista: 'dough acaba en "ou".' },
        { ok: ['stuff'], pista: 'En rough la gh suena f.' },
        { ok: ['chair'], pista: 'wear suena como air.' },
        { ok: ['farm'], pista: 'Una tiene la a larga.' },
        { ok: ['school'], pista: 'Una tiene la u larga.' },
        { ok: ['brown'], pista: 'town suena "au".' },
      ],
    },
  },

  'ing-sonido-4': {
    corto: 'La sílaba fuerte',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una sílaba manda',
        codigo: `tiger        # TI-ger: la 1
hotel        # ho-TEL: la 2
volunteer    # vo-lun-TEER: la 3`,
        subtitulos: [
          'En cada palabra larga hay una sílaba más fuerte: más larga, más alta y más clara.',
          'Las demás se apagan hasta una vocal débil.',
          'Cuenta las sílabas por golpes de voz, no por letras.',
          'Truco: tararéala (da-DA, DA-da-da) y escucha cuál sale más larga.',
        ],
      },
      {
        titulo: 'Pistas por la forma',
        codigo: `table, happy    # dos sílabas, cosa o cualidad: la 1
begin, forget   # dos sílabas, verbo: la 2
trainee         # termina en ee: ahí va la fuerza
Japanese        # termina en ese: ahí va la fuerza
information     # justo antes de tion
geography       # graphy y logy: la tercera por el final`,
        subtitulos: [
          'Sustantivos y adjetivos de dos sílabas suelen cargar la primera; los verbos, la segunda.',
          'Con -ee, -eer y -ese, la fuerza cae en esa misma terminación.',
          'Con -tion y -ic, cae en la sílaba de justo antes.',
          'Con -graphy y -logy, cuenta tres desde el final.',
        ],
      },
      {
        titulo: 'Sustantivo o verbo',
        codigo: `a present      # PRE-sent: un regalo
to present     # pre-SENT: presentar
an increase    # IN-crease: una subida
to increase    # in-CREASE: subir`,
        subtitulos: [
          'Algunas palabras cambian el acento según sean cosa o acción.',
          'La cosa carga al principio; la acción, al final.',
          'Mira si delante hay a o an (cosa) o hay to (verbo).',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `vegetable      # VEG-ta-ble. Mal: ve-ge-TA-ble
hospital       # HOS-pi-tal. Mal: hos-pi-TAL
interesting    # IN-tres-ting. Mal: in-te-res-TING
hotel          # ho-TEL. Mal: HO-tel`,
        subtitulos: [
          'El error más común: poner el acento donde va en español.',
          'Algunas palabras se comen una vocal y pierden una sílaba al hablar.',
          'En el diccionario, la marca ˈ va justo antes de la sílaba fuerte.',
        ],
      },
    ],
    traza: {
      titulo: 'Busca la sílaba fuerte',
      codigo: `doctor
tomato
desert
dessert`,
      pasos: [
        { l: 1, m: [['sílabas', 'doc-tor'], ['fuerte', '1']], nota: 'Sustantivo de dos sílabas: DOC-tor.' },
        { l: 2, m: [['sílabas', 'to-ma-to'], ['fuerte', '2']], nota: 'to-MA-to: las otras dos suenan flojas.' },
        { l: 3, m: [['sílabas', 'des-ert'], ['fuerte', '1'], ['significa', 'desierto']], nota: 'DE-sert, con la fuerza al principio.' },
        { l: 4, m: [['sílabas', 'des-sert'], ['fuerte', '2'], ['significa', 'postre']], nota: 'de-SSERT: mover el acento cambia la palabra.' },
      ],
    },
    quiz: {
      pregunta: '¿En qué sílaba va el acento de "kangaroo" (kan-ga-roo)?',
      opciones: ['1', '2', '3'],
      correcta: 2,
      porque: [
        'KAN-ga-roo no: la fuerza está al final.',
        'La sílaba del medio es débil: casi ni se oye.',
        'Eso es: kan-ga-ROO.',
      ],
    },
    guiado: {
      enunciado: 'Escribe el número de la sílaba fuerte.',
      codigo: `window (win-dow)             → ___
guitar (gui-tar)             → ___
pioneer (pi-o-neer)          → ___
education (ed-u-ca-tion)     → ___
to export (ex-port)          → ___
chocolate (choc-o-late)      → ___`,
      huecos: [
        { ok: ['1'], pista: 'Sustantivo de dos sílabas.' },
        { ok: ['2'], pista: 'Es parecido al español "guitarra": la fuerza va en "tar".' },
        { ok: ['3'], pista: 'La terminación -eer se lleva la fuerza.' },
        { ok: ['3'], pista: 'La sílaba de justo antes de -tion.' },
        { ok: ['2'], pista: 'Es un verbo de dos sílabas.' },
        { ok: ['1'], pista: 'Como vegetable: fuerza al principio y una vocal casi muda.' },
      ],
    },
  },

  'ing-sonido-5': {
    corto: 'Homófonos',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: mismo sonido, distinta letra',
        codigo: `meat, meet      # carne / conocer a alguien
right, write    # correcto / escribir
one, won        # uno / ganó`,
        subtitulos: [
          'Los homófonos suenan igual: el oído no puede distinguirlos.',
          'Decide el sentido de la frase.',
          'Pregúntate qué hace esa palabra ahí: ¿es una cosa, una acción, "de alguien"?',
        ],
      },
      {
        titulo: 'Con apóstrofo o sin él',
        codigo: `Who's at the door?            # who's = who is
Whose bag is this?            # whose = de quién
He's tall and his dog is small.   # he's = he is, his = su`,
        subtitulos: [
          'El apóstrofo marca que falta una letra: son dos palabras pegadas.',
          'Truco: cambia la palabra por las dos completas y lee la frase.',
          'Si tiene sentido, lleva apóstrofo. Si no, es la que indica "de quién".',
        ],
      },
      {
        titulo: 'Parejas con su truco',
        codigo: `I know the answer is no.          # know = saber, no = no
We ate eight cakes.               # ate = comimos, eight = ocho
Wear a coat. Where is it?         # wear = ponerse, where = dónde
We waited an hour at our house.   # hour = hora, our = nuestro
A piece of pie, then some peace.  # piece = trozo, peace = paz`,
        subtitulos: [
          'know tiene una k muda, como knife.',
          'Trucos: en piece está pie, y meat lleva dentro eat (comer).',
          'where, when y what son preguntas: empiezan por wh.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I want to write a letter.        # Mal: "to right a letter"
Eating isn't allowed.            # allowed = permitido, no aloud (en voz alta)
Whose phone rang?                # Mal: "Who's phone"
I know his name.                 # Mal: "I now his name"`,
        subtitulos: [
          'El error más común: escribir la primera que viene a la cabeza.',
          'El corrector no avisa, porque las dos palabras existen.',
          'Relee y comprueba el sentido de cada una.',
        ],
      },
    ],
    traza: {
      codigo: `Whose laptop is this?
Who's using it?
We won one game.`,
      pasos: [
        { l: 1, m: [['palabra', 'Whose'], ['función', 'de quién']], nota: 'Pregunta por el dueño del portátil. "Who is laptop" no tendría sentido.' },
        { l: 2, m: [['palabra', "Who's"], ['son', 'Who is']], nota: '"Who is using it?" tiene sentido: lleva apóstrofo.' },
        { l: 3, m: [['won', 'ganamos (verbo)'], ['one', 'uno (número)']], nota: 'Suenan igual; la posición dice cuál es el verbo y cuál el número.' },
      ],
    },
    quiz: {
      pregunta: '"¿Quién viene a cenar?": ___ coming to dinner?',
      opciones: ['Whose', "Who's", 'Whos'],
      correcta: 1,
      porque: [
        'Whose significa "de quién".',
        'Eso es: Who is coming.',
        'Sin apóstrofo no existe esa palabra.',
      ],
    },
    guiado: {
      enunciado: 'Elige la opción correcta.',
      codigo: `I ___ the answer.            (know / no)
___ jacket is that?          (Whose / Who's)
___ ready to go?             (Whose / Who's)
Can I have a ___ of cake?    (peace / piece)
What will you ___ tonight?   (wear / where)
Please ___ your name here.   (right / write)`,
      huecos: [
        { ok: ['know'], pista: 'Hace falta el verbo "saber".' },
        { ok: ['whose'], pista: 'Prueba con "Who is jacket": ¿tiene sentido?' },
        { ok: ["who's", 'who is'], pista: 'Prueba con "Who is ready": tiene sentido.' },
        { ok: ['piece'], pista: '"Trozo": lleva pie dentro.' },
        { ok: ['wear'], pista: 'Es la acción de ponerse ropa, no un lugar.' },
        { ok: ['write'], pista: 'Es la acción de escribir.' },
      ],
    },
  },

  'ing-sonido-6': {
    corto: 'Reducciones',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: palabras que se pegan',
        codigo: `coulda     # could have
sorta      # sort of
tryna      # trying to`,
        subtitulos: [
          'Al hablar rápido, las palabras pequeñas se pegan a la anterior.',
          'Así se escriben en chats y canciones, no en el trabajo formal.',
          'Importa entenderlas: para eso hay que saber deshacerlas.',
        ],
      },
      {
        titulo: 'La -a final: of, to o have',
        codigo: `a lotta work           # a lot of work
a cuppa tea            # a cup of tea
I hafta go             # I have to go
He hasta leave         # he has to leave
You woulda loved it    # you would have loved it
She musta left         # she must have left`,
        subtitulos: [
          'La a floja del final esconde una palabra pequeña.',
          'Después de una cosa o una cantidad suele ser of.',
          'Después de un verbo que pide otro verbo, suele ser to.',
          'Después de could, would o must, es have.',
        ],
      },
      {
        titulo: 'Letras que desaparecen',
        codigo: `Tell 'em.             # tell them
'Cause I said so.     # because
Whatcha doing?        # what are you doing
Gotcha.               # got you
C'mere.               # come here
I don't care.         # suena "ai dun ker"`,
        subtitulos: [
          'A veces se pierde el principio: em por them, cause por because.',
          'En c\'mere, la c\' es come.',
          'La t de don\'t casi no se oye: piensa en "do not" + el verbo.',
          'Cuando el verbo va seguido de me, su última consonante se contagia y suena doble m.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I could have told you.     # Mal: "could of"
I'm trying to help.        # En un correo, nunca "tryna"
That's a lot of money.     # En un correo, nunca "lotta"`,
        subtitulos: [
          'El error más común: escribir of donde va have, porque suenan igual.',
          'could of no existe: es could have.',
          'En textos de trabajo escribe siempre la forma completa.',
        ],
      },
    ],
    traza: {
      titulo: 'Deshaz la frase hablada',
      codigo: `We coulda taken a taxi.
It's sorta weird.
You hafta see this.`,
      pasos: [
        { l: 1, m: [['se oye', 'coulda'], ['completo', 'could have']], nota: 'Va detrás de could y delante de un participio (taken): la a es have.' },
        { l: 2, m: [['se oye', 'sorta'], ['completo', 'sort of']], nota: 'sort es "tipo": un tipo de. La a es of.' },
        { l: 3, m: [['se oye', 'hafta'], ['completo', 'have to']], nota: 'Detrás viene un verbo (see): la a es to.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es la forma completa de "woulda"?',
      opciones: ['would of', 'would have', 'would to'],
      correcta: 1,
      porque: [
        'Suena así, pero no existe: es un error muy típico.',
        'Eso es: después de would, la a es have.',
        'would nunca va seguido de to.',
      ],
    },
    guiado: {
      enunciado: 'Escribe la palabra que se escondió al hablar.',
      codigo: `musta     =  must ___
a lotta   =  a lot ___
hasta     =  has ___
tryna     =  trying ___
Whatcha doing?  =  What ___ you doing?
'em       =  ___`,
      huecos: [
        { ok: ['have'], pista: 'Detrás de must (o could, would), la a es otro verbo.' },
        { ok: ['of'], pista: 'Detrás de una cantidad.' },
        { ok: ['to'], pista: 'has + la palabra que pide el verbo siguiente.' },
        { ok: ['to'], pista: 'Se intenta "hacer" algo: la misma palabra pequeña de antes.' },
        { ok: ['are'], pista: 'En una pregunta con doing hace falta el verbo to be.' },
        { ok: ['them'], pista: 'La palabra para "a ellos"; se le cayó el principio.' },
      ],
    },
  },

  'ing-sonido-7': {
    corto: 'Dictado corto',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: dos escuchas',
        codigo: `My dog is very old.
They have a big garden.
We eat lunch at noon.`,
        subtitulos: [
          'Primera escucha sin escribir: ¿quién es y qué pasa?',
          'Segunda: escribe sujeto y verbo, y completa el resto.',
          'Practica aquí con el botón "Oír en inglés", y después escribe de memoria.',
        ],
      },
      {
        titulo: 'Las palabras pequeñas',
        codigo: `I go to the gym.         # "to the" casi desaparece
She's in a meeting.      # "in a" suena "ina"
He swims at a club.      # "at a" suena "ata"`,
        subtitulos: [
          'a, an, the, to, at, in, of e is se dicen muy rápido y flojo.',
          'Si te falta una, la gramática te dice cuál: un sustantivo contable en singular pide a, the o my.',
          'Fuerte suenan los nombres y los verbos: esos son tu esqueleto.',
        ],
      },
      {
        titulo: 'Las contracciones al oído',
        codigo: `He isn't here.          # is not
You don't know me.      # do not
She doesn't drive.      # does not
I'm hungry.             # I am
Do you live here?       # pregunta: do + sujeto + verbo`,
        subtitulos: [
          'n\'t suena como una "nt" corta pegada al verbo: no la pierdas.',
          'Puedes escribir la contracción o la forma completa: las dos valen.',
          'Una pregunta suele empezar con do, does, can o una palabra como where o what.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `He has three cats.            # no te comas la s de cats
We aren't busy.               # si pierdes el not, dice lo contrario
Can I sit here?               # can suena flojo: "kn"
No, you can't sit there.      # can't suena fuerte y largo`,
        subtitulos: [
          'El error más común: perder una s o un not.',
          'can suena casi "kn"; can\'t suena claro y más largo.',
          'Al acabar, relee: ¿la frase tiene sentido y gramática?',
        ],
      },
    ],
    traza: {
      titulo: 'Escribe en dos vueltas',
      codigo: `She's at the office today.
They don't have a car.
Where does he study?`,
      pasos: [
        { l: 1, m: [['fuerte', 'office, today'], ['flojo', 'at the']], nota: "Primero apunta lo fuerte. She's = she is." },
        { l: 2, m: [['sujeto', 'They'], ['negación', "don't"], ['cosa', 'a car']], nota: "No pierdas don't ni la a: casi no se oyen, pero hacen falta." },
        { l: 3, m: [['pregunta', 'Where'], ['auxiliar', 'does'], ['sujeto', 'he'], ['verbo', 'study']], nota: 'El orden de la pregunta te ayuda a adivinar lo que no oíste.' },
      ],
    },
    quiz: {
      pregunta: 'En "I go to the gym", ¿qué palabras suenan más flojas?',
      opciones: ['go y gym', 'to y the', 'I y gym'],
      correcta: 1,
      porque: [
        'go y gym llevan el significado: suenan fuerte.',
        'Eso es: las palabras de gramática pasan muy rápido.',
        'gym es la palabra más fuerte de la frase.',
      ],
    },
    guiado: {
      enunciado: 'Completa las palabras que casi no se oyen.',
      codigo: `My sister works ___ a school.
We are going ___ the park.
He does ___ eat meat.
___ late, go to bed.         (dos palabras pegadas)
She has two ___.             (gatos)`,
      huecos: [
        { ok: ['at', 'in'], pista: '"En" un lugar de trabajo: dos letras.' },
        { ok: ['to'], pista: 'La palabra de movimiento "hacia".' },
        { ok: ['not'], pista: 'La palabra que niega.' },
        { ok: ["it's", 'it is'], pista: '"Es tarde": no te olvides del sujeto.' },
        { ok: ['cats'], pista: 'Con two va plural: se oye una s al final.' },
      ],
    },
  },

  'ing-sonido-8': {
    corto: 'Inglés encadenado',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: las palabras se pegan',
        codigo: `pick it up      # "pi-ki-tap"
come on in      # "ca-mo-nin"
an apple        # "a-na-pol"`,
        subtitulos: [
          'Si una palabra acaba en consonante y la siguiente empieza en vocal, se unen.',
          'Tu oído cree oír una palabra rara.',
          'Truco: prueba a partirla en dos o tres palabras conocidas.',
        ],
      },
      {
        titulo: 'Las palabras débiles',
        codigo: `I could have gone.     # have suena "av"
We want to see it.     # to suena "te"
This is for you.       # for suena "fer"
It's as cold as ice.   # as suena "az"
He told us a story.    # told us suena "toul-das"`,
        subtitulos: [
          'have, to, for, as y of se dicen con una vocal neutra y muy corta.',
          'Después de could, should, would o might, ese "av" siempre es have.',
          'No las escribas como suenan: escribe la palabra entera.',
        ],
      },
      {
        titulo: 'Sonidos que se funden',
        codigo: `Did you eat?            # "di-yu"
Would you like some?    # "wu-yu"
Don't you see?          # "doun-chu"
I've seen it.           # la v casi no se oye`,
        subtitulos: [
          'd + you suena como "yu", con una y muy marcada.',
          't + you suena "chu".',
          've es have: aunque casi no se oiga, el participio (seen) te avisa.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `You might have heard of it.    # Mal: "might of"
I've known her for ages.       # no pierdas el 've
Pick me up at eight.           # at es muy flojo`,
        subtitulos: [
          'El error más común: saltarse have, to o at porque casi no suenan.',
          'Si delante de un participio no oyes nada, seguramente hay un have.',
          'Escucha en bloques de sentido, no palabra a palabra.',
        ],
      },
    ],
    traza: {
      titulo: 'Despega las palabras',
      codigo: `Check it out.
I've been busy all afternoon.
Would you pass me the salt?`,
      pasos: [
        { l: 1, m: [['se oye', 'che-ki-taut'], ['son', 'check + it + out']], nota: 'Dos uniones seguidas de consonante y vocal.' },
        { l: 2, m: [['se oye', 'aiv-bin'], ['son', "I've + been"]], nota: "Delante de been siempre hay have o has: aquí, I've." },
        { l: 3, m: [['se oye', 'wu-yu'], ['son', 'would + you']], nota: 'La d y la y se funden. Después viene el verbo en su forma base.' },
      ],
    },
    quiz: {
      pregunta: 'Oyes "pi-ki-tap". ¿Qué es?',
      opciones: ['picky tap', 'pick it up', 'pick a top'],
      correcta: 1,
      porque: [
        'Suena parecido, pero no tiene sentido como frase.',
        'Eso es: la k se pega a "it" y la t a "up".',
        'La última vocal sería otra, y "it" es mucho más probable.',
      ],
    },
    guiado: {
      enunciado: 'Entre comillas está lo que se oye. Escribe la palabra que falta.',
      codigo: `"fi-li-tin"   →  Fill it ___, please.
"aiv-bin"     →  I've ___ busy.
"fer-yu"      →  This is ___ you.
"cu-dav"      →  You could ___ asked me.
"wu-yu"       →  ___ you like some tea?
"az-big-az"   →  It's ___ big as a bus.`,
      huecos: [
        { ok: ['in'], pista: 'Rellenar un formulario: fill it + dos letras.' },
        { ok: ['been'], pista: 'El participio de to be.' },
        { ok: ['for'], pista: '"Para".' },
        { ok: ['have'], pista: 'Después de could, ese "av" es un verbo.' },
        { ok: ['would'], pista: 'El modal para ofrecer con educación.' },
        { ok: ['as'], pista: 'La comparación "tan ... como" usa la misma palabra dos veces.' },
      ],
    },
  },

  'ing-sonido-9': {
    corto: 'Dictado de trabajo',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: trocea la frase',
        codigo: `The new server is ready,
so we can start testing
before the weekend.`,
        subtitulos: [
          'Una frase larga no cabe en la memoria: pártela en trozos de 3 o 4 palabras.',
          'so, because, before, until, if y that suelen marcar dónde empieza otro trozo.',
          'Escribe un trozo, vuelve a escuchar y sigue con el siguiente.',
        ],
      },
      {
        titulo: 'Palabras de oficina al oído',
        codigo: `The server crashed after the last patch.
We ran out of disk space.
The release has been pushed to Friday.
It turned out to be a typo.
Please back up your files tonight.`,
        subtitulos: [
          'run out of (quedarse sin), turn out (resultar) y back up (hacer copia) suenan como un solo bloque.',
          'has been + participio es "ha sido...": has been suena muy corto.',
          'La -ed del pasado suena poco: dedúcela por el sentido.',
        ],
      },
      {
        titulo: 'Contracciones y frases con if',
        codigo: `I'd rather stay late today.                # I would
If she had asked, I would have helped.     # would have
We haven't tested it yet.                  # have not
He isn't sure whether to accept.           # whether = si`,
        subtitulos: [
          'I\'d puede ser I would o I had: con rather es would.',
          'would have suena "wu-dav": escribe have.',
          'whether significa "si", cuando hay que elegir entre opciones.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `The tests passed before the meeting.    # no te comas la ed
We need to review the logs.             # to suena muy flojo
Nobody told me about the delay.         # Nobody ya niega: sin not
Don't merge it until the tests pass.    # until, con una l`,
        subtitulos: [
          'El error más común: querer escribir toda la frase de una vez.',
          'Otros: perder -ed, to o the, y añadir un not que no está.',
          'Al terminar, lee la frase entera y comprueba que tenga sentido.',
        ],
      },
    ],
    traza: {
      titulo: 'Escribe la frase por trozos',
      codigo: `The build failed
because the password
had expired.`,
      pasos: [
        { l: 1, m: [['trozo 1', 'sujeto + verbo']], nota: 'Empieza por lo seguro: quién y qué pasó. failed lleva -ed.' },
        { l: 2, m: [['unión', 'because'], ['nuevo sujeto', 'the password']], nota: 'because anuncia la causa: viene otra frase completa.' },
        { l: 3, m: [['verbo', 'had expired'], ['tiempo', 'antes del fallo']], nota: 'had casi no se oye, pero indica que la clave caducó antes.' },
        { l: null, m: [['frase', 'tres trozos unidos']], s: 'The build failed because the password had expired.', nota: 'Une los trozos y relee.' },
      ],
    },
    quiz: {
      pregunta: "¿Qué esconde I'd en \"I'd rather walk\"?",
      opciones: ['I had', 'I would', 'I did'],
      correcta: 1,
      porque: [
        "I'd puede ser I had, pero con rather + verbo es otra cosa.",
        'Eso es: I would rather significa "prefiero".',
        'did no se contrae así.',
      ],
    },
    guiado: {
      enunciado: 'Completa las palabras que más cuesta oír.',
      codigo: `We ran ___ of coffee.                     (quedarse sin)
It turned ___ that the cable was loose.   (resultó que)
If I had seen it, I would ___ told you.
The call has ___ moved to noon.
I'd ___ finish this today.                (preferiría)
We don't know ___ to wait or leave.       (si)`,
      huecos: [
        { ok: ['out'], pista: 'run ... of: "fuera".' },
        { ok: ['out'], pista: 'La misma partícula que en la frase anterior.' },
        { ok: ['have'], pista: 'Después de would, ese "av" es un verbo.' },
        { ok: ['been'], pista: 'El participio de to be, para decir "ha sido".' },
        { ok: ['rather'], pista: 'La palabra que va con would para decir "prefiero".' },
        { ok: ['whether'], pista: '"Si" entre dos opciones: empieza por wh.' },
      ],
    },
  },
};
