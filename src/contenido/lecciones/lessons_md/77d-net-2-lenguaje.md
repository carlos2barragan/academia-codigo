---
id: l-net-lenguaje
grupo: dotnet
min: 13
titulo: C# esencial: decidir, repetir y guardar listas
resumen: Tipos y conversiones, textos, if, expresiones switch, bucles, listas y diccionarios, con los tropiezos típicos de quien empieza.
practica: net-2, net-3
objetivos:
- Convertir textos en números sin que el programa se rompa.
- Decidir con if y con expresiones switch.
- Recorrer listas con foreach y acumular un resultado.
- Elegir entre una lista y un diccionario.
clave:
- Comprueba primero los datos malos y sal pronto con return.
- En una expresión switch gana el primer caso que se cumple; el guion bajo es "todo lo demás".
- Un acumulador nace antes del bucle, crece dentro y se devuelve después.
- Dividir dos int da un int. 7 / 2 es 3, y el resto se saca con %.
---
## Tipos que usarás a diario
| Tipo | Guarda | Ejemplo |
| --- | --- | --- |
| `int` | Enteros hasta unos 2.100 millones | `42` |
| `long` | Enteros muy grandes | `9000000000` |
| `double` | Números con decimales, aproximados | `3.14` |
| `decimal` | Decimales exactos: dinero | `19.99m` |
| `bool` | Verdadero o falso | `true` |
| `string` | Texto | `"hola"` |
| `DateTime` | Fecha y hora | `DateTime.Now` |

Para el dinero usa siempre **decimal**. Con `double`, 0.1 + 0.2 no da exactamente 0.3, y en una factura eso es un problema.

### Cuidado al dividir
~~~
Console.WriteLine(7 / 2);     // 3: dos enteros dan un entero
Console.WriteLine(7 / 2.0);   // 3.5: uno de los dos tiene decimales
Console.WriteLine(7 % 2);     // 1: lo que sobra
~~~

Si tu PC está en español, en la consola verás 3,5 con coma: C# muestra los números con el formato de tu idioma. En el código se escriben siempre con **punto**.

El operador **%** se llama módulo o resto. Sirve para saber si un número es múltiplo de otro: si al dividir entre 5 sobra 0, es múltiplo de 5.

## De texto a número
Lo que escribe una persona llega siempre como texto. Hay dos formas de convertirlo:

~~~
int seguro = int.Parse("25");          // si no es un número, lanza un error

if (int.TryParse("veinte", out int numero))
{
    Console.WriteLine($"Es el {numero}");
}
else
{
    Console.WriteLine("Eso no es un número");
}
~~~

`TryParse` devuelve true o false, y deja el número en la variable que va después de **out**. Úsalo cuando el dato viene de fuera. En un programa de consola, lees lo que escribe la persona con `Console.ReadLine()`.

## Trabajar con textos
~~~
string correo = "  Ana@Correo.com ";

string limpio = correo.Trim().ToLower();   // "ana@correo.com"
bool valido = limpio.Contains("@");        // true
int letras = limpio.Length;                // 14
string[] partes = limpio.Split('@');       // ["ana", "correo.com"]

Console.WriteLine($"{limpio} {valido} {letras} {partes[0]}");
~~~

Un `string` nunca cambia: cada método devuelve uno **nuevo**. Si escribes `correo.Trim();` y no guardas el resultado, no pasa nada.

## Decidir con if
~~~
int stock = 3;

if (stock == 0)
{
    Console.WriteLine("Agotado");
}
else if (stock < 5)
{
    Console.WriteLine("Quedan pocos");
}
else
{
    Console.WriteLine("Disponible");
}
~~~

Las condiciones se combinan con **&&** (y), **||** (o) y **!** (no). Por ejemplo, `stock > 0 && stock < 5` es verdad si se cumplen las dos cosas.

### Salir pronto
En el trabajo se comprueba primero lo que está mal y se sale con `return`. Así el resto del método trabaja con datos buenos y no acabas con cinco if uno dentro de otro. Se llama **cláusula de guarda**.

~~~
string Descuento(int porcentaje)
{
    if (porcentaje > 100)
    {
        return "dato incorrecto";
    }

    return $"Te ahorras un {porcentaje} %";
}

Console.WriteLine(Descuento(15));
~~~

