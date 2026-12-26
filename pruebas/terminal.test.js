// La terminal de práctica: se comporta como bash en lo que enseña la ruta y no puede tocar el equipo.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { runTerminal } = require('../src/ejecutores/terminal_simulada');
const { CHALLENGES, TRACKS, LESSONS } = require('../src/servidor/catalogo');
const TESTS = require('../src/contenido/pruebas/tests');
const { runTests } = require('../src/ejecutores/runner');

const DISCO = { 'a.txt': 'uno\ndos\ntres\n', 'b c.txt': 'cuatro\n', 'src/x.js': 'hola\n', 'src/.oculto': 's' };
// Ejecuta y devuelve lo que salió por la pantalla (o el error).
const sale = (code, disco = DISCO) => {
  let salida;
  const r = runTerminal(code, { disco, verify: (v) => { salida = v.salida; return []; } });
  return r.error ?? salida;
};

test('terminal: moverse, listar y comodines', () => {
  assert.equal(sale('cd src\npwd\ncd ..\npwd\ncd /tmp\ncd -'), '/home/ana/src\n/home/ana\n/home/ana\n');
  assert.equal(sale('ls'), 'a.txt  b c.txt  src\n');
  assert.equal(sale('ls | cat'), 'a.txt\nb c.txt\nsrc\n');
  assert.equal(sale('echo *.txt "*.txt" src/* *.zip ~'), 'a.txt b c.txt *.txt src/x.js *.zip /home/ana\n');
  assert.match(sale('ls -la src'), /^-rw-r--r-- 1 ana ana +1 .* \.oculto$/m);
});

test('terminal: comillas, variables y órdenes dentro de otras', () => {
  assert.equal(sale('x="b c.txt"\ncat "$x"\necho \'$x\' "$x" ${x}'), 'cuatro\n$x b c.txt b c.txt\n');
  assert.match(sale('x="b c.txt"\ncat $x'), /cat: b: No such file/);
  assert.equal(sale('n=$(wc -l < a.txt)\necho "hay $n"'), 'hay 3\n');
  assert.match(sale('x = 3'), /no van espacios/);
});

test('terminal: tuberías y redirecciones', () => {
  assert.equal(sale('echo hola > z\necho otra >> z\ncat z\nsort z > z\nwc -c z'), 'hola\notra\n0 z\n');
  assert.equal(sale('echo -e "b\\na\\nb" | sort | uniq -c | sort -nr | head -n 1'), '      2 b\n');
  assert.equal(sale('cat a.txt | grep -v dos | tail -n 1'), 'tres\n');
  assert.equal(sale('ls nada 2> /dev/null || echo falta'), 'falta\n');
  assert.equal(sale('cd src | pwd\npwd'), '/home/ana\n/home/ana\n');
});

test('terminal: scripts, permisos, for e if', () => {
  const disco = { 's.sh': '#!/usr/bin/env bash\necho "hola $1 ($#)"\nif [ "$1" = "fin" ]; then exit 3; fi\necho sigue\n' };
  assert.match(sale('./s.sh ana', disco), /Permission denied/);
  assert.equal(sale('chmod u+x s.sh\n./s.sh "ana b"', disco), 'hola ana b (1)\nsigue\n');
  assert.equal(sale('bash s.sh fin || echo "salió con $?"', disco), 'hola fin (1)\nsalió con 3\n');
  assert.equal(sale('for i in 1 2 3; do if [ $i -eq 2 ]; then echo dos; else echo "no $i"; fi; done'), 'no 1\ndos\nno 3\n');
  assert.match(sale('chmod 640 a.txt\nls -l a.txt'), /^-rw-r----- /);
});

test('terminal: grep y find', () => {
  assert.equal(sale('grep -n "^t" a.txt\ngrep -rl hola .\ngrep -c nada a.txt'), '3:tres\n./src/x.js\n0\n');
  assert.equal(sale('find . -name "*.txt"\nfind src -type f'), './a.txt\n./b c.txt\nsrc/.oculto\nsrc/x.js\n');
  assert.equal(sale('echo "a+b" | grep "a+b"\necho aab | grep -E "a+b"'), 'a+b\naab\n');
});

