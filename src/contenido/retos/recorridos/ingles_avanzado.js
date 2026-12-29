// El recorrido "Mira → Entiende → Practica guiado" de la ruta "Del B2 al C1" (ing-avanzado). La forma está en FORMATO.md.
// En "codigo", lo que va antes de "#" se lee en voz alta; lo de después es la explicación. Nunca son frases del reto.
const cap = (titulo, lineas, ...subtitulos) => ({ titulo, codigo: lineas.map(([en, es]) => `${en}   # ${es}`).join('\n'), subtitulos });
const ERROR = 'El error más común';
// pasos: [línea, [[pieza, valor], ...], nota]. huecos: ['respuesta || otra', pista].
const recorrido = (corto, min, video, codigo, pasos, quiz, [enunciado, texto, huecos]) => ({
  corto, min, ejemplos: [], video,
  traza: { codigo, titulo: 'Desmonta cada frase', rotulo: 'Piezas', pasos: pasos.map(([l, m, nota]) => ({ l, m, nota })) },
  quiz: { pregunta: quiz[0], opciones: quiz[1], correcta: quiz[2], porque: quiz[3] },
  guiado: { enunciado, codigo: texto, huecos: huecos.map(([ok, pista]) => ({ ok: ok.split(' || '), pista })) },
});

