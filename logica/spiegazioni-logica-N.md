# Logica, area N: Costruttive, lineari — Spiegazioni

**Data:** 25/12/2026 · **Autore:** Pietro Fabbri (con Claude). Una riga per argomento, stesso codice e titolo di `mappa-logica-N.md`. 📖 = dove verificare e approfondire (chiavi in `fonti.json`): le fonti servono a controllare, il testo non ne è un riassunto.

## N1 Logica intuizionista
- **N1.1** *Costruire o dimostrare per assurdo: due idee di esistenza* — Dire «esiste» mostrando la cosa, o dirlo perché la sua assenza sarebbe assurda: per la logica classica è lo stesso, per l'intuizionista no. La prima informa di più: so anche dove trovarla. · 📖 s:mathematics-constructive
- **N1.2** *L'intuizionismo di Brouwer* — Per L. E. J. Brouwer la matematica è un'attività della mente, non la scoperta di oggetti già lì. Un enunciato è vero quando lo si è costruito; finché nessuno l'ha fatto, né vero né falso. · 📖 s:intuitionism
- **N1.3** *Interpretazione BHK: una prova è una costruzione* — Una prova di «A e B» è una coppia di prove; di «A o B» una prova di una delle due, dicendo quale; di «se A allora B» un metodo che trasforma ogni prova di A in una di B. · 📖 s:logic-intuitionistic
- **N1.4** *Regole intuizioniste: senza terzo escluso* — Le regole sono quelle solite, meno una: non si può passare da «non non A» ad A. Di conseguenza «A o non A» non è garantito, benché negarlo resti contraddittorio. · 📖 s:logic-intuitionistic
- **N1.5** *Rapporto con la logica classica: traduzione di Glivenko* — Se A è una tautologia classica proposizionale, «non non A» si dimostra intuizionisticamente. Lo trovò Valerij Glivenko nel 1929: le due logiche sono molto più vicine di quanto sembri. · 📖 s:intuitionistic-logic-development
- **N1.6** *Semantica di Kripke intuizionista* — Stati di conoscenza ordinati nel tempo: ciò che si è dimostrato resta. «Non A» vale solo se A non sarà mai dimostrata in nessun futuro. In uno stato può mancare sia A sia non A. · 📖 s:logic-intuitionistic
- **N1.7** *Semantica topologica e di Beth* — Un enunciato vale su un aperto di uno spazio: dove «piove» sfuma in «non piove» c'è un bordo che non appartiene a nessuno dei due. Così il terzo escluso fallisce in modo visibile. · 📖 s:logic-intuitionistic
- **N1.8** *Proprietà della disgiunzione e dell'esistenza* — Se si dimostra «A o B» senza ipotesi, si dimostra A oppure si dimostra B. Se si dimostra «esiste», si trova un esempio. La logica classica non ha questa proprietà: «A o non A» la viola subito. · 📖 s:logic-intuitionistic
- **N1.9** *Logiche intermedie* — Tra l'intuizionista e la classica ci sono infinite logiche, ottenute aggiungendo un principio che non arriva al terzo escluso, per esempio «o A implica B, o B implica A». · 📖 s:logic-intuitionistic
- **N1.10** *Logica minimale* — Ingebrigt Johansson nel 1937 tolse anche la regola per cui dal falso segue qualunque cosa. La negazione diventa soltanto «da A segue quella certa cosa inaccettabile». · 📖 s:logic-intuitionistic

## N2 Matematica costruttiva
- **N2.1** *Aritmetica di Heyting* — Gli stessi assiomi di Peano, con la logica intuizionista. Tutto ciò che vi si dimostra del tipo «per ogni n esiste m» nasconde un programma che calcola m. · 📖 s:logic-intuitionistic
- **N2.2** *Analisi costruttiva di Bishop* — Nel 1967 Errett Bishop riscrisse gran parte dell'analisi usando solo «esiste» nel senso di «so trovarlo». Mostrò che la matematica costruttiva non è una mutilazione: basta riformulare gli enunciati. · 📖 s:mathematics-constructive
- **N2.3** *Principio di Markov e scuola russa* — Se un programma non può girare per sempre, allora si ferma: la scuola di Andrej Markov lo accettava, altri costruttivisti no, perché non dice entro quando. · 📖 s:mathematics-constructive
- **N2.4** *Sequenze di scelta e principi di continuità* — Per Brouwer un numero reale si forma scegliendo una cifra dopo l'altra, anche liberamente. Poiché di esso conosco solo un inizio, ogni funzione definita dappertutto dev'essere continua. · 📖 s:intuitionism
- **N2.5** *Teorie costruttive degli insiemi* — Si riscrivono gli assiomi degli insiemi con logica intuizionista. Alcuni vanno formulati con cura, perché il terzo escluso può rientrare dalla finestra: la fondazione, per esempio, si sostituisce con l'induzione. · 📖 s:set-theory-constructive
- **N2.6** *Scelta e terzo escluso: teorema di Diaconescu* — L'assioma di scelta, in una teoria costruttiva degli insiemi, implica il terzo escluso. Lo mostrò Radu Diaconescu nel 1975. Sorprende, perché in teoria dei tipi una versione della scelta è innocua. · 📖 s:axiom-choice

