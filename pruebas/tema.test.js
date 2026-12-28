const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = file => fs.readFileSync(path.join(__dirname, '../public', file), 'utf8');

test('settings opens as a separate modal, retaining profile and reminder controls', () => {
  const html = source('index.html');
  const modal = html.match(/<dialog id="ajustes-perfil"[^>]*>([\s\S]*?)<\/dialog>/);
  assert.ok(modal);
  for (const id of ['tamano-perfil', 'movimiento-perfil', 'instalar', 'recordatorio-perfil', 'idioma-perfil']) {
    assert.ok(modal[1].includes('id="' + id + '"'));
  }
  assert.match(source('perfil.js'), /dialogo\.showModal\(\)/);
});

function openPreferences({reduced = false, blocked = false} = {}) {
  const data = new Map([['forja:tema', 'claro']]);
  const choices = ['oscuro', 'claro'].map(tema => ({
    dataset: { tema }, setAttribute(k, v) { this[k] = v; },
    getBoundingClientRect: () => ({left: 20, top: 60, width: 80, height: 40})
  }));
  const language = {}, quickLanguage = {};
  const quickChoices = choices.map(button => ({ ...button, querySelector: () => ({}) }));
  const quick = {querySelectorAll: () => quickChoices};
  const dialog = {querySelectorAll: () => choices};
  const root = {dataset: {}, classList: {contains: () => false}, style: {setProperty() {}}};
  const document = {
    documentElement: root, querySelector: sel => ({
      '#ajustes-perfil': dialog, '#idioma-perfil': language, '#ajustes-estado': {},
      '#preferencias-rapidas': quick, '#idioma-rapido': quickLanguage
    })[sel], startViewTransition(change) { document.transitions++; change(); }, transitions: 0
  };
  const window = {
    forjaIdioma(lang) { window.lang = lang; },
    localStorage: { getItem: k => data.get(k), setItem(k, v) {
      if (blocked) throw Error('blocked');
      data.set(k, v);
    } },
    matchMedia: () => ({matches: reduced})
  };
  vm.runInNewContext(source('tema.js'), {document, window});
  return {window, document, choices, root, data, language, quickLanguage, quickChoices};
}

test('language and both themes are outside the account menu and share settings', async () => {
  const header = source('index.html').split('<div class="cuenta-forja"')[0];
  assert.match(header, /id="idioma-rapido"/);
  for (const theme of ['claro', 'oscuro']) assert.ok(header.includes('data-tema="' + theme + '"'));
  const {window, choices, quickChoices, quickLanguage} = openPreferences();
  assert.equal(quickChoices[1]['aria-pressed'], 'true');
  quickChoices[0].onclick();
  assert.equal(choices[0]['aria-pressed'], 'true');
  choices[1].onclick();
  assert.equal(quickChoices[1]['aria-pressed'], 'true');
  quickLanguage.value = 'en';
  await quickLanguage.onchange();
  assert.equal(window.lang, 'en');
  assert.equal(quickLanguage.value, 'es');
});

test('theme restores, animates and persists while language uses the shared switch', () => {
  const {root, choices, document, window, data, language} = openPreferences();
  assert.equal(root.dataset.tema, 'claro');
  choices[0].onclick();
  assert.equal(document.transitions, 1);
  assert.equal(root.dataset.tema, 'oscuro');
  assert.equal(choices[0]['aria-pressed'], 'true');
  assert.equal(data.get('forja:tema'), 'oscuro');
  language.value = 'en';
  language.onchange();
  assert.equal(window.lang, 'en');
});

test('reduced motion and unavailable storage still allow immediate theme changes', () => {
  const {document, choices, root} = openPreferences({reduced: true, blocked: true});
  choices[0].onclick();
  assert.equal(root.dataset.tema, 'oscuro');
  assert.equal(document.transitions, 0);
});
