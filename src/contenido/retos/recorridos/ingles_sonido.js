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
};
