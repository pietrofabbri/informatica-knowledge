# Knowledge tree dell'informatica: pacchetto di ripartenza

**Data del pacchetto:** 02/01/2027 · **Autore:** Pietro Fabbri (con Claude) · **Versione della mappa:** 0.47.0
**Il repository contiene più mappe.** Questo file riguarda soprattutto l'informatica; il progetto generale è in `PROGETTO.md`, la mappa della logica in `logica/mappa-logica.md`, quella degli studi contemplativi in `contemplativi/mappa-contemplativi.md`, quella della psicologia in `psicologia/mappa-psicologia.md`, quella della linguistica in `linguistica/mappa-linguistica.md`, quella della filosofia in `filosofia/mappa-filosofia.md`, quella di etica in `etica/mappa-etica.md`, quella di fonti e spirito critico in `critica/mappa-critica.md`, quella di archivi e biblioteche in `archivi/mappa-archivi.md`, quella di teatro e danza in `teatro/mappa-teatro.md`, quella di musica in `musica/mappa-musica.md`, quella di pedagogia in `pedagogia/mappa-pedagogia.md`, quelle dei saperi di supporto in `saperi/`, quella di lingue sinotibetane in `sinotibetane/mappa-sinotibetane.md`, quella di sanscrito e pali in `sanscrito/mappa-sanscrito.md`, quella di greco e latino in `classica/mappa-classica.md`.
**Mappa interattiva:** <https://pietrofabbri.github.io/informatica-knowledge/> (rigenerata a ogni push) · **Licenze:** contenuti CC BY-SA 4.0, codice MIT
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge> (copia di riferimento; ogni versione è un commit)

Questo file serve a riprendere il lavoro in una nuova conversazione, con qualsiasi AI, senza il contesto della chat in cui il progetto è nato. **Va letto per primo.** Subito dopo: `CONTRIBUIRE.md` (come si lavora, stile delle spiegazioni, strumenti) e `LAVORI.md` (chi sta facendo che cosa, che cosa è in coda).

---

## 1. Che cos'è

È una mappa completa dell'informatica e delle sue intersezioni con altre discipline, organizzata come **grafo orientato aciclico (DAG) delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

