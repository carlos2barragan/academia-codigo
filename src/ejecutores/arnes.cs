// Arnés de las pruebas de C#. Se compila aparte del código del estudiante (Solucion.dll) y lo llama desde fuera.
// Corre dentro del AppContainer: sin red ni archivos ajenos. Por eso las APIs se prueban con un servidor en memoria.
using System.Collections;
using System.Reflection;
using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.AspNetCore.Http.Features;

namespace Forja;

public record Respuesta(int Codigo, string Cuerpo, string Direccion)
{
    public JsonElement Json => JsonDocument.Parse(Cuerpo).RootElement;
}

public static partial class Arnes
{
    static readonly List<object[]> R = [];
    static Assembly Alumno => typeof(Forja.Marca).Assembly;

    public static void Check(string nombre, Func<bool> f)
    {
        bool ok = false;
        try { ok = f(); }
        catch (Exception e)
        {
            while (e is TargetInvocationException or AggregateException && e.InnerException is not null) e = e.InnerException;
            nombre += $" ({(e is Falta ? e.Message : e.GetType().Name)})";
        }
        R.Add([nombre, ok]);
    }

    public class Falta(string que) : Exception(que);

    public static bool Lanza<T>(Action f) where T : Exception
    {
        try { f(); } catch (T) { return true; } catch { return false; }
        return false;
    }

    // Un método escrito suelto en Program.cs es una función local: el compilador la llama <<Main>$>g__Nombre|0_0.
    public static T Llama<T>(string nombre, params object?[] datos)
    {
        var todos = Alumno.GetTypes().SelectMany(t => t.GetMethods(BindingFlags.Static | BindingFlags.Public | BindingFlags.NonPublic));
        var m = todos.FirstOrDefault(x => x.Name == nombre || x.Name.Contains($"g__{nombre}|")) ?? throw new Falta($"no encuentro el método {nombre}");
        if (m.GetParameters().Length != datos.Length) throw new Falta($"{nombre} debe recibir {datos.Length} datos y usar solo esos");
        return m.Invoke(null, datos) is T r ? r : throw new Falta($"{nombre} no devuelve el tipo pedido");
    }

    static void Principal() => (Alumno.EntryPoint ?? throw new Falta("falta código fuera de las clases")).Invoke(null, [Array.Empty<string>()]);

    // Ejecuta el programa entero y devuelve lo que escribe.
    public static string Salida()
    {
        var antes = Console.Out;
        var texto = new StringWriter();
        Console.SetOut(texto);
        try { Principal(); } finally { Console.SetOut(antes); }
        return texto.ToString();
    }

    static Task? servidor;

    // La primera petición arranca la API del estudiante, que se queda esperando en app.Run().
    public static Respuesta Pedir(string metodo, string ruta, string? json = null)
    {
        servidor ??= Task.Run(Principal);
        if (Task.WaitAny([EnMemoria.Lista.Task, servidor], 8000) != 0)
        {
            if (servidor.IsFaulted) throw servidor.Exception!;
            throw new Falta("la API no arranca: ¿falta app.Run()?");
        }
        return EnMemoria.Lista.Task.Result(metodo, ruta, json).WaitAsync(TimeSpan.FromSeconds(5)).Result;
    }

    // Ejecuta los [Fact] y [Theory] de una clase. Devuelve cuántos pasan y cuántos fallan.
    public static (int Bien, int Mal) Xunit(Type clase)
    {
        int bien = 0, mal = 0;
        foreach (var m in clase.GetMethods())
        {
            var hecho = m.GetCustomAttribute<global::Xunit.FactAttribute>();
            if (hecho is null) continue;
            var casos = hecho is global::Xunit.TheoryAttribute ? m.GetCustomAttributes<global::Xunit.InlineDataAttribute>().Select(d => d.Datos).ToList() : [[]];
            foreach (var datos in casos)
            {
                try
                {
                    if (m.Invoke(Activator.CreateInstance(clase), datos) is Task t) t.GetAwaiter().GetResult();
                    bien++;
                }
                catch { mal++; }
            }
        }
        return (bien, mal);
    }

    // TimeZoneInfo.Local también lee el registro. Se le da la zona ya hecha, con la diferencia de hoy y sin cambios de horario.
    static void HoraLocal()
    {
        const System.Reflection.BindingFlags todo = System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Static | System.Reflection.BindingFlags.Instance;
        var resto = TimeSpan.FromMinutes(Math.Round((DateTime.Now - DateTime.UtcNow).TotalMinutes));
        var datos = typeof(TimeZoneInfo).GetField("s_cachedData", todo)?.GetValue(null);
        datos?.GetType().GetField("_localTimeZone", todo)?.SetValue(datos, TimeZoneInfo.CreateCustomTimeZone("Hora local", resto, "Hora local", "Hora local"));
    }

