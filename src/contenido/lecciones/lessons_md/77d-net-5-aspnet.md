---
id: l-net-aspnet
grupo: dotnet
min: 15
titulo: APIs con ASP.NET Core
resumen: Cómo crear una API en C#: rutas GET y POST, parámetros, validación, códigos de estado, inyección de dependencias, controladores, configuración y secretos.
practica: net-8, net-9, net-10
objetivos:
- Crear una API mínima y probarla en tu PC.
- Leer datos de la ruta, de la query y del cuerpo.
- Validar la entrada y responder el código correcto.
- Registrar un servicio y recibirlo con inyección de dependencias.
- Guardar la configuración y los secretos fuera del código.
clave:
- MapGet, MapPost, MapPut y MapDelete unen un verbo y una ruta con una función.
- Valida siempre lo que llega antes de guardarlo.
- Los servicios se registran en builder.Services antes de builder.Build().
- Los secretos nunca van en el código ni en appsettings.json.
---
## Qué es ASP.NET Core
Una **API** es un programa que recibe peticiones por internet y responde con datos, casi siempre en **JSON**. **ASP.NET Core** es el framework de .NET para hacer webs y APIs. Trae un servidor propio llamado **Kestrel**, así que no necesitas instalar nada más.

~~~
dotnet new web -n MiApi -f net10.0
cd MiApi
dotnet run
~~~

La terminal enseña una dirección como `http://localhost:5132`. El número cambia en cada proyecto. Ábrela en el navegador y verás "Hello World!". Para parar el servidor, pulsa Ctrl + C.

| Plantilla | Qué trae |
| --- | --- |
| `dotnet new web` | Lo mínimo. La mejor para practicar estos retos. |
| `dotnet new webapi` | Una API de ejemplo con documentación OpenAPI. |
| `dotnet new webapi --use-controllers` | Lo mismo, con controladores. |

En la carpeta aparecen dos archivos nuevos: `appsettings.json`, con la configuración, y `Properties/launchSettings.json`, con la dirección que se usa en tu PC.

## Una API en pocas líneas
~~~
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

List<Receta> recetas =
[
    new("ajiaco", "Ajiaco", 60),
    new("arepa", "Arepa", 20),
];

app.MapGet("/recetas", (int? maximo) =>
    recetas.Where(r => maximo is null || r.Minutos <= maximo));

app.MapDelete("/recetas/{clave}", (string clave) =>
{
    int quitadas = recetas.RemoveAll(r => r.Clave == clave);
    return quitadas == 0 ? Results.NotFound() : Results.NoContent();
});

app.Run();

record Receta(string Clave, string Nombre, int Minutos);
~~~

Todo programa de ASP.NET Core sigue el mismo orden:

1. **Preparar**: `builder` reúne la configuración y los servicios.
2. **Construir**: `builder.Build()` crea la aplicación.
3. **Apuntar las rutas**: `app.MapGet`, `app.MapPost`...
4. **Arrancar**: `app.Run()`, siempre la última instrucción.

A este estilo se le llama **API mínima** (minimal API).

## De dónde salen los datos
ASP.NET Core mira los parámetros de tu función y busca cada uno en su sitio:

| Origen | Ejemplo | Cómo lo pides |
| --- | --- | --- |
| Ruta | `/recetas/arepa` con `/recetas/{clave}` | `string clave`, con el **mismo nombre** |
| Query | `/recetas?maximo=30` | `int? maximo`, opcional por el `?` |
| Cuerpo JSON | Un POST con `{"nombre": "..."}` | Un record: `NuevaReceta datos` |
| Servicios | Lo registrado en `builder.Services` | Su interfaz: `IRelojes relojes` |

Convierte los tipos solo. Si la función pide un `int` y llega "abc", responde 400 sin ejecutar tu código. Puedes ser más estricto con `{id:int}`: si no es un número, la ruta no coincide y responde 404.

## Elegir la respuesta
Si devuelves un objeto, sale en JSON con código 200. Para elegir otro código usa **Results**:

| Código | Método | Cuándo |
| --- | --- | --- |
| 200 | `Results.Ok(dato)` | Aquí tienes lo que pediste. |
| 201 | `Results.Created(direccion, dato)` | He creado algo, y está en esa dirección. |
| 204 | `Results.NoContent()` | Hecho, no hay nada que enseñar. |
| 400 | `Results.BadRequest(mensaje)` | Lo que enviaste está mal. |
| 404 | `Results.NotFound()` | Eso no existe. |

Si se te escapa una excepción, el cliente recibe un 500: "el servidor se ha roto".

### Buscar uno
El patrón se repite en todas las APIs: buscas con `FirstOrDefault`, que da **null** si no hay nada; si es null, respondes 404; si no, 200 con el dato. Devolver null con un 200 confunde a quien usa tu API.

