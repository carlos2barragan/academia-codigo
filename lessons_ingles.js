// Tutoriales de inglés para hispanohablantes. Se agregan a lessons.js.
// En el texto, «así» marca un ejemplo en inglés: se muestra como código y, al pulsarlo, se oye (ver lessons-ui.js).
// `practica` se calcula a partir de los retos que enlazan cada lección.
const { challenges } = require('./challenges_ingles');

const md = (s) => s.replace(/«/g, '`').replace(/»/g, '`');

const grupos = [
  { id: 'en-inicio', nombre: 'Inglés: cómo empezar', texto: 'El método, los niveles y la rutina. Antes de estudiar, decide cómo vas a estudiar.' },
  { id: 'en-base', nombre: 'Inglés básico (A1–A2)', texto: 'Las estructuras que sostienen todo lo demás: to be, presente, preguntas, there is/are y pasado.' },
  { id: 'en-gram', nombre: 'Gramática intermedia y avanzada (B1–B2)', texto: 'Tiempos perfectos, futuro, condicionales, modales, pasiva y estilo indirecto: lo que te hace sonar fluido.' },
  { id: 'en-vocab', nombre: 'Vocabulario y expresiones', texto: 'Falsos amigos, phrasal verbs, collocations, preposiciones e idioms. Las palabras que nadie te explica bien.' },
  { id: 'en-trabajo', nombre: 'Inglés para trabajar y programar', texto: 'Emails, entrevistas, reuniones y el inglés técnico del día a día de un desarrollador.' },
  { id: 'en-sonido', nombre: 'Pronunciación y ortografía', texto: 'Cómo suena el inglés y cómo se escribe, con los problemas típicos de quien habla español.' },
];

