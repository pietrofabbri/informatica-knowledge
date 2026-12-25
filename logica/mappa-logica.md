# Mappa della logica: documento madre

**Versione:** 0.4.0 (solo conoscenza) · **Data:** 25/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `logica/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Una mappa della logica come **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello". Comprende la logica formale, l'argomentazione, la filosofia della logica, lo studio psicologico del ragionamento e le tradizioni non occidentali.

È la seconda mappa di un progetto che vuole collegare logica, informatica, linguistica, psicologia, studi contemplativi e alcuni temi di filosofia. La logica fa da cerniera: per questo ogni nodo può indicare con quali altre discipline va collegato.

**Stato:** 1047 nodi, 1457 archi di prerequisito, 132 rami, 23 aree in 6 gruppi; 1042 collegamenti con le altre mappe. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**: livelli e prerequisiti vanno controllati area per area.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ≈ nodi corrispondenti · ◇ discipline da collegare
```

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica. Un intervallo indica un nodo trattabile a due profondità.
- **⟵** solo i prerequisiti diretti; `⟵ —` è un punto di partenza. Un prerequisito in un'altra mappa si scrive con il codice: `inf:F4.2`.
- **≈** lo stesso argomento, o uno molto vicino, in un'altra mappa. Non è un prerequisito.
- **◇** la disciplina con cui il nodo va collegato quando la sua mappa esisterà: `lin` linguistica, `psi` psicologia, `con` studi contemplativi, `fil` filosofia.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo. Gli ID valgono dentro la mappa: `A2.1` della logica non è `A2.1` dell'informatica. Fuori dalla mappa si scrive `log:A2.1`.

## Aree

| Gruppo | Aree (numero di nodi) |
|---|---|
| **Argomentare** | [A](mappa-logica-A.md) Concetti di base (51)<br>[B](mappa-logica-B.md) Logica informale e argomentazione (70)<br>[E](mappa-logica-E.md) Sillogistica e logica dei termini (28) |
| **Logica classica** | [C](mappa-logica-C.md) Logica proposizionale (72)<br>[D](mappa-logica-D.md) Logica dei predicati (69)<br>[F](mappa-logica-F.md) Dimostrazioni e metodo matematico (48) |
| **Metalogica e fondamenti** | [G](mappa-logica-G.md) Teoria della dimostrazione (44)<br>[H](mappa-logica-H.md) Teoria dei modelli (55)<br>[I](mappa-logica-I.md) Calcolabilità e incompletezza (50)<br>[J](mappa-logica-J.md) Teoria degli insiemi (62)<br>[K](mappa-logica-K.md) Algebra e categorie della logica (30) |
| **Logiche non classiche** | [L](mappa-logica-L.md) Logica modale (39)<br>[M](mappa-logica-M.md) Tempo, conoscenza, norme, azione (49)<br>[N](mappa-logica-N.md) Logiche costruttive e sottostrutturali (34)<br>[O](mappa-logica-O.md) Logiche a più valori e della contraddizione (35)<br>[P](mappa-logica-P.md) Condizionali, incertezza, ragionamento rivedibile (42) |
| **Logica e calcolo** | [Q](mappa-logica-Q.md) Logica computazionale (50)<br>[R](mappa-logica-R.md) Lambda calcolo e tipi (26) |
| **Mente, lingua, culture** | [S](mappa-logica-S.md) Filosofia della logica (50)<br>[T](mappa-logica-T.md) Logica e linguaggio naturale (31)<br>[U](mappa-logica-U.md) Psicologia del ragionamento (40)<br>[V](mappa-logica-V.md) Tradizioni logiche nel mondo (43)<br>[W](mappa-logica-W.md) Storia (29) |

## Alberatura

**A Concetti di base** (51 nodi): A1 Ragionamenti e argomenti; A2 Validità e verità; A3 Tipi di inferenza; A4 Linguaggio e metalinguaggio; A5 Concetti e definizioni; A6 Principi logici generali.

