// Formato de los casos de entrevista. Se explica con detalle en FORMATO.md.
// idea: lo que un buen entrevistador espera oír. `tecnico` y `llano` son señales (alternativas de una expresión
// regular, sin tildes y en minúsculas): el término profesional y la misma idea dicha con palabras corrientes.
const idea = (id, nivel, comp, nombre, tecnico, llano, porque, repregunta) => ({ id, nivel, comp, nombre, tecnico, llano, porque, repregunta });
// error: una idea equivocada frecuente, con su corrección.
const error = (id, senales, correccion) => ({ id, senales, correccion });
// rama: cómo reacciona el entrevistador si la respuesta va por ahí. `comentario` solo se ve en la evaluación;
// `replica` se ve siempre, también en la entrevista real, así que no debe decir si la respuesta es buena.
const rama = (senales, comentario, replica, va, descartada) => ({ senales, comentario, replica, va, descartada });
// turno de texto en una sola llamada: `textos` = { pistas, respuesta, porque, alternativas, ejemplo, analogia, decir, errores?, ramas? }.
const turno = (id, desde, pregunta, ideas, textos) => ({ id, desde, pregunta, ideas, errores: [], ramas: [], ...textos });
const J = 0, I = 1, S = 2; // junior, intermedio, senior
module.exports = { idea, error, rama, turno, J, I, S };
