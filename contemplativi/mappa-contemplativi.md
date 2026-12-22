# Mappa degli studi contemplativi: documento madre

**Versione:** 0.1.0 (prima stesura completa) · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `contemplativi/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Una mappa delle tradizioni e delle pratiche contemplative, e di ciò che si studia su di esse, come **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

**Stato:** 1048 nodi, 1203 archi di prerequisito, 108 rami, 23 aree in 6 gruppi. 578 nodi descrivono tradizioni, scuole, maestri e movimenti. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

**Scelta di impianto.** Si parte dalle pratiche e dal metodo (aree A e B), poi vengono le tradizioni ordinate per area storica, infine stati, ricerca, rischi e didattica. In questo modo si può entrare da una tradizione oppure da una pratica comune a molte.

## Che cosa la mappa non è

- **Non è un manuale di pratica.** Un prerequisito indica l'ordine per *capire* un argomento, non un'autorizzazione a praticarlo. Le pratiche intense (ritenzioni del respiro, digiuni, ritiri al buio, sostanze) sono descritte come fatti storici e culturali e hanno come prerequisito i nodi sulla sicurezza (V1).
- **Non è una graduatoria.** Il livello misura la difficoltà di studio, non il valore o la profondità di una tradizione.
- **Non sostiene le dottrine che descrive.** Il tipo `dottrina` serve proprio a segnalarlo.
- **Non è completa.** Le tradizioni viventi sono molte di più, e per i popoli indigeni la mappa si ferma al contesto pubblico: ciò che una comunità considera riservato resta fuori (nodo R1.4).

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ≈ stesso tema · ⇄ tema vicino · ◇ discipline da collegare · ▸ tipo di contenuto
```

- **Livelli:** `[1]` primo biennio, `[2]` triennio, `[3]` università, `[4]` specialistico.
- **≈** lo stesso tema in un'altra mappa (`log:V2.7`). **⇄** un tema vicino: utile da confrontare, ma non la stessa cosa.
- **◇** disciplina con cui il nodo va collegato quando avrà una mappa: `lin`, `psi`, `fil`.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.
- **▸ tipo di contenuto**, uno per nodo, assegnato per ramo (quindi indicativo per il singolo nodo):

| Tipo | Significato | Nodi |
|---|---|---|
| `metodo` | come si studia, si confronta, si insegna; sicurezza | 98 |
| `storia` | fatti e testi documentati | 52 |
| `dottrina` | che cosa afferma una tradizione: la mappa lo descrive, non lo sostiene | 78 |
| `pratica` | che cosa si fa | 171 |
| `tradizione` | scuole, maestri, movimenti | 578 |
| `ricerca` | risultati e dibattiti scientifici, sempre provvisori | 71 |

## Aree

