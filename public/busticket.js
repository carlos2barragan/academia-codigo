// El código de BusTicket (.NET 10), el proyecto de la ruta "Listo para aplicar". Cada lección entrega parte de estos archivos.
// Son textos que se muestran y se descargan: Forja no los ejecuta. Los cambios entre entregas están en visual-lista.js.
(() => {
  'use strict';
  const archivos = {
    'Program.cs': String.raw`using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<BusContext>(o => o.UseNpgsql(builder.Configuration.GetConnectionString("Bus")));
var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    using var scope = app.Services.CreateScope();
    Semilla.Sembrar(scope.ServiceProvider.GetRequiredService<BusContext>());
}

app.MapCompras();
app.Run();
`,
    'Modelo.cs': String.raw`using Microsoft.EntityFrameworkCore;

public class Ruta
{
    public int Id { get; set; }
    public required string Origen { get; set; }
    public required string Destino { get; set; }
}

public class Viaje
{
    public int Id { get; set; }
    public int RutaId { get; set; }
    public Ruta Ruta { get; set; } = null!;
    public DateTime Salida { get; set; }
    public int Precio { get; set; }
    public int Libres { get; set; }
}

public class Tiquete
{
    public int Id { get; set; }
    public int ViajeId { get; set; }
    public required string Pasajero { get; set; }
}

public class BusContext(DbContextOptions<BusContext> options) : DbContext(options)
{
    public DbSet<Ruta> Rutas => Set<Ruta>();
    public DbSet<Viaje> Viajes => Set<Viaje>();
    public DbSet<Tiquete> Tiquetes => Set<Tiquete>();

    protected override void OnModelCreating(ModelBuilder modelo)
    {
        modelo.Entity<Ruta>().HasIndex(r => new { r.Origen, r.Destino }).IsUnique();
        modelo.Entity<Tiquete>().HasOne<Viaje>().WithMany().HasForeignKey(t => t.ViajeId);
    }
}
`,
    'Compras.cs': String.raw`using Microsoft.EntityFrameworkCore;

public record NuevoTiquete(string Pasajero);

public static class Compras
{
    public static void MapCompras(this WebApplication app)
    {
        app.MapPost("/viajes/{id:int}/tiquetes", async (int id, NuevoTiquete datos, BusContext db) =>
        {
            if (string.IsNullOrWhiteSpace(datos.Pasajero)) return Results.BadRequest("Falta el pasajero.");

            await using var tx = await db.Database.BeginTransactionAsync();
            int cambiados = await db.Viajes
                .Where(v => v.Id == id && v.Libres > 0)
                .ExecuteUpdateAsync(s => s.SetProperty(v => v.Libres, v => v.Libres - 1));
            if (cambiados == 0) return Results.Conflict("No quedan puestos en ese viaje.");

            var tiquete = new Tiquete { ViajeId = id, Pasajero = datos.Pasajero.Trim() };
            db.Tiquetes.Add(tiquete);
            await db.SaveChangesAsync();
            await tx.CommitAsync();
            return Results.Created($"/tiquetes/{tiquete.Id}", new { tiquete.Id });
        });
    }
}
`,
    'Semilla.cs': String.raw`public static class Semilla
{
    // Datos de práctica. Si ya hay rutas, no hace nada.
    public static void Sembrar(BusContext db)
    {
        if (db.Rutas.Any()) return;
        var rutas = new[]
        {
            new Ruta { Origen = "Bogotá", Destino = "Medellín" },
            new Ruta { Origen = "Cali", Destino = "Pasto" },
            new Ruta { Origen = "Bogotá", Destino = "Tunja" },
        };
        var salida = new DateTime(2027, 2, 1, 11, 0, 0, DateTimeKind.Utc);
        for (int i = 0; i < 30; i++)
        {
            db.Viajes.Add(new Viaje { Ruta = rutas[i % 3], Salida = salida.AddHours(i), Precio = 40000 + i * 1000, Libres = 1 + i % 20 });
        }
        db.SaveChanges();
    }
}
`,
    'Viajes.cs': String.raw`using Microsoft.EntityFrameworkCore;

public record ViajeDto(int Id, string Origen, string Destino, DateTime Salida, int Precio, int Libres);

public static class Viajes
{
    const int PorPagina = 20;

    public static void MapViajes(this WebApplication app)
    {
        app.MapGet("/viajes", async (BusContext db, int pagina = 1) =>
        {
            if (pagina is < 1 or > 1000) return Results.BadRequest("La página debe estar entre 1 y 1000.");
            var viajes = await db.Viajes
                .OrderBy(v => v.Salida).ThenBy(v => v.Id)
                .Skip((pagina - 1) * PorPagina)
                .Take(PorPagina)
                .Select(v => new ViajeDto(v.Id, v.Ruta.Origen, v.Ruta.Destino, v.Salida, v.Precio, v.Libres))
                .ToListAsync();
            return Results.Ok(viajes);
        });
    }
}
`,
    'Acceso.cs': String.raw`public record NuevoViaje(int RutaId, DateTime Salida, int Precio, int Puestos);

public static class Acceso
{
    public static void AddAcceso(this IServiceCollection servicios)
    {
        servicios.AddAuthentication("Bearer").AddJwtBearer();
        servicios.AddAuthorizationBuilder()
            .AddPolicy("admin", p => p.AddAuthenticationSchemes("Bearer").RequireRole("admin"));
    }

    public static void MapAcceso(this WebApplication app)
    {
        app.MapPost("/viajes", async (NuevoViaje datos, BusContext db) =>
        {
            if (datos.Precio <= 0 || datos.Puestos is < 1 or > 60) return Results.BadRequest("Revisa el precio y los puestos.");
            if (await db.Rutas.FindAsync(datos.RutaId) is null) return Results.BadRequest("Esa ruta no existe.");
            var viaje = new Viaje { RutaId = datos.RutaId, Salida = datos.Salida.ToUniversalTime(), Precio = datos.Precio, Libres = datos.Puestos };
            db.Viajes.Add(viaje);
            await db.SaveChangesAsync();
            return Results.Created($"/viajes/{viaje.Id}", new { viaje.Id });
        })
        .RequireAuthorization("admin")
        .WithSummary("Crea un viaje (solo administradores)")
        .Produces(StatusCodes.Status201Created)
        .Produces(StatusCodes.Status401Unauthorized)
        .Produces(StatusCodes.Status403Forbidden);
    }
}
`,
    'Cuentas.cs': String.raw`using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authentication;
using Microsoft.EntityFrameworkCore;
using BC = BCrypt.Net.BCrypt;

public class Usuario
{
    public int Id { get; set; }
    public required string Correo { get; set; }
    public required string ClaveHash { get; set; }
    public string Rol { get; set; } = "cliente";
}

public record Credenciales(string Correo, string Clave);

public static class Cuentas
{
    // Si el correo no existe, se compara igual: así la respuesta tarda lo mismo y no revela quién está registrado.
    static readonly string HashFalso = BC.HashPassword("nadie usa esta clave", workFactor: 12);

    public static void MapCuentas(this WebApplication app)
    {
        app.MapPost("/registro", async (Credenciales datos, BusContext db) =>
        {
            string correo = datos.Correo.Trim().ToLowerInvariant();
            // bcrypt solo mira los primeros 72 bytes: mejor rechazar una clave más larga que cortarla en silencio.
            if (!correo.Contains('@') || datos.Clave.Length < 12 || Encoding.UTF8.GetByteCount(datos.Clave) > 72)
                return Results.BadRequest("Revisa el correo. La clave debe tener entre 12 caracteres y 72 bytes.");
            if (await db.Usuarios.AnyAsync(u => u.Correo == correo)) return Results.Conflict("No se pudo crear la cuenta.");
            db.Usuarios.Add(new Usuario { Correo = correo, ClaveHash = BC.HashPassword(datos.Clave, workFactor: 12) });
            await db.SaveChangesAsync();
            return Results.Created();
        });

        app.MapPost("/login", async (Credenciales datos, BusContext db, HttpContext http) =>
        {
            string correo = datos.Correo.Trim().ToLowerInvariant();
            var usuario = await db.Usuarios.SingleOrDefaultAsync(u => u.Correo == correo);
            bool coincide = BC.Verify(datos.Clave, usuario?.ClaveHash ?? HashFalso);
            if (usuario is null || !coincide) return Results.Unauthorized();

            Claim[] datosSesion = [new(ClaimTypes.Name, usuario.Correo), new(ClaimTypes.Role, usuario.Rol)];
            await http.SignInAsync("Cookies", new ClaimsPrincipal(new ClaimsIdentity(datosSesion, "Cookies")));
            return Results.NoContent();
        });
    }
}
`,
    'Proteccion.cs': String.raw`public static class Proteccion
{
    public static void AddProteccion(this IServiceCollection servicios)
    {
        servicios.AddCors(o => o.AddDefaultPolicy(p => p
            .WithOrigins("http://localhost:5173")
            .WithMethods("GET", "POST")
            .WithHeaders("content-type")
            .AllowCredentials()));
    }

    public static void UseProteccion(this WebApplication app)
    {
        if (!app.Environment.IsDevelopment())
        {
            app.UseHsts();
            app.UseHttpsRedirection();
        }
        app.Use(async (http, siguiente) =>
        {
            http.Response.Headers.ContentSecurityPolicy = "default-src 'self'; frame-ancestors 'none'";
            http.Response.Headers.XContentTypeOptions = "nosniff";
            await siguiente(http);
        });
        app.UseCors();
    }
}
`,
    'Rutas.cs': String.raw`using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Distributed;
using Npgsql;

public record NuevaRuta(string Origen, string Destino);

public static class Rutas
{
    const string Clave = "rutas:v1";

    public static void MapRutas(this WebApplication app)
    {
        app.MapGet("/rutas", async (BusContext db, IDistributedCache cache, HttpContext http) =>
        {
            string? json = await cache.GetStringAsync(Clave);
            if (json is null)
            {
                var rutas = await db.Rutas.AsNoTracking().OrderBy(r => r.Origen).ThenBy(r => r.Destino).ToListAsync();
                json = JsonSerializer.Serialize(rutas, JsonSerializerOptions.Web);
                await cache.SetStringAsync(Clave, json, new DistributedCacheEntryOptions { AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10) });
            }

            string etag = $"\"{Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(json)))[..16]}\"";
            http.Response.Headers.ETag = etag;
            http.Response.Headers.CacheControl = "public, no-cache";
            if (http.Request.Headers.IfNoneMatch == etag) return Results.StatusCode(StatusCodes.Status304NotModified);
            return Results.Text(json, "application/json");
        });

        app.MapPost("/rutas", async (NuevaRuta datos, BusContext db, IDistributedCache cache) =>
        {
            if (string.IsNullOrWhiteSpace(datos.Origen) || string.IsNullOrWhiteSpace(datos.Destino)) return Results.BadRequest("Faltan datos.");
            var ruta = new Ruta { Origen = datos.Origen.Trim(), Destino = datos.Destino.Trim() };
            db.Rutas.Add(ruta);
            try { await db.SaveChangesAsync(); }
            catch (DbUpdateException e) when (e.InnerException is PostgresException { SqlState: PostgresErrorCodes.UniqueViolation })
            {
                return Results.Conflict("Esa ruta ya existe.");
            }
            await cache.RemoveAsync(Clave);
            return Results.Created($"/rutas/{ruta.Id}", new { ruta.Id });
        }).RequireAuthorization("admin");
    }
}
`,
    'Asistente.cs': String.raw`using System.ComponentModel;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.AI;

public record Pregunta(string Texto);
public record Busqueda(string? Origen, string? Destino);

public static class Asistente
{
    const string Normas = "Ayudas a buscar viajes de bus. Usa la herramienta y no inventes horarios ni precios.";

    public static void MapAsistente(this WebApplication app)
    {
        // Salida estructurada: de una frase a un objeto con los campos que esperas.
        app.MapPost("/asistente/busqueda", async (Pregunta p, IChatClient ia, CancellationToken corte) =>
        {
            if (NoVale(p)) return Results.BadRequest("Escribe entre 1 y 500 caracteres.");
            var r = await ia.GetResponseAsync<Busqueda>($"Extrae origen y destino de este texto: {p.Texto}", cancellationToken: corte);
            return r.TryGetResult(out var busqueda) ? Results.Ok(busqueda) : Results.UnprocessableEntity("No entendí la búsqueda.");
        }).RequireAuthorization("cliente");

        // Function calling y streaming: el modelo pide los datos, tu código los busca y la respuesta llega por partes.
        app.MapPost("/asistente", (Pregunta p, IChatClient ia, BusContext db, CancellationToken corte) =>
        {
            if (NoVale(p)) return Results.BadRequest("Escribe entre 1 y 500 caracteres.");

            [Description("Busca viajes con puestos libres entre dos ciudades")]
            async Task<List<ViajeDto>> BuscarViajes(string origen, string destino) => await db.Viajes
                .Where(v => v.Ruta.Origen == origen && v.Ruta.Destino == destino && v.Libres > 0)
                .OrderBy(v => v.Salida).Take(5)
                .Select(v => new ViajeDto(v.Id, v.Ruta.Origen, v.Ruta.Destino, v.Salida, v.Precio, v.Libres))
                .ToListAsync(corte);

            var opciones = new ChatOptions { Tools = [AIFunctionFactory.Create(BuscarViajes, "buscar_viajes")], MaxOutputTokens = 400 };
            List<ChatMessage> mensajes = [new(ChatRole.System, Normas), new(ChatRole.User, p.Texto)];
            var trozos = ia.GetStreamingResponseAsync(mensajes, opciones, corte).Select(t => t.Text).Where(t => t != "");
            return Results.ServerSentEvents(trozos);
        }).RequireAuthorization("cliente");
    }

    static bool NoVale(Pregunta p) => string.IsNullOrWhiteSpace(p.Texto) || p.Texto.Length > 500;
}
`,
    'ClienteDePrueba.cs': String.raw`using System.Runtime.CompilerServices;
using Microsoft.Extensions.AI;

// Imita a un modelo para practicar sin clave ni coste. Siempre "entiende" que buscas Bogotá → Medellín.
public class ClienteDePrueba : IChatClient
{
    public Task<ChatResponse> GetResponseAsync(IEnumerable<ChatMessage> mensajes, ChatOptions? opciones = null, CancellationToken corte = default)
    {
        const string json = """{"origen":"Bogotá","destino":"Medellín"}""";
        return Task.FromResult(new ChatResponse(new ChatMessage(ChatRole.Assistant, json)));
    }

    public async IAsyncEnumerable<ChatResponseUpdate> GetStreamingResponseAsync(IEnumerable<ChatMessage> mensajes, ChatOptions? opciones = null,
        [EnumeratorCancellation] CancellationToken corte = default)
    {
        bool hayDatos = mensajes.Any(m => m.Contents.OfType<FunctionResultContent>().Any());
        if (!hayDatos)
        {
            var datos = new Dictionary<string, object?> { ["origen"] = "Bogotá", ["destino"] = "Medellín" };
            yield return new ChatResponseUpdate(ChatRole.Assistant, [new FunctionCallContent("llamada-1", "buscar_viajes", datos)]);
            yield break;
        }
        foreach (string trozo in new[] { "Encontré ", "viajes ", "a Medellín." })
        {
            await Task.Delay(200, corte);
            yield return new ChatResponseUpdate(ChatRole.Assistant, trozo);
        }
    }

    public object? GetService(Type tipo, object? clave = null) => tipo.IsInstanceOfType(this) ? this : null;
    public void Dispose() { }
}
`,
  };
  if (typeof module !== 'undefined') module.exports = archivos;
  else window.busTicket = archivos;
})();