**B Logica informale e argomentazione** (70 nodi): B1 Analizzare un argomento; B2 Schemi argomentativi; B3 Fallacie formali; B4 Fallacie informali; B5 Dialogo e discussione critica; B6 Retorica e persuasione; B7 Pensiero critico; B8 Argomentazione formale e computazionale.

**C Logica proposizionale** (72 nodi): C1 Linguaggio proposizionale; C2 Tradurre dal linguaggio naturale; C3 Semantica; C4 Equivalenze e forme normali; C5 Deduzione naturale; C6 Altri sistemi di prova; C7 Metateoria proposizionale; C8 Applicazioni e giochi.

**D Logica dei predicati** (69 nodi): D1 Linguaggio del primo ordine; D2 Tradurre con i quantificatori; D3 Semantica; D4 Sistemi di prova; D5 Metateoria; D6 Teorie del primo ordine; D7 Ordini superiori e quantificatori generalizzati.

**E Sillogistica e logica dei termini** (28 nodi): E1 Enunciati categorici; E2 Inferenze immediate; E3 Il sillogismo; E4 Oltre la sillogistica classica.

**F Dimostrazioni e metodo matematico** (48 nodi): F1 Che cosa è una dimostrazione; F2 Tecniche di base; F3 Induzione; F4 Strumenti del dimostrare; F5 Trovare dimostrazioni; F6 Dimostrazioni e calcolatore.

**G Teoria della dimostrazione** (44 nodi): G1 Le prove come oggetti; G2 Eliminazione del taglio e normalizzazione; G3 Analisi ordinale; G4 Interpretazioni e contenuto computazionale; G5 Complessità delle prove; G6 Matematica inversa e predicatività; G7 Semantica basata sulle prove.

**H Teoria dei modelli** (55 nodi): H1 Strutture e mappe; H2 Usare la compattezza; H3 Teorie complete ed eliminazione dei quantificatori; H4 Tipi e modelli speciali; H5 Stabilità e classificazione; H6 Strutture ordinate e applicazioni; H7 Semantica dei giochi; H8 Modelli finiti e logiche astratte.

**I Calcolabilità e incompletezza** (50 nodi): I1 L'idea di algoritmo; I2 Insiemi decidibili e semidecidibili; I3 Indecidibilità; I4 Gradi e gerarchie; I5 I teoremi di incompletezza; I6 Logica e complessità.

**J Teoria degli insiemi** (62 nodi): J1 Insiemi intuitivi; J2 Relazioni e funzioni; J3 Infinito e cardinalità; J4 Ordinali e cardinali; J5 Assiomi; J6 Indipendenza; J7 Grandi cardinali e determinatezza; J8 Teoria descrittiva e combinatoria.

**K Algebra e categorie della logica** (30 nodi): K1 Algebre di Boole; K2 Algebre per altre logiche; K3 Logica categoriale; K4 Logica universale.

**L Logica modale** (39 nodi): L1 Necessità e possibilità; L2 Semantica dei mondi possibili; L3 Sistemi modali; L4 Logica modale quantificata; L5 Logica della dimostrabilità; L6 Logiche modali in informatica.

**M Tempo, conoscenza, norme, azione** (49 nodi): M1 Logica epistemica e doxastica; M2 Revisione delle credenze; M3 Logica temporale; M4 Logica deontica; M5 Azione, scelta, interazione; M6 Domande e interazione linguistica.

**N Logiche costruttive e sottostrutturali** (34 nodi): N1 Logica intuizionista; N2 Matematica costruttiva; N3 Logica della rilevanza; N4 Logiche sottostrutturali; N5 Logica dualista e costruttività forte.

**O Logiche a più valori e della contraddizione** (35 nodi): O1 Logiche polivalenti; O2 Logica fuzzy; O3 Logiche paraconsistenti; O4 Vaghezza; O5 Altre logiche devianti.

**P Condizionali, incertezza, ragionamento rivedibile** (42 nodi): P1 Condizionali; P2 Logica non monotona; P3 Induzione e conferma; P4 Probabilità come logica; P5 Causalità e spiegazione.

