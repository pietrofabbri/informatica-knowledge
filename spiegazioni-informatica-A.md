# Informatica, area A: Matematica e logica — Spiegazioni

**Data:** 26/12/2026 · **Autore:** Pietro Fabbri (con Claude). Una riga per argomento, stesso codice e titolo di `mappa-informatica-A.md`. 📖 = dove verificare e approfondire (chiavi in `fonti.json`): le fonti servono a controllare, il testo non ne è un riassunto.

## A1 Aritmetica e algebra

## A1.1 Insiemi numerici
- **A1.1.1** *Numeri naturali: successore, operazioni, ordinamento* — Uno, due, tre: da ogni numero si passa al successivo aggiungendo uno, e non si finisce mai. Contare, sommare, mettere in fila nascono da qui. Anche un ciclo che ripete dieci volte non fa altro. · 📖 prec
- **A1.1.2** *Interi relativi, valore assoluto* — Servono i numeri sotto lo zero per i debiti, le temperature, i piani interrati. Il valore assoluto guarda solo quanto si è lontani da zero: −5 e 5 distano uguale. Utile quando conta la differenza e non il verso. · 📖 prec
- **A1.1.3** *Razionali: frazioni, rappresentazione decimale limitata e periodica* — Tre quarti di pizza, o 0,75: due scritture dello stesso numero. Alcune frazioni finiscono, altre si ripetono per sempre, come 1/3. Quali finiscono dipende dalla base in cui si scrive, e per i computer è un guaio. · 📖 prec
- **A1.1.4** *Reali e irrazionali; approssimazione, cifre significative* — La diagonale di un quadrato di lato 1 non è una frazione: le cifre di √2 vanno avanti senza ripetersi. Nessuna macchina può scriverle tutte. Si approssima, e si dichiara fino a quale cifra fidarsi. · 📖 prec
- **A1.1.5** *Notazione scientifica e ordini di grandezza* — La massa della Terra è circa 6 × 10²⁴ kg. Si scrive la parte importante e a lato quanti zeri. L'ordine di grandezza aiuta a capire al volo se un risultato è plausibile o sbagliato di mille volte. · 📖 prec

## A1.2 Potenze e logaritmi
- **A1.2.1** *Potenze a esponente intero e loro proprietà* — 2⁵ vuol dire cinque due moltiplicati tra loro: 32. Quando si moltiplicano potenze con la stessa base gli esponenti si sommano. Da questa regola escono anche 2⁰ = 1 e 2⁻¹ = un mezzo. · 📖 prec
- **A1.2.2** *Potenze di 2 e di 10 (tabella da 2⁰ a 2²⁰; 2¹⁰ ≈ 10³)* — 1, 2, 4, 8, 16, fino a 1024: ogni bit in più raddoppia le possibilità. 2¹⁰ è quasi mille, e basta questo per stimare a mente. Venti bit fanno circa un milione, trenta un miliardo. · 📖 prec
- **A1.2.3** *Radici ed esponenti razionali* — Se 3² fa 9, la radice di 9 fa 3: torna indietro. Si può scrivere come esponente un mezzo, e le regole delle potenze continuano a valere. Con i numeri negativi la radice quadrata reale non c'è. · 📖 prec
- **A1.2.4** *Funzione esponenziale; crescita esponenziale* — Un messaggio inoltrato da ognuno a due persone: all'inizio pochi, poi tutti. Quando si moltiplica a ogni passo, si parte piano e si esplode. La nostra intuizione, abituata alle somme, sbaglia quasi sempre per difetto. · 📖 prec
- **A1.2.5** *Logaritmi (in particolare log₂), proprietà, cambiamento di base* — Quante volte devo dimezzare 1024 per arrivare a 1? Dieci: è il logaritmo in base 2. Conta i passi quando ogni passo divide. Per questo cercare in un elenco ordinato di un milione di nomi ne richiede venti. · 📖 prec
- **A1.2.6** *Confronto di crescite: costante, logaritmica, lineare, n log n, polinomiale, esponenziale, fattoriale* — Con mille elementi, un metodo n log n fa circa diecimila operazioni, uno n² un milione, uno 2ⁿ più degli atomi dell'universo. Per dati piccoli non si nota. Per dati grandi decide che cosa è possibile. · 📖 prec

## A1.3 Divisibilità
- **A1.3.1** *Divisione euclidea: quoziente e resto* — Diciassette caramelle in sacchetti da cinque: tre sacchetti e ne avanzano due. Quoziente e resto sono unici. In quasi tutti i linguaggi il resto si scrive %, e serve per orologi, turni, giorni della settimana. · 📖 mcs
- **A1.3.2** *Multipli, divisori, criteri di divisibilità* — Dodici è multiplo di 3 perché 3 ci sta esattamente. Per sapere se 471 si divide per 3 basta sommare le cifre: 12, sì. I criteri non sono magie, dipendono dallo scrivere in base dieci. · 📖 mcs
- **A1.3.3** *Numeri primi, crivello di Eratostene, fattorizzazione unica* — Si divide solo per uno e per sé stesso. Cancellando i multipli di 2, poi di 3, di 5, restano loro: è il crivello. Ogni numero si scompone in primi in un solo modo, come una ricetta senza sostituti. · 📖 mcs
- **A1.3.4** *MCD e mcm; algoritmo di Euclide* — Per ridurre 252/105 serve il divisore comune più grande. Euclide: dividi, poi dividi il più piccolo per il resto, finché il resto è zero. Esce 21. Ha più di duemila anni e si usa ancora, uguale. · 📖 mcs
- **A1.3.5** *Identità di Bézout, algoritmo di Euclide esteso* — Con secchi da 3 e da 5 litri si può misurare un litro: 2×3 − 5 = 1. In generale si ottiene sempre il massimo comun divisore. Il metodo esteso trova anche quante volte usare ciascuno. · 📖 mcs

## A1.4 Aritmetica modulare
- **A1.4.1** *Congruenze, "aritmetica dell'orologio"* — Sono le 10, fra cinque ore saranno le 3. Contare in tondo: conta solo il resto. Due numeri sono congruenti modulo 12 se sull'orologio cadono nello stesso punto. Ci si basa molta crittografia. · 📖 mcs
- **A1.4.2** *Operazioni modulo n, inverso moltiplicativo* — Somme e prodotti si fanno come sempre e poi si tiene il resto. Dividere è più strano: si cerca il numero che, moltiplicato, dà 1. Modulo 7 l'inverso di 3 è 5, perché 15 lascia 1. Non sempre esiste. · 📖 mcs
- **A1.4.3** *Esponenziazione modulare veloce (square-and-multiply)* — Per calcolare 3¹⁰⁰ modulo 7 non servono cento moltiplicazioni: si eleva al quadrato più volte e si tengono solo i pezzi utili, leggendo l'esponente in binario. Senza questo trucco i siti sicuri sarebbero impossibili. · 📖 mcs
- **A1.4.4** *Piccolo teorema di Fermat; funzione φ e teorema di Eulero* — Se p è primo e non divide a, allora a elevato a p−1 lascia resto 1 diviso per p. Eulero lo estese a ogni modulo, contando i numeri che non hanno divisori in comune con esso. È il cuore di RSA. · 📖 mcs
- **A1.4.5** *Teorema cinese del resto* — Un numero lascia resto 2 diviso 3 e resto 3 diviso 5: è 8, unico fino a 15. Conoscere i resti rispetto a moduli senza divisori comuni equivale a conoscere il numero. Così si spezza un calcolo grande. · 📖 mcs

## A1.5 Algebra elementare
- **A1.5.1** *Espressioni letterali; la lettera come incognita, parametro, variabile* — In «2x + 1 = 7» la x è da scoprire; nel perimetro 4l la l può essere qualunque cosa; in y = mx la m è fissata, una volta per retta. Stessa grafia, tre mestieri. Confonderli è l'inciampo più comune. · 📖 prec
- **A1.5.2** *Equazioni e disequazioni lineari* — «Pago 5 euro fissi più 2 all'ora, ho 15 euro: quante ore?» Si fa la stessa cosa da entrambi i lati finché l'incognita resta sola. Con maggiore o minore, moltiplicare per un negativo rovescia il verso. · 📖 prec
- **A1.5.3** *Sistemi lineari* — Due caffè e un cornetto costano 4 euro, un caffè e un cornetto 2,70. Due condizioni insieme fissano due prezzi. A volte la soluzione è una, a volte nessuna, a volte infinite: due rette possono anche coincidere. · 📖 prec
- **A1.5.4** *Polinomi; equazioni di secondo grado* — Un pallone lanciato segue una curva con dentro un quadrato: chiedersi quando tocca terra è un'equazione di secondo grado. Può avere due soluzioni reali, una o nessuna. Lo dice subito il numero sotto la radice. · 📖 prec
- **A1.5.5** *Sommatorie e produttorie (notazione Σ, Π); somme notevoli aritmetiche e geometriche* — Σ dice «somma tutti questi», Π «moltiplicali»: sono cicli scritti in una riga. Da 1 a 100 fa 5050, accoppiando primo e ultimo. E 1+2+4+8 fa sempre uno in meno della potenza successiva. · 📖 prec

## A2 Logica