### Crear uno
1. Recibe un record con **solo** lo que el cliente puede enviar. El Id lo pone el servidor.
2. Valida, y si algo falla, responde 400 y sal con `return`.
3. Crea el objeto y guárdalo.
4. Responde 201 con la dirección y el objeto.

Que la página web ya valide no basta: cualquiera puede llamar a tu API directamente.

## Probar tu API
Un GET se prueba en el navegador. Para los demás, usa una herramienta como Postman o la terminal. En PowerShell:

~~~
Invoke-RestMethod http://localhost:5132/recetas
Invoke-RestMethod http://localhost:5132/recetas/arepa -Method Delete
Invoke-RestMethod http://localhost:5132/libros -Method Post -ContentType "application/json" -Body '{"nombre":"Momo"}'
~~~

La tercera línea enseña cómo se envía un JSON a una ruta POST, en este caso la de una API de libros. Cambia el puerto por el tuyo. Si la respuesta es 400 o 404, PowerShell la muestra en rojo: es lo que esperabas, no un fallo de la terminal.

## Inyección de dependencias
Si la ruta hace todo el trabajo, crece hasta ser ilegible y no se puede probar. La solución es mover la lógica a un **servicio** y **pedirlo** como parámetro. ASP.NET Core lo crea y te lo entrega.

~~~
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddTransient<IMoneda, MonedaTrucada>();
var app = builder.Build();

app.MapGet("/lanzar", (IMoneda moneda) => new { resultado = moneda.Lanzar() });

app.Run();

interface IMoneda
{
    string Lanzar();
}

class MonedaTrucada : IMoneda
{
    public string Lanzar() => "cara";
}
~~~

Son tres pasos: el **contrato** (la interfaz) y la clase que lo cumple, el **registro** en `builder.Services` y el **uso**, pidiendo la interfaz. Mañana cambias `MonedaTrucada` por `MonedaReal` en una sola línea.

| Registro | Cuántos objetos crea | Para qué |
| --- | --- | --- |
| `AddScoped` | Uno por petición | Lo habitual: servicios que usan la base de datos |
| `AddSingleton` | Uno para toda la aplicación | Cachés y cosas sin datos de usuario |
| `AddTransient` | Uno cada vez que se pide | Objetos pequeños sin estado |

Los servicios también pueden pedir otros servicios en su constructor. No guardes un servicio scoped dentro de un singleton: viviría más de lo que debe.

## Controladores: el otro estilo
En muchas empresas verás **controladores**: clases que agrupan las rutas de un tema.

~~~
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class MonedasController(IMoneda moneda) : ControllerBase
{
    [HttpGet("{veces:int}")]
    public ActionResult<List<string>> Lanzar(int veces)
    {
        if (veces > 10)
        {
            return BadRequest("Como mucho 10");
        }
        return Enumerable.Range(0, veces).Select(_ => moneda.Lanzar()).ToList();
    }
}

public interface IMoneda { string Lanzar(); }
~~~

Las ideas son las mismas: ruta, parámetros, códigos e inyección, esta vez en el constructor. Para usarlos, añade `builder.Services.AddControllers()` antes de Build y `app.MapControllers()` después. `[controller]` se cambia por el nombre de la clase sin "Controller": aquí, `/api/Monedas`.

Microsoft recomienda las APIs mínimas para proyectos nuevos. Los controladores siguen siendo válidos y muy comunes.

## Configuración y secretos
Lo que cambia entre tu PC y el servidor no se escribe en el código. Va en `appsettings.json`:

~~~
{
  "Tienda": { "Moneda": "EUR", "MaximoPorPedido": 20 }
}
~~~

Se lee con dos puntos entre los niveles:

~~~
var builder = WebApplication.CreateBuilder(args);
string moneda = builder.Configuration["Tienda:Moneda"] ?? "USD";
int maximo = builder.Configuration.GetValue("Tienda:MaximoPorPedido", 10);
Console.WriteLine($"{moneda} {maximo}");
~~~

Ese archivo va a git, así que **nunca** pongas ahí contraseñas ni claves. En tu PC usa **user-secrets**, que las guarda en tu carpeta de usuario, fuera del proyecto:

~~~
dotnet user-secrets init
dotnet user-secrets set "Correo:Clave" "mi-clave-de-prueba"
dotnet user-secrets list
~~~

El código la lee igual: `builder.Configuration["Correo:Clave"]`. Dos avisos: no están cifradas, y solo se cargan en el entorno de desarrollo. En el servidor se usan **variables de entorno**, con dos guiones bajos en lugar de los dos puntos (`Correo__Clave`), o un almacén de secretos como Azure Key Vault.

La última fuente gana: las variables de entorno pisan a user-secrets, y estos pisan a `appsettings.json`.
