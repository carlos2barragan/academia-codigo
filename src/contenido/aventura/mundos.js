// La aventura del código: diez mundos para aprender a programar jugando (Python, JavaScript y SQL).
// Pieza: [código, qué hace, dibujo, explicación corta].
// Animación: el programa, línea a línea. Paso: [línea (desde 1), cajas con su valor, lo que sale en pantalla, narración].
// Arma: [pieza que practica, qué hay que conseguir, trozos en orden]. Sale: [pieza, programa, respuesta, otras tres, por qué].
// Las salidas se comprueban ejecutando los programas: pruebas/aventura.test.js.
const M = (id, nombre, tema, dibujo, color, lang, enlaces, piezas, animacion, arma, sale) => ({
  id, nombre, tema, dibujo, color, lang, enlaces,
  piezas: piezas.map(([codigo, hace, d, explica]) => ({ id: `${id}:${codigo}`, codigo, hace, dibujo: d, explica })),
  animacion: {
    titulo: animacion.titulo, codigo: animacion.codigo, tabla: animacion.tabla,
    pasos: animacion.pasos.map(([linea, cajas, sale, texto]) => ({ linea, cajas, sale, texto })),
  },
  arma: arma.map(([pieza, meta, trozos]) => ({ pieza: `${id}:${pieza}`, meta, trozos })),
  sale: sale.map(([pieza, codigo, bien, mal, porque]) => ({ pieza: `${id}:${pieza}`, codigo, bien, mal, porque })),
});

// La tabla del mundo de SQL.
const LIBROS = 'CREATE TABLE libros (titulo TEXT, paginas INTEGER, tema TEXT);\n'
  + "INSERT INTO libros VALUES ('Luna', 90, 'cuento'), ('Marte', 200, 'ciencia'), ('Robots', 150, 'ciencia');";

