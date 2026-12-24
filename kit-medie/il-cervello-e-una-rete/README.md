# Il cervello è una rete

**Kit per la scuola secondaria di primo grado.** Prima stesura, 24/12/2026, da rivedere e da provare in classe.
Autore: Pietro Fabbri (con Claude). Contenuti CC BY-SA 4.0, codice MIT, come il resto del repository.

**In breve.** Una lezione di 60 minuti senza computer. Gli studenti diventano i nodi di una rete, si passano un messaggio e scoprono che cosa succede quando un nodo si spegne. Poi confrontano la loro rete con quella vera di un verme e capiscono in che cosa il cervello somiglia a Internet e in che cosa no. Chi vuole può aggiungere una seconda parte con un simulatore di reti.

| | |
|---|---|
| **Età** | 11-14 anni, senza conoscenze di informatica |
| **Persone** | 12 per ogni rete. Con 24 si fanno due reti. Vedi "Se i numeri non tornano" |
| **Materiali** | `stampa.html` (2 fogli di carte, 1 mappa, 1 scheda per gruppo), foglietti, penne |
| **Spazio** | un'aula in cui ci si possa alzare |
| **Preparazione** | 15 minuti: stampare e ritagliare le carte |

## 1. Cornice teorica

Una **rete** è fatta di nodi e di collegamenti. Non conta solo quanti nodi ci sono: conta chi è collegato con chi.

- In Internet i nodi sono computer, telefoni e apparecchi che smistano i dati. I messaggi viaggiano passando da un nodo all'altro.
- Nel cervello i nodi sono i **neuroni**. I punti in cui un neurone passa un segnale a un altro si chiamano **sinapsi**.
- La mappa completa dei collegamenti di un cervello si chiama **connettoma**.

Tre connettomi e conteggi da raccontare:

| Animale | Neuroni | Sinapsi | Che cosa abbiamo |
|---|---|---|---|
| Verme *C. elegans* | 302 | circa 5000 chimiche | la mappa del sistema nervoso [1] |
| Moscerino della frutta | 139.255 | circa 50 milioni | la mappa del cervello di un'adulta [2] |
| Essere umano | circa 86 miliardi | (non serve qui) | solo una stima del numero [3]: la mappa completa non esiste |

Un'idea in più per l'insegnante. Nel 1998 due studiosi hanno trovato la stessa forma in tre reti molto diverse: i neuroni del verme, la rete elettrica dell'ovest degli Stati Uniti e gli attori che hanno recitato insieme. Tutte hanno gruppi molto fitti e, insieme, strade brevi tra punti lontani. Le hanno chiamate reti di **piccolo mondo** [4].

## 2. Perché ha senso

- **Educazione civica.** Le Linee guida del 2024 (D.M. 183/2024) hanno tre nuclei: Costituzione, sviluppo economico e sostenibilità, cittadinanza digitale. Il kit sta nel terzo: capire com'è fatta una rete aiuta a usarla in modo consapevole. *Il traguardo preciso va scelto dall'insegnante sul testo ufficiale: qui non è stato possibile controllarlo.*
- **Scienze e tecnologia.** Il sistema nervoso e le reti di computer di solito si studiano separati. Qui la stessa idea spiega entrambi.
- **Pensiero critico.** Un paragone aiuta a capire e può anche ingannare. L'ultima parte della lezione cerca dove il paragone si rompe.

## 3. Prerequisiti e risultati attesi

**Prerequisiti per gli studenti:** nessuno. Basta sapere che il cervello è fatto di cellule.

**Argomenti della mappa toccati.** I codici rimandano alle [mappe della conoscenza](../../README.md).

| Argomento | Codice | A che cosa serve qui |
|---|---|---|
| Sorgente, canale, ricevitore | `inf:J1.1` | chi manda, chi riceve |
| Che cos'è una rete | `inf:J2.1` | nodi e collegamenti |
| Forme di una rete | `inf:J2.3` | perché la forma conta |
| Grafo: nodi e archi | `inf:A4.3.1` | il disegno della rete |
| Neuroni e sinapsi | `psi:D1.1` | i nodi del cervello |

