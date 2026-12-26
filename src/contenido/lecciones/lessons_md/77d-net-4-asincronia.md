---
id: l-net-asincronia
grupo: dotnet
min: 12
titulo: null, excepciones y async/await
resumen: Cómo evitar el error más famoso de C#, cuándo atrapar una excepción y cómo pedir datos por internet sin bloquear el programa.
practica: net-7
objetivos:
- Leer y usar los tipos que admiten null y los operadores ?. y ??.
- Atrapar solo los errores que sabes manejar.
- Escribir un método async que espera una Task con await.
- Pedir JSON a una API con HttpClient.
clave:
- El signo ? después del tipo avisa de que puede no haber valor.
- a?.B no se rompe si a es null, y x ?? y da un valor de repuesto.
- Un método con await lleva async y devuelve Task o Task con el tipo del resultado.
- No atrapes un error para esconderlo; atrápalo para responder algo útil.
---
## null: aquí no hay nada
**null** significa que una variable no apunta a ningún objeto. Si le pides algo a null, el programa lanza una `NullReferenceException`. Es uno de los errores más frecuentes en C#.

C# te ayuda a evitarlo. En los proyectos nuevos, cada tipo dice si puede ser null:

~~~
string nombre = "Ana";     // siempre debe haber un texto
string? apodo = null;      // puede no haber nada

Console.WriteLine(nombre.Length);
Console.WriteLine(apodo?.Length);   // línea vacía: no hay nada que mostrar
~~~

Si escribes `apodo.Length` sin comprobar nada, el compilador te da un **aviso** (CS8602). Es solo un aviso: el programa compila igual. No lo ignores.

### Las herramientas contra null
| Se escribe | Se lee | Ejemplo |
| --- | --- | --- |
| `x is null` | ¿No hay nada? | `if (cliente is null)` |
| `a?.B` | B, si a existe. Si no, null | `cliente?.Correo` |
| `x ?? y` | x, y si es null, y | `apodo ?? "sin apodo"` |
| `x ??= y` | Si x es null, guárdale y | `apodo ??= "nuevo"` |

Se combinan. En una cadena larga, basta con que falte una pieza para que todo dé null, y entonces actúa el repuesto:

~~~
Empresa empresa = new(null);
string ciudad = empresa.Sede?.Ciudad ?? "sin sede";
Console.WriteLine(ciudad);   // sin sede

record Sede(string Ciudad);
record Empresa(Sede? Sede);
~~~

También verás `x!`. Le dice al compilador "confía en mí, no es null". No comprueba nada: si te equivocas, el programa falla. Úsalo muy poco.

Con los números pasa igual: `int` siempre tiene valor (empieza en 0), y `int?` puede ser null.

## Excepciones: cuando algo sale mal
Una **excepción** es un error que interrumpe el programa. Sube de método en método hasta que alguien la atrapa. Si nadie lo hace, el programa se cierra.

~~~
try
{
    int cantidad = int.Parse("doce");
    Console.WriteLine(cantidad);
}
catch (FormatException ex)
{
    Console.WriteLine($"No es un número: {ex.Message}");
}
finally
{
    Console.WriteLine("Esto se ejecuta siempre");
}
~~~

- **try**: lo que puede fallar.
- **catch**: qué hacer si falla con ese tipo de error. La variable `ex` trae los detalles, y puedes omitirla si no la usas.
- **finally**: se ejecuta en los dos casos. Es opcional.

### Buenas costumbres
- Atrapa el error **concreto**, no `Exception`. Si atrapas todo, esconderás fallos que no esperabas.
- Nunca dejes un `catch` vacío. Como mínimo, regístralo.
- No uses excepciones para lo normal. Si es probable que el dato venga mal, usa `int.TryParse`.
- Si quieres registrar el error y dejar que siga subiendo, escribe `throw;` a solas. Así conserva dónde ocurrió.

