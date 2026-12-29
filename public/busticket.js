// El código de BusTicket (.NET 10), el proyecto de la ruta "Listo para aplicar". Cada entrega usa parte de estos archivos.
// Son textos que se muestran y se descargan: Forja no los ejecuta. Los cambios entre entregas están en visual-lista.js y en entregas.js (semana 3).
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
            if (string.IsNullOrWhiteSpace(datos.Pasajero) || datos.Pasajero.Length > 100) return Results.BadRequest("El nombre debe tener entre 1 y 100 caracteres.");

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
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;
using Npgsql;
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
            db.Usuarios.Add(new Usuario { Correo = correo, ClaveHash = BC.HashPassword(datos.Clave, workFactor: 12) });
            // El índice único decide: así dos registros a la vez no crean dos cuentas ni un error 500.
            try { await db.SaveChangesAsync(); }
            catch (DbUpdateException e) when (e.InnerException is PostgresException { SqlState: PostgresErrorCodes.UniqueViolation })
            {
                return Results.Conflict("No se pudo crear la cuenta.");
            }
            return Results.Created();
        }).RequireRateLimiting("acceso");

        app.MapPost("/login", async (Credenciales datos, BusContext db, HttpContext http) =>
        {
            string correo = datos.Correo.Trim().ToLowerInvariant();
            var usuario = await db.Usuarios.SingleOrDefaultAsync(u => u.Correo == correo);
            bool coincide = BC.Verify(datos.Clave, usuario?.ClaveHash ?? HashFalso);
            if (usuario is null || !coincide) return Results.Unauthorized();

            Claim[] datosSesion = [new(ClaimTypes.Name, usuario.Correo), new(ClaimTypes.Role, usuario.Rol)];
            await http.SignInAsync("Cookies", new ClaimsPrincipal(new ClaimsIdentity(datosSesion, "Cookies")));
            return Results.NoContent();
        }).RequireRateLimiting("acceso");

        app.MapPost("/logout", async (HttpContext http) =>
        {
            await http.SignOutAsync("Cookies");
            return Results.NoContent();
        });
    }

    // La cookie no se fía de lo que era cierto al entrar: la cuenta debe existir y conservar su rol.
    public static async Task RevisarSesion(CookieValidatePrincipalContext sesion)
    {
        var db = sesion.HttpContext.RequestServices.GetRequiredService<BusContext>();
        string? correo = sesion.Principal?.Identity?.Name, rol = sesion.Principal?.FindFirstValue(ClaimTypes.Role);
        if (await db.Usuarios.AnyAsync(u => u.Correo == correo && u.Rol == rol)) return;
        sesion.RejectPrincipal();
        await sesion.HttpContext.SignOutAsync("Cookies");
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
        // Si al JSON le falta un campo o trae null, responde 400 en vez de llegar a tu código.
        servicios.ConfigureHttpJsonOptions(o =>
        {
            o.SerializerOptions.RespectNullableAnnotations = true;
            o.SerializerOptions.RespectRequiredConstructorParameters = true;
        });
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
    'Limites.cs': `using System.Threading.RateLimiting;

public static class Limites
{
    public static void AddLimites(this IServiceCollection servicios, IConfiguration ajustes)
    {
        servicios.AddRateLimiter(o =>
        {
            o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
            // Registro y entrada: 10 intentos por minuto desde cada dirección IP.
            o.AddPolicy("acceso", http => PorMinuto(http.Connection.RemoteIpAddress?.ToString(), ajustes.GetValue("Limites:Acceso", 10)));
        });
    }

    static RateLimitPartition<string> PorMinuto(string? quien, int maximo) =>
        RateLimitPartition.GetFixedWindowLimiter(quien ?? "desconocido", _ => new() { PermitLimit = maximo, Window = TimeSpan.FromMinutes(1) });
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
        }).RequireAuthorization("cliente").RequireRateLimiting("asistente");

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
        }).RequireAuthorization("cliente").RequireRateLimiting("asistente");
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
    'Reglas.cs': `using System.Text;

// Reglas puras: reciben datos y responden sí o no. Al no tocar la base de datos, se prueban en milisegundos.
public static class Reglas
{
    public static bool ViajeValido(NuevoViaje viaje) => viaje.Precio > 0 && viaje.Puestos is >= 1 and <= 60;

    // bcrypt solo mira los primeros 72 bytes: mejor rechazar una clave más larga que cortarla en silencio.
    public static bool ClaveValida(string clave) => clave.Length >= 12 && Encoding.UTF8.GetByteCount(clave) <= 72;
}
`,
    'BusTicket.Tests/ReglasTests.cs': `public class ReglasTests
{
    [Theory]
    [InlineData(50000, 1, true)]
    [InlineData(50000, 60, true)]
    [InlineData(50000, 0, false)]
    [InlineData(50000, 61, false)]
    [InlineData(0, 20, false)]
    public void Un_viaje_necesita_precio_y_entre_1_y_60_puestos(int precio, int puestos, bool esperado)
    {
        var viaje = new NuevoViaje(1, DateTime.UtcNow, precio, puestos);

        Assert.Equal(esperado, Reglas.ViajeValido(viaje));
    }

    [Fact]
    public void Una_clave_de_12_caracteres_vale_y_una_de_11_no()
    {
        Assert.True(Reglas.ClaveValida("doce letras."));
        Assert.False(Reglas.ClaveValida("once letras"));
    }

    [Fact]
    public void El_limite_de_bcrypt_se_cuenta_en_bytes()
    {
        Assert.True(Reglas.ClaveValida(new string('a', 72)));
        Assert.False(Reglas.ClaveValida(new string('ñ', 37))); // 37 letras, pero 74 bytes
    }
}
`,
    'BusTicket.Tests/ApiDePrueba.cs': `using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Testcontainers.PostgreSql;

// Arranca la API completa en memoria, con un PostgreSQL de usar y tirar en Docker.
public class ApiDePrueba : WebApplicationFactory<Program>, IAsyncLifetime
{
    readonly PostgreSqlContainer postgres = new PostgreSqlBuilder("postgres:17").Build();

    protected override void ConfigureWebHost(IWebHostBuilder web)
    {
        // Con un entorno propio no se leen tus user-secrets ni se siembran los datos de práctica.
        web.UseEnvironment("Pruebas");
        web.UseSetting("ConnectionStrings:Bus", postgres.GetConnectionString());
        web.UseSetting("Limites:Acceso", "1000"); // el límite tiene su propia prueba
    }

    public async Task InitializeAsync()
    {
        await postgres.StartAsync();
        await ConBase(db => db.Database.MigrateAsync());
    }

    public async Task ConBase(Func<BusContext, Task> accion)
    {
        using var ambito = Services.CreateScope();
        await accion(ambito.ServiceProvider.GetRequiredService<BusContext>());
    }

    // Cada prueba crea su propio viaje: así no dependen unas de otras.
    public async Task<int> CrearViaje(int libres)
    {
        var viaje = new Viaje
        {
            Ruta = new Ruta { Origen = $"Origen {Guid.NewGuid()}", Destino = "Pasto" },
            Salida = DateTime.UtcNow.AddDays(1), Precio = 50000, Libres = libres,
        };
        await ConBase(db => { db.Viajes.Add(viaje); return db.SaveChangesAsync(); });
        return viaje.Id;
    }

    async Task IAsyncLifetime.DisposeAsync()
    {
        await base.DisposeAsync();
        await postgres.DisposeAsync();
    }
}
`,
    'BusTicket.Tests/ApiTests.cs': `using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Hosting;
using Microsoft.EntityFrameworkCore;

public class ApiTests(ApiDePrueba api) : IClassFixture<ApiDePrueba>
{
    [Fact]
    public async Task El_listado_trae_los_viajes_y_rechaza_la_pagina_0()
    {
        int id = await api.CrearViaje(libres: 5);
        var cliente = api.CreateClient();

        var viajes = await cliente.GetFromJsonAsync<List<ViajeDto>>("/viajes");
        var mala = await cliente.GetAsync("/viajes?pagina=0");

        Assert.Contains(viajes!, v => v.Id == id && v.Libres == 5);
        Assert.Equal(HttpStatusCode.BadRequest, mala.StatusCode);
    }

    [Fact]
    public async Task Con_2_puestos_y_50_compras_a_la_vez_se_venden_2()
    {
        int id = await api.CrearViaje(libres: 2);
        var cliente = await Entrar("cliente");

        var respuestas = await Task.WhenAll(Enumerable.Range(1, 50)
            .Select(n => cliente.PostAsJsonAsync($"/viajes/{id}/tiquetes", new NuevoTiquete($"Pasajero {n}"))));

        Assert.Equal(2, respuestas.Count(r => r.StatusCode == HttpStatusCode.Created));
        Assert.Equal(48, respuestas.Count(r => r.StatusCode == HttpStatusCode.Conflict));
        await api.ConBase(async db =>
        {
            Assert.Equal(2, await db.Tiquetes.CountAsync(t => t.ViajeId == id));
            Assert.Equal(0, (await db.Viajes.SingleAsync(v => v.Id == id)).Libres);
        });
    }

    [Fact]
    public async Task Crear_un_viaje_exige_sesion_y_rol_de_administrador()
    {
        int rutaId = 0;
        int viajeId = await api.CrearViaje(libres: 1);
        await api.ConBase(async db => rutaId = (await db.Viajes.SingleAsync(v => v.Id == viajeId)).RutaId);
        var viaje = new NuevoViaje(rutaId, DateTime.UtcNow.AddDays(2), 45000, 20);

        var sinSesion = await api.CreateClient().PostAsJsonAsync("/viajes", viaje);
        var comoCliente = await (await Entrar("cliente")).PostAsJsonAsync("/viajes", viaje);
        var comoAdmin = await (await Entrar("admin")).PostAsJsonAsync("/viajes", viaje);

        Assert.Equal(HttpStatusCode.Unauthorized, sinSesion.StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, comoCliente.StatusCode);
        Assert.Equal(HttpStatusCode.Created, comoAdmin.StatusCode);
    }

    [Fact]
    public async Task Comprar_exige_sesion_y_no_pasa_de_5_tiquetes_por_viaje()
    {
        int id = await api.CrearViaje(libres: 30);
        var cliente = await Entrar("cliente");
        var datos = new NuevoTiquete("Ana");

        var sinSesion = await api.CreateClient().PostAsJsonAsync($"/viajes/{id}/tiquetes", datos);
        var compras = await Task.WhenAll(Enumerable.Range(1, 10).Select(_ => cliente.PostAsJsonAsync($"/viajes/{id}/tiquetes", datos)));

        Assert.Equal(HttpStatusCode.Unauthorized, sinSesion.StatusCode);
        Assert.Equal(5, compras.Count(r => r.StatusCode == HttpStatusCode.Created));
        await api.ConBase(async db => Assert.Equal(25, (await db.Viajes.SingleAsync(v => v.Id == id)).Libres));
    }

    [Fact]
    public async Task La_sesion_deja_de_valer_si_cambia_el_rol_o_al_salir()
    {
        var admin = await Entrar("admin");
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync("/viajes", new NuevoViaje(1, DateTime.UtcNow, 0, 0))).StatusCode);
        await api.ConBase(db => db.Usuarios.Where(u => u.Rol == "admin").ExecuteUpdateAsync(s => s.SetProperty(u => u.Rol, "cliente")));
        Assert.Equal(HttpStatusCode.Unauthorized, (await admin.PostAsJsonAsync("/viajes", new NuevoViaje(1, DateTime.UtcNow, 0, 0))).StatusCode);

        var cliente = await Entrar("cliente");
        await cliente.PostAsync("/logout", null);
        Assert.Equal(HttpStatusCode.Unauthorized, (await cliente.PostAsJsonAsync("/viajes/1/tiquetes", new NuevoTiquete("Ana"))).StatusCode);
    }

    [Fact]
    public async Task Los_datos_incompletos_o_repetidos_no_dan_error_500()
    {
        var cliente = api.CreateClient();
        var datos = new Credenciales($"{Guid.NewGuid()}@ejemplo.test", "una clave de prueba");

        var vacio = await cliente.PostAsJsonAsync("/login", new { });
        var registros = await Task.WhenAll(Enumerable.Range(1, 5).Select(_ => cliente.PostAsJsonAsync("/registro", datos)));

        Assert.Equal(HttpStatusCode.BadRequest, vacio.StatusCode);
        Assert.Equal(1, registros.Count(r => r.StatusCode == HttpStatusCode.Created));
        Assert.Equal(4, registros.Count(r => r.StatusCode == HttpStatusCode.Conflict));
    }

    [Fact]
    public async Task El_cuarto_intento_de_entrar_se_frena_si_el_limite_es_3()
    {
        var cliente = api.WithWebHostBuilder(web => web.UseSetting("Limites:Acceso", "3")).CreateClient();
        var codigos = new List<HttpStatusCode>();
        for (int i = 0; i < 4; i++) codigos.Add((await cliente.PostAsJsonAsync("/login", new Credenciales("nadie@ejemplo.test", "clave equivocada"))).StatusCode);

        Assert.Equal([HttpStatusCode.Unauthorized, HttpStatusCode.Unauthorized, HttpStatusCode.Unauthorized, HttpStatusCode.TooManyRequests], codigos);
    }

    // Se registra y entra de verdad: el cliente de prueba guarda la cookie como un navegador.
    async Task<HttpClient> Entrar(string rol)
    {
        var cliente = api.CreateClient();
        var datos = new Credenciales($"{Guid.NewGuid()}@ejemplo.test", "una clave de prueba");
        (await cliente.PostAsJsonAsync("/registro", datos)).EnsureSuccessStatusCode();
        await api.ConBase(db => db.Usuarios.Where(u => u.Correo == datos.Correo)
            .ExecuteUpdateAsync(s => s.SetProperty(u => u.Rol, rol)));
        (await cliente.PostAsJsonAsync("/login", datos)).EnsureSuccessStatusCode();
        return cliente;
    }
}
`,
    'Salud.cs': `public static class Salud
{
    // Responde 200 solo si la API llega a la base de datos. No cuenta por qué falla.
    public static void MapSalud(this WebApplication app) =>
        app.MapGet("/salud", async (BusContext db, CancellationToken corte) =>
            await db.Database.CanConnectAsync(corte) ? Results.Ok("bien") : Results.StatusCode(StatusCodes.Status503ServiceUnavailable));
}
`,
    'Dockerfile': `# 1. Compila con el SDK. Primero solo el .csproj: si no cambian los paquetes, Docker reutiliza esa capa.
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS compila
WORKDIR /src
COPY BusTicket.csproj ./
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /app --no-restore

