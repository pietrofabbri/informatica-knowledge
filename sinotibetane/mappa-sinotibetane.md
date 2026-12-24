# Mappa: Lingue sinotibetane. Documento madre

**Versione:** 0.1.1 (contenuti controllati) · **Data:** 24/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `sinotibetane/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Una mappa delle lingue sinotibetane più studiate: cinese antico e classico, mandarino moderno, tibetano classico e parlato, con uno sguardo alle altre lingue cinesi e al resto della famiglia. Comprende scrittura, grammatica, letterature, parole chiave, traduzione, trasmissione dei testi, strumenti digitali.

**Una precisazione sul nome.** Il "cinese tradizionale" non è una lingua: è l'insieme dei caratteri non semplificati, usati a Taiwan, Hong Kong, Macao e in parte della diaspora. Con quei caratteri si può scrivere mandarino, cantonese o cinese classico. Per questo ha un ramo nell'area della scrittura (E2) e non un'area di grammatica.

È un **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

**Stato:** 330 nodi, 343 archi di prerequisito, 49 rami, 22 aree in 6 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non copre tutta la famiglia.** Le lingue sinotibetane sono più di 400: birmano, newar, tangut, yi e le altre hanno solo un nodo ciascuna (B2).
- **Non spiega dottrine e pratiche**, che stanno nella mappa degli studi contemplativi (H, I, J, K) e in quella di filosofia (H). Qui si guarda a lingua, testi e parole.
- **Non prende posizione su questioni politiche** come lo statuto di Taiwan e del Tibet o la scelta tra caratteri tradizionali e semplificati: descrive usi e argomenti.
- **Non è un corso.** Dice che cosa viene prima di che cosa.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ≈ stesso tema · ⇄ tema vicino · ▸ tipo di contenuto · ⚖ stato delle prove
```

- **Livelli:** `[1]` primo biennio, `[2]` triennio, `[3]` università, `[4]` specialistico. Per il mandarino il livello 1 corrisponde a un primo corso; per cinese classico e tibetano il livello indica la difficoltà, non un programma scolastico.
- **≈** stesso tema in un'altra mappa. **⇄** tema vicino: utile da confrontare, ma non la stessa cosa.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

**▸ Tipo di contenuto** (assegnato per ramo, quindi indicativo per il singolo nodo):

| Tipo | Significato | Nodi |
|---|---|---|
| `descrizione` | come è fatta una lingua | 158 |
| `storia` | autori, opere, periodi, vicende | 56 |
| `metodo` | come si studia, si legge, si lavora | 46 |
| `teoria` | concetti, tecniche e saperi, con le loro critiche | 37 |
| `tradizione` | testi, riti e racconti di una tradizione | 17 |
| `pratica` | scuola, laboratori, percorsi | 16 |

**⚖ Stato delle prove**, solo sui 5 nodi che riguardano un'affermazione controllabile con dati. Dove manca non significa "certo": significa che il nodo è un tema.

| Stato | Significato | Nodi |
|---|---|---|
| `discussa` | risultati contrastanti o interpretazione aperta | 5 |

**Ogni `⚖` ha almeno una fonte** (7 lavori), in [`fonti-prove.md`](fonti-prove.md) e `fonti-prove.json`; il validatore rifiuta un `⚖` senza fonte. Dei lavori è stato letto al massimo il riassunto, mai il testo intero. Per 3 nodi le fonti sostengono il giudizio solo in parte, e il file lo dice.

## Aree