**Q Logica computazionale** (50 nodi): Q1 Soddisfacibilità; Q2 Dimostrazione automatica; Q3 Programmazione logica; Q4 Verifica di sistemi; Q5 Assistenti alla dimostrazione; Q6 Logica e intelligenza artificiale.

**R Lambda calcolo e tipi** (26 nodi): R1 Lambda calcolo; R2 Tipi semplici; R3 Proposizioni come tipi; R4 Teoria dei tipi dipendenti.

**S Filosofia della logica** (50 nodi): S1 Che cosa è la logica; S2 Verità e paradossi; S3 Pluralismo e rivalità; S4 Significato e riferimento; S5 Filosofia della matematica; S6 Logica e metafisica.

**T Logica e linguaggio naturale** (31 nodi): T1 Semantica formale; T2 Fenomeni; T3 Dinamica e inferenza; T4 Lingue, segni, notazioni.

**U Psicologia del ragionamento** (40 nodi): U1 Compiti e fenomeni; U2 Teorie; U3 Sviluppo e cervello; U4 Emozioni, metacognizione, pratiche.

**V Tradizioni logiche nel mondo** (43 nodi): V1 India classica; V2 Logica buddhista; V3 Logica jainista; V4 Cina e Asia orientale; V5 Mondo islamico; V6 Altre prospettive.

**W Storia** (29 nodi): W1 Dall'antichità al Medioevo; W2 Dall'età moderna a Frege; W3 Il Novecento.

## Agganci alle altre discipline

1042 collegamenti, contati il 25/12/2026. Il verso conta: la prima colonna dice da quali mappe arriva ciò che serve o aiuta a capire, la seconda verso quali mappe si va.

| Mappa | Serve o aiuta prima (⟵) | Si apre dopo (⟶) | Stesso tema (≈) | Tema vicino (⇄) |
|---|---|---|---|---|
| Filosofia |  | 4 | 118 | 145 |
| Informatica | 7 |  | 160 | 56 |
| Linguistica |  | 8 | 62 | 108 |
| Psicologia | 16 | 11 | 44 | 93 |
| Studi contemplativi |  |  | 30 | 95 |
| Matematica | 26 |  |  | 6 |
| Fonti e spirito critico |  |  | 11 | 2 |
| Etica |  |  | 4 | 7 |
| Greco e latino |  |  |  | 9 |
| Lingue sinotibetane |  |  | 1 | 5 |
| Sanscrito e pali |  |  | 1 | 5 |
| Pedagogia |  |  |  | 3 |
| Religioni | 1 |  |  |  |
| Storia | 1 |  |  |  |
| Fisica e astronomia | 1 |  |  |  |
| Diritto e politica | 1 |  |  |  |
| Archivi e biblioteche |  |  |  | 1 |

### Nodi agganciati agli studi contemplativi

Erano la base di partenza della mappa `../contemplativi/`, nata il 22/12/2026. Elenco storico (v0.1.0):

