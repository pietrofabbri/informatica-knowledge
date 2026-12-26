# Mappa: Greco e latino. Documento madre

**Versione:** 0.4.0 (solo conoscenza) · **Data:** 26/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `classica/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Una mappa di lingua e cultura greca e latina: le due lingue, come leggerle e tradurle, le letterature, la storia, la vita e i saperi degli antichi, il percorso dei testi fino a noi, la scuola. Serve a chi studia o insegna queste lingue e a chi, in altre materie, incontra parole, idee e testi che vengono da lì.

È un **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

**Stato:** 583 nodi, 607 archi di prerequisito, 80 rami, 23 aree in 6 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non è una difesa del liceo classico.** Che cosa il latino insegni davvero, e a chi, è una domanda aperta: vedi W3.3, W3.4 e, nella mappa della pedagogia, `ped:S3.6`.
- **Non riduce gli antichi a un modello.** Schiavitù, esclusione delle donne, violenza nei testi e usi politici del passato hanno i loro nodi (V1.4, S2.7, Q3.6, W2.5, W2.6).
- **Non ripete la filosofia antica**, che sta nell'area B della mappa di filosofia: qui i filosofi sono letti come scrittori e come persone di una città.
- **Non è un elenco completo di autori.** Ci sono quelli che si incontrano a scuola e quelli che servono a capire gli altri.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ≈ stesso tema · ⇄ tema vicino · ▸ tipo di contenuto · ⚖ stato delle prove
```

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica. Per la grammatica il livello 1 corrisponde al biennio del liceo classico o a un primo corso.
- **≈** stesso tema in un'altra mappa. **⇄** tema vicino: utile da confrontare, ma non la stessa cosa.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

**▸ Tipo di contenuto** (assegnato per ramo, quindi indicativo per il singolo nodo):

| Tipo | Significato | Nodi |
|---|---|---|
| `storia` | autori, opere, periodi, vicende | 288 |
| `descrizione` | come è fatta una lingua | 160 |
| `metodo` | come si studia, si legge, si lavora | 99 |
| `pratica` | usi, tecniche, situazioni concrete | 2 |
| `tradizione` | testi, riti e racconti di una tradizione | 21 |
| `teoria` | concetti, tecniche e saperi, con le loro critiche | 13 |

**⚖ Stato delle prove**, solo sui 19 nodi che riguardano un'affermazione controllabile con dati. Dove manca non significa "certo": significa che il nodo è un tema.

| Stato | Significato | Nodi |
|---|---|---|
| `replicata` | risultato ritrovato in più studi o gruppi di dati | 4 |
| `discussa` | risultati contrastanti o interpretazione aperta | 9 |
| `ridimensionata` | effetto reale, ma più piccolo o più limitato di quanto si racconta | 1 |
| `smentita in parte` | la versione popolare è sbagliata, resta un nucleo valido | 2 |
| `non confermata` | le verifiche non lo hanno ritrovato, oppure mancano prove adeguate | 2 |
| `smentita` | convinzione diffusa che le prove contraddicono | 1 |

**Ogni `⚖` ha almeno una fonte** (26 lavori), in [`fonti-prove.md`](fonti-prove.md) e `fonti-prove.json`; il validatore rifiuta un `⚖` senza fonte. Dei lavori è stato letto al massimo il riassunto, mai il testo intero. Per 5 nodi le fonti sostengono il giudizio solo in parte, e il file lo dice.

## Aree

