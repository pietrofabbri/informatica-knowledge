# Il cervello è una rete

**Kit per la scuola secondaria di primo grado.** Seconda stesura, 24/12/2026. Mai provato in classe: i tempi sono stime.
Autore: Pietro Fabbri (con Claude). Contenuti CC BY-SA 4.0, codice MIT, come il resto del repository.

**In breve.** Una lezione di 60 minuti senza computer e senza telefoni. Gli studenti diventano i nodi di una rete, si passano un messaggio e scoprono che cosa succede quando un nodo si spegne. Poi guardano la rete vera di un verme e capiscono in che cosa il cervello somiglia a una rete di computer e in che cosa no.

| | |
|---|---|
| **Età** | 11-14 anni, senza conoscenze di informatica |
| **Persone** | 12 per ogni rete. Con 24 si fanno due reti. Altri numeri: vedi "Se i numeri non tornano" |
| **Spazio** | un'aula in cui 12 persone possano stare in cerchio (due cerchi se le reti sono due) |
| **Preparazione** | 20 minuti: leggere questa guida, stampare, ritagliare le carte |

**Che cosa stampare** ([`stampa.pdf`](stampa.pdf), A4, va bene in bianco e nero):

| Pagine | Che cosa sono | Quante copie | Con 24 studenti |
|---|---|---|---|
| 1-2 | carte dei nodi, da ritagliare | una per ogni rete, stampate su un lato solo | 2 copie |
| 3-4 | scheda del gruppo, meglio fronte e retro | una ogni 3 studenti | 8 copie |

Servono anche penne e foglietti: uno per ogni studente, più tre per ogni rete.

## 1. Cornice teorica

Quello che serve all'insegnante. Non va spiegato tutto.

Una **rete** è fatta di nodi e di collegamenti. Non conta solo quanti nodi ci sono: conta chi è collegato con chi.

- In Internet i nodi sono computer, telefoni e apparecchi che smistano i dati (i *router*). I collegamenti sono cavi, fibre e onde radio. I messaggi viaggiano passando da un nodo all'altro.
- Nel cervello i nodi sono i **neuroni**. I punti in cui un neurone passa un segnale a un altro si chiamano **sinapsi**.
- La mappa dei collegamenti di un sistema nervoso si chiama **connettoma**.

Tre esempi da raccontare:

| Animale | Neuroni | Sinapsi | Che cosa abbiamo |
|---|---|---|---|
| Verme *C. elegans* (lungo circa 1 mm) | 302 | circa 5000 chimiche | la mappa del sistema nervoso [1] |
| Moscerino della frutta | 139.255 | circa 50 milioni | la mappa del cervello di una femmina adulta [2] |
| Essere umano | circa 86 miliardi | molte di più | solo una stima del numero di neuroni [3]: la mappa completa non esiste |

**Per chi vuole saperne di più.** Nel 1998 due studiosi hanno trovato la stessa forma in tre reti molto diverse: i neuroni del verme, la rete elettrica dell'ovest degli Stati Uniti e gli attori che hanno recitato insieme. Tutte hanno gruppi molto fitti e, insieme, strade brevi tra punti lontani. Le hanno chiamate reti di **piccolo mondo** [4].

## 2. Perché ha senso

- **Educazione civica.** Le Linee guida del 2024 (D.M. 183/2024) hanno tre nuclei: Costituzione, sviluppo economico e sostenibilità, cittadinanza digitale [5]. Il kit sta nel terzo: capire com'è fatta una rete aiuta a usarla in modo consapevole. *Il traguardo preciso va scelto dall'insegnante sul testo ufficiale: qui è da verificare.*
- **Scienze e tecnologia.** Il sistema nervoso e le reti di computer di solito si studiano separati. Qui la stessa idea aiuta a capire entrambi.
- **Pensiero critico.** Un paragone aiuta a capire e può anche ingannare. L'ultima parte della lezione cerca dove il paragone si rompe.

## 3. Prerequisiti e risultati attesi

**Prerequisiti per gli studenti:** nessuno. Basta sapere che il cervello è fatto di cellule.

**Alla fine gli studenti sanno:**

1. dire che cosa sono un nodo e un collegamento, con un esempio di Internet e uno del cervello;
2. trovare una strada tra due nodi e contarne i passaggi;
3. prevedere che cosa succede se un nodo o un collegamento sparisce;
4. dire una somiglianza e una differenza tra il cervello e una rete di computer.

**Argomenti delle mappe toccati** (facoltativo: i codici rimandano alle [mappe della conoscenza](../../README.md)).

