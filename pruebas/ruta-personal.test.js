const test = require('node:test');
const assert = require('node:assert/strict');
const ruta = require('../public/ruta-personal');
const {lecciones} = require('../src/contenido/lecciones/lessons');
const {CHALLENGES} = require('../src/servidor/catalogo');

test('daily plan totals two hours and changes with the weekday',()=>{
  assert.deepEqual(ruta.routine.map(r=>r[0]),[10,20,30,15,30,10,5]);
  assert.equal(ruta.routine.reduce((s,r)=>s+r[0],0),120);
  assert.equal(ruta.week.length,7);
  assert.match(ruta.week[0],/Descanso/);
  assert.equal(ruta.reflection.length,5);
  assert.equal(ruta.dateKey(new Date(2026,0,4,23)), '2026-01-04');
});

test('stages point to existing content, with distinct practical assessments and no forced lock',()=>{
  assert.deepEqual(ruta.stages.map(s=>s.weeks), [2,4,3,2,3,3,4,4,4,3,4,null]);
  for (const s of ruta.stages) {
    assert.ok(lecciones.some(l=>l.id===s.lesson),s.lesson);
    assert.ok(CHALLENGES.some(c=>c.id===s.challenge),s.challenge);
    assert.ok(s.boss && s.brief && s.question);
    assert.equal(ruta.correct(s,s.answers[0]),true);
    assert.equal(ruta.correct(s,''),false);
  }
  assert.match(ruta.stages[1].brief,/saldo.*ingresar.*retirar.*movimientos/i);
});

test('recommendation ignores reading and hints, accepts successful placement or independent challenges',()=>{
  const completed={kind:'challenge',id:'log-1',ok:true};
  assert.equal(ruta.next([{...completed,kind:'read'},{...completed,help:true}]),0);
  assert.equal(ruta.next([completed]),1);
  assert.equal(ruta.next([completed,{kind:'placement',id:'stage-2',ok:true}]),2);
  assert.equal(ruta.next([completed,{kind:'placement',id:'stage-2',ok:false}]),1);
});

test('badges require observed work and count unique bugs and approaches',()=>{
  const event={kind:'debug',ok:true,id:'one'};
  assert.equal(ruta.badges(Array(10).fill(event))[1].won,false);
  assert.equal(ruta.badges(Array.from({length:10},(_,i)=>({...event,id:i})))[1].won,true);
  assert.equal(ruta.badges([{kind:'challenge',ok:true,help:true}])[0].won,false);
  const history=['loop','sum','map'].map(method=>({kind:'challenge',id:'pb-1',ok:true,method}));
  assert.equal(ruta.badges(history)[5].won,true);
  assert.equal(ruta.badges([]).length,9);
});

test('cash machine rejects overdrafts, retains accepted operations and reports balance',()=>{
  const result=ruta.cash(100,[50,-25,-140,0,20]);
  assert.equal(result.balance,145);
  assert.deepEqual(result.moves,[50,-25,20]);
});
