const test = require('node:test');
const assert = require('node:assert/strict');
const {
  goals, compile, check, turn, question, tickets, transition, importFile, projects
} = require('../public/proyectos-personal');

test('every goal has a distinct, ordered workshop with a verifiable artifact', () => {
  assert.deepEqual(Object.keys(goals), ['juego','ia','web','movil','escritorio','datos','auto','empleo']);
  assert.equal(goals.juego.steps.length, 10);
  assert.equal(goals.ia.steps.length, 8);
  const artifacts = new Set();
  for (const goal of Object.values(goals)) {
    assert.ok(goal.steps.length >= 4);
    const answers = [];
    for (const step of goal.steps) {
      assert.equal(compile(goal, answers), null);
      assert.equal(check(step, ''), false);
      assert.equal(check(step, step[3] + 'xyz'), false);
      answers.push(step[3]);
      assert.equal(check(step, step[3]), true);
    }
    const artifact = compile(goal, answers);
    assert.ok(artifact.length > 100);
    assert.ok(!artifact.includes('___'));
    artifacts.add(artifact);
  }
  assert.equal(artifacts.size, 8);
});

test('the game supports tactical choices, victory and defeat', () => {
  const start = {life: 12, foe: 11, coins: 0, potions: 1};
  const hit = turn(start, 'hit');
  assert.deepEqual(hit, {life: 8, foe: 8, coins: 0, potions: 1});
  assert.equal(start.life, 12);
  assert.equal(turn(hit, 'heal').potions, 0);
  const lost = turn(turn(hit, 'hit'), 'hit');
  assert.equal(lost.life, 0);
  assert.deepEqual(turn(lost, 'heal'), lost);
  // Delay the potion until four HP so none of its eight points are wasted.
  const win = turn(turn(turn(turn(hit, 'hit'), 'heal'), 'hit'), 'hit');
  assert.equal(win.foe, 0);
  assert.equal(win.coins, 5);
  assert.deepEqual(turn(win, 'hit'), win);
});

test('local document retrieval cites an existing passage and abstains on no overlap', () => {
  const doc = 'Primer texto.\nEl café cuesta cinco.';
  assert.deepEqual(question(doc, '¿Precio del cafe?'), {line: 2, text: 'El café cuesta cinco.'});
  assert.equal(question(doc, '¿Cuánto llueve?'), null);
});

test('six studio tickets require work and review before acceptance', () => {
  assert.equal(tickets.length, 6);
  for (const ticket of tickets) {
    assert.equal(transition(ticket, 0, 'accept', {}), 0);
    assert.equal(transition(ticket, 0, 'start', {}), 1);
    assert.equal(transition(ticket, 1, 'submit', {}), 1);
    const evidence = {answer: ticket.answer, test: ticket.test, commit: 'fix: corregir los pedidos', reason: 'La operación mantiene el total esperado.'};
    assert.equal(transition(ticket, 1, 'submit', evidence), 2);
    assert.equal(transition(ticket, 2, 'accept', {...evidence, test: 'mal'}), 1);
    assert.equal(transition(ticket, 2, 'accept', evidence), 3);
    assert.equal(transition(ticket, 3, 'start', {}), 3);
  }
});

test('portfolio imports text locally and rejects binary, oversized and sensitive files', async () => {
  const file = {name:'prueba.py', size: 9, text: async () => 'print(42)'};
  assert.deepEqual(await importFile(file), {name:'prueba.py', text:'print(42)'});
  for(const name of ['.env','key.pem','datos.exe','../app.py']) await assert.rejects(importFile({...file,name}));
  await assert.rejects(importFile({...file, size: 2000000}));
  await assert.rejects(importFile({...file, text: async () => 'bad\0file'}));
});

test('views escape user content and recover the selected exercise and account goal', () => {
  const data = new Map([['goal','juego'],['projects:juego',{index:1, answers:['12']} ]]);
  const main = {querySelector:()=>({})};
  const ctx = {route:'proyectos',parts:[], main, state:{usuario:'<tag>'},esc:s=>String(s).replaceAll('<','&lt;'),
    read:(k,f)=>data.get(k)??f,write:(k,v)=>data.set(k,v)};
  projects(ctx);
  assert.match(main.innerHTML,/Condicionales/);
  projects({...ctx, route:'studio'});
  assert.doesNotMatch(main.innerHTML,/<tag>/);
  projects({...ctx, route:'portafolio'});
  assert.match(main.innerHTML,/VS Code/);
});