| Gruppo | Aree (numero di nodi) |
|---|---|
| **Basi, ricerca, vita quotidiana** | [A](mappa-contemplativi-A.md) Orientarsi: che cos'è la contemplazione (33)<br>[B](mappa-contemplativi-B.md) Famiglie di pratiche (58)<br>[T](mappa-contemplativi-T.md) Stati, esperienza, sé (38)<br>[U](mappa-contemplativi-U.md) Scienza contemplativa (46)<br>[V](mappa-contemplativi-V.md) Rischi, etica, società (33)<br>[W](mappa-contemplativi-W.md) Didattica e vita quotidiana (35) |
| **Vie dell'India** | [C](mappa-contemplativi-C.md) Veda, Upaniṣad, Yoga (66)<br>[D](mappa-contemplativi-D.md) Śaiva, Śākta, Vaiṣṇava, bhakti (55)<br>[E](mappa-contemplativi-E.md) Jainismo, Sikh e altre vie dell'Asia meridionale (26) |
| **Buddhismi** | [F](mappa-contemplativi-F.md) Buddhismo antico e Theravāda (55)<br>[G](mappa-contemplativi-G.md) Mahāyāna: idee e scuole (35)<br>[H](mappa-contemplativi-H.md) Vajrayāna e mondo himalayano (46)<br>[I](mappa-contemplativi-I.md) Buddhismo dell'Asia orientale (63) |
| **Cina, Giappone, corpo** | [J](mappa-contemplativi-J.md) Daoismo (31)<br>[K](mappa-contemplativi-K.md) Confucianesimo, Shintō e altre vie dell'Asia (27)<br>[L](mappa-contemplativi-L.md) Arti del corpo (46) |
| **Mediterraneo e monoteismi** | [M](mappa-contemplativi-M.md) Antichità greco-romana e tarda antichità (31)<br>[N](mappa-contemplativi-N.md) Ebraismo (44)<br>[O](mappa-contemplativi-O.md) Cristianesimo orientale (36)<br>[P](mappa-contemplativi-P.md) Cristianesimo occidentale (70)<br>[Q](mappa-contemplativi-Q.md) Islam e sufismo (64) |
| **Popoli e presente** | [R](mappa-contemplativi-R.md) Popoli indigeni, Africa, Americhe, Oceania (53)<br>[S](mappa-contemplativi-S.md) Contemplazione moderna e secolare (57) |

## Alberatura

**A Orientarsi: che cos'è la contemplazione** (33 nodi): A1 Parole e definizioni; A2 Il campo degli studi contemplativi; A3 Dibattiti di metodo; A4 Distinguere le affermazioni.

**B Famiglie di pratiche** (58 nodi): B1 Classificare le pratiche; B2 Attenzione e quiete; B3 Osservazione e indagine; B4 Cuore e relazione; B5 Parola, suono, immagine; B6 Corpo e respiro; B7 Tempi e luoghi.

**C Veda, Upaniṣad, Yoga** (66 nodi): C1 Radici vediche; C2 Yoga classico; C3 Bhagavad Gītā e vie; C4 Vedānta; C5 Haṭha yoga; C6 Yoga moderno.

**D Śaiva, Śākta, Vaiṣṇava, bhakti** (55 nodi): D1 Tantra; D2 Śivaismi; D3 Śākta; D4 Vaiṣṇava e bhakti; D5 Sant e correnti senza immagine; D6 Maestri e movimenti moderni.

**E Jainismo, Sikh e altre vie dell'Asia meridionale** (26 nodi): E1 Jainismo; E2 Sikh; E3 Altre tradizioni.

**F Buddhismo antico e Theravāda** (55 nodi): F1 Il Buddha e l'insegnamento; F2 Testi e scuole antiche; F3 Pratiche dei testi pāli; F4 Visuddhimagga e mappe; F5 Theravāda moderno.

**G Mahāyāna: idee e scuole** (35 nodi): G1 L'ideale del bodhisattva; G2 Vacuità; G3 Yogācāra e mente; G4 Sūtra e scuole.

**H Vajrayāna e mondo himalayano** (46 nodi): H1 Fondamenti; H2 Scuole tibetane; H3 Pratiche; H4 In Occidente.

**I Buddhismo dell'Asia orientale** (63 nodi): I1 Cina; I2 Giappone; I3 Zen; I4 Arti dello Zen; I5 Corea e Vietnam.

**J Daoismo** (31 nodi): J1 Testi classici; J2 Daoismo religioso; J3 Pratiche.

**K Confucianesimo, Shintō e altre vie dell'Asia** (27 nodi): K1 Confucianesimo; K2 Giappone; K3 Altre tradizioni.

**L Arti del corpo** (46 nodi): L1 Arti interne cinesi; L2 Qigong; L3 Arti marziali e contemplazione; L4 Danza e movimento; L5 Metodi somatici.

**M Antichità greco-romana e tarda antichità** (31 nodi): M1 Filosofia come modo di vivere; M2 Stoicismo; M3 Neoplatonismo; M4 Misteri, gnosi, ermetismo.

