(() => {
  'use strict';
  const items = [
    {
      id: 'relato-1', nivel: 'C1', titulo: 'The Empty Hook',
      texto: [
        'The museum has hung an empty hook where the wedding coat used to be. At shoulder height, a square of wallpaper the colour of weak tea shows how much the rest of the room has faded. The new label gives the date on which the coat left the collection, down to the minute. On the subject of its arrival, it is decidedly less forthcoming.',
        'I had gone to see how the curator, Elin Shaw, would handle the return of the coat to the family whose name it bears. When we met last winter, she was still calling the arrangement a loan. The family, having produced a receipt for six weeks of safekeeping during a flood eighty years ago, took issue with the direction in which that loan was supposed to run.',
        'Shaw has since commissioned a recording of the youngest granddaughter describing the coat. You have to stand quite still to hear her. She talks about the pockets, the odd place her grandmother kept a railway ticket, and the difficulty of dancing with a hem that heavy. For once, the woman in the wedding photograph seems in danger of enjoying herself.',
        'There is an undeniable grace to this display. Yet as I watched a party of schoolchildren solemnly queue to photograph the hook, I wondered who would get the credit for the most striking exhibit of the season. The museum shop, at any rate, has made up its mind. A little brass hook pinned to a card bearing the museum crest can be yours for the price of a modest lunch.',
        'I bought one. It seemed the least dishonest way to end this review.'
      ],
      glosario: [
        ['less forthcoming', 'menos dispuesto a dar detalles', 'The witness was less forthcoming about the second meeting.'],
        ['took issue with', 'cuestionó, manifestó desacuerdo con', 'Our editor took issue with the headline.'],
        ['safekeeping', 'custodia para proteger algo', 'I left the key with my cousin for safekeeping.'],
        ['at any rate', 'en todo caso', 'The garden, at any rate, survived the storm.']
      ],
      preguntas: [
        ['What does the contrast between the two dates suggest?', ['A deliberate change of opening hours', 'Selective precision about the past', 'A dispute over the time of the flood'], 1, 'La salida se registra al minuto, mientras que la llegada apenas se explica. La diferencia invita a desconfiar de esa precisión selectiva.'],
        ['Who originally entrusted an object to whom?', ['The family entrusted the coat to the museum.', 'The museum lent the family a coat.', 'Shaw left the hook with the granddaughter.'], 0, 'El recibo por seis semanas de custodia indica que la familia entregó el abrigo al museo para protegerlo.'],
        ['What effect does the recording have?', ['It establishes the precise date of the wedding.', 'It confirms how the flood damaged the coat.', 'It restores ordinary human detail to a formal image.'], 2, 'Los bolsillos y la dificultad para bailar devuelven movimiento y personalidad a la figura de la fotografía.'],
        ['What does the shop appear to have decided?', ['The display is too controversial to advertise.', 'The museum can claim the exhibit as its own success.', 'Only the family may sell reproductions.'], 1, 'El escudo del museo en el recuerdo responde indirectamente a la pregunta sobre quién se lleva el mérito.'],
        ['Why admit to buying a hook?', ['To acknowledge complicity in the very trade being questioned', 'To withdraw the criticism of the museum’s account', 'To recommend the souvenir as a bargain'], 0, 'Al comprar lo que cuestiona, el crítico se incluye en el problema. La palabra “dishonest” apunta a esa tensión.']
      ],
      foco: 'Una concesión reconoce un mérito antes de plantear una reserva. En “The staging is exquisite, yet the ending feels rushed”, exquisite mantiene su valor aunque yet cambie la dirección de la crítica.',
      oral: 'Durante 90 segundos, defiende en inglés la decisión de exponer el gancho y luego responde a una objeción de la familia.',
      escrito: 'Escribe en inglés una carta al museo de 80 a 110 palabras. Reconoce un acierto, cuestiona una omisión y propone un cambio concreto.',
      modelo: 'Dear Ms Shaw, I was particularly moved by the recording of the granddaughter. The account of dancing in that heavy coat stayed with me long after I left the gallery. Yet I could find little on the label to explain why the coat had remained in your care for so long. Would you consider displaying a copy of the original receipt alongside the photograph, provided the family agrees? Visitors could then judge for themselves what the arrangement was intended to achieve. Yours sincerely, Sam Bell',
      criterios: ['Identifiqué un recurso de la exposición.', 'Expliqué qué información falta.', 'Pedí una acción concreta con tono cortés.']
    },
    {
      id: 'relato-2', nivel: 'C1', titulo: 'My Entirely Minor Contribution',
      texto: [
        'There has been some confusion about my part in the cancellation of the village play. For the record, I have never possessed a key to the hall. I have a key to the outer gate, which is an altogether different matter, as anyone who has had to cross that courtyard in November will appreciate.',
        'At ten past six on Friday I found the gate open. A delivery van was blocking the pavement and two boys were kicking a ball against the war memorial. I asked the driver whether he intended to stay long. He said it depended on the piano. I had been given to understand that the production required no musical accompaniment, a point which the committee may wish to look into at its leisure.',
        'Having waited what I considered a reasonable interval, I put the latch down and turned the key. I left a note in full view of anyone approaching the gate from inside the courtyard. It gave my telephone number and, in the interests of clarity, the hours during which I was prepared to receive calls. I was due at the bowls club at seven.',
        'I gather the actors subsequently assembled on the pavement. Had they consulted the noticeboard in the hall, they would have known that a spare key could be obtained from the caretaker. This information has been available to the public for upwards of a year.',
        'I should add that I bear the director no ill will. Her decision to cast a considerably younger man as the retired magistrate struck me as an imaginative one. Indeed, when she rang on Saturday to ask where I had been, I took the opportunity to offer him the use of my robes.'
      ],
      glosario: [
        ['For the record', 'para que conste', 'For the record, I opposed the sale.'],
        ['given to understand', 'llevado a creer, según se le informó', 'We were given to understand that admission was free.'],
        ['at its leisure', 'cuando le convenga, sin prisa', 'The board can review the figures at its leisure.'],
        ['no ill will', 'ningún rencor', 'Despite the argument, she bore him no ill will.']
      ],
      preguntas: [
        ['Why distinguish the gate from the hall at the outset?', ['To teach visitors how to enter safely', 'To establish that there were two performances', 'To narrow the accusation to something the narrator can deny'], 2, 'La primera negación se limita a la llave del salón. El narrador admite después haber cerrado el acceso exterior.'],
        ['What makes the note of limited use?', ['It faces the side the actors cannot reach.', 'It omits a telephone number.', 'It gives the wrong performance date.'], 0, '“From inside the courtyard” sitúa el aviso dentro, mientras los actores esperan fuera.'],
        ['What is the flaw in the suggestion about the noticeboard?', ['The caretaker had already resigned.', 'The suggested solution presupposes access to the building.', 'The notice had only just been posted.'], 1, 'Para consultar el tablero del salón primero tendrían que superar la barrera que les impide entrar.'],
        ['What does “I gather” convey here?', ['A formal order to assemble', 'First-hand knowledge of the cancellation', 'A report received indirectly'], 2, 'El narrador ya se había marchado. “I gather” presenta lo sucedido como algo que ha sabido por otros.'],
        ['Which interpretation of the casting detail is best supported?', ['It proves that the director intended to cancel.', 'It hints at resentment without proving deliberate sabotage.', 'It settles the question of who ordered the piano.'], 1, 'La edad del elegido y las túnicas sugieren un interés personal. El relato no confirma una intención de sabotaje.']
      ],
      foco: 'Una condición irreal del pasado admite inversión formal. “Had we checked the address, we would have arrived earlier” equivale a “If we had checked…”. La acción de comprobar nunca ocurrió.',
      oral: 'En 2 minutos, interroga en inglés al narrador. Formula tres preguntas sobre sus decisiones e imagina una defensa plausible.',
      escrito: 'Redacta en inglés un informe neutral de 80 a 110 palabras para el comité. Separa dos hechos de una sospecha y recomienda una medida preventiva.',
      modelo: 'The gate was locked on Friday evening by the holder of the outer key. According to his own statement, he left contact details on the courtyard side of the entrance. The actors reportedly waited outside. While the recent casting decision has prompted speculation about his motives, the available account does not establish that he intended to disrupt the play. Before the next rehearsal, the committee should arrange for a named member of the cast to hold a spare gate key and test it in advance.',
      criterios: ['Identifiqué dos hechos observables.', 'Marqué la incertidumbre sobre el motivo.', 'Propuse una medida viable para el ensayo.']
    },
    {
      id: 'relato-3', nivel: 'C1', titulo: 'A Table for One More',
      texto: [
        'In my first year away from home I learnt to cook for one by dividing everything by six. The arithmetic worked tolerably well for rice. It broke down over onions, whose cut halves accumulated in the fridge like a collection of small, reproachful moons. By March I had begun to suspect that my mother’s recipes contained a quantity for which there was no convenient fraction.',
        'I rang her one Sunday to ask how long the beans should simmer. “Until your uncle gets here,” she said. I could hear her opening the front door as she spoke. My uncle, who lived upstairs, had a habit of taking the long way round whenever he suspected there were chairs to be carried.',
        'For several years I told this story at dinner parties as evidence of the charming imprecision of the kitchen I had grown up in. My guests laughed in the right places. I acquired scales sensitive enough to register a pinch of salt and a reputation for getting everything on the table at once.',
        'Then one evening a friend arrived forty minutes late, having spent the afternoon clearing out her father’s flat. The rice had caught on the bottom of the pan. I heard myself explaining, with what I hope was an apologetic smile, exactly how long it had been ready. She put her bag back on her shoulder.',
        'I would like to say that I understood immediately. In fact, it took three days and a rather awkward exchange of messages for me to see what my mother had been measuring all along.',
        'These days I cook the beans in advance. They improve overnight, which is more than can be said for some apologies.'
      ],
      glosario: [
        ['broke down', 'dejó de funcionar', 'The analogy broke down when we considered smaller towns.'],
        ['reproachful', 'que expresa reproche', 'His reproachful glance made me put the phone away.'],
        ['clearing out', 'vaciando, retirando pertenencias de', 'We spent a weekend clearing out the attic.'],
        ['had caught', 'se había pegado y empezado a quemar', 'By the time I stirred the soup, it had caught on the bottom.']
      ],
      preguntas: [
        ['What is the effect of the image of the moons?', ['It establishes that the kitchen is poorly lit.', 'It gives an everyday failure a gently accusing presence.', 'It suggests that the narrator has forgotten the recipe.'], 1, '“Reproachful” atribuye a las cebollas una actitud humana. Parecen recordarle que su método no funciona del todo.'],
        ['Why did guests originally laugh at the anecdote?', ['It presented family timing as amusingly unscientific.', 'They had witnessed the uncle carrying chairs.', 'They recognised the friend from the final scene.'], 0, 'La persona narradora admite que contaba el episodio como ejemplo de la imprecisión de su familia.'],
        ['What is implied by putting the bag back on?', ['The friend has brought more ingredients.', 'The friend wants to demonstrate how heavy it is.', 'The friend may no longer feel welcome.'], 2, 'El gesto ocurre justo después del comentario sobre la tardanza. Sugiere ganas de marcharse, aunque no sabemos si se fue.'],
        ['What did the mother’s timing accommodate?', ['The exact moment the rice would burn', 'The needs and habits of the people expected', 'The cost of feeding six people'], 1, 'El punto de referencia era la llegada de una persona. Al final se entiende la flexibilidad que implicaba.'],
        ['How does the final sentence qualify the apparent lesson?', ['It implies that a delayed apology can lose its value.', 'It claims that waiting always improves a relationship.', 'It dismisses the need for an apology.'], 0, 'El contraste entre los frijoles y las disculpas cuestiona la demora de tres días.']
      ],
      foco: 'La retrospección contrapone la interpretación de entonces y la actual. “At the time I took her silence for approval. Only later did I recognise her discomfort.” Tras Only later se invierten auxiliar y sujeto.',
      oral: 'Cuenta en inglés durante 90 segundos una costumbre familiar cuyo sentido comprendiste con el tiempo. Contrasta dos interpretaciones.',
      escrito: 'Escribe en inglés una disculpa de 80 a 110 palabras a la amiga. Reconoce una conducta concreta, explica su efecto y ofrece reparar el daño sin exigir respuesta.',
      modelo: 'I keep thinking about what I said when you arrived. You had spent the afternoon doing something difficult, and the first thing I did was make you account for forty minutes of it. I can see how unwelcome that must have made you feel. I am sorry I let my irritation take up all the space at the table. If it would help, I could bring supper to your place while you sort through the remaining boxes. There is no need to decide now.',
      criterios: ['Nombré el comentario que causó daño.', 'Reconocí el posible efecto sin inventar hechos.', 'Ofrecí ayuda sin presionar.']
    },
    {
      id: 'relato-4', nivel: 'C1', titulo: 'The Last Bus to the Festival',
      texto: [
        'From the festival director’s closing address: “When we moved the concerts from the square to the old quarry, we were warned that we would lose our audience. Tonight every seat is occupied. Nearly half of you have travelled from outside the county. There could scarcely be a more eloquent answer to those who feared that the move would put our music beyond reach.”',
        'From a letter to the local paper: “My husband and I have attended the festival since the year the orchestra outnumbered the audience. We were delighted to hear that a bus would run to the quarry. We were rather less delighted to learn that the last one back left at nine. The conductor raised her baton at a quarter past. I am told the acoustics are splendid.”',
        'From the transport coordinator’s reply: “The timetable was agreed in January, when all performances were scheduled to conclude by half past eight. Bringing the evening service into line with the revised programme would have entailed withdrawing the only late bus serving the hospital. I would welcome suggestions as to which of its passengers should have walked.”',
        'From the notebook of a violinist: “The sound really does carry. On Thursday, waiting for a lift at the top of the lane, I could hear the brass section rehearsing half a mile below. A woman beside me was humming the second horn part. She used to play it, she said, before her hands gave out. I offered her my spare ticket for Friday. She thanked me and asked whether it came with a bed.”',
        'The following morning the paper printed all four statements beneath a photograph of a full house.'
      ],
      glosario: [
        ['beyond reach', 'fuera del alcance', 'Rising rents put the neighbourhood beyond reach for many families.'],
        ['outnumbered', 'superaba en número a', 'Volunteers outnumbered visitors on opening day.'],
        ['would have entailed', 'habría implicado', 'Moving the workshop would have entailed hiring another van.'],
        ['gave out', 'dejaron de responder', 'Halfway up the hill my legs gave out.']
      ],
      preguntas: [
        ['Which assumption underpins the director’s claim?', ['Visitors from further away pay higher prices.', 'The orchestra still plays in the square.', 'Full attendance demonstrates that access has been preserved.'], 2, 'La dirección usa las butacas llenas para responder a una duda sobre acceso. No identifica quiénes quedaron fuera.'],
        ['What does “I am told” imply in the letter?', ['The writer was unable to judge the sound personally.', 'The writer attended but disliked the performance.', 'The writer organised the orchestra.'], 0, 'El último bus salía antes del comienzo. La alabanza de la acústica procede de terceros.'],
        ['What is the function of the coordinator’s final sentence?', ['To recruit volunteer drivers', 'To challenge critics by stressing the cost to another group', 'To request a list of passengers by name'], 1, 'La pregunta retórica obliga a considerar a quienes dependen del bus del hospital.'],
        ['Why does the woman ask about a bed?', ['She would prefer a more expensive ticket.', 'She expects to perform the next morning.', 'She anticipates being stranded after the concert.'], 2, 'Su pregunta irónica retoma el problema del regreso. Una entrada gratuita no resuelve el transporte.'],
        ['What tension does the photograph reinforce?', ['The evidence of popularity leaves the question of exclusion unresolved.', 'The concert was cancelled despite advance sales.', 'The musicians disagree about sound quality.'], 0, 'La foto confirma la asistencia, pero por sí sola no puede mostrar a quienes no llegaron.']
      ],
      foco: 'El understatement británico puede expresar una queja intensa con una fórmula moderada. “We were somewhat surprised to receive a bill for a free event” permite criticar sin un ataque directo.',
      oral: 'Durante 2 minutos representa en inglés a dos vecinos con intereses distintos. Formula una propuesta que conserve el transporte al hospital.',
      escrito: 'Redacta en inglés una nota editorial de 80 a 110 palabras. Reconcilia dos testimonios y propone una medida de acceso que pueda evaluarse.',
      modelo: 'The director is entitled to celebrate a full house, and the letter from two longstanding supporters deserves equal attention. Both accounts can be accurate if visitors with cars have taken the places of local residents who depend on buses. Since diverting the hospital service would create a further hardship, the festival could trial an earlier performance on one evening next year. At booking, ask whether the earlier finish makes attendance possible. Publish the responses alongside ticket sales so that residents can judge the experiment.',
      criterios: ['Atribuí dos posturas sin confundir a sus autores.', 'Expliqué cómo podrían coexistir.', 'Incluí una forma de evaluar la medida.']
    },
    {
      id: 'relato-5', nivel: 'C1', titulo: 'In the Margins of a Dictionary',
      texto: [
        'Translator’s note to the third edition',
        'Readers familiar with the earlier editions may be startled to find a funeral where they remember a picnic. The festivities on the riverbank remain much as they were. There is still a basket of pears, still an argument over who should take the dog home. What has changed is the reason the neighbours have assembled.',
        'The difficulty lies in a single word. In the valley where the novel is set, the term may refer to any meal eaten in the open air. Further inland it denotes the first meal shared after a burial. The author grew up on the coast, spent her married life inland and, according to a cousin, refused on principle to own a dictionary.',
        'My predecessor opted for the valley usage. In her defence, the chapter contains no explicit mention of a death. The chair left vacant at the head of the table might, as she suggested in a letter to her publisher, be waiting for a late arrival. I shared her view until I came across a draft of the next chapter in which the dog is described as having outlived his master by a fortnight.',
        'The sentence was struck out in blue pencil. Whether the author wished to conceal the death or had decided to spare the owner is anyone’s guess. In restoring a sense of mourning to the scene, I may therefore have given the reader a certainty that the novelist went to considerable trouble to withhold.',
        'I have kept the pears. A reviewer of the first edition thought them an implausible choice for the season, but on that particular point I am content to let the novelist answer for herself.'
      ],
      glosario: [
        ['denotes', 'designa, significa', 'A dotted line denotes a path under construction.'],
        ['opted for', 'se decidió por', 'The panel opted for a shorter interview.'],
        ['struck out', 'tachada, eliminada', 'The last clause was struck out before publication.'],
        ['is anyone’s guess', 'es algo que nadie sabe con certeza', 'How long the repairs will take is anyone’s guess.']
      ],
      preguntas: [
        ['What remains constant across editions?', ['The social meaning of the gathering', 'The physical details of the meal', 'The narrator’s explanation of the death'], 1, 'La cesta y la discusión sobre el perro siguen presentes. Cambia el motivo de la reunión.'],
        ['Why mention the author’s places of residence?', ['To establish which dialect is officially correct', 'To explain why the novelist disliked fruit', 'To show why biography cannot decisively resolve the ambiguity'], 2, 'La autora conoció distintas regiones. Su trayectoria no basta para elegir una sola acepción.'],
        ['What does the vacant chair illustrate?', ['One detail can support competing interpretations.', 'The publisher demanded a different ending.', 'The scene takes place before the meal is prepared.'], 0, 'Una silla vacía puede sugerir una pérdida o alguien que aún no ha llegado.'],
        ['Why is the draft particularly problematic as evidence?', ['It belongs to an unrelated book.', 'The deletion may itself indicate a change of intention.', 'The dog’s owner is named only in the final edition.'], 1, 'La frase descartada menciona una muerte, pero su eliminación admite más de una explicación.'],
        ['What does the final paragraph contribute to the translator’s voice?', ['A promise to correct every seasonal detail', 'An accusation of scholarly misconduct', 'A wry acknowledgement of the limits of editorial responsibility'], 2, 'Tras intervenir en el sentido de toda la escena, la persona traductora se desentiende con humor del debate sobre las peras.']
      ],
      foco: 'Los modales perfectos gradúan la certeza sobre el pasado. “She may have overlooked the clue” plantea una posibilidad. “She must have overlooked it” presenta una deducción mucho más firme.',
      oral: 'En 90 segundos, defiende en inglés una de las dos traducciones y menciona la evidencia más fuerte en contra de tu propia lectura.',
      escrito: 'Escribe en inglés una nota de traducción de 80 a 110 palabras que conserve la ambigüedad. Propón una expresión alternativa y explica qué matiz se pierde.',
      modelo: 'I have chosen “the gathering by the river” to leave the purpose of the meal open. The empty chair may hint at a recent death, but it could equally well have been set aside for a guest who is running late. A cancelled sentence in an early draft makes the first reading attractive without settling the matter. My choice sacrifices the suggestion of a shared meal contained in the original word. Fortunately, the basket of pears and the table supply much of that detail in the surrounding passage.',
      criterios: ['Propuse una expresión concreta en inglés.', 'Conservé dos lecturas plausibles.', 'Expliqué una pérdida de significado.']
    },
    {
      id: 'relato-6', nivel: 'C1', titulo: 'A Quiet Hour, by Popular Demand',
      texto: [
        'Minutes of the extraordinary meeting of the Society for the Preservation of Silence, held in the reading room on Tuesday',
        'The chair opened proceedings by thanking members for the exceptional restraint they had shown during the installation of the new public address system. It was agreed that the applause which followed should be recorded as an expression of goodwill rather than a breach of the rules.',
        'Item one concerned the quiet hour introduced last month. Attendance had been disappointing. Several members pointed out that, since visitors were under no obligation to announce their presence, the figures supplied by the secretary might be open to question. The secretary replied that she had counted everyone who came forward when invited to do so over the loudspeaker.',
        'A proposal to issue numbered tickets met with some resistance on the grounds that the machine in the entrance hall emitted a piercing whistle. The treasurer offered to remove the whistle at his own expense, provided the machine could be brought to his workshop. It was subsequently established that the machine belonged to the neighbouring butcher.',
        'A letter from a regular visitor was read aloud. She had found the reading room particularly restful on the afternoon of the power cut and wondered whether the committee could see its way to reproducing those conditions. The chair undertook to obtain an estimate for a standby generator.',
        'At this point a child at the back of the room held a finger to his lips. For a little under a minute nobody spoke. The secretary, finding herself with nothing to record, asked whether the meeting had been adjourned.',
        'The next meeting will consider ways of giving the quiet hour a higher public profile. Members are invited to submit suggestions for a suitable opening fanfare.'
      ],
      glosario: [
        ['breach', 'incumplimiento, infracción', 'The club treats late disclosure as a breach of its rules.'],
        ['open to question', 'discutible, sujeto a duda', 'The accuracy of the estimate remains open to question.'],
        ['on the grounds that', 'con el argumento de que', 'They appealed on the grounds that the notice was unclear.'],
        ['adjourned', 'suspendida o aplazada', 'The hearing was adjourned until Monday.']
      ],
      preguntas: [
        ['How does the opening paragraph about applause establish the satire?', ['A formal exception excuses behaviour contrary to the society’s purpose.', 'The members are protesting against the chair.', 'The system was installed without permission.'], 0, 'El acta clasifica el aplauso como buena voluntad para evitar reconocer una infracción de la regla de silencio.'],
        ['Why might the attendance figures be misleading?', ['The numbers came from the butcher’s customers.', 'The count depends on quiet visitors making themselves known.', 'A power cut destroyed all previous records.'], 1, 'Solo se cuenta a quienes se presentan tras el anuncio. Las personas silenciosas pueden pasar inadvertidas.'],
        ['What has the chair arguably missed in the visitor’s letter?', ['Her request for a refund', 'Her offer to finance repairs', 'Her preference for the absence of amplified sound'], 2, 'La visitante disfrutó del apagón. Un generador devolvería la corriente y permitiría reanudar los anuncios.'],
        ['How does the child function in the narrative?', ['As a practical contrast to the elaborate proceedings', 'As the elected replacement for the secretary', 'As the only person willing to count visitors'], 0, 'Un gesto consigue durante casi un minuto lo que los procedimientos del comité no consiguen.'],
        ['Which feature most strongly sustains the deadpan tone?', ['Direct insults aimed at committee members', 'Matter-of-fact reporting of increasingly absurd decisions', 'Repeated statements of the writer’s outrage'], 1, 'Las decisiones absurdas se registran con fórmulas impersonales propias de un acta, sin comentarios indignados.']
      ],
      foco: 'La pasiva impersonal puede ocultar la responsabilidad. “It was decided to close the library” deja sin identificar a quien decidió. “The council voted to close the library” devuelve al sujeto su responsabilidad.',
      oral: 'Durante 2 minutos presenta en inglés una propuesta seria al comité. Anticipa una objeción y responde sin recurrir al sarcasmo.',
      escrito: 'Escribe en inglés unas actas alternativas de 80 a 110 palabras. Registra dos decisiones razonables, asigna responsables e indica cómo se medirá el resultado.',
      modelo: 'The committee agreed to suspend all announcements during the quiet hour for a trial period of four weeks. The chair will arrange for a printed notice to be placed at the entrance before the trial begins. Members also approved a proposal to count visitors without asking them to identify themselves. The secretary will record the number of occupied seats at fifteen-minute intervals and invite written comments on departure. At the next meeting, the committee will compare average occupancy with the previous month and review the comments separately.',
      criterios: ['Usé un registro formal y neutral.', 'Asigné dos acciones a responsables concretos.', 'Definí una medida que respeta el silencio.']
    }
  ];

  if (typeof module !== 'undefined') module.exports = items;
  else window.lecturasRelatos = items;
})();