## Esperar sin bloquear
Leer un archivo, consultar una base de datos o llamar a una API tarda. El procesador casi no trabaja: solo **espera**. Un camarero no se queda mirando la cocina hasta que sale tu plato; mientras tanto, atiende otras mesas. Eso es la **asincronía**.

~~~
Console.WriteLine("Pido la pizza");
string pizza = await PedirPizzaAsync();
Console.WriteLine(pizza);

async Task<string> PedirPizzaAsync()
{
    await Task.Delay(500);      // simula medio segundo de espera
    return "Pizza lista";
}
~~~

| Pieza | Qué significa |
| --- | --- |
| `Task` | Un trabajo en marcha que no devuelve nada. |
| `Task<string>` | Un trabajo en marcha que al final dará un texto. |
| `await` | Espera a que termine y dame el resultado, sin bloquear. |
| `async` | Este método usa await. Va delante del tipo. |

Dentro de un método que devuelve `Task<string>` escribes `return "texto";`, no una Task. C# la envuelve por ti. Por costumbre, el nombre termina en **Async**.

En un servidor esto importa mucho. Con await, mientras una petición espera a la base de datos, el servidor atiende a otras personas. Sin él, se quedaría sin manos.

### Dos trabajos a la vez
Si dos tareas no dependen una de otra, lánzalas juntas:

~~~
var reloj = System.Diagnostics.Stopwatch.StartNew();

Task<int> a = MedirAsync(300);
Task<int> b = MedirAsync(300);
int[] datos = await Task.WhenAll(a, b);

Console.WriteLine(datos.Sum());                      // 600
Console.WriteLine(reloj.ElapsedMilliseconds < 550);  // True: no se suman las esperas

async Task<int> MedirAsync(int ms)
{
    await Task.Delay(ms);
    return ms;
}
~~~

### Los errores clásicos
- **Olvidar await**. Te quedas con la Task, no con el valor, y los errores se pierden.
- **Usar `.Result` o `.Wait()`**. Bloquean el hilo, y en algunas aplicaciones lo dejan congelado para siempre. Usa await hasta arriba.
- **Escribir `async void`**. Quien llama no puede esperar ni atrapar el error. Usa `async Task`. La excepción son los eventos de botones en programas de escritorio.

## Pedir datos a una API
**HttpClient** es la clase que hace peticiones por internet. Con `GetFromJsonAsync<T>` pides una dirección y recibes el JSON convertido en tu objeto. La T se cambia por tu tipo:

~~~
using System.Net.Http.Json;

using var http = new HttpClient();
http.Timeout = TimeSpan.FromSeconds(10);

try
{
    List<Moneda>? monedas = await http.GetFromJsonAsync<List<Moneda>>("https://api.ejemplo.com/monedas");
    Console.WriteLine($"Llegaron {monedas?.Count ?? 0} monedas");
}
catch (HttpRequestException ex)
{
    Console.WriteLine($"La API falló: {ex.Message}");
}

record Moneda(string Codigo, decimal Valor);
~~~

La dirección es inventada, así que verás el mensaje del catch. Fíjate en los detalles:

- La línea `using System.Net.Http.Json;` hace falta en un programa de consola. En un proyecto web ya viene incluida.
- `using var` cierra el cliente cuando ya no se usa.
- El resultado puede ser null, por eso el tipo lleva `?`.
- `HttpRequestException` salta si no hay red y también si el servidor responde con un error, como 404 o 500.
- Si se agota el tiempo, salta otra distinta: `TaskCanceledException`.
- Los nombres del JSON se emparejan sin mirar mayúsculas: `codigo` va a `Codigo`.

Crear un HttpClient nuevo en cada petición agota las conexiones de un servidor con mucho tráfico. En ASP.NET Core se registra con `builder.Services.AddHttpClient()` y se pide como servicio. En la próxima lección verás qué significa eso.

## Cómo encaja todo
Un método que habla con el exterior suele tener esta forma: es **async**, tiene un **try** con el **await** dentro, trata el **null** con un repuesto, y un **catch** concreto que devuelve algo útil. Practícala con el reto: la usarás en casi todos los proyectos.