**N Ebraismo** (44 nodi): N1 Basi; N2 Mistica antica e medievale; N3 Safed e dopo; N4 Ḥasidismo e Musar; N5 Oggi.

**O Cristianesimo orientale** (36 nodi): O1 Origini; O2 Bisanzio e Slavia; O3 Chiese orientali.

**P Cristianesimo occidentale** (70 nodi): P1 Monachesimo latino; P2 Medioevo; P3 Età moderna; P4 Riforma e correnti; P5 Novecento e oggi.

**Q Islam e sufismo** (64 nodi): Q1 Radici; Q2 Formazione del sufismo; Q3 Poesia; Q4 Pratiche; Q5 Confraternite; Q6 Altre correnti, religioni vicine, oggi.

**R Popoli indigeni, Africa, Americhe, Oceania** (53 nodi): R1 Come avvicinarsi; R2 Asia settentrionale, Artico, Europa del Nord; R3 Americhe; R4 Africa e diaspora; R5 Europa popolare; R6 Oceania; R7 Iran e Vicino Oriente antico.

**S Contemplazione moderna e secolare** (57 nodi): S1 Mindfulness; S2 Psicologia e contemplazione; S3 Esoterismi e nuovi movimenti; S4 Natura, arte, tecnologia; S5 Contemplazione e azione.

**T Stati, esperienza, sé** (38 nodi): T1 Descrivere l'esperienza; T2 Attenzione, tempo, corpo; T3 Sé e non sé; T4 Stati non ordinari; T5 Emozioni e trasformazione.

**U Scienza contemplativa** (46 nodi): U1 Fare ricerca; U2 Neuroscienze; U3 Mente e comportamento; U4 Salute; U5 Età evolutiva e scuola.

**V Rischi, etica, società** (33 nodi): V1 Sicurezza; V2 Etica della pratica; V3 Potere e comunità; V4 Economia, politica, cultura.

**W Didattica e vita quotidiana** (35 nodi): W1 Pedagogia contemplativa; W2 A scuola; W3 Costruire una pratica; W4 Risorse.

## Collegamenti con le altre discipline

| Verso | Stesso tema (≈) | Tema vicino (⇄) | Da collegare (◇) |
|---|---|---|---|
| Logica | 41 | 60 | |
| Informatica | 1 | 21 | |
| Psicologia | | | 263 |
| Filosofia | | | 247 |
| Linguistica | | | 94 |

La mappa della logica aveva 79 nodi in attesa di questa mappa: 67 ora puntano a un nodo preciso, 12 restano da collegare (`log:A6.2`, `log:A6.3`, `log:B2.9`, `log:B5.6`, `log:E2.5`, `log:I5.13`, `log:J3.3`, `log:N1.2`, `log:N5.3`, `log:S2.2`, `log:S2.11`, `log:V1.1`).

## Cautele di contenuto

- **Confronti.** Le mete delle tradizioni (unione, comunione, non dualità, isolamento della coscienza, estinzione) non coincidono. Il nodo T3.3 le tiene distinte; il dibattito tra perennialisti e costruttivisti è in A3.
- **Ricerca.** Gli effetti medi della mindfulness sono in genere più piccoli quando il gruppo di controllo fa un'attività equivalente. A scuola una rassegna di sei meta-analisi (2026) trova effetti molto piccoli su benessere, mindfulness e ansia, e nessuno sulla depressione.
- **Effetti spiacevoli.** Una revisione sistematica del 2020 stima l'8,3% di eventi avversi in tutto, ma il 3,7% negli studi sperimentali e il 33,2% in quelli osservazionali: il numero dipende molto da come si chiede.
- **Abusi e controversie.** Per alcuni gruppi il titolo del nodo segnala storia *e* controversie: chi sviluppa quei nodi deve citare fonti verificabili, comprese le posizioni dei gruppi stessi.
- **Religioni autonome.** La fede bahá'í, gli Yarsan e gli Yazidi sono nell'area Q solo per vicinanza storica: sono religioni distinte dall'islam.
- **Date e attribuzioni.** Molti fondatori sono figure in parte leggendarie. Il titolo del nodo indica il tema, non garantisce la storicità.

