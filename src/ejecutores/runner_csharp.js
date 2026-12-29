// Compila y ejecuta C# con el SDK de .NET instalado, siempre dentro del AppContainer (lo da runner.js).
// A diferencia de Python y Java no hay una segunda barrera en el lenguaje: aquí la única es la de Windows.
const fs = require('node:fs');
const path = require('node:path');
const { envSeguro, tidy, sinRuta } = require('./runner_util');

const leer = (n) => fs.readFileSync(path.join(__dirname, n), 'utf8');
const SIN_SDK = 'No encuentro el SDK de .NET (8 o más nuevo): este intento se revisó solo con reglas. Instálalo y Forja ejecutará tu código.';
const USINGS = ['System', 'System.Collections.Generic', 'System.IO', 'System.Linq', 'System.Net.Http', 'System.Net.Http.Json', 'System.Threading', 'System.Threading.Tasks',
  'Microsoft.AspNetCore.Builder', 'Microsoft.AspNetCore.Hosting', 'Microsoft.AspNetCore.Http', 'Microsoft.AspNetCore.Routing',
  'Microsoft.Extensions.Configuration', 'Microsoft.Extensions.DependencyInjection', 'Microsoft.Extensions.Hosting', 'Microsoft.Extensions.Logging']
  .map((n) => `global using ${n};`).join('\n');

const mayor = (v) => Number(v.split('.')[0]);
const versiones = (dir) => {
  try {
    return fs.readdirSync(dir).filter((v) => /^\d+\.\d+\.\d+$/.test(v) && mayor(v) >= 8)
      .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }));
  } catch { return []; }
};

// Los retos están pensados para .NET 10 (LTS): si está, se usa ese; si no, el más nuevo que esté completo.
function buscarSdk(raiz = process.env.DOTNET_ROOT || path.join(process.env.ProgramFiles || 'C:\\Program Files', 'dotnet')) {
  const PACKS = ['Microsoft.NETCore.App', 'Microsoft.AspNetCore.App'];
  const refs = PACKS.map((p) => versiones(path.join(raiz, 'packs', `${p}.Ref`)));
  const shared = PACKS.map((p) => versiones(path.join(raiz, 'shared', p)));
  const sdks = versiones(path.join(raiz, 'sdk'));
  const completas = [...new Set(refs[0].map(mayor))]
    .filter((m) => [...refs, ...shared].every((l) => l.some((v) => mayor(v) === m)) && sdks.some((v) => mayor(v) >= m));
  const m = completas.includes(10) ? 10 : completas[0];
  if (!m) return null;
  const sdk = sdks.find((v) => mayor(v) === m) || sdks.find((v) => mayor(v) > m);
  return {
    dotnet: path.join(raiz, process.platform === 'win32' ? 'dotnet.exe' : 'dotnet'), version: m,
    csc: path.join(raiz, 'sdk', sdk, 'Roslyn', 'bincore', 'csc.dll'),
    refs: PACKS.flatMap((p, i) => {
      const dir = path.join(raiz, 'packs', `${p}.Ref`, refs[i].find((v) => mayor(v) === m), 'ref', `net${m}.0`);
      return fs.readdirSync(dir).filter((f) => f.endsWith('.dll')).map((f) => path.join(dir, f));
    }),
  };
}

