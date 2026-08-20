// El recorrido "Mira → Entiende → Practica guiado" de la ruta IA y automatizaciones paso a paso (ai-1 a ai-11).
// Todo usa un ejemplo PARECIDO al reto, nunca su solución. El formato está explicado en FORMATO.md.
// ai-10 lleva los pasos a mano porque el SDK de MCP no viene instalado en la jaula donde se ejecutan los ejemplos.

module.exports = {
  'ai-1': {
    corto: 'Escribir un buen prompt',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un encargo claro',
        codigo: `mira estos mensajes
# mal: ¿qué hago con ellos?

Clasifica cada mensaje que llega a una clínica veterinaria
para que recepción atienda antes lo urgente.
# bien: dice qué hacer y para qué`,
        subtitulos: [
          'Un modelo es como alguien muy listo que acaba de llegar: no sabe nada de tu proyecto.',
          'Con "mira estos mensajes" tiene que adivinar qué quieres.',
          'Un buen encargo dice quién es, qué hace, con qué datos y cómo entregarlo.',
        ],
      },
      {
        titulo: 'Rol, tarea y formato',
        codigo: `Eres el recepcionista de una clínica veterinaria.
Clasifica el mensaje del dueño de una mascota.

Responde solo con JSON:
{"urgencia": "alta", "motivo": "una frase corta"}`,
        subtitulos: [
          'El rol va primero: "Eres el recepcionista...". Así sabe desde dónde contestar.',
          'Después, la tarea concreta: qué tiene que hacer y sobre qué texto.',
          'El formato se escribe tal cual, con los nombres exactos de las claves.',
          'Si la respuesta la va a leer un programa, pide JSON: datos escritos como clave y valor.',
        ],
      },
      {
        titulo: 'Un ejemplo y datos delimitados',
        codigo: `Ejemplo:
<mensaje>Mi gato no come desde hace dos días.</mensaje>
{"urgencia": "alta", "motivo": "No come desde hace dos días"}

Mensaje que debes clasificar:
<mensaje>
{texto}
</mensaje>`,
        subtitulos: [
          'Enseña una entrada y la salida que esperas. Es lo que más mejora la respuesta.',
          'Las etiquetas, como <mensaje> y </mensaje>, separan los datos de tus órdenes.',
          '{texto} es el hueco que tu programa rellena con cada mensaje nuevo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Devuelve algo ordenado con lo importante.
# mal: ¿qué claves? ¿qué forma?

Responde solo con JSON, con las claves urgencia y motivo.
# bien: no hay nada que adivinar`,
        subtitulos: [
          'El error más común: dar por hecho que el modelo sabe lo que tú sabes.',
          'Si no dices las claves, cada respuesta vendrá distinta y tu programa fallará.',
          'Otro clásico: no poner ejemplo ni separar los datos.',
        ],
      },
    ],
    traza: {
      codigo: `Eres el encargado de calidad de un hotel.
Clasifica la queja de un huésped.
Responde solo con JSON: {"zona": "...", "gravedad": 1}
Ejemplo:
<queja>No sale agua caliente.</queja>
{"zona": "baño", "gravedad": 4}
<queja>{texto}</queja>`,
      titulo: 'Un prompt, pieza a pieza',
      pasos: [
        { l: 1, m: [['rol', 'encargado de calidad']], nota: 'Primero dices quién es. Cambia cómo entiende todo lo demás.' },
        { l: 2, m: [['rol', 'encargado de calidad'], ['tarea', 'clasificar una queja']], nota: 'La tarea concreta: qué hacer y con qué.' },
        { l: 3, m: [['tarea', 'clasificar una queja'], ['formato', 'JSON: zona, gravedad']], nota: 'El formato exacto, con sus claves. Tu programa leerá esas claves.' },
        { l: 6, m: [['formato', 'JSON: zona, gravedad'], ['ejemplo', 'entrada y salida']], nota: 'Las líneas 4 a 6 son un ejemplo: una queja y la respuesta que querías.' },
        { l: 7, m: [['datos', 'entre <queja> y </queja>']], nota: 'Aquí entra la queja real, encerrada en sus etiquetas.' },
        { l: null, m: [['piezas', 'rol, tarea, formato, ejemplo, datos']], nota: 'Con las cinco piezas el modelo no tiene que adivinar nada.' },
      ],
    },
    quiz: {
      pregunta: '¿Para qué se pone el texto del cliente entre etiquetas, como <mensaje> y </mensaje>?',
      opciones: ['Para que el modelo no confunda los datos con tus instrucciones', 'Para que la llamada salga gratis', 'Para que el modelo recuerde el mensaje mañana'],
      correcta: 0,
      porque: [
        'Eso es. Las etiquetas marcan dónde empiezan y dónde acaban los datos.',
        'Las etiquetas también son texto y cuentan como tokens: no abaratan nada.',
        'El modelo no recuerda nada entre llamadas, con o sin etiquetas.',
      ],
    },
    guiado: {
      enunciado: 'Completa este prompt para el bibliotecario de un colegio.',
      codigo: `___ el bibliotecario de un colegio.
Clasifica la petición de un alumno.
Responde solo con ___:
{"tema": "...", "urgencia": "..."}
___:
<peticion>Necesito un libro de volcanes para mañana.</peticion>
{"tema": "volcanes", "urgencia": "alta"}
<peticion>
{texto}
___`,
      huecos: [
        { ok: ['Eres', 'eres', 'Tú eres', 'Tu eres'], pista: 'La palabra con la que se le da un rol al modelo.' },
        { ok: ['JSON', 'json', 'Json'], pista: 'El formato de clave y valor que un programa puede leer.' },
        { ok: ['Ejemplo', 'ejemplo', 'Por ejemplo'], pista: 'Lo que viene debajo enseña una entrada y su salida buena.' },
        { ok: ['</peticion>', '</petición>'], pista: 'La etiqueta que cierra: igual que la de apertura, pero con una barra.' },
      ],
    },
  },

  'ai-2': {
    corto: 'Calcular el coste',
    min: 6,
    ejemplos: ['coste(1_000_000, 500_000, 3, 15)', 'coste_mensual(100, 2000, 1000, 3, 15)'],
    video: [
      {
        titulo: 'La idea: pagar por cantidad',
        codigo: `# Una imprenta cobra por cada MILLÓN de hojas
precio_millon = 5000
hojas = 20_000

hojas / 1_000_000 * precio_millon    # 100.0`,
        subtitulos: [
          'Los modelos cobran por tokens, que son trocitos de texto, y el precio es por cada millón.',
          '1_000_000 es un millón. Los guiones bajos solo ayudan a leerlo.',
          'Primero mira cuántos millones son (divide) y luego multiplica por el precio.',
        ],
      },
      {
        titulo: 'Dos cantidades, dos precios',
        codigo: `def coste_pedido(negras, color, precio_negra, precio_color):
    parte_negra = negras / 1_000_000 * precio_negra
    parte_color = color / 1_000_000 * precio_color
    return parte_negra + parte_color`,
        subtitulos: [
          'La imprenta cobra distinto el blanco y negro y el color.',
          'Se calcula cada parte con su precio y al final se suman.',
          'En un modelo pasa igual: tokens de entrada (lo que mandas) y de salida (lo que responde).',
        ],
      },
      {
        titulo: 'Reutilizar una función',
        codigo: `def coste_semanal(pedidos_dia, negras, color,
                  precio_negra, precio_color):
    uno = coste_pedido(negras, color,
                       precio_negra, precio_color)
    return uno * pedidos_dia * 7`,
        subtitulos: [
          'No escribas la fórmula dos veces: llama a la función que ya la sabe.',
          'Coste de un periodo = coste de un pedido × pedidos al día × días.',
          'Una semana son 7 días. Para un mes se suelen contar 30.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `negras * precio_negra
# mal: sale un millón de veces más caro

negras / 1_000_000 * precio_negra
# bien: el precio es por millón`,
        subtitulos: [
          'El error más común: olvidar que el precio es por millón.',
          'Si te sale que una llamada cuesta miles, te falta dividir.',
          'Calcula siempre el coste del mes antes de automatizar algo.',
        ],
      },
    ],
    traza: {
      codigo: `def coste_pedido(hojas, precio):
    return hojas / 1_000_000 * precio

uno = coste_pedido(2_000_000, 40)
semana = uno * 3 * 7
print(uno)
print(semana)`,
      notas: {
        4: 'Python llama a la función con 2 millones de hojas a 40 el millón.',
        2: 'Divide para saber cuántos millones son (2) y multiplica por el precio.',
        5: 'Un pedido, 3 veces al día, 7 días.',
        6: 'El coste de un pedido. Lleva decimales porque hubo una división.',
        7: 'El coste de la semana.',
        fin: 'Fin. Un pedido cuesta 80.0 y la semana, 1680.0.',
      },
    },
    quiz: {
      pregunta: 'Con ese mismo código, ¿qué devuelve coste_pedido(500_000, 40)?',
      expr: 'coste_pedido(500_000, 40)',
      opciones: ['20000000', '20.0', '40.0'],
      correcta: 1,
      porque: [
        'Eso saldría sin dividir entre un millón.',
        'Eso es. Medio millón es 0.5 millones, y 0.5 × 40 = 20.0.',
        '40.0 sería con un millón entero. Aquí es la mitad.',
      ],
    },
    guiado: {
      enunciado: 'Una empresa paga sus SMS **por millón**. Completa el coste de un envío y el de un año entero (52 semanas).',
      codigo: `def coste_envio(mensajes, precio_millon):
    return mensajes / ___ * precio_millon

def coste_anual(envios_semana, mensajes, precio_millon):
    uno = ___(mensajes, precio_millon)
    return uno * envios_semana * ___`,
      huecos: [
        { ok: ['1_000_000', '1000000', '1e6', '10**6'], pista: 'Un millón, en números.' },
        { ok: ['coste_envio'], pista: 'El nombre de la función de arriba, para no repetir la cuenta.' },
        { ok: ['52'], pista: 'Las semanas que tiene un año.' },
      ],
      comprueba: 'coste_envio(1_000_000, 30) == 30 and coste_anual(2, 500_000, 30) == 1560',
    },
  },
};
