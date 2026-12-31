// Reglas de la rúbrica que comparten el corrector (calificar.js) y la revisión automática (scripts/revisar.js).
const PASS = 7; // nota mínima para completar el reto y abrir el siguiente

// Los comentarios se quitan antes de aplicar la rúbrica: si no, bastarían los comentarios del código inicial
// o la solución entera comentada. Donde hay un grupo, son las cadenas de texto, que se conservan: en
// print("#1") o "http://a.b" no hay ningún comentario.
const LINEA_ALMOHADILLA = /^\s*#(?!!).*$/gm; // el shebang (#!/bin/bash) no es un comentario
const COMENTARIO = {
  python: /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#.*$/gm,
  sql: /('(?:[^']|'')*')|--.*$|\/\*[\s\S]*?\*\//gm,
  java: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\/\/.*$|\/\*[\s\S]*?\*\//gm,
  // JavaScript y JSX: también las plantillas `...`; los comentarios de JSX {/* ... */} caen en el bloque /* */.
  javascript: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\/.*$|\/\*[\s\S]*?\*\//gm,
  typescript: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\/.*$|\/\*[\s\S]*?\*\//gm,
  csharp: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\/\/.*$|\/\*[\s\S]*?\*\//gm,
  // PHP admite // y #, pero #[Atributo] es código. HTML lleva sus comentarios y los de su <style>.
  php: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\/\/.*$|#(?!\[).*$|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/gm,
  html: /<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g,
  css: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\/\*[\s\S]*?\*\//gm,
  // En estos lenguajes, # dentro de una línea puede ser parte del valor: solo se quitan las líneas enteras.
  bash: LINEA_ALMOHADILLA,
  powershell: LINEA_ALMOHADILLA,
  yaml: LINEA_ALMOHADILLA,
  dockerfile: LINEA_ALMOHADILLA,
  hcl: /^\s*(?:#|\/\/).*$|\/\*[\s\S]*?\*\//gm,
};
const sinComentarios = (lang, code) => (COMENTARIO[lang]
  ? code.replace(COMENTARIO[lang], (_, cadena) => (typeof cadena === 'string' ? cadena : ''))
  : code);

const SUSPENSO = (PASS - 2) / 9; // la fracción que da la nota más alta sin aprobar

// Aplica las comprobaciones. Una comprobación es [regex, etiqueta, consejo, peso = 1, opciones]; la de peso 0
// da consejo pero no nota. Con { enComentario: true } mira también los comentarios: es para retos que piden
// anotar una orden en un comentario del Dockerfile o del YAML, donde no hay otro sitio para escribirla.
// Con { imprescindible: true }, si falla no se aprueba aunque el resto esté bien: es para lo que haría
// peligroso el código, como fiarse del precio que manda el navegador.
// Devuelve cada una con su resultado, las imprescindibles que faltan y la fracción del peso cumplida (de 0 a 1).
function aplicarRubrica(checks, lang, code) {
  const limpio = sinComentarios(lang, code);
  const resultado = checks.map(([re, label, tip, w = 1, opciones = {}]) => ({ ok: re.test(opciones.enComentario ? code : limpio), label, tip, w, grave: Boolean(opciones.imprescindible) }));
  const total = resultado.reduce((s, k) => s + k.w, 0);
  const hecho = resultado.filter((k) => k.ok).reduce((s, k) => s + k.w, 0);
  const fraccion = total ? hecho / total : 1;
  const falta = resultado.filter((k) => k.grave && !k.ok);
  return { checks: resultado, falta, fraccion: falta.length ? Math.min(fraccion, SUSPENSO) : fraccion };
}

// De fracción a nota de 1 a 10. El 10 solo si está todo.
function notaDe(fraccion) {
  const nota = Math.round(1 + fraccion * 9);
  return fraccion < 1 && nota === 10 ? 9 : nota;
}

module.exports = { PASS, sinComentarios, aplicarRubrica, notaDe };
