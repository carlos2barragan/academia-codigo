// El recorrido "Mira → Entiende → Practica guiado" de la ruta senior "Liderazgo técnico" (lider-1 a lider-5).
// Cada ejemplo es PARECIDO al reto, nunca su solución. El formato está en FORMATO.md.

module.exports = {
  'lider-1': {
    corto: 'Code review que ayuda',
    min: 9,
    video: [
      {
        titulo: 'La idea: revisar entre compañeros',
        codigo: `# Mal:   "¿Quién escribió esto? Está fatal."
# Bien:  "Esta función falla si la lista está vacía.
#         ¿Añadimos una comprobación al principio?"`,
        subtitulos: [
          'En un equipo, antes de unir código, otra persona lo lee: eso es el code review.',
          'Se habla del código, nunca de la persona.',
          'Un buen comentario evita un fallo y además enseña algo.',
        ],
      },
      {
        titulo: 'Qué buscar',
        codigo: `def coste_envio(pedido):
    if pedido.zona == 3:                      # ¿qué es 3?
        return 12.5                           # ¿y 12.5?
    fila = db.execute(
        "SELECT coste FROM envios WHERE zona = " + pedido.zona
    ).fetchone()                              # texto pegado al SQL
    return fila[0]                            # ¿y si no hay fila?`,
        subtitulos: [
          'Primero la seguridad: un dato pegado con + dentro del SQL permite inyección.',
          'Luego los casos vacíos: fetchone() da None si no hay fila, y None[0] da TypeError.',
          'Números mágicos: un 3 o un 12.5 sin nombre nadie los entiende; usa constantes.',
          'Y las pruebas: si el cambio no trae ninguna, se piden con casos concretos.',
        ],
      },
      {
        titulo: 'Cómo se escribe un comentario',
        codigo: `Bloqueante: el archivo se abre y no se cierra (línea 8).
Importa porque tras muchas peticiones el servidor se queda sin recursos.
Propongo usar "with open(...)", que lo cierra solo.`,
        subtitulos: [
          'Cuatro piezas: etiqueta, qué pasa (y dónde), por qué importa y una propuesta.',
          'Bloqueante: hay que arreglarlo antes de unir el código.',
          'Sugerencia o nit: mejoraría, pero no frena la entrega.',
          'En el trabajo, la propuesta concreta ahorra una ronda entera de preguntas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `- Esto está mal.
- Cambia el nombre.
- No me gusta.
# 3 comentarios, ninguno dice por qué ni qué hacer`,
        subtitulos: [
          'El error más común: opinar sin explicar ni proponer.',
          'Otro: marcar todo como grave. Si todo es bloqueante, nada destaca.',
          'Termina con un resumen: reconoce algo bueno y di tu decisión.',
          'La decisión es clara: "Apruebo" o "Pido cambios".',
        ],
      },
    ],
    traza: {
      codigo: `## 1. Bloqueante: la contraseña acaba en el log
En la línea 4 se imprime la contraseña completa.
Importa porque cualquiera que lea los logs puede verla.
Propongo registrar solo el nombre de usuario.

## 2. Sugerencia (nit): nombre poco claro
Podrías llamar "intentos" a la variable "x". No bloquea.

## Resumen
Gracias, el flujo se entiende muy bien.
Pido cambios por el punto 1.`,
      titulo: 'Una revisión, pieza a pieza',
      ayuda: 'Avanza y mira qué aporta cada línea.',
      pasos: [
        { l: 1, m: [['gravedad', 'bloqueante'], ['tema', 'seguridad']], nota: 'El título ya dice lo grave que es y de qué va.' },
        { l: 2, m: [['dónde', 'línea 4']], nota: 'Señala el lugar exacto: el autor no tiene que adivinar.' },
        { l: 3, m: [['por qué', 'se filtra la contraseña']], nota: 'El riesgo explicado. Así se aprende para la próxima vez.' },
        { l: 4, m: [['propuesta', 'registrar solo el usuario']], nota: 'Una salida concreta, no solo la crítica.' },
        { l: 7, m: [['gravedad', 'nit'], ['frena', 'no']], nota: 'Lo menor se marca como opcional.' },
        { l: 10, m: [['tono', 'amable']], nota: 'Reconoce lo que está bien hecho.' },
        { l: 11, m: [['decisión', 'pido cambios']], nota: 'Queda claro qué falta para poder unir el código.' },
        { l: null, m: [['resultado', 'el autor sabe qué hacer']], nota: 'Los bloqueantes primero, las sugerencias después y la decisión al final.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál de estos comentarios ayuda más?',
      opciones: [
        'Esta función es un desastre.',
        'Sugerencia: "d" no se entiende; podrías llamarla dias_de_retraso.',
        'Cambia esto.',
      ],
      correcta: 1,
      porque: [
        'Juzga sin decir qué falla ni cómo mejorarlo, y suena a ataque.',
        'Eso es. Tiene etiqueta, dice el problema y propone un nombre.',
        'No dice qué cambiar, ni por qué.',
      ],
    },
    guiado: {
      enunciado: 'Completa la revisión de un cambio que borra pedidos.',
      codigo: `## 1. ___: cualquiera puede borrar un pedido ajeno
No se comprueba de quién es el pedido.
Importa ___ otra persona podría borrarlo.
___ comprobar el dueño antes de borrar.

## 2. Sugerencia (___): número sin nombre
¿Qué es 86400? ___ llamarlo SEGUNDOS_POR_DIA.

## Resumen
___ por el cambio, se lee muy bien.
Pido ___ por el punto 1; el 2 no bloquea.`,
      huecos: [
        { ok: ['Bloqueante', 'bloqueante'], pista: 'La etiqueta de lo que hay que arreglar antes de unir el código.' },
        { ok: ['porque', 'ya que'], pista: 'La palabra que introduce la razón.' },
        { ok: ['Propongo', 'propongo', 'Sugiero', 'sugiero'], pista: 'Empieza la propuesta en primera persona.' },
        { ok: ['nit', 'Nit'], pista: 'La palabra de tres letras para un detalle menor.' },
        { ok: ['Podrías', 'podrías', 'Podrias', 'podrias'], pista: 'Una forma amable de proponer: "¿...?" del verbo poder.' },
        { ok: ['Gracias', 'gracias'], pista: 'Con lo que se empieza para agradecer.' },
        { ok: ['cambios', 'Cambios'], pista: 'La decisión: pido...' },
      ],
    },
  },

  'lider-2': {
    corto: 'Estimar con honestidad',
    min: 9,
    video: [
      {
        titulo: 'La idea: como el parte del tiempo',
        codigo: `# Mal:   "Está en 2 semanas."
# Bien:  "Mejor caso 1 semana, probable 2, peor caso 4."`,
        subtitulos: [
          'Estimar es predecir, y nadie predice con exactitud.',
          'Un número solo suena a promesa. Un rango dice cuánto dudas.',
          'Se dan tres: mejor caso, caso probable y peor caso.',
        ],
      },
      {
        titulo: 'Supuestos y riesgos',
        codigo: `## Supuestos (lo que doy por cierto)
- Somos 2 personas a media jornada.
- Usamos un chat de soporte ya hecho, no uno propio.

## Riesgos y desconocidos
- No sabemos si se integra con nuestras cuentas.`,
        subtitulos: [
          'Un supuesto es algo que das por hecho. Si cambia, cambia la fecha.',
          'Los riesgos son lo que puede salir mal; los desconocidos, lo que aún no sabes.',
          'Escribirlos permite que alguien te corrija antes de empezar.',
        ],
      },
      {
        titulo: 'Reducir la duda y recortar',
        codigo: `## Hitos
1. Spike de 2 días: probar la integración.
2. Chat para un 10 % de clientes.
3. Chat para todos, con historial.

## Fuera de la primera versión
- Respuestas automáticas y varios idiomas.`,
        subtitulos: [
          'Los hitos son entregas pequeñas que se pueden enseñar.',
          'Un spike es una prueba corta, con límite de tiempo, para salir de dudas.',
          'Decir qué queda fuera acorta el plazo sin hacer las cosas mal.',
          'En el trabajo se negocia el alcance antes que la fecha.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# "¿Cuánto tarda?"  ->  "Mmm... una semanita."
# Un mes después: "¿No eran 7 días?"`,
        subtitulos: [
          'El error más común: soltar un número optimista para quedar bien.',
          'Responde con un rango y di cuándo podrás afinarlo.',
          'Añade qué cambiaría la estimación y reestima al aprender algo nuevo.',
        ],
      },
    ],
    traza: {
      codigo: `# Estimación: exportar informes a PDF
Mejor caso: 4 días. Probable: 8 días. Peor caso: 15 días.
Supuesto: los datos ya están calculados.
Riesgo: nadie ha generado PDF con tablas largas.
Spike: 1 día para probar la biblioteca con el informe mayor.
Hitos: informe simple; luego gráficos; luego envío por correo.
Fuera de la primera versión: diseños a medida.
Si piden firma digital, hay que sumar 5 días.`,
      titulo: 'Una estimación, línea a línea',
      ayuda: 'Avanza y mira qué información aporta cada línea.',
      pasos: [
        { l: 2, m: [['rango', '4 a 15 días'], ['probable', '8 días']], nota: 'Tres escenarios. La distancia entre ellos muestra la incertidumbre.' },
        { l: 3, m: [['supuesto', 'datos listos']], nota: 'Si fuera falso, la estimación no vale.' },
        { l: 4, m: [['riesgo', 'tablas largas']], nota: 'Lo que más puede empujar hacia el peor caso.' },
        { l: 5, m: [['spike', '1 día']], nota: 'La prueba corta ataca justo el riesgo anterior.' },
        { l: 6, m: [['hitos', '3']], nota: 'Entregas por partes: la primera ya sirve.' },
        { l: 7, m: [['fuera', 'diseños a medida']], nota: 'El alcance queda por escrito, y se evitan sorpresas.' },
        { l: 8, m: [['cambiaría con', 'firma digital']], nota: 'Avisa de antemano qué movería la fecha.' },
        { l: null, m: [['resultado', 'una fecha creíble']], nota: 'Quien decide ya sabe el plazo, la duda y las opciones.' },
      ],
    },
    quiz: {
      pregunta: 'Producto te pide "una fecha ya" para algo que nunca has hecho. ¿Qué respondes?',
      opciones: [
        '"No se puede saber, no me preguntes."',
        '"Entre 2 y 6 semanas; tras 3 días de pruebas lo afino."',
        '"2 semanas, seguro."',
      ],
      correcta: 1,
      porque: [
        'Producto necesita algo para planificar. Negarte no ayuda.',
        'Eso es. Das un rango honesto y dices cómo y cuándo reducir la duda.',
        'Prometer seguridad sobre algo desconocido acaba en retraso y desconfianza.',
      ],
    },
    guiado: {
      enunciado: 'Completa la estimación de un buscador para una tienda.',
      codigo: `# Estimación: buscador de la tienda
___ caso: 2 semanas. Caso ___: 3 semanas. ___ caso: 6 semanas.

## ___ (lo que doy por hecho)
- El catálogo tiene menos de 5000 productos.
## ___ y desconocidos
- No sabemos cómo tratar las faltas de ortografía.
## Plan
- Un ___ de 2 días para probar dos herramientas de búsqueda.
## ___ de la primera versión
- Búsqueda por voz.`,
      huecos: [
        { ok: ['Mejor', 'mejor'], pista: 'El escenario en el que todo sale bien.' },
        { ok: ['probable', 'Probable'], pista: 'El escenario que de verdad esperas.' },
        { ok: ['Peor', 'peor'], pista: 'El escenario en el que todo se complica.' },
        { ok: ['Supuestos', 'supuestos'], pista: 'Cosas que das por ciertas sin haberlas comprobado.' },
        { ok: ['Riesgos', 'riesgos'], pista: 'Lo que puede salir mal.' },
        { ok: ['spike', 'Spike'], pista: 'Palabra inglesa para una prueba corta que despeja dudas.' },
        { ok: ['Fuera', 'fuera'], pista: 'Lo que no entra: "... de la primera versión".' },
      ],
    },
  },

  'lider-3': {
    corto: 'Convencer a dirección',
    min: 9,
    video: [
      {
        titulo: 'La idea: la conclusión primero',
        codigo: `# Recomendación
Recomiendo cambiar el sistema de reservas este trimestre.
Necesito tu aprobación antes del 20 de marzo.`,
        subtitulos: [
          'Quien dirige lee muchos mensajes y quizá solo lea las dos primeras líneas.',
          'Empieza por lo que recomiendas y lo que necesitas.',
          'Después vienen las razones, para quien quiera seguir leyendo.',
        ],
      },
      {
        titulo: 'Hablar de negocio',
        codigo: `# Jerga:    "Tiene mucho acoplamiento y hay que refactorizar."
# Negocio:  "Cada cambio de precios tarda 3 semanas
#            y provoca unas 50 reclamaciones al mes."`,
        subtitulos: [
          'A dirección le importan clientes, ingresos, tiempo y riesgo.',
          'Traduce el problema técnico a lo que provoca, con números.',
          'Di también qué pasa si no hacemos nada: no actuar tiene un coste.',
        ],
      },
      {
        titulo: 'Opciones, riesgo y decisión',
        codigo: `## Opciones
1. Cambiarlo entero (8 semanas). Contra: frena otras mejoras.
2. Parchear (2 semanas). Contra: el problema vuelve.

## Riesgo
Perder reservas al cambiar. Plan: los dos a la vez 2 semanas.`,
        subtitulos: [
          'Ofrece opciones reales, cada una con lo bueno y lo malo.',
          'Así decide con información, no entre "sí" y "no".',
          'Nombra el riesgo principal y cómo lo vas a controlar.',
          'Cierra con la decisión que pides y para qué fecha.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `"Queremos migrar a microservicios porque el monolito
 tiene deuda técnica."
# ¿Y qué gano yo? ¿Qué decido? ¿Para cuándo?`,
        subtitulos: [
          'El error más común: explicar la tecnología en vez del impacto.',
          'Evita palabras como refactor, monolito, microservicio o deuda técnica.',
          'Sin una petición clara y una fecha, el mensaje se queda sin respuesta.',
        ],
      },
    ],
    traza: {
      codigo: `# Recomendación
Propongo renovar el programa del almacén en 8 semanas.
Hoy: 6 horas al mes sin poder enviar pedidos.
Si no lo hacemos, en Navidad habrá retrasos a clientes.
Opción A: renovarlo. Contra: 8 semanas sin otras mejoras.
Opción B: parches. Contra: los cortes seguirán.
Riesgo: errores de stock. Plan: ambos en paralelo 2 semanas.
Necesito tu decisión antes del 3 de abril.`,
      titulo: 'Una propuesta, como la lee una directora',
      ayuda: 'Avanza y mira qué pregunta responde cada línea.',
      pasos: [
        { l: 2, m: [['qué propones', 'renovar, 8 semanas']], nota: '¿Qué quieres? La respuesta llega en la primera frase.' },
        { l: 3, m: [['problema', '6 horas al mes sin enviar']], nota: '¿Por qué importa? En horas y pedidos, no en código.' },
        { l: 4, m: [['coste de esperar', 'retrasos en Navidad']], nota: '¿Y si no hago nada?' },
        { l: 6, m: [['opciones', '2, con sus contras']], nota: '¿Hay otra manera? Sí, y se dice lo que se pierde con cada una.' },
        { l: 7, m: [['riesgo', 'errores de stock'], ['control', 'en paralelo']], nota: '¿Qué puede salir mal y cómo lo evitas?' },
        { l: 8, m: [['pides', 'decisión'], ['plazo', '3 de abril']], nota: '¿Qué tengo que hacer yo, y cuándo?' },
        { l: null, m: [['resultado', 'puede decidir']], nota: 'Todo cabe en una pantalla y no hizo falta jerga.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué frase entiende mejor una directora de producto?',
      opciones: [
        'Hay que refactorizar el módulo de cobros.',
        'Los fallos de cobro nos hacen perder unas 40 ventas al mes.',
        'El código tiene demasiado acoplamiento.',
      ],
      correcta: 1,
      porque: [
        'Es jerga: no dice qué gana el negocio.',
        'Eso es. Habla de ventas, con un número, y se entiende solo.',
        'Puede ser cierto, pero no dice qué consecuencia tiene.',
      ],
    },
    guiado: {
      enunciado: 'Completa la propuesta para cambiar la app de turnos.',
      codigo: `___ cambiar la app de turnos antes del verano.
Hoy provoca 5 errores de horario al mes.

## Qué pasa si ___ lo hacemos
En verano, con más personal, los errores se duplicarán.
## ___
1. App nueva (6 semanas). ___: cuesta una cuota mensual.
2. Arreglar la actual (3 semanas). Contra: quedan fallos.
## ___
Que alguien pierda un turno. Plan: avisos en ___ durante 1 mes.
## Qué necesito de ti
Una ___ antes del viernes.`,
      huecos: [
        { ok: ['Recomiendo', 'recomiendo', 'Propongo', 'propongo'], pista: 'La primera palabra anuncia tu recomendación.' },
        { ok: ['no'], pista: 'Es el coste de quedarse quieto.' },
        { ok: ['Opciones', 'opciones', 'Alternativas', 'alternativas'], pista: 'Los caminos posibles entre los que elegir.' },
        { ok: ['Contra', 'contra', 'Contras', 'contras'], pista: 'La palabra para la desventaja de una opción.' },
        { ok: ['Riesgo', 'riesgo', 'Riesgos', 'riesgos'], pista: 'Lo que podría salir mal.' },
        { ok: ['paralelo'], pista: 'La app vieja y la nueva funcionando a la vez: en...' },
        { ok: ['decisión', 'decision', 'respuesta'], pista: 'Lo que le pides: que decida.' },
      ],
    },
  },

  'lider-4': {
    corto: 'Feedback y mentoría',
    min: 9,
    video: [
      {
        titulo: 'La idea: primero entender',
        codigo: `# Suposición:  "Lucía no pone interés."
# Pregunta:    "Lucía, ¿cómo vas? ¿Qué se te hace cuesta arriba?"`,
        subtitulos: [
          'Antes de juzgar, habla a solas con la persona y escucha.',
          'La causa puede ser falta de claridad, de práctica o miedo a preguntar.',
          'Revisa también tu parte: ¿le explicaste qué esperabas?',
          'Si está sin ánimo, el primer objetivo es que recupere la confianza.',
        ],
      },
      {
        titulo: 'Situación, comportamiento, impacto',
        codigo: `Situación:       "En la entrega del martes,
Comportamiento:  subiste el cambio sin probar el formulario,
Impacto:         y 40 clientes no pudieron registrarse."`,
        subtitulos: [
          'Es el modelo SBI, y va en ese orden.',
          'Situación: cuándo y dónde. Comportamiento: lo que se vio hacer.',
          'Impacto: lo que causó. No hay etiquetas sobre cómo es la persona.',
          'En privado, pronto, y reconociendo también lo que hace bien.',
        ],
      },
      {
        titulo: 'Un plan que se pueda seguir',
        codigo: `## Objetivos
30 días:  prueba cada formulario antes de subirlo.
60 días:  escribe pruebas automáticas de lo suyo.
90 días:  lleva una mejora pequeña de principio a fin.

## Apoyo y seguimiento
Programar en pareja los jueves. Charla 1 a 1 cada semana.`,
        subtitulos: [
          'Pocos objetivos, concretos, a 30, 60 y 90 días.',
          'Cada objetivo viene con apoyo: pair programming, revisiones guiadas.',
          'El seguimiento tiene día fijo: así no se olvida.',
          'Decide de antemano qué harás si no mejora, y que la persona lo sepa.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# En la reunión de equipo:
"Es que nunca te fijas en nada."`,
        subtitulos: [
          'El error más común: criticar en público y hablar de la persona.',
          '"Nunca" y "siempre" no son hechos: provocan defensa, no cambio.',
          'Si no mejora, revisa el apoyo, ajusta el plan y avisa a tu responsable sin sorpresas.',
        ],
      },
    ],
    traza: {
      codigo: `Conversación 1 a 1: "¿Cómo te sientes? ¿Qué te cuesta?"
Situación: en la revisión del lunes.
Comportamiento: el cambio no incluía la guía de uso.
Impacto: soporte no supo explicar la función.
Reconocimiento: sus mensajes a soporte son muy claros.
Objetivo a 30 días: cada cambio visible lleva su guía.
Apoyo: revisar juntos las dos primeras guías.
Seguimiento: 15 minutos cada viernes.`,
      titulo: 'Una conversación de mentoría',
      ayuda: 'Avanza y mira qué función cumple cada línea.',
      pasos: [
        { l: 1, m: [['primero', 'escuchar']], nota: 'Se abre con preguntas. Quizá nadie le dijo que la guía era obligatoria.' },
        { l: 2, m: [['S', 'el lunes']], nota: 'Un momento concreto, no "últimamente".' },
        { l: 3, m: [['S', 'el lunes'], ['B', 'faltaba la guía']], nota: 'Un hecho que cualquiera podría haber visto.' },
        { l: 4, m: [['S', 'el lunes'], ['B', 'faltaba la guía'], ['I', 'soporte sin respuesta']], nota: 'La consecuencia: por qué importa.' },
        { l: 5, m: [['fortaleza', 'escribe claro']], nota: 'Reconocer lo bueno es sincero y da por dónde crecer.' },
        { l: 6, m: [['objetivo', 'guía en cada cambio']], nota: 'Se puede comprobar con un sí o un no.' },
        { l: 7, m: [['apoyo', 'hacerlo juntos']], nota: 'No se le deja solo con la exigencia.' },
        { l: 8, m: [['seguimiento', 'viernes']], nota: 'Una cita corta y fija para ver avances.' },
        { l: null, m: [['resultado', 'sabe qué hacer y con qué ayuda']], nota: 'Si pasa el plazo sin avances, se revisa el plan y se habla claro.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es un feedback con situación, comportamiento e impacto?',
      opciones: [
        'Eres muy descuidado con tu trabajo.',
        'Ayer, al desplegar, faltó la copia previa y perdimos una hora.',
        'Tienes que mejorar más.',
      ],
      correcta: 1,
      porque: [
        'Es una etiqueta sobre la persona, sin hechos.',
        'Eso es. Dice cuándo, qué se hizo y qué causó.',
        'No dice qué mejorar, ni por qué.',
      ],
    },
    guiado: {
      enunciado: 'Completa el plan de apoyo para Diego, que entrega tarde y no avisa.',
      codigo: `Antes de opinar, le ___ qué le está pasando.
___: en la planificación del lunes,
___: no avisaste de que la tarea iba retrasada,
___: y ventas prometió una fecha que no se cumplió.
Se lo digo en ___ y reconozco lo que hace bien.
Objetivos a 30, 60 y ___ días.
Apoyo: programar en ___ una hora a la semana.
___ cada viernes para revisar avances.
Si no ___, ajustamos el plan y aviso a mi responsable.`,
      huecos: [
        { ok: ['pregunto'], pista: 'Primero se pregunta: el verbo en primera persona.' },
        { ok: ['Situación', 'Situacion', 'situación', 'situacion'], pista: 'La S de SBI: cuándo y dónde.' },
        { ok: ['Comportamiento', 'comportamiento'], pista: 'La B de SBI: lo que se vio hacer.' },
        { ok: ['Impacto', 'impacto'], pista: 'La I de SBI: lo que causó.' },
        { ok: ['privado'], pista: 'No delante de los demás: en...' },
        { ok: ['90'], pista: 'El tercer plazo después de 30 y 60.' },
        { ok: ['pareja', 'par'], pista: 'Dos personas en un mismo teclado: en...' },
        { ok: ['Seguimiento', 'seguimiento', 'Reunión', 'reunión'], pista: 'La palabra para revisar cómo avanza el plan.' },
        { ok: ['mejora'], pista: 'Si no cambia a mejor: si no...' },
      ],
    },
  },

  'lider-5': {
    corto: 'Estrategia técnica',
    min: 10,
    video: [
      {
        titulo: 'La idea: elegir',
        codigo: `# Lista de deseos:  "Más rápido, sin fallos y con todo nuevo."
# Estrategia:       "Falla el pago en el móvil. Primero eso.
#                    El rediseño espera."`,
        subtitulos: [
          'Una estrategia es decidir en qué gastar un tiempo que no alcanza para todo.',
          'Tiene un diagnóstico, unas metas, prioridades y cosas que no harás.',
          'Cabe en una página, para que la gente la lea y la recuerde.',
        ],
      },
      {
        titulo: 'Medir antes de recetar',
        codigo: `# Las 4 métricas DORA
frecuencia de despliegue    cada cuánto sale a producción
lead time de un cambio      desde el código hasta producción
tasa de fallos en cambios   % de despliegues que rompen algo
tiempo de recuperación      cuánto tardas en arreglarlo`,
        subtitulos: [
          'Un médico no receta sin examinar. El diagnóstico se apoya en datos.',
          'DORA es una forma muy usada de medir cómo entrega software un equipo.',
          'Los datos salen del historial de despliegues, de los incidentes y de entrevistas.',
          'Cada meta lleva el número de hoy, el de destino y un plazo.',
        ],
      },
      {
        titulo: 'Prioridades y renuncias',
        codigo: `## Primero  (mes 1 y 2): pruebas del pago, con un equipo piloto
## Después  (mes 3 a 6): despliegues pequeños para todos
## Qué NO haré: reescribir la app desde cero
## Trade-off: menos funciones nuevas ahora, a cambio de ir
##            más rápido después`,
        subtitulos: [
          'Ordena y justifica: primero lo que más duele y más desbloquea.',
          'Un piloto con un equipo reduce el riesgo antes de extender el cambio.',
          'Decir qué no harás protege las prioridades.',
          'Un trade-off es lo que sacrificas a cambio de lo que ganas: dilo claro.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# "Vamos a mejorar la calidad, modernizar todo
#  y ser más ágiles."
# ¿Desde dónde? ¿Hasta cuánto? ¿Qué va primero?`,
        subtitulos: [
          'El error más común: buenas intenciones sin datos, números ni orden.',
          'Incluye riesgos y cómo los reducirás.',
          'Explica cómo contarás el avance: un panel semanal y un resumen mensual.',
          'Y alinea a producto, dirección y otros equipos: sin acuerdo, no hay tiempo reservado.',
        ],
      },
    ],
    traza: {
      codigo: `# Estrategia: la app móvil, 6 meses
Diagnóstico: mediremos 2 semanas y entrevistaremos al equipo.
Meta: publicar cada semana, no cada 6 semanas.
Meta: tasa de fallos en cambios del 30 % al 10 %.
Primero: pruebas automáticas, porque hoy se prueba a mano.
Qué NO haré: cambiar de lenguaje.
Trade-off: dos funciones menos este trimestre.
Riesgo: la presión por fechas. Plan: acordar capacidad.
Avance: panel semanal y resumen mensual a dirección.
Alineación: acuerdo con producto y soporte antes de empezar.`,
      titulo: 'Una estrategia de una página',
      ayuda: 'Avanza y mira qué responde cada línea.',
      pasos: [
        { l: 2, m: [['punto de partida', 'por medir']], nota: 'Antes de afirmar causas, se recogen datos y se escucha.' },
        { l: 4, m: [['frecuencia', 'de 6 semanas a 1'], ['fallos', 'de 30 % a 10 %']], nota: 'Metas con número de salida y de llegada: se sabrá si se cumplen.' },
        { l: 5, m: [['prioridad 1', 'pruebas automáticas']], nota: 'Qué va primero y por qué.' },
        { l: 6, m: [['descartado', 'cambiar de lenguaje']], nota: 'La renuncia explícita evita discutirlo cada semana.' },
        { l: 7, m: [['coste', '2 funciones menos']], nota: 'El trade-off: mejor acordarlo ahora que descubrirlo después.' },
        { l: 8, m: [['riesgo', 'presión por fechas']], nota: 'Se nombra el riesgo y cómo se va a contener.' },
        { l: 10, m: [['comunicación', 'semanal y mensual'], ['aliados', 'producto y soporte']], nota: 'La estrategia solo funciona si otros la conocen y la apoyan.' },
        { l: null, m: [['resultado', 'un plan que se puede seguir']], nota: 'Diagnóstico, metas, orden, renuncias y forma de contarlo.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál de estas es una meta medible?',
      opciones: [
        'Mejorar mucho los despliegues.',
        'Bajar el lead time de 10 días a 3 antes de junio.',
        'Usar herramientas más modernas.',
      ],
      correcta: 1,
      porque: [
        '"Mucho" no se puede comprobar.',
        'Eso es. Dice qué se mide, desde dónde, hasta dónde y para cuándo.',
        'Eso es un medio, no un resultado, y no se mide.',
      ],
    },
    guiado: {
      enunciado: 'Completa la estrategia de un equipo cuyos informes nocturnos fallan a menudo.',
      codigo: `## ___
Mediremos fallos y duración durante 2 semanas.
## Metas
Informes fallidos: de 12 al mes a 2. Métricas ___ para los despliegues.
___ de recuperación: menos de 1 hora.
## Prioridades
___: avisar cuando un informe falle.
## Qué ___ haré
Reescribir todo el sistema.
## Trade-off
Un informe nuevo se retrasa, a ___ de dejar de perder noches.
## ___
Que no haya tiempo. Plan: reservar un 20 % de cada semana.
## Comunicación
Resumen ___ de una página a dirección y producto.`,
      huecos: [
        { ok: ['Diagnóstico', 'Diagnostico', 'diagnóstico', 'diagnostico'], pista: 'La sección que describe qué está pasando y por qué.' },
        { ok: ['DORA'], pista: 'Las cuatro métricas de entrega, en mayúsculas.' },
        { ok: ['Tiempo', 'tiempo'], pista: 'Cuánto tardas en recuperarte: ... de recuperación.' },
        { ok: ['Primero', 'primero'], pista: 'La palabra que marca lo que va antes que todo.' },
        { ok: ['NO', 'no', 'No'], pista: 'La sección de las renuncias: "Qué ... haré".' },
        { ok: ['cambio'], pista: 'Se pierde algo a... de ganar otra cosa.' },
        { ok: ['Riesgos', 'riesgos', 'Riesgo', 'riesgo'], pista: 'Lo que puede hacer fallar el plan.' },
        { ok: ['mensual'], pista: 'Una vez al mes: un resumen...' },
      ],
    },
  },
};
