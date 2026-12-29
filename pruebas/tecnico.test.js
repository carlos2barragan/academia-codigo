const test = require('node:test');
const assert = require('node:assert/strict');
const {vocabulary, diagnose, modules, assess, listen, technical, glossary} = require('../public/tecnico');

test('programming vocabulary and assistant identify the latest Python error', () => {
  for (const word of ['Function','Return value','Argument','Parameter','Statement','Undefined','Expected','Unexpected']) {
    assert.ok(vocabulary.some(row => word === row[0]));
  }
  const info = diagnose("Traceback\nNameError: name 'edad' is not defined");
  assert.match(info.message,/edad/);
  assert.match(info.tip,/defin/i);
  assert.match(info.speech,/Name error/);
  assert.equal(diagnose('bad output'),null);
  assert.equal(diagnose('IndexError: out of bounds\nTypeError: invalid').kind,'TypeError');
});

test('practice checks all seven scenarios and withholds missing hints in exam mode', () => {
  assert.equal(modules.length,7);
  for (const item of modules) {
    for (const turn of item.turns) {
      assert.equal(assess(turn,turn.example).ok,true,turn.example);
      assert.equal(assess(turn,'test').ok,false);
      assert.equal(assess(turn,'test',true).feedback,'Respuesta incompleta.');
    }
  }
});

test('speech recognition never silently falls back to the network', async () => {
  let calls=0;
  class Online { start() { calls++; } }
  assert.equal(await listen(Online,()=>{},()=>{}),null);
  class Local extends Online {
    processLocally=false;
    static available=async options=>options.processLocally?'available':'downloadable';
    start() { assert.equal(this.processLocally,true); calls++; }
  }
  const engine=await listen(Local,()=>{},()=>{});
  assert.equal(engine.lang,'en-US');
  assert.equal(calls,1);
  Local.available=async()=> 'downloadable';
  assert.equal(await listen(Local,()=>{},()=>{}),null);
  assert.equal(calls,1);
});

test('an escaped error is rendered with local controls and glossary is hidden in exams', () => {
  const node = {innerHTML:'',querySelector:()=>({querySelector:()=>null}),textContent:'Functions'};
  const ctx = {main:node,mode:'libre',esc:s=>String(s).replaceAll('<','&lt;'),
    read:(key,f)=>key==='draft'?{error:'NameError: <tag> is not defined'}:f};
  technical(ctx);
  assert.doesNotMatch(node.innerHTML,/<tag>/);
  assert.match(node.innerHTML,/NameError/);
  node.innerHTML='';
  glossary({...ctx,mode:'examen'},node);
  assert.equal(node.innerHTML,'');
});