## A2.1 Logica proposizionale
- **A2.1.1** *Enunciati e valori di verità* — «Piove» può essere vero o falso; «Chiudi la porta!» no. La logica comincia scegliendo le frasi che hanno un valore. Quale sia non le interessa: le interessa che cosa segue da che cosa. · 📖 mcs
- **A2.1.2** *Connettivi NOT, AND, OR* — «Ho il biglietto E il documento» richiede entrambi. «Contanti O carta» ne accetta uno, o anche due. NON ribalta. Bastano queste tre parole per descrivere un filtro di ricerca o la regola di un cancello. · 📖 mcs, s:connectives-logic
- **A2.1.3** *XOR, implicazione, bicondizionale; NAND e NOR* — «O l'uno o l'altro, non entrambi» è XOR, come due interruttori per la stessa lampada. «Se piove prendo l'ombrello» è falsa solo se piove e non lo prendo. NAND e NOR sono la E e la O negate. · 📖 mcs, s:connectives-logic
- **A2.1.4** *Tavole di verità; tautologie e contraddizioni* — Si scrivono tutte le combinazioni di vero e falso e si guarda che cosa esce. Se è sempre vero, la frase non dice niente del mondo: «piove o non piove». Con venti variabili le righe sono già un milione. · 📖 s:logic-propositional
- **A2.1.5** *Equivalenze logiche; leggi di De Morgan* — «Non (freddo e buio)» equivale a «non freddo, oppure non buio». Negando, la E diventa O: qui si sbagliano molti if. Due espressioni sono equivalenti se hanno la stessa tabella, e si può scegliere la più leggibile. · 📖 s:logic-propositional
- **A2.1.6** *Forme normali congiuntiva e disgiuntiva (CNF, DNF)* — Ogni formula si può riscrivere come «O» di tante «E», una per ogni riga vera della tabella, oppure all'incontrario. Più lunga, ma ordinata. I programmi che cercano soluzioni logiche vogliono di solito la forma congiuntiva. · 📖 s:logic-propositional
- **A2.1.7** *Conseguenza logica; regole di inferenza (modus ponens, modus tollens); deduzione naturale* — Se piove la strada è bagnata; piove; quindi è bagnata. Se non è bagnata, non piove. Dal fatto che sia bagnata, invece, non segue niente: può essere passato il lavastrade. Poche regole, usate a catena. · 📖 s:logical-consequence
- **A2.1.8** *Completezza funzionale (ogni funzione booleana si esprime con i soli NAND)* — Con abbastanza porte NAND si costruisce qualunque circuito: NON x è x NAND x, e da lì tutto il resto. Per una fabbrica è comodo: un solo tipo di mattone ripetuto miliardi di volte. · 📖 mcs, div

## A2.2 Logica dei predicati
- **A2.2.1** *Predicati, dominio, variabili libere e vincolate* — «x è pari» non è né vero né falso finché non si dice chi è x. È una domanda con uno spazio vuoto. Bisogna anche dire dove si pesca: tra i numeri, tra gli studenti? La stessa frase cambia valore. · 📖 mcs
- **A2.2.2** *Quantificatori ∀ ed ∃; negazione dei quantificatori* — «Tutti hanno consegnato» si smentisce trovandone uno, non dicendo che nessuno ha consegnato. L'ordine conta: «ognuno ha una madre» non vuol dire che una madre valga per tutti. Negare scambia i due simboli. · 📖 s:quantification
- **A2.2.3** *Formalizzare enunciati del linguaggio naturale* — «Solo i soci entrano» significa: se entri sei socio. Non che tutti i soci entrino. Tradurre in simboli costringe a scegliere tra letture che nel parlare convivono. È lo stesso lavoro di chi scrive le regole di un programma. · 📖 s:logical-form
- **A2.2.4** *Interpretazioni e modelli (semantica di Tarski)* — «Per ogni x c'è un y più piccolo»: vero per gli interi, falso per i naturali. Una formula da sola è solo inchiostro; diventa vera o falsa quando si dice di quali oggetti parla. · 📖 s:tarski-truth, s:model-theory
- **A2.2.5** *Forma a clausole, unificazione, risoluzione* — Si trasforma tutto in «questo o quello», si aggiunge la negazione di ciò che si vuole provare e si cerca un assurdo. Unificare è trovare come far combaciare due frasi con variabili. Così ragiona Prolog. · 📖 s:reasoning-automated

## A2.3 Tecniche di dimostrazione
- **A2.3.1** *Che cos'è una dimostrazione: ipotesi, tesi, controesempio* — Provare con mille casi convince, non dimostra: il milleunesimo può fallire. Una dimostrazione parte da ciò che si concede e arriva alla tesi senza salti. Per abbattere un «sempre», invece, basta un caso contrario. · 📖 mcs
- **A2.3.2** *Dimostrazione diretta e per contrapposizione* — Si va dritti dalle ipotesi alla conclusione. Oppure si prova la strada equivalente: invece di «se n² è pari allora n è pari», «se n è dispari anche n² lo è». A volte è molto più corta. · 📖 mcs
- **A2.3.3** *Dimostrazione per assurdo* — Si suppone il contrario e si mostra che porta a un guaio. Supponi che i primi siano finiti: moltiplicali, aggiungi uno, e nessuno di loro divide il risultato. Quindi ne mancava uno. · 📖 mcs
- **A2.3.4** *Induzione matematica (semplice e forte)* — Se cade la prima tessera, e ogni tessera fa cadere la successiva, cadono tutte. Due cose da controllare e si copre l'infinito. Nella versione forte si può usare che sono già cadute tutte le precedenti. · 📖 mcs
- **A2.3.5** *Induzione strutturale (su liste, alberi, formule)* — Una lista è vuota, oppure è un elemento seguito da una lista. Se una proprietà vale per quella vuota e resiste all'aggiunta, vale per ogni lista. È l'induzione adattata a cose costruite a pezzi. · 📖 mcs
- **A2.3.6** *Invarianti: dimostrare che una proprietà si conserva a ogni passo* — Se una pedina si muove solo in diagonale, il colore della casella non cambia mai: inutile cercare la mossa che la porta sull'altro. Trovare ciò che resta fermo mentre tutto si muove spiega perché un ciclo è corretto. · 📖 mcs

## A2.4 Sistemi formali · [3]
- **A2.4.1** *Sintassi e semantica di un linguaggio logico* — Da una parte le regole di scrittura, dall'altra il significato. «))x∀(» è sbagliata come forma; «ogni numero è pari» è scritta bene ed è falsa. Lo stesso programma può compilare senza errori e fare la cosa sbagliata. · 📖 s:logic-classical
- **A2.4.2** *Assiomi e regole di inferenza; derivazioni* — Pochi punti di partenza e poche mosse permesse, come negli scacchi. Una derivazione è una lista di righe, ognuna giustificata da un numero. Non serve capire per controllarla: può farlo una macchina. · 📖 s:proof-theory
- **A2.4.3** *Correttezza e completezza (teorema di completezza di Gödel)* — Corretto: ciò che si deriva è vero. Completo: ciò che è sempre vero si può derivare. Gödel mostrò nel 1929 che per la logica dei predicati valgono entrambe. Il suo teorema più famoso parla di altro. · 📖 s:goedel
- **A2.4.4** *Decidibilità della logica proposizionale; semi-decidibilità della logica del primo ordine* — Per le frasi con soli E, O, NON basta la tabella: prima o poi si sa. Con «per ogni» ed «esiste» no: se una formula è valida lo si scopre, se non lo è si può cercare per sempre. · 📖 s:computability

## A2.5 Incompletezza · [4]
- **A2.5.1** *Aritmetica di Peano* — Zero, il successivo, e l'induzione: poche regole da cui escono somma, prodotto e quasi tutta l'aritmetica che usiamo. Sembrava bastassero per ogni verità sui numeri. Si scoprì che non bastano. · 📖 s:goedel-incompleteness
- **A2.5.2** *Teoremi di incompletezza di Gödel e loro legame con il problema della fermata* — In ogni teoria coerente, con regole verificabili e abbastanza aritmetica, c'è una frase che non si può né dimostrare né confutare. È parente del fatto che nessun programma sappia dire se ogni altro si fermerà. · 📖 s:goedel-incompleteness

## A2.6 Logiche non classiche
- **A2.6.1** *Logiche a più valori (a tre valori: il NULL di SQL)* — «Ha più di 18 anni?» Se l'età manca, la risposta non è né sì né no: è «non so». SQL ragiona così, e chi cerca chi non ha 18 anni perde le righe vuote. Terzo valore, primo bug. · 📖 s:logic-manyvalued
- **A2.6.2** *Logica fuzzy: gradi di verità* — A 24 gradi fa caldo? Abbastanza: diciamo 0,6. Invece di un taglio netto si usano sfumature, come fanno alcuni condizionatori e lavatrici. Un grado di verità non è una probabilità: non dice quanto è incerto. · 📖 s:logic-fuzzy
- **A2.6.3** *Logica modale: necessità e possibilità* — «Potrebbe piovere», «deve essere così». Si immaginano altri mondi possibili: necessario è ciò che vale in tutti, possibile ciò che vale in almeno uno. Cambiando i mondi si parla di sapere, di obblighi, di tempo. · 📖 s:logic-modal
- **A2.6.4** *Logiche temporali (LTL, CTL)* — «Prima o poi il semaforo diventa verde», «non saranno mai verdi entrambi». Aggiunge «sempre», «alla fine», «finché». Una segue una sola storia, l'altra i futuri che si aprono. Si usa per controllare chip e protocolli. · 📖 s:logic-temporal
- **A2.6.5** *Logica intuizionista* — Per dire che qualcosa esiste devi mostrarlo, e «o sì o no» non si dà per scontato. Più esigente, ha un premio: ogni dimostrazione contiene un procedimento. Per questo piace a chi progetta linguaggi. · 📖 s:logic-intuitionistic

## A3 Insiemi, relazioni, funzioni

