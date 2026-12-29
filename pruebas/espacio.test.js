const test = require('node:test');
const assert = require('node:assert/strict');
const {storeFor, search, diagnosis, canVisit, summarize, leaderboard} = require('../public/espacio');

test('ranking contains only opted-in aliases on this device and lets a player leave', () => {
  const data = new Map();
  const storage = {getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k),
    key:i=>[...data.keys()][i],get length(){return data.size;}};
  const board = leaderboard(storage);
  const player = storeFor('ana',storage);
  assert.deepEqual(board.list(),[]);
  board.share(player,'Nube',3,'first');
  board.share(storeFor('luis',storage),'Sol',6,'second');
  assert.deepEqual(board.list(),[{alias:'Sol',solo:6},{alias:'Nube',solo:3}]);
  board.remove(player);
  assert.deepEqual(board.list(),[{alias:'Sol',solo:6}]);
});

test('personal study evidence and resume points stay scoped to one account', () => {
  const data = new Map();
  const storage = {getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
  const a = storeFor('ana',storage), b = storeFor('bob',storage);
  a.record({id:'pb-1',ok:true,kind:'challenge',code:'private'});
  a.write('resume',{hash:'reto/pb-1',top:400});
  assert.equal(a.read('events',[])[0].code,undefined);
  assert.equal(storeFor('ana',storage).read('resume').top,400);
  assert.deepEqual(b.read('events',[]),[]);
  assert.equal(b.read('resume',null),null);
  assert.equal(summarize(a.read('events')).solo,1);
});
test('search matches words independently of accents or case across the catalog',()=>{
  const rows=[{title:'Función',text:'Python'},{title:'Java'}];
  assert.deepEqual(search(rows,'PYTHON funcion'),rows.slice(0,1));
});
test('exam mode hides aids and the guided challenge flow',()=>{
  for (const r of ['profesor','repasar','aprende','practica','laboratorio','simulador','leccion']) {
    assert.equal(canVisit(r,'examen'),false);
    assert.equal(canVisit(r,'entrenamiento'),true);
  }
  assert.equal(canVisit('reto','examen'),true);
});
test('errors are categorized without keeping submitted output',()=>{
  assert.equal(diagnosis('TypeError: age 29'), 'TypeError');
  assert.equal(diagnosis('Traceback\nNameError: name missing'), 'NameError');
  assert.equal(diagnosis(''), '');
});

test('a replay after help is not counted as solved alone', () => {
  const e = {kind:'challenge',id:'a',ok:true};
  const {summarize} = require('../public/espacio');
  assert.equal(summarize([{...e,help:true},{...e,help:false}]).solo,0);
  assert.equal(summarize([{...e,help:false},{...e,help:true}]).solo,1);
});

test('the menu button outranks its hidden default on small screens', () => {
  const css = require('node:fs').readFileSync(require.resolve('../public/espacio.css'),'utf8');
  const hidden = css.indexOf('#fp-tools #fp-open { display: none; }');
  const shown = css.indexOf('body.fp-active #fp-tools #fp-open { display: flex; }');
  assert.ok(hidden > 0 && shown > css.indexOf('@media (max-width: 980px)'));
});
