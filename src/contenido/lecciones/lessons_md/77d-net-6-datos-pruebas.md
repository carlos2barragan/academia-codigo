---
id: l-net-datos
grupo: dotnet
min: 15
titulo: Entity Framework Core, pruebas con xUnit y publicar
resumen: Guardar datos de verdad con EF Core y migraciones, comprobar tu código con xUnit y preparar la aplicación para llevarla a un servidor.
practica: net-11, net-12
objetivos:
- Conectar una API con una base de datos SQLite usando EF Core.
- Consultar, añadir, cambiar y borrar filas de forma asíncrona.
- Crear y aplicar migraciones.
- Escribir pruebas con Fact y Theory.
- Publicar una aplicación de .NET.
clave:
- Una entidad es una fila, un DbSet es una tabla y el DbContext es la puerta a la base de datos.
- Filtra antes de ToListAsync, y no olvides SaveChangesAsync: sin él no se guarda nada.
- Una migración es un cambio de la base de datos escrito en código, y va a git.
- Una prueba prepara, ejecuta y comprueba; lo esperado va primero en Assert.Equal.
---
## Qué es un ORM
Una lista en memoria se borra al reiniciar el servidor. Los datos de verdad van a una base de datos, que habla **SQL**. **Entity Framework Core** (EF Core) es un **ORM**: traduce entre tus objetos de C# y las tablas.

| En C# | En la base de datos |
| --- | --- |
| Clase (entidad) | Tabla |
| Objeto | Fila |
| Propiedad | Columna |
| Propiedad `Id` | Clave primaria |
| LINQ | SELECT |

Un ORM te ahorra mucho trabajo, pero no te libra de saber SQL. Cuando una consulta vaya lenta, tendrás que mirar el SQL que genera.

## Instalarlo
EF Core funciona con SQL Server, PostgreSQL, SQLite y otras. **SQLite** guarda todo en un archivo y no necesita servidor: es ideal para aprender. En tu proyecto web:

~~~
dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version "10.0.*"
dotnet add package Microsoft.EntityFrameworkCore.Design --version "10.0.*"
dotnet tool install --global dotnet-ef --version "10.0.*"
~~~

La versión importa: con .NET 10 usa los paquetes 10. Si no la pones, NuGet busca la más nueva, que es para .NET 11, y da el error **NU1202**, "no es compatible con net10.0".

## Entidad, contexto y registro
~~~
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AgendaContext>(o => o.UseSqlite("Data Source=agenda.db"));
var app = builder.Build();

app.MapGet("/contactos/favoritos", async (AgendaContext db) =>
    await db.Contactos
        .Where(c => c.Favorito)
        .Take(20)
        .ToListAsync());

app.Run();

public class Contacto
{
    public int Id { get; set; }
    public required string Alias { get; set; }
    public bool Favorito { get; set; }
}

public class AgendaContext : DbContext
{
    public AgendaContext(DbContextOptions<AgendaContext> options) : base(options) { }

    public DbSet<Contacto> Contactos { get; set; }
}
~~~

- **Contacto** es la entidad. `required` obliga a dar un valor al crearla.
- **AgendaContext** hereda de `DbContext`. Los dos puntos significan "es un DbContext".
- Las **options** dicen qué base de datos usar. El constructor las recibe y se las pasa a la clase base. Aquí está en su forma larga. Con el constructor primario se escribe todo en la línea de la clase.
- **DbSet** es la tabla. Verás dos formas: `{ get; set; }` y `=> Set<Contacto>();`. Las dos valen.
- **AddDbContext** registra el contexto como servicio scoped: uno por petición. Después lo pides como parámetro.

## Leer, crear, cambiar y borrar
| Quiero | Código |
| --- | --- |
| Una fila por su Id | `await db.Contactos.FindAsync(id)` |
| La primera que cumple | `await db.Contactos.FirstOrDefaultAsync(c => ...)` |
| Una lista | `await db.Contactos.Where(...).ToListAsync()` |
| Contar | `await db.Contactos.CountAsync()` |
| Crear | `db.Contactos.Add(nuevo)` y guardar |
| Cambiar | Leer el objeto, cambiar su propiedad y guardar |
| Borrar | `db.Contactos.Remove(objeto)` y guardar |

Los tres últimos se quedan en memoria hasta que llamas a `await db.SaveChangesAsync()`. Esa línea envía todos los cambios juntos: o se guardan todos, o ninguno.

### Tres errores que cuestan caro
- **ToListAsync antes de Where.** Trae la tabla entera por la red y filtra en tu servidor. Va siempre **al final**.
- **Consultas dentro de un bucle.** Pedir los datos de cada cliente uno a uno son cientos de viajes. Se llama problema N+1. Pide lo relacionado de una vez con `Include`.
- **Vigilar lo que solo lees.** EF Core recuerda cada objeto por si lo cambias. En listados, añade `.AsNoTracking()` y gastará menos memoria.