## A3.1 Insiemi
- **A3.1.1** *Insieme e appartenenza; rappresentazioni per elencazione, per proprietà, con diagrammi di Venn* — Un sacco di cose dove non conta l'ordine e nessuna compare due volte. Si può elencare, {a, e, i, o, u}, o dare una regola, «le vocali». Due cerchi che si intersecano mostrano che cosa hanno in comune. · 📖 mcs
- **A3.1.2** *Sottoinsiemi, insieme vuoto, insieme delle parti* — Le vocali stanno dentro le lettere: è un sottoinsieme. Quello vuoto sta dentro tutti. Con tre ingredienti le pizze possibili, compresa la bianca, sono otto: 2 per ogni sì o no. · 📖 mcs
- **A3.1.3** *Unione, intersezione, differenza, complemento; corrispondenza con i connettivi logici* — Chi suona o canta, chi fa entrambe le cose, chi suona e non canta, chi non suona. Sono O, E, NON visti come gruppi di persone. Una ricerca con filtri è esattamente questo. · 📖 mcs
- **A3.1.4** *Prodotto cartesiano; coppie e n-uple* — Tre magliette e due pantaloni: sei coppie. La griglia della battaglia navale, B-7, ne è un esempio, e l'ordine conta. Con più caselle si hanno le righe di una tabella: nome, età, città. · 📖 mcs
- **A3.1.5** *Alfabeti, stringhe, sequenze; multiinsiemi* — «casa» è una fila di simboli presi da un alfabeto. Conta l'ordine e ci sono ripetizioni, al contrario degli insiemi. A metà strada i multiinsiemi, come le monete in tasca: tre da un euro, e l'ordine non importa. · 📖 mcs

## A3.2 Relazioni
- **A3.2.1** *Relazione binaria; rappresentazioni con matrice e con grafo* — «È amico di», «è minore di», «segue». È un insieme di coppie. Si può disegnare con frecce tra punti, oppure in una griglia con un segno dove la coppia c'è. I social ne hanno una enorme. · 📖 mcs
- **A3.2.2** *Proprietà: riflessiva, simmetrica, antisimmetrica, transitiva* — Sei parente di te stesso? Se io sono tuo collega tu lo sei mio? Se A segue B e B segue C, A segue C? Poche domande bastano a capire con che tipo di legame si ha a che fare. · 📖 mcs
- **A3.2.3** *Relazioni di equivalenza, classi, partizioni* — «Nato nello stesso mese» divide una classe in al massimo dodici gruppi, senza avanzi né sovrapposizioni. Succede ogni volta che un «essere uguali quanto a» è riflessivo, simmetrico e transitivo. · 📖 mcs
- **A3.2.4** *Ordini parziali e totali; diagrammi di Hasse* — Le taglie si mettono tutte in fila. I vestiti da indossare no: la calza prima della scarpa, ma tra guanti e sciarpa non c'è un prima. Il diagramma di Hasse disegna solo i passi necessari, dal basso in alto. · 📖 mcs
- **A3.2.5** *Chiusura transitiva* — Se ci sono voli Bologna–Roma e Roma–Palermo, da Bologna si arriva a Palermo. Si aggiungono tutte le coppie raggiungibili a catena finché non se ne trovano più. Le dipendenze nascoste di un programma si scoprono così. · 📖 mcs

## A3.3 Funzioni
- **A3.3.1** *Funzione come relazione; dominio, codominio, immagine* — A ogni persona la sua data di nascita: una sola uscita per ogni entrata. Due persone possono avere la stessa, ma nessuna ne ha due. L'immagine sono le date che capitano davvero, non tutte quelle possibili. · 📖 mcs
- **A3.3.2** *Funzioni iniettive, suriettive, biiettive; funzione inversa* — Iniettiva: niente doppioni, come il codice fiscale. Suriettiva: nessuna uscita resta scoperta. Se è entrambe, si può tornare indietro senza dubbi. Un cifrario deve poterlo fare; un riassunto no. · 📖 mcs
- **A3.3.3** *Composizione di funzioni* — Prima lavo, poi asciugo: l'uscita dell'una è l'entrata dell'altra. L'ordine conta, provate al contrario. Scrivere un programma è in gran parte comporre funzioni piccole di cui ci si fida. · 📖 mcs
- **A3.3.4** *Funzioni parziali, funzioni di più argomenti, currying* — La divisione non risponde se si divide per zero: è una funzione parziale. Una a due argomenti si può servire a rate: «somma 3» è già una funzione, che aspetta l'altro numero. Si chiama currying. · 📖 mcs
- **A3.3.5** *Funzioni notevoli per l'informatica: parte intera inferiore e superiore, mod, fattoriale* — Sei persone, ascensore da quattro: una corsa e mezza, quindi due. Si arrotonda in su. L'età si arrotonda in giù. Il fattoriale 5! conta gli ordini di cinque libri: 120, e cresce in fretta. · 📖 mcs

## A3.4 Cardinalità
- **A3.4.1** *Cardinalità finita; corrispondenza biunivoca* — Se ogni invitato ha una sedia e nessuna resta vuota, sono tanti quanti, senza contare. Confrontare accoppiando sembra banale. È l'idea che permette di parlare di «quanti» anche quando sono infiniti. · 📖 mcs
- **A3.4.2** *Insiemi infiniti numerabili* — I numeri pari sono tanti quanti tutti i naturali: basta accoppiare n con 2n. Si possono mettere in fila anche le frazioni. Un hotel infinito e pieno trova sempre posto, facendo spostare tutti di una stanza. · 📖 s:settheory-early
- **A3.4.3** *Diagonalizzazione di Cantor; insiemi non numerabili* — Qualcuno dice di avere elencato tutti i numeri decimali. Ne costruisco uno diverso dal primo nella prima cifra, dal secondo nella seconda, e così via: non è nell'elenco. Alcuni infiniti sono più grandi. · 📖 mcs, s:settheory-early
- **A3.5** *Definire per casi base e casi induttivi (numeri naturali, liste, alberi, espressioni)* — Un antenato è un genitore, o un antenato di un genitore. Sembra un giro vizioso, ma c'è un punto di partenza e ogni passo parla di qualcosa di più piccolo. Un'espressione, una cartella, un albero si definiscono così. · 📖 mcs

## A4 Matematica discreta

## A4.1 Combinatoria
- **A4.1.1** *Principi della somma e del prodotto; configurazioni possibili con n bit (2ⁿ)* — Se scelgo un primo o un dolce sommo, se scelgo un primo e un dolce moltiplico. Un bit ha due valori, otto ne hanno 2 per sé stesso otto volte: 256. Da qui quante password esistono. · 📖 mcs
- **A4.1.2** *Permutazioni, disposizioni, combinazioni* — Tre amici in fila: 6 modi. Podio tra dieci atleti: 720, l'ordine conta. Tre da mandare a comprare il pane tra dieci: 120, l'ordine non conta. La domanda è sempre questa: scambiandoli cambia qualcosa? · 📖 mcs
- **A4.1.3** *Coefficienti binomiali, triangolo di Tartaglia* — In quanti modi si scelgono 2 persone su 5? Dieci. Tutti questi numeri stanno in un triangolo dove ognuno è la somma dei due sopra. Sono anche i coefficienti di (a+b)ⁿ, e non è un caso. · 📖 mcs
- **A4.1.4** *Principio dei cassetti* — In un gruppo di 13 persone almeno due compiono gli anni nello stesso mese. Ovvio, e potentissimo: dice che qualunque funzione che riassume file lunghi in impronte corte ha per forza dei doppioni. · 📖 mcs
- **A4.1.5** *Principio di inclusione-esclusione* — In classe 12 suonano e 9 cantano, 4 fanno entrambe: gli artisti sono 17, non 21. Sommando si contano due volte quelli in mezzo. Con tre gruppi si toglie, poi si rimette ciò che si è tolto troppo. · 📖 mcs
- **A4.1.6** *Funzioni generatrici* — Si appende una successione ai coefficienti di un polinomio infinito e si fa algebra con quello. Contare i modi di dare un resto diventa moltiplicare polinomi. Strano finché non lo si vede funzionare. · 📖 mcs

## A4.2 Successioni e ricorrenze
- **A4.2.1** *Successioni definite per ricorrenza (Fibonacci)* — 1, 1, 2, 3, 5, 8: ogni numero è la somma dei due precedenti. Si dice come partire e come andare avanti. Comodo da scrivere; calcolarla alla lettera, richiamando due volte la regola, è lentissimo. · 📖 mcs
- **A4.2.2** *Progressioni aritmetiche e geometriche* — Aggiungo 5 euro al mese, oppure aumento del 5%: la prima cresce a gradini uguali, la seconda sempre più in fretta. Per entrambe la somma ha una formula corta, senza sommare tutto. · 📖 prec
- **A4.2.3** *Soluzione di ricorrenze lineari* — Fibonacci si può calcolare senza passare dai precedenti: si cercano soluzioni fatte di potenze, x al posto di n, e viene un'equazione di secondo grado. Salta fuori √5, eppure i risultati sono interi. · 📖 mcs
- **A4.2.4** *Ricorrenze "divide et impera" e teorema master* — Ordinare mille carte costa come ordinarne due mucchi da cinquecento, più il tempo di unirli. Il teorema master dice chi pesa di più: i livelli in cima, quelli in fondo, o tutti uguale. Per l'ordinamento: n log n. · 📖 mcs, oc3
- **A4.2.5** *La successione di Fibonacci e il rapporto aureo* — 8/5, 13/8, 21/13: i rapporti si avvicinano a 1,618. Che sia nei girasoli è spesso vero, che sia nel Partenone o nei volti belli è quasi sempre una misura presa a piacere. · 📖 mcs

