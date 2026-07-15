# Formato de un recorrido ("el video")

Cada reto tiene uno: **Mira** (animación en 4 capítulos) → **Entiende** (paso a paso y una pregunta) →
**Practica guiado** (huecos) → **Misión** (el reto). Cada archivo exporta `{ 'id-del-reto': entrada }`.
`pybase_a.js` es el ejemplo de referencia para Python.

## Reglas de contenido
- Todo en español sencillo, para alguien que no ha visto el tema. Frases cortas, comparaciones de la vida real.
- Enseña la idea que el reto necesita con un ejemplo **PARECIDO** (otro tema, otros nombres). **Nunca** la solución
  ni una parte copiada de ella que resuelva el reto.
- Debe bastar: quien vea el video, el paso a paso y haga la práctica tiene que poder resolver el reto.
- Dilo como en el trabajo cuando venga a cuento (por qué se hace así, qué pasa en producción).
- Nada inventado: si no estás seguro de cómo se comporta algo, usa un ejemplo más simple que sí sepas seguro.

## Entrada
```js
'sql-1': {
  corto: 'Filtrar con WHERE',   // nombre corto para "Tu camino"
  min: 6,                       // minutos
  ejemplos: ['doble(4)'],       // SOLO retos de Python que definen funciones o clases: llamadas del RETO (no del
                                //  ejemplo) que enseña "Ejecutar". Tienen que funcionar con la solución. Si no aplica, [].
  video: [                      // exactamente 4 capítulos, el 4º se titula 'El error más común'
    { titulo: 'La idea: ...', codigo: `...`, subtitulos: ['...', '...'] },   // 2 a 4 subtítulos
  ],
  traza: { codigo: `...`, notas: {...} }  // ver abajo
  quiz: { pregunta: '...', opciones: ['a', 'b', 'c'], correcta: 1, porque: ['...', '...', '...'] },
  guiado: { enunciado: '...', codigo: `... ___ ...`, huecos: [{ ok: ['x', 'y'], pista: '...' }] },
}
```

## traza: "Míralo funcionar, paso a paso"

### Retos en Python (lang `python`)
Python ejecuta el código y anota los pasos solo. Tú escribes 5 a 10 líneas y una nota por cada línea que se
ejecuta (las líneas `def`/`class` no cuentan) más `fin`:
```js
traza: { codigo: `x = 2\nprint(x * 3)`, notas: { 1: 'Guarda 2 en x.', 2: 'Multiplica y lo enseña.', fin: 'Fin.' } }
```
No uses `input()`, `random`, la hora, archivos ni red: tiene que dar siempre lo mismo.
- `quiz.expr` (opcional): expresión Python que se evalúa tras ejecutar `traza.codigo`; las 3 `opciones` son
  literales Python y solo `correcta` puede ser igual al resultado. Sin `expr`, la pregunta es libre.
- `guiado.comprueba` (**obligatorio**): expresión Python que da `True` si el código, relleno con la primera
  respuesta de cada hueco, hace lo prometido.

### Todo lo demás (java, javascript, sql, bash, yaml, hcl, dockerfile, json, markdown, texto, inglés)
Los pasos se escriben a mano. `l` = número de línea resaltada (desde 1, o `null` al final), `m` = lo que se va
sabiendo, como pares `[nombre, valor]`, `s` = lo que se ve en pantalla (opcional), `nota` = la explicación.
```js
traza: {
  codigo: `SELECT nombre FROM libros\nWHERE precio < 20;`,
  titulo: 'Léelo como lo lee la base de datos',   // opcional
  ayuda: 'Avanza y mira qué pasa en cada línea.', // opcional
  rotulo: 'Resultado hasta ahora',                // opcional: título del panel de la derecha
  pasos: [
    { l: 1, m: [['columnas', 'nombre']], nota: 'Primero elige de qué tabla y qué columnas.' },
    { l: 2, m: [['filas', '2 de 5']], nota: 'WHERE deja solo las baratas.' },
    { l: null, m: [['filas', '2']], s: 'Dune\nMomo', nota: 'Ese es el resultado.' },
  ],
}
```
- En JavaScript, `guiado.comprueba` (obligatorio si no hay pasos a mano; opcional con ellos) es una expresión JS.
  El código debe ser JS puro que corra en Node sin imports, DOM, React ni Express; si no, no pongas `comprueba`.
- En los demás lenguajes no pongas `comprueba` ni `expr`.
- Los huecos se comparan sin espacios (en inglés: sin mayúsculas ni puntuación final). Pon en `ok` todas las
  formas válidas (`"` y `'` ya son equivalentes).

## Inglés
- `codigo` son frases de ejemplo en inglés, una por línea; lo que va después de `#` es la traducción o la
  explicación y no se lee en voz alta. Los subtítulos, en español.
- Las frases de ejemplo tienen que ser **distintas** de las del reto (la prueba lo comprueba).
- En `traza`, cada paso desmonta una frase: `m` son las piezas (`[['sujeto', 'She'], ['verbo', 'works']]`).

## Comprobar
```
node scripts/revisa-recorrido.js src/contenido/retos/recorridos/TU_ARCHIVO.js
```
