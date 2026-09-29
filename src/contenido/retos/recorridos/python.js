// El recorrido "Mira → Entiende → Practica guiado" de los retos de la ruta de Python (py-1 a py-6).
// Todo usa un ejemplo PARECIDO al reto, nunca su solución. Los pasos de "Míralo funcionar" salen de ejecutar
// el ejemplo con Python (npm run trazas), por eso solo llevan notas por línea.

module.exports = {
  'py-1': {
    corto: 'Limpiar y dar la vuelta',
    min: 7,
    ejemplos: ['es_palindromo("Anita lava la tina")', 'es_palindromo("hola")', 'es_palindromo("¡Oso!")'],
    video: [
      {
        titulo: 'La idea: leer en un espejo',
        codigo: `palabra = "amor"
palabra[::-1]    # "roma"`,
        subtitulos: [
          'texto[::-1] lee el texto de atrás hacia delante.',
          'Entrega un texto nuevo; el original no cambia.',
          'Si un texto al revés es igual que al derecho, se lee igual en los dos sentidos.',
        ],
      },
      {
        titulo: 'Primero, limpiar',
        codigo: `numero = "55-1234 77"
"".join(c for c in numero if c.isdigit())   # "55123477"

"HOLA".lower()    # "hola"
"a".isalnum()     # True
"!".isalnum()     # False`,
        subtitulos: [
          'Se recorre carácter a carácter y se guardan solo los que sirven.',
          '"".join pega esos caracteres en un texto.',
          'isalnum pregunta si es letra o número: espacios y signos dan False.',
          'lower deja todo en minúsculas.',
        ],
      },
      {
        titulo: 'Comparar da True o False',
        codigo: `def es_reverso(a, b):
    return a.lower() == b.lower()[::-1]

es_reverso("Roma", "amor")   # True
es_reverso("casa", "saco")   # False`,
        subtitulos: [
          '== pregunta si dos textos son iguales.',
          'La comparación ya es True o False: se puede devolver tal cual.',
          'No hace falta ningún if.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `"Ana" == "Ana"[::-1]     # False: "A" no es "a"
"a la" == "a la"[::-1]   # False: el espacio estorba

texto.lower()            # mal: el resultado se pierde
texto = texto.lower()    # bien`,
        subtitulos: [
          'El error más común: comparar sin limpiar antes.',
          'Para Python, mayúsculas, espacios y signos cuentan.',
          'Los métodos de texto devuelven uno nuevo: guárdalo.',
        ],
      },
    ],
    traza: {
      codigo: `clave = "A-9 b"
limpia = ""
for c in clave:
    if c.isalnum():
        limpia += c.lower()
al_reves = limpia[::-1]
print(al_reves)`,
      notas: {
        1: 'Una clave con mayúscula, guion y espacio.',
        2: 'Empezamos con un texto vacío donde juntar lo que sirve.',
        3: 'c toma un carácter de la clave en cada vuelta.',
        4: '¿Este carácter es letra o número? El guion y el espacio dicen que no.',
        5: 'Sí lo es: se añade en minúscula al final de limpia.',
        6: 'Se da la vuelta al texto ya limpio.',
        7: 'Se imprime el resultado al revés.',
        fin: 'Fin. Primero se limpió y después se dio la vuelta.',
      },
    },
    quiz: {
      pregunta: '¿Qué texto queda en al_reves?',
      expr: 'al_reves',
      opciones: ['"b9a"', '"b 9-A"', '"a9b"'],
      correcta: 0,
      porque: [
        'Eso es: limpia vale "a9b" y al darle la vuelta queda "b9a".',
        'Esa sería la clave original al revés, sin limpiar.',
        'Ese es limpia, antes de darle la vuelta.',
      ],
    },
    guiado: {
      enunciado: 'Completa **es_reverso(a, b)**: True si b es a escrita al revés, sin importar mayúsculas, espacios ni signos.',
      codigo: `def solo_utiles(texto):
    limpio = ""
    for c in texto:
        if c.___():
            limpio += c.___()
    return limpio

def es_reverso(a, b):
    return solo_utiles(a) == solo_utiles(b)___`,
      huecos: [
        { ok: ['isalnum', 'isalpha'], pista: 'Pregunta si el carácter es letra o número.' },
        { ok: ['lower', 'casefold'], pista: 'Pasa a minúsculas.' },
        { ok: ['[::-1]'], pista: 'El corte con paso -1 da la vuelta al texto.' },
      ],
      comprueba: 'es_reverso("¡Roma!", "A m o r") and es_reverso("sol", "los.") and not es_reverso("casa", "saco")',
    },
  },
};