## A4.3 Teoria dei grafi
- **A4.3.1** *Grafo: nodi, archi; orientato e non orientato; pesato* — Città e strade, persone e amicizie, pagine e collegamenti: punti e linee. Le linee possono avere un verso, come i sensi unici, e un peso, come i chilometri. Quasi tutto ciò che è «rete» si disegna così. · 📖 mcs
- **A4.3.2** *Grado, cammini, cicli, connessione (i ponti di Königsberg)* — Il grado conta i collegamenti di un punto. A Königsberg si chiedevano se attraversare sette ponti una volta sola: Eulero dimenticò la città, tenne i collegamenti e rispose di no. Nacque una matematica nuova. · 📖 mcs
- **A4.3.3** *Alberi: radice, foglie, altezza; alberi ricoprenti* — Un genealogico, le cartelle di un computer: da una radice si scende e non ci sono giri. Con n punti ha sempre n−1 linee. Un albero ricoprente collega tutti usando il minimo indispensabile. · 📖 mcs
- **A4.3.4** *Grafi orientati aciclici (DAG) e ordinamento topologico* — Prima le uova, poi la frittata; prima le frazioni, poi le equazioni. Frecce senza giri si possono sempre mettere in fila rispettandole. La mappa che stai leggendo è fatta così. · 📖 mcs, oc3
- **A4.3.5** *Grafi bipartiti e abbinamenti (matching)* — Persone da una parte, lavori dall'altra, linee dove qualcuno sa fare qualcosa. Un abbinamento assegna al più un lavoro a testa. Se un gruppo di tre sa fare in tutto due cose, non c'è speranza: è l'unico ostacolo. · 📖 mcs
- **A4.3.6** *Grafi planari e colorazione* — Quattro colori bastano per qualunque carta geografica, senza confini dello stesso colore. Lo si dimostrò nel 1976 con l'aiuto di un computer, tra le polemiche. Colorare serve anche a fissare esami senza sovrapposizioni. · 📖 mcs
- **A4.3.7** *Cammini euleriani e hamiltoniani* — Passare una volta su ogni strada è facile da decidere: basta guardare quanti punti hanno grado dispari. Passare una volta da ogni città, sembra simile, e non si conosce un metodo veloce per tutti i casi. · 📖 mcs
- **A4.3.8** *Grafi casuali, reti small-world e a invarianza di scala* — Pochi collegamenti a caso bastano perché tra due sconosciuti ci siano pochi passaggi. In certe reti qualcuno ha moltissimi legami e quasi tutti pochi. Che valga per tutte le reti reali è più discusso di quanto si racconti. · 📖 lt-tcecsw-small-world-graphs

## A4.4 Strutture algebriche
- **A4.4.1** *Operazioni e proprietà: associativa, commutativa, elemento neutro, inverso* — 5 + 3 è come 3 + 5, ma togliere le scarpe e poi le calze non si inverte. Guardare solo come si comporta un'operazione, dimenticando gli oggetti, permette di dimostrare una volta e usare ovunque. · 📖 mcs
- **A4.4.2** *Gruppi, gruppi ciclici* — Le rotazioni di un quadrato: farne due è ancora una rotazione, stare fermi vale, si può tornare indietro. È un gruppo. È ciclico se da un solo movimento, ripetuto, si ottengono tutti, come sull'orologio. · 📖 lt-aataa-cyclic-groups
- **A4.4.3** *Anelli e campi; ℤₚ* — Negli interi si somma, sottrae, moltiplica; dividere non sempre riesce. Dove riesce, tranne che per zero, c'è un campo. I resti modulo un primo lo sono: bastano sette numeri per fare tutta l'aritmetica. · 📖 mcs
- **A4.4.4** *Polinomi su campi finiti; campi di Galois GF(2ⁿ)* — Un byte si può leggere come un polinomio con coefficienti 0 e 1. Sommare è XOR, moltiplicare chiede di ridurre con un polinomio fisso. Ne esce un mondo di 256 elementi dove si divide: ci vivono AES e i QR code. · 📖 lt-aataa-finite-fields
- **A4.4.5** *Reticoli d'ordine e algebre di Boole come struttura* — Tra «divisibile per 4» e «divisibile per 6» c'è un incontro e un'unione. Dove ogni coppia li ha, c'è un reticolo. Insiemi, vero e falso, circuiti obbediscono alle stesse regole: è la stessa struttura. · 📖 s:boolalg-math
- **A4.4.6** *Curve ellittiche su campi finiti* — I punti di una curva si sommano con una regola geometrica: retta, terza intersezione, ribalta. Sui numeri finiti la curva diventa una nuvola di puntini, ma la somma resta. Tornare indietro è difficilissimo: ci si protegge il telefono. · 📖 gh-bitcoinbook-ch04-keys

## A5 Algebra lineare

## A5.1 Vettori e matrici
- **A5.1.1** *Vettori nel piano e nello spazio; componenti* — «Tre passi a est, due a nord»: una freccia, cioè due numeri. Con tre si va nello spazio. Con trecento non si disegna più, ma le regole restano: così si descrive anche una canzone o una parola. · 📖 d2l
- **A5.1.2** *Somma di vettori e prodotto per uno scalare* — Nuoto verso la riva e la corrente mi porta di lato: le due frecce si sommano, una in coda all'altra. Moltiplicare per 2 allunga, per −1 gira. Sono le uniche due operazioni di cui serve il resto. · 📖 d2l
- **A5.1.3** *Prodotto scalare, norma, distanza, similarità del coseno* — Si moltiplicano i numeri a coppie e si somma: grande se le frecce vanno nella stessa direzione, zero se sono ad angolo retto. Il coseno toglie la lunghezza: due film con gusti simili, uno più visto dell'altro. · 📖 d2l
- **A5.1.4** *Prodotto vettoriale* — Due frecce nello spazio danno una terza perpendicolare a entrambe, lunga quanto l'area che racchiudono. Scambiarle ne inverte il verso. Un videogioco lo usa per sapere da che parte guarda una superficie. · 📖 calc
- **A5.1.5** *Matrici e operazioni elementari; un'immagine come matrice* — Una griglia di numeri: le vendite per mese e negozio, o i grigi di una fotografia. Sommare 50 a tutto la schiarisce, scambiare righe e colonne la ribalta. Il computer la vede solo così. · 📖 d2l
- **A5.1.6** *Prodotto matriciale* — Prezzi per quantità, riga per colonna, e si somma: ecco la spesa di ogni cliente in ogni negozio. L'ordine conta: AB non è BA. È l'operazione che le schede grafiche ripetono miliardi di volte al secondo. · 📖 d2l
- **A5.1.7** *Determinante e matrice inversa* — Quanto una trasformazione ingrandisce le aree? È il determinante. Se vale zero ha schiacciato tutto su una linea e non si torna indietro; altrimenti esiste un'inversa che disfa il lavoro. · 📖 d2l
- **A5.1.8** *Risoluzione di sistemi lineari: eliminazione di Gauss* — Si combinano le equazioni per far sparire un'incognita alla volta, finché l'ultima ne ha una sola; poi si risale. Era già in un testo cinese di circa duemila anni fa. I computer fanno ancora così, con un po' di attenzione agli errori. · 📖 prec

## A5.2 Spazi vettoriali e trasformazioni lineari
- **A5.2.1** *Spazio vettoriale, indipendenza lineare, base, dimensione* — Rosso, verde e blu bastano per comporre i colori dello schermo, e nessuno si ottiene dagli altri due: sono una base. La dimensione è quanti ne servono. Aggiungere un quarto che è già miscela non porta niente. · 📖 d2l
- **A5.2.2** *Trasformazioni lineari come matrici (rotazione, scala, riflessione)* — Basta sapere dove finiscono le frecce di base e si sa dove finisce tutto. Una matrice è questo appunto. Girare, ingrandire, riflettere: per farne due di seguito si moltiplicano le matrici. · 📖 d2l
- **A5.2.3** *Coordinate omogenee e trasformazioni affini* — Spostare un disegno non è una trasformazione lineare, perché muove anche l'origine. Aggiungendo una coordinata finta, sempre 1, lo diventa. Un trucco che unifica spostamenti, rotazioni e prospettiva in ogni scheda grafica. · 📖 gh-godot-docs-matrices-and-transforms
- **A5.2.4** *Ortogonalità, proiezioni, minimi quadrati* — L'ombra a mezzogiorno è il punto del pavimento più vicino. Quando i dati non stanno su una retta si cerca quella che sbaglia meno, e la si trova così: proiettando. Ciò che resta è perpendicolare. · 📖 d2l

## A5.3 Autovalori e decomposizioni
- **A5.3.1** *Autovalori e autovettori* — Girando un mappamondo, l'asse non si muove. Quasi ogni trasformazione ha direzioni che allunga soltanto: l'autovettore è la direzione, l'autovalore di quanto. Trovarle spiega che cosa fa a lungo andare. · 📖 d2l
- **A5.3.2** *Diagonalizzazione; decomposizione ai valori singolari (SVD)* — Nella base giusta una trasformazione complicata è solo «allunga di qua, accorcia di là». La SVD lo fa con qualunque tabella, e mette i pezzi in ordine di importanza. Tenendo i primi, una foto resta riconoscibile. · 📖 d2l
- **A5.3.3** *Matrici stocastiche e vettore stazionario* — Oggi sole, domani 80% sole; oggi pioggia, domani 50%. Le probabilità stanno in una matrice e moltiplicando si guarda avanti. Dopo un po' il punto di partenza non conta più: ecco il vettore stazionario. · 📖 mcs