- **A5.9** Concetto e designazione: come le etichette ritagliano l'esperienza
- **A6.2** Principio di non contraddizione
- **A6.3** Principio del terzo escluso
- **B1.4** Principio di carità interpretativa
- **B2.9** Regresso all'infinito come strumento argomentativo
- **B5.6** Costruire la versione più forte della tesi avversa
- **B5.7** Ascolto e discussione non violenta: criticare la tesi, non la persona
- **B7.4** Disposizioni del pensiero critico: curiosità, umiltà, apertura attiva
- **E2.5** Esagono delle opposizioni ed estensioni
- **F5.5** Intuizione e scoperta: il momento dell'insight
- **I5.13** Fraintendimenti di Gödel: che cosa i teoremi non dicono
- **J3.3** Infinito potenziale e infinito attuale
- **J5.12** Mereologia: parti e tutto senza insiemi
- **M1.3** Introspezione positiva e negativa
- **M1.9** Logiche della consapevolezza e razionalità limitata
- **M2.4** Revisione, dissonanza e resistenza al cambiamento
- **M3.9** Impermanenza e istante: il tempo nelle analisi buddhiste
- **M6.3** Fare buone domande: presupposti e tipi di risposta
- **M6.4** Il koan e la domanda senza risposta: usi non inferenziali del linguaggio
- **N1.2** L'intuizionismo di Brouwer
- **N5.3** Bilateralismo: accettare e rifiutare
- **O3.1** Convivere con le contraddizioni senza che tutto segua
- **O3.3** Logica a quattro valori di Belnap e Dunn: vero, falso, entrambi, nessuno
- **O3.6** Dialeteismo: esistono contraddizioni vere?
- **O4.7** Confini del sé e delle cose: il sorite nelle scuole buddhiste
- **P5.5** Originazione dipendente: un'analisi non lineare delle cause
- **S2.2** Paradosso del mentitore
- **S2.11** Paradossi di Zenone e infinito
- **S2.12** Che fare con un paradosso: rifiutare una premessa, una regola o il linguaggio
- **S2.13** Verità convenzionale e verità ultima: un confronto
- **S3.6** Principi logici in culture diverse: universali o locali?
- **S4.5** Significato come uso; giochi linguistici
- **S4.6** Dire e mostrare: i limiti del linguaggio (Wittgenstein)
- **S6.2** Identità, mutamento, persistenza
- **S6.3** Determinismo e argomenti fatalisti
- **S6.4** Vuoto, nulla, negazione
- **S6.6** Relazioni e interdipendenza: esistono termini senza relazioni?
- **S6.7** Non dualità: uso e limiti di un concetto dal punto di vista logico
- **T2.6** Indicali: io, qui, ora (Kaplan)
- **T2.10** Metafora e significato non letterale
- **T4.6** La grammatica di Pāṇini come sistema di regole
- **U1.4** Effetto della credenza: accettare una conclusione perché credibile
- **U1.11** Ragionamento controfattuale e rimpianto
- **U2.3** Processi doppi: intuitivo e deliberato
- **U3.8** Differenze culturali nel ragionamento: evidenze e critiche
- **U4.1** Emozioni e ragionamento
- **U4.3** Metacognizione: sapere di non sapere
- **U4.4** Pensieri come eventi mentali: distanziarsi da una credenza
- **U4.6** Meditazione e pensiero critico: che cosa mostrano gli studi controllati
- **U4.7** Osservazione e interpretazione: separare il dato dal giudizio
- **U4.8** Ruminazione e ragionamento produttivo
- **V1.1** Dibattito pubblico e regole della discussione nell'India antica
- **V1.2** I mezzi di conoscenza (pramāṇa)
- **V1.3** L'inferenza a cinque membri del Nyāya
- **V2.1** Kathāvatthu e i primi dibattiti
- **V2.2** Le tre caratteristiche della ragione (Dignāga)
- **V2.3** La ruota delle ragioni
- **V2.4** Dharmakīrti: inferenza e connessione necessaria
- **V2.5** Percezione e concettualizzazione
- **V2.6** Apoha: il significato come esclusione
- **V2.7** Tetralemma (catuṣkoṭi): è, non è, entrambi, nessuno
- **V2.8** Nāgārjuna: negazione implicativa e non implicativa
- **V2.9** Prasaṅga: confutare senza sostenere una tesi
- **V2.10** Letture formali del tetralemma: FDE, quinto valore, critiche
- **V2.11** Il dibattito monastico tibetano come pratica
- **V2.12** Logica e meditazione analitica
- **V2.13** Vacuità e autoconfutazione: "non ho nessuna tesi"
- **V3.1** Anekāntavāda: molteplicità dei punti di vista
- **V3.2** Syādvāda e predicazione settuplice
- **V4.3** Zhuangzi: dispute e punti di vista
- **V4.4** Logica buddhista in Cina e Giappone (yinming)
- **V4.5** Paradosso e linguaggio nel Chan e nello Zen
- **V4.6** Scuola di Kyoto: luogo e contraddizione (Nishida)
- **V5.6** Al-Ghazālī e lo statuto della logica
- **V6.3** Fare storia comparata senza forzature: anacronismo e carità
- **V6.4** Contemplazione e ragione nella tradizione cristiana
- **V6.5** Teologia negativa: parlare per negazioni

## Punti su cui essere cauti