**Dove porta:** cammini nei grafi (`inf:A4.3.2`), dispositivi di rete (`inf:J2.6`), piccolo mondo (`inf:A4.3.8`), differenze tra reti artificiali e cervello (`inf:S3.6`).

**Alla fine gli studenti sanno:**

1. dire che cosa sono un nodo e un collegamento, con un esempio di Internet e uno del cervello;
2. trovare una strada tra due nodi e contarne i passaggi;
3. prevedere che cosa succede se un nodo o un collegamento sparisce;
4. dire una somiglianza e una differenza tra il cervello e una rete di computer.

## 4. Attività

### 0-5 · Domanda d'inizio

"Che cosa hanno in comune il cervello di un verme e Internet?" Ognuno scrive una risposta su un foglietto e lo tiene. Non si commenta.

### 5-15 · Diventiamo una rete

1. Ogni studente riceve una carta con la sua lettera e le lettere dei suoi vicini.
2. Regola unica: **si può parlare e passare un foglietto solo ai propri vicini**.
3. Si fa una prova: ognuno trova i suoi vicini e li saluta.

Nessuno vede la mappa intera. È voluto: anche un neurone "conosce" solo quelli a cui è collegato.

### 15-35 · Il messaggio

A deve far arrivare un foglietto a K. Chi lo riceve **scrive la propria lettera sul foglietto** e lo passa a un vicino. All'arrivo si contano i passaggi: sono le lettere scritte meno una, contando anche A e K.

| Giro | Che cosa cambia | Domanda prima di partire |
|---|---|---|
| 1 | Rete intera. Dopo il primo arrivo si riprova: si può fare in meno passaggi? | Quanti passaggi serviranno? |
| 2 | F si siede: è spento | Il messaggio arriverà ancora? |
| 3 | F è spento e il filo E-H è tagliato: E e H non sono più vicini | E adesso? |

Dopo il giro 3 si mostra la mappa e ogni gruppo compila la scheda, domande 1-3. La domanda 4 si fa alla fine, dopo il confronto con il cervello.

**Da far notare:** nel giro 2 il messaggio trova un'altra strada, più lunga. Nel giro 3 la rete si spezza in due. Un nodo solo non bastava a fermarla.

### 35-45 · La rete vera

L'insegnante racconta il verme: 302 neuroni e circa 5000 sinapsi chimiche. Il conto si fa insieme: 5000 diviso 302 fa circa 17 sinapsi per neurone, in media. Poi il moscerino e l'essere umano, con la tabella del §1.

Domanda da discutere: "Conosciamo tutta la mappa del verme. Allora sappiamo che cosa pensa?" Una mappa delle strade non dice dove stanno andando le macchine. La mappa è necessaria, ma da sola non basta.

### 45-55 · Dove il paragone si rompe

A gruppi, si decide per ogni riga: vale per la rete di computer, per il cervello, o per tutti e due? Poi si confronta.

| Affermazione | Computer | Cervello |
|---|:-:|:-:|
| È fatto di nodi collegati | sì | sì |
| Conta la forma della rete, non solo il numero di nodi | sì | sì |
| I messaggi hanno scritto sopra l'indirizzo di chi li riceve | sì | no |
| I collegamenti cambiano mentre si impara | no, li cambiano le persone o i programmi | sì |
| Qualcuno l'ha progettata | sì | no |

### 55-60 · Chiusura

Ognuno riprende il foglietto dell'inizio e aggiunge una riga: "Ora risponderei così: …". I foglietti si consegnano senza nome.

### Seconda parte facoltativa · Il simulatore (30 minuti)

L'insegnante proietta **Cisco Packet Tracer** e costruisce una piccola rete ad anello: tre router e un computer su due di essi. Manda un messaggio di prova (ping), spegne un collegamento e lo rimanda. È il giro 2, fatto con apparecchi simulati. Serve un protocollo di instradamento, perché la strada nuova si trovi da sola: va preparato e provato prima.

**Attenzione agli account.** Il programma lo usa solo l'insegnante, con il proprio account. Gli studenti non si registrano: molti hanno meno di 13 anni e le condizioni d'uso per i minori sono *da verificare*.

### Se i numeri non tornano

