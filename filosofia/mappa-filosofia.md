# Mappa della filosofia: documento madre

**Versione:** 0.4.0 (senza l'etica, che ha una mappa propria) · **Data:** 25/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `filosofia/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Una mappa della filosofia come **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello". È nata per ultima e con uno scopo preciso: dare un posto ai 797 argomenti delle altre cinque mappe che richiamavano la filosofia. Attorno c'è lo scheletro della disciplina: storia, problemi, vita pratica, scuola.

**Stato:** 621 nodi, 636 archi di prerequisito, 65 rami, 20 aree in 6 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non dice chi ha ragione.** I problemi aperti restano domande, con le posizioni una accanto all'altra. Anche quando un sondaggio mostra una maggioranza tra i filosofi, quella è un'opinione diffusa, non una prova.
- **Non è una storia completa.** Gli autori sono quelli che servono a capire i problemi o che si incontrano a scuola. È più sottile delle altre mappe di proposito.
- **Non mette l'Occidente al centro per principio.** India, Asia orientale, mondo islamico ed ebraico, Africa e Americhe hanno aree proprie; restano però più brevi della parte europea, ed è un limite.
- **Un prerequisito qui è più debole che in matematica.** Si può leggere Epitteto senza conoscere Socrate: l'arco indica un ordine consigliato, non una necessità.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ≈ stesso tema · ⇄ tema vicino · ▸ tipo di contenuto · ⚖ stato delle prove o sondaggio
```

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica.
- **≈** stesso tema in un'altra mappa. **⇄** tema vicino: utile da confrontare, ma non la stessa cosa.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

**▸ Tipo di contenuto** (assegnato per ramo, quindi indicativo per il singolo nodo):

| Tipo | Significato | Nodi |
|---|---|---|
| `metodo` | come si studia, si misura, si lavora, si insegna | 34 |
| `storia` | autori e correnti della filosofia occidentale | 146 |
| `teoria` | problemi e tesi, con le loro critiche | 333 |
| `tradizione` | scuole e pensatori fuori dal filone europeo | 75 |
| `dottrina` | tesi interne a una tradizione, qui il pensiero buddhista | 17 |
| `pratica` | esercizi, lettura, scrittura, scuola | 16 |

**⚖ Due usi diversi**, su 87 nodi in tutto:

| Segno | Significato | Nodi |
|---|---|---|
| `sondaggio` | non riguarda le prove: la fonte dice come si dividono i filosofi su quella domanda | 78 |
| `replicata` | effetto ritrovato più volte, in studi indipendenti | 2 |
| `discussa` | risultati contrastanti o interpretazione aperta | 6 |
| `non confermata` | le verifiche non hanno ritrovato l'effetto (o quasi zero), oppure mancano prove adeguate | 1 |

- **`sondaggio`** (78 nodi): la fonte è il PhilPapers Survey 2020, 1785 filosofi e 100 domande. Serve a mostrare dove il dibattito è aperto e dove c'è un accordo largo. Partecipano quasi solo filosofi che pubblicano in inglese, e le domande riflettono soprattutto la tradizione analitica.
- **Gli altri** (9 nodi): affermazioni che si possono controllare con dati, per esempio se credere nel libero arbitrio cambia il comportamento.

**Ogni `⚖` ha almeno una fonte**, in [`fonti-prove.md`](fonti-prove.md) (tabella da leggere) e `fonti-prove.json` (stessi dati, usati dal validatore e dal sito). Il validatore rifiuta un `⚖` senza fonte. Dei lavori è stato letto al massimo il riassunto, mai il testo intero; del sondaggio sono stati letti i dati pubblicati. 1 lavoro è noto solo dalla scheda bibliografica; per 4 nodi le fonti sostengono il giudizio solo in parte, e il file lo dice.

## Aree

| Gruppo | Aree (numero di nodi) |
|---|---|
| **Storia del pensiero occidentale** | [A](mappa-filosofia-A.md) Che cos'è la filosofia e come si fa (33)<br>[B](mappa-filosofia-B.md) Filosofia antica (36)<br>[C](mappa-filosofia-C.md) Medioevo e Rinascimento (24)<br>[D](mappa-filosofia-D.md) Età moderna (28)<br>[E](mappa-filosofia-E.md) Ottocento (18)<br>[F](mappa-filosofia-F.md) Novecento e oggi (40) |
| **Pensiero nel mondo** | [G](mappa-filosofia-G.md) India (35)<br>[H](mappa-filosofia-H.md) Asia orientale (22)<br>[I](mappa-filosofia-I.md) Mondo islamico ed ebraico (21)<br>[J](mappa-filosofia-J.md) Altri mondi, confronti (22) |
| **Essere, sapere, mente** | [K](mappa-filosofia-K.md) Metafisica (45)<br>[L](mappa-filosofia-L.md) Conoscenza (52)<br>[M](mappa-filosofia-M.md) Mente e coscienza (44) |
| **Linguaggio, logica, scienza** | [N](mappa-filosofia-N.md) Linguaggio e significato (31)<br>[O](mappa-filosofia-O.md) Logica e matematica (31)<br>[P](mappa-filosofia-P.md) Scienza e natura (33) |
| **Agire e vivere insieme** | [S](mappa-filosofia-S.md) Tecnica e informazione (23)<br>[T](mappa-filosofia-T.md) Politica, diritto, società (30) |
| **Arte ed esistenza** | [U](mappa-filosofia-U.md) Arte, bellezza, religione (26)<br>[V](mappa-filosofia-V.md) Vivere: esistenza, saggezza, pratiche (27) |

## Alberatura

**A Che cos'è la filosofia e come si fa** (33 nodi): A1 Orientarsi; A2 Strumenti del pensare; A3 Leggere e scrivere filosofia.

**B Filosofia antica** (36 nodi): B1 Prima di Socrate; B2 Socrate e Platone; B3 Aristotele; B4 Ellenismo e tarda antichità.

**C Medioevo e Rinascimento** (24 nodi): C1 Filosofia e cristianesimo; C2 Scolastica; C3 Rinascimento.

**D Età moderna** (28 nodi): D1 Razionalismo ed empirismo; D2 Politica e Lumi; D3 Kant.

**E Ottocento** (18 nodi): E1 Idealismo e reazioni; E2 Scienza, società, spirito.

**F Novecento e oggi** (40 nodi): F1 Fenomenologia, esistenza, interpretazione; F2 Linguaggio, logica, scienza; F3 Critica, strutture, differenze.

**G India** (35 nodi): G1 Orientarsi nel pensiero indiano; G2 Vedānta e scuole teiste; G3 Filosofia buddhista.

**H Asia orientale** (22 nodi): H1 Cina: confuciani e moisti; H2 Cina: daoismo e buddhismo; H3 Giappone.

**I Mondo islamico ed ebraico** (21 nodi): I1 Filosofia nel mondo islamico; I2 Filosofia ebraica.

**J Altri mondi, confronti** (22 nodi): J1 Africa e diaspora; J2 Americhe e popoli indigeni; J3 Pensare tra culture.

**K Metafisica** (45 nodi): K1 Che cosa esiste; K2 Identità e mutamento; K3 Possibilità, causa, tempo; K4 Libertà e destino; K5 Io, persona, anima.

**L Conoscenza** (52 nodi): L1 Sapere e credere; L2 Dubbio; L3 Fonti; L4 Conoscere insieme; L5 Verità; L6 Induzione e buone ragioni.

**M Mente e coscienza** (44 nodi): M1 Mente e corpo; M2 Coscienza; M3 Pensieri e oggetti; M4 Altre menti.

**N Linguaggio e significato** (31 nodi): N1 Parole e cose; N2 Che cos'è il significato; N3 Parlare è agire; N4 Lingua, mente, mondo.

**O Logica e matematica** (31 nodi): O1 Filosofia della logica; O2 Filosofia della matematica; O3 Dimostrare e capire.

**P Scienza e natura** (33 nodi): P1 Metodo e spiegazione; P2 Realtà e valori nella scienza; P3 Fisica, vita, scienze umane.

**Q, R**: ritirate; vedi la mappa [`etica/`](../etica/mappa-etica.md).

**S Tecnica e informazione** (23 nodi): S1 Filosofia della tecnica; S2 Informazione; S3 Etica dell'intelligenza artificiale.

**T Politica, diritto, società** (30 nodi): T1 Stato, libertà, giustizia; T2 Diritto; T3 Identità, riconoscimento, critica sociale.

**U Arte, bellezza, religione** (26 nodi): U1 Arte e bellezza; U2 Religione.

**V Vivere: esistenza, saggezza, pratiche** (27 nodi): V1 Vita buona; V2 Finitezza; V3 La filosofia come pratica.

## Collegamenti con le altre discipline

1184 collegamenti, contati il 25/12/2026. Il verso conta: la prima colonna dice da quali mappe arriva ciò che serve o aiuta a capire, la seconda verso quali mappe si va.

| Mappa | Serve o aiuta prima (⟵) | Si apre dopo (⟶) | Stesso tema (≈) | Tema vicino (⇄) |
|---|---|---|---|---|
| Studi contemplativi |  | 34 | 156 | 109 |
| Logica | 4 |  | 118 | 145 |
| Etica | 6 | 10 | 41 | 51 |
| Psicologia | 2 |  | 37 | 63 |
| Greco e latino |  |  | 9 | 66 |
| Linguistica | 7 |  | 22 | 35 |
| Storia | 30 |  |  |  |
| Fonti e spirito critico |  |  | 14 | 12 |
| Sanscrito e pali | 2 |  | 8 | 16 |
| Antropologia | 19 |  |  |  |
| Sociologia | 15 |  | 1 | 3 |
| Pedagogia |  | 8 |  | 11 |
| Religioni | 14 |  | 1 | 4 |
| Informatica |  |  | 15 | 2 |
| Fisica e astronomia | 15 |  |  | 1 |
| Diritto e politica | 11 | 1 |  | 1 |
| Lingue sinotibetane | 2 |  | 3 | 8 |
| Arte e immagine | 11 |  |  | 2 |
| Economia | 7 |  |  |  |
| Letteratura | 5 |  |  | 1 |
| Biologia | 6 |  |  |  |
| Medicina | 5 |  |  |  |
| Matematica | 3 |  |  | 1 |
| Musica | 1 |  |  | 3 |
| Archivi e biblioteche |  |  |  | 3 |
| Tecnica e vita pratica | 2 |  |  |  |
| Teatro e danza |  |  |  | 1 |
| Geografia, Terra, clima |  |  |  | 1 |

Dei 797 nodi in attesa, 788 ora puntano a un argomento preciso. Ne restano 9, troppo tecnici o troppo interni a una tradizione per un collegamento onesto: `log` H7.1, O5.4 e `con` A1.6, C2.10, C5.8, F4.5, G1.8, H3.6, H3.7.

**Attenzione ai falsi amici.** "Idealismo" non vuol dire avere ideali (K5.6, E1). "Dialettica" cambia senso tra Platone, Hegel e Nāgārjuna. "Intuizione" in filosofia è un giudizio immediato su un caso, non un presentimento (A2.8). "Vuoto" in Democrito, nel buddhismo e nel daoismo sono tre cose diverse. "Stoico" e "epicureo" nell'uso comune dicono quasi il contrario di B4.

## Verifica di copertura

Confronto a occhio, fatto il 24/12/2026:

| Fonte | Che cosa copre | Esito |
|---|---|---|
| Tassonomia di PhilPapers | metafisica ed epistemologia; valori; scienza, logica e matematica; storia; tradizioni | ogni ambito ha almeno un ramo; più leggeri azione (K4), scienze sociali (P3), filosofie delle Americhe (J2) |
| Indicazioni nazionali dei licei | dal pensiero antico a oggi | autori principali presenti nelle aree B–F |

La tassonomia di PhilPapers è criticata perché tratta la filosofia anglofona come il centro e le altre come "tradizioni": per questo la mappa colloca il pensiero non europeo in un gruppo suo e lo collega ai problemi, non solo alla storia.

**Programmi scolastici.** Al 24/12/2026 le nuove Indicazioni nazionali per i licei risultano ancora uno schema di decreto, previste dal 2027/28 a partire dalle prime classi; fino ad allora valgono quelle del 2010. I livelli `[2]` seguono in modo largo il triennio liceale. Da ricontrollare quando il testo sarà definitivo.

## Fonti

Le fonti dei segni `⚖` sono in [`fonti-prove.md`](fonti-prove.md). Qui sotto quelle usate per la struttura.

- PhilPapers Survey 2020, risultati: <https://survey2020.philpeople.org/survey/results/all>; limiti riconosciuti dagli autori: <https://survey2020.philpeople.org/survey/design/thoughts>
- PhilPapers, categorie: <https://dc2.philarchive.org/browse/all>, <https://philpapers.org/help/categorization.html>
- Critica alla classificazione: <https://www.cambridge.org/core/journals/journal-of-the-american-philosophical-association/article/indexing-philosophy-in-a-fair-and-inclusive-key/A8C183DE0BC79EFAD24E09A28AFA0275>
- Filosofia con i bambini, rapporto 2021: <https://www.nfer.ac.uk/publications/evaluation-of-philosophy-for-children-an-effectiveness-trial/>

Titoli, livelli e prerequisiti vengono in gran parte da conoscenza generale di Claude, non da un manuale: vanno rivisti.

## Prossimi passi

1. Revisione umana, meglio con un collega di filosofia: prima A–F e Q, W, poi G–J con chi conosce quelle tradizioni.
2. Confrontare le aree B–F con l'indice di un manuale liceale.
3. Ricontrollare i livelli quando usciranno le nuove Indicazioni nazionali.
4. Ampliare Africa, Americhe e pensiero islamico contemporaneo.

## Registro modifiche

- **v0.4.0 (25/12/2026)**: ogni argomento ha una spiegazione breve, in `spiegazioni-filosofia-X.md` (621 su 621); per 557 è indicata una fonte. Regole e limiti: [`PROGETTO.md`](../PROGETTO.md), «Spiegazioni». Nodi, codici e livelli invariati.
- **v0.3.0 (25/12/2026)**: le aree Q (Etica) e R (Etica applicata), 63 argomenti, sono passate alla nuova mappa [`etica/`](../etica/mappa-etica.md) con i loro legami e le loro fonti. I vecchi codici portano ai nuovi (`id-ritirati.json`). Le lettere Q e R non si riusano. L'etica dell'intelligenza artificiale dal lato filosofico resta in S3.
- **v0.2.1 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 13 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.2.0 (24/12/2026)**: tolta l'area W "Insegnare filosofia" (28 nodi). La filosofia dell'educazione e la filosofia con i bambini sono nella mappa della pedagogia, con la loro fonte sulle prove. Collegamenti che ora hanno un verso (`⟶`, aiuta a capire) verso altre mappe principali; livelli intesi come difficoltà. Codici tolti in `../id-ritirati.json`.
- **v0.1.1 (24/12/2026)**: controllo dei contenuti: 5 archi di prerequisito in più (erano impliciti); 16 collegamenti passati da `≈` (stesso tema) a `⇄` (tema vicino); 3 collegamenti nuovi o con destinazione corretta. Nessun nodo aggiunto, tolto o rinumerato.
- **v0.1.0 (24/12/2026)**: prima stesura: 23 aree, 712 nodi, collegamenti con le altre cinque mappe, nuovo segno `⚖ sondaggio` distinto dallo stato delle prove, una o più fonti per ciascuno dei 105 segni.