- **Letture formali del tetralemma e della logica jainista (V2.10, V3.3).** Leggere il catuṣkoṭi con logiche paraconsistenti (Garfield e Priest) è una proposta discussa, non un dato acquisito: Kreutz ne critica l'adeguatezza formale, Rahlwes sostiene che per l'India serva un altro quadro logico. I nodi vanno insegnati come dibattito.
- **Non dualità e terzo escluso (S6.7).** Collegare un'esperienza contemplativa a una legge logica richiede di distinguere ciò che si dice dell'esperienza dall'esperienza stessa. Il nodo parla dell'uso del concetto, non ne afferma la verità.
- **Meditazione e pensiero critico (U4.6).** Le prove sono deboli: uno studio randomizzato con controllo attivo, sei settimane di pratica guidata online, non ha trovato un vantaggio rispetto a una meditazione fittizia. Altri lavori riportano effetti sulle disposizioni, con disegni meno forti.
- **Processi doppi (U2.3, U2.4).** La versione "intuizione illogica contro riflessione logica" è stata rivista: si possono cogliere principi logici anche in modo intuitivo.
- **Confronti tra tradizioni (V1.7, V6.3).** L'inferenza del Nyāya non è un sillogismo con due passaggi in più: ha scopi epistemici e dialettici.
- **IA e dimostrazioni (Q6.7–Q6.9).** Un assistente alla dimostrazione garantisce che la prova dimostra l'enunciato formale, non che l'enunciato formale dica ciò che si voleva.

## Verifica di copertura

Copertura significa che ogni voce ha almeno un nodo o un ramo corrispondente, non che sia trattata per intero.

### MSC 2020, sezione 03 (Logica matematica e fondamenti): 119 voci

Escluse le voci generiche ("altro", "atti", "bibliografie"). L'elenco è stato ricostruito da copie pubbliche della classificazione, in parte precedenti al 2020, e completato a memoria: prima di citarlo va ricontrollato su <https://msc2020.org>.

