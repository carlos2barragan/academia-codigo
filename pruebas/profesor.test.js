const test = require('node:test');
const assert = require('node:assert/strict');
const tutor = require('../public/profesor');
const { programar } = require('../public/memoria');
const day = 86400000;
const sample = 'numero = input("Introduce un número: ")\nprint(numero + 5)';

test('four hints precede the opt-in solution and independent transfer', () => {
  const lesson = tutor.diagnose(sample);
  assert.equal(lesson.id, 'types');
  assert.deepEqual(lesson.hints.slice(0, 3), [
    '¿Sabes qué tipo de dato devuelve input()?',
    'Prueba a ejecutar print(type(numero)).',
    '¿Cómo podrías convertir un texto en un número entero?'
  ]);
  assert.match(lesson.hints[3], /int\(/);
  assert.doesNotMatch(lesson.hints.join(' '), /int\(numero\)/);
  assert.equal(tutor.canReveal(lesson, 3, 'libre'), false);
  assert.equal(tutor.canReveal(lesson, 4, 'examen'), false);
  assert.equal(tutor.canReveal(lesson, 4, 'entrenamiento'), true);
  assert.equal(tutor.accepts(tutor.exercise('types', 2), '18'), false);
  assert.equal(tutor.accepts(tutor.exercise('types', 2), 'int(edad) + 4'), true);
  assert.equal(tutor.accepts(tutor.exercise('types', 2), 'int(edad)+4;print(1)'), false);
});

test('reading is separate from mastery and repeated attempts do not multiply evidence', () => {
  const ev = { concept:'Bucles', ok:true, id:'py-1', kind:'challenge', at:day };
  assert.equal(tutor.map([{...ev, kind:'read'}], day).find(x=>x.name==='Bucles').score, 0);
  const row = events => tutor.map(events, day).find(x=>x.name==='Bucles');
  assert.equal(row([ev, ev]).score, 20);
  assert.equal(row([{...ev, help:true}]).score, 10);
  assert.equal(row([ev, {...ev, ok:false}]).score, 0);
  assert.equal(row(Array.from({length:5}, (_,id)=>({...ev, id:String(id)}))).score, 100);
});

test('recurring errors, improvement and report use actual attempts', () => {
  const fail = {id:'py-1', kind:'challenge', error:'IndexError: list index out of range', ok:false, at:day};
  const pass = {...fail, ok:true, error:'', at:day*2};
  const errors = tutor.history([fail, fail, pass]);
  assert.equal(errors[0].count, 2);
  assert.equal(errors[0].id, 'index');
  assert.equal(errors[0].status, 'Mejorando');
  assert.equal(tutor.history([fail,pass,pass,pass])[0].status, 'Dominado');
  assert.equal(tutor.history([fail,pass,fail])[0].status, 'Practicar');
  assert.equal(tutor.week([fail, pass], 8*day).length, 1);
});

test('adaptive schedule advances when due and retries errors after ten minutes', () => {
  let data;
  let now = 0;
  for (const days of [1,3,7,14,30,60]) {
    data = tutor.schedule(data, true, now, programar);
    assert.equal(data.fecha - now, days * day);
    now = data.fecha;
  }
  assert.equal(tutor.schedule(data, false, now, programar).fecha-now, 600000);
});

test('all practice formats accept their specific answers and reject blank input', () => {
  for (const id of tutor.topics) {
    const q = tutor.exercise(id, 1);
    assert.ok(q.question);
    assert.ok(tutor.accepts(q,q.answer));
    assert.equal(tutor.accepts(q,''), false);
  }
});

test('scheduled reviews vary retrieval, rewriting, projects, debugging and combined tasks', () => {
  for (const id of tutor.topics) {
    const tasks=Array.from({length:7},(_,stage)=>tutor.exercise(id,4,stage));
    assert.equal(new Set(tasks.map(t=>t.question)).size,7);
    for (const t of tasks) {
      assert.equal(tutor.accepts(t,t.answer),true);
      assert.equal(tutor.accepts(t,''),false);
    }
    assert.match(tasks[3].question,/Proyecto/);
    assert.match(tasks[4].question,/Corrige/);
    assert.match(tasks[5].question,/sin ayuda/);
    assert.match(tasks[6].question,/Combina/);
  }
});

test('a later failure or replay cannot convert an assisted pass to independent mastery', () => {
  const e={kind:'challenge',id:'one',ok:true,concept:'Listas',help:true,at:day};
  const score=events=>tutor.map(events,day).find(r=>r.name==='Listas').score;
  assert.equal(score([e,{...e,help:false}]),10);
  assert.equal(score([e,{...e,ok:false,help:false}]),0);
  assert.equal(score([e,{...e,id:'other',help:false}]),30);
});

test('exam and pending transfer never render tutor prompts or a solution', async () => {
  for (const pending of [null, {id:'types', seed:2}]) {
    const host = {querySelector:()=>null};
    const ctx = {main:host,state:{usuario:'Carlos'}, read:(key,fallback)=>key==='prof:transfer'? pending:fallback,
      esc:String, parts:[], mode:'examen', route:'profesor', write:()=>{}, record:()=>{}};
    await tutor.mount(ctx);
    assert.match(host.innerHTML,/Comprobar/);
    assert.doesNotMatch(host.innerHTML,/Pista 1|Mostrar solución|int\(edad\)|IA local/);
  }
});
