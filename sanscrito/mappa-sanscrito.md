# Mappa: Sanscrito e pali. Documento madre

**Versione:** 0.4.0 (solo conoscenza) · **Data:** 26/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `sanscrito/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Una mappa di sanscrito e pali: le due lingue, la grammatica indiana, le letterature, il canone pali, le parole chiave, come i testi sono stati conservati, come leggerli e tradurli. Serve a chi studia le lingue, a chi incontra questi termini nello yoga e nella meditazione, e a chi vuole confrontare la tradizione grammaticale indiana con linguistica e informatica.

È un **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

**Stato:** 330 nodi, 342 archi di prerequisito, 51 rami, 18 aree in 6 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non spiega dottrine e pratiche**, che stanno nella mappa degli studi contemplativi (aree C–G) e in quella di filosofia (area G). Qui si guarda a lingua, testi e parole.
- **Non presenta il pali come sanscrito semplificato** (F1.1) **né il sanscrito come madre di tutte le lingue** (G1.1).
- **Non sceglie tra tradizione e ricerca storica** dove danno risposte diverse, per esempio sulla lingua del Buddha (G2.3): lo dice.
- **Non è un corso.** Dice che cosa viene prima di che cosa.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ≈ stesso tema · ⇄ tema vicino · ▸ tipo di contenuto · ⚖ stato delle prove
```

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica. In Italia queste lingue non si insegnano a scuola: il livello indica la difficoltà, non un programma.
- **≈** stesso tema in un'altra mappa. **⇄** tema vicino: utile da confrontare, ma non la stessa cosa.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

**▸ Tipo di contenuto** (assegnato per ramo, quindi indicativo per il singolo nodo):

| Tipo | Significato | Nodi |
|---|---|---|
| `descrizione` | come è fatta una lingua | 107 |
| `metodo` | come si studia, si legge, si lavora | 67 |
| `storia` | autori, opere, periodi, vicende | 66 |
| `tradizione` | testi, riti e racconti di una tradizione | 53 |
| `teoria` | concetti, tecniche e saperi, con le loro critiche | 32 |
| `pratica` | usi, tecniche, situazioni concrete | 5 |

**⚖ Stato delle prove**, solo sui 6 nodi che riguardano un'affermazione controllabile con dati. Dove manca non significa "certo": significa che il nodo è un tema.

| Stato | Significato | Nodi |
|---|---|---|
| `replicata` | risultato ritrovato in più studi o gruppi di dati | 1 |
| `discussa` | risultati contrastanti o interpretazione aperta | 4 |
| `smentita in parte` | la versione popolare è sbagliata, resta un nucleo valido | 1 |

**Ogni `⚖` ha almeno una fonte** (7 lavori), in [`fonti-prove.md`](fonti-prove.md) e `fonti-prove.json`; il validatore rifiuta un `⚖` senza fonte. Dei lavori è stato letto al massimo il riassunto, mai il testo intero. Per 6 nodi le fonti sostengono il giudizio solo in parte, e il file lo dice.

## Aree

| Gruppo | Aree (numero di nodi) |
|---|---|
| **Orientarsi, suoni, scrittura** | [A](mappa-sanscrito-A.md) Orientarsi (18)<br>[B](mappa-sanscrito-B.md) Suoni e scritture (26) |
| **Sanscrito** | [C](mappa-sanscrito-C.md) Sanscrito: nomi (18)<br>[D](mappa-sanscrito-D.md) Sanscrito: verbo (23)<br>[E](mappa-sanscrito-E.md) Sanscrito: composti e frase (21) |
| **Pali, storia, grammatici** | [F](mappa-sanscrito-F.md) Pali: la lingua (20)<br>[G](mappa-sanscrito-G.md) Storia delle lingue (18)<br>[H](mappa-sanscrito-H.md) La grammatica come scienza (15) |
| **Letteratura sanscrita** | [I](mappa-sanscrito-I.md) Veda e scienze (16)<br>[J](mappa-sanscrito-J.md) Epica e racconti (13)<br>[K](mappa-sanscrito-K.md) Poesia, teatro, estetica (28) |
| **Testi buddhisti e jaina** | [L](mappa-sanscrito-L.md) Il canone pali (23)<br>[M](mappa-sanscrito-M.md) Sanscrito buddhista e jaina (16) |
| **Parole, lettura, trasmissione** | [N](mappa-sanscrito-N.md) Parole da capire bene (25)<br>[O](mappa-sanscrito-O.md) Leggere e tradurre (13)<br>[P](mappa-sanscrito-P.md) Come i testi sono arrivati (18)<br>[Q](mappa-sanscrito-Q.md) Testi e società (13)<br>[R](mappa-sanscrito-R.md) Confronti (6) |

