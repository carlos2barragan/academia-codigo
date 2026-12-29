// Pruebas de C#: se ejecutan con src/ejecutores/arnes.cs, que da Check, Llama, Salida, Pedir, Lanza y Xunit.
// net-11 no está: Entity Framework Core no viene con el SDK, y la jaula no tiene red para descargarlo.
const cs = (code, extra = {}) => ({ lang: 'csharp', code, ...extra });

// net-12 comprueba las pruebas del estudiante: deben pasar con el código bueno y fallar cuando Descuentos tiene un error.
const DESCUENTOS = 'public static class Descuentos { public static int Error; public static int Aplicar(int precio, int porcentaje) { '
  + 'if (Error != 1 && (porcentaje < 0 || porcentaje > 100)) throw new ArgumentOutOfRangeException(nameof(porcentaje)); '
  + 'if (Error == 2) return precio; if (Error == 3 && porcentaje == 0) return 0; return precio - precio * porcentaje / 100; } }';
function conErrores(code) {
  const m = /public\s+static\s+class\s+Descuentos\b/.exec(code);
  if (!m) return `${code}\n${DESCUENTOS}`;
  let i = code.indexOf('{', m.index), nivel = 0;
  if (i < 0) return code;
  do { if (code[i] === '{') nivel++; else if (code[i] === '}') nivel--; i++; } while (nivel && i < code.length);
  if (nivel) return code; // falta una llave: que lo diga el compilador
  // Mismas líneas que antes, para que los errores señalen la línea correcta.
  return code.slice(0, m.index) + DESCUENTOS + '\n'.repeat(code.slice(m.index, i).split('\n').length - 1) + code.slice(i);
}