| Argomento | Codice | A che cosa serve qui |
|---|---|---|
| Sorgente, canale, ricevitore | `inf:J1.1` | chi manda, chi riceve |
| Che cos'è una rete | `inf:J2.1` | nodi e collegamenti |
| Forme di una rete | `inf:J2.3` | perché la forma conta |
| Grafo: nodi e archi | `inf:A4.3.1` | il disegno della rete |
| Neuroni e sinapsi | `psi:D1.1` | i nodi del cervello |

**Dove porta:** cammini nei grafi (`inf:A4.3.2`), dispositivi di rete (`inf:J2.6`), piccolo mondo (`inf:A4.3.8`), differenze tra reti artificiali e cervello (`inf:S3.6`).

## 4. Attività

| Minuti | Che cosa si fa |
|---|---|
| 0-5 | Domanda d'inizio |
| 5-12 | Diventiamo una rete |
| 12-30 | Il messaggio, tre giri |
| 30-39 | Mappa e scheda, pagina 1 |
| 39-46 | La rete vera |
| 46-56 | Dove il paragone si rompe: scheda, pagina 2 |
| 56-60 | Chiusura |

**Se l'ora è di 50 minuti:** nei giri 2 e 3 si fa solo l'onda, si racconta solo il verme e la domanda 6 della scheda si fa a voce, tutti insieme. Si risparmiano circa 10 minuti.

### 0-5 · Domanda d'inizio

"Che cosa hanno in comune il cervello di un verme e Internet?" Ognuno scrive una risposta su un foglietto, senza nome, e lo tiene. Non si commenta.

### 5-12 · Diventiamo una rete

1. Ci si mette **in cerchio, in ordine alfabetico da A a L**. Ognuno riceve una carta e la tiene davanti a sé, con le lettere verso gli altri.
2. L'insegnante spiega: "Siete i nodi di una rete. Sulla carta ci sono i vostri vicini: sono i nodi collegati a voi. **Potete passare biglietti solo a loro.** Chi vi sta accanto nel cerchio può non essere un vostro vicino."
3. Prova: ognuno cerca con gli occhi i suoi vicini e li saluta con la mano.

La mappa non si mostra ancora. È voluto: nessun nodo vede tutta la rete.

### 12-30 · Il messaggio

A vuole mandare un messaggio a K. Si fanno tre giri, circa 6 minuti l'uno.

| Giro | Che cosa cambia | Domanda prima di partire |
|---|---|---|
| 1 | Rete intera | Quanti passaggi serviranno? |
| 2 | F si siede: è spento. Nessuno gli passa niente | Il messaggio arriverà ancora? |
| 3 | F resta spento. In più il filo tra E e H è tagliato: non sono più vicini | E adesso? |

In ogni giro si fanno due cose.

**Prima il biglietto (al massimo 2 minuti).**

- A scrive "A" su un foglietto e lo porta a un suo vicino.
- Chi lo riceve aggiunge la propria lettera e lo porta a un vicino. Se può, sceglie qualcuno che non è ancora scritto. Se non può, lo rimanda indietro.
- Quando arriva a K si contano i passaggi: sono le lettere scritte, meno una. Con "A-E-D-F-J-K" i passaggi sono 5.
- Allo scadere dei 2 minuti ci si ferma, anche se non è arrivato.

È normale che il biglietto faccia un giro lungo: nessuno conosce la strada.

**Poi l'onda (1 minuto).** Serve a trovare la strada più breve.

- A alza la mano e la tiene alzata. Gli altri guardano i propri vicini.
- L'insegnante batte le mani, piano. **A ogni battito alza la mano chi ha almeno un vicino che l'aveva già alzata prima del battito.** Le mani alzate restano su.
- Tutti contano i battiti ad alta voce. Il numero del battito in cui K alza la mano è il numero minimo di passaggi.
- Se a un battito nessuna mano nuova si alza, l'onda è finita. Se K è ancora giù, il messaggio non può arrivare.
- Per vedere la strada si torna indietro: K indica un vicino che aveva la mano alzata prima di lui, quello fa lo stesso, e così via fino ad A.

Conviene provare l'onda una volta, lentamente, prima di contare.

**Che cosa vedrà l'insegnante:**

| Battito | Giro 1: chi alza la mano | Giro 2 | Giro 3 |
|---|---|---|---|
| 1 | B, E | B, E | B, E |
| 2 | C, D, F, H | C, D, H | C, D |
| 3 | G, I, J | G, I | nessuno: l'onda è finita |
| 4 | **K**, L | J, L | |
| 5 | | **K** | |

