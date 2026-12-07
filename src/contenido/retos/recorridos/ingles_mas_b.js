// El recorrido "Mira → Entiende → Practica guiado" de los módulos nuevos de inglés (b): escritura, palabras
// y entrevista. Cada ejemplo es PARECIDO al reto (otras cosas, otras personas), nunca su solución. En "codigo",
// lo que va antes de "#" se lee en voz alta; lo de después es la explicación en español. La forma está en FORMATO.md.

module.exports = {
  // ───────────── ESCRITURA ─────────────
  'ing-escritura-1': {
    corto: 'El chat del equipo',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: avisar en qué estás',
        codigo: `I am testing the new menu today.         # Hoy estoy probando el menú nuevo.
I am a bit tired.                        # Estoy un poco cansado.
I have a question about the schedule.    # Tengo una pregunta sobre el horario.
I will be offline for two hours.         # Estaré desconectado durante dos horas.
Lunch is in ten minutes.                 # La comida es en diez minutos.`,
        subtitulos: [
          'En el chat se escribe corto, pero con sujeto: I, you, we...',
          'Lo que haces ahora: am + verbo en -ing. Un poco: a bit.',
          'about es "sobre". for + cantidad de tiempo dice cuánto dura.',
          'in + cantidad de tiempo dice cuándo: dentro de ese rato.',
        ],
      },
      {
        titulo: 'Pedir ayuda y dar las gracias',
        codigo: `Can you help me with my laptop?        # ¿Me puedes ayudar con mi portátil?
Could you open the document?           # ¿Podrías abrir el documento?
I need your help with the report.      # Necesito tu ayuda con el informe.
Thanks for the update.                 # Gracias por la novedad.
Let me know if you have a problem.     # Avísame si tienes un problema.`,
        subtitulos: [
          'Para pedir: Can you o Could you, y después el verbo sin cambios.',
          'help es ayudar y también "ayuda". Con una cosa va: help me with...',
          'Thank you for o Thanks for + lo que agradeces (your + cosa).',
          'Let me know significa "avísame". En preguntas y con if, "algo" es anything.',
        ],
      },
      {
        titulo: 'Contar lo que vas a hacer',
        codigo: `I am running ten minutes late.            # Voy diez minutos tarde.
I will be back after lunch.               # Volveré después de comer.
I am going to test the form tonight.      # Voy a probar el formulario esta noche.
I will check the logs now.                # Voy a revisar los registros ahora.
Could you look at my code?                # ¿Podrías mirar mi código?`,
        subtitulos: [
          '"Voy tarde" se dice I am running late. En medio se pone cuánto.',
          'be back es "volver". Con will dices lo que harás.',
          'I am going to + verbo cuenta un plan. check es revisar y look at es mirar.',
          'La hora o el momento (now, tonight) van al final.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Could you read this message?     # Bien. Mal: "You could read this message?"
I am working from home.          # Bien. Mal: "I working from home."
It is almost ready.              # Bien. Mal: "Is almost ready."`,
        subtitulos: [
          'El error más común: dejar el orden del español.',
          'En la pregunta, can o could va delante del sujeto.',
          'Con -ing nunca falta am, is o are. Y el sujeto nunca se omite.',
        ],
      },
    ],
    traza: {
      codigo: `Hi Ana, I am preparing the demo.
Could you send me the slides?
I will join the call in five minutes.`,
      pasos: [
        { l: 1, m: [['sujeto', 'I'], ['ahora', 'am preparing'], ['qué', 'the demo']], nota: 'Saludas y avisas en qué estás: am + -ing.' },
        { l: 2, m: [['petición', 'Could you'], ['verbo', 'send'], ['qué', 'me the slides']], nota: 'Pides con educación: could delante de you.' },
        { l: 3, m: [['futuro', 'will join'], ['cuándo', 'in five minutes']], nota: 'will + verbo para lo que harás; in para "dentro de".' },
        { l: null, m: [['orden', 'sujeto + verbo + resto']], nota: 'Tres frases cortas y todos saben qué pasa.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo pides "¿Podrías revisar mi texto?"',
      opciones: ['You could check my text?', 'Could you check my text?', 'Could you to check my text?'],
      correcta: 1,
      porque: [
        'En una pregunta could va delante de you.',
        'Eso es: could + you + verbo + resto.',
        'Después de could el verbo va solo, sin to.',
      ],
    },
    guiado: {
      enunciado: 'Completa este mensaje: estás escribiendo la guía, tienes una duda sobre el diseño, pides ayuda y avisas que vuelves.',
      codigo: `I ___ writing the guide.
I have a doubt ___ the design.
Can you ___ me with it?
I will be away ___ twenty minutes.
Let me ___ if you see a problem.`,
      huecos: [
        { ok: ['am'], pista: 'Con I y un verbo en -ing falta una forma de to be.' },
        { ok: ['about', 'regarding', 'with', 'on'], pista: 'La palabra que significa "sobre".' },
        { ok: ['help'], pista: 'El verbo "ayudar".' },
        { ok: ['for'], pista: '"Durante" delante de una cantidad de tiempo.' },
        { ok: ['know'], pista: '"Avísame" es "déjame saber".' },
      ],
    },
  },

  'ing-escritura-2': {
    corto: 'Commits',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una orden corta',
        codigo: `feat: add a filter to the product list    # función nueva: añadir un filtro
fix: handle a missing user name           # arreglo: controlar que falte el nombre
docs: update the install guide            # documentación: actualizar la guía
chore: delete old images                  # limpieza: borrar imágenes viejas
test: add checks for the cart             # pruebas: añadir comprobaciones`,
        subtitulos: [
          'Un commit empieza por el tipo, dos puntos y un verbo.',
          'El verbo va en su forma base, como una orden: add, no added.',
          'handle es controlar o gestionar un caso (catch para atrapar un error).',
          'delete y remove sirven para eliminar; update es actualizar.',
        ],
      },
      {
        titulo: 'Más verbos: mover, renombrar, mejorar',
        codigo: `refactor: move the price logic to a new module   # mover
Rename the main file                             # Renombrar el archivo principal
Improve page speed                               # Mejorar la velocidad de la página
Prevent empty orders                             # Evitar pedidos vacíos
Avoid repeated requests                          # Evitar peticiones repetidas`,
        subtitulos: [
          'move es mover y rename es renombrar.',
          'improve es mejorar. El rendimiento es performance.',
          'prevent y avoid sirven para "evitar".',
          'En inglés la cosa va después del verbo: verbo + qué.',
        ],
      },
      {
        titulo: 'Palabras que se repiten',
        codigo: `Add a search button             # Añadir un botón de búsqueda
Measure database performance    # Medir el rendimiento de la base de datos
Delete duplicate emails         # Borrar correos duplicados
Fix the signup error            # Arreglar el error del registro
Rename the local variable       # Renombrar la variable local`,
        subtitulos: [
          'search es búsqueda; user es usuario; bug o error es el fallo.',
          'duplicate significa duplicado y va delante del nombre.',
          'Dos nombres juntos: el segundo es la cosa. "signup error" es el error del registro.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Add a dark theme      # Bien. Mal: "Added a dark theme"
Remove dead code      # Bien. Mal: "Removing dead code"
Fix the price bug     # Bien. Mal: "Fix the bug price"`,
        subtitulos: [
          'El error más común: contarlo en pasado o con -ing.',
          'El commit completa la frase "Si se aplica, este commit va a..." y por eso va el verbo solo.',
          'La palabra que describe va delante: price bug, no bug price.',
        ],
      },
    ],
    traza: {
      codigo: `feat: add a share button to the profile
fix: prevent negative prices
refactor: rename the helper functions`,
      pasos: [
        { l: 1, m: [['tipo', 'feat'], ['verbo', 'add'], ['qué', 'a share button']], nota: 'Función nueva. El verbo va solo, sin sujeto.' },
        { l: 2, m: [['tipo', 'fix'], ['verbo', 'prevent'], ['qué', 'negative prices']], nota: 'Un arreglo: evitar precios negativos.' },
        { l: 3, m: [['tipo', 'refactor'], ['verbo', 'rename'], ['qué', 'the helper functions']], nota: 'Ordenar código sin cambiar lo que hace.' },
        { l: null, m: [['forma', 'tipo: verbo + cosa']], nota: 'Siempre igual: así el historial se lee de un vistazo.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué commit está bien escrito?',
      opciones: ['fix: fixed the menu', 'fix: close the menu on click', 'fix: closing the menu on click'],
      correcta: 1,
      porque: [
        '"fixed" está en pasado y el commit pide el verbo base.',
        'Eso es: tipo, dos puntos y verbo base.',
        '"closing" lleva -ing; debe ser close.',
      ],
    },
    guiado: {
      enunciado: 'Completa estos commits: añadir un mapa, actualizar las reglas, mover los iconos, eliminar un archivo y mejorar la carga.',
      codigo: `feat: ___ a map to the contact page
docs: ___ the style rules
refactor: ___ the icons to one folder
chore: ___ the temporary file
___ loading time`,
      huecos: [
        { ok: ['add'], pista: '"Añadir" en forma base.' },
        { ok: ['update'], pista: '"Actualizar" en forma base.' },
        { ok: ['move'], pista: '"Mover" en forma base.' },
        { ok: ['remove', 'delete'], pista: '"Eliminar" en forma base.' },
        { ok: ['improve'], pista: '"Mejorar" en forma base.' },
      ],
    },
  },

  'ing-escritura-3': {
    corto: 'Contar un error',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: qué intentas y qué pasa',
        codigo: `I am trying to open the report, but I get an error.   # Intento abrirlo, pero sale error.
The page freezes when I scroll.                       # Se congela cuando bajo.
It was fine before the migration.                     # Iba bien antes de la migración.
Printing does not work.                               # Imprimir no funciona.
I expected ten results, but I got zero.               # Esperaba diez y recibí cero.`,
        subtitulos: [
          'Un buen aviso dice qué intentas, qué pasa y qué esperabas.',
          'Lo que intentas ahora: am trying to + verbo.',
          'when es "cuando" y before es "antes de".',
          'No funciona: does not work. Esperaba: I expected. Recibí: I got.',
        ],
      },
      {
        titulo: 'Lo que ya probaste',
        codigo: `I have already restarted my computer.     # Ya he reiniciado mi ordenador.
I have already tried another browser.     # Ya he probado otro navegador.
I have tried turning it off.              # He probado a apagarlo.
She has already fixed the typo.           # Ella ya ha arreglado la errata.
We could not reproduce this error.        # No pudimos reproducir este error.`,
        subtitulos: [
          'Lo ya hecho: have already + participio.',
          'try cambia: tried. Y "probar a hacer algo" lleva el verbo en -ing.',
          'fix es arreglar: fixed. reproduce es reproducir un fallo.',
          'No puedo: I cannot + verbo + cosa.',
        ],
      },
      {
        titulo: 'Preguntar',
        codigo: `Do you have five minutes?                # ¿Tienes cinco minutos?
Could you send me a screenshot?          # ¿Podrías enviarme una captura?
Could you share your notes?              # ¿Podrías compartir tus notas?
Any idea why the build fails?            # ¿Alguna idea de por qué falla la compilación?
This happens every morning.              # Esto pasa cada mañana.`,
        subtitulos: [
          '¿Tienes...?: Do you have + lo que sea. "Un minuto" es a minute.',
          'share es compartir. Los registros de la aplicación son the logs.',
          'Any idea why + sujeto + verbo. En esa parte no se pone do ni does.',
          'happen es "pasar, ocurrir". Con this lleva -s.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I have already sent it.             # Bien. Mal: "I already have send it."
The link does not work.             # Bien. Mal: "The link not works."
Any idea why it is slow?            # Bien. Mal: "Any idea why is it slow?"`,
        subtitulos: [
          'El error más común: olvidar el auxiliar o ponerlo donde no va.',
          'Para negar en presente: does not + verbo sin -s.',
          'Después de why, dentro de "Any idea", va primero el sujeto.',
        ],
      },
    ],
    traza: {
      codigo: `I am trying to upload a photo, but I get a warning.
It happens every time I use my phone.
I have already cleared the cache.`,
      pasos: [
        { l: 1, m: [['intento', 'am trying to upload'], ['fallo', 'I get a warning']], nota: 'Primero qué intentas y qué sale.' },
        { l: 2, m: [['cuándo', 'every time'], ['dónde', 'on my phone']], nota: 'every time significa "cada vez que".' },
        { l: 3, m: [['ya hecho', 'have already cleared']], nota: 'Lo que ya probaste, para que no te lo repitan.' },
        { l: null, m: [['plantilla', 'intento, fallo, cuándo, probado']], nota: 'Con esos datos te pueden ayudar a la primera.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices "El filtro no funciona"?',
      opciones: ['The filter does not work.', 'The filter not work.', 'The filter does not works.'],
      correcta: 0,
      porque: [
        'Eso es: does not + work.',
        'Falta el auxiliar does.',
        'La -s ya la lleva does; work va sin ella.',
      ],
    },
    guiado: {
      enunciado: 'Completa el mensaje: intentas guardar, ya reiniciaste, se cierra al abrir la cámara y antes iba bien.',
      codigo: `I am ___ to save my profile.
I have already ___ it twice. (try)
It closes ___ I open the camera.
It was fine ___ yesterday.
___ idea why?`,
      huecos: [
        { ok: ['trying'], pista: '"Intentar" en -ing.' },
        { ok: ['tried'], pista: 'Participio de try: la y cambia.' },
        { ok: ['when', 'whenever'], pista: '"Cuando".' },
        { ok: ['before', 'until'], pista: '"Antes de".' },
        { ok: ['any'], pista: '"¿Alguna idea...?"' },
      ],
    },
  },

  'ing-escritura-4': {
    corto: 'La pull request',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: explicar qué hace tu cambio',
        codigo: `This PR adds a calendar to the home screen.     # Esta PR añade un calendario.
It also removes two old buttons.                # También quita dos botones viejos.
It fixes a problem with the menu.               # Arregla un problema del menú.
I have also updated the guide.                  # También he actualizado la guía.
The branch is ready for testing.                # La rama está lista para probar.`,
        subtitulos: [
          '"This PR" es una cosa, así que el verbo lleva -s: adds, fixes, removes.',
          'also es "también" y va antes del verbo, o entre have y el participio.',
          'Lo que ya hiciste: have + participio (added, updated).',
          '"Listo para" es ready for + nombre.',
        ],
      },
      {
        titulo: 'Secciones y comentarios',
        codigo: `How to run it                              # Cómo ejecutarlo
There is a missing comma on line three.    # Falta una coma en la línea tres.
nit: there is an extra space here.         # detalle: aquí sobra un espacio.
Could we split this file?                  # ¿Podríamos dividir este archivo?
Could we simplify this name?               # ¿Podríamos simplificar este nombre?`,
        subtitulos: [
          'Un título de sección: How to + verbo. test o try es probar.',
          '"Hay" una cosa: there is. nit es un detalle pequeño.',
          'Para proponer sin sonar brusco: Could we + verbo...?',
          'rename es renombrar y function es función.',
        ],
      },
      {
        titulo: 'Responder con educación',
        codigo: `Good point, I will add a test.                # Buen punto, añadiré una prueba.
Nice catch, thank you.                        # Bien visto, gracias.
This change breaks one test.                  # Este cambio rompe una prueba.
The update does not affect other pages.       # La actualización no afecta a otras páginas.
Reply when you can.                           # Responde cuando puedas.
Please take a look at my branch.              # Echa un vistazo a mi rama, por favor.`,
        subtitulos: [
          'Good catch o Good point significan "bien visto". Después: I will + verbo + it.',
          'break es romper. "No rompe nada": does not + verbo + anything.',
          'take a look es echar un vistazo. when you can es "cuando puedas".',
          'En inglés, you vale para "tú" y para "ustedes".',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `This PR changes the footer.         # Bien. Mal: "This PR change the footer."
There is a mistake in the title.    # Bien. Mal: "Is a mistake in the title."
It does not remove anything.        # Bien. Mal: "It does not remove nothing."`,
        subtitulos: [
          'El error más común: olvidar la -s después de This PR o It.',
          'En español "hay" va solo; en inglés es there is.',
          'En inglés no hay doble negación: not... anything.',
        ],
      },
    ],
    traza: {
      codigo: `This PR improves the checkout page.
I have also added a screenshot.
Could we review it today?`,
      pasos: [
        { l: 1, m: [['quién', 'This PR'], ['verbo', 'improves'], ['qué', 'the checkout page']], nota: 'Presente con -s para describir la PR.' },
        { l: 2, m: [['tiempo', 'have added'], ['también', 'also']], nota: 'also va entre have y added.' },
        { l: 3, m: [['propuesta', 'Could we'], ['verbo', 'review']], nota: 'Una propuesta amable, con could.' },
        { l: null, m: [['tono', 'claro y educado']], nota: 'Describe, avisa y pide. Sin órdenes secas.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué frase va bien en la descripción de una PR?',
      opciones: ['This PR add a login page.', 'This PR adds a login page.', 'This PR adding a login page.'],
      correcta: 1,
      porque: [
        'Falta la -s: This PR es una sola cosa.',
        'Eso es: This PR + verbo con -s.',
        'Con -ing haría falta "is" delante.',
      ],
    },
    guiado: {
      enunciado: 'Completa la PR: arregla el pie de página, añadiste imágenes, falta algo y pides opinión.',
      codigo: `This PR ___ the footer. (fix)
I have also ___ two images. (add)
___ is one thing I am not sure about.
___ we talk about it?
Good ___, I will change the title.`,
      huecos: [
        { ok: ['fixes'], pista: 'Con This PR el verbo lleva -es.' },
        { ok: ['added'], pista: 'Participio de add.' },
        { ok: ['there'], pista: 'La primera palabra de "hay".' },
        { ok: ['could', 'can', 'shall', 'should'], pista: 'La palabra para proponer: "¿Podríamos...?"' },
        { ok: ['catch', 'point', 'call', 'spot'], pista: '"Bien visto": una palabra como "atrapada" o "punto".' },
      ],
    },
  },

  'ing-escritura-5': {
    corto: 'Emails formales',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: motivo y petición',
        codigo: `I am writing to confirm our meeting.                  # Escribo para confirmar la reunión.
Please find attached the invoice.                     # Adjunto encontrará la factura.
Sorry for the delay.                                  # Perdón por el retraso.
I would appreciate it if you could confirm the date.  # Le agradecería que confirmara la fecha.
I look forward to meeting your team.                  # Quedo a la espera de conocer a su equipo.`,
        subtitulos: [
          'El motivo: I am writing to + verbo. Ese to significa "para".',
          'attached significa "adjunto". Perdón por: sorry for (o about).',
          'Pedir con mucha educación: I would appreciate it if you could (o would)...',
          'Después de look forward to el verbo va en -ing: meeting, hearing (de hear).',
        ],
      },
      {
        titulo: 'Seguimiento y cambios de fecha',
        codigo: `I am following up on my last email.                # Hago seguimiento a mi correo anterior.
I wanted to ask you about the contract.            # Quería preguntarle por el contrato.
Would it be possible to change the date?           # ¿Sería posible cambiar la fecha?
Can we move the call to Friday?                    # ¿Podemos pasar la llamada al viernes?
See you on Thursday.                               # Nos vemos el jueves.`,
        subtitulos: [
          'follow up es "hacer seguimiento". Con una persona: follow up with + persona.',
          '"Quería": I wanted to + verbo.',
          '"¿Sería posible...?": Would it be possible to + verbo...?',
          'move... to + día cambia algo de fecha. Thursday es jueves y Friday es viernes.',
        ],
      },
      {
        titulo: 'Malas noticias y cierre',
        codigo: `I am afraid we cannot attend.                  # Me temo que no podemos asistir.
The report will be ready tomorrow.             # El informe estará listo mañana.
The train arrived on time.                     # El tren llegó a tiempo.
I will let you know once the team decides.     # Le aviso cuando el equipo decida.
You need to book in advance.                   # Hay que reservar de antemano.
Do not hesitate to call me.                    # No dude en llamarme.`,
        subtitulos: [
          'I am afraid + frase suaviza una mala noticia. "No estará": will not be.',
          'on time es "a tiempo". "Te aviso": I will let you know; "en cuanto": as soon as.',
          'news son novedades. in advance es "de antemano".',
          'La despedida formal usa regards (saludos) con un adjetivo delante, como kind (amable) o best (mejores).',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I look forward to seeing you.          # Bien. Mal: "to see you"
I will tell you when I have time.      # Bien. Mal: "when I will have time"
If you have any doubts, contact us.    # Bien. Mal: "any doubt"`,
        subtitulos: [
          'El error más común: poner el verbo sin -ing después de look forward to.',
          'Después de when o as soon as no va will, aunque hables del futuro.',
          '"Si tiene preguntas": if you have any questions, en plural.',
        ],
      },
    ],
    traza: {
      codigo: `Dear Ms Rivera,
I am writing to ask about the training dates.
I would appreciate it if you could send me the plan.
I look forward to receiving your reply.`,
      pasos: [
        { l: 1, m: [['parte', 'saludo']], nota: 'Dear + Mr o Ms + apellido.' },
        { l: 2, m: [['motivo', 'I am writing to ask']], nota: 'Dices para qué escribes en la primera línea.' },
        { l: 3, m: [['petición', 'I would appreciate it if you could'], ['verbo', 'send']], nota: 'Después de could el verbo va solo.' },
        { l: 4, m: [['cierre', 'I look forward to'], ['forma', 'receiving (-ing)']], nota: 'Cierre formal. Debajo va la despedida y tu nombre.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es la forma correcta?',
      opciones: ['I look forward to meet you.', 'I look forward meeting you.', 'I look forward to meeting you.'],
      correcta: 2,
      porque: [
        'Después de look forward to va -ing.',
        'Falta to.',
        'Eso es: look forward to + verbo en -ing.',
      ],
    },
    guiado: {
      enunciado: 'Completa el correo: escribes para pedir un presupuesto, adjuntas una foto, te disculpas y cierras.',
      codigo: `I am writing ___ request a quote.
I have ___ a photo of the office.
Sorry ___ the short notice.
___ it be possible to visit us next week?
I look forward to ___ your answer. (receive)`,
      huecos: [
        { ok: ['to'], pista: '"Para" delante de un verbo.' },
        { ok: ['attached'], pista: 'Participio de "adjuntar".' },
        { ok: ['for', 'about'], pista: '"Perdón por".' },
        { ok: ['would'], pista: '"¿Sería...?"' },
        { ok: ['receiving'], pista: 'Después de look forward to, el verbo en -ing (se quita la e).' },
      ],
    },
  },

  'ing-escritura-6': {
    corto: 'Una semana entera',
    min: 12,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: lunes a miércoles',
        codigo: `This week I will be fixing the login screen.     # Esta semana arreglaré la pantalla de acceso.
The registration page needs a new design.        # La página de registro necesita un diseño.
fix: show a warning when the name is empty       # mostrar un aviso si falta el nombre
I am stuck with this query.                      # Estoy atascado con esta consulta.
Could you check it when you have time?           # ¿Podrías mirarlo cuando tengas tiempo?
It is fixed now, thank you.                      # Ya está arreglado, gracias.`,
        subtitulos: [
          'Plan de la semana: This week I am going to + verbo, o I will be + -ing. work on es trabajar en.',
          'form es formulario. "De registro": signup o registration. validation es validación.',
          'En el commit: add, show... el verbo solo. "Falta": is missing; error: an error.',
          'stuck es "atascado". "Un momento": a moment. "Ahora": now, normalmente al final.',
        ],
      },
      {
        titulo: 'Jueves: la pull request',
        codigo: `This PR adds a settings panel.              # Esta PR añade un panel de ajustes.
I have tested it on two browsers.           # La he probado en dos navegadores.
It does not change the login page.          # No cambia la página de acceso.
The home page loads fast.                   # La página de inicio carga rápido.
Please review the new colors.               # Por favor, revisen los colores nuevos.
It works on mobile and desktop.             # Funciona en móvil y en ordenador.`,
        subtitulos: [
          'This PR + verbo con -s. Lo ya hecho: I have + participio (tested).',
          'No hace algo: does not + verbo. home page es la página de inicio.',
          'Pedir revisión: Please + review (o check) + qué. "Validación del correo": email validation.',
          'El título de la PR dice add + qué + with + con qué.',
        ],
      },
      {
        titulo: 'Viernes: revisión y email',
        codigo: `Good idea, I have updated the text.          # Buena idea, he actualizado el texto.
She changed the title yesterday.             # Ella cambió el título ayer.
We could deploy it today.                    # Podríamos desplegarlo hoy.
I will merge the branch tomorrow.            # Mañana fusionaré la rama.
Our new website is live.                     # Nuestra web nueva está publicada.
Please let me know if you need more time.    # Avíseme si necesita más tiempo.
Have a great day.                            # Que tenga un gran día.`,
        subtitulos: [
          'change es cambiar: changed. "Ya" es already y va antes del verbo. merge es fusionar la rama.',
          'live o online significa "publicado, ya en internet". Buena noticia: I am happy to tell you that...',
          'Please let me know if... es "avíseme si...". "Preguntas": any questions.',
          'weekend es fin de semana. Para despedirte: Have a + adjetivo + momento. Y regards con best o kind.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `We can publish it today.            # Bien. Mal: "We can to publish it today."
Can we publish it today?            # La pregunta cambia el orden.
This week I am going to rest.       # Bien. Mal: "This week I go to rest."`,
        subtitulos: [
          'El error más común: usar el mismo tono y la misma forma en todas partes.',
          'Después de can va el verbo solo. Para preguntar, can va delante.',
          'Commit: orden corta. PR: This PR adds. Email: could, please y let me know.',
        ],
      },
    ],
    traza: {
      codigo: `This week I am going to update the profile page.
feat: add photo upload to the profile
This PR adds a button to change the photo.
Please let me know if the colors look good.`,
      pasos: [
        { l: 1, m: [['día', 'lunes'], ['tono', 'chat']], nota: 'Aviso de plan: am going to + verbo.' },
        { l: 2, m: [['día', 'martes'], ['tono', 'commit']], nota: 'Tipo, dos puntos y verbo base.' },
        { l: 3, m: [['día', 'jueves'], ['tono', 'PR']], nota: 'La PR describe con -s: adds.' },
        { l: 4, m: [['día', 'viernes'], ['tono', 'email']], nota: 'Al cliente, con educación: Please let me know.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es un buen título de commit?',
      opciones: ['I added the search page', 'feat: add the search page', 'This PR adds the search page'],
      correcta: 1,
      porque: [
        'Eso es un mensaje de chat, en pasado y con sujeto.',
        'Eso es: tipo y orden corta.',
        'Esa forma es para la descripción de la PR, no para el commit.',
      ],
    },
    guiado: {
      enunciado: 'Completa la semana: una duda, un atasco, la descripción de la PR, una prueba y el email al cliente.',
      codigo: `I have a question ___ the colors.
I am ___ on the server setup.
This PR ___ a contact page. (add)
I have ___ it on my phone. (test)
The new shop is ___.
___ regards, Marta`,
      huecos: [
        { ok: ['about', 'on', 'regarding'], pista: '"Sobre".' },
        { ok: ['stuck', 'blocked'], pista: '"Atascado".' },
        { ok: ['adds'], pista: 'Con This PR el verbo lleva -s.' },
        { ok: ['tested'], pista: 'Participio de test.' },
        { ok: ['live', 'online', 'published'], pista: '"Publicada, ya en internet".' },
        { ok: ['kind', 'best', 'warm'], pista: 'El adjetivo de la despedida: "amable" o "mejores".' },
      ],
    },
  },

  // ───────────── PALABRAS ─────────────
  'ing-palabras-1': {
    corto: 'Verbos de cada día',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: pocos verbos, muchas frases',
        codigo: `I drink water at night.                 # Bebo agua por la noche.
We have tea in the afternoon.           # Tomamos té por la tarde.
They have dinner at nine.               # Cenan a las nueve.
He eats lunch at his desk.              # Él almuerza en su mesa.
Can you give me the address?            # ¿Me das la dirección?
I want to buy a chair.                  # Quiero comprar una silla.`,
        subtitulos: [
          'have vale para tomar bebidas y para comer: have tea, have dinner.',
          'drink es beber y eat es comer.',
          'give es dar: give me + la cosa.',
          'buy o get sirven para comprar.',
        ],
      },
      {
        titulo: 'Moverse, cerrar y el pasado',
        codigo: `My brother gets home late.              # Mi hermano llega tarde a casa.
She arrives at work at eight.           # Ella llega al trabajo a las ocho.
Close the window, please.               # Cierra la ventana, por favor.
We saw a concert on Friday.             # Vimos un concierto el viernes.
I watched a series last night.          # Anoche vi una serie.
My grandma told me a secret.            # Mi abuela me contó un secreto.`,
        subtitulos: [
          '"Llegar" es get o arrive. Con home se dice get home, sin to.',
          'Con he o she el verbo en presente lleva -s: gets, arrives, comes.',
          'close o shut es cerrar.',
          'Pasados: see es saw, watch es watched, tell es told.',
        ],
      },
      {
        titulo: 'Verbos con compañía',
        codigo: `Keep walking.                                # Sigue caminando.
She is looking for her phone.                # Está buscando su teléfono.
We need to find out the price.               # Necesitamos averiguar el precio.
You do not need to wait.                     # No necesitas esperar.
You have to pay at the entrance.             # Tienes que pagar en la entrada.`,
        subtitulos: [
          'keep + verbo en -ing es "seguir haciendo".',
          'look for es buscar y find out es averiguar. Son dos palabras que van juntas.',
          'need to + verbo: necesitar. Para negar: do not need to o do not have to.',
          '"Mis llaves" es my keys y "la respuesta" es the answer.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I am looking for a job.         # Bien. Mal: "I am looking a job."
He told me the truth.           # Bien. Mal: "He said me the truth."
I have breakfast early.         # Bien. Mal: "I take breakfast early."`,
        subtitulos: [
          'El error más común: traducir el verbo palabra por palabra.',
          'look for no se separa del for: sin él, look no significa buscar.',
          'Aprende el verbo dentro de una frase, con su pasado.',
        ],
      },
    ],
    traza: {
      codigo: `Yesterday I got home at ten.
I had soup and saw the news.
Then I looked for my charger.`,
      pasos: [
        { l: 1, m: [['verbo', 'got (get)'], ['qué', 'home']], nota: 'get en pasado es got: "llegué".' },
        { l: 2, m: [['verbo', 'had (have)'], ['verbo', 'saw (see)']], nota: 'Dos pasados irregulares: had y saw.' },
        { l: 3, m: [['verbo', 'looked for'], ['significa', 'busqué']], nota: 'look for en pasado: looked for.' },
        { l: null, m: [['truco', 'verbo + pasado + frase']], nota: 'Apréndelos de tres en tres y se quedan.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices "Estoy buscando un banco"?',
      opciones: ['I am looking a bank.', 'I am looking for a bank.', 'I am finding out a bank.'],
      correcta: 1,
      porque: [
        'Falta for: look for es buscar.',
        'Eso es: am looking for + la cosa.',
        'find out es averiguar un dato, no buscar un lugar.',
      ],
    },
    guiado: {
      enunciado: 'Completa: das tu correo, compras pan, cuentas lo que viste ayer y sigues estudiando.',
      codigo: `I can ___ you my email.
I need to ___ some bread.
Yesterday we ___ a great match. (see)
Dad ___ us a story. (tell)
Keep ___.  (study)
I want to find ___ the time.`,
      huecos: [
        { ok: ['give'], pista: '"Dar".' },
        { ok: ['buy', 'get', 'purchase'], pista: '"Comprar".' },
        { ok: ['saw'], pista: 'Pasado irregular de see.' },
        { ok: ['told'], pista: 'Pasado irregular de tell.' },
        { ok: ['studying'], pista: 'Después de keep, el verbo en -ing.' },
        { ok: ['out'], pista: '"Averiguar": find y una palabra corta que significa "fuera".' },
      ],
    },
  },

  'ing-palabras-2': {
    corto: 'Adjetivos',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: en parejas de contrarios',
        codigo: `This hotel is expensive, but that one is cheap.   # caro y barato
I arrived early, but the bus was late.            # temprano y tarde
The first level is easy; the last one is hard.    # fácil y difícil
My glass is full and yours is empty.              # lleno y vacío
The street is noisy, but my room is quiet.        # ruidoso y tranquilo`,
        subtitulos: [
          'Aprende cada adjetivo junto a su contrario.',
          'Para "difícil" valen hard y difficult.',
          'quiet es tranquilo, sin ruido; silent es en silencio.',
          'El contrario de... se dice The opposite of...',
        ],
      },
      {
        titulo: 'Cómo te sientes y cómo son las cosas',
        codigo: `After the match I was exhausted.           # Acabé agotado.
At night the baby gets sleepy.             # Al bebé le entra sueño.
The speech was long and boring.            # El discurso fue largo y aburrido.
She is excited about her new job.          # Está ilusionada con su trabajo nuevo.
My boss is busy on Mondays.                # Mi jefe está ocupado los lunes.`,
        subtitulos: [
          'tired es cansado, sleepy con sueño y exhausted agotado.',
          'boring es lo que aburre; bored es cómo te sientes tú.',
          'excited about es "ilusionado con".',
          'busy es ocupado. "Muy" es very o really; so es "tan" o "muy" con énfasis.',
        ],
      },
      {
        titulo: 'Comparar',
        codigo: `Your car is bigger than mine.                 # Tu coche es más grande que el mío.
My bag is smaller than yours.                 # Mi bolso es más pequeño que el tuyo.
Trains are more comfortable than buses.       # Los trenes son más cómodos.
She is the best doctor in the hospital.       # Es la mejor médica del hospital.
There are good restaurants in this town.      # Hay buenos restaurantes en este pueblo.`,
        subtitulos: [
          'Adjetivo corto: + -er y than (que).',
          'Adjetivo largo: more + adjetivo + than.',
          'yours es "el tuyo / la tuya" y mine "el mío".',
          '"El mejor de la ciudad": the best + cosa + in + lugar. city es ciudad.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `This phone is smaller.           # Bien. Mal: "more small"
We have two new chairs.          # Bien. Mal: "two news chairs"
I am bored in this class.        # Bien. Mal: "I am boring." (significa "soy aburrido")`,
        subtitulos: [
          'El error más común: poner more delante de un adjetivo corto.',
          'El adjetivo va delante del nombre y no tiene plural.',
          'No confundas -ed (cómo te sientes) con -ing (lo que causa).',
        ],
      },
    ],
    traza: {
      codigo: `The new office is quieter than the old one.
Today I am really tired.
It is the cheapest cafe in the neighborhood.`,
      pasos: [
        { l: 1, m: [['adjetivo', 'quiet'], ['comparar', 'quieter than']], nota: 'Corto: se le añade -er y than.' },
        { l: 2, m: [['cuánto', 'really'], ['estado', 'tired'], ['cuándo', 'today']], nota: 'La palabra de intensidad va antes del adjetivo.' },
        { l: 3, m: [['superlativo', 'the cheapest'], ['dónde', 'in the neighborhood']], nota: '"El más..." de un lugar lleva the y después in.' },
        { l: null, m: [['orden', 'adjetivo delante del nombre']], nota: 'cheap, cheaper, the cheapest.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices "Mi mesa es más grande que la tuya"?',
      opciones: ['My desk is more big than yours.', 'My desk is bigger than yours.', 'My desk is bigger that yours.'],
      correcta: 1,
      porque: [
        'big es corto: se dice bigger, no more big.',
        'Eso es: bigger than yours.',
        '"Que" en comparaciones es than, no that.',
      ],
    },
    guiado: {
      enunciado: 'Completa los contrarios y la comparación.',
      codigo: `The shop is not cheap, it is ___.
The box is not full, it is ___.
Do not be late, be ___.
The film was not funny, it was ___.
A bike is slower ___ a car.
It is the ___ day of my life. (good)`,
      huecos: [
        { ok: ['expensive'], pista: 'El contrario de cheap.' },
        { ok: ['empty'], pista: 'El contrario de full.' },
        { ok: ['early'], pista: 'El contrario de late.' },
        { ok: ['boring', 'dull'], pista: '"Aburrida", lo que causa aburrimiento.' },
        { ok: ['than'], pista: '"Que" al comparar.' },
        { ok: ['best'], pista: 'El superlativo de good.' },
      ],
    },
  },

  'ing-palabras-3': {
    corto: 'Oficina y tecnología',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la oficina en frases',
        codigo: `Change your password every month.          # Cambia tu contraseña cada mes.
I sent you the file yesterday.             # Te envié el archivo ayer.
I added the event to my calendar.          # Añadí el evento a mi calendario.
We missed the deadline.                    # No llegamos a la fecha límite.
Send me the link to the video.             # Mándame el enlace del vídeo.
Our manager is on holiday.                 # Nuestro jefe está de vacaciones.`,
        subtitulos: [
          'password es contraseña y file es archivo.',
          'calendar, schedule y agenda sirven para la agenda.',
          'deadline es la fecha límite y link es el enlace.',
          'boss o manager es el jefe.',
        ],
      },
      {
        titulo: 'Aparatos y programas',
        codigo: `My headphones need to charge.              # Mis auriculares necesitan cargarse.
Download the new version.                  # Descarga la versión nueva.
This application is free.                  # Esta aplicación es gratis.
The screen is too bright.                  # La pantalla brilla demasiado.
I can share my notes.                      # Puedo compartir mis apuntes.
There is a new message.                    # Hay un mensaje nuevo.`,
        subtitulos: [
          'charge o recharge es cargar la batería.',
          'download es descargar; app es la forma corta de application.',
          'share es compartir y screen es pantalla. Para pedirlo: Can you + verbo...?',
          '"Hay un... nuevo": There is a new + cosa. update es actualización.',
        ],
      },
      {
        titulo: 'Hablar con el jefe',
        codigo: `You have to restart the computer.          # Tienes que reiniciar el ordenador.
I would like to ask for a day off.         # Quiero pedir un día libre.
She got a raise last month.                # Le subieron el sueldo el mes pasado.
The update takes ten minutes.              # La actualización tarda diez minutos.`,
        subtitulos: [
          '"Tienes que": you have to o you need to + verbo.',
          'ask for es pedir algo. "Quiero": I want to o I would like to.',
          'raise es un aumento de sueldo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Actually, I work from home.             # actually: "en realidad"
I currently work from home.             # currently: "actualmente"
The library is closed.                  # library: "biblioteca", no librería`,
        subtitulos: [
          'El error más común: los falsos amigos.',
          'actually no es "actualmente".',
          'library no es la tienda de libros: eso es bookshop o bookstore.',
        ],
      },
    ],
    traza: {
      codigo: `I forgot the link to the meeting.
Can you open your camera?
You need to install the update.`,
      pasos: [
        { l: 1, m: [['verbo', 'forgot'], ['qué', 'the link']], nota: 'forgot es el pasado de forget (olvidar).' },
        { l: 2, m: [['petición', 'Can you'], ['verbo', 'open']], nota: 'Pides con Can you + verbo.' },
        { l: 3, m: [['obligación', 'need to'], ['qué', 'the update']], nota: '"Tienes que" también se dice you need to.' },
        { l: null, m: [['truco', 'palabra + verbo']], nota: 'Guarda cada palabra con el verbo que la acompaña.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué significa "actually"?',
      opciones: ['Actualmente', 'En realidad', 'Activamente'],
      correcta: 1,
      porque: [
        'Eso es currently.',
        'Eso es: actually es "en realidad".',
        'Eso sería actively.',
      ],
    },
    guiado: {
      enunciado: 'Completa: entras con tu clave, guardas el archivo, miras la fecha límite y avisas de una actualización.',
      codigo: `Type your ___ to log in.
Please save the ___.
The ___ for this task is Monday.
My ___ approved my holidays.
I installed the latest ___ of this program.
You can ___ the game from the store.`,
      huecos: [
        { ok: ['password'], pista: '"Contraseña".' },
        { ok: ['file'], pista: '"Archivo".' },
        { ok: ['deadline'], pista: '"Fecha límite".' },
        { ok: ['boss', 'manager'], pista: '"Jefe".' },
        { ok: ['update', 'version'], pista: '"Actualización".' },
        { ok: ['download', 'get', 'install'], pista: '"Descargar".' },
      ],
    },
  },

  'ing-palabras-4': {
    corto: 'Tiempo, casa y viajes',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: días y horas',
        codigo: `Monday, Tuesday, Wednesday, Thursday.     # lunes, martes, miércoles, jueves
Friday, Saturday, Sunday.                 # viernes, sábado, domingo
We have class on Friday.                  # Tenemos clase el viernes.
Our holidays are in July.                 # Nuestras vacaciones son en julio.
The shop opens at nine.                   # La tienda abre a las nueve.
It is half past eight.                    # Son las ocho y media.`,
        subtitulos: [
          'Días y meses van con mayúscula.',
          'on para el día, in para el mes y at para la hora.',
          '"Y media" es half past + la hora.',
          'Para preguntar la hora se usa What time...?',
        ],
      },
      {
        titulo: 'La casa, las compras y el camino',
        codigo: `Put the juice in the fridge.               # Pon el zumo en la nevera.
The bus ride is very short.                # El viaje en autobús es muy corto.
The trip to the beach takes two hours.     # El viaje a la playa tarda dos horas.
I paid by card, not in cash.               # Pagué con tarjeta, no en efectivo.
Where is the bus stop?                     # ¿Dónde está la parada del autobús?
How much is the coffee?                    # ¿Cuánto cuesta el café?`,
        subtitulos: [
          'fridge es nevera. trip, journey o ride es un trayecto.',
          '"Con tarjeta": by card. "En efectivo": in cash.',
          '¿Dónde está...?: Where is + lugar. station es estación y train es tren.',
          '¿Cuánto cuesta...?: How much is + cosa. ticket es billete.',
        ],
      },
      {
        titulo: 'Cuándo pasó',
        codigo: `I arrived yesterday.                          # Llegué ayer.
She called the day before yesterday.          # Llamó anteayer.
I started this course three months ago.       # Empecé este curso hace tres meses.
They moved to a new flat last week.           # Se mudaron la semana pasada.`,
        subtitulos: [
          'yesterday es ayer; anteayer es "el día antes de ayer": the day before yesterday.',
          '"Hace" tres meses: three months ago. ago va al final.',
          'move es mudarse; en pasado, moved.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I met him two weeks ago.            # Bien. Mal: "ago two weeks"
The party is on Saturday.           # Bien. Mal: "in Saturday"
What time does it start?            # Bien. Mal: "What hour is it start?"`,
        subtitulos: [
          'El error más común: confundir in, on y at.',
          'ago va después de la cantidad de tiempo.',
          'La hora se pregunta con time, no con hour.',
        ],
      },
    ],
    traza: {
      codigo: `My exam is on Thursday at ten.
I will go by taxi because the trip is long.
I bought the tickets two days ago.`,
      pasos: [
        { l: 1, m: [['día', 'on Thursday'], ['hora', 'at ten']], nota: 'on con el día, at con la hora.' },
        { l: 2, m: [['cómo', 'by taxi'], ['qué', 'the trip']], nota: 'by + transporte, sin the ni a.' },
        { l: 3, m: [['pasado', 'bought'], ['hace', 'two days ago']], nota: 'ago cierra la frase.' },
        { l: null, m: [['regla', 'at hora, on día, in mes']], nota: 'Con esas tres ya sitúas cualquier cosa.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices "Hace una semana"?',
      opciones: ['ago a week', 'a week ago', 'since a week'],
      correcta: 1,
      porque: [
        'ago va detrás de la cantidad de tiempo.',
        'Eso es: cantidad + ago.',
        'since marca desde cuándo, no "hace".',
      ],
    },
    guiado: {
      enunciado: 'Completa: la cita es el miércoles, el curso en mayo, guardas la fruta y pagas.',
      codigo: `The appointment is ___ Wednesday.
The course starts ___ May.
The fruit is in the ___.
The day after Thursday is ___.
It is ___ past two. (y media)
I moved here a year ___.`,
      huecos: [
        { ok: ['on'], pista: 'La palabra para los días.' },
        { ok: ['in'], pista: 'La palabra para los meses.' },
        { ok: ['fridge', 'refrigerator'], pista: '"Nevera".' },
        { ok: ['Friday'], pista: 'El día que sigue al jueves.' },
        { ok: ['half'], pista: '"Media".' },
        { ok: ['ago'], pista: 'La palabra de "hace".' },
      ],
    },
  },

  'ing-palabras-5': {
    corto: 'Conectores',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: unir ideas',
        codigo: `It was late, so we took a taxi.                 # así que
Although he was nervous, he spoke well.         # aunque
Text me as soon as you get home.                # en cuanto
I did not go because I had a cold.              # porque
The flat is nice. However, it is far.           # sin embargo`,
        subtitulos: [
          'so es "así que" y because es "porque".',
          'although, though y even though significan "aunque".',
          'as soon as es "en cuanto"; después va en presente.',
          'however es "sin embargo": empieza frase y lleva coma después.',
        ],
      },
      {
        titulo: 'make, do, say, tell, lend',
        codigo: `I do the dishes after dinner.           # do: tareas
We all make mistakes.                   # make: crear o provocar algo
He said he was hungry.                  # say: sin persona detrás
He told us a joke.                      # tell: con persona detrás
Can I borrow your pen?                  # borrow: yo recibo prestado
My aunt lent me her bike.               # lend: alguien presta`,
        subtitulos: [
          'do se usa con tareas y trabajos; make cuando produces algo.',
          'say no lleva persona detrás; tell sí: told me, told us.',
          'lend es prestar y borrow es pedir prestado.',
          '"Los deberes" son homework y van con do.',
        ],
      },
      {
        titulo: 'En realidad, los dos, en vez de',
        codigo: `He looks young, but actually he is forty.        # en realidad
I have two cats and I love both.                 # los dos
Both of them sleep a lot.                        # los dos duermen mucho
I drink tea instead of coffee.                   # en vez de
She goes to work by bus.                         # en autobús
We stayed home instead of going out.             # en vez de salir`,
        subtitulos: [
          'actually es "en realidad" y suele ir al principio o antes del verbo.',
          'both es "los dos"; también both of them.',
          'instead of + cosa o + verbo en -ing.',
          'Los transportes llevan by: by bus, by car, by bike.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `She told me the news.                  # Bien. Mal: "She said me the news."
Although it is small, I like it.       # Bien. Mal: "Although it is small, but I like it."
I made a cake and I did the shopping.  # Cada uno con su verbo.`,
        subtitulos: [
          'El error más común: usar say con una persona detrás.',
          'Con although no se añade but.',
          'En español todo es "hacer"; en inglés eliges make o do.',
        ],
      },
    ],
    traza: {
      codigo: `Although the test was hard, I passed it.
I was happy, so I called my parents.
They both said they were proud.`,
      pasos: [
        { l: 1, m: [['conector', 'Although'], ['idea', 'contraste']], nota: 'Aunque algo era difícil, salió bien.' },
        { l: 2, m: [['conector', 'so'], ['idea', 'consecuencia']], nota: 'so introduce lo que pasó por eso.' },
        { l: 3, m: [['quiénes', 'They both'], ['verbo', 'said']], nota: 'said sin persona detrás.' },
        { l: null, m: [['conectores', 'although, so, because']], nota: 'Con ellos tus frases dejan de sonar sueltas.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál está bien?',
      opciones: ['Can you borrow me your charger?', 'Can you lend me your charger?', 'Can you lend to me of your charger?'],
      correcta: 1,
      porque: [
        'borrow es pedir prestado; "préstame" es lend.',
        'Eso es: lend me + la cosa.',
        'lend me va sin to ni of.',
      ],
    },
    guiado: {
      enunciado: 'Completa con el conector o el verbo correcto.',
      codigo: `I was thirsty, ___ I drank some water.
She is happy ___ she passed.
He ___ me the truth. (said / told)
Please ___ me a favor. (make / do)
Do not ___ noise. (make / do)
I walk ___ of taking the bus.`,
      huecos: [
        { ok: ['so'], pista: '"Así que".' },
        { ok: ['because', 'as', 'since'], pista: '"Porque".' },
        { ok: ['told'], pista: 'Hay persona detrás (me).' },
        { ok: ['do'], pista: '"Un favor" va con el verbo de las tareas.' },
        { ok: ['make'], pista: '"Ruido": algo que produces.' },
        { ok: ['instead'], pista: 'La primera palabra de "en vez de".' },
      ],
    },
  },

  'ing-palabras-6': {
    corto: 'Un día entero',
    min: 12,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la mañana',
        codigo: `She wakes up at six.                       # Se despierta a las seis.
He takes a bath at night.                  # Se da un baño por la noche.
The shower is broken.                      # La ducha está rota.
We need eggs and milk.                     # Necesitamos huevos y leche.
I catch the train near my house.           # Tomo el tren cerca de casa.
There is a lot of noise today.             # Hoy hay mucho ruido.
Turn on the light, please.                 # Enciende la luz, por favor.`,
        subtitulos: [
          'wake up es despertarse y get up es levantarse.',
          '"Darse una ducha o un baño": take (o have) a shower, a bath.',
          'El transporte se toma con take, catch o get. "Mucho tráfico": a lot of traffic.',
          'turn on o switch on es encender.',
        ],
      },
      {
        titulo: 'Oficina y comida',
        codigo: `I reply to messages quickly.                 # Respondo los mensajes rápido.
We have a meeting on Fridays.                # Tenemos reunión los viernes.
I agree with you.                            # Estoy de acuerdo contigo.
We need more time.                           # Necesitamos más tiempo.
I am thirsty, let us get a drink.            # Tengo sed, vamos a tomar algo.
The waiter brought the bill.                 # El camarero trajo la cuenta.`,
        subtitulos: [
          'reply to (o answer) es responder. "Correos" son emails.',
          '"Estoy de acuerdo" es I agree, sin am. "Datos" son data.',
          '"Tengo hambre" es I am hungry, con am. "Vamos a...": let us + verbo.',
          'bill o check es la cuenta.',
        ],
      },
      {
        titulo: 'La tarde y la noche',
        codigo: `I finish work at five.                          # Termino de trabajar a las cinco.
My internet is slow.                            # Mi internet va lento.
I am on my way to the office.                   # Voy de camino a la oficina.
What is for dinner?                             # ¿Qué hay de cena?
I listen to music before sleeping.              # Escucho música antes de dormir.
Although it was cold, we had a nice time.       # Aunque hacía frío, lo pasamos bien.`,
        subtitulos: [
          'finish es terminar; slow es lento.',
          'on my way es "de camino". "A casa" es home, sin to.',
          'read es leer. "Un poco": a little. before + verbo en -ing.',
          'night es noche: para despedirte al ir a dormir se dice good + night.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I am very hungry.                    # Bien. Mal: "I have hunger."
I agree with the idea.               # Bien. Mal: "I am agree."
I go home early.                     # Bien. Mal: "I go to home."`,
        subtitulos: [
          'El error más común: copiar "tengo" o "estoy" del español.',
          'agree ya es un verbo: no lleva am.',
          'home va sin to con go, get y on my way.',
        ],
      },
    ],
    traza: {
      codigo: `I get up early and take the metro.
At noon I am hungry, so I eat a salad.
At night I read before sleeping.`,
      pasos: [
        { l: 1, m: [['momento', 'mañana'], ['verbos', 'get up, take']], nota: 'Una rutina se cuenta en presente.' },
        { l: 2, m: [['momento', 'mediodía'], ['unión', 'so']], nota: 'so une el hambre con lo que haces.' },
        { l: 3, m: [['momento', 'noche'], ['orden', 'read before sleeping']], nota: 'Después de before, el verbo en -ing.' },
        { l: null, m: [['rutina', 'mañana, trabajo, casa']], nota: 'Presente simple y conectores: ese es tu día.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices "Estoy de acuerdo"?',
      opciones: ['I am agree.', 'I agree.', 'I have agreement.'],
      correcta: 1,
      porque: [
        'agree es un verbo; no se pone am.',
        'Eso es: sujeto + agree.',
        'Nadie lo dice así: se usa el verbo agree.',
      ],
    },
    guiado: {
      enunciado: 'Completa este día: despertar, encender, reunión, cuenta, camino a casa y noche.',
      codigo: `I ___ up at eight.
I ___ on the printer.
I have a ___ with my team.
We asked for the ___ after lunch.
I am on my ___ to the gym.
I make ___ at nine in the evening.
Good ___, sleep well.`,
      huecos: [
        { ok: ['wake', 'get'], pista: '"Despertarse" o "levantarse".' },
        { ok: ['turn', 'switch'], pista: '"Encender": un verbo que acompaña a on.' },
        { ok: ['meeting', 'call'], pista: '"Reunión".' },
        { ok: ['bill', 'check'], pista: '"La cuenta".' },
        { ok: ['way'], pista: '"De camino".' },
        { ok: ['dinner', 'supper'], pista: '"La cena".' },
        { ok: ['night'], pista: '"Noche".' },
      ],
    },
  },

  // ───────────── ENTREVISTA Y TRABAJO REMOTO ─────────────
  'ing-entrevista-1': {
    corto: 'Tell me about yourself',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: ahora, antes y después',
        codigo: `I am a graphic designer.                   # Soy diseñadora gráfica.
I work for a bank.                         # Trabajo para un banco.
I have been drawing for ten years.         # Dibujo desde hace diez años.
I studied marketing at college.            # Estudié marketing en la universidad.
I am looking for a new challenge.          # Busco un reto nuevo.`,
        subtitulos: [
          'Presente (qué eres), pasado (qué hiciste) y futuro (qué buscas).',
          'Delante de una profesión va a o an. work for o work at una empresa.',
          '"Desde hace": have been + -ing + for + cuánto tiempo.',
          'look for es buscar: I am looking for + lo que quieres.',
        ],
      },
      {
        titulo: 'Preposiciones pegadas',
        codigo: `She is good at teamwork.                  # Se le da bien trabajar en equipo.
I am interested in data.                  # Me interesan los datos.
He works in a hospital.                   # Trabaja en un hospital.
We live in Peru.                          # Vivimos en Perú.
I want to introduce my team.              # Quiero presentar a mi equipo.`,
        subtitulos: [
          'good at: se me da bien. interested in: me interesa.',
          'live in + ciudad o país. work in + sitio.',
          'introduce es presentar. "Presentarme" es introduce myself.',
          '"Permítame" se dice let me + verbo.',
        ],
      },
      {
        titulo: 'Detalles que te hacen destacar',
        codigo: `I currently live with my parents.              # Actualmente vivo con mis padres.
I love cooking.                                # Me encanta cocinar.
I work as a cook.                              # Trabajo como cocinero.
This is my first week as a tester.             # Es mi primera semana como probador.
She knows a lot about computer systems.        # Sabe mucho de sistemas.`,
        subtitulos: [
          'currently es "actualmente" y va antes del verbo.',
          'love + verbo en -ing (o love to + verbo).',
          '"Como" un puesto: as a + puesto. developer es desarrollador.',
          'job es empleo; systems son sistemas y university es universidad.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I am a nurse.                      # Bien. Mal: "I am nurse."
I am good at cooking.              # Bien. Mal: "I am good in cook."
I have been here for a month.      # Bien. Mal: "since a month"`,
        subtitulos: [
          'El error más común: elegir la preposición como en español.',
          'Después de una preposición, el verbo va en -ing.',
          'for + duración; since + momento en que empezó.',
        ],
      },
    ],
    traza: {
      codigo: `I am a teacher and I work at a school.
I studied history at university.
Now I am interested in programming.`,
      pasos: [
        { l: 1, m: [['ahora', 'I am a teacher'], ['dónde', 'at a school']], nota: 'Presente: lo que eres y dónde trabajas.' },
        { l: 2, m: [['antes', 'studied'], ['qué', 'history']], nota: 'Pasado simple para los estudios.' },
        { l: 3, m: [['después', 'am interested in'], ['qué', 'programming']], nota: 'Cierras con lo que buscas.' },
        { l: null, m: [['orden', 'presente, pasado, futuro']], nota: 'Un minuto, frases cortas.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo dices "Se me dan bien los números"?',
      opciones: ['I am good in numbers.', 'I am good at numbers.', 'I am good with at numbers.'],
      correcta: 1,
      porque: [
        'La expresión fija es good at.',
        'Eso es: good at + cosa.',
        'Sobra with: basta con at.',
      ],
    },
    guiado: {
      enunciado: 'Completa la presentación de Sofía, enfermera que quiere programar.',
      codigo: `I ___ a nurse.
I work ___ a clinic.
I have lived here ___ three years.
I am good ___ listening.
I am interested ___ technology.
I want to ___ my sister to you.`,
      huecos: [
        { ok: ['am'], pista: 'to be con I.' },
        { ok: ['at', 'in', 'for'], pista: '"En" o "para" un lugar de trabajo.' },
        { ok: ['for'], pista: '"Durante" una cantidad de tiempo.' },
        { ok: ['at'], pista: '"Se me da bien".' },
        { ok: ['in'], pista: '"Me interesa".' },
        { ok: ['introduce'], pista: 'El verbo "presentar".' },
      ],
    },
  },

  'ing-entrevista-2': {
    corto: 'Tu experiencia',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: con fecha o sin fecha',
        codigo: `Last month I built a landing page.           # El mes pasado construí una página.
I have built several landing pages.          # He construido varias.
In 2023 I maintained a school website.       # En 2023 mantuve la web de un colegio.
I have worked with Python.                   # He trabajado con Python.
I have never used Docker.                    # Nunca he usado Docker.`,
        subtitulos: [
          'Si dices cuándo: pasado simple (built).',
          'Si es experiencia sin fecha: have + participio.',
          'build es built, maintain es maintained, use es used.',
          'never va entre have y el participio.',
        ],
      },
      {
        titulo: 'Logros y responsabilidades',
        codigo: `We reduced the costs by ten percent.             # Bajamos los costes un diez por ciento.
She was in charge of the design.                 # Estaba a cargo del diseño.
He was responsible for support.                  # Era responsable del soporte.
I have one year of experience with SQL.          # Tengo un año de experiencia con SQL.
I learned a lot working with senior people.      # Aprendí mucho trabajando con veteranos.`,
        subtitulos: [
          '"Por la mitad" es by half. reduce es reducir.',
          'in charge of y responsible for: a cargo de, responsable de.',
          '"Experiencia con": experience with (o in).',
          'learned a lot + working: aprendí mucho trabajando. "En equipo": in a team.',
        ],
      },
      {
        titulo: 'Ejemplos y lo que te falta',
        codigo: `Can I give you some advice?               # ¿Puedo darle un consejo?
She works in testing.                     # Trabaja en pruebas.
Our data is in the cloud.                 # Nuestros datos están en la nube.
I have not tried that framework yet.      # Todavía no he probado ese framework.`,
        subtitulos: [
          '"¿Puedo...?": Can I (May I) + verbo. give you es darle.',
          'testing son las pruebas y cloud es la nube.',
          '"Todavía no": have not + participio... yet, y yet al final.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `I visited Quito last year.             # Bien. Mal: "I have visited Quito last year."
I have two years of experience.        # Bien. Mal: "I have two years experiencing."
I have not finished yet.               # Bien. Mal: "I yet not finished."`,
        subtitulos: [
          'El error más común: usar have con una fecha pasada.',
          'La experiencia es experience, y se tiene con have.',
          'yet va al final de la frase negativa.',
        ],
      },
    ],
    traza: {
      codigo: `At my previous job, I designed the mobile app.
I have worked with small and big teams.
I have not led a project yet.`,
      pasos: [
        { l: 1, m: [['cuándo', 'At my previous job'], ['tiempo', 'pasado simple']], nota: 'Hay un momento concreto: designed.' },
        { l: 2, m: [['cuándo', 'sin fecha'], ['tiempo', 'have worked']], nota: 'Experiencia en general.' },
        { l: 3, m: [['aún no', 'have not led'], ['final', 'yet']], nota: 'Dices lo que falta, sin esconderlo.' },
        { l: null, m: [['pregunta clave', '¿digo cuándo?']], nota: 'Si sí, pasado simple. Si no, have.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál está bien?',
      opciones: ['In 2022 I have joined a startup.', 'In 2022 I joined a startup.', 'In 2022 I join a startup.'],
      correcta: 1,
      porque: [
        'Con una fecha pasada no se usa have.',
        'Eso es: fecha + pasado simple.',
        'join está en presente y 2022 ya pasó.',
      ],
    },
    guiado: {
      enunciado: 'Completa la experiencia de Pablo.',
      codigo: `Last year I ___ a booking system. (build)
I have ___ with databases. (work)
I was ___ for the reports.
I have two years ___ experience with Excel.
I have not used Linux ___.`,
      huecos: [
        { ok: ['built'], pista: 'Pasado irregular de build.' },
        { ok: ['worked'], pista: 'Participio de work.' },
        { ok: ['responsible'], pista: '"Responsable".' },
        { ok: ['of'], pista: '"De": years ... experience.' },
        { ok: ['yet', 'before'], pista: '"Todavía", al final.' },
      ],
    },
  },
};
