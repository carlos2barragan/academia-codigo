// Lecciones visuales del curso Fundamentos (1 de 2): variables, bloques, bucles y funciones.
// El formato está explicado en leccion-visual.js. Las salidas son reales: pruebas/leccion-visual.test.js ejecuta cada código.
(() => {
  'use strict';
  const { dato, proceso, casillas, pregunta } = (typeof module !== 'undefined' ? require('./leccion-visual') : window.LeccionVisual).piezas;
  const py = (texto) => [{ archivo: 'programa.py', lenguaje: 'python', texto }];
  const base = { lectura: true, columna: 'Código' };
  const MEMORIA = 'Memoria del programa';

  // ── Variables ───────────────────────────────────────────
  const variables = {
    ...base, archivo: 'variables', titulo: 'Variables, tipos y print',
    gancho: '¿Dónde guarda un programa lo que tiene que recordar?',
    intro: 'En cajas con nombre. Vas a ver cómo se crean, cómo cambian y qué pasa cuando guardas texto en lugar de un número.',
    modulos: [
      {
        id: 'guardar', titulo: 'Guardar un dato', corto: 'Guardar', marco: MEMORIA,
        explicacion: 'Una variable es una caja con una etiqueta. El signo `=` mete un valor en la caja. Después usas la etiqueta para recuperar lo que hay dentro.',
        clave: 'El signo `=` guarda. No pregunta si dos cosas son iguales.',
        codigo: py('nombre = "Ana"\nedad = 30\nprint(nombre)\nprint(edad)'),
        pasos: [
          { linea: 1, explicacion: 'Python crea la caja `nombre` y guarda el texto Ana. Las comillas indican que es texto.', poner: { nombre: dato('nombre', '"Ana"', 0) }, foco: ['nombre'] },
          { linea: 2, explicacion: 'Crea otra caja, `edad`, con el número 30. Los números van sin comillas.', poner: { edad: dato('edad', 30, 1) }, foco: ['edad'] },
          { linea: 3, explicacion: '`print` busca la caja `nombre` y muestra su contenido. Las comillas no salen en pantalla.', poner: { pantalla: proceso('print', 'muestra Ana', 2) }, foco: ['nombre', 'pantalla'], salida: 'Ana' },
          { linea: 4, explicacion: 'Ahora muestra `edad`. Las dos cajas siguen guardadas: leer un valor no lo gasta.', poner: { pantalla: { sub: 'muestra 30' } }, foco: ['edad', 'pantalla'], salida: '30' },
        ],
        error: {
          malo: 'nombre = Ana', mensaje: "NameError: name 'Ana' is not defined",
          causa: 'sin comillas, Python cree que `Ana` es otra variable y no la encuentra.',
          solucion: 'pon el texto entre comillas:', codigo: 'nombre = "Ana"',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'programa.py',
          enunciado: 'Guarda el texto `Cali` en la variable `ciudad` y el número `2` en la variable `hermanos`. Después muestra `ciudad` en pantalla.',
          pista: 'Son tres líneas: dos con `=` y una con `print(...)`. Solo el texto lleva comillas.',
          solucion: 'ciudad = "Cali"\nhermanos = 2\nprint(ciudad)', logro: 'Ya sabes guardar datos y mirarlos.',
          pruebas: [
            { texto: '`ciudad` guarda el texto Cali', expr: 'ciudad', espera: "'Cali'", aviso: 'Revisa `ciudad`: va con comillas y con la C mayúscula.' },
            { texto: '`hermanos` guarda el número 2', expr: 'hermanos', espera: '2', aviso: 'Revisa `hermanos`: es un número, así que no lleva comillas.' },
            { texto: 'La ciudad sale en pantalla', salida: /^Cali$/m, aviso: 'Falta mostrarla con `print(ciudad)`.' },
          ],
        },
        hoja: [['nombre = valor', 'Guarda un valor en una variable.', 'edad = 30'], ['print(valor)', 'Muestra un valor en pantalla.', 'print(edad)']],
      },
      {
        id: 'cambiar', titulo: 'Cambiar una variable', corto: 'Cambiar', marco: MEMORIA,
        explicacion: 'Una caja solo guarda un valor a la vez. Si guardas otro, el anterior desaparece. Es como el marcador de un partido: se borra el número viejo y se escribe el nuevo.',
        clave: 'Primero se calcula la parte derecha del `=`; después se guarda en la izquierda.',
        codigo: py('puntos = 0\npuntos = puntos + 10\npuntos += 5\nprint(puntos)'),
        pasos: [
          { linea: 1, explicacion: 'El marcador empieza en 0.', poner: { puntos: dato('puntos', 0, 1) }, foco: ['puntos'] },
          { linea: 2, explicacion: 'Python calcula primero la derecha: lee `puntos`, que vale 0, y le suma 10.', poner: { cuenta: proceso('0 + 10', 'se calcula antes', 0) }, foco: ['cuenta'] },
          { linea: 2, explicacion: 'Luego guarda el resultado en la misma caja. El 0 ya no existe.', poner: { puntos: { texto: '10' } }, flechas: [{ de: 'cuenta', a: 'puntos', texto: 'guarda', fluye: true }], foco: ['puntos'] },
          { linea: 3, explicacion: '`+=` hace lo mismo en corto: toma el 10, suma 5 y guarda 15.', poner: { cuenta: { texto: '10 + 5' }, puntos: { texto: '15' } }, foco: ['cuenta', 'puntos'] },
          { linea: 4, explicacion: '`print` muestra el último valor guardado.', quitar: ['cuenta'], foco: ['puntos'], salida: '15' },
        ],
        error: {
          malo: 'puntos = 10\nprint(punto)', mensaje: "NameError: name 'punto' is not defined",
          causa: 'la etiqueta no coincide: creaste `puntos` y buscas `punto`. También cuentan las mayúsculas.',
          solucion: 'escribe el nombre igual en todas partes:', codigo: 'puntos = 10\nprint(puntos)',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'python', archivo: 'vidas.py',
          enunciado: 'El jugador pierde una vida y debería quedarse con 2, pero este programa sigue mostrando 3. Encuentra la línea que no hace nada útil y corrígela.',
          inicial: 'vidas = 3\nvidas - 1\nprint(vidas)',
          pista: 'La línea 2 hace la resta, pero ¿dónde guarda el resultado?',
          solucion: 'vidas = 3\nvidas = vidas - 1\nprint(vidas)', logro: 'Calcular no basta: hay que guardar el resultado.',
          pruebas: [
            { texto: 'La partida empieza con 3 vidas', patron: /^vidas\s*=\s*3\s*$/m, aviso: 'Deja la primera línea como estaba: `vidas = 3`.' },
            { texto: '`vidas` termina valiendo 2', expr: 'vidas', espera: '2', aviso: 'La resta se calcula, pero su resultado se pierde.' },
            { texto: 'Sale 2 en pantalla', salida: /^2$/m, aviso: 'Muestra el valor final con `print(vidas)`.' },
          ],
        },
        hoja: [['x = x + 1', 'Suma 1 y guarda el resultado.', 'puntos = puntos + 1'], ['x += 1', 'Lo mismo, en corto. También hay -=, *= y /=.', 'vidas -= 1']],
      },
      {
        id: 'tipos', titulo: 'Texto o número', corto: 'Tipos', marco: MEMORIA,
        explicacion: 'Cada valor tiene un tipo, y el tipo decide qué hacen los signos. `"5"` es el dibujo de un cinco; `5` es la cantidad. Con el dibujo no puedes hacer cuentas.',
        clave: '`int()` convierte texto en número y `str()` convierte un número en texto.',
        codigo: py('texto = "5"\nnumero = 5\nprint(texto * 3)\nprint(numero * 3)\nprint(int(texto) + numero)'),
        pasos: [
          { linea: 1, explicacion: 'Lleva comillas, así que es texto: su tipo es `str`.', poner: { texto: dato('texto · str', '"5"', 0, 0, 2) }, foco: ['texto'] },
          { linea: 2, explicacion: 'Sin comillas es un número entero: su tipo es `int`.', poner: { numero: dato('numero · int', 5, 0, 1, 2) }, foco: ['numero'] },
          { linea: 3, explicacion: 'Con texto, `* 3` lo repite tres veces.', poner: { r: proceso('"555"', 'texto repetido', 1) }, flechas: [{ de: 'texto', a: 'r', texto: '* 3', fluye: true }], foco: ['texto', 'r'], salida: '555' },
          { linea: 4, explicacion: 'Con un número, `* 3` multiplica.', poner: { r: { texto: '15', sub: 'multiplicación' } }, flechas: [{ de: 'numero', a: 'r', texto: '* 3', fluye: true }], foco: ['numero', 'r'], salida: '15' },
          { linea: 5, explicacion: '`int(texto)` da el número 5. Ahora sí se puede sumar.', poner: { r: { texto: '10', sub: '5 + 5' } }, flechas: [{ de: 'texto', a: 'r', texto: 'int()', fluye: true }, { de: 'numero', a: 'r', fluye: true }], foco: ['r'], salida: '10' },
        ],
        error: {
          malo: 'total = "5" + 5', mensaje: 'TypeError: can only concatenate str (not "int") to str',
          causa: 'mezclas texto y número con `+`, y Python no adivina si quieres unir o sumar.',
          solucion: 'convierte antes de sumar:', codigo: 'total = int("5") + 5',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'precio.py',
          enunciado: 'El precio llega como texto. Crea la variable `doble` con el doble de ese precio, **como número**, sin cambiar la primera línea.',
          inicial: 'precio = "12"\n', pista: 'Convierte `precio` con `int(...)` y multiplica el resultado por 2.',
          solucion: 'precio = "12"\ndoble = int(precio) * 2', logro: 'Convertir primero, calcular después.',
          pruebas: [
            { texto: '`precio` sigue siendo el texto "12"', expr: 'precio', espera: "'12'", aviso: 'No cambies la primera línea.' },
            { texto: '`doble` vale 24', expr: 'doble', espera: '24', aviso: 'Si obtienes `\'1212\'`, has repetido el texto en lugar de multiplicar.' },
          ],
        },
        hoja: [['int(texto)', 'Convierte texto en número entero.', 'int("5")'], ['str(numero)', 'Convierte un número en texto.', 'str(5)'], ['type(valor)', 'Dice de qué tipo es un valor.', 'type("5")']],
      },
      {
        id: 'fstring', titulo: 'Frases con variables', corto: 'f-strings', marco: MEMORIA,
        explicacion: 'Una f-string es una frase con huecos. Pones una `f` delante de las comillas y las variables entre llaves. Funciona como una carta modelo en la que solo cambian los nombres.',
        clave: 'Sin la `f` delante, las llaves salen tal cual.',
        codigo: py('nombre = "Ana"\nedad = 30\nprint(f"{nombre} tiene {edad} años")\nprint(f"En 10 años: {edad + 10}")'),
        pasos: [
          { linea: 1, explicacion: 'Guardamos el nombre.', poner: { nombre: dato('nombre', '"Ana"', 0, 0, 2) }, foco: ['nombre'] },
          { linea: 2, explicacion: 'Y la edad.', poner: { edad: dato('edad', 30, 0, 1, 2) }, foco: ['edad'] },
          { linea: 3, explicacion: 'Python cambia cada hueco por el valor de su variable. No hace falta convertir el número a texto.', poner: { frase: proceso('Ana tiene 30 años', 'frase completa', 1) }, flechas: [{ de: 'nombre', a: 'frase', fluye: true }, { de: 'edad', a: 'frase', fluye: true }], foco: ['frase'], salida: 'Ana tiene 30 años' },
          { linea: 4, explicacion: 'Dentro de las llaves también caben cuentas. `edad` no cambia: solo se usa.', poner: { frase: { texto: 'En 10 años: 40', sub: '30 + 10' } }, flechas: [{ de: 'edad', a: 'frase', fluye: true }], foco: ['edad', 'frase'], salida: 'En 10 años: 40' },
        ],
        error: {
          malo: 'edad = 30\nprint("Tengo " + edad)', mensaje: 'TypeError: can only concatenate str (not "int") to str',
          causa: 'el signo `+` no une un texto con un número.', solucion: 'usa una f-string, que lo convierte por ti:', codigo: 'edad = 30\nprint(f"Tengo {edad}")',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'python', archivo: 'etiqueta.py',
          enunciado: 'La etiqueta debería decir `Pan cuesta 4 euros`, pero salen las llaves. Corrígela sin escribir a mano ni Pan ni 4 en la frase.',
          inicial: 'producto = "Pan"\nprecio = 4\nprint("{producto} cuesta {precio} euros")',
          pista: 'Falta una sola letra, justo antes de las comillas.',
          solucion: 'producto = "Pan"\nprecio = 4\nprint(f"{producto} cuesta {precio} euros")', logro: 'Una letra cambia todo el resultado.',
          pruebas: [
            { texto: 'La frase usa las dos variables', patron: /\{\s*producto\s*\}[\s\S]*\{\s*precio\s*\}/, aviso: 'Deja las variables entre llaves: `{producto}` y `{precio}`.' },
            { texto: 'Sale `Pan cuesta 4 euros`', salida: /^Pan cuesta 4 euros$/m, aviso: 'Python todavía no rellena los huecos: mira qué falta antes de las comillas.' },
          ],
        },
        hoja: [['f"texto {variable}"', 'Mete valores dentro de una frase.', 'f"Hola {nombre}"'], ['f"{numero:.2f}"', 'Muestra un número con dos decimales.', 'f"{3.14159:.2f}"']],
      },
    ],
    quiz: [
      pregunta('¿Qué hace `edad = 30`?', 1, [['Pregunta si edad es 30', 'Para comparar se usa `==`.'], ['Guarda 30 en edad', 'Un solo `=` guarda.'], ['Muestra 30 en pantalla', 'Para mostrar hace falta `print`.']]),
      pregunta('¿Qué muestra `print("2" * 3)`?', 2, [['6', 'Eso sería con el número 2, sin comillas.'], ['Un error', 'Repetir texto está permitido.'], ['222', 'El texto se repite tres veces.']]),
      pregunta('Si `x` vale 4, ¿cuánto vale después de escribir solo `x + 1`?', 0, [['4', 'La suma se calcula, pero no se guarda.'], ['5', 'Para eso hay que escribir `x = x + 1`.'], ['Nada: x se borra', 'Leer una variable no la borra.']]),
    ],
  };

  // ── Bloques y decisiones ────────────────────────────────
  const bloques = {
    ...base, archivo: 'decisiones', titulo: 'Bloques y decisiones con if',
    gancho: '¿Cómo elige un programa qué camino tomar?',
    intro: 'Hace una pregunta que solo admite dos respuestas: `True` o `False`. Según la respuesta, ejecuta un bloque o se lo salta.',
    modulos: [
      {
        id: 'si', titulo: 'if y else: dos caminos', corto: 'if / else', marco: 'Camino del programa',
        explicacion: 'Un `if` es un cruce de caminos. Si la condición se cumple, el programa entra en su bloque; si no, va al de `else`. El bloque son las líneas que empiezan 4 espacios más adentro.',
        clave: 'La sangría decide qué líneas pertenecen al `if`.',
        codigo: py('edad = 20\nif edad >= 18:\n    print("Puede pasar")\nelse:\n    print("No puede pasar")\nprint("Fin")'),
        pasos: [
          { linea: 1, explicacion: 'Guardamos la edad.', poner: { edad: dato('edad', 20, 0) }, foco: ['edad'] },
          {
            linea: 2, explicacion: 'Python compara: ¿20 es mayor o igual que 18? La respuesta es `True`.',
            poner: { pregunta: proceso('20 >= 18', 'True', 1), si: dato('si es True', 'Puede pasar', 2, 0, 2), no: dato('si es False', 'No puede', 2, 1, 2, 'apagado') },
            flechas: [{ de: 'edad', a: 'pregunta' }], foco: ['pregunta'],
          },
          { linea: 3, explicacion: 'Como es `True`, entra en el primer bloque.', poner: { si: { estado: 'bien' } }, flechas: [{ de: 'pregunta', a: 'si', texto: 'True', fluye: true }], foco: ['si'], salida: 'Puede pasar' },
          { linea: 6, explicacion: 'Se salta el `else` y sigue por la primera línea sin sangría. Esta se ejecuta siempre.', poner: { fin: dato('siempre', 'Fin', 3) }, flechas: [{ de: 'pregunta', a: 'si' }, { de: 'si', a: 'fin', fluye: true }], foco: ['fin'], salida: 'Fin' },
        ],
        error: {
          malo: 'edad = 20\nif edad >= 18:\nprint("Puede pasar")', mensaje: "IndentationError: expected an indented block after 'if' statement on line 2",
          causa: 'la línea que va debajo del `if` no está sangrada, así que el `if` se queda sin bloque.',
          solucion: 'mete la línea 4 espacios (tecla Tab):', codigo: 'edad = 20\nif edad >= 18:\n    print("Puede pasar")',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'envio.py',
          enunciado: 'Completa el programa: si `compra` es **50 o más**, guarda `0` en `envio`; si no, guarda `5`.',
          inicial: 'compra = 50\n', pista: '"50 o más" se escribe `>= 50`. Las líneas con `if` y con `else` terminan en dos puntos.',
          solucion: 'compra = 50\nif compra >= 50:\n    envio = 0\nelse:\n    envio = 5', logro: 'Has incluido el límite exacto, que es donde más se falla.',
          pruebas: [
            { texto: 'Usa `if` y `else`', patron: /^if\b[\s\S]*^else\s*:/m, aviso: 'Escribe los dos caminos: `if ...:` y `else:`.' },
            { texto: 'Con 50 justos, el envío es 0', expr: 'envio', espera: '0', aviso: '"50 o más" incluye el 50. Mira si usaste `>` en vez de `>=`.' },
            { texto: 'Hay un envío de 5 para las compras menores', patron: /envio\s*=\s*5\b/, aviso: 'Falta el otro caso: `envio = 5`.' },
          ],
        },
        hoja: [['if condición:', 'Ejecuta su bloque solo si se cumple.', 'if edad >= 18:'], ['else:', 'Ejecuta su bloque en caso contrario.', 'else:'], ['== != < > <= >=', 'Comparan y dan True o False.', 'nota == 10']],
      },
      {
        id: 'elif', titulo: 'elif: varias puertas en orden', corto: 'elif', marco: 'Camino del programa',
        explicacion: 'Con `elif` añades más preguntas. Python las prueba de arriba abajo y entra por la primera que se cumpla. Es como un guardia con una lista: cuando te encuentra, deja de leer.',
        clave: 'Solo se ejecuta un bloque: el primero que se cumple.',
        codigo: py('nota = 7\nif nota >= 9:\n    print("Sobresaliente")\nelif nota >= 7:\n    print("Notable")\nelif nota >= 5:\n    print("Aprobado")\nelse:\n    print("Suspenso")'),
        pasos: [
          { linea: 1, explicacion: 'La nota es 7. Hay cuatro salidas posibles.', poner: { nota: dato('nota', 7, 0), a: dato('Sobresaliente', '>= 9', 1, 0, 2), b: dato('Notable', '>= 7', 1.75, 0, 2), c: dato('Aprobado', '>= 5', 2.5, 0, 2), d: dato('Suspenso', 'else', 3.25, 0, 2) }, foco: ['nota'] },
          { linea: 2, explicacion: '¿7 >= 9? `False`. Pasa a la siguiente pregunta.', poner: { a: { estado: 'mal' }, r: proceso('False', '7 >= 9', 1, 1, 2) }, foco: ['a'] },
          { linea: 4, explicacion: '¿7 >= 7? `True`. Esta es la puerta.', poner: { b: { estado: 'bien' }, r: { texto: 'True', sub: '7 >= 7', fila: 1.75 } }, foco: ['b'] },
          { linea: 5, explicacion: 'Ejecuta su bloque y muestra Notable.', foco: ['b'], salida: 'Notable' },
          { linea: [6, 7, 8, 9], explicacion: 'Las demás ni se miran, aunque 7 también sea mayor que 5. Por eso el orden importa.', poner: { c: { estado: 'apagado' }, d: { estado: 'apagado' } }, foco: ['b'] },
        ],
        error: {
          malo: 'nota = 7\nif nota = 7:\n    print("Notable")', mensaje: 'SyntaxError: invalid syntax',
          causa: 'un solo `=` guarda; dentro de un `if` hace falta comparar.', solucion: 'compara con dos signos:', codigo: 'nota = 7\nif nota == 7:\n    print("Notable")',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'python', archivo: 'medallas.py',
          enunciado: 'Con 95 puntos debería salir `oro`, pero sale `bronce`. Las condiciones son correctas; el problema es otro. El reparto es: 90 o más, oro; 70 o más, plata; 50 o más, bronce; el resto, nada.',
          inicial: 'def medalla(puntos):\n    if puntos >= 50:\n        return "bronce"\n    elif puntos >= 70:\n        return "plata"\n    elif puntos >= 90:\n        return "oro"\n    else:\n        return "nada"',
          pista: '95 también es mayor que 50. ¿Qué pregunta debería ir primero? (`return` es la respuesta que da la función; lo verás en la lección 4.)',
          solucion: 'def medalla(puntos):\n    if puntos >= 90:\n        return "oro"\n    elif puntos >= 70:\n        return "plata"\n    elif puntos >= 50:\n        return "bronce"\n    else:\n        return "nada"',
          logro: 'De la condición más exigente a la menos exigente.',
          pruebas: [
            { texto: '95 puntos: oro', expr: 'medalla(95)', espera: "'oro'", aviso: 'Pregunta primero por el valor más alto.' },
            { texto: '70 puntos: plata', expr: 'medalla(70)', espera: "'plata'", aviso: 'Revisa el orden de la segunda condición.' },
            { texto: '50 puntos: bronce', expr: 'medalla(50)', espera: "'bronce'", aviso: 'El 50 está incluido en bronce.' },
            { texto: '10 puntos: nada', expr: 'medalla(10)', espera: "'nada'", aviso: 'Conserva el `else` del final.' },
          ],
        },
        hoja: [['elif condición:', 'Otra pregunta, si las anteriores fallaron.', 'elif nota >= 7:']],
      },
      {
        id: 'combinar', titulo: 'and, or y not', corto: 'and / or', marco: 'Camino del programa',
        explicacion: 'Puedes unir varias condiciones en una sola. `and` pide que se cumplan las dos, `or` se conforma con una y `not` da la vuelta a la respuesta. Para entrar en un concierto necesitas edad **y** entrada.',
        clave: '`and`: las dos. `or`: al menos una. `not`: lo contrario.',
        codigo: py('edad = 20\nentrada = False\nprint(edad >= 18 and entrada)\nprint(edad >= 18 or entrada)\nprint(not entrada)'),
        pasos: [
          { linea: 1, explicacion: 'Tiene 20 años: la condición de edad se cumple.', poner: { edad: dato('edad >= 18', 'True', 0, 0, 2, 'bien') }, foco: ['edad'] },
          { linea: 2, explicacion: 'Pero no tiene entrada.', poner: { entrada: dato('entrada', 'False', 0, 1, 2, 'mal') }, foco: ['entrada'] },
          { linea: 3, explicacion: '`and` necesita dos `True`. Falta uno, así que el resultado es `False`.', poner: { r: proceso('False', 'True and False', 1) }, flechas: [{ de: 'edad', a: 'r', fluye: true }, { de: 'entrada', a: 'r', fluye: true }], foco: ['r'], salida: 'False' },
          { linea: 4, explicacion: '`or` tiene bastante con uno. El resultado es `True`.', poner: { r: { texto: 'True', sub: 'True or False' } }, foco: ['r'], salida: 'True' },
          { linea: 5, explicacion: '`not` invierte: si no tiene entrada, `not entrada` es `True`.', poner: { r: { texto: 'True', sub: 'not False' } }, flechas: [{ de: 'entrada', a: 'r', texto: 'not', fluye: true }], foco: ['entrada', 'r'], salida: 'True' },
        ],
        error: {
          malo: 'dia = "lunes"\nif dia == "sábado" or "domingo":\n    print("Descanso")', mensaje: 'Sale "Descanso" aunque sea lunes, y Python no avisa.',
          causa: 'Python lee `(dia == "sábado") or "domingo"`, y un texto con letras cuenta como verdadero.',
          solucion: 'escribe la comparación completa las dos veces, o usa `in`:', codigo: 'dia = "lunes"\nif dia in ("sábado", "domingo"):\n    print("Descanso")',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'concierto.py',
          enunciado: 'Escribe la condición: `puede_entrar` debe devolver `True` solo si la persona tiene **18 años o más** y además tiene **entrada**.',
          inicial: 'def puede_entrar(edad, entrada):\n    return False',
          pista: 'Cambia `False` por la condición completa. Una comparación ya da `True` o `False`, no necesitas `if`.',
          solucion: 'def puede_entrar(edad, entrada):\n    return edad >= 18 and entrada', logro: 'Dos condiciones en una sola línea.',
          pruebas: [
            { texto: '18 años con entrada: pasa', expr: 'puede_entrar(18, True)', espera: 'True', aviso: 'Quien tiene 18 justos y entrada debe pasar.' },
            { texto: '30 años sin entrada: no pasa', expr: 'puede_entrar(30, False)', espera: 'False', aviso: 'La edad no basta: une las dos condiciones con `and`.' },
            { texto: '17 años con entrada: no pasa', expr: 'puede_entrar(17, True)', espera: 'False', aviso: 'La entrada no basta: revisa la edad.' },
          ],
        },
        hoja: [['a and b', 'True si se cumplen las dos.', 'edad >= 18 and entrada'], ['a or b', 'True si se cumple al menos una.', 'x == 1 or x == 2'], ['not a', 'Da la vuelta al resultado.', 'not entrada']],
      },
    ],
    quiz: [
      pregunta('¿Cómo sabe Python dónde acaba el bloque de un `if`?', 0, [['Por la sangría', 'Al volver a la columna anterior, el bloque termina.'], ['Por una llave }', 'Eso es en Java o JavaScript.'], ['Por una línea vacía', 'Las líneas vacías no cierran bloques.']]),
      pregunta('Con `nota = 10`, ¿cuántos bloques de una cadena if / elif / else se ejecutan?', 1, [['Todos los que se cumplan', 'Python se detiene en el primero.'], ['Uno', 'Entra por la primera condición que se cumple.'], ['Ninguno', 'Si nada se cumple, queda el `else`.']]),
      pregunta('¿Cuánto vale `True and False`?', 2, [['True', 'Eso sería con `or`.'], ['Un error', 'Es una operación válida.'], ['False', '`and` necesita que las dos sean True.']]),
    ],
  };

  // ── Listas y bucles ─────────────────────────────────────
  const bucles = {
    ...base, archivo: 'listas-y-bucles', titulo: 'Listas y bucles',
    gancho: '¿Y si tuvieras que saludar a mil personas?',
    intro: 'No escribirías mil líneas. Guardas los nombres en una lista y un bucle repite el saludo por ti.',
    modulos: [
      {
        id: 'lista', titulo: 'Listas: casillas numeradas', corto: 'Listas', marco: MEMORIA,
        explicacion: 'Una lista guarda varios valores en orden, como una fila de casilleros. Cada casillero tiene un número, su índice. El primero es el 0.',
        clave: 'Se cuenta desde 0: el último índice es el tamaño menos 1.',
        codigo: py('nums = [4, 8, 15]\nprint(nums[0])\nprint(nums[-1])\nnums.append(23)\nprint(len(nums))'),
        pasos: [
          { linea: 1, explicacion: 'Tres valores en tres casillas. Debajo de cada una está su índice.', poner: casillas('n', [4, 8, 15], 0, null, 4), foco: ['n0', 'n1', 'n2'] },
          { linea: 2, explicacion: '`nums[0]` abre la primera casilla.', poner: { n0: { estado: 'ahora' } }, foco: ['n0'], salida: '4' },
          { linea: 3, explicacion: '`nums[-1]` cuenta desde el final: da siempre la última.', poner: { n0: { estado: '' }, n2: { estado: 'ahora' } }, foco: ['n2'], salida: '15' },
          { linea: 4, explicacion: '`append` añade una casilla al final.', poner: { n2: { estado: '' }, n3: { clase: 'casilla', texto: '23', sub: '3', fila: 0, col: 3, de: 4, estado: 'bien' } }, foco: ['n3'] },
          { linea: 5, explicacion: '`len` dice cuántas hay: 4. El último índice sigue siendo uno menos: 3.', poner: { largo: proceso('4', 'len(nums)', 1) }, foco: ['largo'], salida: '4' },
        ],
        error: {
          malo: 'nums = [4, 8, 15]\nprint(nums[3])', mensaje: 'IndexError: list index out of range',
          causa: 'hay 3 casillas, pero se numeran 0, 1 y 2. La 3 no existe.', solucion: 'para el último valor usa `-1`:', codigo: 'nums = [4, 8, 15]\nprint(nums[-1])',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'fila.py',
          enunciado: 'Añade `"Zoe"` al final de la lista `fila`. Después guarda en `primera` el primer nombre y en `total` cuántas personas hay.',
          inicial: 'fila = ["Ana", "Luis"]\n', pista: 'Usa `append`, el índice `0` y `len`.',
          solucion: 'fila = ["Ana", "Luis"]\nfila.append("Zoe")\nprimera = fila[0]\ntotal = len(fila)', logro: 'Añadir, leer y contar: lo que más harás con listas.',
          pruebas: [
            { texto: 'Zoe está al final', expr: 'fila', espera: "['Ana', 'Luis', 'Zoe']", aviso: 'Añádela con `fila.append("Zoe")`.' },
            { texto: '`primera` es Ana', expr: 'primera', espera: "'Ana'", aviso: 'El primer índice es 0, no 1.' },
            { texto: '`total` es 3', expr: 'total', espera: '3', aviso: 'Cuenta con `len(fila)` después de añadir a Zoe.' },
          ],
        },
        hoja: [['lista[0]', 'Primer elemento.', 'nums[0]'], ['lista[-1]', 'Último elemento.', 'nums[-1]'], ['lista.append(x)', 'Añade al final.', 'nums.append(23)'], ['len(lista)', 'Cuántos elementos hay.', 'len(nums)']],
      },
      {
        id: 'for', titulo: 'for: una vuelta por elemento', corto: 'for', marco: 'Recorrido',
        explicacion: 'Un `for` recorre la lista y repite su bloque una vez por elemento. En cada vuelta, la variable toma el siguiente valor. Es como pasar lista en clase.',
        clave: 'Lo que está dentro del `for` se repite; lo que está fuera, no.',
        codigo: py('nombres = ["Ana", "Luis", "Zoe"]\nfor nombre in nombres:\n    print("Hola", nombre)\nprint("Listo")'),
        pasos: [
          { linea: 1, explicacion: 'La lista tiene tres nombres.', poner: casillas('n', ['Ana', 'Luis', 'Zoe'], 0), foco: ['n0', 'n1', 'n2'] },
          { linea: [2, 3], explicacion: 'Vuelta 1: `nombre` vale Ana y se ejecuta el bloque.', poner: { n0: { estado: 'ahora' }, nombre: dato('nombre', '"Ana"', 1, 0, 3), v: proceso('Vuelta 1', 'de 3', 2) }, flechas: [{ de: 'n0', a: 'nombre', fluye: true }], foco: ['nombre'], salida: 'Hola Ana' },
          { linea: [2, 3], explicacion: 'Vuelta 2: vuelve arriba y `nombre` pasa a valer Luis.', poner: { n0: { estado: 'apagado' }, n1: { estado: 'ahora' }, nombre: { texto: '"Luis"', col: 1 }, v: { texto: 'Vuelta 2' } }, flechas: [{ de: 'n1', a: 'nombre', fluye: true }], foco: ['nombre'], salida: 'Hola Luis' },
          { linea: [2, 3], explicacion: 'Vuelta 3: le toca a Zoe.', poner: { n1: { estado: 'apagado' }, n2: { estado: 'ahora' }, nombre: { texto: '"Zoe"', col: 2 }, v: { texto: 'Vuelta 3' } }, flechas: [{ de: 'n2', a: 'nombre', fluye: true }], foco: ['nombre'], salida: 'Hola Zoe' },
          { linea: 4, explicacion: 'No quedan elementos. El programa sale del bucle y sigue por la línea sin sangría, una sola vez.', poner: { n2: { estado: 'apagado' }, v: { texto: 'Fin', sub: '3 vueltas' } }, flechas: [], foco: ['v'], salida: 'Listo' },
        ],
        error: {
          malo: 'for i in range(1, 5):\n    print(i)', mensaje: 'Sale 1, 2, 3 y 4. Falta el 5.',
          causa: '`range` se detiene antes del último número.', solucion: 'pide uno más del que quieres:', codigo: 'for i in range(1, 6):\n    print(i)',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'python', archivo: 'mayusculas.py',
          enunciado: 'La función debe devolver **todos** los nombres en mayúsculas, pero solo devuelve el primero. Hay una línea mal colocada.',
          inicial: 'def en_mayusculas(nombres):\n    resultado = []\n    for nombre in nombres:\n        resultado.append(nombre.upper())\n        return resultado',
          pista: '`return` termina la función en el acto. ¿Debería estar dentro del bucle?',
          solucion: 'def en_mayusculas(nombres):\n    resultado = []\n    for nombre in nombres:\n        resultado.append(nombre.upper())\n    return resultado',
          logro: 'Cuatro espacios de diferencia y el bucle llega al final.',
          pruebas: [
            { texto: 'Devuelve todos los nombres', expr: 'en_mayusculas(["ana", "luis"])', espera: "['ANA', 'LUIS']", aviso: 'El `return` está dentro del `for` y corta en la primera vuelta.' },
            { texto: 'Con una lista vacía devuelve []', expr: 'en_mayusculas([])', espera: '[]', aviso: 'Con el `return` fuera del bucle, la lista vacía también funciona.' },
          ],
        },
        hoja: [['for x in lista:', 'Repite el bloque por cada elemento.', 'for nombre in nombres:'], ['range(n)', 'Números de 0 a n - 1.', 'for i in range(5):'], ['enumerate(lista)', 'Da la posición y el valor a la vez.', 'for i, x in enumerate(nums):']],
      },
      {
        id: 'acumulador', titulo: 'El acumulador', corto: 'Acumulador', marco: 'Recorrido',
        explicacion: 'Para sumar una lista necesitas una variable que recuerde lo que llevas. Empieza en 0 antes del bucle y crece en cada vuelta. Es como una hucha: primero está vacía y vas echando monedas.',
        clave: 'Se crea antes del bucle, se actualiza dentro y se usa después.',
        codigo: py('nums = [4, 8, 15]\ntotal = 0\nfor n in nums:\n    total += n\nprint(total)'),
        pasos: [
          { linea: 1, explicacion: 'Vamos a sumar estos tres números.', poner: casillas('n', [4, 8, 15], 0), foco: ['n0', 'n1', 'n2'] },
          { linea: 2, explicacion: 'La hucha empieza vacía, **fuera** del bucle.', poner: { total: dato('total', 0, 2) }, foco: ['total'] },
          { linea: [3, 4], explicacion: 'Vuelta 1: 0 + 4 = 4.', poner: { n0: { estado: 'ahora' }, suma: proceso('0 + 4', 'vuelta 1', 1), total: { texto: '4' } }, flechas: [{ de: 'n0', a: 'suma', fluye: true }, { de: 'suma', a: 'total', fluye: true }], foco: ['total'] },
          { linea: [3, 4], explicacion: 'Vuelta 2: 4 + 8 = 12.', poner: { n0: { estado: 'apagado' }, n1: { estado: 'ahora' }, suma: { texto: '4 + 8', sub: 'vuelta 2' }, total: { texto: '12' } }, flechas: [{ de: 'n1', a: 'suma', fluye: true }, { de: 'suma', a: 'total', fluye: true }], foco: ['total'] },
          { linea: [3, 4], explicacion: 'Vuelta 3: 12 + 15 = 27.', poner: { n1: { estado: 'apagado' }, n2: { estado: 'ahora' }, suma: { texto: '12 + 15', sub: 'vuelta 3' }, total: { texto: '27' } }, flechas: [{ de: 'n2', a: 'suma', fluye: true }, { de: 'suma', a: 'total', fluye: true }], foco: ['total'] },
          { linea: 5, explicacion: 'El bucle terminó. Ahora sí mostramos el resultado.', poner: { n2: { estado: 'apagado' }, total: { estado: 'bien' } }, quitar: ['suma'], flechas: [], foco: ['total'], salida: '27' },
        ],
        error: {
          malo: 'for n in [4, 8, 15]:\n    total = 0\n    total += n\nprint(total)', mensaje: 'Sale 15 en lugar de 27.',
          causa: '`total = 0` está dentro del bucle, así que la hucha se vacía en cada vuelta.', solucion: 'crea el acumulador antes del `for`:', codigo: 'total = 0\nfor n in [4, 8, 15]:\n    total += n\nprint(total)',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'pares.py',
          enunciado: 'Completa `contar_pares(nums)` para que devuelva **cuántos** números de la lista son pares.',
          inicial: 'def contar_pares(nums):\n    cuantos = 0\n    # recorre la lista aquí\n    return cuantos',
          pista: 'Un número es par si `n % 2 == 0`. Cuando lo sea, suma 1 a `cuantos`.',
          solucion: 'def contar_pares(nums):\n    cuantos = 0\n    for n in nums:\n        if n % 2 == 0:\n            cuantos += 1\n    return cuantos',
          logro: 'Recorrer, preguntar y contar: un patrón que verás en muchos retos.',
          pruebas: [
            { texto: 'Cuenta los pares', expr: 'contar_pares([1, 2, 3, 4, 6])', espera: '3', aviso: 'En esa lista hay tres pares: 2, 4 y 6.' },
            { texto: 'Sin pares devuelve 0', expr: 'contar_pares([1, 3])', espera: '0', aviso: 'Suma solo cuando se cumpla la condición.' },
            { texto: 'Lista vacía devuelve 0', expr: 'contar_pares([])', espera: '0', aviso: 'Deja `cuantos = 0` antes del bucle y el `return` al final.' },
          ],
        },
        hoja: [['total = 0 … total += n', 'Acumula una suma vuelta a vuelta.', 'total += n'], ['sum(lista)', 'La misma suma, ya hecha.', 'sum([4, 8, 15])']],
      },
      {
        id: 'while', titulo: 'while: repetir mientras se cumpla', corto: 'while', marco: 'Recorrido',
        explicacion: 'Un `while` repite su bloque mientras la condición sea verdadera. Se usa cuando no sabes cuántas vueltas harán falta. Es como llenar un vaso: sigues mientras no esté lleno.',
        clave: 'Dentro del bucle tiene que cambiar algo; si no, nunca termina.',
        codigo: py('n = 1\nwhile n < 10:\n    n = n * 3\nprint(n)'),
        pasos: [
          { linea: 1, explicacion: 'Empezamos con 1.', poner: { n: dato('n', 1, 0) }, foco: ['n'] },
          { linea: [2, 3], explicacion: '¿1 < 10? Sí. Entra y multiplica: `n` vale 3.', poner: { p: proceso('1 < 10', 'True: otra vuelta', 1), n: { texto: '3' } }, flechas: [{ de: 'p', a: 'n', texto: '* 3', fluye: true }], foco: ['n'] },
          { linea: [2, 3], explicacion: '¿3 < 10? Sí. Ahora vale 9.', poner: { p: { texto: '3 < 10' }, n: { texto: '9' } }, foco: ['n'] },
          { linea: [2, 3], explicacion: '¿9 < 10? Sí, todavía. Ahora vale 27.', poner: { p: { texto: '9 < 10' }, n: { texto: '27' } }, foco: ['n'] },
          { linea: 2, explicacion: '¿27 < 10? No. El bucle termina.', poner: { p: { texto: '27 < 10', sub: 'False: sale', estado: 'mal' } }, flechas: [], foco: ['p'] },
          { linea: 4, explicacion: 'Se muestra el valor que hizo terminar el bucle.', poner: { n: { estado: 'bien' } }, foco: ['n'], salida: '27' },
        ],
        error: {
          malo: '# No lo ejecutes: no termina\nn = 1\nwhile n < 10:\n    print(n)', mensaje: 'El programa escribe 1 sin parar y no termina nunca.',
          causa: '`n` no cambia, así que la condición siempre se cumple.', solucion: 'haz que cada vuelta te acerque a la salida:', codigo: 'n = 1\nwhile n < 10:\n    print(n)\n    n += 1',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'python', archivo: 'despegue.py',
          enunciado: '`cuenta_atras(3)` debería devolver `[3, 2, 1]`, pero se deja el 1. Corrige la condición.',
          inicial: 'def cuenta_atras(n):\n    numeros = []\n    while n > 1:\n        numeros.append(n)\n        n -= 1\n    return numeros',
          pista: 'Cuando `n` vale 1, ¿se cumple `n > 1`?',
          solucion: 'def cuenta_atras(n):\n    numeros = []\n    while n > 0:\n        numeros.append(n)\n        n -= 1\n    return numeros',
          logro: 'Los límites se comprueban siempre con el último valor.',
          pruebas: [
            { texto: 'Cuenta desde 3 hasta 1', expr: 'cuenta_atras(3)', espera: '[3, 2, 1]', aviso: 'El bucle sale demasiado pronto o demasiado tarde.' },
            { texto: 'Desde 1 devuelve [1]', expr: 'cuenta_atras(1)', espera: '[1]', aviso: 'Con 1 tiene que dar una vuelta.' },
            { texto: 'Desde 0 no cuenta nada', expr: 'cuenta_atras(0)', espera: '[]', aviso: 'El 0 no se incluye.' },
          ],
        },
        hoja: [['while condición:', 'Repite mientras se cumpla.', 'while n < 100:'], ['break', 'Sale del bucle.', 'if n == 0: break'], ['continue', 'Salta a la vuelta siguiente.', 'if n < 0: continue']],
      },
    ],
    quiz: [
      pregunta('En `letras = ["a", "b", "c"]`, ¿qué es `letras[1]`?', 1, [['"a"', 'Ese es el índice 0.'], ['"b"', 'El índice 1 es el segundo elemento.'], ['"c"', 'Ese es el índice 2, o el -1.']]),
      pregunta('¿Qué números da `range(3)`?', 0, [['0, 1 y 2', 'Empieza en 0 y se detiene antes del 3.'], ['1, 2 y 3', 'Para eso escribe `range(1, 4)`.'], ['0, 1, 2 y 3', 'El 3 no se incluye.']]),
      pregunta('¿Dónde se crea el acumulador?', 2, [['Dentro del bucle', 'Se reiniciaría en cada vuelta.'], ['Después del bucle', 'Llegaría tarde: el bucle lo necesita.'], ['Antes del bucle', 'Así conserva lo que lleva sumado.']]),
    ],
  };

  // ── Funciones ───────────────────────────────────────────
  const funciones = {
    ...base, archivo: 'funciones', titulo: 'Funciones y return',
    gancho: 'Escribe la receta una vez y úsala las veces que quieras',
    intro: 'Todos los retos de Python de Forja te piden una función. Aquí ves cómo entran los datos, qué sale y por qué `print` no sustituye a `return`.',
    modulos: [
      {
        id: 'maquina', titulo: 'Entrada, proceso y salida', corto: 'Función', marco: 'La función por dentro',
        explicacion: 'Una función es una máquina con nombre: le das datos, trabaja y te devuelve un resultado. `def` la construye, pero no la enciende. Para usarla, escribes su nombre con paréntesis.',
        clave: 'Definir no es ejecutar: la función trabaja cuando la llamas.',
        codigo: py('def doble(n):\n    return n * 2\n\nresultado = doble(5)\nprint(resultado)\nprint(doble(21))'),
        pasos: [
          { linea: 1, explicacion: 'Python aprende qué es `doble`. Todavía no calcula nada.', poner: { f: proceso('doble(n)', 'esperando datos', 1) }, foco: ['f'] },
          { linea: 4, explicacion: 'Aquí la llamas con un 5. Ese valor entra por el parámetro `n`.', poner: { e: dato('entrada: n', 5, 0) }, flechas: [{ de: 'e', a: 'f', texto: 'entra', fluye: true }], foco: ['e'] },
          { linea: 2, explicacion: 'Dentro, `n` vale 5. Calcula 5 * 2 y `return` devuelve el resultado.', poner: { f: { sub: '5 * 2' }, s: dato('salida', 10, 2) }, flechas: [{ de: 'e', a: 'f' }, { de: 'f', a: 's', texto: 'return', fluye: true }], foco: ['f', 's'] },
          { linea: [4, 5], explicacion: 'El 10 se guarda en `resultado` y se muestra.', poner: { s: { sub: 'resultado', estado: 'bien' } }, flechas: [], foco: ['s'], salida: '10' },
          { linea: 6, explicacion: 'La misma función sirve para otro dato. No hay que escribirla otra vez.', poner: { e: { texto: '21' }, f: { sub: '21 * 2' }, s: { texto: '42', sub: 'salida' } }, flechas: [{ de: 'e', a: 'f', fluye: true }, { de: 'f', a: 's', fluye: true }], foco: ['s'], salida: '42' },
        ],
        error: {
          malo: 'def doble(n):\n    return n * 2\n\nprint(doble())', mensaje: "TypeError: doble() missing 1 required positional argument: 'n'",
          causa: 'la función espera un dato y la llamaste con los paréntesis vacíos.', solucion: 'dale el valor que necesita:', codigo: 'def doble(n):\n    return n * 2\n\nprint(doble(4))',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'area.py',
          enunciado: 'Escribe la función `area(base, altura)` que devuelva el área de un rectángulo: base por altura.',
          inicial: 'def area(base, altura):\n    pass', pista: 'Borra `pass` y escribe una línea que empiece por `return`.',
          solucion: 'def area(base, altura):\n    return base * altura', logro: 'Dos datos entran y uno sale.',
          pruebas: [
            { texto: 'area(3, 4) da 12', expr: 'area(3, 4)', espera: '12', aviso: 'Multiplica los dos parámetros y devuelve el resultado con `return`.' },
            { texto: 'area(5, 0) da 0', expr: 'area(5, 0)', espera: '0', aviso: 'Usa los parámetros, no números fijos.' },
          ],
        },
        hoja: [['def nombre(parametro):', 'Crea una función.', 'def doble(n):'], ['return valor', 'Devuelve el resultado y termina.', 'return n * 2'], ['nombre(dato)', 'Llama a la función.', 'doble(5)']],
      },
      {
        id: 'return', titulo: 'return no es print', corto: 'return / print', marco: 'Qué sale de cada una',
        explicacion: '`print` enseña un valor en pantalla y lo suelta. `return` te lo entrega para que sigas usándolo. Es la diferencia entre ver la foto de un café y recibir el café.',
        clave: 'Una función sin `return` devuelve `None`.',
        codigo: py('def suma_mal(a, b):\n    print(a + b)\n\ndef suma_bien(a, b):\n    return a + b\n\nx = suma_mal(2, 3)\ny = suma_bien(2, 3)\nprint(x)\nprint(y)'),
        pasos: [
          { linea: [1, 4], explicacion: 'Dos funciones casi iguales. Solo cambia cómo terminan.', poner: { mal: proceso('suma_mal', 'usa print', 0, 0, 2), bien: proceso('suma_bien', 'usa return', 0, 1, 2) }, foco: ['mal', 'bien'] },
          { linea: [7, 2], explicacion: '`suma_mal` muestra 5 en pantalla, pero no entrega nada: `x` se queda con `None`.', poner: { x: dato('x', 'None', 1, 0, 2, 'mal') }, flechas: [{ de: 'mal', a: 'x', texto: 'nada', fluye: true }], foco: ['x'], salida: '5' },
          { linea: [8, 5], explicacion: '`suma_bien` no muestra nada, pero entrega el 5: ahora está en `y`.', poner: { y: dato('y', 5, 1, 1, 2, 'bien') }, flechas: [{ de: 'bien', a: 'y', texto: 'return', fluye: true }], foco: ['y'] },
          { linea: 9, explicacion: 'Al mirar `x`, no hay resultado que usar.', foco: ['x'], salida: 'None' },
          { linea: 10, explicacion: '`y` sí tiene el 5. Podrías sumarlo, compararlo o guardarlo.', foco: ['y'], salida: '5' },
        ],
        error: {
          malo: 'def suma(a, b):\n    print(a + b)\n\ntotal = suma(2, 3) + 1', mensaje: "TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'",
          causa: '`suma` no devuelve nada, y `None + 1` no se puede calcular.', solucion: 'cambia `print` por `return`:', codigo: 'def suma(a, b):\n    return a + b\n\ntotal = suma(2, 3) + 1',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'python', archivo: 'envio.py',
          enunciado: 'La función muestra el precio correcto, pero las pruebas reciben `None`. Haz que lo **devuelva**.',
          inicial: 'def con_envio(precio):\n    total = precio + 5\n    print(total)', pista: 'Solo hay que cambiar la última línea.',
          solucion: 'def con_envio(precio):\n    total = precio + 5\n    return total', logro: 'Este fallo explica muchos retos que "funcionan" y no aprueban.',
          pruebas: [
            { texto: 'con_envio(20) devuelve 25', expr: 'con_envio(20)', espera: '25', aviso: 'Las pruebas miran lo que devuelve la función, no lo que imprime.' },
            { texto: 'El resultado se puede usar en otra cuenta', expr: 'con_envio(0) * 2', espera: '10', aviso: 'Con `None` no se pueden hacer cuentas.' },
          ],
        },
        hoja: [['return', 'Entrega el valor a quien llamó.', 'return total'], ['print', 'Solo lo enseña en pantalla.', 'print(total)']],
      },
      {
        id: 'locales', titulo: 'Lo que pasa dentro, se queda dentro', corto: 'Locales', marco: MEMORIA,
        explicacion: 'Las variables creadas en una función son locales: existen mientras la función trabaja. Al terminar, se borran. Es como un cocinero que limpia su mesa y solo te entrega el plato.',
        clave: 'Si necesitas un valor fuera, devuélvelo con `return`.',
        codigo: py('def precio_final(precio):\n    descuento = precio // 10\n    return precio - descuento\n\ntotal = precio_final(200)\nprint(total)'),
        pasos: [
          { linea: 5, explicacion: 'Llamamos a la función con 200. Se abre un espacio propio para ella.', poner: { precio: dato('precio', 200, 0.3, 0, 2), dentro: { cubre: ['precio', 'desc'], texto: 'dentro de precio_final' } }, foco: ['precio'] },
          { linea: 2, explicacion: '`descuento` se crea dentro de ese espacio y vale 20.', poner: { desc: dato('descuento', 20, 0.3, 1, 2) }, foco: ['desc'] },
          { linea: 3, explicacion: '`return` calcula 200 - 20 y entrega 180.', poner: { total: dato('sale por return', 180, 1.6, 0, 1, 'ahora') }, flechas: [{ de: 'precio', a: 'total', texto: 'return', fluye: true }], foco: ['total'] },
          { linea: 5, explicacion: 'La función termina: `precio` y `descuento` desaparecen. Solo queda lo que devolvió, ahora en `total`.', quitar: ['precio', 'desc'], poner: { total: { sub: 'total', estado: 'bien' } }, foco: ['total'] },
          { linea: 6, explicacion: 'Fuera puedes usar `total`, pero no `descuento`.', foco: ['total'], salida: '180' },
        ],
        error: {
          malo: 'def f():\n    secreto = 42\n    return secreto\n\nf()\nprint(secreto)', mensaje: "NameError: name 'secreto' is not defined",
          causa: '`secreto` solo existía dentro de `f`.', solucion: 'guarda lo que devuelve la función:', codigo: 'def f():\n    secreto = 42\n    return secreto\n\nvalor = f()\nprint(valor)',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'mayores.py',
          enunciado: 'Completa `contar_mayores(nums, limite)`: devuelve cuántos números son **mayores** que `limite`.',
          inicial: 'def contar_mayores(nums, limite):\n    pass',
          pista: 'En español: el contador empieza en 0; por cada número, si es mayor que el límite, suma 1; al final, devuelve el contador.',
          solucion: 'def contar_mayores(nums, limite):\n    contador = 0\n    for n in nums:\n        if n > limite:\n            contador += 1\n    return contador',
          logro: 'Has pasado de un enunciado a una función completa.',
          pruebas: [
            { texto: 'Cuenta los mayores que 3', expr: 'contar_mayores([1, 5, 8, 2], 3)', espera: '2', aviso: 'Son mayores que 3 el 5 y el 8.' },
            { texto: 'El límite no cuenta', expr: 'contar_mayores([3, 3], 3)', espera: '0', aviso: '3 no es **mayor** que 3: usa `>`, no `>=`.' },
            { texto: 'Lista vacía devuelve 0', expr: 'contar_mayores([], 3)', espera: '0', aviso: 'El `return` va fuera del bucle.' },
          ],
        },
        hoja: [['valor = funcion()', 'Conserva lo que devuelve.', 'total = precio_final(200)']],
      },
    ],
    quiz: [
      pregunta('¿Qué pasa al ejecutar solo `def saludar(): ...`?', 2, [['Se ejecuta el saludo', 'Para eso hay que llamarla: `saludar()`.'], ['Da un error', 'Definir una función es válido.'], ['Python la guarda para después', 'Definir no es ejecutar.']]),
      pregunta('¿Qué devuelve una función sin `return`?', 0, [['None', 'Es la forma de Python de decir "nada".'], ['0', 'Cero es un número, no una ausencia.'], ['Lo último que imprimió', '`print` no entrega valores.']]),
      pregunta('¿Qué ocurre con las líneas que van después de un `return` que se ejecuta?', 1, [['Se ejecutan al final', 'La función ya terminó.'], ['No se ejecutan', '`return` termina la función en el acto.'], ['Dan un error', 'Son válidas, pero no se alcanzan.']]),
    ],
  };

  const datos = { 'l-fund-variables': variables, 'l-fund-bloques': bloques, 'l-fund-bucles': bucles, 'l-fund-funciones': funciones };
  if (typeof module !== 'undefined') module.exports = datos;
  else window.leccionesVisuales = { ...window.leccionesVisuales, ...datos };
})();
