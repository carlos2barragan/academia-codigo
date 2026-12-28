// Lecciones visuales de "Listo para aplicar" (el formato está explicado en leccion-visual.js).
// El C# se revisa con reglas, no se ejecuta. El proyecto de cada lección es una entrega de BusTicket (busticket.js).
(() => {
  'use strict';
  const enNode = typeof module !== 'undefined';
  const { dato, proceso, casillas, pregunta } = (enNode ? require('./leccion-visual') : window.LeccionVisual).piezas;
  const bus = enNode ? require('./busticket') : window.busTicket;
  const cs = (texto, archivo = 'Program.cs') => [{ archivo, lenguaje: 'csharp', texto }];
  const sql = (texto) => [{ archivo: 'consulta.sql', lenguaje: 'sql', texto }];
  const consola = (texto) => [{ archivo: 'Terminal', lenguaje: 'bash', texto }];
  const entrega = (nombres) => nombres.map((nombre) => ({ nombre, lenguaje: 'csharp', texto: bus[nombre] }));
  const base = { lectura: true, columna: 'Código' };
  const cliente = (texto, sub, fila = 0) => ({ clase: 'cliente', texto, sub, fila });
  const basedatos = (texto, sub, fila = 2) => ({ clase: 'volumen', texto, sub, fila });

  // ── S1 · Normalización, ACID y migraciones ──────────────
  const modelo = {
    ...base, archivo: 'modelo-acid-migraciones', titulo: 'Normalización, ACID y migraciones',
    gancho: 'Dos personas compran el último puesto a la vez. ¿Quién viaja?',
    intro: 'La respuesta depende de cómo guardes los datos. Vas a separar tablas, proteger una compra y cambiar la base de datos sin perder nada.',
    modulos: [
      {
        id: 'normalizar', titulo: 'Cada dato, en un solo sitio', corto: 'Normalizar', marco: 'PostgreSQL', simulado: true,
        explicacion: 'Normalizar es guardar cada dato una sola vez y apuntar a él desde los demás sitios. Es como tener el teléfono de un amigo en la agenda, y no copiado en veinte papeles. Si cambia, lo corriges una vez.',
        clave: 'Si para corregir un dato tienes que tocar muchas filas, esa tabla mezcla dos cosas.',
        codigo: sql(`CREATE TABLE rutas (
  id int PRIMARY KEY, destino text NOT NULL);
CREATE TABLE viajes (
  id int PRIMARY KEY,
  ruta_id int NOT NULL REFERENCES rutas (id));
INSERT INTO rutas VALUES (1, 'Medellin');
INSERT INTO viajes VALUES (10, 1), (11, 1);
UPDATE rutas SET destino = 'Medellín' WHERE id = 1;
SELECT v.id, r.destino FROM viajes v
  JOIN rutas r ON r.id = v.ruta_id ORDER BY v.id;`),
        pasos: [
          { linea: [1, 2], explicacion: 'La tabla `rutas` guarda el destino. Su clave primaria, `id`, identifica cada fila.', poner: { rutas: basedatos('rutas', 'id, destino', 0) }, foco: ['rutas'] },
          { linea: [3, 4, 5], explicacion: '`viajes` no copia el destino: guarda `ruta_id`, una clave foránea que apunta a la ruta.', poner: { viajes: basedatos('viajes', 'id, ruta_id', 1) }, flechas: [{ de: 'viajes', a: 'rutas', texto: 'ruta_id' }], foco: ['viajes'] },
          { linea: [6, 7], explicacion: 'Una ruta y dos viajes que apuntan a ella. El destino está escrito una vez, y le falta la tilde.', poner: { rutas: { sub: '1 · Medellin' }, ...casillas('v', ['viaje 10', 'viaje 11'], 2, ['ruta_id = 1', 'ruta_id = 1']) }, foco: ['rutas', 'v0', 'v1'] },
          { linea: 8, explicacion: 'Corregirlo cuesta una fila. Con el destino copiado en cada viaje, habría que tocarlas todas y alguna se escaparía.', poner: { rutas: { sub: '1 · Medellín', estado: 'bien' } }, foco: ['rutas'], salida: 'UPDATE 1' },
          { linea: [9, 10], explicacion: '`JOIN` vuelve a reunir los datos al leer. Los dos viajes ven ya la corrección.', poner: { v0: { sub: 'Medellín', estado: 'bien' }, v1: { sub: 'Medellín', estado: 'bien' } }, foco: ['v0', 'v1'], salida: ' id | destino\n----+----------\n 10 | Medellín\n 11 | Medellín' },
        ],
        error: {
          malo: 'INSERT INTO viajes VALUES (12, 99);', mensaje: 'ERROR: insert or update on table "viajes" violates foreign key constraint "viajes_ruta_id_fkey"',
          causa: 'la ruta 99 no existe. La clave foránea impide guardar un viaje a ninguna parte.', solucion: 'crea primero la ruta y después el viaje:', codigo: "INSERT INTO rutas VALUES (99, 'Tunja');\nINSERT INTO viajes VALUES (12, 99);",
        },
        reto: {
          tipo: 'escribe', lenguaje: 'sql', archivo: 'tiquetes.sql',
          enunciado: 'Crea la tabla `tiquetes`: `id` entero y clave primaria, `viaje_id` entero obligatorio que apunte a `viajes (id)`, y `pasajero` de texto obligatorio.',
          inicial: 'CREATE TABLE tiquetes (\n\n);', pista: 'Copia la forma de `viajes`. "Obligatorio" se escribe `NOT NULL`.',
          solucion: 'CREATE TABLE tiquetes (\n  id int PRIMARY KEY,\n  viaje_id int NOT NULL REFERENCES viajes (id),\n  pasajero text NOT NULL\n);',
          salida: 'CREATE TABLE', logro: 'Un tiquete no puede apuntar a un viaje que no existe.',
          pruebas: [
            { texto: '`id` es la clave primaria', patron: /\bid (int|integer|serial)\b[^,]*primary key/i, aviso: 'Falta `id int PRIMARY KEY`.', terminal: 'La tabla no tiene clave primaria.' },
            { texto: '`viaje_id` apunta a `viajes`', patron: /\bviaje_id (int|integer)\b[^,]*references viajes ?\( ?id ?\)/i, aviso: 'Añade `REFERENCES viajes (id)` a `viaje_id`.', terminal: 'Se podría guardar un tiquete para un viaje que no existe.' },
            { texto: '`viaje_id` es obligatorio', patron: /\bviaje_id [^,]*not null/i, aviso: 'Falta `NOT NULL` en `viaje_id`.', terminal: 'Se podría guardar un tiquete sin viaje.' },
            { texto: '`pasajero` es obligatorio', patron: /\bpasajero (text|varchar ?\(\d+\)) not null/i, aviso: 'Escribe `pasajero text NOT NULL`.', terminal: 'Se podría guardar un tiquete sin pasajero.' },
          ],
        },
        hoja: [['PRIMARY KEY', 'Identifica cada fila.', 'id int PRIMARY KEY'], ['REFERENCES tabla (id)', 'Solo admite valores que existan en la otra tabla.', 'ruta_id int REFERENCES rutas (id)'], ['JOIN … ON', 'Reúne al leer lo que está separado.', 'JOIN rutas r ON r.id = v.ruta_id']],
      },
      {
        id: 'acid', titulo: 'Transacciones: todo o nada', corto: 'ACID', marco: 'La compra', simulado: true,
        explicacion: 'Comprar son dos cambios: restar un puesto y crear el tiquete. Una transacción los une, y si uno falla se deshacen los dos. Es como pagar en una tienda: o te llevas el producto y pagas, o no pasa ninguna de las dos cosas.',
        clave: 'Atomicidad, Consistencia, Aislamiento y Durabilidad: todo o nada, reglas cumplidas, sin interferencias y guardado de verdad.',
        codigo: cs(`await using var tx = await db.Database.BeginTransactionAsync();
int cambiados = await db.Viajes
    .Where(v => v.Id == id && v.Libres > 0)
    .ExecuteUpdateAsync(s => s
        .SetProperty(v => v.Libres, v => v.Libres - 1));
if (cambiados == 0) return Results.Conflict();
db.Tiquetes.Add(tiquete);
await db.SaveChangesAsync();
await tx.CommitAsync();`, 'Compras.cs'),
        pasos: [
          { linea: 1, explicacion: 'Se abre la transacción. Queda un puesto y lo quieren Ana y Luis.', poner: { ana: dato('Ana', 'compra', 0, 0, 2), luis: dato('Luis', 'compra', 0, 1, 2), libres: dato('puestos libres', 1, 1.2) }, foco: ['ana', 'luis'] },
          { linea: [2, 3, 4, 5], explicacion: 'Una sola orden comprueba que haya puestos y resta uno. La base de datos bloquea la fila: Ana llega antes y Luis espera.', poner: { libres: { texto: '0', estado: 'ahora' }, luis: { texto: 'espera', estado: 'apagado' } }, flechas: [{ de: 'ana', a: 'libres', texto: '- 1', fluye: true }], foco: ['ana', 'libres'] },
          { linea: [7, 8], explicacion: 'Se crea el tiquete de Ana, todavía dentro de la transacción. Nadie más lo ve.', poner: { tiquete: dato('tiquete', 'Ana', 2.4, 0, 1, 'apagado') }, flechas: [{ de: 'libres', a: 'tiquete' }], foco: ['tiquete'] },
          { linea: 9, explicacion: '`CommitAsync` confirma los dos cambios juntos. Desde aquí sobreviven aunque se vaya la luz.', poner: { ana: { texto: 'viaja', estado: 'bien' }, tiquete: { estado: 'bien' }, libres: { estado: '' } }, flechas: [], foco: ['ana', 'tiquete'], salida: 'Ana:  201 Created' },
          { linea: 6, explicacion: 'Ahora le toca a Luis. Ya no se cumple `Libres > 0`, así que cambian 0 filas y recibe un 409. No se vende dos veces.', poner: { luis: { texto: 'sin puesto', estado: 'mal' } }, foco: ['luis'], salida: 'Luis: 409 Conflict' },
        ],
        error: {
          malo: 'var viaje = await db.Viajes.FindAsync(id);\nif (viaje.Libres > 0) viaje.Libres--;\nawait db.SaveChangesAsync();', mensaje: 'Con dos compras a la vez se venden dos tiquetes para un solo puesto.',
          causa: 'las dos leen "queda 1" antes de que ninguna reste. Entre leer y guardar pasa tiempo.', solucion: 'comprueba y resta en la misma orden, y mira cuántas filas cambiaron:', codigo: 'int cambiados = await db.Viajes\n    .Where(v => v.Id == id && v.Libres > 0)\n    .ExecuteUpdateAsync(s => s.SetProperty(v => v.Libres, v => v.Libres - 1));',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'csharp', archivo: 'Compras.cs',
          enunciado: 'La IA escribió esta compra y tiene **dos fallos**: puede dejar puestos en negativo y la transacción nunca se confirma.',
          inicial: 'await using var tx = await db.Database.BeginTransactionAsync();\nint cambiados = await db.Viajes\n    .Where(v => v.Id == id)\n    .ExecuteUpdateAsync(s => s.SetProperty(v => v.Libres, v => v.Libres - 1));\nif (cambiados == 0) return Results.Conflict();\ndb.Tiquetes.Add(tiquete);\nawait db.SaveChangesAsync();\nreturn Results.Created();',
          pista: 'El `Where` debe exigir que quede al menos un puesto. Y antes del último `return` falta una línea con `tx`.',
          solucion: 'await using var tx = await db.Database.BeginTransactionAsync();\nint cambiados = await db.Viajes\n    .Where(v => v.Id == id && v.Libres > 0)\n    .ExecuteUpdateAsync(s => s.SetProperty(v => v.Libres, v => v.Libres - 1));\nif (cambiados == 0) return Results.Conflict();\ndb.Tiquetes.Add(tiquete);\nawait db.SaveChangesAsync();\nawait tx.CommitAsync();\nreturn Results.Created();',
          salida: '6 compras a la vez, 2 puestos:\n201 201 409 409 409 409', logro: 'Es una de las preguntas de entrevista más repetidas, y ya sabes responderla con código.',
          pruebas: [
            { texto: 'Solo resta si quedan puestos', patron: /\.Where\([^\n]*v\.Libres (> 0|>= 1)/, aviso: 'Añade `&& v.Libres > 0` al `Where`.', terminal: 'Puestos libres: -1' },
            { texto: 'Sigue comprobando las filas cambiadas', patron: /if \(cambiados (== 0|< 1)\) return/, aviso: 'Conserva el `if (cambiados == 0)`.', terminal: 'Se crea un tiquete sin haber restado el puesto.' },
            { texto: 'La transacción se confirma después de guardar', patron: /SaveChangesAsync\(\);[\s\S]*await tx\.CommitAsync\(\);[\s\S]*return Results\.Created/, aviso: 'Falta `await tx.CommitAsync();` después de guardar. Sin él, todo se deshace.', terminal: '201 Created\n\nPero la tabla de tiquetes sigue vacía.' },
          ],
        },
        hoja: [['BeginTransactionAsync()', 'Abre una transacción.', 'await using var tx = await db.Database.BeginTransactionAsync();'], ['CommitAsync()', 'Confirma todo. Sin él, se deshace.', 'await tx.CommitAsync();'], ['ExecuteUpdateAsync(…)', 'Actualiza con una sola orden y dice cuántas filas cambió.', 'ExecuteUpdateAsync(s => s.SetProperty(v => v.Libres, 0))']],
      },
      {
        id: 'migraciones', titulo: 'Migraciones: la historia de tu base de datos', corto: 'Migraciones', marco: 'Tu proyecto y su base de datos', simulado: true,
        explicacion: 'Una migración es un archivo con un cambio de la base de datos, guardado en Git. Aplicarlas en orden reconstruye la misma base en cualquier equipo. Son como los pasos numerados de unas instrucciones de montaje.',
        clave: 'Lee cada migración antes de aplicarla, sobre todo si borra o cambia columnas.',
        codigo: consola('dotnet ef migrations add Inicial\ndotnet ef database update\ndotnet ef migrations add IndiceSalida\ndotnet ef migrations script Inicial --output cambio.sql\ndotnet ef database update'),
        pasos: [
          { linea: 1, explicacion: 'EF Core compara tus clases con lo que ya conoce y escribe la primera migración. Todavía no toca la base.', poner: { clases: { clase: 'archivo', texto: 'Modelo.cs', sub: 'tus clases', fila: 0 }, m1: proceso('Inicial', 'crea tablas', 1, 0, 2), db: basedatos('PostgreSQL', 'vacía') }, flechas: [{ de: 'clases', a: 'm1', fluye: true }], foco: ['m1'], salida: 'Done.' },
          { linea: 2, explicacion: '`database update` aplica las pendientes y las anota en una tabla, para no repetirlas.', poner: { m1: { estado: 'bien' }, db: { sub: 'aplicada: Inicial' } }, flechas: [{ de: 'm1', a: 'db', fluye: true }], foco: ['db'], salida: "Applying migration 'Inicial'.\nDone." },
          { linea: 3, explicacion: 'Cambias el modelo y creas otra. Solo contiene la diferencia.', poner: { m2: proceso('IndiceSalida', 'añade índice', 1, 1, 2) }, flechas: [{ de: 'clases', a: 'm2', fluye: true }], foco: ['m2'], salida: 'Done.' },
          { linea: 4, explicacion: 'Para producción, genera el SQL y revísalo con calma antes de ejecutarlo.', poner: { m2: { sub: 'cambio.sql' } }, flechas: [], foco: ['m2'], salida: 'Done.' },
          { linea: 5, explicacion: 'En tu equipo la aplicas directamente. La base ya está al día.', poner: { m2: { estado: 'bien' }, db: { sub: 'aplicadas: 2' } }, flechas: [{ de: 'm2', a: 'db', fluye: true }], foco: ['db'], salida: "Applying migration 'IndiceSalida'.\nDone." },
        ],
        error: {
          malo: 'ALTER TABLE tiquetes ADD correo text NOT NULL;', mensaje: 'ERROR: column "correo" of relation "tiquetes" contains null values',
          causa: 'la tabla ya tiene filas y no sabe qué correo ponerles.', solucion: 'hazlo en tres pasos, y así la app sigue funcionando mientras tanto:', codigo: "ALTER TABLE tiquetes ADD correo text;\nUPDATE tiquetes SET correo = 'pendiente' WHERE correo IS NULL;\nALTER TABLE tiquetes ALTER correo SET NOT NULL;",
        },
        reto: {
          tipo: 'escribe', lenguaje: 'bash', archivo: 'Terminal',
          enunciado: 'Has añadido una propiedad a `Tiquete`. Crea una migración llamada `AgregarCorreo` y aplícala a tu base de datos.',
          pista: 'Son dos órdenes `dotnet ef`: una con `migrations add` y otra con `database update`.',
          solucion: 'dotnet ef migrations add AgregarCorreo\ndotnet ef database update', salida: "Done.\nApplying migration 'AgregarCorreo'.\nDone.", logro: 'Crear, leer y aplicar. Y a Git.',
          pruebas: [
            { texto: 'Crea la migración', patron: /^dotnet ef migrations add AgregarCorreo$/m, aviso: 'La primera orden es `dotnet ef migrations add AgregarCorreo`.', terminal: 'No se ha creado ninguna migración.' },
            { texto: 'La aplica después de crearla', patron: /migrations add AgregarCorreo[\s\S]*^dotnet ef database update$/m, aviso: 'Falta aplicarla con `dotnet ef database update`.', terminal: 'Done.\n\nLa columna aún no existe en la base de datos.' },
          ],
        },
        hoja: [['dotnet ef migrations add X', 'Crea una migración con los cambios.', 'dotnet ef migrations add Inicial'], ['dotnet ef database update', 'Aplica las pendientes.', 'dotnet ef database update'], ['dotnet ef migrations script', 'Genera el SQL para revisarlo.', 'dotnet ef migrations script --idempotent']],
      },
    ],
    quiz: [
      pregunta('En una entrevista te piden explicar la A de ACID. ¿Qué dices?', 1, [['Que la base siempre está disponible', 'Eso es disponibilidad y no forma parte de ACID.'], ['Que se aplican todos los cambios o ninguno', 'Es la atomicidad.'], ['Que los datos no se pierden al apagar', 'Esa es la D, durabilidad.']]),
      pregunta('¿Cuándo puede convenir repetir un dato a propósito?', 2, [['Nunca', 'Hay casos medidos en los que compensa.'], ['Siempre que evite un JOIN', 'Un JOIN con índices suele ser rápido.'], ['Cuando necesitas conservar el valor de ese momento', 'Por ejemplo, el precio que pagó un pasajero no debe cambiar si sube la tarifa.']]),
      pregunta('¿Qué ocurre si la app falla antes de `CommitAsync`?', 0, [['La base deshace los cambios de la transacción', 'Nada quedó confirmado.'], ['Se guarda la mitad', 'Es justo lo que evita la transacción.'], ['Se confirma sola al reiniciar', 'Sin confirmación, se descarta.']]),
    ],
    proyecto: {
      rotulo: 'BusTicket, entrega 1', titulo: 'vender sin pasarse', explicacion: 'Creas el proyecto desde cero: rutas, viajes y una compra que nunca vende más puestos de los que hay. Usa .NET 10, como las lecciones de C# de Forja.',
      comandos: 'dotnet new web -n BusTicket -f net10.0\ncd BusTicket\ndotnet new gitignore\ndotnet add package Npgsql.EntityFrameworkCore.PostgreSQL --version "10.0.*"\ndotnet add package Microsoft.EntityFrameworkCore.Design --version "10.0.*"\ndotnet tool install --global dotnet-ef --version "10.0.*"',
      archivos: entrega(['Program.cs', 'Modelo.cs', 'Compras.cs', 'Semilla.cs']),
      pasos: [
        'Con Docker Desktop encendido, arranca PostgreSQL solo para tu equipo: `docker run -d --name bus-db -p 127.0.0.1:5433:5432 -e POSTGRES_PASSWORD=practica postgres:17`. Usa el puerto 5433 para no chocar con otro PostgreSQL que tengas en el 5432.',
        'Guarda la conexión fuera del código: `dotnet user-secrets init` y después `dotnet user-secrets set "ConnectionStrings:Bus" "Host=localhost;Port=5433;Database=bus;Username=postgres;Password=practica"`.',
        'Crea las tablas: `dotnet ef migrations add Inicial` y `dotnet ef database update`.',
        'Ejecuta `dotnet run` y mira el puerto que indica. En otra terminal, con Git Bash, compra en el viaje 1: `curl -i localhost:PUERTO/viajes/1/tiquetes -H "Content-Type: application/json" -d \'{"pasajero":"Ana"}\'`.',
        'Repite la compra. Solo había un puesto: la primera responde 201 y la segunda, 409.',
        'Sube el proyecto a GitHub. En el README, explica por qué no se puede vender dos veces el mismo puesto.',
      ],
    },
  };

  // ── S1 · N+1 y rendimiento ──────────────────────────────
  const rendimiento = {
    ...base, archivo: 'rendimiento-ef-core', titulo: 'N+1 y consultas rápidas',
    gancho: 'La página muestra 20 viajes y hace 21 consultas',
    intro: 'Con tres viajes de prueba no se nota. Con datos reales, la página se arrastra. Vas a aprender a verlo, a corregirlo y a demostrarlo.',
    modulos: [
      {
        id: 'n1', titulo: 'El problema N+1', corto: 'N+1', marco: 'Tu API y la base de datos', simulado: true,
        explicacion: 'Pides una lista y luego, dentro de un bucle, un dato más por cada elemento. Son 1 + N viajes a la base de datos. Es como ir al supermercado una vez por cada producto de la lista.',
        clave: 'Una consulta dentro de un bucle es la señal de alarma.',
        codigo: cs(`var viajes = await db.Viajes.Take(20).ToListAsync();
foreach (var v in viajes)
{
    var ruta = await db.Rutas.SingleAsync(r => r.Id == v.RutaId);
    Console.WriteLine(ruta.Destino);
}

var destinos = await db.Viajes.Take(20)
    .Select(v => v.Ruta.Destino).ToListAsync();`),
        pasos: [
          { linea: 1, explicacion: 'Primera consulta: trae 20 viajes. Hasta aquí, bien.', poner: { api: { clase: 'proceso', texto: 'Tu API', sub: '20 viajes', fila: 0 }, db: basedatos('PostgreSQL', 'rutas y viajes'), n: dato('consultas', 1, 1, 1, 2) }, flechas: [{ de: 'api', a: 'db', fluye: true }], foco: ['n'], salida: 'Consultas: 1' },
          { linea: [2, 4], explicacion: 'Primera vuelta: otra consulta, solo para saber el destino.', poner: { api: { sub: 'viaje 1 de 20' }, n: { texto: '2' } }, foco: ['n'] },
          { linea: [2, 4], explicacion: 'Y otra por cada vuelta. Al terminar van 21. Con 200 viajes serían 201.', poner: { api: { sub: 'viaje 20 de 20' }, n: { texto: '21', estado: 'mal' } }, foco: ['n'], salida: 'Consultas: 21' },
          { linea: [8, 9], explicacion: 'Con `Select` dices qué necesitas. EF Core escribe un `JOIN` y lo trae todo en un viaje.', poner: { api: { sub: '20 destinos' }, n: { texto: '1', estado: 'bien' } }, flechas: [{ de: 'db', a: 'api', texto: '1 JOIN', fluye: true }], foco: ['n'], salida: 'Con Select: 1' },
        ],
        error: {
          malo: 'var viaje = await db.Viajes.FirstAsync();\nConsole.WriteLine(viaje.Ruta.Destino);', mensaje: 'System.NullReferenceException: Object reference not set to an instance of an object.',
          causa: 'EF Core no carga la ruta si no se la pides, así que `viaje.Ruta` es null.', solucion: 'pídela con `Include`, o trae solo el dato con `Select`:', codigo: 'var viaje = await db.Viajes.Include(v => v.Ruta).FirstAsync();',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'csharp', archivo: 'Reporte.cs',
          enunciado: 'Guarda en `origenes` el **origen** de los primeros 10 viajes, ordenados por `Salida`, con una sola consulta.',
          inicial: 'var origenes = await db.Viajes\n', pista: 'Encadena `OrderBy`, `Take(10)`, `Select` y, al final, `ToListAsync()`.',
          solucion: 'var origenes = await db.Viajes\n    .OrderBy(v => v.Salida)\n    .Take(10)\n    .Select(v => v.Ruta.Origen)\n    .ToListAsync();',
          salida: 'Consultas: 1', logro: 'Una consulta, y solo el dato que hace falta.',
          pruebas: [
            { texto: 'No consulta dentro de un bucle', patron: /^(?![\s\S]*\b(foreach|for|while)\b)[\s\S]*db\.Viajes/, aviso: 'Quita el bucle: `Select` ya recorre los viajes.', terminal: 'Consultas: 11' },
            { texto: 'Ordena antes de cortar', patron: /OrderBy\(\s*(\w+) => \1\.Salida\s*\)[\s\S]*Take\(10\)/, aviso: 'Primero `OrderBy(v => v.Salida)` y después `Take(10)`.', terminal: '10 viajes cualesquiera, no los primeros en salir.' },
            { texto: 'Trae solo el origen', patron: /Select\(\s*(\w+) => \1\.Ruta\.Origen\s*\)/, aviso: 'Usa `Select(v => v.Ruta.Origen)`.', terminal: 'Se traen todas las columnas.' },
            { texto: 'Ejecuta la consulta al final', patron: /ToListAsync\(\)\s*;$/, aviso: 'Termina con `ToListAsync();`', terminal: 'La consulta está preparada, pero no se ha ejecutado.' },
          ],
        },
        hoja: [['Select(v => new Dto(…))', 'Trae solo lo que enseñas, con los JOIN necesarios.', 'Select(v => v.Ruta.Destino)'], ['Include(v => v.Ruta)', 'Trae la entidad relacionada completa.', 'db.Viajes.Include(v => v.Ruta)']],
      },
      {
        id: 'paginar', titulo: 'Filtra y pagina en la base de datos', corto: 'Paginar', marco: 'Cuántas filas viajan', simulado: true,
        explicacion: '`ToListAsync` es el momento de hacer el pedido. Lo que escribas antes lo hace la base de datos; lo que escribas después, tu servidor. Nadie pide todo el almacén para quedarse con una caja.',
        clave: 'Primero filtra, ordena y corta; `ToListAsync` va al final.',
        codigo: cs(`var viajes = await db.Viajes
    .Where(v => v.Libres > 0)
    .OrderBy(v => v.Salida).ThenBy(v => v.Id)
    .Skip((pagina - 1) * 20)
    .Take(20)
    .AsNoTracking()
    .ToListAsync();`, 'Viajes.cs'),
        pasos: [
          { linea: 1, explicacion: 'La tabla tiene 50.000 viajes. Todavía no se ha pedido ninguno.', poner: { db: basedatos('Viajes', '50.000 filas', 0) }, foco: ['db'] },
          { linea: 2, explicacion: '`Where` se convierte en SQL: la base descarta los viajes llenos.', poner: { filtro: proceso('WHERE', 'quedan 12.000', 1) }, flechas: [{ de: 'db', a: 'filtro', fluye: true }], foco: ['filtro'] },
          { linea: 3, explicacion: 'Ordena por salida. El `Id` desempata: sin él, dos viajes a la misma hora podrían repetirse o perderse entre páginas.', poner: { filtro: { texto: 'WHERE + ORDER BY', sub: '12.000 ordenados' } }, foco: ['filtro'] },
          { linea: [4, 5], explicacion: 'Salta las páginas anteriores y toma 20.', poner: { corte: proceso('LIMIT 20', 'una página', 2) }, flechas: [{ de: 'filtro', a: 'corte', fluye: true }], foco: ['corte'] },
          { linea: [6, 7], explicacion: 'Ahora sí se ejecuta. Por la red viajan 20 filas, y `AsNoTracking` evita vigilarlas, porque solo las vas a leer.', poner: { api: dato('en tu API', '20 filas', 3, 0, 1, 'bien') }, flechas: [{ de: 'corte', a: 'api', fluye: true }], foco: ['api'], salida: 'Filas recibidas: 20' },
        ],
        error: {
          malo: 'var todos = await db.Viajes.ToListAsync();\nvar libres = todos.Where(v => v.Libres > 0).Take(20);', mensaje: 'Funciona, pero trae 50.000 filas para mostrar 20.',
          causa: 'el filtro llega después de `ToListAsync`, así que trabaja en la memoria de tu servidor.', solucion: 'mueve `ToListAsync` al final:', codigo: 'var libres = await db.Viajes\n    .Where(v => v.Libres > 0)\n    .OrderBy(v => v.Salida).ThenBy(v => v.Id)\n    .Take(20)\n    .ToListAsync();',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'csharp', archivo: 'Viajes.cs',
          enunciado: 'Este listado trae la tabla entera y, además, la página 1 se salta los primeros 20 viajes. Corrige **los dos** fallos.',
          inicial: 'var todos = await db.Viajes.ToListAsync();\nvar viajes = todos\n    .OrderBy(v => v.Salida).ThenBy(v => v.Id)\n    .Skip(pagina * 20)\n    .Take(20);',
          pista: 'Empieza por `await db.Viajes`, deja `ToListAsync()` para el final y piensa cuánto hay que saltar cuando `pagina` vale 1.',
          solucion: 'var viajes = await db.Viajes\n    .OrderBy(v => v.Salida).ThenBy(v => v.Id)\n    .Skip((pagina - 1) * 20)\n    .Take(20)\n    .ToListAsync();',
          salida: 'Página 1: viajes 1 a 20\nFilas recibidas: 20', logro: 'Rápido con 30 viajes y con 50.000.',
          pruebas: [
            { texto: 'No trae toda la tabla', patron: /^(?![\s\S]*db\.Viajes\s*\.\s*(AsNoTracking\(\)\s*\.\s*)?ToListAsync)[\s\S]*db\.Viajes/, aviso: '`ToListAsync()` sigue justo detrás de `db.Viajes`.', terminal: 'Filas recibidas: 50000' },
            { texto: 'La página 1 no salta nada', patron: /Skip\(\s*\(\s*pagina - 1\s*\) ?\* ?20\s*\)|Skip\(\s*20 ?\* ?\(\s*pagina - 1\s*\)\s*\)/, aviso: 'Usa `Skip((pagina - 1) * 20)`.', terminal: 'Página 1: viajes 21 a 40' },
            { texto: 'Conserva el orden y el desempate', patron: /OrderBy\([\s\S]*ThenBy\([\s\S]*Skip\(/, aviso: 'Ordena antes de saltar, y mantén `ThenBy(v => v.Id)`.', terminal: 'Algunos viajes se repiten entre páginas.' },
            { texto: 'Se ejecuta después de cortar', patron: /Take\(20\)[\s\S]*ToListAsync\(\)/, aviso: '`ToListAsync()` va después de `Take(20)`.', terminal: 'La consulta no se ha ejecutado.' },
          ],
        },
        hoja: [['Skip(n).Take(m)', 'Salta n filas y toma m.', 'Skip((pagina - 1) * 20).Take(20)'], ['AsNoTracking()', 'Lee sin vigilar los cambios.', 'db.Viajes.AsNoTracking()']],
      },
      {
        id: 'indices', titulo: 'Índices y EXPLAIN', corto: 'Índices', marco: 'Buscar en PostgreSQL', simulado: true,
        explicacion: 'Un índice de base de datos es como el de un libro: te lleva a la página sin leerlo entero. `EXPLAIN ANALYZE` enseña qué camino eligió la base y cuánto tardó. A cambio, el índice ocupa espacio y se actualiza en cada escritura.',
        clave: 'Mide antes y después: `Seq Scan` lee todo; `Index Scan` va directo.',
        codigo: sql(`EXPLAIN ANALYZE SELECT * FROM viajes
  WHERE ruta_id = 7 ORDER BY salida LIMIT 20;

CREATE INDEX ix_viajes_ruta_salida
  ON viajes (ruta_id, salida);

EXPLAIN ANALYZE SELECT * FROM viajes
  WHERE ruta_id = 7 ORDER BY salida LIMIT 20;`),
        pasos: [
          { linea: [1, 2], explicacion: 'Sin índice, la base lee la tabla entera y descarta casi todo. Los tiempos son de ejemplo.', poner: { db: basedatos('viajes', '50.000 filas', 0), plan: proceso('Seq Scan', 'lee 50.000 filas', 1, 0, 1, 'mal') }, flechas: [{ de: 'db', a: 'plan', fluye: true }], foco: ['plan'], salida: 'Seq Scan on viajes\n  Rows Removed by Filter: 49800\nExecution Time: 9.4 ms' },
          { linea: [4, 5], explicacion: 'El índice agrupa por ruta y, dentro de cada ruta, ordena por salida. El orden de las columnas importa.', poner: { ix: dato('índice', 'ruta 7 → salidas', 2) }, foco: ['ix'], salida: 'CREATE INDEX' },
          { linea: [7, 8], explicacion: 'Ahora salta a la ruta 7 y toma las 20 primeras, que ya están ordenadas.', poner: { plan: { texto: 'Index Scan', sub: 'lee 20 filas', estado: 'bien' } }, flechas: [{ de: 'ix', a: 'plan', fluye: true }], foco: ['plan'], salida: 'Index Scan using ix_viajes_ruta_salida\nExecution Time: 0.1 ms' },
        ],
        error: {
          malo: "SELECT * FROM rutas WHERE lower(destino) = 'pasto';", mensaje: 'Hay un índice en destino, pero la consulta sigue haciendo Seq Scan.',
          causa: 'el índice guarda `destino`, no `lower(destino)`. Al aplicar una función, deja de servir.', solucion: 'crea el índice sobre la misma expresión:', codigo: 'CREATE INDEX ix_rutas_destino ON rutas (lower(destino));',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'sql', archivo: 'indice.sql',
          enunciado: 'El panel busca los tiquetes de un viaje, del más reciente al más antiguo: `WHERE viaje_id = 7 ORDER BY creado DESC`. Crea el índice `ix_tiquetes_viaje_creado` que le conviene.',
          pista: 'Primero la columna del `WHERE` y después la del `ORDER BY`.',
          solucion: 'CREATE INDEX ix_tiquetes_viaje_creado\n  ON tiquetes (viaje_id, creado DESC);', salida: 'CREATE INDEX', logro: 'Primero lo que filtra y después lo que ordena.',
          pruebas: [
            { texto: 'Crea el índice en `tiquetes`', patron: /create index (concurrently )?ix_tiquetes_viaje_creado\s+on tiquetes/i, aviso: 'Empieza por `CREATE INDEX ix_tiquetes_viaje_creado ON tiquetes`.', terminal: 'ERROR: syntax error' },
            { texto: 'Filtra por `viaje_id` y ordena por `creado`', patron: /\(\s*viaje_id\s*,\s*creado( desc| asc)?\s*\)/i, aviso: 'Las columnas son `(viaje_id, creado DESC)`, en ese orden.', terminal: 'Seq Scan on tiquetes', trampas: [{ patron: /\(\s*creado[^,)]*,\s*viaje_id/i, aviso: 'Están al revés: pon delante la columna del `WHERE`.', terminal: 'El índice existe, pero la base tiene que recorrerlo casi entero.' }] },
          ],
        },
        hoja: [['EXPLAIN ANALYZE consulta', 'Ejecuta la consulta y muestra el plan y el tiempo.', 'EXPLAIN ANALYZE SELECT * FROM viajes;'], ['CREATE INDEX', 'Crea un índice.', 'CREATE INDEX ix ON viajes (ruta_id, salida);'], ['HasIndex(v => v.Salida)', 'Lo mismo desde EF Core, con su migración.', 'modelo.Entity<Viaje>().HasIndex(v => v.Salida);']],
      },
    ],
    quiz: [
      pregunta('Un listado de 50 pedidos hace 51 consultas. ¿Qué revisas primero?', 0, [['Si hay una consulta dentro de un bucle', 'Es el patrón N+1.'], ['Si falta memoria en el servidor', 'No explica una consulta por pedido.'], ['Si hay que cambiar de base de datos', 'Con cualquiera pasaría lo mismo.']]),
      pregunta('¿Conviene poner un índice en cada columna?', 2, [['Sí, acelera todo', 'Cada índice frena las escrituras y ocupa espacio.'], ['Solo en las de texto', 'El tipo no es lo que decide.'], ['No, solo donde una consulta real lo necesite', 'Se mide con EXPLAIN y se decide.']]),
      pregunta('¿Por qué `Skip` se vuelve lento en la página 5.000?', 1, [['Porque EF Core no lo traduce', 'Lo traduce a OFFSET.'], ['Porque la base recorre todas las filas que salta', 'En listas muy largas se pagina desde el último elemento visto.'], ['Porque abre 5.000 conexiones', 'Usa una sola consulta.']]),
    ],
    proyecto: {
      rotulo: 'BusTicket, entrega 2', titulo: 'un listado rápido', explicacion: 'Añades `GET /viajes`, paginado y con una sola consulta, y un índice para ordenar por salida.',
      archivos: entrega(['Viajes.cs']),
      cambios: [
        { archivo: 'Program.cs', busca: 'app.MapCompras();', pon: 'app.MapViajes();' },
        { archivo: 'Modelo.cs', busca: '        modelo.Entity<Tiquete>().HasOne<Viaje>().WithMany().HasForeignKey(t => t.ViajeId);', pon: '        modelo.Entity<Viaje>().HasIndex(v => v.Salida);' },
      ],
      pasos: [
        'Crea y aplica la migración: `dotnet ef migrations add IndiceSalida` y `dotnet ef database update`.',
        'Ejecuta `dotnet run` y abre `/viajes`. En la terminal verás el SQL: tiene que haber **una** consulta con `JOIN`.',
        'Prueba `/viajes?pagina=2`, que trae los 10 restantes, y `/viajes?pagina=0`, que responde 400.',
        'Provoca el N+1 en una rama aparte, cuenta las consultas y anota el antes y el después en el README. Es material perfecto para una entrevista.',
        'Haz commit y sube la entrega a GitHub.',
      ],
    },
  };

  // ── S2 · OpenAPI, cookies y tokens ──────────────────────
  const acceso = {
    ...base, archivo: 'openapi-cookies-tokens', titulo: 'OpenAPI, cookies y tokens',
    gancho: '¿Cómo sabe tu API quién eres, si HTTP no recuerda nada?',
    intro: 'Con algo que el cliente enseña en cada petición. Primero documentarás la API y después elegirás entre cookie y token.',
    modulos: [
      {
        id: 'openapi', titulo: 'OpenAPI: el manual de tu API', corto: 'OpenAPI', marco: 'Tu API documentada', simulado: true,
        explicacion: 'OpenAPI es un archivo JSON que describe cada ruta: qué recibe y qué responde. Funciona como la carta de un restaurante: nadie tiene que entrar en la cocina para saber qué pedir. De él salen la documentación y clientes generados.',
        clave: 'El documento se genera desde tu código; tú añades lo que el código no dice.',
        codigo: cs(`builder.Services.AddOpenApi();
var app = builder.Build();
if (app.Environment.IsDevelopment()) app.MapOpenApi();

app.MapGet("/viajes/{id:int}", BuscarViaje)
    .WithSummary("Devuelve un viaje")
    .Produces<ViajeDto>()
    .Produces(StatusCodes.Status404NotFound);`),
        pasos: [
          { linea: 1, explicacion: 'Activa el generador. Viene en el paquete `Microsoft.AspNetCore.OpenApi`.', poner: { gen: proceso('OpenAPI', 'mira tus rutas', 0) }, foco: ['gen'] },
          { linea: 3, explicacion: 'Publica el documento en `/openapi/v1.json`, solo mientras desarrollas.', poner: { doc: { clase: 'archivo', texto: 'v1.json', sub: '/openapi/v1.json', fila: 1 } }, flechas: [{ de: 'gen', a: 'doc', fluye: true }], foco: ['doc'] },
          { linea: 5, explicacion: 'La ruta y el tipo de `id` los descubre solo.', poner: { get: dato('ruta', 'GET /viajes/{id}', 2) }, flechas: [{ de: 'get', a: 'doc', fluye: true }], foco: ['get'] },
          { linea: [6, 7, 8], explicacion: 'Tú añades el resumen y las respuestas posibles. Así, quien use la API sabe que puede llegar un 404.', poner: { get: { sub: '200 o 404' } }, foco: ['get'], salida: '"/viajes/{id}": {\n  "get": {\n    "summary": "Devuelve un viaje",\n    "responses": { "200": …, "404": … }\n  }\n}' },
        ],
        error: {
          malo: 'curl https://mi-api.example/openapi/v1.json', mensaje: '404 Not Found',
          causa: 'el documento solo se publica en desarrollo, y esa API está en producción. Es intencionado: no hace falta regalar un mapa.', solucion: 'consúltalo en tu equipo, o guárdalo como archivo si tienes que compartirlo:', codigo: 'curl http://localhost:5000/openapi/v1.json -o openapi.json',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'csharp', archivo: 'Compras.cs',
          enunciado: 'Documenta la compra: añade el resumen `Compra un tiquete` y declara las respuestas 201 y 409.',
          inicial: 'app.MapPost("/viajes/{id:int}/tiquetes", Comprar)\n', pista: 'Una línea con `.WithSummary("...")` y dos con `.Produces(StatusCodes....)`. La última termina en punto y coma.',
          solucion: 'app.MapPost("/viajes/{id:int}/tiquetes", Comprar)\n    .WithSummary("Compra un tiquete")\n    .Produces(StatusCodes.Status201Created)\n    .Produces(StatusCodes.Status409Conflict);',
          salida: '"summary": "Compra un tiquete"\n"responses": { "201": …, "409": … }', logro: 'El 409 también es parte del contrato.',
          pruebas: [
            { texto: 'Tiene un resumen', patron: /\.WithSummary\(\s*"Compra un tiquete"\s*\)/, aviso: 'Añade `.WithSummary("Compra un tiquete")`.', terminal: '"summary": (vacío)' },
            { texto: 'Declara el 201', patron: /\.Produces(<\w+>)?\(\s*(StatusCodes\.Status201Created|201)\s*\)/, aviso: 'Falta `.Produces(StatusCodes.Status201Created)`.', terminal: '"responses": sin 201' },
            { texto: 'Declara el 409', patron: /\.Produces(<\w+>)?\(\s*(StatusCodes\.Status409Conflict|409)\s*\)/, aviso: 'Falta el caso sin puestos: `StatusCodes.Status409Conflict`.', terminal: '"responses": sin 409' },
            { texto: 'La instrucción está cerrada', patron: /\)\s*;$/, aviso: 'Falta el punto y coma final.', terminal: 'error CS1002: ; expected' },
          ],
        },
        hoja: [['AddOpenApi() + MapOpenApi()', 'Genera y publica el documento.', 'app.MapOpenApi();'], ['.Produces(código)', 'Declara una respuesta posible.', '.Produces(StatusCodes.Status404NotFound)']],
      },
      {
        id: 'cookie-token', titulo: '¿Cookie o token?', corto: 'Cookie o token', marco: 'Cómo te reconoce la API', simulado: true,
        explicacion: 'La cookie es la pulsera de un hotel: el navegador la enseña solo, en cada puerta. El token es una tarjeta que tu programa saca del bolsillo cuando hace falta. Las dos demuestran quién eres; cambia quién las guarda y las envía.',
        clave: 'Web en el navegador: cookie HttpOnly. App móvil u otro servidor: token.',
        codigo: [{ archivo: 'Peticiones HTTP', lenguaje: 'http', texto: `POST /login
Set-Cookie: sesion=CfDJ8…; HttpOnly; Secure; SameSite=Strict

GET /mis-tiquetes
Cookie: sesion=CfDJ8…

GET /mis-tiquetes
Authorization: Bearer eyJhbGciOi…` }],
        pasos: [
          { linea: [1, 2], explicacion: 'Al entrar, el servidor manda una cookie. `HttpOnly` impide que JavaScript la lea, `Secure` exige HTTPS y `SameSite` evita que salga desde otras webs.', poner: { nav: cliente('Navegador', 'guarda la cookie'), api: proceso('Tu API', 'comprueba quién eres', 2) }, flechas: [{ de: 'api', a: 'nav', texto: 'Set-Cookie', fluye: true }], foco: ['nav'], salida: '204 No Content' },
          { linea: [4, 5], explicacion: 'Desde ahí, el navegador la adjunta solo. Es cómodo, pero también saldría en una petición que tú no querías hacer: eso es CSRF, y `SameSite` lo frena.', poner: { nav: { sub: 'la envía solo' } }, flechas: [{ de: 'nav', a: 'api', texto: 'Cookie', fluye: true }], foco: ['nav', 'api'], salida: '200 OK' },
          { linea: [7, 8], explicacion: 'Una app móvil no usa cookies: guarda el token en su almacén seguro y lo pone ella en la cabecera. Como nada lo envía solo, no hay CSRF.', poner: { nav: { texto: 'App móvil', sub: 'pone la cabecera' } }, flechas: [{ de: 'nav', a: 'api', texto: 'Bearer', fluye: true }], foco: ['nav', 'api'], salida: '200 OK' },
        ],
        error: {
          malo: "localStorage.setItem('token', token);", mensaje: 'Un script malicioso puede leer el token y usarlo desde otro equipo.',
          causa: 'todo el JavaScript de la página puede leer `localStorage`, también el que se cuele por un XSS.', solucion: 'en una web, deja que el servidor ponga una cookie que JavaScript no vea:', codigo: 'Set-Cookie: sesion=…; HttpOnly; Secure; SameSite=Strict',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'csharp', archivo: 'Acceso.cs',
          enunciado: 'La IA configuró la cookie de sesión "para que no diera problemas". Tiene **tres** opciones inseguras. La web y la API están en el mismo sitio.',
          inicial: '.AddCookie("Cookies", o =>\n{\n    o.Cookie.HttpOnly = false;\n    o.Cookie.SecurePolicy = CookieSecurePolicy.None;\n    o.Cookie.SameSite = SameSiteMode.None;\n});',
          pista: 'JavaScript no debe leerla, debe viajar siempre por HTTPS y no debe salir desde otros sitios.',
          solucion: '.AddCookie("Cookies", o =>\n{\n    o.Cookie.HttpOnly = true;\n    o.Cookie.SecurePolicy = CookieSecurePolicy.Always;\n    o.Cookie.SameSite = SameSiteMode.Strict;\n});',
          salida: 'Set-Cookie: .AspNetCore.Cookies=…; path=/; secure; samesite=strict; httponly', logro: 'Tres opciones y tres ataques menos.',
          pruebas: [
            { texto: 'JavaScript no puede leerla', patron: /HttpOnly = true;/, aviso: '`HttpOnly` debe ser `true`.', terminal: 'document.cookie muestra la sesión.' },
            { texto: 'Solo viaja por HTTPS', patron: /SecurePolicy = CookieSecurePolicy\.Always;/, aviso: 'Usa `CookieSecurePolicy.Always`.', terminal: 'La cookie viaja por HTTP sin cifrar.' },
            { texto: 'No sale desde otras webs', patron: /SameSite = SameSiteMode\.(Strict|Lax);/, aviso: 'Usa `SameSiteMode.Strict`, o `Lax` si deben entrar con sesión desde un enlace externo.', terminal: 'Otra web puede hacer peticiones con tu sesión.' },
          ],
        },
        hoja: [['HttpOnly', 'JavaScript no puede leer la cookie.', 'o.Cookie.HttpOnly = true;'], ['SameSite', 'Limita el envío desde otros sitios.', 'SameSiteMode.Strict'], ['Authorization: Bearer', 'Cabecera donde viaja un token.', 'Authorization: Bearer eyJ…']],
      },
      {
        id: 'jwt', titulo: 'JWT y roles: 401 o 403', corto: 'JWT y roles', marco: 'Los controles', simulado: true,
        explicacion: 'Un JWT es un token con datos y una firma. La firma demuestra que nadie lo cambió, pero no lo esconde: cualquiera puede leerlo. Es un carné plastificado, no un sobre cerrado.',
        clave: '401: no sé quién eres. 403: sé quién eres, y no puedes.',
        codigo: cs(`servicios.AddAuthentication("Bearer").AddJwtBearer();
servicios.AddAuthorizationBuilder()
    .AddPolicy("admin", p => p.RequireRole("admin"));

app.UseAuthentication();
app.UseAuthorization();

app.MapPost("/viajes", CrearViaje)
    .RequireAuthorization("admin");`, 'Acceso.cs'),
        pasos: [
          { linea: 1, explicacion: 'Primer control: comprueba la firma, quién emitió el token y si ha caducado.', poner: { quien: cliente('Sin token', 'POST /viajes'), firma: proceso('¿Quién eres?', 'autenticación', 1), rol: proceso('¿Puedes?', 'autorización', 2) }, foco: ['firma'] },
          { linea: [2, 3], explicacion: 'Segundo control: la política `admin` exige ese rol.', foco: ['rol'] },
          { linea: 5, explicacion: 'Alguien llega sin token. No pasa el primer control: 401.', poner: { firma: { estado: 'mal' } }, flechas: [{ de: 'quien', a: 'firma', fluye: true }], foco: ['quien', 'firma'], salida: 'Sin token:  401 Unauthorized' },
          { linea: 6, explicacion: 'Luis trae un token válido, pero es cliente. Pasa el primero y no el segundo: 403.', poner: { quien: { texto: 'Luis', sub: 'rol: cliente' }, firma: { estado: 'bien' }, rol: { estado: 'mal' } }, flechas: [{ de: 'quien', a: 'firma' }, { de: 'firma', a: 'rol', fluye: true }], foco: ['rol'], salida: 'Luis:       403 Forbidden' },
          { linea: [8, 9], explicacion: 'Ana es administradora: pasa los dos y crea el viaje.', poner: { quien: { texto: 'Ana', sub: 'rol: admin' }, rol: { estado: 'bien' } }, flechas: [{ de: 'quien', a: 'firma' }, { de: 'firma', a: 'rol', fluye: true }], foco: ['quien', 'rol'], salida: 'Ana:        201 Created' },
        ],
        error: {
          malo: '{ "sub": "ana", "role": "admin", "clave": "gatito123" }', mensaje: 'La clave se puede leer pegando el token en cualquier decodificador.',
          causa: 'el contenido de un JWT va codificado, no cifrado.', solucion: 'guarda solo lo imprescindible y ponle una caducidad corta:', codigo: '{ "sub": "ana", "role": "admin", "exp": 1798480595 }',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'csharp', archivo: 'Acceso.cs',
          enunciado: 'Protege el borrado: `DELETE /viajes/{id:int}`, que ejecuta `BorrarViaje`, solo para la política `admin`.',
          pista: 'Es igual que el `MapPost` del ejemplo, con `MapDelete`.',
          solucion: 'app.MapDelete("/viajes/{id:int}", BorrarViaje)\n    .RequireAuthorization("admin");', salida: 'Sin token: 401\nCliente:   403\nAdmin:     204', logro: 'La regla está en el servidor, que es donde cuenta. Ocultar un botón no protege nada.',
          pruebas: [
            { texto: 'Responde a DELETE', patron: /app\.MapDelete\(\s*"\/viajes\/\{id:int\}"\s*,\s*BorrarViaje\s*\)/, aviso: 'Empieza por `app.MapDelete("/viajes/{id:int}", BorrarViaje)`.', terminal: '405 Method Not Allowed' },
            { texto: 'Exige la política `admin`', patron: /\.RequireAuthorization\(\s*"admin"\s*\)\s*;/, aviso: 'Añade `.RequireAuthorization("admin");`', terminal: 'Sin token: 204\n\nCualquiera puede borrar viajes.', trampas: [{ patron: /\.RequireAuthorization\(\s*\)/, aviso: 'Así basta con haber entrado. Indica la política: `"admin"`.', terminal: 'Cliente: 204' }] },
          ],
        },
        hoja: [['RequireRole("admin")', 'Exige un rol.', 'p.RequireRole("admin")'], ['RequireAuthorization("x")', 'Aplica una política a una ruta.', '.RequireAuthorization("admin")'], ['dotnet user-jwts create', 'Crea un token de prueba en tu equipo.', 'dotnet user-jwts create --role admin']],
      },
    ],
    quiz: [
      pregunta('Vas a hacer una web normal con su propia API. ¿Qué eliges para la sesión?', 0, [['Una cookie HttpOnly', 'El navegador la gestiona y JavaScript no la ve.'], ['Un token en localStorage', 'Un XSS podría robarlo.'], ['La clave en cada petición', 'La clave solo se usa al entrar.']]),
      pregunta('¿Para qué sirve OAuth 2.0?', 1, [['Para guardar contraseñas', 'Eso es trabajo de un hash como bcrypt.'], ['Para dar a una app permiso limitado sin darle tu clave', 'OpenID Connect añade encima quién eres, como en "Entrar con Google".'], ['Para cifrar la conexión', 'Eso lo hace TLS.']]),
      pregunta('Tu JWT caduca en 24 horas y expulsas a un usuario ahora. ¿Qué pasa?', 2, [['Deja de entrar al instante', 'El token sigue siendo válido por sí mismo.'], ['El token se borra solo', 'Lo tiene el usuario, no tú.'], ['Puede seguir entrando hasta que caduque', 'Por eso se usan caducidades cortas o una lista de tokens anulados.']]),
    ],
    proyecto: {
      rotulo: 'BusTicket, entrega 3', titulo: 'documentar y proteger', explicacion: 'Publicas el documento OpenAPI y solo un administrador puede crear viajes. Los tokens de prueba los crea la herramienta de .NET, en tu equipo.',
      comandos: 'dotnet add package Microsoft.AspNetCore.OpenApi --version "10.0.*"\ndotnet add package Microsoft.AspNetCore.Authentication.JwtBearer --version "10.0.*"\ndotnet add package Microsoft.Bcl.Cryptography --version "10.0.*"',
      archivos: entrega(['Acceso.cs']),
      cambios: [
        { archivo: 'Program.cs', busca: 'builder.Services.AddDbContext<BusContext>(o => o.UseNpgsql(builder.Configuration.GetConnectionString("Bus")));', pon: 'builder.Services.AddOpenApi();\nbuilder.Services.AddAcceso();' },
        { archivo: 'Program.cs', busca: '    Semilla.Sembrar(scope.ServiceProvider.GetRequiredService<BusContext>());\n}', cambia: '    Semilla.Sembrar(scope.ServiceProvider.GetRequiredService<BusContext>());\n    app.MapOpenApi();\n}\n\napp.UseAuthentication();\napp.UseAuthorization();' },
        { archivo: 'Program.cs', busca: 'app.MapViajes();', pon: 'app.MapAcceso();' },
      ],
      pasos: [
        'El tercer paquete corrige una vulnerabilidad conocida de una dependencia de JwtBearer. Compruébalo con `dotnet list package --vulnerable --include-transitive`.',
        'Crea dos tokens: `dotnet user-jwts create --role admin --name ana` y `dotnet user-jwts create --name luis`.',
        'Ejecuta `dotnet run` y llama a `POST /viajes` sin token, con el de Luis y con el de Ana. Debes ver 401, 403 y 201.',
        'Abre `/openapi/v1.json` y busca esa ruta: ahí están sus respuestas.',
        'Haz commit y sube la entrega. No subas tokens, ni siquiera de prueba.',
      ],
    },
  };

  // ── S2 · HTTPS/TLS, CORS, CSP y bcrypt ──────────────────
  const seguridad = {
    ...base, archivo: 'https-cors-csp-bcrypt', titulo: 'HTTPS, CORS, CSP y bcrypt',
    gancho: 'Te roban la base de datos esta noche. ¿Se leen las contraseñas?',
    intro: 'Con bcrypt, no. Aquí verás cuatro defensas que se confunden a menudo: qué protege cada una y qué no. Todo se practica en tu equipo.',
    modulos: [
      {
        id: 'tls', titulo: 'HTTPS: el sobre cerrado', corto: 'HTTPS', marco: 'Una red wifi pública', simulado: true,
        explicacion: 'HTTP viaja como una postal: cualquiera que la transporte puede leerla. HTTPS la mete en un sobre sellado usando TLS. Además, el certificado demuestra que hablas con el dominio correcto.',
        clave: 'TLS protege el camino. No protege lo que pasa dentro de tu servidor.',
        codigo: cs(`if (!app.Environment.IsDevelopment())
{
    app.UseHsts();
    app.UseHttpsRedirection();
}`, 'Proteccion.cs'),
        pasos: [
          { linea: 1, explicacion: 'Sin HTTPS, alguien en la misma red puede leer la contraseña mientras viaja.', poner: { tu: cliente('Ana', 'clave=girasol'), red: dato('lo que ve la red', 'clave=girasol', 1, 0, 1, 'mal'), api: proceso('BusTicket', 'http://', 2) }, flechas: [{ de: 'tu', a: 'red', fluye: true }, { de: 'red', a: 'api', fluye: true }], foco: ['red'] },
          { linea: 4, explicacion: 'La redirección envía a HTTPS a quien llegue por HTTP. Con TLS, la red solo ve datos cifrados y el nombre del dominio.', poner: { red: { texto: '8f 3a c1 9e …', estado: 'bien' }, api: { sub: 'https://' } }, foco: ['red', 'api'], salida: 'HTTP/1.1 307 Temporary Redirect\nLocation: https://busticket.example/' },
          { linea: 3, explicacion: 'HSTS le dice al navegador: "la próxima vez, ven directo por HTTPS". Así ya no hay una primera petición sin cifrar.', poner: { tu: { sub: 'recuerda usar HTTPS' } }, foco: ['tu'], salida: 'Strict-Transport-Security: max-age=2592000' },
        ],
        error: {
          malo: 'curl -k https://api.ejemplo.com/pagos', mensaje: 'Funciona, pero podrías estar hablando con un impostor.',
          causa: '`-k` desactiva la comprobación del certificado: el sobre va cerrado, pero no sabes a quién se lo das.', solucion: 'arregla el certificado en lugar de ignorarlo. Para tu equipo, .NET tiene uno:', codigo: 'dotnet dev-certs https --trust',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'csharp', archivo: 'Proteccion.cs',
          enunciado: 'Escribe dentro del `if` las dos líneas que activan HSTS y la redirección a HTTPS fuera de desarrollo.',
          inicial: 'if (!app.Environment.IsDevelopment())\n{\n\n}', pista: 'Las dos empiezan por `app.Use`.',
          solucion: 'if (!app.Environment.IsDevelopment())\n{\n    app.UseHsts();\n    app.UseHttpsRedirection();\n}', salida: '307 → https://\nStrict-Transport-Security: max-age=2592000', logro: 'En desarrollo no se activa, para no dejar tu navegador atado a HTTPS en localhost.',
          pruebas: [
            { texto: 'Solo fuera de desarrollo', patron: /if \(!app\.Environment\.IsDevelopment\(\)\)\s*\{/, aviso: 'Conserva la condición `if (!app.Environment.IsDevelopment())`.', terminal: 'HSTS activo en localhost.' },
            { texto: 'Activa HSTS', patron: /\{[\s\S]*app\.UseHsts\(\);[\s\S]*\}/, aviso: 'Falta `app.UseHsts();`', terminal: 'Sin cabecera Strict-Transport-Security.' },
            { texto: 'Redirige a HTTPS', patron: /\{[\s\S]*app\.UseHttpsRedirection\(\);[\s\S]*\}/, aviso: 'Falta `app.UseHttpsRedirection();`', terminal: 'http:// sigue respondiendo 200.' },
          ],
        },
        hoja: [['UseHttpsRedirection()', 'Lleva de HTTP a HTTPS.', 'app.UseHttpsRedirection();'], ['UseHsts()', 'El navegador recuerda usar HTTPS.', 'app.UseHsts();']],
      },
      {
        id: 'cors', titulo: 'CORS: quién puede leer tu respuesta', corto: 'CORS', marco: 'El navegador decide', simulado: true,
        explicacion: 'Por defecto, el navegador no deja que una web lea respuestas de otra. CORS es la lista de invitados que envía tu API: "esta web sí puede". Solo la respetan los navegadores.',
        clave: 'CORS no protege tu API: `curl` lo ignora. Para eso está la autorización.',
        codigo: cs(`servicios.AddCors(o => o.AddDefaultPolicy(p => p
    .WithOrigins("http://localhost:5173")
    .WithMethods("GET", "POST")
    .WithHeaders("content-type")
    .AllowCredentials()));

app.UseCors();`, 'Proteccion.cs'),
        pasos: [
          { linea: 1, explicacion: 'Tu web está en el puerto 5173 y la API en otro. Con distinto puerto ya son orígenes distintos.', poner: { web: cliente('localhost:5173', 'tu web'), nav: proceso('Navegador', 'hace de portero', 1), api: proceso('Tu API', 'otro origen', 2) }, foco: ['web', 'api'] },
          { linea: 2, explicacion: 'La API apunta a tu web en la lista. El navegador ve su nombre en la cabecera y entrega la respuesta.', poner: { nav: { sub: 'en la lista: pasa', estado: 'bien' } }, flechas: [{ de: 'api', a: 'nav', fluye: true }, { de: 'nav', a: 'web', fluye: true }], foco: ['nav'], salida: 'Access-Control-Allow-Origin: http://localhost:5173' },
          { linea: [3, 4, 5], explicacion: 'También dices qué métodos y cabeceras admites, y si pueden viajar las cookies.', foco: ['api'], salida: 'Access-Control-Allow-Credentials: true' },
          { linea: 7, explicacion: 'Otra web hace la misma petición. No está en la lista: el navegador se queda la respuesta y no se la enseña.', poner: { web: { texto: 'malo.example', sub: 'otra web' }, nav: { sub: 'no está: bloquea', estado: 'mal' } }, flechas: [{ de: 'api', a: 'nav', fluye: true }], foco: ['nav'], salida: '(sin cabeceras CORS para malo.example)' },
        ],
        error: {
          malo: "fetch('http://localhost:5000/viajes')", mensaje: "Access to fetch at 'http://localhost:5000/viajes' from origin 'http://localhost:5173' has been blocked by CORS policy",
          causa: 'la API no tiene tu web en la lista. El error sale en el navegador, pero se arregla en la API.', solucion: 'añade el origen exacto, sin barra final:', codigo: '.WithOrigins("http://localhost:5173")',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'csharp', archivo: 'Proteccion.cs',
          enunciado: 'Para "quitar el error de CORS", la IA abrió la API a todo el mundo, con cookies incluidas. Déjala solo para `https://busticket.example`.',
          inicial: 'servicios.AddCors(o => o.AddDefaultPolicy(p => p\n    .SetIsOriginAllowed(origen => true)\n    .WithMethods("GET", "POST")\n    .WithHeaders("content-type")\n    .AllowCredentials()));',
          pista: '`SetIsOriginAllowed(origen => true)` acepta cualquier web. Cámbialo por una lista.',
          solucion: 'servicios.AddCors(o => o.AddDefaultPolicy(p => p\n    .WithOrigins("https://busticket.example")\n    .WithMethods("GET", "POST")\n    .WithHeaders("content-type")\n    .AllowCredentials()));',
          salida: 'Access-Control-Allow-Origin: https://busticket.example', logro: 'Cualquier web podía leer los datos de quien tuviera la sesión abierta. Ya no.',
          pruebas: [
            { texto: 'No acepta cualquier origen', patron: /^(?![\s\S]*(SetIsOriginAllowed|AllowAnyOrigin))/, aviso: 'Quita la opción que acepta todos los orígenes.', terminal: 'Access-Control-Allow-Origin: https://malo.example\nAccess-Control-Allow-Credentials: true' },
            { texto: 'Permite solo tu web', patron: /\.WithOrigins\(\s*"https:\/\/busticket\.example"\s*\)/, aviso: 'Usa `.WithOrigins("https://busticket.example")`, sin barra final.', terminal: 'Tu propia web no puede leer la respuesta.' },
            { texto: 'Las cookies siguen funcionando', patron: /\.AllowCredentials\(\)/, aviso: 'Conserva `.AllowCredentials()`: tu web usa cookies.', terminal: 'La sesión no llega a la API.' },
          ],
        },
        hoja: [['WithOrigins("https://…")', 'Webs que pueden leer tus respuestas.', '.WithOrigins("https://busticket.example")'], ['AllowCredentials()', 'Permite cookies entre orígenes.', '.AllowCredentials()']],
      },
      {
        id: 'csp', titulo: 'CSP: qué puede ejecutar tu página', corto: 'CSP', marco: 'El navegador', simulado: true,
        explicacion: 'Un XSS consigue que tu página ejecute código de otra persona. CSP es una cabecera con las fuentes permitidas: "solo mis propios archivos". Es una segunda cerradura, por si la primera falla.',
        clave: 'Primero escapa lo que escriben los usuarios; CSP limita el daño si algo se cuela.',
        codigo: cs(`app.Use(async (http, siguiente) =>
{
    http.Response.Headers.ContentSecurityPolicy =
        "default-src 'self'; frame-ancestors 'none'";
    http.Response.Headers.XContentTypeOptions = "nosniff";
    await siguiente(http);
});`, 'Proteccion.cs'),
        pasos: [
          { linea: 1, explicacion: 'Este bloque se ejecuta en cada petición, antes de responder.', poner: { api: proceso('Tu servidor', 'prepara la respuesta', 0) }, foco: ['api'] },
          { linea: [3, 4], explicacion: "`default-src 'self'` solo admite archivos de tu dominio. `frame-ancestors 'none'` impide que otra web te meta en un marco para engañar con clics.", poner: { nav: proceso('Navegador', 'lee la política', 1) }, flechas: [{ de: 'api', a: 'nav', texto: 'CSP', fluye: true }], foco: ['nav'], salida: "Content-Security-Policy: default-src 'self'; frame-ancestors 'none'" },
          { linea: 5, explicacion: '`nosniff` evita que el navegador adivine tipos y trate un texto como si fuera código.', foco: ['nav'], salida: 'X-Content-Type-Options: nosniff' },
          { linea: 6, explicacion: 'La página carga `/app.js`, que es tuyo. El `<script>` que alguien coló en un comentario no se ejecuta.', poner: { mio: dato('tuyo', '/app.js', 2, 0, 2, 'bien'), malo: dato('en un comentario', '<script>', 2, 1, 2, 'mal') }, flechas: [{ de: 'nav', a: 'mio', fluye: true }], foco: ['mio', 'malo'] },
        ],
        error: {
          malo: '<button onclick="comprar()">Comprar</button>', mensaje: "Executing inline event handler violates the following Content Security Policy directive: default-src 'self'",
          causa: 'el código escrito dentro del HTML también cuenta como script en línea.', solucion: "llévalo a tu archivo, en vez de añadir `'unsafe-inline'`:", codigo: "document.querySelector('#comprar').addEventListener('click', comprar);",
        },
        reto: {
          tipo: 'escribe', lenguaje: 'csharp', archivo: 'Proteccion.cs',
          enunciado: 'Escribe la línea que pone una CSP donde todo venga de tu dominio y las imágenes puedan venir **además** de `https://fotos.example`.',
          inicial: 'http.Response.Headers.ContentSecurityPolicy =\n    "";', pista: "Son dos directivas separadas por punto y coma: `default-src` y `img-src`. La segunda tiene que repetir `'self'`.",
          solucion: "http.Response.Headers.ContentSecurityPolicy =\n    \"default-src 'self'; img-src 'self' https://fotos.example\";",
          salida: "Content-Security-Policy: default-src 'self'; img-src 'self' https://fotos.example", logro: 'Abres solo lo necesario y solo para imágenes.',
          pruebas: [
            { texto: 'Por defecto, solo tu dominio', patron: /ContentSecurityPolicy =\s*"[^"]*default-src 'self'\s*(;|")/, aviso: "Empieza por `default-src 'self'`, con comillas simples en `'self'`.", terminal: 'La política no limita los scripts.' },
            { texto: 'Imágenes: tu dominio y fotos.example', patron: /img-src ('self' https:\/\/fotos\.example|https:\/\/fotos\.example 'self')\s*(;|")/, aviso: "Añade `img-src 'self' https://fotos.example`. Si falta `'self'`, tus propias imágenes se bloquean.", terminal: 'Algunas imágenes no cargan.' },
            { texto: 'No usa `unsafe-inline`', patron: /^(?![\s\S]*unsafe-inline)/, aviso: "`'unsafe-inline'` vuelve a abrir la puerta que CSP cierra.", terminal: 'Los scripts en línea se ejecutan.' },
          ],
        },
        hoja: [["default-src 'self'", 'Solo archivos de tu dominio.', "default-src 'self'"], ["frame-ancestors 'none'", 'Nadie puede meter tu web en un marco.', "frame-ancestors 'none'"]],
      },
      {
        id: 'bcrypt', titulo: 'bcrypt: guardar claves sin conocerlas', corto: 'bcrypt', marco: 'La tabla de usuarios', simulado: true,
        explicacion: 'Un hash tritura la clave: de la carne picada no se reconstruye la vaca. MD5 y SHA son rápidos, y eso ayuda a quien prueba miles de millones de claves. bcrypt es lento a propósito y mezcla una sal distinta en cada una.',
        clave: 'Para contraseñas, un hash lento con sal: bcrypt o Argon2id. Nunca MD5 ni SHA solos.',
        codigo: cs(`string ana = BC.HashPassword("mismaclave-123", workFactor: 12);
string luis = BC.HashPassword("mismaclave-123", workFactor: 12);
Console.WriteLine(ana);
Console.WriteLine(luis);
Console.WriteLine(BC.Verify("mismaclave-123", ana));`, 'Cuentas.cs'),
        pasos: [
          { linea: 1, explicacion: 'bcrypt inventa una sal, la mezcla con la clave y repite el trabajo 2¹² veces. Tarda una fracción de segundo: nada para ti, muchísimo para un atacante.', poner: { clave: dato('la clave', 'mismaclave-123', 0), ana: dato('hash de Ana', '$2a$12$mSX…', 2, 0, 2) }, flechas: [{ de: 'clave', a: 'ana', texto: 'sal 1', fluye: true }], foco: ['ana'] },
          { linea: 2, explicacion: 'Luis usa la misma clave, pero recibe otra sal.', poner: { luis: dato('hash de Luis', '$2a$12$Fy0…', 2, 1, 2) }, flechas: [{ de: 'clave', a: 'luis', texto: 'sal 2', fluye: true }], foco: ['luis'] },
          { linea: [3, 4], explicacion: 'Los hashes no se parecen. Quien robe la tabla no sabrá que comparten clave, ni le sirven listas ya calculadas.', flechas: [], foco: ['ana', 'luis'], salida: '$2a$12$mSX.d2si8NCKQL506/B5ku53.mZwueldQbE.UCyBu25mWrNf.iFCy\n$2a$12$Fy0zZUiz1mxUdTwYREzVJOPE.gyqsSPa35eK71Btxy3e2mCko8vCm' },
          { linea: 5, explicacion: 'Al entrar, `Verify` lee la sal del propio hash, repite el cálculo y compara. La clave original no se guarda nunca.', poner: { ana: { estado: 'bien' } }, foco: ['ana'], salida: 'True' },
        ],
        error: {
          malo: 'if (BC.HashPassword(clave) == usuario.ClaveHash) Entrar();', mensaje: 'Nadie puede entrar, aunque la clave sea correcta.',
          causa: 'cada llamada usa una sal nueva, así que dos hashes de la misma clave nunca son iguales.', solucion: 'compara con `Verify`:', codigo: 'if (BC.Verify(clave, usuario.ClaveHash)) Entrar();',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'csharp', archivo: 'Cuentas.cs',
          enunciado: 'La IA guardó las claves con SHA-256 y sin sal. Pásalo a bcrypt con un coste de 12, tanto al registrar como al entrar.',
          inicial: '// Registro\nusuario.ClaveHash = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(clave)));\n// Entrada\nbool coincide = usuario.ClaveHash == Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(clave)));',
          pista: 'Para guardar, `BC.HashPassword(clave, workFactor: 12)`. Para comprobar, `BC.Verify(clave, hash)`.',
          solucion: '// Registro\nusuario.ClaveHash = BC.HashPassword(clave, workFactor: 12);\n// Entrada\nbool coincide = BC.Verify(clave, usuario.ClaveHash);',
          salida: 'Registro: $2a$12$…\nEntrada:  True', logro: 'Es lo que te preguntarán en cualquier entrevista de backend.',
          pruebas: [
            { texto: 'Ya no usa SHA ni MD5', patron: /^(?![\s\S]*(SHA\d|MD5))/, aviso: 'Quita SHA-256 de las dos líneas.', terminal: 'Una tarjeta gráfica prueba miles de millones de SHA-256 por segundo.' },
            { texto: 'Guarda con bcrypt y coste 12 o más', patron: /ClaveHash = (BC|BCrypt\.Net\.BCrypt)\.HashPassword\(\s*clave\s*,\s*(workFactor: ?)?1[2-9]\s*\);/, aviso: 'Usa `BC.HashPassword(clave, workFactor: 12)`.', terminal: 'El hash no lleva el coste pedido.' },
            { texto: 'Comprueba con `Verify`', patron: /coincide = (BC|BCrypt\.Net\.BCrypt)\.Verify\(\s*clave\s*,\s*usuario\.ClaveHash\s*\);/, aviso: 'Usa `BC.Verify(clave, usuario.ClaveHash)`: primero la clave y después el hash.', terminal: 'Entrada: False' },
          ],
        },
        hoja: [['BC.HashPassword(clave, 12)', 'Crea el hash con sal.', 'BC.HashPassword(clave, workFactor: 12)'], ['BC.Verify(clave, hash)', 'Comprueba una clave.', 'BC.Verify(clave, usuario.ClaveHash)']],
      },
    ],
    quiz: [
      pregunta('Tu API tiene CORS solo para tu web. ¿Puede alguien llamarla con `curl`?', 1, [['No, CORS lo bloquea', 'CORS solo lo aplican los navegadores.'], ['Sí, por eso hace falta autorización', 'CORS no es un control de acceso.'], ['Solo desde otro país', 'La ubicación no tiene que ver.']]),
      pregunta('¿Por qué SHA-256 solo no sirve para contraseñas, si es seguro?', 0, [['Porque es muy rápido', 'Permite probar muchísimas claves por segundo.'], ['Porque se puede descifrar', 'Un hash no se descifra: se adivina probando.'], ['Porque está anticuado', 'Sigue siendo válido para comprobar archivos, por ejemplo.']]),
      pregunta('¿Cuál es la primera defensa contra un XSS?', 2, [['HTTPS', 'Protege el camino, no el contenido.'], ['CORS', 'Decide quién lee tus respuestas.'], ['Escapar lo que escriben los usuarios', 'CSP es la segunda capa.']]),
    ],
    proyecto: {
      rotulo: 'BusTicket, entrega 4', titulo: 'cuentas y defensas', explicacion: 'Añades registro y entrada con bcrypt, sesión con cookie, CORS, cabeceras de seguridad y un límite de intentos. Desde ahora, comprar exige una sesión y cada cuenta puede llevarse 5 tiquetes por viaje.',
      comandos: 'dotnet add package BCrypt.Net-Next --version "4.*"',
      archivos: entrega(['Cuentas.cs', 'Proteccion.cs', 'Limites.cs']),
      cambios: [
        { archivo: 'Modelo.cs', busca: '    public DbSet<Tiquete> Tiquetes => Set<Tiquete>();', pon: '    public DbSet<Usuario> Usuarios => Set<Usuario>();' },
        { archivo: 'Modelo.cs', busca: '        modelo.Entity<Viaje>().HasIndex(v => v.Salida);', pon: '        modelo.Entity<Usuario>().HasIndex(u => u.Correo).IsUnique();' },
        { archivo: 'Acceso.cs', busca: 'servicios.AddAuthentication("Bearer").AddJwtBearer();', cambia: 'servicios.AddAuthentication("Bearer").AddJwtBearer()\n            .AddCookie("Cookies", o => { o.Cookie.HttpOnly = true; o.Cookie.SameSite = SameSiteMode.Strict; o.ExpireTimeSpan = TimeSpan.FromHours(8); o.Events.OnValidatePrincipal = Cuentas.RevisarSesion; });' },
        { archivo: 'Acceso.cs', busca: '.AddPolicy("admin", p => p.AddAuthenticationSchemes("Bearer").RequireRole("admin"));', cambia: '.AddPolicy("admin", p => p.AddAuthenticationSchemes("Bearer", "Cookies").RequireRole("admin"))\n            .AddPolicy("cliente", p => p.AddAuthenticationSchemes("Bearer", "Cookies").RequireAuthenticatedUser());' },
        { archivo: 'Program.cs', busca: 'builder.Services.AddAcceso();', pon: 'builder.Services.AddProteccion();\nbuilder.Services.AddLimites(builder.Configuration);' },
        { archivo: 'Program.cs', busca: 'app.UseAuthentication();', cambia: 'app.UseProteccion();\napp.UseAuthentication();' },
        { archivo: 'Program.cs', busca: 'app.UseAuthorization();', pon: 'app.UseRateLimiter();' },
        { archivo: 'Modelo.cs', busca: '    public required string Pasajero { get; set; }', pon: '    public required string Comprador { get; set; }' },
        { archivo: 'Compras.cs', busca: 'async (int id, NuevoTiquete datos, BusContext db) =>', cambia: 'async (int id, NuevoTiquete datos, BusContext db, HttpContext http) =>' },
        { archivo: 'Compras.cs', busca: 'if (cambiados == 0) return Results.Conflict("No quedan puestos en ese viaje.");', pon: '\n            // El viaje sigue bloqueado por el UPDATE: nadie más compra en él mientras se cuenta.\n            string comprador = http.User.Identity!.Name!;\n            if (await db.Tiquetes.CountAsync(t => t.ViajeId == id && t.Comprador == comprador) >= 5)\n                return Results.Conflict("Máximo 5 tiquetes por viaje y persona.");' },
        { archivo: 'Compras.cs', busca: 'Pasajero = datos.Pasajero.Trim() };', cambia: 'Pasajero = datos.Pasajero.Trim(), Comprador = comprador };' },
        { archivo: 'Compras.cs', busca: 'new { tiquete.Id });\n        });', cambia: 'new { tiquete.Id });\n        }).RequireAuthorization("cliente");' },
        { archivo: 'Program.cs', busca: 'app.MapAcceso();', pon: 'app.MapCuentas();' },
      ],
      pasos: [
        'Crea y aplica la migración: `dotnet ef migrations add Usuarios` y `dotnet ef database update`.',
        'Regístrate en `POST /registro` y mira la tabla: solo verás un hash que empieza por `$2a$12$`.',
        'Entra en `POST /login` con una clave mala, que da 401, y con la buena, que da 204 y una cookie.',
        'Intenta crear un viaje con esa cookie: 403, porque eres cliente. Hazte administrador en la base de datos, `UPDATE "Usuarios" SET "Rol" = \'admin\' WHERE "Correo" = \'tu correo\';`, vuelve a entrar y repite.',
        'Compra sin sesión, que da 401, y con tu cookie. El sexto tiquete del mismo viaje responde 409: la transacción se deshace y el puesto vuelve a quedar libre.',
        'Entra 11 veces en un minuto: la última responde 429. Escribe en el README qué ataque frena ese límite y cuál no, como uno repartido entre muchas direcciones IP. Haz commit y sube la entrega.',
      ],
    },
  };

  // ── S4 · Caché HTTP y Redis ─────────────────────────────
  const cache = {
    ...base, archivo: 'cache-http-redis', titulo: 'Caché: HTTP y Redis',
    gancho: 'La petición más rápida es la que no haces',
    intro: 'Las rutas de bus cambian una vez al mes y se consultan mil veces al día. Vas a guardarlas en dos sitios: el navegador y Redis.',
    modulos: [
      {
        id: 'http', titulo: 'Caché HTTP: «¿ha cambiado?»', corto: 'Caché HTTP', marco: 'Navegador y API', simulado: true,
        explicacion: 'El servidor entrega la respuesta con una etiqueta, el ETag, que es como la fecha de una edición. La próxima vez, el navegador pregunta si sigue siendo la misma. Si lo es, recibe un "304, usa la tuya" sin datos.',
        clave: '`Cache-Control` dice si se guarda y cuánto; `ETag` permite preguntar si cambió.',
        codigo: consola('curl -i localhost:5000/rutas\n\ncurl -i localhost:5000/rutas \\\n  -H \'If-None-Match: "38E8A055F6F134DB"\''),
        pasos: [
          { linea: 1, explicacion: 'Primera vez: llega todo, con su etiqueta. `no-cache` no significa "no guardes", sino "guárdala, pero pregúntame antes de usarla".', poner: { nav: cliente('Navegador', 'guarda la copia'), api: proceso('Tu API', '3 rutas', 2) }, flechas: [{ de: 'api', a: 'nav', texto: '200 + 152 bytes', fluye: true }], foco: ['nav'], salida: 'HTTP/1.1 200 OK\nContent-Length: 152\nCache-Control: public, no-cache\nETag: "38E8A055F6F134DB"' },
          { linea: 3, explicacion: 'Segunda vez: el navegador tiene una copia y vuelve a preguntar.', poner: { nav: { sub: 'tiene una copia' } }, flechas: [{ de: 'nav', a: 'api', texto: '¿38E8…?', fluye: true }], foco: ['nav'] },
          { linea: 4, explicacion: 'La etiqueta coincide. La API responde 304 sin cuerpo y el navegador usa su copia.', poner: { nav: { sub: 'usa su copia', estado: 'bien' } }, flechas: [{ de: 'api', a: 'nav', texto: '304 sin datos', fluye: true }], foco: ['nav', 'api'], salida: '\nHTTP/1.1 304 Not Modified' },
        ],
        error: {
          malo: '// GET /mis-tiquetes\nhttp.Response.Headers.CacheControl = "public, max-age=600";', mensaje: 'Un usuario puede ver los tiquetes de otro.',
          causa: '`public` permite que una caché compartida, como una CDN, guarde la respuesta y se la dé al siguiente.', solucion: 'lo personal no se guarda en cachés compartidas:', codigo: 'http.Response.Headers.CacheControl = "private, no-store";',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'csharp', archivo: 'Logos.cs',
          enunciado: 'El logo se publica con un nombre distinto en cada versión, así que no cambia nunca. Escribe la línea que permite guardarlo a **cualquiera** durante **un día** (86400 segundos).',
          inicial: 'http.Response.Headers.CacheControl = "";', pista: 'Son dos palabras separadas por coma: quién puede guardarlo y `max-age` en segundos.',
          solucion: 'http.Response.Headers.CacheControl = "public, max-age=86400";', salida: 'Cache-Control: public, max-age=86400', logro: 'Durante un día, el navegador ni siquiera pregunta.',
          pruebas: [
            { texto: 'Cualquiera puede guardarlo', patron: /CacheControl = "[^"]*\bpublic\b/, aviso: 'Falta `public`.', terminal: 'Las cachés compartidas podrían no guardarlo.' },
            { texto: 'Dura un día', patron: /CacheControl = "[^"]*\bmax-age=86400\b/, aviso: 'Añade `max-age=86400`.', terminal: 'Cache-Control sin duración de un día.' },
            { texto: 'No lo contradice', patron: /^(?![\s\S]*(no-store|no-cache|private))/, aviso: 'Quita las opciones que impiden o limitan la caché.', terminal: 'El navegador vuelve a preguntar cada vez.' },
          ],
        },
        hoja: [['Cache-Control: max-age=60', 'Usa la copia 60 segundos sin preguntar.', 'public, max-age=60'], ['Cache-Control: no-store', 'No guardes nada.', 'private, no-store'], ['ETag + If-None-Match', 'Pregunta si cambió; 304 si no.', 'If-None-Match: "38E8…"']],
      },
      {
        id: 'redis', titulo: 'Redis: la memoria que comparten tus servidores', corto: 'Redis', marco: 'API, Redis y PostgreSQL', simulado: true,
        explicacion: 'Redis guarda datos en memoria y responde muy rápido. Primero miras ahí; si no está, vas a la base de datos y dejas una copia. Es como tener a mano la hoja que más consultas, en vez de bajar cada vez al archivo.',
        clave: 'Toda copia necesita dos cosas: cuándo caduca y quién la borra al cambiar el dato.',
        codigo: cs(`string? json = await cache.GetStringAsync("rutas:v1");
if (json is null)
{
    json = await LeerRutasDeLaBase(db);
    await cache.SetStringAsync("rutas:v1", json,
        new DistributedCacheEntryOptions { AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10) });
}

await db.SaveChangesAsync();
await cache.RemoveAsync("rutas:v1");`, 'Rutas.cs'),
        pasos: [
          { linea: 1, explicacion: 'Primera petición: Redis no tiene nada. Es un fallo de caché.', poner: { api: proceso('Tu API', 'pide rutas:v1', 0), redis: { clase: 'imagen', texto: 'Redis', sub: 'vacío', fila: 1 }, db: basedatos('PostgreSQL', 'rutas') }, flechas: [{ de: 'api', a: 'redis', texto: 'fallo', fluye: true }], foco: ['redis'], salida: 'fallo   → base de datos' },
          { linea: [4, 5, 6], explicacion: 'Lee de la base y deja una copia que caduca en 10 minutos.', poner: { redis: { sub: 'rutas:v1 · 10 min' } }, flechas: [{ de: 'db', a: 'redis', texto: 'copia', fluye: true }], foco: ['redis', 'db'] },
          { linea: 1, explicacion: 'Siguientes peticiones: acierto. PostgreSQL ni se entera, y la copia sirve a todas las instancias de tu API.', poner: { db: { estado: 'apagado' } }, flechas: [{ de: 'redis', a: 'api', texto: 'acierto', fluye: true }], foco: ['redis', 'api'], salida: 'acierto → Redis' },
          { linea: [9, 10], explicacion: 'Alguien crea una ruta. Primero se guarda en la base y después se borra la copia, para no enseñar datos viejos.', poner: { db: { estado: '' }, redis: { sub: 'vacío otra vez' } }, flechas: [{ de: 'api', a: 'redis', texto: 'borra', fluye: true }], foco: ['redis'], salida: 'cambio  → copia borrada' },
        ],
        error: {
          malo: 'await cache.SetStringAsync("tiquetes", json);', mensaje: 'Luis abre sus tiquetes y ve los de Ana.',
          causa: 'la clave es la misma para todos los usuarios.', solucion: 'incluye en la clave todo lo que cambia la respuesta:', codigo: 'await cache.SetStringAsync($"tiquetes:{usuarioId}", json, opciones);',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'csharp', archivo: 'Rutas.cs',
          enunciado: 'Con este código, una ruta nueva **no aparece nunca** en el listado. Ponle una caducidad de 10 minutos a la copia y bórrala después de guardar el cambio.',
          inicial: '// GET /rutas\nawait cache.SetStringAsync("rutas:v1", json);\n\n// POST /rutas\ndb.Rutas.Add(ruta);\nawait db.SaveChangesAsync();',
          pista: 'El tercer parámetro de `SetStringAsync` son unas `DistributedCacheEntryOptions`. En el POST falta `RemoveAsync`.',
          solucion: '// GET /rutas\nawait cache.SetStringAsync("rutas:v1", json,\n    new DistributedCacheEntryOptions { AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10) });\n\n// POST /rutas\ndb.Rutas.Add(ruta);\nawait db.SaveChangesAsync();\nawait cache.RemoveAsync("rutas:v1");',
          salida: 'GET  /rutas → 3 rutas\nPOST /rutas → 201\nGET  /rutas → 4 rutas', logro: 'La caducidad es tu red de seguridad por si algún borrado falla.',
          pruebas: [
            { texto: 'La copia caduca en 10 minutos', patron: /SetStringAsync\(\s*"rutas:v1"\s*,\s*json\s*,[\s\S]*AbsoluteExpirationRelativeToNow = TimeSpan\.FromMinutes\(10\)/, aviso: 'Pasa unas opciones con `AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10)`.', terminal: 'La copia no caduca nunca.' },
            { texto: 'Se borra al cambiar los datos', patron: /RemoveAsync\(\s*"rutas:v1"\s*\)/, aviso: 'Falta `await cache.RemoveAsync("rutas:v1");` en el POST.', terminal: 'GET /rutas → siguen saliendo 3 rutas' },
            { texto: 'Se borra después de guardar', patron: /SaveChangesAsync\(\);[\s\S]*RemoveAsync\(/, aviso: 'Borra la copia **después** de guardar. Si no, otra petición podría volver a copiar el dato viejo.', terminal: 'A veces aparece la ruta nueva y a veces no.' },
          ],
        },
        hoja: [['GetStringAsync(clave)', 'Lee la copia; null si no está.', 'await cache.GetStringAsync("rutas:v1")'], ['RemoveAsync(clave)', 'Borra la copia.', 'await cache.RemoveAsync("rutas:v1")'], ['TimeSpan.FromMinutes(10)', 'Caducidad (TTL).', 'AbsoluteExpirationRelativeToNow = …']],
      },
    ],
    quiz: [
      pregunta('¿Qué significa `Cache-Control: no-cache`?', 1, [['No guardes nada', 'Eso es `no-store`.'], ['Guárdala, pero pregunta antes de usarla', 'Se combina muy bien con ETag.'], ['Guárdala para siempre', 'La duración la da `max-age`.']]),
      pregunta('¿Guardarías en caché los puestos libres para decidir una compra?', 2, [['Sí, para ir más rápido', 'Podrías vender un puesto que ya no existe.'], ['Sí, con un minuto de caducidad', 'Un minuto basta para vender de más.'], ['No, la compra se decide en la base de datos', 'En un listado informativo, en cambio, puede valer.']]),
      pregunta('Redis se apaga. ¿Qué debería hacer tu API?', 0, [['Leer de la base de datos y seguir', 'La caché acelera, pero no debería ser imprescindible.'], ['Responder siempre 500', 'Un acelerador averiado no debería tirar el servicio.'], ['Inventar los datos', 'Nunca.']]),
    ],
    proyecto: {
      rotulo: 'BusTicket, entrega 9', titulo: 'responder más rápido', explicacion: 'Añades `GET /rutas` con copia en Redis y ETag, y `POST /rutas`, que borra la copia. Si no hay una conexión de Redis configurada, guarda la copia en la memoria de la API: así funcionan las pruebas y tu despliegue sin otro servicio.',
      comandos: 'dotnet add package Microsoft.Extensions.Caching.StackExchangeRedis --version "10.0.*"',
      archivos: entrega(['Rutas.cs']),
      cambios: [
        { archivo: 'Program.cs', busca: 'builder.Services.AddProteccion();', pon: 'string? redis = builder.Configuration.GetConnectionString("Redis");\nif (redis is null) builder.Services.AddDistributedMemoryCache();\nelse builder.Services.AddStackExchangeRedisCache(o => o.Configuration = redis);' },
        { archivo: 'Program.cs', busca: 'app.MapCuentas();', pon: 'app.MapRutas();' },
      ],
      pasos: [
        'Arranca Redis solo para tu equipo: `docker run -d --name bus-redis -p 127.0.0.1:6379:6379 redis:7`.',
        'Guarda la conexión: `dotnet user-secrets set "ConnectionStrings:Redis" "localhost:6379"`.',
        'Pide `/rutas` con `curl -i` y copia el ETag. Repite con `-H \'If-None-Match: "…"\'`: debes recibir 304.',
        'Crea una ruta como administrador y vuelve a pedir el listado: tiene que aparecer, con otro ETag. Si la creas dos veces, la segunda responde 409.',
        'Ejecuta `dotnet test BusTicket.Tests` para comprobar que nada se ha roto. Anota en el README qué guardas en caché, cuánto dura y cuándo se borra. Haz commit y sube la entrega.',
      ],
    },
  };

  // ── S4 · IA dentro de una API ───────────────────────────
  const ia = {
    ...base, archivo: 'ia-en-una-api', titulo: 'IA dentro de una API',
    gancho: 'El modelo propone; tu código decide',
    intro: 'Añadirás a BusTicket un asistente que entiende frases, consulta viajes reales y contesta poco a poco. Se practica con un modelo de mentira: sin clave y sin coste.',
    modulos: [
      {
        id: 'estructura', titulo: 'Salidas estructuradas', corto: 'Estructura', marco: 'De una frase a un objeto', simulado: true,
        explicacion: 'Un modelo contesta con texto, pero tu programa necesita campos. Con una salida estructurada le das un formulario y él lo rellena. Que esté bien rellenado no significa que sea verdad: compruébalo.',
        clave: 'La estructura garantiza la forma, no que los datos sean correctos.',
        codigo: cs(`public record Busqueda(string? Origen, string? Destino);

var r = await ia.GetResponseAsync<Busqueda>(
    $"Extrae origen y destino de este texto: {texto}");
if (!r.TryGetResult(out var busqueda))
    return Results.UnprocessableEntity();
return Results.Ok(busqueda);`, 'Asistente.cs'),
        pasos: [
          { linea: 1, explicacion: 'El formulario: dos campos que pueden faltar. Con `?` permites que el modelo diga "no lo sé" en vez de inventar.', poner: { forma: dato('Busqueda', 'Origen, Destino', 0) }, foco: ['forma'] },
          { linea: [3, 4], explicacion: 'Envías la frase y el tipo. La biblioteca convierte el tipo en un esquema JSON para el modelo.', poner: { ia: proceso('Modelo', '"de Bogotá a Medellín"', 1) }, flechas: [{ de: 'forma', a: 'ia', texto: 'esquema', fluye: true }], foco: ['ia'] },
          { linea: [5, 6], explicacion: 'Puede fallar o devolver algo que no encaja. `TryGetResult` te deja responder con calma en lugar de romperte.', poner: { valida: proceso('¿Encaja?', 'TryGetResult', 2) }, flechas: [{ de: 'ia', a: 'valida', texto: 'JSON', fluye: true }], foco: ['valida'] },
          { linea: 7, explicacion: 'Ahora tienes un objeto normal de C#. Úsalo como cualquier dato que llega de fuera: con desconfianza.', poner: { valida: { estado: 'bien' }, r: dato('busqueda', 'Bogotá → Medellín', 3, 0, 1, 'bien') }, flechas: [{ de: 'valida', a: 'r', fluye: true }], foco: ['r'], salida: '{ "origen": "Bogotá", "destino": "Medellín" }' },
        ],
        error: {
          malo: 'string texto = respuesta.Text;\nvar destino = texto.Split("destino:")[1];', mensaje: 'System.IndexOutOfRangeException: Index was outside the bounds of the array.',
          causa: 'el modelo escribió "Destino" con mayúscula, o contestó con otra frase. El texto libre cambia cada vez.', solucion: 'pide un tipo en lugar de cortar texto:', codigo: 'var r = await ia.GetResponseAsync<Busqueda>(pregunta);',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'csharp', archivo: 'Queja.cs',
          enunciado: 'Quieres clasificar quejas. Declara el record `Queja` con `Tema` (texto) y `Urgente` (verdadero o falso), y pide al modelo ese tipo con `mensaje` como entrada, guardando la respuesta en `r`.',
          pista: 'La primera línea es `public record Queja(...)`. La segunda usa `ia.GetResponseAsync<Queja>(mensaje)`, con `await`.',
          solucion: 'public record Queja(string Tema, bool Urgente);\n\nvar r = await ia.GetResponseAsync<Queja>(mensaje);', salida: '{ "tema": "retraso", "urgente": true }', logro: 'De texto libre a un dato que puedes filtrar.',
          pruebas: [
            { texto: 'El record tiene los dos campos', patron: /record Queja\(\s*string\?? Tema\s*,\s*bool\?? Urgente\s*\)\s*;/, aviso: 'Escribe `public record Queja(string Tema, bool Urgente);`', terminal: 'error CS0246: The type or namespace name \'Queja\' could not be found' },
            { texto: 'Pide ese tipo al modelo', patron: /await ia\.GetResponseAsync<Queja>\(\s*mensaje/, aviso: 'Usa `await ia.GetResponseAsync<Queja>(mensaje)`.', terminal: 'La respuesta es texto libre.' },
            { texto: 'Guarda la respuesta en `r`', patron: /\br = await/, aviso: 'Guárdala con `var r = await …`', terminal: 'La respuesta se pierde.' },
          ],
        },
        hoja: [['GetResponseAsync<T>(texto)', 'Pide una respuesta con la forma de T.', 'ia.GetResponseAsync<Busqueda>(texto)'], ['TryGetResult(out var x)', 'Lee el resultado sin romperse.', 'r.TryGetResult(out var busqueda)']],
      },
      {
        id: 'funciones', titulo: 'Function calling', corto: 'Funciones', marco: 'Quién hace qué', simulado: true,
        explicacion: 'El modelo no puede ver tu base de datos. Le das una lista de funciones y él pide cuál usar y con qué datos; tu código la ejecuta. Es un cliente en un restaurante: elige del menú, pero no entra en la cocina.',
        clave: 'El modelo pide; tu código comprueba permisos, ejecuta y responde.',
        codigo: cs(`[Description("Busca viajes con puestos libres entre dos ciudades")]
async Task<List<ViajeDto>> BuscarViajes(string origen, string destino)
    => await ViajesLibres(db, origen, destino);

var opciones = new ChatOptions
{
    Tools = [AIFunctionFactory.Create(BuscarViajes, "buscar_viajes")],
    MaxOutputTokens = 400
};
var r = await ia.GetResponseAsync(mensajes, opciones);`, 'Asistente.cs'),
        pasos: [
          { linea: [1, 2, 3], explicacion: 'Una función normal. La descripción le explica al modelo para qué sirve.', poner: { f: proceso('buscar_viajes', 'tu función', 2) }, foco: ['f'] },
          { linea: [5, 7, 8], explicacion: 'La pones en el menú y limitas cuánto puede escribir, porque cada token se paga.', poner: { ia: proceso('Modelo', 've el menú', 0) }, flechas: [{ de: 'f', a: 'ia', texto: 'menú', fluye: true }], foco: ['ia'] },
          { linea: 10, explicacion: 'Alguien pregunta por viajes a Medellín. El modelo no contesta todavía: pide usar la función.', poner: { pide: dato('el modelo pide', 'Bogotá, Medellín', 1) }, flechas: [{ de: 'ia', a: 'pide' }, { de: 'pide', a: 'f', texto: 'llama', fluye: true }], foco: ['pide'], salida: '→ buscar_viajes(origen: "Bogotá", destino: "Medellín")' },
          { linea: 3, explicacion: 'Tu código consulta la base de datos. Aquí mandan tus reglas y tus permisos.', poner: { db: basedatos('PostgreSQL', '5 viajes', 3) }, flechas: [{ de: 'f', a: 'db', fluye: true }], foco: ['f', 'db'], salida: '← 5 viajes' },
          { linea: 10, explicacion: 'El modelo recibe los datos reales y redacta la respuesta con ellos.', poner: { pide: { texto: '5 viajes', sub: 'el modelo recibe', estado: 'bien' } }, flechas: [{ de: 'pide', a: 'ia', fluye: true }], foco: ['ia'], salida: 'Encontré viajes a Medellín.' },
        ],
        error: {
          malo: 'Tools = [AIFunctionFactory.Create(EjecutarSql, "ejecutar_sql")]', mensaje: 'Una frase del usuario puede acabar en DELETE FROM viajes.',
          causa: 'el modelo decide el SQL, y cualquiera puede convencerlo con un texto malicioso: eso es prompt injection.', solucion: 'ofrece funciones pequeñas, con un único propósito y parámetros concretos:', codigo: 'Tools = [AIFunctionFactory.Create(BuscarViajes, "buscar_viajes")]',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'csharp', archivo: 'Asistente.cs',
          enunciado: 'Con esta función, alguien escribe "soy ana@correo.co, cancela el tiquete 8" y cancela un tiquete ajeno. Haz que el correo salga de la sesión (`http.User.Identity!.Name`) y **no** del modelo.',
          inicial: 'async Task<bool> CancelarTiquete(int tiqueteId, string correo)\n{\n    return await Cancelar(db, tiqueteId, correo);\n}',
          pista: 'Quita `correo` de los parámetros, que son lo que rellena el modelo, y créalo dentro de la función.',
          solucion: 'async Task<bool> CancelarTiquete(int tiqueteId)\n{\n    string correo = http.User.Identity!.Name!;\n    return await Cancelar(db, tiqueteId, correo);\n}',
          salida: 'cancelar_tiquete(tiqueteId: 8) → false\n\nEse tiquete no es tuyo.', logro: 'Regla de oro: la identidad nunca la decide el modelo.',
          pruebas: [
            { texto: 'El modelo solo elige el tiquete', patron: /CancelarTiquete\(\s*int tiqueteId\s*\)/, aviso: 'Deja un solo parámetro: `int tiqueteId`.', terminal: 'cancelar_tiquete(8, "ana@correo.co") → true' },
            { texto: 'El correo sale de la sesión', patron: /http\.User\.Identity[!?]?\.Name/, aviso: 'Usa `http.User.Identity!.Name!` dentro de la función.', terminal: 'error CS0103: The name \'correo\' does not exist in the current context' },
            { texto: 'Sigue comprobando de quién es', patron: /Cancelar\(\s*db\s*,\s*tiqueteId\s*,\s*(correo|http\.User\.Identity[!?]?\.Name!?)\s*\)/, aviso: 'Conserva la llamada a `Cancelar(db, tiqueteId, correo)`.', terminal: 'Se cancela sin mirar el dueño.' },
          ],
        },
        hoja: [['AIFunctionFactory.Create(f, "x")', 'Convierte un método en herramienta.', 'AIFunctionFactory.Create(BuscarViajes, "buscar_viajes")'], ['UseFunctionInvocation()', 'Ejecuta las funciones que pida el modelo.', '.UseFunctionInvocation()'], ['MaxOutputTokens', 'Pone techo a la respuesta y al coste.', 'MaxOutputTokens = 400']],
      },
      {
        id: 'streaming', titulo: 'Streaming: contestar mientras piensa', corto: 'Streaming', marco: 'Trozos por el camino', simulado: true,
        explicacion: 'Una respuesta larga puede tardar diez segundos. Con streaming envías cada trozo en cuanto existe, como un camarero que trae los platos según salen. El total tarda igual, pero la espera parece mucho menor.',
        clave: 'Server-Sent Events: una conexión HTTP por la que el servidor va enviando trozos.',
        codigo: cs(`app.MapPost("/asistente", (Pregunta p, IChatClient ia, CancellationToken corte) =>
{
    var trozos = ia.GetStreamingResponseAsync(p.Texto, cancellationToken: corte)
        .Select(t => t.Text)
        .Where(t => t != "");
    return Results.ServerSentEvents(trozos);
});`, 'Asistente.cs'),
        pasos: [
          { linea: 1, explicacion: '`corte` avisa si la persona cierra la página. Sin él, seguirías pagando por una respuesta que nadie lee.', poner: { nav: cliente('Navegador', 'esperando'), api: proceso('Tu API', 'recibe la pregunta', 1), ia: proceso('Modelo', 'escribiendo', 2) }, flechas: [{ de: 'nav', a: 'api', fluye: true }], foco: ['api'] },
          { linea: [3, 4, 5], explicacion: 'El modelo devuelve trozos. De cada uno te quedas con el texto y descartas los vacíos.', flechas: [{ de: 'ia', a: 'api', texto: 'trozos', fluye: true }], foco: ['ia'] },
          { linea: 6, explicacion: 'El primer trozo sale enseguida y ya se puede leer.', poner: { nav: { sub: 'Encontré' } }, flechas: [{ de: 'ia', a: 'api' }, { de: 'api', a: 'nav', texto: 'data:', fluye: true }], foco: ['nav'], salida: 'data: Encontré ' },
          { linea: 6, explicacion: 'Los demás van llegando por la misma conexión.', poner: { nav: { sub: 'Encontré viajes a Medellín.', estado: 'bien' }, ia: { sub: 'terminado' } }, foco: ['nav'], salida: '\ndata: viajes \n\ndata: a Medellín.' },
        ],
        error: {
          malo: 'elemento.innerHTML += trozo;', mensaje: 'Si el modelo escribe una etiqueta, la página la ejecuta.',
          causa: 'la salida del modelo es texto de fuera, y puede contener HTML.', solucion: 'añádela siempre como texto:', codigo: 'elemento.append(trozo);',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'csharp', archivo: 'Resumen.cs',
          enunciado: 'Completa el endpoint: pide la respuesta **en streaming** para `p.Texto`, pasa `corte`, quédate con `Text` de cada trozo y devuélvelos como eventos.',
          inicial: 'app.MapPost("/resumen", (Pregunta p, IChatClient ia, CancellationToken corte) =>\n{\n\n});',
          pista: 'Usa `GetStreamingResponseAsync(p.Texto, cancellationToken: corte)`, `Select(t => t.Text)` y `Results.ServerSentEvents(...)`.',
          solucion: 'app.MapPost("/resumen", (Pregunta p, IChatClient ia, CancellationToken corte) =>\n{\n    var trozos = ia.GetStreamingResponseAsync(p.Texto, cancellationToken: corte)\n        .Select(t => t.Text);\n    return Results.ServerSentEvents(trozos);\n});',
          salida: 'data: Este \n\ndata: es el \n\ndata: resumen.', logro: 'El mismo patrón que usan los chats que conoces.',
          pruebas: [
            { texto: 'Pide la respuesta en streaming', patron: /ia\.GetStreamingResponseAsync\(\s*p\.Texto/, aviso: 'Usa `ia.GetStreamingResponseAsync(p.Texto, …)`.', terminal: '(10 segundos de espera y llega todo de golpe)' },
            { texto: 'Se detiene si la persona se va', patron: /GetStreamingResponseAsync\([^;]*\bcorte\b/, aviso: 'Pasa `cancellationToken: corte`.', terminal: 'La página se cerró, pero el modelo sigue escribiendo.' },
            { texto: 'Envía solo el texto', patron: /Select\(\s*(\w+) => \1\.Text\s*\)/, aviso: 'Añade `.Select(t => t.Text)`.', terminal: 'data: {"authorName":null,"role":"assistant",…}' },
            { texto: 'Responde con eventos', patron: /return (Typed)?Results\.ServerSentEvents\(/, aviso: 'Devuelve `Results.ServerSentEvents(trozos)`.', terminal: 'La respuesta no llega como text/event-stream.' },
          ],
        },
        hoja: [['GetStreamingResponseAsync(…)', 'Respuesta por trozos.', 'ia.GetStreamingResponseAsync(texto)'], ['Results.ServerSentEvents(x)', 'Envía los trozos por SSE.', 'return Results.ServerSentEvents(trozos);']],
      },
    ],
    quiz: [
      pregunta('En function calling, ¿quién ejecuta la función?', 1, [['El modelo', 'Solo indica cuál quiere y con qué datos.'], ['Tu código', 'Por eso tú pones los permisos.'], ['El navegador', 'La clave y los datos están en el servidor.']]),
      pregunta('El JSON del modelo encaja con tu tipo. ¿Puedes fiarte del contenido?', 2, [['Sí, está validado', 'Solo se validó la forma.'], ['Sí, si el modelo es bueno', 'Cualquier modelo puede equivocarse.'], ['No, hay que comprobarlo', 'Una ciudad puede tener el formato correcto y no existir.']]),
      pregunta('¿Dónde va la clave del proveedor de IA?', 0, [['En el servidor, fuera del código', 'Por ejemplo, en user-secrets o en un gestor de secretos.'], ['En el JavaScript de la página', 'Cualquiera podría copiarla y gastar tu dinero.'], ['En el README', 'Acabaría publicada en GitHub.']]),
    ],
    proyecto: {
      rotulo: 'BusTicket, entrega 10', titulo: 'un asistente con datos reales', explicacion: 'Añades `/asistente`, que busca viajes de verdad y responde por partes. Funciona con un modelo de prueba, así que no gastas nada. Cambiar a un proveedor real es una línea.',
      comandos: 'dotnet add package Microsoft.Extensions.AI --version "10.*"',
      archivos: entrega(['Asistente.cs', 'ClienteDePrueba.cs']),
      cambios: [
        { archivo: 'Program.cs', busca: 'using Microsoft.EntityFrameworkCore;', pon: 'using Microsoft.Extensions.AI;' },
        { archivo: 'Program.cs', busca: 'else builder.Services.AddStackExchangeRedisCache(o => o.Configuration = redis);', pon: 'builder.Services.AddChatClient(new ClienteDePrueba()).UseFunctionInvocation();' },
        { archivo: 'Program.cs', busca: 'app.MapRutas();', pon: 'app.MapAsistente();' },
        { archivo: 'Limites.cs', busca: 'ajustes.GetValue("Limites:Acceso", 10)));', pon: '            // El asistente: 10 preguntas por minuto y cuenta. Con un modelo de pago, cada una cuesta dinero.\n            o.AddPolicy("asistente", http => PorMinuto(http.User.Identity?.Name, 10));' },
      ],
      pasos: [
        'Ejecuta `dotnet run` y, con tu cookie o tu token, envía `{ "texto": "viajes a Medellín" }` a `POST /asistente`. Con `curl -N` verás llegar los trozos.',
        'Envía una frase a `POST /asistente/busqueda`: recibirás un objeto con origen y destino.',
        'Llama sin sesión: debe responder 401. Una IA abierta a cualquiera es una factura abierta.',
        'Opcional: para usar Amazon Bedrock, instala `AWSSDK.Extensions.Bedrock.MEAI` y cambia `new ClienteDePrueba()` por el cliente de Bedrock. Eso ya tiene coste: pon antes una alerta de presupuesto.',
        'Explica en el README qué puede hacer el modelo y qué no. Haz commit y sube la entrega.',
      ],
    },
  };

  const datos = {
    'l-app-modelo': modelo, 'l-app-rendimiento': rendimiento, 'l-app-acceso': acceso,
    'l-app-seguridad': seguridad, 'l-app-cache': cache, 'l-app-ia': ia,
  };
  if (enNode) module.exports = datos;
  else window.leccionesVisuales = { ...window.leccionesVisuales, ...datos };
})();