## A5.4 Numeri complessi e algebra lineare per il calcolo quantistico
- **A5.4.1** *Numeri complessi: forma algebrica, trigonometrica, esponenziale* — Un numero che al quadrato fa −1: chiamalo i e disegnalo sull'asse verticale. Moltiplicare diventa ruotare. Per questo chi studia correnti alternate, onde e suoni li usa ogni giorno, senza niente di immaginario. · 📖 prec
- **A5.4.2** *Spazi vettoriali complessi, prodotto hermitiano, notazione di Dirac (bra-ket)* — Vettori con dentro numeri complessi. Nel prodotto si prende il coniugato di uno dei due, così la lunghezza resta positiva. Dirac inventò una scrittura rapida, ⟨a|b⟩: metà parentesi per ciascuno. · 📖 s:qt-issues
- **A5.4.3** *Matrici unitarie ed hermitiane* — Unitarie: ruotano senza cambiare le lunghezze, quindi le probabilità continuano a fare 1, e si può tornare indietro. Hermitiane: i loro autovalori sono numeri reali, come deve essere il risultato di una misura. · 📖 s:qt-issues
- **A5.4.4** *Prodotto tensoriale* — Due monete insieme hanno quattro stati, tre otto: si moltiplicano, non si sommano. Alcuni stati della coppia non si possono descrivere parlando di ciascuna. È qui che nasce l'entanglement, ed è qui che un computer normale fatica. · 📖 s:qt-issues

## A6 Analisi

## A6.1 Funzioni reali
- **A6.1.1** *Funzioni elementari e loro grafici: lineari, quadratiche, esponenziali, logaritmiche* — Una retta sale sempre uguale, una parabola ha un punto di svolta, un'esponenziale parte lenta e scappa, un logaritmo scatta e poi si calma. Riconoscerle a occhio dice già come andrà a finire. · 📖 prec
- **A6.1.2** *Funzioni trigonometriche; oscillazioni: periodo, frequenza, fase* — Un punto su una ruota che gira: la sua altezza va su e giù, ed è un seno. Il periodo è quanto dura un giro, la frequenza quanti giri al secondo, la fase da dove si parte. Il suono è fatto di questo. · 📖 prec
- **A6.1.3** *Limiti e comportamento asintotico* — Mi avvicino sempre di più a un muro facendo ogni volta metà strada. Dove sto andando si sa, anche senza arrivarci. Per gli algoritmi interessa l'altro caso: che cosa succede quando i dati diventano enormi. · 📖 calc
- **A6.1.4** *Continuità* — Si disegna senza staccare la matita, più o meno: piccoli spostamenti danno piccoli cambiamenti. La temperatura è così, il prezzo di un francobollo no. Se passa da sotto zero a sopra, da qualche parte ha fatto zero. · 📖 calc
- **A6.1.5** *Successioni e serie numeriche; convergenza* — Metà, più un quarto, più un ottavo: infiniti addendi, somma 1. Altre somme crescono senza fine anche se i pezzi si rimpiccioliscono, come 1 + 1/2 + 1/3. Bisogna guardare quanto in fretta si riducono. · 📖 calc

## A6.2 Calcolo differenziale
- **A6.2.1** *Derivata come tasso di variazione* — Il tachimetro dice quanto stai andando adesso, non quanta strada hai fatto. La derivata è questo: la pendenza in quel punto. Si calcola su intervalli sempre più piccoli, finché il numero si stabilizza. · 📖 calc
- **A6.2.2** *Regole di derivazione; regola della catena* — Se la gomma si scalda di 2 gradi al minuto e si allunga di 3 millimetri al grado, si allunga di 6 al minuto: i tassi si moltiplicano. È la regola della catena, ed è come imparano le reti neurali. · 📖 calc
- **A6.2.3** *Massimi e minimi* — In cima a una collina per un attimo non si sale né si scende: la pendenza è zero. Si cercano lì i candidati. Poi si controlla se è una cima, una valle o un pianerottolo, senza dimenticare i bordi. · 📖 calc
- **A6.2.4** *Funzioni di più variabili, derivate parziali, gradiente* — Su un fianco di montagna la pendenza dipende da dove vai. Si misura verso est e verso nord, e dalle due si ricava la direzione più ripida: il gradiente. Con mille variabili è lo stesso, solo non si vede. · 📖 calc
- **A6.2.5** *Discesa del gradiente* — Nella nebbia, per arrivare a valle, si sente col piede dove scende di più e si fa un passo. Troppo lungo e si salta dall'altra parte, troppo corto e non si arriva mai. Si può finire in una conca che non è il fondo. · 📖 d2l
- **A6.2.6** *Differenziazione automatica sul grafo computazionale* — Un calcolo è una catena di operazioni semplici, di ognuna si conosce la derivata. Il programma le registra e poi le percorre all'indietro moltiplicando. Niente formule a mano, niente approssimazioni: è esatto quanto i numeri della macchina. · 📖 d2l
- **A6.2.7** *Serie di Taylor e approssimazione polinomiale* — Vicino a un punto una curva somiglia a una retta, un po' meglio a una parabola, e così via. Con pochi termini il seno di 0,1 viene quasi perfetto. Lontano dal punto l'imitazione si rovina. · 📖 calc

## A6.3 Calcolo integrale
- **A6.3.1** *Integrale come area e come accumulo* — Se so la velocità in ogni istante, ricavo la strada: tante strisce sottili sommate, cioè l'area sotto la curva. Vale per l'acqua da un rubinetto, l'energia da una bolletta, la probabilità di un intervallo. · 📖 calc
- **A6.3.2** *Teorema fondamentale del calcolo; tecniche di integrazione* — Accumulare e misurare la pendenza sono una l'inverso dell'altra. Non era ovvio, e trasformò un lavoro da strisce infinite in un conto. Trovare la funzione di partenza, però, a volte è difficile o impossibile con le funzioni note. · 📖 calc
- **A6.3.3** *Integrali multipli* — Quanta pioggia è caduta su una valle, dove piove diverso in ogni punto? Si somma lungo una direzione e poi lungo l'altra. Di solito si può scegliere l'ordine, e uno dei due è molto più comodo. · 📖 calc

## A6.4 Equazioni differenziali
- **A6.4.1** *Modelli dinamici elementari: crescita e decadimento* — Più conigli ci sono, più ne nascono; più caffè caldo c'è rispetto alla stanza, più in fretta si raffredda. Il cambiamento dipende da quanto ce n'è adesso. Da questa sola frase escono crescite e decadimenti esponenziali. · 📖 calc
- **A6.4.2** *Equazioni differenziali ordinarie lineari di 1° e 2° ordine; oscillatori* — Un'altalena, una molla, un circuito: la forza che riporta indietro dipende da quanto ci si è spostati. La soluzione è un'oscillazione, che l'attrito spegne. Spingendo al ritmo giusto invece cresce: è la risonanza. · 📖 calc
- **A6.4.3** *Sistemi di equazioni differenziali; stabilità degli equilibri* — Lepri e linci: le une dipendono dalle altre, e i numeri girano in tondo. Un equilibrio è stabile se una piccola spinta si riassorbe, come una biglia in una ciotola; instabile se scappa, come su una palla. · 📖 lt-alaade-systems-of-linear-differential-equ
- **A6.4.4** *Soluzione numerica (metodi di Eulero e di Runge-Kutta)* — So dove sono e in che direzione vado: faccio un piccolo passo e ripeto. È Eulero, semplice e impreciso. Runge-Kutta assaggia la direzione in più punti prima di muoversi, e con la stessa fatica sbaglia molto meno. · 📖 lt-edewbv-the-runge-kutta-method
- **A6.4.5** *Equazioni alle derivate parziali (calore, onde)* — Un cucchiaino in una tazza calda: la temperatura cambia nel tempo e lungo il manico. Un'equazione tiene insieme i due cambiamenti. Quella del calore spiana le differenze, quella delle onde le fa viaggiare. · 📖 lt-itpde-the-heat-equation
- **A6.4.6** *Trasformata di Laplace e funzione di trasferimento* — Traduce un'equazione con derivate in una con somme e prodotti: si risolve lì e si torna indietro. In quel linguaggio un circuito o un motore diventa una frazione, e i suoi punti critici dicono se sarà stabile. · 📖 lt-sas-laplace-transform, lt-sdfu-block-diagrams-and-transfer-functi

