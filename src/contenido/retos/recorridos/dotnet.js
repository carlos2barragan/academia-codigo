// El recorrido "Mira → Entiende → Practica guiado" de C# y .NET (net-1 a net-12).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.
// Los pasos de la traza se escriben a mano, comprobados ejecutando el código con .NET 10.

module.exports = {
  'net-1': {
    corto: 'Variables y métodos',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: cajas con tipo',
        codigo: `string ciudad = "Quito";
int habitantes = 1900;
decimal precio = 2.50m;
bool abierto = true;
var pais = "Ecuador";   // C# ve que es string`,
        subtitulos: [
          'Una variable es una caja con etiqueta. En C#, la caja además dice qué cabe dentro.',
          'string es texto, int es un entero, decimal es dinero y bool es verdadero o falso.',
          'Cada instrucción termina en punto y coma.',
          'Con var, C# deduce el tipo por ti. El tipo sigue existiendo y ya no cambia.',
        ],
      },
      {
        titulo: 'Un método: una máquina con nombre',
        codigo: `int Doble(int n)
{
    return n * 2;
}

int resultado = Doble(4);
Console.WriteLine(resultado);   // 8`,
        subtitulos: [
          'Un método recibe algo, trabaja y devuelve un resultado.',
          'El primer int es el tipo de lo que devuelve. El de dentro es el de lo que recibe.',
          'return entrega el resultado a quien llamó.',
          'Puedes guardar lo devuelto en una variable y mostrarlo con Console.WriteLine.',
        ],
      },
      {
        titulo: 'Meter valores en un texto',
        codigo: `string animal = "gato";
int patas = 4;

string frase = $"El {animal} tiene {patas} patas";
Console.WriteLine(frase);

string Etiqueta(string fruta, int kilos)
{
    return $"{kilos} kg de {fruta}";
}
Console.WriteLine(Etiqueta("uva", 3));   // 3 kg de uva`,
        subtitulos: [
          'El $ delante de las comillas activa la interpolación.',
          'Lo que va entre llaves se cambia por su valor. Lo demás sale tal cual.',
          'Un método puede recibir varios datos, separados por comas y cada uno con su tipo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `string animal = "gato";

Console.WriteLine("Tengo un {animal}");    // Tengo un {animal}
Console.WriteLine($"Tengo un {animal}");   // Tengo un gato

// int edad = "30";   no compila: "30" es texto
int edad = 30;`,
        subtitulos: [
          'El error más común: olvidar el $. Entonces las llaves salen escritas.',
          'Otro clásico: poner comillas a un número. "30" es un texto, 30 es un int.',
          'C# te avisa antes de ejecutar. Por eso se dice que el compilador es tu primer revisor.',
        ],
      },
    ],
    traza: {
      codigo: `string Parada(string lugar, int minutos)
{
    return $"{lugar} en {minutos} min";
}

string aviso = Parada("Museo", 5);
Console.WriteLine(aviso);`,
      pasos: [
        { l: 6, m: [['llamada', 'Parada("Museo", 5)']], nota: 'El programa empieza aquí: un método no hace nada hasta que alguien lo llama.' },
        { l: 1, m: [['lugar', '"Museo"'], ['minutos', '5']], nota: 'Los valores entran en orden: el primero en lugar, el segundo en minutos.' },
        { l: 3, m: [['devuelve', '"Museo en 5 min"']], nota: 'La interpolación cambia las llaves por los valores, y return entrega el texto.' },
        { l: 6, m: [['aviso', '"Museo en 5 min"']], nota: 'Lo devuelto queda guardado en aviso.' },
        { l: 7, m: [['aviso', '"Museo en 5 min"']], s: 'Museo en 5 min', nota: 'WriteLine lo muestra en la consola.' },
      ],
    },
    quiz: {
      pregunta: 'En string Buscar(int codigo), ¿qué significa la palabra string?',
      opciones: ['Lo que el método recibe', 'Lo que el método devuelve', 'El nombre del método'],
      correcta: 1,
      porque: [
        'Lo que recibe va entre paréntesis: un int llamado codigo.',
        'Eso es. El tipo que va delante del nombre es el del resultado.',
        'El nombre es Buscar. string es el tipo de lo que devuelve.',
      ],
    },
    guiado: {
      enunciado: 'Completa el método **Marcador**, que devuelve un texto como "Azul: 3 goles", y guarda el resultado.',
      codigo: `___ Marcador(string equipo, ___ goles)
{
    ___ ___"{equipo}: {goles} goles";
}

string texto = Marcador("Azul", 3);`,
      huecos: [
        { ok: ['string', 'String'], pista: 'El tipo de lo que devuelve: un texto.' },
        { ok: ['int'], pista: 'El tipo de un número entero.' },
        { ok: ['return'], pista: 'La palabra que entrega el resultado.' },
        { ok: ['$'], pista: 'El símbolo que activa las llaves dentro del texto.' },
      ],
    },
  },

  'net-2': {
    corto: 'if y switch',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un cruce de caminos',
        codigo: `int bateria = 15;

if (bateria < 20)
{
    Console.WriteLine("Conecta el cargador");
}
else
{
    Console.WriteLine("Todo bien");
}`,
        subtitulos: [
          'if hace una pregunta con respuesta sí o no.',
          'Si es verdad, entra en el primer bloque. Si no, en el de else.',
          'Se compara con <, >, <=, >=, == (igual) y != (distinto).',
        ],
      },
      {
        titulo: 'Salir pronto con return',
        codigo: `string Volumen(int nivel)
{
    if (nivel > 100)
    {
        return "imposible";
    }

    return "correcto";
}

Console.WriteLine(Volumen(140));   // imposible`,
        subtitulos: [
          'return termina el método en ese mismo momento.',
          'Por eso se comprueba primero lo que está mal y se sale.',
          'Lo que va después ya puede confiar en el dato. No hace falta else.',
        ],
      },
      {
        titulo: 'La expresión switch',
        codigo: `string Talla(int altura)
{
    return altura switch
    {
        < 160 => "S",
        < 175 => "M",
        _ => "L",
    };
}

Console.WriteLine(Talla(170));   // M`,
        subtitulos: [
          'Primero el valor, después switch, y dentro los casos.',
          'Cada caso se lee: si es menor que 160, entonces "S".',
          'Los casos se prueban de arriba a abajo y gana el primero que se cumple.',
          'El guion bajo es "todo lo demás". Va el último, y el conjunto acaba en punto y coma.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// MAL: el orden está al revés y no compila
// return altura switch
// {
//     < 175 => "M",
//     < 160 => "S",   // nunca llegaría aquí
//     _ => "L",
// };

// MAL: = guarda, == compara
// if (altura = 160) { ... }`,
        subtitulos: [
          'El error más común: ordenar mal los casos. Una altura de 150 también es menor que 175.',
          'C# detecta que el segundo caso no se alcanza nunca y te avisa con un error.',
          'Otro clásico: un solo igual en el if. Para comparar van dos.',
        ],
      },
    ],
    traza: {
      codigo: `string Agua(int grados)
{
    if (grados < -273) { return "imposible"; }

    return grados switch
    {
        <= 0 => "hielo",
        < 100 => "líquida",
        _ => "vapor",
    };
}

Console.WriteLine(Agua(25));`,
      pasos: [
        { l: 13, m: [['llamada', 'Agua(25)']], nota: 'Llama al método con 25.' },
        { l: 3, m: [['grados', '25'], ['¿< -273?', 'no']], nota: 'La medida es posible, así que no entra en el if.' },
        { l: 7, m: [['grados', '25'], ['¿<= 0?', 'no']], nota: 'Primer caso del switch: no se cumple.' },
        { l: 8, m: [['grados', '25'], ['¿< 100?', 'sí']], nota: 'Segundo caso: se cumple. No mira el tercero.' },
        { l: 5, m: [['devuelve', '"líquida"']], nota: 'El switch vale "líquida", y return lo entrega.' },
        { l: 13, m: [['resultado', '"líquida"']], s: 'líquida', nota: 'Se muestra en la consola.' },
      ],
    },
    quiz: {
      pregunta: 'Con puntos switch { < 50 => "bronce", < 80 => "plata", _ => "oro" }, ¿qué sale si puntos vale 80?',
      opciones: ['bronce', 'plata', 'oro'],
      correcta: 2,
      porque: [
        '80 no es menor que 50.',
        '80 no es menor que 80: es igual. Ese caso no se cumple.',
        'Eso es. No cumple los dos primeros, así que cae en el guion bajo.',
      ],
    },
    guiado: {
      enunciado: 'Completa **Nivel(int horas)**: menos de 10 horas es "novato", menos de 100 es "medio" y el resto "experto".',
      codigo: `string Nivel(int horas)
{
    ___ (horas < 0) { return "error"; }

    return horas ___
    {
        < 10 ___ "novato",
        < 100 => "medio",
        ___ => "experto",
    };
}`,
      huecos: [
        { ok: ['if'], pista: 'La palabra que hace una pregunta.' },
        { ok: ['switch'], pista: 'Va después del valor que quieres clasificar.' },
        { ok: ['=>'], pista: 'La flecha que une el caso con su resultado.' },
        { ok: ['_', '>= 100', '> 99'], pista: 'El símbolo de "cualquier otro valor".' },
      ],
    },
  },

  'net-3': {
    corto: 'Listas y foreach',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una lista que crece',
        codigo: `List<string> compra = ["pan", "leche"];
compra.Add("huevos");

Console.WriteLine(compra.Count);   // 3
Console.WriteLine(compra[0]);      // pan`,
        subtitulos: [
          'Una lista guarda muchos datos en orden, como la lista de la compra.',
          'Entre < y > dices qué guarda: aquí, textos.',
          'Add añade al final. Count dice cuántos hay.',
          'Los puestos se cuentan desde 0: compra[0] es el primero.',
        ],
      },
      {
        titulo: 'foreach: uno detrás de otro',
        codigo: `List<string> compra = ["pan", "leche", "huevos"];

foreach (string cosa in compra)
{
    Console.WriteLine($"Falta: {cosa}");
}`,
        subtitulos: [
          'foreach significa "para cada uno".',
          'En cada vuelta, cosa es el siguiente elemento de la lista.',
          'El bloque se repite hasta que no quedan más.',
        ],
      },
      {
        titulo: 'El acumulador y el resto',
        codigo: `List<int> pasos = [3000, 8000, 12000];

int total = 0;
foreach (int p in pasos)
{
    if (p >= 5000)
    {
        total += p;
    }
}
Console.WriteLine(total);    // 20000
Console.WriteLine(7 % 3);    // 1: lo que sobra`,
        subtitulos: [
          'Un acumulador es una hucha: empieza en 0 y crece dentro del bucle.',
          'Un if dentro del foreach decide quién entra en la hucha.',
          'total += p es una forma corta de total = total + p.',
          'El operador % da lo que sobra al dividir. 7 entre 3 son 2 y sobra 1.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `int Sumar(List<int> datos)
{
    int total = 0;
    foreach (int d in datos)
    {
        total += d;
        return total;   // MAL: sale en la primera vuelta
    }
    return total;       // BIEN: aquí, al terminar
}

Console.WriteLine(Sumar([5, 5, 5]));   // 5, y debía ser 15`,
        subtitulos: [
          'El error más común: poner el return dentro del foreach.',
          'return termina el método, así que solo se cuenta el primer elemento.',
          'Otro clásico: crear el acumulador dentro del bucle. Volvería a 0 en cada vuelta.',
        ],
      },
    ],
    traza: {
      codigo: `List<int> edades = [15, 40, 22];

int adultos = 0;
foreach (int e in edades)
{
    if (e >= 18)
    {
        adultos++;
    }
}
Console.WriteLine(adultos);`,
      pasos: [
        { l: 1, m: [['edades', '[15, 40, 22]']], nota: 'Crea la lista con tres números.' },
        { l: 3, m: [['adultos', '0']], nota: 'El contador empieza en 0, fuera del bucle.' },
        { l: 6, m: [['e', '15'], ['adultos', '0']], nota: 'Primera vuelta: 15 no llega a 18.' },
        { l: 8, m: [['e', '40'], ['adultos', '1']], nota: 'Segunda vuelta: 40 sí. adultos++ suma 1.' },
        { l: 8, m: [['e', '22'], ['adultos', '2']], nota: 'Tercera vuelta: 22 también.' },
        { l: 11, m: [['adultos', '2']], s: '2', nota: 'Se acabó la lista: muestra el resultado.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuánto vale 10 % 4?',
      opciones: ['2', '2.5', '40'],
      correcta: 0,
      porque: [
        'Eso es. 4 cabe dos veces en 10 (son 8) y sobran 2.',
        'Eso sería dividir. El operador % da solo lo que sobra.',
        'No es un porcentaje ni una multiplicación: es el resto de dividir.',
      ],
    },
    guiado: {
      enunciado: 'Completa el código que suma solo los precios mayores que 50.',
      codigo: `List<___> precios = [20, 60, 90];
precios.___(10);

int total = ___;
foreach (int p ___ precios)
{
    if (p > 50)
    {
        total ___ p;
    }
}`,
      huecos: [
        { ok: ['int'], pista: 'El tipo de los números enteros.' },
        { ok: ['Add'], pista: 'El método que pone un elemento al final. Con mayúscula.' },
        { ok: ['0'], pista: 'La hucha empieza vacía.' },
        { ok: ['in'], pista: 'Significa "en": para cada p en precios.' },
        { ok: ['+='], pista: 'Suma y guarda a la vez.' },
      ],
    },
  },

  'net-4': {
    corto: 'Clases y propiedades',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el molde y la galleta',
        codigo: `var perro = new Mascota("Toby");
var gata = new Mascota("Luna");
Console.WriteLine(gata.Nombre);   // Luna

class Mascota
{
    public string Nombre { get; }

    public Mascota(string nombre)
    {
        Nombre = nombre;
    }
}`,
        subtitulos: [
          'La clase es el molde. Cada new saca una galleta: un objeto.',
          'Nombre es una propiedad: un dato del objeto. public permite verla desde fuera.',
          'El constructor se llama como la clase y prepara el objeto al nacer.',
          'Nombre es la propiedad y nombre el dato que llega. Las mayúsculas importan.',
        ],
      },
      {
        titulo: 'Leer sí, tocar no',
        codigo: `var juego = new Partida();
juego.Ganar();
Console.WriteLine(juego.Puntos);   // 10
// juego.Puntos = 999;   no compila

class Partida
{
    public int Puntos { get; private set; }

    public void Ganar()
    {
        Puntos += 10;
    }
}`,
        subtitulos: [
          'get es leer. set es cambiar.',
          'Con private set, cualquiera lee los puntos y solo la clase los cambia.',
          'void significa que el método hace algo y no devuelve nada.',
          'Así nadie hace trampas desde fuera. Se llama encapsular.',
        ],
      },
      {
        titulo: 'Quejarse con throw',
        codigo: `class Ascensor
{
    public int Piso { get; private set; }

    public void Subir(int pisos)
    {
        if (pisos > 20)
        {
            throw new ArgumentException("El edificio tiene 20 pisos");
        }

        Piso += pisos;
    }
}`,
        subtitulos: [
          'Un objeto debe proteger sus reglas.',
          'Si le piden algo imposible, lanza una excepción: un error con mensaje.',
          'throw detiene el método. La última línea ya no se ejecuta.',
          'ArgumentException significa "el dato que me diste no vale".',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `class Planta
{
    public string Tipo { get; }
    public int Altura { get; set; }   // MAL: cualquiera la cambia

    public Planta(string tipo)
    {
        tipo = tipo;   // MAL: se guarda a sí misma
        Tipo = tipo;   // BIEN: propiedad = dato que llega
    }
}`,
        subtitulos: [
          'El error más común: dejar set público. Cualquiera pone una altura de -5.',
          'Otro clásico: escribir tipo = tipo. La propiedad con mayúscula se queda vacía.',
          'En el archivo Program.cs, las clases van al final, después de las instrucciones.',
        ],
      },
    ],
    traza: {
      codigo: `var tanque = new Tanque("Coche");
tanque.Gastar(5);
Console.WriteLine(tanque.Litros);

class Tanque
{
    public string Dueno { get; }
    public int Litros { get; private set; } = 50;

    public Tanque(string dueno) { Dueno = dueno; }

    public void Gastar(int cantidad)
    {
        if (cantidad > Litros) { throw new ArgumentException("No hay tanto"); }
        Litros -= cantidad;
    }
}`,
      pasos: [
        { l: 1, m: [['tanque', 'objeto nuevo']], nota: 'new pide un objeto y llama al constructor.' },
        { l: 10, m: [['Dueno', '"Coche"'], ['Litros', '50']], nota: 'El constructor guarda el dueño. Litros nace con 50.' },
        { l: 2, m: [['cantidad', '5']], nota: 'Llama al método Gastar del objeto.' },
        { l: 14, m: [['cantidad', '5'], ['Litros', '50']], nota: '5 no es más que 50: la regla se cumple y no hay error.' },
        { l: 15, m: [['Litros', '45']], nota: 'La clase cambia su propio dato.' },
        { l: 3, m: [['Litros', '45']], s: '45', nota: 'Desde fuera se puede leer, gracias a get.' },
      ],
    },
    quiz: {
      pregunta: 'Una propiedad es { get; private set; }. ¿Quién puede cambiarla?',
      opciones: ['Cualquiera', 'Nadie, nunca', 'Solo el código de la propia clase'],
      correcta: 2,
      porque: [
        'Cualquiera puede leerla, pero cambiarla no: el set es privado.',
        'La propia clase sí puede, por ejemplo dentro de un método.',
        'Eso es. Fuera se lee, y dentro se cambia siguiendo las reglas.',
      ],
    },
    guiado: {
      enunciado: 'Completa la clase **Bus**. No se puede subir un número negativo de personas.',
      codigo: `class Bus
{
    public int Pasajeros { get; ___ set; }

    public ___ Subir(int personas)
    {
        if (personas < 0)
        {
            ___ new ArgumentException("No puede ser negativo");
        }
        Pasajeros ___ personas;
    }
}`,
      huecos: [
        { ok: ['private'], pista: 'Lo contrario de public: solo para la propia clase.' },
        { ok: ['void'], pista: 'La palabra para "no devuelve nada".' },
        { ok: ['throw'], pista: 'Lanza el error.' },
        { ok: ['+='], pista: 'Suma y guarda.' },
      ],
    },
  },

  'net-5': {
    corto: 'record e interface',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una ficha en una línea',
        codigo: `var a = new Punto(2, 5);
var b = new Punto(2, 5);

Console.WriteLine(a);        // Punto { X = 2, Y = 5 }
Console.WriteLine(a == b);   // True

record Punto(int X, int Y);`,
        subtitulos: [
          'Un record es una ficha de datos. Una línea crea el constructor y las propiedades.',
          'Al mostrarlo, se ven sus datos sin escribir nada más.',
          'Dos fichas con los mismos datos son iguales. Con una clase normal no pasa.',
        ],
      },
      {
        titulo: 'Fotocopiar y cambiar un dato',
        codigo: `var lunes = new Cita("Dentista", 9);
var martes = lunes with { Hora = 16 };

Console.WriteLine(lunes.Hora);     // 9
Console.WriteLine(martes.Hora);    // 16
Console.WriteLine(martes.Motivo);  // Dentista

record Cita(string Motivo, int Hora);`,
        subtitulos: [
          'Los datos de este record no se cambian después de crearlo.',
          'with hace una fotocopia y corrige solo lo que va entre llaves.',
          'El original queda intacto. Eso evita muchas sorpresas.',
        ],
      },
      {
        titulo: 'La interfaz: un contrato',
        codigo: `interface IVolador
{
    int AlturaMaxima();
}

record Dron(string Marca, int Metros) : IVolador
{
    public int AlturaMaxima() => Metros;
}`,
        subtitulos: [
          'Una interfaz dice qué hay que saber hacer, sin decir cómo.',
          'Dentro solo van las firmas de los métodos, acabadas en punto y coma.',
          'Los dos puntos significan "cumple este contrato".',
          'Por costumbre, su nombre empieza por I mayúscula.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `interface ISonoro
{
    string Sonar();
}

// MAL: no compila, promete Sonar y no es public
// record Timbre(string Tono) : ISonoro
// {
//     string Sonar() => Tono;
// }

record Timbre(string Tono) : ISonoro
{
    public string Sonar() => Tono;
}`,
        subtitulos: [
          'El error más común: olvidar public en el método que cumple el contrato.',
          'También falla si el nombre o el tipo no son iguales a los de la interfaz.',
          'El compilador te dice qué método falta: lee el mensaje, casi siempre basta.',
        ],
      },
    ],
    traza: {
      codigo: `var cena = new Plato("Sopa", 8);
var oferta = cena with { Precio = 5 };
IVendible cosa = oferta;
Console.WriteLine(cosa.Cartel());

interface IVendible { string Cartel(); }

record Plato(string Nombre, int Precio) : IVendible
{
    public string Cartel() => $"{Nombre}: {Precio} euros";
}`,
      pasos: [
        { l: 1, m: [['cena', 'Sopa, 8']], nota: 'Crea la primera ficha.' },
        { l: 2, m: [['cena', 'Sopa, 8'], ['oferta', 'Sopa, 5']], nota: 'with copia la ficha y cambia el precio. cena sigue igual.' },
        { l: 3, m: [['cosa', 'Sopa, 5 (como IVendible)']], nota: 'Un Plato cumple IVendible, así que cabe en una variable de ese tipo.' },
        { l: 10, m: [['Nombre', '"Sopa"'], ['Precio', '5']], nota: 'Se ejecuta el Cartel que escribió Plato.' },
        { l: 4, m: [['resultado', '"Sopa: 5 euros"']], s: 'Sopa: 5 euros', nota: 'Quien usa la interfaz no necesita saber que es un plato.' },
      ],
    },
    quiz: {
      pregunta: 'Si b = a with { Talla = 42 }, ¿qué pasa con a?',
      opciones: ['Cambia también a talla 42', 'No cambia', 'Se borra'],
      correcta: 1,
      porque: [
        'with trabaja sobre una copia, no sobre el original.',
        'Eso es. b es otro objeto, con la talla nueva y lo demás igual.',
        'a sigue existiendo, con los datos que tenía.',
      ],
    },
    guiado: {
      enunciado: 'Completa el contrato **IMedible**, el record **Caja** que lo cumple y una copia con otra altura.',
      codigo: `var grande = new Caja(10, 30);
var baja = grande ___ { Alto = 5 };

___ IMedible
{
    int Area();
}

___ Caja(int Ancho, int Alto) ___ IMedible
{
    ___ int Area() => Ancho * Alto;
}`,
      huecos: [
        { ok: ['with'], pista: 'La palabra que copia cambiando un dato. En inglés, "con".' },
        { ok: ['interface'], pista: 'La palabra que crea un contrato.' },
        { ok: ['record'], pista: 'La ficha de datos en una línea.' },
        { ok: [':'], pista: 'El signo que significa "cumple".' },
        { ok: ['public'], pista: 'Lo que cumple un contrato debe verse desde fuera.' },
      ],
    },
  },

  'net-6': {
    corto: 'LINQ',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una cinta de fábrica',
        codigo: `List<int> notas = [4, 9, 6, 2];

var altas = notas.Where(n => n >= 5).ToList();
// 9, 6

var dobles = notas.Select(n => n * 2).ToList();
// 8, 18, 12, 4`,
        subtitulos: [
          'Los datos pasan por una cinta con máquinas. Cada método es una máquina.',
          'Where es un colador: deja pasar los que cumplen.',
          'Select es un taller: entra una cosa y sale otra.',
          'n => n >= 5 es una lambda: "dado n, dime si es 5 o más".',
        ],
      },
      {
        titulo: 'Encadenar máquinas',
        codigo: `List<Cancion> lista = [new("Luz", 200), new("Agua", 95), new("Sol", 180)];

var titulos = lista
    .Where(c => c.Segundos >= 100)
    .OrderByDescending(c => c.Segundos)
    .Select(c => c.Titulo)
    .ToList();

Console.WriteLine(string.Join(", ", titulos));   // Luz, Sol

record Cancion(string Titulo, int Segundos);`,
        subtitulos: [
          'Lo que sale de una máquina entra en la siguiente.',
          'OrderBy ordena de menor a mayor. OrderByDescending, al revés.',
          'Select va después de ordenar: si no, ya no tendrías los segundos.',
          'ToList recoge todo al final de la cinta en una lista.',
        ],
      },
      {
        titulo: 'Sacar un número y agrupar',
        codigo: `List<Gasto> gastos = [new("Luz", 40), new("Cine", 12), new("Luz", 35)];

Console.WriteLine(gastos.Sum(g => g.Euros));             // 87
Console.WriteLine(gastos.Count(g => g.Tipo == "Luz"));   // 2

foreach (var grupo in gastos.GroupBy(g => g.Tipo))
{
    Console.WriteLine($"{grupo.Key}: {grupo.Sum(g => g.Euros)}");
}
// Luz: 75
// Cine: 12

record Gasto(string Tipo, int Euros);`,
        subtitulos: [
          'Sum suma un dato de cada elemento. Count cuenta.',
          'También hay Average, Max y Min.',
          'GroupBy hace montones: los de Luz juntos, los de Cine juntos.',
          'Key es la etiqueta del montón. Es lo mismo que GROUP BY en SQL.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `List<int> n = [1, 2, 3];

n.Where(x => x > 1);                  // MAL: se pierde
var bien = n.Where(x => x > 1).ToList();

// n.Where(x => x = 2)     MAL: = guarda
// n.Where(x => x == 2)    BIEN: == compara`,
        subtitulos: [
          'El error más común: no guardar ni devolver el resultado. La lista original no cambia.',
          'Sin ToList tienes una consulta pendiente: se ejecuta cuando alguien la recorre.',
          'Si el método devuelve List y olvidas ToList, no compila.',
        ],
      },
    ],
    traza: {
      codigo: `List<Viaje> viajes = [new("Roma", 3), new("Oslo", 9), new("Cali", 7)];

var largos = viajes
    .Where(v => v.Dias > 5)
    .OrderBy(v => v.Destino)
    .Select(v => v.Destino)
    .ToList();

Console.WriteLine(string.Join(", ", largos));
Console.WriteLine(viajes.Sum(v => v.Dias));

record Viaje(string Destino, int Dias);`,
      titulo: 'Mira lo que sale de cada máquina',
      pasos: [
        { l: 1, m: [['viajes', 'Roma 3, Oslo 9, Cali 7']], nota: 'La lista de partida.' },
        { l: 4, m: [['pasan', 'Oslo 9, Cali 7']], nota: 'Where deja fuera Roma: 3 días no son más de 5.' },
        { l: 5, m: [['ordenados', 'Cali 7, Oslo 9']], nota: 'OrderBy los pone por orden alfabético de destino.' },
        { l: 6, m: [['textos', '"Cali", "Oslo"']], nota: 'Select se queda solo con el destino de cada uno.' },
        { l: 7, m: [['largos', '["Cali", "Oslo"]']], nota: 'ToList lo guarda en una lista de verdad.' },
        { l: 9, m: [['largos', '["Cali", "Oslo"]']], s: 'Cali, Oslo', nota: 'string.Join une los textos con una coma.' },
        { l: 10, m: [['suma', '3 + 9 + 7']], s: 'Cali, Oslo\n19', nota: 'Sum recorre la lista original, que sigue entera.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué da personas.Select(p => p.Email)?',
      opciones: ['Las personas que tienen email', 'El email de cada persona', 'La persona con ese email'],
      correcta: 1,
      porque: [
        'Eso sería filtrar, y filtrar es trabajo de Where.',
        'Eso es. Select cambia cada persona por el dato que pides.',
        'Para buscar una sola se usa FirstOrDefault con una condición.',
      ],
    },
    guiado: {
      enunciado: 'Completa la consulta: los coches con más de 100 caballos, ordenados por marca, y solo la marca.',
      codigo: `List<string> marcas = coches
    .___(c => c.Caballos > 100)
    .___(c => c.Marca)
    .___(c => c.Marca)
    .ToList();

int total = coches.___(c => c.Caballos);`,
      huecos: [
        { ok: ['Where'], pista: 'El colador.' },
        { ok: ['OrderBy'], pista: 'La máquina que ordena.' },
        { ok: ['Select'], pista: 'El taller que cambia cada elemento.' },
        { ok: ['Sum'], pista: 'Suma un dato de todos.' },
      ],
    },
  },

  'net-7': {
    corto: 'async, null y errores',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: pedir y no quedarse parado',
        codigo: `Console.WriteLine(await PrepararCafeAsync());

async Task<string> PrepararCafeAsync()
{
    await Task.Delay(1000);   // espera 1 segundo
    return "Café listo";
}`,
        subtitulos: [
          'En una cafetería te dan un número y esperas sin bloquear la caja. Eso es async.',
          'await significa: espera a que esté, y mientras tanto deja trabajar a otros.',
          'Si usas await, el método lleva async y devuelve Task.',
          'Task<string> es la promesa de un texto. Con await sacas el texto.',
        ],
      },
      {
        titulo: 'Cuando puede no haber nada',
        codigo: `Cliente? cliente = null;

string? tel = cliente?.Telefono;        // null, sin error
string mostrar = tel ?? "sin teléfono"; // el repuesto

Console.WriteLine(mostrar);
Console.WriteLine(cliente?.Telefono ?? "sin teléfono");

record Cliente(string? Telefono);`,
        subtitulos: [
          'null es "aquí no hay nada". El ? del tipo avisa de que puede pasar.',
          '?. es prudente: si no hay cliente, no pregunta por su teléfono.',
          '?? es el plan B: si lo de la izquierda es null, usa lo de la derecha.',
          'Juntos cubren todos los casos en una línea.',
        ],
      },
      {
        titulo: 'Pedir JSON y atrapar el fallo',
        codigo: `using System.Net.Http.Json;

async Task<int> StockAsync(HttpClient http, string ruta)
{
    try
    {
        Articulo? art = await http.GetFromJsonAsync<Articulo>(ruta);
        return art?.Unidades ?? 0;
    }
    catch (HttpRequestException)
    {
        return -1;
    }
}

record Articulo(int? Unidades);`,
        subtitulos: [
          'HttpClient hace peticiones por internet.',
          'GetFromJsonAsync<Articulo> pide la dirección y convierte el JSON en un Articulo.',
          'Lo que puede fallar va dentro de try. Si falla, salta a catch.',
          'HttpRequestException: no hay red, o el servidor respondió con un error como 404 o 500.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `async Task<int> ContarAsync()
{
    await Task.Delay(100);
    return 7;
}

var mal = ContarAsync();          // una Task, no un 7
int bien = await ContarAsync();   // 7
Console.WriteLine(bien);

// catch { }   MAL: se traga cualquier error en silencio`,
        subtitulos: [
          'El error más común: olvidar await. Te quedas con la promesa, no con el resultado.',
          'Atrapa solo el error que sabes manejar, no todos.',
          'Un catch vacío esconde fallos. En el trabajo cuesta horas encontrarlos.',
        ],
      },
    ],
    traza: {
      codigo: `Console.WriteLine(await LeerNotaAsync("no-existe.txt"));

async Task<string> LeerNotaAsync(string ruta)
{
    try
    {
        string texto = await File.ReadAllTextAsync(ruta);
        return texto;
    }
    catch (FileNotFoundException)
    {
        return "La nota no está";
    }
}`,
      pasos: [
        { l: 1, m: [['llamada', 'LeerNotaAsync("no-existe.txt")']], nota: 'Llama al método y espera su resultado con await.' },
        { l: 5, m: [['ruta', '"no-existe.txt"']], nota: 'Entra en el try: lo que sigue puede fallar.' },
        { l: 7, m: [['error', 'FileNotFoundException']], nota: 'El archivo no existe. Se lanza una excepción y texto no llega a tener valor.' },
        { l: 10, m: [['atrapado', 'FileNotFoundException']], nota: 'El catch espera justo ese error, así que lo atrapa.' },
        { l: 12, m: [['devuelve', '"La nota no está"']], nota: 'Devuelve un texto normal: el programa no se rompe.' },
        { l: 1, m: [['resultado', '"La nota no está"']], s: 'La nota no está', nota: 'Quien llamó recibe el texto y lo muestra.' },
      ],
    },
    quiz: {
      pregunta: 'Si pedido es null, ¿qué da pedido?.Total ?? 0?',
      opciones: ['Un error', 'null', '0'],
      correcta: 2,
      porque: [
        'El error saldría con pedido.Total, sin el signo ?.',
        'pedido?.Total sí da null, pero después ?? lo cambia por el repuesto.',
        'Eso es. ?. da null sin romperse, y ?? pone el 0.',
      ],
    },
    guiado: {
      enunciado: 'Completa **EstrellasAsync**, que pide un hotel a una API y devuelve sus estrellas, o un repuesto.',
      codigo: `___ Task<int> EstrellasAsync(HttpClient http, string ruta)
{
    ___
    {
        Hotel? hotel = ___ http.GetFromJsonAsync<Hotel>(ruta);
        return hotel___Estrellas ___ 0;
    }
    ___ (HttpRequestException)
    {
        return -1;
    }
}`,
      huecos: [
        { ok: ['async'], pista: 'La marca de un método que usa await.' },
        { ok: ['try'], pista: 'La palabra para "inténtalo".' },
        { ok: ['await'], pista: 'Espera la respuesta.' },
        { ok: ['?.'], pista: 'El punto prudente: solo sigue si hay hotel.' },
        { ok: ['??'], pista: 'El plan B cuando sale null.' },
        { ok: ['catch'], pista: 'La palabra que atrapa el error.' },
      ],
    },
  },

  'net-8': {
    corto: 'API: GET y 404',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un camarero con carta',
        codigo: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/hora", () => DateTime.Now);

app.Run();`,
        subtitulos: [
          'Una API es un camarero: recibe un pedido y trae una respuesta.',
          'builder prepara la aplicación. app es la aplicación ya construida.',
          'MapGet dice: si piden esta ruta, ejecuta esta función.',
          'app.Run() la pone a escuchar. Va la última: lo de debajo no se ejecuta hasta que se apague.',
        ],
      },
      {
        titulo: 'Los objetos salen en JSON',
        codigo: `var app = WebApplication.CreateBuilder(args).Build();

List<Ciudad> ciudades = [new("LIM", "Lima"), new("BOG", "Bogotá")];

app.MapGet("/ciudades", () => ciudades);
// [{"clave":"LIM","nombre":"Lima"}, ...]

app.Run();

record Ciudad(string Clave, string Nombre);`,
        subtitulos: [
          'Devuelves una lista de objetos y ASP.NET Core la convierte en JSON.',
          'JSON es el formato de texto que entienden casi todos los programas.',
          'Los nombres salen con la primera letra en minúscula, como espera JavaScript.',
        ],
      },
      {
        titulo: 'Buscar uno, o decir que no está',
        codigo: `var app = WebApplication.CreateBuilder(args).Build();
string[] colores = ["rojo", "verde", "azul"];

app.MapGet("/colores/{nombre}", (string nombre) =>
{
    var color = colores.FirstOrDefault(c => c == nombre);
    if (color is null)
    {
        return Results.NotFound();
    }
    return Results.Ok(new { color });
});

app.Run();`,
        subtitulos: [
          'Lo que va entre llaves en la ruta cambia en cada petición.',
          'Llega a la función con el mismo nombre. Si pides un int, lo convierte solo.',
          'FirstOrDefault da el primero que cumple, o null si no hay ninguno.',
          'NotFound responde 404. Ok responde 200 con los datos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// MAL: la ruta dice {codigo} y la función pide id
// app.MapGet("/envios/{codigo}", (int id) => ...);

// BIEN: el mismo nombre en los dos sitios
// app.MapGet("/envios/{codigo}", (int codigo) => ...);

// MAL: responde 200 con null cuando no existe
// app.MapGet("/envios/{codigo}", (int codigo) => Buscar(codigo));`,
        subtitulos: [
          'El error más común: un nombre distinto en la ruta y en la función. El dato no llega.',
          'Otro clásico: no comprobar null. El cliente recibe un 200 y cree que todo fue bien.',
          'Un 404 claro ahorra mucho tiempo a quien usa tu API.',
        ],
      },
    ],
    traza: {
      codigo: `var app = WebApplication.CreateBuilder(args).Build();
List<Bus> buses = [new("A1", "Centro"), new("B7", "Playa")];

app.MapGet("/buses/{linea}", (string linea) =>
{
    var bus = buses.FirstOrDefault(b => b.Linea == linea);
    return bus is null ? Results.NotFound() : Results.Ok(bus);
});

app.Run();

record Bus(string Linea, string Destino);`,
      titulo: 'Llegan dos peticiones: /buses/B7 y /buses/Z9',
      rotulo: 'Qué pasa en el servidor',
      pasos: [
        { l: 4, m: [['ruta', 'apuntada']], nota: 'Al arrancar, la ruta solo se apunta. La función espera.' },
        { l: 10, m: [['servidor', 'escuchando']], nota: 'Run deja la aplicación esperando peticiones.' },
        { l: 4, m: [['petición', 'GET /buses/B7'], ['linea', '"B7"']], nota: 'Llega la primera. B7 entra en linea.' },
        { l: 6, m: [['linea', '"B7"'], ['bus', 'B7, Playa']], nota: 'FirstOrDefault la encuentra.' },
        { l: 7, m: [['código', '200']], s: '200 {"linea":"B7","destino":"Playa"}', nota: 'bus no es null: responde Ok con el objeto en JSON.' },
        { l: 6, m: [['linea', '"Z9"'], ['bus', 'null']], nota: 'Segunda petición: no hay ninguna línea Z9.' },
        { l: 7, m: [['código', '404']], s: '404', nota: 'bus es null: responde NotFound.' },
      ],
    },
    quiz: {
      pregunta: 'Piden GET /clientes/77 y ese cliente no existe. ¿Qué debe responder la API?',
      opciones: ['200 y una lista vacía', '404', '500'],
      correcta: 1,
      porque: [
        '200 significa que lo pedido se encontró. Confundiría al cliente.',
        'Eso es. 404 significa "eso no existe".',
        '500 significa que el servidor se rompió. Aquí no hay ningún fallo.',
      ],
    },
    guiado: {
      enunciado: 'Completa la ruta que busca un hotel por su número.',
      codigo: `app.___("/hoteles/{___}", (int numero) =>
{
    var hotel = hoteles.___(h => h.Numero == numero);
    return hotel is null ? Results.___() : Results.Ok(hotel);
});`,
      huecos: [
        { ok: ['MapGet'], pista: 'Une una ruta GET con una función.' },
        { ok: ['numero', 'numero:int'], pista: 'El mismo nombre que recibe la función.' },
        { ok: ['FirstOrDefault', 'SingleOrDefault', 'Find'], pista: 'Da el primero que cumple, o null.' },
        { ok: ['NotFound'], pista: 'En inglés, "no encontrado".' },
      ],
    },
  },

  'net-9': {
    corto: 'API: POST y validar',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: entregar un formulario',
        codigo: `// El cliente envía: POST /opiniones
// {"texto": "Muy bueno", "estrellas": 5}

var app = WebApplication.CreateBuilder(args).Build();

app.MapPost("/opiniones", (Opinion opinion) =>
{
    Console.WriteLine(opinion.Texto);
    return Results.Ok();
});

app.Run();

record Opinion(string Texto, int Estrellas);`,
        subtitulos: [
          'GET pide datos. POST entrega datos nuevos, como quien entrega un formulario.',
          'El JSON que llega se convierte en el record que pides como parámetro.',
          'Los nombres se emparejan sin mirar mayúsculas: texto va a Texto.',
        ],
      },
      {
        titulo: 'Mirar antes de guardar',
        codigo: `var app = WebApplication.CreateBuilder(args).Build();

app.MapPost("/alias", (Alias entrada) =>
{
    if (string.IsNullOrWhiteSpace(entrada.Valor))
    {
        return Results.BadRequest("Escribe un alias");
    }
    return Results.Ok(entrada);
});

app.Run();

record Alias(string? Valor);`,
        subtitulos: [
          'Nunca te fíes de lo que llega: puede venir vacío, mal o con mala intención.',
          'IsNullOrWhiteSpace es verdad si es null, está vacío o solo tiene espacios.',
          'BadRequest responde 400: el error está en lo que enviaste.',
          'Con return sales pronto y no se guarda nada.',
        ],
      },
      {
        titulo: 'Creado, y está aquí',
        codigo: `var app = WebApplication.CreateBuilder(args).Build();
List<Mesa> mesas = [];

app.MapPost("/mesas", (NuevaMesa pedido) =>
{
    var mesa = new Mesa(Guid.NewGuid(), pedido.Sillas);
    mesas.Add(mesa);
    return Results.Created($"/mesas/{mesa.Clave}", mesa);
});

app.Run();

record NuevaMesa(int Sillas);
record Mesa(Guid Clave, int Sillas);`,
        subtitulos: [
          'Hay dos records: lo que envía el cliente y lo que guardas tú.',
          'La clave la pone el servidor, nunca el cliente.',
          'Created responde 201 con la dirección de lo nuevo y el objeto.',
          'En producción la lista sería una base de datos: la memoria se borra al reiniciar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// MAL: guarda primero y valida después
// mesas.Add(mesa);
// if (pedido.Sillas < 1) { return Results.BadRequest("..."); }

// MAL: crea la respuesta y no la devuelve
// if (pedido.Sillas < 1) { Results.BadRequest("..."); }

// BIEN: valida, devuelve y solo entonces guarda
// if (pedido.Sillas < 1) { return Results.BadRequest("..."); }
// mesas.Add(mesa);`,
        subtitulos: [
          'El error más común: olvidar return delante de BadRequest. El programa sigue y guarda el dato malo.',
          'El orden importa: primero validar, después guardar.',
          'Validar solo en la página web no basta: cualquiera puede llamar a tu API directamente.',
        ],
      },
    ],
    traza: {
      codigo: `List<Reserva> reservas = [];

app.MapPost("/reservas", (NuevaReserva r) =>
{
    if (r.Personas < 1)
    {
        return Results.BadRequest("Mínimo una persona");
    }
    var nueva = new Reserva(reservas.Count + 100, r.Personas);
    reservas.Add(nueva);
    return Results.Created($"/reservas/{nueva.Numero}", nueva);
});`,
      titulo: 'Llegan dos peticiones: 0 personas y 4 personas',
      rotulo: 'Qué pasa en el servidor',
      pasos: [
        { l: 3, m: [['llega', '{"personas": 0}']], nota: 'El JSON se convierte en r.' },
        { l: 5, m: [['r.Personas', '0'], ['¿< 1?', 'sí']], nota: 'La validación falla.' },
        { l: 7, m: [['código', '400'], ['reservas', '0']], s: '400 "Mínimo una persona"', nota: 'Responde y termina. No se guardó nada.' },
        { l: 3, m: [['llega', '{"personas": 4}']], nota: 'Segunda petición, esta vez correcta.' },
        { l: 9, m: [['nueva', 'número 100, 4 personas']], nota: 'Crea la reserva. El número lo decide el servidor.' },
        { l: 10, m: [['reservas', '1']], nota: 'La guarda.' },
        { l: 11, m: [['código', '201']], s: '201 {"numero":100,"personas":4}', nota: 'Responde "creado", con su dirección /reservas/100.' },
      ],
    },
    quiz: {
      pregunta: 'El cliente envía un email sin @. ¿Qué código respondes?',
      opciones: ['201, y lo arreglas luego', '404', '400'],
      correcta: 2,
      porque: [
        '201 significa que se creó. Tendrías datos malos guardados.',
        '404 es para algo que no existe. Aquí la dirección sí existe.',
        'Eso es. 400 significa "lo que me enviaste está mal", con un mensaje que lo explique.',
      ],
    },
    guiado: {
      enunciado: 'Completa la ruta que crea una nota musical y valida que tenga nombre.',
      codigo: `app.___("/notas", (NuevaNota entrada) =>
{
    if (string.___(entrada.Nombre))
    {
        return Results.___("Falta el nombre");
    }

    var nota = new Nota(Guid.NewGuid(), entrada.Nombre);
    notas.Add(nota);
    ___ Results.___($"/notas/{nota.Clave}", nota);
});`,
      huecos: [
        { ok: ['MapPost'], pista: 'Como MapGet, pero para crear.' },
        { ok: ['IsNullOrWhiteSpace', 'IsNullOrEmpty'], pista: 'Pregunta si es null, está vacío o tiene solo espacios.' },
        { ok: ['BadRequest'], pista: 'En inglés, "petición mala". Es el 400.' },
        { ok: ['return'], pista: 'Sin esta palabra la respuesta no sale.' },
        { ok: ['Created'], pista: 'En inglés, "creado". Es el 201.' },
      ],
    },
  },

  'net-10': {
    corto: 'Inyección de dependencias',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: pedir, no fabricar',
        codigo: `// Sin inyección: la clase fabrica lo que necesita
class PanaderiaA
{
    private readonly HornoDeLena horno = new();
}

// Con inyección: lo pide y otro se lo da
class PanaderiaB(IHorno horno)
{
    public string Hacer() => horno.Cocer("pan");
}

interface IHorno { string Cocer(string que); }
class HornoDeLena : IHorno { public string Cocer(string que) => que + " de leña"; }`,
        subtitulos: [
          'Un panadero no construye su horno: se lo instalan.',
          'La primera panadería está atada a un horno concreto.',
          'La segunda acepta cualquier horno que cumpla IHorno.',
          'Cambiar de horno, o usar uno de mentira en las pruebas, no toca la panadería.',
        ],
      },
      {
        titulo: 'Apuntar el servicio',
        codigo: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddTransient<ICorreo, CorreoDePrueba>();

var app = builder.Build();
app.Run();

interface ICorreo { void Enviar(string a); }
class CorreoDePrueba : ICorreo
{
    public void Enviar(string a) => Console.WriteLine($"Correo a {a}");
}`,
        subtitulos: [
          'builder.Services es la libreta de servicios.',
          'Se lee: quien pida ICorreo recibe un CorreoDePrueba.',
          'Primero la interfaz, después la clase. Y siempre antes de Build.',
          'AddTransient: uno nuevo cada vez. AddScoped: uno por petición. AddSingleton: uno para todos.',
        ],
      },
      {
        titulo: 'Pedirlo en la ruta',
        codigo: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<ITraductor, Traductor>();
var app = builder.Build();

app.MapGet("/traducir/{palabra}", (string palabra, ITraductor t) =>
    t.AlIngles(palabra));

app.Run();

interface ITraductor { string AlIngles(string p); }
class Traductor : ITraductor
{
    public string AlIngles(string p) => p == "gato" ? "cat" : "?";
}`,
        subtitulos: [
          'La función recibe dos cosas de sitios distintos.',
          'palabra viene de la dirección, porque está entre llaves en la ruta.',
          't viene de la libreta de servicios. ASP.NET Core lo reconoce y lo entrega.',
          'La ruta queda corta: recibe, pide ayuda y responde.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// MAL: pides el servicio y nunca lo apuntaste
// app.MapGet("/clima", (IClima c) => c.Hoy());

// MAL: lo apuntas después de construir la app
// var app = builder.Build();
// builder.Services.AddScoped<IClima, Clima>();

// BIEN: primero apuntar, después Build
// builder.Services.AddScoped<IClima, Clima>();
// var app = builder.Build();`,
        subtitulos: [
          'El error más común: olvidar el registro. La aplicación falla y no sabe de dónde sacar el dato.',
          'Después de Build la libreta está cerrada: ya no se puede apuntar nada.',
          'Si ves "Unable to resolve service", busca qué interfaz falta por registrar.',
        ],
      },
    ],
    traza: {
      codigo: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddScoped<IContador, Contador>();
var app = builder.Build();

app.MapGet("/letras/{texto}", (string texto, IContador c) => c.Contar(texto));
app.Run();

interface IContador { int Contar(string t); }
class Contador : IContador
{
    public int Contar(string t) => t.Length;
}`,
      titulo: 'Llega la petición GET /letras/luna',
      rotulo: 'Qué pasa en el servidor',
      pasos: [
        { l: 2, m: [['libreta', 'IContador → Contador']], nota: 'Apunta qué clase entregar. Todavía no crea ninguna.' },
        { l: 3, m: [['libreta', 'cerrada']], nota: 'Build construye la aplicación con lo apuntado.' },
        { l: 5, m: [['texto', '"luna"']], nota: 'Llega la petición. texto sale de la dirección.' },
        { l: 9, m: [['texto', '"luna"'], ['c', 'un Contador nuevo']], nota: 'Falta IContador: mira la libreta, crea un Contador y lo entrega.' },
        { l: 11, m: [['t', '"luna"'], ['devuelve', '4']], nota: 'El servicio hace el trabajo.' },
        { l: 5, m: [['código', '200']], s: '4', nota: 'La ruta devuelve el resultado. Al acabar la petición, ese Contador se descarta.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué hace AddScoped con un servicio?',
      opciones: ['Crea uno por cada petición', 'Crea uno solo para siempre', 'Lo borra al arrancar'],
      correcta: 0,
      porque: [
        'Eso es. Dentro de la misma petición se comparte, y la siguiente recibe otro.',
        'Eso es AddSingleton.',
        'Registrar no borra nada: apunta cómo crear el servicio.',
      ],
    },
    guiado: {
      enunciado: 'Registra el servicio de precios y úsalo en la ruta.',
      codigo: `var builder = WebApplication.CreateBuilder(args);
builder.___.AddScoped<___, PreciosDeHoy>();
var app = builder.Build();

app.MapGet("/precio/{fruta}", (string fruta, ___ precios) => precios.De(fruta));
app.Run();

interface IPrecios { decimal De(string fruta); }
class PreciosDeHoy ___ IPrecios
{
    public decimal De(string fruta) => fruta == "kiwi" ? 3 : 1;
}`,
      huecos: [
        { ok: ['Services'], pista: 'La libreta de servicios, con mayúscula.' },
        { ok: ['IPrecios'], pista: 'Primero va el contrato.' },
        { ok: ['IPrecios'], pista: 'La función pide el contrato, no la clase.' },
        { ok: [':'], pista: 'El signo que significa "cumple".' },
      ],
    },
  },

  'net-11': {
    corto: 'Entity Framework Core',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un traductor con la base de datos',
        codigo: `// Tú escribes C#:
//   db.Autos.Where(a => a.Puertas == 5)
//
// EF Core escribe SQL:
//   SELECT ... FROM "Autos" WHERE "Puertas" = 5

public class Auto
{
    public int Id { get; set; }          // clave primaria
    public string Modelo { get; set; } = "";
    public int Puertas { get; set; }
}`,
        subtitulos: [
          'La base de datos habla SQL y tu programa habla C#. Entity Framework Core traduce.',
          'Una clase como Auto es una entidad: cada objeto es una fila de la tabla.',
          'La propiedad Id se convierte en la clave primaria sin decirle nada.',
          'A esta clase de herramienta se le llama ORM.',
        ],
      },
      {
        titulo: 'El contexto: la puerta',
        codigo: `using Microsoft.EntityFrameworkCore;

public class GarajeContext(DbContextOptions<GarajeContext> config)
    : DbContext(config)
{
    public DbSet<Auto> Autos => Set<Auto>();
}

public class Auto
{
    public int Id { get; set; }
    public string Modelo { get; set; } = "";
}`,
        subtitulos: [
          'El contexto es la puerta a la base de datos. Hereda de DbContext, que ya sabe hacerlo todo.',
          'Heredar se escribe con dos puntos: GarajeContext es un DbContext.',
          'config dice qué base de datos usar. Entra por los paréntesis y se pasa a DbContext.',
          'Cada DbSet es una tabla: aquí, la de autos.',
        ],
      },
      {
        titulo: 'Preguntar con LINQ y esperar',
        codigo: `using Microsoft.EntityFrameworkCore;

public class GarajeServicio(GarajeContext db)
{
    public async Task<List<string>> ModelosAsync()
    {
        return await db.Autos
            .OrderByDescending(a => a.Id)
            .Select(a => a.Modelo)
            .ToListAsync();
    }
}

public class GarajeContext(DbContextOptions<GarajeContext> c) : DbContext(c)
{
    public DbSet<Auto> Autos => Set<Auto>();
}
public class Auto { public int Id { get; set; } public string Modelo { get; set; } = ""; }`,
        subtitulos: [
          'Las consultas son el LINQ que ya conoces: Where, OrderBy, Select.',
          'Hasta ToListAsync no viaja nada: solo se está preparando la pregunta.',
          'ToListAsync la envía, y await espera las filas.',
          'La base de datos hace el filtro: solo viajan las filas que pides.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// MAL: trae la tabla ENTERA y filtra en memoria
// var todos = await db.Autos.ToListAsync();
// var rojos = todos.Where(a => a.Color == "rojo");

// BIEN: filtra la base de datos
// var rojos = await db.Autos
//     .Where(a => a.Color == "rojo")
//     .ToListAsync();

// Y al guardar, no olvides:
// db.Autos.Add(auto);
// await db.SaveChangesAsync();`,
        subtitulos: [
          'El error más común: poner ToListAsync antes del Where. Con un millón de filas, el servidor se ahoga.',
          'ToListAsync va siempre al final de la cadena.',
          'Otro clásico: añadir algo y olvidar SaveChangesAsync. No se guarda nada.',
        ],
      },
    ],
    traza: {
      codigo: `public async Task<List<Vuelo>> LargosAsync()
{
    return await db.Vuelos
        .Where(v => v.Horas >= 8)
        .OrderBy(v => v.Salida)
        .ToListAsync();
}`,
      titulo: 'De C# a SQL y vuelta',
      rotulo: 'La consulta',
      pasos: [
        { l: 3, m: [['tabla', 'Vuelos']], nota: 'Empieza por la tabla. Aún no se envía nada.' },
        { l: 4, m: [['tabla', 'Vuelos'], ['filtro', 'WHERE Horas >= 8']], nota: 'Where se convierte en el WHERE del SQL.' },
        { l: 5, m: [['filtro', 'WHERE Horas >= 8'], ['orden', 'ORDER BY Salida']], nota: 'OrderBy se convierte en ORDER BY.' },
        { l: 6, m: [['estado', 'enviada']], s: 'SELECT ... FROM "Vuelos"\nWHERE "Horas" >= 8\nORDER BY "Salida"', nota: 'ToListAsync envía el SQL a la base de datos.' },
        { l: 3, m: [['estado', 'esperando']], nota: 'await espera sin bloquear: el servidor atiende otras peticiones.' },
        { l: null, m: [['devuelve', 'List<Vuelo>']], nota: 'Cada fila que llega se convierte en un objeto Vuelo.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué representa un DbSet<Factura> dentro del contexto?',
      opciones: ['Una sola factura', 'La tabla de facturas', 'La conexión a internet'],
      correcta: 1,
      porque: [
        'Una factura es un objeto Factura, es decir, una fila.',
        'Eso es. Sobre él haces las consultas y añades filas.',
        'La conexión se configura en las opciones del contexto.',
      ],
    },
    guiado: {
      enunciado: 'Completa el contexto de una biblioteca musical y su consulta.',
      codigo: `public class MusicaContext(DbContextOptions<MusicaContext> o) : ___(o)
{
    public ___<Disco> Discos => Set<Disco>();
}

public class DiscoServicio(MusicaContext db)
{
    public ___ Task<List<Disco>> RecientesAsync()
    {
        return ___ db.Discos.Where(d => d.Anio > 2020).___();
    }
}`,
      huecos: [
        { ok: ['DbContext'], pista: 'La clase de EF Core de la que hereda todo contexto.' },
        { ok: ['DbSet'], pista: 'El tipo que representa una tabla.' },
        { ok: ['async'], pista: 'La marca del método que usa await.' },
        { ok: ['await'], pista: 'Espera la respuesta de la base de datos.' },
        { ok: ['ToListAsync'], pista: 'Envía la consulta y da una lista. Termina en Async.' },
      ],
    },
  },

  'net-12': {
    corto: 'Pruebas con xUnit',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un robot que revisa',
        codigo: `using Xunit;

public class TextoTests
{
    [Fact]
    public void Trim_QuitaLosEspacios()
    {
        string limpio = "  sol ".Trim();

        Assert.Equal("sol", limpio);
    }
}`,
        subtitulos: [
          'Una prueba es un robot que usa tu código y mira si el resultado es el correcto.',
          '[Fact] le dice a xUnit: este método es una prueba.',
          'Assert.Equal compara: primero lo que esperas, después lo que salió.',
          'dotnet test ejecuta todas y te dice cuáles fallan.',
        ],
      },
      {
        titulo: 'Muchos casos, una prueba',
        codigo: `using Xunit;

public class LongitudTests
{
    [Theory]
    [InlineData("mar", 3)]
    [InlineData("nube", 4)]
    [InlineData("", 0)]
    public void Length_CuentaLetras(string palabra, int letras)
    {
        Assert.Equal(letras, palabra.Length);
    }
}`,
        subtitulos: [
          '[Theory] es una prueba con huecos: los parámetros del método.',
          'Cada [InlineData] rellena los huecos, en el mismo orden, y ejecuta la prueba una vez.',
          'Aquí hay tres casos. Añadir otro es una línea.',
          'Prueba también los bordes: el vacío, el cero, el máximo.',
        ],
      },
      {
        titulo: 'Probar que algo falla bien',
        codigo: `using Xunit;

public class NumeroTests
{
    [Fact]
    public void Parse_ConLetras_LanzaFormatException()
    {
        Assert.Throws<FormatException>(() => int.Parse("hola"));
    }
}`,
        subtitulos: [
          'A veces lo correcto es que salte un error.',
          'Entre < y > va el tipo de error que esperas.',
          'La llamada va dentro de () => para que xUnit la ejecute y vigile.',
          'Si no salta el error, o salta otro, la prueba falla.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// MAL: al revés. El mensaje de fallo confunde
// Assert.Equal(limpio, "sol");

// MAL: falta () => y no compila
// Assert.Throws<FormatException>(int.Parse("hola"));

// MAL: [Fact] no admite parámetros
// [Fact]
// public void Prueba(int n) { ... }

// MAL: una prueba sin Assert casi no comprueba nada`,
        subtitulos: [
          'El error más común: cambiar el orden en Assert.Equal. El informe dirá que esperabas lo que salió.',
          'En Assert.Throws hace falta la lambda. Sin ella, xUnit no puede vigilar la llamada.',
          'Si la prueba tiene parámetros, es [Theory] con [InlineData], no [Fact].',
        ],
      },
    ],
    traza: {
      codigo: `public class MaximoTests
{
    [Theory]
    [InlineData(3, 8, 8)]
    [InlineData(5, 5, 5)]
    public void Max_DaElMayor(int a, int b, int mayor)
    {
        int salida = Math.Max(a, b);
        Assert.Equal(mayor, salida);
    }
}`,
      titulo: 'Lo que hace dotnet test',
      rotulo: 'Estado de la prueba',
      pasos: [
        { l: 3, m: [['prueba', 'Max_DaElMayor']], nota: 'xUnit busca los métodos marcados y encuentra esta Theory.' },
        { l: 4, m: [['a', '3'], ['b', '8'], ['mayor', '8']], nota: 'Primer caso: los datos entran en orden.' },
        { l: 8, m: [['salida', '8']], nota: 'Ejecuta el código que se está probando.' },
        { l: 9, m: [['esperado', '8'], ['salió', '8']], s: '1 correcta', nota: 'Son iguales: el primer caso pasa.' },
        { l: 5, m: [['a', '5'], ['b', '5'], ['mayor', '5']], nota: 'Segundo caso: un borde, dos números iguales.' },
        { l: 9, m: [['esperado', '5'], ['salió', '5']], s: '2 correctas', nota: 'También pasa. Una sola Theory cuenta como dos pruebas.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuándo usas [Theory] en vez de [Fact]?',
      opciones: ['Cuando quieres probar lo mismo con varios datos', 'Cuando la prueba es lenta', 'Cuando no estás seguro del resultado'],
      correcta: 0,
      porque: [
        'Eso es. Cada [InlineData] es un caso más de la misma prueba.',
        'La velocidad no cambia el atributo.',
        'Siempre debes saber qué esperas. Si no, no hay nada que comprobar.',
      ],
    },
    guiado: {
      enunciado: 'Completa las pruebas de **Math.Abs**, que quita el signo a un número.',
      codigo: `public class AbsTests
{
    [___]
    public void Abs_DeCero_EsCero()
    {
        Assert.___(0, Math.Abs(0));
    }

    [___]
    [___(-4, 4)]
    [InlineData(9, 9)]
    public void Abs_QuitaElSigno(int entrada, int sinSigno)
    {
        Assert.Equal(___, Math.Abs(entrada));
    }
}`,
      huecos: [
        { ok: ['Fact'], pista: 'La marca de una prueba sin parámetros.' },
        { ok: ['Equal'], pista: 'Comprueba que dos valores son iguales.' },
        { ok: ['Theory'], pista: 'La marca de una prueba con parámetros.' },
        { ok: ['InlineData'], pista: 'Los datos de cada caso.' },
        { ok: ['sinSigno'], pista: 'Primero va lo que esperas.' },
      ],
    },
  },
};