**Il progetto costruisce solo conoscenza** (richiesta dell'autore, 24/12/2026): che cosa c'è da sapere e in quale ordine. Lezioni, attività e strumenti per insegnare non ne fanno parte e non vanno aggiunti.

## 2. Contenuto del repository

| File | Contenuto |
|---|---|
| `CONTRIBUIRE.md` | **come continuare**: accesso, giro di lavoro, stile delle spiegazioni, temi delicati, fonti, strumenti |
| `LAVORI.md` | lavori prenotati e coda, con le condizioni per dirli finiti |
| `AGENTS.md`, `CLAUDE.md` | istruzioni brevi che molte AI leggono da sole all'apertura del repository |
| `strumenti/` | `progetto.py` (stato, testi, fonti, versioni, pubblicazione), `prova-pagine.py` (prove nel browser), `modifica_mappe.py` (cambiare le mappe da uno script) |
| `PROGETTO.md` | obiettivo generale, discipline, tipi di collegamento, come aggiungere una mappa |
| `mappe.json` | elenco delle mappe: codice, versione, cartella, gruppi, nomi brevi delle aree |
| `logica/` | mappa della logica: documento madre, 23 file di area, grafo esportato |
| `contemplativi/` | mappa degli studi contemplativi: documento madre, 23 file di area, grafo esportato |
| `linguistica/` | mappa della linguistica: documento madre, 23 file di area, fonti dei giudizi sulle prove (`fonti-prove.md` e `.json`), grafo esportato |
| `psicologia/` | mappa della psicologia: documento madre, 23 file di area, fonti dei giudizi sulle prove, grafo esportato |
| `filosofia/` | mappa della filosofia: documento madre, 23 file di area, fonti (`fonti-prove.md` e `.json`; qui `⚖ sondaggio` indica opinioni di filosofi, non prove), grafo esportato |
| `classica/` | mappa Greco e latino: documento madre, 23 file di area, fonti dei giudizi sulle prove, grafo esportato |
| `sanscrito/` | mappa Sanscrito e pali: documento madre, 18 file di area, fonti dei giudizi sulle prove, grafo esportato |
| `sinotibetane/` | mappa Lingue sinotibetane: documento madre, 22 file di area, fonti dei giudizi sulle prove, grafo esportato |
| `saperi/` | saperi di supporto: 15 mappe, una cartella per disciplina (documento madre, file di area, grafo esportato); regole e indice in `saperi/README.md` |
| `id-ritirati.json` | codici non più in uso e quelli che ne prendono il posto |
| `pedagogia/` | mappa Pedagogia: documento madre, 23 file di area, fonti dei giudizi sulle prove, grafo esportato |
| `musica/` | mappa Musica: documento madre, 12 file di area, grafo esportato |
| `teatro/` | mappa Teatro e danza: documento madre, 10 file di area, grafo esportato |
| `archivi/` | mappa Archivi e biblioteche: documento madre, 8 file di area, grafo esportato |
| `critica/` | mappa Fonti e spirito critico: documento madre, 13 file di area, fonti dei giudizi sulle prove, grafo esportato |
| `controlli/` | riletture dei contenuti: criteri, limiti, elenco delle correzioni |
| `fonti.json`, `*/spiegazioni-*.md` | spiegazioni degli argomenti e loro bibliografia. Regole in `PROGETTO.md`, «Spiegazioni»; le legge `Mappe.spiega()` in `sito/mappe.js` |
| `etica/` | mappa Etica: documento madre, 18 file di area, fonti dei giudizi sulle prove, grafo esportato |
| `sito/insieme/` | ruota dei collegamenti, non più in primo piano (<https://pietrofabbri.github.io/informatica-knowledge/insieme/>): ruota delle discipline e temi comuni (`insieme.js`, `temi.js`). Vedi §6-ter |
| `ponti.json` | collegamenti tra le mappe (generato con `--ponti`) |
| `sito/mappe.js` | parte comune alle tre pagine: scelta della mappa (`?mappa=logica`), ponti, tipi di contenuto |
| `README.md` | presentazione breve per la pagina GitHub |
| `LICENSE`, `LICENSE-codice` | testi delle licenze: CC BY-SA 4.0 per i contenuti, MIT per il codice |
| `sito/index.html`, `sito/cammino.js` | **pagina principale**: che cosa viene prima, che cosa si apre dopo, a ogni scala. Legge `grafo-insieme.json` e `ponti.json`. Vedi §6-quater |
| `sito/itinerari.js`, `sito/itinerari/` | itinerari: il modello (calcolo, importazione, esportazione) e, nella cartella, formato JSON, schema, quattro esempi. Vedi §6-quinquies |
| `sito/strati/index.html` | la vecchia mappa 2D di una disciplina (strati, matrice, rete, percorso), non più in primo piano |
| `sito/atlante/index.html`, `sito/atlante/atlante.js` | **Atlante 3D** (<https://pietrofabbri.github.io/informatica-knowledge/atlante/>): pagina separata che dipende solo da `grafo-informatica.json`; three.js 0.188.0 da jsDelivr. Vedi §6-bis |
| `.github/workflows/pubblica-mappa.yml` | GitHub Action: valida, rigenera il grafo e pubblica il visualizzatore su GitHub Pages |
| `00-LEGGIMI-ripartenza.md` | questo file |
| `mappa-informatica.md` | **documento madre**: scopo, convenzioni, alberatura sintetica delle 22 aree, verifica di copertura con 5 tassonomie, stato, registro modifiche |
| `mappa-informatica-A.md` … `mappa-informatica-V.md` | **dettaglio per area**: un nodo per riga, con livello, prerequisiti diretti e collegamenti in uscita. Il file A contiene anche la descrizione completa del formato (§Convenzioni) |
| `valida-mappa.py` | validatore ed esportatore (Python 3, solo libreria standard) |
| `grafo-informatica.json` | grafo esportato: `gruppi` (6, con le aree e i nomi brevi), `rami` (titoli di rami e sotto-rami, dai titoli `##` e `###` dei file di area) e `nodi`: tutti i nodi con titolo, area, livelli, prerequisiti diretti ed espansi, profondità |
| `grafo-informatica-nodi.csv`, `grafo-informatica-archi.csv` | lo stesso grafo in CSV (per Gephi, Graphviz, D3, fogli di calcolo) |

**Fonte di verità:** i file `.md`. JSON e CSV si rigenerano dai `.md` con il validatore e non vanno modificati a mano.

## 3. Le 22 aree

| ID | Area | Nodi |
|---|---|---|
| A | Fondamenti matematici e logici | 230 |
| B | Informazione e rappresentazione | 151 |
| C | Fisica, elettronica e tecnologia dell'hardware (legge di Moore inclusa) | 109 |
| D | Architettura degli elaboratori | 93 |
| E | Algoritmi e strutture dati | 159 |
| F | Informatica teorica | 100 |
| G | Linguaggi e paradigmi di programmazione | 195 |
| H | Ingegneria del software | 120 |
| I | Sistemi operativi e software di sistema | 84 |
| J | Reti e telecomunicazioni | 94 |
| K | Web e sviluppo di applicazioni | 88 |
| L | Dati e basi di dati | 126 |
| M | Calcolo parallelo, distribuito, HPC, cloud | 61 |
| N | Sicurezza informatica e crittografia | 113 |
| O | Intelligenza artificiale | 141 |
| P | Linguistica computazionale ed elaborazione del linguaggio naturale | 68 |
| Q | Grafica, multimedia, visione, interazione | 99 |
| R | Robotica, automazione, embedded, IoT | 99 |
| S | Informatica applicata alle scienze (bioinformatica e informatica genetica incluse) | 124 |
| T | Calcolo quantistico e paradigmi non convenzionali | 68 |
| U | Storia, società, etica, diritto, economia | 106 |
| V | Sistemi informativi e informatica gestionale | 48 |
| | **Totale** | **2476** |

## 4. Formato di un nodo (sintesi; il dettaglio è in `mappa-informatica-A.md`)

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ⟶ nodi che sblocca in altre aree
```

- **ID stabili:** lettera dell'area + numeri (`B2.1.4`). Non si rinumerano mai; i nodi nuovi si aggiungono in coda al proprio ramo.
- **Livello:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica. Un intervallo come `[1–2]` indica un nodo trattabile a due profondità.
- **⟵** elenca solo i prerequisiti **diretti** (quelli transitivi si omettono); `⟵ —` indica un nodo radice. Un riferimento a un nodo intermedio (es. `D2`) vale come "tutti i suoi figli".
- **⟶** è facoltativo e indica gli sbocchi più significativi in altre aree.
- I nodi aggiunti nella v0.5 come approfondimenti hanno in coda la dicitura `(v1.1, approfondimento)`; quelli aggiunti nella v0.6 la dicitura `(v1.2, aggiornamento 2026)`.

## 5. Stato attuale (verificato il 02/01/2027)

Esito di `python3 valida-mappa.py mappa-informatica-?.md`:
- 2517 nodi, 3842 archi di prerequisito (espansi);
- nessun duplicato, nessun prerequisito inesistente, nessun riferimento "sblocca" rotto;
- **nessun ciclo**;
- nessuna inversione di livello (nessun nodo ha un livello più basso di un suo prerequisito);
- catena di prerequisiti più lunga: 23 passi; 43 nodi radice.

**Copertura.** L'alberatura è stata confrontata con cinque tassonomie: ACM CCS 2012, ACM/IEEE/AAAI CS2023, SWEBOK v4, categorie arXiv cs.\*, proposta CINI per la scuola. Ogni loro voce ha almeno un nodo corrispondente; le tabelle sono nel documento madre, §Verifica di copertura. Copertura non significa completezza assoluta: le frontiere (IA, linguaggio, sicurezza, quantistica, norme) vanno ricontrollate ogni 3–4 mesi; la v0.6 ha fatto il primo di questi controlli (vedi documento madre, §Aggiornamento v0.6, con le fonti).

## 6. Come si lavora sulla mappa

1. Modificare o aggiungere righe nei file di area, rispettando il formato del §4.
2. Eseguire `python3 valida-mappa.py mappa-informatica-?.md`. Opzioni:
   - `--dettagli` elenca le inversioni di livello;
   - `--esporta` rigenera JSON e CSV.
3. Correggere finché il validatore non segnala più problemi: niente cicli, niente riferimenti rotti, zero inversioni.
4. Aggiornare il registro modifiche del documento madre, i conteggi (documento madre e §3 di questo file), la `versione` in `mappe.json` e la versione/data nell'intestazione dei file di area toccati.
5. In breve: `python3 strumenti/progetto.py rigenera`, poi `pubblica`. Per esteso: rigenerare le esportazioni con `--esporta` (per le altre mappe dalla loro cartella, per esempio `logica/`: `python3 ../valida-mappa.py mappa-logica-?.md --esporta`) e i ponti con `--ponti` (che controlla anche cicli e livelli tra una mappa e l'altra), ed eseguire un commit per versione sul repository. Il push su `main` avvia la GitHub Action, che rivalida tutto e aggiorna la mappa interattiva; se il validatore esce con codice 1 la pubblicazione si ferma.

**Criteri adottati nel lavoro fatto finora:**
- quando un riferimento generico a un gruppo (es. `F4`) crea cicli o inversioni di livello, lo si restringe al nodo specifico (es. `F4.2`);
- un prerequisito "pesante" si rimuove solo se non è davvero necessario. Esempio: per i modelli epidemici `S14.4` basta la simulazione `A6.4.1`, `S1.4`, non serve lo studio della stabilità dei sistemi `A6.4.3`.

## 6-bis. Atlante 3D: come è fatto

Due filoni sugli stessi dati: la mappa 2D (`sito/index.html`) e l'Atlante 3D (`sito/atlante/`). Si modificano in modo indipendente; entrambi leggono il JSON generato dal validatore.

| Forma | Domanda | Codifica |
|---|---|---|
| **Orbita** (forma iniziale) | A che cosa è legato ciò che guardo? | al centro il punto scelto con le sue parti; intorno gli altri dello stesso gradino; un filo per ogni legame, più spesso se i legami sono di più: blu = serve prima, arancio = si apre dopo, due colori sfumati = collegamento tra discipline; ogni sfera ha il nome a lato, unito da una linea, con il numero dei legami |
| **Galassia** | Quali aree sono vicine tra loro? | distanza = dipendenza reciproca (tendenziale, vedi limiti); sfera = area, grappolo = ramo; archi = flussi più forti |
| **Torre** | Da dove si parte e quanto si sale? | altezza = passi dalla base; distanza dal centro = livello; spicchio = area |
| **Città** | Che cosa regge tutto il resto? | altezza = argomenti sbloccati, anche indirettamente (scala a radice quadrata); lastre annidate = gruppo, area, ramo, con superficie proporzionale al numero di argomenti |
| **Clessidra** | Che cosa serve prima e che cosa si apre dopo un argomento? | orizzontale = passi prima (sinistra) e dopo (destra); larghezza del disco = argomenti a quel passo |

- **Gerarchia:** gruppo › area › ramo › argomento. Il clic scende di un gradino, il doppio clic seleziona l'argomento, Esc risale.
- **Muoversi tra pari:** la striscia in alto (`#pari`, `striscia()`) elenca gli altri dello stesso gradino; stessi comandi con ← e → (`accanto()`), ↑ risale, ↓ entra (e torna da dove si è saliti, `daDove`). Ogni passaggio entra nella cronologia: Indietro del browser funziona.
- **Aree cliccabili:** in ogni forma si può cliccare tutta la sfera, la lastra o lo spicchio di un'area, non solo i suoi punti (`trovaZona()`).
- **Riconoscere i legami:** ogni arco disegnato è registrato in `curve` con i suoi due capi (`registra()`). Passandoci sopra si accende da solo e un riquadro dice che cosa unisce (`trovaCurva()`, `accendi()`); il clic apre l'elenco esatto degli argomenti legati (`scegliCurva()`, `pannelloCurva()`). Passando su una sfera o su un nome si accendono solo i suoi legami, e dei punti in movimento indicano il verso.
- **Nomi in Orbita:** due colonne ai lati (`preparaColonne()`, `colonne()`), ordinate per altezza e mai sovrapposte. Se non ci stanno tutti (di solito sul telefono) restano quelli con più legami e una riga dice quanti mancano; l'elenco completo è nel pannello.
- **Nomi delle aree:** I gruppi e i nomi brevi delle aree sono in `mappe.json`, usato anche dalla mappa 2D: una nuova area va aggiunta solo lì.
- **Colore:** gruppo e livello, solo livello, passi dalla base argomenti sbloccati oppure discipline collegate. Con un argomento scelto il colore cambia significato: blu = prima, arancio = dopo, più chiaro = più vicino. Palette categoriale verificata per il daltonismo tra colori adiacenti; l'area è sempre indicata anche da posizione ed etichetta.
- **Crescita:** il cursore mostra gli argomenti raggiungibili entro N passi dalla base; filtri per livello.
- **Link diretti:** `atlante/#forma/ID`, per esempio `atlante/#orbita/E`, `atlante/#clessidra/E5.2`, `atlante/#citta/E`, `atlante/#torre/g3` (gruppi da g0 a g5; con tutte le discipline, da g0 a g9).
- **Aggiungere una forma:** scrivere una funzione che riempie `F[nome] = {p, s}` (posizione e scala di ogni nodo) e `centri[nome]`, più una voce in `FORME` e in `DIR`. L'Orbita fa eccezione: si ricalcola a ogni spostamento (`orbita()`, stato in `orb`).
- **Limiti noti:** nella Galassia le distanze sono indicative (correlazione di Spearman tra dipendenza e vicinanza: 0,40 su 174 coppie di aree collegate), perché 23 aree non possono stare tutte alla distanza giusta e le sfere sono tenute separate; per i confronti usare lo spessore degli archi o la Matrice tra aree della mappa 2D. Serve WebGL: se manca, la pagina rimanda alla mappa 2D.

## 6-ter. Mappa complessiva: come è fatta

Due viste dello stesso grafo unito, che la Action genera con `valida-mappa.py --insieme` (`grafo-insieme.json`; ogni ID ha davanti il codice della mappa, per esempio `con:G2.4`). Il file non è conservato nel repository.

- **Ruota** (`sito/insieme/`, pulsante "Collegamenti"): settori = aree, larghi in proporzione alla radice del numero di argomenti; corde = collegamenti tra discipline diverse, spesse in base al numero; settori vuoti e linee tratteggiate = discipline ancora senza mappa e agganci `◇`. Un clic su un'area la apre nei suoi rami, un clic su una corda elenca i collegamenti. I prerequisiti interni a una disciplina non sono disegnati.
- **Strada tra due argomenti:** il cammino più breve che usa prerequisiti (nei due versi) e collegamenti. È uno strumento per scoprire connessioni, non un ordine di studio.
- **Temi comuni** (`insieme/#temi`, file `temi.js`): mette in evidenza ciò che unisce le discipline.
  - *Tema* = argomenti di mappe diverse legati, anche a catena, da `≈`; oppure un argomento solo che ha collegamenti con altre mappe.
  - *Codifica:* spicchi = discipline toccate; distanza dal centro = quante sono (fasce con il numero scritto); direzione = verso le discipline con più collegamenti. La posizione esatta dentro la fascia è aggiustata per non sovrapporre i cerchi, quindi è indicativa.
  - *Conteggio:* contano le discipline con una mappa propria. I saperi di supporto si vedono, uno spicchio per famiglia, ma non fanno numero.
  - *Uso:* si parte da almeno 4 discipline; i pulsanti cambiano la soglia; un clic su una disciplina accende solo i suoi temi; un clic su un tema elenca gli argomenti, disciplina per disciplina.
- **Nelle altre pagine:** nella mappa 2D "Evidenzia i ponti verso › Tutte le discipline" disegna attorno a ogni argomento un anello con un arco per disciplina collegata; nell'Atlante il colore "Discipline collegate" va dal grigio (nessuna) al bianco (cinque o più; per le bolle conta la media dei loro argomenti).
- **Colori delle discipline:** fissi, scritti in tre punti da tenere uguali: `sito/mappe.js` (`COLORE`), `sito/insieme/index.html` (`--c-xxx`, chiaro e scuro), `sito/atlante/atlante.js` (`TINTE` e `posto`). I saperi di supporto non hanno un colore ciascuno: prendono quello, smorzato, della loro famiglia (`FAMIGLIE` in `mappe.js`, `--c-xsc`, `--c-xso`, `--c-xar`, ultime tre `TINTE`). Tante tinte non si distinguono solo a occhio: accanto c'è sempre il nome.
- **Saperi di supporto nella ruota:** un settore ciascuno, che si apre nelle sue aree con un clic (`chiusa()`). Nell'Orbita stanno in un giro esterno, con fili tenui che si accendono al passaggio; nella Galassia in un anello più largo. Nelle mappe di una disciplina di supporto il gradino "gruppo" si salta (`mono()`).
- **Vecchi link:** `vecchiLink()` in `mappe.js` legge i codici ritirati da `ponti.json` e porta all'argomento che ne ha preso il posto.
- **Atlante 3D** (`atlante/?mappa=insieme`): i gruppi diventano le discipline; i collegamenti tra discipline hanno i colori delle due discipline (gialli attorno a un argomento scelto, fuori dall'Orbita). La distanza *tra* discipline è imposta per tenerle riconoscibili; ha significato solo quella tra aree della stessa disciplina, con i limiti già detti.
- **Divide et impera (solo Atlante con tutte le discipline).** Il numero di oggetti disegnati non dipende da quanti argomenti contiene il progetto, ma da quanto si sta guardando:
  - *disegno:* ogni ramo è un "grano" (una bolla o un palazzo) che riassume i suoi argomenti; i singoli argomenti compaiono solo nell'area aperta, più quelli legati alla selezione. Regola nella funzione `mostra()`; alla scheda grafica arrivano solo gli oggetti visibili (`scrivi()`, `posto`);
  - *disposizione:* ogni disciplina si calcola da sola, poi le discipline si affiancano in cerchio e si ruotano per avvicinare le aree collegate (`galassiaAPezzi()`); il costo cresce con il numero di discipline e non con il quadrato di tutte le aree;
  - *calcolo su richiesta:* ogni forma si calcola la prima volta che si apre (`FAI`).
  - *Misure* (Chrome senza scheda grafica, 1500×900, vista Galassia iniziale): da 2,46 milioni di triangoli e 465 ms per fotogramma con 4529 argomenti a 0,39 milioni e 144 ms con 4814. Sono misure relative: su un computer con scheda grafica i tempi assoluti sono diversi e non sono stati provati.
  - *Dati:* si scaricano ancora tutti insieme (circa 680 KB compressi al 24/12/2026: grafo 490, collegamenti 200). Dividerli per disciplina converrà quando supereranno circa 1 MB compresso.
- **Link diretti:** `insieme/#con:G`, `insieme/#con:G2`, `insieme/#log/inf`, `insieme/#via/con:G2.4/inf:O4.1.2`, `insieme/#temi`, `insieme/#temi/cla`, `insieme/#temi/log:V2.8`.

## 6-quater. Pagina principale: come è fatta

`sito/index.html` (struttura e stile) e `sito/cammino.js` (tutto il resto). Nata il 24/12/2026 perché le viste erano tante e in nessuna si capiva subito che cosa è propedeutico a che cosa. Unisce in una sola le vecchie viste a strati, a matrice, a ruota e a percorso.

- **Regola unica:** si legge da sinistra a destra (sul telefono dall'alto in basso). Blu = serve prima, arancione = si apre dopo; il colore della disciplina è solo una striscia sul bordo, sempre con il nome.
- **Stessa forma a ogni scala:** discipline → aree → rami → argomenti. A sinistra ciò che arriva da fuori, al centro i pezzi in ordine, a destra ciò che si apre fuori. Per un argomento: due passi prima, un passo prima, l'argomento, un passo dopo, due passi dopo; `/tutto` mostra il percorso intero dalle basi, passo per passo.
- **Ordine:** tra argomenti è esatto (catena dei prerequisiti). Tra aree e discipline i legami vanno anche nei due sensi: `ordina()` cerca una posizione per ogni pezzo in modo che i legami vadano il più possibile verso destra, pesati per numero; si disegna solo il verso prevalente, e la scheda a fianco elenca i legami concreti nei due versi.
- **Linee:** piene = prerequisito, tratteggiate = "aiuta a capire" (`⟶`). Azzurre se arrivano da ciò che serve prima, arancio se vanno verso ciò che si apre dopo, grigie dentro il gruppo; più tenui se saltano una o più colonne. Ognuna ha il suo punto di partenza e di arrivo sul bordo della carta. `≈` e `⇄` non hanno un verso: stanno sotto l'argomento, come "vicini".
- **Ordine dentro le colonne:** `pettina()` mette ogni carta all'altezza di quelle a cui è legata e tiene la disposizione con meno incroci tra colonne vicine. L'ordine verticale non ha altro significato.
- **Numeri sulle carte:** `←2 5→` = quanti argomenti servono subito prima e quanti se ne aprono subito dopo, contando tutta la mappa e solo i prerequisiti pieni.
- **Colonne numerate:** "passo" tra argomenti (esatto), "fascia" tra aree e discipline (verso prevalente).
- **Fili nascosti:** tra pezzi grandi a riposo si disegna solo il legame più forte in arrivo su ciascuno, più uno in uscita per chi resterebbe senza; gli altri compaiono passandoci sopra. La riga in basso lo dice.
- **Ricerca:** prima i titoli, poi «Nelle spiegazioni» con la frase trovata; servono tutte le parole scritte, accenti e maiuscole non contano, basta l'inizio della parola. `valida-mappa.py --insieme` scrive `cerca/<due lettere>.json` (parola → posizioni in `grafo-insieme.json`) e `cerca/testi/<codice>-<area>.json`: esistono solo nel sito. La pagina li scarica quando si cerca, solo i pezzi che servono. Misura del 02/01/2027, compressi: «frigorifero» 5 kB di indice e sette pezzi di testo da 3-20 kB; il pezzo più pesante è `co`, 65 kB; risposta in 0,3 secondi in locale, di cui 0,25 di attesa voluta dopo l'ultimo tasto.
- **Indirizzi:** `#inf:E3.1`, `#inf:E`, `#inf`, `#inf:E3.1/tutto`. Restano validi `?mappa=logica#A2.5`, `#E3.1` (informatica) e i codici ritirati.
- **Colori:** variabili in cima a `index.html`; i colori delle discipline sono in `mappe.js` (`COLORE`), `insieme/index.html` (`--c-xxx`) e `atlante.js` (`TINTE`, `posto`): una mappa principale nuova va aggiunta in tutti e tre.
- **Telefono:** fino a 900 px di larghezza si legge dall'alto in basso e le frecce diventano parole: `segni()` scrive su ogni carta "↑ dopo …", con ciò che la precede tra quanto è in vista. Un tocco accende la catena, il secondo apre; nella riga in basso i nomi si toccano. Bersagli di almeno 40 px, campi a 16 px perché il telefono non ingrandisca la pagina da solo. Le stesse misure valgono per ruota, strati e Atlante.
- **Prove fatte:** tutte le 1.500 unità e un argomento ogni nove aperti senza errori; tastiera, tocco, telefono (390 px), tema scuro, tasto indietro.

## 6-quinquies. Itinerari: come sono fatti

Un itinerario è un elenco ordinato di argomenti, costruito nella pagina principale (`#itinerario`). Uso, formato e schema: `sito/itinerari/README.md`.

- **Modello e disegno separati.** `sito/itinerari.js` non tocca la pagina: riceve i grafi `PRE`, `DOPO`, `VIC` da `cammino.js` e restituisce passi, mancanze, proposte. Si prova anche con Node, senza browser.
- **Regola sul punto di partenza:** chi parte da un argomento è considerato in possesso dei suoi prerequisiti; lo stesso vale per ciò che dichiara «lo so già» (`conosciuti`).
- **Ordine:** `ordina()` rispetta i prerequisiti e, dove è libera, mantiene l'ordine scelto dalla persona. Dopo uno spostamento a mano l'ordine non viene corretto da solo: la pagina avvisa.
- **Strada per collegamenti:** cammino di costo minimo dai passi già scelti alla meta; in avanti 2, tra vicini 3, all'indietro 6.
- **Dati:** `localStorage`, chiave `mappe-itinerari`; un solo passo di annullamento; i codici ritirati passano al successore quando si importa un file.
- **Controllo:** `python3 valida-mappa.py --itinerario file.json`.
- **Prove fatte:** 400 itinerari casuali (ordine, completezza, esportazione e reimportazione identiche, indirizzo); nel browser costruzione, spostamento, note, file, testo incollato, file rotto, telefono, tema scuro.

## 7. Storia del progetto (sintesi)

| Versione | Data | Cosa |
|---|---|---|
| 0.1–0.2 | 27/09/2026 | Prima alberatura, poi estesa a 21 aree. |
| 0.3 | 27/09/2026 | Verifica di copertura con 5 tassonomie; aggiunta l'area V (sistemi informativi) e circa 60 nodi (EDA, SAT, teoria dell'apprendimento, ingegneria del software secondo SWEBOK, scienze cognitive, informatica giuridica…). |
| 0.4 | 27/09/2026 | Dettaglio di tutte le aree A–W con prerequisiti diretti; validatore; esportazione del grafo; correzione di 136 inversioni di livello. |
| 0.5 | 27/09/2026 | Aggiunti 99 nodi di approfondimento, nati per il videogioco didattico "I 5 duchi" ma validi come parte della mappa; correzione di `S14.4`. |
| 0.6 | 17/12/2026 | Primo aggiornamento periodico: 68 nodi nuovi (IA generativa e agenti, sicurezza degli agenti, crittografia post-quantistica, norme 2025–2026, DigComp 3.0, Indicazioni nazionali e riforma dei tecnici, approfondimento di M, V, W); correzioni di documentazione; pubblicazione su GitHub. |
| 0.6.1 | 18/12/2026 | Licenze (CC BY-SA 4.0 per i contenuti, MIT per il codice); visualizzatore interattivo `sito/index.html` pubblicato su GitHub Pages da una GitHub Action; il validatore esce con codice 1 se trova problemi. Contenuto della mappa invariato. |
| 0.6.2 | 18/12/2026 | Visualizzatore riprogettato: viste Strati e Matrice tra aree; codifica con posizione, tinta (6 gruppi di aree, palette validata per daltonismo), tono (livello) e grandezza (argomenti sbloccati); pannello con le cifre del nodo e grafici a barre. Contenuto della mappa invariato. |
| 0.7.0 | 22/12/2026 | Atlante 3D (`sito/atlante/`), affiancato alla mappa 2D: Galassia, Torre, Città, Clessidra; gerarchia a quattro gradini; il JSON contiene ora `gruppi` e `rami`. Contenuto della mappa invariato. |
| 0.7.1 | 22/12/2026 | Il repository diventa a più mappe: nasce la mappa della logica; pagine e validatore validi per ogni mappa; ponti tra discipline. Per l'informatica: 4 nodi nuovi e 3 titoli aggiornati (post-quantistica, decreti sull'IA, Indicazioni per i licei, dimostrazioni con l'IA). |
| 0.7.2 | 22/12/2026 | Nasce la mappa degli studi contemplativi (1333 nodi, con i temi non legati a una tradizione); mappa complessiva a ruota e in 3D, che disegna solo il pezzo che si guarda; nuovo segno `⇄` (tema vicino) e tipo di contenuto `▸`; agganci dell'informatica verso linguistica, psicologia, filosofia. |
| 0.7.3 | 22/12/2026 | Nasce la mappa della psicologia (1047 nodi) con lo stato delle prove `⚖`; 724 collegamenti nuovi, 549 dei 583 agganci in attesa risolti; colori fissi per disciplina nell'Atlante. |
| 0.7.3 | 23/12/2026 | Psicologia v0.2.0: confronto con le categorie APA (28 nodi nuovi, 1075 in tutto), una fonte con DOI per ognuno dei 131 giudizi `⚖`, 14 giudizi corretti; il validatore controlla le fonti e il sito le mostra. Informatica invariata. |
| 0.7.4 | 23/12/2026 | Nasce la mappa della linguistica (923 nodi, 64 giudizi sulle prove con fonte); 590 collegamenti nuovi, 388 dei 394 agganci in attesa risolti; nuovo tipo di contenuto `descrizione`. Per l'informatica: tolti i 66 agganci `◇ lin`. |
| 0.7.5 | 24/12/2026 | Nasce la mappa della filosofia (712 nodi), ultima disciplina prevista; 823 collegamenti nuovi, 788 dei 797 agganci in attesa risolti; nuovo segno `⚖ sondaggio` (opinioni dei filosofi, non prove) |
| 0.7.5 | 24/12/2026 | Nascono due mappe di lingue e culture: Greco e latino (586 nodi) e Sanscrito e pali (328 nodi), con 485 collegamenti nuovi e 25 giudizi sulle prove con fonte. Informatica invariata. |
| 0.7.5 | 24/12/2026 | Nasce la mappa delle lingue sinotibetane: cinese antico e classico, caratteri tradizionali e semplificati, mandarino, tibetano (330 nodi, 5 giudizi sulle prove con fonte). Informatica invariata. |
| 0.7.5 | 24/12/2026 | Nascono i saperi di supporto (297 nodi di 18 discipline, 936 legami di sostegno, nuovo segno `⟶ codice:ID`); il validatore controlla cicli e livelli anche tra mappe; vista "Temi comuni", anelli per disciplina nella mappa 2D e colore "Discipline collegate" nell'Atlante. Le altre mappe sono invariate. |
| 0.7.6 | 24/12/2026 | Controllo dei contenuti di tutte le mappe: 172 collegamenti passati da `≈` a `⇄`, 9 aggiunti o corretti, 54 prerequisiti aggiunti, titoli e riferimenti di legge corretti, 303 fonti riviste (302 confermate da Crossref, nessuna ritirata; `10.1609/aimag.v6i1.466` non controllabile lì). Atlante 3D: nuova forma Orbita, legami riconoscibili e cliccabili, striscia dei pari grado, tastiera; corretta la Torre con tutte le discipline, che non si disegnava. Nessun nodo aggiunto, tolto o rinumerato. |
| 0.7.7 | 24/12/2026 | Uniti sei quasi doppioni dell'informatica (2441 nodi); la mappa unica dei saperi di supporto (297 nodi) diventa 17 piccole mappe con le loro propedeuticità (839 nodi, di cui 542 nuovi); integrato il branch `cantiere/kit-medie` con la prima lezione pronta; codici ritirati e vecchi link gestiti da `id-ritirati.json`; il validatore controlla livelli, utilità, kit e codici ritirati tra tutte le mappe. |
| 0.8.0 | 24/12/2026 | Solo conoscenza: tolti il kit di lezioni e 237 argomenti su come insegnare (96 con un erede nella pedagogia). **Pedagogia** mappa principale (532 nodi, 17 giudizi sulle prove con fonte). Saperi di supporto da 801 a 1550 nodi (medicina 220, diritto 161), con norme controllate sul web. 327 collegamenti tra mappe principali ora hanno un verso. Livelli intesi come difficoltà. Pagina principale nuova, "prima e dopo", al posto delle molte viste (§6-quater). In tutto 10610 nodi, 4978 collegamenti. |
| 0.9.0 | 24/12/2026 | **Itinerari** nella pagina principale, esportabili in JSON (formato, schema, controllo). **Musica** diventa mappa principale (378 nodi) e nasce **Teatro e danza** (257 nodi). Contenuti ampliati in due giri: prima il confronto con le voci fondamentali di Wikipedia, poi i rami con meno di sei argomenti; da 10610 a 12619 nodi, collegamenti tra mappe da 4978 a 5314. Saperi di supporto: 2735 nodi in 15 mappe. Mappe principali: 12. |
| 0.9.1 | 24/12/2026 | Due mappe principali nuove, su richiesta dell'autore: **Archivi e biblioteche** (`abi`, 250 nodi) e **Fonti e spirito critico** (`cri`, 307 nodi, 16 affermazioni con lo stato delle prove). Da 12619 a 13176 nodi; collegamenti tra mappe da 5314 a 5554. Mappe principali: 14. Teatro e danza passa a sei gruppi. Il controllo degli itinerari salta lo schema invece di fermarsi. |
| 0.9.2 | 24/12/2026 | Riletti tutti i 5554 legami tra discipline: 128 coppie cambiate, ora 5520 (`controlli/`); tolti 84 prerequisiti già compresi in un altro. Pagina principale: frecce a colori con meno incroci, passi numerati, quanti ne servono e quanti ne apre. Tutte le pagine adattate al telefono. |
| 0.10.0 | 25/12/2026 | Nasce la mappa **Etica** (`eti`, 320 nodi, 63 dalla filosofia). **Spiegazioni**: una per argomento, con fonti in `fonti.json`, per etica e logica (1367 argomenti); le pagine le mostrano nel pannello, sul telefono in cima. Totale 13433 nodi, 5796 collegamenti. Mappe principali: 15. |
| 0.11.0 | 25/12/2026 | **Spiegazioni della filosofia**: una per ciascuno dei 621 argomenti. Spiegati 1988 argomenti su 13433. |
| 0.12.0 | 25/12/2026 | **Spiegazioni della psicologia**: una per ciascuno dei 1067 argomenti; per le basi rimandano a un manuale universitario libero (OpenStax). Spiegati 3055 argomenti su 13433. |
| 0.13.0 | 26/12/2026 | **Spiegazioni dell'informatica, prima parte**: aree A–D (matematica e logica, rappresentazione, elettronica, architettura), 583 argomenti, con manuali liberi e standard tecnici come fonti. Spiegati 3638 argomenti su 13433. |
| 0.14.0 | 26/12/2026 | **Spiegazioni dell'informatica, seconda parte**: aree E–G (algoritmi e strutture dati, informatica teorica, linguaggi), 454 argomenti; fonti: manuali liberi e documentazione ufficiale. Spiegati 4092 argomenti su 13433. |
| 0.15.0 | 26/12/2026 | **Spiegazioni dell'informatica, terza parte**: aree H–K (ingegneria del software, sistemi operativi, reti, web), 386 argomenti; fonti: manuali liberi, documentazione ufficiale, un comunicato della Commissione europea. Spiegati 4478 argomenti su 13433. |
| 0.16.0 | 26/12/2026 | **Spiegazioni dell'informatica, quarta parte**: aree L–N (dati, calcolo parallelo e distribuito, sicurezza), 300 argomenti; fonti: manuali liberi, OWASP, TOP500; i fatti legati a leggi e notizie recenti sono stati controllati alla data. Spiegati 4778 argomenti su 13433. |
| 0.17.0 | 26/12/2026 | **Spiegazioni di informatica (O–V), linguistica, pedagogia, archivi e biblioteche, teatro e danza**: 2697 argomenti, scritti da un'altra sessione sul ramo `cantiere/spiegazioni` e uniti qui; per informatica H–N tenuti i testi già pubblicati, con 89 fonti in più. Nel repository anche gli strumenti di lavoro (`strumenti/`), la guida per continuare (`CONTRIBUIRE.md`) e il registro dei lavori (`LAVORI.md`). Spiegati 7475 argomenti su 13433. |
| 0.18.0 | 26/12/2026 | **Spiegazioni di musica (378) e di fonti e spirito critico (307)**, con manuali liberi, documenti ufficiali e gli studi già indicati per le affermazioni `⚖`. Norme recenti su greenwashing, querele temerarie e disinformazione controllate sul web. Stima del lavoro che resta in `LAVORI.md`. |
| 0.19.0 | 26/12/2026 | **Spiegazioni di greco e latino** (583), con i testi originali di Perseus, due grammatiche libere e gli studi già indicati per i giudizi sulle prove. `CITATION.cff` per citare il progetto; istruzioni per riprendere da un altro account e per il DOI in `CONTRIBUIRE.md`. |
| 0.20.0 | 26/12/2026 | **Spiegazioni di sanscrito e pali** (330), con dizionari e grammatiche liberi, testi del canone pali e gli studi già indicati per i giudizi sulle prove. |
| 0.21.0 | 26/12/2026 | **Spiegazioni delle lingue sinotibetane** (322): cinese moderno e classico, tibetano, le altre lingue della famiglia, con manuali e raccolte di testi liberi. |
| 0.22.0 | 26/12/2026 | **Spiegazioni degli studi contemplativi** (1.303): tradizioni, pratiche, arti del corpo, ricerca scientifica, sicurezza ed etica. Per gli effetti sulla salute le fonti sono schede di enti pubblici e studi di cui si è letto il riassunto. |
| 0.23.0 | 26/12/2026 | **Spiegazioni di matematica** (177) **e fisica** (211), con manuali universitari liberi e l'archivio di storia della matematica di St Andrews. |
| 0.24.0 | 26/12/2026 | **Spiegazioni di chimica** (121) **e biologia** (217), con manuali universitari liberi. |
| 0.25.0 | 26/12/2026 | **Spiegazioni di medicina** (311), con fonti dell'Istituto superiore di sanità, dell'OMS e delle linee guida ERC 2025; le pagine sono state controllate per esistenza e tema, non rilette tutte |
| 0.26.0 | 27/12/2026 | **Spiegazioni di geografia** (167); tre voci di primo soccorso confrontate con linee guida ERC 2025 e Manuale MSD |
| 0.27.0 | 27/12/2026 | **Spiegazioni di tecnica** (199) |
| 0.28.0 | 27/12/2026 | **Spiegazioni di antropologia** (121) **e sociologia** (141) |
| 0.29.0 | 27/12/2026 | **Spiegazioni di economia** (103) **e diritto** (199), con le norme verificate al 27 dicembre 2026 dove cambiano in fretta |
| 0.30.0 | 27/12/2026 | **Spiegazioni di storia** (290), con i fatti ancora aperti verificati al 27 dicembre 2026 |
| 0.31.0 | 27/12/2026 | **Spiegazioni di religioni** (148) |
| 0.32.0 | 27/12/2026 | **Spiegazioni di letteratura** (155) |
| 0.32.1 | 28/12/2026 | Coda completa su GitHub (issue #1–#9) e in `LAVORI.md`; nuovo strumento `fonti_extra.py`; prenotazione di arte liberata |
| 0.33.0 | 28/12/2026 | spiegazioni di arte, area A (53) |
| 0.34.0 | 02/01/2027 | spiegazioni di arte complete (175): area B e fonti per l'area A; tutti gli argomenti del progetto hanno una spiegazione |
| 0.35.0 | 02/01/2027 | **Ricerca dentro le spiegazioni**: sotto i titoli compaiono gli argomenti che usano quelle parole nel testo, con la frase trovata. L'indice si scarica solo quando si cerca. |
| 0.36.0 | 02/01/2027 | Fonti nuove per 581 spiegazioni in 24 mappe: critica, filosofia, logica, lettere classiche, musica, letteratura, storia, teatro, sanscrito, cinese e tibetano, matematica, chimica, medicina, biologia, tecnica e altre |
| 0.37.0 | 02/01/2027 | Fonti che mancavano: 155 spiegazioni di psicologia hanno ora una fonte letta e pertinente. Ne restano 1492 senza. |
| 0.38.0 | 02/01/2027 | Fonti che mancavano: altre 142 spiegazioni di psicologia. Ne restano 1350 senza. |
| 0.39.0 | 02/01/2027 | Fonti che mancavano: 138 spiegazioni di pedagogia. Ne restano 1212 senza. |
| 0.40.0 | 02/01/2027 | Fonti che mancavano: 168 spiegazioni di contemplazione. Ne restano 1044 senza. |
| 0.41.0 | 02/01/2027 | Fonti che mancavano: 58 spiegazioni di contemplazione. Ne restano 986 senza. |
| 0.42.0 | 02/01/2027 | Fonti che mancavano: 461 spiegazioni di informatica. Ne restano 525 senza. |
| 0.43.0 | 02/01/2027 | Fonti che mancavano: 159 spiegazioni in sedici mappe. Ne restano 366 senza. |
| 0.44.0 | 02/01/2027 | Ultimo giro di fonti per 53 argomenti ed elenco di quelli rimasti senza. Ne restano 313 senza. |
| 0.45.0 | 02/01/2027 | Verso dei collegamenti: lette 2638 coppie di temi vicini, 909 dicono ora quale aiuta a capire l'altro. |
| 0.46.0 | 02/01/2027 | **Profondità di calcolo distribuito, quantistica e sistemi informativi**: 41 argomenti nuovi in fondo ai rami di M, T e V, ognuno con spiegazione e 37 con una fonte; il confronto è in `controlli/profondita-2027-01-02.md`. |
| 0.47.0 | 02/01/2027 | **Rami con pochi argomenti**: 7 argomenti nuovi in etica, diritto e geografia, tutti con una fonte; gli altri rami corti restano così, con il motivo in `controlli/profondita-2027-01-02.md`. Finito il lavoro sulla profondità. |

Il videogioco "I 5 duchi" è un progetto separato che usa questa mappa. **Non fa parte di questo pacchetto.**

## 8. Prossimi passi

La coda, con le condizioni per dire finito ogni lavoro, è in `LAVORI.md` e nelle [issue](https://github.com/pietrofabbri/informatica-knowledge/issues) di GitHub. Due lavori non finiscono mai o chiedono persone:

1. **Revisione umana per area**: formulazioni, livelli, prerequisiti, spiegazioni. L'ordine proposto è in `PROGETTO.md`; nell'informatica si può partire da B, D, E, G, I, J, K, L (issue #8).
2. **Verifica periodica**: aree O, P, N, T, U ogni 3–4 mesi; medicina e diritto ogni anno; copertura con le tassonomie ogni estate (issue #7).

## 9. Istruzioni per l'AI che riprende il lavoro

- Leggi `CONTRIBUIRE.md` e prenotati in `LAVORI.md` prima di cominciare.
- Lavora sui file `.md`, che sono la fonte di verità, e convalida sempre con lo script prima di consegnare.
- Il progetto raccoglie solo conoscenza: non aggiungere lezioni o attività (PROGETTO.md, regola 0).
- Non rinumerare gli ID esistenti e non cancellare nodi senza una richiesta esplicita.
- La documentazione deve restare rigorosa, completa e portabile, cioè leggibile da un'altra AI senza contesto. Ogni modifica va registrata nel registro modifiche del documento madre.
