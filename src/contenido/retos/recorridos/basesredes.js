// El recorrido "Mira → Entiende → Practica guiado" de Bases de datos y redes (br-1 a br-8).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.

module.exports = {
  'br-1': {
    corto: '¿Uno o muchos?',
    min: 9,
    ejemplos: ['cardinalidad([("Ana", "Luna"), ("Ana", "Max")])', 'sin_pareja(["Ana", "Eva"], [("Ana", "Luna")])', 'cabe("1:N", [("Ana", "Luna")], ("Beto", "Luna"))'],
    video: [
      {
        titulo: 'La idea: dos preguntas',
        codigo: `autor  ---- escribe ----  libro

¿Un autor, cuántos libros?    muchos
¿Un libro, cuántos autores?   muchos

        N : M`,
        subtitulos: [
          'La cardinalidad dice con cuántos se puede juntar cada uno.',
          'Pregunta siempre en las dos direcciones.',
          'Con una sola pregunta te quedas a medias.',
        ],
      },
      {
        titulo: 'Mirarlo en una lista',
        codigo: `llave     puerta
A    ───  1
A    ───  2       A abre dos puertas
B    ───  3

ninguna puerta se repite  →  1:N`,
        subtitulos: [
          'Busca repetidos en cada columna, por separado.',
          'Se repite a la izquierda: alguien tiene varias parejas.',
          'Si se repite en las dos, es de muchos a muchos.',
        ],
      },
      {
        titulo: 'La regla es un máximo',
        codigo: `Regla: cada puerta tiene UNA llave

A ─ 1       bien
A ─ 2       bien, otra puerta
B ─ 1       no: la puerta 1 ya tiene llave`,
        subtitulos: [
          'La regla dice hasta dónde se puede llegar.',
          'Que hoy cada llave abra una sola puerta no rompe nada.',
          'Antes de añadir, imagina la lista con la pareja nueva puesta.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `A ─ 1
A ─ 1      la misma pareja, apuntada dos veces

# Mal: "A tiene dos puertas"
# Bien: es una sola pareja repetida`,
        subtitulos: [
          'El error más común: contar dos veces la misma pareja.',
          'Quita las repetidas antes de contar.',
          'En Python, un set no guarda repetidos.',
        ],
      },
    ],
    traza: {
      codigo: `votos = [(1, 50), (2, 60), (1, 50)]
sin_repetir = set(votos)
print(len(votos), len(sin_repetir))
propuestas = {p for _, p in sin_repetir}
print(sorted(propuestas))
print(70 in propuestas)`,
      notas: {
        1: 'Parejas de socio y propuesta. El socio 1 pulsó dos veces.',
        2: 'Un set quita las parejas repetidas.',
        3: 'Había 3 y quedan 2.',
        4: 'Otro set con solo el segundo dato. El _ dice "este no me interesa".',
        5: 'Dos propuestas distintas.',
        6: 'Con in preguntas si algo está.',
        fin: 'Con sets y len puedes saber si algo se repite sin comparar uno por uno.',
      },
    },
    quiz: {
      pregunta: 'En una lista hay 5 parejas distintas y solo 3 nombres distintos a la izquierda. ¿Qué sabes?',
      opciones: ['Alguien de la izquierda tiene varias parejas', 'Alguien de la derecha tiene varias parejas', 'Es 1:1'],
      correcta: 0,
      porque: ['Eso es: 5 parejas no caben en 3 nombres sin repetir alguno.', 'Para eso hay que contar los de la derecha.', 'En 1:1 habría 5 nombres.'],
    },
    guiado: {
      enunciado: 'Completa **hay_repetidos(lista)**: True si algún elemento aparece más de una vez.',
      codigo: `def hay_repetidos(lista):
    distintos = ___(lista)
    return ___(distintos) ___ len(lista)`,
      huecos: [
        { ok: ['set'], pista: 'El tipo de Python que no guarda repetidos.' },
        { ok: ['len'], pista: 'Cuántos hay.' },
        { ok: ['<', '!='], pista: 'Si había repetidos, quedan menos.' },
      ],
      comprueba: 'hay_repetidos([1, 2, 1]) is True and hay_repetidos([1, 2]) is False',
    },
  },

  'br-2': {
    corto: 'Del dibujo al SQL',
    min: 11,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una flecha entre fichas',
        codigo: `equipos              jugadores
id  nombre           id  nombre  equipo_id
1   Leones           7   Sam     1  ──▶ Leones
2   Tigres           8   Kim     1  ──▶ Leones`,
        subtitulos: [
          'La clave foránea es un número que apunta a otra tabla.',
          'Va en el lado de muchos: cada jugador tiene un equipo.',
          'Al revés no cabe: un equipo necesitaría una lista en una casilla.',
        ],
      },
      {
        titulo: 'Muchos con muchos: una tabla en medio',
        codigo: `recetas        usos                     ingredientes
1 Arepa        receta  ingrediente      1 Maíz
2 Sopa         1       1                2 Sal
               1       2
               2       1
               2       2`,
        subtitulos: [
          'Una receta lleva varios ingredientes y un ingrediente va en varias recetas.',
          'La tabla de en medio tiene una fila por pareja.',
          'Ahí también va lo que es de la pareja: la cantidad.',
        ],
      },
      {
        titulo: 'Reglas que la base vigila',
        codigo: `NOT NULL      no puede faltar
UNIQUE        no se puede repetir
REFERENCES    tiene que existir en la otra tabla
PRIMARY KEY   identifica la fila`,
        subtitulos: [
          'Las reglas se escriben una vez, al crear la tabla.',
          'Si un programa se equivoca, la base dice que no.',
          'Es la última defensa, y no se despista.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `-- Mal: cada receta podría usar UN ingrediente
receta_id INTEGER PRIMARY KEY

-- Bien: lo que no se repite es la pareja
PRIMARY KEY (receta_id, ingrediente_id)`,
        subtitulos: [
          'El error más común: poner la clave en una sola de las dos columnas.',
          'Cada columna sí se puede repetir. La pareja, no.',
          'La clave de dos columnas va al final, en su propia línea.',
        ],
      },
    ],
    traza: {
      codigo: `CREATE TABLE salas (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL UNIQUE
);
CREATE TABLE sillas (
  id INTEGER PRIMARY KEY,
  sala_id INTEGER NOT NULL REFERENCES salas(id)
);
INSERT INTO sillas (id, sala_id) VALUES (1, 9);`,
      titulo: 'Léelo como lo lee la base de datos',
      rotulo: 'Lo que ya sabe',
      pasos: [
        { l: 1, m: [['tablas', 'salas']], nota: 'Crea primero la tabla a la que apuntarán las flechas.' },
        { l: 2, m: [['tablas', 'salas'], ['clave', 'id']], nota: 'Cada sala tiene un número que no se repite.' },
        { l: 3, m: [['tablas', 'salas'], ['nombre', 'obligatorio y sin repetir']], nota: 'Dos reglas en la misma columna.' },
        { l: 5, m: [['tablas', 'salas, sillas']], nota: 'La segunda tabla: el lado de muchos.' },
        { l: 7, m: [['tablas', 'salas, sillas'], ['flecha', 'sillas → salas']], nota: 'Cada silla apunta a una sala que tiene que existir.' },
        { l: 9, m: [['salas', '0 filas'], ['pide', 'la sala 9']], nota: 'Intenta poner una silla en la sala 9, que no existe.' },
        { l: null, m: [['sillas', '0 filas']], s: 'FOREIGN KEY constraint failed', nota: 'Con las claves foráneas activadas, la base la rechaza.' },
      ],
    },
    quiz: {
      pregunta: 'Un autobús tiene muchos viajes y cada viaje usa un autobús. ¿Dónde va la clave foránea?',
      opciones: ['En autobuses', 'En viajes', 'En una tabla en medio'],
      correcta: 1,
      porque: ['Un autobús tendría que guardar una lista de viajes.', 'Eso es: viajes es el lado de muchos.', 'Solo hace falta si es de muchos a muchos.'],
    },
    guiado: {
      enunciado: 'Completa la tabla que junta recetas e ingredientes. La cantidad es obligatoria.',
      codigo: `CREATE TABLE usos (
  receta_id INTEGER NOT NULL ___ recetas(id),
  ingrediente_id INTEGER NOT NULL REFERENCES ingredientes(id),
  cantidad REAL ___,
  PRIMARY KEY (receta_id, ___)
);`,
      huecos: [
        { ok: ['REFERENCES', 'references'], pista: 'La palabra que crea la flecha. Está en la línea de abajo.' },
        { ok: ['NOT NULL', 'not null'], pista: 'Dos palabras: no puede faltar.' },
        { ok: ['ingrediente_id'], pista: 'La otra mitad de la pareja.' },
      ],
    },
  },

  'br-3': {
    corto: 'Cierres y claves',
    min: 14,
    ejemplos: ['cierre(["guia"], [(("guia",), "cliente"), (("cliente",), "ciudad")])', 'claves(["a", "b"], [(("a",), "b")])', 'rompen_3fn(["a", "b", "c"], [(("a",), "b"), (("b",), "c")])'],
    video: [
      {
        titulo: 'La idea: un dato en veinte sitios',
        codigo: `pelicula   director   pais del director
Uno        Vega       Perú
Dos        Vega       Perú
Tres       Vega       Chile   ← ¿cuál es?`,
        subtitulos: [
          'El país depende del director, no de la película.',
          'Como se repite, un día alguien lo cambia en un solo sitio.',
          'Normalizar es guardar cada dato una sola vez.',
        ],
      },
      {
        titulo: 'Tirar del hilo',
        codigo: `película → director
director → país

Sé:  película
     película, director
     película, director, país
     nada nuevo: termino`,
        subtitulos: [
          'Empieza con lo que sabes y sigue las flechas.',
          'Lo que acabas de aprender puede abrir otra flecha.',
          'Para cuando una vuelta entera no te enseña nada.',
        ],
      },
      {
        titulo: '¿Es una clave?',
        codigo: `{película}              lo da todo      clave
{película, director}    lo da todo      le sobra director
{director}              no da película  no es clave`,
        subtitulos: [
          'Una clave lo averigua todo.',
          'Y no le sobra nada: si contiene otra clave, no cuenta.',
          'Por eso conviene probar primero los grupos pequeños.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `sala, hora → película

Sé: sala
# Mal: "sala está en la flecha, así que sé la película"
# Bien: también necesito la hora`,
        subtitulos: [
          'El error más común: usar una flecha teniendo solo la mitad.',
          'Hacen falta todas las columnas de la izquierda.',
          'En Python: set(izquierda) <= sabidas pregunta si están todas.',
        ],
      },
    ],
    traza: {
      codigo: `avisa = {1: 2, 2: 3, 7: 1}
saben = {1}
antes = 0
while len(saben) > antes:
    antes = len(saben)
    saben = saben | {avisa[p] for p in saben if p in avisa}
    print(sorted(saben))
print({1, 3} <= saben)`,
      notas: {
        1: 'Qué vecino le cuenta el secreto a cuál. Cada uno es el número de su casa.',
        2: 'Al principio solo lo sabe la casa 1.',
        3: 'Cuántos lo sabían en la vuelta anterior.',
        4: 'Sigue mientras lo sepa alguien más.',
        5: 'Apunta cuántos son antes de esta vuelta.',
        6: 'Se suman los avisados. | junta dos conjuntos.',
        7: 'Cada vez más gente, hasta que se queda igual.',
        8: '¿Están la 1 y la 3 entre las que lo saben? <= es "está dentro de".',
        fin: 'La 7 no se enteró: nadie le avisa. Repetir hasta que nada cambie sirve para muchos problemas.',
      },
    },
    quiz: {
      pregunta: 'Tabla (a, b, c) con a → b y b → c. ¿Qué flecha rompe la tercera forma normal?',
      opciones: ['a → b', 'b → c', 'Ninguna'],
      correcta: 1,
      porque: ['a es la clave: puede decidir lo que quiera.', 'Eso es: b no es clave y c no está en la clave.', 'Mira la que no sale de la clave.'],
    },
    guiado: {
      enunciado: 'Completa **parejas_que_suman(numeros, meta)**: todos los grupos de 2 números que suman la meta.',
      codigo: `from itertools import combinations

def parejas_que_suman(numeros, meta):
    buenas = []
    for grupo in ___(numeros, ___):
        if sum(grupo) == meta:
            buenas.___(grupo)
    return buenas`,
      huecos: [
        { ok: ['combinations'], pista: 'La función importada arriba.' },
        { ok: ['2'], pista: 'Cuántos lleva cada grupo.' },
        { ok: ['append'], pista: 'Añadir al final de una lista.' },
      ],
      comprueba: 'parejas_que_suman([1, 2, 3, 4], 5) == [(1, 4), (2, 3)]',
    },
  },

  'br-4': {
    corto: 'Direcciones y rutas',
    min: 12,
    ejemplos: ['a_numero("192.168.1.130")', 'red("192.168.1.130", 26)', 'ruta("8.8.8.8", [("0.0.0.0/0", "Internet")])'],
    video: [
      {
        titulo: 'La idea: el código postal',
        codigo: `10.1.5.9 /16

10.1       el barrio  (la red)
    .5.9   la casa    (el equipo)

/16: los primeros 16 bits son del barrio`,
        subtitulos: [
          'Una dirección IP tiene dos partes: la red y el equipo.',
          'El número tras la barra dice dónde se corta.',
          'Mismo barrio: vas a pie. Otro barrio: pasas por el router.',
        ],
      },
      {
        titulo: 'Bloques del mismo tamaño',
        codigo: `Estanterías de 8 cajas:

0-7    8-15    16-23    24-31

¿Dónde empieza la de la caja 21?
21 - 21 % 8 = 21 - 5 = 16`,
        subtitulos: [
          'Las redes también son bloques seguidos del mismo tamaño.',
          'Quita lo que sobra y llegas al principio del bloque.',
          'El % te da justo lo que sobra.',
        ],
      },
      {
        titulo: 'Gana el cartel más concreto',
        codigo: `Carteles en la carretera:

"Todo lo demás"     →
"Al sur"            →
"Al pueblo Luna"    →    ¿vas a Luna? este`,
        subtitulos: [
          'Varios carteles pueden servir a la vez.',
          'Sigue el que más precisa a dónde va.',
          'Más bits de red es un cartel más concreto.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: comparar los bits como texto
"8" > "16"        # True: el texto mira letra a letra

# Bien
int("8") > int("16")   # False`,
        subtitulos: [
          'El error más común: olvidar que split devuelve textos.',
          'Como texto, "8" va después de "16".',
          'Conviértelos con int antes de comparar.',
        ],
      },
    ],
    traza: {
      codigo: `hora = "02:15:30"
total = 0
for parte in hora.split(":"):
    total = total * 60 + int(parte)
    print(total)
bloque = 900
print(total - total % bloque)`,
      notas: {
        1: 'Horas, minutos y segundos, en un texto.',
        2: 'Empieza en 0.',
        3: 'Un trozo cada vez, de izquierda a derecha.',
        4: 'Lo que llevaba pasa a valer 60 veces más, y suma el nuevo.',
        5: '2 horas; 135 minutos; 8130 segundos.',
        6: 'Bloques de 15 minutos: 900 segundos.',
        7: 'El principio del bloque en el que cae.',
        fin: 'Con las direcciones IP es igual, pero cada trozo vale 256 veces más que el siguiente.',
      },
    },
    quiz: {
      pregunta: 'Estanterías de 64. ¿Dónde empieza la del número 200?',
      expr: '200 - 200 % 64',
      opciones: ['128', '192', '200'],
      correcta: 1,
      porque: ['Esa va del 128 al 191.', 'Eso es: 200 % 64 es 8, y 200 - 8 es 192.', 'Solo empieza en 200 si el resto fuera 0.'],
    },
    guiado: {
      enunciado: 'Completa **tarifa(peso, tabla)**: la tabla es [(hasta, precio)]. Elige el tope más pequeño en el que cabe el peso. Si no cabe en ninguno, None.',
      codigo: `def tarifa(peso, tabla):
    precio, mejor = ___, None
    for hasta, cuesta in tabla:
        if peso ___ hasta and (mejor is None or hasta < mejor):
            precio, mejor = cuesta, ___
    return precio`,
      huecos: [
        { ok: ['None'], pista: 'Lo que devuelves si no hay ninguna.' },
        { ok: ['<='], pista: 'Cabe si pesa eso o menos.' },
        { ok: ['hasta'], pista: 'Recuerda el tope que va ganando.' },
      ],
      comprueba: 'tarifa(3, [(10, 90), (5, 50), (1, 20)]) == 50 and tarifa(99, [(10, 90)]) is None',
    },
  },

  'br-5': {
    corto: 'Preguntar al DNS',
    min: 13,
    ejemplos: ['resolver("a.com", {"raiz": {"com": ("NS", "srv-com")}, "srv-com": {"a.com": ("A", "203.0.113.5")}})', 'resolver("a.org", {"raiz": {}})'],
    video: [
      {
        titulo: 'La idea: "yo no lo sé, pregunta allí"',
        codigo: `¿Dónde se sienta Eva, de Ventas, en Cali?

Recepción     "Cali es el piso 3"
Piso 3        "Ventas es la sala B"
Sala B        "Eva está en la mesa 12"`,
        subtitulos: [
          'Nadie tiene la lista entera de la empresa.',
          'Cada uno sabe a quién preguntar después.',
          'El DNS funciona así, empezando por la raíz.',
        ],
      },
      {
        titulo: 'De derecha a izquierda',
        codigo: `blog.escuela.co

quito por la izquierda hasta encontrar a alguien:
blog.escuela.co    ¿lo conoces?   no
escuela.co         ¿lo conoces?   no
co                 sí: pregunta a su servidor`,
        subtitulos: [
          'Pregunta primero por el nombre completo.',
          'Si no lo conoce, prueba con un trozo menos.',
          'Un trozo va de punto a punto: miescuela no es escuela.',
        ],
      },
      {
        titulo: 'Un papel con fecha de caducidad',
        codigo: `Apunto a las 10:00   "mesa 12, vale 30 minutos"

10:29   uso el papel
10:30   ya no vale: pregunto otra vez`,
        subtitulos: [
          'Guardar la respuesta ahorra todo el recorrido.',
          'Pero Eva puede cambiar de mesa: por eso caduca.',
          'Apunta la hora en que deja de valer, no solo cuánto dura.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Pregunto por  juan.escuela.co
El servidor tiene:  escuela.co → mesa 5

# Mal: "se parece, me sirve la mesa 5"
# Bien: esa mesa es de escuela.co, no de juan`,
        subtitulos: [
          'El error más común: dar por buena la dirección de otro nombre.',
          'Una dirección solo vale para el nombre completo.',
          'Con un nombre más corto solo sirve "pregunta a este otro".',
        ],
      },
    ],
    traza: {
      codigo: `ruta = "fotos/viaje/playa"
trozos = ruta.split("/")
for i in range(len(trozos)):
    print("/".join(trozos[i:]))
permisos = {"viaje": ("ver", "Ana")}
que, quien = permisos.get("viaje", (None, None))
print(que, quien)
que, quien = permisos.get("casa", (None, None))
print(que, quien)`,
      notas: {
        1: 'Un texto con trozos separados por barras.',
        2: 'La lista de trozos.',
        3: 'i es cuántos trozos quito por la izquierda.',
        4: 'Vuelve a unir los que quedan.',
        5: 'Un diccionario que guarda parejas.',
        6: 'get da la pareja, y se reparte en dos variables.',
        7: 'Está.',
        8: 'No está: get devuelve lo que le dices, dos None.',
        9: 'Sin errores y sin if.',
        fin: 'split, join y get con un valor por defecto: con eso se recorre un nombre.',
      },
    },
    quiz: {
      pregunta: 'Guardas algo en el segundo 200 y vale 50 segundos. ¿Hasta cuándo sirve?',
      opciones: ['Hasta el 249; en el 250 ya no', 'Hasta el 250, incluido', 'Siempre'],
      correcta: 0,
      porque: ['Eso es: tienen que haber pasado menos de 50.', 'En el 250 ya pasaron 50 justos.', 'Para eso está el plazo.'],
    },
    guiado: {
      enunciado: 'Completa la clase **Parquimetro**: pagar da unos minutos, y vigente dice si el tique todavía vale.',
      codigo: `class Parquimetro:
    def __init__(self):
        self.fin = ___

    def pagar(self, placa, minutos, ahora):
        self.fin[placa] = ahora ___ minutos

    def vigente(self, placa, ahora):
        return ahora ___ self.fin.get(placa, 0)`,
      huecos: [
        { ok: ['{}', 'dict()'], pista: 'Un diccionario vacío.' },
        { ok: ['+'], pista: 'La hora en que termina.' },
        { ok: ['<'], pista: 'Al llegar justo a la hora ya no vale.' },
      ],
      comprueba: '(lambda p: (p.pagar("ABC", 30, 100), p.vigente("ABC", 129), p.vigente("ABC", 130), p.vigente("X", 1)))(Parquimetro()) == (None, True, False, False)',
    },
  },

  'br-6': {
    corto: 'Ordenar lo que llega',
    min: 12,
    ejemplos: ['trocear("HOLA MUNDO", 4)', 'Receptor().recibir(0, "HOLA")', 'repetir([(0, "HOLA"), (4, "!")], 4)'],
    video: [
      {
        titulo: 'La idea: un libro por correo',
        codigo: `Mandas un libro, hoja por hoja

sobre 1:  empieza en la palabra 0
sobre 2:  empieza en la palabra 300
sobre 3:  empieza en la palabra 600

llegan:   3, 1, 1, 2`,
        subtitulos: [
          'El correo puede perder, repetir o desordenar sobres.',
          'Con el número de cada uno se puede volver a armar.',
          'El número es dónde empieza, no si es el primero o el segundo.',
        ],
      },
      {
        titulo: '"Tengo hasta aquí"',
        codigo: `llega el que empieza en 0      contesto  300
llega el que empieza en 600    contesto  300   ¡falta uno!
llega el que empieza en 300    contesto  900`,
        subtitulos: [
          'La respuesta dice qué es lo primero que falta.',
          'Si hay un hueco, se repite la misma respuesta.',
          'Al taparlo, salta de golpe: el de después ya estaba.',
        ],
      },
      {
        titulo: 'La sala de espera',
        codigo: `listo:     palabras 0 a 299
esperan:   600 → "..."

llega 300  →  listo hasta 599
¿está el 600 esperando?  sí  →  listo hasta 899
¿está el 900?            no  →  paro`,
        subtitulos: [
          'Lo que llega antes de tiempo se guarda aparte.',
          'Cuando avanza la parte lista, mira si el siguiente ya esperaba.',
          'Puede haber varios seguidos: sigue mirando.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: pegar lo que llega, según llega
texto += trozo

# llega dos veces  →  "HOLAHOLA"
# llega tarde      →  "HOLADO MUN"`,
        subtitulos: [
          'El error más común: confiar en que todo llega una vez y en orden.',
          'Mira el número antes de pegar nada.',
          'Si ya lo tenías, ignóralo.',
        ],
      },
    ],
    traza: {
      codigo: `turnos = {3: "Eva", 1: "Ana", 2: "Leo", 6: "Sam"}
toca = 1
atendidos = []
while toca in turnos:
    atendidos.append(turnos.pop(toca))
    toca += 1
print(atendidos)
print(turnos, toca)`,
      notas: {
        1: 'Llegaron desordenados. Falta quien tiene el 4 y el 5.',
        2: 'Empieza el turno 1.',
        3: 'Nadie todavía.',
        4: '¿Está quien tiene este turno?',
        5: 'pop lo saca del diccionario y te lo da.',
        6: 'Pasa al siguiente.',
        7: 'Los tres seguidos.',
        8: 'Sam espera: falta el 4.',
        fin: 'El while avanza todo lo que puede y para en el primer hueco.',
      },
    },
    quiz: {
      pregunta: 'Trozos de 10 letras. Llegaron el 0, el 10 y el 30. ¿Qué número contestas?',
      opciones: ['40', '20', '30'],
      correcta: 1,
      porque: ['Eso diría que tienes todo hasta el 39, y falta un trozo.', 'Eso es: es lo primero que falta.', 'El 30 ya llegó.'],
    },
    guiado: {
      enunciado: 'Completa **en_filas(lista, ancho)**: parte una lista en filas de ese ancho. La última puede quedar corta.',
      codigo: `def en_filas(lista, ancho):
    filas = []
    for i in range(0, ___(lista), ___):
        filas.append(lista[i:i ___ ancho])
    return filas`,
      huecos: [
        { ok: ['len'], pista: 'Cuántos elementos hay.' },
        { ok: ['ancho'], pista: 'De cuánto en cuánto avanza.' },
        { ok: ['+'], pista: 'La fila termina un ancho más allá.' },
      ],
      comprueba: 'en_filas([1, 2, 3, 4, 5], 2) == [[1, 2], [3, 4], [5]]',
    },
  },

  'br-7': {
    corto: 'URL y petición',
    min: 13,
    ejemplos: ['partir_url("https://tienda.com:8443/zapatos?talla=40#fotos")', 'peticion("http://museo.org/salas")', 'seguir("http://a.com/", {"http://a.com/": (301, "/b"), "http://a.com/b": (200, "Hola")})'],
    video: [
      {
        titulo: 'La idea: una dirección con partes',
        codigo: `https://cine.org:9000/salas?dia=2#mapa

https        cómo hablar
cine.org     con quién
9000         en qué puerta
/salas?dia=2 qué quiero
#mapa        solo para mí: no se envía`,
        subtitulos: [
          'Cada parte contesta una pregunta distinta.',
          'La puerta casi nunca se escribe: 80 en http, 443 en https.',
          'Lo que va tras # se queda en el navegador.',
        ],
      },
      {
        titulo: 'La carta que se manda',
        codigo: `GET /salas?dia=2 HTTP/1.1      qué quiero
Host: cine.org:9000            con quién hablo
                               línea vacía: he terminado`,
        subtitulos: [
          'La petición es texto, línea por línea.',
          'La línea vacía le dice al servidor que ya puede contestar.',
          'Sin ella, el servidor se queda esperando.',
        ],
      },
      {
        titulo: '"Nos hemos mudado"',
        codigo: `/viejo     301  →  /nuevo
/nuevo     200      aquí está

/a  301 → /b  301 → /a  301 → ...   ¡círculo!`,
        subtitulos: [
          'Un código que empieza por 3 suele mandarte a otra dirección.',
          'Vuelves a empezar con la nueva.',
          'Pon un límite: dos páginas pueden mandarse la una a la otra.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `url = "http://a.com/ver?ir=http://b.com"

url.split("/")          # corta por TODAS las barras
url.split("://", 1)     # corta solo por la primera`,
        subtitulos: [
          'El error más común: cortar más veces de la cuenta.',
          'Dentro de una dirección puede ir otra.',
          'split con un 1, o partition, cortan solo una vez.',
        ],
      },
    ],
    traza: {
      codigo: `linea = "Precio: 20: rebajado"
nombre, _, valor = linea.partition(":")
print(nombre)
print(valor.strip())
antes, corte, despues = "hola".partition(":")
print([antes, corte, despues])
print(repr("uno\\r\\ndos"))`,
      notas: {
        1: 'Una línea con dos veces los dos puntos.',
        2: 'partition corta por los primeros y da tres piezas.',
        3: 'Lo de antes.',
        4: 'Lo de después, entero. strip quita los espacios de los lados.',
        5: 'Aquí no hay dos puntos.',
        6: 'Todo queda en la primera pieza y las otras están vacías.',
        7: 'repr enseña los caracteres invisibles.',
        fin: 'partition nunca falla: si no encuentra el corte, da textos vacíos. Muy cómodo para partes opcionales.',
      },
    },
    quiz: {
      pregunta: '¿Qué da "a/b/c".partition("/")?',
      expr: '"a/b/c".partition("/")',
      opciones: ["('a', '/', 'b/c')", "('a', 'b', 'c')", "('a/b', '/', 'c')"],
      correcta: 0,
      porque: ['Eso es: corta solo por la primera barra.', 'Eso se parece a split, que corta por todas.', 'Ese es rpartition, que corta por la última.'],
    },
    guiado: {
      enunciado: 'Completa **quien_atiende(persona, desvios)**: sigue los desvíos de llamadas. Con más de 3, RuntimeError.',
      codigo: `def quien_atiende(persona, desvios):
    for _ in range(4):
        if persona ___ in desvios:
            return persona
        persona = desvios[___]
    ___ RuntimeError("Demasiados desvíos")`,
      huecos: [
        { ok: ['not'], pista: 'Si no tiene desvío, atiende ella.' },
        { ok: ['persona'], pista: 'Busca el desvío de quien toca ahora.' },
        { ok: ['raise'], pista: 'La palabra que lanza un error.' },
      ],
      comprueba: 'quien_atiende("Ana", {"Ana": "Leo", "Leo": "Eva"}) == "Eva"',
    },
  },

  'br-8': {
    corto: 'El viaje completo',
    min: 12,
    ejemplos: ['Navegador(30, 50, 60).visitar("https://tienda.com/", 0)', 'Navegador(40, 60, 300).visitar("http://museo.org/", 0)'],
    video: [
      {
        titulo: 'La idea: llamar a un restaurante',
        codigo: `buscar el número        DNS
"¿aló?"  "¿aló?"        TCP
"¿hablo con Casa Luna?" TLS
"una mesa para dos"     HTTP`,
        subtitulos: [
          'Antes de pedir nada hay varios pasos.',
          'Van siempre en el mismo orden.',
          'Y cada uno te hace esperar.',
        ],
      },
      {
        titulo: 'La segunda vez es más rápida',
        codigo: `sin colgar:      "y otra silla, por favor"

ya colgaste:     no buscas el número, pero
                 vuelves a llamar y a saludar`,
        subtitulos: [
          'Si la llamada sigue abierta, vas directo a la petición.',
          'Si colgaste, el número todavía lo tienes apuntado.',
          'Son dos memorias distintas: la llamada y el número.',
        ],
      },
      {
        titulo: '¿Es la misma llamada?',
        codigo: `https  luna.com  443
https  luna.com  443     la misma
http   luna.com  80      otra llamada, mismo número apuntado
https  sol.com   443     otra llamada y otro número`,
        subtitulos: [
          'La conexión depende de tres cosas: esquema, host y puerto.',
          'La dirección apuntada depende solo del host.',
          'Lo que pides, la ruta, no cambia nada.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `class Libreta:
    numeros = {}          # Mal: UNA para todas las libretas

class Libreta:
    def __init__(self):
        self.numeros = {} # Bien: una para cada una`,
        subtitulos: [
          'El error más común: crear la memoria fuera de __init__.',
          'Todos los objetos compartirían los mismos datos.',
          'Crea dos objetos y mira si uno sabe lo del otro.',
        ],
      },
    ],
    traza: {
      codigo: `class Cafetera:
    def __init__(self):
        self.caliente = False
    def servir(self, con_leche):
        pasos = []
        if not self.caliente:
            pasos.append("calentar")
            self.caliente = True
        pasos.append("café")
        if con_leche:
            pasos.append("leche")
        return pasos
c = Cafetera()
print(c.servir(True))
print(c.servir(False))`,
      notas: {
        3: 'Al crearla, está fría.',
        5: 'Una lista nueva en cada llamada.',
        6: '¿Hace falta calentar?',
        7: 'Solo la primera vez.',
        8: 'Lo recuerda para la próxima.',
        9: 'Esto se hace siempre.',
        10: 'Un paso que depende de lo que pidan.',
        11: 'Con leche.',
        12: 'Los pasos que hicieron falta.',
        13: 'Una cafetera nueva.',
        14: 'Calentar, café y leche.',
        15: 'Ya está caliente: solo café.',
        fin: 'El objeto recuerda entre llamadas y así se ahorra pasos.',
      },
    },
    quiz: {
      pregunta: 'La conexión sigue abierta, pero la dirección del DNS caducó. ¿Qué hace la siguiente petición?',
      opciones: ['Pregunta al DNS y abre otra conexión', 'Va directa: HTTP', 'Da un error'],
      correcta: 1,
      porque: ['La dirección solo hace falta para abrir una conexión.', 'Eso es: ya estás hablando con el servidor.', 'Caducar solo quiere decir "pregunta la próxima vez que la necesites".'],
    },
    guiado: {
      enunciado: 'Completa la clase **Portero**: la primera vez que ve a alguien le pide el documento; después, no. **olvidar** borra su memoria.',
      codigo: `class Portero:
    def __init__(self):
        self.conocidos = ___

    def entra(self, quien):
        if quien in self.conocidos:
            return "pase"
        self.conocidos.___(quien)
        return "documento"

    def olvidar(self):
        self.conocidos.___()`,
      huecos: [
        { ok: ['set()'], pista: 'Un conjunto vacío. Ojo: {} es un diccionario.' },
        { ok: ['add'], pista: 'Así se añade a un conjunto.' },
        { ok: ['clear'], pista: 'Vaciar, en inglés.' },
      ],
      comprueba: '(lambda p: [p.entra("Ana"), p.entra("Ana"), p.olvidar(), p.entra("Ana")])(Portero()) == ["documento", "pase", None, "documento"]',
    },
  },
};