# 2. Empaqueta las migraciones en un programa que se ejecuta una vez y termina.
FROM compila AS empaqueta
RUN dotnet tool install dotnet-ef --tool-path /herramientas --version "10.0.*"
RUN /herramientas/dotnet-ef migrations bundle -o /migrar

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS migraciones
WORKDIR /app
COPY --from=empaqueta /migrar ./migrar
USER $APP_UID
ENTRYPOINT ["./migrar"]

# 3. La imagen de la API va la última: es la que se construye si no eliges otra. No lleva SDK ni código fuente.
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS api
WORKDIR /app
COPY --from=compila /app .
USER $APP_UID
EXPOSE 8080
ENTRYPOINT ["dotnet", "BusTicket.dll"]
`,
    '.dockerignore': `**/bin
**/obj
.git
.github
.env
BusTicket.Tests
`,
    'compose.yaml': `services:
  api:
    build:
      context: .
      target: api
    ports:
      - "127.0.0.1:8080:8080"
    environment:
      ASPNETCORE_ENVIRONMENT: Development
      ConnectionStrings__Bus: Host=db;Database=bus;Username=postgres;Password=\${POSTGRES_PASSWORD:?Falta en .env}
      ConnectionStrings__Redis: redis:6379
    depends_on:
      migraciones:
        condition: service_completed_successfully
      redis:
        condition: service_started

  migraciones:
    build:
      context: .
      target: migraciones
    environment:
      ConnectionStrings__Bus: Host=db;Database=bus;Username=postgres;Password=\${POSTGRES_PASSWORD:?Falta en .env}
    depends_on:
      db:
        condition: service_healthy

  db:
    image: postgres:17
    environment:
      POSTGRES_DB: bus
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:?Falta en .env}
    volumes:
      - datos:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d bus"]
      interval: 3s
      retries: 20

  redis:
    image: redis:7

volumes:
  datos:
`,
    '.github/workflows/ci.yml': `name: CI

on: push

# El trabajo solo necesita leer el código.
permissions:
  contents: read

jobs:
  pruebas:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-dotnet@v6
        with:
          dotnet-version: "10.0.x"
      - run: dotnet test BusTicket.Tests -c Release
      - run: docker build -t busticket .
      - run: docker build --target migraciones -t busticket-migraciones .
`,
  };
  if (typeof module !== 'undefined') module.exports = archivos;
  else window.busTicket = archivos;
})();