## N3 Logica della rilevanza
- **N3.1** *Quando le premesse non c'entrano con la conclusione* — «La Luna è di formaggio, quindi 2 + 2 = 4»: valido classicamente e assurdo all'orecchio. I logici della rilevanza chiedono che le premesse servano davvero a ottenere la conclusione. · 📖 s:logic-relevance
- **N3.2** *Condivisione di variabili* — Una condizione minima: in «se A allora B» le due parti devono avere almeno una lettera in comune, cioè parlare di qualcosa di comune. Belnap mostrò che i sistemi rilevanti la rispettano. · 📖 s:logic-relevance
- **N3.3** *Sistemi R ed E* — Anderson e Belnap costruirono R, dove ogni premessa va usata, ed E, che aggiunge un'idea di necessità. Alasdair Urquhart scoprì nel 1984 che entrambi sono indecidibili, anche solo per gli enunciati. · 📖 s:logic-relevance
- **N3.4** *Implicazione tautologica (FDE)* — Il frammento in cui le implicazioni non si annidano ha una semantica semplicissima: quattro valori, vero, falso, entrambi, nessuno. Da una contraddizione non segue qualunque cosa. · 📖 s:logic-relevance
- **N3.5** *Semantica di Routley-Meyer* — Per le formule con «se… allora» servono tre mondi in relazione invece di due: combinando l'informazione di uno con quella di un altro si ottiene un terzo. Che cosa significhi è ancora discusso. · 📖 s:logic-relevance
- **N3.6** *Logica connessiva* — «Se non piove allora piove» dev'essere falso, pensava già Aristotele. Le logiche connessive prendono sul serio l'idea; il prezzo è che contraddicono la logica classica invece di indebolirla. · 📖 s:logic-connexive

## N4 Logiche sottostrutturali
- **N4.1** *Togliere regole strutturali* — Se non posso usare una premessa due volte, né ignorarla, né scambiarla di posto, cambia che cosa segue. Ogni libertà tolta dà una logica diversa, adatta a rilevanza, risorse o ordine delle parole. · 📖 s:logic-substructural
- **N4.2** *Calcolo di Lambek* — Joachim Lambek nel 1958 descrisse la grammatica come deduzione: un aggettivo aspetta un nome a destra per dare un nome. Una frase è corretta se da quei tipi si «dimostra» il tipo frase. · 📖 s:typelogical-grammar
- **N4.3** *Logica lineare: formule come risorse* — Con un euro compro un caffè, o un cornetto, ma non tutti e due con lo stesso euro. Jean-Yves Girard nel 1987 fece una logica in cui le premesse si consumano. · 📖 s:logic-linear
- **N4.4** *Connettivi additivi, moltiplicativi, esponenziali* — «E» si sdoppia: avere entrambe le cose, o poter scegliere quale. Lo stesso per «o». Il segno «!» marca ciò che si può riusare a piacere, e così si ritrova la logica solita. · 📖 s:logic-linear
- **N4.5** *Logica affine e logica stretta* — Affine: le premesse si possono buttare ma non duplicare. Stretta o rilevante: duplicare sì, buttare no. Alcuni linguaggi di programmazione usano queste regole per gestire memoria e file in sicurezza. · 📖 s:logic-linear
- **N4.6** *Logica della separazione* — «Questa zona di memoria contiene x, e separatamente quell'altra y.» Con una congiunzione che garantisce zone disgiunte si ragiona su un pezzo di programma dimenticando il resto. Strumenti industriali la usano. · 📖 s:logic-substructural
- **N4.7** *Logica dei fasci di risorse (BI)* — Accanto al «se… allora» che consuma risorse ne convive uno ordinario. O'Hearn e Pym la proposero nel 1999: è la base teorica della logica della separazione. · 📖 s:logic-substructural

## N5 Logica dualista e costruttività forte
- **N5.1** *Negazione costruttiva di Nelson* — Per David Nelson negare «tutti i cigni sono bianchi» non è mostrare che porta all'assurdo, ma esibire un cigno nero. Prove e confutazioni diventano due attività con pari dignità. · 📖 s:negation
- **N5.2** *Logica bi-intuizionista e dualità prova-confutazione* — Accanto all'implicazione se ne mette una rovesciata, «A senza B». Si ottiene una logica simmetrica, in cui a ogni prova corrisponde una confutazione speculare. · 📖 s:logic-intuitionistic
- **N5.3** *Bilateralismo: accettare e rifiutare* — Rifiutare non è affermare il contrario: è un atto a sé. Se il significato dei connettivi è dato da come si affermano e da come si rifiutano, la logica classica sembra di nuovo giustificata. · 📖 s:proof-theoretic-semantics
- **N5.4** *Paraconsistenza costruttiva* — Se si tiene la costruttività e si abbandona l'esplosione si può lavorare con informazioni contraddittorie sapendo sempre da dove viene ogni conclusione. Utile per basi di dati e testimonianze in conflitto. · 📖 s:logic-paraconsistent
- **N5.5** *Falsificare come dual del verificare* — Popper sosteneva che nella scienza contano le smentite. Una logica centrata sulla confutazione è l'immagine allo specchio di quella intuizionista: vale la non contraddizione in forma debole e il terzo escluso in forma forte. · 📖 s:popper
