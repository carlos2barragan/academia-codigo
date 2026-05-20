// Ejecuta las órdenes del estudiante con git real dentro de un repositorio temporal.
// Solo se aceptan subcomandos y opciones de una lista de PERMITIDOS (no de prohibidos: git tiene
// demasiadas formas de ejecutar programas), rutas dentro de la carpeta temporal y unos pocos
// comandos de archivo (echo, touch, mkdir, rm).
// runner.js lo lanza como proceso aparte (`node runner_git.js <id> <carpeta>`, órdenes por la entrada
// estándar) para que las llamadas síncronas a git no bloqueen el servidor.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { envSeguro, tidy } = require('./runner_util');

// Por subcomando: opciones sin valor, opciones que llevan valor (en el siguiente argumento o con "=")
// y si admite "-3" (cuántos commits).
const o = (flags, valor = '', num = false) => ({ flags: new Set(flags.split(' ').filter(Boolean)), valor: new Set(valor.split(' ').filter(Boolean)), num });
const SPEC = {
  init: o('-q --quiet --bare', '-b --initial-branch'),
  config: o('--global --local --list -l --get --get-all --unset --unset-all --add --bool --int --show-origin'),
  status: o('-s --short -b --branch --porcelain --long -u --untracked-files --ignored -v'),
  add: o('-A --all -u --update -f --force -n --dry-run -v --verbose --'),
  commit: o('-a --all --amend --no-edit -q --quiet -v --allow-empty --allow-empty-message -s --signoff', '-m --message'),
  log: o('--oneline --graph --all --decorate --stat -p --patch --name-only --name-status --reverse --first-parent --no-merges --merges --abbrev-commit --shortstat --no-decorate --',
    '-n --max-count --author --grep --since --until --format --pretty --date --skip', true),
  diff: o('--staged --cached --stat --shortstat --name-only --name-status --word-diff --color --no-color --check -w --ignore-all-space --'),
  show: o('--stat --name-only --name-status --oneline -s --no-patch --abbrev-commit', '--format --pretty'),
  branch: o('-a --all -r --remotes -v -vv --verbose -d -D --delete -m -M --move -c -C --copy --list --merged --no-merged --show-current -f --force --unset-upstream', '-u --set-upstream-to --contains'),
  switch: o('-c -C --create --force-create --detach -f --force --discard-changes -'),
  checkout: o('-b -B -f --force --detach --ours --theirs - --'),
  merge: o('--no-ff --ff-only --ff --squash --abort --continue --no-edit --no-commit --commit -q --quiet -v', '-m --message -X --strategy-option'),
  rebase: o('--continue --abort --skip --autostash --no-autostash -q --quiet', '--onto'),
  reset: o('--soft --mixed --hard --merge --keep -q --quiet --'),
  restore: o('--staged -S --worktree -W --ours --theirs -q --', '-s --source'),
  revert: o('--no-edit --no-commit -n --abort --continue --skip', '-m --mainline'),
  stash: o('push pop apply list drop show clear branch -u --include-untracked -k --keep-index -q -p --patch', '-m --message'),
  tag: o('-a --annotate -d --delete -l --list -f --force', '-m --message -n'),
  remote: o('add remove rm rename set-url get-url show prune -v --verbose'),
  fetch: o('--all --prune -p --tags -v -q --dry-run'),
  pull: o('--rebase --no-rebase --ff-only --no-ff --ff -v -q --no-edit --autostash'),
  push: o('-u --set-upstream --all --tags --follow-tags --force --force-with-lease -f --delete -d -v -q --dry-run -n'),
  clone: o('--bare -q --quiet --no-checkout -n', '-b --branch -o --origin --depth'),
  rm: o('--cached -r -f --force -q --quiet -n --dry-run --'),
  mv: o('-f --force -n --dry-run -v -k'),
  'cherry-pick': o('--continue --abort --skip --no-commit -n -x --no-edit', '-m --mainline'),
  reflog: o('show --oneline', '-n --date --format', true),
  clean: o('-n --dry-run -f --force -d -x -X -q --quiet', '-e --exclude'),
  blame: o('-e -w -s', '-L'),
  shortlog: o('-s --summary -n --numbered -e --email --all'),
  'rev-parse': o('--short --abbrev-ref --show-toplevel --git-dir --verify --is-inside-work-tree --symbolic-full-name -q --quiet'),
  'ls-files': o('-s --stage -m --modified -o --others -d --deleted --exclude-standard -c --cached -i --ignored'),
  describe: o('--tags --always --long --dirty --all', '--abbrev'),
  'cat-file': o('-t -p -s -e'),
  grep: o('-n --line-number -i --ignore-case -c --count -l -w -v --cached --', '-e'),
  'check-ignore': o('-v --verbose'),
  'rev-list': o('--count --all --reverse --first-parent --no-merges --merges --oneline', '-n --max-count', true),
  'merge-base': o('--is-ancestor --all'),
};
// Claves de `git config` permitidas. Nada de core.*, include.*, diff.*, remote.*… (algunas ejecutan programas).
const CLAVE_OK = /^(user\.(name|email)|init\.defaultbranch|core\.autocrlf|pull\.(rebase|ff)|merge\.ff|push\.(default|autosetupremote)|fetch\.prune|rebase\.autostash|color\.ui|alias\.[\w-]+|branch\.[\w./-]+\.(remote|merge))$/i;
const NOOPS = new Set(['cat', 'ls', 'pwd', 'clear', 'dir']);

