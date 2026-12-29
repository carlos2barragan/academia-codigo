// The "Listo para aplicar" route: calendar, links, progress map, applications and the BusTicket deliveries.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { semanas, temas, ESTADOS, CAMPOS, indiceDe, dia, cuenta, postulacion } = require('../public/lista');
const visuales = require('../public/visual-lista');
const { corregir } = require('../public/leccion-visual');
const bus = require('../public/busticket');
const guiadas = require('../public/entregas');
const { LESSONS } = require('../src/servidor/catalogo');
const ids = new Set(LESSONS.lecciones.map((l) => l.id));

test('el calendario va del 28 de diciembre de 2026 al 31 de enero de 2027', () => {
  assert.equal(semanas.length, 5);
  assert.equal(indiceDe(new Date(2026, 11, 28, 23, 59)), 0);
  assert.equal(indiceDe(new Date(2027, 0, 31, 0, 1)), 34);
  assert.equal(dia(0).fecha.getDay(), 1, 'empieza en lunes');
  assert.equal(dia(34).fecha.toDateString(), new Date(2027, 0, 31).toDateString());
  assert.equal(dia(-1), null);
  assert.equal(dia(35), null);
});

test('cada día tiene lección, BusTicket e inglés, y cada semana cierra con entrega y simulacro', () => {
  for (let i = 0; i < 35; i++) {
    const d = dia(i);
    for (const l of [...d.lecciones, d.ingles]) assert.ok(ids.has('l-' + l), `día ${i + 1}: ${l}`);
    assert.match(d.ingles, /^en-/);
    assert.ok(d.bus);
    assert.equal(d.cierre, i % 7 === 6);
    if (!d.cierre) assert.ok(d.lecciones.length);
  }
  for (const s of semanas) assert.ok(s.dias.length === 6 && s.entrega && s.simulacro.length >= 4);
});

test('solo hay 6 lecciones nuevas y el mapa rápido, y todas están en el plan', () => {
  const nuevas = LESSONS.lecciones.filter((l) => l.grupo === 'lista').map((l) => l.id);
  assert.deepEqual(nuevas, [...Object.keys(visuales), 'l-app-mapa']);
  assert.equal(Object.keys(visuales).length, 6);
  const plan = semanas.flatMap((s) => s.dias.flatMap(([l]) => l));
  for (const id of nuevas) assert.ok(plan.includes(id.slice(2)), id);
});

test('el mapa rápido explica cada tema: qué es, cuándo y una pregunta con respuesta', () => {
  const texto = LESSONS.lecciones.find((l) => l.id === 'l-app-mapa').cuerpo;
  const pedidos = ['Kafka', 'RabbitMQ', 'WebSockets', 'SSE', 'gRPC', 'GraphQL', 'Nginx', 'Elasticsearch', 'Observabilidad', 'Throttling', 'Circuit breaker', 'Replicación', 'Sharding', 'CAP'];
  assert.deepEqual(temas.at(-1)[1].map((t) => t[1]), pedidos);
  for (const t of pedidos) {
    const bloque = texto.split(new RegExp(`\\n\\*\\*${t}[^\\n]*\\*\\*\\n`))[1]?.split('\n\n')[0];
    assert.ok(bloque, t);
    for (const parte of [/Qué es:/, /Cuándo usarl[oa]:/, /Pregunta:/, /Respuesta:/]) assert.match(bloque, parte, t);
  }
});