| Gruppo | Aree (numero di nodi) |
|---|---|
| **Orientarsi e leggere** | [A](mappa-classica-A.md) Orientarsi nel mondo classico (23)<br>[B](mappa-classica-B.md) Scrivere e pronunciare (18)<br>[J](mappa-classica-J.md) Leggere e tradurre (26) |
| **Latino** | [C](mappa-classica-C.md) Latino: nomi e parole che si declinano (27)<br>[D](mappa-classica-D.md) Latino: il verbo (18)<br>[E](mappa-classica-E.md) Latino: la frase (31) |
| **Greco** | [F](mappa-classica-F.md) Greco: nomi e parole che si declinano (24)<br>[G](mappa-classica-G.md) Greco: il verbo (22)<br>[H](mappa-classica-H.md) Greco: la frase (26) |
| **Parole, storia, stile** | [I](mappa-classica-I.md) Parole (28)<br>[K](mappa-classica-K.md) Storia delle due lingue (20)<br>[L](mappa-classica-L.md) Verso, stile, persuasione (24) |
| **Letterature** | [M](mappa-classica-M.md) Letteratura greca: l'arcaismo (31)<br>[N](mappa-classica-N.md) Letteratura greca: l'età classica (33)<br>[O](mappa-classica-O.md) Letteratura greca: ellenismo ed età imperiale (20)<br>[P](mappa-classica-P.md) Letteratura latina: dalle origini a Cesare (20)<br>[Q](mappa-classica-Q.md) Letteratura latina: l'età di Augusto (28)<br>[R](mappa-classica-R.md) Letteratura latina: dall'impero alla tarda antichità (27) |
| **Civiltà ed eredità** | [S](mappa-classica-S.md) Storia greca (23)<br>[T](mappa-classica-T.md) Storia romana (29)<br>[U](mappa-classica-U.md) Religione e mito (21)<br>[V](mappa-classica-V.md) Vita, saperi, arti (40)<br>[W](mappa-classica-W.md) Trasmissione e fortuna (24) |

## Alberatura

**A Orientarsi nel mondo classico** (23 nodi): A1 Che cosa sono gli studi classici; A2 Tempo e spazio; A3 Fonti e strumenti.

**B Scrivere e pronunciare** (18 nodi): B1 Alfabeto greco; B2 Alfabeto latino; B3 Pronunce antiche e moderne.

**C Latino: nomi e parole che si declinano** (27 nodi): C1 Il sistema dei casi; C2 Declinazioni; C3 Aggettivi; C4 Pronomi.

**D Latino: il verbo** (18 nodi): D1 Impianto del verbo; D2 Forme; D3 Forme nominali del verbo.

**E Latino: la frase** (31 nodi): E1 Frase semplice; E2 Costrutti tipici; E3 Subordinate; E4 Periodo e varietà.

**F Greco: nomi e parole che si declinano** (24 nodi): F1 Basi; F2 Declinazioni; F3 Aggettivi e pronomi; F4 Particelle e preposizioni.

**G Greco: il verbo** (22 nodi): G1 Impianto; G2 Tempi; G3 Forme nominali.

**H Greco: la frase** (26 nodi): H1 Frase semplice; H2 Participio e infinito; H3 Subordinate e particella an; H4 Varietà e prosa.

**I Parole** (28 nodi): I1 Imparare il lessico; I2 Parole che spiegano un mondo; I3 Eredità nelle lingue moderne.

**J Leggere e tradurre** (26 nodi): J1 Capire un testo; J2 Tradurre; J3 Commentare; J4 Metodi per imparare.

**K Storia delle due lingue** (20 nodi): K1 Greco; K2 Latino; K3 Studiare la storia delle lingue.

**L Verso, stile, persuasione** (24 nodi): L1 Metrica; L2 Figure e stile; L3 Retorica.

**M Letteratura greca: l'arcaismo** (31 nodi): M1 Omero; M2 Esiodo e la poesia didascalica; M3 Lirica; M4 Prime prose e favole.

**N Letteratura greca: l'età classica** (33 nodi): N1 Tragedia; N2 Commedia; N3 Storiografia; N4 Oratoria; N5 Prosa filosofica.

**O Letteratura greca: ellenismo ed età imperiale** (20 nodi): O1 Alessandria; O2 Prosa ellenistica e imperiale; O3 Incontri con l'ebraismo e il cristianesimo.

**P Letteratura latina: dalle origini a Cesare** (20 nodi): P1 Origini e teatro; P2 Tarda repubblica; P3 Cicerone.

