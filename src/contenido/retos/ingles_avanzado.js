// Ruta "Del B2 al C1". D(id, track, nivel, título, lección, intro, items, opciones): ver challenges_ingles.js.
// Nivel 1 = B2 (termina en el reto 5, la prueba de B2). Nivel 2 = C1 (termina en el 10, la prueba de C1).
module.exports = (D) => {
const T = 'ing-avanzado';

// ───────────── B2 ─────────────
D('ing-avanzado-1', T, 1, 'Lo que no pasó: wish, if only y deducciones', 'l-en-avanzado-1',
  'Hablar de lo que **no es** o **no pasó** es una de las fronteras entre B1 y B2. Completa cada frase fijándote en si habla de ahora o del pasado.',
  [
    ['I wish I ___ more time to practise. (have, ahora)', 'had'],
    ['I wish I ___ harder at school. (study, en el pasado)', 'had studied'],
    ['If only it ___ raining! (stop)', 'would stop || stopped'],
    ['If I had saved the file, I ___ rewriting it now. (be, en negativo)', 'would not be || might not be'],
    ['If I were more organised, I ___ the deadline yesterday. (miss, en negativo)', 'would not have missed || might not have missed'],
    ['You ___ have told me earlier; now it is too late. (consejo sobre el pasado)', 'should || ought to'],
    ['She is not answering. She ___ have left her phone at home. (seguro que sí)', 'must'],
    ['He ___ have seen the email: he was on a plane. (es imposible)', "can't || couldn't"],
    ['Reescribe con "I wish": I don\'t speak German.', 'I wish I spoke German || I wish I could speak German || I wish that I spoke German || I wish that I could speak German'],
    ['Reescribe con "I regret": I didn\'t ask for help.', 'I regret not asking for help || I regret not having asked for help'],
  ], { tip: 'Da un paso atrás en el tiempo: si hablas de ahora, usa el pasado (I had); si hablas del pasado, usa had + participio (I had studied).', learn: ['wish + pasado para el presente; wish + had + participio para el pasado', 'Condicionales mixtos: causa pasada, efecto ahora', 'must have, can\'t have y should have'] });

D('ing-avanzado-2', T, 1, 'Conectar ideas: although, despite, whereas', 'l-en-avanzado-2',
  'En B2 ya no basta con "and", "but" y "because". Completa con el conector que pide el sentido y une frases.',
  [
    ['___ it was raining, we went out. (aunque)', 'Although || Even though || Though'],
    ['___ the rain, we went out. (a pesar de, una sola palabra)', 'Despite'],
    ['She kept working in spite ___ the noise.', 'of'],
    ['He left early ___ he could catch the last bus. (para que)', 'so that || so || in order that'],
    ['My brother loves crowds, ___ I prefer quiet places. (mientras que)', 'whereas || while || whilst'],
    ['The hotel was cheap. ___, the rooms were spotless. (además)', 'Moreover || Furthermore || In addition || Besides || What is more || Additionally || Also || On top of that'],
    ['You can borrow it ___ you bring it back on Monday. (siempre que, con esa condición)', 'as long as || so long as || provided || provided that || providing || providing that || on condition that'],
    ['___ you hurry, you will miss the train. (a menos que)', 'Unless'],
    ['Reescribe con "Despite": Although she was tired, she finished the race.', 'Despite being tired she finished the race || Despite feeling tired she finished the race || Despite her tiredness she finished the race || Despite the fact that she was tired she finished the race || She finished the race despite being tired || She finished the race despite feeling tired || She finished the race despite her tiredness || She finished the race despite the fact that she was tired'],
    ['Une con "whose": I met a man. His daughter is a pilot.', 'I met a man whose daughter is a pilot'],
  ], { tip: 'Mira qué viene después del hueco: sujeto + verbo pide although; un nombre o un verbo en -ing pide despite.', learn: ['although + frase; despite + nombre o -ing', 'Condición: unless, as long as, provided that', 'whose para decir "cuyo"'] });

D('ing-avanzado-3', T, 1, 'El verbo que viene después: -ing, to o nada', 'l-en-avanzado-3',
  'Cada verbo decide la forma del siguiente. A veces cambia hasta el significado: "stop doing" no es "stop to do".',
  [
    ['I avoid ___ coffee at night. (drink)', 'drinking'],
    ['They agreed ___ us a discount. (give)', 'to give'],
    ['I stopped ___ sugar two years ago. (eat, dejé el hábito)', 'eating'],
    ['On the way home we stopped ___ some bread. (buy, para comprarlo)', 'to buy'],
    ['Remember ___ the door when you leave. (lock)', 'to lock'],
    ['My boss made me ___ the report again. (write)', 'write'],
    ['I am having my car ___ this week. (repair, me lo arreglan)', 'repaired'],
    ['I am not used to ___ so early. (get up)', 'getting up'],
    ['I ___ to live near the sea, but I moved. (antes sí, ya no)', 'used'],
    ['Reescribe (empieza con "Ana suggested"): "Let\'s take a taxi," said Ana.', '~^ana suggested (taking|that we (should )?take|we (should )?take|that they (should )?take|they (should )?take) a taxi$', 'Ana suggested taking a taxi'],
  ], { tip: 'Aprende el verbo con su pareja: avoid doing, agree to do, make someone do. Tras una preposición, siempre -ing.', learn: ['Verbos con -ing y verbos con to', 'stop, remember y used to: cambian de sentido', 'have something done: que otro te lo haga'] });

D('ing-avanzado-4', T, 1, 'Dictado: inglés a velocidad normal', 'l-en-avanzado-4',
  'Frases de conversación real, con palabras pegadas. Escucha cada una entera **antes** de escribir. Usa **Lento** solo después de dos intentos.',
  [
    ['I was about to leave when the phone rang.', 'I was about to leave when the phone rang'],
    ['You should have seen the look on her face.', 'You should have seen the look on her face'],
    ["It's not that I don't like it, it's just too expensive.", "It's not that I don't like it, it's just too expensive"],
    ['We ended up staying until the very last minute.', 'We ended up staying until the very last minute || We ended up staying till the very last minute'],
    ["I'd been waiting for almost an hour by the time she arrived.", "I'd been waiting for almost an hour by the time she arrived"],
    ["There's no point in arguing about it now.", "There's no point in arguing about it now || There's no point arguing about it now"],
    ['What surprised me most was how calm everyone seemed.', 'What surprised me most was how calm everyone seemed || What surprised me the most was how calm everyone seemed'],
    ["He might have got lost, so let's give him a few more minutes.", "He might have got lost, so let's give him a few more minutes || He might have gotten lost, so let's give him a few more minutes"],
  ], { dictado: true, tip: '"Should have" suena "shuda" y "might have", "maita". Si oyes una "a" suelta tras un modal, casi siempre es have.', learn: ['Formas débiles: have, to, of, was', 'Expresiones hechas: end up, there is no point in, be about to', 'Escuchar la idea entera antes de escribir'] });

D('ing-avanzado-5', T, 1, 'Prueba de nivel B2', 'l-en-avanzado-4',
  `Lee el texto y contesta. Después hay frases con lo visto en todo el nivel. Hazla **sin mirar las lecciones**: si sale entera, tienes la base de B2 en lectura y gramática.

When our company closed its office, most of us were delighted. No more traffic, no more noisy corridors. Six months later, the picture is less clear. We do get more done, but new colleagues say they feel lost, since nobody notices when they are stuck. Management has not reversed the decision; instead, it now pays for two days a month in a shared space. It is hardly a perfect solution, yet few of us would want to go back.`,
  [
    ['At first, most employees felt ___ about the change. (pleased / worried)', 'pleased'],
    ['New colleagues struggle because nobody ___ that they need help. (una palabra del texto)', 'notices'],
    ['The company has ___ its old office. (reopened / not reopened)', 'not reopened'],
    ['Most of the staff would ___ to keep working from home. (prefer / refuse)', 'prefer'],
    ['I would have called you if I ___ your number. (have)', 'had had'],
    ['___ being the youngest, she led the team. (a pesar de, una palabra)', 'Despite'],
    ['He denied ___ the window. (break)', 'breaking || having broken'],
    ['By next June I ___ here for ten years. (work)', 'will have worked || will have been working'],
    ['I am going to have my hair ___ tomorrow. (cut, me lo cortan)', 'cut'],
    ['Reescribe en pasiva (empieza con "The bridge"): They are repairing the bridge.', 'The bridge is being repaired'],
  ], { tip: 'En la lectura, busca la frase del texto que lo demuestra. "Hardly" y "few" son casi negativos: cambian el sentido de la frase.', learn: ['Leer la postura, no solo los datos', 'Future perfect con by', 'Repetir los retos 1 a 4 si algo falló'] });

// ───────────── C1 ─────────────
D('ing-avanzado-6', T, 2, 'Leer entre líneas', 'l-en-avanzado-5',
  `En C1 las preguntas ya no son qué dice el texto, sino **qué piensa quien lo escribe**. Lee con calma y completa.

It is tempting to regard the new library as an unqualified success. Visitor numbers have doubled, and the café is rarely empty. Yet a closer look suggests that the figures flatter the building. Borrowing has barely risen, and staff admit, somewhat reluctantly, that many visitors come for the heating rather than the books. None of this makes the project a failure. A public space where people can sit without being expected to spend money is no small thing in this city. What the council might reasonably be accused of is overselling: it promised a revolution in reading and delivered, instead, a very good living room. Perhaps that is what was needed all along.`,
  [
    ['The writer thinks that calling the library a complete success would be ___. (premature / accurate)', 'premature'],
    ['The visitor numbers make the library look ___ than it is. (better / worse)', 'better'],
    ['The number of books borrowed has ___ risen. (hardly / sharply)', 'hardly'],
    ['The staff were ___ to admit why people come. (unwilling / eager)', 'unwilling'],
    ['The writer likes that nobody has to ___ money there. (una palabra del texto)', 'spend'],
    ['For the writer, a free public space is ___. (important / trivial)', 'important'],
    ['The council\'s mistake was to promise too ___.', 'much'],
    ['Calling it a very good living room is ___ praise. (mixed / unreserved)', 'mixed'],
    ['The last line suggests that people may have ___ needed a living room. (really / never)', 'really'],
    ['Overall, the writer\'s view of the project is fairly ___. (positive / hostile)', 'positive'],
  ], { tip: 'Subraya las palabras que gradúan: tempting, barely, somewhat, might, perhaps. Ahí está la opinión.', learn: ['Palabras que gradúan: barely, somewhat, arguably', 'Dobles negaciones: no small thing', 'Distinguir dato, concesión y opinión'] });

D('ing-avanzado-7', T, 2, 'Dar énfasis: inversión y frases partidas', 'l-en-avanzado-6',
  'Never have I..., What I need is..., Had I known... Son estructuras de discurso, artículo y buena novela. Con una negación delante, el orden pasa a ser el de una **pregunta**.',
  [
    ['Never ___ I seen such a mess.', 'have || had'],
    ['Not only ___ she write the song, but she also produced it.', 'did'],
    ['___ had we sat down when the alarm went off. (apenas)', 'Hardly || Scarcely || Barely'],
    ['Under no circumstances ___ you open this door. (deber)', 'should || must'],
    ['___ I need is a good night\'s sleep. (lo que)', 'What || All'],
    ['It was Marta ___ found the mistake, not me.', 'who || that'],
    ['Had I ___ the truth, I would have stayed. (know)', 'known'],
    ['So ___ was the noise that we could not talk. (loud)', 'loud'],
    ['Reescribe (empieza con "Only then"): I understood the problem only then.', 'Only then did I understand the problem'],
    ['Reescribe (empieza con "No sooner"): As soon as we arrived, it started to rain.', '~^no sooner (had we arrived|did we arrive) than it (started|began) (to rain|raining)$', 'No sooner had we arrived than it started to rain'],
  ], { tip: 'Convierte la frase en pregunta en tu cabeza (did I understand?) y pégala detrás de la palabra negativa.', learn: ['Inversión tras never, hardly, only then, not until', 'Frases partidas: What I need is, It was X who', 'Had I known = If I had known'] });

D('ing-avanzado-8', T, 2, 'Precisión: matiz, registro y formación de palabras', 'l-en-avanzado-7',
  'Decir "prove" cuando solo "suggests" te quita credibilidad. Elige la palabra exacta y cambia el registro cuando se pida.',
  [
    ['The results ___ that the method works, but we need more data. (suggest / prove)', 'suggest'],
    ['There ___ to be a problem with the payment. (appear)', 'appears'],
    ['This is ___ the best option, though others may disagree. (argue, adverbio)', 'arguably'],
    ['We ___ your letter on Monday. (got, en formal)', 'received'],
    ['We regret to ___ you that the event is cancelled. (tell, en formal)', 'inform || advise'],
    ['The decision had far-___ consequences. (de gran alcance)', 'reaching'],
    ['There has been a sharp ___ in prices. (subida)', 'rise || increase || jump || hike || spike'],
    ['Nobody believed him: his explanation was completely ___. (convince, en negativo)', 'unconvincing'],
    ['They reached an ___ after three hours. (agree)', 'agreement'],
    ['Reescribe (empieza con "The company\'s"): The company expanded rapidly, and this surprised everyone.', "The company's rapid expansion surprised everyone || The company's rapid expansion was a surprise to everyone || The company's rapid expansion came as a surprise to everyone"],
  ], { tip: 'Para un tono formal, convierte la acción en nombre: they decided → their decision; it grew quickly → its rapid growth.', learn: ['Hedging: suggest, appear, arguably, tend to', 'Registro: get / receive, tell / inform', 'Familias de palabras: agree, agreement, disagree, agreeable'] });

D('ing-avanzado-9', T, 2, 'Argumentar, matizar y discrepar', 'l-en-avanzado-8',
  'Las frases que sostienen un debate o un ensayo: ceder un punto, matizar, aportar pruebas y cerrar. Dilas en voz alta cuando termines.',
  [
    ['I see your point; ___, the costs worry me. (sin embargo)', 'however || nevertheless || nonetheless || still || even so'],
    ['On the one ___, it saves time; on the other, it costs more.', 'hand'],
    ['I could not agree ___. (estoy totalmente de acuerdo)', 'more'],
    ['That is a fair point, but I am not entirely ___. (convince)', 'convinced'],
    ['It is widely ___ that sleep improves memory. (believe)', 'believed'],
    ['There is little ___ to support that claim. (pruebas)', 'evidence || proof'],
    ['What I am trying to ___ is that we need more time. (decir)', 'say'],
    ['To ___ up, both options carry risks. (resumir)', 'sum'],
    ['Let me put it another ___. (de otra manera)', 'way'],
    ['Dilo con tacto (empieza con "I am not sure" y usa "agree"): You are wrong about that.', '~^i am not sure (that )?i (would )?(quite |entirely |completely |fully |totally )?agree( (with|about|on) (that|this|it|you))?( (about|on|there) ?(that|this|it)?)?$', 'I am not sure I agree with that'],
  ], { tip: 'La receta: reconoce (I see your point), matiza (however) y aporta algo (there is little evidence). Nunca empieces con "You are wrong".', learn: ['Ceder antes de discrepar', 'Voz impersonal: it is widely believed', 'Cerrar: to sum up, on balance'] });

for (const l of require('./lecturas_c1')) {
  const items = l.preguntas.map(([pregunta, opciones, correcta]) => {
    const lista = opciones.map((opcion, i) => 'ABC'[i] + ') ' + opcion).join('   ');
    return [pregunta + '   ' + lista, 'ABC'[correcta] + ' || ' + opciones[correcta], opciones[correcta]];
  });
  D('ing-c1-' + l.id, T, 2, l.titulo, 'l-en-c1-' + l.id,
    'Lee el texto. Para cada pregunta escribe A, B o C. Justifica tu elección en el cuaderno con una frase del texto.\n\n' + l.texto.join('\n\n'),
    items, { tip: l.foco, learn: l.criterios });
}

D('ing-avanzado-10', T, 2, 'Prueba de nivel C1', 'l-en-avanzado-8',
  `Un texto corto y denso, y las estructuras del nivel. Hazla **sin mirar las lecciones**. Mide lectura, gramática y vocabulario; hablar y escribir textos largos los tienes que comprobar con una persona.

Critics have been quick to dismiss the report, and not without reason: its sample is small and its tone occasionally evangelical. Still, to throw it out altogether would be to miss the one question it asks that nobody else has bothered to.`,
  [
    ['The writer accepts that the critics have ___ valid arguments. (some / no)', 'some'],
    ['The writer thinks the report should not be completely ___. (ignored / published)', 'ignored'],
    ['At times, the tone of the report is too ___. (enthusiastic / cautious)', 'enthusiastic'],
    ['Little ___ we know that the shop would close.', 'did'],
    ['___ it not been for your help, I would have given up.', 'Had'],
    ['The new rules are ___ to affect small shops most. (likely / probably)', 'likely'],
    ['The nurse insisted that he ___ a doctor at once. (see, subjuntivo)', 'see || should see'],
    ['It is high time we ___ this conversation. (have)', 'had'],
    ['There was a marked ___ in his behaviour. (improve)', 'improvement'],
    ['Reescribe (empieza con "Not until"): I realised my mistake only when I got home.', '~^not until i (had )?(got|gotten|arrived) home did i (realise|realize|notice) my mistake$', 'Not until I got home did I realise my mistake'],
  ], { tip: '"Not without reason" es "con razón": dos negaciones que suman un sí a medias. En not until, se invierte la segunda parte.', learn: ['Inversión: little did we know, not until', 'It is high time + pasado; insist that + verbo base', 'Comprobar el habla con una entrevista en inglés'] });

};
