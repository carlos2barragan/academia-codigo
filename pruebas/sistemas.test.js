const test = require('node:test');
const assert = require('node:assert/strict');
const { scenarios, buy, modules, topics } = require('../public/sistemas');

test('coffee crosses frontend, API, independent services and both databases before confirmation', () => {
  const t = buy('normal', 'direct', ['split']);
  assert.deepEqual(t.steps.map(s=>s.node),['user','web','api','orders','ordersDb','pay','payDb','ordersDb','api','web','user']);
  assert.equal(t.code,201);
  assert.equal(t.charges,1);
  assert.equal(t.pending,0);
  assert.equal(t.price,5);
  assert.equal(topics.length,10);
  assert.equal(scenarios.length,8);
  assert.ok(t.steps.every((s,i)=>!i||s.elapsed>t.steps[i-1].elapsed));
});

test('selection changes the outcome for all seven faults', () => {
  const all = Object.keys(modules);
  for (const scenario of scenarios.slice(1)) {
    const bad = buy(scenario.id,'direct',all);
    const good = buy(scenario.id,scenario.action,all);
    assert.equal(bad.resolved,false,scenario.id);
    assert.equal(good.resolved,true,scenario.id);
    assert.notEqual(good.summary,bad.summary);
  }
  assert.equal(buy('double','direct',[]).charges,2);
  assert.equal(buy('double','reuse',[]).charges,1);
  assert.equal(buy('timeout','confirm',[]).pending,1);
  assert.equal(buy('invalid','validate',[]).charges,0);
  assert.equal(buy('disconnect','lookup',[]).charges,1);
});

test('assembled topology changes capacity, order acceptance and the price source', () => {
  const single = buy('load','buffer',[]);
  const balanced = buy('load','buffer',['balance']);
  const buffered = buy('load','buffer',['balance','queue']);
  assert.ok(single.rejected > balanced.rejected);
  assert.equal(buffered.rejected,0);
  assert.equal(buffered.pending + buffered.charges,4000);
  assert.equal(buy('offline','buffer',[]).code,503);
  assert.equal(buy('offline','buffer',['queue']).code,202);
  assert.equal(buy('stale','direct',['cache']).price,2);
  assert.equal(buy('stale','direct',[]).price,5);
  assert.ok(buy('normal','direct',[]).steps.some(s=>s.node === 'mono'));
  assert.ok(!buy('normal','direct',[]).steps.some(s=>s.node === 'pay'));
});
