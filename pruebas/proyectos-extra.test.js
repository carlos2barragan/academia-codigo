const test = require('node:test');
const assert = require('node:assert/strict');
const { challenges } = require('../src/contenido/retos/challenges_proyectos');
const guides = require('../src/contenido/retos/recorridos/proyectos');

for (const id of ['pr-10','pr-11']) test(id + ' has a short walkthrough and a passing example', () => {
  const project = challenges.find(c => c.id === id);
  assert.ok(project);
  assert.ok(guides[id].min <= 5);
  assert.equal(guides[id].video.length, 4);
  for (const [rule, label] of project.checks) assert.ok(rule.test(project.solution), label);
  assert.ok(project.checks.some(([rule]) => !rule.test(project.starter)));
});
