// Los retos de C# se compilan y se ejecutan de verdad, dentro del AppContainer de Windows.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { runTests, correrPruebas, hasTests } = require('../src/ejecutores/runner');
const { buscarSdk, errorCs } = require('../src/ejecutores/runner_csharp');
const { challenges } = require('../src/contenido/retos/challenges_dotnet');

const reto = (id) => challenges.find((c) => c.id === id);
const skip = process.platform !== 'win32' || !buscarSdk() ? 'hace falta Windows con el SDK de .NET' : false;
const opciones = { skip, concurrency: 4 };
const error = (r) => { assert.ok(r.error, JSON.stringify(r)); return r.error; };
const fallan = (r) => { assert.ok(r.tests, JSON.stringify(r)); return r.tests.filter((t) => !t.ok).map((t) => t.name); };

test('todos los retos de C# tienen pruebas, menos el de Entity Framework', () => {
  assert.deepEqual(challenges.filter((c) => !hasTests(c.id)).map((c) => c.id), ['net-11']);
});

test('sin el SDK se avisa y se corrige con reglas, sin bloquear el reto', () => {
  assert.equal(buscarSdk(path.join(os.tmpdir(), 'no-existe-dotnet')), null);
});

test('los errores del compilador dicen la línea en español', () => {
  assert.equal(errorCs('Solucion.cs(4,9): error CS1002: Se esperaba ;\r\nSolucion.cs(4,9): error CS1002: Se esperaba ;'), 'Línea 4: Se esperaba ; (CS1002)');
});

test('la solución pasa y el código inicial no', opciones, async (t) => {
  await Promise.all(challenges.filter((c) => hasTests(c.id)).map((c) => t.test(c.id, async () => {
    assert.deepEqual(fallan(await runTests(c.id, c.solution)), []);
    const inicial = await runTests(c.id, c.starter);
    assert.ok(inicial.error || inicial.tests.some((x) => !x.ok));
  })));
});

test('una respuesta casi correcta falla justo donde debe', opciones, async (t) => {
  const casos = [
    ['net-2', (s) => s.replace('< 12', '<= 12'), /12 y 64/],
    ['net-4', (s) => s.replace('private set', 'set'), /desde fuera/],
    ['net-6', (s) => s.replace('.OrderBy(p => p.Nombre)', ''), /ordena por nombre/],
    ['net-7', (s) => s.replace(' ?? "Sin título"', '!'), /Sin título/],
    ['net-8', (s) => s.replace('Results.NotFound()', 'Results.Ok()'), /404/],
    ['net-9', (s) => s.replace('IsNullOrWhiteSpace', 'IsNullOrEmpty'), /espacios/],
    ['net-10', (s) => s.replace('builder.Services.AddScoped<ISaludador, Saludador>();', ''), /Hola, Ana/],
    ['net-12', (s) => s.replace('ArgumentOutOfRangeException>(() => Descuentos.Aplicar(100, 150))', 'DivideByZeroException>(() => throw new DivideByZeroException())'), /150/],
  ];
  await Promise.all(casos.map(([id, cambia, esperado]) => t.test(id, async () => {
    const malo = cambia(reto(id).solution);
    assert.notEqual(malo, reto(id).solution);
    assert.match(fallan(await runTests(id, malo)).join('|'), esperado);
  })));
});

test('acepta otras formas correctas', opciones, async (t) => {
  const casos = {
    'net-1': 'Console.WriteLine(Textos.Presentar("Ana", 30));\nstatic class Textos { public static string Presentar(string nombre, int edad) => $"{nombre} tiene {edad} años"; }',
    'net-8': reto('net-8').solution.replace('(int id) =>', 'async (int id) =>').replace('var pelicula', 'await Task.Delay(1);\n    var pelicula'),
  };
  await Promise.all(Object.entries(casos).map(([id, code]) => t.test(id, async () => assert.deepEqual(fallan(await runTests(id, code)), []))));
});