## A6.5 Analisi di Fourier e segnali
- **A6.5.1** *Idea di spettro: un segnale come somma di sinusoidi* — Un accordo sembra un suono solo, ma l'orecchio distingue le note. Lo spettro fa la lista: quanto di ogni frequenza c'è dentro. Lo stesso segnale si può guardare nel tempo o per ingredienti. · 📖 lt-ee-classic-fourier-series
- **A6.5.2** *Serie di Fourier* — Un'onda quadra, tutta spigoli, si ottiene sommando sinusoidi dolci, ognuna con la frequenza giusta. Più se ne aggiungono più somiglia, tranne un piccolo spuntone vicino ai salti che non se ne va. · 📖 lt-ee-classic-fourier-series
- **A6.5.3** *Trasformata di Fourier continua* — E se il segnale non si ripete, come un battito di mani? Le frequenze non sono più una lista ma un continuo. Regola curiosa: più il suono è breve, più frequenze occupa. Non si può essere precisi in tutte e due. · 📖 lt-sas-continuous-time-fourier-transform-
- **A6.5.4** *Trasformata discreta (DFT) e algoritmo FFT* — Con mille campioni il calcolo diretto chiede un milione di operazioni; la FFT, dividendo in pari e dispari più volte, circa diecimila. Divulgata nel 1965, ma Gauss l'aveva già trovata. Senza, niente MP3 né Wi-Fi. · 📖 lt-sas-the-fast-fourier-transform-fft
- **A6.5.5** *Convoluzione e filtri* — L'eco in una chiesa: ogni suono lascia una scia, e le scie si sommano. Sfocare una foto è uguale: ogni punto diventa una media dei vicini. Nel mondo delle frequenze tutto questo è una semplice moltiplicazione. · 📖 lt-fft-the-dft-as-convolution-or-filterin
- **A6.5.6** *Trasformata coseno discreta (DCT) e wavelet* — Un quadratino di foto si descrive con poche variazioni lente e qualche dettaglio: buttando i dettagli piccoli nasce il JPEG. Le wavelet usano ondine corte, buone quando una cosa succede solo in un punto. · 📖 lt-sas-haar-wavelet-basis, gh-cs-field-guide-image-compression-using-jpeg
- **A6.5.7** *Campionamento e aliasing (fondamento del teorema di Nyquist-Shannon)* — Nei film le ruote sembrano girare al contrario: troppo pochi fotogrammi. Per non farsi ingannare bisogna campionare a più del doppio della frequenza massima. Se lo si rispetta, la curva originale si ricostruisce esattamente. · 📖 lt-ee-the-sampling-theorem

## A7 Probabilità e statistica

## A7.1 Statistica descrittiva
- **A7.1.1** *Popolazione e campione; variabili qualitative e quantitative* — Volevo sapere tutto di tutti, ho chiesto a mille. Se li ho presi fuori da uno stadio, ho un problema. Alcune risposte sono etichette, come il colore; altre numeri. Non si fa la media dei colori. · 📖 stat
- **A7.1.2** *Distribuzioni di frequenza; tabelle e grafici* — Quante persone per ogni voto: l'elenco diventa una forma. Una gobba, due gobbe, una lunga coda. Attenzione agli assi tagliati: una differenza minuscola può sembrare un grattacielo. · 📖 stat
- **A7.1.3** *Media, mediana, moda* — Nove persone guadagnano 1.500 euro, una un milione: la media racconta una bugia, la mediana, quella di mezzo, no. La moda è il valore più frequente. Prima di chiedere «quanto in media», chiedere quale. · 📖 stat
- **A7.1.4** *Varianza, deviazione standard, quartili* — Due città con media 15 gradi: una sempre mite, l'altra tra gelo e afa. Quanto ci si allontana dalla media lo dice la deviazione standard. I quartili tagliano in quattro e non si spaventano per un valore assurdo. · 📖 stat
- **A7.1.5** *Correlazione e regressione lineare semplice* — Chi è più alto pesa di solito di più: i punti seguono una striscia. Il coefficiente dice quanto è stretta, la retta permette di prevedere. Vede solo legami rettilinei: conviene sempre guardare il disegno. · 📖 stat
- **A7.1.6** *Correlazione e causalità; paradosso di Simpson* — I gelati e gli annegamenti crescono insieme: è l'estate. Peggio: una cura può sembrare migliore in ogni gruppo e peggiore nel totale, se l'hanno data ai più gravi. I numeri non dicono da soli chi causa che cosa. · 📖 s:paradox-simpson

## A7.2 Probabilità
- **A7.2.1** *Esperimento aleatorio, spazio campionario, eventi* — Prima di dire quanto è probabile, elencare che cosa può succedere. Con due dadi i casi sono trentasei, non undici. Un evento è un gruppo di casi: «somma sette» ne contiene sei. · 📖 stat
- **A7.2.2** *Definizioni di probabilità (classica, frequentista, soggettiva); assiomi* — Casi favorevoli su possibili; oppure quante volte succede ripetendo; oppure quanto ci scommetteresti. Tre idee diverse di probabilità, le stesse regole di calcolo: tra zero e uno, e il totale fa uno. · 📖 s:probability-interpret
- **A7.2.3** *Probabilità condizionata e indipendenza* — Sapere che è uscito un numero pari cambia la probabilità che sia un due. Se una notizia non cambia niente, i fatti sono indipendenti: dopo cinque teste la moneta non «deve» croce. · 📖 s:probability-interpret
- **A7.2.4** *Teorema di Bayes* — Test preciso al 99% per una malattia che ha uno su diecimila: se esce positivo, probabilmente non sei malato. I pochi malati si perdono tra i tanti falsi allarmi. Bayes dice come aggiornare tenendo conto del punto di partenza. · 📖 s:bayes-theorem
- **A7.2.5** *Numeri pseudocasuali e generatori* — Un computer fa ciò che gli si dice, quindi finge: una formula produce numeri che sembrano a caso. Con lo stesso seme, la stessa fila: ottimo per rifare un esperimento, pessimo per una password. · 📖 oc3
- **A7.2.6** *Il problema di Monty Hall simulato* — Tre porte, un'auto. Scegli, il conduttore ne apre una vuota che conosce: conviene cambiare, si vince due volte su tre. Molti matematici non ci credettero. Un programma che gioca diecimila volte chiude la discussione. · 📖 mcs

## A7.3 Variabili aleatorie
- **A7.3.1** *Variabili discrete: Bernoulli, binomiale, geometrica, Poisson* — Testa o croce; quante teste su dieci; quanti lanci prima della prima; quante chiamate in un'ora. Quattro storie, quattro forme. Riconoscere la storia dice già quale formula usare. · 📖 stat
- **A7.3.2** *Valore atteso e varianza* — Un biglietto da 2 euro che rende in media 1: non è ciò che accadrà oggi, è ciò che accade giocando all'infinito. La varianza dice quanto si balla intorno. Due investimenti con la stessa media possono essere molto diversi. · 📖 stat
- **A7.3.3** *Variabili continue: uniforme, esponenziale, normale* — Un minuto a caso tra zero e sessanta; quanto aspetto il prossimo cliente; quanto sono alte le persone. Un valore esatto ha probabilità zero: si parla di intervalli, cioè di aree sotto la curva. · 📖 stat
- **A7.3.4** *Legge dei grandi numeri e teorema del limite centrale* — Pochi lanci ingannano, molti si avvicinano al vero. E sommando tanti piccoli casi indipendenti esce quasi sempre una campana, qualunque fosse la forma di partenza. Non vale quando pochi valori enormi dominano tutto. · 📖 stat
- **A7.3.5** *Distribuzioni congiunte, covarianza* — Altezza e peso insieme dicono più che separati: una tabella con quanto è probabile ogni coppia. La covarianza è positiva se salgono insieme. Zero non vuol dire indipendenti: potrebbero essere legati in modo curvo. · 📖 d2l
- **A7.3.6** *Disuguaglianze di concentrazione (Markov, Čebyšëv, Chernoff)* — Anche sapendo pochissimo si può dire quanto è raro allontanarsi: se la media è 10, non più di uno su dieci supera 100. Con più ipotesi il limite si stringe. Servono a promettere che un algoritmo casuale quasi mai sbaglia. · 📖 mcs

## A7.4 Statistica inferenziale
- **A7.4.1** *Stimatori e intervalli di confidenza* — Il 42%, più o meno 3 punti. Il numero da solo nasconde quanto è incerto. Con lo stesso metodo ripetuto, 95 intervalli su 100 conterrebbero il valore vero: è una garanzia del metodo, non di questo intervallo. · 📖 stat
- **A7.4.2** *Test di ipotesi e p-value* — Se non ci fosse alcun effetto, quanto sarebbero sorprendenti questi dati? È il p-value. Piccolo non vuol dire effetto grande né ipotesi quasi certa. E chi fa venti prove ne trova una «significativa» per caso. · 📖 stat
- **A7.4.3** *Stima di massima verosimiglianza* — Sette teste su dieci: quale moneta renderebbe questo risultato meno strano? Una che fa testa al 70%. Si sceglie la spiegazione sotto cui i dati sono più naturali. Con pochi dati si lascia trascinare. · 📖 d2l
- **A7.4.4** *Inferenza bayesiana* — Si parte da un'opinione, la si dice in numeri, e i dati la correggono. Con pochi dati conta l'opinione, con molti si arriva vicini tutti. Il punto di partenza va dichiarato: è la critica e insieme il pregio. · 📖 s:epistemology-bayesian
- **A7.4.5** *Esperimenti controllati e A/B test* — Metà visitatori vede il pulsante verde, metà blu, scelti a caso: se cambia qualcosa è stato il pulsante. Il caso distribuisce tutto il resto. Fermarsi appena il risultato piace, però, rovina la prova. · 📖 stat
- **A7.4.6** *Ricampionamento: bootstrap e validazione incrociata* — Non posso rifare il sondaggio, ma posso pescare molte volte dai miei stessi dati e vedere quanto cambia il risultato. Oppure nasconderne una parte, imparare dal resto e controllare su quella. Il computer al posto delle formule. · 📖 d2l