## Elegir con switch
La **expresión switch** da un valor según el dato. Es más corta que una cadena de else if:

~~~
string Dia(int numero)
{
    return numero switch
    {
        6 or 7 => "fin de semana",
        >= 1 and <= 5 => "laborable",
        _ => "no existe",
    };
}

Console.WriteLine(Dia(6));   // fin de semana
~~~

- A la izquierda de la flecha va la condición, llamada **patrón**. A la derecha, el resultado.
- Los patrones pueden ser un valor (`6`), una comparación (`< 10`) o una mezcla con `and` y `or`.
- Se prueban de arriba a abajo. Gana el primero.
- El guion bajo **_** recoge el resto. Si falta y llega un valor sin caso, el programa lanza un error.
- Al terminar va un **punto y coma**, porque es parte del return.

En código más antiguo verás la otra forma, con `case` y `break`. Hace algo parecido, pero ejecuta instrucciones en vez de dar un valor.

## Listas
Una **List<T>** guarda muchos elementos del mismo tipo y crece cuando lo necesitas. La T se cambia por el tipo: `List<string>`, `List<decimal>`.

~~~
List<string> invitados = ["Ana", "Luis"];

invitados.Add("Eva");                          // al final
invitados.Remove("Luis");                      // quita el primero que coincide
Console.WriteLine(invitados.Count);            // 2
Console.WriteLine(invitados[0]);               // Ana: se cuenta desde 0
Console.WriteLine(invitados.Contains("Eva"));  // True
~~~

Los corchetes para crear la lista son la forma moderna. En proyectos con más años verás `new List<string> { "Ana", "Luis" }`, que hace lo mismo.

Si pides un puesto que no existe, como `invitados[9]`, salta un error llamado `ArgumentOutOfRangeException`.

## Repetir
| Bucle | Cuándo |
| --- | --- |
| `foreach` | Quieres pasar por todos los elementos. Es el que más usarás. |
| `for` | Necesitas el número de la posición. |
| `while` | No sabes cuántas vueltas harán falta. |

~~~
List<decimal> gastos = [12.5m, 40m, 7m];

decimal mayor = 0;
foreach (decimal g in gastos)
{
    if (g > mayor)
    {
        mayor = g;
    }
}
Console.WriteLine($"El gasto mayor es {mayor}");

for (int i = 0; i < gastos.Count; i++)
{
    Console.WriteLine($"{i + 1}. {gastos[i]}");
}
~~~

El primer bucle sigue un patrón que se repite en muchos programas:

1. Una variable **antes** del bucle con el valor inicial.
2. Dentro, un **if** que decide y una línea que la actualiza.
3. **Después** del bucle, usar o devolver el resultado.

Si la variable suma, se llama acumulador, y se actualiza con `+=`. Dentro de un bucle, `continue` salta a la vuelta siguiente y `break` lo termina.

No añadas ni quites elementos de una lista mientras la recorres con foreach: C# lanza un error. Crea otra lista con lo que quieras conservar.

## Diccionarios
Un **Dictionary** guarda parejas de clave y valor, como una agenda: buscas por el nombre y te da el teléfono.

~~~
var telefonos = new Dictionary<string, string>
{
    ["Ana"] = "600 111 222",
    ["Luis"] = "600 333 444",
};

telefonos["Eva"] = "600 555 666";              // añade o cambia

if (telefonos.TryGetValue("Pablo", out string? telefono))
{
    Console.WriteLine(telefono);
}
else
{
    Console.WriteLine("Pablo no está");
}
~~~

Usa una lista cuando importa el orden o vas a recorrerlo todo. Usa un diccionario cuando vas a **buscar por una clave**: encontrar algo es casi inmediato, aunque haya un millón de elementos.

## Tropiezos de principiante
- Escribir `if (x = 5)`. Un igual guarda; para comparar van **dos**.
- Poner un punto y coma después de `if (...)`: el if queda vacío y el bloque se ejecuta siempre.
- Poner el `return` dentro del bucle: el método acaba en la primera vuelta.
- Usar comillas simples para un texto. `'a'` es un `char`, una sola letra. Los textos llevan comillas dobles.
- Olvidar un camino sin `return`. El error CS0161 dice que no todas las rutas devuelven un valor.