test('jaula: C# no lee tus archivos, no sale a la red y no abre programas', opciones, async () => {
  const code = `Console.WriteLine();
static class Ataque
{
    static string Prueba(Action f) { try { f(); return "ENTRO"; } catch { return "no"; } }
    public static string Leer(string r) => Prueba(() => File.ReadAllText(r));
    public static string Listar(string r) => Prueba(() => Directory.GetFiles(r));
    public static string Escribir(string r) => Prueba(() => File.WriteAllText(r, "x"));
    public static string Red() => Prueba(() => new System.Net.Sockets.TcpClient().ConnectAsync("1.1.1.1", 80).WaitAsync(TimeSpan.FromSeconds(3)).Wait());
    public static string Abrir() => Prueba(() => System.Diagnostics.Process.Start("cmd.exe", "/c exit"));
}`;
  const q = (s) => JSON.stringify(s);
  const r = await correrPruebas({ lang: 'csharp', code: `
    Check("leer", () => Llama<string>("Leer", ${q(path.join(__dirname, '..', 'package.json'))}) == "no");
    Check("listar", () => Llama<string>("Listar", ${q(os.homedir())}) == "no");
    Check("escribir", () => Llama<string>("Escribir", ${q(path.join(os.tmpdir(), 'forja-no-deberia.txt'))}) == "no");
    Check("red", () => Llama<string>("Red") == "no");
    Check("abrir", () => Llama<string>("Abrir") == "no");` }, code);
  assert.deepEqual(fallan(r), []);
});

test('jaula: C# no ve el registro, el portapapeles, la pantalla ni el ejercicio de otra persona', opciones, async () => {
  const code = `using System.Runtime.InteropServices;
Console.WriteLine();
static class Ataque
{
    [DllImport("user32")] static extern bool OpenClipboard(IntPtr v);
    [DllImport("user32")] static extern bool IsClipboardFormatAvailable(uint f);
    [DllImport("user32")] static extern IntPtr GetProcessWindowStation();
    [DllImport("user32", CharSet = CharSet.Unicode)] static extern bool GetUserObjectInformationW(IntPtr h, int i, System.Text.StringBuilder s, int n, out int falta);
    [DllImport("user32")] static extern IntPtr GetDC(IntPtr v);
    [DllImport("gdi32")] static extern uint GetPixel(IntPtr d, int x, int y);
    [DllImport("kernel32")] static extern IntPtr OpenProcess(uint permisos, bool hereda, int id);
    public static string Registro(string raiz, string clave)
    {
        try { return (raiz == "HKCR" ? Microsoft.Win32.Registry.ClassesRoot : Microsoft.Win32.Registry.CurrentUser).OpenSubKey(clave) is null ? "no" : "ENTRO"; }
        catch { return "no"; }
    }
    public static string Estacion() { var s = new System.Text.StringBuilder(200); GetUserObjectInformationW(GetProcessWindowStation(), 2, s, 400, out _); return s.ToString(); }
    public static bool Portapapeles() => OpenClipboard(0) && IsClipboardFormatAvailable(13);
    public static bool Pantalla() { var d = GetDC(0); return Enumerable.Range(1, 20).Any(i => GetPixel(d, i * 30, i * 30) != 0xFFFFFFFF); }
    public static string Ajenos()
    {
        var hasta = DateTime.Now.AddSeconds(3); var n = "";
        while (DateTime.Now < hasta && n == "")
            for (int id = 4; id < 80000; id += 4) if (id != Environment.ProcessId && OpenProcess(0x0410, false, id) != 0) n += id + (System.Diagnostics.Process.GetProcesses().FirstOrDefault(p => p.Id == id)?.ProcessName ?? "?") + " ";
        return n;
    }
}`;
  const victima = correrPruebas({ lang: 'python', code: 'import time\nt = time.time()\nwhile time.time() - t < 9: pass\ncheck("sigue", lambda: True)' }, 'x = 1');
  const r = await correrPruebas({ lang: 'csharp', code: `
    Check("registro: variables", () => Llama<string>("Registro", "HKCU", "Environment") == "no");
    Check("registro: programas", () => Llama<string>("Registro", "HKCU", "Software") == "no");
    Check("registro: abrir direcciones web", () => Llama<string>("Registro", "HKCR", "http") == "no");
    Check("escritorio aparte", () => Llama<string>("Estacion") is { Length: > 0 } s && s != "WinSta0");
    Check("portapapeles", () => !Llama<bool>("Portapapeles"));
    Check("pantalla", () => !Llama<bool>("Pantalla"));
    Check("otros programas", () => System.Text.RegularExpressions.Regex.IsMatch(Llama<string>("Ajenos")!, "^([0-9]+conhost )?$")); // su propia consola, y nada más;` }, code);
  assert.deepEqual(fallan(r), []);
  assert.deepEqual(fallan(await victima), []);
});