EF Core envía los valores como **parámetros**, así que tus consultas LINQ están protegidas contra la inyección SQL.

## Migraciones
Tu clase y tu tabla deben coincidir. Una **migración** es un archivo que describe un cambio: "crea esta tabla", "añade esta columna". EF Core lo escribe comparando tus clases con la última migración.

~~~
dotnet ef migrations add CrearContactos
dotnet ef database update
~~~

1. La primera orden crea la carpeta `Migrations`. **Lee el archivo** antes de seguir: es código tuyo.
2. La segunda aplica los cambios pendientes a la base de datos.
3. Si cambias una clase, repite con otro nombre: `dotnet ef migrations add AgregarTelefono`.

Las migraciones van a git: así todo el equipo tiene la misma base de datos. Ten cuidado con las que borran columnas, porque los datos no vuelven. Para producción, `dotnet ef migrations script` genera el SQL y alguien lo revisa antes de aplicarlo.

## Pruebas con xUnit
Una **prueba unitaria** ejecuta un trozo pequeño de tu código y comprueba el resultado. Si alguien rompe algo dentro de seis meses, la prueba avisa. Las pruebas van en un proyecto aparte:

~~~
dotnet new classlib -n Tienda -f net10.0
dotnet new xunit -n Tienda.Tests -f net10.0
dotnet add Tienda.Tests reference Tienda
dotnet test Tienda.Tests
~~~

La tercera línea permite que las pruebas usen el código de Tienda. Para el reto te basta un proyecto `xunit`: pega tu solución en `UnitTest1.cs` y ejecuta `dotnet test`.

~~~
using Xunit;

public static class Clave
{
    public static bool EsSegura(string texto) => texto.Length >= 8 && texto.Any(char.IsDigit);
}

public class ClaveTests
{
    [Fact]
    public void EsSegura_LargaYConNumero_DaTrue()
    {
        // Preparar
        string texto = "girasol2026";

        // Ejecutar
        bool resultado = Clave.EsSegura(texto);

        // Comprobar
        Assert.True(resultado);
    }

    [Theory]
    [InlineData("corta1")]
    [InlineData("sinnumeros")]
    [InlineData("")]
    public void EsSegura_SiFaltaAlgo_DaFalse(string texto)
    {
        Assert.False(Clave.EsSegura(texto));
    }
}
~~~

- **[Fact]**: una prueba sin parámetros.
- **[Theory]**: la misma prueba con varios datos. Cada **[InlineData]** es un caso, y sus valores entran en los parámetros por orden. Puede haber varios parámetros, y uno de ellos suele ser el resultado esperado.
- El nombre cuenta qué se prueba, en qué situación y qué debe pasar. Cuando falle, sabrás qué se rompió sin abrir el archivo.

| Comprobación | Para qué |
| --- | --- |
| `Assert.Equal(esperado, real)` | Son iguales. Lo esperado va **primero**. |
| `Assert.True(x)` y `Assert.False(x)` | Una condición. |
| `Assert.Null(x)` y `Assert.NotNull(x)` | Hay o no hay valor. |
| `Assert.Contains(x, lista)` | Está en la lista. |
| `Assert.Throws<Error>(() => codigo)` | El código lanza justo ese error. |

En `Assert.Throws`, la flecha es necesaria: le entregas el código **sin ejecutar** y xUnit lo ejecuta mientras vigila. Si el método es async, usa `await Assert.ThrowsAsync`.

Prueba el caso normal, los **bordes** (cero, vacío, el máximo) y lo que debe fallar. En `[InlineData]` no puedes poner un `decimal`: usa enteros o conviértelo dentro de la prueba.

## Publicar
Con `dotnet run` trabajas en tu PC. Para un servidor, crea la versión final:

~~~
dotnet publish -c Release -o publicado
dotnet publicado/MiApi.dll
~~~

| Opción | Qué pasa |
| --- | --- |
| Normal | La carpeta es pequeña, pero el servidor necesita el runtime de .NET. |
| `--self-contained -r linux-x64` | Incluye el runtime. Pesa más y no hay que instalar nada. |
| Contenedor | Se empaqueta con Docker. Es lo más habitual en la nube. |

El destino puede ser Azure App Service, un contenedor en cualquier nube o un servidor propio. Antes de publicar, repasa:

1. `dotnet test` pasa entero.
2. No hay secretos en el código ni en `appsettings.json`.
3. La base de datos tiene las migraciones aplicadas.
4. La variable `ASPNETCORE_ENVIRONMENT` no vale `Development` en el servidor: ese entorno enseña detalles de los errores.

## Un proyecto para practicar
Haz una API de tareas o de gastos: rutas GET y POST, un servicio registrado con AddScoped, SQLite con EF Core, dos migraciones y cinco pruebas. Súbela a GitHub con un README. Es justo lo que suele pedir una prueba técnica para un puesto junior de .NET.
