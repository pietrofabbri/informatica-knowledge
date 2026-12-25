# Logica, area E: Sillogistica — Spiegazioni

**Data:** 25/12/2026 · **Autore:** Pietro Fabbri (con Claude). Una riga per argomento, stesso codice e titolo di `mappa-logica-E.md`. 📖 = dove verificare e approfondire (chiavi in `fonti.json`): le fonti servono a controllare, il testo non ne è un riassunto.

## E1 Enunciati categorici
- **E1.1** *Soggetto, copula, predicato* — Per la logica tradizionale una frase dice qualcosa (predicato) di qualcosa (soggetto), e il verbo essere li unisce: «il cane | è | un animale». Anche «il cane corre» va letto «il cane è corrente». · 📖 s:aristotle-logic
- **E1.2** *Le quattro forme: A, E, I, O* — A: tutti gli S sono P. E: nessun S è P. I: qualche S è P. O: qualche S non è P. Le vocali vengono da «affirmo» e «nego». Con queste quattro forme lavora tutta la sillogistica. · 📖 s:square
- **E1.3** *Quantità e qualità* — La quantità dice di quanti si parla, tutti o qualcuno; la qualità se si afferma o si nega. «Nessun gatto abbaia» è universale e negativa. · 📖 s:square
- **E1.4** *Distribuzione dei termini* — In «tutti i gatti sono animali» si parla di tutti i gatti ma non di tutti gli animali: solo il primo termine è distribuito. La nozione serve a riconoscere a colpo d'occhio certi sillogismi sbagliati. · 📖 s:medieval-terms
- **E1.5** *Rappresentare le forme con diagrammi di Venn* — Due cerchi che si toccano, uno per S e uno per P. «Tutti gli S sono P» si segna oscurando la parte di S fuori da P: lì non c'è nessuno. Una crocetta indica che qualcuno c'è. · 📖 s:diagrams
- **E1.6** *Diagrammi di Eulero e confronto con Venn* — Eulero disegna la situazione com'è: un cerchio dentro l'altro. Venn tiene fissi i cerchi sovrapposti e segna le zone vuote. Il primo è più immediato, il secondo rappresenta anche ciò che non si sa. · 📖 s:diagrams
- **E1.7** *Singolari e indefiniti nella logica tradizionale* — «Socrate è mortale» non dice né tutti né qualcuno: la tradizione lo trattò come universale, perché parla di tutto ciò a cui il nome si applica. «L'uomo è mortale» invece va interpretato di volta in volta. · 📖 s:medieval-syllogism

## E2 Inferenze immediate
- **E2.1** *Quadrato delle opposizioni* — Ai quattro angoli stanno le quattro forme, e i lati dicono come si influenzano: A e O si contraddicono, A ed E non possono essere vere insieme, da A scende I. Nel disegno c'è mezza logica antica. · 📖 s:square
- **E2.2** *Conversione, obversione, contrapposizione* — «Nessun gatto è un cane» si può girare: nessun cane è un gatto. «Tutti i gatti sono animali» no. Obvertire è negare due volte; contrapporre è passare a «ciò che non è animale non è gatto». · 📖 s:square
- **E2.3** *Importo esistenziale* — «Tutti gli S sono P» implica che ci siano degli S? Per l'uso comune e per la tradizione di solito sì; per la logica moderna no, e «tutti i marziani sono biondi» risulta vera. · 📖 s:square
- **E2.4** *Quadrato aristotelico e quadrato moderno* — Se i termini possono essere vuoti, del quadrato restano valide solo le diagonali: A e O, E e I si contraddicono, ma da «tutti» non segue più «qualcuno». È il prezzo della lettura moderna. · 📖 s:square
- **E2.5** *Esagono delle opposizioni ed estensioni* — Aggiungendo «tutti o nessuno» e «alcuni sì e alcuni no» il quadrato diventa un esagono, proposto a metà Novecento da Jacoby, Sesmat e Blanché. Lo stesso schema ordina obbligatorio, permesso e vietato. · 📖 s:square