module.exports = {
  'net-1': cs(`
    Check("Presentar(\\"Ana\\", 30) devuelve Ana tiene 30 años", () => Llama<string>("Presentar", "Ana", 30) == "Ana tiene 30 años");
    Check("funciona con otros datos", () => Llama<string>("Presentar", "Luis", 8) == "Luis tiene 8 años");
    Check("el programa muestra el mensaje", () => Salida().Trim() == "Ana tiene 30 años");
  `),
  'net-2': cs(`
    Check("-1 no es válida", () => Llama<string>("Tarifa", -1) == "no válida");
    Check("0 y 11 son infantil", () => Llama<string>("Tarifa", 0) == "infantil" && Llama<string>("Tarifa", 11) == "infantil");
    Check("12 y 64 son general", () => Llama<string>("Tarifa", 12) == "general" && Llama<string>("Tarifa", 64) == "general");
    Check("65 es senior", () => Llama<string>("Tarifa", 65) == "senior");
  `),
  'net-3': cs(`
    Check("el programa muestra 20", () => Salida().Trim() == "20");
    Check("suma los pares de otra lista", () => Llama<int>("SumarPares", new List<int> { 1, 2, 3, 8 }) == 10);
    Check("sin pares da 0", () => Llama<int>("SumarPares", new List<int> { 1, 3 }) == 0);
    Check("una lista vacía da 0", () => Llama<int>("SumarPares", new List<int>()) == 0);
  `),
  'net-4': cs(`
    Check("guarda el titular y empieza en 0", () => new Cuenta("Eva") is { Titular: "Eva", Saldo: 0 });
    Check("Depositar suma al saldo", () => { var c = new Cuenta("Eva"); c.Depositar(50); c.Depositar(2.5m); return c.Saldo == 52.5m; });
    Check("depositar 0 lanza ArgumentException", () => Lanza<ArgumentException>(() => new Cuenta("Eva").Depositar(0)));
    Check("depositar un negativo no cambia el saldo", () => { var c = new Cuenta("Eva"); return Lanza<ArgumentException>(() => c.Depositar(-5)) && c.Saldo == 0; });
    Check("el saldo no se puede cambiar desde fuera", () => typeof(Cuenta).GetProperty("Saldo")!.SetMethod is null or { IsPrivate: true });
    Check("las líneas de arriba siguen funcionando", () => Salida().Trim() == "Ana: 50");
  `),
  'net-5': cs(`
    Check("Resumir devuelve Dune (600 páginas)", () => new Libro("Dune", 600).Resumir() == "Dune (600 páginas)");
    Check("Libro cumple IResumible", () => (object)new Libro("Emma", 300) is IResumible r && r.Resumir() == "Emma (300 páginas)");
    Check("es un record: dos libros con los mismos datos son iguales", () => new Libro("Emma", 300).Equals(new Libro("Emma", 300)));
    Check("el programa muestra el original y la edición corta", () => Salida().ReplaceLineEndings("|").Trim('|') == "Dune (600 páginas)|Dune (120 páginas)");
  `),
  'net-6': cs(`
    List<Producto> datos = [new("Mesa", "Hogar", 150), new("Cable", "Informática", 100), new("Disco", "Informática", 101), new("Silla", "Hogar", 40)];
    Check("NombresCaros filtra y ordena por nombre", () => Llama<List<string>>("NombresCaros", datos).SequenceEqual(["Disco", "Mesa"]));
    Check("un precio de 100 no es mayor que 100", () => !Llama<List<string>>("NombresCaros", datos).Contains("Cable"));
    Check("TotalDeCategoria suma solo esa categoría", () => Llama<decimal>("TotalDeCategoria", datos, "Hogar") == 190);
    Check("una categoría sin productos suma 0", () => Llama<decimal>("TotalDeCategoria", datos, "Cocina") == 0);
  `),
  'net-7': cs(`
    string Lee(HttpClient c) => Llama<Task<string>>("LeerTituloAsync", c, "https://api.ejemplo.com/noticias/1").WaitAsync(TimeSpan.FromSeconds(5)).GetAwaiter().GetResult();
    Check("devuelve el título de la noticia", () => Lee(RedFalsa.Con("{\\"titulo\\":\\"Llueve\\"}")) == "Llueve");
    Check("sin título devuelve Sin título", () => Lee(RedFalsa.Con("{\\"titulo\\":null}")) == "Sin título");
    Check("si la noticia es null devuelve Sin título", () => Lee(RedFalsa.Con("null")) == "Sin título");
    Check("si falla la red devuelve Sin conexión", () => Lee(RedFalsa.Caida()) == "Sin conexión");
  `),
  'net-8': cs(`
    Check("GET /peliculas responde 200 con las dos", () => Pedir("GET", "/peliculas") is { Codigo: 200 } r && r.Json.GetArrayLength() == 2);
    Check("GET /peliculas/2 devuelve Coco", () => Pedir("GET", "/peliculas/2") is { Codigo: 200 } r && r.Json.GetProperty("titulo").GetString() == "Coco");
    Check("GET /peliculas/99 responde 404", () => Pedir("GET", "/peliculas/99").Codigo == 404);
  `),
  'net-9': cs(`
    Check("un título correcto responde 201 con la tarea", () => Pedir("POST", "/tareas", "{\\"titulo\\":\\"Estudiar\\"}") is { Codigo: 201 } r && r.Json.GetProperty("titulo").GetString() == "Estudiar" && r.Json.GetProperty("id").GetInt32() == 1);
    Check("la segunda tarea lleva el Id 2 y su dirección", () => Pedir("POST", "/tareas", "{\\"titulo\\":\\"Leer\\"}") is { Codigo: 201 } r && r.Json.GetProperty("id").GetInt32() == 2 && r.Direccion == "/tareas/2");
    Check("un título con solo espacios responde 400", () => Pedir("POST", "/tareas", "{\\"titulo\\":\\"  \\"}").Codigo == 400);
    Check("sin título responde 400", () => Pedir("POST", "/tareas", "{}").Codigo == 400);
    Check("los rechazados no se guardan", () => Pedir("POST", "/tareas", "{\\"titulo\\":\\"Correr\\"}").Json.GetProperty("id").GetInt32() == 3);
  `),
  'net-10': cs(`
    Check("Saludador cumple ISaludador", () => (object)new Saludador() is ISaludador s && s.Saludar("Eva") == "Hola, Eva");
    Check("GET /saludo/Ana responde Hola, Ana", () => Pedir("GET", "/saludo/Ana") is { Codigo: 200, Cuerpo: "Hola, Ana" });
    Check("funciona con otro nombre", () => Pedir("GET", "/saludo/Luis").Cuerpo == "Hola, Luis");
  `),
  'net-12': cs(`
    Check("tus pruebas pasan con el código correcto", () => Xunit(typeof(DescuentosTests)) is { Bien: >= 4, Mal: 0 });
    bool Detecta(int error) { Descuentos.Error = error; try { return Xunit(typeof(DescuentosTests)).Mal > 0; } finally { Descuentos.Error = 0; } }
    Check("fallan si se acepta un 150 %", () => Detecta(1));
    Check("fallan si el descuento no se resta", () => Detecta(2));
    Check("fallan si un 0 % deja el precio en 0", () => Detecta(3));
  `, { biblioteca: true, extra: ['xunit_minimo.cs'], prepara: conErrores }),
};
