// Python paso a paso: la primera ruta para quien nunca ha programado.
// Cada reto enseña UNA sola cosa y se ejecuta con pruebas reales (ver tests_pybase.js).
// Las pistas van de menos a más: la última casi da la línea que falta.

const track = {
  id: 'pybase', name: 'Python paso a paso', lang: 'python', color: '#FFD23F',
  blurb: 'Veinte retos diminutos: de tu primer return a listas, texto y diccionarios.',
  levels: { 1: 'Primeros pasos', 2: 'Decisiones', 3: 'Bucles y listas', 4: 'Texto y diccionarios' },
};

const challenges = [
  // ───── Primeros pasos: variables, operaciones y return ─────
  {
    id: 'pb-1', track: 'pybase', level: 1, lesson: 'l-fund-variables', title: 'Tu primer return: saludar',
    brief: `Completa **saludo(nombre)** para que devuelva el texto **"Hola, "** seguido del nombre.

Ejemplo: saludo("Ana") → "Hola, Ana"

Recuerda: usa **return**, no print. Las pruebas miran lo que devuelves.`,
    starter: `def saludo(nombre):
    # Devuelve "Hola, " + el nombre.
    # Puedes unir textos con +  o usar una f-string: f"Hola, {nombre}"
    pass
`,
    solution: `def saludo(nombre):
    return f"Hola, {nombre}"
`,
    checks: [
      [/def\s+saludo\s*\(\s*\w+\s*\)/, 'Función saludo', 'No cambies la primera línea: def saludo(nombre):'],
      [/return\s+/, 'Usas return', 'Escribe return delante del resultado.', 2],
      [/f["']Hola|["']Hola,?\s*["']\s*\+/, 'Construyes el saludo', 'Une "Hola, " con el nombre usando + o una f-string.'],
    ],
    hints: [
      'Dentro de la función, la variable nombre ya tiene el valor que te pasan (por ejemplo, "Ana").',
      'Para unir dos textos se usa +: "Hola, " + nombre',
      'La línea que falta es: return "Hola, " + nombre (sustituye a pass).',
    ],
    learn: ['Qué hace return', 'Unir textos con + y f-strings'],
    search: ['"python f-string"', 'docs.python.org/es/3/tutorial/introduction.html'],
  },
  {
    id: 'pb-2', track: 'pybase', level: 1, lesson: 'l-fund-variables', title: 'Operar con números: el doble',
    brief: `Completa **doble(n)** para que devuelva el número multiplicado por 2.

Ejemplos: doble(4) → 8, doble(-3) → -6, doble(0) → 0`,
    starter: `def doble(n):
    # Multiplica con *  y devuelve el resultado con return.
    pass
`,
    solution: `def doble(n):
    return n * 2
`,
    checks: [
      [/def\s+doble\s*\(\s*\w+\s*\)/, 'Función doble', 'No cambies la primera línea: def doble(n):'],
      [/return\s+/, 'Usas return', 'Devuelve el resultado con return.', 2],
      [/\*\s*2|2\s*\*|\+\s*\w+/, 'Multiplicas por 2', 'El doble de n es n * 2.'],
    ],
    hints: ['En Python se multiplica con *.', 'return n * 2'],
    learn: ['Operadores aritméticos'],
    search: ['"python operadores aritméticos"'],
  },
  {
    id: 'pb-3', track: 'pybase', level: 1, lesson: 'l-fund-funciones', title: 'Dos parámetros: área de un rectángulo',
    brief: `Completa **area_rectangulo(base, altura)** para que devuelva base por altura.

Ejemplos: area_rectangulo(3, 4) → 12, area_rectangulo(10, 0) → 0

Esta función recibe **dos** datos. Dentro de ella puedes usar los dos nombres.`,
    starter: `def area_rectangulo(base, altura):
    # Guarda el resultado en una variable y devuélvela:
    # area = ...
    # return area
    pass
`,
    solution: `def area_rectangulo(base, altura):
    area = base * altura
    return area
`,
    checks: [
      [/def\s+area_rectangulo\s*\(\s*\w+\s*,\s*\w+\s*\)/, 'Función con dos parámetros', 'No cambies la primera línea: def area_rectangulo(base, altura):'],
      [/return\s+/, 'Usas return', 'Devuelve el área con return.', 2],
      [/\w+\s*\*\s*\w+/, 'Multiplicas base por altura', 'El área es base * altura.'],
    ],
    hints: ['Crea una variable: area = base * altura', 'Después: return area'],
    learn: ['Funciones con varios parámetros', 'Variables locales'],
    search: ['"python funciones parámetros"'],
  },
];

module.exports = { track, challenges };
