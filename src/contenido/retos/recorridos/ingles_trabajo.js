// El recorrido "Mira → Entiende → Practica guiado" de los retos de "Inglés para trabajar" (ing-trabajo-1 a 6).
// Cada ejemplo es PARECIDO al reto (otros nombres, otras cosas), nunca su solución. En "codigo", lo que va
// antes de "#" se lee en voz alta; lo de después es la explicación en español. La forma está en FORMATO.md.

module.exports = {
  'ing-trabajo-1': {
    corto: 'Presentarte',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: tu tarjeta de visita',
        codigo: `I'm Luis.            # Soy Luis.
I'm a nurse.         # Soy enfermero.
I'm an architect.    # Soy arquitecto.`,
        subtitulos: [
          'Presentarte es contar quién eres, a qué te dedicas y de dónde eres.',
          'Tu nombre va con "I am" o con "My name is". Las dos formas valen.',
          'Delante de la profesión va a, o an si empieza por vocal. En español no se pone; en inglés sí.',
        ],
      },
      {
        titulo: 'Tu trabajo y tu ciudad',
        codigo: `I work at a bank.                       # Trabajo en un banco.
I live in Quito.                        # Vivo en Quito.
I've worked there for two months.       # Trabajo allí desde hace dos meses.
She speaks French and Italian.          # Ella habla francés e italiano.
I'm studying design for my future.      # Estudio diseño para mi futuro.`,
        subtitulos: [
          'work at o work for van con la empresa; work in también se usa. live in va con la ciudad.',
          '"Desde hace" es have + participio + for + cuánto tiempo.',
          'Los idiomas van con speak y siempre con mayúscula.',
          'Lo que haces estos meses va con am + verbo en -ing. Y for + algo dice para qué.',
        ],
      },
      {
        titulo: 'Preguntar, proponer y despedirte',
        codigo: `What does your brother do?          # ¿A qué se dedica tu hermano?
Where is your boss from?            # ¿De dónde es tu jefe?
I'd like to have lunch with you.    # Me gustaría almorzar contigo.
Bye, have a great weekend.          # Adiós, que tengas un buen fin de semana.`,
        subtitulos: [
          '"A qué se dedica" es what + do o does + persona + do. El último do significa dedicarse.',
          '"De dónde" es where... from: la palabra from se queda al final.',
          '"Me gustaría" es I would like to + verbo. En corto: I\'d like to.',
          'Para despedirte: un adiós + have a + adjetivo + momento (day, weekend, evening).',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I'm a student.                 # Bien. Mal: "I'm student."
I live here.                   # Bien. Mal: "Live here." (falta I)
My class is long, but it is fun.      # Bien. Mal: "but is fun."
Where do your parents live?    # Bien. Mal: "Where your parents live?"`,
        subtitulos: [
          'El error más común: traducir palabra por palabra desde el español.',
          'En inglés el sujeto no se puede omitir: I, you, she, it...',
          'En las preguntas hace falta do o does delante del sujeto, salvo con to be.',
        ],
      },
    ],
    traza: {
      codigo: `I'm Sara and I'm a designer.
I've lived in Lima for five years.
I like my team, but the meetings are long.`,
      pasos: [
        { l: 1, m: [['nombre', "I'm Sara"], ['profesión', 'a designer']], nota: 'Dos ideas unidas con and. En cada una se repite el sujeto con am.' },
        { l: 2, m: [['tiempo', 'have lived'], ['lugar', 'in Lima'], ['desde hace', 'for five years']], nota: 'Empezó en el pasado y sigue ahora: por eso have + participio, y for + cuánto tiempo.' },
        { l: 3, m: [['lo bueno', 'I like my team'], ['unión', 'but'], ['lo malo', 'the meetings are long']], nota: 'but significa "pero". Después va otra frase completa, con su sujeto y su verbo.' },
        { l: null, m: [['orden', 'sujeto + verbo + resto']], nota: 'Así se arma una presentación: frases cortas, siempre con sujeto.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices "Soy profesora"?',
      opciones: ['I am teacher.', 'I am a teacher.', 'I have a teacher.'],
      correcta: 1,
      porque: [
        'Falta a: delante de una profesión en singular siempre va a o an.',
        'Eso es: I am + a + profesión.',
        'Eso significa "Tengo un profesor". Para decir lo que eres se usa to be.',
      ],
    },
    guiado: {
      enunciado: 'Completa: Pedro es piloto, trabaja para una aerolínea, vive en Madrid desde hace un año y pregunta por tu hermana.',
      codigo: `I'm Pedro and I'm ___ pilot.
I work ___ an airline.
I've lived in Madrid ___ a year.
What ___ your sister do?
Where is she ___?`,
      huecos: [
        { ok: ['a'], pista: 'Delante de una profesión va un artículo, y pilot empieza por consonante.' },
        { ok: ['for', 'at'], pista: 'La palabra que une work con la empresa que te paga (o con el lugar).' },
        { ok: ['for'], pista: 'La palabra que va delante de una cantidad de tiempo.' },
        { ok: ['does'], pista: 'La pregunta va con your sister, que es "ella": do cambia.' },
        { ok: ['from'], pista: '"De dónde": la palabra "de" se queda al final.' },
      ],
    },
  },

  'ing-trabajo-2': {
    corto: 'Emails',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una carta en cinco partes',
        codigo: `Dear Ms Lopez,                     # 1. Saludo
I'm writing to confirm the date.   # 2. Motivo
I've attached the invoice.         # 3. Detalles
I look forward to meeting you.     # 4. Cierre
Best,                              # 5. Despedida`,
        subtitulos: [
          'Un email de trabajo tiene siempre las mismas piezas, en este orden.',
          'El saludo formal es Dear + Mr (señor) o Ms (señora) + el apellido.',
          'Después va el motivo: I am writing to + verbo.',
        ],
      },
      {
        titulo: 'Preguntar, adjuntar y pedir',
        codigo: `I'm writing to ask about the course.           # ... para preguntar por el curso.
I've attached the photos.                      # He adjuntado las fotos.
Please find attached the contract.             # Adjunto encontrará el contrato.
Could you send me the new price list, please?  # ¿Podría enviarme la nueva lista de precios?`,
        subtitulos: [
          'ask about es "preguntar por". Un puesto de trabajo es a position o a job.',
          'attach es "adjuntar". El currículum es CV (en Estados Unidos, resume).',
          'Para pedir algo con educación: Could you + verbo + ..., please?',
          '"Más información" es more information. information nunca lleva -s.',
        ],
      },
      {
        titulo: 'Disculparte, agradecer y cerrar',
        codigo: `Thank you for your patience.                    # Gracias por su paciencia.
Sorry for the delay in sending the file.        # Disculpe la demora en enviar el archivo.
If you need more details, please let me know.   # Si necesita más detalles, avíseme.
I look forward to meeting you.                  # Quedo a la espera de conocerle.`,
        subtitulos: [
          'Thank you for + la cosa. Sorry for the delay in + verbo en -ing.',
          'let me know significa "avíseme". Responder es reply; la respuesta, reply o response.',
          '"Quedo a la espera de" es I look forward to + verbo en -ing. hear from you es tener noticias de usted.',
          'La despedida formal usa regards (saludos) con un adjetivo delante, como kind (amable) o best (mejores).',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I look forward to meeting you.   # Bien. Mal: "to meet you"
I've attached the file.          # Bien. Mal: "I adjunt the file."
Could you help us, please?       # Bien. Mal: "Help us. I want it."
Thanks for the information.      # Bien. Mal: "informations"`,
        subtitulos: [
          'El error más común: poner el verbo sin -ing después de look forward to.',
          'Ese to no es el de "ir a": detrás va -ing.',
          'Una orden directa suena brusca. Usa Could you... y please.',
        ],
      },
    ],
    traza: {
      codigo: `Dear Mr Torres,
I'm writing to ask about your English course.
I've attached my application form.
I look forward to receiving your answer.`,
      pasos: [
        { l: 1, m: [['parte', 'saludo'], ['fórmula', 'Dear + Mr + apellido']], nota: 'Saludo formal. En el saludo no va el nombre de pila.' },
        { l: 2, m: [['motivo', "I'm writing to ask"], ['sobre qué', 'about your English course']], nota: 'La primera frase dice para qué escribes.' },
        { l: 3, m: [['verbo', "I've attached"], ['qué', 'my application form']], nota: "I've = I have. He adjuntado el formulario, y ya está en el correo." },
        { l: 4, m: [['cierre', 'I look forward to'], ['después', 'verbo en -ing']], nota: 'Cierra pidiendo respuesta sin sonar exigente. Después va la despedida.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál está bien escrita?',
      opciones: ['I look forward to visit your office.', 'I look forward to visiting your office.', 'I look forward visiting your office.'],
      correcta: 1,
      porque: [
        'Después de look forward to el verbo va en -ing.',
        'Eso es: look forward to + visiting.',
        'Falta to: la expresión completa es look forward to.',
      ],
    },
    guiado: {
      enunciado: 'Completa este correo en el que preguntas por un taller.',
      codigo: `Dear Mrs Vega,
I'm writing to ask ___ the workshop.
I've ___ the registration form.
___ you send me the timetable, please?
Sorry ___ the delay in sending this.
I look forward to ___ you next week.`,
      huecos: [
        { ok: ['about'], pista: '"Preguntar por" algo: ask y una palabra que significa "sobre".' },
        { ok: ['attached'], pista: 'El participio de "adjuntar": acaba en -ed.' },
        { ok: ['could', 'can', 'would'], pista: 'La palabra para pedir con educación: "¿Podría...?"' },
        { ok: ['for'], pista: '"Perdón por": sorry y una palabra de tres letras.' },
        { ok: ['seeing', 'meeting'], pista: 'El verbo "ver" o "conocer" en forma -ing.' },
      ],
    },
  },

  'ing-trabajo-3': {
    corto: 'La entrevista',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: preguntas que se repiten',
        codigo: `Tell me about your studies.        # Háblame de tus estudios.
Why did you choose this career?    # ¿Por qué elegiste esta carrera?
When can you join us?              # ¿Cuándo puedes incorporarte?
I taught myself to code.           # Aprendí a programar por mi cuenta.`,
        subtitulos: [
          'Casi todas las entrevistas preguntan lo mismo: sobre ti, tus puntos fuertes, por qué esa empresa, el sueldo y la fecha.',
          'Tell me about... significa "háblame de...".',
          'myself es "yo mismo" y yourself es "tú mismo" o "usted mismo".',
        ],
      },
      {
        titulo: 'Experiencia y puntos fuertes',
        codigo: `I have two years of experience with Excel.   # Tengo dos años de experiencia con Excel.
One of my strengths is patience.             # Uno de mis puntos fuertes es la paciencia.
One weakness of mine is public speaking.     # Un punto débil mío es hablar en público.
I lead a group of ten students.              # Dirijo un grupo de diez estudiantes.`,
        subtitulos: [
          'La experiencia (experience) va sin -s cuando hablas de trabajo.',
          'strong (fuerte) da strength; weak (débil) da weakness.',
          'Para decir que diriges: lead, manage o I am responsible for managing. Equipo es team.',
        ],
      },
      {
        titulo: 'Motivos, sueldo y fecha',
        codigo: `My previous boss was great.                   # Mi jefa anterior era genial.
I left that course because I wanted to learn.  # Dejé ese curso porque quería aprender.
I'm looking for a more creative role.          # Busco un puesto más creativo.
She adapts quickly and stays calm under pressure.  # Se adapta rápido y aguanta la presión.
The salary is paid monthly.                    # El sueldo se paga cada mes.
The training starts in May.                    # La formación empieza en mayo.`,
        subtitulos: [
          'left es el pasado de leave (dejar). previous significa "anterior" y grow, "crecer".',
          'looking for es "buscando". Un reto es a challenge y uno nuevo, a new challenge.',
          'quickly es "rápido" y under pressure es "bajo presión".',
          'salary es el sueldo y start es empezar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I have a lot of experience.      # Bien. Mal: "a lot of experiences"
I'm looking for a job.           # Bien. Mal: "I'm searching a job."
I'm good at solving problems.    # Bien. Mal: "good in solve"
I left that company in June.     # Bien. Mal: "I leaved"`,
        subtitulos: [
          'El error más común: calcar la frase del español.',
          '"Buscar" es look for: no te comas el for.',
          'Después de good at, el verbo va en -ing.',
        ],
      },
    ],
    traza: {
      titulo: 'Una respuesta con el método STAR',
      codigo: `Our orders were always late.
My task was to fix the delays.
I made a new shipping calendar.
The delays dropped by half.`,
      pasos: [
        { l: 1, m: [['parte', 'Situation']], nota: 'La situación: los pedidos llegaban tarde. Verbo en pasado: were.' },
        { l: 2, m: [['parte', 'Task']], nota: 'La tarea: lo que te tocaba a ti. My task was to + verbo.' },
        { l: 3, m: [['parte', 'Action']], nota: 'La acción: qué hiciste tú. Empieza con I y un verbo en pasado.' },
        { l: 4, m: [['parte', 'Result']], nota: 'El resultado, con un número: los retrasos bajaron a la mitad.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál suena bien en una entrevista?',
      opciones: ['I have many experiences in design.', 'I have a lot of experience in design.', 'I have much experiences in design.'],
      correcta: 1,
      porque: [
        'En el trabajo, experience no se cuenta: va sin -s.',
        'Eso es: a lot of experience.',
        'Doble problema: much no suena natural aquí y experience va sin -s.',
      ],
    },
    guiado: {
      enunciado: 'Completa estas frases de una entrevista de soporte técnico.',
      codigo: `Did you build this app ___?
I have six months ___ experience in support.
Patience and memory are my two ___.
I ___ my last team in March.
I stay calm ___ pressure.`,
      huecos: [
        { ok: ['yourself'], pista: '"Tú mismo": your y la palabra que va en myself.' },
        { ok: ['of'], pista: '"De": la palabra de dos letras que une el tiempo con experience.' },
        { ok: ['strengths'], pista: 'Puntos fuertes, en plural: sale de strong.' },
        { ok: ['left'], pista: 'El pasado de leave.' },
        { ok: ['under'], pista: '"Bajo" presión.' },
      ],
    },
  },

  'ing-trabajo-4': {
    corto: 'Inglés de programar',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el stand-up en tres bloques',
        codigo: `Yesterday I finished the search page.   # Ayer terminé la página de búsqueda.
Today I'm going to update the docs.     # Hoy voy a actualizar la documentación.
I'm stuck waiting for the API key.      # Estoy atascado esperando la clave de la API.`,
        subtitulos: [
          'El stand-up es una reunión corta diaria: qué hice, qué haré y qué me frena.',
          'Ayer va en pasado: finished, wrote, fixed.',
          'Hoy va con I am going to + verbo o con I will + verbo.',
          'El freno: I am stuck o I am blocked, y después waiting for + lo que esperas.',
        ],
      },
      {
        titulo: 'Bugs, errores y pruebas',
        codigo: `The build breaks when the path is wrong.   # La compilación se rompe si la ruta está mal.
The API returns a 404 error.               # La API devuelve un error 404.
I can't reproduce it on my laptop.         # No puedo reproducirlo en mi portátil.
We need to isolate the problem first.      # Primero tenemos que aislar el problema.
Our unit tests are very slow.              # Nuestras pruebas unitarias van muy lentas.
We found a new edge case.                  # Encontramos un caso límite nuevo.`,
        subtitulos: [
          'Con it, the server o the test, el verbo en presente lleva -s: breaks, returns, fails.',
          'reproduce es repetir el fallo para verlo. first va al final y significa "primero".',
          'Para decir "para hacer algo" usa to + verbo: a script to clean the logs.',
          'unit tests son pruebas unitarias; edge cases, casos límite.',
        ],
      },
      {
        titulo: 'Ramas, revisiones y despliegues',
        codigo: `Could you take a look at my branch?       # ¿Puedes echar un ojo a mi rama?
We merge fixes into the release branch.   # Fusionamos los arreglos en la rama de entrega.
They had to roll back the release.        # Tuvieron que revertir la entrega.
Can you show me how this script runs?     # ¿Me enseñas cómo se ejecuta este script?`,
        subtitulos: [
          'review o take a look at sirven para pedir que revisen algo.',
          'merge A into B es fusionar A dentro de B.',
          'roll back es revertir; con "lo" en medio: roll it back, y en pasado rolled.',
          'Dentro de una pregunta, el orden vuelve al normal: how this script runs, sin does.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I fixed the typo yesterday.     # Bien. Mal: "I have fixed it yesterday."
The app crashes on startup.     # Bien. Mal: "The app crash"
I know how the cache works.     # Bien. Mal: "how works the cache"
I'm waiting for the designer.   # Bien. Mal: "waiting the designer"`,
        subtitulos: [
          'El error más común: olvidar la -s o desordenar la frase.',
          'Con yesterday va el pasado simple, no have + participio.',
          'Esperar es wait for: sin for no se entiende.',
        ],
      },
    ],
    traza: {
      codigo: `Yesterday I fixed the footer.
Today I will test the payment form.
I'm stuck waiting for the new design.`,
      pasos: [
        { l: 1, m: [['cuándo', 'Yesterday'], ['verbo en pasado', 'fixed'], ['qué', 'the footer']], nota: 'Bloque 1: lo terminado, en pasado.' },
        { l: 2, m: [['cuándo', 'Today'], ['futuro', 'will test'], ['qué', 'the payment form']], nota: 'Bloque 2: el plan. Después de will el verbo va sin cambios.' },
        { l: 3, m: [['estado', "I'm stuck"], ['esperando', 'waiting for'], ['qué', 'the new design']], nota: 'Bloque 3: el bloqueo, para que alguien pueda ayudarte.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo pides que te expliquen la caché?',
      opciones: ['Can you explain how does the cache work?', 'Can you explain how the cache works?', 'Can you explain me how works the cache?'],
      correcta: 1,
      porque: [
        'La pregunta ya es Can you...: dentro no se repite does.',
        'Eso es: how + sujeto (the cache) + verbo con -s (works).',
        'Sobra me y el sujeto debe ir antes del verbo.',
      ],
    },
    guiado: {
      enunciado: 'Completa estos mensajes de un equipo de desarrollo.',
      codigo: `Yesterday I ___ (finish) the sidebar.
Today I'm ___ to refactor the router.
The script ___ (crash) with an empty file.
Please take a look ___ my code.
We have to ___ back this change.
Can you explain how this class ___ (work)?`,
      huecos: [
        { ok: ['finished'], pista: 'Con yesterday, pasado: a un verbo regular se le añade -ed.' },
        { ok: ['going'], pista: 'La fórmula de futuro: I am ... to + verbo.' },
        { ok: ['crashes'], pista: 'The script es "it": presente con -es.' },
        { ok: ['at'], pista: 'take a look + una palabra de dos letras.' },
        { ok: ['roll'], pista: 'El verbo de "revertir" que acompaña a back.' },
        { ok: ['works'], pista: 'this class es "it", y el orden es normal: sujeto + verbo con -s.' },
      ],
    },
  },

  'ing-trabajo-5': {
    corto: 'Reuniones',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: claro y suave a la vez',
        codigo: `Sorry to interrupt, may I ask a quick question?   # Perdón, ¿puedo hacer una pregunta rápida?
That's a fair point.                             # Es un buen punto.
I'm not sure about that.                         # No estoy seguro de eso.`,
        subtitulos: [
          'En una reunión en inglés se opina claro, pero con suavidad.',
          'Para meterte: Sorry to interrupt, y después can I, could I o may I + verbo. add es añadir.',
          'En vez de "no", suaviza: I am not sure about that.',
        ],
      },
      {
        titulo: 'De acuerdo, o no del todo',
        codigo: `I agree with Marta.                                  # Estoy de acuerdo con Marta.
I don't completely understand the plan.              # No entiendo del todo el plan.
I get the idea, but I have one concern about cost.   # Pillo la idea, pero me preocupa el coste.
I see what you mean.                                 # Veo lo que quieres decir.`,
        subtitulos: [
          'agree ya es un verbo: se dice I agree, sin am.',
          '"No del todo" se hace con don\'t completely + verbo (o totally, fully, entirely).',
          'Para discrepar: primero reconoce (I see your point), luego but y tu duda (a question, a doubt, a concern).',
        ],
      },
      {
        titulo: 'Organizar y cerrar',
        codigo: `Can we set up a demo on Friday?     # ¿Podemos organizar una demo el viernes?
We're ahead of schedule.            # Vamos adelantados.
We have to prioritize security.     # Tenemos que priorizar la seguridad.
Let me take some notes.             # Déjame tomar notas.
Let's leave that for tomorrow.      # Dejemos eso para mañana.
To sum up, the plan looks good.     # Resumiendo, el plan está bien.
Thanks, everyone, for your help.    # Gracias a todos por la ayuda.`,
        subtitulos: [
          'schedule es agendar (y también el calendario). next week es "la próxima semana".',
          'ahead es "por delante" y behind, "por detrás". Piensa cuál dice que vas con retraso.',
          'Let\'s + verbo propone algo: "hagamos...". tasks son tareas y meeting, reunión.',
          'Para cerrar: To sum up, y un agradecimiento a everyone o all.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I agree with the team.   # Bien. Mal: "I'm agree"
Can I add one detail?    # Bien. Mal: "Can I to add"
Let's start now.         # Bien. Mal: "Let's to start"
We're running late.      # Bien. Mal: "We go with delay."`,
        subtitulos: [
          'El error más común: decir I am agree.',
          'Después de can y de let\'s, el verbo va solo, sin to.',
          '"Ir con retraso" no se traduce con go: se usa to be o running.',
        ],
      },
    ],
    traza: {
      codigo: `Sorry for interrupting.
I see what you mean, but there is one risk.
To sum up, we should test it first.`,
      pasos: [
        { l: 1, m: [['intención', 'pedir turno'], ['forma', 'for + -ing']], nota: 'Una disculpa corta antes de hablar. También vale Sorry to interrupt.' },
        { l: 2, m: [['reconoces', 'I see what you mean'], ['giro', 'but'], ['tu duda', 'there is one risk']], nota: 'Primero muestras que entendiste. Así el "pero" no suena agresivo.' },
        { l: 3, m: [['resumen', 'To sum up'], ['propuesta', 'we should test it']], nota: 'Cierras con la conclusión y lo que hay que hacer.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo se dice "Estoy de acuerdo con el equipo"?',
      opciones: ['I am agree with the team.', 'I agree with the team.', 'I am agreement with the team.'],
      correcta: 1,
      porque: [
        'agree ya es el verbo: no necesita am.',
        'Eso es: I agree with + persona o grupo.',
        'agreement es el sustantivo "acuerdo": así la frase diría "soy un acuerdo".',
      ],
    },
    guiado: {
      enunciado: 'Completa lo que se dice en esta reunión.',
      codigo: `Sorry to ___, but could I add a detail?
I'm not ___ sure about that date.
To sum ___, the budget is enough.
Let me take a ___ of that.
We are two days ___ schedule, so we are late.
Let's ___ the key tasks first.`,
      huecos: [
        { ok: ['interrupt'], pista: '"Interrumpir": casi igual que en español.' },
        { ok: ['completely', 'totally', 'entirely', 'fully', '100%'], pista: '"Del todo" o "completamente".' },
        { ok: ['up'], pista: 'La expresión para resumir: to sum y una palabra de dos letras.' },
        { ok: ['note'], pista: '"Nota", en singular.' },
        { ok: ['behind'], pista: '"Por detrás" del calendario.' },
        { ok: ['prioritize', 'prioritise'], pista: '"Priorizar": con z (EE. UU.) o con s (Reino Unido).' },
      ],
    },
  },

  'ing-trabajo-6': {
    corto: 'Tono profesional',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: de la orden a la petición',
        codigo: `Share the slides.                      # Directo: suena a orden.
Could you share the slides, please?    # Cortés.
I want a day off.                      # Directo.
I would like to request a day off.     # Formal.
Please reply as soon as possible.      # ASAP escrito entero.`,
        subtitulos: [
          'El mismo mensaje puede sonar brusco o profesional según las palabras.',
          'Pide con Could you, Can you o Would you + verbo, y añade please.',
          'Cambia I want por I would like to + verbo. request es "solicitar" y refund, "reembolso".',
          'ASAP significa as soon as possible: en un correo cuidado, escríbelo entero.',
        ],
      },
      {
        titulo: 'Palabras más formales',
        codigo: `I'm afraid the manager is unavailable.   # Lamento decirle que no está disponible.
The client gave us useful feedback.      # El cliente nos dio comentarios útiles.
We are truly sorry for the error.        # Sentimos de verdad el error.
I'm grateful for this chance.            # Agradezco esta oportunidad.
Please open a new issue on GitHub.       # Abre un reporte nuevo en GitHub.`,
        subtitulos: [
          'I am afraid... suaviza una mala noticia. El prefijo un- niega: available, unavailable.',
          'feedback y thoughts son "opiniones o comentarios". grateful es "agradecido".',
          'truly, very o extremely dan fuerza a sorry o grateful.',
          'En GitHub, la pestaña donde se reportan los problemas se llama Issues.',
        ],
      },
      {
        titulo: 'Saludar, cerrar y proponer',
        codigo: `Hello everyone,                          # Saludo neutro a un grupo.
We look forward to working with you.     # Deseamos trabajar con ustedes.
Would you mind waiting a moment?         # ¿Le importaría esperar un momento?
We might want to reschedule the demo.    # Quizá convenga cambiar la fecha de la demo.
They decided to postpone the trip.       # Decidieron posponer el viaje.`,
        subtitulos: [
          'En formal, a un grupo se le escribe Dear + una palabra como all (todos) o team (equipo).',
          'look forward to + verbo en -ing. Would you mind + verbo en -ing pide un favor.',
          'We might want to + verbo es una forma muy suave de proponer.',
          'Para aplazar: postpone, o reschedule (poner otra fecha).',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Would you mind sending it again?   # Bien. Mal: "mind to send"
Could you check this, please?      # Bien. Mal: "Check this ASAP!!!"
I won't be able to join.           # Bien. Mal: "I don't can join."
I'm very interested in the role.   # Bien. Mal: "I'm much interested"`,
        subtitulos: [
          'El error más común: escribir como en un chat con amigos.',
          'Nada de gimme, mayúsculas ni varios signos de exclamación.',
          'able es "capaz": be able to es "poder".',
        ],
      },
    ],
    traza: {
      titulo: 'De brusco a profesional',
      codigo: `Hey, I need that file now.
Could you please share the file by noon?
I'm afraid I can't make it on Friday.`,
      pasos: [
        { l: 1, m: [['tono', 'brusco'], ['problema', 'Hey, I need, now']], nota: 'Correcto en gramática, pero suena a exigencia.' },
        { l: 2, m: [['petición', 'Could you please'], ['verbo', 'share'], ['plazo', 'by noon']], nota: 'Pides con could y please, y das una hora concreta en vez de "ya".' },
        { l: 3, m: [['suaviza', "I'm afraid"], ['noticia', "I can't make it"]], nota: 'Para decir que no puedes, empieza con I am afraid.' },
        { l: null, m: [['receta', 'suavizar + pedir + agradecer']], nota: 'Con modales y verbos suaves, cualquier mensaje suena profesional.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es la más cortés?',
      opciones: ['Fix this today.', 'Could you take a look at this today, please?', 'I want this fixed today.'],
      correcta: 1,
      porque: [
        'Es una orden: sin please ni could suena brusca.',
        'Eso es: pregunta con could, verbo suave y please.',
        'I want suena exigente en un correo de trabajo.',
      ],
    },
    guiado: {
      enunciado: 'Completa el correo formal de un cliente y la respuesta de la tienda.',
      codigo: `___ you please check my order?
I would like to ___ an exchange.
I'm afraid I am not ___ to join the call.
Would you mind ___ (send) the receipt?
We are ___ sorry for the mistake.
We look forward to ___ (work) with you.`,
      huecos: [
        { ok: ['could', 'would', 'can'], pista: 'El modal con el que se pide con educación.' },
        { ok: ['request'], pista: '"Solicitar".' },
        { ok: ['able'], pista: '"Capaz": not ... to es "no poder".' },
        { ok: ['sending'], pista: 'Después de mind, el verbo en -ing.' },
        { ok: ['truly', 'very', 'extremely', 'deeply', 'really', 'so'], pista: 'Una palabra que dé fuerza a sorry: "de verdad" o "muy".' },
        { ok: ['working'], pista: 'Después de look forward to, el verbo en -ing.' },
      ],
    },
  },
};