test('los enlaces de las lecciones nuevas llevan a lecciones que existen', () => {
  for (const l of LESSONS.lecciones.filter((x) => x.grupo === 'lista')) {
    const enlaces = [...l.cuerpo.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
    assert.ok(enlaces.length >= 2, l.id);
    for (const e of enlaces) assert.ok(ids.has(e.replace('#/leccion/', '')), `${l.id}: ${e}`);
  }
});

test('el mapa de progreso tiene tres estados y todo empieza en «Después»', () => {
  assert.deepEqual(ESTADOS.map((e) => e[1]), ['Lo domino', 'Lo entiendo', 'Después']);
  const todos = temas.flatMap(([, l]) => l);
  assert.equal(new Set(todos.map((t) => t[0])).size, todos.length);
  for (const [, , leccion] of todos) assert.ok(ids.has('l-' + leccion), leccion);
  assert.deepEqual(cuenta({}), { domino: 0, entiendo: 0, despues: todos.length });
  assert.deepEqual(cuenta({ n1: 'domino', acid: 'entiendo', cors: 'inventado' }), { domino: 1, entiendo: 1, despues: todos.length - 2 });
});

test('una postulación guarda los siete campos y exige empresa y cargo', () => {
  assert.deepEqual(CAMPOS.map((c) => c[1]), ['Empresa', 'Cargo', 'Stack', 'Salario', 'Fecha', 'Estado', 'Siguiente paso']);
  assert.equal(postulacion({ empresa: ' ', cargo: 'Dev' }), null);
  const p = postulacion({ empresa: ' Acme ', cargo: 'Dev', fecha: 'mañana', estado: 'x', extra: 1 });
  assert.deepEqual(p, { empresa: 'Acme', cargo: 'Dev', stack: '', salario: '', fecha: '', estado: 'Por enviar', paso: '' });
});

test('BusTicket: los cambios de cada entrega encajan en lo que dejó la anterior', () => {
  // La semana 3 va entre la entrega 4 y la 9. El .csproj lo crea `dotnet new web`.
  const csproj = 'BusTicket.csproj';
  const proyecto = { [csproj]: '<Project Sdk="Microsoft.NET.Sdk.Web">\n  <PropertyGroup>\n    <TargetFramework>net10.0</TargetFramework>\n  </PropertyGroup>\n</Project>\n' };
  const lecciones = Object.entries(visuales).map(([id, l]) => [id, l.proyecto]);
  const orden = [...lecciones.slice(0, 4), ...Object.entries(guiadas), ...lecciones.slice(4)];
  assert.deepEqual(orden.map(([, p]) => p.rotulo), orden.map((_, i) => `BusTicket, entrega ${i + 1}`));
  for (const [id, p] of orden) {
    for (const a of p.archivos) {
      assert.equal(proyecto[a.nombre], undefined, `${id}: ${a.nombre} ya existía`);
      assert.equal(a.texto, bus[a.nombre]);
      proyecto[a.nombre] = a.texto;
    }
    for (const c of p.cambios || []) {
      assert.equal(proyecto[c.archivo].split(c.busca).length, 2, `${id}: «${c.busca}» en ${c.archivo}`);
      proyecto[c.archivo] = proyecto[c.archivo].replace(c.busca, () => c.cambia || `${c.busca}\n${c.pon}`);
    }
    assert.ok(p.pasos.length && p.rotulo.startsWith('BusTicket, entrega'));
    if (process.env.BUSTICKET_DIR) {
      const dir = path.join(process.env.BUSTICKET_DIR, id);
      fs.mkdirSync(dir, { recursive: true });
      for (const [n, t] of Object.entries(proyecto)) {
        if (n === csproj) continue;
        fs.mkdirSync(path.dirname(path.join(dir, n)), { recursive: true });
        fs.writeFileSync(path.join(dir, n), t);
      }
    }
  }
  assert.deepEqual(Object.keys(proyecto).sort(), [csproj, ...Object.keys(bus)].sort());
});

test('la semana 3 enlaza sus cuatro entregas guiadas y ninguna lleva claves reales', () => {
  const dias = semanas[2].dias.map((d) => d[3]);
  assert.deepEqual(dias, [5, 5, 6, 6, 7, 8]);
  assert.deepEqual([...new Set(dias)].map(String), Object.keys(guiadas));
  assert.equal(dia(14).guia, 5);
  assert.equal(dia(0).guia, undefined);
  // Las contraseñas de Compose salen de .env, que no se sube ni entra en la imagen.
  assert.equal(bus['compose.yaml'].match(/\$\{POSTGRES_PASSWORD:\?/g).length, 3);
  assert.doesNotMatch(bus['compose.yaml'], /practica/);
  assert.match(bus['.dockerignore'], /^\.env$/m);
  // La API es la última etapa (la que se publica) y no se ejecuta como administrador.
  assert.match(bus.Dockerfile.split('\nFROM ').at(-1), / AS api\n[\s\S]*USER \$APP_UID/);
});

test('BusTicket no choca con otro PostgreSQL y una ruta repetida es un 409', () => {
  const pasos = visuales['l-app-modelo'].proyecto.pasos.join('\n');
  assert.match(pasos, /-p 127\.0\.0\.1:5433:5432/);
  assert.match(pasos, /Host=localhost;Port=5433;/);
  assert.match(bus['Rutas.cs'], /UniqueViolation \}\)\s*\{\s*return Results\.Conflict/);
});

test('C# y SQL: un comentario no cuenta como código', () => {
  const reto = visuales['l-app-modelo'].modulos[1].reto;
  assert.equal(corregir(reto, reto.solucion.replace('await tx.Commit', '// await tx.Commit')).ok, false);
  const indice = visuales['l-app-rendimiento'].modulos[2].reto;
  assert.equal(corregir(indice, indice.solucion.replace(/^/gm, '-- ')).ok, false);
  assert.match(corregir(indice, 'CREATE INDEX ix_tiquetes_viaje_creado ON tiquetes (creado DESC, viaje_id);').aviso, /al revés/);
});