const MUNDOS = [
  M('mensajes', 'El faro de los mensajes', 'Mostrar texto', '💡', '#FBBF24', 'python', { leccion: 'l-fund-variables' }, [
    ['print("hola")', 'Muestra hola en la pantalla', '📢', 'print enseña lo que pongas entre paréntesis.'],
    ['"hola"', 'Un texto, siempre entre comillas', '💬', 'Las comillas dicen dónde empieza y dónde acaba el texto.'],
    ['# nota', 'Un comentario: el programa lo ignora', '📝', 'Sirve para dejar notas a las personas.'],
    ['print()', 'Deja una línea en blanco', '⬜', 'Sin nada dentro, print solo baja una línea.'],
    ['print(5)', 'Muestra el número 5', '5️⃣', 'Los números van sin comillas.'],
    ['print("a", "b")', 'Muestra dos textos separados por un espacio', '👯', 'La coma pone un espacio entre los dos.'],
  ], {
    titulo: 'Chispa enciende el faro', codigo: ['# El faro saluda', 'print("Hola, barco")', 'print("Hay rocas")', 'print("¡Buen viaje!")'],
    pasos: [
      [1, {}, [], 'La primera línea es una nota. El programa la salta.'],
      [2, {}, ['Hola, barco'], 'print muestra el primer mensaje en la pantalla.'],
      [3, {}, ['Hola, barco', 'Hay rocas'], 'La línea siguiente sale debajo. El programa va de arriba abajo.'],
      [4, {}, ['Hola, barco', 'Hay rocas', '¡Buen viaje!'], 'Y termina con la última línea. ¡Tu primer programa!'],
    ],
  }, [
    ['print("hola")', 'Muestra hola', ['print', '(', '"hola"', ')']],
    ['print(5)', 'Muestra el número 5', ['print', '(', '5', ')']],
    ['print("a", "b")', 'Muestra luz y mar, separados por un espacio', ['print', '(', '"luz"', ',', '"mar"', ')']],
    ['# nota', 'Escribe una nota para personas', ['#', 'esto', 'es', 'una', 'nota']],
  ], [
    ['print("hola")', 'print("sol")\nprint("mar")', 'sol\nmar', ['sol mar', 'mar\nsol', '"sol"\n"mar"'], 'Cada print baja a una línea nueva y las comillas no se muestran.'],
    ['# nota', '# print("no")\nprint("sí")', 'sí', ['no', 'no\nsí', '# no'], 'La línea que empieza con # se ignora entera.'],
    ['print("a", "b")', 'print("uno", "dos")', 'uno dos', ['unodos', 'uno, dos', 'uno\ndos'], 'La coma separa los valores y print pone un espacio.'],
    ['"hola"', 'print("2 + 2")', '2 + 2', ['4', '22', '"2 + 2"'], 'Entre comillas es texto: no hace la suma.'],
  ]),

  M('cajas', 'El puerto de las cajas', 'Variables', '📦', '#FB923C', 'python', { leccion: 'l-fund-variables' }, [
    ['edad = 8', 'Guarda el 8 en una caja llamada edad', '📦', 'El signo = guarda lo de la derecha en el nombre de la izquierda.'],
    ['print(edad)', 'Muestra lo que hay dentro de la caja', '👀', 'Sin comillas, Python busca la caja con ese nombre.'],
    ['nombre = "Ana"', 'Guarda un texto en una caja', '🏷️', 'Una caja también puede guardar texto.'],
    ['edad = 9', 'Cambia lo que había en la caja', '🔄', 'El valor viejo desaparece.'],
    ['edad = edad + 1', 'Suma uno a lo que hay en la caja', '⬆️', 'Primero calcula la derecha y después guarda.'],
    ['a = b', 'Copia el valor de b en a', '📋', 'b se queda igual.'],
  ], {
    titulo: 'El barco carga monedas', codigo: ['monedas = 3', 'print(monedas)', 'monedas = monedas + 2', 'print(monedas)'],
    pasos: [
      [1, { monedas: '3' }, [], 'Se crea una caja llamada monedas, con un 3 dentro.'],
      [2, { monedas: '3' }, ['3'], 'print mira dentro de la caja y muestra 3.'],
      [3, { monedas: '5' }, ['3'], 'Primero calcula 3 más 2. Después guarda el 5 en la misma caja.'],
      [4, { monedas: '5' }, ['3', '5'], 'Ahora la caja tiene un 5. El 3 ya no está.'],
    ],
  }, [
    ['edad = 8', 'Guarda el 8 en edad', ['edad', '=', '8']],
    ['nombre = "Ana"', 'Guarda el texto Ana en nombre', ['nombre', '=', '"Ana"']],
    ['edad = edad + 1', 'Suma 1 a la caja puntos', ['puntos', '=', 'puntos', '+', '1']],
    ['print(edad)', 'Muestra lo que hay en puntos', ['print', '(', 'puntos', ')']],
  ], [
    ['edad = 9', 'x = 1\nx = 7\nprint(x)', '7', ['1', '8', '1\n7'], 'La caja guarda solo el último valor.'],
    ['edad = edad + 1', 'vidas = 3\nvidas = vidas - 1\nprint(vidas)', '2', ['3', '-1', 'vidas - 1'], 'Calcula 3 - 1 y lo vuelve a guardar en vidas.'],
    ['a = b', 'a = 1\nb = 5\na = b\nprint(a, b)', '5 5', ['1 5', '5 1', '1 1'], 'a recibe una copia de b, y b no cambia.'],
    ['print(edad)', 'gato = "Miau"\nprint("gato")', 'gato', ['Miau', '"gato"', 'gato Miau'], 'Con comillas es el texto gato, no la caja.'],
  ]),

  M('numeros', 'La montaña de los números', 'Operaciones', '⛰️', '#60A5FA', 'python', { leccion: 'l-fund-variables' }, [
    ['5 + 2', 'Suma: da 7', '➕', 'Igual que en la calculadora.'],
    ['5 * 2', 'Multiplica: da 10', '✖️', 'El asterisco es el signo de multiplicar.'],
    ['7 // 2', 'Divide sin decimales: da 3', '🍕', 'Dice cuántas veces cabe entero.'],
    ['7 % 2', 'El resto de la división: da 1', '🧩', 'Es lo que sobra al repartir.'],
    ['7 / 2', 'Divide con decimales: da 3.5', '➗', 'La barra simple siempre da un número con decimales.'],
    ['(1 + 2) * 3', 'Los paréntesis se calculan primero: da 9', '🥇', 'Sin ellos, primero se multiplica.'],
  ], {
    titulo: 'Repartir 7 galletas entre 2', codigo: ['galletas = 7', 'amigos = 2', 'cada_uno = galletas // amigos', 'sobran = galletas % amigos', 'print(cada_uno, sobran)'],
    pasos: [
      [1, { galletas: '7' }, [], 'Hay siete galletas.'],
      [2, { galletas: '7', amigos: '2' }, [], 'Y dos amigos con hambre.'],
      [3, { galletas: '7', amigos: '2', cada_uno: '3' }, [], 'La doble barra reparte sin partir ninguna: tres para cada uno.'],
      [4, { galletas: '7', amigos: '2', cada_uno: '3', sobran: '1' }, [], 'El signo de porcentaje da lo que sobra: una galleta.'],
      [5, { galletas: '7', amigos: '2', cada_uno: '3', sobran: '1' }, ['3 1'], 'La pantalla muestra tres y uno. ¿Quién se come la que sobra?'],
    ],
  }, [
    ['5 * 2', 'Calcula 4 por 6', ['4', '*', '6']],
    ['7 % 2', 'Lo que sobra al repartir 10 entre 3', ['10', '%', '3']],
    ['(1 + 2) * 3', 'Suma 2 y 3, y multiplica el resultado por 4', ['(', '2', '+', '3', ')', '*', '4']],
    ['7 // 2', 'Cuántas veces cabe entero el 4 en el 9', ['9', '//', '4']],
  ], [
    ['5 + 2', 'print(2 + 3 * 2)', '8', ['10', '7', '12'], 'Primero se multiplica: 3 * 2 es 6, y 2 + 6 es 8.'],
    ['7 % 2', 'print(9 % 4)', '1', ['2', '2.25', '5'], '4 cabe dos veces en 9 y sobra 1.'],
    ['7 // 2', 'print(9 // 2)', '4', ['4.5', '5', '1'], 'Cabe 4 veces entero. No redondea hacia arriba.'],
    ['7 / 2', 'print(6 / 2)', '3.0', ['3', '2', '12'], 'La barra simple da decimales aunque sea exacto: 3.0.'],
  ]),

  M('textos', 'El bosque de las palabras', 'Textos', '🌳', '#34D399', 'python', { leccion: 'l-fund-datos-errores' }, [
    ['"sol" + "es"', 'Pega dos textos: soles', '🧲', 'Con textos, + une en lugar de sumar.'],
    ['len("sol")', 'Cuenta las letras: 3', '📏', 'len viene de length, que significa longitud.'],
    ['"sol"[0]', 'La primera letra: s', '1️⃣', 'Se cuenta desde cero.'],
    ['"sol".upper()', 'Lo pasa a mayúsculas: SOL', '🔠', 'upper significa arriba.'],
    ['f"Hola, {nombre}"', 'Mete el valor de una caja en el texto', '💌', 'La f avisa de que hay cajas entre llaves.'],
    ['"ja" * 3', 'Repite el texto: jajaja', '😂', 'Multiplicar un texto lo repite.'],
  ], {
    titulo: 'Una carta para el búho', codigo: ['nombre = "Uhu"', 'letras = len(nombre)', 'grito = nombre.upper()', 'print(f"{grito} tiene {letras} letras")'],
    pasos: [
      [1, { nombre: '"Uhu"' }, [], 'El búho se llama Uhu.'],
      [2, { nombre: '"Uhu"', letras: '3' }, [], 'len cuenta las letras: tres.'],
      [3, { nombre: '"Uhu"', letras: '3', grito: '"UHU"' }, [], 'upper crea otro texto en mayúsculas. El nombre original no cambia.'],
      [4, { nombre: '"Uhu"', letras: '3', grito: '"UHU"' }, ['UHU tiene 3 letras'], 'Las llaves se cambian por lo que hay en cada caja.'],
    ],
  }, [
    ['len("sol")', 'Cuenta las letras de bosque', ['len', '(', '"bosque"', ')']],
    ['"sol" + "es"', 'Une para y guas', ['"para"', '+', '"guas"']],
    ['"sol"[0]', 'La primera letra de luna', ['"luna"', '[', '0', ']']],
    ['"sol".upper()', 'Pasa flor a mayúsculas', ['"flor"', '.', 'upper', '(', ')']],
  ], [
    ['"sol" + "es"', 'print("2" + "3")', '23', ['5', '2 3', '"23"'], 'Son textos, por las comillas: se pegan.'],
    ['"sol"[0]', 'print("gato"[1])', 'a', ['g', 't', 'gato'], 'La posición 0 es la g, y la 1 es la a.'],
    ['f"Hola, {nombre}"', 'n = 4\nprint(f"Tengo {n} hojas")', 'Tengo 4 hojas', ['Tengo {n} hojas', 'Tengo n hojas', 'fTengo 4 hojas'], 'Con la f delante, {n} se cambia por su valor.'],
    ['"ja" * 3', 'print("ta" * 2)', 'tata', ['ta2', 'ta ta', 'tatata'], 'Repite el texto dos veces, sin espacios.'],
  ]),

  M('decisiones', 'El cruce de las decisiones', 'if y else', '🚦', '#F87171', 'python', { leccion: 'l-fund-bloques', reto: 'pb-5' }, [
    ['if edad > 7:', 'Hace lo de dentro solo si se cumple', '🚦', 'if significa si. Termina en dos puntos.'],
    ['else:', 'Hace esto cuando no se cumplió', '↪️', 'else significa si no.'],
    ['a == b', 'Pregunta si son iguales', '⚖️', 'Dos iguales preguntan; uno solo guarda.'],
    ['a != b', 'Pregunta si son distintos', '🙅', 'El signo ! significa no.'],
    ['a and b', 'Verdad solo si se cumplen las dos', '🤝', 'and significa y.'],
    ['a or b', 'Verdad si se cumple al menos una', '🙋', 'or significa o.'],
  ], {
    titulo: 'El semáforo del dragón', codigo: ['altura = 110', 'if altura >= 120:', '    print("Puedes volar")', 'else:', '    print("Crece un poco más")', 'print("Fin")'],
    pasos: [
      [1, { altura: '110' }, [], 'Mides ciento diez centímetros.'],
      [2, { altura: '110' }, [], '¿Ciento diez es mayor o igual que ciento veinte? No.'],
      [4, { altura: '110' }, [], 'Como no se cumple, salta la línea de volar y va al else.'],
      [5, { altura: '110' }, ['Crece un poco más'], 'Ejecuta solo este camino. El otro no se ejecuta.'],
      [6, { altura: '110' }, ['Crece un poco más', 'Fin'], 'Esta línea no tiene sangría: se ejecuta siempre.'],
    ],
  }, [
    ['if edad > 7:', 'Si vidas es mayor que 0', ['if', 'vidas', '>', '0', ':']],
    ['a == b', 'Si color es igual a "rojo"', ['if', 'color', '==', '"rojo"', ':']],
    ['a and b', 'Si llave y mapa se cumplen a la vez', ['if', 'llave', 'and', 'mapa', ':']],
    ['a != b', 'Pregunta si x es distinto de 3', ['x', '!=', '3']],
  ], [
    ['if edad > 7:', 'x = 5\nif x > 5:\n    print("sí")\nprint("fin")', 'fin', ['sí\nfin', 'sí', '5\nfin'], '5 no es mayor que 5, así que salta la línea de dentro.'],
    ['else:', 'n = 4\nif n > 9:\n    print("grande")\nelse:\n    print("chico")', 'chico', ['grande', 'grande\nchico', '4'], 'No se cumple: solo se ejecuta el else.'],
    ['a or b', 'print(3 > 5 or 2 == 2)', 'True', ['False', '2', 'or'], 'La segunda parte se cumple, y con or basta una.'],
    ['a == b', 'print("a" == "A")', 'False', ['True', 'a', 'Aa'], 'Mayúscula y minúscula son distintas.'],
  ]),

  M('vueltas', 'El río de las vueltas', 'Bucles', '🌀', '#22D3EE', 'python', { leccion: 'l-fund-bucles', reto: 'log-1' }, [
    ['for i in range(3):', 'Repite tres veces: i vale 0, 1 y 2', '🔁', 'range(3) cuenta desde 0 y se detiene antes del 3.'],
    ['while vidas > 0:', 'Repite mientras se cumpla', '⏳', 'while significa mientras.'],
    ['break', 'Sale del bucle ahora mismo', '🛑', 'Corta la repetición y sigue debajo.'],
    ['continue', 'Salta a la vuelta siguiente', '⏭️', 'No termina el bucle: solo esta vuelta.'],
    ['range(1, 4)', 'Cuenta 1, 2 y 3', '🔢', 'El primer número entra y el último no.'],
    ['total += i', 'Suma i a lo que ya había en total', '🐷', 'Es una forma corta de total = total + i.'],
  ], {
    titulo: 'Contar peces en el río', codigo: ['total = 0', 'for pez in range(1, 4):', '    total += pez', 'print(total)'],
    pasos: [
      [1, { total: '0' }, [], 'La cesta empieza vacía.'],
      [2, { total: '0', pez: '1' }, [], 'Primera vuelta: pez vale uno.'],
      [3, { total: '1', pez: '1' }, [], 'Cero más uno: hay uno en la cesta.'],
      [2, { total: '1', pez: '2' }, [], 'Volvemos arriba. Ahora pez vale dos.'],
      [3, { total: '3', pez: '2' }, [], 'Uno más dos: tres.'],
      [2, { total: '3', pez: '3' }, [], 'Última vuelta: pez vale tres.'],
      [3, { total: '6', pez: '3' }, [], 'Tres más tres: seis.'],
      [4, { total: '6', pez: '3' }, ['6'], 'No quedan números. Sale del bucle y muestra seis.'],
    ],
  }, [
    ['for i in range(3):', 'Repite cinco veces', ['for', 'i', 'in', 'range(5)', ':']],
    ['while vidas > 0:', 'Repite mientras agua sea menor que 10', ['while', 'agua', '<', '10', ':']],
    ['total += i', 'Suma 2 a puntos, en corto', ['puntos', '+=', '2']],
    ['range(1, 4)', 'Cuenta del 1 al 5', ['range', '(', '1', ',', '6', ')']],
  ], [
    ['for i in range(3):', 'for i in range(3):\n    print(i)', '0\n1\n2', ['1\n2\n3', '0\n1\n2\n3', '3'], 'range(3) empieza en 0 y no llega al 3.'],
    ['break', 'for i in range(5):\n    if i == 2:\n        break\n    print(i)', '0\n1', ['0\n1\n2', '0\n1\n3\n4', '2'], 'Al llegar a 2 sale antes de mostrarlo.'],
    ['total += i', 't = 0\nfor i in range(1, 4):\n    t += i\nprint(t)', '6', ['3', '10', '123'], 'Suma 1 + 2 + 3. El 4 no entra.'],
    ['while vidas > 0:', 'n = 3\nwhile n > 0:\n    n -= 1\nprint(n)', '0', ['1', '3', '3\n2\n1'], 'Resta hasta que n vale 0 y muestra solo el final.'],
  ]),

  M('listas', 'El tren de las listas', 'Listas', '🚂', '#A78BFA', 'python', { leccion: 'l-fund-bucles', reto: 'log-2' }, [
    ['tren = ["a", "b"]', 'Crea una lista con dos cosas', '🚂', 'Los corchetes guardan varios valores en orden.'],
    ['tren[0]', 'El primer vagón', '🥇', 'Las posiciones empiezan en cero.'],
    ['tren[-1]', 'El último vagón', '🏁', 'Los números negativos cuentan desde el final.'],
    ['tren.append("c")', 'Añade un vagón al final', '➕', 'append significa añadir.'],
    ['len(tren)', 'Cuántos vagones hay', '🔢', 'La misma len que cuenta letras.'],
    ['"a" in tren', 'Pregunta si está en la lista', '🔍', 'Responde True o False.'],
  ], {
    titulo: 'El tren recoge animales', codigo: ['tren = ["oso", "pato"]', 'tren.append("zorro")', 'print(len(tren))', 'print(tren[0])', 'print(tren[-1])'],
    pasos: [
      [1, { tren: '["oso", "pato"]' }, [], 'El tren sale con un oso y un pato.'],
      [2, { tren: '["oso", "pato", "zorro"]' }, [], 'append engancha al zorro al final.'],
      [3, { tren: '["oso", "pato", "zorro"]' }, ['3'], 'len cuenta los vagones: tres.'],
      [4, { tren: '["oso", "pato", "zorro"]' }, ['3', 'oso'], 'El vagón cero es el primero: el oso.'],
      [5, { tren: '["oso", "pato", "zorro"]' }, ['3', 'oso', 'zorro'], 'Y menos uno es el último: el zorro.'],
    ],
  }, [
    ['tren = ["a", "b"]', 'Crea una lista con 1 y 2', ['nums', '=', '[', '1', ',', '2', ']']],
    ['tren.append("c")', 'Añade "pez" a la lista mar', ['mar', '.', 'append', '(', '"pez"', ')']],
    ['tren[-1]', 'El último de la lista mar', ['mar', '[', '-1', ']']],
    ['"a" in tren', 'Pregunta si "pez" está en mar', ['"pez"', 'in', 'mar']],
  ], [
    ['tren[0]', 'a = [4, 5, 6]\nprint(a[1])', '5', ['4', '6', '1'], 'La posición 1 es la segunda, porque se cuenta desde 0.'],
    ['len(tren)', 'a = [9, 9]\na.append(9)\nprint(len(a))', '3', ['2', '27', '9'], 'len cuenta cuántos hay, no los suma.'],
    ['tren[-1]', 'a = ["x", "y", "z"]\nprint(a[-1])', 'z', ['x', 'y', '-1'], 'El -1 es el último.'],
    ['"a" in tren', 'print(3 in [1, 2])', 'False', ['True', '3', '0'], 'El 3 no está en la lista.'],
  ]),

  M('funciones', 'El taller de las funciones', 'Funciones', '🛠️', '#F472B6', 'python', { leccion: 'l-fund-funciones', reto: 'pb-1' }, [
    ['def doble(n):', 'Crea una máquina llamada doble que recibe n', '🏭', 'def viene de definir.'],
    ['return n * 2', 'Devuelve el resultado y termina', '🎁', 'Lo que devuelves se puede guardar.'],
    ['doble(4)', 'Pone la máquina en marcha con un 4', '▶️', 'Hasta que no la llamas, no hace nada.'],
    ['x = doble(4)', 'Guarda lo que devolvió la máquina', '📥', 'La llamada se cambia por su resultado.'],
    ['def suma(a, b):', 'Una máquina que recibe dos cosas', '✌️', 'Los datos se separan con una coma.'],
    ['def hola(n="Ana"):', 'Usa Ana si no le das nada', '🎭', 'Es un valor por defecto.'],
  ], {
    titulo: 'La máquina de duplicar', codigo: ['def doble(n):', '    return n * 2', '', 'x = doble(4)', 'print(x)'],
    pasos: [
      [1, {}, [], 'Python aprende a hacer la máquina, pero aún no la usa.'],
      [4, {}, [], 'Aquí la llamamos y le damos un cuatro.'],
      [1, { n: '4' }, [], 'Entramos en la máquina. n vale cuatro.'],
      [2, { n: '4' }, [], 'Calcula cuatro por dos y devuelve ocho.'],
      [4, { x: '8' }, [], 'El ocho vuelve y se guarda en x. La caja n ya no existe.'],
      [5, { x: '8' }, ['8'], 'La pantalla muestra ocho.'],
    ],
  }, [
    ['def doble(n):', 'Crea la función triple, que recibe n', ['def', 'triple', '(', 'n', ')', ':']],
    ['doble(4)', 'Llama a triple con un 5', ['triple', '(', '5', ')']],
    ['x = doble(4)', 'Guarda en r lo que devuelve triple(2)', ['r', '=', 'triple', '(', '2', ')']],
    ['def suma(a, b):', 'Crea la función resta, que recibe a y b', ['def', 'resta', '(', 'a', ',', 'b', ')', ':']],
  ], [
    ['return n * 2', 'def f(n):\n    return n + 1\n\nprint(f(2) + f(3))', '7', ['5', '6', '34'], 'f(2) da 3 y f(3) da 4. Juntos, 7.'],
    ['doble(4)', 'def saluda():\n    print("hola")\n\nprint("fin")', 'fin', ['hola\nfin', 'hola', 'fin\nhola'], 'Nadie llamó a saluda, así que no se ejecuta.'],
    ['def hola(n="Ana"):', 'def hola(n="Ana"):\n    return n\n\nprint(hola(), hola("Leo"))', 'Ana Leo', ['Leo Leo', 'Ana Ana', 'n Leo'], 'Sin dato usa Ana; con dato, el que le das.'],
    ['x = doble(4)', 'def f(n):\n    n = 9\n\nx = 1\nf(x)\nprint(x)', '1', ['9', '10', 'None'], 'La n de dentro es otra caja: x no cambia.'],
  ]),

  M('web', 'La ciudad de la web', 'JavaScript', '🌐', '#FDE047', 'javascript', { leccion: 'l-front-js', reto: 'fe-1' }, [
    ['console.log("hola")', 'Muestra un mensaje, como print', '🖥️', 'Sale en la consola del navegador.'],
    ['const pi = 3.14;', 'Una caja que no se puede volver a asignar', '🔒', 'const viene de constante.'],
    ['let puntos = 0;', 'Una caja que sí puede cambiar', '🔓', 'Usa let solo si el valor va a cambiar.'],
    ['a === b', 'Pregunta si son iguales y del mismo tipo', '⚖️', 'En JavaScript se usan tres iguales.'],
    ['(n) => n * 2', 'Una función corta, con flecha', '🏹', 'Recibe n y devuelve su doble.'],
    ['`Hola, ${nombre}`', 'Mete una caja dentro de un texto', '💌', 'Va entre acentos graves, no entre comillas.'],
  ], {
    titulo: 'El botón de los puntos', codigo: ['let puntos = 0;', 'const sumar = (n) => { puntos += n; };', 'sumar(5);', 'sumar(10);', 'console.log(`Llevas ${puntos}`);'],
    pasos: [
      [1, { puntos: '0' }, [], 'Empiezas con cero puntos. Es let porque van a cambiar.'],
      [2, { puntos: '0', sumar: 'función' }, [], 'Creamos una función con flecha. Todavía no se ejecuta.'],
      [3, { puntos: '5', sumar: 'función' }, [], 'La llamamos con cinco: ya llevas cinco puntos.'],
      [4, { puntos: '15', sumar: 'función' }, [], 'Otra vez, con diez: quince.'],
      [5, { puntos: '15', sumar: 'función' }, ['Llevas 15'], 'El texto muestra el valor de puntos.'],
    ],
  }, [
    ['let puntos = 0;', 'Crea vidas con un 3; podrá cambiar', ['let', 'vidas', '=', '3', ';']],
    ['const pi = 3.14;', 'Crea color con "azul"; no se reasignará', ['const', 'color', '=', '"azul"', ';']],
    ['console.log("hola")', 'Muestra vidas en la consola', ['console', '.', 'log', '(', 'vidas', ')']],
    ['(n) => n * 2', 'Función que recibe x y le suma 1', ['(', 'x', ')', '=>', 'x', '+', '1']],
  ], [
    ['a === b', 'console.log(5 === "5");', 'false', ['true', '5', 'False'], 'Uno es número y el otro texto. En JavaScript va en minúscula.'],
    ['(n) => n * 2', 'const f = (n) => n + 3;\nconsole.log(f(4));', '7', ['43', 'n + 3', '4'], 'La flecha devuelve 4 + 3.'],
    ['let puntos = 0;', 'let a = 1;\na = a + 1;\nconsole.log(a);', '2', ['1', '11', 'a + 1'], 'let permite cambiar el valor.'],
    ['`Hola, ${nombre}`', 'const n = 2;\nconsole.log(`Hay ${n * 3} luces`);', 'Hay 6 luces', ['Hay ${n * 3} luces', 'Hay 23 luces', 'Hay n * 3 luces'], 'Dentro de ${ } se puede calcular.'],
  ]),

  M('datos', 'La biblioteca de los datos', 'SQL', '📚', '#93C5FD', 'sql', { leccion: 'l-sql-consultas', reto: 'sql-1' }, [
    ['SELECT titulo', 'Elige qué columna quieres ver', '👉', 'select significa seleccionar.'],
    ['FROM libros', 'Dice de qué tabla salen los datos', '🗄️', 'from significa de o desde.'],
    ['WHERE paginas > 100', 'Se queda solo con las filas que cumplen', '🧹', 'where significa donde.'],
    ['ORDER BY paginas', 'Ordena de menor a mayor', '📶', 'Con DESC al final, de mayor a menor.'],
    ['LIMIT 1', 'Devuelve una fila como máximo', '☝️', 'Útil para ver solo la primera.'],
    ['COUNT(*)', 'Cuenta cuántas filas hay', '🧮', 'count significa contar.'],
  ], {
    titulo: 'La bibliotecaria busca un libro', codigo: ['SELECT titulo', 'FROM libros', "WHERE tema = 'ciencia'", 'ORDER BY paginas', 'LIMIT 1;'], tabla: LIBROS,
    pasos: [
      [2, { libros: 'Luna 90 · Marte 200 · Robots 150' }, [], 'Aunque se escribe segunda, primero mira la tabla: hay tres libros.'],
      [3, { quedan: 'Marte 200 · Robots 150' }, [], 'WHERE deja solo los de ciencia. Luna, que es un cuento, sale.'],
      [1, { quedan: 'Marte · Robots' }, [], 'SELECT se queda con la columna del título.'],
      [4, { quedan: 'Robots · Marte' }, [], 'ORDER BY los ordena por páginas: Robots tiene menos.'],
      [5, { quedan: 'Robots' }, ['Robots'], 'LIMIT uno entrega solo el primero: Robots.'],
    ],
  }, [
    ['SELECT titulo', 'Los títulos de la tabla libros', ['SELECT', 'titulo', 'FROM', 'libros', ';']],
    ['WHERE paginas > 100', 'Títulos con menos de 100 páginas', ['SELECT titulo', 'FROM libros', 'WHERE', 'paginas', '<', '100', ';']],
    ['COUNT(*)', 'Cuántos libros hay', ['SELECT', 'COUNT(*)', 'FROM', 'libros', ';']],
    ['ORDER BY paginas', 'Títulos, ordenados por páginas', ['SELECT titulo', 'FROM libros', 'ORDER BY', 'paginas', ';']],
  ], [
    ['WHERE paginas > 100', 'SELECT titulo FROM libros\nWHERE paginas < 100;', 'Luna', ['Marte\nRobots', 'Luna\nRobots', '90'], 'Solo Luna, con 90 páginas, tiene menos de 100.'],
    ['COUNT(*)', "SELECT COUNT(*) FROM libros\nWHERE tema = 'ciencia';", '2', ['3', '350', 'Marte\nRobots'], 'Cuenta filas: Marte y Robots.'],
    ['ORDER BY paginas', 'SELECT titulo FROM libros\nORDER BY paginas DESC;', 'Marte\nRobots\nLuna', ['Luna\nRobots\nMarte', 'Luna\nMarte\nRobots', 'Marte'], 'DESC va de mayor a menor: 200, 150 y 90.'],
    ['LIMIT 1', 'SELECT titulo FROM libros\nORDER BY paginas LIMIT 1;', 'Luna', ['Marte', 'Robots', '1'], 'Ordenados de menor a mayor, el primero es Luna.'],
  ]),
];

const JUEGOS = ['toca', 'parejas', 'arma', 'sale'];
const PIEZAS = new Map(MUNDOS.flatMap((m) => m.piezas.map((p) => [p.id, p])));

module.exports = { MUNDOS, JUEGOS, PIEZAS, LIBROS };