| Gruppo | Aree (numero di nodi) |
|---|---|
| **Orientarsi e scrittura** | [A](mappa-sinotibetane-A.md) Orientarsi (18)<br>[B](mappa-sinotibetane-B.md) La famiglia sinotibetana (13)<br>[D](mappa-sinotibetane-D.md) I caratteri: come sono fatti (16)<br>[E](mappa-sinotibetane-E.md) Storia dei caratteri, tradizionali e semplificati (19) |
| **Cinese di oggi** | [C](mappa-sinotibetane-C.md) Mandarino: i suoni (15)<br>[F](mappa-sinotibetane-F.md) Mandarino: la frase (13)<br>[G](mappa-sinotibetane-G.md) Mandarino: verbo, aspetto, frasi complesse (20)<br>[H](mappa-sinotibetane-H.md) Mandarino: parole e usi (12)<br>[I](mappa-sinotibetane-I.md) Le altre lingue cinesi (10) |
| **Cinese antico e classico** | [J](mappa-sinotibetane-J.md) Cinese antico: i suoni perduti (13)<br>[K](mappa-sinotibetane-K.md) Cinese classico: la grammatica (16)<br>[L](mappa-sinotibetane-L.md) Leggere i testi classici (15)<br>[M](mappa-sinotibetane-M.md) Letteratura cinese (17) |
| **Tibetano** | [N](mappa-sinotibetane-N.md) Tibetano: scrittura e suoni (12)<br>[O](mappa-sinotibetane-O.md) Tibetano classico: la grammatica (16)<br>[P](mappa-sinotibetane-P.md) Tibetano: testi (14)<br>[Q](mappa-sinotibetane-Q.md) Tibetano parlato e lingue vicine (8) |
| **Parole, traduzione, libri** | [R](mappa-sinotibetane-R.md) Parole chiave (18)<br>[S](mappa-sinotibetane-S.md) Tradurre (12)<br>[T](mappa-sinotibetane-T.md) Trasmissione e digitale (16) |
| **Società e scuola** | [U](mappa-sinotibetane-U.md) Lingua e società (14)<br>[V](mappa-sinotibetane-V.md) Imparare e insegnare (23) |

## Alberatura

**A Orientarsi** (18 nodi): A1 Che cosa vuol dire "cinese"; A2 Tempo e spazio; A3 Strumenti.

**B La famiglia sinotibetana** (13 nodi): B1 Origini e classificazione; B2 Altre lingue della famiglia.

**C Mandarino: i suoni** (15 nodi): C1 Sillaba e pinyin; C2 Toni.

**D I caratteri: come sono fatti** (16 nodi): D1 Struttura; D2 Imparare i caratteri.

**E Storia dei caratteri, tradizionali e semplificati** (19 nodi): E1 Dalle ossa al pennello; E2 Caratteri tradizionali e semplificati.

**F Mandarino: la frase** (13 nodi): F1 Fondamenti; F2 Gruppo nominale.

**G Mandarino: verbo, aspetto, frasi complesse** (20 nodi): G1 Aspetto; G2 Costruzioni; G3 Collegare le frasi.

**H Mandarino: parole e usi** (12 nodi): H1 Lessico; H2 Conversazione e registri.

**I Le altre lingue cinesi** (10 nodi): I1 Panorama; I2 Confronti.

**J Cinese antico: i suoni perduti** (13 nodi): J1 Ricostruire; J2 Cinese antico.

**K Cinese classico: la grammatica** (16 nodi): K1 Parole vuote; K2 Frase.

**L Leggere i testi classici** (15 nodi): L1 Prosa; L2 Commenti e testi buddhisti.

**M Letteratura cinese** (17 nodi): M1 Poesia; M2 Prosa, romanzo, teatro; M3 Novecento e oggi.

**N Tibetano: scrittura e suoni** (12 nodi): N1 Scrittura; N2 Pronuncia.

**O Tibetano classico: la grammatica** (16 nodi): O1 Nome e particelle; O2 Verbo e frase.

**P Tibetano: testi** (14 nodi): P1 Tradurre dal sanscrito; P2 Letteratura tibetana.

**Q Tibetano parlato e lingue vicine** (8 nodi): Q1 Parlare oggi; Q2 Varietà.

**R Parole chiave** (18 nodi): R1 Cinese; R2 Tibetano.

**S Tradurre** (12 nodi): S1 Dal cinese; S2 Dal tibetano e con le macchine.

**T Trasmissione e digitale** (16 nodi): T1 Libri; T2 Informatica.

**U Lingua e società** (14 nodi): U1 Cina e mondo sinofono; U2 Tibetano; U3 Studiare l'Asia dall'Europa.