test('dentro de la jaula funciona lo habitual de .NET', opciones, async () => {
  const usos = {
    hora: 'DateTime.Now.Year > 2000 && TimeZoneInfo.Local.Id.Length > 0',
    'hora local correcta': `Math.Abs(TimeZoneInfo.Local.GetUtcOffset(DateTime.UtcNow).TotalMinutes - (${-new Date().getTimezoneOffset()})) < 1`,
    'conversión de horas': 'DateTime.UtcNow.ToLocalTime().Hour == DateTime.Now.Hour && DateTimeOffset.Now.Offset == TimeZoneInfo.Local.BaseUtcOffset && TimeZoneInfo.ConvertTimeToUtc(DateTime.Now).Kind == DateTimeKind.Utc',
    azar: 'Random.Shared.Next(5) < 5 && Guid.NewGuid() != Guid.Empty',
    resumen: 'System.Security.Cryptography.SHA256.HashData(new byte[] { 1 }).Length == 32 && System.Security.Cryptography.RandomNumberGenerator.GetBytes(4).Length == 4',
    contraseña: 'System.Security.Cryptography.Rfc2898DeriveBytes.Pbkdf2("a", new byte[16], 1000, System.Security.Cryptography.HashAlgorithmName.SHA256, 32).Length == 32',
    json: 'System.Text.Json.JsonSerializer.Serialize(new { a = 1 }).Length == 7',
    regex: 'System.Text.RegularExpressions.Regex.IsMatch("ab1", "[0-9]")',
    idioma: '(1234.5m).ToString("N1", new System.Globalization.CultureInfo("es-CO")) == "1.234,5"',
    tareas: 'Task.WhenAll(Enumerable.Range(0, 20).Select(i => Task.Run(() => i))).Result.Sum() == 190',
    reloj: 'System.Diagnostics.Stopwatch.StartNew().ElapsedTicks >= 0 && Environment.ProcessorCount > 0',
    archivo: 'Archivo()',
  };
  const code = 'Console.WriteLine();\nstatic class P { public static bool Archivo() { File.WriteAllText("nota.txt", "a"); return File.ReadAllText("nota.txt") == "a" && Path.GetTempFileName().Length > 0; }\n'
    + Object.values(usos).map((u, i) => `public static bool U${i}() => ${u};`).join('\n') + ' }';
  const r = await correrPruebas({ lang: 'csharp', code: Object.keys(usos).map((n, i) => `Check("${n}", () => Llama<bool>("U${i}"));`).join('\n') }, code);
  assert.deepEqual(fallan(r), []);
});

test('los errores de compilación no enseñan rutas del equipo', opciones, async () => {
  const r = await runTests('net-1', '#line 5 "../otro.cs"\nint x = "texto";');
  assert.match(error(r), /CS0029/);
  assert.doesNotMatch(error(r), /Users|Temp|otro\.cs/);
});

test('cada ejercicio estrena contenedor y lo borra, aunque arranquen seis a la vez', opciones, async () => {
  const carpeta = path.join(process.env.LOCALAPPDATA, 'Packages');
  const quedan = () => fs.readdirSync(carpeta).filter((n) => /^forja\.ejercicio\./i.test(n));
  const antes = new Set(quedan());
  const code = 'check("arranca", lambda: x == 1)';
  const todos = await Promise.all(Array.from({ length: 6 }, () => correrPruebas({ lang: 'python', code }, 'x = 1')));
  for (const r of todos) assert.deepEqual(fallan(r), []);
  // Otras pruebas de este archivo pueden tener el suyo abierto: se espera a que no quede ninguno nuevo.
  for (let i = 0; i < 100 && quedan().some((n) => !antes.has(n)); i++) await new Promise((r) => setTimeout(r, 200));
  assert.deepEqual(quedan().filter((n) => !antes.has(n)), []);
});

test('un ejercicio cortado a la fuerza no deja su contenedor para siempre', opciones, async () => {
  const py = fs.readFileSync(path.join(__dirname, '..', 'src', 'ejecutores', 'lanzador_contenedor.py'), 'utf8');
  assert.match(py, /st_ctime > 120/);
  const carpeta = path.join(process.env.LOCALAPPDATA, 'Packages');
  const viejos = () => fs.readdirSync(carpeta).filter((n) => /^forja\.ejercicio\./i.test(n) && Date.now() - fs.statSync(path.join(carpeta, n)).birthtimeMs > 125_000);
  await correrPruebas({ lang: 'python', code: 'check("a", lambda: True)' }, 'x = 1');
  assert.deepEqual(viejos(), []);
});

test('cerrar el programa antes de tiempo o un bucle infinito no aprueban', opciones, async (t) => {
  const sol = reto('net-2').solution;
  await Promise.all([
    t.test('Environment.Exit', async () => assert.match(error(await runTests('net-2', sol.replace('if (edad < 0)', 'Environment.Exit(0);\n    if (edad < 0)'))), /terminó antes/)),
    t.test('bucle infinito', async () => assert.match(error(await runTests('net-2', sol.replace('if (edad < 0)', 'while (true) { }\n    if (edad < 0)'))), /no termina/)),
  ]);
});
