---
id: l-net-objetos
grupo: dotnet
min: 15
titulo: Clases, records, interfaces y LINQ
resumen: Cómo modelar un problema con clases que protegen sus reglas, records para datos e interfaces como contratos, y cómo consultar colecciones con LINQ.
practica: net-4, net-5, net-6
objetivos:
- Crear una clase con propiedades, constructor y métodos que validan.
- Elegir entre class y record.
- Definir una interfaz y cumplirla.
- Filtrar, ordenar, transformar, sumar y agrupar con LINQ.
clave:
- Una clase protege sus datos con private set y rechaza lo imposible con throw.
- Un record es para datos; se copia con with y se compara por su contenido.
- Una interfaz dice qué se puede hacer, no cómo.
- Where filtra, OrderBy ordena, Select transforma y ToList guarda el resultado.
---
## Clase y objeto
Una **clase** es un plano; un **objeto** es la casa construida con ese plano. Con un plano haces muchas casas, cada una con sus propios datos.

~~~
var salon = new Lampara("salón");
var cocina = new Lampara("cocina");

salon.Encender();
Console.WriteLine($"{salon.Lugar}: {salon.Encendida}");     // salón: True
Console.WriteLine($"{cocina.Lugar}: {cocina.Encendida}");   // cocina: False

class Lampara
{
    public string Lugar { get; }
    public bool Encendida { get; private set; }

    public Lampara(string lugar)
    {
        Lugar = lugar;
    }

    public void Encender()
    {
        Encendida = true;
    }
}
~~~

Hay cuatro piezas:

- **Propiedades** (`Lugar`, `Encendida`): los datos del objeto.
- **Constructor** (`public Lampara(...)`): se ejecuta con `new` y deja el objeto listo. No lleva tipo delante.
- **Métodos** (`Encender`): lo que el objeto sabe hacer. `void` significa que no devuelve nada.
- **public** y **private**: lo que se ve desde fuera y lo que es solo de la clase.

En un archivo como `Program.cs`, primero van las instrucciones y **al final** las clases. En un proyecto real, cada clase va en su propio archivo.

### Quién puede leer y quién puede cambiar
| Propiedad | Leer | Cambiar |
| --- | --- | --- |
| `{ get; set; }` | Todos | Todos |
| `{ get; private set; }` | Todos | Solo la propia clase |
| `{ get; }` | Todos | Solo el constructor |
| `{ get; init; }` | Todos | Solo al crear el objeto |

Empieza por la más cerrada que te sirva. Si cualquiera puede cambiar un dato, tarde o temprano alguien pondrá un valor imposible.

## Un objeto que protege sus reglas
Imagina un sorteo en el que no se puede vender más boletos de los que hay. La regla vive **dentro** de la clase, para que nadie se la salte:

~~~
var sorteo = new Sorteo(100);
sorteo.Vender(30);
Console.WriteLine(sorteo.Libres);   // 70

class Sorteo
{
    public int Libres { get; private set; }

    public Sorteo(int total)
    {
        Libres = total;
    }

    public void Vender(int boletos)
    {
        if (boletos > Libres)
        {
            throw new InvalidOperationException("No quedan tantos boletos");
        }

        Libres -= boletos;
    }
}
~~~

**throw** lanza una **excepción**: un error que detiene la operación y avisa a quien llamó. Las más comunes:

- `ArgumentException`: el dato que me diste no vale.
- `ArgumentOutOfRangeException`: el número está fuera de los límites.
- `InvalidOperationException`: ahora mismo no se puede hacer eso.

Valida **antes** de cambiar nada. Si lanzas el error a mitad, el objeto queda en un estado raro.

### El constructor corto
C# permite poner los datos del constructor junto al nombre de la clase. Se llama **constructor primario** y lo verás mucho en ASP.NET Core:

~~~
var aviso = new Aviso("Reunión");
Console.WriteLine(aviso.Mostrar());

class Aviso(string texto)
{
    public string Mostrar() => $"Aviso: {texto}";
}
~~~

La flecha `=>` es la forma corta de un método con una sola expresión: devuelve lo que va detrás.

## Records: fichas de datos
Muchas clases solo llevan datos: una dirección, una respuesta de una API. Para eso existe **record**:

~~~
var casa = new Direccion("Calle Sol", 12);
var vecino = casa with { Numero = 14 };