function tokenize(line) {
  const toks = []; let cur = ''; let has = false; let q = null;
  const flush = () => { if (has) toks.push({ v: cur }); cur = ''; has = false; };
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) { if (ch === q) q = null; else cur += ch; continue; }
    if (ch === '"' || ch === "'") { q = ch; has = true; continue; }
    if (/\s/.test(ch)) { flush(); continue; }
    if (ch === '>') { flush(); const op = line[i + 1] === '>' ? '>>' : '>'; if (op === '>>') i++; toks.push({ v: op, op: true }); continue; }
    if ('|;&<`$'.includes(ch)) return { error: 'Escribe una sola orden por línea, sin |, ;, && ni sustituciones.' };
    cur += ch; has = true;
  }
  if (q) return { error: 'Te falta cerrar unas comillas.' };
  flush();
  return { toks };
}

// Entorno de git: el mínimo, sin variables GIT_* del sistema ni configuración global ni del sistema.
// GIT_ALLOW_PROTOCOL=file: git no abre ninguna conexión (ssh, https...), aunque un remoto consiga colarse.
function gitEnv(home) {
  return envSeguro({ HOME: home, USERPROFILE: home, GIT_CONFIG_GLOBAL: path.join(home, '.gitconfig'), GIT_CONFIG_NOSYSTEM: '1', GIT_ALLOW_PROTOCOL: 'file', GIT_TERMINAL_PROMPT: '0', GIT_EDITOR: 'true', GIT_PAGER: 'cat', LC_ALL: 'C', LANGUAGE: 'C' });
}

// Un repositorio de un ejercicio es el nombre de un remoto o una carpeta hermana (../origin.git).
// Con ":" sería una URL (host:ruta usa ssh); más lejos podría ser un repositorio del equipo.
const REPO_OK = /^(?:\.\.\/)?[\w.-]+$/;
const repoValido = (repo) => REPO_OK.test(repo) && !/^\.+$/.test(repo.replace('../', ''));
const NO_REMOTO = 'Aquí solo se trabaja con repositorios locales.';

// Qué argumento es un repositorio en cada orden (undefined si esa orden no lo lleva).
function repoDe(sub, posicionales) {
  if (['clone', 'fetch', 'pull', 'push'].includes(sub)) return posicionales[0];
  if (sub === 'remote' && ['add', 'set-url'].includes(posicionales[0])) return posicionales[2];
  return undefined;
}

// Rutas donde el estudiante puede crear o borrar archivos. Además de .git se rechaza lo que Windows
// podría entender como .git (nombres cortos como GIT~1, ".git." o flujos con ":") y los archivos
// HEAD y config: con ellos se podría fabricar un repositorio con la configuración que uno quiera.
function rutaEscribible(ruta) {
  const partes = ruta.split(/[\\/]/).filter(Boolean);
  if (partes.some((s) => s.includes(':') || /~\d+$/.test(s) || /[. ]$/.test(s) && s !== '.' && s !== '..')) return false;
  return !['head', 'config'].includes((partes.at(-1) || '').toLowerCase());
}

