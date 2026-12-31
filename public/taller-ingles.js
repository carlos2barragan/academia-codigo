'use strict';

window.tallerIngles = [
  {
    id: "en-saludo",
    grupo: "A1",
    titulo: "Presentarte a un compañero",
    idea: "Usa I’m para decir quién eres. From indica origen y in, dónde vives. Devuelve la pregunta con And you?",
    ejemplo: [
      ["Hi, I’m Leo. What’s your name?","Hola, soy Leo. ¿Cómo te llamas?"],
      ["I’m Ana. Nice to meet you!","Soy Ana. ¡Mucho gusto!"],
      ["Nice to meet you too. Where are you from?","Igualmente. ¿De dónde eres?"],
      ["I’m from Peru, but I live in Cali.","Soy de Perú, pero vivo en Cali."]
    ],
    palabras: [
      ["Hi","Hola"],
      ["My name is","Me llamo"],
      ["Nice to meet you","Mucho gusto"],
      ["too","también"],
      ["Where are you from?","¿De dónde eres?"],
      ["I live in","Vivo en"],
      ["but","pero"],
      ["And you?","¿Y tú?"]
    ],
    pregunta: "¿Cómo preguntas por el origen de tu compañero?",
    opciones: ["Where do you live?","Where are you from?","What’s your name?"],
    correcta: 1,
    razon: "From apunta al origen. Live pregunta por la residencia y name por el nombre.",
    practica: "Di tu nombre, tu lugar de origen y dónde vives. Pregunta por la otra persona.",
    modelo: "I’m Eva. I’m from Mexico, but I live in Lima. And you? → Soy Eva. Soy de México, pero vivo en Lima. ¿Y tú?"
  },
  {
    id: "en-cafe",
    grupo: "A1",
    titulo: "Pedir algo en una cafetería",
    idea: "I’d like significa «quisiera». Usa a o an para una unidad y some para una cantidad sin precisar.",
    ejemplo: [
      ["What would you like?","¿Qué te gustaría pedir?"],
      ["I’d like an apple and some tea, please.","Quisiera una manzana y té, por favor."],
      ["For here or to go?","¿Para tomar aquí o para llevar?"],
      ["To go, please. How much is it?","Para llevar, por favor. ¿Cuánto cuesta?"]
    ],
    palabras: [
      ["I’d like","Quisiera"],
      ["an apple","una manzana"],
      ["some tea","algo de té"],
      ["please","por favor"],
      ["for here","para tomar aquí"],
      ["to go","para llevar"],
      ["How much is it?","¿Cuánto cuesta?"],
      ["the bill","la cuenta"]
    ],
    pregunta: "Pides un café para llevar. ¿Qué dices?",
    opciones: ["A coffee to go, please.","A coffee for here, please.","The bill, please."],
    correcta: 0,
    razon: "To go indica que te lo llevas. For here significa que te quedas y the bill pide la cuenta.",
    practica: "Pide un sándwich y agua para consumir allí.",
    modelo: "I’d like a sandwich and some water, please. For here. → Quisiera un sándwich y agua, por favor. Para tomar aquí."
  },
  {
    id: "en-hora",
    grupo: "A1",
    titulo: "Acordar una hora",
    idea: "Usa at para una hora y on para un día. En half past six, han pasado treinta minutos desde las seis.",
    ejemplo: [
      ["Are you free on Friday?","¿Estás libre el viernes?"],
      ["Yes. What time is the class?","Sí. ¿A qué hora es la clase?"],
      ["It starts at half past six.","Empieza a las seis y media."],
      ["Great! See you at six fifteen.","¡Genial! Nos vemos a las seis y cuarto."]
    ],
    palabras: [
      ["free","libre"],
      ["on Friday","el viernes"],
      ["What time?","¿A qué hora?"],
      ["class","clase"],
      ["start","empezar"],
      ["half past","y media"],
      ["a quarter past","y cuarto"],
      ["See you","Nos vemos"]
    ],
    pregunta: "La clase empieza a las 6:30. Quieres llegar quince minutos antes. ¿Qué propones?",
    opciones: ["At six thirty.","At six forty-five.","At a quarter past six."],
    correcta: 2,
    razon: "A quarter past six son las 6:15. Six thirty es la hora de inicio y six forty-five son las 6:45.",
    practica: "Pregunta si tu amigo está libre el martes a las ocho y media.",
    modelo: "Are you free on Tuesday at half past eight? → ¿Estás libre el martes a las ocho y media?"
  },
  {
    id: "en-calle",
    grupo: "A1",
    titulo: "Encontrar una dirección",
    idea: "Where’s equivale a Where is. Para dar instrucciones empieza por el verbo y usa then para el paso siguiente.",
    ejemplo: [
      ["Excuse me, where’s the bank?","Disculpe, ¿dónde está el banco?"],
      ["Go straight and then turn left.","Siga derecho y luego gire a la izquierda."],
      ["Is it next to the park?","¿Está al lado del parque?"],
      ["No, it’s across from the park.","No, está frente al parque."]
    ],
    palabras: [
      ["Excuse me","Disculpe"],
      ["bank","banco"],
      ["go straight","seguir derecho"],
      ["then","luego"],
      ["turn left","girar a la izquierda"],
      ["turn right","girar a la derecha"],
      ["next to","al lado de"],
      ["across from","enfrente de"]
    ],
    pregunta: "La tienda está al otro lado de la calle, frente al banco. ¿Cómo lo dices?",
    opciones: ["It’s next to the bank.","It’s across from the bank.","It’s in the bank."],
    correcta: 1,
    razon: "Across from sitúa los lugares frente a frente. Next to los pone juntos e in coloca la tienda dentro del banco.",
    practica: "Explica cómo llegar al parque girando a la derecha y menciona la escuela vecina.",
    modelo: "Go straight and turn right. The park is next to the school. → Sigue derecho y gira a la derecha. El parque está al lado de la escuela."
  },
  {
    id: "en-deletreo",
    grupo: "A1",
    titulo: "Pedir que repitan o deletreen",
    idea: "Si pierdes una palabra, pide una acción concreta. Repeat pide repetir el sonido y spell pide las letras.",
    ejemplo: [
      ["My last name is Reed.","Mi apellido es Reed."],
      ["Sorry, can you spell that?","Perdón, ¿puede deletrearlo?"],
      ["Sure. R-E-E-D.","Claro. R, E, E, D."],
      ["Thank you. Is this your email address?","Gracias. ¿Esta es su dirección de correo?"]
    ],
    palabras: [
      ["last name","apellido"],
      ["first name","nombre de pila"],
      ["Sorry","Perdón"],
      ["Can you repeat that?","¿Puede repetirlo?"],
      ["spell","deletrear"],
      ["more slowly","más despacio"],
      ["Sure","Claro"],
      ["email address","dirección de correo"]
    ],
    pregunta: "Escuchaste el nombre, pero necesitas saber qué letras lleva. ¿Qué pides?",
    opciones: ["Can you spell your first name?","Can you repeat your last name?","Is this your email address?"],
    correcta: 0,
    razon: "Spell pide letras y first name es el nombre de pila. La segunda pregunta pide repetir el apellido y la tercera confirma un correo.",
    practica: "Pide que repitan una dirección más despacio y da las gracias.",
    modelo: "Can you repeat the address more slowly, please? Thank you. → ¿Puede repetir la dirección más despacio, por favor? Gracias."
  },
  {
    id: "en-rutina",
    grupo: "A2",
    titulo: "Contar cómo cambia tu día",
    idea: "Para hábitos usa el presente simple con usually. Para una excepción de hoy usa am, is o are y el verbo en -ing.",
    ejemplo: [
      ["Do you usually walk to work?","¿Sueles ir al trabajo a pie?"],
      ["Yes, but I’m taking the bus today.","Sí, pero hoy voy en bus."],
      ["Why? Is it raining?","¿Por qué? ¿Está lloviendo?"],
      ["No, I’m running late.","No, voy con retraso."]
    ],
    palabras: [
      ["usually","normalmente"],
      ["walk to work","ir al trabajo a pie"],
      ["take the bus","tomar el bus"],
      ["today","hoy"],
      ["Why?","¿Por qué?"],
      ["rain","llover"],
      ["run late","ir con retraso"],
      ["on time","a tiempo"]
    ],
    pregunta: "Hoy trabajas en casa, aunque normalmente vas a la oficina. Elige la descripción precisa.",
    opciones: ["I always work from home.","I worked from home yesterday.","I’m working from home today."],
    correcta: 2,
    razon: "I’m working y today sitúan la excepción en el presente. Always significa siempre y yesterday se refiere a ayer.",
    practica: "Compara tu transporte habitual con el de hoy y da un motivo.",
    modelo: "I usually drive, but I’m walking today because it’s sunny. → Suelo conducir, pero hoy voy a pie porque hace sol."
  },
  {
    id: "en-fin-semana",
    grupo: "A2",
    titulo: "Contar cómo te fue",
    idea: "Did lleva el pasado en preguntas, así que el verbo principal queda en forma básica. En la respuesta afirmativa, go cambia a went.",
    ejemplo: [
      ["How was your weekend?","¿Cómo estuvo tu fin de semana?"],
      ["I went to the beach on Sunday.","Fui a la playa el domingo."],
      ["Did you go alone?","¿Fuiste sin compañía?"],
      ["No, I went with my cousins. We had fun!","No, fui con mis primos. ¡Nos divertimos!"]
    ],
    palabras: [
      ["weekend","fin de semana"],
      ["went","fui o fue"],
      ["beach","playa"],
      ["alone","a solas"],
      ["with","con"],
      ["cousins","primos o primas"],
      ["have fun","divertirse"],
      ["last night","anoche"]
    ],
    pregunta: "Pregunta si tu amiga fue a la fiesta anoche.",
    opciones: ["Did you went to the party last night?","Did you go to the party last night?","Do you go to parties?"],
    correcta: 1,
    razon: "Did ya señala el pasado y exige go. Did you went lo marca dos veces y Do you go pregunta por una costumbre.",
    practica: "Cuenta dónde fuiste ayer, con quién y cómo te fue.",
    modelo: "I went to the movies with my sister yesterday. We had fun. → Ayer fui al cine con mi hermana. Nos divertimos."
  },
  {
    id: "en-ropa",
    grupo: "A2",
    titulo: "Cambiar una prenda",
    idea: "Too más adjetivo indica exceso. Para pedir una talla mayor usa bigger o larger. El comparativo va antes del sustantivo.",
    ejemplo: [
      ["Can I try this shirt on?","¿Puedo probarme esta camisa?"],
      ["Of course. How does it fit?","Claro. ¿Cómo te queda?"],
      ["It’s too small. Do you have a bigger size?","Me queda muy pequeña. ¿Tienen una talla más grande?"],
      ["Yes, here you are.","Sí, aquí tienes."]
    ],
    palabras: [
      ["try on","probarse"],
      ["shirt","camisa"],
      ["fit","quedar de talla"],
      ["too small","demasiado pequeño"],
      ["bigger","más grande"],
      ["smaller","más pequeño"],
      ["size","talla"],
      ["Here you are","Aquí tienes"]
    ],
    pregunta: "La chaqueta te queda demasiado grande. Pide una más pequeña.",
    opciones: ["Do you have a smaller one?","Can I try a bigger one on?","How much is this one?"],
    correcta: 0,
    razon: "Smaller reduce la talla y one sustituye a jacket. Bigger pide una mayor y how much pregunta por el precio.",
    practica: "Explica que las botas son pequeñas y pide probarte unas más grandes.",
    modelo: "These boots are too small. Can I try a bigger pair on? → Estas botas me quedan pequeñas. ¿Puedo probarme un par más grande?"
  },
  {
    id: "en-invitacion",
    grupo: "A2",
    titulo: "Rechazar una invitación con amabilidad",
    idea: "I’d love to expresa interés. Después de but puedes explicar por qué no puedes. How about más día o actividad en -ing ofrece otra posibilidad.",
    ejemplo: [
      ["Would you like to have lunch tomorrow?","¿Te gustaría almorzar mañana?"],
      ["I’d love to, but I have to work.","Me encantaría, pero tengo que trabajar."],
      ["How about meeting on Saturday?","¿Qué tal si nos vemos el sábado?"],
      ["That works for me!","¡Me queda bien!"]
    ],
    palabras: [
      ["Would you like to…?","¿Te gustaría…?"],
      ["have lunch","almorzar"],
      ["tomorrow","mañana"],
      ["I’d love to","Me encantaría"],
      ["have to","tener que"],
      ["How about…?","¿Qué tal…?"],
      ["meet","verse"],
      ["That works for me","Me queda bien"]
    ],
    pregunta: "No puedes ir esta noche. ¿Qué respuesta ofrece otro plan?",
    opciones: ["Sure, see you tonight.","I can’t tonight, but how about Sunday?","I’m busy tonight. Sorry!"],
    correcta: 1,
    razon: "How about Sunday propone el domingo. Sure acepta la cita de hoy y la disculpa por estar ocupado no ofrece otra fecha.",
    practica: "Rechaza un café el lunes y propón el martes.",
    modelo: "I’d love to, but I’m busy on Monday. How about Tuesday? → Me encantaría, pero el lunes estoy ocupado. ¿Qué tal el martes?"
  },
  {
    id: "en-hotel",
    grupo: "A2",
    titulo: "Resolver un problema en el hotel",
    idea: "There is presenta una cosa y there are varias. Usa there isn’t o there aren’t para explicar qué falta. Por teléfono, could you suaviza la petición.",
    ejemplo: [
      ["Hello, I’m in room twelve. There aren’t any towels.","Hola, estoy en la habitación doce. No hay toallas."],
      ["I’m sorry. How many do you need?","Lo siento. ¿Cuántas necesita?"],
      ["Could you bring us two, please?","¿Podría traernos dos, por favor?"],
      ["Sure, I’ll be there in five minutes.","Claro, estaré allí en cinco minutos."]
    ],
    palabras: [
      ["room","habitación"],
      ["towel","toalla"],
      ["There aren’t any","No hay"],
      ["How many?","¿Cuántos?"],
      ["need","necesitar"],
      ["bring us","traernos"],
      ["I’ll be there","Estaré allí"],
      ["in five minutes","dentro de cinco minutos"]
    ],
    pregunta: "En tu habitación falta una almohada. ¿Qué frase usa el singular correctamente?",
    opciones: ["There aren’t any pillows.","There isn’t two pillows.","There isn’t a pillow."],
    correcta: 2,
    razon: "A pillow es singular y concuerda con isn’t. La primera habla en plural y la segunda mezcla singular con two pillows.",
    practica: "Llama desde la habitación ocho y pide dos mantas.",
    modelo: "Hi, I’m in room eight. Could you bring us two blankets? → Hola, estoy en la habitación ocho. ¿Podría traernos dos mantas?"
  },
  {
    id: "en-experiencia",
    grupo: "B1",
    titulo: "Hablar de experiencia laboral",
    idea: "Have you ever pregunta por experiencias sin fecha. Al pasar a un momento concreto cambia al pasado simple. Since señala el inicio y for la duración.",
    ejemplo: [
      ["Have you ever worked remotely?","¿Has trabajado a distancia alguna vez?"],
      ["Yes, I’ve worked from home for two years.","Sí, llevo dos años trabajando desde casa."],
      ["When did you start your current job?","¿Cuándo empezaste tu trabajo actual?"],
      ["I joined the team last March.","Me uní al equipo en marzo pasado."]
    ],
    palabras: [
      ["ever","alguna vez"],
      ["remotely","a distancia"],
      ["for two years","desde hace dos años"],
      ["since March","desde marzo"],
      ["current job","trabajo actual"],
      ["join the team","unirse al equipo"],
      ["so far","hasta ahora"],
      ["full-time","a tiempo completo"]
    ],
    pregunta: "Aún trabajas allí. ¿Cómo expresas la duración de tres años?",
    opciones: ["I’ve worked here for three years.","I’ve worked here since three years.","I worked here three years ago."],
    correcta: 0,
    razon: "For introduce un periodo. Since necesita el punto de partida. Three years ago ubica algo hace tres años sin indicar continuidad.",
    practica: "Cuenta cuánto llevas estudiando inglés y cuándo empezaste a practicar con alguien.",
    modelo: "I’ve studied English for a year. I started practising with Leo in May. → Llevo un año estudiando inglés. Empecé a practicar con Leo en mayo."
  },
  {
    id: "en-paquete",
    grupo: "B1",
    titulo: "Reclamar un pedido",
    idea: "Explica el problema con una fecha. Yet al final de una negativa indica que todavía esperas algo. Could you check pide una actuación concreta.",
    ejemplo: [
      ["My order was due on Monday, but it hasn’t arrived yet.","Mi pedido debía llegar el lunes, pero todavía no ha llegado."],
      ["Could you give me the tracking number?","¿Me podría dar el número de seguimiento?"],
      ["It’s 501. Could you check where it is?","Es el 501. ¿Podría verificar dónde está?"],
      ["It’s still in transit. I’ll call you back this afternoon.","Sigue en camino. Le devolveré la llamada esta tarde."]
    ],
    palabras: [
      ["order","pedido"],
      ["was due","debía llegar"],
      ["yet","todavía"],
      ["tracking number","número de seguimiento"],
      ["check","verificar"],
      ["in transit","en camino"],
      ["call back","devolver la llamada"],
      ["refund","reembolso"]
    ],
    pregunta: "¿Qué pregunta indirecta está bien ordenada y pide una fecha de llegada?",
    opciones: ["Could you tell me when will it arrive?","Could you tell me where it is?","Could you tell me when it will arrive?"],
    correcta: 2,
    razon: "Después de could you tell me, el sujeto it va antes de will. Where pide ubicación y when pide tiempo.",
    practica: "Tu paquete debía llegar ayer. Explica la situación y pide una fecha.",
    modelo: "My parcel was due yesterday. Could you tell me when it will arrive? → Mi paquete debía llegar ayer. ¿Podría decirme cuándo llegará?"
  },
  {
    id: "en-consejo",
    grupo: "B1",
    titulo: "Ayudar a un amigo indeciso",
    idea: "If I were you abre un consejo desde la perspectiva del otro. I’d significa I would y va seguido de un verbo en forma básica.",
    ejemplo: [
      ["I’m thinking of changing jobs, but I’m nervous.","Estoy pensando en cambiar de trabajo, pero me da miedo."],
      ["What worries you most?","¿Qué te preocupa más?"],
      ["I might have to move away.","Quizá tenga que mudarme lejos."],
      ["If I were you, I’d ask about remote work first.","En tu lugar preguntaría primero por el trabajo a distancia."]
    ],
    palabras: [
      ["think of doing","pensar en hacer"],
      ["change jobs","cambiar de trabajo"],
      ["nervous","nervioso"],
      ["worry","preocupar"],
      ["might","quizá"],
      ["move away","mudarse lejos"],
      ["If I were you","En tu lugar"],
      ["ask about","preguntar por"]
    ],
    pregunta: "¿Cómo aconsejas a alguien que compare dos ofertas sin darle una orden?",
    opciones: ["You must take the first offer.","If I were you, I’d compare both offers.","I compared both offers."],
    correcta: 1,
    razon: "I’d compare plantea una sugerencia. Must expresa obligación y I compared relata una acción pasada.",
    practica: "Recomienda hablar con un colega antes de tomar una decisión.",
    modelo: "If I were you, I’d talk to a colleague before deciding. → En tu lugar hablaría con un colega antes de decidir."
  },
  {
    id: "en-averia",
    grupo: "B1",
    titulo: "Explicar una interrupción",
    idea: "Combina was o were más -ing para la acción que estaba en marcha con pasado simple para el suceso que la interrumpió.",
    ejemplo: [
      ["What happened during the call?","¿Qué pasó durante la llamada?"],
      ["I was sharing my screen when the connection dropped.","Estaba compartiendo mi pantalla cuando se cortó la conexión."],
      ["Did you manage to get back in?","¿Lograste volver a entrar?"],
      ["Yes, but I missed the last question.","Sí, pero me perdí la última pregunta."]
    ],
    palabras: [
      ["during","durante"],
      ["share my screen","compartir mi pantalla"],
      ["connection","conexión"],
      ["drop","cortarse"],
      ["manage to","lograr"],
      ["get back in","volver a entrar"],
      ["miss","perderse"],
      ["last question","última pregunta"]
    ],
    pregunta: "Estabas escribiendo cuando se apagó el portátil. ¿Qué ocurrió primero en la frase correcta?",
    opciones: ["I shut down the laptop before writing.","I started writing after it shut down.","I was typing when the laptop shut down."],
    correcta: 2,
    razon: "Was typing muestra la acción en curso. Before writing y after it shut down colocan la escritura después del apagado.",
    practica: "Cuenta qué estabas haciendo cuando sonó el teléfono y cómo reaccionaste.",
    modelo: "I was cooking when the phone rang, so I turned the stove off. → Estaba cocinando cuando sonó el teléfono, así que apagué la estufa."
  },
  {
    id: "en-acuerdo",
    grupo: "B1",
    titulo: "Llegar a un acuerdo en casa",
    idea: "Usa because para justificar una preferencia y la estructura if + presente, will + verbo para una consecuencia futura posible.",
    ejemplo: [
      ["Could we move the desk? I need more light.","¿Podríamos mover el escritorio? Necesito más luz."],
      ["If we put it by the window, it’ll block the door.","Si lo ponemos junto a la ventana, bloqueará la puerta."],
      ["What if we move the shelf instead?","¿Y si movemos la estantería en su lugar?"],
      ["That’ll work. I’ll help you after dinner.","Eso servirá. Te ayudaré después de cenar."]
    ],
    palabras: [
      ["desk","escritorio"],
      ["light","luz"],
      ["by the window","junto a la ventana"],
      ["block","bloquear"],
      ["What if…?","¿Y si…?"],
      ["shelf","estante"],
      ["instead","en su lugar"],
      ["after dinner","después de cenar"]
    ],
    pregunta: "¿Cómo ofreces ayuda futura si la otra persona consigue una caja?",
    opciones: ["If you find a box, I’ll help you pack.","If you will find a box, I helped you pack.","If I find a box, you’ll help me pack."],
    correcta: 0,
    razon: "Find va en presente y I’ll help anuncia tu ayuda. La segunda mezcla futuro y pasado. La tercera intercambia los papeles.",
    practica: "Ofrece preparar la cena si la otra persona compra los ingredientes.",
    modelo: "If you buy the ingredients, I’ll make dinner. → Si compras los ingredientes, prepararé la cena."
  },
  {
    id: "en-plazo",
    grupo: "B2",
    titulo: "Renegociar un plazo",
    idea: "By marca el límite para terminar. Until indica hasta cuándo continúa una acción. Ofrece una entrega parcial y una fecha concreta para el resto.",
    ejemplo: [
      ["Can we still meet Friday’s deadline?","¿Aún podemos cumplir el plazo del viernes?"],
      ["We’re behind schedule, but the draft is ready.","Vamos con retraso, pero el borrador está listo."],
      ["Could you send it by noon?","¿Podrías enviarlo a más tardar al mediodía?"],
      ["Yes. I’ll keep working on the figures until five.","Sí. Seguiré trabajando en las cifras hasta las cinco."]
    ],
    palabras: [
      ["meet a deadline","cumplir un plazo"],
      ["behind schedule","con retraso"],
      ["draft","borrador"],
      ["by noon","a más tardar al mediodía"],
      ["keep working","seguir trabajando"],
      ["figures","cifras"],
      ["until five","hasta las cinco"],
      ["the rest","el resto"]
    ],
    pregunta: "El informe debe llegar el lunes como máximo. ¿Qué compromiso lo garantiza?",
    opciones: ["I’ll work on it until Monday.","I’ll send it by Monday.","I’ll start it on Monday."],
    correcta: 1,
    razon: "Send it by Monday fija una entrega. Work until solo delimita el trabajo y start indica cuándo comienza.",
    practica: "Propón entregar hoy un resumen y el viernes como máximo los datos completos.",
    modelo: "I can send a summary today and the full data by Friday. → Puedo enviar un resumen hoy y los datos completos a más tardar el viernes."
  },
  {
    id: "en-reunion",
    grupo: "B2",
    titulo: "Discrepar en una reunión",
    idea: "I see your point reconoce una razón ajena. That said introduce una reserva. Termina con una propuesta verificable para que el debate avance.",
    ejemplo: [
      ["Let’s remove the tutorial to save time.","Eliminemos el tutorial para ahorrar tiempo."],
      ["I see your point. That said, new users may struggle.","Entiendo tu postura. Dicho esto, los usuarios nuevos podrían tener dificultades."],
      ["What would you suggest?","¿Qué propondrías?"],
      ["How about testing a shorter version first?","¿Qué tal si probamos primero una versión más corta?"]
    ],
    palabras: [
      ["remove","eliminar"],
      ["save time","ahorrar tiempo"],
      ["I see your point","Entiendo tu postura"],
      ["That said","Dicho esto"],
      ["struggle","tener dificultades"],
      ["suggest","proponer"],
      ["shorter","más corto"],
      ["try out","probar"]
    ],
    pregunta: "Quieres reconocer el ahorro y cuestionar la calidad. ¿Qué frase hace ambas cosas?",
    opciones: ["It’s cheaper, but will it meet our standards?","It won’t save us anything.","It’s cheaper, so let’s go ahead."],
    correcta: 0,
    razon: "But contrapone ahorro y calidad. La segunda niega el ahorro y la tercera lo acepta sin revisar la calidad.",
    practica: "Reconoce una ventaja, expresa una duda y propone una prueba.",
    modelo: "It’s faster, but is it reliable? Let’s test it for a week. → Es más rápido, pero ¿es fiable? Probémoslo durante una semana."
  },
  {
    id: "en-entrevista",
    grupo: "B2",
    titulo: "Contar un logro en una entrevista",
    idea: "Presenta el problema, tu intervención y un resultado medible. By indica cuánto cambió algo. To indica el valor final.",
    ejemplo: [
      ["Tell me about a process you improved.","Cuéntame sobre un proceso que mejoraste."],
      ["Customers used to wait ten minutes for a reply.","Los clientes solían esperar diez minutos por una respuesta."],
      ["What did you change?","¿Qué cambiaste?"],
      ["I wrote templates that cut the wait by four minutes.","Redacté plantillas que redujeron la espera en cuatro minutos."]
    ],
    palabras: [
      ["improve","mejorar"],
      ["used to","solía"],
      ["reply","respuesta"],
      ["template","plantilla"],
      ["cut the wait","reducir la espera"],
      ["by four minutes","en cuatro minutos"],
      ["down to six","hasta llegar a seis"],
      ["outcome","resultado"]
    ],
    pregunta: "Las esperas bajaron de diez a seis minutos. Elige la forma que expresa el valor final.",
    opciones: ["We cut the wait by six minutes.","We cut the wait to four minutes.","We cut the wait to six minutes."],
    correcta: 2,
    razon: "To six señala el resultado. By six y to four dejan la espera en cuatro minutos.",
    practica: "Explica cómo redujiste de ocho horas a cinco una tarea y expresa la diferencia.",
    modelo: "I automated the checks and cut processing time by three hours. → Automaticé las verificaciones y reduje el tiempo de procesamiento en tres horas."
  },
  {
    id: "en-incidente",
    grupo: "B2",
    titulo: "Reconstruir lo que salió mal",
    idea: "Usa had más participio para una acción anterior a otra pasada. Para imaginar un desenlace distinto combina if + had + participio con would have + participio.",
    ejemplo: [
      ["Why did we miss the train?","¿Por qué perdimos el tren?"],
      ["The platform had changed before we arrived.","El andén había cambiado antes de que llegáramos."],
      ["Did anyone check the board?","¿Alguien miró el tablero?"],
      ["No. If we’d checked it, we would have caught the train.","No. Si lo hubiéramos mirado, habríamos alcanzado el tren."]
    ],
    palabras: [
      ["miss the train","perder el tren"],
      ["platform","andén"],
      ["board","tablero de información"],
      ["arrive","llegar"],
      ["catch the train","alcanzar el tren"],
      ["by the time","para cuando"],
      ["had changed","había cambiado"],
      ["would have","habría"]
    ],
    pregunta: "¿Cuál expresa un pasado alternativo a «salimos tarde y perdimos el vuelo»?",
    opciones: ["If we leave earlier, we’ll catch it.","If we’d left earlier, we would have caught it.","We left early and caught it."],
    correcta: 1,
    razon: "We’d left equivale a we had left. La primera plantea una posibilidad futura y la tercera afirma que sí llegaron a tiempo.",
    practica: "Imagina que revisar la dirección te habría evitado un desvío.",
    modelo: "If I’d checked the address, I would have avoided the detour. → Si hubiera revisado la dirección, habría evitado el desvío."
  },
  {
    id: "en-limites",
    grupo: "B2",
    titulo: "Poner límites sin cortar la conversación",
    idea: "I’m afraid suaviza una negativa. Unless equivale a «a menos que» y permite especificar bajo qué condición cambiaría tu respuesta.",
    ejemplo: [
      ["Could you take on another project?","¿Podrías asumir otro proyecto?"],
      ["I’m afraid I can’t unless we move the deadline.","Me temo que no puedo a menos que cambiemos el plazo."],
      ["Would an extra week make a difference?","¿Serviría una semana adicional?"],
      ["Yes, provided I can hand over the support tasks.","Sí, siempre que pueda transferir las tareas de soporte."]
    ],
    palabras: [
      ["take on","asumir"],
      ["I’m afraid","me temo que"],
      ["unless","a menos que"],
      ["move the deadline","cambiar el plazo"],
      ["extra week","semana adicional"],
      ["make a difference","marcar una diferencia"],
      ["provided","siempre que"],
      ["hand over","transferir"]
    ],
    pregunta: "Solo aceptarás si te dan apoyo. ¿Cómo lo dices?",
    opciones: ["I can do it provided I get support.","I can do it unless I get support.","I can do it even without support."],
    correcta: 0,
    razon: "Provided introduce la condición necesaria. Unless invierte el sentido y even without acepta trabajar sin ayuda.",
    practica: "Acepta cubrir un turno con la condición de salir antes el viernes.",
    modelo: "I can cover your shift provided I can leave early on Friday. → Puedo cubrir tu turno siempre que pueda salir temprano el viernes."
  },
  {
    id: "en-subtexto",
    grupo: "C1",
    titulo: "Interpretar una reserva implícita",
    idea: "Una valoración positiva puede limitarse a una sola dimensión. Escucha qué queda fuera del elogio. I’m not entirely convinced suele expresar una objeción real de forma cortés.",
    ejemplo: [
      ["What did you make of the proposal?","¿Qué te pareció la propuesta?"],
      ["It’s ambitious, I’ll give you that.","Es ambiciosa, eso te lo concedo."],
      ["You sound as though you have reservations.","Parece que tienes reservas."],
      ["I’m not entirely convinced the timeline is realistic.","No me convence del todo que el calendario sea realista."]
    ],
    palabras: [
      ["What did you make of…?","¿Qué te pareció…?"],
      ["ambitious","ambicioso"],
      ["I’ll give you that","eso te lo concedo"],
      ["as though","como si"],
      ["have reservations","tener reservas"],
      ["not entirely convinced","no del todo convencido"],
      ["timeline","calendario previsto"],
      ["feasible","viable"]
    ],
    pregunta: "¿Qué conclusión está respaldada por el diálogo sin atribuir una decisión que nadie tomó?",
    opciones: ["The proposal has been ruled out altogether.","The timeline has been approved in principle.","The speaker questions the schedule while acknowledging the ambition."],
    correcta: 2,
    razon: "Questions expresa dudas sobre el calendario y acknowledging conserva el elogio. Ruled out significa descartado y approved in principle implica una aprobación que nadie dio.",
    practica: "Responde a un elogio ambiguo e invita a precisar la objeción sin dar por hecho que hubo un rechazo.",
    modelo: "I sense some hesitation. Which assumptions would you like us to revisit? → Percibo cierta vacilación. ¿Qué supuestos quisieras que revisáramos?"
  },
  {
    id: "en-evidencia",
    grupo: "C1",
    titulo: "Separar indicios de conclusiones",
    idea: "Sugiere una interpretación con suggests o is consistent with. Si faltan datos, precisa qué otra causa sigue siendo posible. Un cambio posterior a otro no basta para atribuirle causalidad.",
    ejemplo: [
      ["Sign-ups rose after the redesign. Can we claim credit?","Aumentaron los registros tras el rediseño. ¿Podemos atribuirnos el mérito?"],
      ["The timing is suggestive, but the campaign ran concurrently.","Las fechas apuntan en esa dirección, pero la campaña se hizo al mismo tiempo."],
      ["So what can we safely say?","Entonces, ¿qué podemos afirmar con confianza?"],
      ["The figures are consistent with an improvement, though we can’t isolate its cause.","Las cifras son compatibles con una mejora, aunque no podemos aislar su causa."]
    ],
    palabras: [
      ["sign-ups","registros"],
      ["claim credit","atribuirse el mérito"],
      ["timing","coincidencia temporal"],
      ["suggestive","indicativo"],
      ["concurrently","simultáneamente"],
      ["consistent with","compatible con"],
      ["isolate a cause","aislar una causa"],
      ["rule out","descartar"]
    ],
    pregunta: "La campaña coincidió con el rediseño. ¿Qué titular respeta los límites de la evidencia?",
    opciones: ["Redesign alone drives growth.","Sign-ups rise amid overlapping changes.","Campaign has no bearing on sign-ups."],
    correcta: 1,
    razon: "Amid sitúa el aumento durante cambios simultáneos. Alone atribuye una causa exclusiva y has no bearing descarta la influencia de la campaña sin pruebas.",
    practica: "Resume una caída de errores después de dos cambios simultáneos y pide una comparación.",
    modelo: "Errors fell, but neither change can be singled out. Could we compare the two separately? → Los errores bajaron, pero no podemos atribuirlo a un cambio concreto. ¿Podríamos comparar ambos por separado?"
  },
  {
    id: "en-registro",
    grupo: "C1",
    titulo: "Adaptar una petición al destinatario",
    idea: "Entre colegas, a heads-up es un aviso informal. En una carta a un proveedor nuevo conviene explicitar el motivo y el plazo. Would appreciate it if you could permite pedir sin dar una orden.",
    ejemplo: [
      ["Can you give the supplier a heads-up?","¿Puedes avisarle al proveedor?"],
      ["It’s our first contact. I’d rather put it in writing.","Es nuestro primer contacto. Prefiero dejarlo por escrito."],
      ["How would you phrase it?","¿Cómo lo formularías?"],
      ["We’d appreciate it if you could confirm availability by Friday so we can arrange delivery.","Les agradeceríamos que confirmaran la disponibilidad a más tardar el viernes para organizar la entrega."]
    ],
    palabras: [
      ["a heads-up","un aviso previo"],
      ["supplier","proveedor"],
      ["I’d rather","preferiría"],
      ["in writing","por escrito"],
      ["phrase","formular"],
      ["We’d appreciate it","Lo agradeceríamos"],
      ["availability","disponibilidad"],
      ["arrange delivery","organizar la entrega"]
    ],
    pregunta: "Necesitas una respuesta antes del mediodía de un proveedor nuevo. ¿Qué cierre conserva cortesía y precisión?",
    opciones: ["Could you confirm before noon so we can book transport?","Give us a shout whenever you get a sec.","We would be grateful for a response in due course."],
    correcta: 0,
    razon: "La primera concreta el límite y su motivo. Give us a shout es muy informal y whenever deja el plazo abierto. In due course es formal, pero no fija una hora.",
    practica: "Reescribe «Send me the quote ASAP» con fecha, motivo y tono profesional.",
    modelo: "Could you send the quote by Wednesday so we can finalise the budget? → ¿Podría enviarnos la cotización a más tardar el miércoles para cerrar el presupuesto?"
  },
  {
    id: "en-mediacion",
    grupo: "C1",
    titulo: "Mediar entre posiciones opuestas",
    idea: "Resume el interés de cada parte antes de buscar una salida. Whereas contrasta posturas. Would you be open to más verbo en -ing invita a negociar sin presumir acuerdo.",
    ejemplo: [
      ["Support wants a delay, whereas sales wants to launch today.","Soporte quiere aplazar el lanzamiento, mientras que ventas quiere lanzar hoy."],
      ["What’s at stake for each team?","¿Qué está en juego para cada equipo?"],
      ["Support fears a backlog. Sales has made commitments to clients.","Soporte teme que se acumulen solicitudes. Ventas ha hecho compromisos con los clientes."],
      ["Would both teams be open to rolling it out in stages?","¿Estarían ambos equipos dispuestos a lanzarlo por etapas?"]
    ],
    palabras: [
      ["whereas","mientras que"],
      ["delay","aplazamiento"],
      ["at stake","en juego"],
      ["backlog","trabajo pendiente acumulado"],
      ["commitment","compromiso"],
      ["be open to","estar dispuesto a"],
      ["roll out","implementar gradualmente"],
      ["in stages","por etapas"]
    ],
    pregunta: "¿Qué intervención comprueba si una solución sirve a ambos grupos sin darla por acordada?",
    opciones: ["We’ve settled on a phased launch, then.","Sales will simply have to back down.","Would a limited launch ease the workload and honour our commitments?"],
    correcta: 2,
    razon: "Would plantea una posibilidad y menciona las dos necesidades. Settled on presupone un acuerdo. Back down exige que una sola parte ceda.",
    practica: "Un grupo necesita rapidez y otro exige una revisión. Formula una propuesta que atienda ambos intereses.",
    modelo: "Could we review the urgent items first and defer the rest without skipping any checks? → ¿Podríamos revisar primero lo urgente y aplazar el resto sin omitir ninguna verificación?"
  },
  {
    id: "en-replica",
    grupo: "C1",
    titulo: "Defender una postura bajo presión",
    idea: "Concede un argumento con Granted y delimita su alcance. Para enfatizar una condición al inicio, Only if va seguido de la condición en orden normal y después viene la inversión en la oración principal.",
    ejemplo: [
      ["Isn’t a longer trial just a way to put off a decision?","¿Acaso alargar la prueba no es solo una manera de aplazar la decisión?"],
      ["Granted, it would cost more. But we’ve only tested weekdays.","Es cierto que costaría más. Pero solo hemos probado días laborables."],
      ["Why should weekends matter?","¿Por qué habrían de importar los fines de semana?"],
      ["Only if we include weekends can we assess peak demand.","Solo si incluimos los fines de semana podremos evaluar la demanda máxima."]
    ],
    palabras: [
      ["trial","periodo de prueba"],
      ["put off","aplazar"],
      ["Granted","hay que reconocerlo"],
      ["weekdays","días entre semana"],
      ["Only if","solo si"],
      ["assess","evaluar"],
      ["peak demand","demanda máxima"],
      ["draw a conclusion","sacar una conclusión"]
    ],
    pregunta: "Quieres destacar que hacen falta más datos. ¿Cuál mantiene la inversión correcta tras la condición inicial?",
    opciones: ["Only if we gather more data we can draw a conclusion.","Only if we gather more data can we draw a conclusion.","Only if do we gather more data we can draw a conclusion."],
    correcta: 1,
    razon: "La condición conserva we gather. En la oración principal can precede a we. La primera opción omite la inversión y la tercera la coloca en la condición.",
    practica: "Concede que una encuesta es cara y defiende la necesidad de incluir a usuarios nuevos.",
    modelo: "Granted, the survey is costly. Only if we include new users can we spot barriers to entry. → Es cierto que la encuesta es costosa. Solo si incluimos a usuarios nuevos podremos detectar barreras de entrada."
  }
];