module.exports = {
  'ing-avanzado-1': recorrido('Lo que no pasó', 9, [
    cap('La idea: un paso atrás', [['I wish I had a garden.', 'Ojalá tuviera jardín (ahora no tengo).'], ['I wish I had bought it.', 'Ojalá lo hubiera comprado (ya pasó).']],
      'Para decir "ojalá", el inglés retrocede un tiempo verbal.', 'Hablas de ahora: usa el pasado. Hablas del pasado: usa had y el participio.', 'If only funciona igual, con más emoción.'),
    cap('Quejarte de lo que hace otro', [['I wish they would stop shouting.', 'Ojalá dejaran de gritar.'], ['If only the bus would come!', '¡Ojalá llegara el autobús!']],
      'Con would pides que algo o alguien cambie.', 'No se usa para ti mismo: no digas I wish I would.'),
    cap('Causa de ayer, efecto de hoy', [['If I had slept more, I would feel better now.', 'Si hubiera dormido más, ahora estaría mejor.'], ['If he were taller, he would have reached it.', 'Si fuera más alto, lo habría alcanzado.']],
      'Los condicionales se pueden mezclar.', 'Pregunta en cada mitad: ¿habla de ahora o de antes?', 'Would y el verbo para ahora; would have y el participio para antes.'),
    cap(ERROR, [['It must have been expensive.', 'Seguro que fue caro.'], ['It cannot have been cheap.', 'Es imposible que fuera barato.'], ['You should have asked.', 'Debiste preguntar (y no lo hiciste).']],
      'El error más común: usar mustn\'t have para decir que algo es imposible.', 'Lo contrario de must have es can\'t have.', 'Después de have siempre va el participio.'),
  ], `I wish I knew her name.
If I had left earlier, I would be home now.
They must have forgotten the date.`, [
    [1, [['deseo', 'I wish'], ['verbo', 'knew (pasado)'], ['habla de', 'ahora']], 'No sé su nombre ahora: el verbo da un paso atrás.'],
    [2, [['causa', 'had left (antes)'], ['efecto', 'would be (ahora)']], 'Cada mitad lleva la forma de su momento.'],
    [3, [['seguridad', 'must have'], ['participio', 'forgotten']], 'Lo deduces: no lo viste, pero estás casi seguro.'],
    [null, [['truco', 'un paso atrás']], 'Decide primero el momento; la forma sale sola.'],
  ], ['No compraste las entradas y te arrepientes. ¿Qué dices?', ['I wish I bought the tickets.', 'I wish I had bought the tickets.', 'I wish I would buy the tickets.'], 1,
    ['Así hablarías de ahora, no de algo que ya pasó.', 'Eso es: el arrepentimiento es del pasado, had y participio.', 'Would no se usa para desear algo sobre ti mismo.']],
  ['Completa las frases: un deseo de ahora, uno del pasado, un reproche y una deducción.', `I wish I ___ a bigger kitchen. (have, ahora)
I wish I had ___ the map. (bring)
We should ___ booked a table.
The lights are off. They ___ have gone out. (casi seguro)`, [
    ['had', 'Hablas de ahora: el verbo en pasado.'], ['brought', 'Tras had va el participio de bring.'], ['have', 'Should + ___ + participio.'], ['must', 'El modal de "seguro que".']]]),

  'ing-avanzado-2': recorrido('Conectar ideas', 9, [
    cap('La idea: mira lo que viene detrás', [['Although it was late, they kept playing.', 'Aunque era tarde, siguieron jugando.'], ['Despite the hour, they kept playing.', 'A pesar de la hora, siguieron jugando.']],
      'Las dos frases dicen lo mismo.', 'Although va con sujeto y verbo.', 'Despite va con un nombre o con un verbo en -ing.'),
    cap('Contraste y condición', [['Anna is shy, whereas her sister talks to everyone.', 'Anna es tímida, mientras que su hermana habla con todos.'], ['You can stay as long as you help.', 'Puedes quedarte siempre que ayudes.'], ['Unless it snows, we will drive.', 'A menos que nieve, iremos en coche.']],
      'Whereas compara dos cosas distintas.', 'As long as pone una condición.', 'Unless ya lleva la negación dentro.'),
    cap('Para qué y de quién', [['She whispered so that nobody would hear.', 'Susurró para que nadie oyera.'], ['That is the boy whose bike was stolen.', 'Ese es el niño cuya bici robaron.']],
      'So that explica el propósito y lleva sujeto y verbo.', 'Whose significa "cuyo": une a alguien con lo que es suyo.'),
    cap(ERROR, [['Despite the cost, it sold well.', 'Bien. Mal: "Despite of the cost".'], ['Although he is young, he is wise.', 'Bien. Mal: "Although he is young, but he is wise".']],
      'El error más común: escribir despite of. El of solo va en in spite of.', 'El segundo: poner although y but en la misma frase.'),
  ], `Even though the test was hard, she passed.
In spite of the traffic, we arrived on time.
Bring a coat so that you stay warm.`, [
    [1, [['conector', 'Even though'], ['detrás', 'the test was: sujeto + verbo']], 'Hay verbo: pide la familia de although.'],
    [2, [['conector', 'In spite of'], ['detrás', 'the traffic: nombre']], 'Solo hay un nombre: pide in spite of o despite.'],
    [3, [['conector', 'so that'], ['propósito', 'you stay warm']], 'Dice para qué llevas el abrigo.'],
    [null, [['regla', 'mira detrás']], 'Primero lo que viene después; luego eliges el conector.'],
  ], ['¿Qué va en "___ feeling ill, he came to class"?', ['Although', 'Despite', 'Despite of'], 1,
    ['Although necesita sujeto y verbo: although he felt ill.', 'Eso es: feeling es un verbo en -ing.', 'Despite nunca lleva of.']],
  ['Completa con el conector que pide cada frase.', `___ the soup was salty, I finished it. (aunque)
We went for a walk ___ the cold. (a pesar de)
Call me ___ you get lost, otherwise do not worry. (si)
I know a girl ___ mother is a judge. (cuya)`, [
    ['Although || Even though || Though', 'Detrás hay sujeto y verbo.'], ['despite || in spite of', 'Detrás solo hay un nombre.'], ['if', 'La condición más simple.'], ['whose', '"Cuyo" o "cuya".']]]),

  'ing-avanzado-3': recorrido('-ing, to o nada', 9, [
    cap('La idea: cada verbo tiene pareja', [['I enjoy painting.', 'Disfruto pintando.'], ['We decided to wait.', 'Decidimos esperar.'], ['They let us enter.', 'Nos dejaron entrar.']],
      'Enjoy pide -ing.', 'Decide pide to.', 'Let y make llevan el verbo solo, sin to.'),
    cap('Cuando cambia el significado', [['He stopped talking.', 'Dejó de hablar.'], ['He stopped to talk.', 'Se paró para hablar.'], ['I remember visiting Rome.', 'Recuerdo haber visitado Roma.'], ['I remembered to pay.', 'Me acordé de pagar.']],
      'Stop con -ing es abandonar una acción.', 'Stop con to es parar para hacer otra.', 'Remember con -ing mira atrás; con to, es no olvidar.'),
    cap('Que lo haga otra persona', [['I had my watch cleaned.', 'Me limpiaron el reloj.'], ['She is having her kitchen painted.', 'Le están pintando la cocina.']],
      'Have, la cosa y el participio: lo encargas, no lo haces tú.', 'El orden importa: la cosa va en medio.'),
    cap(ERROR, [['He is used to driving at night.', 'Está acostumbrado a conducir de noche.'], ['He used to drive a taxi.', 'Antes conducía un taxi.'], ['She suggested going home.', 'Sugirió ir a casa.']],
      'El error más común: mezclar used to con be used to.', 'Con el verbo to be delante significa estar acostumbrado, y pide -ing.', 'Y suggest nunca lleva "me to".'),
  ], `She refused to answer.
He denied stealing the bike.
We had the roof replaced.`, [
    [1, [['verbo', 'refused'], ['pareja', 'to answer']], 'Refuse, como agree o decide, va con to.'],
    [2, [['verbo', 'denied'], ['pareja', 'stealing']], 'Deny, como avoid o admit, va con -ing.'],
    [3, [['encargo', 'had'], ['cosa', 'the roof'], ['participio', 'replaced']], 'Otra persona cambió el tejado.'],
    [null, [['consejo', 'apréndelos en pareja']], 'Apunta "avoid doing", no solo "avoid".'],
  ], ['Dejaste el café para siempre. ¿Qué dices?', ['I stopped to drink coffee.', 'I stopped drinking coffee.', 'I stopped drink coffee.'], 1,
    ['Eso es que paraste para tomarte uno.', 'Eso es: stop con -ing es dejar un hábito.', 'Falta la forma del segundo verbo.']],
  ['Pon cada verbo en la forma que pide el anterior.', `Do you mind ___ the window? (open)
He promised ___ early. (come)
She made us ___. (laugh)
I am looking forward to ___ you. (meet)`, [
    ['opening', 'Mind pide -ing.'], ['to come', 'Una promesa mira hacia delante: to.'], ['laugh', 'Tras make + persona, el verbo solo.'], ['meeting', 'Aquí to es preposición.']]]),

  'ing-avanzado-4': recorrido('Oír rápido', 8, [
    cap('La idea: no se pronuncia todo', [['I should have gone.', 'Debí ir. Suena "I shúdav gon".'], ['A cup of tea.', 'Una taza de té. Suena "a cápa ti".']],
      'Las palabras con significado se oyen fuerte.', 'Have, of, to y a se encogen hasta casi desaparecer.', 'No es que hablen rápido: es que no las dicen enteras.'),
    cap('Las palabras se pegan', [['Turn it off.', 'Apágalo. Suena "tér-ni-tóf".'], ['She ended up in Peru.', 'Acabó en Perú.'], ['It is about an hour away.', 'Está a una hora, más o menos.']],
      'Si una palabra acaba en consonante y la otra empieza por vocal, se unen.', 'Por eso oyes palabras que no existen.', 'Prueba a separarlas en otro sitio.'),
    cap('Frases hechas que ayudan', [['There is no point in waiting.', 'No tiene sentido esperar.'], ['I was about to call you.', 'Estaba a punto de llamarte.'], ['By the time we got there, it was closed.', 'Cuando llegamos, estaba cerrado.']],
      'Si conoces la expresión entera, solo tienes que reconocer el principio.', 'Apunta expresiones completas, no palabras.'),
    cap(ERROR, [['He could have won.', 'Pudo ganar. Mal: "He could of won".'], ['They might have seen us.', 'Quizá nos vieron.']],
      'El error más común: escribir of donde hay have, porque suenan igual.', 'Tras could, should o might, siempre es have.', 'Deja que la gramática complete lo que el oído no alcanza.'),
  ], `I might have left it on the bus.
What annoyed me was the noise.
We were about to give up.`, [
    [1, [['fuerte', 'left, bus'], ['débil', 'have, it, on, the']], 'Oyes "left" y "bus". Lo demás lo deduces.'],
    [2, [['fuerte', 'annoyed, noise'], ['bloque', 'What annoyed me was']], 'What al principio anuncia que lo importante viene al final.'],
    [3, [['expresión', 'be about to'], ['bloque', 'give up']], 'Dos expresiones hechas: la frase son dos piezas, no siete.'],
    [null, [['orden', 'idea, bloques, detalles']], 'Escucha entera, escribe lo seguro y completa.'],
  ], ['Oyes "yu shúdav told mi". ¿Qué escribes?', ['You should of told me.', 'You should have told me.', 'You should told me.'], 1,
    ['Suena igual, pero of no puede ir ahí.', 'Eso es: should + have + participio.', 'Falta la palabra que se oye pegada a should.']],
  ['Completa con las palabras pequeñas que casi no se oyen.', `We could ___ taken a taxi.
I was about ___ say that.
There is no point ___ crying.
She ended ___ buying both.`, [
    ['have', 'Suena como "av".'], ['to', 'Be about ___ + verbo.'], ['in', 'No point ___ + -ing.'], ['up', 'End ___: acabar haciendo algo.']]]),

  'ing-avanzado-5': recorrido('Prueba B2', 10, [
    cap('La idea: buscar la prueba en el texto', [['The town has changed, and not everyone is happy.', 'El pueblo ha cambiado y no todos están contentos.'], ['Few shops have survived.', 'Han sobrevivido pocas tiendas.']],
      'Cada respuesta tiene una frase que la demuestra: señálala.', 'Few, hardly y barely son casi negativos.', 'Si no puedes señalar la frase, estás adivinando.'),
    cap('Futuro visto desde el final', [['By Friday I will have finished the course.', 'Para el viernes habré terminado el curso.'], ['By May she will have lived here for a year.', 'En mayo hará un año que vive aquí.']],
      'By marca el límite.', 'Will have y el participio: a esa fecha ya estará hecho.'),
    cap('Pasiva mientras ocurre', [['The room is being cleaned.', 'Están limpiando la habitación.'], ['My car was being washed.', 'Me estaban lavando el coche.']],
      'Is being y participio: alguien lo está haciendo ahora.', 'No importa quién lo hace; importa qué pasa.'),
    cap(ERROR, [['If I had had time, I would have cooked.', 'Si hubiera tenido tiempo, habría cocinado.'], ['She denied taking the money.', 'Negó haber cogido el dinero.']],
      'El error más común: extrañarse de had had y quitar uno.', 'El primero es el auxiliar; el segundo es el participio de have.'),
  ], `If we had had a map, we would not have got lost.
The new school is being built near the river.
By noon they will have arrived.`, [
    [1, [['auxiliar', 'had'], ['participio', 'had'], ['resultado', 'would not have got lost']], 'Algo que no tuvimos: tercer condicional.'],
    [2, [['pasiva', 'is being built'], ['cuándo', 'ahora mismo']], 'La obra está en marcha.'],
    [3, [['límite', 'By noon'], ['futuro perfecto', 'will have arrived']], 'A mediodía ya habrán llegado.'],
    [null, [['repaso', 'retos 1 a 4']], 'Si algo te suena nuevo, vuelve a esa lección antes de la prueba.'],
  ], ['"Few guests stayed for dinner." ¿Qué significa?', ['Se quedaron bastantes.', 'Casi nadie se quedó.', 'Se quedaron todos.'], 1,
    ['Eso sería a few guests o quite a few guests.', 'Eso es: few sin "a" es casi negativo.', 'Nada en la frase dice "todos".']],
  ['Repaso rápido antes de la prueba.', `By Monday I will ___ read the book.
The road is ___ repaired.
If you had ___ me, I would have come. (ask)
___ being tired, he drove home. (a pesar de)`, [
    ['have', 'Will ___ + participio.'], ['being', 'Is ___ + participio: está pasando.'], ['asked', 'Tras had, el participio.'], ['Despite', 'Una palabra, sin of.']]]),

  'ing-avanzado-6': recorrido('Entre líneas', 9, [
    cap('La idea: dato, concesión, opinión', [['The food was, admittedly, cheap.', 'La comida era barata, eso lo admito.'], ['Yet nobody ordered a second plate.', 'Sin embargo, nadie pidió otro plato.']],
      'La primera frase concede algo.', 'Yet avisa: ahora viene lo que de verdad pienso.', 'No dice "era mala", pero lo has entendido.'),
    cap('Palabras que gradúan', [['Sales have barely moved.', 'Las ventas apenas se han movido.'], ['He was somewhat surprised.', 'Estaba un poco sorprendido.'], ['It is arguably his best novel.', 'Se podría decir que es su mejor novela.']],
      'Barely casi niega la frase.', 'Somewhat la rebaja. Arguably dice "es discutible, pero lo creo".', 'Quita esas palabras y el significado cambia.'),
    cap('Decir sí con dos noes', [['It was not without its charm.', 'Tenía su encanto.'], ['That is no easy task.', 'Es una tarea difícil.']],
      'Not without es "con", dicho con prudencia.', 'No easy task da importancia a algo.'),
    cap(ERROR, [['Few people agreed.', 'Casi nadie estuvo de acuerdo.'], ['A few people agreed.', 'Algunos estuvieron de acuerdo.']],
      'El error más común: leer few y a few como si fueran iguales.', 'Few se queja de que son pocos. A few celebra que haya algunos.'),
  ], `Granted, the hotel is old.
Still, it has a warmth that newer places lack.
Perhaps that is why guests return.`, [
    [1, [['capa', 'concesión'], ['señal', 'Granted']], 'Admite un defecto para parecer justo.'],
    [2, [['capa', 'opinión'], ['señal', 'Still']], 'Aquí está lo que defiende: le gusta.'],
    [3, [['capa', 'conclusión prudente'], ['señal', 'Perhaps']], 'No lo afirma: lo sugiere, y convence más.'],
    [null, [['postura', 'favorable']], 'Un defecto admitido y una defensa: la opinión es positiva.'],
  ], ['"The speech was long, if not exactly memorable." ¿Qué opina?', ['Que fue inolvidable.', 'Que fue largo y poco interesante.', 'Que fue corto.'], 1,
    ['Dice lo contrario: not exactly memorable.', 'Eso es: una crítica envuelta en cortesía.', 'La frase dice long.']],
  ['Elige la palabra que encaja con la opinión del autor.', `The plan sounds good. ___, nobody has tested it. (sin embargo)
He could ___ stand after the race. (apenas)
It is no ___ thing to raise three children alone. (pequeña)
___, the seats were uncomfortable, but the show was superb. (hay que admitirlo)`, [
    ['However || Yet || Still || Nevertheless', 'Gira la opinión.'], ['barely || hardly || scarcely', 'Casi no pudo.'], ['small', 'No ___ thing: algo importante.'], ['Admittedly || Granted', 'Concede antes de defender.']]]),

  'ing-avanzado-7': recorrido('Dar énfasis', 9, [
    cap('La idea: lo negativo, delante', [['Rarely do we eat out.', 'Rara vez comemos fuera.'], ['Never had he felt so alone.', 'Nunca se había sentido tan solo.']],
      'Pones delante la palabra negativa.', 'Lo que sigue toma el orden de una pregunta: do we eat, had he felt.', 'Suena a discurso o a novela: úsalo poco.'),
    cap('Apuntar con el dedo', [['What I miss is the sea.', 'Lo que echo de menos es el mar.'], ['It was the noise that woke me.', 'Fue el ruido lo que me despertó.'], ['All we want is some peace.', 'Lo único que queremos es paz.']],
      'Partes la frase en dos y lo importante queda solo.', 'What sirve para cosas; It was... that señala a uno entre varios.'),
    cap('Condiciones sin if', [['Had we booked, we would have a table.', 'Si hubiéramos reservado, tendríamos mesa.'], ['Should you have any questions, write to us.', 'Si tiene alguna pregunta, escríbanos.']],
      'Quitas if y el auxiliar pasa delante.', 'Es formal: lo verás en correos y contratos.'),
    cap(ERROR, [['Not until midnight did the music stop.', 'La música no paró hasta la medianoche.'], ['Only when she spoke did we notice her.', 'Solo cuando habló nos fijamos en ella.']],
      'El error más común: invertir la primera parte en not until y only when.', 'Se invierte la segunda: did the music stop, did we notice.'),
  ], `Seldom does he lose his temper.
No sooner had she sat down than the bell rang.
What matters is the effort.`, [
    [1, [['negativo', 'Seldom'], ['pregunta', 'does he lose']], 'Seldom delante: aparece does, como en una pregunta.'],
    [2, [['negativo', 'No sooner'], ['pregunta', 'had she sat down'], ['pareja', 'than']], 'No sooner va con than; hardly va con when.'],
    [3, [['foco', 'the effort'], ['marco', 'What matters is']], 'Lo importante se guarda para el final.'],
    [null, [['truco', 'haz la pregunta y pégala']], 'does he lose? had she sat down? Así no fallas el orden.'],
  ], ['¿Cuál es correcta?', ['Rarely he smiles.', 'Rarely does he smile.', 'Rarely does he smiles.'], 1,
    ['Falta la inversión tras rarely.', 'Eso es: rarely + orden de pregunta.', 'Con does, el verbo va sin -s.']],
  ['Completa las estructuras de énfasis.', `Never ___ they been so proud.
___ I love about this city is the food.
It was my uncle ___ taught me to swim.
Not only ___ it rain, but it also snowed.`, [
    ['have || had', 'Auxiliar delante del sujeto.'], ['What', '"Lo que".'], ['who || that', 'Se refiere a una persona.'], ['did', 'Orden de pregunta en pasado.']]]),

  'ing-avanzado-8': recorrido('Precisión', 9, [
    cap('La idea: di solo lo que sabes', [['The data suggests a link.', 'Los datos apuntan a una relación.'], ['Children tend to copy adults.', 'Los niños suelen imitar a los adultos.'], ['He appears to be asleep.', 'Parece que está dormido.']],
      'Suggest no es prove: deja sitio a la duda.', 'Tend to dice "por lo general".', 'Matizar te hace más creíble, no menos.'),
    cap('Dos ropas para un mensaje', [['Can you help me?', 'Cercano.'], ['We would appreciate your assistance.', 'Formal.'], ['I bought a flat.', 'Cercano.'], ['The firm purchased the building.', 'Formal.']],
      'Los verbos cortos son cercanos.', 'Los que se parecen al español suelen ser los formales.', 'Elige según quién lee.'),
    cap('Una palabra, cuatro formas', [['They argue a lot.', 'Discuten mucho.'], ['It was a strong argument.', 'Fue un argumento sólido.'], ['She is very decisive.', 'Es muy decidida.'], ['Their decision was final.', 'Su decisión fue definitiva.']],
      'Del verbo salen el nombre, el adjetivo y su contrario.', 'Apunta la familia entera.'),
    cap(ERROR, [['The sudden change worried us.', 'El cambio repentino nos preocupó.'], ['There was heavy rain.', 'Hubo mucha lluvia. Mal: "strong rain".']],
      'El error más común: traducir la pareja palabra por palabra.', 'En inglés la lluvia es heavy y el café es strong.', 'Al pasar a nombre, el adverbio se vuelve adjetivo: suddenly, sudden.'),
  ], `Prices fell sharply.
There was a sharp fall in prices.
Their refusal to pay caused a delay.`, [
    [1, [['verbo', 'fell'], ['adverbio', 'sharply']], 'Versión con verbo: natural al hablar.'],
    [2, [['nombre', 'fall'], ['adjetivo', 'sharp']], 'La misma idea con nombre: propia de un informe.'],
    [3, [['acción', 'they refused'], ['nombre', 'Their refusal']], 'Una frase entera se convierte en sujeto.'],
    [null, [['consejo', 'una por frase']], 'Si conviertes todo en nombres, el texto pesa.'],
  ], ['Solo has probado con diez personas. ¿Qué escribes?', ['This proves that it works.', 'This suggests that it may work.', 'This is working for everyone.'], 1,
    ['Diez personas no prueban nada.', 'Eso es: dices justo lo que sabes.', 'Exagera todavía más.']],
  ['Completa con la forma exacta.', `She ___ to be right. (seem)
Thank you for your ___. (help, en formal)
It was a difficult ___. (decide)
He is very ___: he never arrives on time. (rely, en negativo)`, [
    ['seems || seemed', 'Con she, y presente o pasado.'], ['assistance || support', 'La palabra formal para ayuda.'], ['decision', 'El nombre de decide.'], ['unreliable', 'Un- + adjetivo de rely.']]]),

  'ing-avanzado-9': recorrido('Argumentar', 9, [
    cap('La idea: conceder y girar', [['I take your point, but the risk is real.', 'Entiendo lo que dices, pero el riesgo existe.'], ['Admittedly, it is slower.', 'Es verdad que es más lento.']],
      'Primero reconoces algo del otro.', 'Después giras con but, however o still.', 'Quien concede suena más seguro, no más débil.'),
    cap('Apoyar lo que dices', [['It is often said that money changes people.', 'Se suele decir que el dinero cambia a la gente.'], ['There is strong evidence for this.', 'Hay pruebas sólidas de esto.']],
      'It is said y it is thought evitan el "yo creo" repetido.', 'Evidence no lleva plural: some evidence, nunca evidences.'),
    cap('Ganar tiempo y cerrar', [['What I mean is that nobody asked us.', 'Lo que quiero decir es que nadie nos preguntó.'], ['On balance, I would accept.', 'Pensándolo bien, aceptaría.'], ['In other words, we were lucky.', 'En otras palabras, tuvimos suerte.']],
      'What I mean is te da dos segundos para pensar.', 'On balance anuncia tu conclusión.'),
    cap(ERROR, [['I am afraid I see it differently.', 'Lo siento, yo lo veo de otra manera.'], ['I am not sure that is true.', 'No estoy seguro de que sea verdad.']],
      'El error más común: traducir "no estás en lo cierto" como You are wrong.', 'Es correcto, pero suena a ataque.', 'Habla de ti: I am not sure, I see it differently.'),
  ], `I would argue that zoos have a place.
Admittedly, some of them are cruel.
On balance, though, the good ones protect species.`, [
    [1, [['paso', 'postura'], ['frase', 'I would argue that']], 'Dejas clara tu idea desde el principio.'],
    [2, [['paso', 'concesión'], ['frase', 'Admittedly']], 'Reconoces el mejor argumento del otro lado.'],
    [3, [['paso', 'cierre'], ['frase', 'On balance']], 'Pesas las dos partes y decides.'],
    [null, [['receta', 'postura, concesión, cierre']], 'Tres frases bastan para sonar razonable.'],
  ], ['Un compañero propone algo que no te convence. ¿Qué dices?', ['You are wrong.', 'I see what you mean, but I have a concern.', 'No.'], 1,
    ['Correcto en gramática, brusco en una reunión.', 'Eso es: reconoces y después matizas.', 'Cierra la conversación sin explicar nada.']],
  ['Completa el argumento.', `I would ___ that homework helps very little. (defender)
___, some children enjoy it. (es verdad que)
In other ___, it depends on the child.
On ___, I would reduce it. (en conjunto)`, [
    ['argue || say || suggest', 'I would ___ that.'], ['Admittedly || Granted || True || Of course', 'Reconoce la otra parte.'], ['words', '"En otras palabras".'], ['balance || the whole || reflection', 'Pesas las dos partes.']]]),

  'ing-avanzado-10': recorrido('Prueba C1', 10, [
    cap('La idea: leer la prudencia', [['It would be a mistake to ignore her advice.', 'Sería un error ignorar su consejo.'], ['The idea is not without problems.', 'La idea tiene problemas.']],
      'It would be a mistake to: el autor defiende lo contrario.', 'Not without es un sí a medias.', 'Busca siempre qué quiere que pienses.'),
    cap('Little y had', [['Little did he realise what was coming.', 'Poco sabía él lo que venía.'], ['Had it not been for the rain, we would have won.', 'De no ser por la lluvia, habríamos ganado.']],
      'Little delante también invierte el orden.', 'Had it not been for es "de no ser por".'),
    cap('Dos formas raras y muy usadas', [['It is high time you left.', 'Ya va siendo hora de que te vayas.'], ['They demanded that he resign.', 'Exigieron que dimitiera.']],
      'It is high time lleva el verbo en pasado, aunque hables de ahora.', 'Tras demand o insist, el verbo va en su forma base, también con he y she.'),
    cap(ERROR, [['She is likely to win.', 'Es probable que gane.'], ['She will probably win.', 'Probablemente ganará.']],
      'El error más común: mezclar likely y probably.', 'Likely va con be y to. Probably va junto al verbo.'),
  ], `Had it not been for my sister, I would have missed it.
We recommend that she rest for a week.
Not until June did the snow melt.`, [
    [1, [['condición', 'Had it not been for'], ['resultado', 'would have missed']], 'De no ser por mi hermana, lo habría perdido.'],
    [2, [['verbo', 'recommend that'], ['base', 'she rest (sin -s)']], 'Subjuntivo: el verbo no cambia con she.'],
    [3, [['negativo', 'Not until June'], ['pregunta', 'did the snow melt']], 'La segunda parte lleva el orden de pregunta.'],
    [null, [['repaso', 'retos 6 a 9']], 'Si una de las tres te sorprende, repasa antes de la prueba.'],
  ], ['¿Cuál es correcta?', ['It is high time we go.', 'It is high time we went.', 'It is high time we will go.'], 1,
    ['Suena lógico, pero esta expresión pide pasado.', 'Eso es: pasado, aunque hablas de ahora.', 'Nunca lleva will.']],
  ['Repaso rápido antes de la prueba.', `Little ___ she suspect the truth.
The match is ___ to be cancelled. (probable)
___ it not been for the map, we would be lost.
There has been a clear ___ in his health. (improve)`, [
    ['did', 'Orden de pregunta en pasado.'], ['likely', 'Be ___ to.'], ['Had', 'De no ser por: ___ it not been for.'], ['improvement', 'El nombre de improve.']]]),
};