| Voce MSC | Nodi |
|---|---|
| 03A05 Aspetti filosofici | S1, S3, S5 |
| 03B05 Logica proposizionale classica | C1, C7 |
| 03B10 Logica classica del primo ordine | D1, D5 |
| 03B16 Logica di ordine superiore | D7 |
| 03B20 Sottosistemi della logica classica | N1.10, C6 |
| 03B22 Sistemi deduttivi astratti | K4.1, H8.1 |
| 03B25 Decidibilità di teorie | H3.8, D5.10 |
| 03B30 Fondamenti delle teorie classiche; matematica inversa | G6.2, F1.8 |
| 03B35 Meccanizzazione delle prove | Q2, Q5 |
| 03B38 Teoria dei tipi | R2, R4 |
| 03B40 Logica combinatoria e lambda calcolo | R1 |
| 03B42 Logiche di conoscenza e credenza | M1, M2 |
| 03B44 Logica temporale | M3 |
| 03B45 Logica modale e delle norme | L1, L3, M4 |
| 03B47 Logiche sottostrutturali | N3, N4 |
| 03B48 Logica probabilistica e induttiva | P3, P4 |
| 03B50 Logiche polivalenti | O1 |
| 03B52 Logica fuzzy e della vaghezza | O2, O4 |
| 03B53 Logiche paraconsistenti | O3 |
| 03B55 Logiche intermedie | N1.9 |
| 03B60 Altre logiche non classiche | O5, P2 |
| 03B62 Logiche combinate | K4.4, L3.6 |
| 03B65 Logica delle lingue naturali | T1, T2, T3 |
| 03B70 Logica in informatica | Q1, Q3, Q4 |
| 03B80 Altre applicazioni | C8, B8 |
| 03C05 Classi equazionali, algebra universale | K2.9 |
| 03C07 Proprietà di base di linguaggi e strutture | H1 |
| 03C10 Eliminazione dei quantificatori | H3.3, H3.7 |
| 03C13 Strutture finite | H8.2 |
| 03C15 Strutture numerabili | H4.4, H4.5 |
| 03C20 Ultraprodotti | H2.4 |
| 03C25 Forcing in teoria dei modelli | J6.4, H2.3 |
| 03C30 Altre costruzioni di modelli | H4.6 |
| 03C35 Categoricità e completezza | H3.1, H5.1 |
| 03C40 Interpolazione, preservazione, definibilità | C7.7, H2.3, H1.6 |
| 03C45 Stabilità e classificazione | H5 |
| 03C48 Classi elementari astratte | H5.7 |
| 03C50 Modelli con proprietà speciali | H4.3 |
| 03C52 Proprietà di classi di modelli | H2.2 |
| 03C55 Teoria dei modelli insiemistica | D5.6, H5.4 |
| 03C57 Teoria dei modelli effettiva | I4.8 |
| 03C60 Algebra modellistica | H3.4, H6.3 |
| 03C62 Modelli di aritmetica e insiemi | H2.1, J6.2 |
| 03C64 O-minimalità | H6.1 |
| 03C65 Modelli di altre teorie | D6.2 |
| 03C66 Teoria dei modelli continua | H6.4 |
| 03C68 Altra teoria dei modelli del primo ordine | H1.8 |
| 03C70 Logica su insiemi ammissibili | H8.7 |
| 03C75 Logiche infinitarie | H8.7 |
| 03C80 Quantificatori extra | D7.6 |
| 03C85 Secondo ordine | D7.1, D7.2 |
| 03C90 Modelli non classici | N1.6, K2.1 |
| 03C95 Teoria dei modelli astratta | H8.1, D5.11 |
| 03C98 Applicazioni della teoria dei modelli | H6.2 |
| 03D03 Tue e Post, riscrittura | I3.6, Q2.4 |
| 03D05 Automi e grammatiche | D7.4, T1.6 |
| 03D10 Macchine di Turing | I1.3 |
| 03D15 Complessità | I6 |
| 03D20 Funzioni ricorsive e gerarchie subricorsive | I1.4, I1.5 |
| 03D25 Insiemi semidecidibili e gradi | I2.6, I4.3 |
| 03D28 Altre strutture di gradi | I4.2 |
| 03D30 Altre riducibilità | I4.1 |
| 03D32 Casualità algoritmica | I4.6 |
| 03D35 Indecidibilità | I3, D5.8 |
| 03D40 Problemi della parola | I3.4 |
| 03D45 Strutture effettive | I4.8 |
| 03D55 Gerarchie | I4.4, I4.5 |
| 03D60 Calcolabilità su ordinali | I4.5 |
| 03D65 Tipi superiori | R2.3 |
| 03D78 Calcolo sui reali | I4.7 |
| 03D80 Applicazioni della calcolabilità | I3.5 |
| 03E02 Relazioni di partizione | J8.5 |
| 03E04 Insiemi ordinati e cofinalità | J4.6 |
| 03E05 Combinatoria infinita | J8.5, J8.6 |
| 03E10 Ordinali e cardinali | J4 |
| 03E15 Teoria descrittiva | J8.1, J8.2 |
| 03E17 Invarianti cardinali | J6.8 |
| 03E20 Teoria classica | J1, J2 |
| 03E25 Assioma di scelta | J5.5, J5.6 |
| 03E30 Assiomi | J5.2 |
| 03E35 Coerenza e indipendenza | J6 |
| 03E40 Forcing e modelli booleani | J6.4, J6.6 |
| 03E45 Modelli interni | J6.2, J7.6 |
| 03E47 Altre definibilità | J6.2 |
| 03E50 Continuo e assioma di Martin | J3.8, J6.7 |
| 03E55 Grandi cardinali | J7 |
| 03E57 Assiomi di forcing | J6.7 |
| 03E60 Determinatezza | J7.4, J7.5 |
| 03E65 Altre ipotesi | J7.3 |
| 03E70 Teorie non classiche e del secondo ordine | J5.9, J5.11, N2.5 |
| 03E72 Insiemi fuzzy | O2.2 |
| 03E75 Applicazioni | J5.7 |
| 03F03 Teoria della dimostrazione generale | G1, G7 |
| 03F05 Eliminazione del taglio | G2 |
| 03F07 Struttura delle prove | G7.3, G7.5 |
| 03F10 Funzionali | G4.3 |
| 03F15 Ordinali | G3 |
| 03F20 Complessità delle prove | G5 |
| 03F25 Coerenza relativa e interpretazioni | G1.3, D6.6 |
| 03F30 Aritmetica del primo ordine | D6.3, G5.5 |
| 03F35 Aritmetica del secondo ordine | G6 |
| 03F40 Numeri di Gödel e incompletezza | I5 |
| 03F45 Logiche della dimostrabilità | L5 |
| 03F50 Sistemi costruttivi | N2.1, G4.2 |
| 03F52 Logica lineare e aspetti di prova | N4.3, G7.4 |
| 03F55 Matematica intuizionista | N2.4 |
| 03F60 Analisi costruttiva | N2.2 |
| 03F65 Altra matematica costruttiva | N2.3 |
| 03G05 Algebre di Boole | K1 |
| 03G10 Reticoli | K1.3, J2.4 |
| 03G12 Logica quantistica | K2.5, O5.1 |
| 03G15 Algebre cilindriche e di relazioni | K2.6, K2.7 |
| 03G20 Algebre di Łukasiewicz e Post | K2.3 |
| 03G25 Altre algebre della logica | K2.1, K2.4 |
| 03G27 Logica algebrica astratta | K2.8 |
| 03G30 Logica categoriale, topos | K3 |
| 03H05 Modelli non standard in matematica | H2.5 |
| 03H10 Applicazioni dei modelli non standard | H2.5 |
| 03H15 Modelli non standard dell'aritmetica | H2.1 |