**V Imparare e insegnare** (23 nodi): V1 Imparare; V2 Laboratori; V3 Percorsi.

## Collegamenti con le altre mappe

I 240 collegamenti con le mappe nate prima:

| Verso | Stesso tema (≈) | Tema vicino (⇄) |
|---|---|---|
| Linguistica | 16 | 85 |
| Studi contemplativi | 9 | 34 |
| Sanscrito e pali | 5 | 29 |
| Greco e latino | 1 | 19 |
| Informatica | 2 | 17 |
| Filosofia | 3 | 12 |
| Logica | 1 | 5 |
| Psicologia | 0 | 2 |

**Attenzione ai falsi amici.** Un carattere non è una parola (H1.1) e quasi mai un disegno (D1.8). "Radicale" in cinese è la chiave per cercare nel dizionario, non la radice di una parola (D1.2). "Antico" e "classico" non sono sinonimi (A1.5). "Dialetto" traduce male fangyan (A1.6). La particella le non è un passato (G1.1, G1.2).

## Verifica di copertura

Non ho trovato una classificazione unica della disciplina. Confronto a occhio, fatto il 24/12/2026:

| Fonte | Che cosa copre | Esito |
|---|---|---|
| Programma HSK 3.0 (nove livelli) | suoni, caratteri, lessico, grammatica, traduzione | struttura presente (C–H, S); mancano liste di parole e di caratteri, che stanno meglio in un dizionario |
| Ambiti di un corso di studi tibetani | scrittura, grammatica classica, parlato, canone, letteratura, risorse digitali | presenti (N–Q, T) |

**HSK al 24/12/2026.** Il programma con nove livelli è stato pubblicato a novembre 2025, con luglio 2026 come data di attuazione. Le prime sessioni ordinarie del nuovo esame, livelli 1–6, erano annunciate in tutto il mondo per il 13/12/2026 (fonte: <https://confucius.aueb.gr/en/exams/sk-exam>); prima di quella data vale il formato precedente. Controllare sul sito ufficiale prima di iscriversi.

## Fonti

Le fonti dei segni `⚖` sono in [`fonti-prove.md`](fonti-prove.md). Qui sotto quelle usate per la struttura.

- Famiglia, numero di lingue e dibattito sui rami: <https://en.wikipedia.org/wiki/Sino-Tibetan_languages>; sul nome "transhimalayano": <https://cyberleninka.ru/article/n/once-again-on-the-history-and-validity-of-the-sino-tibetan-bifurcate-model>
- HSK 3.0: <https://en.wikipedia.org/wiki/Hanyu_Shuiping_Kaoshi>; stato della transizione: <https://literatelanguages.com/blog/new-hsk-3-0-guide.html>
- Tibetano e intelligenza artificiale, rassegna 2025: <https://arxiv.org/html/2510.19144v1>
- Buddhist Digital Resource Center, raccolte di testi aperte: <https://www.bdrc.io/?p=12490>

Titoli, livelli e prerequisiti vengono in gran parte da conoscenza generale di Claude, non da un manuale: vanno rivisti.

## Prossimi passi

1. Revisione da parte di chi conosce le lingue: prima C–G (mandarino) e N–O (tibetano), poi J–K.
2. Confrontare F–G con l'indice di una grammatica del mandarino, K con un manuale di cinese classico, O con uno di tibetano classico.
3. Aggiungere un esempio analizzato ai nodi di grammatica.
4. Decidere se birmano, cantonese o newar meritano un'area propria.

## Registro modifiche

- **v0.1.1 (24/12/2026)**: controllo dei contenuti: 4 archi di prerequisito in più (erano impliciti); 1 collegamento nuovo o con destinazione corretta; nota sull'esame HSK 3.0 aggiornata. Nessun nodo aggiunto, tolto o rinumerato.
- **v0.1.0 (24/12/2026)**: prima stesura: 22 aree, 330 nodi, 239 collegamenti con le altre mappe, una o più fonti per ciascuno dei 5 giudizi sulle prove.