## A7.5 Processi stocastici
- **A7.5.1** *Catene di Markov: stati e matrice di transizione* — Il domani dipende da oggi, non da come ci si è arrivati. Si disegnano gli stati e le frecce con le probabilità. Semplificazione forte, eppure regge per il gioco dell'oca, le code, e in parte per le parole. · 📖 mcs
- **A7.5.2** *Distribuzione stazionaria* — Se si salta di pagina in pagina abbastanza a lungo, il tempo passato su ognuna si stabilizza. Google nacque misurando questo. Succede se da ogni stato si può raggiungere ogni altro e non si gira a ritmo fisso. · 📖 mcs
- **A7.5.3** *Passeggiate aleatorie* — Un passo a destra o a sinistra, a caso. Dopo cento passi si è di solito a una decina dal via, non a cento. Così si sparge una goccia d'inchiostro, e così va in rovina chi gioca alla pari contro un banco ricchissimo. · 📖 mcs
- **A7.5.4** *Processi di Poisson e teoria delle code (M/M/1)* — I clienti arrivano a caso, in media nove l'ora, e lo sportello ne serve dieci. Basta? L'attesa media è quasi un'ora: avvicinandosi al pieno le code esplodono. Un po' di respiro non è spreco. · 📖 lt-dsp-definition-and-properties-of-a-poi, lt-0t-queueing
- **A7.5.5** *Processi decisionali di Markov (MDP)* — Stati, mosse, premi, e un po' di caso: un robot che può scivolare. Si cerca non una strada ma una regola, che dica che cosa fare in ogni situazione. È il quadro in cui si studia l'apprendimento per rinforzo. · 📖 d2l
- **A7.5.6** *Modelli di Markov nascosti (HMM)* — Sento solo se il coinquilino esce con l'ombrello, e provo a indovinare il tempo di ogni giorno. Gli stati ci sono e non si vedono, si vedono le tracce. A lungo il riconoscimento della voce ha funzionato così.

## A8 Teoria dell'informazione

## A8.1 Informazione ed entropia
- **A8.1.1** *Quantità di informazione di un evento (−log₂ p); il bit come unità di misura* — «Il sole è sorto» non mi dice niente; «nevica ad agosto» sì. Più un fatto è improbabile, più informa. Un bit è ciò che si impara da un testa o croce. Due fatti indipendenti si sommano. · 📖 mackay, s:information
- **A8.1.2** *Entropia di una sorgente* — In media, quanto mi sorprende questa fonte? Una moneta onesta 1 bit a lancio, una truccata al 90% meno di mezzo. È anche il minimo di domande sì o no che servono, in media, per indovinare. · 📖 mackay, s:information
- **A8.1.3** *Entropia congiunta e condizionata; informazione mutua* — Sapere il mese mi aiuta a indovinare la temperatura: quanto dubbio toglie è l'informazione mutua. È simmetrica, e vale zero solo se le due cose non hanno niente a che fare. Vede anche legami non rettilinei. · 📖 mackay
- **A8.1.4** *Ridondanza del linguaggio naturale (esperimento di Shannon)* — S lggi qsta frs, la capisci lo stesso. Shannon fece indovinare lettera per lettera un testo: spesso ci si azzecca al primo colpo. Stimò circa un bit per lettera in inglese. Il resto è prevedibile, e protegge dagli errori. · 📖 mackay

## A8.2 Codifica di sorgente
- **A8.2.1** *Codici a lunghezza fissa e variabile; codici prefissi* — Nel Morse la E è un punto solo perché capita spesso. Con lunghezze diverse bisogna capire dove finisce una lettera: se nessun codice è l'inizio di un altro, si legge di fila senza separatori. · 📖 mackay
- **A8.2.2** *Disuguaglianza di Kraft* — Le parole corte costano: usarne una da un bit occupa metà dello spazio, una da due un quarto. La somma non può superare 1. Dice subito se un insieme di lunghezze è possibile, prima di cercare il codice. · 📖 mackay
- **A8.2.3** *Primo teorema di Shannon (limite alla compressione)* — Nessun metodo, per quanto furbo, scende in media sotto l'entropia; e ci si può avvicinare quanto si vuole. Prima di Shannon si cercava alla cieca, dopo il 1948 si seppe dov'era il muro. · 📖 mackay
- **A8.2.4** *Codifica di Huffman e codifica aritmetica* — Huffman unisce ogni volta i due simboli più rari e costruisce il codice migliore, simbolo per simbolo. L'aritmetica trasforma tutto il messaggio in un unico numero tra 0 e 1: guadagna le briciole di bit che l'altro spreca. · 📖 mackay

## A8.3 Canale e rumore
- **A8.3.1** *Modelli di canale (canale binario simmetrico); il rumore* — Mando 0 e ogni tanto arriva 1. Il modello più semplice: ogni bit si capovolge con la stessa probabilità, senza memoria. Il rumore vero arriva spesso a raffiche, ma da qui si comincia. · 📖 mackay
- **A8.3.2** *Capacità di canale; secondo teorema di Shannon* — Anche su una linea disturbata si può trasmettere quasi senza errori, purché non si superi una certa velocità. Sembrava che per sbagliare meno bisognasse rallentare all'infinito. Shannon provò di no, senza dire come costruire i codici. · 📖 mackay
- **A8.3.3** *Distanza di Hamming; ridondanza per rilevare e correggere errori* — In quanti punti differiscono 10110 e 11100? Due. Se le parole ammesse sono lontane tra loro, un piccolo errore cade in terra di nessuno e si vede; se sono abbastanza lontane si capisce anche da dove veniva. · 📖 mackay

## A8.4 Informazione e apprendimento
- **A8.4.1** *Entropia incrociata* — Se credo che piova al 10% e piove, pago tanto; se lo davo al 90%, poco. In media è quanto costa usare le mie previsioni al posto delle vere. Le reti che classificano imparano riducendo questo costo. · 📖 d2l
- **A8.4.2** *Divergenza di Kullback-Leibler* — Quanti bit spreco usando un codice pensato per l'inglese su un testo italiano? È la divergenza. Zero solo se le due distribuzioni coincidono. Non è una distanza: da qui a lì e da lì a qui danno numeri diversi. · 📖 d2l
- **A8.4.3** *Principio di minima lunghezza di descrizione (MDL)* — La spiegazione migliore è quella che fa entrare tutto in meno spazio: la regola più le eccezioni. Una regola troppo semplice lascia molte eccezioni, una troppo complicata è essa stessa lunga. Occam con il metro in mano. · 📖 mackay

## A9 Ottimizzazione e ricerca operativa

## A9.1 Programmazione lineare e intera
- **A9.1.1** *Modellare un problema di ottimizzazione: variabili decisionali, vincoli, funzione obiettivo* — Quante torte e quanti pani per guadagnare di più, con quella farina e quelle ore? Che cosa scelgo, che cosa non posso superare, che cosa voglio. Scriverlo bene è spesso più difficile che risolverlo. · 📖 lt-afm-introduction-to-linear-programming
- **A9.1.2** *Programmazione lineare in due variabili: metodo grafico* — Ogni limite è una retta che taglia il foglio, e resta un poligono di piani possibili. Il migliore sta in uno dei vertici: invece di infiniti punti se ne controllano pochi. Con tre variabili diventa un cristallo. · 📖 lt-afm-maximization-applications
- **A9.1.3** *Metodo del simplesso; dualità* — Si cammina da un vertice al vicino che migliora, finché non ce ne sono. Dantzig, 1947: ancora usatissimo. Ogni problema ha un gemello che chiede quanto varrebbe un'ora o un chilo in più, e i due ottimi coincidono. · 📖 lt-afm-maximization-by-the-simplex-method
- **A9.1.4** *Programmazione intera; branch and bound* — Non si possono comprare 2,7 autobus, e arrotondare può essere sbagliato. Si divide in casi, «al massimo 2» oppure «almeno 3», e si abbandonano i rami che neanche nella migliore ipotesi batterebbero ciò che si ha già. · 📖 lt-sdfu-integer-linear-programming
- **A9.1.5** *Problemi classici: zaino, commesso viaggiatore, scheduling, flussi su reti* — Che cosa mettere in valigia, in che ordine consegnare i pacchi, chi lavora quando, quanta acqua passa nei tubi. Si ritrovano ovunque sotto altri nomi. L'ultimo si risolve in fretta; per gli altri, in generale, no. · 📖 s:computational-complexity

## A9.2 Ottimizzazione continua
- **A9.2.1** *Ottimizzazione non vincolata* — Cercare il punto più basso di un paesaggio, senza recinti. Si va dove la pendenza è zero, o ci si avvicina a passi. Il guaio è che da vicino ogni conca sembra la più profonda. · 📖 d2l
- **A9.2.2** *Funzioni e insiemi convessi* — Una ciotola ha un solo fondo: ovunque si parta ci si arriva. Una figura è convessa se il segmento tra due suoi punti resta dentro. Quando un problema lo è, si tira un sospiro di sollievo. · 📖 d2l
- **A9.2.3** *Metodi stocastici (SGD, Adam)* — Invece di calcolare la pendenza su un milione di esempi se ne guardano trentadue: passi storti ma velocissimi. Adam regola la lunghezza del passo per ogni parametro. Quasi tutte le reti neurali si addestrano con questa famiglia. · 📖 d2l
- **A9.2.4** *Ottimizzazione vincolata; moltiplicatori di Lagrange* — Il recinto più grande con cento metri di rete: nel punto migliore non si può guadagnare muovendosi lungo il vincolo. Il moltiplicatore dice quanto varrebbe un metro in più. È il prezzo della regola. · 📖 d2l

