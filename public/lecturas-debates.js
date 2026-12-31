(() => {
  'use strict';

  const items = [
    {
      id: 'debate-1', nivel: 'C1', titulo: 'The Thursday nobody missed',
      texto: [
        'From the operations director, to all staff. When we scrapped internal meetings on Thursdays, several of you predicted that the silence would last until lunchtime. Three months on, we have kept the afternoon clear as well. Our engineers closed fourteen per cent more tickets than in the preceding quarter. Encouragingly, the proportion subsequently reopened barely shifted. I am inclined to make the arrangement permanent.',
        'One caveat deserves an airing. The product team was between launches for much of the trial, which may have given engineers more breathing space than usual. Even so, I struggle to see what we stand to gain by reinstating a calendar full of standing invitations which, by common consent, few of us read beyond the subject line.',
        'Reply from the support desk, circulated with permission. Those invitations did have one incidental virtue. Every Thursday at eleven, I knew where to find somebody authorised to approve a refund. The meeting itself was dreadful. The five minutes afterwards spared our customers a weekend of wondering whether we had forgotten them.',
        'Since the trial began, I have been sending requests to a shared inbox. In theory, whoever is free picks them up. In practice, the first person to open a message often leaves it unread again, presumably in the hope of attracting a more qualified reader. Our figures for time to first reply remain exemplary. Acknowledging receipt takes seconds.',
        'I would happily give up the meeting for good. Could we keep the five minutes? A named engineer on duty, reachable at a predictable time, would do nicely. If the experiment continues, I suggest we also count the days between a request and the money reaching the customer.'
      ],
      glosario: [
        ['scrapped', 'eliminamos, descartamos', 'We scrapped the rota after two volunteers left.'],
        ['deserves an airing', 'merece debatirse abiertamente', 'The minority proposal deserves an airing before we vote.'],
        ['between launches', 'en un intervalo entre lanzamientos', 'The studio trains new editors between launches.'],
        ['for good', 'definitivamente', 'The last ticket office closed for good in May.']
      ],
      preguntas: [
        ['What makes the director reluctant to attribute the increase entirely to the trial?', ['The reopening rate soared.', 'The release schedule was unusually quiet.', 'Support staff took over engineering work.'], 1, 'La pausa entre lanzamientos pudo dejar más tiempo libre. La proporción de casos reabiertos apenas cambió.'],
        ['What does “standing invitations” refer to here?', ['Recurring calendar commitments', 'Invitations awaiting a decision', 'Requests from senior staff'], 0, 'La agenda llena y la cita de cada jueves apuntan a compromisos periódicos.'],
        ['Why does the second writer call the reply figures “exemplary”?', ['To endorse the new inbox procedure', 'To congratulate the engineers on their speed', 'To expose how little a quick acknowledgement proves'], 2, 'La frase breve sobre acusar recibo contrasta con la espera del dinero. El elogio es irónico.'],
        ['Which claim is explicitly presented as speculation?', ['A refund requires authorisation.', 'Readers leave mail unread to attract someone better qualified.', 'The trial has lasted three months.'], 1, '“Presumably” marca una suposición sobre la intención de los lectores.'],
        ['Which outcome could satisfy both writers?', ['Protected work time with predictable access to an approver', 'A return to the full meeting schedule', 'An automated reply to every refund request'], 0, 'Ambos aceptarían eliminar la reunión. Soporte pide conservar el acceso a quien autoriza pagos.']
      ],
      foco: 'Distingue observación e inferencia. “The file was reopened” describe un hecho. “Presumably, the reviewer needed more detail” propone una causa sin darla por probada.',
      oral: 'Durante 90 segundos, representa a soporte. Reconoce un beneficio del cambio, objeta una métrica y negocia una alternativa.',
      escrito: 'Redacta en inglés un memorando de 80 a 110 palabras que proponga una segunda prueba con dos indicadores y una precaución.',
      modelo: 'I recommend retaining quiet Thursdays for another quarter while assigning one engineer to refund approvals at eleven. Support should publish the duty rota on Wednesday and nominate a substitute for absences. We should track the number of tickets closed per engineer and the time customers actually wait for their money. Since the first trial coincided with a lull in releases, let us compare weeks with similar launch schedules before drawing conclusions. A brief review at the end of the quarter should establish whether the arrangement serves both teams.',
      criterios: ['¿Explicaste la necesidad de ambos equipos?', '¿Propusiste medir el resultado para el cliente?', '¿Reconociste una posible explicación alternativa?']
    },
    {
      id: 'debate-2', nivel: 'C1', titulo: 'Who stayed for the second term?',
      texto: [
        'Extract from a university working paper. At Larch College, students who attended at least four evening workshops were twice as likely to enrol for a second term as those who attended none. The association persisted when we compared students with similar entrance grades. We tentatively attribute the difference to the informal friendships fostered by repeated attendance. Interviews yielded numerous accounts of students walking home together and subsequently exchanging notes.',
        'Anonymous reviewer. The paper is at its most persuasive when it lets the students speak. I am less sure that the attendance register can bear the weight placed on it. Consider a student who leaves the course in week three. However sociable she may be, she cannot possibly qualify for the group credited with the highest retention rate. To attend four weekly workshops, one must first stay long enough to do so.',
        'A second difficulty concerns the interviews. Invitations were distributed at the final workshop. The resulting testimony, vivid though it is, tells us little about students for whom the sessions proved awkward or impractical. A telephone conversation with someone working a late shift might alter the picture considerably.',
        'Authors’ response. We have restricted the comparison to students who were still registered at the end of week four. The gap narrows but does not disappear. We have also removed the recommendation that attendance be made compulsory. In the next intake, we intend to offer randomly selected students an earlier invitation to the workshops. All students will remain free to attend. This should help us estimate what an early invitation achieves. Whether friendship itself accounts for any subsequent change in enrolment will require a different line of enquiry.'
      ],
      glosario: [
        ['tentatively', 'de forma provisional', 'The organisers tentatively agreed to a second session.'],
        ['bear the weight', 'sostener el peso de un argumento', 'One anecdote cannot bear the weight of that conclusion.'],
        ['late shift', 'turno de tarde o noche', 'My neighbour works the late shift at the station.'],
        ['line of enquiry', 'línea de investigación', 'A missing invoice opened a new line of enquiry.']
      ],
      preguntas: [
        ['What is the reviewer doing by introducing an imaginary student?', ['Questioning her willingness to socialise', 'Explaining why her entrance grades matter', 'Revealing a built-in advantage for the frequent attendees'], 2, 'La alumna que se retira en la tercera semana nunca puede pertenecer al grupo de cuatro asistencias.'],
        ['What does “vivid though it is” concede?', ['The testimony is compelling to read.', 'The interviews cover a broad population.', 'The findings explain the causal mechanism.'], 0, 'El revisor reconoce que los testimonios son vívidos y luego limita lo que se puede inferir.'],
        ['Which limitation survives the revised comparison?', ['Nobody in the comparison reached week four.', 'The interviews still omit many non-attendees.', 'Attendance is now compulsory.'], 1, 'Se modifica la comparación de registros, pero las entrevistas siguen procediendo del último taller.'],
        ['What would the proposed random allocation directly test?', ['The impact of assigned friends', 'The effect of compulsory participation', 'The effect of receiving an invitation sooner'], 2, 'La intervención aleatoria es el envío anticipado de una invitación. Cada estudiante decide si asiste.'],
        ['How would you characterise the authors’ final position?', ['They narrow their claims in response to criticism.', 'They abandon further research on retention.', 'They regard friendship as the only possible explanation.'], 0, 'Retiran la propuesta de asistencia obligatoria y separan el efecto de la invitación del de la amistad.']
      ],
      foco: 'La concesión con adjetivo inicial destaca una cualidad antes de limitar su importancia. “Useful though the survey was, it missed weekend visitors” equivale a “Although the survey was useful…”.',
      oral: 'Explica en 2 minutos a una familia por qué asistir a cuatro talleres no garantiza continuar en la universidad. Usa un contraejemplo.',
      escrito: 'Escribe en inglés una reseña académica de 80 a 110 palabras. Reconoce una fortaleza, explica un sesgo y recomienda una mejora concreta.',
      modelo: 'The interviews offer a convincing account of how friendships can develop through repeated contact. Valuable though these accounts are, recruiting participants at the final workshop favours students who found the sessions worth attending. Those who felt uncomfortable may have left before receiving an invitation to speak. I would draw a second interview sample from the original enrolment list and offer several appointment times, including weekends. Comparing the two sets of interviews could reveal barriers to participation and help the authors refine their explanation of the link between attendance and retention.',
      criterios: ['¿Separaste asociación y causa?', '¿Identificaste a quién excluye la muestra?', '¿Vinculaste la mejora propuesta con ese sesgo?']
    },
    {
      id: 'debate-3', nivel: 'C1', titulo: 'The price of a quiet square',
      texto: [
        'Chair of the public hearing. The council proposes to waive the licence fee for street musicians who agree to perform without amplification in Market Square. We have received two requests to speak. As both concern the Saturday market, I shall take them together.',
        'Elena Ward, bookseller. My stall faces the fountain. Last Saturday a violinist played there for an hour, during which I sold precisely one book. Before anyone draws the obvious conclusion, it was raining sideways. The previous week, under a clear sky, the same musician attracted a crowd that stayed to browse long after she had packed up. I have no appetite for a silent square.',
        'What I do object to is having to abandon a conversation halfway through a sentence every time a bass note rattles the change in my till. By all means reward musicians who leave their speakers at home. But please consider where they stand. An unamplified trumpet at arm’s length can do a remarkably good impression of a freight train.',
        'Sol Price, guitarist. I envy the trumpet player. Without a small speaker, my partner and I can scarcely hear each other over the fountain. We could move to the sheltered arcade, where even a whisper carries. Unfortunately, the arcade is reserved for traders, several of whom use it to store empty crates.',
        'We would gladly play there at a fixed hour if the traders could spare us a corner. Should that prove impossible, I would sooner pay the full fee and keep the speaker. A concession that obliges us to perform to an audience of two, ourselves included, would be an expensive privilege indeed.'
      ],
      glosario: [
        ['waive', 'eximir del pago de', 'The club will waive the fee for first-year members.'],
        ['browse', 'curiosear sin intención inmediata de comprar', 'Visitors can browse the shelves until dusk.'],
        ['by all means', 'por supuesto, adelante', 'By all means invite the neighbours.'],
        ['at arm’s length', 'a un brazo de distancia', 'Hold the drawing at arm’s length to check its proportions.']
      ],
      preguntas: [
        ['Why does Ward mention the weather?', ['To challenge a simplistic reading of her sales', 'To request shelter for musicians', 'To explain why the violinist left early'], 0, 'La lluvia ofrece otra explicación para la venta de un solo libro. La semana soleada refuerza el contraste.'],
        ['What is implied by the freight train comparison?', ['Traffic should be diverted.', 'Distance matters even without electronic equipment.', 'The square needs better transport.'], 1, 'La exageración describe una trompeta cercana sin amplificar y señala la importancia de la ubicación.'],
        ['What does “carries” mean in the arcade?', ['Produces an echo that distorts words', 'Requires considerable physical effort', 'Can be heard some distance away'], 2, 'Hasta un susurro se oye a distancia en la galería, algo útil para los músicos.'],
        ['What is the target of Price’s closing irony?', ['A discount that could cost the musicians their audience', 'A partner unwilling to share the stage', 'A fee already paid by traders'], 0, 'El público de dos serían los propios músicos. El descuento resultaría caro si nadie más puede oírlos.'],
        ['Which proposal best reconciles the speakers’ positions?', ['A ban on all acoustic instruments', 'A trial performance in a suitable location away from stalls', 'Free amplification beside the bookseller'], 1, 'Ward pide cuidar la distancia y Price propone un lugar con mejor acústica. Un ensayo permite comprobar ambas necesidades.']
      ],
      foco: '“Should + sujeto + verbo” abre una condición formal. “Should demand increase, we will add a second performance” plantea una posibilidad futura. Aquí should no expresa una obligación.',
      oral: 'Preside la audiencia durante 90 segundos. Resume las dos posturas sin caricaturizarlas y ofrece una prueba negociable.',
      escrito: 'Redacta en inglés un acuerdo de 80 a 110 palabras con horario, ubicación, condición de revisión y una concesión a cada parte.',
      modelo: 'For the next three Saturdays, musicians may use the far corner of the arcade between eleven and noon without amplification or a licence fee. Traders will retain access to the remaining storage space. A council officer will check whether customers can hold a conversation at the nearest stall and ask performers whether they can hear one another. Should either group report persistent difficulties, the council will test a different location before extending the arrangement. Musicians who prefer to remain by the fountain may keep their existing paid licences.',
      criterios: ['¿Conservaste condiciones importantes para ambos grupos?', '¿Definiste cómo evaluar el acuerdo?', '¿Empleaste una condición formal correctamente?']
    },
    {
      id: 'debate-4', nivel: 'C1', titulo: 'A correction in the margin',
      texto: [
        'Editorial note, North Quay Review. In our spring issue we described the new ferry timetable as having cut the average passenger’s journey by twelve minutes. Several readers have asked how we arrived at that figure. The short answer is that we borrowed it from the operator. The longer answer requires a correction.',
        'The operator timed each crossing from the moment the vessel left its berth until it reached the opposite bank. On that measure, the improvement is beyond dispute. A redesigned approach to the harbour allows the captain to avoid a lengthy detour. What the figures leave out is the time spent ashore. The faster vessels take fewer passengers, and anyone left behind must wait for the next departure.',
        'We sent a reporter to the terminal on two consecutive mornings. On Tuesday everyone boarded. On Wednesday a school party filled most of the available seats, leaving seventeen commuters on the quay. One of them, a baker, pointed out that a journey which occasionally took an extra half hour obliged him to leave home half an hour earlier every day.',
        'It would be tempting to replace our original headline with its opposite. Two mornings on a windswept platform hardly entitle us to do so. We have asked the operator to publish boarding figures alongside crossing times and will return to the subject once a full month of records is available.',
        'Meanwhile, our online headline now reads “Faster crossings on the North Quay route”. Readers who detect a certain loss of excitement in the revised wording may take comfort in knowing that it has survived considerably more scrutiny than its predecessor.'
      ],
      glosario: [
        ['berth', 'puesto de atraque', 'The ship remained at its berth overnight.'],
        ['beyond dispute', 'fuera de discusión', 'Her contribution to the project is beyond dispute.'],
        ['ashore', 'en tierra firme', 'We went ashore to buy supplies.'],
        ['scrutiny', 'examen minucioso', 'The budget came under scrutiny in April.']
      ],
      preguntas: [
        ['What exactly did the publication get wrong?', ['The route had remained unchanged.', 'It treated one stage as the entire journey.', 'The operator measured waiting time incorrectly.'], 1, 'La naviera cronometró el trayecto entre muelles. El titular extendió esa mejora a todo el viaje.'],
        ['Why is the baker’s observation particularly revealing?', ['He travels exclusively on Wednesdays.', 'He disputes the captain’s choice of route.', 'Occasional delays alter his routine even on good days.'], 2, 'El riesgo de esperar media hora le obliga a salir antes todos los días.'],
        ['What does “hardly entitle us” convey?', ['Insufficient grounds for a sweeping reversal', 'A legal restriction imposed by the operator', 'An unwillingness to visit the terminal again'], 0, 'La revista solo observó dos mañanas. No tiene pruebas suficientes para afirmar lo contrario del titular original.'],
        ['How does the final sentence position the editor?', ['As openly hostile to commuters', 'As willing to make a joke at the publication’s expense', 'As convinced that excitement outweighs accuracy'], 1, 'El comentario contrapone un titular menos emocionante con la falta de rigor de la propia revista.'],
        ['Which new evidence would most directly address the original claim?', ['Fuel consumption per crossing', 'The capacity of the largest vessel', 'Comparable passenger journey times including queues before and after the change'], 2, 'Para comprobar el cambio en el tiempo total hacen falta mediciones comparables de ambas etapas antes y después.']
      ],
      foco: 'Una oración encabezada por “What” coloca la información clave al final. “What the survey overlooked was the cost of waiting” dirige la atención al coste omitido. Prueba a reconstruir la oración en orden habitual.',
      oral: 'En 2 minutos, defiende la corrección ante un lector molesto. Distingue el dato válido de la conclusión exagerada.',
      escrito: 'Escribe en inglés una rectificación de 80 a 110 palabras para los pasajeros. Conserva el dato válido y explica cómo investigarías el resto.',
      modelo: 'Our spring report overstated the benefits of the new timetable. The twelve minutes saved refer to the crossing itself. What our headline overlooked was the time passengers spend waiting to board, particularly when a vessel reaches capacity. We apologise for suggesting that everyone could expect a shorter journey. We will compare waiting and crossing times on equivalent weekdays under both timetables, paying particular attention to passengers unable to board their first ferry. Until those records are available, we cannot say how much time the average passenger saves.',
      criterios: ['¿Delimitaste qué representan los doce minutos?', '¿Evitaste generalizar a partir de dos días?', '¿Propusiste una comparación antes y después?']
    },
    {
      id: 'debate-5', nivel: 'C1', titulo: 'Minutes of a rather short meeting',
      texto: [
        'Acquisitions committee, Westmere Library. Item seven. The chair invited members to consider a publisher’s offer of unlimited access to its digital collection for the price of eighty printed volumes. The offer would lapse at midnight. Members noted that the accompanying contract ran to forty pages, of which the publisher had kindly supplied the first six.',
        'The treasurer reminded the committee that the library had spent almost its entire acquisitions budget. She could, at a pinch, release the necessary funds by postponing the replacement of damaged dictionaries. These, she observed, were seldom consulted. The reference librarian pointed out that the dictionaries had been kept behind the desk since February to prevent further damage. No notice of their whereabouts had been displayed.',
        'Turning to the digital collection, the schools representative asked how many pupils could borrow the same title simultaneously. The publisher’s email, read aloud by the chair, assured members that there was no limit to the number of titles a pupil could borrow. The representative thanked the chair and repeated her question.',
        'The archivist proposed that the library seek a guarantee of continued access to downloaded material should the publisher cease trading. The treasurer asked whether any such guarantee could be enforced. The question was entered in the minutes at the archivist’s insistence.',
        'With nine minutes remaining before the caretaker locked the building, members resolved to request the missing pages and an extension of the offer. The chair undertook to write immediately. For the avoidance of doubt, the committee authorised no expenditure. The motion to postpone the purchase of dictionaries was withdrawn without a vote. A small handwritten sign was placed on the reference desk.'
      ],
      glosario: [
        ['lapse', 'caducar', 'Your reservation will lapse after twenty minutes.'],
        ['at a pinch', 'en caso de apuro', 'At a pinch, the kitchen can seat twelve.'],
        ['whereabouts', 'paradero o ubicación', 'Nobody knew the whereabouts of the spare key.'],
        ['undertook to', 'se comprometió a', 'The organiser undertook to contact every applicant.']
      ],
      preguntas: [
        ['Why might the word “kindly” raise a smile?', ['The publisher has supplied only a fraction of the contract.', 'The chair is known for generous gifts.', 'The library has already received a refund.'], 0, 'La cortesía aparente resalta que se recibieron apenas seis páginas de cuarenta.'],
        ['What weakens the treasurer’s case about the dictionaries?', ['Their replacement cost has doubled.', 'A vote had already settled the issue.', 'Readers may simply have been unable to locate them.'], 2, 'Estaban guardados y no había aviso. El escaso uso no demuestra por sí solo falta de interés.'],
        ['What distinction does the schools representative insist on?', ['Printed pages versus downloaded files', 'Users per title versus titles per user', 'Pupil borrowing versus staff borrowing'], 1, 'Pregunta cuántas personas pueden acceder al mismo libro. La respuesta indica cuántos libros puede tomar una persona.'],
        ['What does “undertook to” establish about the chair?', ['A commitment to act', 'Confirmation that the publisher agreed', 'Permission to make the purchase'], 0, 'La presidencia se comprometió a escribir. No consta una respuesta ni autorización de gasto.'],
        ['What is the most plausible function of the final sign?', ['To announce the digital subscription', 'To restrict access to the reading room', 'To remedy an overlooked barrier to using existing books'], 2, 'El cartel retoma la falta de aviso sobre los diccionarios y sugiere una solución inmediata de bajo coste.']
      ],
      foco: 'En actas, el verbo de reporte precisa el grado de compromiso. “The panel considered a delay” registra deliberación. “The panel resolved to delay the vote” registra una decisión. Ninguna frase confirma que la acción ya ocurrió.',
      oral: 'En 90 segundos, interpreta a la representante escolar. Reformula tu pregunta con un ejemplo de una clase de treinta alumnos y pide una respuesta precisa.',
      escrito: 'Redacta en inglés un correo formal de 80 a 110 palabras al proveedor. Pide los términos completos, aclara el acceso simultáneo y solicita más tiempo sin aceptar la oferta.',
      modelo: 'Dear Sales Team, Thank you for outlining your subscription proposal. Our committee would welcome the remaining thirty-four pages of the contract before reaching a decision. Could you also confirm whether thirty pupils could open the same book at the same time, each using a separate account? We understand that an individual may borrow several titles, but our question concerns simultaneous access to a single work. We would appreciate a seven-day extension to review your response. This request carries no commitment to purchase. Yours sincerely, Robin Lane',
      criterios: ['¿Formulaste una pregunta inequívoca sobre simultaneidad?', '¿Solicitaste un plazo concreto y el contrato completo?', '¿Evitaste asumir un compromiso de compra?']
    },
    {
      id: 'debate-6', nivel: 'C1', titulo: 'An invitation to disagree',
      texto: [
        'Opening statement by the editor of Field Notes. Every article we accept now comes with an invitation to a second researcher to write a short dissenting commentary. The aim is to bring into public view the disagreements that ordinarily survive only in private correspondence. We pay the commentator the same fee as the author. A well argued objection can take just as long to compose.',
        'Letter from a former contributor. I once spent a fortnight tracing a discrepancy in a set of rainfall records. The author had inadvertently counted the last day of June twice. We corrected the table before publication, and the central argument emerged intact. Under your new arrangement I might have been tempted to save the discovery for a splendidly titled rebuttal. Would your readers have been better served?',
        'There is a further risk. Two pieces of equal length, printed side by side, suggest a dispute of equal substance. Sometimes the most honest response to a paper is that its conclusions are thoroughly unremarkable and almost certainly sound. I doubt you would pay me much to say so.',
        'Editor’s reply. As it happens, we would. The invitation may be declined, and payment is due for a considered assessment regardless of its verdict. Your letter does, however, expose a flaw in our choice of words. By asking for dissent we may inadvertently have advertised a preference for it. Future invitations will ask for an independent assessment. We shall also require factual corrections to be passed on to the author before either piece goes to press. Whether the two contributions merit equal prominence will remain a matter for editorial judgement.'
      ],
      glosario: [
        ['dissenting', 'que expresa desacuerdo', 'A dissenting judge questioned the interpretation.'],
        ['inadvertently', 'sin darse cuenta', 'I inadvertently attached an earlier draft.'],
        ['rebuttal', 'refutación', 'Her rebuttal addressed each objection in turn.'],
        ['as it happens', 'pues resulta que', 'As it happens, I have a spare copy.']
      ],
      preguntas: [
        ['What is the contributor’s rainfall story intended to illustrate?', ['A fundamental weakness in the study’s central claim', 'The expense of maintaining weather stations', 'An incentive to delay a useful correction'], 2, 'El ejemplo imagina reservar el hallazgo para una refutación llamativa en vez de corregir la tabla de inmediato.'],
        ['What concern underlies the reference to equal length?', ['Layout may exaggerate the strength of a disagreement.', 'Authors need more space to explain rainfall.', 'Short articles are necessarily less reliable.'], 0, 'Piezas con idéntico espacio pueden aparentar igual peso argumentativo aunque las pruebas difieran.'],
        ['What does “we would” refer back to?', ['Declining a commentary without explanation', 'Paying for a thoughtful endorsement', 'Printing a correction as a separate article'], 1, 'La respuesta retoma la duda de que se pague por considerar sólido el trabajo. El pago no depende del veredicto.'],
        ['Which aspect of the original arrangement is explicitly revised?', ['The amount paid to each author', 'The subject matter of the papers', 'The wording used to recruit commentators'], 2, 'La invitación pasará de solicitar disenso a pedir una evaluación independiente.'],
        ['Which issue is left to discretion rather than settled by a fixed rule?', ['How conspicuously each contribution appears', 'Whether factual corrections must be shared', 'Whether supportive assessments qualify for payment'], 0, 'La última oración deja la prominencia de los textos en manos del criterio editorial.']
      ],
      foco: 'La elipsis evita repetir un verbo ya expresado. En “They feared nobody would object, but several people did”, did recupera object. Al reconstruir una respuesta breve, conserva la afirmación o negación del original.',
      oral: 'Durante 2 minutos, defiende una política editorial ante un comité. Concede un riesgo, responde a una objeción y explica qué decisión dejarías abierta.',
      escrito: 'Escribe en inglés una síntesis neutral de 80 a 110 palabras para nuevos colaboradores. Contrasta las dos voces y distingue las normas de las decisiones discrecionales.',
      modelo: 'The editor hopes to make scholarly disagreements visible, whereas a former contributor worries that inviting dissent could reward delayed corrections and give minor objections undue prominence. In response, the journal will request independent assessments and require factual errors to be reported to authors before publication. Reviewers may decline an invitation. Those who submit a considered assessment will receive the same fee as the author, even if they endorse the paper. The editor retains discretion over the relative prominence of each piece, so equal payment does not guarantee equal space.',
      criterios: ['¿Atribuiste las posturas a sus autores?', '¿Diferenciaste el pago de la prominencia editorial?', '¿Mantuviste un tono neutral y preciso?']
    }
  ];

  if (typeof module !== 'undefined') module.exports = items;
  else window.lecturasDebates = items;
})();
