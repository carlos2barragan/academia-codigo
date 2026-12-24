// Módulo "El manual básico" (ing-manual): un reto por lección. D(...) está explicado en challenges_ingles.js.
// Sigue los temas del "Manual básico para aprender inglés" de Hanna Jaff Bosdet, con ejercicios escritos para Forja.
module.exports = (D) => {
  D('ing-manual-1', 'ing-manual', 1, 'Números, colores, fechas y la hora', 'l-en-manual-1',
    'Escribe los números **con letras** y completa colores, días, meses y horas.',
    [
      ['Tengo quince lápices → I have ___ pencils.', 'fifteen'],
      ['Ella tiene cuarenta años → She is ___ years old.', 'forty'],
      ['El cielo es azul → The sky is ___.', 'blue'],
      ['Mi gato es blanco → My cat is ___.', 'white'],
      ['Hoy es miércoles → Today is ___.', 'Wednesday'],
      ['Mi cumpleaños es en enero → My birthday is in ___.', 'January'],
      ['Hace calor en verano → It is hot in ___.', 'summer || the summer'],
      ['Son las 3:15 → It is a quarter ___ three.', 'past || after'],
      ['Son las 7:45 → It is a quarter ___ eight.', 'to || till || of || before'],
      ['Traduce: ¿Qué hora es?', 'What time is it || What is the time', 'What time is it?'],
    ], { tip: '-teen es de 13 a 19 y -ty son las decenas. Con la hora: past suma minutos a la hora que pasó y to cuenta los que faltan.', learn: ['Números con letras', 'Días y meses con mayúscula', 'La hora con past y to'] });

  D('ing-manual-2', 'ing-manual', 1, 'Familia, profesiones y cuerpo', 'l-en-manual-2',
    'Presenta a la familia y nombra partes del cuerpo. Cuidado con los **plurales irregulares**.',
    [
      ['Mi tía es doctora → My ___ is a doctor.', 'aunt'],
      ['Tengo un hermano → I have one ___.', 'brother'],
      ['Mi abuelo es alto → My ___ is tall.', 'grandfather || grandpa || granddad'],
      ['Él es ingeniero → He is ___ engineer.', 'an'],
      ['Ella es periodista → She is a ___.', 'journalist || reporter'],
      ['Hay dos mujeres → There are two ___.', 'women || ladies'],
      ['Los niños están aquí → The ___ are here.', 'children || kids'],
      ['Me lavo las manos → I wash my ___.', 'hands'],
      ['Me cepillo los dientes → I brush my ___.', 'teeth'],
      ['Traduce: Mi hija es maestra.', 'My daughter is a teacher'],
    ], { tip: 'Delante de una profesión va a, o an si empieza por sonido de vocal. Y los plurales que cambian por dentro no llevan -s.', learn: ['La familia', 'A y an con las profesiones', 'Plurales irregulares: women, children, teeth'] });

  D('ing-manual-3', 'ing-manual', 1, 'Casa, ropa, comida y animales', 'l-en-manual-3',
    'Pon nombre a lo que te rodea y forma bien los **plurales**.',
    [
      ['Estoy en la cocina → I am in the ___.', 'kitchen'],
      ['Necesito una cuchara → I need a ___.', 'spoon'],
      ['Mis zapatos son nuevos → My ___ are new.', 'shoes'],
      ['Ella lleva un vestido → She is wearing a ___.', 'dress'],
      ['Estudio en la biblioteca → I study at the ___.', 'library'],
      ['Quiero pan con queso → I want bread and ___.', 'cheese'],
      ['Compro dos manzanas → I buy two ___.', 'apples'],
      ['Veo tres ovejas → I see three ___.', 'sheep'],
      ['Hay dos ratones → There are two ___.', 'mice'],
      ['Traduce: El perro está en el jardín. (jardín = garden)', 'The dog is in the garden'],
    ], { tip: 'Casi todos los plurales llevan -s. Unos cambian por dentro (mouse) y otros no cambian nada (sheep, fish).', learn: ['Cosas de casa, ropa y comida', 'Library no es librería', 'Plurales que cambian y plurales que no'] });

  D('ing-manual-4', 'ing-manual', 2, 'Artículos, pronombres y comparaciones', 'l-en-manual-4',
    'Elige el artículo por el **sonido**, el pronombre por su **lugar** en la frase y compara.',
    [
      ['Espera una hora → Wait ___ hour.', 'an || one'],
      ['Tengo un caballo → I have ___ horse.', 'a || one'],
      ['Este regalo es para ella → This gift is for ___.', 'her'],
      ['Ese libro es mío → That book is ___.', 'mine'],
      ['Nuestra casa es pequeña → ___ house is small.', 'our'],
      ['Esos zapatos son caros → ___ shoes are expensive.', 'those'],
      ['Mi carro es más viejo que el tuyo → My car is ___ than yours. (old)', 'older'],
      ['Este libro es más interesante → This book is ___. (interesting)', 'more interesting'],
      ['Ella es la mejor jugadora → She is the ___ player. (good)', 'best'],
      ['Traduce: Tengo dos zapatos negros.', 'I have two black shoes || I have got two black shoes'],
    ], { tip: 'Si detrás hay un nombre, usa my, your, our; si no hay nada, mine, yours, ours. El adjetivo va delante del nombre y sin -s.', learn: ['A y an según el sonido', 'Her, mine y our según su lugar', 'Comparar con -er, more y best'] });

  D('ing-manual-5', 'ing-manual', 2, 'Afirmar, negar y preguntar', 'l-en-manual-5',
    'Completa el auxiliar o el verbo. Después arma frases enteras: **auxiliar + sujeto + verbo base**.',
    [
      ['Ellos estaban en casa → They ___ at home.', 'were'],
      ['El perro ladra → The dog ___. (bark)', 'barks'],
      ['Él no corre → He ___ run.', 'does not'],
      ['No lo vimos → We ___ see it.', 'did not || could not'],
      ['Deberías descansar → You ___ rest. (consejo)', 'should || ought to'],
      ['Ella está trabajando → She is ___. (work)', 'working'],
      ['¿Dónde vives? → Where ___ you live?', 'do'],
      ['¿Te llamaron? → Did they ___ you? (call)', 'call'],
      ['Ordena las palabras: is / the / where / meeting', 'Where is the meeting'],
      ['Traduce: ¿Hablas español?', 'Do you speak Spanish || Can you speak Spanish'],
    ], { tip: 'Tras do, does, did, should o can, el verbo va sin -s, sin -ed y sin to. El auxiliar ya lleva el tiempo.', learn: ['Was y were', 'Negar con doesn\'t y didn\'t', 'Preguntar con do y did'] });

  D('ing-manual-6', 'ing-manual', 1, 'Frases para salir del paso', 'l-en-manual-6',
    'No entiendes, tienes hambre y perdiste el tren. Completa o traduce lo que dirías.',
    [
      ['Discúlpeme, ¿puede ayudarme? → Excuse me, can you ___ me?', 'help'],
      ['Hable más despacio, por favor → Please speak more ___.', 'slowly'],
      ['¿Cómo se deletrea? → How do you ___ it?', 'spell'],
      ['Tengo hambre → I ___ hungry.', 'am'],
      ['Tengo prisa → I am in a ___.', 'hurry || rush'],
      ['Perdí el tren → I ___ the train.', 'missed || have missed'],
      ['Olvidé mis llaves → I ___ my keys. (forget)', 'forgot || have forgotten'],
      ['Traduce: No entiendo.', 'I do not understand || I can not understand || I do not get it'],
      ['Traduce: Estoy perdido.', 'I am lost || I have got lost || I got lost'],
      ['Traduce: ¿Cómo se llama? (a una persona)', 'What is your name || What is his name || What is her name'],
    ], { tip: 'En inglés no "tienes" hambre ni prisa: estás así, con I am. Y perder un tren es miss, no lose.', learn: ['Pedir que repitan o vayan más despacio', 'I am con hambre, sed y prisa', 'Miss y lose'] });

  D('ing-manual-7', 'ing-manual', 2, 'De viaje: camino, aduana y hotel', 'l-en-manual-7',
    'Llegas a otra ciudad: compras el boleto, pasas la aduana, sigues los letreros y llegas al hotel.',
    [
      ['¿Cuánto cuesta un boleto a Boston? → How ___ is a ticket to Boston?', 'much'],
      ['¿Está ocupado este asiento? → Is this seat ___?', 'taken || occupied'],
      ['Dé vuelta a la derecha → Turn ___.', 'right || to the right'],
      ['No tengo nada que declarar → I have ___ to declare.', 'nothing'],
      ['Mi carro se descompuso → My car has broken ___.', 'down'],
      ['Letrero de salida: ___', 'exit || way out'],
      ['Letrero de peligro: ___', 'danger || warning'],
      ['Tengo una reservación → I have a ___.', 'reservation || booking'],
      ['Traduce (empieza con "How do I"): ¿Cómo llego al aeropuerto?', 'How do I get to the airport || How do I go to the airport'],
      ['Traduce (usa "for two nights"): Quiero un cuarto para dos noches.', '~^i (want|would like|need) a room for two nights( please)?$', 'I would like a room for two nights'],
    ], { tip: 'Llegar a un sitio es get to. En el hotel suena mejor I would like que I want.', learn: ['Boletos y direcciones', 'Los letreros más importantes', 'Pedir un cuarto'] });

  D('ing-manual-8', 'ing-manual', 2, 'Restaurante, compras y salud', 'l-en-manual-8',
    'Un día completo: comes, visitas un museo, compras ropa y terminas en la farmacia.',
    [
      ['Una mesa para tres, por favor → A ___ for three, please.', 'table'],
      ['No pedí esto → I did not ___ this.', 'order || ask for || request'],
      ['¿Está incluida la propina? → Is the ___ included?', 'tip || gratuity || service'],
      ['¿Todavía está abierto? → Is it still ___?', 'open'],
      ['¿Puedo probármelo? → May I ___ this on?', 'try'],
      ['Es demasiado corto → It is too ___.', 'short'],
      ['¿Puedo pagar con tarjeta? → Can I pay by ___?', 'card || credit card'],
      ['Me duele la espalda → My back ___.', 'hurts || aches || is hurting'],
      ['Traduce: La cuenta, por favor.', 'The check please || The bill please || Check please || Can I have the check please || Can I have the bill please', 'The check, please.'],
      ['Traduce (usa "a doctor"): Necesito un médico.', 'I need a doctor || I need to see a doctor'],
    ], { tip: 'Probarse ropa es try on, con la prenda en medio. El dolor: my + parte del cuerpo + hurts.', learn: ['Pedir y pagar', 'Comprar y probarte ropa', 'Decir qué te duele'] });

  D('ing-manual-9', 'ing-manual', 3, 'Proyecto del módulo: los verbos en acción', 'l-en-manual-9',
    'Cuenta un viaje usando el **pasado** o el **participio** de cada verbo. La pista entre paréntesis es la forma base.',
    [
      ['We ___ to the beach last summer. (go)', 'went'],
      ['We ___ at the hotel at noon. (arrive)', 'arrived'],
      ['I ___ a new hat at the market. (buy)', 'bought'],
      ['My sister ___ a long letter to our mother. (write)', 'wrote'],
      ['We ___ fish every night. (eat)', 'ate'],
      ['I have never ___ a dolphin before. (see)', 'seen'],
      ['He has ___ his passport. (forget)', 'forgotten || forgot'],
      ['Did you ___ your camera? (bring)', 'bring'],
      ['Traduce (usa "drink"): Bebimos agua.', 'We drank water || We drank some water'],
      ['Traduce: Ella ha roto el vaso.', 'She has broken the glass || She broke the glass'],
    ], { tip: 'Sin have, va el pasado (went). Con have o has, el participio (gone). Con did, la forma base (go).', learn: ['Pasado de regulares e irregulares', 'Participio con have y has', 'La base después de did'] });
};