## A9.3 Euristiche e metaeuristiche
- **A9.3.1** *Ricerca locale, hill climbing* — Parto da una soluzione qualsiasi e la miglioro con piccoli ritocchi: scambio due tappe, il giro si accorcia, tengo. Mi fermo quando nessun ritocco aiuta. Non è detto sia la migliore; ripartire da più punti aiuta.
- **A9.3.2** *Simulated annealing, tabu search* — Il primo accetta anche passi peggiori, tanti all'inizio e sempre meno, come un metallo che si raffredda piano. Il secondo si vieta di tornare dov'è appena stato. Due modi per non restare intrappolati. · 📖 gh-cp-algorithms-simulated-annealing
- **A9.3.3** *Algoritmi genetici* — Una popolazione di soluzioni, si tengono le migliori, si mescolano, si cambia qualcosa a caso. Ispirati all'evoluzione, senza la sua pazienza. Comodi quando non si sa altro; se si conosce la struttura del problema, c'è spesso di meglio. · 📖 gh-postgres-geqo
- **A9.3.4** *Ottimizzazione multi-obiettivo; frontiera di Pareto* — Un telefono leggero, economico, con batteria enorme: tutto insieme no. Restano le scelte in cui per migliorare una cosa ne devi peggiorare un'altra. La matematica disegna quella frontiera, dove fermarsi lo decidi tu. · 📖 tr-dal-punto-utopia-all-ottimo-paretiano-mat

## A9.4 Decisioni e giochi (base)
- **A9.4.1** *Decisioni in condizioni di incertezza; utilità attesa* — Assicurare la bici da 300 euro? Si pesano gli esiti con le probabilità. Contano le conseguenze per te, non solo i soldi: perdere cento euro non fa male quanto vincerne cento fa bene. Le persone vere poi si scostano. · 📖 s:rationality-normative-utility
- **A9.4.2** *Giochi in forma normale; dilemma del prigioniero; equilibrio di Nash* — A ciascuno conviene tradire, qualunque cosa faccia l'altro, e così stanno peggio entrambi. Un equilibrio è una situazione in cui nessuno guadagna a cambiare da solo. Non vuol dire che sia buona. · 📖 s:game-theory, s:prisoner-dilemma
- **A9.4.3** *Giochi a somma zero e strategia minimax* — Quello che vinco io lo perdi tu. Scelgo la mossa per cui, anche contro la tua risposta migliore, me la cavo meno peggio. A carta, forbice, sasso significa giocare a caso, sul serio. · 📖 s:game-theory

## A10 Analisi numerica

## A10.1 Errori
- **A10.1.1** *Errore assoluto e relativo* — Sbagliare di un centimetro su un tavolo o sulla distanza Roma–Milano non è uguale. L'errore assoluto dice quanto, quello relativo rispetto a che cosa. Per giudicare di solito conta il secondo. · 📖 prec
- **A10.1.2** *Aritmetica in virgola mobile: epsilon di macchina, cancellazione numerica* — I decimali del computer hanno circa sedici cifre buone. Sottraendo due numeri quasi uguali le cifre buone spariscono e restano quelle inventate. Un miliardo più un pizzico può fare ancora un miliardo. · 📖 py, div
- **A10.1.3** *Condizionamento di un problema e stabilità di un algoritmo* — Se cambiando appena i dati la risposta si stravolge, è colpa del problema. Se il problema è tranquillo e il risultato esce sbagliato, è colpa del metodo. Distinguerli dice che cosa vale la pena migliorare. · 📖 tr-analisi-numerica-eit, gh-scikit-learn-preprocessing
- **A10.1.4** *Incidenti causati da errori numerici (missile Patriot)* — Nel 1991 un sistema antimissile contava i decimi di secondo, che in binario non si scrivono esatti. Dopo cento ore il ritardo era di un terzo di secondo: abbastanza per mancare un missile. Morirono 28 soldati.
- **A10.1.5** *Aritmetica esatta: frazioni e decimali a precisione arbitraria in Python* — Il modulo fractions tiene un terzo come 1/3, senza virgola. Decimal conta come alla cassa del negozio, e il numero di cifre lo scegli tu. Più lenti, ma con i soldi si dorme meglio. · 📖 py

## A10.2 Metodi numerici di base
- **A10.2.1** *Zeri di funzioni: bisezione e metodo di Newton* — La funzione è negativa qui e positiva là: provo a metà e tengo il lato giusto. Lenta e sicura. Newton segue la tangente: raddoppia le cifre giuste a ogni passo, se si parte vicino; se no può scappare. · 📖 calc
- **A10.2.2** *Interpolazione polinomiale e spline* — Una curva che passa da tutti i punti: con un polinomio solo, se i punti sono tanti, può ondeggiare in modo folle ai bordi. Le spline usano pezzetti cuciti dolcemente, come il righello flessibile dei disegnatori navali. · 📖 lt-nm-polynomial-interpolation, lt-nm-cubic-spline-interpolation
- **A10.2.3** *Integrazione numerica (trapezi, Simpson)* — L'area sotto la curva a fette: con i trapezi il bordo è un segmento, con Simpson una piccola parabola. Raddoppiando le fette il primo sbaglia quattro volte meno, il secondo sedici, su funzioni regolari. · 📖 calc
- **A10.2.4** *Metodo delle secanti e regula falsi* — Come Newton, senza calcolare la derivata: si tira una retta tra due punti e si guarda dove taglia l'asse. Le secanti corrono e possono perdersi; la regula falsi tiene sempre la soluzione in mezzo e a volte arranca. · 📖 lt-nm-secant-method
- **A10.2.5** *Il metodo di Erone per la radice quadrata come caso del metodo di Newton* — Radice di 10? Provo 3: 10 diviso 3 fa 3,33; la media è 3,17. Ripeto e ho già 3,1623. Lo descriveva Erone quasi duemila anni fa, e forse i babilonesi prima di lui. È Newton in anticipo. · 📖 gh-cp-algorithms-roots-newton
- **A10.2.6** *Lunghezze di curve e volumi calcolati numericamente* — Una strada tortuosa si misura con tanti segmenti corti, un vaso con tante fettine rotonde. Più sono sottili più ci si avvicina. Una costa no: più la misuri fine più si allunga. · 📖 calc
- **A10.2.7** *Integrare numericamente dati sperimentali (dalla velocità allo spazio)* — Un sensore dà la velocità dieci volte al secondo: moltiplico per un decimo e sommo, ecco la strada. Il guaio è che anche i piccoli errori si sommano. Per questo un contapassi ogni tanto si riallinea col GPS. · 📖 lt-sm-numerical-integration

## A10.3 Algebra lineare numerica
- **A10.3.1** *Fattorizzazione LU; metodi iterativi (Jacobi, Gauss-Seidel)* — Si divide il lavoro in due sistemi facili, e se cambia solo il termine noto metà è già fatta. Per sistemi enormi si parte da un tentativo e lo si corregge a giri: ci si ferma quando è abbastanza buono. · 📖 lt-itma-gauss-seidel-method, lt-afcila-lu-factorization
- **A10.3.2** *Matrici sparse* — Chi è amico di chi, tra un milione di persone: quasi tutte le caselle sono vuote. Si annotano solo quelle piene. La differenza è tra non starci in memoria e stare in un telefono. · 📖 gh-scipy-sparse
- **A10.3.3** *Calcolo numerico degli autovalori (metodo delle potenze)* — Si moltiplica un vettore per la matrice, più volte: la direzione più forte prende il sopravvento da sola. Semplicissimo, e adatto a matrici gigantesche come quella dei collegamenti tra pagine web. · 📖 gh-d2l-en-eigendecomposition

## A11 Teoria dei numeri computazionale · [3–4]
- **A11.1** *Test di primalità probabilistici (Miller-Rabin)* — «È primo?» Si prova con un numero a caso: se lo smaschera, è composto di certo. Se passa quaranta prove, il rischio che sia composto è più piccolo di quello di un guasto alla macchina. Ci si accontenta, giustamente. · 📖 mcs
- **A11.2** *Fattorizzazione di interi e sua difficoltà computazionale* — Moltiplicare due primi di trecento cifre è un attimo; ritrovarli dal prodotto, con ciò che sappiamo, no. Nessuno ha dimostrato che sia davvero difficile. Molta sicurezza si regge su questo «finora nessuno». · 📖 mcs
- **A11.3** *Logaritmo discreto* — 3 elevato a che cosa lascia 13 diviso 17? Con numeri piccoli si prova, con numeri di centinaia di cifre no. Andare è facile, tornare difficile: così due sconosciuti concordano un segreto parlando ad alta voce. · 📖 mcs
- **A11.4** *Reticoli (lattice) e problemi difficili su reticolo* — Punti disposti a griglia, storta e in centinaia di dimensioni: qual è il più vicino a questo? A due dimensioni lo vedi. In tante non si conosce un metodo rapido, neanche quantistico. La nuova crittografia ci si appoggia. · 📖 nist-fips-203
- **A11.5** *Test di primalità deterministico AKS* — Nel 2002 tre informatici di Kanpur, due appena laureati, trovarono un metodo sempre certo e ragionevolmente veloce per dire se un numero è primo. In pratica si usano ancora quelli probabilistici, più rapidi. Il valore era saperlo possibile. · 📖 gh-cp-algorithms-primality-tests
- **A11.6** *Crivello quadratico e dei campi di numeri* — Per scomporre n si cercano due quadrati che diviso n lasciano lo stesso resto: la loro differenza svela un divisore. I crivelli li fabbricano combinando tanti numeri piccoli. Con questi si sono rotte chiavi di 250 cifre.
- **A11.7** *Algoritmi rho di Pollard* — Si salta da un numero all'altro con una regola fissa: prima o poi si rientra in un giro, a forma di ρ. Quando due passi coincidono modulo un fattore nascosto, il massimo comun divisore lo rivela. Usa pochissima memoria. · 📖 gh-cp-algorithms-factorization
- **A11.8** *Radici primitive e residui quadratici* — Modulo 7 le potenze di 3 toccano tutti: 3, 2, 6, 4, 5, 1. Quelle di 2 no. Chi li tocca tutti è una radice primitiva. Un residuo quadratico è un numero che è il quadrato di qualcuno: sono sempre la metà. · 📖 mcs
