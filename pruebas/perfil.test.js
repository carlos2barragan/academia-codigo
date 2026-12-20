const test = require('node:test');
const assert = require('node:assert/strict');
const { instalacion, preferencias } = require('../public/perfil.js');

test('un aviso de Edge no ofrece instalar en el acceso directo ni en la app instalada', () => {
  for (const [search, standalone] of [['?origen=escritorio', false], ['', true]]) {
    const boton = { hidden: true };
    const eventos = {};
    instalacion({ location: { search }, navigator: {}, matchMedia: () => ({matches: standalone}),
      addEventListener: (nombre, fn) => eventos[nombre] = fn }, boton, () => {});
    let cancelado = false;
    eventos.beforeinstallprompt({preventDefault(){ cancelado = true; }});
    assert.ok(cancelado);
    assert.ok(boton.hidden);
  }
});

test('en navegador se puede instalar una vez y se ignoran avisos posteriores', async () => {
  const boton = {hidden:true}, eventos = {};
  instalacion({location:{search:''}, navigator:{}, matchMedia:()=>({matches:false}),
    addEventListener:(nombre,fn)=> eventos[nombre]=fn}, boton, () => {});
  let solicitudes = 0;
  const aviso = {preventDefault(){}, prompt(){ solicitudes++; }, userChoice:Promise.resolve({outcome:'accepted'})};
  eventos.beforeinstallprompt(aviso);
  assert.equal(boton.hidden, false);
  await boton.onclick();
  eventos.appinstalled();
  eventos.beforeinstallprompt(aviso);
  assert.ok(boton.hidden);
  await boton.onclick();
  assert.equal(solicitudes, 1);
});

test('los ajustes se recuperan por usuario y toleran datos dañados', () => {
  const datos = new Map();
  const storage = {getItem:k=>datos.get(k), setItem:(k,v)=>datos.set(k,v)};
  const a = preferencias('ana',storage);
  a.guardar({tamano:'grande', movimiento:true});
  assert.deepEqual(preferencias('ana',storage).leer(),{tamano:'grande', movimiento:true});
  assert.deepEqual(preferencias('leo',storage).leer(),{tamano:'normal', movimiento:false});
  datos.set([...datos.keys()][0], '{');
  assert.equal(a.leer().tamano, 'normal');
});
