// Recordatorio diario y recuadro de hoy.
const test = require('node:test');
const assert = require('node:assert/strict');
const r = require('../src/servidor/recordatorio');
const { decidir } = require('../public/aviso');

const a = (h, m = 0) => { const d = new Date(); d.setHours(h, m, 0, 0); return d; };

test('recordatorio: apagado de serie, y solo acepta horas válidas', () => {
  const db = { attempts: {} };
  assert.equal(r.ajustes(db).activo, false);
  assert.equal(r.revisar(db, a(23)), null);
  for (const malo of [undefined, {}, { activo: 'sí', hora: '18:00' }, { activo: true, hora: '25:00' }, { activo: true, hora: '8:00' }, { activo: true, hora: ['18:00'] }]) assert.equal(r.guardar(db, malo), false);
  assert.equal(db.recordatorio, undefined);
});

test('recordatorio: avisa una vez, a partir de la hora, con lo que falta', () => {
  const db = { attempts: {} };
  assert.equal(r.guardar(db, { activo: true, hora: '18:00' }, a(9)), true);
  assert.equal(r.revisar(db, a(17, 59)), null);
  const { aviso } = r.revisar(db, a(18, 30)); // el equipo pudo estar apagado a las 18:00
  assert.match(aviso.titulo, /Hoy te quedan \d actividades/);
  assert.match(aviso.texto, /^(Lección|Reto|Juego): ./);
  assert.equal(r.revisar(db, a(19)), null);
});

test('recordatorio: nada si todo está hecho, y activarlo pasada la hora empieza mañana', () => {
  const db = { attempts: {} };
  r.guardar(db, { activo: true, hora: '18:00' }, a(20));
  assert.equal(r.revisar(db, a(20, 5)), null);
  assert.equal(r.mensaje([{ tipo: 'reto', titulo: 'x', done: true }]), null);
  assert.equal(r.mensaje([{ tipo: 'reto', titulo: 'x', done: true }, { tipo: 'leccion', titulo: 'Bucles', done: false }]).titulo, 'Hoy te queda 1 actividad en Forja');
});

test('recuadro: enseña la siguiente misión, salvo si ya se cerró hoy, está hecha o ya estás en ella', () => {
  const base = { misiones: [{ id: 'a', done: true }, { id: 'b', done: false }, { id: 'c', done: false }], cerrado: null, hoy: '2026-12-23', ruta: '#/', enlace: (m) => `#/reto/${m.id}` };
  assert.deepEqual(decidir(base), { siguiente: base.misiones[1], cuantas: 2 });
  assert.equal(decidir({ ...base, cerrado: '2026-12-22' }).cuantas, 2);
  assert.equal(decidir({ ...base, cerrado: '2026-12-23' }), null);
  assert.equal(decidir({ ...base, ruta: '#/reto/b' }), null);
  assert.equal(decidir({ ...base, misiones: [{ id: 'a', done: true }] }), null);
});