**Q Letteratura latina: l'età di Augusto** (28 nodi): Q1 Virgilio; Q2 Orazio; Q3 Elegia e Ovidio; Q4 Livio.

**R Letteratura latina: dall'impero alla tarda antichità** (27 nodi): R1 Prima età imperiale; R2 Autori cristiani; R3 Ultimi antichi.

**S Storia greca** (23 nodi): S1 Origini; S2 Arcaismo e classicità; S3 Ellenismo.

**T Storia romana** (29 nodi): T1 Dalle origini alla repubblica; T2 Crisi della repubblica; T3 Impero; T4 Tarda antichità.

**U Religione e mito** (21 nodi): U1 Mito; U2 Religione praticata.

**V Vita, saperi, arti** (40 nodi): V1 Vita quotidiana; V2 Diritto e istituzioni; V3 Arte e archeologia; V4 Scienza e tecnica; V5 Filosofie come scelte di vita.

**W Trasmissione e fortuna** (24 nodi): W1 Come i testi sono arrivati a noi; W2 Fortuna; W3 Che cosa resta di chi studia latino.

## Collegamenti con le altre mappe

502 collegamenti, contati il 25/12/2026. Il verso conta: la prima colonna dice da quali mappe arriva ciò che serve o aiuta a capire, la seconda verso quali mappe si va.

| Mappa | Serve o aiuta prima (⟵) | Si apre dopo (⟶) | Stesso tema (≈) | Tema vicino (⇄) |
|---|---|---|---|---|
| Linguistica | 12 | 6 | 21 | 57 |
| Filosofia |  |  | 9 | 66 |
| Sanscrito e pali |  | 1 | 1 | 58 |
| Storia | 15 |  |  | 7 |
| Letteratura | 15 |  | 1 | 3 |
| Studi contemplativi |  | 2 | 7 | 10 |
| Lingue sinotibetane |  |  |  | 18 |
| Informatica |  |  | 2 | 16 |
| Geografia, Terra, clima | 16 |  |  | 1 |
| Arte e immagine | 14 |  |  | 2 |
| Antropologia | 14 |  |  |  |
| Tecnica e vita pratica | 13 |  |  |  |
| Diritto e politica | 10 |  |  | 1 |
| Matematica | 9 |  | 1 | 1 |
| Religioni | 10 |  |  | 1 |
| Logica |  |  |  | 9 |
| Teatro e danza | 4 |  | 1 | 4 |
| Medicina | 8 |  |  |  |
| Chimica | 8 |  |  |  |
| Pedagogia |  |  | 1 | 6 |
| Fisica e astronomia | 6 |  |  |  |
| Economia | 6 |  |  |  |
| Musica | 4 |  |  | 1 |
| Biologia | 5 |  |  |  |
| Archivi e biblioteche |  |  |  | 5 |
| Etica |  |  |  | 5 |
| Psicologia |  |  | 1 | 4 |
| Fonti e spirito critico |  |  | 1 | 3 |

**Attenzione ai falsi amici.** "Aspetto" non è tempo (G1.3). "Tiranno", "classe", "virtù", "ozio", "persona" non vogliono dire ciò che dicono in italiano (I1.5, I2). "Religione" e "paganesimo" sono categorie nate dopo (U2.11). "Lirica" per un Greco era poesia cantata (M3.1).

## Verifica di copertura

Confronto a occhio, fatto il 24/12/2026:

| Fonte | Che cosa copre | Esito |
|---|---|---|
| Ambiti dell'Année philologique | autori e testi, letteratura, lingua, storia politica, economica e sociale, vita quotidiana, religione, diritto, filosofia, scienza e tecnica, storia degli studi, archeologia, epigrafia, numismatica, papirologia, paleografia | ogni ambito ha almeno un nodo; molto leggere numismatica (solo V1.9), paleografia (W1.4), economia (V1.9) |
| Indicazioni nazionali dei licei (2010), lingua e cultura latina e greca | morfosintassi, lessico, traduzione, autori fino alla tarda antichità | temi principali presenti |

