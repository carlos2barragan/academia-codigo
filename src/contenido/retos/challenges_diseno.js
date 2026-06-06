// Diseño de código: estructura limpia, paradigmas y programación orientada a objetos.
// Lecciones: 43-diseno-*.md. Pruebas ejecutables en tests_diseno.js.

const track = {
  id: 'diseno', name: 'Diseño de código', lang: 'python', color: '#F6AD55',
  blurb: 'Ordenar un proyecto, pensar en paradigmas y crear tus propias clases.',
  levels: { 1: 'Estructura limpia', 2: 'Paradigmas', 3: 'Objetos' },
};

const challenges = [
  // ───── Estructura limpia ─────
  {
    id: 'dc-1', track: 'diseno', level: 1, lesson: 'l-diseno-estructura', title: '¿Dónde va cada archivo?',
    brief: `Completa **carpeta_para(nombre)**: recibe el nombre de un archivo y devuelve la carpeta donde debe ir en un proyecto limpio.

| Si el archivo... | Devuelve |
| --- | --- |
| empieza por **test_** o termina en **_test.py** | "tests" |
| termina en **.md** (salvo README.md) | "docs" |
| es **README.md**, **.gitignore** o **requirements.txt** | "raiz" |
| termina en **.yaml**, **.yml**, **.toml** o **.ini** | "config" |
| termina en **.csv** o **.json** | "data" |
| cualquier otro | "src" |

Ejemplos: carpeta_para("test_pedidos.py") → "tests", carpeta_para("README.md") → "raiz", carpeta_para("pedidos.py") → "src"

**Ojo al orden:** README.md termina en .md, pero va en la raíz. Comprueba primero los casos especiales.`,
    starter: `def carpeta_para(nombre):
    # 1. Primero los casos especiales de la raíz (README.md, .gitignore, requirements.txt).
    # 2. Después las pruebas: nombre.startswith("test_") o nombre.endswith("_test.py").
    # 3. Luego docs, config y data con endswith(...). Truco: endswith acepta una tupla.
    # 4. Si nada encaja, "src".
    pass
`,
    solution: `RAIZ = {"README.md", ".gitignore", "requirements.txt"}


def carpeta_para(nombre):
    if nombre in RAIZ:
        return "raiz"
    if nombre.startswith("test_") or nombre.endswith("_test.py"):
        return "tests"
    if nombre.endswith(".md"):
        return "docs"
    if nombre.endswith((".yaml", ".yml", ".toml", ".ini")):
        return "config"
    if nombre.endswith((".csv", ".json")):
        return "data"
    return "src"
`,
    checks: [
      [/def\s+carpeta_para\s*\(\s*\w+\s*\)/, 'Función carpeta_para', 'No cambies la primera línea: def carpeta_para(nombre):'],
      [/startswith\s*\(/, 'Detectas el prefijo test_', 'Usa nombre.startswith("test_").'],
      [/endswith\s*\(/, 'Miras la extensión', 'Usa nombre.endswith(".md") y similares.'],
      [/README\.md/, 'Tratas README.md aparte', 'README.md va en la raíz aunque termine en .md.'],
      [/return\s+["']src["']/, 'Hay un caso por defecto', 'Si nada encaja, devuelve "src".', 2],
    ],
    hints: [
      'El orden importa: si miras .md antes que README.md, el README acabará en "docs".',
      'Un conjunto con los nombres de la raíz y "if nombre in RAIZ" deja el código limpio.',
      'nombre.endswith((".yaml", ".yml", ".toml", ".ini")) comprueba varias extensiones a la vez.',
    ],
    learn: ['Estructura de carpetas de un proyecto', 'startswith y endswith', 'El orden de los if importa'],
    search: ['"python project structure src layout"', '"python str endswith tuple"'],
  },
  {
    id: 'dc-2', track: 'diseno', level: 1, lesson: 'l-diseno-estructura', title: 'Una función, un trabajo: separar un informe',
    brief: `Tienes un archivo de notas con líneas como **"Ana,7"**. En vez de una función gigante que lo hace todo, sepáralo en **tres piezas** con una sola responsabilidad cada una:

- **leer(linea)** → convierte "Ana,7" en la tupla **("Ana", 7.0)**. Quita espacios: " Luis , 4.5 " → ("Luis", 4.5).
- **aprobados(alumnos)** → recibe una lista de tuplas y devuelve **solo los nombres** con nota ≥ 5, en el mismo orden.
- **informe(lineas)** → une las dos anteriores: recibe la lista de líneas y devuelve el texto **"Aprobados: Ana, Eva"** (o **"Aprobados: ninguno"** si no hay).

~~~
["Ana,7", "Luis,4"] ──leer──▶ [("Ana",7.0), ("Luis",4.0)] ──aprobados──▶ ["Ana"] ──▶ "Aprobados: Ana"
~~~

**informe** no debe repetir la lógica: tiene que **llamar** a leer y a aprobados.`,
    starter: `def leer(linea):
    # Parte por la coma y quita espacios. Convierte la nota a float.
    pass


def aprobados(alumnos):
    # Devuelve los nombres con nota >= 5.
    pass


def informe(lineas):
    # Usa leer() y aprobados(): no repitas su trabajo aquí.
    pass
`,
    solution: `def leer(linea):
    nombre, nota = linea.split(",")
    return nombre.strip(), float(nota)


def aprobados(alumnos):
    return [nombre for nombre, nota in alumnos if nota >= 5]


def informe(lineas):
    nombres = aprobados([leer(l) for l in lineas])
    return "Aprobados: " + (", ".join(nombres) if nombres else "ninguno")
`,
    checks: [
      [/def\s+leer\s*\(\s*\w+\s*\)/, 'Función leer', 'Mantén def leer(linea):'],
      [/def\s+aprobados\s*\(\s*\w+\s*\)/, 'Función aprobados', 'Mantén def aprobados(alumnos):'],
      [/split\s*\(\s*["'],["']\s*\)/, 'Partes la línea por la coma', 'linea.split(",") separa nombre y nota.'],
      [/float\s*\(/, 'Conviertes la nota a número', 'float(nota) convierte el texto "7" en 7.0.'],
      [/def\s+informe[\s\S]*\b(leer|aprobados)\s*\(/,'informe reutiliza las otras funciones', 'Dentro de informe, llama a leer() y a aprobados().', 2],
      [/join\s*\(/, 'Unes los nombres', '", ".join(nombres) une la lista con comas.'],
    ],
    hints: [
      'linea.split(",") devuelve dos trozos; .strip() quita los espacios de cada uno.',
      'En aprobados: [nombre for nombre, nota in alumnos if nota >= 5]',
      'En informe: nombres = aprobados([leer(l) for l in lineas]) y luego construye el texto.',
    ],
    learn: ['Responsabilidad única', 'Partir un archivo en piezas', 'Componer funciones'],
    search: ['"single responsibility principle"', '"python str split strip"'],
  },
  {
    id: 'dc-3', track: 'diseno', level: 1, lesson: 'l-diseno-estructura', title: 'Detectar el desorden',
    brief: `Completa **archivos_sospechosos(rutas)**: recibe una lista de rutas de un proyecto y devuelve las que huelen a desorden, **ordenadas alfabéticamente**.

Una ruta es sospechosa si su **nombre de archivo** (lo que va después de la última "/"), en minúsculas, contiene alguna de estas palabras: **copia**, **final**, **viejo**, **backup**, **v2**.

Ejemplo:
~~~
archivos_sospechosos(["src/main.py", "src/main_final.py", "docs/Copia de notas.md", "tests/test_main.py"])
→ ["docs/Copia de notas.md", "src/main_final.py"]
~~~

Solo cuenta el nombre del archivo, no las carpetas: **"backup/datos.py"** no es sospechosa (la carpeta se llama así, pero el archivo no).`,
    starter: `PALABRAS = ("copia", "final", "viejo", "backup", "v2")


def archivos_sospechosos(rutas):
    # Para cada ruta: nombre = ruta.split("/")[-1].lower()
    # Si alguna palabra está en el nombre, guárdala.
    # Al final, devuelve la lista ordenada con sorted().
    pass
`,
    solution: `PALABRAS = ("copia", "final", "viejo", "backup", "v2")


def archivos_sospechosos(rutas):
    resultado = []
    for ruta in rutas:
        nombre = ruta.split("/")[-1].lower()
        if any(p in nombre for p in PALABRAS):
            resultado.append(ruta)
    return sorted(resultado)
`,
    checks: [
      [/def\s+archivos_sospechosos\s*\(\s*\w+\s*\)/, 'Función archivos_sospechosos', 'Mantén def archivos_sospechosos(rutas):'],
      [/split\s*\(\s*["']\/["']\s*\)\s*\[\s*-1\s*\]|rsplit|basename|PurePath|Path\s*\(/, 'Te quedas con el nombre del archivo', 'ruta.split("/")[-1] es lo que va tras la última barra.', 2],
      [/\.lower\s*\(\s*\)/, 'Ignoras mayúsculas', 'Pasa el nombre a minúsculas con .lower().'],
      [/sorted\s*\(|\.sort\s*\(/, 'Devuelves la lista ordenada', 'sorted(lista) la devuelve en orden alfabético.'],
    ],
    hints: [
      '"docs/Copia de notas.md".split("/")[-1] es "Copia de notas.md".',
      'any(p in nombre for p in PALABRAS) es True si alguna palabra aparece.',
      'Guarda la ruta completa (no solo el nombre) y al final return sorted(resultado).',
    ],
    learn: ['Señales de un proyecto desordenado', 'Por qué git sustituye a las copias', 'any() y sorted()'],
    search: ['"python any generator"', '"git instead of file copies"'],
  },

  // ───── Paradigmas ─────
  {
    id: 'dc-4', track: 'diseno', level: 2, lesson: 'l-diseno-paradigmas', title: 'De imperativo a funcional',
    brief: `Este código **imperativo** calcula la suma de los cuadrados de los números pares:

~~~
def suma_cuadrados_pares(numeros):
    total = 0
    for n in numeros:
        if n % 2 == 0:
            total = total + n * n
    return total
~~~

Reescríbelo en estilo **funcional**: **sin bucle for con variables que cambian**, solo **filtrar → transformar → reducir** en una expresión. Usa **sum()** con una comprensión (o con map y filter).

Ejemplos: suma_cuadrados_pares([1, 2, 3, 4]) → 20 (4 + 16), suma_cuadrados_pares([]) → 0

~~~
[1, 2, 3, 4] ──filter(par)──▶ [2, 4] ──map(n*n)──▶ [4, 16] ──sum──▶ 20
~~~`,
    starter: `def suma_cuadrados_pares(numeros):
    # Una sola línea: return sum(... for n in numeros if ...)
    pass
`,
    solution: `def suma_cuadrados_pares(numeros):
    return sum(n * n for n in numeros if n % 2 == 0)
`,
    checks: [
      [/def\s+suma_cuadrados_pares\s*\(\s*\w+\s*\)/, 'Función suma_cuadrados_pares', 'Mantén def suma_cuadrados_pares(numeros):'],
      [/return\s+sum\s*\(/, 'Reduces con sum()', 'Devuelve directamente return sum(...).', 2],
      [/%\s*2\s*==\s*0|%\s*2\s*\)?\s*==\s*0|filter\s*\(/, 'Filtras los pares', 'Un número es par si n % 2 == 0.'],
      [/^(?![\s\S]*\n[ \t]*for\s[^\n]*:[ \t]*(\n|$))/,'Sin bucle for con acumulador', 'Quita el for de varias líneas: usa una comprensión dentro de sum().', 2],
    ],
    hints: [
      'Una comprensión lleva el for dentro: (n * n for n in numeros)',
      'Añade el filtro al final: (n * n for n in numeros if n % 2 == 0)',
      'return sum(n * n for n in numeros if n % 2 == 0)',
    ],
    learn: ['Paradigma imperativo frente a funcional', 'map, filter y reduce', 'Comprensiones de Python'],
    search: ['"python generator expression sum"', '"functional programming python map filter"'],
  },
  {
    id: 'dc-5', track: 'diseno', level: 2, lesson: 'l-diseno-paradigmas', title: 'Funciones puras: no toques lo que no es tuyo',
    brief: `Esta función es **impura**: modifica la lista que le pasan, y quien la llamó se lleva una sorpresa.

~~~
def con_iva(precios):
    for i in range(len(precios)):
        precios[i] = precios[i] * 1.21
    return precios
~~~

Escribe **con_iva(precios, iva=0.21)** como **función pura**: devuelve una **lista nueva** con cada precio multiplicado por (1 + iva) y **redondeado a 2 decimales**, **sin modificar** la lista original.

Ejemplo:
~~~
originales = [100, 50]
nuevos = con_iva(originales)   # → [121.0, 60.5]
originales                     # → [100, 50]   ¡sin cambios!
con_iva([10], iva=0.1)         # → [11.0]
~~~`,
    starter: `def con_iva(precios, iva=0.21):
    # Crea y devuelve una lista NUEVA. No asignes precios[i] = ...
    pass
`,
    solution: `def con_iva(precios, iva=0.21):
    return [round(p * (1 + iva), 2) for p in precios]
`,
    checks: [
      [/def\s+con_iva\s*\(\s*\w+\s*,\s*iva\s*=\s*0?\.21\s*\)/, 'Función con_iva con iva=0.21', 'Mantén def con_iva(precios, iva=0.21):'],
      [/round\s*\(/, 'Redondeas a 2 decimales', 'round(valor, 2) redondea a dos decimales.'],
      [/1\s*\+\s*iva/, 'Usas el parámetro iva', 'Multiplica por (1 + iva), no por 1.21 fijo.'],
      [/^(?![\s\S]*\w+\s*\[[^\]]+\]\s*[*+]?=(?!=))/, 'No modificas la lista original', 'No asignes precios[i] = ...: crea una lista nueva.', 2],
      [/return\s+\[|\.append\s*\(/, 'Devuelves una lista nueva', 'return [ ... for p in precios ] crea una lista nueva.'],
    ],
    hints: [
      'Una comprensión siempre crea una lista nueva: [ ... for p in precios ]',
      'Cada elemento nuevo es round(p * (1 + iva), 2).',
      'return [round(p * (1 + iva), 2) for p in precios]',
    ],
    learn: ['Funciones puras e impuras', 'Efectos secundarios', 'Parámetros con valor por defecto'],
    search: ['"pure function side effects"', '"python list comprehension new list"'],
  },
  {
    id: 'dc-6', track: 'diseno', level: 2, lesson: 'l-diseno-paradigmas', title: 'Por eventos: un emisor de sucesos',
    brief: `Crea la clase **Eventos**, el corazón de la programación **por eventos**:

- **on(nombre, funcion)**: suscribe una función a un evento. Un evento puede tener varias.
- **emitir(nombre, dato)**: llama a **todas** las funciones suscritas a ese evento, **en el orden en que se suscribieron**, pasándoles el dato. Devuelve **cuántas** funciones se llamaron.
- Emitir un evento sin suscriptores no falla: devuelve **0**.

~~~
bus = Eventos()
bus.on("pedido", lambda p: print("correo", p))
bus.on("pedido", lambda p: print("stock", p))
bus.emitir("pedido", 42)     # imprime "correo 42" y "stock 42"; devuelve 2
bus.emitir("otro", 1)        # no hace nada; devuelve 0
~~~

Cada objeto Eventos tiene **sus propias** suscripciones: crea el diccionario en **__init__**, no fuera de la clase.`,
    starter: `class Eventos:
    def __init__(self):
        # Un diccionario: nombre del evento -> lista de funciones
        pass

    def on(self, nombre, funcion):
        pass

    def emitir(self, nombre, dato):
        pass
`,
    solution: `class Eventos:
    def __init__(self):
        self._suscritos = {}

    def on(self, nombre, funcion):
        self._suscritos.setdefault(nombre, []).append(funcion)

    def emitir(self, nombre, dato):
        funciones = self._suscritos.get(nombre, [])
        for funcion in funciones:
            funcion(dato)
        return len(funciones)
`,
    checks: [
      [/class\s+Eventos\b/, 'Clase Eventos', 'Mantén class Eventos:'],
      [/self\.\w+\s*=\s*(\{\s*\}|dict\s*\(|defaultdict)/, 'Suscripciones propias en __init__', 'En __init__: self._suscritos = {}', 2],
      [/\.append\s*\(/, 'Guardas varias funciones por evento', 'Añade la función a la lista del evento con .append().'],
      [/\.get\s*\(|setdefault|in\s+self\./, 'Soportas eventos sin suscriptores', 'self._suscritos.get(nombre, []) devuelve una lista vacía si no existe.'],
      [/return\s+len\s*\(|return\s+\w+/, 'Devuelves cuántas se llamaron', 'return len(funciones)'],
    ],
    hints: [
      'self._suscritos.setdefault(nombre, []).append(funcion) crea la lista si no existía y añade.',
      'En emitir, recorre self._suscritos.get(nombre, []) y llama a cada función con funcion(dato).',
      'Al final de emitir: return len(funciones).',
    ],
    learn: ['Programación por eventos', 'Patrón observador (publicar/suscribir)', 'Funciones como valores'],
    search: ['"observer pattern python"', '"publish subscribe pattern"'],
  },

  // ───── Programación orientada a objetos ─────
  {
    id: 'dc-7', track: 'diseno', level: 3, lesson: 'l-diseno-poo', title: 'Encapsulación: una cuenta bancaria segura',
    brief: `Crea la clase **CuentaBancaria** que **protege sus reglas**:

- **CuentaBancaria(titular)** empieza con saldo **0**. Guarda el titular en **self.titular**.
- **saldo** se puede **leer** (cuenta.saldo) pero **no asignar** desde fuera: usa un atributo interno **_saldo** y un **@property**.
- **depositar(cantidad)**: suma la cantidad. Si es ≤ 0, lanza **ValueError**.
- **retirar(cantidad)**: resta la cantidad. Si es ≤ 0 o mayor que el saldo, lanza **ValueError** y el saldo **no cambia**.

~~~
c = CuentaBancaria("Ana")
c.depositar(100)
c.retirar(30)
c.saldo          # 70
c.retirar(500)   # ValueError: saldo insuficiente
c.saldo = 1000   # AttributeError: no se puede asignar
~~~

~~~
┌─────────────────────────┐
│ CuentaBancaria          │
├─────────────────────────┤
│ + titular: str          │
│ - _saldo: float         │
├─────────────────────────┤
│ + saldo (solo lectura)  │
│ + depositar(cantidad)   │
│ + retirar(cantidad)     │
└─────────────────────────┘
~~~`,
    starter: `class CuentaBancaria:
    def __init__(self, titular):
        # Guarda el titular y empieza el saldo interno _saldo en 0.
        pass

    # Añade aquí la propiedad saldo con @property.

    def depositar(self, cantidad):
        pass

    def retirar(self, cantidad):
        pass
`,
    solution: `class CuentaBancaria:
    def __init__(self, titular):
        self.titular = titular
        self._saldo = 0

    @property
    def saldo(self):
        return self._saldo

    def depositar(self, cantidad):
        if cantidad <= 0:
            raise ValueError("La cantidad debe ser positiva")
        self._saldo += cantidad

    def retirar(self, cantidad):
        if cantidad <= 0:
            raise ValueError("La cantidad debe ser positiva")
        if cantidad > self._saldo:
            raise ValueError("Saldo insuficiente")
        self._saldo -= cantidad
`,
    checks: [
      [/class\s+CuentaBancaria\b/, 'Clase CuentaBancaria', 'Mantén class CuentaBancaria:'],
      [/self\._saldo\s*=\s*0/, 'Saldo interno empieza en 0', 'En __init__: self._saldo = 0'],
      [/@property\s*\n\s*def\s+saldo/, 'saldo es una propiedad de solo lectura', 'Pon @property encima de def saldo(self): return self._saldo', 2],
      [/raise\s+ValueError/, 'Lanzas ValueError ante lo imposible', 'raise ValueError("...") cuando la cantidad no es válida.', 2],
      [/>\s*self\._saldo|self\._saldo\s*</, 'Compruebas que hay saldo suficiente', 'Antes de restar: if cantidad > self._saldo: raise ValueError(...)'],
    ],
    hints: [
      'La propiedad es un método con @property encima: se lee sin paréntesis (c.saldo).',
      'Si no defines un setter, Python impide hacer c.saldo = 1000.',
      'En retirar, comprueba todo ANTES de restar: así el saldo no cambia si hay error.',
    ],
    learn: ['Encapsulación', '@property', 'Lanzar excepciones para proteger reglas'],
    search: ['"python property decorator"', '"encapsulation python"'],
  },
  {
    id: 'dc-8', track: 'diseno', level: 3, lesson: 'l-diseno-poo', title: 'Herencia y polimorfismo: figuras',
    brief: `Crea una pequeña jerarquía de figuras:

- **Figura**: la clase madre, con el método **area()** que lanza **NotImplementedError** (cada hija debe dar el suyo) y **describir()** que devuelve **"<nombre> de área <area>"** con el área redondeada a 2 decimales. El nombre es el de la clase: **type(self).__name__**.
- **Rectangulo(base, altura)** hereda de Figura: área = base × altura.
- **Circulo(radio)** hereda de Figura: área = π × radio² (usa **math.pi**).
- **area_total(figuras)**: función que suma las áreas de cualquier lista de figuras, **sin preguntar el tipo** (nada de isinstance ni if por tipo).

~~~
          Figura
       area(), describir()
          ▲         ▲
   Rectangulo     Circulo
     area()        area()
~~~

Ejemplos: Rectangulo(2, 3).describir() → "Rectangulo de área 6", Circulo(1).describir() → "Circulo de área 3.14"

Pista sobre el formato: usa **round(area, 2)** y **f-string**; 6 se muestra "6" si el área es entera (int), y 3.14 si es decimal.`,
    starter: `import math


class Figura:
    def area(self):
        raise NotImplementedError

    def describir(self):
        # Usa type(self).__name__ y round(self.area(), 2)
        pass


# class Rectangulo(Figura): ...
# class Circulo(Figura): ...


def area_total(figuras):
    pass
`,
    solution: `import math


class Figura:
    def area(self):
        raise NotImplementedError

    def describir(self):
        return f"{type(self).__name__} de área {round(self.area(), 2)}"


class Rectangulo(Figura):
    def __init__(self, base, altura):
        self.base = base
        self.altura = altura

    def area(self):
        return self.base * self.altura


class Circulo(Figura):
    def __init__(self, radio):
        self.radio = radio

    def area(self):
        return math.pi * self.radio ** 2


def area_total(figuras):
    return sum(f.area() for f in figuras)
`,
    checks: [
      [/class\s+Rectangulo\s*\(\s*Figura\s*\)/, 'Rectangulo hereda de Figura', 'class Rectangulo(Figura):', 2],
      [/class\s+Circulo\s*\(\s*Figura\s*\)/, 'Circulo hereda de Figura', 'class Circulo(Figura):', 2],
      [/math\.pi/, 'Usas math.pi', 'El área del círculo es math.pi * radio ** 2.'],
      [/__name__/, 'describir usa el nombre de la clase', 'type(self).__name__ da "Rectangulo" o "Circulo".'],
      [/\.area\s*\(\s*\)\s*for\s/, 'area_total usa polimorfismo', 'sum(f.area() for f in figuras): cada figura sabe su área.'],
      [/^(?![\s\S]*isinstance)/, 'Sin preguntar el tipo', 'No uses isinstance: deja que cada objeto responda a area().'],
    ],
    hints: [
      'Cada hija necesita su __init__ para guardar sus medidas y su propio area().',
      'describir() solo se escribe una vez, en Figura: las hijas lo heredan.',
      'def area_total(figuras): return sum(f.area() for f in figuras)',
    ],
    learn: ['Herencia', 'Sobrescribir métodos', 'Polimorfismo sin if por tipo'],
    search: ['"python inheritance override method"', '"polymorphism python"'],
  },
  {
    id: 'dc-9', track: 'diseno', level: 3, lesson: 'l-diseno-poo', title: 'Composición: un pedido con líneas',
    brief: `Modela un pedido con **composición** ("un Pedido **tiene** Lineas"):

- **Linea(producto, precio, cantidad)**: guarda los tres datos y tiene **subtotal()** = precio × cantidad. Si la cantidad es ≤ 0 o el precio < 0, lanza **ValueError** al crearla.
- **Pedido()**: empieza sin líneas.
- **pedido.agregar(linea)**: añade una Linea y devuelve el propio pedido (para poder encadenar: pedido.agregar(a).agregar(b)).
- **pedido.total()**: suma los subtotales de sus líneas, **delegando** en cada Linea.
- **pedido.cuantos()**: el número total de unidades (suma de cantidades).

~~~
┌──────────────┐  tiene  ┌────────────────────┐
│   Pedido     │◆───────▶│      Linea         │
│ agregar()    │  0..*   │ producto, precio,  │
│ total()      │         │ cantidad           │
│ cuantos()    │         │ subtotal()         │
└──────────────┘         └────────────────────┘
~~~

~~~
p = Pedido().agregar(Linea("libro", 10, 2)).agregar(Linea("boli", 1.5, 4))
p.total()     # 26.0
p.cuantos()   # 6
~~~

**Pedido no hereda de Linea ni de list**: las contiene.`,
    starter: `class Linea:
    def __init__(self, producto, precio, cantidad):
        # Valida y guarda los datos.
        pass

    def subtotal(self):
        pass


class Pedido:
    def __init__(self):
        pass

    def agregar(self, linea):
        pass

    def total(self):
        pass

    def cuantos(self):
        pass
`,
    solution: `class Linea:
    def __init__(self, producto, precio, cantidad):
        if cantidad <= 0 or precio < 0:
            raise ValueError("Cantidad o precio no válidos")
        self.producto = producto
        self.precio = precio
        self.cantidad = cantidad

    def subtotal(self):
        return self.precio * self.cantidad


class Pedido:
    def __init__(self):
        self.lineas = []

    def agregar(self, linea):
        self.lineas.append(linea)
        return self

    def total(self):
        return sum(l.subtotal() for l in self.lineas)

    def cuantos(self):
        return sum(l.cantidad for l in self.lineas)
`,
    checks: [
      [/class\s+Pedido\s*:|class\s+Pedido\s*\(\s*(object)?\s*\)\s*:/, 'Pedido no hereda: compone', 'class Pedido: sin heredar de Linea ni de list.', 2],
      [/self\.\w+\s*=\s*\[\s*\]/, 'Pedido guarda una lista de líneas', 'En __init__ de Pedido: self.lineas = []'],
      [/return\s+self\b/, 'agregar devuelve el pedido', 'Termina agregar con return self para poder encadenar.'],
      [/\.subtotal\s*\(\s*\)/, 'total delega en cada Linea', 'sum(l.subtotal() for l in self.lineas)', 2],
      [/raise\s+ValueError/, 'Linea valida sus datos', 'raise ValueError si la cantidad es <= 0 o el precio < 0.'],
    ],
    hints: [
      'Linea es una clase pequeña: tres atributos y un método.',
      'Pedido tiene una lista self.lineas; agregar hace append y return self.',
      'total: sum(l.subtotal() for l in self.lineas); cuantos: sum(l.cantidad for l in self.lineas).',
    ],
    learn: ['Composición ("tiene un")', 'Delegar en los objetos que contienes', 'Interfaces fluidas (return self)'],
    search: ['"composition over inheritance"', '"python method chaining return self"'],
  },
];

module.exports = { track, challenges };