    public static int Main()
    {
        var salida = new StreamWriter(Console.OpenStandardOutput(), new UTF8Encoding(false)) { AutoFlush = true };
        string marca = Console.In.ReadLine() ?? "";
        Console.SetIn(TextReader.Null);
        Console.SetOut(TextWriter.Null);
        System.Diagnostics.DiagnosticListener.AllListeners.Subscribe(new EnMemoria());
        // Con otro idioma, .NET busca el nombre de la zona horaria en el registro, cerrado en la jaula, y falla hasta DateTime.Now.
        System.Globalization.CultureInfo.DefaultThreadCurrentUICulture = System.Globalization.CultureInfo.CurrentUICulture = System.Globalization.CultureInfo.InvariantCulture;
        HoraLocal();
        Environment.SetEnvironmentVariable("DOTNET_hostBuilder__reloadConfigOnChange", "false");
        Pruebas();
        salida.WriteLine();
        salida.WriteLine(marca + JsonSerializer.Serialize(R, new JsonSerializerOptions { Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping }));
        Environment.Exit(0); // la API sigue esperando en su hilo
        return 0;
    }
}

// Sustituye a Kestrel cuando el estudiante llama a builder.Build(): el mismo aviso que usa WebApplicationFactory.
public class EnMemoria : IServer, IObserver<System.Diagnostics.DiagnosticListener>, IObserver<KeyValuePair<string, object?>>
{
    public static readonly TaskCompletionSource<Func<string, string, string?, Task<Respuesta>>> Lista = new();
    public IFeatureCollection Features { get; } = new FeatureCollection();

    public EnMemoria() => Features.Set<IServerAddressesFeature>(new ServerAddressesFeature());
    public void OnNext(System.Diagnostics.DiagnosticListener d) { if (d.Name == "Microsoft.Extensions.Hosting") d.Subscribe(this); }
    public void OnNext(KeyValuePair<string, object?> aviso)
    {
        if (aviso is { Key: "HostBuilding", Value: IHostBuilder b }) b.ConfigureServices((_, s) => s.AddSingleton<IServer>(this)).ConfigureLogging(l => l.ClearProviders());
    }
    public void OnCompleted() { }
    public void OnError(Exception e) { }
    public Task StopAsync(CancellationToken c) => Task.CompletedTask;
    public void Dispose() { }

    public Task StartAsync<T>(IHttpApplication<T> app, CancellationToken c) where T : notnull
    {
        Lista.TrySetResult(async (metodo, ruta, json) =>
        {
            var cuerpo = new MemoryStream();
            var f = new FeatureCollection();
            var datos = Encoding.UTF8.GetBytes(json ?? "");
            var pide = new HttpRequestFeature { Method = metodo, Path = Uri.UnescapeDataString(ruta), Scheme = "http", Protocol = "HTTP/1.1", Body = new MemoryStream(datos) };
            pide.Headers.Host = "localhost";
            if (json is not null) { pide.Headers.ContentType = "application/json"; pide.Headers.ContentLength = datos.Length; }
            f.Set<IHttpRequestFeature>(pide);
            f.Set<IHttpRequestBodyDetectionFeature>(new ConCuerpo(json is not null));
            f.Set<IHttpResponseFeature>(new HttpResponseFeature());
            f.Set<IHttpResponseBodyFeature>(new StreamResponseBodyFeature(cuerpo));
            var ctx = app.CreateContext(f);
            Exception? error = null;
            try { await app.ProcessRequestAsync(ctx); } catch (Exception e) { error = e; }
            await f.Get<IHttpResponseBodyFeature>()!.CompleteAsync();
            app.DisposeContext(ctx, error);
            if (error is not null) throw error;
            var r = f.Get<IHttpResponseFeature>()!;
            return new Respuesta(r.StatusCode, Encoding.UTF8.GetString(cuerpo.ToArray()), r.Headers.Location.ToString());
        });
        return Task.CompletedTask;
    }

    record ConCuerpo(bool CanHaveBody) : IHttpRequestBodyDetectionFeature;
}

// Un cliente HTTP que responde lo que le digan, sin red.
public class RedFalsa(Func<HttpResponseMessage> responde) : HttpMessageHandler
{
    protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage p, CancellationToken c) => Task.FromResult(responde());
    public static HttpClient Con(string json) => new(new RedFalsa(() => new HttpResponseMessage { Content = new StringContent(json, Encoding.UTF8, "application/json") }));
    public static HttpClient Caida() => new(new RedFalsa(() => throw new HttpRequestException("sin red")));
}
