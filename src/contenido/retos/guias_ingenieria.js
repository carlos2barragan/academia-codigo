// La guía "Cómo se hace" de los retos de Ingeniería de Software, módulos 1 a 5 (los del 6 la traen en su reto).
// Cada modelo es un programa parecido al reto, con otro tema, que se puede copiar y ejecutar. Nunca es la solución.
// Las trampas son los errores que más se cometen en ese reto.
const g = (titulo, codigo, trampas) => ({ modelo: { titulo: `Modelo: ${titulo}`, codigo }, trampas });

module.exports = {
  // Matemáticas discretas
  'md-1': g('una regla que solo falla en un caso', `def puerta_abierta(tengo_llave, esta_rota):
    return tengo_llave or esta_rota      # basta con una

for a in (True, False):                  # primero los que empiezan por True
    for b in (True, False):
        print(a, b, puerta_abierta(a, b))`, [
    'Si no apruebas, la promesa no se rompe: con p en False, la respuesta es siempre True.',
    'El orden de las filas importa: V V, V F, F V y F F.',
    'print() muestra la tabla, pero el reto pide devolverla con return.',
  ]),
  'md-2': g('probar todas las combinaciones', `from itertools import product

for ropa in product(["camisa", "saco"], repeat=2):   # dos días
    print(ropa)                                      # 4 parejas

def sumar(a, b):
    return a + b

pareja = (3, 4)
print(sumar(*pareja))     # el * reparte la tupla: sumar(3, 4)`, [
    'No pongas return True dentro del bucle: solo habrías mirado el primer caso.',
    'repeat tiene que ser n, no 2. El reto prueba con más letras.',
    'f(valores) entrega una sola tupla. f(*valores) entrega cada valor por separado.',
  ]),
  'md-3': g('quedarse con lo que cumple, sin repetir', `compras = ["pan", "sal", "pan", "té"]
en_casa = ["sal"]

faltan = []
for cosa in compras:
    if cosa not in en_casa and cosa not in faltan:
        faltan.append(cosa)

print(faltan)            # ['pan', 'té']`, [
    'En la unión, quitar los repetidos de a y de b por separado no basta: uno puede estar en las dos.',
    'a.append(x) cambia la lista que te dieron. Crea una nueva.',
    'En el producto también hay que quitar los repetidos antes de formar parejas.',
  ]),
  'md-4': g('"para todos" con all', `edades = {"Ana": 20, "Beto": 17}
invitados = {"Ana", "Beto"}

print(all(edades[p] >= 18 for p in invitados))   # False: falla Beto
print(all(edades[p] >= 18 for p in set()))       # True: nadie lo rompe`, [
    'Que no haya parejas no es un error: la relación vacía es simétrica y transitiva.',
    'En la transitiva, x y z pueden ser la misma persona. No descartes ese caso.',
    'La reflexiva mira a todos los de a, también a los que no salen en ninguna pareja.',
  ]),
  'md-5': g('comparar cuántos hay con cuántos son distintos', `casilleros = {"Ana": 4, "Beto": 7, "Caro": 4}

usados = list(casilleros.values())     # [4, 7, 4]
print(len(usados), len(set(usados)))   # 3 y 2: alguien comparte
print(set(usados) == {4, 7})           # True: se usan los dos
print(set(casilleros))                 # las claves: los nombres`, [
    'Comprueba primero si es función. Si no, puedes llamar biyectiva a algo que ni es función.',
    'Mira las entradas por los dos lados: que no falte ninguna y que no sobre ninguna.',
    'El caso "biyectiva" va antes que "inyectiva" y "sobreyectiva", o no se llegará nunca a él.',
  ]),
  'md-6': g('ir multiplicando en un bucle', `doblado = 1
for _ in range(10):
    doblado *= 2         # guarda y multiplica
print(doblado)           # 1024

print(10 ** 20 // 3)     # entero exacto
print(10 ** 20 / 3)      # decimal: pierde cifras`, [
    'Con / salen decimales y los números grandes pierden cifras. Usa //.',
    'El factorial de 0 es 1. Empieza la cuenta en 1, no en 0.',
    'Si k es mayor que n, responde 0 antes de calcular el factorial de un negativo.',
  ]),
  'md-7': g('llevar la suma en marcha', `ahorro = 0
for semana in range(1, 5 + 1):    # del 1 al 5: el final no entra
    ahorro += 10 * semana         # añade solo lo de esta semana
    print(semana, ahorro)
    if ahorro > 50:
        print("llegué en la semana", semana)
        break`, [
    'range(1, hasta) se queda en hasta - 1. Te falta el último.',
    'Devolver None dentro del bucle es rendirse tras el primer número.',
    'El paso compara con formula(k + 1), no con la suma de verdad. Por eso puede salir bien en una fórmula falsa.',
  ]),
  'md-8': g('visitar todo a partir de un sitio', `amigos = {"Ana": ["Beto"], "Beto": ["Ana", "Caro"], "Caro": ["Beto"], "Dan": []}

saben = ["Ana"]                 # quién conoce ya el secreto
por_contar = ["Ana"]            # quién falta por contarlo
while por_contar:
    persona = por_contar.pop()
    for amigo in amigos[persona]:
        if amigo not in saben:
            saben.append(amigo)
            por_contar.append(amigo)
print(saben)                    # Dan no se entera`, [
    'Las aristas van en los dos sentidos: apunta la vecina en los dos barrios.',
    'Un barrio sin aristas también cuenta: tiene grado 0 y rompe la conexión.',
    'Sin la lista de visitados, darás vueltas entre dos barrios para siempre.',
  ]),
  'md-9': g('formar grupos y descartar', `from itertools import combinations

frutas = ["mango", "limón", "leche"]
no_van = [("leche", "limón")]

def bien(vaso):
    for a, b in no_van:
        if a in vaso and b in vaso:    # da igual el orden
            return False
    return True

print([v for v in combinations(frutas, 2) if bien(v)])`, [
    'La pareja puede venir al revés: ("Beto", "Ana") también prohíbe a Ana y Beto juntos.',
    'Con k de 3 o más, comparar la pareja con el grupo entero no sirve. Mira si los dos están dentro.',
    'permutations repite el mismo grupo en otro orden. Usa combinations.',
  ]),

  // Estructuras y algoritmos a mano
  'ea-1': g('contar vueltas antes de buscar la fórmula', `# ¿Cuántos apretones de manos hay entre 5 personas?
total = 0
for persona in range(5):
    total += persona          # 0 + 1 + 2 + 3 + 4
print(total)                  # 10

# Preguntar si algo está:
print(9 in [1, 5, 9])         # lista: mira uno por uno
print(9 in {1, 5, 9})         # set: va directo`, [
    'Con n = 1.000.000.000, cualquier bucle en vueltas tarda minutos. Hace falta una fórmula.',
    'Buscar en una lista dentro de un bucle es O(n²). Guarda los vistos en un set.',
    'El primer repetido es el primero que aparece por segunda vez, no el primero que tiene copia.',
  ]),
  'ea-2': g('dos dedos sobre dos listas', `mañana = [8, 11]
tarde = [9, 14, 16]

i = j = 0
while i < len(mañana) and j < len(tarde):
    if mañana[i] <= tarde[j]:
        print("mañana", mañana[i]); i += 1
    else:
        print("tarde", tarde[j]); j += 1
print("quedan", mañana[i:], tarde[j:])    # lo que sobra de una`, [
    'Cuando una lista se acaba, queda un trozo de la otra. No lo pierdas.',
    'Con < en vez de <=, los empates salen primero de b.',
    'Sin el caso de 0 o 1 elementos, la función se llama a sí misma sin parar.',
  ]),
  'ea-3': g('caminar por una cadena de nodos', `class Vagon:
    def __init__(self, carga, siguiente=None):
        self.carga = carga
        self.siguiente = siguiente

tren = Vagon("carbón", Vagon("trigo", Vagon("sal")))

actual = tren
while actual is not None:
    print(actual.carga)
    actual = actual.siguiente     # pasa al de detrás`, [
    'Al invertir, guarda el siguiente antes de girar la flecha. Si no, pierdes el resto.',
    'Quitar el primero es distinto: no tiene anterior y hay que mover self.primero.',
    'quitar elimina solo el primero que coincide. Devuelve True y para ahí.',
  ]),
  'ea-4': g('añadir al final con una flecha guardada', `class Persona:
    def __init__(self, nombre):
        self.nombre = nombre
        self.detras = None

primera = ultima = Persona("Ana")
nueva = Persona("Beto")
ultima.detras = nueva       # 1. la que era última señala a la nueva
ultima = nueva              # 2. la nueva pasa a ser la última

print(primera.detras.nombre, ultima.nombre)`, [
    'Al sacar a la última persona, ultimo también tiene que volver a None.',
    'El primero que entra es a la vez primero y último.',
    'Si cambias ultimo antes de enlazar, el nodo nuevo queda suelto.',
  ]),
  'ea-5': g('repartir en cajones', `cajones = [[] for _ in range(3)]        # tres listas distintas

for numero in [7, 12, 4]:
    cajones[numero % 3].append(numero)  # el resto dice el cajón

print(cajones)             # [[12], [7, 4], []]
print(4 in cajones[4 % 3]) # se busca solo en su cajón`, [
    '[[]] * 8 crea ocho veces la misma lista. Usa [[] for _ in range(8)].',
    'Al crecer, el cubo de cada clave cambia: hay que recolocarlas todas.',
    'Cambiar el valor de una clave que ya estaba no suma una pareja.',
  ]),
  'ea-6': g('recursión por dos ramas', `# Una carpeta es (nombre, izquierda, derecha). None es "no hay".
casa = ("casa", ("fotos", None, None), ("notas", ("viejas", None, None), None))

def cuantas(carpeta):
    if carpeta is None:            # caso base
        return 0
    nombre, izq, der = carpeta
    return 1 + cuantas(izq) + cuantas(der)

print(cuantas(casa))               # 4`, [
    'insertar devuelve la raíz. Hay que guardarla: raiz.izq = insertar(raiz.izq, valor).',
    'contiene baja por una rama. Mirar las dos hace inútil tener el árbol ordenado.',
    'La altura usa el mayor de los dos lados, no la suma.',
  ]),
  'ea-7': g('una cola para ir por capas', `from collections import deque

pasillos = {"entrada": ["sala"], "sala": ["entrada", "patio"], "patio": ["sala"]}

cola = deque(["entrada"])
vistos = ["entrada"]
while cola:
    lugar = cola.popleft()       # el que llegó primero
    print(lugar)
    for otro in pasillos[lugar]:
        if otro not in vistos:
            vistos.append(otro)
            cola.append(otro)`, [
    'pop() saca el último y convierte el BFS en DFS: las distancias salen mal. Usa popleft().',
    'Marca la estación al meterla en la cola, no al sacarla.',
    'Para el camino, apunta desde dónde llegaste a cada una. Se lee desde el final y se le da la vuelta.',
  ]),
  'ea-8': g('guardar lo ya calculado', `partes = {"torta": ["masa", "crema"], "masa": ["harina"], "crema": [], "harina": []}
hecho = {}

def piezas(cosa):
    if cosa not in hecho:                 # solo la primera vez
        total = 1
        for parte in partes[cosa]:
            total += piezas(parte)
        hecho[cosa] = total
    return hecho[cosa]

print(piezas("torta"))      # 4`, [
    'Encontrar una materia que ya terminaste no es un ciclo. Solo lo es si todavía está en curso.',
    'Comprueba el ciclo antes de calcular semestres, o no acabará nunca.',
    'El semestre sale del requisito más alto, no de cuántos requisitos hay.',
  ]),

  // Cómo funciona el computador
  'co-1': g('sacar las cifras una a una', `numero = 472
cifras = ""
while numero > 0:
    cifras = str(numero % 10) + cifras   # la última, delante de las demás
    numero //= 10                        # y la quitas
print(cifras)          # 472

print(-3 % 16)         # 13: así se da la vuelta un negativo`, [
    'Con 8 bits caben de -128 a 127. El 128 ya no.',
    'Las cifras salen de la última a la primera. Ponlas delante, no detrás.',
    'Hay desbordamiento cuando el resultado no es el de verdad, no cuando es negativo.',
  ]),
  'co-2': g('seguir órdenes con un contador', `ordenes = [("avanza", 3), ("avanza", 2), ("gira",), ("fin",)]
metros = 0
aqui = 0                           # qué orden toca
while True:
    nombre, *datos = ordenes[aqui]
    aqui += 1                      # ya apunta a la siguiente
    if nombre == "fin":
        break
    if nombre == "avanza":
        metros += datos[0]
print(metros)          # 5`, [
    'Trabaja con una copia: list(memoria). Si no, cambias la que te dieron.',
    'SALTA pone el contador en i. No le suma i.',
    'En MULTIPLICA, comprueba el cero antes de sumar. Si no, 0 por 5 te dará 5.',
  ]),
  'co-3': g('de número a casa y habitación', `por_piso = 4             # habitaciones en cada piso
for habitacion in [0, 3, 4, 9]:
    piso = habitacion // por_piso       # cuántos pisos completos
    puerta = habitacion % por_piso      # la posición dentro del piso
    print(habitacion, piso, puerta)`, [
    'Son dos cuentas distintas: primero de dirección a bloque y después de bloque a línea.',
    'Guarda el número de bloque, no solo "ocupado". Dos bloques comparten línea.',
    'Mira si está antes de guardarlo. Al revés, siempre sale acierto.',
  ]),
  'co-4': g('lo que no se alcanza', `rios = {"nevado": ["laguna"], "laguna": ["mar"], "mar": [], "pozo": ["charco"], "charco": []}

mojado = []
por_mirar = ["nevado"]
while por_mirar:
    sitio = por_mirar.pop()
    if sitio not in mojado:
        mojado.append(sitio)
        por_mirar.extend(rios[sitio])      # añade varios de golpe

print([s for s in rios if s not in mojado])   # ['pozo', 'charco']`, [
    'Contar flechas no basta: dos objetos que se señalan entre ellos tienen una y son basura.',
    'Con recursión, una cadena de miles de objetos agota la pila de Python. Usa un while.',
    'Dos variables pueden señalar al mismo objeto. Son dos flechas.',
  ]),
  'co-5': g('una cola que da vueltas', `from collections import deque

platos = deque([("Ana", 3), ("Beto", 1)])   # cucharadas que faltan
reloj = 0
while platos:
    nombre, faltan = platos.popleft()
    rato = min(2, faltan)                   # 2 por turno, o lo que quede
    reloj += rato
    if faltan > rato:
        platos.append((nombre, faltan - rato))
    else:
        print(nombre, "termina en", reloj)`, [
    'Quien llega durante el turno entra en la cola antes que quien lo acaba de usar.',
    'Si no hay nadie esperando, adelanta el reloj hasta la próxima llegada.',
    'El último turno dura lo que falta, no el quantum entero.',
  ]),
  'co-6': g('atender a quien se pueda, y repetir', `caja = 5                                      # billetes
piden = {"Ana": 7, "Beto": 4}                 # lo que piden para acabar
devuelven = {"Ana": 9, "Beto": 6}             # lo que traen después

faltan = list(piden)
while faltan:
    puede = next((p for p in faltan if piden[p] <= caja), None)
    if puede is None:
        print("bloqueados"); break
    caja += devuelven[puede] - piden[puede]   # paga y cobra
    faltan.remove(puede)
    print(puede, "acaba; quedan", caja)`, [
    'Al terminar, un proceso devuelve lo que tiene. Lo que le faltaba ya estaba en libres.',
    'Tiene que caber en todos los recursos, no solo en el primero.',
    'Al probar un préstamo, usa copias. Si no es seguro, nada debe haber cambiado.',
  ]),
  'co-7': g('hacer paquetes y ver qué sobra', `por_caja = 6
for huevos in [12, 13]:
    cajas = (huevos + por_caja - 1) // por_caja   # hacia arriba
    print(huevos, "huevos:", cajas, "cajas y sobran", cajas * por_caja - huevos)

nuevo_sitio = {0: 9, 1: 4}                 # caja vieja: estante
print(nuevo_sitio.get(5))                  # None: no está`, [
    'El desplazamiento no cambia. Solo se cambia la página por su marco.',
    'El marco 0 existe. Pregunta "if pagina not in tabla", no "if not tabla.get(...)".',
    'Una página que ya está en la tabla no es un fallo ni gasta otro marco.',
  ]),
  'co-8': g('una lista con orden de llegada', `estante = ["Momo", "Dune"]          # delante, el más antiguo
nuevo = "Emma"

if nuevo not in estante:
    if len(estante) == 2:
        print("sale", estante.pop(0))  # el de delante
    estante.append(nuevo)

estante.remove("Dune")               # lo leo hoy...
estante.append("Dune")               # ...y pasa al final
print(estante)`, [
    'En FIFO, usar una página no cambia su puesto. En LRU, sí.',
    'LRU no cuenta cuántas veces se usó. Mira cuándo fue la última.',
    'La anomalía compara FIFO con FIFO, con un marco menos. No con LRU.',
  ]),

  // Matemáticas para la carrera
  'mc-1': g('de la fórmula al código, por partes', `import math

def hipotenusa(a, b):
    dentro = a * a + b * b      # una parte, con nombre
    return math.sqrt(dentro)

print(hipotenusa(3, 4))         # 5.0
print(12 / 2 * 3)               # 18.0: primero divide y luego multiplica
print(12 / (2 * 3))             # 2.0`, [
    '/ 2 * a no es dividir entre 2a. Hacen falta los paréntesis: / (2 * a).',
    'La raíz de un número negativo da error. Mira el discriminante antes.',
    'Si a es negativo, la fórmula da las soluciones al revés. Ordénalas.',
  ]),
  'mc-2': g('repetir hasta llegar', `import math

agua, dias = 10, 0
while agua < 60:          # mientras falte
    agua = agua * 2
    dias += 1
print(dias, agua)         # 3 80

print(math.sin(math.radians(30)))    # 0.5 más o menos`, [
    'math.sin y math.cos trabajan en radianes. Pasa los grados con math.radians.',
    'Crecer un 20 % es multiplicar por 1.20, no por 0.20.',
    'Los decimales de Python fallan por muy poco. Por eso el enunciado deja un margen.',
  ]),
  'mc-3': g('partir por la mitad el trozo que interesa', `# Adivinar un número entre 0 y 100 con "más" o "menos"
secreto = 37
a, b = 0, 100
while b - a > 1:
    medio = (a + b) / 2
    if secreto < medio:
        b = medio          # está en la mitad izquierda
    else:
        a = medio
print(round((a + b) / 2))`, [
    '"if not limite" es verdad también cuando el límite vale 0. Compara con None.',
    'Que haya límite no significa que la función exista ahí. Para ser continua hacen falta las dos cosas.',
    'Si f(medio) da 0 justo, ya lo encontraste.',
  ]),
  'mc-4': g('usar la posición de cada elemento', `premios = [100, 50, 20]
for puesto, premio in enumerate(premios):
    print(puesto, premio)        # 0 100, 1 50, 2 20

# 3·100 + 5·10 + 2 con las cifras guardadas al revés
cifras = [2, 5, 3]
print(sum(c * 10 ** i for i, c in enumerate(cifras)))    # 352`, [
    'La posición 0 es el número sin x. Al derivar desaparece.',
    'La derivada de un número solo es [0], no una lista vacía.',
    'La tangente pasa por el punto: b es la altura menos m por x.',
  ]),
  'mc-5': g('acercarse poco a poco', `temperatura = 40.0
deseada = 20.0
for _ in range(30):
    diferencia = temperatura - deseada
    temperatura = temperatura - 0.2 * diferencia   # en contra
print(round(temperatura, 2))      # 20.02`, [
    'Para bajar se resta la pendiente. Si la sumas, subes.',
    'Calcula la pendiente otra vez en cada vuelta, en la x nueva.',
    'En la caja, el corte de medio cartón también da pendiente 0, pero no deja caja.',
  ]),
  'mc-6': g('recorrer dos listas a la vez', `precios = (2000, 500, 1000)
cantidad = (1, 4, 2)

total = 0
for p, c in zip(precios, cantidad):   # de dos en dos
    total += p * c
print(total)                          # 6000

print(max(0, min(10, 12)))            # 10: no deja salirse de 0 a 10`, [
    'Escribir v[0] y v[1] solo sirve en 2D. El reto también prueba con 3 números.',
    'Por los decimales, el coseno puede salir 1.0000000002 y math.acos da error. Mantenlo entre -1 y 1.',
    'Si el destino está más cerca que el paso, no te pases: quédate en él.',
  ]),
  'mc-7': g('filas y columnas de una tabla', `ventas = [[5, 2],         # lunes: pan, leche
          [1, 7]]         # martes

print(ventas[1][0])                    # fila 1, columna 0
print([fila[0] for fila in ventas])    # la columna del pan
precio = [3, 4]
print([sum(v * p for v, p in zip(dia, precio)) for dia in ventas])   # [23, 31]`, [
    'En el producto se cruza una fila de a con una columna de b. No casilla con casilla.',
    'El menos del seno va arriba a la derecha. Si lo pones abajo, gira al revés.',
    'Un punto se escribe como columna: [[x], [y]]. Así las medidas encajan.',
  ]),
  'mc-8': g('quitar una incógnita restando', `from fractions import Fraction

# 2x + 3y = 13   y   x + 1y = 5
una = [Fraction(n) for n in (2, 3, 13)]
otra = [Fraction(n) for n in (1, 1, 5)]

veces = otra[0] / una[0]                      # 1/2
otra = [o - veces * u for o, u in zip(otra, una)]
print([str(n) for n in otra])                 # la x ya no está
print("y =", otra[2] / otra[1])`, [
    'Si el número que toca es 0, busca más abajo una fila que no lo tenga y cámbialas de sitio.',
    'Una fila de ceros con resultado distinto de 0 es imposible: ninguna solución. Mira todas las filas.',
    'Lleva por separado la cuenta de columnas y la de pivotes. Una columna sin pivote no gasta fila.',
  ]),

  // Bases de datos y redes (br-2 trae la suya)
  'br-1': g('contar a cada lado', `prestamos = [("Ana", "bici"), ("Ana", "casco"), ("Beto", "pala")]

personas = {quien for quien, _ in prestamos}
cosas = {que for _, que in prestamos}
print(len(prestamos), len(personas), len(cosas))   # 3 2 3
# 3 préstamos y 2 personas: alguien tiene varias cosas`, [
    'La misma pareja apuntada dos veces es una sola.',
    'Haz las dos preguntas siempre. Con una sola confundes 1:N con N:M.',
    'La regla es un máximo: datos que hoy parecen 1:1 también cumplen 1:N.',
  ]),
  'br-3': g('repetir hasta que nada cambie', `llaves = {"roja"}                     # tengo esta
abre = [("azul", "verde"), ("roja", "azul")]   # con una consigo otra

cambio = True
while cambio:
    cambio = False
    for necesito, consigo in abre:
        if necesito in llaves and consigo not in llaves:
            llaves.add(consigo)
            cambio = True
print(sorted(llaves))                 # ['azul', 'roja', 'verde']`, [
    'Una sola pasada no basta: las reglas pueden venir en mal orden.',
    'Hace falta toda la izquierda. Con una columna de dos no se aplica.',
    'Una clave candidata no contiene a otra clave más pequeña.',
  ]),
  'br-4': g('juntar partes en un número y volver', `horas, minutos, segundos = 2, 5, 30
total = 0
for parte in (horas, minutos, segundos):
    total = total * 60 + parte
print(total)                 # 7530 segundos

partes = []
for _ in range(3):
    partes.append(total % 60)    # la última primero
    total //= 60
print(partes[::-1])          # [2, 5, 30]`, [
    'Al volver a texto, las partes salen de la última a la primera.',
    'La ruta 0.0.0.0/0 tiene 0 bits y también vale. Empieza la mejor en -1, no en 0.',
    'Compara los bits como números. Como texto, "8" es mayor que "16".',
  ]),
  'br-5': g('seguir pistas y recordar con caducidad', `pistas = {"puerta": "mira en la cocina", "cocina": "aquí está"}
lugar, visitados = "puerta", []
while True:
    visitados.append(lugar)
    if pistas[lugar] == "aquí está":
        break
    lugar = pistas[lugar].split()[-1]     # la última palabra
print(visitados)

leche = {"comprada": 10, "dura": 5}       # días
print(14 < leche["comprada"] + leche["dura"])   # True: aún sirve
print(15 < leche["comprada"] + leche["dura"])   # False: caducó`, [
    'Con un CNAME se vuelve a "raiz". No se sigue en el mismo servidor.',
    'Al quitar trozos, busca uno que tenga NS. Si es A, no te sirve.',
    'Cuando han pasado justo ttl segundos, la respuesta ya caducó.',
  ]),
  'br-6': g('cortar a trozos y juntar lo que encaja', `cinta = "ABCDEFG"
for inicio in range(0, len(cinta), 3):       # 0, 3, 6
    print(inicio, cinta[inicio:inicio + 3])  # el último es más corto

guardadas = {2: "dos", 1: "uno", 4: "cuatro"}
siguiente = 1
while siguiente in guardadas:                # para en el hueco
    print(guardadas[siguiente])
    siguiente += 1`, [
    'Con if en vez de while, al llenar un hueco solo unes un trozo.',
    'Un trozo que llega antes de tiempo se guarda. No se tira ni se pega.',
    'Los datos van en __init__. Si van en la clase, dos receptores los comparten.',
  ]),
  'br-7': g('partir un texto por la primera marca', `linea = "tel:300-555:casa"
antes, marca, despues = linea.partition(":")   # solo la primera
print(antes, "|", despues)

nombre, hay, ext = "Sala".partition(":")       # si no está
print(nombre, "|", hay == "")                  # todo queda a la izquierda

for intento in range(3 + 1):      # el primero y 3 repeticiones
    print("intento", intento)`, [
    'El puerto tiene que ser un número: int("8443").',
    '5 saltos todavía valen, y son 6 páginas visitadas.',
    'En una dirección corta, el puerto habitual no se escribe. La clave es https://a.com/z, sin :443.',
  ]),
  'br-8': g('dos memorias con reglas distintas', `class Portero:
    def __init__(self):
        self.dentro = []          # se vacía cada noche
        self.conocidos = []       # se queda

    def llega(self, nombre):
        pasos = []
        if nombre not in self.conocidos:
            pasos.append("pide documento")
            self.conocidos.append(nombre)
        pasos.append("abre")
        self.dentro.append(nombre)
        return pasos

p = Portero()
print(p.llega("Ana"), p.llega("Ana"))`, [
    'La conexión se guarda por esquema, host y puerto. El DNS, solo por host.',
    'Si la conexión sigue abierta, da igual que el DNS haya caducado.',
    'cerrar() vacía las conexiones, pero no las direcciones.',
  ]),
};
