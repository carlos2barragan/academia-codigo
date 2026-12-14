// Inglés para niños: diez mundos. Cada uno tiene diez palabras con su dibujo y un cuento animado.
// Palabra: [inglés, español, dibujo, frase de ejemplo]. Escena del cuento: [dibujos, frase en inglés, en español].
const M = (id, nombre, en, dibujo, color, palabras, cuento) => ({
  id, nombre, en, dibujo, color,
  palabras: palabras.map(([ingles, es, d, frase]) => ({ id: `${id}:${ingles}`, en: ingles, es, dibujo: d, frase })),
  cuento: cuento.map(([d, ingles, es]) => ({ dibujo: d, en: ingles, es })),
});

const MUNDOS = [
  M('animales', 'La selva de los animales', 'Animals', '🦁', '#34D399', [
    ['dog', 'perro', '🐶', 'The dog is happy.'], ['cat', 'gato', '🐱', 'The cat is small.'],
    ['lion', 'león', '🦁', 'The lion is big.'], ['fish', 'pez', '🐟', 'The fish can swim.'],
    ['bird', 'pájaro', '🐦', 'The bird can fly.'], ['horse', 'caballo', '🐴', 'The horse runs fast.'],
    ['cow', 'vaca', '🐮', 'The cow eats grass.'], ['frog', 'rana', '🐸', 'The frog is green.'],
    ['monkey', 'mono', '🐵', 'The monkey is funny.'], ['rabbit', 'conejo', '🐰', 'The rabbit can jump.'],
  ], [
    ['🐶🌳', 'Max the dog is in the park.', 'Max, el perro, está en el parque.'],
    ['🐶🐱', 'He sees a cat. The cat is small.', 'Él ve un gato. El gato es pequeño.'],
    ['🐱🌲', 'The cat is up in a tree!', '¡El gato está arriba en un árbol!'],
    ['🐵🌲', 'A monkey wants to help.', 'Un mono quiere ayudar.'],
    ['🐵🐱🐶', 'Now they are all friends.', 'Ahora todos son amigos.'],
  ]),
  M('colores', 'El valle de los colores', 'Colors', '🎨', '#F472B6', [
    ['red', 'rojo', '🔴', 'The apple is red.'], ['blue', 'azul', '🔵', 'The sky is blue.'],
    ['green', 'verde', '🟢', 'The grass is green.'], ['yellow', 'amarillo', '🟡', 'The sun is yellow.'],
    ['orange', 'naranja', '🟠', 'The carrot is orange.'], ['purple', 'morado', '🟣', 'The grape is purple.'],
    ['black', 'negro', '⚫', 'The night is black.'], ['white', 'blanco', '⚪', 'The snow is white.'],
    ['brown', 'café', '🟤', 'The bear is brown.'], ['pink', 'rosado', '🌸', 'The flower is pink.'],
  ], [
    ['⚪🖼️', 'Lucy has a white paper.', 'Lucy tiene un papel blanco.'],
    ['🟡☀️', 'She paints a yellow sun.', 'Ella pinta un sol amarillo.'],
    ['🔵🌤️', 'Then she paints a blue sky.', 'Después pinta un cielo azul.'],
    ['🟢🌿', 'She paints green grass.', 'Ella pinta pasto verde.'],
    ['🌈', 'Look! A beautiful picture!', '¡Mira! ¡Un dibujo hermoso!'],
  ]),
  M('numeros', 'La torre de los números', 'Numbers', '🔢', '#60A5FA', [
    ['one', 'uno', '1️⃣', 'I have one nose.'], ['two', 'dos', '2️⃣', 'I have two hands.'],
    ['three', 'tres', '3️⃣', 'I see three birds.'], ['four', 'cuatro', '4️⃣', 'A dog has four legs.'],
    ['five', 'cinco', '5️⃣', 'My hand has five fingers.'], ['six', 'seis', '6️⃣', 'I am six years old.'],
    ['seven', 'siete', '7️⃣', 'A week has seven days.'], ['eight', 'ocho', '8️⃣', 'A spider has eight legs.'],
    ['nine', 'nueve', '9️⃣', 'I have nine pencils.'], ['ten', 'diez', '🔟', 'I can count to ten.'],
  ], [
    ['🎂', "It is Tom's birthday.", 'Es el cumpleaños de Tom.'],
    ['7️⃣🕯️', 'He is seven years old.', 'Él tiene siete años.'],
    ['🎈🎈🎈', 'He has three balloons.', 'Tiene tres globos.'],
    ['🎁🎁', 'He gets two presents.', 'Recibe dos regalos.'],
    ['🎉', 'One, two, three: happy birthday!', 'Uno, dos, tres: ¡feliz cumpleaños!'],
  ]),
  M('familia', 'La casa de la familia', 'Family', '👨‍👩‍👧', '#FB923C', [
    ['mother', 'mamá', '👩', 'My mother is kind.'], ['father', 'papá', '👨', 'My father can cook.'],
    ['sister', 'hermana', '👧', 'My sister likes music.'], ['brother', 'hermano', '👦', 'My brother plays football.'],
    ['baby', 'bebé', '👶', 'The baby is sleeping.'], ['grandmother', 'abuela', '👵', 'My grandmother tells stories.'],
    ['grandfather', 'abuelo', '👴', 'My grandfather is funny.'], ['family', 'familia', '👨‍👩‍👧‍👦', 'I love my family.'],
    ['friend', 'amigo', '🤝', 'He is my friend.'], ['love', 'amor', '❤️', 'I love you.'],
  ], [
    ['👧🏠', 'This is Ana and her house.', 'Esta es Ana y su casa.'],
    ['👩👨', 'Her mother and father are at home.', 'Su mamá y su papá están en casa.'],
    ['👶😴', 'Her baby brother is sleeping.', 'Su hermanito bebé está durmiendo.'],
    ['👵🍪', 'Her grandmother makes cookies.', 'Su abuela hace galletas.'],
    ['👨‍👩‍👧‍👦❤️', 'Ana loves her family.', 'Ana quiere a su familia.'],
  ]),
  M('comida', 'El mercado de la comida', 'Food', '🍎', '#F87171', [
    ['apple', 'manzana', '🍎', 'I eat an apple.'], ['banana', 'banano', '🍌', 'The banana is yellow.'],
    ['bread', 'pan', '🍞', 'I like bread.'], ['milk', 'leche', '🥛', 'I drink milk.'],
    ['water', 'agua', '💧', 'Water is good for you.'], ['egg', 'huevo', '🥚', 'I want an egg.'],
    ['rice', 'arroz', '🍚', 'We eat rice for lunch.'], ['cheese', 'queso', '🧀', 'The mouse likes cheese.'],
    ['cake', 'pastel', '🍰', 'The cake is sweet.'], ['soup', 'sopa', '🍲', 'The soup is hot.'],
  ], [
    ['😋', 'Leo is very hungry.', 'Leo tiene mucha hambre.'],
    ['🍎🍌', 'He eats an apple and a banana.', 'Come una manzana y un banano.'],
    ['🥛', 'Then he drinks milk.', 'Después toma leche.'],
    ['🍰', 'Can I have some cake, please?', '¿Me das un poco de pastel, por favor?'],
    ['😊🙏', 'Thank you! It is delicious.', '¡Gracias! Está delicioso.'],
  ]),
  M('casa', 'El pueblo de la casa', 'Home', '🏠', '#A78BFA', [
    ['house', 'casa', '🏠', 'This is my house.'], ['bed', 'cama', '🛏️', 'I sleep in my bed.'],
    ['chair', 'silla', '🪑', 'Sit on the chair.'], ['door', 'puerta', '🚪', 'Please close the door.'],
    ['window', 'ventana', '🪟', 'Open the window.'], ['bath', 'bañera', '🛁', 'The baby is in the bath.'],
    ['sofa', 'sofá', '🛋️', 'The cat is on the sofa.'], ['lamp', 'lámpara', '💡', 'Turn on the lamp.'],
    ['key', 'llave', '🔑', 'Where is my key?'], ['clock', 'reloj', '🕒', 'Look at the clock.'],
  ], [
    ['🔑❓', 'Sam cannot find his key.', 'Sam no encuentra su llave.'],
    ['🛏️🔍', 'Is it under the bed? No.', '¿Está debajo de la cama? No.'],
    ['🪑🔍', 'Is it on the chair? No.', '¿Está en la silla? No.'],
    ['🛋️🐱', 'Look! The cat is on the sofa.', '¡Mira! El gato está en el sofá.'],
    ['🐱🔑', 'The cat has the key!', '¡El gato tiene la llave!'],
  ]),
  M('escuela', 'La isla de la escuela', 'School', '🏫', '#FBBF24', [
    ['school', 'escuela', '🏫', 'I go to school.'], ['book', 'libro', '📕', 'Open your book.'],
    ['pencil', 'lápiz', '✏️', 'I write with a pencil.'], ['bag', 'mochila', '🎒', 'My bag is heavy.'],
    ['teacher', 'profesor', '🧑‍🏫', 'The teacher is nice.'], ['paper', 'papel', '📄', 'I need some paper.'],
    ['ruler', 'regla', '📏', 'Can I use your ruler?'], ['scissors', 'tijeras', '✂️', 'Be careful with the scissors.'],
    ['ball', 'balón', '⚽', 'We play with a ball.'], ['computer', 'computador', '💻', 'I learn on the computer.'],
  ], [
    ['🎒', 'Mia puts a book in her bag.', 'Mia mete un libro en su mochila.'],
    ['🏫🌞', 'She goes to school.', 'Ella va a la escuela.'],
    ['🧑‍🏫👋', 'Good morning, teacher!', '¡Buenos días, profe!'],
    ['✏️📄', 'She writes with her pencil.', 'Ella escribe con su lápiz.'],
    ['⚽😄', 'Then she plays with her friends.', 'Después juega con sus amigos.'],
  ]),
  M('cuerpo', 'La montaña del cuerpo', 'Body', '🖐️', '#22D3EE', [
    ['head', 'cabeza', '🙂', 'Touch your head.'], ['eye', 'ojo', '👁️', 'Close one eye.'],
    ['ear', 'oreja', '👂', 'I hear with my ear.'], ['nose', 'nariz', '👃', 'This is my nose.'],
    ['mouth', 'boca', '👄', 'Open your mouth.'], ['hand', 'mano', '✋', 'Raise your hand.'],
    ['foot', 'pie', '🦶', 'My foot is small.'], ['leg', 'pierna', '🦵', 'My leg is strong.'],
    ['arm', 'brazo', '💪', 'Move your arm.'], ['tooth', 'diente', '🦷', 'I brush every tooth.'],
  ], [
    ['🤖', 'This is Bip, the robot.', 'Este es Bip, el robot.'],
    ['👁️👁️', 'Bip has two eyes.', 'Bip tiene dos ojos.'],
    ['✋✋', 'He claps his hands.', 'Él aplaude.'],
    ['🦶🎵', 'He moves his feet and dances.', 'Mueve los pies y baila.'],
    ['🤖😄', 'Dance with me!', '¡Baila conmigo!'],
  ]),
  M('ropa', 'La tienda de la ropa', 'Clothes', '👕', '#4ADE80', [
    ['shirt', 'camiseta', '👕', 'My shirt is blue.'], ['pants', 'pantalón', '👖', 'These pants are new.'],
    ['shoes', 'zapatos', '👟', 'Put on your shoes.'], ['hat', 'sombrero', '👒', 'I like your hat.'],
    ['socks', 'medias', '🧦', 'My socks are warm.'], ['dress', 'vestido', '👗', 'The dress is pretty.'],
    ['jacket', 'chaqueta', '🧥', 'Take your jacket.'], ['gloves', 'guantes', '🧤', 'I wear gloves.'],
    ['glasses', 'gafas', '👓', 'My father wears glasses.'], ['crown', 'corona', '👑', 'The king has a crown.'],
  ], [
    ['🌧️', 'It is cold and rainy today.', 'Hoy hace frío y llueve.'],
    ['🧥', 'Nico puts on his jacket.', 'Nico se pone la chaqueta.'],
    ['🧦👟', 'He puts on socks and shoes.', 'Se pone las medias y los zapatos.'],
    ['👒💨', 'Oh no! The wind takes his hat.', '¡Ay no! El viento se lleva su sombrero.'],
    ['🐶👒', 'His dog brings it back.', 'Su perro lo trae de vuelta.'],
  ]),
  M('acciones', 'El cohete de las acciones', 'Actions', '🚀', '#93C5FD', [
    ['run', 'correr', '🏃', 'I can run fast.'], ['jump', 'saltar', '🤸', 'Jump very high!'],
    ['eat', 'comer', '🍽️', 'We eat together.'], ['drink', 'beber', '🥤', 'Drink your water.'],
    ['sleep', 'dormir', '😴', 'I sleep at night.'], ['read', 'leer', '📖', 'I read a story.'],
    ['sing', 'cantar', '🎤', 'She can sing.'], ['swim', 'nadar', '🏊', 'Fish swim in the sea.'],
    ['dance', 'bailar', '💃', "Let's dance!"], ['draw', 'dibujar', '🖍️', 'I draw a house.'],
  ], [
    ['🌅', 'Zoe wakes up in the morning.', 'Zoe se despierta por la mañana.'],
    ['🍽️🥤', 'She eats and drinks.', 'Ella come y bebe.'],
    ['🏃🤸', 'She runs and jumps in the park.', 'Corre y salta en el parque.'],
    ['📖🖍️', 'At home she reads and draws.', 'En casa lee y dibuja.'],
    ['🌙😴', 'At night she goes to sleep.', 'Por la noche se va a dormir.'],
  ]),
];

const JUEGOS = ['toca', 'parejas', 'arma', 'dilo'];
const PALABRAS = new Map(MUNDOS.flatMap((m) => m.palabras.map((p) => [p.id, p])));

module.exports = { MUNDOS, JUEGOS, PALABRAS };