## Alberatura

**A Orientarsi** (18 nodi): A1 Che cosa sono sanscrito e pali; A2 Tempo e spazio; A3 Strumenti.

**B Suoni e scritture** (26 nodi): B1 I suoni; B2 Scrivere; B3 Sandhi: quando i suoni si incontrano; B4 Pronuncia e recitazione.

**C Sanscrito: nomi** (18 nodi): C1 Sistema del nome; C2 Declinazioni; C3 Aggettivi, pronomi, numeri.

**D Sanscrito: verbo** (23 nodi): D1 Dalla radice alla forma; D2 Tempi e modi; D3 Formazioni derivate; D4 Forme nominali.

**E Sanscrito: composti e frase** (21 nodi): E1 Composti; E2 Frase; E3 Stili.

**F Pali: la lingua** (20 nodi): F1 Dal sanscrito al pali, senza dire "derivazione"; F2 Forme; F3 Frase e testo.

**G Storia delle lingue** (18 nodi): G1 Prima del sanscrito classico; G2 Lingue medie; G3 Incontri.

**H La grammatica come scienza** (15 nodi): H1 Pāṇini; H2 Altre scienze della parola.

**I Veda e scienze** (16 nodi): I1 Veda; I2 Sapere in sūtra e trattati.

**J Epica e racconti** (13 nodi): J1 I due poemi; J2 Purāṇa e raccolte.

**K Poesia, teatro, estetica** (28 nodi): K1 Metrica; K2 Kāvya; K3 Teatro; K4 Teoria della poesia.

**L Il canone pali** (23 nodi): L1 Com'è fatto; L2 Libri da conoscere; L3 Commenti e cronache; L4 Confronti.

**M Sanscrito buddhista e jaina** (16 nodi): M1 Testi buddhisti in sanscrito; M2 Tradurre un'intera tradizione; M3 Testi jaina.

**N Parole da capire bene** (25 nodi): N1 Parole condivise; N2 Parole della mente; N3 Etimologie e usi.

**O Leggere e tradurre** (13 nodi): O1 Metodo; O2 Tradurre.

**P Come i testi sono arrivati** (18 nodi): P1 A voce; P2 Scritti; P3 In digitale.

**Q Testi e società** (13 nodi): Q1 Chi poteva studiare; Q2 L'incontro con l'Europa.

**R Confronti** (6 nodi): R1 Confronti.

## Collegamenti con le altre mappe

321 collegamenti, contati il 25/12/2026. Il verso conta: la prima colonna dice da quali mappe arriva ciò che serve o aiuta a capire, la seconda verso quali mappe si va.

| Mappa | Serve o aiuta prima (⟵) | Si apre dopo (⟶) | Stesso tema (≈) | Tema vicino (⇄) |
|---|---|---|---|---|
| Linguistica | 6 |  | 13 | 52 |
| Greco e latino | 1 |  | 1 | 58 |
| Studi contemplativi |  | 14 | 20 | 26 |
| Lingue sinotibetane |  | 5 | 4 | 23 |
| Filosofia |  | 2 | 8 | 16 |
| Informatica |  |  |  | 13 |
| Storia | 12 |  |  |  |
| Logica |  |  | 1 | 5 |
| Religioni | 6 |  |  |  |
| Teatro e danza | 3 |  |  | 3 |
| Matematica | 4 |  |  |  |
| Antropologia | 3 |  |  |  |
| Letteratura | 2 |  |  | 1 |
| Etica |  |  |  | 3 |
| Geografia, Terra, clima | 3 |  |  |  |
| Fisica e astronomia | 2 |  |  |  |
| Tecnica e vita pratica | 2 |  |  |  |
| Biologia | 2 |  |  |  |
| Medicina | 2 |  |  |  |
| Fonti e spirito critico |  |  | 1 |  |
| Musica | 1 |  |  |  |
| Archivi e biblioteche |  |  |  | 1 |
| Chimica | 1 |  |  |  |
| Psicologia |  |  |  | 1 |