## Verifica di copertura

Confronto con tre fonti. Un controllo del genere dice che i grandi temi ci sono, non che ci sono tutte le tradizioni.

**The Oxford Handbook of Meditation (2021), 43 capitoli.** Ogni capitolo ha almeno un nodo. Mancavano, e sono stati aggiunti: malattia da meditazione (I1.17), differenze individuali (U3.11), rilassamento (U3.10), carcere (V4.10), dati demografici (V4.11), fenomeni eccezionali e parapsicologia (U1.10).

**Routledge Handbook of Yoga and Meditation Studies (2021), 34 capitoli.** Ogni capitolo ha almeno un nodo. Aggiunti: yoga in America Latina, Africa e Sud-est asiatico (C6.17), etnografia (A2.9).

**Matko e Sedlmeier (2019), 20 tecniche in 7 gruppi.** Tutte presenti nell'area B, con un'eccezione voluta: la concentrazione sui centri energetici è trattata nelle tradizioni che la insegnano (C5.8, J3.5, Q4.7).

**Non verificato con una fonte sistematica:** popoli indigeni e religioni africane (R), Asia orientale non buddhista (K), chiese orientali (O3), maestri e movimenti moderni (D6, S3). Gli elenchi di queste parti vengono da conoscenza generale e vanno controllati da chi le conosce.

## Fonti

- Oxford Handbook of Meditation, indice: <https://www.akademika.no/humaniora/filosofi/oxford-handbook-meditation/9780198808640>
- Routledge Handbook of Yoga and Meditation Studies, indice: <https://routledge.com/Routledge-Handbook-of-Yoga-and-Meditation-Studies/Newcombe-OBrien-Kop/p/book/9780367557164>
- Famiglie di meditazione: Dahl, Lutz, Davidson 2015, <https://pmc.ncbi.nlm.nih.gov/articles/PMC4595910>
- Classificazione empirica delle tecniche: Matko, Sedlmeier 2019, <https://pmc.ncbi.nlm.nih.gov/articles/6803504>
- Albero delle pratiche contemplative (CMind): <https://www.contemplativemind.org/practices/tree>. L'immagine è protetta: la mappa ne cita l'esistenza e non la riproduce.
- Studi contemplativi come campo (Brown University): <https://contemplative-studies.brown.edu/about/history>
- Eventi avversi: Farias e altri 2020, <https://pubmed.ncbi.nlm.nih.gov/32820538/>; Varieties of Contemplative Experience, <https://pmc.ncbi.nlm.nih.gov/articles/PMC5443484>
- Mindfulness a scuola: rassegna di meta-analisi 2026, <https://link.springer.com/article/10.1007/s12671-026-02809-7>; studio MYRIAD e rianalisi, <https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11210347/>
- Pratiche africane: Draper-Clarke, Green 2024, <https://doi.org/10.15212/CAET/2024/10/19>. Dadirri: <https://www.mdpi.com/2077-1444/15/2/182>
- Popoli indigeni e ricerca: Mind and Life Institute, <https://www.mindandlife.org/insight/why-we-need-indigenous-wisdom>

## Prossimi passi

1. Revisione umana, a partire dalle aree che l'autore conosce di persona: C (yoga), L (arti del corpo), poi A, B, V, W.
2. Far leggere O, Q, R, N a chi conosce quelle tradizioni.
3. Tipo di contenuto nodo per nodo, dove quello del ramo non è adatto.
4. Mappa della psicologia: è la disciplina con più agganci (263).

## Registro modifiche

- **v0.1.0 (22/12/2026)**: prima stesura: 23 aree, 1048 nodi, tipo di contenuto, ponti con logica e informatica, confronto con tre fonti.
