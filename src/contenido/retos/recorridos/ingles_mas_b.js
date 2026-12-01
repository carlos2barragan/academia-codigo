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
};