**Programmi scolastici al 24/12/2026** (riguardano i nodi `ped:S3.4`–`S3.6` della mappa della pedagogia). Dal 2026/27 il latino può entrare nelle classi seconde e terze della scuola media come percorso opzionale (LEL, decreto 221 del 2025), se la scuola lo attiva. Per i licei le nuove Indicazioni risultano ancora uno schema di decreto. Da ricontrollare.

## Fonti

Le fonti dei segni `⚖` sono in [`fonti-prove.md`](fonti-prove.md). Qui sotto quelle usate per la struttura.

- Année philologique, ambiti: <https://www.library.nd.edu/databases/a24d4494-428b-4cc3-9866-cfeb0cfff2d2>
- Indicazioni nazionali 2010, liceo classico: <https://it.wikisource.org/wiki/D.M._7_ottobre_2010,_n._211/Liceo_Classico>
- Latino alle medie: circolare ministeriale del 12/3/2026: <https://m.flcgil.it/files/pdf/20260312/circolare-ministeriale-1312-del-12-marzo-2026-indicazioni-nazionali-curricolo-scuola-infanzia-e-primo-ciclo.pdf>; sintesi: <https://www.informazionescuola.it/latino-alle-medie-2026-27-opzionale-chi-lo-attiva-chi-lo-insegna/>
- Parole più frequenti (I1.1): elenchi di 1000 parole latine e 500 greche del Dickinson College: <https://dcc.dickinson.edu/node/3573>; quanto coprono di un testo: <https://blogs.dickinson.edu/dcc/2016/01/12/how-far-will-core-vocabulary-get-you/>
- Papiri di Ercolano (W1.3): primo rotolo chiuso letto per intero, giugno 2026, testo non ancora rivisto da altri studiosi: <https://arxiv.org/html/2606.29085v1>

Titoli, livelli e prerequisiti vengono in gran parte da conoscenza generale di Claude, non da un manuale: vanno rivisti.

## Prossimi passi

1. Revisione umana, meglio con un collega di lettere classiche: prima C–H (grammatica) e J, poi le letterature.
2. Confrontare C–H con l'indice di una grammatica in uso e M–R con quello di una storia letteraria.
3. Ricontrollare i livelli quando usciranno le nuove Indicazioni per i licei.
4. Rafforzare numismatica, paleografia, economia antica, medicina.

## Registro modifiche

- **v0.4.0 (26/12/2026)**: **Spiegazioni di greco e latino** (583), con i testi originali di Perseus, due grammatiche libere e gli studi già indicati per i giudizi sulle prove. `CITATION.cff` per citare il progetto; istruzioni per riprendere da un altro account e per il DOI in `CONTRIBUIRE.md`.
- **v0.3.2 (25/12/2026)**: i legami con l'etica puntano alla nuova mappa `etica/`. Nodi e codici invariati.
- **v0.3.1 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 9 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.3.0 (24/12/2026)**: 23 nodi nuovi in coda ai rami che avevano pochi argomenti, scelti rileggendo ogni ramo con meno di sei nodi e scartando ciò che la mappa, o un'altra, aveva già. Codici esistenti invariati.
- **v0.2.0 (24/12/2026)**: tolti i rami W4, W5, sette nodi di W3, B3.5 e L3.9 (26 nodi): programmi, laboratori, percorsi. Restano W3.3 e W3.4, che sono domande di ricerca. L'area W si chiama ora "Trasmissione e fortuna". Collegamenti che ora hanno un verso (`⟶`, aiuta a capire) verso altre mappe principali; livelli intesi come difficoltà. Codici tolti in `../id-ritirati.json`.
- **v0.1.1 (24/12/2026)**: controllo dei contenuti: 3 archi di prerequisito in più (erano impliciti); 3 collegamenti passati da `≈` (stesso tema) a `⇄` (tema vicino). Nessun nodo aggiunto, tolto o rinumerato.
- **v0.1.0 (24/12/2026)**: prima stesura: 23 aree, 586 nodi, 241 collegamenti con le altre mappe, una o più fonti per ciascuno dei 19 giudizi sulle prove.