// "Solucion.cs(4,9): error CS1002: Se esperaba ;" → "Línea 4: Se esperaba ; (CS1002)"
const errorCs = (texto) => tidy([...new Set(texto.split(/\r?\n/).filter((l) => /error CS\d+/.test(l))
  .map((l) => l.replace(/^(?!Solucion\.cs\().*?(?=error CS\d)/, '').replace(/^Solucion\.cs\((\d+),\d+\): error (CS\d+): (.*?)(?: \[.*\])?$/, 'Línea $1: $3 ($2)')))].join('\n'));

let sinQuic = null; // sin_quic.cs ya compilado: es siempre igual, basta con una vez

// `t`: { code, biblioteca, extra, prepara }. `prepara` puede cambiar el código antes de compilarlo (ver net-12).
async function runCSharp(code, t, dir, { enContenedor, nuevaMarca, leerResultados }) {
  const sdk = buscarSdk();
  if (!sdk) return { nota: SIN_SDK };
  const env = envSeguro({ TEMP: dir, TMP: dir, DOTNET_EnableDiagnostics: '0', DOTNET_GCHeapHardLimit: '0x10000000' });
  const escribe = (n, texto) => fs.writeFileSync(path.join(dir, n), texto, 'utf8');
  escribe('refs.rsp', sdk.refs.map((r) => `-r:"${r}"`).join('\n'));
  escribe('usings.cs', USINGS);
  escribe('marca.cs', '[assembly: System.Runtime.CompilerServices.InternalsVisibleTo("Pruebas")]\nnamespace Forja { public static class Marca; }\n');
  escribe('Solucion.cs', t.prepara ? t.prepara(code) : code);
  const extra = (t.extra || []).map((n) => { escribe(n, leer(n)); return n; });
  const compila = (args) => enContenedor(sdk.dotnet, ['exec', sdk.csc, '-noconfig', '-nologo', '-utf8output', '-preferreduilang:es', '-nullable', '-warn:0', '-debug-',
    '@refs.rsp', ...args], { dir, megas: 1024, env, estricto: true });

  if (!sinQuic) {
    escribe('sin_quic.cs', leer('sin_quic.cs'));
    const q = await compila(['-target:library', '-out:System.Net.Quic.dll', 'sin_quic.cs']);
    if (q.unavailable) return q;
    if (q.r.err) return { unavailable: 'No se pudo preparar la ejecución de C#. Vuelve a probar.' };
    sinQuic = fs.readFileSync(path.join(dir, 'System.Net.Quic.dll'));
  } else fs.writeFileSync(path.join(dir, 'System.Net.Quic.dll'), sinQuic);

  const uno = await compila([`-target:${t.biblioteca ? 'library' : 'exe'}`, '-out:Solucion.dll', 'Solucion.cs', 'usings.cs', 'marca.cs', ...extra]);
  if (uno.unavailable) return uno;
  if (uno.r.timedOut) return { error: 'C# tardó demasiado en compilar. Vuelve a probar: la primera vez puede ir lento.' };
  if (uno.r.err) return { error: 'No compila:\n' + (errorCs(uno.r.stdout) || tidy(sinRuta(uno.r.stderr, dir))) };

  escribe('arnes.cs', leer('arnes.cs'));
  escribe('Pruebas.cs', `using System.Text.Json;\nnamespace Forja;\npublic static partial class Arnes\n{\n    static void Pruebas()\n    {\n${t.code}\n    }\n}\n`);
  escribe('Pruebas.runtimeconfig.json', JSON.stringify({ runtimeOptions: { tfm: `net${sdk.version}.0`,
    frameworks: ['Microsoft.NETCore.App', 'Microsoft.AspNetCore.App'].map((name) => ({ name, version: `${sdk.version}.0.0` })) } }));
  // El anfitrión de .NET prefiere la copia de la carpeta porque declara una versión mayor que la suya.
  const quic = { 'System.Net.Quic.dll': { assemblyVersion: '99.0.0.0', fileVersion: '99.0.0.0' } };
  const objetivo = `.NETCoreApp,Version=v${sdk.version}.0`;
  escribe('Pruebas.deps.json', JSON.stringify({ runtimeTarget: { name: objetivo }, targets: { [objetivo]: {
    'Pruebas/1.0.0': { runtime: { 'Pruebas.dll': {} } }, 'Solucion/1.0.0': { runtime: { 'Solucion.dll': {} } }, 'SinQuic/1.0.0': { runtime: quic } } },
  libraries: Object.fromEntries(['Pruebas', 'Solucion', 'SinQuic'].map((n) => [`${n}/1.0.0`, { type: 'project', serviceable: false, sha512: '' }])) }));
  const xunit = extra.length ? [] : ['xunit_minimo.cs'];
  for (const n of xunit) escribe(n, leer(n));
  const dos = await compila(['-target:exe', '-out:Pruebas.dll', '-main:Forja.Arnes', '-r:Solucion.dll', 'arnes.cs', 'Pruebas.cs', 'usings.cs', ...xunit]);
  if (dos.unavailable) return dos;
  if (dos.r.timedOut) return { error: 'C# tardó demasiado en compilar. Vuelve a probar: la primera vez puede ir lento.' };
  if (dos.r.err) return { error: 'Tu código compila, pero no encaja con lo que pide el reto. Revisa los nombres y los tipos:\n'
    + errorCs(dos.r.stdout).replace(/^\w+\.cs\(\d+,\d+\): error (CS\d+): (.*)$/gm, '$2 ($1)') };

  const marca = nuevaMarca();
  const tres = await enContenedor(sdk.dotnet, ['exec', 'Pruebas.dll'], { dir, megas: 1024, input: marca + '\n', env, estricto: true });
  if (tres.unavailable) return tres;
  if (tres.r.timedOut) return { error: 'Tu código tardó más de 14 segundos. ¿Hay un bucle que no termina?' };
  if (tres.r.demasiado) return { error: 'Tu código escribe demasiado en pantalla (más de 2 MB).' };
  const tests = leerResultados(tres.r.stdout, marca);
  if (tests) return { tests };
  return { error: /OutOfMemory/.test(tres.r.stderr) ? 'Tu código usó demasiada memoria (el límite es 256 MB).' : tidy(sinRuta(tres.r.stderr, dir)) || 'Tu código terminó antes de poder comprobarlo. ¿Llamas a Environment.Exit?' };
}

module.exports = { runCSharp, buscarSdk, errorCs };