### PhilPapers, "Logic and Philosophy of Logic": 36 voci

Secondo lo schema pubblicato da Richard Zach nel 2008; la tassonomia attuale del sito può essere più ricca.

| Voce PhilPapers | Nodi |
|---|---|
| Aristotelian Logic | E |
| Propositional Logic | C |
| Predicate Logic | D |
| Deontic Logic | M4 |
| Doxastic and Epistemic Logic | M1, M2 |
| Inductive Logic | P3 |
| Nonmonotonic Logic | P2 |
| Second-Order Logic; Higher-Order Logics | D7 |
| Intensional Modal Logic; Modal Logic | L1, L3, T1.4 |
| Provability Logics | L5 |
| Quantified Modal Logic | L4 |
| Semantics for Modal Logic | L2 |
| Fuzzy Logics | O2 |
| Infinitary Logics | H8.7 |
| Intuitionistic Logic | N1 |
| Many-Valued Logics | O1 |
| Paraconsistent Logics | O3 |
| Quantum Logic | O5.1, K2.5 |
| Relevance Logics | N3 |
| Substructural Logics | N4 |
| Temporal Logic | M3 |
| Logical Pluralism | S3 |
| Logical Consequence and Entailment | A2, S1.6 |
| Logical Constants | S1.4 |
| Logical Connectives | C1, T4.1 |
| Quantifiers | D1.4, D7.6 |
| Variables | D1.5, A4.6 |
| Sorites Paradox | O4 |
| Liar Paradox | S2.2 |
| Russell's Paradox | J1.7 |
| Logical Semantics and Logical Truth | S2, T1 |
| Model Theory and Proof Theory | G, H |
| Dialetheism | O3.6 |
| Epistemology of Logic | S1.8, S1.9, S3.5 |
| Informal Logic | B |
| Logic in Philosophy | S6 |

### Aree senza una tassonomia di riferimento

Argomentazione (B), psicologia del ragionamento (U), tradizioni nel mondo (V) e storia (W) sono state costruite dalle fonti sotto elencate e dalla letteratura nota, senza un confronto sistematico con una classificazione. Sono le prime da far rivedere.

## Fonti consultate (22/12/2026)