## E3 Il sillogismo
- **E3.1** *Struttura: termine maggiore, minore, medio* — «Ogni uomo è mortale, ogni greco è uomo, dunque ogni greco è mortale.» «Greco» è il minore, «mortale» il maggiore, «uomo» il medio: collega gli altri due e poi sparisce. · 📖 s:aristotle-logic
- **E3.2** *Figure e modi* — La figura dice dove sta il termine medio nelle premesse; il modo quali forme (A, E, I, O) si usano. Quattro figure per 64 combinazioni fanno 256 possibili sillogismi, quasi tutti sbagliati. · 📖 s:medieval-syllogism
- **E3.3** *Regole del sillogismo* — Il medio va distribuito almeno una volta; da due negative non segue nulla; se una premessa è negativa lo è la conclusione. Poche regole così scartano tutti i modi non validi. · 📖 s:medieval-syllogism
- **E3.4** *Verificare un sillogismo con i diagrammi di Venn* — Tre cerchi intrecciati, si segnano solo le premesse, poi si guarda: la conclusione si vede già? Se sì il sillogismo vale. Non si aggiunge mai nulla per farla comparire. · 📖 s:diagrams
- **E3.5** *I modi validi e i nomi medievali (Barbara, Celarent...)* — Le vocali dei nomi indicano le forme: bArbArA è AAA, cElArEnt è EAE. Le consonanti dicono come ridurre il modo alla prima figura. Erano filastrocche per ricordare a memoria. · 📖 s:medieval-syllogism
- **E3.6** *Riduzione alla prima figura* — Aristotele considera evidenti i sillogismi della prima figura e mostra che gli altri vi si riconducono, girando qualche premessa o ragionando per assurdo. È il primo sistema deduttivo della storia. · 📖 s:aristotle-logic
- **E3.7** *Dimostrare che un modo è invalido per controesempio* — Per bocciare un modo Aristotele sceglie termini concreti con premesse vere e conclusione falsa: «ogni cavallo è animale, ogni uomo è animale» e nessun uomo è cavallo. Il metodo è lo stesso che si usa oggi. · 📖 s:aristotle-logic
- **E3.8** *Sillogismi con premesse in lingua ordinaria* — «Solo chi studia passa; Luca è passato.» Prima di giudicare bisogna rimettere in forma: chi passa studia; Luca passa; dunque Luca studia. Metà del lavoro è trovare i tre termini. · 📖 s:aristotle-logic
- **E3.9** *Soriti e catene di sillogismi* — Più sillogismi in fila, saltando le conclusioni intermedie: ogni A è B, ogni B è C, ogni C è D, dunque ogni A è D. Lewis Carroll ne inventò di divertentissimi con decine di premesse. · 📖 s:aristotle-logic

## E4 Oltre la sillogistica classica
- **E4.1** *Tradurre la sillogistica nella logica dei predicati* — «Ogni uomo è mortale» diventa: per ogni x, se x è uomo allora x è mortale. I modi che richiedono l'esistenza di qualcuno valgono solo aggiungendola come premessa. · 📖 s:aristotle-logic
- **E4.2** *Perché la sillogistica non tratta le relazioni* — «I cavalli sono animali, dunque la testa di un cavallo è la testa di un animale.» È ovvio, ma con soli termini e copula non si dimostra. Augustus De Morgan usò esempi simili per chiedere una logica delle relazioni. · 📖 s:aristotle-logic
- **E4.3** *Sillogistica modale di Aristotele* — «Necessariamente ogni uomo è animale; ogni greco è uomo»: ne segue che necessariamente ogni greco è animale? Aristotele dice sì, i suoi allievi no. Se ne discute ancora. · 📖 s:logic-modal-origins
- **E4.4** *Logica dei termini moderna (Sommers)* — Fred Sommers riscrisse la logica dei termini con segni più e meno, come un'algebra: «ogni S è P» è −S + P. L'idea è che stia più vicina al modo in cui parliamo delle formule con variabili. · 📖 s:logical-form
- **E4.5** *Logica naturale: inferenze per monotonia direttamente sulla lingua* — «Nessuno ha mangiato frutta» implica «nessuno ha mangiato mele»; «qualcuno ha mangiato mele» implica «qualcuno ha mangiato frutta». Basta sapere se un posto della frase accetta termini più larghi o più stretti. · 📖 s:generalized-quantifiers
- **E4.6** *Sillogismi con quantificatori generalizzati (la maggior parte)* — «La maggior parte degli A sono B; la maggior parte degli A sono C; dunque qualche B è C.» È valido e la sillogistica classica non può esprimerlo: due maggioranze devono per forza sovrapporsi. · 📖 s:generalized-quantifiers
- **E4.7** *Dimostrazione scientifica negli Analitici secondi* — Sapere scientificamente, per Aristotele, è derivare una cosa dalle sue cause a partire da principi primi. Non basta che la conclusione segua: le premesse devono spiegare. È il modello che guiderà la scienza per secoli. · 📖 s:aristotle-logic