**Da far notare:** nel giro 2 il messaggio trova un'altra strada, più lunga. Nel giro 3 la rete si spezza in due. Un solo nodo spento non bastava a fermarlo.

### 30-39 · Mappa e scheda, pagina 1

Ci si siede in gruppi di 3. Ogni gruppo riceve una scheda: in alto c'è la mappa della rete, che ora si può guardare. Si compila la **pagina 1** (6 minuti), poi si confrontano le risposte a voce (3 minuti).

### 39-46 · La rete vera

L'insegnante racconta il verme: è lungo un millimetro e ha 302 neuroni, con circa 5000 sinapsi. Il conto si fa insieme: 5000 diviso 302 fa circa 17 sinapsi per neurone, in media. Poi il moscerino e l'essere umano: si scrivono alla lavagna i tre numeri della tabella del §1.

Domanda da discutere: "Conosciamo la mappa del verme. Allora sappiamo che cosa farà tra un minuto?" No. Una mappa delle strade non dice dove stanno andando le macchine. La mappa serve, ma da sola non basta.

### 46-56 · Dove il paragone si rompe

Ogni gruppo compila la **pagina 2** della scheda (6 minuti). Poi si confronta la domanda 6, una riga alla volta. Le risposte sono nel §6.

Un aiuto, se serve: nel gioco il **biglietto** assomiglia di più a Internet, perché va da un nodo a un altro e ha un destinatario. L'**onda** assomiglia un po' di più ai neuroni, perché da un nodo il segnale va a molti vicini insieme. Solo un po': di solito un neurone si attiva quando riceve abbastanza segnali, non appena ne arriva uno.

### 56-60 · Chiusura

Ognuno riprende il foglietto dell'inizio e aggiunge una riga: "Ora risponderei così: …". I foglietti si consegnano senza nome. Si raccolgono anche le schede.

### Se i numeri non tornano

| Persone | Come fare |
|---|---|
| 9-11 | una rete. Qualcuno tiene due carte vicine, una per mano: C e D, G e L, oppure H e I |
| 12 | una rete |
| 13-17 | una rete. Alcune carte si tengono in due |
| 18-23 | due reti, con alcune carte doppie come sopra |
| 24 | due reti |
| 25-30 | due reti. Alcune carte si tengono in due |

- **Con due reti** l'insegnante batte le mani una volta sola per tutte e due.
- **Chi non può o non vuole muoversi** resta seduto e fa da nodo: gli altri vengono da lui, e un compagno porta il biglietto al suo posto.

### Seconda parte facoltativa · Il simulatore (30 minuti)

Per insegnanti che conoscono già **Cisco Packet Tracer**, un simulatore di reti. L'insegnante proietta una piccola rete ad anello: tre router e un computer su due di essi. Manda un messaggio di prova (ping), spegne il collegamento diretto tra i due router e lo rimanda. È il giro 2, fatto con apparecchi simulati. Serve un protocollo di instradamento, perché la strada nuova si trovi da sola: va preparato e provato prima.

**Attenzione agli account.** Il programma lo usa solo l'insegnante, con il proprio account. Gli studenti non si registrano: molti hanno meno di 13 anni e le condizioni d'uso per i minori sono *da verificare*.

## 5. Griglia di valutazione

Si valuta il gruppo, sulla scheda. La seconda colonna dice dove guardare. Non serve un voto: può bastare per restituire un commento.

| Risultato | Domande | Da rivedere | Ci siamo quasi | Raggiunto |
|---|:-:|---|---|---|
| **Nodo e collegamento** | 1, 5 | confonde i due termini | giusti nel gioco, ma manca l'esempio di Internet o quello del cervello | giusti nel gioco, in Internet e nel cervello |
| **Strada** | 3, prima parte | la strada usa fili che non ci sono | la strada è valida, ma non è la più breve o il conto è sbagliato | strada più breve e conto giusto |
| **Guasto** | 2; 3, seconda parte; 4 | non prevede l'effetto | dice che cosa succede, ma non perché | lo spiega con le strade rimaste |
| **Somiglianza e differenza** | 6, 7, 8 | dice solo "sono uguali" o "sono diversi" | una delle due è corretta | una somiglianza e una differenza, entrambe corrette |

Il foglietto finale non si valuta: è senza nome. Letto insieme agli altri, dice all'insegnante che cosa è rimasto alla classe.

## 6. Soluzioni

Le strade sono calcolate da `genera.py` sulla rete delle carte.

| Giro | Passaggi minimi da A a K | Strada |
|---|---|---|
| 1 | 4 | A-B-F-J-K, l'unica così breve |
| 2 | 5 | A-E-H-I-J-K oppure A-E-H-G-L-K |
| 3 | non arriva | A, B, C, D, E restano separati da G, H, I, J, K, L |

