// "Antes de publicar": la lista, qué puntos tocan a cada tipo de página y el revisor de HTML.
const test = require('node:test');
const assert = require('node:assert/strict');
const { tipos, grupos, puntosDe, resumen, revisaHtml } = require('../public/publicar');
const { LESSONS } = require('../src/servidor/catalogo');

const todos = grupos.flatMap((g) => g.puntos);
const BIEN = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Café Luna</title>
<meta name="viewport" content="width=device-width"><meta name="description" content="Café en Pasto"></head>
<body><h1>Café Luna</h1><img src="luna.jpg" alt="Taza de café"><form><label for="c">Correo</label><input id="c" type="email">
<label>Nombre <input name="n"></label><input type="submit" value="Enviar"></form></body></html>`;
const avisos = (html) => revisaHtml(html).map((a) => a.id);

test('cada punto dice qué hacer y cómo comprobarlo, y su id no se repite', () => {
  assert.equal(new Set(todos.map((p) => p.id)).size, todos.length);
  for (const p of todos) {
    assert.ok(p.que && p.como, p.id);
    if (p.enlace) assert.match(p.enlace[1], /^(https:\/\/|#\/)/, p.id);
    const leccion = p.enlace?.[1].match(/^#\/leccion\/(.+)$/)?.[1];
    if (leccion) assert.ok(LESSONS.lecciones.some((l) => l.id === leccion), leccion);
  }
  assert.equal(grupos[0].id, 'seguridad', 'la seguridad va primero');
});

test('una página sencilla no pide lo de las cuentas, y una app lo pide todo', () => {
  const ids = (t) => puntosDe(t).map((p) => p.id);
  assert.deepEqual(tipos.map((t) => t.id), ['pagina', 'formulario', 'app']);
  assert.ok(!ids('pagina').includes('permisos') && !ids('pagina').includes('validar'));
  assert.ok(ids('formulario').includes('validar') && !ids('formulario').includes('permisos'));
  assert.equal(ids('app').length, todos.length);
  for (const t of tipos) assert.ok(ids(t.id).includes('https') && ids(t.id).includes('secretos'));
});

test('solo está lista cuando no falta ningún imprescindible', () => {
  const clave = puntosDe('app').filter((p) => p.clave).map((p) => p.id);
  assert.equal(resumen('app', []).lista, false);
  assert.equal(resumen('app', []).faltan, clave.length);
  assert.equal(resumen('app', clave.slice(1)).lista, false);
  const r = resumen('app', clave);
  assert.ok(r.lista && r.hechos === clave.length && r.total === todos.length);
  assert.equal(resumen('pagina', ['permisos', 'no-existe']).hechos, 0, 'lo que no toca a este tipo no cuenta');
});

test('el revisor no se queja de una página correcta', () => assert.deepEqual(revisaHtml(BIEN), []));

test('el revisor encuentra lo que falta', () => {
  assert.ok(avisos(BIEN.replace(' lang="es"', '')).includes('idioma'));
  assert.ok(avisos(BIEN.replace('<title>Café Luna</title>', '<title> </title>')).includes('titulo'));
  assert.ok(avisos(BIEN.replace(/<meta name="viewport"[^>]*>/, '')).includes('movil'));
  assert.ok(avisos(BIEN.replace(/<meta name="description"[^>]*>/, '')).includes('descripcion'));
  assert.ok(avisos(BIEN.replace(' alt="Taza de café"', '')).includes('alt'));
  assert.ok(!avisos(BIEN.replace('alt="Taza de café"', 'alt=""')).includes('alt'), 'alt vacío vale si es decorativa');
  assert.ok(avisos(BIEN.replace('<label for="c">Correo</label>', '')).includes('etiqueta'));
  assert.ok(avisos(BIEN.replace('<h1>Café Luna</h1>', '')).includes('h1'));
});

test('el revisor avisa de los problemas de seguridad', () => {
  assert.ok(avisos(BIEN.replace('</body>', '<script src="http://cdn.test/a.js"></script></body>')).includes('http'));
  assert.ok(!avisos(BIEN.replace('</body>', '<a href="http://ejemplo.test">x</a></body>')).includes('http'), 'un enlace normal no carga nada');
  assert.ok(avisos(BIEN.replace('</body>', '<script src="https://cdn.test/a.js"></script></body>')).includes('terceros'));
  assert.ok(!avisos(BIEN.replace('</body>', '<script src="https://cdn.test/a.js" integrity="sha384-x"></script></body>')).includes('terceros'));
  for (const s of ['AKIA' + 'A1B2C3D4E5F6G7H8', 'gh' + 'p_' + 'a'.repeat(36), '-----BEGIN ' + 'PRIVATE KEY-----', 'const password = "hunter2hunter2"']) {
    const r = revisaHtml(BIEN.replace('</body>', `<script>${s}</script></body>`)).find((a) => a.id === 'secreto');
    assert.ok(r, s);
    assert.ok(!r.texto.includes(s), 'no repite el secreto en pantalla');
  }
  assert.ok(avisos(BIEN.replace('</body>', '<script>caja.innerHTML = nombre</script></body>')).includes('innerhtml'));
  assert.ok(!avisos(BIEN.replace('</body>', '<!-- <img src=x> --></body>')).includes('alt'), 'un comentario no cuenta');
});

test('la lección de seguridad va detrás de publicar', () => {
  const web = LESSONS.lecciones.filter((l) => l.grupo === 'web').map((l) => l.id);
  assert.equal(web.indexOf('l-web-seguridad'), web.indexOf('l-web-publicar') + 1);
});