// `dentro(ruta)` dice si una ruta queda dentro de la carpeta temporal (y no dentro de un .git).
function checkGitArgs(args, dentro) {
  const sub = args[0];
  const spec = SPEC[sub];
  if (!spec) return `"git ${sub || ''}" no está disponible en este ejercicio.`;
  if (args.some((a) => a === '-i' || a === '--interactive' || a === '-p' && ['add', 'stash', 'checkout', 'restore', 'reset'].includes(sub))) return 'El modo interactivo no funciona aquí: usa la versión con argumentos.';
  const NO = 'Esa opción no está permitida en el ejercicio.';
  const posicionales = [];
  let soloRutas = false;
  for (let i = 1; i < args.length; i++) {
    const a = args[i];
    if (soloRutas || !a.startsWith('-') || a === '-') {
      if (a === '-' && !spec.flags.has('-')) return NO;
      if (a !== '-') posicionales.push(a);
      continue;
    }
    if (a === '--') { if (!spec.flags.has('--')) return NO; soloRutas = true; continue; }
    if (spec.num && /^-\d+$/.test(a)) continue;
    if (a.startsWith('--')) {
      const [nombre] = a.split('=');
      if (spec.flags.has(a)) continue;
      if (spec.valor.has(nombre)) { if (!a.includes('=')) i++; continue; }
      return NO; // también las abreviaturas (--upload-pa=…): solo valen los nombres completos
    }
    // Opciones cortas, también juntas (-am "mensaje"): cada letra tiene que estar permitida.
    if (spec.flags.has(a)) continue;
    if (spec.valor.has(a)) { i++; continue; }
    for (let j = 1; j < a.length; j++) {
      const l = '-' + a[j];
      if (spec.flags.has(l)) continue;
      if (spec.valor.has(l)) { if (j === a.length - 1) i++; break; }
      return NO;
    }
  }
  if (sub === 'config') {
    const [clave, valor] = posicionales;
    if (clave && !CLAVE_OK.test(clave)) return 'Esa clave de configuración no está permitida en el ejercicio.';
    if (valor && /^\s*!/.test(valor)) return 'Los alias que ejecutan comandos (!) no están permitidos en el ejercicio.';
    // branch.<rama>.remote dice de dónde descarga git: vale lo mismo que para un remoto.
    if (valor && /\.remote$/i.test(clave) && !repoValido(valor)) return NO_REMOTO;
    return null;
  }
  const repo = repoDe(sub, posicionales);
  if (repo !== undefined && !repoValido(repo)) return NO_REMOTO;
  if (sub === 'mv' && !posicionales.every(rutaEscribible)) return 'Ese nombre de archivo no está permitido en el ejercicio.';
  for (const p of posicionales) {
    if (/:\/\/|::|^[\w.-]+@[\w.-]+:/.test(p)) return NO_REMOTO;
    if (!dentro(p)) return `Ruta no permitida: ${p}`;
  }
  return null;
}

