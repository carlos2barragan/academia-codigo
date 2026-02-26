// Banco de retos. `checks` = [regex, qué comprueba, consejo si falta, peso]
// Los retos de cada ruta van de fácil (level 1) a difícil (level 3), dos por nivel.

const TRACKS = [
  { id: 'java', name: 'Java', lang: 'java', color: '#FF9F43', blurb: 'Del primer método a concurrencia real.' },
  { id: 'python', name: 'Python', lang: 'python', color: '#5EC8F2', blurb: 'Del primer script a async y generadores.' },
  { id: 'estructuras', name: 'Estructuras y arquitectura', lang: 'python', color: '#B794F6', blurb: 'Pilas, grafos, cachés y diseño de sistemas.' },
  { id: 'infra', name: 'Infraestructura', lang: 'yaml', color: '#5EE0A0', blurb: 'Docker, CI/CD, Kubernetes y Terraform.' },
  { id: 'agentes', name: 'Agentes de IA', lang: 'python', color: '#FF6B8B', blurb: 'Tools, loop, harness, memoria y evals.' },
];

const C = [
  // ───────────── JAVA ─────────────
  {
    id: 'java-1', track: 'java', level: 1, title: 'Tu primera clase con método',
    brief: `Crea una clase **Calculadora** con un método estático **suma(int a, int b)** que devuelva la suma.\nAñade un **main** que imprima el resultado de suma(2, 3).`,
    starter: `public class Calculadora {\n    // tu código aquí\n}\n`,
    solution: `public class Calculadora {\n    public static int suma(int a, int b) {\n        return a + b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(suma(2, 3));\n    }\n}\n`,
    checks: [
      [/class\s+Calculadora/, 'Declaras la clase Calculadora', 'Declara la clase con "public class Calculadora".'],
      [/static\s+int\s+suma\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/, 'Método estático suma(int, int)', 'La firma debe ser "static int suma(int a, int b)".', 2],
      [/return\s+\w+\s*\+\s*\w+/, 'Devuelves a + b', 'Usa return con la suma de los dos parámetros.'],
      [/public\s+static\s+void\s+main\s*\(\s*String\s*\[\]\s*\w+\s*\)/, 'Método main correcto', 'El punto de entrada es "public static void main(String[] args)".'],
      [/System\.out\.print(ln)?\s*\(/, 'Imprimes por consola', 'Usa System.out.println(...) para mostrar el resultado.'],
    ],
    hints: ['Un método estático se llama sin crear objetos.', 'La firma lleva tipo de retorno antes del nombre: int suma(...).'],
    learn: ['Estructura de una clase en Java', 'Tipos primitivos (int, double, boolean)', 'Qué es static y por qué main lo necesita'],
    search: ['"java static method tutorial"', 'dev.java/learn', 'Oracle Java Tutorials: Classes and Objects'],
  },
  {
    id: 'java-2', track: 'java', level: 1, title: 'FizzBuzz con listas',
    brief: `Escribe un método **static List<String> fizzBuzz(int n)** que devuelva los valores del 1 al n:\n- múltiplos de 3 → "Fizz"\n- múltiplos de 5 → "Buzz"\n- múltiplos de ambos → "FizzBuzz"\n- el resto → el número como texto.`,
    starter: `import java.util.*;\n\npublic class FizzBuzz {\n    static List<String> fizzBuzz(int n) {\n        // tu código aquí\n        return null;\n    }\n}\n`,
    solution: `import java.util.*;\n\npublic class FizzBuzz {\n    static List<String> fizzBuzz(int n) {\n        List<String> out = new ArrayList<>();\n        for (int i = 1; i <= n; i++) {\n            if (i % 15 == 0) out.add("FizzBuzz");\n            else if (i % 3 == 0) out.add("Fizz");\n            else if (i % 5 == 0) out.add("Buzz");\n            else out.add(String.valueOf(i));\n        }\n        return out;\n    }\n}\n`,
    checks: [
      [/List\s*<\s*String\s*>/, 'Usas List<String>', 'El método debe devolver List<String>.'],
      [/for\s*\(/, 'Recorres con un for', 'Recorre de 1 a n con un bucle for.'],
      [/%\s*15|%\s*3[\s\S]*%\s*5/, 'Usas el módulo (%)', 'Usa i % 3 y i % 5 para detectar múltiplos.', 2],
      [/"FizzBuzz"/, 'Caso FizzBuzz', 'Falta el caso de múltiplos de 3 y 5 a la vez.'],
      [/new\s+ArrayList/, 'Creas un ArrayList', 'Instancia una lista con new ArrayList<>().'],
      [/valueOf|Integer\.toString|""\s*\+/, 'Conviertes número a texto', 'Convierte el número con String.valueOf(i).'],
    ],
    hints: ['Comprueba primero el caso de 15: si no, nunca se ejecutaría.', 'if / else if encadenados.'],
    learn: ['Colecciones: List y ArrayList', 'Operador módulo', 'Orden de las condiciones'],
    search: ['"java fizzbuzz arraylist"', 'Exercism: ruta de Java'],
  },
  {
    id: 'java-3', track: 'java', level: 2, title: 'Encapsulación: cuenta bancaria',
    brief: `Crea la clase **Cuenta** con saldo **privado**.\n- **depositar(double)**: suma al saldo.\n- **retirar(double)**: resta, pero si no hay saldo lanza **IllegalArgumentException**.\n- **getSaldo()**.\nRechaza montos negativos o cero.`,
    starter: `public class Cuenta {\n    // tu código aquí\n}\n`,
    solution: `public class Cuenta {\n    private double saldo;\n\n    public void depositar(double monto) {\n        if (monto <= 0) throw new IllegalArgumentException("Monto inválido");\n        saldo += monto;\n    }\n\n    public void retirar(double monto) {\n        if (monto <= 0) throw new IllegalArgumentException("Monto inválido");\n        if (monto > saldo) throw new IllegalArgumentException("Saldo insuficiente");\n        saldo -= monto;\n    }\n\n    public double getSaldo() {\n        return saldo;\n    }\n}\n`,
    checks: [
      [/private\s+double\s+saldo/, 'Saldo privado', 'Declara "private double saldo" para encapsular.', 2],
      [/void\s+depositar\s*\(\s*double/, 'Método depositar', 'Falta depositar(double monto).'],
      [/void\s+retirar\s*\(\s*double/, 'Método retirar', 'Falta retirar(double monto).'],
      [/throw\s+new\s+IllegalArgumentException/, 'Lanzas IllegalArgumentException', 'Usa throw new IllegalArgumentException("...") para entradas inválidas.', 2],
      [/getSaldo\s*\(\s*\)/, 'Getter getSaldo()', 'Expón el saldo solo con un getter.'],
      [/<=\s*0|<\s*0/, 'Validas montos no positivos', 'Valida que monto sea mayor que 0.'],
      [/>\s*saldo|saldo\s*<\s*\w+/, 'Validas saldo suficiente', 'En retirar, compara el monto contra el saldo.'],
    ],
    hints: ['Si el campo es privado nadie puede dejarlo en estado inválido.', 'Valida al inicio del método y falla rápido.'],
    learn: ['Encapsulación y modificadores de acceso', 'Excepciones: checked vs unchecked', 'Invariantes de una clase'],
    search: ['"Effective Java" Item 15 y 49 (Joshua Bloch)', '"java encapsulation invariants"'],
  },
  {
    id: 'java-4', track: 'java', level: 2, title: 'Frecuencia de palabras con Map',
    brief: `Escribe **static Map<String,Integer> frecuencias(String texto)** que cuente cuántas veces aparece cada palabra, ignorando mayúsculas y signos.\nEjemplo: "Hola hola, mundo" → {hola=2, mundo=1}.`,
    starter: `import java.util.*;\n\npublic class Frecuencias {\n    static Map<String, Integer> frecuencias(String texto) {\n        // tu código aquí\n        return null;\n    }\n}\n`,
    solution: `import java.util.*;\n\npublic class Frecuencias {\n    static Map<String, Integer> frecuencias(String texto) {\n        Map<String, Integer> conteo = new HashMap<>();\n        for (String palabra : texto.toLowerCase().split("[^a-záéíóúñ]+")) {\n            if (palabra.isEmpty()) continue;\n            conteo.merge(palabra, 1, Integer::sum);\n        }\n        return conteo;\n    }\n}\n`,
    checks: [
      [/Map\s*<\s*String\s*,\s*Integer\s*>/, 'Usas Map<String,Integer>', 'Devuelve Map<String, Integer>.'],
      [/new\s+(Hash|Tree|LinkedHash)Map/, 'Creas un HashMap', 'Instancia con new HashMap<>().'],
      [/toLowerCase\s*\(/, 'Normalizas a minúsculas', 'Pasa el texto a minúsculas con toLowerCase().'],
      [/split\s*\(/, 'Separas palabras con split', 'Separa con split usando una expresión regular.', 2],
      [/merge\s*\(|getOrDefault\s*\(|computeIfAbsent|containsKey/, 'Acumulas el conteo', 'Usa merge(...) o getOrDefault(...) para sumar sin if largos.', 2],
      [/isEmpty\s*\(|\.length\s*\(\s*\)\s*(>|==|!=)/, 'Ignoras cadenas vacías', 'split puede dejar cadenas vacías; descártalas.'],
    ],
    hints: ['Map.merge(clave, 1, Integer::sum) hace el "si existe suma, si no inserta".', 'Una regex como [^a-z]+ separa por todo lo que no sea letra.'],
    learn: ['HashMap y complejidad O(1) promedio', 'Expresiones regulares básicas', 'Referencias a método (Integer::sum)'],
    search: ['"java map merge example"', 'Baeldung: Java HashMap'],
  },
  {
    id: 'java-5', track: 'java', level: 3, title: 'Polimorfismo: figuras geométricas',
    brief: `Define la interfaz **Figura** con **double area()**. Implementa **Circulo(double radio)** y **Rectangulo(double ancho, double alto)**.\nLuego, en una clase **Figuras**, escribe **static double areaTotal(List<Figura> figuras)** que sume las áreas sin usar instanceof.`,
    starter: `import java.util.*;\n\n// tu código aquí\n`,
    solution: `import java.util.*;\n\ninterface Figura {\n    double area();\n}\n\nclass Circulo implements Figura {\n    private final double radio;\n    Circulo(double radio) { this.radio = radio; }\n\n    @Override\n    public double area() { return Math.PI * radio * radio; }\n}\n\nclass Rectangulo implements Figura {\n    private final double ancho, alto;\n    Rectangulo(double ancho, double alto) { this.ancho = ancho; this.alto = alto; }\n\n    @Override\n    public double area() { return ancho * alto; }\n}\n\nclass Figuras {\n    static double areaTotal(List<Figura> figuras) {\n        return figuras.stream().mapToDouble(Figura::area).sum();\n    }\n}\n`,
    checks: [
      [/interface\s+Figura/, 'Interfaz Figura', 'Declara "interface Figura".'],
      [/double\s+area\s*\(\s*\)/, 'Método area()', 'La interfaz declara double area().'],
      [/class\s+Circulo\s+implements\s+Figura/, 'Circulo implementa Figura', 'Circulo debe implementar Figura.'],
      [/class\s+Rectangulo\s+implements\s+Figura/, 'Rectangulo implementa Figura', 'Rectangulo debe implementar Figura.'],
      [/@Override/, 'Usas @Override', 'Marca las implementaciones con @Override.'],
      [/Math\.PI/, 'Área del círculo con Math.PI', 'Usa Math.PI * r * r.'],
      [/areaTotal\s*\(\s*List\s*<\s*Figura\s*>/, 'Método areaTotal', 'Falta areaTotal(List<Figura>).'],
      [/mapToDouble|for\s*\(\s*Figura/, 'Sumas de forma polimórfica', 'Recorre la lista y llama a area() en cada Figura.', 2],
      [/^(?![\s\S]*instanceof)/, 'Sin instanceof', 'Evita instanceof: el polimorfismo ya resuelve el tipo.'],
    ],
    hints: ['Cada clase sabe calcular su propia área.', 'stream().mapToDouble(Figura::area).sum() resume todo.'],
    learn: ['Interfaces vs clases abstractas', 'Principio abierto/cerrado (SOLID)', 'Streams y referencias a método', 'Records y sealed interfaces (Java 17+)'],
    search: ['"java polymorphism interface example"', '"Head First Design Patterns": Strategy', 'dev.java/learn/sealed-classes'],
  },
  {
    id: 'java-6', track: 'java', level: 3, title: 'Concurrencia: contador seguro',
    brief: `Incrementa un contador compartido **1000 veces desde 4 hilos** (4000 en total) de forma segura.\nUsa **ExecutorService**, un contador **AtomicInteger** (o synchronized), espera a que terminen y apaga el pool.\nEl método debe devolver el valor final.`,
    starter: `import java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\n\npublic class ContadorSeguro {\n    static int ejecutar() throws Exception {\n        // tu código aquí\n        return 0;\n    }\n}\n`,
    solution: `import java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\n\npublic class ContadorSeguro {\n    static int ejecutar() throws Exception {\n        AtomicInteger contador = new AtomicInteger();\n        ExecutorService pool = Executors.newFixedThreadPool(4);\n        for (int h = 0; h < 4; h++) {\n            pool.submit(() -> {\n                for (int i = 0; i < 1000; i++) contador.incrementAndGet();\n            });\n        }\n        pool.shutdown();\n        pool.awaitTermination(10, TimeUnit.SECONDS);\n        return contador.get();\n    }\n}\n`,
    checks: [
      [/ExecutorService/, 'Usas ExecutorService', 'Crea un pool con Executors.newFixedThreadPool(4).', 2],
      [/AtomicInteger|synchronized|ReentrantLock|LongAdder/, 'Contador thread-safe', 'Un int normal pierde incrementos; usa AtomicInteger o synchronized.', 3],
      [/incrementAndGet|getAndIncrement|addAndGet/, 'Incremento atómico', 'Usa incrementAndGet() en vez de ++.'],
      [/shutdown\s*\(/, 'Apagas el pool', 'Llama a shutdown() o el programa no termina.'],
      [/awaitTermination|invokeAll|\.get\s*\(\s*\)/, 'Esperas a los hilos', 'Espera con awaitTermination o con los Future antes de leer el valor.', 2],
      [/1000/, 'Mil incrementos por hilo', 'Cada hilo debe hacer 1000 incrementos.'],
    ],
    hints: ['count++ no es atómico: son lectura, suma y escritura.', 'Si lees el contador antes de esperar, el resultado será menor a 4000.'],
    learn: ['Modelo de memoria y condiciones de carrera', 'java.util.concurrent', 'Hilos virtuales (Java 21)', 'Future y CompletableFuture'],
    search: ['"Java Concurrency in Practice" (Brian Goetz)', '"java AtomicInteger vs synchronized"', 'dev.java: Virtual Threads'],
  },

  // ───────────── PYTHON ─────────────
  {
    id: 'py-1', track: 'python', level: 1, title: 'Palíndromos',
    brief: `Escribe **es_palindromo(texto)** que devuelva True si el texto se lee igual al derecho y al revés, ignorando mayúsculas, espacios y signos.\n"Anita lava la tina" → True.`,
    starter: `def es_palindromo(texto):\n    # tu código aquí\n    pass\n`,
    solution: `def es_palindromo(texto):\n    limpio = "".join(c.lower() for c in texto if c.isalnum())\n    return limpio == limpio[::-1]\n`,
    checks: [
      [/def\s+es_palindromo\s*\(\s*\w+\s*\)/, 'Función es_palindromo', 'Define def es_palindromo(texto):'],
      [/\.lower\s*\(|\.casefold\s*\(/, 'Normalizas mayúsculas', 'Usa .lower() para ignorar mayúsculas.'],
      [/isalnum|isalpha|replace\s*\(|re\.sub/, 'Quitas espacios y signos', 'Filtra con c.isalnum() o re.sub.', 2],
      [/\[\s*::\s*-1\s*\]|reversed\s*\(/, 'Inviertes la cadena', 'Invierte con texto[::-1] o reversed().', 2],
      [/return\s+/, 'Devuelves un resultado', 'La función debe devolver True o False.'],
    ],
    hints: ['Primero limpia el texto, después compáralo con su reverso.', 's[::-1] invierte una cadena.'],
    learn: ['Slicing en Python', 'Métodos de str', 'Generator expressions'],
    search: ['"python string slicing"', 'docs.python.org/3/tutorial', 'Exercism: ruta de Python'],
  },
  {
    id: 'py-2', track: 'python', level: 1, title: 'Contar vocales',
    brief: `Escribe **contar_vocales(texto)** que devuelva cuántas vocales (a, e, i, o, u, con o sin tilde) tiene el texto.\nUsa una comprensión o sum(...), no un contador manual.`,
    starter: `def contar_vocales(texto):\n    # tu código aquí\n    pass\n`,
    solution: `def contar_vocales(texto):\n    vocales = set("aeiouáéíóú")\n    return sum(1 for c in texto.lower() if c in vocales)\n`,
    checks: [
      [/def\s+contar_vocales\s*\(\s*\w+\s*\)/, 'Función contar_vocales', 'Define def contar_vocales(texto):'],
      [/aeiou/, 'Defines las vocales', 'Define las vocales, por ejemplo "aeiou".'],
      [/lower\s*\(|casefold\s*\(/, 'Ignoras mayúsculas', 'Normaliza con lower().'],
      [/sum\s*\(|len\s*\(\s*\[/, 'Cuentas con sum o comprensión', 'Usa sum(1 for c in ... if ...) o len([...]).', 2],
      [/ in /, 'Usas el operador in', 'Comprueba pertenencia con "c in vocales".'],
      [/return\s+/, 'Devuelves un resultado', 'Devuelve el total con return.'],
    ],
    hints: ['Un set hace la búsqueda O(1).', 'sum(1 for ...) es el patrón de conteo.'],
    learn: ['List comprehensions y generator expressions', 'set y pertenencia', 'Unicode y tildes'],
    search: ['"python comprehension vs generator"', 'realpython.com: list comprehensions'],
  },
  {
    id: 'py-3', track: 'python', level: 2, title: 'Agrupar y ordenar datos',
    brief: `Dada una lista de diccionarios {"nombre", "depto", "sueldo"}, escribe **sueldo_por_depto(empleados)** que devuelva una lista de tuplas (depto, total) **ordenada de mayor a menor total**.`,
    starter: `def sueldo_por_depto(empleados):\n    # tu código aquí\n    pass\n`,
    solution: `from collections import defaultdict\n\ndef sueldo_por_depto(empleados):\n    totales = defaultdict(float)\n    for e in empleados:\n        totales[e["depto"]] += e["sueldo"]\n    return sorted(totales.items(), key=lambda par: par[1], reverse=True)\n`,
    checks: [
      [/def\s+sueldo_por_depto\s*\(\s*\w+\s*\)/, 'Función sueldo_por_depto', 'Define def sueldo_por_depto(empleados):'],
      [/defaultdict|setdefault|\.get\s*\(/, 'Acumulas por clave', 'Usa defaultdict(float) o dict.get para sumar por depto.', 2],
      [/\["depto"\]|\['depto'\]/, 'Lees la clave depto', 'Accede a e["depto"].'],
      [/sorted\s*\(|\.sort\s*\(/, 'Ordenas el resultado', 'Ordena con sorted(...).', 2],
      [/key\s*=/, 'Usas key=', 'Indica el criterio con key=lambda ...'],
      [/reverse\s*=\s*True|-\s*\w+\[1\]|-\s*\w+\s*\[\s*1\s*\]/, 'Orden descendente', 'Usa reverse=True para mayor a menor.'],
      [/\.items\s*\(/, 'Recorres con .items()', 'Convierte el dict a pares con .items().'],
    ],
    hints: ['defaultdict(float) evita el "si no existe, inicializa".', 'sorted(d.items(), key=lambda p: p[1], reverse=True).'],
    learn: ['collections: defaultdict, Counter', 'sorted vs list.sort', 'lambda y funciones de orden superior', 'Estructuras de datos tipo dict'],
    search: ['"python defaultdict group by"', 'docs.python.org: collections', '"python sorting HOWTO"'],
  },
  {
    id: 'py-4', track: 'python', level: 2, title: 'Decorador de cronómetro',
    brief: `Crea el decorador **@cronometro** que imprima cuánto tardó la función decorada en ejecutarse y devuelva el mismo resultado.\nConserva el nombre y la docstring de la función original.`,
    starter: `import time\nimport functools\n\ndef cronometro(func):\n    # tu código aquí\n    pass\n`,
    solution: `import time\nimport functools\n\ndef cronometro(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        inicio = time.perf_counter()\n        try:\n            return func(*args, **kwargs)\n        finally:\n            print(f"{func.__name__} tardó {time.perf_counter() - inicio:.4f}s")\n    return wrapper\n`,
    checks: [
      [/def\s+cronometro\s*\(\s*\w+\s*\)/, 'Decorador cronometro(func)', 'Define def cronometro(func):'],
      [/def\s+\w+\s*\(\s*\*args\s*,\s*\*\*kwargs\s*\)/, 'Wrapper con *args, **kwargs', 'El wrapper debe aceptar cualquier argumento.', 2],
      [/functools\.wraps|@wraps/, 'Usas functools.wraps', 'Añade @functools.wraps(func) para conservar __name__ y docstring.', 2],
      [/perf_counter|time\.time\s*\(|monotonic/, 'Mides el tiempo', 'Mide con time.perf_counter().'],
      [/return\s+wrapper/, 'Devuelves el wrapper', 'El decorador debe terminar con return wrapper.'],
      [/print\s*\(/, 'Imprimes la duración', 'Imprime la duración con print.'],
      [/return\s+func\s*\(|=\s*func\s*\(/, 'Devuelves el resultado original', 'No pierdas el valor de retorno de func.'],
    ],
    hints: ['Un decorador es una función que recibe una función y devuelve otra.', 'try/finally mide el tiempo incluso si hay excepción.'],
    learn: ['Closures', 'Decoradores con y sin argumentos', 'functools', 'time.perf_counter vs time.time'],
    search: ['"python decorators realpython"', '"Fluent Python" capítulo de decoradores y closures'],
  },
  {
    id: 'py-5', track: 'python', level: 3, title: 'Generadores perezosos',
    brief: `Escribe el generador infinito **fibonacci()** (con yield) y la función **primeros(n)** que devuelva una lista con los primeros n números usando itertools.islice.\nNo debes guardar toda la secuencia en memoria.`,
    starter: `from itertools import islice\n\ndef fibonacci():\n    # tu código aquí\n    pass\n\ndef primeros(n):\n    pass\n`,
    solution: `from itertools import islice\n\ndef fibonacci():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\n\ndef primeros(n):\n    return list(islice(fibonacci(), n))\n`,
    checks: [
      [/def\s+fibonacci\s*\(\s*\)/, 'Función fibonacci()', 'Define def fibonacci():'],
      [/yield\s+/, 'Usas yield', 'Un generador usa yield en vez de return.', 3],
      [/while\s+True/, 'Bucle infinito', 'El generador es infinito: while True.'],
      [/a\s*,\s*b\s*=\s*b\s*,\s*a\s*\+\s*b|\w+\s*,\s*\w+\s*=\s*\w+\s*,\s*\w+\s*\+\s*\w+/, 'Actualización simultánea', 'Usa a, b = b, a + b.', 2],
      [/islice\s*\(/, 'Usas islice', 'Corta el generador con islice(fibonacci(), n).', 2],
      [/def\s+primeros\s*\(\s*\w+\s*\)/, 'Función primeros(n)', 'Define def primeros(n):'],
      [/list\s*\(/, 'Materializas con list()', 'Convierte el islice en lista con list(...).'],
    ],
    hints: ['yield pausa la función y conserva su estado.', 'list(islice(gen, n)) toma solo n elementos.'],
    learn: ['Iteradores y protocolo __iter__/__next__', 'itertools', 'Memoria O(1) con generadores', 'yield from y corrutinas'],
    search: ['"python generators realpython"', 'docs.python.org: itertools', '"Fluent Python" iterables y generadores'],
  },
  {
    id: 'py-6', track: 'python', level: 3, title: 'Asyncio con límite de concurrencia',
    brief: `Simula descargar varias URLs en paralelo: **async def descargar(url)** duerme 0.1s y devuelve len(url).\n**async def descargar_todas(urls, limite=3)** debe usar asyncio.gather y un **Semaphore** para que nunca haya más de "limite" a la vez.\nIncluye un main con asyncio.run.`,
    starter: `import asyncio\n\n# tu código aquí\n`,
    solution: `import asyncio\n\nasync def descargar(url):\n    await asyncio.sleep(0.1)\n    return len(url)\n\nasync def descargar_todas(urls, limite=3):\n    sem = asyncio.Semaphore(limite)\n\n    async def con_limite(url):\n        async with sem:\n            return await descargar(url)\n\n    return await asyncio.gather(*(con_limite(u) for u in urls))\n\nif __name__ == "__main__":\n    print(asyncio.run(descargar_todas(["a.com", "bb.com", "ccc.com", "dddd.com"])))\n`,
    checks: [
      [/async\s+def\s+descargar\s*\(/, 'Corrutina descargar', 'Define async def descargar(url).'],
      [/asyncio\.sleep/, 'Simulas espera con asyncio.sleep', 'Usa await asyncio.sleep(0.1), no time.sleep.', 2],
      [/Semaphore\s*\(/, 'Usas Semaphore', 'Limita la concurrencia con asyncio.Semaphore(limite).', 3],
      [/async\s+with\s+\w+/, 'async with sobre el semáforo', 'Adquiere el semáforo con "async with sem:".'],
      [/asyncio\.gather\s*\(/, 'Usas asyncio.gather', 'Lanza todo junto con asyncio.gather(...).', 2],
      [/asyncio\.run\s*\(/, 'Punto de entrada asyncio.run', 'Arranca el bucle con asyncio.run(...).'],
      [/await\s+/, 'Usas await', 'Cada corrutina se espera con await.'],
    ],
    hints: ['time.sleep bloquea todo el bucle de eventos; asyncio.sleep no.', 'gather(*corrutinas) acepta una lista desempaquetada.'],
    learn: ['Event loop', 'Corrutinas, tareas y gather', 'Backpressure con Semaphore', 'TaskGroup (Python 3.11+)'],
    search: ['docs.python.org: asyncio', '"python asyncio semaphore example"', '"Using Asyncio in Python" (Caleb Hattingh)'],
  },

  // ───────────── ESTRUCTURAS Y ARQUITECTURA ─────────────
  {
    id: 'est-1', track: 'estructuras', level: 1, title: 'Implementa una pila',
    brief: `Crea la clase **Pila** con push(x), pop(), peek(), esta_vacia() y __len__.\nSi haces pop o peek en una pila vacía, lanza **IndexError** con un mensaje claro.`,
    starter: `class Pila:\n    # tu código aquí\n    pass\n`,
    solution: `class Pila:\n    def __init__(self):\n        self._items = []\n\n    def push(self, x):\n        self._items.append(x)\n\n    def pop(self):\n        if self.esta_vacia():\n            raise IndexError("pop de pila vacía")\n        return self._items.pop()\n\n    def peek(self):\n        if self.esta_vacia():\n            raise IndexError("peek de pila vacía")\n        return self._items[-1]\n\n    def esta_vacia(self):\n        return not self._items\n\n    def __len__(self):\n        return len(self._items)\n`,
    checks: [
      [/class\s+Pila/, 'Clase Pila', 'Declara class Pila:'],
      [/def\s+push\s*\(/, 'Método push', 'Falta push(self, x).'],
      [/def\s+pop\s*\(/, 'Método pop', 'Falta pop(self).'],
      [/def\s+peek\s*\(/, 'Método peek', 'Falta peek(self).'],
      [/def\s+esta_vacia\s*\(/, 'Método esta_vacia', 'Falta esta_vacia(self).'],
      [/def\s+__len__/, 'Implementas __len__', 'Añade __len__ para que len(pila) funcione.'],
      [/raise\s+IndexError/, 'Lanzas IndexError', 'En pila vacía lanza IndexError("...").', 2],
      [/\.append\s*\(|\.pop\s*\(/, 'Usas una lista por dentro', 'Una list de Python sirve: append y pop son O(1).'],
    ],
    hints: ['LIFO: lo último en entrar es lo primero en salir.', 'Guarda los elementos en una lista privada.'],
    learn: ['TAD: tipos abstractos de datos', 'LIFO vs FIFO', 'Dunder methods', 'Complejidad O(1) amortizada'],
    search: ['"python stack implementation"', 'visualgo.net', 'Exercism: Data Structures'],
  },
  {
    id: 'est-2', track: 'estructuras', level: 1, title: 'Búsqueda binaria',
    brief: `Escribe **busqueda_binaria(lista, objetivo)** sobre una lista ordenada. Devuelve el índice o -1.\nDebe ser O(log n): no uses in ni index.`,
    starter: `def busqueda_binaria(lista, objetivo):\n    # tu código aquí\n    pass\n`,
    solution: `def busqueda_binaria(lista, objetivo):\n    lo, hi = 0, len(lista) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if lista[mid] == objetivo:\n            return mid\n        if lista[mid] < objetivo:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n`,
    checks: [
      [/def\s+busqueda_binaria\s*\(/, 'Función busqueda_binaria', 'Define def busqueda_binaria(lista, objetivo):'],
      [/while\s+\w+\s*<=\s*\w+/, 'Bucle while lo <= hi', 'Usa while lo <= hi.', 2],
      [/\/\/\s*2|>>\s*1/, 'Punto medio entero', 'Calcula mid = (lo + hi) // 2.'],
      [/=\s*mid\s*\+\s*1/, 'Descartas la mitad izquierda', 'Si lista[mid] < objetivo: lo = mid + 1.'],
      [/=\s*mid\s*-\s*1/, 'Descartas la mitad derecha', 'Si lista[mid] > objetivo: hi = mid - 1.'],
      [/return\s+-1/, 'Devuelves -1 si no existe', 'Termina con return -1.'],
      [/^(?![\s\S]*(\.index\s*\(|\bin\s+lista))/, 'Sin index ni in', 'No uses lista.index ni "in": serían O(n).'],
    ],
    hints: ['Cada paso descarta la mitad del espacio de búsqueda.', 'Cuidado con el +1 / -1: sin él puedes caer en un bucle infinito.'],
    learn: ['Complejidad logarítmica', 'Invariantes de bucle', 'Módulo bisect', 'Errores off-by-one'],
    search: ['"binary search off by one"', 'neetcode.io: Binary Search', 'docs.python.org: bisect'],
  },
  {
    id: 'est-3', track: 'estructuras', level: 2, title: 'Paréntesis balanceados',
    brief: `Escribe **balanceado(texto)**: True si los paréntesis (), corchetes [] y llaves {} están bien anidados y cerrados. Ignora el resto de caracteres.\n"{[()]}" → True, "([)]" → False.`,
    starter: `def balanceado(texto):\n    # tu código aquí\n    pass\n`,
    solution: `def balanceado(texto):\n    pares = {")": "(", "]": "[", "}": "{"}\n    pila = []\n    for c in texto:\n        if c in "([{":\n            pila.append(c)\n        elif c in pares:\n            if not pila or pila.pop() != pares[c]:\n                return False\n    return not pila\n`,
    checks: [
      [/def\s+balanceado\s*\(/, 'Función balanceado', 'Define def balanceado(texto):'],
      [/pila|stack|\[\s*\]/, 'Usas una pila', 'Necesitas una pila (lista) para recordar lo abierto.', 2],
      [/\{\s*["'][)\]}]["']\s*:/, 'Mapa de cierres a aperturas', 'Usa un dict {")": "(", ...} para emparejar.'],
      [/\.append\s*\(/, 'Apilas las aperturas', 'Apila cada apertura con append.'],
      [/\.pop\s*\(/, 'Desapilas al cerrar', 'Al ver un cierre, haz pop y compara.', 2],
      [/not\s+(pila|stack)|len\s*\(\s*(pila|stack)\s*\)\s*==\s*0|==\s*\[\s*\]/, 'Verificas pila vacía al final', 'Al final la pila debe quedar vacía: return not pila.', 2],
      [/return\s+False/, 'Cortas con False', 'Devuelve False en cuanto algo no coincida.'],
    ],
    hints: ['Aperturas: apila. Cierres: desapila y compara.', 'No olvides el caso "((": termina con la pila no vacía.'],
    learn: ['Aplicaciones de la pila', 'Parsers y compiladores', 'Casos borde'],
    search: ['"valid parentheses leetcode"', 'neetcode.io: Stack'],
  },
  {
    id: 'est-4', track: 'estructuras', level: 2, title: 'Caché LRU',
    brief: `Implementa la clase **LRUCache(capacidad)** con **get(clave)** (devuelve -1 si no existe) y **put(clave, valor)**.\nAl pasarse de capacidad se elimina el elemento **menos usado recientemente**. Ambas operaciones en O(1).`,
    starter: `class LRUCache:\n    # tu código aquí\n    pass\n`,
    solution: `from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacidad):\n        self.capacidad = capacidad\n        self.datos = OrderedDict()\n\n    def get(self, clave):\n        if clave not in self.datos:\n            return -1\n        self.datos.move_to_end(clave)\n        return self.datos[clave]\n\n    def put(self, clave, valor):\n        self.datos[clave] = valor\n        self.datos.move_to_end(clave)\n        if len(self.datos) > self.capacidad:\n            self.datos.popitem(last=False)\n`,
    checks: [
      [/class\s+LRUCache/, 'Clase LRUCache', 'Declara class LRUCache:'],
      [/OrderedDict|dict\s*\(\s*\)|\{\s*\}/, 'Estructura clave-valor ordenada', 'Usa OrderedDict (o dict + lista doblemente enlazada).', 2],
      [/move_to_end|\.pop\s*\(\s*\w+\s*\)[\s\S]*\[\w+\]\s*=/, 'Marcas como recién usado', 'En get/put mueve la clave al final con move_to_end.', 2],
      [/popitem\s*\(\s*last\s*=\s*False\s*\)|next\s*\(\s*iter/, 'Expulsas el menos usado', 'Expulsa el primero con popitem(last=False).', 2],
      [/capacidad|capacity/, 'Respetas la capacidad', 'Compara len(...) con la capacidad.'],
      [/return\s+-1/, 'get devuelve -1 si falta', 'Si no existe la clave, devuelve -1.'],
      [/def\s+get\s*\(/, 'Método get', 'Falta get(self, clave).'],
      [/def\s+put\s*\(/, 'Método put', 'Falta put(self, clave, valor).'],
    ],
    hints: ['OrderedDict recuerda el orden de inserción y permite mover al final en O(1).', 'Leer también cuenta como "usar".'],
    learn: ['Políticas de caché (LRU, LFU, TTL)', 'Hash map + lista doblemente enlazada', 'functools.lru_cache', 'Cachés distribuidas (Redis)'],
    search: ['"LRU cache leetcode 146"', 'docs.python.org: OrderedDict', '"redis eviction policies"'],
  },
];

// Ruta de SQL: va justo antes de Agentes de IA.
const SQL = require('./challenges_sql');
TRACKS.splice(TRACKS.findIndex((t) => t.id === 'agentes'), 0, SQL.track);
C.splice(C.findIndex((c) => c.track === 'agentes'), 0, ...SQL.challenges);

// Backend y APIs: justo después de SQL, antes de Agentes de IA.
const BACKEND = require('./challenges_backend');
TRACKS.splice(TRACKS.findIndex((t) => t.id === 'agentes'), 0, BACKEND.track);
C.splice(C.findIndex((c) => c.track === 'agentes'), 0, ...BACKEND.challenges);

// Pensamiento lógico: es la primera ruta, para quien empieza de cero.
const LOGICA = require('./challenges_logica');
TRACKS.unshift(LOGICA.track);
C.unshift(...LOGICA.challenges);

// Git y control de versiones: justo después de Pensamiento lógico.
const GITR = require('./challenges_git');
TRACKS.splice(1, 0, GITR.track);
C.splice(LOGICA.challenges.length, 0, ...GITR.challenges);

// Parte 2: Senior (se agrega al final).
const SENIOR = require('./challenges_senior');
TRACKS.push(...SENIOR.tracks);
C.push(...SENIOR.challenges);

// Parte 3: Inglés. Va aparte: no bloquea ni cuenta para los rangos de programación.
const INGLES = require('./challenges_ingles');
TRACKS.push(...INGLES.tracks);
C.push(...INGLES.challenges);

module.exports = { TRACKS, CHALLENGES: C };