Console.WriteLine(casa);                                   // Direccion { Calle = Calle Sol, Numero = 12 }
Console.WriteLine(casa == new Direccion("Calle Sol", 12)); // True
Console.WriteLine(vecino.Calle);                           // Calle Sol

record Direccion(string Calle, int Numero);
~~~

| | class | record |
| --- | --- | --- |
| Para | Cosas con comportamiento y vida propia | Datos que se pasan de un sitio a otro |
| Dos con los mismos datos | Son distintos | Son iguales |
| Cambiar un dato | Con sus métodos | Se copia con `with` |

Un record también puede tener métodos: se añaden entre llaves después de los paréntesis.

## Interfaces: contratos
Una **interfaz** es una lista de lo que algo sabe hacer. No dice cómo. Quien la cumple escribe el código de verdad.

~~~
List<IFigura> figuras = [new Cuadrado(3), new Rectangulo(2, 5)];

foreach (IFigura f in figuras)
{
    Console.WriteLine(f.Area());   // 9 y 10
}

interface IFigura
{
    int Area();
}

class Cuadrado(int lado) : IFigura
{
    public int Area() => lado * lado;
}

record Rectangulo(int Ancho, int Alto) : IFigura
{
    public int Area() => Ancho * Alto;
}
~~~

El foreach no sabe si tiene un cuadrado o un rectángulo. Solo sabe que puede pedir el área. Mañana añades un triángulo y ese código no cambia.

Las usarás sobre todo para dos cosas: cambiar una pieza por otra (guardar en archivo o en base de datos) y poner una pieza de mentira en las pruebas. El método que cumple el contrato tiene que ser **public**.

## LINQ: preguntas a una colección
**LINQ** permite pedir **qué** quieres en vez de explicar **cómo** recorrer la lista. Cada método recibe una **lambda**, una función pequeña sin nombre: `x => x.Edad` se lee "dado x, su edad".

| Método | Qué hace | En SQL |
| --- | --- | --- |
| `Where` | Se queda con los que cumplen | WHERE |
| `Select` | Cambia cada elemento por otra cosa | SELECT |
| `OrderBy`, `OrderByDescending` | Ordena | ORDER BY |
| `GroupBy` | Hace grupos | GROUP BY |
| `Sum`, `Average`, `Max`, `Count` | Dan un número | SUM, AVG, MAX, COUNT |
| `Any` | ¿Hay alguno que cumpla? | EXISTS |
| `FirstOrDefault` | El primero que cumple, o null | LIMIT 1 |

~~~
List<Partido> partidos =
[
    new("Lima", 3), new("Quito", 0), new("Lima", 1), new("Bogotá", 2),
];

var conGoles = partidos
    .Where(p => p.Goles > 0)
    .OrderByDescending(p => p.Goles)
    .Select(p => $"{p.Ciudad} {p.Goles}")
    .ToList();
Console.WriteLine(string.Join(" | ", conGoles));   // Lima 3 | Bogotá 2 | Lima 1

var porCiudad = partidos
    .GroupBy(p => p.Ciudad)
    .Select(g => new { Ciudad = g.Key, Total = g.Sum(p => p.Goles) });

foreach (var c in porCiudad)
{
    Console.WriteLine($"{c.Ciudad}: {c.Total}");
}

record Partido(string Ciudad, int Goles);
~~~

- **Encadenas** los métodos: lo que sale de uno entra en el siguiente.
- El orden cuenta. Si haces `Select` para quedarte con el nombre, después ya no puedes ordenar por la edad.
- `new { ... }` sin nombre crea un **objeto anónimo**, útil para resultados de paso.
- `g.Key` es el valor que comparten los elementos del grupo.

### La consulta es perezosa
`Where`, `OrderBy` y `Select` solo **preparan** la consulta. Se ejecuta cuando alguien pide los datos: un foreach, un `Sum` o un `ToList`. Si vas a usar el resultado varias veces, guárdalo con **ToList** para no repetir el trabajo.

LINQ no cambia la lista original. Por eso, el resultado hay que guardarlo en una variable o devolverlo con return.

## Cómo saber qué usar
- ¿Tiene reglas que proteger y cambia con el tiempo? **class**.
- ¿Son datos que viajan de un sitio a otro? **record**.
- ¿Habrá más de una forma de hacerlo, o quieres probarlo por separado? **interface**.
- ¿Recorres una lista para filtrar, sumar o transformar? **LINQ**. Si la consulta se vuelve difícil de leer, un foreach también es una buena respuesta.