// `t` = { noInit? (no crear el repo de partida), setup(g, ctx), verify(g, ctx) -> [[nombre, () => bool]], noIdentity?, allowFail? (regex de líneas que pueden fallar) }
function runGit(code, t, root) {
  if (spawnSync('git', ['--version'], { windowsHide: true }).status !== 0) return { unavailable: 'No encuentro Git. Instálalo (git-scm.com) y reinicia el servidor.' };
  const work = path.join(root, 'work');
  fs.mkdirSync(work, { recursive: true });
  const env = gitEnv(root);
  const identity = t.noIdentity ? '' : '[user]\n\tname = Estudiante\n\temail = estudiante@academia.dev\n';
  fs.writeFileSync(path.join(root, '.gitconfig'), `[init]\n\tdefaultBranch = main\n[core]\n\tautocrlf = false\n\teditor = true\n[commit]\n\tgpgsign = false\n[advice]\n\tdetachedHead = false\n[safe]\n\tdirectory = *\n\tbareRepository = explicit\n[protocol "file"]\n\tallow = always\n${identity}`);
  // Sin hooks ni fsmonitor. Va también en .gitconfig porque git borra los "-c" al hablar con un repositorio
  // local (el de push o fetch), y los hooks de ese otro repositorio se ejecutarían.
  const sinHooks = path.join(root, 'sin-hooks').replace(/\\/g, '/');
  fs.appendFileSync(path.join(root, '.gitconfig'), `[core]\n\thooksPath = ${sinHooks}\n\tfsmonitor = false\n`);
  const BARRERA = ['-c', `core.hooksPath=${sinHooks}`, '-c', 'core.fsmonitor=false'];

  const run = (cwd, args) => {
    const r = spawnSync('git', [...BARRERA, ...args], { cwd, env, encoding: 'utf8', timeout: 15000, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    return { code: r.status === null ? -1 : r.status, out: r.stdout || '', err: (r.stderr || '') + (r.error ? String(r.error.message) : '') };
  };
  // Rutas: dentro de la carpeta temporal y nunca dentro de un .git. `base` es la carpeta permitida.
  const enCarpeta = (base) => (p) => {
    if (/^[a-z]:|^[\\/~]/i.test(p)) return null;
    const abs = path.resolve(work, p);
    const rel = path.relative(base, abs);
    if (!rel || rel.startsWith('..') || path.isAbsolute(rel) || abs.split(/[\\/]/).some((s) => s.toLowerCase() === '.git')) return null;
    return abs;
  };
  const enWork = enCarpeta(work);
  const inWork = (p) => (rutaEscribible(p) ? enWork(p) : null);
  const enRaiz = enCarpeta(root);
  const g = {
    root, dir: work, run,
    git: (...a) => run(work, a),
    out: (...a) => run(work, a).out.replace(/\s+$/, ''),
    ok: (...a) => run(work, a).code === 0,
    lines: (...a) => run(work, a).out.split(/\r?\n/).filter(Boolean),
    write(f, c) { const p = path.join(work, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c); },
    read(f) { try { return fs.readFileSync(path.join(work, f), 'utf8').replace(/\r\n/g, '\n'); } catch { return null; } },
    exists: (f) => fs.existsSync(path.join(work, f)),
    commit(msg, files = {}, cwd = work) {
      for (const [f, c] of Object.entries(files)) { const p = path.join(cwd, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c); }
      run(cwd, ['add', '-A']);
      return run(cwd, ['commit', '-m', msg]);
    },
  };
  if (!t.noInit) run(work, ['init']);
  const ctx = {};
  if (t.setup) t.setup(g, ctx);

  const lines = code.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  for (const line of lines) {
    const tk = tokenize(line);
    if (tk.error) return { error: `${line}\n${tk.error}` };
    const toks = tk.toks;
    const cmd = toks[0].v;
    if (cmd === 'git') {
      const args = toks.slice(1).map((x) => x.v);
      // Las rutas de git pueden salir de work/ (p. ej. ../origin.git), pero no de la carpeta temporal.
      const bad = checkGitArgs(args, (p) => p === '.' || Boolean(enRaiz(p)));
      if (bad) return { error: `${line}\n${bad}` };
      const r = run(work, args);
      if (r.code !== 0 && !(t.allowFail && t.allowFail.test(line))) return { error: `Falló: ${line}\n${tidy(r.err || r.out)}` };
    } else if (cmd === 'echo') {
      const opIdx = toks.findIndex((x) => x.op);
      if (opIdx === -1) continue;
      const file = toks[opIdx + 1]?.v;
      const abs = file && inWork(file);
      if (!abs) return { error: `${line}\nEscribe a un archivo dentro del proyecto (y no dentro de .git).` };
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      const text = toks.slice(1, opIdx).map((x) => x.v).join(' ') + '\n';
      if (toks[opIdx].v === '>>') fs.appendFileSync(abs, text); else fs.writeFileSync(abs, text);
    } else if (cmd === 'touch' || cmd === 'mkdir' || cmd === 'rm') {
      for (const a of toks.slice(1).map((x) => x.v).filter((v) => !v.startsWith('-'))) {
        const abs = inWork(a);
        if (!abs) return { error: `${line}\nRuta no permitida: ${a}` };
        if (cmd === 'touch') { fs.mkdirSync(path.dirname(abs), { recursive: true }); if (!fs.existsSync(abs)) fs.writeFileSync(abs, ''); }
        else if (cmd === 'mkdir') fs.mkdirSync(abs, { recursive: true });
        else fs.rmSync(abs, { recursive: true, force: true });
      }
    } else if (NOOPS.has(cmd)) continue;
    else return { error: `${line}\nAquí solo se admiten órdenes git y echo, touch, mkdir, rm.` };
  }

  return {
    tests: t.verify(g, ctx).map(([name, fn]) => {
      let ok = false;
      try { ok = Boolean(fn()); } catch { ok = false; }
      return { name, ok };
    }),
  };
}

// Modo proceso aparte: node runner_git.js <id> <carpeta>, con las órdenes por la entrada estándar.
if (require.main === module) {
  const [id, dir] = process.argv.slice(2);
  const chunks = [];
  process.stdin.on('data', (d) => chunks.push(d));
  process.stdin.on('end', () => {
    let res;
    try {
      const t = require('../contenido/pruebas/tests')[id];
      res = t && t.lang === 'git' ? runGit(Buffer.concat(chunks).toString('utf8'), t, dir) : { error: 'Reto de git desconocido.' };
    } catch (e) { res = { error: 'No se pudo ejecutar: ' + e.message }; }
    process.stdout.write('\n' + JSON.stringify(res) + '\n');
  });
}

module.exports = { runGit, checkGitArgs, rutaEscribible };
