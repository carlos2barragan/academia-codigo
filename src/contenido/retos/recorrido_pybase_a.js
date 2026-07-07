// El recorrido "Mira → Entiende → Practica guiado" de los retos 1 a 10 de Python paso a paso.
// Todo usa un ejemplo PARECIDO al reto, nunca su solución. Las pruebas (pruebas/recorrido.test.js) ejecutan
// cada ejemplo con Python de verdad, y los pasos de "Míralo funcionar" salen de esa ejecución
// (npm run trazas), así que no pueden decir algo que Python no haga.
// Forma:
//   corto, min          nombre y minutos en "Tu camino"
//   ejemplos            llamadas del RETO que enseña "Ejecutar"
//   video               4 capítulos { titulo, codigo, subtitulos } (el último: el error más común)
//   traza               { codigo, notas: { numeroDeLinea: texto, fin: texto } }
//   quiz                { pregunta, expr, opciones, correcta, porque }  (expr se evalúa sobre traza.codigo)
//   guiado              { enunciado, codigo con ___, huecos: [{ ok, pista }], comprueba }

module.exports = {
  'pb-1': {
    corto: 'Funciones y return',
    min: 6,
    ejemplos: ['saludo("Ana")', 'saludo("Luis")'],
    video: [
      {
        titulo: 'La idea: una receta',
        codigo: `def cafe(taza):
    return "Café en " + taza`,
        subtitulos: [
          'Una función es una receta con nombre.',
          'Entre paréntesis va lo que la receta necesita: aquí, una taza.',
          'return es lo que la receta te entrega al terminar.',
        ],
      },
      {
        titulo: 'Tu primera función',
        codigo: `def despedida(nombre):
    return "Adiós, " + nombre

despedida("Luis")   # "Adiós, Luis"`,
        subtitulos: [
          'def crea la función. despedida es su nombre.',
          'nombre es una caja vacía: se llena cuando alguien llama a la función.',
          'Con +, "Adiós, " y "Luis" se pegan en un solo texto.',
          'Las líneas de dentro llevan 4 espacios delante.',
        ],
      },
      {
        titulo: 'return vs print',
        codigo: `def con_print():
    print("Hola")

def con_return():
    return "Hola"

a = con_print()     # se ve Hola, pero a vale None
b = con_return()    # no se ve nada, y b vale "Hola"`,
        subtitulos: [
          'print solo enseña algo en la pantalla.',
          'return entrega el valor a quien llamó a la función.',
          'Si no hay return, la función entrega None: nada.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def despedida(nombre):
    print("Adiós, " + nombre)   # mal: devuelve None

def despedida(nombre):
    return "Adiós, " + nombre   # bien`,
        subtitulos: [
          'El error más común: escribir print cuando piden devolver.',
          'En pantalla parece correcto, pero las pruebas reciben None.',
          'Otro clásico: olvidar el espacio después de la coma.',
        ],
      },
    ],
    traza: {
      codigo: `def despedida(nombre):
    return "Adiós, " + nombre

mensaje = despedida("Ana")
print(mensaje)`,
      notas: {
        4: 'Python llega a esta línea y llama a despedida con "Ana".',
        2: 'Dentro de la función, nombre vale "Ana". Junta los dos textos y los devuelve.',
        5: 'Lo que devolvió la función quedó guardado en mensaje. Ahora lo imprime.',
        fin: 'Fin. En la pantalla apareció el texto que estaba en mensaje.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve despedida("Luis")?',
      expr: 'despedida("Luis")',
      opciones: ['"Adiós,Luis"', '"Adiós, Luis"', 'None'],
      correcta: 1,
      porque: [
        'Casi: el texto "Adiós, " trae un espacio después de la coma, y + lo conserva.',
        'Eso es. + pega los textos tal cual, con su espacio, y return entrega el resultado.',
        'None sería si faltara el return. Aquí la función sí devuelve algo.',
      ],
    },
    guiado: {
      enunciado: 'Completa **gracias(nombre)** para que devuelva "Gracias, " seguido del nombre.',
      codigo: `___ gracias(nombre):
    ___ "Gracias, " ___ nombre`,
      huecos: [
        { ok: ['def'], pista: 'La palabra que crea una función tiene tres letras.' },
        { ok: ['return'], pista: 'La palabra que entrega el resultado (no es print).' },
        { ok: ['+'], pista: 'El símbolo que pega dos textos.' },
      ],
      comprueba: 'gracias("Ana") == "Gracias, Ana"',
    },
  },
};
