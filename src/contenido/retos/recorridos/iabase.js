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

  'ai-3': {
    corto: 'Sacar el JSON de un texto',
    min: 7,
    ejemplos: ['extraer_json(\'Claro: {"a": 1} ¡listo!\')', 'extraer_json("No tengo datos")'],
    video: [
      {
        titulo: 'La idea: abrir el paquete',
        codigo: `respuesta = "Claro, aquí tienes: [3, 5, 8] ¡Un saludo!"

# lo útil está en medio: [3, 5, 8]
# lo demás es envoltorio`,
        subtitulos: [
          'Un modelo a veces añade frases alrededor de los datos que pediste.',
          'JSON es una forma de escribir datos como texto: listas con [ ] y diccionarios con { }.',
          'El plan: buscar dónde empieza, dónde acaba, cortar y convertir.',
        ],
      },
      {
        titulo: 'find, rfind y el corte',
        codigo: `texto = "Notas: [7, 9] ¡bien!"
inicio = texto.find("[")     # 7: el primer [
fin = texto.rfind("]")       # 12 menos 1: el último ]
texto[inicio:fin + 1]        # "[7, 9]"
texto.find("(")              # -1: no está`,
        subtitulos: [
          'find dice en qué posición está la primera aparición, contando desde 0.',
          'rfind busca la última: la r es de right, la derecha.',
          'Al cortar, el final no entra: por eso se pone fin + 1.',
          'Si no encuentra nada, find y rfind devuelven -1.',
        ],
      },
      {
        titulo: 'Convertir sin romperse',
        codigo: `import json

try:
    notas = json.loads("[7, 9]")    # ya es una lista
except json.JSONDecodeError:
    notas = None                    # no era JSON válido`,
        subtitulos: [
          'json.loads convierte un texto JSON en datos de Python: una lista o un diccionario.',
          'Si el texto está mal escrito, lanza el error json.JSONDecodeError.',
          'try intenta; except recoge el error para que el programa no se caiga.',
          'None significa "no hay nada", y quien llame decide qué hacer.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `fin = texto.find("]")      # mal: el primer cierre
fin = texto.rfind("]")     # bien: el último

texto[inicio:fin]          # mal: pierde el cierre
texto[inicio:fin + 1]      # bien`,
        subtitulos: [
          'El error más común: cortar por el primer cierre. Con listas dentro de listas se parte.',
          'El segundo: olvidar el + 1 y quedarte sin el último símbolo.',
          'En los dos casos json.loads falla aunque los datos estaban bien.',
        ],
      },
    ],
    traza: {
      codigo: `import json

def sacar_lista(texto):
    inicio = texto.find("[")
    fin = texto.rfind("]")
    if inicio == -1 or fin == -1:
        return None
    try:
        return json.loads(texto[inicio:fin + 1])
    except json.JSONDecodeError:
        return None

notas = sacar_lista("Notas: [7, 9] ¡bien!")
roto = sacar_lista("Mira: [7, ] fin")
print(notas, roto)`,
      notas: {
        1: 'Trae el módulo json de Python.',
        13: 'Llama a la función con una respuesta que trae la lista envuelta en palabras.',
        4: 'Busca el primer [ y guarda su posición.',
        5: 'Busca el último ] desde el final.',
        6: 'Si falta alguno de los dos (-1), no hay nada que leer.',
        8: 'Empieza el intento.',
        9: 'Corta desde [ hasta ] incluido y lo convierte.',
        10: 'El corte no era JSON válido: Python salta al except.',
        11: 'Devuelve None en vez de caerse.',
        14: 'Segunda llamada: esta vez la lista está mal escrita.',
        15: 'Enseña los dos resultados.',
        7: 'Devuelve None porque no hay corchetes.',
        fin: 'Fin. La primera dio la lista [7, 9] y la segunda None.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve sacar_lista("sin datos")?',
      expr: 'sacar_lista("sin datos")',
      opciones: ['""', '[]', 'None'],
      correcta: 2,
      porque: [
        'No devuelve un texto vacío: sin corchetes llega a return None.',
        'Una lista vacía significaría que el texto traía []. Aquí no hay corchetes.',
        'Eso es. find da -1 y la función devuelve None.',
      ],
    },
    guiado: {
      enunciado: 'Completa **leer_precios(texto)**: saca la lista que viene dentro de una frase y devuelve None si no puede.',
      codigo: `import json

def leer_precios(texto):
    inicio = texto.___("[")
    fin = texto.___("]")
    if inicio == -1 or fin == -1:
        return ___
    try:
        return json.loads(texto[inicio:fin ___])
    except json.JSONDecodeError:
        return None`,
      huecos: [
        { ok: ['find'], pista: 'Busca la primera aparición y da -1 si no está.' },
        { ok: ['rfind'], pista: 'Como la anterior, pero buscando desde la derecha.' },
        { ok: ['None'], pista: 'El valor de Python que significa "nada".' },
        { ok: ['+ 1'], pista: 'Hay que sumar algo para que el último símbolo entre en el corte.' },
      ],
      comprueba: 'leer_precios("Son [2, [3]] euros") == [2, [3]] and leer_precios("nada") is None',
    },
  },

  'ai-4': {
    corto: 'Validar antes de actuar',
    min: 8,
    ejemplos: ['validar_ticket({"categoria": "pago", "prioridad": 3, "resumen": "Cobro doble"})', 'validar_ticket({})'],
    video: [
      {
        titulo: 'La idea: un portero',
        codigo: `reserva = {"zona": "azotea", "personas": 400, "nombre": "  "}

# se lee bien... pero no hay azotea,
# no caben 400 y el nombre está vacío`,
        subtitulos: [
          'Un modelo puede devolver datos con buena forma y contenido imposible.',
          'Antes de usarlos, tu código los revisa uno a uno, como un portero.',
          'En vez de parar en el primer fallo, se apuntan todos en una lista de errores.',
        ],
      },
      {
        titulo: '¿Está? y ¿vale?',
        codigo: `ZONAS = {"salon", "terraza", "barra"}
errores = []

if "zona" not in reserva:
    errores.append("falta zona")
elif reserva["zona"] not in ZONAS:
    errores.append("zona no valida")`,
        subtitulos: [
          'ZONAS es un conjunto: una bolsa con los únicos valores permitidos.',
          'Primero se mira si la clave existe; "not in" significa "no está".',
          'elif solo se mira si lo anterior fue falso: así no lees una clave que no existe.',
          'append añade un error a la lista. Una lista vacía significa que todo va bien.',
        ],
      },
      {
        titulo: 'Números y textos',
        codigo: `isinstance("4", int)     # False: es texto
isinstance(True, int)    # True: ¡cuidado!
isinstance(True, bool)   # True: así lo descartas
1 <= 40 <= 12            # False: fuera de rango

reserva.get("nombre")    # None si no existe
"   ".strip()            # "": solo eran espacios`,
        subtitulos: [
          'isinstance pregunta de qué tipo es un valor. int es un número entero.',
          'Python cuenta True y False como enteros, así que hay que apartarlos con bool.',
          '1 <= n <= 12 comprueba de una vez que n está entre los dos límites.',
          'get no falla si la clave falta, y strip quita los espacios de los lados.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `if reserva["zona"] not in ZONAS:   # mal: sin "zona"
    errores.append("...")          # lanza KeyError

if "zona" not in reserva:          # bien: primero
    errores.append("falta zona")   # ¿está?`,
        subtitulos: [
          'El error más común: leer una clave sin mirar antes si existe.',
          'Eso lanza KeyError y el programa se para justo cuando debía avisar.',
          'Otro clásico: hacer return en el primer fallo y esconder los demás.',
        ],
      },
    ],
    traza: {
      codigo: `def revisar(reserva):
    errores = []
    if "zona" not in reserva:
        errores.append("falta zona")
    n = reserva.get("personas")
    if not isinstance(n, int) or isinstance(n, bool):
        errores.append("personas no valido")
    return errores

fallos = revisar({"personas": True})
print(fallos)`,
      notas: {
        10: 'Revisa una reserva sin zona y con True donde iba un número.',
        2: 'Empieza con la lista de errores vacía.',
        3: '¿Falta la zona? Sí.',
        4: 'Apunta el error y sigue revisando.',
        5: 'get trae el valor de "personas".',
        6: 'True pasaría como entero, pero la segunda condición lo caza por ser bool.',
        7: 'Apunta el segundo error.',
        8: 'Devuelve la lista completa.',
        11: 'Enseña los errores encontrados.',
        fin: 'Fin. Salieron los dos errores de una vez.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve revisar({"zona": "barra", "personas": "4"})?',
      expr: 'revisar({"zona": "barra", "personas": "4"})',
      opciones: ['[]', '["personas no valido"]', '["falta zona"]'],
      correcta: 1,
      porque: [
        '"4" con comillas es un texto, no un entero.',
        'Eso es. La zona está, pero "4" no es un int.',
        'La zona sí viene en el diccionario.',
      ],
    },
    guiado: {
      enunciado: 'Completa **revisar_coche(c)** para un taller: devuelve la lista de errores.',
      codigo: `MARCAS = {"seat", "kia"}

def revisar_coche(c):
    errores = []
    if "marca" ___ c:
        errores.append("falta marca")
    ___ c["marca"] not in MARCAS:
        errores.append("marca no valida")
    km = c.___("km")
    if not isinstance(km, int) or isinstance(km, ___):
        errores.append("km no valido")
    color = c.get("color")
    if not isinstance(color, str) or not color.___():
        errores.append("falta color")
    return errores`,
      huecos: [
        { ok: ['not in'], pista: 'Dos palabras que significan "no está dentro".' },
        { ok: ['elif'], pista: 'El "si no, comprueba esto otro" de Python.' },
        { ok: ['get'], pista: 'El método que lee una clave sin fallar si no existe.' },
        { ok: ['bool'], pista: 'El tipo de True y False.' },
        { ok: ['strip'], pista: 'El método que quita los espacios de los lados.' },
      ],
      comprueba: 'revisar_coche({"marca": "kia", "km": 5, "color": "rojo"}) == [] and revisar_coche({}) == ["falta marca", "km no valido", "falta color"] and revisar_coche({"marca": "x", "km": True, "color": "  "}) == ["marca no valida", "km no valido", "falta color"]',
    },
  },

  'ai-5': {
    corto: 'Reintentar con espera',
    min: 8,
    ejemplos: ['con_reintentos(lambda: "ok")'],
    video: [
      {
        titulo: 'La idea: volver a llamar',
        codigo: `llamo... comunica     -> espero 1 segundo
llamo... comunica     -> espero 2 segundos
llamo... comunica     -> espero 4 segundos
llamo... contestan`,
        subtitulos: [
          'Las API fallan a ratos: hay demasiada gente (error 429) o el servidor tiene un problema (5xx).',
          'No te rindes al primer fallo, pero tampoco insistes sin parar.',
          'Cada vez esperas más. Eso se llama espera exponencial.',
        ],
      },
      {
        titulo: 'El bucle de intentos',
        codigo: `def llamar_a_casa(marcar):
    for n in range(3):          # n vale 0, 1 y 2
        try:
            return marcar()     # si va bien, se acabó
        except Exception:
            print("comunica")`,
        subtitulos: [
          'marcar es una función que recibes como dato; con () la ejecutas.',
          'try intenta la llamada. Si funciona, return sale del bucle en el acto.',
          'Si lanza un error, except lo recoge y el bucle da otra vuelta.',
        ],
      },
      {
        titulo: 'Esperar más y rendirse',
        codigo: `# dentro del except, con espera base de 5 y triplicando
if n == veces - 1:        # era el último intento
    raise                 # relanza el mismo error
dormir(5 * 3 ** n)        # 5, 15, 45...

# 3 ** 0 es 1, 3 ** 1 es 3, 3 ** 2 es 9`,
        subtitulos: [
          '** es "elevado a". Con 3 la espera se triplica; con 2 se duplica.',
          'raise sin nada dentro de except vuelve a lanzar el error que estás tratando.',
          'dormir es un parámetro: normalmente es time.sleep, que espera de verdad.',
          'En las pruebas se pasa otra función que solo apunta los segundos, y así no se espera.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `except Exception:
    dormir(espera)      # mal: espera tras el último

except Exception:
    if n == veces - 1:  # bien: primero mira
        raise           # si ya no quedan intentos
    dormir(espera)`,
        subtitulos: [
          'El error más común: dormir también después del último intento, para nada.',
          'El segundo: devolver None al rendirte. Escondes el error y nadie se entera.',
          'Un reintento siempre lleva un máximo.',
        ],
      },
    ],
    traza: {
      codigo: `llamadas = ["comunica", "comunica", "hola"]
esperas = []
for n in range(3):
    try:
        if llamadas[n] == "comunica":
            raise ConnectionError
        print(llamadas[n])
        break
    except ConnectionError:
        esperas.append(5 * 3 ** n)
print(esperas)`,
      notas: {
        1: 'Lo que pasará en cada llamada: dos veces ocupado y a la tercera contestan.',
        2: 'Aquí apuntamos las esperas, sin esperar de verdad.',
        3: 'Empieza una vuelta. n cuenta desde 0.',
        4: 'Intenta la llamada.',
        5: '¿Esta vez comunica?',
        6: 'Simula el fallo lanzando un error.',
        9: 'El error cae aquí.',
        10: 'La espera es 5 × 3 elevado a n: primero 5, luego 15.',
        7: 'Esta vez contestan.',
        8: 'break sale del bucle: no hacen falta más intentos.',
        11: 'Enseña las esperas apuntadas.',
        fin: 'Fin. Dos fallos, dos esperas: 5 y 15.',
      },
    },
    quiz: {
      pregunta: '¿Qué hay al final en esperas?',
      expr: 'esperas',
      opciones: ['[5, 15]', '[5, 10]', '[5, 15, 45]'],
      correcta: 0,
      porque: [
        'Eso es. Hubo dos fallos: 5 × 3 ** 0 y 5 × 3 ** 1.',
        '5 y 10 saldría sumando de 5 en 5. Aquí cada espera se multiplica por 3.',
        'La tercera llamada fue bien, así que no hubo tercera espera.',
      ],
    },
    guiado: {
      enunciado: 'Completa **insistir**: prueba la tarea varias veces, triplica la espera y relanza el error al rendirte.',
      codigo: `def insistir(tarea, veces, dormir):
    for n in ___(veces):
        try:
            return tarea()
        ___ Exception:
            if n == veces - ___:
                ___
            dormir(10 * 3 ** n)`,
      huecos: [
        { ok: ['range'], pista: 'La función que genera 0, 1, 2... hasta antes de un número.' },
        { ok: ['except'], pista: 'La palabra que recoge el error de un try.' },
        { ok: ['1'], pista: 'n empieza en 0: el último intento es veces menos...' },
        { ok: ['raise'], pista: 'La palabra que vuelve a lanzar el error.' },
      ],
      comprueba: '(lambda datos, apuntes: insistir(lambda: int(next(datos)), 3, apuntes.append) == 5 and apuntes == [10])(iter(["x", "5"]), [])',
    },
  },

  'ai-6': {
    corto: 'El bucle del harness',
    min: 10,
    ejemplos: [
      'ejecutar_agente(lambda h: {"tipo": "final", "texto": "Hola"}, {}, "saluda")',
      'ejecutar_agente(lambda h: {"tipo": "herramienta", "nombre": "volar", "entrada": {}}, {}, "vuela", max_pasos=2)',
    ],
    video: [
      {
        titulo: 'La idea: jefe y ayudante',
        codigo: `cocinero (el modelo):  "usa la batidora con patatas"
tu programa:           enciende la batidora
tu programa:           "hecho: salió puré"
cocinero:              "he terminado: puré"`,
        subtitulos: [
          'El modelo solo decide con palabras: no puede tocar nada.',
          'Tu programa hace lo que pide y le cuenta cómo fue.',
          'Ese programa es el harness o arnés.',
        ],
      },
      {
        titulo: 'El bucle y el diario',
        codigo: `diario = [{"quien": "cliente", "texto": pedido}]

for _ in range(8):              # como mucho 8 vueltas
    orden = cocinero(diario)    # decide qué hacer
    diario.append({"quien": "cocinero", **orden})
    if orden["accion"] == "terminar":
        return orden["plato"]`,
        subtitulos: [
          'El diario es el historial: todo lo que el modelo ve en cada vuelta.',
          '**orden copia todas las claves de la orden dentro del nuevo diccionario.',
          'Si la decisión es terminar, return sale de la función con la respuesta.',
          'El for pone el tope: sin él, un agente puede no parar nunca.',
        ],
      },
      {
        titulo: 'Usar la herramienta sin caerse',
        codigo: `nombre = orden["aparato"]
if nombre not in cocina:
    salida = "Error: no tengo " + nombre
else:
    try:
        salida = cocina[nombre](**orden["datos"])
    except Exception as e:
        salida = f"Error: {e}"
diario.append({"quien": "aparato", "salida": salida})`,
        subtitulos: [
          'cocina es un diccionario: nombre del aparato y función que lo maneja.',
          '**orden["datos"] pasa cada clave como un argumento con su nombre.',
          'Si algo falla, el error vuelve como texto y el modelo puede corregirse.',
          'En el reto, el enunciado dice qué claves lleva cada mensaje: cópialas tal cual.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `salida = cocina[nombre](**datos)
# mal: si la función falla, muere todo el agente

orden = cocinero(diario)
# mal si luego no la apuntas: el modelo
# olvida lo que ya pidió y lo repite`,
        subtitulos: [
          'El error más común: llamar a la herramienta sin try.',
          'El segundo: no guardar en el historial la decisión o el resultado.',
          'Y fuera del bucle, un mensaje claro para cuando se acaban las vueltas.',
        ],
      },
    ],
    traza: {
      codigo: `def doble(x):
    return x * 2

cocina = {"doble": doble}
ordenes = [{"nombre": "doble", "datos": {"x": 4}}, {"nombre": "volar", "datos": {}}]
for orden in ordenes:
    nombre = orden["nombre"]
    if nombre in cocina:
        print(cocina[nombre](**orden["datos"]))
    else:
        print("Error: no existe", nombre)`,
      notas: {
        4: 'El registro: el texto "doble" apunta a la función doble.',
        5: 'Dos órdenes como las que mandaría un modelo: una buena y una inventada.',
        6: 'Toma la siguiente orden.',
        7: 'Saca el nombre de la herramienta pedida.',
        8: '¿Está en el registro?',
        9: 'Sí: la busca y le pasa los datos como argumentos (x=4).',
        2: 'La función hace la cuenta y devuelve el resultado.',
        11: 'No existe: lo dice en un texto, sin romperse.',
        fin: 'Fin. El programa atendió las dos órdenes sin caerse.',
      },
    },
    quiz: {
      pregunta: '¿Qué hace cocina["doble"](**{"x": 5})?',
      expr: 'cocina["doble"](**{"x": 5})',
      opciones: ['"xx"', '{"x": 10}', '10'],
      correcta: 2,
      porque: [
        'A la función no le llega el texto "x", sino el valor 5 con el nombre x.',
        'Devuelve el resultado de la función, no un diccionario.',
        'Eso es. ** convierte {"x": 5} en el argumento x=5, y 5 × 2 = 10.',
      ],
    },
    guiado: {
      enunciado: 'Completa **atender**, el harness de un robot de casa.',
      codigo: `def atender(cerebro, mandos, orden_inicial, vueltas=4):
    registro = [{"quien": "casa", "texto": orden_inicial}]
    for _ in range(___):
        paso = cerebro(registro)
        registro.append({"quien": "robot", ___paso})
        if paso["accion"] == "fin":
            return paso["frase"]
        try:
            salida = mandos[paso["mando"]](___paso["datos"])
        ___ Exception as e:
            salida = f"Error: {e}"
        registro.append({"quien": "mando", "salida": salida})
    return "Me rindo"`,
      huecos: [
        { ok: ['vueltas'], pista: 'El parámetro que dice cuántas veces como mucho.' },
        { ok: ['**'], pista: 'El símbolo que copia las claves de un diccionario dentro de otro.' },
        { ok: ['**'], pista: 'El mismo símbolo: aquí convierte las claves en argumentos.' },
        { ok: ['except'], pista: 'La palabra que recoge el error de un try.' },
      ],
      comprueba: 'atender(lambda r: {"accion": "fin", "frase": "listo"}, {}, "hola") == "listo" and atender(lambda r: {"accion": "usar", "mando": "luz", "datos": {}}, {}, "x", 2) == "Me rindo"',
    },
  },
};
