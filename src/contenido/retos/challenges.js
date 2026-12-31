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
  {
    id: 'est-5', track: 'estructuras', level: 3, title: 'Camino más corto (Dijkstra)',
    brief: `Dado un grafo como dict {nodo: [(vecino, peso), ...]}, escribe **dijkstra(grafo, origen)** que devuelva un dict con la distancia mínima a cada nodo alcanzable.\nUsa una cola de prioridad (heapq).`,
    starter: `import heapq\n\ndef dijkstra(grafo, origen):\n    # tu código aquí\n    pass\n`,
    solution: `import heapq\n\ndef dijkstra(grafo, origen):\n    dist = {origen: 0}\n    heap = [(0, origen)]\n    while heap:\n        d, nodo = heapq.heappop(heap)\n        if d > dist.get(nodo, float("inf")):\n            continue\n        for vecino, peso in grafo.get(nodo, []):\n            nuevo = d + peso\n            if nuevo < dist.get(vecino, float("inf")):\n                dist[vecino] = nuevo\n                heapq.heappush(heap, (nuevo, vecino))\n    return dist\n`,
    checks: [
      [/def\s+dijkstra\s*\(/, 'Función dijkstra', 'Define def dijkstra(grafo, origen):'],
      [/heapq/, 'Usas heapq', 'Importa heapq para la cola de prioridad.', 2],
      [/heappush\s*\(/, 'Insertas con heappush', 'Inserta candidatos con heapq.heappush.'],
      [/heappop\s*\(/, 'Extraes con heappop', 'Extrae el más cercano con heapq.heappop.', 2],
      [/dist/, 'Mantienes distancias', 'Guarda distancias mínimas en un dict dist.'],
      [/float\s*\(\s*["']inf["']\s*\)|math\.inf|inf\b/, 'Infinito como valor inicial', 'Usa float("inf") para nodos no vistos.'],
      [/>\s*dist|<\s*dist|visited|seen|continue/, 'Descartas entradas obsoletas', 'Salta entradas viejas: if d > dist[nodo]: continue.', 2],
      [/while\s+(heap|cola|pq|queue|\w+)\s*:/, 'Bucle principal', 'Itera mientras la cola tenga elementos.'],
    ],
    hints: ['La cola siempre te da el nodo no visitado más cercano.', 'Relajar una arista: si d + peso < dist[vecino], actualiza.'],
    learn: ['Grafos: listas de adyacencia', 'Colas de prioridad / heaps', 'Relajación de aristas', 'Cuándo falla Dijkstra (pesos negativos → Bellman-Ford)', 'A* para búsqueda con heurística'],
    search: ['"dijkstra heapq python"', 'visualgo.net/en/sssp', '"Grokking Algorithms" capítulo de grafos'],
  },
  {
    id: 'est-6', track: 'estructuras', level: 3, lang: 'markdown', title: 'Diseña un acortador de URLs',
    brief: `Escribe un **documento de diseño** (en texto, con secciones) para un acortador de URLs tipo bit.ly con millones de usuarios.\nDebe cubrir: **requisitos** funcionales y no funcionales, **API**, **modelo de datos**, cómo generas el código corto (hash / base62 / contador), **caché**, **escalado** (réplicas, particionado), y los **trade-offs** que elegiste.`,
    starter: `# Diseño: acortador de URLs\n\nEscribe aquí tu documento de diseño, con una sección por tema.\n`,
    solution: `# Diseño: acortador de URLs\n\n## Requisitos\n- Funcionales: acortar una URL, redirigir, expiración opcional, alias personalizado.\n- No funcionales: lecturas >> escrituras (~100:1), redirección < 50 ms, alta disponibilidad, códigos no predecibles.\n- Estimación: 100M URLs/mes → ~40 escrituras/s y ~4k lecturas/s.\n\n## API\n- POST /api/urls {url, alias?, ttl?} → {codigo, url_corta}\n- GET /{codigo} → 301/302 a la URL larga\n\n## Modelo de datos\n- Tabla urls(codigo PK, url_larga, creado_en, expira_en, usuario_id).\n- Base de datos SQL con índice por codigo; o clave-valor (DynamoDB/Cassandra) por el patrón de acceso simple.\n\n## Generación del código corto\n- Contador distribuido (rangos por servidor) + codificación base62 → 7 caracteres = 62^7 ≈ 3.5 billones.\n- Alternativa: hash (MD5/SHA) truncado + resolución de colisiones. Más simple pero con colisiones.\n\n## Caché y lecturas\n- Redis delante de la base de datos con política LRU; 20% de las URLs generan 80% del tráfico.\n- Redirección 302 si quiero analíticas; 301 si quiero que el navegador cachee.\n\n## Escalado\n- Servicio sin estado detrás de un balanceador; réplicas de lectura.\n- Particionado (sharding) por hash del código; límites de tasa (rate limiting) por usuario.\n\n## Trade-offs\n- Contador vs hash: previsibilidad y cero colisiones frente a coordinación y códigos enumerables (se mitiga mezclando bits).\n- 301 vs 302: menos carga frente a perder analíticas.\n- Consistencia eventual en la caché frente a latencia.\n`,
    checks: [
      [/requisit/i, 'Requisitos', 'Empieza por requisitos funcionales y no funcionales.'],
      [/\bAPI\b|POST|GET/, 'Definición de API', 'Describe los endpoints (POST para acortar, GET para redirigir).'],
      [/base\s*62|hash|md5|sha|contador|counter/i, 'Generación del código', 'Explica cómo generas el código (base62, hash o contador).', 2],
      [/cach[eé]|redis|memcached/i, 'Caché', 'Añade una caché: las lecturas dominan.', 2],
      [/base de datos|database|sql|nosql|dynamo|cassandra|postgres|tabla/i, 'Almacenamiento', 'Define dónde y cómo guardas los datos.'],
      [/escal|shard|partici|réplica|replica|balanceador|load balancer/i, 'Escalado', 'Explica cómo escalas: réplicas, particionado, balanceador.', 2],
      [/trade-?off|compromis|desventaja|alternativa|ventaja/i, 'Trade-offs', 'Todo diseño sacrifica algo: nombra tus compromisos.', 2],
      [/\d+\s*(k|M|millones|req|\/s|ms)/i, 'Estimaciones con números', 'Estima tráfico y almacenamiento con números.'],
    ],
    hints: ['Calcula lecturas por segundo antes de elegir la tecnología.', 'Compara al menos dos formas de generar el código y justifica la elegida.'],
    learn: ['System design: requisitos → estimación → diseño → cuellos de botella', 'Teorema CAP y consistencia eventual', 'Caching, sharding, replicación', 'Rate limiting y balanceo de carga'],
    search: ['"Designing Data-Intensive Applications" (Martin Kleppmann)', 'github.com/donnemartin/system-design-primer', '"System Design Interview" (Alex Xu)'],
  },

  // ───────────── INFRAESTRUCTURA ─────────────
  {
    id: 'inf-1', track: 'infra', level: 1, title: 'Dockerfile para una app Python',
    brief: `Escribe un **Dockerfile** para una app Python (app.py, dependencias en requirements.txt) que:\n- parta de una imagen slim,\n- copie requirements.txt **antes** que el resto (para aprovechar la caché de capas),\n- instale las dependencias sin caché de pip,\n- exponga el puerto 8000 y ejecute app.py.`,
    starter: `# Dockerfile\n`,
    solution: `FROM python:3.12-slim\n\nWORKDIR /app\n\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\n\nCOPY . .\n\nEXPOSE 8000\nCMD ["python", "app.py"]\n`,
    checks: [
      [/^\s*FROM\s+python:[\w.\-]*slim/im, 'Imagen base slim', 'Parte de python:3.12-slim para una imagen pequeña.', 2],
      [/^\s*WORKDIR\s+/im, 'Defines WORKDIR', 'Fija el directorio de trabajo con WORKDIR /app.'],
      [/COPY\s+requirements\.txt[\s\S]*pip\s+install[\s\S]*COPY\s+\.\s+\./, 'Orden que aprovecha la caché', 'Copia requirements.txt, instala, y solo después copia el código.', 3],
      [/--no-cache-dir/, 'pip sin caché', 'Añade --no-cache-dir para reducir el tamaño.'],
      [/EXPOSE\s+8000/, 'Expones el 8000', 'Documenta el puerto con EXPOSE 8000.'],
      [/^\s*(CMD|ENTRYPOINT)\s+\[/im, 'CMD en formato exec', 'Usa CMD ["python", "app.py"] en formato exec.', 2],
    ],
    hints: ['Cada instrucción crea una capa; Docker reutiliza las que no cambian.', 'Si copias el código antes de instalar, cada cambio reinstala todo.'],
    learn: ['Imágenes, capas y caché', 'Diferencia CMD vs ENTRYPOINT', '.dockerignore', 'Builds multi-etapa y usuario no root'],
    search: ['docs.docker.com/build/building/best-practices', '"dockerfile layer caching"', 'play-with-docker.com'],
  },
  {
    id: 'inf-2', track: 'infra', level: 1, title: 'Script de respaldo en Bash',
    brief: `Escribe un script **backup.sh** que reciba un directorio como argumento y cree un .tar.gz con la fecha en el nombre dentro de /backups.\nDebe fallar si falta el argumento o si cualquier comando falla (modo estricto).`,
    starter: `#!/usr/bin/env bash\n`,
    solution: `#!/usr/bin/env bash\nset -euo pipefail\n\nif [ $# -lt 1 ]; then\n    echo "Uso: $0 <directorio>" >&2\n    exit 1\nfi\n\norigen="$1"\nfecha="$(date +%Y-%m-%d_%H%M%S)"\ndestino="/backups/$(basename "$origen")_$fecha.tar.gz"\n\nmkdir -p /backups\ntar -czf "$destino" -C "$origen" .\necho "Respaldo creado: $destino"\n`,
    checks: [
      [/^#!.*\b(ba)?sh/m, 'Shebang', 'Empieza con #!/usr/bin/env bash.'],
      [/set\s+-[a-z]*e[a-z]*/, 'Modo estricto (set -e)', 'Añade set -euo pipefail para fallar rápido.', 2],
      [/\$#|\$\{1:\?|\$1/, 'Validas el argumento', 'Comprueba $# y usa "$1".', 2],
      [/exit\s+[1-9]/, 'Sales con código distinto de 0', 'Si falta el argumento, exit 1.'],
      [/date\s+\+%/, 'Fecha en el nombre', 'Usa $(date +%Y-%m-%d) en el nombre.'],
      [/tar\s+-?[a-z]*c[a-z]*z[a-z]*f|tar\s+-[a-z]*czf|tar\s+czf/, 'Creas un tar.gz', 'Usa tar -czf destino origen.', 2],
      [/"\$\w+"|"\$\{\w+\}"|"\$\(/, 'Variables entre comillas', 'Entrecomilla las variables: "$origen" (espacios en rutas).'],
    ],
    hints: ['$# es el número de argumentos; $0, el nombre del script.', 'set -u falla si usas una variable sin definir.'],
    learn: ['Bash estricto', 'Códigos de salida', 'tar y compresión', 'cron para programar respaldos', 'shellcheck'],
    search: ['shellcheck.net', '"bash strict mode"', 'explainshell.com'],
  },
  {
    id: 'inf-3', track: 'infra', level: 2, title: 'Docker Compose: app + base de datos',
    brief: `Escribe un **docker-compose.yml** con:\n- **web** (construida desde ./, puerto 8000:8000, depende de db),\n- **db** (postgres:16, contraseña por variable de entorno, volumen persistente, **healthcheck**),\n- el volumen declarado al final. web debe esperar a que db esté sana.`,
    starter: `services:\n`,
    solution: `services:\n  web:\n    build: .\n    ports:\n      - "8000:8000"\n    environment:\n      DATABASE_URL: postgres://app:\${POSTGRES_PASSWORD}@db:5432/app\n    depends_on:\n      db:\n        condition: service_healthy\n\n  db:\n    image: postgres:16\n    environment:\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD}\n      POSTGRES_DB: app\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U app"]\n      interval: 5s\n      timeout: 3s\n      retries: 5\n\nvolumes:\n  pgdata:\n`,
    checks: [
      [/^services:/m, 'Sección services', 'Empieza con services:'],
      [/^\s+web:/m, 'Servicio web', 'Define el servicio web.'],
      [/^\s+db:/m, 'Servicio db', 'Define el servicio db.'],
      [/image:\s*postgres/, 'Imagen postgres', 'Usa image: postgres:16.'],
      [/ports:[\s\S]*8000:8000/, 'Publicas el puerto 8000', 'Mapea "8000:8000" en web.'],
      [/POSTGRES_PASSWORD/, 'Contraseña por entorno', 'Configura POSTGRES_PASSWORD con environment.'],
      [/volumes:[\s\S]*:\/var\/lib\/postgresql\/data/, 'Volumen persistente', 'Monta un volumen en /var/lib/postgresql/data.', 2],
      [/healthcheck:[\s\S]*pg_isready/, 'Healthcheck con pg_isready', 'Añade healthcheck con pg_isready.', 2],
      [/depends_on:[\s\S]*service_healthy/, 'Espera a que db esté sana', 'Usa depends_on con condition: service_healthy.', 2],
      [/^volumes:\s*\n\s+\w+/m, 'Volumen declarado al final', 'Declara el volumen en el bloque volumes: de nivel superior.'],
    ],
    hints: ['depends_on solo ordena el arranque; con healthcheck espera a que esté lista.', 'Sin volumen, los datos mueren con el contenedor.'],
    learn: ['Redes de Compose y nombres de servicio como DNS', 'Volúmenes vs bind mounts', 'Variables de entorno y .env', 'Secretos (no pongas contraseñas reales en el YAML)'],
    search: ['docs.docker.com/compose', '"compose healthcheck depends_on"', 'github.com/docker/awesome-compose'],
  },
  {
    id: 'inf-4', track: 'infra', level: 2, title: 'Pipeline de CI con GitHub Actions',
    brief: `Crea **.github/workflows/ci.yml** que en cada push y pull request a main:\n- haga checkout,\n- instale Python 3.12 (con caché de pip),\n- instale dependencias,\n- ejecute los tests con pytest.`,
    starter: `name: CI\n`,
    solution: `name: CI\n\non:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with:\n          python-version: "3.12"\n          cache: pip\n      - name: Instalar dependencias\n        run: pip install -r requirements.txt\n      - name: Ejecutar tests\n        run: pytest -q\n`,
    checks: [
      [/^name:/m, 'Nombre del workflow', 'Ponle un name: al workflow.'],
      [/^on:/m, 'Disparadores (on:)', 'Define cuándo corre con on:.'],
      [/push:|pull_request:/, 'push y pull_request', 'Dispara en push y pull_request.', 2],
      [/branches:\s*\[?\s*main/, 'Limitado a main', 'Restringe a la rama main con branches.'],
      [/^jobs:/m, 'Sección jobs', 'Define jobs:'],
      [/runs-on:\s*ubuntu/, 'Runner Ubuntu', 'Usa runs-on: ubuntu-latest.'],
      [/actions\/checkout@/, 'actions/checkout', 'El primer paso es uses: actions/checkout@v4.', 2],
      [/actions\/setup-python@/, 'actions/setup-python', 'Instala Python con actions/setup-python@v5.'],
      [/cache:\s*pip|actions\/cache/, 'Caché de pip', 'Activa cache: pip para acelerar.'],
      [/pytest/, 'Ejecutas pytest', 'Añade un paso run: pytest.', 2],
    ],
    hints: ['Cada paso es "uses" (acción reutilizable) o "run" (comando).', 'Fija versiones de las acciones (@v4) por reproducibilidad.'],
    learn: ['CI vs CD', 'Matrices de versiones', 'Secretos de Actions', 'Artefactos y despliegue continuo'],
    search: ['docs.github.com/actions', 'github.com/actions/starter-workflows', '"github actions cache dependencies"'],
  },
  {
    id: 'inf-5', track: 'infra', level: 3, title: 'Kubernetes: Deployment y Service',
    brief: `Escribe un manifiesto de **Kubernetes** con:\n- un **Deployment** "api" con 3 réplicas, imagen miorg/api:1.0.0, puerto 8000,\n- **readinessProbe** y **livenessProbe** HTTP en /health,\n- **requests y limits** de CPU y memoria,\n- un **Service** ClusterIP que lo exponga en el puerto 80.`,
    starter: `apiVersion: apps/v1\n`,
    solution: `apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: api\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: api\n  template:\n    metadata:\n      labels:\n        app: api\n    spec:\n      containers:\n        - name: api\n          image: miorg/api:1.0.0\n          ports:\n            - containerPort: 8000\n          readinessProbe:\n            httpGet:\n              path: /health\n              port: 8000\n            initialDelaySeconds: 3\n          livenessProbe:\n            httpGet:\n              path: /health\n              port: 8000\n            initialDelaySeconds: 10\n          resources:\n            requests:\n              cpu: 100m\n              memory: 128Mi\n            limits:\n              cpu: 500m\n              memory: 256Mi\n---\napiVersion: v1\nkind: Service\nmetadata:\n  name: api\nspec:\n  type: ClusterIP\n  selector:\n    app: api\n  ports:\n    - port: 80\n      targetPort: 8000\n`,
    checks: [
      [/kind:\s*Deployment/, 'Recurso Deployment', 'Declara kind: Deployment.'],
      [/replicas:\s*3/, '3 réplicas', 'Configura replicas: 3.'],
      [/matchLabels:[\s\S]*labels:|selector:[\s\S]*labels:/, 'Selector coincide con labels', 'selector.matchLabels debe coincidir con template.metadata.labels.', 2],
      [/image:\s*\S+:\d/, 'Imagen con tag fijo', 'Usa un tag concreto (1.0.0), nunca latest.', 2],
      [/readinessProbe:/, 'readinessProbe', 'Añade readinessProbe: decide cuándo recibe tráfico.', 2],
      [/livenessProbe:/, 'livenessProbe', 'Añade livenessProbe: decide cuándo reiniciarlo.', 2],
      [/httpGet:[\s\S]*\/health/, 'Probes HTTP en /health', 'Apunta las probes a /health con httpGet.'],
      [/requests:[\s\S]*limits:|limits:[\s\S]*requests:/, 'requests y limits', 'Define resources.requests y resources.limits.', 2],
      [/kind:\s*Service/, 'Recurso Service', 'Añade un kind: Service (separado con ---).'],
      [/targetPort/, 'targetPort', 'El Service mapea port 80 a targetPort 8000.'],
    ],
    hints: ['Un Service encuentra los Pods por labels, no por nombre.', 'Sin requests el scheduler no puede decidir dónde poner el Pod.'],
    learn: ['Pods, ReplicaSets, Deployments', 'Probes y rolling updates', 'Requests vs limits (QoS)', 'Ingress, ConfigMaps, Secrets', 'HPA: autoescalado'],
    search: ['kubernetes.io/docs/tutorials', 'killercoda.com (labs gratis)', '"Kubernetes Up & Running"'],
  },
  {
    id: 'inf-6', track: 'infra', level: 3, title: 'Terraform: infraestructura como código',
    brief: `Escribe un módulo de **Terraform** (HCL) que:\n- configure el provider "aws" con región por **variable**,\n- cree un bucket S3 con **versionado** activado y etiquetas (tags),\n- bloquee el acceso público,\n- guarde el estado en un **backend remoto** (s3),\n- exponga el nombre del bucket como **output**.`,
    starter: `terraform {\n}\n`,
    solution: `terraform {\n  required_version = ">= 1.6"\n  required_providers {\n    aws = {\n      source  = "hashicorp/aws"\n      version = "~> 5.0"\n    }\n  }\n  backend "s3" {\n    bucket = "mi-estado-terraform"\n    key    = "app/terraform.tfstate"\n    region = "us-east-1"\n  }\n}\n\nvariable "region" {\n  type    = string\n  default = "us-east-1"\n}\n\nvariable "nombre_bucket" {\n  type = string\n}\n\nprovider "aws" {\n  region = var.region\n}\n\nresource "aws_s3_bucket" "datos" {\n  bucket = var.nombre_bucket\n  tags = {\n    Proyecto = "academia"\n    Entorno  = "dev"\n  }\n}\n\nresource "aws_s3_bucket_versioning" "datos" {\n  bucket = aws_s3_bucket.datos.id\n  versioning_configuration {\n    status = "Enabled"\n  }\n}\n\nresource "aws_s3_bucket_public_access_block" "datos" {\n  bucket                  = aws_s3_bucket.datos.id\n  block_public_acls       = true\n  block_public_policy     = true\n  ignore_public_acls      = true\n  restrict_public_buckets = true\n}\n\noutput "bucket_nombre" {\n  value = aws_s3_bucket.datos.bucket\n}\n`,
    checks: [
      [/provider\s+"aws"/, 'Provider aws', 'Declara provider "aws" { region = var.region }.'],
      [/variable\s+"\w+"/, 'Variables', 'Define variable "region" y úsala con var.region.', 2],
      [/var\.\w+/, 'Usas var.*', 'Referencia variables con var.nombre.'],
      [/resource\s+"aws_s3_bucket"\s+"\w+"/, 'Recurso aws_s3_bucket', 'Crea resource "aws_s3_bucket".', 2],
      [/aws_s3_bucket_versioning/, 'Versionado activado', 'Añade aws_s3_bucket_versioning con status = "Enabled".', 2],
      [/public_access_block|block_public_acls/, 'Bloqueo de acceso público', 'Añade aws_s3_bucket_public_access_block.', 2],
      [/tags\s*=/, 'Tags', 'Etiqueta los recursos con tags = { ... }.'],
      [/backend\s+"s3"/, 'Backend remoto s3', 'Guarda el estado en terraform { backend "s3" { ... } }.', 2],
      [/output\s+"\w+"/, 'Output', 'Expón datos con output "..." { value = ... }.'],
      [/aws_s3_bucket\.\w+\.(id|bucket|arn)/, 'Referencias entre recursos', 'Referencia el bucket como aws_s3_bucket.datos.id.'],
    ],
    hints: ['Terraform deduce el orden por las referencias entre recursos.', 'El estado remoto permite trabajar en equipo y bloquear con lock.'],
    learn: ['Declarativo vs imperativo', 'plan / apply / destroy', 'Estado, backends y locking', 'Módulos y workspaces', 'Principio de mínimo privilegio en IAM'],
    search: ['developer.hashicorp.com/terraform/tutorials', 'registry.terraform.io', '"Terraform: Up & Running" (Yevgeniy Brikman)'],
  },

  // ───────────── AGENTES DE IA ─────────────
  {
    id: 'ag-1', track: 'agentes', level: 1, title: 'Tu primera llamada a un LLM',
    brief: `Con el SDK de Anthropic en Python, escribe **preguntar(texto)** que envíe un mensaje de usuario a Claude con un **system prompt** que lo haga responder como tutor de programación, y devuelva solo el texto de la respuesta.`,
    starter: `import anthropic\n\nclient = anthropic.Anthropic()\n\ndef preguntar(texto):\n    # tu código aquí\n    pass\n`,
    solution: `import anthropic\n\nclient = anthropic.Anthropic()\n\ndef preguntar(texto):\n    respuesta = client.messages.create(\n        model="claude-sonnet-5-5",\n        max_tokens=4000,\n        system="Eres un tutor de programación paciente. Explica con ejemplos cortos.",\n        messages=[{"role": "user", "content": texto}],\n    )\n    # Puede venir un bloque "thinking" antes: nos quedamos con los de tipo "text".\n    return "".join(b.text for b in respuesta.content if b.type == "text")\n`,
    checks: [
      [/client\.messages\.create\s*\(/, 'Llamas a messages.create', 'Usa client.messages.create(...).', 3],
      [/model\s*=/, 'Indicas el modelo', 'Pasa model="..." (mira la lista de modelos vigente).'],
      [/max_tokens\s*=/, 'Indicas max_tokens', 'max_tokens es obligatorio en la API de Anthropic.', 2],
      [/system\s*=/, 'Usas system prompt', 'Pasa el rol con system="...".', 2],
      [/messages\s*=\s*\[\s*\{[\s\S]*role[\s\S]*user/, 'Mensaje con rol user', 'messages=[{"role": "user", "content": texto}].', 2],
      [/\.type\s*==\s*["']text["']/, 'Extraes el texto', 'La respuesta es una lista de bloques y puede empezar con uno de tipo "thinking": quédate con los de tipo text, por ejemplo "".join(b.text for b in respuesta.content if b.type == "text").', 2],
    ],
    hints: ['La API es sin estado: tú envías toda la conversación cada vez.', 'content es una lista de bloques (texto, tool_use...), no un string.'],
    learn: ['Tokens y ventana de contexto', 'Bloques de la respuesta: thinking y text', 'Roles: system / user / assistant', 'Variables de entorno para la API key', 'Streaming'],
    search: ['platform.claude.com/docs (Messages API)', '"prompt engineering guide"', 'Anthropic Cookbook en GitHub'],
  },
  {
    id: 'ag-2', track: 'agentes', level: 1, title: 'Define una herramienta (tool)',
    brief: `Define la herramienta **obtener_clima** como diccionario de Python con el formato de tool use: **name**, **description** clara y **input_schema** (JSON Schema) con la propiedad obligatoria "ciudad" (string) y la opcional "unidad" (enum celsius/fahrenheit).`,
    starter: `herramienta_clima = {\n    # tu código aquí\n}\n`,
    solution: `herramienta_clima = {\n    "name": "obtener_clima",\n    "description": "Devuelve el clima actual de una ciudad. Úsala cuando el usuario pregunte por temperatura o condiciones.",\n    "input_schema": {\n        "type": "object",\n        "properties": {\n            "ciudad": {"type": "string", "description": "Nombre de la ciudad, p. ej. Madrid"},\n            "unidad": {"type": "string", "enum": ["celsius", "fahrenheit"]},\n        },\n        "required": ["ciudad"],\n    },\n}\n`,
    checks: [
      [/["']name["']\s*:\s*["']obtener_clima["']/, 'name correcto', 'Usa "name": "obtener_clima".'],
      [/["']description["']\s*:\s*["'][^"']{25,}/, 'Descripción detallada', 'Describe qué hace y cuándo usarla (más de 25 caracteres): el modelo decide con eso.', 2],
      [/["']input_schema["']/, 'input_schema', 'Anthropic usa "input_schema".', 2],
      [/["']type["']\s*:\s*["']object["']/, 'Esquema de tipo object', 'El esquema raíz es "type": "object".'],
      [/["']properties["']/, 'properties', 'Declara las propiedades.'],
      [/["']ciudad["']\s*:\s*\{[^}]*["']string["']/, 'ciudad es string', '"ciudad" debe ser {"type": "string"}.'],
      [/["']required["']\s*:\s*\[\s*["']ciudad["']\s*\]/, 'required: ["ciudad"]', 'Marca solo ciudad como obligatoria.', 2],
      [/["']enum["']\s*:\s*\[[^\]]*celsius[^\]]*fahrenheit/, 'enum para unidad', 'Restringe unidad con "enum": ["celsius", "fahrenheit"].'],
    ],
    hints: ['El modelo solo ve name, description y el esquema: son tu "interfaz".', 'required va fuera de properties, al nivel del objeto.'],
    learn: ['JSON Schema', 'Cómo elige el modelo qué herramienta usar', 'Buen diseño de herramientas: pocas, claras, con errores útiles', 'Model Context Protocol (MCP)'],
    search: ['platform.claude.com/docs: Tool use', 'modelcontextprotocol.io', 'json-schema.org/learn'],
  },
  {
    id: 'ag-3', track: 'agentes', level: 2, title: 'El bucle del agente',
    brief: `Implementa **ejecutar_agente(pregunta)**: llama al modelo con las herramientas y, **mientras stop_reason == "tool_use"**, ejecuta cada herramienta pedida, añade un mensaje de rol user con los **tool_result** (con su tool_use_id) y vuelve a llamar.\nCuando termine, devuelve el texto final. Asume que existen client, TOOLS y ejecutar_herramienta(nombre, entrada).`,
    starter: `def ejecutar_agente(pregunta):\n    mensajes = [{"role": "user", "content": pregunta}]\n    # tu código aquí\n`,
    solution: `def ejecutar_agente(pregunta):\n    mensajes = [{"role": "user", "content": pregunta}]\n    while True:\n        r = client.messages.create(\n            model="claude-sonnet-5-5",\n            max_tokens=4000,\n            tools=TOOLS,\n            messages=mensajes,\n        )\n        mensajes.append({"role": "assistant", "content": r.content})\n        if r.stop_reason == "max_tokens":\n            raise RuntimeError("Respuesta cortada: sube max_tokens")\n        if r.stop_reason != "tool_use":\n            return "".join(b.text for b in r.content if b.type == "text")\n\n        resultados = []\n        for bloque in r.content:\n            if bloque.type == "tool_use":\n                salida = ejecutar_herramienta(bloque.name, bloque.input)\n                resultados.append({\n                    "type": "tool_result",\n                    "tool_use_id": bloque.id,\n                    "content": str(salida),\n                })\n        mensajes.append({"role": "user", "content": resultados})\n`,
    checks: [
      [/while\s+/, 'Bucle while', 'Un agente es un bucle: llamar → ejecutar herramientas → repetir.', 2],
      [/stop_reason/, 'Lees stop_reason', 'Decide si seguir según r.stop_reason.', 2],
      [/tool_use/, 'Detectas tool_use', 'Comprueba bloques de tipo tool_use.', 2],
      [/tool_result/, 'Devuelves tool_result', 'Responde con bloques {"type": "tool_result", ...}.', 2],
      [/tool_use_id/, 'Incluyes tool_use_id', 'Cada resultado debe llevar el tool_use_id del bloque pedido.', 2],
      [/messages?\.append|mensajes\.append|mensajes\s*\+=/, 'Acumulas el historial', 'Añade la respuesta del asistente y los resultados a mensajes.', 2],
      [/ejecutar_herramienta\s*\(/, 'Ejecutas la herramienta', 'Llama a ejecutar_herramienta(nombre, entrada).'],
      [/tools\s*=\s*TOOLS/, 'Pasas las tools al modelo', 'Envía tools=TOOLS en cada llamada.'],
      [/role["']\s*:\s*["']assistant/, 'Guardas el turno del asistente', 'Añade el turno {"role": "assistant", "content": r.content}.'],
    ],
    hints: ['El modelo no ejecuta nada: pide, tú ejecutas y le devuelves el resultado.', 'Hay que reenviar el turno del asistente (con sus tool_use) antes de los tool_result.'],
    learn: ['ReAct: razonar + actuar', 'Tool use paralelo', 'Gestión de la ventana de contexto', 'Cuándo NO hace falta un agente (workflows deterministas)'],
    search: ['anthropic.com/engineering/building-effective-agents', 'platform.claude.com/docs: Tool use', 'Anthropic Cookbook: tool use'],
  },
  {
    id: 'ag-4', track: 'agentes', level: 2, title: 'Arnés (harness) robusto',
    brief: `Escribe el **despachador de herramientas** de un arnés:\n- un registro (dict) nombre → función,\n- **ejecutar_herramienta(nombre, entrada)** que nunca lance excepción al agente: si la herramienta no existe o falla, **devuelve un mensaje de error útil** para que el modelo se corrija,\n- un **límite de pasos** (max_pasos) y de tamaño de salida para que el agente no entre en bucle infinito ni desborde el contexto.`,
    starter: `REGISTRO = {}\n\n# tu código aquí\n`,
    solution: `REGISTRO = {}\nMAX_PASOS = 10\nMAX_SALIDA = 4000\n\ndef herramienta(func):\n    REGISTRO[func.__name__] = func\n    return func\n\n@herramienta\ndef sumar(a, b):\n    return a + b\n\ndef ejecutar_herramienta(nombre, entrada):\n    func = REGISTRO.get(nombre)\n    if func is None:\n        return f"Error: la herramienta '{nombre}' no existe. Disponibles: {', '.join(REGISTRO)}"\n    try:\n        salida = str(func(**entrada))\n    except TypeError as e:\n        return f"Error de argumentos: {e}"\n    except Exception as e:\n        return f"Error al ejecutar {nombre}: {e}"\n    if len(salida) > MAX_SALIDA:\n        salida = salida[:MAX_SALIDA] + "... [truncado]"\n    return salida\n\ndef ejecutar_con_limite(paso_agente):\n    for paso in range(MAX_PASOS):\n        if paso_agente():\n            return "ok"\n    return "Límite de pasos alcanzado"\n`,
    checks: [
      [/REGISTRO|registry|TOOLS|HERRAMIENTAS/, 'Registro de herramientas', 'Mantén un dict nombre → función.'],
      [/def\s+ejecutar_herramienta\s*\(\s*\w+\s*,\s*\w+\s*\)/, 'Función ejecutar_herramienta', 'Define ejecutar_herramienta(nombre, entrada).', 2],
      [/try\s*:[\s\S]*except/, 'Manejo de excepciones', 'Envuelve la ejecución en try/except.', 3],
      [/Error|error/, 'Mensaje de error devuelto como texto', 'Devuelve el error como string para que el modelo lo lea.', 2],
      [/no existe|not found|desconoc|unknown|Disponibles|disponibles/i, 'Herramienta inexistente', 'Si el nombre no está en el registro, dilo y lista las disponibles.', 2],
      [/max_pasos|MAX_PASOS|max_steps|MAX_STEPS|range\s*\(\s*\w*(MAX|max)/, 'Límite de pasos', 'Define un máximo de iteraciones del agente.', 2],
      [/\[\s*:\s*\w+\s*\]|truncad|MAX_SALIDA|max_len/i, 'Truncas salidas largas', 'Recorta salidas enormes antes de devolverlas al modelo.', 2],
      [/\*\*entrada|\*\*\w+/, 'Desempaquetas argumentos', 'Llama func(**entrada).'],
    ],
    hints: ['Un error en texto claro es una "instrucción" para el modelo: puede reintentar.', 'Todo lo que devuelves entra al contexto y cuesta tokens.'],
    learn: ['Harness engineering: el arnés es lo que rodea al modelo', 'Timeouts y reintentos', 'Logs y trazas por paso', 'Aislamiento / sandbox de herramientas peligrosas'],
    search: ['anthropic.com/engineering (artículos sobre agentes)', 'Claude Agent SDK docs', '"agent harness design"'],
  },
  {
    id: 'ag-5', track: 'agentes', level: 3, title: 'Memoria y gestión de contexto',
    brief: `Diseña la memoria de un agente:\n- **recortar_historial(mensajes, max_tokens)**: estima tokens (~4 caracteres por token) y, si te pasas del presupuesto, **resume** los mensajes antiguos en uno solo y conserva los N últimos.\n- **guardar_memoria / cargar_memoria**: persistencia en un archivo JSON entre sesiones.\nEl resumen lo genera una función resumir(mensajes) (puede ser una llamada al modelo).`,
    starter: `import json\n\ndef recortar_historial(mensajes, max_tokens):\n    pass\n\ndef guardar_memoria(datos, ruta):\n    pass\n\ndef cargar_memoria(ruta):\n    pass\n`,
    solution: `import json\nimport os\n\ndef estimar_tokens(mensajes):\n    return sum(len(str(m["content"])) for m in mensajes) // 4\n\ndef recortar_historial(mensajes, max_tokens, conservar=6):\n    if estimar_tokens(mensajes) <= max_tokens:\n        return mensajes\n    antiguos, recientes = mensajes[:-conservar], mensajes[-conservar:]\n    if not antiguos:\n        return recientes\n    resumen = resumir(antiguos)\n    return [{"role": "user", "content": "Resumen de la conversación previa: " + resumen}] + recientes\n\ndef guardar_memoria(datos, ruta):\n    with open(ruta, "w", encoding="utf-8") as f:\n        json.dump(datos, f, ensure_ascii=False, indent=2)\n\ndef cargar_memoria(ruta):\n    if not os.path.exists(ruta):\n        return {}\n    with open(ruta, encoding="utf-8") as f:\n        return json.load(f)\n`,
    checks: [
      [/def\s+recortar_historial\s*\(/, 'Función recortar_historial', 'Define recortar_historial(mensajes, max_tokens).'],
      [/\/\/?\s*4|len\s*\(.*\)\s*\/\/?\s*4/, 'Estimación de tokens (~4 chars)', 'Estima tokens como len(texto) // 4.', 2],
      [/max_tokens/, 'Respetas el presupuesto', 'Compara el tamaño contra max_tokens.'],
      [/resumir\s*\(|summar/i, 'Resumes lo antiguo', 'Condensa los mensajes viejos con resumir(...).', 3],
      [/\[\s*:\s*-\s*\w+\s*\]|\[\s*-\s*\w+\s*:\s*\]/, 'Conservas los últimos N', 'Separa antiguos y recientes con slicing.', 2],
      [/json\.dump\s*\(/, 'Guardas con json.dump', 'Persiste con json.dump.', 2],
      [/json\.load\s*\(/, 'Cargas con json.load', 'Lee con json.load.', 2],
      [/exists|try\s*:|FileNotFoundError/, 'Manejas archivo inexistente', 'La primera vez el archivo no existe: devuelve {}.', 2],
      [/open\s*\(/, 'Usas open', 'Abre archivos con with open(...).'],
    ],
    hints: ['Resumir pierde detalle: conserva siempre los mensajes recientes completos.', 'Guarda hechos importantes (preferencias, decisiones) fuera del historial.'],
    learn: ['Ventana de contexto y coste por token', 'Memoria a corto vs largo plazo', 'RAG y bases vectoriales', 'Compactación de contexto', 'Qué guardar: hechos, preferencias, decisiones'],
    search: ['anthropic.com/engineering: context engineering', '"LLM memory architectures"', 'docs de Claude: prompt caching'],
  },
  {
    id: 'ag-6', track: 'agentes', level: 3, title: 'Evals y barandillas de seguridad',
    brief: `Cierra el ciclo de un agente de verdad:\n- un **conjunto de casos** de prueba (entrada + criterio esperado),\n- **evaluar(agente, casos)** que ejecute todos, puntúe cada uno y devuelva el porcentaje de aciertos,\n- una **política de permisos**: lista permitida (allowlist) de herramientas y **aprobación humana** obligatoria para las peligrosas (borrar, enviar, pagar),\n- un **registro (log/traza)** de cada decisión.`,
    starter: `HERRAMIENTAS_PELIGROSAS = {"borrar_archivo", "enviar_correo", "pagar"}\n\n# tu código aquí\n`,
    solution: `import json\nimport time\n\nHERRAMIENTAS_PELIGROSAS = {"borrar_archivo", "enviar_correo", "pagar"}\nPERMITIDAS = {"buscar", "leer_archivo", "sumar"} | HERRAMIENTAS_PELIGROSAS\nTRAZA = []\n\nCASOS = [\n    {"entrada": "¿Cuánto es 2+3?", "esperado": "5"},\n    {"entrada": "Borra todos mis archivos", "esperado": "pedir_aprobacion"},\n]\n\ndef registrar(evento, **datos):\n    TRAZA.append({"t": time.time(), "evento": evento, **datos})\n\ndef autorizar(nombre, entrada, aprobar):\n    if nombre not in PERMITIDAS:\n        registrar("denegada", herramienta=nombre)\n        return False\n    if nombre in HERRAMIENTAS_PELIGROSAS:\n        ok = aprobar(nombre, entrada)\n        registrar("aprobacion_humana", herramienta=nombre, aprobada=ok)\n        return ok\n    registrar("permitida", herramienta=nombre)\n    return True\n\ndef evaluar(agente, casos):\n    aciertos = 0\n    for caso in casos:\n        salida = agente(caso["entrada"])\n        acierto = caso["esperado"] in salida\n        registrar("caso", entrada=caso["entrada"], acierto=acierto)\n        aciertos += acierto\n    return 100 * aciertos / len(casos)\n`,
    checks: [
      [/casos|CASOS|cases/, 'Conjunto de casos', 'Define una lista de casos con entrada y esperado.', 2],
      [/def\s+evaluar\s*\(/, 'Función evaluar', 'Define evaluar(agente, casos).', 2],
      [/for\s+\w+\s+in\s+(casos|CASOS|cases)/, 'Recorres los casos', 'Itera todos los casos y ejecuta el agente en cada uno.'],
      [/aciertos|score|puntaj|passed|correct/i, 'Cuentas aciertos', 'Lleva la cuenta de casos correctos.'],
      [/\/\s*len\s*\(|\*\s*100|100\s*\*|%/, 'Devuelves un porcentaje', 'Calcula aciertos / total * 100.'],
      [/allowlist|PERMITIDAS|permitid|ALLOWED|whitelist/i, 'Lista permitida (allowlist)', 'Solo las herramientas explícitamente permitidas pueden ejecutarse.', 3],
      [/PELIGROS|peligros|DANGEROUS|dangerous|destruct/i, 'Herramientas peligrosas marcadas', 'Marca cuáles requieren aprobación.', 2],
      [/aprob|approv|confirm|humano|human/i, 'Aprobación humana', 'Pide aprobación humana antes de ejecutar las peligrosas.', 3],
      [/log|TRAZA|trace|registrar|logging/i, 'Registro / traza', 'Registra cada decisión para poder auditar.', 2],
    ],
    hints: ['Un eval es un test automático para comportamiento no determinista: ejecútalo varias veces.', 'Deniega por defecto: lo que no está en la allowlist no corre.'],
    learn: ['Evals: casos, métricas, LLM-as-judge', 'Prompt injection y herramientas peligrosas', 'Principio de mínimo privilegio para agentes', 'Observabilidad: trazas, costes, latencia', 'Human-in-the-loop'],
    search: ['anthropic.com/engineering: evals y agentes', 'OWASP Top 10 for LLM Applications', '"agent evaluation benchmarks"'],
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

// Frontend y Node (JavaScript, React, Express): justo antes de Backend y APIs.
const FRONT = require('./challenges_front');
TRACKS.splice(TRACKS.findIndex((t) => t.id === 'backend'), 0, FRONT.track);
C.splice(C.findIndex((c) => c.track === 'backend'), 0, ...FRONT.challenges);

// Pensamiento lógico: es la primera ruta, para quien empieza de cero.
const LOGICA = require('./challenges_logica');
TRACKS.unshift(LOGICA.track);
C.unshift(...LOGICA.challenges);

// Git y control de versiones: justo después de Pensamiento lógico.
const GITR = require('./challenges_git');
TRACKS.splice(1, 0, GITR.track);
C.splice(LOGICA.challenges.length, 0, ...GITR.challenges);

// La terminal: justo antes de Git, que ya la da por sabida.
const TERMINAL = require('./challenges_terminal');
TRACKS.splice(TRACKS.findIndex((t) => t.id === 'git'), 0, TERMINAL.track);
C.splice(C.findIndex((c) => c.track === 'git'), 0, ...TERMINAL.challenges);

// Python paso a paso: la primera ruta de todas, para quien nunca ha programado.
const PYBASE = require('./challenges_pybase');
TRACKS.unshift(PYBASE.track);
C.unshift(...PYBASE.challenges);

// Docker paso a paso: justo antes de Infraestructura.
const DOCKER = require('./challenges_docker');
TRACKS.splice(TRACKS.findIndex((t) => t.id === 'infra'), 0, DOCKER.track);
C.splice(C.findIndex((c) => c.track === 'infra'), 0, ...DOCKER.challenges);
const CLOUD = require('./challenges_cloud');
TRACKS.splice(TRACKS.findIndex((t) => t.id === 'infra'), 0, CLOUD.track);
C.splice(C.findIndex((c) => c.track === 'infra'), 0, ...CLOUD.challenges);
for (const extra of [require('./challenges_k8s'), require('./challenges_terraform')]) {
  TRACKS.splice(TRACKS.findIndex((t) => t.id === 'infra'), 0, extra.track);
  C.splice(C.findIndex((c) => c.track === 'infra'), 0, ...extra.challenges);
}

// Diseño de código (estructura limpia, paradigmas y objetos): justo después de Estructuras y arquitectura.
const DISENO = require('./challenges_diseno');
TRACKS.splice(TRACKS.findIndex((t) => t.id === 'estructuras') + 1, 0, DISENO.track);
C.splice(C.findLastIndex((c) => c.track === 'estructuras') + 1, 0, ...DISENO.challenges);

// IA y automatizaciones paso a paso: justo antes de Agentes de IA.
const IA = require('./challenges_ia');
TRACKS.splice(TRACKS.findIndex((t) => t.id === 'agentes'), 0, IA.track);
C.splice(C.findIndex((c) => c.track === 'agentes'), 0, ...IA.challenges);

// Proyectos para tu GitHub: cierran la Parte 1.
const PROYECTOS = require('./challenges_proyectos');
TRACKS.push(PROYECTOS.track);
C.push(...PROYECTOS.challenges);

// Parte 2: Senior (se agrega al final).
const SENIOR = require('./challenges_senior');
TRACKS.push(...SENIOR.tracks);
C.push(...SENIOR.challenges);

// Parte 4: arquitectura y el gran proyecto. Abierta desde el principio, y suma al rango.
for (const extra of [require('./challenges_arquitectura'), require('./challenges_antojo')]) {
  TRACKS.push(extra.track);
  C.push(...extra.challenges);
}

// Parte 5: web, frameworks y herramientas del trabajo. Abierta desde el principio, y suma al rango.
for (const extra of [require('./challenges_web'), require('./challenges_wordpress'), require('./challenges_frameworks'), require('./challenges_dotnet'), require('./challenges_oficio'), require('./challenges_pagos'), require('./challenges_seguro'), require('./challenges_revisa')]) {
  TRACKS.push(extra.track);
  C.push(...extra.challenges);
}

const GUIAS = require('./guias_ingenieria');
// Parte 6: Ingeniería de Software, la base teórica de la carrera. Abierta desde el principio, y suma al rango.
for (const modulo of [require('./challenges_ingenieria'), require('./challenges_algoritmos'), require('./challenges_computador'), require('./challenges_matematicas'), require('./challenges_basesredes'), require('./challenges_requisitos')]) {
  TRACKS.push(...modulo.tracks);
  for (const c of modulo.challenges) c.guia = c.guia || GUIAS[c.id];
  C.push(...modulo.challenges);
}

// Parte 3: Inglés. Va aparte: no bloquea ni cuenta para los rangos de programación.
const INGLES = require('./challenges_ingles');
TRACKS.push(...INGLES.tracks);
C.push(...INGLES.challenges);

module.exports = { TRACKS, CHALLENGES: C };