test('terminal: los errores paran y se explican', () => {
  assert.match(sale('cd fotos\necho no'), /Falló: cd fotos\nbash: cd: fotos: No such file or directory\n\(No existe/);
  assert.match(sale('rm src'), /Is a directory[\s\S]*-r/);
  assert.match(sale('echo "hola'), /comillas dobles/);
  assert.match(sale('nano a.txt'), /editores/);
  assert.match(sale('patata'), /command not found/);
  assert.match(sale('ls | | cat'), /Falta una orden/);
});

test('terminal: no toca el equipo ni se deja bloquear', () => {
  const fuente = fs.readFileSync(path.join(__dirname, '../src/ejecutores/terminal_simulada.js'), 'utf8');
  assert.doesNotMatch(fuente, /child_process|\beval\(|new Function|writeFile/);
  assert.match(sale('cat /../../../Windows/win.ini'), /No such file/);
  assert.match(sale('echo x > /etc/hostname'), /Permission denied/);
  assert.match(sale('rm -rf /'), /dangerous/);
  assert.match(sale('rm -rf ~'), /you are inside it/);
  assert.match(sale('x=aaaaaaaaaa\n' + 'x="$x$x$x$x$x$x$x$x"\n'.repeat(9) + 'echo "$x"'), /demasiado/);
  assert.match(sale('echo "bash y.sh" > y.sh\nbash y.sh'), /una dentro de otra/);
  assert.equal(sale('__proto__=1\nconstructor=2\necho $__proto__$constructor'), '12\n');
  assert.match(sale('constructor'), /command not found/);
});

test('terminal: cada solución pasa y el código inicial no, en el proceso aparte de verdad', async () => {
  const retos = CHALLENGES.filter((c) => TESTS[c.id]?.lang === 'terminal');
  assert.equal(retos.length, 11);
  for (const c of retos) {
    const r = await runTests(c.id, c.solution);
    assert.deepEqual(r.tests?.filter((t) => !t.ok), [], `${c.id}: ${r.error}`);
    assert.ok(r.salida.startsWith('ana@forja:~$ '));
    assert.ok((await runTests(c.id, c.starter)).tests.some((t) => !t.ok), c.id);
  }
});

test('terminal: una búsqueda que no acaba nunca se corta', { timeout: 30_000 }, async () => {
  const r = await runTests('term-4', `echo ${'a'.repeat(60)}b | grep -E "(a+)+$"`);
  assert.match(r.error, /tardaron demasiado/);
});

test('terminal: soluciones con los errores típicos no aprueban', () => {
  const pasa = (id, code) => { const r = runTerminal(code, TESTS[id]); return Boolean(r.tests?.every((t) => t.ok)); };
  assert.ok(pasa('term-6', 'cd descargas\nfind . -type f -name "*.tmp"\nrm a.tmp musica/*.tmp "musica/disco 2/c.tmp"\nrm -rf vieja'));
  assert.ok(!pasa('term-6', 'find descargas -name "*.tmp*"\nfind descargas -name "*.tmp*" -delete\nrm -r descargas/vieja'));
  assert.ok(!pasa('term-7', 'cat enero.txt febrero.txt > gastos.txt\necho "Gastos revisados" > diario.txt\necho "Falta marzo" > aviso.txt'));
  assert.ok(!pasa('term-8', 'cut -d , -f 2 ventas.csv | uniq -c | sort -nr | head -3 > top.txt'));
  assert.ok(!pasa('term-10', 'carpeta="Informe de marzo"\nmkdir $carpeta'));
  assert.ok(!pasa('term-11', 'mkdir respaldo\ncp notas/*.txt respaldo'));
});

test('terminal: la ruta y sus lecciones van justo antes de Git', () => {
  const rutas = TRACKS.map((t) => t.id);
  assert.equal(rutas.indexOf('terminal') + 1, rutas.indexOf('git'));
  const grupos = LESSONS.lecciones.map((l) => l.grupo);
  assert.equal(grupos.lastIndexOf('terminal') + 1, grupos.indexOf('git'));
  assert.equal(grupos.filter((g) => g === 'terminal').length, 6);
});
