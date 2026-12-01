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
};