const lecciones = [
  // ───────────── CÓMO EMPEZAR ─────────────
  {
    id: 'l-en-metodo', grupo: 'en-inicio', min: 10, titulo: 'Cómo aprender inglés de verdad: método y niveles',
    resumen: 'Qué significa A1, B2 o C1, cuánto tarda cada nivel y la rutina diaria que funciona.',
    cuerpo: md(`El inglés no se aprende "estudiando mucho" una vez a la semana: se aprende **un poco cada día durante meses**, usando las cuatro habilidades (escuchar, hablar, leer, escribir). Esta plataforma te entrena gramática, vocabulario y escritura con corrección automática. El resto (escuchar mucho y hablar con personas) lo tienes que sumar tú.

## Los niveles (marco europeo, CEFR)
| Nivel | Qué puedes hacer |
| A1 | Presentarte y frases muy básicas |
| A2 | Rutinas, compras, viajes sencillos, pasado simple |
| B1 | Defenderte en la mayoría de situaciones y contar experiencias |
| B2 | Hablar con naturalidad, entender textos complejos y trabajar en inglés |
| C1 | Fluidez casi total, matices y humor |
| C2 | Dominio como un nativo culto |

Cambridge estima en torno a 200 horas de estudio guiado por nivel, y más a medida que subes. Es orientativo: lo que importa es la constancia.

## La rutina de 60 minutos al día
- **15 min de vocabulario** con repetición espaciada (Anki): palabras dentro de frases, no sueltas.
- **15 min de escucha**: un podcast, un vídeo o una serie con subtítulos en inglés. Entiende la idea general, no cada palabra.
- **15 min de habla**: repite en voz alta lo que escuchas (técnica shadowing) o conversa con un tutor.
- **15 min de lectura y escritura**: un artículo corto y un párrafo tuyo sobre tu día.

## Cómo usar esta plataforma
- Lee la lección, haz los retos que enlaza y repite los que fallen hasta que salgan todos bien.
- En cada lección, **pulsa sobre los ejemplos en inglés** (los que se ven como código) para oírlos.
- Lleva un **cuaderno de errores**: anota cada frase que falló, escríbela bien y vuelve a ella a los tres días.

## Recursos gratuitos y fiables
- British Council LearnEnglish: lecciones, gramática y audios por nivel.
- BBC Learning English: 6 Minute English y vídeos cortos.
- Cambridge Dictionary y Oxford Learner's Dictionaries: significado, ejemplos y audio UK/US.
- YouGlish: escribe una palabra y oye cientos de vídeos reales donde se pronuncia.
- Elllo.org y TED: escucha con transcripción.
- Tutores (italki, Preply) o intercambios de idioma (Tandem, HelloTalk) para hablar de verdad.

## La regla de oro
Hablar mal con una persona enseña más que estudiar perfecto solo. No esperes a "saber más" para empezar a hablar.`),
    clave: ['Constancia diaria vale más que sesiones largas y raras.', 'Vocabulario en frases, escucha activa, habla en voz alta y escritura breve.', 'Un cuaderno de errores acelera el progreso.'],
    practica: [],
  },

  // ───────────── BÁSICO ─────────────
  {
    id: 'l-en-be', grupo: 'en-base', min: 9, titulo: 'To be: el verbo que más usarás',
    resumen: 'Am, is, are, sus formas cortas, negativas y preguntas, y las trampas con la edad, el clima y el sujeto obligatorio.',
    cuerpo: md(`**To be** equivale a ser y estar, y también aparece donde en español usarías tener o hacer.

## Formas
| Persona | Afirmativa | Corta | Negativa |
| I | «I am» | «I'm» | «I am not» |
| you / we / they | «you are» | «you're» | «you aren't» |
| he / she / it | «she is» | «she's» | «she isn't» |

La pregunta invierte el orden: «Are you ready?», «Where is the station?». Respuesta corta: «Yes, I am.» / «No, he isn't.»

## Trampas para hispanohablantes
- **El sujeto es obligatorio.** No existe «Is raining»; se dice «It is raining». Tampoco «Is a good idea»: «It is a good idea».
- **La edad es to be:** «I am twenty» (no «I have twenty years»).
- **Sensaciones también:** «I am hungry», «I am thirsty», «I am cold», «I am afraid», «I am right», «I am wrong».
- **El tiempo:** «It is hot today», «It is sunny».
- **"Ser" y "estar" se unen:** «He is a doctor» (profesión) y «He is at home» (lugar) usan el mismo verbo.

## Practica en voz alta
~~~
I am a student.
She is not at home.
Are they your friends?
Where is the bathroom?
~~~`),
    clave: ['I am, you are, he/she/it is, we/you/they are.', 'El sujeto nunca se omite: It is raining.', 'La edad y las sensaciones usan to be, no have.'],
    practica: [],
  },
  {
    id: 'l-en-presente', grupo: 'en-base', min: 12, titulo: 'Presente simple y presente continuo',
    resumen: 'La -s de la tercera persona, do/does, adverbios de frecuencia y cuándo usar -ing.',
    cuerpo: md(`## Presente simple: hábitos y hechos
Se usa para rutinas, gustos y verdades generales: «I work in a bank», «Water boils at 100 degrees».

La tercera persona (he, she, it) añade **-s**:
- Normal: «works», «plays».
- Tras s, sh, ch, x, o: **-es** → «watches», «goes», «washes».
- Consonante + y: **-ies** → «studies», «tries» (pero «plays», «enjoys»).

**Negativa y pregunta con do / does** (el verbo vuelve a la forma base):
~~~
I do not like coffee.
She does not work here.
Do you speak English?
Does he live nearby?
~~~

## Adverbios de frecuencia
Van **antes** del verbo principal y **después** de to be: «I always drink tea», «She is never late». De más a menos: always, usually, often, sometimes, rarely, never.

## Presente continuo: ahora y temporal
Se forma con **am / is / are + verbo-ing**: «I am working», «They are watching TV». Se usa para algo que ocurre ahora o es temporal, y para planes: «I am meeting Ana tomorrow».

Ortografía del -ing: «make → making», «run → running», «lie → lying».

## Verbos de estado (casi nunca en -ing)
know, like, love, hate, want, need, understand, believe, prefer, own: «I know the answer», no «I am knowing».

## Señales de tiempo
| Simple | Continuo |
| every day, usually, never | now, at the moment, today |
| on Mondays | this week, currently |

## Trampa
En español dices "ella trabaja"; en inglés **hace falta la -s**: «she works». Y no digas «she don't»: «she doesn't».`),
    clave: ['he/she/it + verbo con -s; negativa y pregunta con do/does + verbo base.', 'Presente continuo = am/is/are + -ing, para "ahora" y planes.', 'Los verbos de estado (know, like, want) no suelen ir en continuo.'],
    practica: [],
  },
  {
    id: 'l-en-preguntas', grupo: 'en-base', min: 9, titulo: 'Preguntas y negaciones',
    resumen: 'Cómo formar preguntas con do/does, las palabras interrogativas y las respuestas cortas.',
    cuerpo: md(`## Orden de la pregunta
**Palabra interrogativa + auxiliar + sujeto + verbo base**: «Where do you live?», «What time does the shop open?».

| Palabra | Para preguntar |
| who | quién |
| what | qué |
| where | dónde |
| when | cuándo |
| why | por qué |
| how | cómo |
| which | cuál (entre pocas opciones) |
| whose | de quién |
| how much / how many | cuánto (incontable) / cuántos (contable) |

## Respuestas cortas
«Do you like jazz?» → «Yes, I do.» / «No, I don't.»
«Is she here?» → «Yes, she is.» / «No, she isn't.»

## Preguntas sobre el sujeto (sin do)
Cuando la palabra interrogativa **es** el sujeto no se usa do: «Who called you?» (no «Who did call you?»). «What happened?».

## Preposición al final
Es natural: «Who are you talking to?», «What are you looking at?».

## Negaciones
- Con to be: «I am not», «she isn't».
- Con otros verbos: do/does + not + verbo base: «I don't know».
- **Una sola negación por frase:** «I don't have anything» o «I have nothing», nunca «I don't have nothing».

## Trampas
- «Do you like?» está incompleta: «Do you like it?».
- «Where you live?» no vale: «Where do you live?».
- El verbo no lleva -s tras does: «Does she work?», no «Does she works?».`),
    clave: ['Pregunta = interrogativa + auxiliar + sujeto + verbo base.', 'Con who/what como sujeto no se usa do.', 'Una sola negación por frase.'],
    practica: [],
  },
  {
    id: 'l-en-there', grupo: 'en-base', min: 10, titulo: 'There is / there are, artículos, cantidades y lugares',
    resumen: 'Cómo decir "hay", a/an/the, some/any, much/many, plurales y las preposiciones in, on, at.',
    cuerpo: md(`## There is / there are = "hay"
«There is a book on the table.» (singular o incontable)
«There are two cats in the garden.» (plural)
Pregunta: «Is there a bank near here?», «Are there any seats?» Negativa: «There isn't any milk», «There aren't any cars».

## A, an, the
- **a** delante de sonido de consonante: «a book», «a university» (suena "yu").
- **an** delante de sonido de vocal: «an apple», «an hour» (la h no suena).
- **the** cuando es algo conocido o único: «the sun», «Close the door».

## Contables e incontables
- Contables: «apple, car, person» (tienen plural).
- Incontables: «water, money, information, advice, furniture» (no llevan plural ni «a»): «some advice», nunca «an advice».

| | Afirmativa | Negativa / pregunta |
| Contable plural | some apples | any apples |
| Incontable | some water | any water |
| Cantidad grande | many / a lot of | many / much |

«How many books?» (contable) y «How much water?» (incontable).

## Plurales irregulares
man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth, mouse → mice.

## Preposiciones de lugar
- **in**: dentro («in the box», «in Madrid»)
- **on**: sobre una superficie («on the table», «on the wall»)
- **at**: un punto concreto («at home», «at the bus stop», «at work»)
- **under, behind, in front of, next to, between, opposite, above**

## Preposiciones de tiempo
**at** + hora («at 6 pm»), **on** + día («on Monday»), **in** + mes/año/parte del día («in May», «in 2024», «in the morning»).`),
    clave: ['There is + singular/incontable; there are + plural.', 'a/an dependen del sonido, no de la letra.', 'at + hora, on + día, in + mes/año.'],
    practica: [],
  },
  {
    id: 'l-en-pasado', grupo: 'en-base', min: 12, titulo: 'El pasado simple y el pasado continuo',
    resumen: 'Verbos regulares e irregulares, did/did not, was/were, used to y while/when.',
    cuerpo: md(`## Pasado simple
Para acciones terminadas en un momento concreto del pasado: «I visited Rome last year», «She called me yesterday».

- **Regulares:** añaden **-ed**: «work → worked», «study → studied», «stop → stopped».
- **Irregulares:** hay que memorizarlos: 

| Presente | Pasado |
| go | went |
| have | had |
| see | saw |
| buy | bought |
| think | thought |
| write | wrote |
| meet | met |
| take | took |
| come | came |
| eat | ate |
| get | got |
| give | gave |
| know | knew |
| make | made |
| say | said |
| tell | told |

## Negativa y pregunta con did
El verbo vuelve a la forma base:
~~~
I did not go to work.
Did you see the film?
Where did they live?
~~~
Error típico: «I did not went». Con did, el verbo siempre va sin pasado.

## Was / were
«I was tired», «They were at home», «Were you there?» (to be no usa did).

## Used to
Hábitos pasados que ya no ocurren: «I used to smoke» (ya no fumo), «She used to live in Paris».

## Pasado continuo
**was / were + -ing**: acción en curso en un momento del pasado: «I was sleeping at 10 pm», «They were playing when it started to rain».

Combina con while y when:
~~~
I was cooking when she arrived.
While we were walking, it started to rain.
~~~
La acción larga va en continuo; la corta que la interrumpe, en simple.

## Señales de pasado
yesterday, last week, in 2019, two days ago, when I was a child.`),
    clave: ['Regulares: -ed; irregulares: se memorizan.', 'Con did/did not el verbo va en forma base.', 'Pasado continuo = was/were + -ing, con when/while.'],
    practica: [],
  },

  // ───────────── GRAMÁTICA B1–B2 ─────────────
  {
    id: 'l-en-perfect', grupo: 'en-gram', min: 12, titulo: 'Present perfect: el tiempo que más confunde',
    resumen: 'Have/has + participio, for/since, just/already/yet/ever/never y la diferencia con el pasado simple.',
    cuerpo: md(`## Forma
**have / has + participio pasado**: «I have finished», «She has lived here for years».

El participio de los verbos regulares es igual al pasado (-ed). Los irregulares cambian: «go → gone», «see → seen», «eat → eaten», «write → written», «be → been», «do → done», «take → taken», «break → broken».

## Para qué se usa
- **Algo que empezó en el pasado y sigue:** «I have lived here for five years» (y sigo viviendo).
- **Experiencias de la vida, sin decir cuándo:** «I have been to Japan», «Have you ever tried sushi?».
- **Resultado presente de algo reciente:** «I have lost my keys» (y ahora no los tengo).

## For y since
- **for** + duración: «for two hours», «for ten years».
- **since** + punto de inicio: «since 2018», «since Monday», «since I was a child».

## Palabras clave
| Palabra | Ejemplo |
| just | «I have just arrived.» |
| already | «She has already eaten.» |
| yet (negativa y pregunta) | «Have you finished yet?» |
| ever | «Have you ever been to London?» |
| never | «I have never seen snow.» |

## Present perfect vs pasado simple
Si dices **cuándo** pasó (yesterday, last year, in 2019), usa **pasado simple**:
~~~
I lost my keys yesterday.
I have lost my keys.
~~~
Si el periodo **sigue abierto** (this week, today, so far), usa present perfect: «I have seen three films this week».

## Been vs gone
«She has been to Paris» (fue y volvió). «She has gone to Paris» (está allí ahora).

## Present perfect continuous
**have / has been + -ing** enfatiza la duración: «I have been learning English for two years».`),
    clave: ['have/has + participio.', 'for = duración, since = momento de inicio.', 'Si das fecha concreta, usa pasado simple.'],
    practica: [],
  },
  {
    id: 'l-en-futuro', grupo: 'en-gram', min: 9, titulo: 'Hablar del futuro: will, going to y más',
    resumen: 'Cuándo usar will, going to, el presente continuo y el presente simple, y may/might.',
    cuerpo: md(`En inglés no hay un solo futuro: hay varias formas según la intención.

## Will
- **Decisión en el momento:** «The phone is ringing. I'll get it.»
- **Predicción o opinión:** «I think it will rain.»
- **Promesas y ofertas:** «I'll help you.»

## Going to
- **Plan ya decidido:** «I'm going to study medicine.»
- **Predicción con evidencia presente:** «Look at those clouds! It's going to rain.»

## Presente continuo
Para citas ya acordadas: «We are meeting Ana at 6 tomorrow.»

## Presente simple
Para horarios y calendarios: «The train leaves at 8.», «The course starts on Monday.»

## May / might
Posibilidad: «It might rain», «She may come». Equivale a quizás.

## Cláusulas de tiempo (no uses will después de when, if, as soon as)
~~~
I will call you when I arrive.
If it rains, we will stay at home.
~~~
No digas «when I will arrive».

## Resumen rápido
| Situación | Forma |
| Decido ahora | will |
| Lo tenía planeado | going to |
| Cita fija | presente continuo |
| Horario | presente simple |
| Quizás | may / might |`),
    clave: ['will = decisión del momento o predicción; going to = plan o evidencia.', 'Presente continuo para citas acordadas.', 'Después de when/if no se usa will.'],
    practica: [],
  },
];

for (const l of lecciones) l.practica = challenges.filter((c) => c.lesson === l.id).map((c) => c.id);

module.exports = { grupos, lecciones };
