// El recorrido "Mira → Entiende → Practica guiado" de la ruta Diseño de código (dc-1 a dc-9).
// El formato está explicado en FORMATO.md. Todo usa un ejemplo PARECIDO al reto, nunca su solución.

module.exports = {
  'dc-1': {
    corto: 'Cada archivo en su sitio',
    min: 7,
    ejemplos: ['carpeta_para("test_pedidos.py")', 'carpeta_para("README.md")', 'carpeta_para("ventas.csv")', 'carpeta_para("pedidos.py")'],
    video: [
      {
        titulo: 'La idea: cajones con etiqueta',
        codigo: `album_viaje/
  leeme.txt    # explica el proyecto
  src/         # el código
  tests/       # las pruebas
  docs/        # los documentos
  config/      # los ajustes
  data/        # los datos`,
        subtitulos: [
          'En un proyecto limpio, cada tipo de archivo tiene su cajón.',
          'En el trabajo, quien llega nuevo encuentra las cosas sin preguntar a nadie.',
          'La regla se puede escribir como código: dado un nombre, ¿a qué carpeta va?',
        ],
      },
      {
        titulo: 'Mirar el principio y el final',
        codigo: `nombre = "foto_playa.jpg"

nombre.startswith("foto_")          # True
nombre.endswith(".jpg")             # True
nombre.endswith((".png", ".gif"))   # False
nombre.endswith((".png", ".jpg"))   # True`,
        subtitulos: [
          'startswith pregunta: ¿empieza así?',
          'endswith pregunta: ¿termina así? Sirve para mirar la extensión.',
          'Con una tupla (otro paréntesis dentro) preguntas por varias a la vez.',
        ],
      },
      {
        titulo: 'Primero lo especial',
        codigo: `ESPECIALES = {"portada.jpg", "firma.png"}

def album(nombre):
    if nombre in ESPECIALES:
        return "destacadas"
    if nombre.startswith("video_") or nombre.endswith("_clip.mp4"):
        return "videos"
    if nombre.endswith((".jpg", ".png")):
        return "fotos"
    return "otros"`,
        subtitulos: [
          'Los nombres especiales se guardan juntos y se miran los primeros.',
          'Con or basta con que se cumpla una de las dos condiciones.',
          'La última línea, sin if, recoge todo lo que no encajó.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: "portada.jpg" cae en la primera regla
if nombre.endswith(".jpg"):
    return "fotos"
if nombre == "portada.jpg":
    return "destacadas"`,
        subtitulos: [
          'El error más común: poner la regla general antes que la especial.',
          'Python sale en el primer return que se cumple y no mira lo demás.',
          'Otro clásico: olvidar el punto. endswith("py") también acepta "copy".',
        ],
      },
    ],
    traza: {
      codigo: `FIJOS = {"portada.jpg"}

def album(nombre):
    if nombre in FIJOS:
        return "destacadas"
    if nombre.endswith((".jpg", ".png")):
        return "fotos"
    return "otros"

print(album("portada.jpg"))
print(album("perro.png"))`,
      notas: {
        1: 'Crea un conjunto con los nombres especiales.',
        10: 'Llama a album con "portada.jpg".',
        4: '¿El nombre está en el conjunto de los especiales?',
        5: 'Sí: sale ya. La regla de .jpg ni se mira.',
        11: 'Segunda llamada, ahora con "perro.png".',
        6: 'No era especial. ¿Termina en .jpg o en .png?',
        7: 'Sí: devuelve "fotos".',
        fin: 'portada.jpg fue a "destacadas" porque su regla va primero.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve album("perro.gif")?',
      expr: 'album("perro.gif")',
      opciones: ['"fotos"', '"otros"', 'None'],
      correcta: 1,
      porque: [
        'No: .gif no está en la tupla (".jpg", ".png").',
        'Eso es: no encaja en ninguna regla y cae en el return del final.',
        'Habría salido None si faltara ese último return.',
      ],
    },
    guiado: {
      enunciado: 'Completa **estante(nombre)**: "leeme.txt" va a "entrada"; si empieza por "demo_", a "borradores"; si termina en .mp3 o .wav, a "musica"; lo demás, a "varios".',
      codigo: `ESPECIALES = {"leeme.txt"}

def estante(nombre):
    if nombre ___ ESPECIALES:
        return "entrada"
    if nombre.___("demo_"):
        return "borradores"
    if nombre.___((".mp3", ".wav")):
        return "musica"
    return "___"`,
      huecos: [
        { ok: ['in'], pista: 'La palabra que pregunta si algo está dentro de un conjunto.' },
        { ok: ['startswith'], pista: 'El método que pregunta si un texto empieza de cierta manera.' },
        { ok: ['endswith'], pista: 'El método que pregunta si un texto termina de cierta manera.' },
        { ok: ['varios'], pista: 'Mira en el enunciado adónde va todo lo demás.' },
      ],
      comprueba: '[estante(x) for x in ("leeme.txt", "demo_1.mp3", "gol.wav", "a.pdf")] == ["entrada", "borradores", "musica", "varios"]',
    },
  },
};