- MSC, sezione 03: <https://ub.uni-heidelberg.de/fachinfo/mathe/msc/history.html>
- Tassonomia PhilPapers: <https://richardzach.org/2008/11/taxonomy-for-logic-and-philosophy-of-mathematics/>, <https://philpapers.org/browse/logic-and-philosophy-of-logic>
- Logica indiana classica: <https://plato.stanford.edu/entries/logic-india/>
- Tetralemma: Priest 2010, <https://scholarworks.sjsu.edu/comparativephilosophy/vol1/iss2/6>; Kreutz 2019, <https://scholarworks.sjsu.edu/comparativephilosophy/vol10/iss1/8>; Rahlwes, <https://logic.uconn.edu/2023/10/07/a-tale-of-two-logics>
- Psicologia del ragionamento: Johnson-Laird 2010, <https://pmc.ncbi.nlm.nih.gov/articles/PMC2972923>; sui processi doppi, <https://www.psychologicalscience.org/journals/current-directions/0963721419855658/>; sul paradigma bayesiano, l'Element *Human Reasoning* (Cambridge University Press)
- Mindfulness e pensiero critico: <https://bmcpsychology.biomedcentral.com/articles/10.1186/s40359-018-0226-3>
- IA e dimostrazioni formali: <https://bnaskrecki.faculty.wmi.amu.edu.pl/vietnam2026/book/lectures/l6_autoformalization.html>

## Prossimi passi

1. Revisione umana, a partire dalle aree che si insegnano: A, B, C, E, F, poi D.
2. Tag per indirizzo e anno, insieme a quelli dell'informatica.
3. Una mappa nuova alla volta tra linguistica, psicologia, studi contemplativi e filosofia, partendo dai nodi già agganciati (elenco completo nel JSON, campo `agganci`).

## Registro modifiche

- **v0.4.0 (25/12/2026)**: ogni argomento ha una spiegazione breve, in `spiegazioni-logica-X.md` (1047 su 1047); per 1036 è indicata una fonte. Regole e limiti: [`PROGETTO.md`](../PROGETTO.md), «Spiegazioni». Nodi, codici e livelli invariati; aggiornati i legami con l'etica, che ora è una mappa propria.
- **v0.3.1 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 22 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.3.0 (24/12/2026)**: 25 nodi nuovi in coda ai rami che avevano pochi argomenti, scelti rileggendo ogni ramo con meno di sei nodi e scartando ciò che la mappa, o un'altra, aveva già. Codici esistenti invariati.
- **v0.2.0 (24/12/2026)**: tolto il ramo W4 "Insegnare la logica" (12 nodi): il progetto raccoglie conoscenze, non modi di insegnarle; la didattica della logica come campo di studio è in `ped:U2.4`, `ped:T1.8`. F6.3 ha un titolo nuovo. Collegamenti che ora hanno un verso (`⟶`, aiuta a capire) verso altre mappe principali; livelli intesi come difficoltà. Codici tolti in `../id-ritirati.json`.
- **v0.1.5 (24/12/2026)**: controllo dei contenuti: 4 archi di prerequisito in più (erano impliciti); 59 collegamenti passati da `≈` (stesso tema) a `⇄` (tema vicino); 3 collegamenti nuovi o con destinazione corretta. Nessun nodo aggiunto, tolto o rinumerato.
- **v0.1.4 (24/12/2026)**: 278 collegamenti con la nuova mappa della filosofia; tolti gli agganci `◇ fil` ora sostituiti. Nodi, livelli e prerequisiti invariati.
- **v0.1.3 (23/12/2026)**: 184 collegamenti con la nuova mappa della linguistica; tolti gli agganci `◇ lin` ora sostituiti. Nodi, livelli e prerequisiti invariati.
- **v0.1.2 (22/12/2026)**: 127 nodi collegati alla nuova mappa della psicologia (169 collegamenti). Nodi e prerequisiti invariati.
- **v0.1.1 (22/12/2026)**: 69 nodi collegati alla nuova mappa degli studi contemplativi (il ponte è scritto in quella mappa, qui è tolto l'aggancio `◇ con`). Nodi e prerequisiti invariati.
- **v0.1.0 (22/12/2026)**: prima stesura: 23 aree, 1034 nodi, prerequisiti diretti, livelli, corrispondenze con l'informatica, agganci alle discipline previste, verifica di copertura.
