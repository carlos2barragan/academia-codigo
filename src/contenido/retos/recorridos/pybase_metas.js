// El recorrido "Mira → Entiende → Practica guiado" de los proyectos de cada módulo de Python paso a paso
// (pb-m1 a pb-m4). Cada ejemplo es PARECIDO al proyecto, nunca su solución. Formato: ver FORMATO.md.

module.exports = {
  'pb-m1': {
    corto: 'Calculadora de propinas',
    min: 8,
    ejemplos: ['pago_por_persona(100, 10, 2)', 'pago_por_persona(60, 0, 3)', 'pago_por_persona(80, 25, 1)'],
    video: [
      {
        titulo: 'La idea: un paso por línea',
        codigo: `def ahorro_total(sueldo, porcentaje, meses):
    cada_mes = sueldo * porcentaje / 100
    total = cada_mes * meses
    return total`,
        subtitulos: [
          'Un programa es una lista de cuentas pequeñas, una detrás de otra.',
          'Cada resultado se guarda en una variable con un nombre claro.',
          'La línea siguiente usa lo que guardó la anterior.',
          'Al final, return entrega el resultado.',
        ],
      },
      {
        titulo: 'Sacar un porcentaje',
        codigo: `precio = 80
descuento = 25                       # significa 25 %
rebaja = precio * descuento / 100    # 20.0
a_pagar = precio - rebaja            # 60.0`,
        subtitulos: [
          '"Por ciento" quiere decir "de cada 100".',
          'Por eso se multiplica por el porcentaje y se divide entre 100.',
          'Con la parte calculada, la restas (un descuento) o la sumas (un extra).',
        ],
      },
      {
        titulo: 'Repartir con /',
        codigo: `90 / 3     # 30.0
10 / 4     # 2.5`,
        subtitulos: [
          'La barra / divide: sirve para repartir en partes iguales.',
          'El resultado siempre lleva decimales, aunque sea exacto: 30.0.',
          'Primero junta todo lo que hay que pagar y después reparte.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `30 + 6 / 3      # 32.0  mal: solo divide el 6
(30 + 6) / 3    # 12.0  bien: divide la suma`,
        subtitulos: [
          'El error más común: dividir antes de tiempo.',
          'Python hace la división antes que la suma, como en el cole.',
          'Usa paréntesis, o guarda la suma en una variable y divide en otra línea.',
          'Otro clásico: sumar 25 en vez del 25 % del precio.',
        ],
      },
    ],
    traza: {
      codigo: `def ahorro_total(sueldo, porcentaje, meses):
    cada_mes = sueldo * porcentaje / 100
    total = cada_mes * meses
    return total

dinero = ahorro_total(1000, 20, 3)
print(dinero)`,
      notas: {
        6: 'Python llama a ahorro_total: sueldo vale 1000, porcentaje 20 y meses 3.',
        2: 'Saca el 20 % de 1000 y lo guarda en cada_mes: 200.0.',
        3: 'Usa lo que acaba de guardar: 200.0 por 3 meses.',
        4: 'Entrega el total a quien llamó a la función.',
        7: 'El resultado quedó en dinero. Ahora lo imprime.',
        fin: 'Fin. Una cuenta grande resuelta en tres líneas pequeñas.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve ahorro_total(500, 10, 4)?',
      expr: 'ahorro_total(500, 10, 4)',
      opciones: ['50.0', '200.0', '540'],
      correcta: 1,
      porque: [
        '50.0 es lo que ahorra en un solo mes. Falta multiplicar por los 4 meses.',
        'Eso es. El 10 % de 500 es 50.0, y 4 meses de 50.0 son 200.0.',
        '540 sale de sumar 500 + 10 * 4. El 10 es un porcentaje, no una cantidad de dinero.',
      ],
    },
    guiado: {
      enunciado: 'Una compra a plazos: completa **cuota_mensual(precio, descuento, meses)** para que quite el descuento (en %) y reparta lo que queda entre los meses.',
      codigo: `def cuota_mensual(precio, descuento, meses):
    rebaja = precio * descuento ___ 100
    queda = precio ___ rebaja
    ___ queda / ___`,
      huecos: [
        { ok: ['/'], pista: 'Un porcentaje es "de cada 100": hay que dividir.' },
        { ok: ['-'], pista: 'Es un descuento: se quita del precio.' },
        { ok: ['return'], pista: 'La palabra que entrega el resultado.' },
        { ok: ['meses'], pista: 'El parámetro que dice entre cuántas partes se reparte.' },
      ],
      comprueba: 'cuota_mensual(200, 10, 3) == 60 and cuota_mensual(90, 0, 3) == 30',
    },
  },
};