**Pagina 1**

1. F, con 4 collegamenti.
2. C'è un'altra strada che non passa da F: usa il filo E-H. È più lunga di un passaggio.
3. Da C a L: C-B-F-G-L oppure C-D-F-G-L, 4 passaggi. Con G spento arriva lo stesso: C-B-F-J-K-L oppure C-D-F-J-K-L, 5 passaggi.
4. Un filo qualsiasi tra uno di A, B, C, D, E e uno di G, H, I, J, K, L. Per esempio C-J.

**Pagina 2**

5. Risposte possibili:

| | Un nodo è… | Un collegamento è… |
|---|---|---|
| Nel gioco | una persona con la carta | due vicini che possono passarsi il biglietto |
| In Internet | un computer, un telefono, un router | un cavo, la fibra, il Wi-Fi |
| Nel cervello | un neurone | una sinapsi |

6. Tabella:

| Affermazione | Rete di computer | Cervello | Perché |
|---|:-:|:-:|---|
| È fatta di nodi collegati | sì | sì | |
| Conta chi è collegato con chi | sì | sì | è quello che si è visto nel giro 3 |
| Sul messaggio c'è l'indirizzo di chi lo riceve | sì | no | il segnale di un neurone va dove portano i suoi collegamenti |
| I collegamenti cambiano da soli mentre si impara | no | sì | in una rete di computer li cambiano le persone o i programmi; nel cervello, imparando, le sinapsi si rafforzano o si indeboliscono |
| L'hanno costruita delle persone | sì | no | il cervello cresce con l'animale |

7 e 8. Risposte aperte: vanno bene le idee della domanda 6 e altre, se sono corrette.

## 7. Errori da evitare

- "Il cervello è un computer." No: tutti e due si possono descrivere come reti, ma funzionano in modo diverso.
- "Usiamo solo il 10% del cervello." È falso (`psi:D1.8`).
- "F è il nodo più importante, senza di lui si ferma tutto." Nel gioco F ha più collegamenti di tutti, ma il messaggio arriva anche senza di lui.
- "Se si spegne un neurone, il segnale trova sempre un'altra strada." Il gioco non lo dimostra: è un modello con 12 nodi.

## 8. Fonti

1. J. G. White, E. Southgate, J. N. Thomson, S. Brenner (1986), *The structure of the nervous system of the nematode Caenorhabditis elegans*, Phil. Trans. R. Soc. B 314, 1-340. <https://doi.org/10.1098/rstb.1986.0056>. Conta circa 5000 sinapsi chimiche, più 2000 giunzioni con i muscoli e 600 giunzioni elettriche.
2. S. Dorkenwald e colleghi (2024), *Neuronal wiring diagram of an adult brain*, Nature 634, 124-138. <https://doi.org/10.1038/s41586-024-07558-y>
3. F. A. C. Azevedo e colleghi (2009), *Equal numbers of neuronal and nonneuronal cells make the human brain an isometrically scaled-up primate brain*, J. Comp. Neurol. 513, 532-541. <https://pubmed.ncbi.nlm.nih.gov/19226510/>. Stima 86,1 miliardi di neuroni (più o meno 8,1) in uomini adulti, su quattro cervelli.
4. D. J. Watts, S. H. Strogatz (1998), *Collective dynamics of "small-world" networks*, Nature 393, 440-442. <https://doi.org/10.1038/30918>
5. Linee guida per l'insegnamento dell'educazione civica, D.M. 183 del 7 settembre 2024.

Dati e titoli ricontrollati sul web il 24/12/2026 attraverso riassunti e schede. Gli articoli e il testo ufficiale delle Linee guida non sono stati letti per intero.

**Attività simile già esistente:** ["Routing and Deadlock"](https://classic.csunplugged.org/activities/routing-and-deadlock/) di CS Unplugged (il gioco delle arance), sui messaggi che si bloccano a vicenda. Può essere una buona lezione successiva.

## 9. Da fare prima dell'uso

- Prova con un piccolo gruppo, per controllare i tempi e la regola dell'onda.
- Scelta del traguardo di educazione civica sul testo ufficiale.
- Prova della seconda parte su Packet Tracer, se la si vuole usare.

**File:** `README.md` (questa guida), `stampa.pdf` (da stampare), `stampa.html` (la stessa cosa in formato web), `genera.py` (controlla le soluzioni e rigenera `stampa.html`; il PDF va poi rifatto stampando la pagina dal browser).
