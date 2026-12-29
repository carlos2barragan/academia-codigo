// C# y .NET: el lenguaje, los objetos y LINQ, APIs con ASP.NET Core, Entity Framework Core y pruebas con xUnit.
// Se compilan y ejecutan con el SDK de .NET (runner_csharp.js), salvo net-11, que necesita Entity Framework Core y va por rúbrica.
// Cada reto trae su "Aprende cómo" (c.aprende): la idea y un ejemplo parecido resuelto.

const track = {
  id: 'net', part: 5, name: 'C# y .NET', lang: 'csharp', color: '#A78BFA',
  blurb: 'El lenguaje C# desde cero, y con él APIs, bases de datos y pruebas en .NET.',
  levels: { 1: 'C# esencial', 2: 'Objetos y datos', 3: 'APIs con ASP.NET Core', 4: 'Datos y pruebas' },
};

const challenges = [
  // ───── C# esencial ─────
  {
    id: 'net-1', track: 'net', level: 1, title: 'Variables, tipos y métodos',
    brief: `Escribe un método **Presentar** que reciba **string nombre** e **int edad**, y devuelva el texto **"Ana tiene 30 años"** con los datos recibidos.

Después, debajo del método:

- Llama a Presentar con "Ana" y 30, y guarda el resultado en una variable llamada **mensaje**.
- Enséñala con **Console.WriteLine**.

Construye el texto con **interpolación**: un $ delante de las comillas y los valores entre llaves.`,
    starter: `// 1. Escribe aquí el método Presentar

// 2. Llama al método, guarda el resultado en mensaje y muéstralo
`,
    solution: `string Presentar(string nombre, int edad)
{
    return $"{nombre} tiene {edad} años";
}

string mensaje = Presentar("Ana", 30);
Console.WriteLine(mensaje);
`,
    checks: [
      [/\b[Ss]tring\s+Presentar\s*\(/, 'El método Presentar devuelve string', 'Delante del nombre va el tipo de lo que devuelve: string Presentar(...)', 2],
      [/Presentar\s*\(\s*[Ss]tring\s+nombre\s*,\s*int\s+edad\s*\)/, 'Recibe string nombre e int edad', 'Cada parámetro lleva su tipo delante, y se separan con una coma.', 2],
      [/\$"\{\s*nombre\s*\} tiene \{\s*edad\s*\} años"/, 'Armas el texto con interpolación', 'Con $ delante de las comillas, {nombre} se cambia por su valor. Respeta los espacios del texto.', 2],
      [/\breturn\b|\)\s*=>/, 'Devuelves el texto', 'Dentro de las llaves del método pon return delante del texto.'],
      [/\b([Ss]tring|var)\s+mensaje\s*=\s*Presentar\s*\(\s*(nombre\s*:\s*)?"Ana"\s*,\s*(edad\s*:\s*)?30\s*\)\s*;/, 'Guardas el resultado en mensaje', 'Se guarda igual que cualquier variable: tipo, nombre, = y la llamada.', 2],
      [/Console\.WriteLine\s*\(\s*mensaje\s*\)\s*;/, 'Muestras mensaje en la consola', 'Console.WriteLine(lo que quieras ver); con mayúsculas en C, W y L.'],
    ],
    hints: [
      'Un método se lee así: tipo que devuelve, nombre, y entre paréntesis lo que recibe con su tipo.',
      'El texto es $"{nombre} tiene {edad} años". No olvides el $ ni el return.',
      'string mensaje = Presentar("Ana", 30);  y en la línea siguiente  Console.WriteLine(mensaje);',
    ],
    learn: ['Tipos básicos de C#', 'Métodos', 'Interpolación de cadenas'],
    search: ['learn.microsoft.com/es-es/dotnet/csharp/tour-of-csharp/'],
    aprende: {
      idea: `C# es un lenguaje **con tipos**: cada dato dice qué es. **string** es texto, **int** es un número entero, **decimal** es dinero y **bool** es verdadero o falso.

Un **método** es un trozo de código con nombre. Delante del nombre se escribe el tipo de lo que devuelve, y entre paréntesis lo que recibe, también con su tipo. **return** entrega el resultado.

La **interpolación** mete valores dentro de un texto: $"Total: {precio}". El $ va pegado a las comillas.`,
      ejemplo: {
        titulo: 'DescribirPedido(producto, unidades)',
        codigo: `string DescribirPedido(string producto, int unidades)
{
    return $"Pedido: {unidades} de {producto}";
}

string aviso = DescribirPedido("pan", 3);
Console.WriteLine(aviso);   // Pedido: 3 de pan`,
        pasos: [
          'string DescribirPedido(...) dice que el método devuelve un texto.',
          'string producto, int unidades son los datos que recibe, cada uno con su tipo.',
          'El $ permite que {unidades} y {producto} se cambien por sus valores.',
          'La llamada devuelve el texto, que se guarda en aviso y se muestra.',
        ],
      },
    },
  },
  {
    id: 'net-2', track: 'net', level: 1, title: 'Decidir: if y switch',
    brief: `Completa **Tarifa(int edad)**, que dice qué entrada de museo paga cada persona:

- Si la edad es **menor que 0**, devuelve **"no válida"**. Hazlo con un **if**, al principio.
- Menos de 12 años: **"infantil"**
- Menos de 65 años: **"general"**
- El resto: **"senior"**

Las tres últimas se deciden con una **expresión switch**: edad switch { ... }`,
    starter: `string Tarifa(int edad)
{
    // 1. if: la edad no puede ser negativa
    // 2. expresión switch: infantil, general o senior
}

Console.WriteLine(Tarifa(8));
Console.WriteLine(Tarifa(30));
Console.WriteLine(Tarifa(70));
`,
    solution: `string Tarifa(int edad)
{
    if (edad < 0)
    {
        return "no válida";
    }

    return edad switch
    {
        < 12 => "infantil",
        < 65 => "general",
        _ => "senior",
    };
}

Console.WriteLine(Tarifa(8));
Console.WriteLine(Tarifa(30));
Console.WriteLine(Tarifa(70));
`,
    checks: [
      [/if\s*\(\s*(edad\s*<\s*0|0\s*>\s*edad|edad\s*<=\s*-1|edad\s+is\s*<\s*0)\s*\)\s*\{?\s*return\s+"no válida"\s*;/, 'Un if devuelve "no válida" si la edad es negativa', 'if (condición) { return ...; } antes del switch.', 2],
      [/\bedad\s+switch\s*\{/, 'Usas una expresión switch', 'Va primero el valor y después la palabra: edad switch { ... }', 2],
      [/(<\s*12|<=\s*11)\s*=>\s*"infantil"|>=?\s*1[12]\s*=>\s*"general"[\s\S]*_\s*=>\s*"infantil"/, 'Menos de 12 es "infantil"', 'Cada caso se escribe: condición => resultado, y termina en coma.', 2],
      [/(<\s*65|<=\s*64|>=\s*12|>\s*11|>=\s*12\s+and\s*<=?\s*6[45])\s*=>\s*"general"/, 'Menos de 65 es "general"', 'Los casos se miran de arriba a abajo: aquí ya sabes que tiene 12 o más.', 2],
      [/(\b_|>=\s*65|>\s*64)\s*=>\s*"senior"/, 'El resto es "senior"', 'El guion bajo _ significa "cualquier otro valor".', 2],
      [/return\s+\(?\s*edad\s+switch|=\s*edad\s+switch[\s\S]*return\b/, 'Devuelves el resultado del switch', 'La expresión switch da un valor: pon return delante.'],
    ],
    hints: [
      'El if va primero: si la edad es negativa, return sale del método y lo demás no se ejecuta.',
      'La forma es: return edad switch { < 10 => "a", < 20 => "b", _ => "c" }; No olvides el punto y coma final.',
      'Los tres casos: < 12 => "infantil",   < 65 => "general",   _ => "senior",',
    ],
    learn: ['if y else', 'Expresión switch', 'Patrones relacionales'],
    search: ['learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/switch-expression'],
    aprende: {
      idea: `**if** ejecuta un bloque solo si la condición es verdadera. Es ideal para cortar pronto: si el dato está mal, devuelves algo y terminas.

La **expresión switch** elige un valor entre varios. Primero va el dato, luego la palabra switch, y dentro una lista de casos con la forma condición => resultado.

Los casos se miran **de arriba a abajo** y gana el primero que se cumple. El guion bajo **_** es "todo lo demás" y va el último.`,
      ejemplo: {
        titulo: 'Clima(grados)',
        codigo: `string Clima(int grados)
{
    if (grados < -90)
    {
        return "medida imposible";
    }

    return grados switch
    {
        < 10 => "frío",
        < 25 => "templado",
        _ => "calor",
    };
}

Console.WriteLine(Clima(18));   // templado`,
        pasos: [
          '18 no es menor que -90, así que el if no hace nada.',
          'El switch prueba < 10: no se cumple.',
          'Prueba < 25: sí se cumple, y el resultado es "templado". Ya no mira más.',
          'return entrega ese valor. Como el switch es una expresión, acaba en punto y coma.',
        ],
      },
    },
  },
  {
    id: 'net-3', track: 'net', level: 1, title: 'Listas y foreach',
    brief: `Trabaja con una lista de números:

- Crea una **List<int>** llamada **valores** con 4, 7 y 10.
- Añádele el número **6** con **Add**.
- Completa **SumarPares(List<int> numeros)**: recorre la lista con **foreach** y devuelve la suma de los números **pares**.

Con esos valores, el resultado es 20 (4 + 10 + 6).

Un número es par si al dividirlo entre 2 no sobra nada: **n % 2 == 0**.`,
    starter: `// Crea aquí la lista valores y añádele el 6

Console.WriteLine(SumarPares(valores));

int SumarPares(List<int> numeros)
{
    // recorre numeros y suma solo los pares
}
`,
    solution: `List<int> valores = [4, 7, 10];
valores.Add(6);

Console.WriteLine(SumarPares(valores));

int SumarPares(List<int> numeros)
{
    int suma = 0;
    foreach (int n in numeros)
    {
        if (n % 2 == 0)
        {
            suma += n;
        }
    }
    return suma;
}
`,
    checks: [
      [/(List<int>\s+valores\s*=\s*(new\s*(List<int>)?\s*(\(\s*\))?\s*)?|var\s+valores\s*=\s*new\s+List<int>\s*(\(\s*\))?\s*)[[{]\s*4\s*,\s*7\s*,\s*10\s*,?\s*[\]}]\s*;/, 'Creas la lista valores con 4, 7 y 10', 'List<int> valores = [ ... ]; con los números separados por comas.', 2],
      [/valores\.Add\s*\(\s*6\s*\)\s*;/, 'Añades el 6 con Add', 'lista.Add(elemento); lo pone al final.', 1],
      [/foreach\s*\(\s*(int|var)\s+\w+\s+in\s+numeros\s*\)/, 'Recorres numeros con foreach', 'foreach (tipo nombre in lista) { ... }', 2],
      [/(int|var)\s+\w+\s*=\s*0\s*;/, 'Empiezas la suma en 0', 'Crea una variable int con 0 antes del foreach.', 1],
      [/%\s*2\s*(==\s*0|!=\s*0|==\s*1|is\s+0)/, 'Compruebas si es par', 'El operador % da lo que sobra al dividir. En los pares sobra 0.', 2],
      [/(\w+)\s*\+=\s*\w+\s*;|(\w+)\s*=\s*\2\s*\+\s*\w+\s*;|(\w+)\s*=\s*\w+\s*\+\s*\3\s*;/, 'Acumulas el número en la suma', 'suma += n; es lo mismo que suma = suma + n;', 2],
      [/return\s+\w+\s*;/, 'Devuelves la suma al final', 'El return va después de cerrar el foreach, no dentro.', 1],
    ],
    hints: [
      'La lista se crea con corchetes: List<int> nombre = [1, 2, 3]; Después, nombre.Add(4);',
      'Dentro del método: una variable en 0, un foreach, un if dentro del foreach, y return al final.',
      'foreach (int n in numeros) { if (n % 2 == 0) { suma += n; } }',
    ],
    learn: ['List<T>', 'foreach', 'Acumuladores'],
    search: ['learn.microsoft.com/es-es/dotnet/csharp/tour-of-csharp/tutorials/list-collection'],
    aprende: {
      idea: `Una **List<T>** es una lista que puede crecer. Entre < > se dice de qué es: List<int> guarda enteros y List<string> guarda textos.

- Se crea con corchetes: List<string> frutas = ["pera", "uva"];
- **Add** añade al final y **Count** dice cuántos hay.

**foreach** recorre la lista: en cada vuelta te da un elemento. Para sumar o contar, usa un **acumulador**: una variable que empieza en 0 y crece en cada vuelta.`,
      ejemplo: {
        titulo: 'ContarLargas(palabras)',
        codigo: `List<string> frutas = ["uva", "melocotón"];
frutas.Add("mandarina");

Console.WriteLine(ContarLargas(frutas));   // 2

int ContarLargas(List<string> palabras)
{
    int total = 0;
    foreach (string p in palabras)
    {
        if (p.Length > 5)
        {
            total++;
        }
    }
    return total;
}`,
        pasos: [
          'La lista nace con dos frutas y Add pone una tercera.',
          'total empieza en 0. Es el acumulador.',
          'En cada vuelta, p es una palabra distinta. Si tiene más de 5 letras, total sube 1.',
          'Cuando se acaban las palabras, return entrega el total.',
        ],
      },
    },
  },

  // ───── Objetos y datos ─────
  {
    id: 'net-4', track: 'net', level: 2, title: 'Una clase que se protege sola',
    brief: `Crea la clase **Cuenta**, una cuenta de banco sencilla:

- Propiedad pública **Titular** (string), que se puede leer.
- Propiedad pública **Saldo** (decimal), que se lee desde fuera pero **solo se cambia desde dentro** (private set).
- Un constructor que recibe **string titular** y lo guarda en Titular.
- Método **public void Depositar(decimal cantidad)**: si la cantidad es menor o igual que 0, lanza una **ArgumentException** con un mensaje. Si no, la suma a Saldo.

Las líneas de arriba usan tu clase: deben funcionar sin cambiarlas.`,
    starter: `var cuenta = new Cuenta("Ana");
cuenta.Depositar(50);
Console.WriteLine($"{cuenta.Titular}: {cuenta.Saldo}");

// Escribe aquí la clase Cuenta (las clases van al final del archivo)
`,
    solution: `var cuenta = new Cuenta("Ana");
cuenta.Depositar(50);
Console.WriteLine($"{cuenta.Titular}: {cuenta.Saldo}");

class Cuenta
{
    public string Titular { get; }
    public decimal Saldo { get; private set; }

    public Cuenta(string titular)
    {
        Titular = titular;
    }

    public void Depositar(decimal cantidad)
    {
        if (cantidad <= 0)
        {
            throw new ArgumentException("La cantidad debe ser mayor que 0");
        }

        Saldo += cantidad;
    }
}
`,
    checks: [
      [/\bclass\s+Cuenta\b/, 'Creas la clase Cuenta', 'class Cuenta { ... } al final del archivo.'],
      [/public\s+(required\s+)?[Ss]tring\s+Titular\s*(\{\s*get\s*;|=>)/, 'Propiedad pública Titular', 'public string Titular { get; }', 2],
      [/public\s+decimal\s+Saldo\s*\{\s*get\s*;\s*private\s+set\s*;\s*\}/, 'Saldo solo se cambia desde dentro', 'get es leer y private set es cambiar solo desde la propia clase.', 3],
      [/(public\s+Cuenta|class\s+Cuenta)\s*\(\s*[Ss]tring\s+titular\s*\)[\s\S]*(=|=>)\s*titular\s*;/, 'El constructor guarda el titular', 'El constructor se llama igual que la clase y no lleva tipo: public Cuenta(string titular) { ... }', 2],
      [/public\s+void\s+Depositar\s*\(\s*decimal\s+cantidad\s*\)/, 'Método Depositar(decimal cantidad)', 'void significa que no devuelve nada.', 2],
      [/if\s*\(\s*(cantidad\s*<=\s*0m?|0m?\s*>=\s*cantidad|cantidad\s+is\s*<=\s*0m?)\s*\)\s*\{?\s*throw\s+new\s+Argument\w*Exception\s*\(\s*[^)\s]/, 'Rechazas cantidades de 0 o menos', 'if (condición) { throw new ArgumentException("explica qué pasa"); }', 3],
      [/Saldo\s*\+=\s*cantidad\s*;|Saldo\s*=\s*(this\.)?Saldo\s*\+\s*cantidad\s*;|Saldo\s*=\s*cantidad\s*\+\s*(this\.)?Saldo\s*;/, 'Sumas la cantidad al saldo', 'Saldo += cantidad; después del if.', 2],
    ],
    hints: [
      'Una propiedad se escribe: public tipo Nombre { get; } y si se puede cambiar solo desde dentro, { get; private set; }',
      'El constructor lleva el nombre de la clase. Dentro, Titular (la propiedad) recibe titular (el parámetro).',
      'En Depositar: primero el if con throw new ArgumentException("..."), y después Saldo += cantidad;',
    ],
    learn: ['Clases y constructores', 'Propiedades', 'Lanzar excepciones'],
    search: ['learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/classes'],
    aprende: {
      idea: `Una **clase** es un molde: dice qué datos tiene una cosa y qué sabe hacer. Con **new** creas un **objeto** a partir del molde.

Los datos se guardan en **propiedades**. Con { get; } se leen; con { get; private set; } se leen desde fuera y solo la propia clase las cambia. Así nadie rompe sus reglas.

El **constructor** es el método que se ejecuta al crear el objeto. Se llama igual que la clase.

Si alguien pide algo imposible, la clase se queja con **throw**: lanza una **excepción**, un error con mensaje que detiene la operación.`,
      ejemplo: {
        titulo: 'La clase Termo',
        codigo: `var termo = new Termo("Rojo");
termo.Llenar(200);
Console.WriteLine($"{termo.Color}: {termo.Mililitros} ml");   // Rojo: 200 ml

class Termo
{
    public string Color { get; }
    public int Mililitros { get; private set; }

    public Termo(string color)
    {
        Color = color;
    }

    public void Llenar(int extra)
    {
        if (extra > 1000)
        {
            throw new ArgumentException("No cabe tanto");
        }

        Mililitros += extra;
    }
}`,
        pasos: [
          'new Termo("Rojo") llama al constructor, que guarda el color.',
          'Mililitros es un int: si no le das valor, empieza en 0.',
          'Llenar comprueba primero la regla. Si se rompe, throw detiene el método ahí mismo.',
          'Si todo va bien, Mililitros sube. Desde fuera, termo.Mililitros = 5; no compila.',
        ],
      },
    },
  },
  {
    id: 'net-5', track: 'net', level: 2, title: 'record e interface',
    brief: `Modela los libros de una biblioteca:

- Crea la interfaz **IResumible** con un método **string Resumir()**.
- Crea el record **Libro** con **string Titulo** e **int Paginas**, que **cumpla IResumible**.
- Su método público **Resumir** devuelve el texto **"Dune (600 páginas)"** con los datos del libro.
- Arriba, crea **edicionCorta** a partir de **original** con **with**: igual, pero con **Paginas = 120**.`,
    starter: `var original = new Libro("Dune", 600);
// Crea aquí edicionCorta a partir de original

Console.WriteLine(original.Resumir());
Console.WriteLine(edicionCorta.Resumir());

// Escribe aquí la interfaz IResumible y el record Libro
`,
    solution: `var original = new Libro("Dune", 600);
var edicionCorta = original with { Paginas = 120 };

Console.WriteLine(original.Resumir());
Console.WriteLine(edicionCorta.Resumir());

interface IResumible
{
    string Resumir();
}

record Libro(string Titulo, int Paginas) : IResumible
{
    public string Resumir() => $"{Titulo} ({Paginas} páginas)";
}
`,
    checks: [
      [/\binterface\s+IResumible\s*\{/, 'Creas la interfaz IResumible', 'interface IResumible { ... } Las interfaces empiezan por I mayúscula.', 2],
      [/interface\s+IResumible\s*\{\s*(public\s+)?[Ss]tring\s+Resumir\s*\(\s*\)\s*;\s*\}/, 'La interfaz pide string Resumir()', 'Solo la firma, terminada en punto y coma, sin cuerpo.', 2],
      [/\brecord\s+(class\s+)?Libro\s*\(\s*[Ss]tring\s+Titulo\s*,\s*int\s+Paginas\s*\)/, 'Record Libro con Titulo y Paginas', 'record Nombre(tipo Dato1, tipo Dato2)', 2],
      [/\brecord\s+(class\s+)?Libro\s*(\([^)]*\))?\s*:\s*IResumible\b/, 'Libro cumple IResumible', 'Después de los paréntesis, dos puntos y el nombre de la interfaz.', 2],
      [/public\s+[Ss]tring\s+Resumir\s*\(\s*\)[\s\S]*?\$"\{\s*(this\.)?Titulo\s*\} \(\{\s*(this\.)?Paginas\s*\} páginas\)"/, 'Resumir es público y arma el texto', 'public string Resumir() con un texto que empieza por $ y mete {Titulo} y {Paginas}.', 3],
      [/\bedicionCorta\s*=\s*original\s+with\s*\{\s*Paginas\s*=\s*120\s*,?\s*\}\s*;/, 'Copias original con with', 'copia = objeto with { Propiedad = valorNuevo };', 2],
    ],
    hints: [
      'Una interfaz es una lista de métodos sin cuerpo. Quien la cumple, los escribe de verdad.',
      'record Libro(string Titulo, int Paginas) : IResumible { ... } y dentro el método público Resumir.',
      'var edicionCorta = original with { Paginas = 120 };  original no cambia.',
    ],
    learn: ['Records', 'Interfaces', 'Datos inmutables y with'],
    search: ['learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/records'],
    aprende: {
      idea: `Un **record** es una clase corta para guardar datos. En una línea crea el constructor y las propiedades: record Punto(int X, int Y). Dos records con los mismos datos son iguales, y al imprimirlo se ven sus valores.

Sus propiedades no se cambian después de crearlo. Si necesitas otra versión, haces una copia con **with**.

Una **interfaz** es un contrato: dice qué métodos debe tener alguien, sin decir cómo. Se cumple poniendo dos puntos y su nombre. El código que pide la interfaz acepta cualquier cosa que cumpla el contrato.`,
      ejemplo: {
        titulo: 'Un billete que se puede imprimir',
        codigo: `var ida = new Billete("Lima", 40);
var vuelta = ida with { Destino = "Cusco" };

Console.WriteLine(ida.Imprimir());      // Viaje a Lima por 40
Console.WriteLine(vuelta.Imprimir());   // Viaje a Cusco por 40

interface IImprimible
{
    string Imprimir();
}

record Billete(string Destino, int Precio) : IImprimible
{
    public string Imprimir() => $"Viaje a {Destino} por {Precio}";
}`,
        pasos: [
          'La interfaz IImprimible promete un método Imprimir que devuelve texto.',
          'Billete(...) : IImprimible crea el record y firma el contrato.',
          'Imprimir debe ser public. La flecha => devuelve lo que va detrás.',
          'with copia ida y cambia solo el destino. El precio se conserva.',
        ],
      },
    },
  },
  {
    id: 'net-6', track: 'net', level: 2, title: 'LINQ: preguntar a una lista',
    brief: `Completa los dos métodos sin usar foreach, encadenando métodos de **LINQ**:

- **NombresCaros(productos)**: los productos con **Precio mayor que 100**, ordenados por **Nombre**, y de ellos solo el **Nombre**. Devuelve una lista (**ToList**).
- **TotalDeCategoria(productos, categoria)**: la **suma** de los precios de los productos de esa categoría.

Usa **Where**, **OrderBy**, **Select**, **ToList** y **Sum**.`,
    starter: `List<Producto> tienda =
[
    new("Teclado", "Informática", 120),
    new("Lámpara", "Hogar", 35),
    new("Monitor", "Informática", 210),
];

Console.WriteLine(string.Join(", ", NombresCaros(tienda)));        // Monitor, Teclado
Console.WriteLine(TotalDeCategoria(tienda, "Informática"));        // 330

List<string> NombresCaros(List<Producto> productos)
{
    // filtra, ordena, quédate con el nombre y conviértelo en lista
}

decimal TotalDeCategoria(List<Producto> productos, string categoria)
{
    // filtra por categoría y suma los precios
}

record Producto(string Nombre, string Categoria, decimal Precio);
`,
    solution: `List<Producto> tienda =
[
    new("Teclado", "Informática", 120),
    new("Lámpara", "Hogar", 35),
    new("Monitor", "Informática", 210),
];

Console.WriteLine(string.Join(", ", NombresCaros(tienda)));        // Monitor, Teclado
Console.WriteLine(TotalDeCategoria(tienda, "Informática"));        // 330

List<string> NombresCaros(List<Producto> productos)
{
    return productos
        .Where(p => p.Precio > 100)
        .OrderBy(p => p.Nombre)
        .Select(p => p.Nombre)
        .ToList();
}

decimal TotalDeCategoria(List<Producto> productos, string categoria)
{
    return productos
        .Where(p => p.Categoria == categoria)
        .Sum(p => p.Precio);
}

record Producto(string Nombre, string Categoria, decimal Precio);
`,
    checks: [
      [/\.Where\s*\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*(\1\.Precio\s*>\s*100m?|100m?\s*<\s*\1\.Precio)\s*\)/, 'Filtras los de más de 100', '.Where(p => condición) se queda con los que cumplen.', 3],
      [/\.OrderBy\s*\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*\1(\.Nombre)?\s*\)|\.Order\s*\(\s*\)/, 'Ordenas por Nombre', '.OrderBy(p => p.Nombre) ordena de la A a la Z.', 2],
      [/\.Select\s*\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*\1\.Nombre\s*\)/, 'Te quedas con el Nombre', '.Select(p => p.Dato) cambia cada producto por ese dato.', 2],
      [/\.ToList\s*\(\s*\)|\[\s*\.\.\s*productos/, 'Conviertes el resultado en lista', 'Termina la cadena con .ToList()', 1],
      [/=>\s*(\w+)\.Categoria\s*==\s*categoria|=>\s*categoria\s*==\s*\w+\.Categoria|\.Categoria\.Equals\s*\(\s*categoria/, 'Filtras por la categoría recibida', 'Compara con dos signos igual: p.Categoria == categoria', 2],
      [/\.Sum\s*\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*\1\.Precio\s*\)|\.Select\s*\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*\2\.Precio\s*\)\s*\.Sum\s*\(\s*\)/, 'Sumas los precios', '.Sum(p => p.Precio) suma ese dato de cada producto.', 2],
      [/(return|=>)\s*(\[\s*\.\.\s*)?productos\b|=\s*productos\b[\s\S]*return\s+\w+\s*;/, 'Devuelves el resultado', 'Pon return delante de productos.', 1],
    ],
    hints: [
      'Cada método de LINQ devuelve otra secuencia, así que se encadenan con puntos, uno debajo de otro.',
      'El orden de la primera cadena: Where, OrderBy, Select, ToList.',
      'La segunda es más corta: return productos.Where(p => p.Categoria == categoria).Sum(p => p.Precio);',
    ],
    learn: ['LINQ', 'Expresiones lambda', 'GroupBy'],
    search: ['learn.microsoft.com/es-es/dotnet/csharp/linq/'],
    aprende: {
      idea: `**LINQ** es la forma de C# de hacer preguntas a una colección, parecida a SQL. Cada método recibe una **lambda**: una función pequeña como a => a.Edad ("dado a, dame su edad").

- **Where** filtra. **OrderBy** ordena. **Select** transforma cada elemento.
- **Sum**, **Count** y **Average** dan un número.
- **ToList** ejecuta la consulta y guarda el resultado en una lista.

La lista original no cambia.`,
      ejemplo: {
        titulo: 'Alumnos aprobados',
        codigo: `List<Alumno> clase = [new("Sara", 9), new("Iker", 4), new("Bea", 7)];

List<string> aprobados = clase
    .Where(a => a.Nota >= 5)
    .OrderBy(a => a.Nombre)
    .Select(a => a.Nombre)
    .ToList();

Console.WriteLine(string.Join(", ", aprobados));   // Bea, Sara
Console.WriteLine(clase.Sum(a => a.Nota));         // 20

record Alumno(string Nombre, int Nota);`,
        pasos: [
          'Where deja a Sara y a Bea. Iker tiene un 4 y se queda fuera.',
          'OrderBy las ordena por nombre: Bea, Sara.',
          'Select cambia cada alumno por su nombre, y ToList lo guarda en una lista.',
          'Sum recorre la clase entera y suma las notas: 9 + 4 + 7.',
        ],
      },
    },
  },
  {
    id: 'net-7', track: 'net', level: 2, title: 'async, null y errores',
    brief: `Completa **LeerTituloAsync(HttpClient cliente, string url)**. Pide una noticia a una API y devuelve su título sin romperse nunca:

- Pide los datos con **await** y **cliente.GetFromJsonAsync<Noticia>(url)**. Guárdalos en una variable **noticia**, que puede ser null.
- Devuelve el Titulo. Si la noticia o su título son null, devuelve **"Sin título"**. Usa **?.** y **??**
- Si falla la petición, atrapa **HttpRequestException** con **try/catch** y devuelve **"Sin conexión"**.

Un método que usa await se marca con **async** y devuelve **Task<string>**.`,
    starter: `using System.Net.Http.Json;

using var http = new HttpClient();
Console.WriteLine(await LeerTituloAsync(http, "https://api.ejemplo.com/noticias/1"));

// Escribe aquí el método LeerTituloAsync

record Noticia(string? Titulo);
`,
    solution: `using System.Net.Http.Json;

using var http = new HttpClient();
Console.WriteLine(await LeerTituloAsync(http, "https://api.ejemplo.com/noticias/1"));

async Task<string> LeerTituloAsync(HttpClient cliente, string url)
{
    try
    {
        Noticia? noticia = await cliente.GetFromJsonAsync<Noticia>(url);
        return noticia?.Titulo ?? "Sin título";
    }
    catch (HttpRequestException)
    {
        return "Sin conexión";
    }
}

record Noticia(string? Titulo);
`,
    checks: [
      [/\basync\s+(static\s+)?Task<\s*[Ss]tring\s*>\s+LeerTituloAsync\s*\(\s*HttpClient\s+cliente\s*,\s*[Ss]tring\s+url\s*\)/, 'El método es async y devuelve Task<string>', 'async Task<string> Nombre(tipo dato, ...)', 2],
      [/\bnoticia\s*=\s*await\s+cliente\s*\.\s*GetFromJsonAsync<\s*Noticia\s*>\s*\(\s*url\s*\)/, 'Esperas la respuesta con await', 'Noticia? noticia = await cliente.GetFromJsonAsync<Noticia>(url);', 3],
      [/noticia\s*\?\.\s*Titulo\s*\?\?\s*"Sin título"/, 'Das "Sin título" si falta el dato', '?. sigue solo si no es null, y ?? da un valor de repuesto.', 3],
      [/\btry\s*\{[\s\S]*await[\s\S]*\}\s*catch\b/, 'La petición va dentro de try', 'Lo que puede fallar va entre las llaves de try.', 2],
      [/catch\s*\(\s*HttpRequestException(\s+\w+)?\s*\)\s*\{[\s\S]*?"Sin conexión"/, 'Atrapas el fallo de red', 'catch (HttpRequestException) { return ...; }', 2],
    ],
    hints: [
      'La firma es: async Task<string> LeerTituloAsync(HttpClient cliente, string url)',
      'Dentro de try van dos líneas: la que espera la respuesta y la que devuelve el título o el repuesto.',
      'noticia?.Titulo ?? "Sin título" cubre los dos casos: noticia null y título null.',
    ],
    learn: ['async y await', 'Tipos que admiten null', 'try y catch'],
    search: ['learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/', 'learn.microsoft.com/es-es/dotnet/csharp/nullable-references'],
    aprende: {
      idea: `Una petición por internet tarda. Con **await** el programa espera la respuesta sin bloquearse. El método que lo usa lleva **async** y devuelve una **Task**: la promesa de que habrá un resultado. Task<int> promete un entero.

**null** significa "no hay nada". Un ? tras el tipo avisa de que puede pasar: string? texto.

- **a?.B** lee B solo si a no es null. Si lo es, da null.
- **x ?? repuesto** usa el repuesto si x es null.

Con **try** pruebas algo que puede fallar, y con **catch** decides qué hacer si falla.`,
      ejemplo: {
        titulo: 'Leer la ciudad de un perfil guardado en un archivo',
        codigo: `using System.Text.Json;

Console.WriteLine(await LeerCiudadAsync("perfil.json"));   // No hay perfil

async Task<string> LeerCiudadAsync(string ruta)
{
    try
    {
        string texto = await File.ReadAllTextAsync(ruta);
        Perfil? perfil = JsonSerializer.Deserialize<Perfil>(texto);
        return perfil?.Ciudad ?? "Ciudad desconocida";
    }
    catch (FileNotFoundException)
    {
        return "No hay perfil";
    }
}

record Perfil(string? Ciudad);`,
        pasos: [
          'await espera a que el disco entregue el archivo.',
          'Deserialize convierte el JSON en un Perfil. Puede dar null, por eso el tipo es Perfil?',
          'perfil?.Ciudad ?? "Ciudad desconocida" cubre un perfil null y una ciudad null.',
          'Si el archivo no existe, salta al catch y devuelve otro texto.',
        ],
      },
    },
  },

  // ───── APIs con ASP.NET Core ─────
  {
    id: 'net-8', track: 'net', level: 3, title: 'Tu primera API: GET y 404',
    brief: `Completa esta API con ASP.NET Core. Añade dos rutas con **app.MapGet**:

- **/peliculas**: devuelve la lista **peliculas** entera.
- **/peliculas/{id}**: recibe **int id** y busca la película con ese **Id** usando **FirstOrDefault**. Si no existe, responde **Results.NotFound()** (código 404). Si existe, responde **Results.Ok(...)** con ella.`,
    starter: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

List<Pelicula> peliculas = [new(1, "Up"), new(2, "Coco")];

// Añade aquí las dos rutas

app.Run();

record Pelicula(int Id, string Titulo);
`,
    solution: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

List<Pelicula> peliculas = [new(1, "Up"), new(2, "Coco")];

app.MapGet("/peliculas", () => peliculas);

app.MapGet("/peliculas/{id}", (int id) =>
{
    var pelicula = peliculas.FirstOrDefault(p => p.Id == id);
    if (pelicula is null)
    {
        return Results.NotFound();
    }

    return Results.Ok(pelicula);
});

app.Run();

record Pelicula(int Id, string Titulo);
`,
    checks: [
      [/app\.MapGet\s*\(\s*"\/peliculas\/?"\s*,\s*(async\s*)?\(\s*\)\s*=>\s*(\{\s*return\s+)?(Results\.Ok\s*\(\s*)?peliculas\b/, 'GET /peliculas devuelve la lista', 'app.MapGet("/ruta", () => lo_que_devuelve);', 3],
      [/app\.MapGet\s*\(\s*"\/peliculas\/\{id(:int)?\}"/, 'Ruta con el parámetro {id}', 'La parte que cambia va entre llaves: "/peliculas/{id}"', 2],
      [/"\/peliculas\/\{id(:int)?\}"\s*,\s*(async\s*)?\(\s*(\[FromRoute\]\s*)?int\s+id\s*\)\s*=>/, 'La función recibe int id', 'El nombre del parámetro es el mismo que va entre llaves en la ruta.', 2],
      [/peliculas\s*\.\s*(FirstOrDefault|SingleOrDefault|Find)\s*\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*(\2\.Id\s*==\s*id|id\s*==\s*\2\.Id)\s*\)/, 'Buscas la película por su Id', 'FirstOrDefault(p => p.Id == id) da la primera que cumple, o null.', 3],
      [/\bResults\.NotFound\s*\(/, 'Respondes 404 si no existe', 'Results.NotFound() cuando la búsqueda da null.', 2],
      [/\bResults\.Ok\s*\(\s*(?!peliculas\s*\))\w+/, 'Respondes 200 con la película', 'Results.Ok(variable) con lo que encontraste.', 2],
    ],
    hints: [
      'La primera ruta cabe en una línea: app.MapGet("/peliculas", () => peliculas);',
      'En la segunda, la función empieza así: (int id) => { ... }); y dentro buscas, compruebas null y respondes.',
      'var pelicula = peliculas.FirstOrDefault(p => p.Id == id); y luego un if con pelicula is null.',
    ],
    learn: ['Minimal APIs', 'Parámetros de ruta', 'Códigos 200 y 404'],
    search: ['learn.microsoft.com/es-es/aspnet/core/fundamentals/minimal-apis'],
    aprende: {
      idea: `Una **API** es un programa que responde a peticiones por internet, casi siempre con datos en JSON. **ASP.NET Core** es el framework de .NET para construirlas.

En una **API mínima** unes una ruta con una función: app.MapGet("/ruta", función). GET es el verbo de "dame datos". Lo que devuelve la función se convierte en JSON solo.

Una parte de la ruta entre llaves, como {codigo}, es un **parámetro**: llega a la función con ese mismo nombre.

Cada respuesta lleva un número: **200** es "todo bien" y **404** es "no existe".`,
      ejemplo: {
        titulo: 'Países por su código',
        codigo: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

List<Pais> paises = [new("PE", "Perú"), new("MX", "México")];

app.MapGet("/paises", () => paises);

app.MapGet("/paises/{codigo}", (string codigo) =>
{
    var pais = paises.FirstOrDefault(x => x.Codigo == codigo);
    return pais is null ? Results.NotFound() : Results.Ok(pais);
});

app.Run();

record Pais(string Codigo, string Nombre);`,
        pasos: [
          'GET /paises devuelve la lista entera en JSON, con código 200.',
          'En GET /paises/PE, el texto PE llega a la función como codigo.',
          'FirstOrDefault da el país o null si no lo encuentra.',
          'condición ? a : b elige una de las dos respuestas. También puedes usar un if normal.',
        ],
      },
    },
  },
  {
    id: 'net-9', track: 'net', level: 3, title: 'Crear datos: POST, validar y 201',
    brief: `Añade la ruta que crea tareas, con **app.MapPost("/tareas", ...)**:

- La función recibe **NuevaTarea datos** (el JSON que envía el cliente).
- Si **datos.Titulo** viene vacío, responde **Results.BadRequest("Falta el título")** (código 400). Compruébalo con **string.IsNullOrWhiteSpace**.
- Si está bien, crea una **Tarea** con Id **tareas.Count + 1** y ese título, y añádela a **tareas** con Add.
- Responde **Results.Created(...)** (código 201) con la dirección **/tareas/** seguida del Id, y la tarea.`,
    starter: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

List<Tarea> tareas = [];

// Añade aquí la ruta POST

app.Run();

record NuevaTarea(string? Titulo);
record Tarea(int Id, string Titulo);
`,
    solution: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

List<Tarea> tareas = [];

app.MapPost("/tareas", (NuevaTarea datos) =>
{
    if (string.IsNullOrWhiteSpace(datos.Titulo))
    {
        return Results.BadRequest("Falta el título");
    }

    var tarea = new Tarea(tareas.Count + 1, datos.Titulo);
    tareas.Add(tarea);
    return Results.Created($"/tareas/{tarea.Id}", tarea);
});

app.Run();

record NuevaTarea(string? Titulo);
record Tarea(int Id, string Titulo);
`,
    checks: [
      [/app\.MapPost\s*\(\s*"\/tareas\/?"\s*,\s*(async\s*)?\(\s*(\[FromBody\]\s*)?NuevaTarea\s+datos\s*\)\s*=>/, 'POST /tareas recibe NuevaTarea datos', 'app.MapPost("/ruta", (Tipo nombre) => { ... });', 3],
      [/if\s*\(\s*!?\s*[Ss]tring\.IsNullOrWhiteSpace\s*\(\s*datos\.Titulo\s*\)(\s*==\s*(true|false))?\s*\)/, 'Compruebas si el título viene vacío', 'string.IsNullOrWhiteSpace(texto) es true si es null, "" o solo espacios.', 2],
      [/return\s+Results\.BadRequest\s*\(\s*"Falta el título"\s*\)/, 'Respondes 400 con el mensaje', 'return Results.BadRequest("Falta el título"); dentro del if.', 2],
      [/=\s*tareas\.Count\s*\+\s*1\s*;[\s\S]*new\s*(Tarea)?\s*\(\s*\w+\s*,\s*datos\.Titulo|new\s*(Tarea)?\s*\(\s*(Id\s*:\s*)?tareas\.Count\s*\+\s*1\s*,\s*(Titulo\s*:\s*)?datos\.Titulo\s*!?\s*\)/, 'Creas la tarea con su Id', 'new Tarea(id, titulo) con el Id tareas.Count + 1.', 2],
      [/tareas\.Add\s*\(/, 'La guardas en la lista', 'tareas.Add(tarea);', 1],
      [/return\s+Results\.Created\s*\(\s*(\$"\/tareas\/\{\s*(\w+\.)?[Ii]d\s*\}"|"\/tareas\/"\s*\+\s*(\w+\.)?[Ii]d)\s*,\s*\w+\s*\)/, 'Respondes 201 con la dirección y la tarea', 'Results.Created($"/tareas/{...}", objeto)', 3],
    ],
    hints: [
      'Primero valida y sal pronto: si el título falta, return con BadRequest. Lo demás va después del if.',
      'Guarda la tarea en una variable: var tarea = new Tarea(tareas.Count + 1, datos.Titulo);',
      'La última línea: return Results.Created($"/tareas/{tarea.Id}", tarea);',
    ],
    learn: ['POST y cuerpo JSON', 'Validar la entrada', 'Códigos 201 y 400'],
    search: ['learn.microsoft.com/es-es/aspnet/core/tutorials/min-web-api'],
    aprende: {
      idea: `**POST** es el verbo de "crea esto". El cliente envía un JSON en el cuerpo de la petición y ASP.NET Core lo convierte en tu objeto: solo tienes que pedir el record como parámetro.

**Nunca te fíes de lo que llega.** Antes de guardar, valida. Si algo está mal, responde **400 (Bad Request)** con un mensaje que ayude.

Si se creó bien, responde **201 (Created)** con la dirección de lo nuevo y el objeto. El cliente así sabe dónde encontrarlo.`,
      ejemplo: {
        titulo: 'Apuntar a un invitado',
        codigo: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

List<Invitado> invitados = [];

app.MapPost("/invitados", (NuevoInvitado peticion) =>
{
    if (peticion.Acompanantes < 0)
    {
        return Results.BadRequest("Los acompañantes no pueden ser negativos");
    }

    var nuevo = new Invitado(Guid.NewGuid(), peticion.Nombre, peticion.Acompanantes);
    invitados.Add(nuevo);
    return Results.Created($"/invitados/{nuevo.Codigo}", nuevo);
});

app.Run();

record NuevoInvitado(string Nombre, int Acompanantes);
record Invitado(Guid Codigo, string Nombre, int Acompanantes);`,
        pasos: [
          'El JSON que llega se convierte en un NuevoInvitado llamado peticion.',
          'Si el número es negativo, la función termina con un 400 y no guarda nada.',
          'Si está bien, crea el invitado con un código único (Guid) y lo guarda.',
          'Created manda el código 201, la dirección de lo creado y el objeto en JSON.',
        ],
      },
    },
  },
  {
    id: 'net-10', track: 'net', level: 3, title: 'Inyección de dependencias',
    brief: `Saca la lógica de la ruta y ponla en un servicio que ASP.NET Core entregue solo:

- Crea la clase **Saludador**, que cumpla **ISaludador**. Su método **Saludar** devuelve **"Hola, "** seguido del nombre.
- Registra el servicio con **builder.Services.AddScoped<ISaludador, Saludador>()**, **antes** de builder.Build().
- Añade **app.MapGet("/saludo/{nombre}", ...)**: la función recibe **string nombre** e **ISaludador saludador**, y devuelve lo que responda el servicio.`,
    starter: `var builder = WebApplication.CreateBuilder(args);
// 1. Registra aquí el servicio

var app = builder.Build();

// 2. Añade aquí la ruta

app.Run();

interface ISaludador
{
    string Saludar(string nombre);
}

// 3. Crea aquí la clase Saludador
`,
    solution: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddScoped<ISaludador, Saludador>();

var app = builder.Build();

app.MapGet("/saludo/{nombre}", (string nombre, ISaludador saludador) => saludador.Saludar(nombre));

app.Run();

interface ISaludador
{
    string Saludar(string nombre);
}

class Saludador : ISaludador
{
    public string Saludar(string nombre) => $"Hola, {nombre}";
}
`,
    checks: [
      [/\bclass\s+Saludador\s*(\(\s*\))?\s*:\s*ISaludador\b/, 'Saludador cumple ISaludador', 'class Saludador : ISaludador { ... }', 2],
      [/public\s+[Ss]tring\s+Saludar\s*\(\s*[Ss]tring\s+(\w+)\s*\)[\s\S]*?(\$"Hola, \{\s*\1\s*\}"|"Hola, "\s*\+\s*\1)/, 'Saludar devuelve "Hola, " y el nombre', 'public string Saludar(string nombre) con un texto interpolado.', 2],
      [/AddScoped\s*<\s*ISaludador\s*,\s*Saludador\s*>\s*\(\s*\)/, 'Registras el servicio con AddScoped', 'Entre < > van la interfaz y después la clase que la cumple.', 3],
      [/AddScoped[\s\S]*builder\.Build\s*\(\s*\)/, 'Lo registras antes de Build', 'Los servicios se apuntan en builder.Services antes de crear la app.', 1],
      [/app\.MapGet\s*\(\s*"\/saludo\/\{nombre\}"/, 'Ruta /saludo/{nombre}', 'app.MapGet("/saludo/{nombre}", ...)', 2],
      [/=>\s*\{?[\s\S]*?\bsaludador\s*\.\s*Saludar\s*\(\s*nombre\s*\)/, 'La ruta usa el servicio', 'Devuelve saludador.Saludar(nombre).', 2],
      [/\(\s*([^()]*,\s*)?(\[FromServices\]\s*)?ISaludador\s+saludador\s*(,[^()]*)?\)\s*=>/, 'La función pide ISaludador', 'Añádelo como parámetro, igual que nombre. No lo crees con new.', 3],
    ],
    hints: [
      'Son tres piezas: la clase que hace el trabajo, el registro que la apunta y la ruta que la pide.',
      'La clase: class Saludador : ISaludador, con un método public string Saludar(string nombre).',
      'La función de la ruta recibe dos cosas: (string nombre, ISaludador saludador) => ...',
    ],
    learn: ['Inyección de dependencias', 'AddScoped, AddSingleton y AddTransient', 'Programar contra interfaces'],
    search: ['learn.microsoft.com/es-es/aspnet/core/fundamentals/dependency-injection'],
    aprende: {
      idea: `Una **dependencia** es algo que tu código necesita para trabajar: un servicio, una base de datos. En vez de crearla con new, **la pides como parámetro** y ASP.NET Core te la entrega. Eso es la **inyección de dependencias**.

Primero se registra: "cuando alguien pida esta interfaz, dale esta clase". Hay tres duraciones:

- **AddScoped**: un objeto por cada petición. Es lo habitual.
- **AddSingleton**: uno solo para toda la vida de la app.
- **AddTransient**: uno nuevo cada vez que se pide.

La ventaja: en las pruebas puedes dar una versión falsa sin tocar la ruta.`,
      ejemplo: {
        titulo: 'Un servicio que lanza un dado',
        codigo: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<IDado, DadoNormal>();

var app = builder.Build();

app.MapGet("/tirada", (IDado dado) => dado.Tirar());

app.Run();

interface IDado
{
    int Tirar();
}

class DadoNormal : IDado
{
    public int Tirar() => Random.Shared.Next(1, 7);
}`,
        pasos: [
          'AddSingleton apunta: quien pida IDado recibe un DadoNormal.',
          'La ruta pide IDado como parámetro. Nadie escribe new.',
          'Al llegar una petición, ASP.NET Core busca el dado y lo entrega.',
          'Next(1, 7) da un número del 1 al 6: el final no se incluye.',
        ],
      },
    },
  },

  // ───── Datos y pruebas ─────
  {
    id: 'net-11', track: 'net', level: 4, title: 'Entity Framework Core',
    brief: `Conecta tus clases con una base de datos:

- Crea la clase **TiendaContext**, que hereda de **DbContext**. Su constructor recibe **DbContextOptions<TiendaContext> opciones** y se las pasa a DbContext.
- Dentro, una propiedad pública **Productos** de tipo **DbSet<Producto>**.
- Completa **DisponiblesAsync** en ProductoServicio: de **db.Productos**, los que tienen **Stock mayor que 0**, ordenados por **Nombre**, con **ToListAsync** y **await**.`,
    starter: `using Microsoft.EntityFrameworkCore;

public class Producto
{
    public int Id { get; set; }
    public string Nombre { get; set; } = "";
    public int Stock { get; set; }
}

// Crea aquí la clase TiendaContext

public class ProductoServicio(TiendaContext db)
{
    public async Task<List<Producto>> DisponiblesAsync()
    {
        // consulta los productos con stock, ordenados por nombre
    }
}
`,
    solution: `using Microsoft.EntityFrameworkCore;

public class Producto
{
    public int Id { get; set; }
    public string Nombre { get; set; } = "";
    public int Stock { get; set; }
}

public class TiendaContext(DbContextOptions<TiendaContext> opciones) : DbContext(opciones)
{
    public DbSet<Producto> Productos => Set<Producto>();
}

public class ProductoServicio(TiendaContext db)
{
    public async Task<List<Producto>> DisponiblesAsync()
    {
        return await db.Productos
            .Where(p => p.Stock > 0)
            .OrderBy(p => p.Nombre)
            .ToListAsync();
    }
}
`,
    checks: [
      [/\bclass\s+TiendaContext\s*(\([^)]*\))?\s*:\s*DbContext\b/, 'TiendaContext hereda de DbContext', 'class Nombre : DbContext. Los dos puntos significan "es un".', 2],
      [/DbContextOptions<\s*TiendaContext\s*>\s+opciones\s*\)\s*:\s*(DbContext|base)\s*\(\s*opciones\s*\)/, 'Recibe las opciones y las pasa a DbContext', 'class X(DbContextOptions<X> opciones) : DbContext(opciones)', 3],
      [/public\s+(virtual\s+|required\s+)?DbSet<\s*Producto\s*>\s+Productos\s*(\{\s*get\s*;|=>\s*Set<\s*Producto\s*>\s*\(\s*\)\s*;|\{\s*get\s*=>)/, 'Propiedad Productos de tipo DbSet<Producto>', 'public DbSet<Clase> Tabla => Set<Clase>();', 3],
      [/\.Where\s*\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*(\1\.Stock\s*(>\s*0|>=\s*1)|0\s*<\s*\1\.Stock)\s*\)/, 'Filtras los que tienen stock', '.Where(p => p.Stock > 0)', 2],
      [/\.OrderBy\s*\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*\1\.Nombre\s*\)/, 'Ordenas por Nombre', '.OrderBy(p => p.Nombre)', 2],
      [/await\s+db\s*\.\s*Productos[\s\S]*?\.ToListAsync\s*\(/, 'Ejecutas la consulta con await y ToListAsync', 'await delante de db.Productos y .ToListAsync() al final de la cadena.', 3],
    ],
    hints: [
      'El contexto es una clase corta: una línea de cabecera con las opciones y dentro una propiedad por tabla.',
      'public class TiendaContext(DbContextOptions<TiendaContext> opciones) : DbContext(opciones) y dentro el DbSet.',
      'La consulta es LINQ normal: return await db.Productos, luego .Where, .OrderBy y .ToListAsync().',
    ],
    learn: ['ORM y DbContext', 'Consultas asíncronas', 'Migraciones'],
    search: ['learn.microsoft.com/es-es/ef/core/'],
    aprende: {
      idea: `**Entity Framework Core** (EF Core) es un **ORM**: un traductor entre tus clases y las tablas de una base de datos. Tú escribes LINQ y él escribe el SQL.

- Una **entidad** es una clase que se guarda. Cada objeto es una fila. La propiedad Id es la clave primaria.
- El **DbContext** es la puerta a la base de datos.
- Cada **DbSet<T>** dentro del contexto es una tabla.

La consulta no viaja a la base de datos hasta que la pides de verdad, por ejemplo con **ToListAsync**. Como tarda, se espera con **await**.`,
      ejemplo: {
        titulo: 'Las mascotas de un refugio',
        codigo: `using Microsoft.EntityFrameworkCore;

public class Mascota
{
    public int Id { get; set; }
    public string Apodo { get; set; } = "";
    public int Edad { get; set; }
}

public class RefugioContext(DbContextOptions<RefugioContext> options) : DbContext(options)
{
    public DbSet<Mascota> Mascotas => Set<Mascota>();
}

public class MascotaServicio(RefugioContext db)
{
    public async Task<int> ContarCachorrosAsync()
    {
        return await db.Mascotas.CountAsync(m => m.Edad < 1);
    }
}`,
        pasos: [
          'Mascota es la entidad: Id, Apodo y Edad serán columnas.',
          'RefugioContext recibe sus opciones (qué base de datos usar) y se las pasa a DbContext.',
          'DbSet<Mascota> representa la tabla de mascotas.',
          'CountAsync manda un SELECT COUNT(*) con el filtro, y await espera el número.',
        ],
      },
    },
  },
  {
    id: 'net-12', track: 'net', level: 4, title: 'Pruebas con xUnit',
    brief: `**Descuentos.Aplicar(precio, porcentaje)** ya está hecho. Escribe sus pruebas dentro de **DescuentosTests**:

- Una prueba con **[Fact]**: aplicar un 0 % a 80 da 80. Compruébalo con **Assert.Equal**.
- Una prueba con **[Theory]** y al menos dos **[InlineData]**. El método recibe **int precio, int porcentaje, int esperado**. Usa los casos (100, 10, 90) y (200, 50, 100).
- Otro **[Fact]**: un porcentaje de 150 lanza **ArgumentOutOfRangeException**. Compruébalo con **Assert.Throws**.

Los nombres de los métodos los eliges tú: que digan qué se prueba.`,
    starter: `using Xunit;

public static class Descuentos
{
    public static int Aplicar(int precio, int porcentaje)
    {
        if (porcentaje < 0 || porcentaje > 100)
        {
            throw new ArgumentOutOfRangeException(nameof(porcentaje));
        }

        return precio - precio * porcentaje / 100;
    }
}

public class DescuentosTests
{
    // Escribe aquí las tres pruebas
}
`,
    solution: `using Xunit;

public static class Descuentos
{
    public static int Aplicar(int precio, int porcentaje)
    {
        if (porcentaje < 0 || porcentaje > 100)
        {
            throw new ArgumentOutOfRangeException(nameof(porcentaje));
        }

        return precio - precio * porcentaje / 100;
    }
}

public class DescuentosTests
{
    [Fact]
    public void Aplicar_SinDescuento_DejaElPrecioIgual()
    {
        int resultado = Descuentos.Aplicar(80, 0);

        Assert.Equal(80, resultado);
    }

    [Theory]
    [InlineData(100, 10, 90)]
    [InlineData(200, 50, 100)]
    public void Aplicar_ConDescuento_RestaElPorcentaje(int precio, int porcentaje, int esperado)
    {
        int resultado = Descuentos.Aplicar(precio, porcentaje);

        Assert.Equal(esperado, resultado);
    }

    [Fact]
    public void Aplicar_PorcentajeImposible_LanzaExcepcion()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => Descuentos.Aplicar(100, 150));
    }
}
`,
    checks: [
      [/\[Fact(\([^)]*\))?\]\s*public\s+(void|async\s+Task)\s+\w+\s*\(\s*\)/, 'Una prueba con [Fact]', '[Fact] encima de un método public void sin parámetros.', 2],
      [/Descuentos\.Aplicar\s*\(\s*80\s*,\s*0\s*\)/, 'Pruebas el caso de 80 con 0 %', 'Llama a Descuentos.Aplicar(80, 0).', 1],
      [/Assert\.Equal\s*\(\s*80\s*,/, 'Compruebas que el resultado es 80', 'Assert.Equal(lo esperado, lo que salió). Lo esperado va primero.', 2],
      [/\[Theory\]\s*(\[InlineData\s*\([^)]*\)\]\s*|,\s*InlineData\s*\([^)]*\)\s*){2,}public\s+void\s+\w+\s*\(\s*int\s+precio\s*,\s*int\s+porcentaje\s*,\s*int\s+esperado\s*\)/, 'Una [Theory] con parámetros', '[Theory], debajo los [InlineData], y el método con int precio, int porcentaje, int esperado.', 3],
      [/InlineData\s*\(\s*100\s*,\s*10\s*,\s*90\s*\)[\s\S]*InlineData\s*\(\s*200\s*,\s*50\s*,\s*100\s*\)|InlineData\s*\(\s*200\s*,\s*50\s*,\s*100\s*\)[\s\S]*InlineData\s*\(\s*100\s*,\s*10\s*,\s*90\s*\)/, 'Los dos casos de [InlineData]', 'Los valores van en el mismo orden que los parámetros.', 2],
      [/Assert\.Equal\s*\(\s*esperado\s*,/, 'La Theory compara con esperado', 'Assert.Equal(esperado, resultado);', 2],
      [/Assert\.Throws<\s*ArgumentOutOfRangeException\s*>\s*\(\s*\(\s*\)\s*=>\s*\{?\s*(return\s+)?Descuentos\.Aplicar\s*\(\s*\d+\s*,\s*150\s*\)/, 'Compruebas que 150 lanza la excepción', 'Assert.Throws<TipoDeError>(() => llamada que falla);', 3],
    ],
    hints: [
      'Cada prueba sigue el mismo orden: preparar los datos, ejecutar el método y comprobar el resultado.',
      'En la Theory, cada [InlineData(100, 10, 90)] rellena los tres parámetros y ejecuta la prueba una vez.',
      'La llamada que falla va dentro de una lambda: Assert.Throws<ArgumentOutOfRangeException>(() => ...);',
    ],
    learn: ['Pruebas unitarias', '[Fact] y [Theory]', 'Preparar, ejecutar, comprobar'],
    search: ['learn.microsoft.com/es-es/dotnet/core/testing/unit-testing-csharp-with-xunit', 'xunit.net'],
    aprende: {
      idea: `Una **prueba unitaria** es código que comprueba tu código. **xUnit** es la herramienta más usada en .NET, y se lanza con dotnet test.

- **[Fact]** marca una prueba sin parámetros: algo que siempre es verdad.
- **[Theory]** marca una prueba que se repite con varios datos. Cada **[InlineData(...)]** es una repetición.
- **Assert.Equal(esperado, real)** falla si no son iguales. Lo esperado va **primero**.
- **Assert.Throws<Error>(() => ...)** comprueba que algo falla como debe.`,
      ejemplo: {
        titulo: 'Probar una calculadora de propinas',
        codigo: `using Xunit;

public static class Propina
{
    public static int Calcular(int cuenta) =>
        cuenta < 0 ? throw new ArgumentException("Cuenta negativa") : cuenta / 10;
}

public class PropinaTests
{
    [Fact]
    public void Calcular_CuentaCero_DaCero()
    {
        Assert.Equal(0, Propina.Calcular(0));
    }

    [Theory]
    [InlineData(50, 5)]
    [InlineData(120, 12)]
    public void Calcular_CuentaNormal_DaElDiezPorCiento(int cuenta, int propina)
    {
        Assert.Equal(propina, Propina.Calcular(cuenta));
    }

    [Fact]
    public void Calcular_CuentaNegativa_Falla()
    {
        Assert.Throws<ArgumentException>(() => Propina.Calcular(-1));
    }
}`,
        pasos: [
          'El nombre de cada prueba dice qué método, en qué situación y qué se espera.',
          'La Theory se ejecuta dos veces: una con 50 y 5, y otra con 120 y 12.',
          'Assert.Throws recibe una lambda para poder ejecutar la llamada y vigilar el error.',
          'En total, dotnet test cuenta 4 pruebas: dos Fact y dos casos de la Theory.',
        ],
      },
    },
  },
];

module.exports = { track, challenges };
