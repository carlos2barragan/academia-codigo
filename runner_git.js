// Ejecuta las órdenes del estudiante con git real dentro de un repositorio temporal.
// Solo se aceptan órdenes git (de una lista permitida) y unos pocos comandos de archivo (echo, touch, mkdir, rm).
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const GIT_ALLOWED = new Set(['init', 'config', 'status', 'add', 'commit', 'log', 'diff', 'show', 'branch', 'switch', 'checkout', 'merge', 'rebase', 'reset', 'restore', 'revert', 'stash', 'tag', 'remote', 'fetch', 'pull', 'push', 'clone', 'rm', 'mv', 'cherry-pick', 'reflog', 'clean', 'blame', 'shortlog', 'rev-parse', 'ls-files', 'describe', 'cat-file', 'grep', 'check-ignore', 'rev-list', 'merge-base']);
const BAD_ARG = /^(--exec(=.*)?|--upload-pack(=.*)?|--receive-pack(=.*)?|--exec-path(=.*)?|--git-dir(=.*)?|--work-tree(=.*)?)$/;
const BAD_KEY = /^(core\.(sshcommand|fsmonitor|editor|pager|hookspath|askpass)|credential\.|filter\.|diff\..*(textconv|command)|merge\..*driver|gpg\.|sequence\.editor)/i;
const NOOPS = new Set(['cat', 'ls', 'pwd', 'clear', 'dir']);

const tidy = (s) => String(s).trim().split(/\r?\n/).slice(0, 8).join('\n').slice(0, 700);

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

function gitEnv(home) {
  const env = {};
  // Sin variables GIT_* del sistema ni claves del servidor (ANTHROPIC_API_KEY y similares).
  for (const [k, v] of Object.entries(process.env)) if (!k.toUpperCase().startsWith('GIT_') && !/KEY|TOKEN|SECRET|PASSWORD|CLAVE/i.test(k)) env[k] = v;
  return { ...env, HOME: home, USERPROFILE: home, GIT_CONFIG_GLOBAL: path.join(home, '.gitconfig'), GIT_CONFIG_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0', GIT_EDITOR: 'true', GIT_PAGER: 'cat', LC_ALL: 'C', LANGUAGE: 'C' };
}

function checkGitArgs(args) {
  const sub = args[0];
  if (!sub || !GIT_ALLOWED.has(sub)) return `"git ${sub || ''}" no está disponible en este ejercicio.`;
  for (const a of args) {
    if (BAD_ARG.test(a) || /(^|=)!/.test(a) || /:\/\//.test(a) || /^[\w.-]+@[\w.-]+:/.test(a) || /^ext::/.test(a)) return 'Esa opción no está permitida en el ejercicio.';
    if (sub === 'config' && BAD_KEY.test(a)) return 'Esa clave de configuración no está permitida en el ejercicio.';
  }
  if (['rebase', 'add', 'clean'].includes(sub) && args.some((a) => a === '-i' || a === '--interactive')) return 'El modo interactivo no funciona aquí: usa la versión con argumentos.';
  return null;
}

// `t` = { noInit? (no crear el repo de partida), setup(g, ctx), verify(g, ctx) -> [[nombre, () => bool]], noIdentity?, allowFail? (regex de líneas que pueden fallar) }
function runGit(code, t, root) {
  if (spawnSync('git', ['--version'], { windowsHide: true }).status !== 0) return { unavailable: 'No encuentro Git. Instálalo (git-scm.com) y reinicia el servidor.' };
  const work = path.join(root, 'work');
  fs.mkdirSync(work, { recursive: true });
  const env = gitEnv(root);
  const identity = t.noIdentity ? '' : '[user]\n\tname = Estudiante\n\temail = estudiante@academia.dev\n';
  fs.writeFileSync(path.join(root, '.gitconfig'), `[init]\n\tdefaultBranch = main\n[core]\n\tautocrlf = false\n\teditor = true\n[commit]\n\tgpgsign = false\n[advice]\n\tdetachedHead = false\n[safe]\n\tdirectory = *\n[protocol "file"]\n\tallow = always\n${identity}`);

  const run = (cwd, args) => {
    const r = spawnSync('git', args, { cwd, env, encoding: 'utf8', timeout: 15000, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    return { code: r.status === null ? -1 : r.status, out: r.stdout || '', err: (r.stderr || '') + (r.error ? String(r.error.message) : '') };
  };
  const inWork = (p) => {
    const abs = path.resolve(work, p);
    const rel = path.relative(work, abs);
    if (rel.startsWith('..') || path.isAbsolute(rel) || rel.split(/[\\/]/).some((s) => s.toLowerCase() === '.git')) return null;
    return abs;
  };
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
      const bad = checkGitArgs(args);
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

module.exports = { runGit };
