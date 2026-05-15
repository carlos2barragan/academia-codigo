// Pruebas de la ruta de Git. Se ejecutan con git real (ver runner_git.js).
// Cada prueba monta un repositorio de partida (`setup`) y revisa el resultado (`verify`).
const git = (t) => ({ lang: 'git', ...t });
const count = (g, ref = 'HEAD') => g.out('rev-list', '--count', ref);
const subject = (g, ref = 'HEAD') => g.out('log', '-1', '--format=%s', ref);
const changed = (g, ref = 'HEAD') => g.lines('diff-tree', '--no-commit-id', '--name-only', '-r', '--root', ref).sort();
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const parents = (g, ref = 'HEAD') => g.out('rev-list', '--parents', '-n', '1', ref).split(' ').length - 1;

module.exports = {
  'git-1': git({
    noInit: true,
    verify: (g) => [
      ['existe un repositorio (.git)', () => g.exists('.git')],
      ['README.md existe y tiene contenido', () => (g.read('README.md') || '').trim().length > 0],
      ['hay exactamente 1 commit', () => count(g) === '1'],
      ['README.md está versionado', () => g.lines('ls-files').includes('README.md')],
      ['el commit tiene un mensaje', () => subject(g).length > 0],
      ['no quedan cambios sin guardar', () => g.out('status', '--porcelain') === ''],
    ],
  }),

  'git-2': git({
    noIdentity: true,
    setup: (g) => g.git('init'),
    verify: (g) => [
      ['user.name = Ana Torres', () => g.out('config', 'user.name') === 'Ana Torres'],
      ['user.email = ana@ejemplo.com', () => g.out('config', 'user.email') === 'ana@ejemplo.com'],
      ['alias st = status', () => g.out('config', 'alias.st') === 'status'],
    ],
  }),

  'git-3': git({
    setup: (g) => {
      g.commit('Estado inicial', { 'a.txt': 'v1\n' });
      g.write('a.txt', 'v2\n');
      g.write('b.txt', 'nuevo\n');
      g.write('c.txt', 'borrador\n');
    },
    verify: (g) => [
      ['hay 2 commits', () => count(g) === '2'],
      ['el nuevo commit incluye a.txt y b.txt', () => same(changed(g), ['a.txt', 'b.txt'])],
      ['c.txt sigue sin versionar', () => g.out('status', '--porcelain') === '?? c.txt'],
      ['el commit tiene un mensaje', () => subject(g).length > 0],
    ],
  }),

  'git-4': git({
    setup: (g) => {
      g.commit('Inicio', { 'a.txt': '1\n', 'b.txt': '1\n' });
      g.write('a.txt', '2\n');
      g.write('b.txt', '2\n');
      g.git('add', '-A');
    },
    verify: (g) => [
      ['hay 2 commits', () => count(g) === '2'],
      ['el nuevo commit solo incluye a.txt', () => same(changed(g), ['a.txt'])],
      ['no perdiste los cambios de b.txt', () => g.read('b.txt') === '2\n'],
      ['b.txt quedó modificado y sin preparar', () => g.out('status', '--porcelain') === ' M b.txt'],
    ],
  }),

  'git-5': git({
    setup: (g) => {
      g.commit('Inicio', { 'README.md': 'proyecto\n' });
      g.write('debug.log', 'x\n');
      g.write('error.log', 'x\n');
      g.write('node_modules/lib/index.js', 'x\n');
      g.write('app.py', 'print(1)\n');
    },
    verify: (g) => [
      ['se versionan solo .gitignore, README.md y app.py', () => same(g.lines('ls-files').sort(), ['.gitignore', 'README.md', 'app.py'])],
      ['los archivos .log se ignoran', () => g.ok('check-ignore', 'debug.log') && g.ok('check-ignore', 'error.log')],
      ['node_modules/ se ignora', () => g.ok('check-ignore', 'node_modules/lib/index.js')],
      ['hay 2 commits', () => count(g) === '2'],
      ['no quedan cambios sin guardar', () => g.out('status', '--porcelain') === ''],
    ],
  }),

  'git-6': git({
    setup: (g) => {
      g.git('init');
      g.commit('Inicio', { 'index.html': '<h1>Hola</h1>\n' });
    },
    verify: (g) => [
      ['estás en la rama feature/login', () => g.out('branch', '--show-current') === 'feature/login'],
      ['main sigue con 1 commit', () => count(g, 'main') === '1'],
      ['feature/login tiene 2 commits', () => count(g, 'feature/login') === '2'],
      ['login.html está en feature/login', () => g.lines('ls-tree', '--name-only', '-r', 'feature/login').includes('login.html')],
      ['login.html NO está en main', () => !g.lines('ls-tree', '--name-only', '-r', 'main').includes('login.html')],
    ],
  }),

  'git-7': git({
    setup: (g) => {
      g.commit('Inicio', { 'README.md': 'x\n' });
      g.git('switch', '-c', 'feature');
      g.commit('Agrega buscador', { 'buscar.txt': '1\n' });
      g.commit('Mejora buscador', { 'buscar.txt': '2\n' });
      g.git('switch', 'main');
    },
    verify: (g) => [
      ['estás en main', () => g.out('branch', '--show-current') === 'main'],
      ['se creó un commit de fusión (2 padres)', () => parents(g) === 2],
      ['los commits de feature están en main', () => g.ok('merge-base', '--is-ancestor', 'feature', 'HEAD')],
      ['buscar.txt llegó a main', () => g.read('buscar.txt') === '2\n'],
      ['la rama feature sigue existiendo', () => g.ok('rev-parse', '--verify', 'feature')],
    ],
  }),

  'git-8': git({
    setup: (g) => {
      g.commit('Inicio', { 'README.md': 'x\n' });
      g.commit('Agrega pagina de inicio', { 'index.html': '<h1>Hola</h1>\n' });
      g.write('styles.css', 'body { margin: 0 }\n');
    },
    verify: (g) => [
      ['sigue habiendo 2 commits (no creaste uno nuevo)', () => count(g) === '2'],
      ['el último commit ahora incluye styles.css', () => g.lines('ls-tree', '--name-only', '-r', 'HEAD').includes('styles.css')],
      ['el mensaje se corrigió e incluye "estilos"', () => /estilos/i.test(subject(g))],
      ['no quedan cambios sin guardar', () => g.out('status', '--porcelain') === ''],
    ],
  }),

  'git-9': git({
    setup: (g) => {
      g.commit('Inicio', { 'precio.txt': '10\n' });
      g.commit('Sube precio', { 'precio.txt': '12\n' });
      g.commit('Rompe el precio', { 'precio.txt': '-999\n' });
    },
    verify: (g) => [
      ['hay 4 commits (la historia no se reescribió)', () => count(g) === '4'],
      ['precio.txt vuelve a valer 12', () => g.read('precio.txt') === '12\n'],
      ['el commit malo sigue en el historial', () => g.lines('log', '--format=%s').includes('Rompe el precio')],
      ['el último commit es un revert', () => /^Revert/.test(subject(g))],
      ['no quedan cambios sin guardar', () => g.out('status', '--porcelain') === ''],
    ],
  }),

  'git-10': git({
    setup: (g) => {
      g.commit('Inicio', { 'app.txt': '1\n' });
      g.commit('Agrega login', { 'login.txt': '1\n' });
      g.commit('Agrega perfil', { 'perfil.txt': '1\n' });
    },
    verify: (g) => [
      ['existe la etiqueta v1.0.0', () => g.ok('rev-parse', '--verify', 'refs/tags/v1.0.0')],
      ['es una etiqueta anotada (tiene mensaje)', () => g.out('cat-file', '-t', 'v1.0.0') === 'tag'],
      ['apunta al último commit', () => g.out('rev-parse', 'v1.0.0^{commit}') === g.out('rev-parse', 'HEAD')],
      ['la etiqueta tiene un mensaje', () => g.out('tag', '-l', '--format=%(contents:subject)', 'v1.0.0').length > 0],
    ],
  }),

  'git-11': git({
    allowFail: /^git merge/,
    setup: (g) => {
      g.commit('Base', { 'config.txt': 'modo=prueba\npuerto=80\n' });
      g.git('switch', '-c', 'rama');
      g.commit('Modo de rama', { 'config.txt': 'modo=rama\npuerto=80\n' });
      g.git('switch', 'main');
      g.commit('Modo de main', { 'config.txt': 'modo=main\npuerto=80\n' });
    },
    verify: (g) => [
      ['estás en main', () => g.out('branch', '--show-current') === 'main'],
      ['la fusión quedó confirmada (commit con 2 padres)', () => parents(g) === 2],
      ['config.txt dice modo=final y puerto=80', () => g.read('config.txt') === 'modo=final\npuerto=80\n'],
      ['no quedan marcas de conflicto (<<<<<<<)', () => !/^(<{7}|={7}|>{7})/m.test(g.read('config.txt') || '')],
      ['no quedan cambios sin guardar', () => g.out('status', '--porcelain') === ''],
    ],
  }),

  'git-12': git({
    setup: (g, ctx) => {
      g.commit('Inicio', { 'a.txt': '1\n' });
      ctx.base = g.out('rev-parse', 'HEAD');
      g.commit('wip 1', { 'b.txt': 'b\n' });
      g.commit('wip 2', { 'c.txt': 'c\n' });
      g.commit('wip arregla', { 'b.txt': 'b2\n' });
      ctx.tree = g.out('rev-parse', 'HEAD^{tree}');
    },
    verify: (g, ctx) => [
      ['ahora hay 2 commits', () => count(g) === '2'],
      ['el commit nuevo cuelga del commit Inicio', () => g.out('rev-parse', 'HEAD~1') === ctx.base],
      ['no se perdió nada de trabajo (mismo contenido)', () => g.out('rev-parse', 'HEAD^{tree}') === ctx.tree],
      ['el mensaje ya no empieza por "wip"', () => subject(g).length > 0 && !/^wip/i.test(subject(g))],
      ['no quedan cambios sin guardar', () => g.out('status', '--porcelain') === ''],
    ],
  }),

  'git-13': git({
    setup: (g) => {
      g.commit('Inicio', { 'app.txt': 'v1\n' });
      g.write('app.txt', 'v1\ntrabajo a medias\n');
    },
    verify: (g) => [
      ['el arreglo urgente se confirmó en un commit', () => count(g) === '2' && same(changed(g), ['hotfix.txt'])],
      ['el stash quedó vacío', () => g.out('stash', 'list') === ''],
      ['recuperaste tu trabajo a medias en app.txt', () => (g.read('app.txt') || '').includes('trabajo a medias')],
      ['el trabajo a medias NO se confirmó', () => g.out('status', '--porcelain') === ' M app.txt'],
    ],
  }),

  'git-14': git({
    setup: (g) => {
      g.commit('Inicio', { 'README.md': 'x\n' });
      g.git('switch', '-c', 'experimento');
      g.commit('Idea loca', { 'loca.txt': 'x\n' });
      g.commit('Arregla bug de suma', { 'suma.py': 'def suma(a, b):\n    return a + b\n' });
      g.commit('Más experimentos', { 'exp.txt': 'x\n' });
      g.git('switch', 'main');
    },
    verify: (g) => [
      ['estás en main', () => g.out('branch', '--show-current') === 'main'],
      ['suma.py llegó a main', () => g.exists('suma.py')],
      ['no trajiste loca.txt ni exp.txt', () => !g.exists('loca.txt') && !g.exists('exp.txt')],
      ['main tiene 2 commits', () => count(g) === '2'],
      ['el commit copiado es "Arregla bug de suma"', () => subject(g) === 'Arregla bug de suma'],
      ['experimento quedó intacta (4 commits)', () => count(g, 'experimento') === '4'],
    ],
  }),

  'git-15': git({
    setup: (g) => {
      g.run(g.root, ['init', '--bare', 'origin.git']);
      g.git('init');
      g.commit('Inicio', { 'README.md': 'x\n' });
      g.commit('Agrega app', { 'app.py': 'print(1)\n' });
    },
    verify: (g) => [
      ['existe el remoto origin', () => g.ok('remote', 'get-url', 'origin')],
      ['origin apunta a origin.git', () => /origin\.git$/.test(g.out('remote', 'get-url', 'origin'))],
      ['origin recibió main con tus commits', () => g.run(g.root + '/origin.git', ['--git-dir=.', 'rev-parse', 'main']).out.trim() === g.out('rev-parse', 'HEAD')],
      ['main sigue a origin/main (upstream)', () => g.out('rev-parse', '--abbrev-ref', '@{u}') === 'origin/main'],
    ],
  }),

  'git-16': git({
    setup: (g) => {
      g.run(g.root, ['init', '--bare', 'origin.git']);
      g.git('init');
      g.commit('Inicio', { 'README.md': 'x\n' });
      g.git('remote', 'add', 'origin', '../origin.git');
      g.git('push', '-u', 'origin', 'main');
      const root = g.root;
      g.run(root, ['clone', 'origin.git', 'colega']);
      g.commit('Colega agrega docs', { 'docs.md': 'docs\n' }, root + '/colega');
      g.run(root + '/colega', ['push', 'origin', 'main']);
      g.commit('Agrego mi funcion', { 'app.py': 'print(1)\n' });
    },
    verify: (g) => [
      ['no hay commits de fusión (historia lineal)', () => g.out('rev-list', '--merges', '--count', 'HEAD') === '0'],
      ['tienes el commit de tu colega y el tuyo', () => same(g.lines('log', '--format=%s'), ['Agrego mi funcion', 'Colega agrega docs', 'Inicio'])],
      ['origin/main ya tiene tu commit', () => g.run(g.root + '/origin.git', ['--git-dir=.', 'rev-parse', 'main']).out.trim() === g.out('rev-parse', 'HEAD')],
      ['no quedan cambios sin guardar', () => g.out('status', '--porcelain') === ''],
    ],
  }),
};