**Attenzione ai falsi amici.** "Karma" non è destino (N1.2). "Nirvāṇa" non è un paradiso (N1.3). "Mantra" non vuol dire slogan (N3.3). Lo stesso termine cambia senso tra sanscrito e pali e tra una scuola e l'altra: sati e smṛti, saṃskāra e saṅkhāra (N2).

## Verifica di copertura

Non ho trovato una classificazione unica della disciplina; il confronto è con le raccolte di testi in rete.

| Fonte | Che cosa copre | Esito |
|---|---|---|
| GRETIL (Gottinga) | Veda, epica, Purāṇa, letteratura religiosa, poesia, trattati, pali, pracriti | generi presenti; molto leggeri tantra (solo nella mappa contemplativa) e pracriti |
| SuttaCentral | canone pali e paralleli in altre lingue | tre canestri, raccolte principali e confronti presenti (area L) |

Restano fuori: letteratura in tamil, tibetano, lingue indiane moderne; architettura e arti.

## Fonti

Le fonti dei segni `⚖` sono in [`fonti-prove.md`](fonti-prove.md). Qui sotto quelle usate per la struttura.

- GRETIL: <https://gretil.sub.uni-goettingen.de/gretil.html>
- SuttaCentral: <https://suttacentral.net>
- Digital Corpus of Sanskrit, circa 4,8 milioni di parole analizzate: <https://wiki.digitalclassicist.org/Digital_Corpus_of_Sanskrit>
- Un corpus più ampio, 2026, 73 milioni di unità: <https://aclanthology.org/2026.lrec-1.535/>
- Lingua del Buddha, tesi opposta a quella citata in G2.3: Karpik 2019, <https://tidipa.github.io/Articles/Karpik---The-Buddha-taught-in-Pali-(2019)>
- Conflitto tra regole in Pāṇini, critica alla proposta citata in H1.4: Kiparsky 2026, <https://web.stanford.edu/~kiparsky/Papers/panini-2026.rev.pdf>
- Origine della leggenda su sanscrito e computer (H1.8): <https://languagelog.ldc.upenn.edu/nll/?p=70168>

Titoli, livelli e prerequisiti vengono in gran parte da conoscenza generale di Claude, non da un manuale: vanno rivisti.

## Prossimi passi

1. Revisione da parte di chi conosce le lingue: prima B–F, dove un errore di forma pesa di più.
2. Confrontare B–E con l'indice di un manuale universitario di sanscrito e F con uno di pali.
3. Aggiungere esempi analizzati per i nodi di grammatica.
4. Valutare un'area sulle lingue indiane moderne.

## Registro modifiche

- **v0.4.0 (26/12/2026)**: **Spiegazioni di sanscrito e pali** (330), con dizionari e grammatiche liberi, testi del canone pali e gli studi già indicati per i giudizi sulle prove.
- **v0.3.2 (25/12/2026)**: i legami con l'etica puntano alla nuova mappa `etica/`. Nodi e codici invariati.
- **v0.3.1 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 5 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.3.0 (24/12/2026)**: 18 nodi nuovi in coda ai rami che avevano pochi argomenti, scelti rileggendo ogni ramo con meno di sei nodi e scartando ciò che la mappa, o un'altra, aveva già. Codici esistenti invariati.
- **v0.2.0 (24/12/2026)**: tolti i rami R2, R3 e i nodi F1.6, K1.7 (16 nodi): laboratori, percorsi, prove da fare. L'area R si chiama ora "Confronti". Collegamenti che ora hanno un verso (`⟶`, aiuta a capire) verso altre mappe principali; livelli intesi come difficoltà. Codici tolti in `../id-ritirati.json`.
- **v0.1.1 (24/12/2026)**: controllo dei contenuti: 1 arco di prerequisito in più (era implicito); 6 collegamenti passati da `≈` (stesso tema) a `⇄` (tema vicino); 1 collegamento nuovo o con destinazione corretta. Nessun nodo aggiunto, tolto o rinumerato.
- **v0.1.0 (24/12/2026)**: prima stesura: 18 aree, 328 nodi, 244 collegamenti con le altre mappe, una o più fonti per ciascuno dei 6 giudizi sulle prove.
