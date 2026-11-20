// Módulos nuevos de inglés (a). D(id, track, nivel, título, lección, intro, items, opciones): ver challenges_ingles.js.
// Rutas: todos los tiempos verbales, conversación de cada día y lectura. El reto 6 de cada una es su proyecto.
module.exports = (D) => {
  // ───────────── TODOS LOS TIEMPOS VERBALES ─────────────
  D('ing-tiempos-1', 'ing-tiempos', 1, 'Presente: lo de siempre o lo de ahora', 'l-en-tiempos-1',
    'Decide entre **presente simple** (rutinas, hechos, gustos) y **presente continuo** (ahora o temporal). Busca la pista de tiempo antes de escribir.',
    [
      ['I usually ___ (drink) tea in the morning.', 'drink'],
      ['Be quiet, please. The baby ___ (sleep).', 'is sleeping'],
      ['My father ___ (drive) a bus.', 'drives'],
      ['At the moment we ___ (paint) the kitchen.', 'are painting'],
      ['She ___ (not / eat) fish.', 'does not eat'],
      ['___ you ___ (work) on Saturdays? (escribe las dos palabras que faltan)', 'do work || do you work || do you work on saturdays'],
      ['Listen! Someone ___ (play) the piano.', 'is playing'],
      ['I ___ (not / understand) this word.', 'do not understand'],
      ['Traduce: Hoy estoy trabajando desde casa.', '~^(today i am working (from|at) home|i am working (from|at) home today)$', 'I am working from home today'],
      ['Traduce: Los fines de semana me levanto tarde. (levantarse = get up)', '~^(((at|on|during) )?(the )?weekends? i (usually )?(get|wake) up late|every weekend i (get|wake) up late|i (usually )?(get|wake) up late ((at|on|during) (the )?weekends?|every weekend))$', 'I get up late at weekends'],
    ], { tip: 'Pregúntate: ¿pasa siempre (simple) o está pasando ahora (be + -ing)? Y con he, she, it en presente simple no olvides la -s.', learn: ['Presente simple frente a presente continuo', 'do / does para negar y preguntar', 'Verbos de estado sin -ing'] });

  D('ing-tiempos-2', 'ing-tiempos', 1, 'Pasado: terminado o a medias', 'l-en-tiempos-1',
    'Cuenta cosas que ya pasaron. Usa **pasado simple** para lo terminado y **pasado continuo** (was / were + -ing) para lo que estaba a medias.',
    [
      ['Yesterday I ___ (watch) a great film.', 'watched'],
      ['We ___ (go) to the beach last Sunday.', 'went'],
      ['She ___ (not / call) me last night.', 'did not call'],
      ['___ you ___ (see) the message yesterday? (escribe las dos palabras que faltan)', 'did see || did you see || did you see the message'],
      ['When you called, I ___ (cook).', 'was cooking'],
      ['They ___ (play) football when it started to rain.', 'were playing'],
      ['I was reading when the lights ___ (go) out.', 'went'],
      ['While he ___ (drive), he heard a strange noise.', 'was driving'],
      ['Traduce: Ayer no fui al trabajo.', 'I did not go to work yesterday || Yesterday I did not go to work'],
      ['Traduce: ¿Qué estabas haciendo a las diez?', "~^what were you doing at (10|ten)( o'?clock)?( am| pm)?$", 'What were you doing at ten?'],
    ], { tip: 'La acción larga va en continuo (was cooking) y la corta que la interrumpe, en simple (you called). Después de did, el verbo va sin cambiar.', learn: ['Pasado simple regular e irregular', 'did / did not + verbo base', 'when y while con el pasado continuo'] });

  D('ing-tiempos-3', 'ing-tiempos', 2, '¿Pasado simple o present perfect?', 'l-en-tiempos-2',
    'El reto que más confunde. Si la frase dice **cuándo** pasó, va pasado simple. Si importa el resultado, la experiencia o el periodo sigue abierto, va **have / has + participio**.',
    [
      ['I ___ (lose) my wallet. I cannot find it anywhere.', 'have lost'],
      ['I ___ (lose) my wallet last week.', 'lost'],
      ['___ you ever ___ (eat) Thai food? (escribe las dos palabras que faltan)', 'have eaten || have you eaten || have you ever eaten'],
      ['She ___ (move) to Chile in 2021.', 'moved'],
      ['We ___ (know) each other since we were children.', 'have known'],
      ['He ___ (not / finish) his homework yet.', 'has not finished'],
      ['I ___ (see) that series two months ago.', 'saw'],
      ['This week I ___ (write) three emails to the client. (la semana no ha terminado)', 'have written'],
      ['Traduce: Ya he comido.', '~^(i have already (eaten|had (lunch|dinner|breakfast))|i have (eaten|had (lunch|dinner|breakfast)) already|i already (ate|had (lunch|dinner|breakfast)))$', 'I have already eaten'],
      ['Traduce: Nunca he estado en Japón.', 'I have never been to Japan || I have never been in Japan'],
    ], { tip: 'yesterday, last week, ago, in 2021 → pasado simple. ever, never, yet, since, this week → present perfect.', learn: ['have / has + participio', 'Palabras que prohíben el present perfect', 'ever, never, already, yet'] });

  D('ing-tiempos-4', 'ing-tiempos', 2, 'Cuánto llevas y qué había pasado antes', 'l-en-tiempos-2',
    'Dos ideas: **have been + -ing** para lo que empezó antes y sigue ahora, y **had + participio** para lo que ocurrió antes de otro momento del pasado.',
    [
      ['I ___ (wait) for the bus for forty minutes, and it is still not here. (have been + -ing)', 'have been waiting'],
      ['She ___ (learn) Portuguese since January. (have been + -ing)', 'has been learning'],
      ['You look tired. ___ you ___ (run)? (have been + -ing; escribe las tres palabras)', 'have been running || have you been running'],
      ['We have lived here ___ 2019. (for / since)', 'since'],
      ['They have been talking ___ two hours. (for / since)', 'for'],
      ['When we arrived, the film ___ (already / start).', 'had already started'],
      ['I could not get in because I ___ (forget) my keys. (had + participio)', 'had forgotten'],
      ['He was nervous because he ___ (never / fly) before.', 'had never flown'],
      ['Traduce: ¿Cuánto tiempo llevas estudiando inglés?', '~^how long have you (been (studying|learning)|studied|learned|learnt) english( for)?$', 'How long have you been studying English?'],
      ['Traduce: Llevo tres años trabajando aquí.', '~^i have (been working|worked) here for (3|three) years( now)?$', 'I have been working here for three years'],
    ], { tip: '"Llevo X haciendo algo" = I have been + -ing + for X. "Ya había..." = had already + participio.', learn: ['Present perfect continuo', 'for frente a since', 'Past perfect'] });

  D('ing-tiempos-5', 'ing-tiempos', 3, 'Futuros: elegir según la intención', 'l-en-tiempos-3',
    'Cada línea te da una pista de la **intención**: decisión del momento, plan, algo que se ve venir, horario, o una acción en progreso o terminada en el futuro.',
    [
      ['— We are out of milk. — Really? I ___ (get) some. (lo decides ahora)', 'will get'],
      ['I have the tickets: we ___ (see) the band on Friday. (plan ya hecho)', 'are going to see || are seeing'],
      ['Careful! You ___ (drop) that glass. (se ve venir)', 'are going to drop'],
      ['The train ___ (leave) at 7:15 tomorrow. (horario oficial)', 'leaves'],
      ['I will text you when I ___ (get) home.', 'get'],
      ['If it ___ (be) sunny on Sunday, we will have a picnic.', 'is'],
      ['This time tomorrow I ___ (fly) over the Atlantic. (estaré en mitad de ello)', 'will be flying'],
      ['By Friday we ___ (finish) the report. (ya estará hecho)', 'will have finished'],
      ['Traduce: Creo que te va a gustar.', 'I think you will like it || I think you are going to like it || I think that you will like it || I think that you are going to like it'],
      ['Traduce: ¿Qué vas a hacer mañana?', 'What are you going to do tomorrow || What are you doing tomorrow'],
      ['Traduce: No se lo diré a nadie. (promesa)', '~^(i (will not|am not going to) tell (it to |this to |that to )?(anyone|anybody)( about (it|this|that))?|i will tell (no one|nobody))$', 'I will not tell anyone'],
    ], { tip: 'Después de when e if no va will: se usa el presente. By + fecha pide will have + participio.', learn: ['will, going to y presentes con valor de futuro', 'Future continuous y future perfect', 'Cláusulas con when e if'] });

  D('ing-tiempos-6', 'ing-tiempos', 3, 'Proyecto del módulo: un día entero de Laura', 'l-en-tiempos-3',
    'Proyecto final: cuenta **un día completo de Laura**, desde el despertador hasta la cama. Se mezclan todos los tiempos: en cada línea busca la pista antes de decidir. Léelo seguido cuando termines: es una sola historia.',
    [
      ['Laura ___ (get) up at seven every day.', 'gets'],
      ['But this morning she ___ (get) up at six.', 'got'],
      ['It is half past six now and she ___ (make) coffee.', 'is making'],
      ['She ___ (not / sleep) well last night.', 'did not sleep'],
      ['While she ___ (have) breakfast, her boss sent her a message.', 'was having'],
      ['"___ you ___ (finish) the report?" he asked. (lo pregunta con "yet" en mente: escribe las dos palabras)', 'have finished || have you finished'],
      ['"Not yet. I ___ (work) on it since Monday," she answered. (lleva haciéndolo)', 'have been working || have worked'],
      ['When she arrived at the office, her team ___ (already / begin) the meeting.', 'had already begun'],
      ['At eleven o’clock they ___ (still / discuss) the budget.', 'were still discussing'],
      ['"Do not worry, I ___ (help) you," said her friend Tom. (se ofrece en ese momento)', 'will help'],
      ['At lunch she said: "I ___ (visit) my grandma this weekend. I already have the bus ticket."', 'am going to visit || am visiting'],
      ['If she ___ (finish) early today, she will go to the gym.', 'finishes'],
      ['By six o’clock she ___ (write) the whole report. (ya estará hecho)', 'will have written'],
      ['Traduce: Esta noche voy a cocinar para mis amigos.', '~^((tonight|this evening) i am (going to cook|cooking)( dinner)? for my friends|i am (going to cook|cooking)( dinner)? for my friends (tonight|this evening))$', 'Tonight I am going to cook for my friends'],
      ['Traduce lo que dice al acostarse: "Nunca he tenido un día tan largo."', 'I have never had such a long day || I have never had a day this long || I have never had a day so long || I have never had such a long day before || I have never had a day this long before'],
      ['Traduce: Mañana me levantaré más tarde. (decisión)', '~^(tomorrow i (will|am going to) (get|wake) up later|i (will|am going to) (get|wake) up later tomorrow)$', 'Tomorrow I will get up later'],
    ], { tip: 'Ve línea por línea: marca la pista (every day, this morning, now, since, by) y de ahí sale el tiempo.', learn: ['Combinar todos los tiempos en un mismo relato', 'Elegir por la pista de tiempo', 'Contar tu propio día en inglés'] });

  // ───────────── CONVERSACIÓN DE CADA DÍA ─────────────
  D('ing-conversa-1', 'ing-conversa', 1, 'Romper el hielo', 'l-en-conversa-1',
    'Acabas de conocer a alguien. Completa lo que falta o traduce tu parte de la conversación.',
    [
      ['Hi, how are you? — I am fine, ___ . And you?', 'thanks || thank you'],
      ['Nice to meet you. — Nice to meet you, ___ . (también)', 'too || as well'],
      ['___ is your name? — My name is Sofia.', 'what'],
      ['Where ___ you from? — I am from Peru.', 'are'],
      ['What do you ___ ? — I am a nurse. (¿a qué te dedicas?)', 'do'],
      ['Traduce (la estás presentando): Esta es mi amiga Julia.', 'This is my friend Julia'],
      ['Traduce: ¿Cómo va todo?', 'How is it going || How are things || How is everything || How is everything going || How are things going || How are you doing'],
      ['Traduce: ¿Y tú?', 'And you || What about you || How about you || And yourself'],
      ['Traduce: ¿Cuánto tiempo llevas viviendo aquí?', '~^how long have you (been living|lived) here( for)?$', 'How long have you been living here?'],
      ['It was nice talking to you. — You too. ___ you later! (hasta luego)', 'see'],
    ], { tip: 'A "How are you?" se responde corto y se devuelve la pregunta. Para presentar a alguien: "This is...".', learn: ['Saludar y presentarte', 'Preguntas para seguir la charla', 'Despedirte con naturalidad'] });

  D('ing-conversa-2', 'ing-conversa', 1, 'En la cafetería y en la tienda', 'l-en-conversa-2',
    'Pide un café, compra una camiseta y paga. Recuerda pedir con **preguntas educadas**, no con órdenes.',
    [
      ['Can I ___ a coffee, please? (tomar)', 'have || get'],
      ['I would ___ a sandwich, please. (me gustaría)', 'like'],
      ['Anything ___ ? — No, that is all, thanks. (¿algo más?)', 'else'],
      ['For here or to ___ ? (¿para tomar aquí o para llevar?)', 'go || take away'],
      ['How much ___ it? — It is four dollars.', 'is'],
      ['Can I pay ___ card? (con tarjeta)', 'by || with'],
      ['Traduce: ¿Tiene esto en talla mediana?', '~^(do you have|have you got) (this|it|that|this one) in (a )?(size )?medium( size)?$', 'Do you have this in a medium?'],
      ['Traduce: Solo estoy mirando, gracias.', '~^(no )?(i am )?just (looking|browsing)( around)?( (thanks|thank you))?$', 'I am just looking, thanks'],
      ['Traduce: ¿Puedo probármelo? (probarse = try on)', '~^(can|could|may) i try (it|this) on( please)?$', 'Can I try it on?'],
      ['Traduce: Quisiera dos botellas de agua, por favor.', '~^(i would like|could i have|can i have|may i have|can i get|could i get|i will have) (2|two) bottles of water( please)?$', 'I would like two bottles of water, please'],
    ], { tip: 'Cambia "I want" por "I would like" o "Can I have...?" y añade please.', learn: ['Pedir comida y bebida', 'Comprar y pagar', 'Fórmulas de cortesía'] });

  D('ing-conversa-3', 'ing-conversa', 2, 'Orientarte y salir de un apuro', 'l-en-conversa-2',
    'Estás en una ciudad nueva: preguntas direcciones, no entiendes bien lo que te dicen y te falta alguna palabra.',
    [
      ['Excuse me, how do I ___ to the train station? (llegar)', 'get'],
      ['Go straight ahead and turn ___ at the bank. (izquierda)', 'left'],
      ['The pharmacy is next ___ the supermarket. (al lado de)', 'to'],
      ['Sorry, I did not ___ that. Could you say it again? (no lo pillé)', 'catch || get || understand || hear'],
      ['What does "receipt" ___ ?', 'mean'],
      ['How do you ___ "enchufe" in English?', 'say'],
      ['Traduce: ¿Podría hablar más despacio, por favor?', '~^((i am )?sorry |excuse me )?(could|can|would) you (please )?(speak|talk) (a (little|bit) )?(more slowly|slower)( please)?$', 'Could you speak more slowly, please?'],
      ['Traduce: Mi inglés todavía no es muy bueno.', 'My English is not very good yet || My English is not very good || My English is still not very good || My English is not that good yet || My English still is not very good'],
      ['Traduce: ¿Puede ayudarme? He perdido mi pasaporte.', '~^(can|could|would) you (please )?help me( please)? i (have )?lost my passport$', 'Can you help me? I have lost my passport'],
      ['Traduce: ¿Dónde está la parada de autobús más cercana?', 'Where is the nearest bus stop || Where is the closest bus stop'],
    ], { tip: 'No asientas sin entender: "Sorry, could you say that again?" es una frase de persona educada.', learn: ['Preguntar y seguir direcciones', 'Pedir que repitan o hablen despacio', 'Preguntar el significado de una palabra'] });

  D('ing-conversa-4', 'ing-conversa', 2, 'Opinar y reaccionar', 'l-en-conversa-3',
    'Un amigo te cuenta cosas y te pide tu opinión. Responde como lo haría alguien que escucha.',
    [
      ['What do you ___ of this song? (qué te parece)', 'think'],
      ['I think it is great. — I agree ___ you.', 'with'],
      ['I am not so ___ about that. (no lo tengo claro)', 'sure || certain'],
      ['I passed my driving test! — ___ ! (¡enhorabuena!)', 'congratulations || congrats'],
      ['My dog is very sick. — I am so ___ to hear that.', 'sorry'],
      ['We are going to Italy in June. — That ___ great! (suena)', 'sounds'],
      ['Traduce: En mi opinión, es demasiado caro.', '~^((in my opinion|i think) (it|this|that) is (way |far )?too expensive|(it|this|that) is (way |far )?too expensive in my opinion)$', 'In my opinion, it is too expensive'],
      ['Traduce: Depende.', 'It depends || That depends || It all depends'],
      ['Te dicen "I love dogs." Contesta: Yo también.', 'Me too || So do I || I do too || I do as well || I love them too || I love dogs too'],
      ['Traduce: Tienes razón.', 'You are right || You are absolutely right || That is right || You have a point || You have got a point'],
    ], { tip: 'too = demasiado; very = muy. Y "estoy de acuerdo" es "I agree", sin am.', learn: ['Dar y pedir opinión', 'Mostrar acuerdo y desacuerdo', 'Reaccionar a buenas y malas noticias'] });

  D('ing-conversa-5', 'ing-conversa', 3, 'Quedar: invitar, aceptar y rechazar', 'l-en-conversa-3',
    'Vas a organizar un plan por mensajes: invitas, fijas día y hora, dices que no con educación y avisas de que llegas tarde.',
    [
      ['___ you like to come to my party? (¿te gustaría?)', 'would'],
      ['How about ___ (go) to the cinema tonight?', 'going'],
      ['Why ___ we meet at the park? (¿y si...?)', 'do not'],
      ['Are you free ___ Saturday?', 'on'],
      ['Let us meet ___ half past eight. (a las)', 'at'],
      ['I would love to, but I am ___ I cannot. (me temo que)', 'afraid'],
      ['Traduce: ¿Qué tal el viernes?', 'How about Friday || What about Friday || How is Friday || How does Friday sound || Does Friday work for you'],
      ['Traduce: Me encantaría.', 'I would love to || I would love that || I would love it'],
      ['Traduce: Lo siento, esta noche no puedo. ¿Quizás otro día?', '~^(i am )?sorry (but )?(i can not tonight|tonight i can not|i can not make (it )?tonight)( but)?( maybe| perhaps)? (another (day|time)|some other time)$', 'Sorry, I cannot tonight. Maybe another day?'],
      ['Traduce (mensaje de aviso): Llego diez minutos tarde.', '~^((i am )?sorry )?(i am|i will be|i am going to be|i am running) (about )?(10|ten) minutes late$', 'I am running ten minutes late'],
    ], { tip: 'Would you like to + verbo. How about + -ing. Why do not we + verbo. Para rechazar: lo siento + no puedo + otra opción.', learn: ['Invitar y proponer', 'at, on, in con horas y días', 'Rechazar con educación'] });

  D('ing-conversa-6', 'ing-conversa', 3, 'Proyecto del módulo: una tarde entera en inglés', 'l-en-conversa-3',
    'Proyecto final: eres **Diego** y vas a un intercambio de idiomas. Mantienes una conversación completa: te presentas, pides en la barra, opinas, invitas y te despides. Cada línea es tu siguiente turno.',
    [
      ['Saluda y preséntate: "Hola, soy Diego. Encantado de conocerte."', '~^(hi|hello)( there)? (i am|my name is) diego (it is )?(a )?((very )?(nice|great|good|lovely|pleased)|pleasure) to meet you$', 'Hi, I am Diego. Nice to meet you.'],
      ['Pregúntale de dónde es.', 'Where are you from'],
      ['I am from Canada. And you? — I am from Colombia, but I ___ (live) here for six months. (llevo)', 'have been living || have lived'],
      ['What do you do? — I ___ (study) design at the moment.', 'am studying'],
      ['Pregúntale si quiere algo de beber.', '~^(would you like|do you want|do you fancy|can i get you|can i buy you) (to (have|get|grab) )?(a drink|something to drink|anything to drink|something)$', 'Would you like something to drink?'],
      ['En la barra, pide dos cafés, por favor.', '~^(((hi|hello) )?(can|could|may) (i|we) (have|get) (2|two) coffees( please)?|(i|we) would like (2|two) coffees( please)?|(2|two) coffees please)$', 'Can I have two coffees, please?'],
      ['La camarera dice algo que no entiendes. Pídele que lo repita.', '~^((i am )?sorry |excuse me |pardon )?(i did not (catch|get|understand|hear) that )?(can|could|would) you (please )?(repeat (that|it)|say (that|it) again)( please)?$', 'Sorry, could you say that again, please?'],
      ['For here or to go? — For ___ , please. (para tomar aquí)', 'here'],
      ['Do you like living here? — Yes, but the rent is ___ expensive. (demasiado)', 'too || way too || far too'],
      ['I have just got a new job! — Wow, ___ ! (enhorabuena)', 'congratulations || congrats'],
      ['That ___ great. When do you start? (suena)', 'sounds'],
      ['Invítale a ir a un concierto el sábado.', '~^(would you like to (go to|come to)|do you want to (go to|come to)|do you fancy (going to|coming to)|how about( going to)?|what about( going to)?|why do not we go to|shall we go to|let us go to) a concert (with me )?((on|this) )?saturday( night)?( with me)?$', 'Would you like to go to a concert on Saturday?'],
      ['Acepta y pregunta la hora. Responde: "Quedamos a las siete en la entrada."', "~^(let us|we can|shall we) meet (up )?(at (7|seven)( o'?clock)?( pm)? (at|by|outside|in front of) the (entrance|door|doors|gate)|(at|by|outside|in front of) the (entrance|door|doors|gate) at (7|seven)( o'?clock)?( pm)?)$", 'Let us meet at seven at the entrance'],
      ['Dile que tienes que irte ya.', '~^((i am )?sorry )?(but )?(i have to|i must|i have got to|i need to|i should) (go|get going|leave|head off|head out|run)( now)?$', 'I have to go now'],
      ['Despídete: "Me ha encantado hablar contigo."', '~^(it (was|has been) (really |so |very )?(great|nice|lovely|good|a pleasure) (talking|speaking|chatting) (to|with) you|i (really )?(enjoyed|loved) (talking|speaking|chatting) (to|with) you)$', 'It was really nice talking to you'],
      ['See you on Saturday! — See you! Have a nice ___ . (tarde-noche)', 'evening || night'],
    ], { tip: 'Piensa en bloques: saludo, pregunta, respuesta con un detalle y otra pregunta.', learn: ['Sostener una conversación completa', 'Pedir, opinar e invitar en la misma charla', 'Despedirte sin cortar de golpe'] });

  // ───────────── LECTURA Y COMPRENSIÓN ─────────────
  D('ing-lectura-1', 'ing-lectura', 1, 'Un perfil: la vida de Marta', 'l-en-lectura-1',
    `Abre el enunciado completo, lee el texto sobre Marta y responde corto.

~~~
Hi! My name is Marta and I am 28. I live in Valencia with my dog,
Coco. I work as a nurse in a children's hospital. I start work at
seven in the morning, so I get up very early. I usually walk to work
because the hospital is near my flat. I don't work on Fridays. In my
free time I like swimming and cooking, but I hate cleaning!
~~~`,
    [
      ['How old is Marta? (¿cuántos años tiene?)', '~^((she|marta) is )?(28|twenty[ -]?eight)( years old)?$', '28'],
      ['Where does she live? (¿dónde vive?)', '~^((she|marta) lives )?(in )?valencia$', 'In Valencia'],
      ['What is the name of her dog? (nombre del perro)', "~^((the dog is called|her dog is called|it is|his name is|its name is) )?coco$", 'Coco'],
      ['What is her job? (¿en qué trabaja?)', "~^((she|marta) (is|works as) )?(a )?nurse( in a children's hospital)?$", 'A nurse'],
      ['What time does she start work? (¿a qué hora empieza?)', "~^((she|marta) starts( work)? )?(at )?(7|seven)( o'?clock)?( ?am| in the morning)?$", 'At seven'],
      ['How does she usually go to work? (¿cómo va?)', '~^((she|marta) )?(usually )?(walks( to work)?|on foot|walking|by walking)$', 'She walks'],
      ['Is the hospital far from her flat? (yes / no)', '~^no( it is (not( far)?|near( her flat)?))?$', 'No'],
      ['Which day does she not work? (¿qué día no trabaja?)', '~^((she|marta) does not work )?(on )?fridays?$', 'On Fridays'],
      ['Write one thing she likes. (una cosa que le gusta)', '~^((she|marta) likes )?(swimming|cooking)( and (swimming|cooking))?$', 'Swimming'],
      ['What does she hate? (¿qué odia?)', '~^((she|marta) hates )?cleaning$', 'Cleaning'],
    ], { tip: 'Lee primero la pregunta y busca en el texto la palabra clave: where, what time, which day.', learn: ['Leer para sacar datos concretos', 'Palabras de pregunta', 'Responder con las palabras del texto'] });

  D('ing-lectura-2', 'ing-lectura', 1, 'Avisos de la oficina y un chat', 'l-en-lectura-1',
    `Abre el enunciado completo, lee los dos avisos y el chat de la oficina, y responde corto.

~~~
NOTICE 1: KITCHEN
Please wash your cups after use. Do not leave food in the fridge
over the weekend. Anything left on Friday at 5 pm will be thrown away.

NOTICE 2: LIFT
The lift is out of order. Please use the stairs.
It will be repaired on Tuesday morning.

CHAT
Ben: Anyone free for lunch at 1?
Ana: Sorry, I've got a meeting until 2.
Leo: I'm in! Let's meet at the front door.
~~~`,
    [
      ['What must you wash after use? (¿qué hay que lavar?)', '~^(your |the )?cups?$', 'Your cups'],
      ['True or false: you can leave food in the fridge on Saturday. (verdadero o falso)', '~^(false|f|falso)$', 'False'],
      ['What happens to food left on Friday at 5 pm? (¿qué le pasa?)', '~^((it (is|will be|gets)|they (are|will be)) )?thrown (away|out)$|^(they )?(will )?throw it (away|out)$', 'It will be thrown away'],
      ['Does the lift work now? (yes / no)', '~^no( it does not| it is (out of order|broken|not working))?$', 'No'],
      ['What should people use? (¿qué usar?)', '~^(use )?(the )?stairs$', 'The stairs'],
      ['When will the lift be repaired? (¿cuándo?)', '~^(on )?tuesday( morning)?$', 'On Tuesday morning'],
      ['Who asks about lunch? (¿quién propone comer?)', '~^ben( does)?$', 'Ben'],
      ['Why can Ana not go? (¿por qué?)', "~^(because )?(of )?(she (has (got )?|is in ))?(a )?meeting( until (2|two)( o'?clock)?( ?pm)?)?$", 'She has a meeting'],
      ['Who is going to have lunch with Ben? (¿quién va?)', '~^leo( is| does)?$', 'Leo'],
      ['Where will they meet? (¿dónde quedan?)', '~^(they will meet )?(at )?(the )?front door$', 'At the front door'],
    ], { tip: '"Out of order" = averiado. "I am in" = me apunto. Deduce por lo que viene después.', learn: ['Leer carteles y avisos', 'Entender un chat informal', 'Deducir expresiones por el contexto'] });

  D('ing-lectura-3', 'ing-lectura', 2, 'Una historia: el día que cayó la tienda web', 'l-en-lectura-1',
    `Abre el enunciado completo, lee la historia y responde. Fíjate en los conectores y en a quién se refieren "she" e "it".

~~~
Last Monday our online shop stopped working at nine in the morning.
At first, Nadia thought the server was down, but it was running
normally. However, customers could not pay. After an hour, she
found the problem: the payment certificate had expired on Sunday
night. Nobody had noticed because the reminder was sent to an old
email address. She renewed it and the shop was back online before
eleven. Since then, the team has added the reminder to the shared
calendar so that it does not happen again.
~~~`,
    [
      ['Which day did the shop stop working? (día)', "~^(on |last )?monday( morning| at (9|nine)( o'?clock)?( ?am| in the morning)?)?$", 'Last Monday'],
      ['Was the server down? (yes / no)', '~^no( it (was not( down)?|was running( normally)?))?$', 'No'],
      ['What could customers not do? (¿qué no podían hacer?)', '~^((they|customers) (could not|can not) )?(pay|make payments|make a payment)$', 'Pay'],
      ['In "she found the problem", who is "she"?', '~^(it is )?nadia$', 'Nadia'],
      ['What had expired? (¿qué había caducado?)', '~^(the )?(payment )?certificate$', 'The payment certificate'],
      ['In "She renewed it", what is "it"?', '~^(it is )?(the )?(payment )?certificate$', 'The certificate'],
      ['Complete: nobody noticed because the reminder went to an ___ email address.', 'old'],
      ['What does "back online" mean here? Write a or b. (a: broken again / b: working again)', '~^(b|(b )?working again)$', 'b'],
      ['Where is the reminder now? (¿dónde está ahora?)', "~^((it is )?(in|on) )?(the )?(team's )?shared calendar$", 'In the shared calendar'],
      ['Which word in the text means "sin embargo"?', 'however'],
    ], { tip: 'But y however anuncian un giro; because, la causa; so that, el objetivo. Un pronombre señala algo dicho justo antes.', learn: ['Seguir un relato en pasado', 'Conectores', 'Referencia de pronombres'] });

  D('ing-lectura-4', 'ing-lectura', 2, 'Documentación: empezar con una herramienta', 'l-en-lectura-2',
    `Abre el enunciado completo, lee esta guía de inicio y responde como si fueras a instalarla.

~~~
TaskBot: Quick start

Requirements: Node.js 20 or later. A free account is required.

1. Install the package:   npm install -g taskbot
2. Sign in:               taskbot login
3. Create a project:      taskbot init my-project

Configuration
- region (optional): where your data is stored. Default: "eu".
- retries (optional): number of attempts if a request fails.
  Default: 3. Maximum: 10.

Warning: "taskbot reset" deletes all local data and cannot be
undone. The "taskbot start" command is deprecated; use
"taskbot run" instead.
~~~`,
    [
      ['What is the minimum version of Node.js? (versión mínima)', '~^(node(js)? )?(version )?20( or (later|higher|newer))?$', '20'],
      ['Is an account required? (yes / no)', '~^yes( it is( required)?)?$', 'Yes'],
      ['Which command creates a project? (copia el comando)', '~^taskbot init( my-project)?$', 'taskbot init my-project'],
      ['Is "region" required or optional?', '~^(it is )?optional$', 'Optional'],
      ['What is the default region?', '~^(it is )?eu$', 'eu'],
      ['How many retries are there if you configure nothing?', '~^(3|three)( (retries|attempts|times))?$', '3'],
      ['Can you set retries to 15? (yes / no)', '~^no( (you|i) can not| the maximum is (10|ten))?$', 'No'],
      ['Which command deletes all local data?', '~^taskbot reset$', 'taskbot reset'],
      ['Can you recover the data after that command? (yes / no)', '~^no( (you|i) can not| it can not be undone)?$', 'No'],
      ['You want to start the tool. Which command should you use?', '~^taskbot run$', 'taskbot run'],
      ['What does "deprecated" mean? Write a or b. (a: new and recommended / b: old, avoid it)', '~^(b|(b )?old( avoid it)?)$', 'b'],
    ], { tip: 'required, optional, default, maximum y deprecated responden casi todo. Lee la advertencia entera.', learn: ['Estructura de una documentación', 'Vocabulario de opciones y requisitos', 'Detectar advertencias y comandos obsoletos'] });

  D('ing-lectura-5', 'ing-lectura', 3, 'El correo de una clienta', 'l-en-lectura-3',
    `Abre el enunciado completo, lee el correo y responde. Algunas respuestas no están literales: dedúcelas.

~~~
Subject: Report export (not urgent, but...)

Hi Daniel,

Thanks for the update yesterday. We have been testing the new
version and, overall, we are very happy with it. That said, the
report export is still painfully slow: it takes almost two minutes.
Our finance team needs it every month end, so could you look into it
before the 28th? If it turns out to be a big change, just let us
know and we can discuss a temporary workaround.

By the way, I'll be out of office on Friday. Please send any
questions to Priya in the meantime.

Best regards,
Helen
~~~`,
    [
      ['Who wrote the email?', '~^helen( did)?$', 'Helen'],
      ['Who is the email for?', '~^(it is for )?daniel$', 'Daniel'],
      ['In general, is Helen happy with the new version? (yes / no)', '~^yes( (they are|she is)( very happy)?)?$', 'Yes'],
      ['What is slow? (¿qué va lento?)', '~^((the )?(report )?export|(the )?export of (the )?reports?)$', 'The report export'],
      ['How long does it take?', '~^(it takes )?((almost|about|nearly) )?(2|two) minutes$', 'Almost two minutes'],
      ['Which team needs it?', '~^((the|their|our) )?finance( team)?$', 'The finance team'],
      ['What is the deadline? (fecha límite)', '~^(before )?(the )?28(th)?$', 'Before the 28th'],
      ['If it is a big change, what can they discuss?', '~^(a )?(temporary )?workaround$', 'A temporary workaround'],
      ['Who should Daniel write to on Friday?', '~^(to )?priya$', 'Priya'],
      ['Does Helen need it fixed today? (yes / no)', '~^no( (she does not|it is not urgent))?$', 'No'],
      ['"Painfully slow": is Helen annoyed or pleased about it?', '~^(she is )?(a bit )?annoyed$', 'Annoyed'],
      ['Which expression in the email means "por cierto"?', 'by the way'],
    ], { tip: 'Busca tres cosas: qué pide, para cuándo y a quién preguntar. "That said" anuncia el problema.', learn: ['Encontrar la petición y el plazo', 'Leer el tono de un correo', 'Expresiones de correo de trabajo'] });

  D('ing-lectura-6', 'ing-lectura', 3, 'Proyecto del módulo: tu primer día en el equipo', 'l-en-lectura-3',
    `Proyecto final: abre el enunciado completo. Es lo que recibes en tu primer día: el README, un error de la terminal y un correo de tu responsable. Responde y, al final, contéstale.

~~~
=== README (extract) ===
BookingAPI helps small hotels manage reservations.
To run it locally you need Docker. Copy the file .env.example to
.env, fill in your database password and run "docker compose up".
The API listens on port 8080. Never commit your .env file.
Tests must pass before you open a pull request.

=== TERMINAL ===
Error: connect ECONNREFUSED 127.0.0.1:5432
    at connectDatabase (src/db.js:14)
Hint: is the database running?

=== EMAIL ===
From: Marcus (team lead)
Welcome aboard! Your first task is small: the confirmation email
shows the wrong check-in time. It should say 3 pm, but it says
2 pm. Please fix it by Thursday. You don't need to add new features.
If you get stuck for more than an hour, ask Yuki, who wrote that
part. We have our stand-up every day at 9:30.
~~~`,
    [
      ['README: who does BookingAPI help? (¿a quién ayuda?)', '~^((it helps|helps) )?(the )?(small )?hotels$', 'Small hotels'],
      ['Which tool do you need to run it locally?', '~^(you need )?docker$', 'Docker'],
      ['Which file do you copy? (nombre exacto)', '~^(the )?(file )?env ?example( file)?$', '.env.example'],
      ['Which port does the API listen on?', '~^(on )?(port )?8080$', '8080'],
      ['Should you commit the .env file? (yes / no)', '~^(no|never)( (you|i) (must not|should not|must never|should never))?$', 'No'],
      ['What must pass before you open a pull request?', '~^((the|all|all the) )?tests?( must pass)?$', 'Tests'],
      ['TERMINAL: which file does the error point to?', '~^(src )?db ?js( line 14| 14)?$', 'src/db.js'],
      ['On which line?', '~^(on )?(line )?(14|fourteen)$', '14'],
      ['According to the hint, what is probably not running?', '~^(the )?database$', 'The database'],
      ['EMAIL: complete your task: fix the wrong check-in ___ in the confirmation email.', 'time'],
      ['What time should the confirmation email say?', "~^(it should say )?((3|three)( ?pm| o'?clock| in the afternoon)?|15)$", '3 pm'],
      ['What time does it say now?', "~^(it says )?((2|two)( ?pm| o'?clock| in the afternoon)?|14)$", '2 pm'],
      ['What is the deadline? (día)', '~^((by|on|before) )?thursday$', 'By Thursday'],
      ['Do you need to add new features? (yes / no)', '~^no( (you|i) (do not|do not need to))?$', 'No'],
      ['How long can you be stuck before asking for help?', '~^((more than|after) )?(an|one|1) hour$', 'An hour'],
      ['Who should you ask?', '~^(ask )?yuki$', 'Yuki'],
      ['What time is the stand-up?', '~^(at )?(9 ?30( ?am| in the morning)?|half past (9|nine))$', 'At 9:30'],
      ['Contesta a Marcus: "Gracias. Lo arreglaré antes del jueves."', '~^(thanks|thank you)( (very|so) much)?( marcus)? i (will fix it|will have it fixed|am going to fix it) (by|before) thursday( marcus)?$', 'Thanks, Marcus. I will fix it by Thursday.'],
    ], { tip: 'Ojea los tres textos antes de responder y ve directo al que toca: README, TERMINAL o EMAIL.', learn: ['Leer documentación, errores y correos juntos', 'Localizar datos rápido', 'Responder a un encargo'] });
};
