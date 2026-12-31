// Local suggestions for English learners. Match specific contexts, not every
// occurrence of a Spanish cognate. A match is a revision prompt, not a grade.
(() => {
  'use strict';

  const agreement = 'Con he, she o it, el verbo lleva la marca de tercera persona en presente simple.';
  const auxiliary = 'Did ya indica pasado. Usa la forma base del verbo que viene después.';
  const modal = 'Después de un modal como can o must, usa la forma base sin to y sin añadir una s.';
  const comparison = 'Este comparativo ya expresa la diferencia. Añadir more repite la misma idea.';
  const initial = 'subject';
  const rules = [
    [/\bi have (\d{1,3}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty) years? old\b/gi,
      (_, age) => /^(1|one)$/i.test(age) ? 'I am ' + age + ' year old' : 'I am ' + age + ' years old', 'Para decir la edad se usa be y no have. Si tienes un año, di I am one year old.'],
    [/\bi have (hungry|thirsty|tired|afraid)\b(?!\s+[a-z])/gi, 'I am $1',
      'Para describir cómo te sientes, une el adjetivo a be. Have necesita un sustantivo.'],
    [/\b(?:i(?: am|['’]m)|(?:we|you|they)(?: are|['’]re)|(?:he|she|it)(?: is|['’]s)) not agree\b/gi,
      s => s.split(/[\s'’]/)[0] + (/^(he|she|it)\b/i.test(s) ? ' disagrees' : ' disagree'),
      'Agree ya es un verbo. Puedes negar con do not agree o usar el verbo disagree.'],
    [/\b(i|we|you|they)(?: am| are|['’]m|['’]re) agree\b/gi, '$1 agree',
      'Agree significa estar de acuerdo y funciona solo. No necesita am ni are.'],
    [/\b(he|she|it)(?: is|['’]s) agree\b/gi, '$1 agrees',
      'Agree es un verbo. Con he, she o it se dice agrees en presente simple.'],
    [/\b(he|she|it) have\b/gi, '$1 has', agreement, initial],
    [/\b(he|she|it) don(['’])t\b/gi, '$1 doesn$2t', 'Con he, she o it se usa does para negar. El verbo siguiente queda en forma base.', initial],
    [/\b(you|we|they) was\b/gi, '$1 were', 'En el pasado de be, you, we y they se combinan con were.', initial],
    [/\bi are\b/gi, 'I am', 'La forma de be que acompaña a I en el presente es am.', initial],
    [/\b(he|she|it) go to\b/gi, '$1 goes to', agreement, initial],
    [/\b(did (?:i|you|we|they|she|he|it)|did not|didn['’]t) (went|saw|ate|took|bought|knew|came|made|wrote|had|worked|studied)\b/gi,
      (_, prefix, verb) => prefix + ' ' + basePast[verb.toLowerCase()], auxiliary],
    [/\b(doesn['’]t|does not) (likes|wants|plays|works|needs|lives|speaks)\b/gi, (_, aux, v) => aux + ' ' + v.slice(0, -1),
      'Does ya marca la tercera persona. Quita la s del verbo principal.'],
    [/\b(i|we|you|they|he|she|it) (can|could|should|would|must|might) to (go|see|work|help|learn|speak|play|visit|come|sing|buy|do)\b/gi,
      '$1 $2 $3', modal],
    [/\b(can|could|should|would|must|might) goes\b/gi, '$1 go', modal],
    [/\b(want|wants) (learn|go|buy|visit|study|eat|travel|sleep|speak)\b/gi, '$1 to $2',
      'Cuando want expresa una acción que deseas hacer, sigue con to y el verbo en forma base.'],
    [/\b(enjoy|enjoys|enjoyed) to (read|walk|work|play|cook|learn|travel)\b/gi, '$1 $2ing',
      'Después de enjoy, expresa la actividad con el verbo terminado en ing.'],
    [/\b(forward to) (hear|meet|see|work|visit)\b/gi, '$1 $2ing',
      'En look forward to, to es una preposición. La actividad que sigue se construye con ing.'],
    [/\binterested on (the|a|an|this|that|your|my|our)\b/gi, 'interested in $1',
      'Para indicar lo que te interesa, la combinación habitual es interested in.'],
    [/\b(depends?) of\b(?!\s+course\b)/gi, '$1 on',
      'Depend va con on para presentar la condición de la que depende algo.'],
    [/\b(listen|listened|listening|listens) music\b/gi, '$1 to music',
      'Usa listen to cuando nombras lo que escuchas. Hear funciona sin esa preposición.'],
    [/\bmarried with (my|your|his|her|our|their) (colleague|friend|brother|sister|cousin|neighbor|neighbour)\b/gi,
      'married to $1 $2', 'Para nombrar al cónyuge usa married to. Married with children indica que la persona tiene hijos.'],
    [/\b(discuss|discussed|discussing|discusses) about (the|this|that|my|our|your)\b/gi, '$1 $2',
      'Discuss toma el tema directamente. Si prefieres usar about, puedes decir talk about.'],
    [/\bexplain me (the (?:problem|answer|rule|issue|reason|process|plan|situation)|this|that|it)\b/gi,
      'explain $1 to me', 'Con explain, menciona primero lo explicado y después a quién se lo explicas con to.'],
    [/\bsay me (the truth|the time|your name|why|what|how|where)\b/gi, 'tell me $1',
      'Tell puede ir seguido de la persona que recibe el mensaje. Con say se usa to ante la persona.'],
    [/\bpeople is\b/gi, 'people are', 'People normalmente se refiere a varias personas y se combina con un verbo en plural.', initial],
    [/\bmany money\b(?!\s+[a-z])/gi, 'much money', 'Money no se cuenta por unidades. Para preguntar por el importe, usa how much money.'],
    [/\ban advice\b(?!\s+[a-z])/gi, 'a piece of advice', 'Advice no admite an. Para contar un consejo usa a piece of advice.'],
    [/\binformations\b/gi, 'information', 'Information es incontable. Para varias unidades puedes decir pieces of information.'],
    [/\bluggages\b/gi, 'luggage', 'Luggage designa el equipaje en conjunto. Si quieres contar maletas, usa suitcases.'],
    [/\b(do|does|did|doing|done) a mistake\b/gi, (_, v) => mistakes[v.toLowerCase()] + ' a mistake',
      'En inglés se dice make a mistake para cometer un error. El pasado de make es made.'],
    [/\bmake (my|your|our|their|his|her) homework\b(?!\s+[a-z])/gi, 'do $1 homework',
      'La combinación habitual para hacer los deberes es do homework.'],
    [/\bmore (better|worse|easier|bigger|cheaper|faster|smaller)\b/gi, '$1', comparison],
    [/\bthe most (fastest|biggest|cheapest|easiest|smallest)\b/gi, 'the $1',
      'La terminación est ya indica el máximo del grupo. Evita añadir most.'],
    [/\b(assist|assisted|assisting) to (a|the|an) (conference|meeting|lecture|concert|event)\b/gi,
      (_, v, art, event) => v.toLowerCase().replace('assist', 'attend') + ' ' + art + ' ' + event,
      'Si fuiste al evento, usa attend. Assist significa ayudar a alguien.'],
    [/\bsensible to (loud noises|bright light|the cold|strong smells)\b/gi, 'sensitive to $1',
      'Si hablas de sensibilidad física, usa sensitive. Sensible suele significar sensato.'],
    [/\bsince (\d+|two|three|four|five|six|seven|eight|nine|ten) (years|months|weeks|days|hours)\b(?!\s+(?:ago|earlier|before)\b)/gi, 'for $1 $2',
      'Para expresar duración usa for. Since necesita un punto de partida, como since Monday.'],
    [/\b(been|lived|worked|studied) here for ((?:19|20)\d\d)\b(?!\s+[a-z])/gi, '$1 here since $2',
      'Si ese año es el punto de partida usa since. For se usa con una duración.'],
    [/\bdespite of\b/gi, 'despite', 'Elige despite o in spite of para introducir una concesión. Evita mezclar las dos expresiones.'],
    [/\baccording to me\b/gi, 'in my view',
      'Para defender tu opinión en un texto formal, in my view suele sonar más natural. According to se usa sobre todo para citar otra fuente.', 'advanced'],
    [/\bin the other hand\b/gi, 'on the other hand',
      'Si quieres contrastar argumentos, el conector es on the other hand. Para hablar de algo que sostienes sí puedes usar in.', 'advanced'],
    [/\bon the contrary of\b/gi, 'contrary to',
      'Para referirte a una expectativa concreta usa contrary to. On the contrary por sí solo rebate una afirmación.'],
  ];

  const basePast = {
    went: 'go', saw: 'see', ate: 'eat', took: 'take', bought: 'buy', knew: 'know',
    came: 'come', made: 'make', wrote: 'write', had: 'have', worked: 'work', studied: 'study',
  };
  const mistakes = { do: 'make', does: 'makes', did: 'made', doing: 'making', done: 'made' };
  const writing = [
    [/\bi\b/g, 'I', 'El pronombre I se escribe siempre con mayúscula, incluso en medio de una frase.'],
    [/\bteh\b/gi, 'the', 'Revisa el orden de las letras del artículo definido the.'],
    [/\brecieved\b/gi, 'received', 'En received, la e va antes de la i después de la c.'],
    [/\badress\b/gi, 'address', 'Address lleva dos letras d y dos letras s.'],
    [/\bdefinately\b/gi, 'definitely', 'La raíz es definite. Conserva la i en definitely.'],
    [/\bwich\b/gi, 'which', 'El interrogativo which empieza por wh.'],
    [/\s+[,!?]/g, s => s.slice(-1), 'Escribe la coma o el signo de cierre pegado a la palabra anterior.'],
  ];

  function revisarIngles(texto, { oral = false, nivel = 'B1' } = {}) {
    if (typeof texto !== 'string' || !texto.trim()) return [];
    const suggestions = [];
    const candidates = oral ? rules : rules.concat(writing);
    for (const [pattern, replacement, explicacion, scope] of candidates) {
      if (scope === 'advanced' && !['B2', 'C1', 'C2'].includes(nivel)) continue;
      for (const match of texto.matchAll(pattern)) {
        const original = match[0];
        const start = match.index;
        // A clause after "I insist that" may require the bare subjunctive.
        if (scope === initial && !/(?:^|[.!?\n])\s*$/.test(texto.slice(0, start))) continue;
        let sugerencia = original.replace(new RegExp(pattern.source, pattern.ignoreCase ? 'i' : ''), replacement);
        if (/^[A-Z]/.test(original)) sugerencia = sugerencia[0].toUpperCase() + sugerencia.slice(1);
        sugerencia = sugerencia.replace(/^i\b/, 'I');
        suggestions.push({ start, original, sugerencia, explicacion });
      }
    }
    // Prefer the whole correction over a nested spelling change.
    suggestions.sort((a, b) => a.start - b.start || b.original.length - a.original.length);
    const result = [];
    let end = 0;
    for (const { start, original, sugerencia, explicacion } of suggestions) {
      if (start < end) continue;
      result.push({ original, sugerencia, explicacion });
      end = start + original.length;
    }
    return result;
  }

  if (typeof module !== 'undefined') module.exports = revisarIngles;
  else window.revisarIngles = revisarIngles;
})();