- **Meno di 12:** qualcuno tiene due carte vicine, per esempio C e D oppure K e L.
- **Tra 13 e 23:** chi avanza fa il cronista (conta i passaggi), oppure due studenti tengono una carta insieme.
- **Più di 24:** due reti che lavorano in parallelo, più i cronisti.
- **Chi non può o non vuole muoversi** resta seduto e fa da nodo: sono i foglietti a viaggiare.

## 5. Griglia di valutazione

Si usa sulla scheda del gruppo e sulla riga finale. Non serve un voto: può bastare per restituire un commento.

| Risultato | Da rivedere | Ci siamo quasi | Raggiunto |
|---|---|---|---|
| **Nodo e collegamento** | confonde i due termini | li spiega con un solo esempio | li spiega con un esempio di Internet e uno del cervello |
| **Strada** | non trova una strada valida | trova una strada ma sbaglia il conto | trova la strada più breve e conta bene |
| **Guasto** | non prevede l'effetto | prevede l'effetto ma non spiega perché | spiega con le strade rimaste perché il messaggio arriva o no |
| **Somiglianza e differenza** | dice solo "sono uguali" o "sono diversi" | dice solo una delle due | dice una somiglianza e una differenza, entrambe corrette |

## 6. Soluzioni

Controllate da `genera.py`, che calcola le strade sulla rete delle carte.

| Giro | Passaggi minimi da A a K | Strada |
|---|---|---|
| 1 | 4 | A-B-F-J-K, l'unica così breve |
| 2 | 5 | A-E-H-I-J-K oppure A-E-H-G-L-K |
| 3 | non arriva | A, B, C, D, E restano separati da G, H, I, J, K, L |

- **Domanda 1:** F, con 4 collegamenti.
- **Domanda 2:** ha dovuto fare una strada più lunga, passando dal filo E-H.
- **Domanda 3:** va bene un collegamento qualsiasi tra uno di A, B, C, D, E e uno di G, H, I, J, K, L. Per esempio C-J.
- **Domanda 4:** risposta aperta. Vedi la tabella "Dove il paragone si rompe".

## 7. Errori da evitare

- "Il cervello è un computer." No: tutti e due si possono descrivere come reti, ma funzionano in modo diverso.
- "Usiamo solo il 10% del cervello." È falso (`psi:D1.8`).
- "F è il neurone più importante." Nel gioco F ha più collegamenti, ma il messaggio arriva anche senza di lui.

## 8. Fonti

1. J. G. White, E. Southgate, J. N. Thomson, S. Brenner (1986), *The structure of the nervous system of the nematode Caenorhabditis elegans*, Phil. Trans. R. Soc. B 314, 1-340. <https://doi.org/10.1098/rstb.1986.0056>
2. S. Dorkenwald e colleghi (2024), *Neuronal wiring diagram of an adult brain*, Nature 634, 124-138. <https://doi.org/10.1038/s41586-024-07558-y>
3. F. A. C. Azevedo e colleghi (2009), stima di 86,1 miliardi di neuroni (più o meno 8,1) in cervelli di uomini adulti. <https://pubmed.ncbi.nlm.nih.gov/19226510/>. Lo studio si basa su quattro cervelli.
4. D. J. Watts, S. H. Strogatz (1998), *Collective dynamics of "small-world" networks*, Nature 393, 440-442. <https://doi.org/10.1038/30918>
5. Linee guida per l'insegnamento dell'educazione civica, D.M. 183 del 7 settembre 2024.

Dati e titoli controllati sul web il 24/12/2026 attraverso riassunti e schede; gli articoli non sono stati letti per intero.

**Attività simile già esistente:** "Routing and Deadlock" di CS Unplugged (il gioco delle arance), sui messaggi che si bloccano a vicenda. Può essere una buona lezione successiva.

## 9. Da fare prima dell'uso

- Prova con un piccolo gruppo, per controllare i tempi: quelli scritti qui sono stime.
- Scelta del traguardo di educazione civica sul testo ufficiale.
- Prova della seconda parte su Packet Tracer, se la si vuole usare.

**File:** `README.md` (questa guida), `stampa.html` (da aprire nel browser e stampare in A4), `genera.py` (controlla le soluzioni e rigenera `stampa.html`).
