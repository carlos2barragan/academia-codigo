# Cómo añadir un caso de entrevista

Un caso es una historia con uno o más turnos (preguntas). Añádelo al archivo de su área (`sistemas.js`, `web.js`, `plataforma.js`, `producto.js`, `operacion.js`, `agil.js`, `ingles.js` o `codigo.js`). `index.js` los reúne con sus temas y modos.

## Un turno de texto

- `pregunta`: el problema. Evita pedir definiciones.
- `ideas`: lo que se espera oír, con `idea(id, nivel, competencia, nombre, tecnico, llano, porque, repregunta)`.
  - `nivel`: `J`, `I` o `S`. Una idea se exige desde ese nivel; por debajo suma como extra.
  - `tecnico` y `llano`: alternativas de una expresión regular, sin tildes y en minúsculas. La primera es el término profesional; la segunda, la misma idea con palabras corrientes.
  - `repregunta`: lo que preguntará el entrevistador si falta.
- `errores`: `error(id, senales, correccion)`. Restan 15 puntos.
- `ramas`: `rama(senales, comentario, replica, va, descartada)`. Reaccionan a una hipótesis concreta y pueden saltar a otro turno (`va`). Aseguran 40 puntos, salvo que `descartada` sea `true`.
- `pistas`, `respuesta`, `porque`, `alternativas`, `ejemplo`, `analogia` y `decir`: lo que se enseña después de contestar.

## Un turno de código

Lleva `tipo: 'codigo'`, `lang` (`python` o `sql`), `inicial`, `pruebas`, `solucion` y `visibles` (cuántas pruebas enseña el botón «Probar»). La primera prueba debe ser el caso principal: si falla, la nota es cero.

## Comprobarlo

```
node --test pruebas/entrevistas-contenido.test.js
```

Verifica que la respuesta modelo cumple todas las ideas, que repetir la pregunta no suma y que las soluciones de código pasan de verdad.
