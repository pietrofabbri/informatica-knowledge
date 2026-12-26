# Mappa degli studi contemplativi: documento madre

**Versione:** 0.5.0 (solo conoscenza) · **Data:** 26/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `contemplativi/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Una mappa delle tradizioni e delle pratiche contemplative, e di ciò che si studia su di esse, come **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

**Stato:** 1303 nodi, 1495 archi di prerequisito, 138 rami, 23 aree in 6 gruppi. 581 nodi descrivono tradizioni, scuole, maestri e movimenti. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

**Due metà.** I nodi di tipo `tradizione` e le aree C–R descrivono le tradizioni. Le aree A, B, T, U, V, W e i rami S4–S9, L4–L7 raccolgono ciò che non dipende da una tradizione: concetti, tipi di pratica, stati, ricerca, etica, arti, natura, tecnologia, scuola, lavoro. Chi non è interessato alle religioni può usare solo questa parte.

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

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica.
- **≈** lo stesso tema in un'altra mappa (`log:V2.7`). **⇄** un tema vicino: utile da confrontare, ma non la stessa cosa.
- **◇** disciplina con cui il nodo va collegato quando avrà una mappa: `lin`, `psi`, `fil`.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.
- **▸ tipo di contenuto**, uno per nodo, assegnato per ramo (quindi indicativo per il singolo nodo):

| Tipo | Significato | Nodi |
|---|---|---|
| `metodo` | come si studia, si confronta, si insegna; sicurezza | 144 |
| `storia` | fatti e testi documentati | 71 |
| `dottrina` | che cosa afferma una tradizione: la mappa lo descrive, non lo sostiene | 105 |
| `pratica` | che cosa si fa | 225 |
| `tradizione` | scuole, maestri, movimenti | 581 |
| `ricerca` | risultati e dibattiti scientifici, sempre provvisori | 177 |

## Aree

| Gruppo | Aree (numero di nodi) |
|---|---|
| **Basi, ricerca, vita quotidiana** | [A](mappa-contemplativi-A.md) Orientarsi: che cos'è la contemplazione (65)<br>[B](mappa-contemplativi-B.md) Famiglie di pratiche (92)<br>[T](mappa-contemplativi-T.md) Stati, esperienza, sé (79)<br>[U](mappa-contemplativi-U.md) Scienza contemplativa (86)<br>[V](mappa-contemplativi-V.md) Rischi, etica, società (72)<br>[W](mappa-contemplativi-W.md) Pratica e vita (44) |
| **Vie dell'India** | [C](mappa-contemplativi-C.md) Veda, Upaniṣad, Yoga (68)<br>[D](mappa-contemplativi-D.md) Śaiva, Śākta, Vaiṣṇava, bhakti (55)<br>[E](mappa-contemplativi-E.md) Jainismo, Sikh e altre vie dell'Asia meridionale (26) |
| **Buddhismi** | [F](mappa-contemplativi-F.md) Buddhismo antico e Theravāda (55)<br>[G](mappa-contemplativi-G.md) Mahāyāna: idee e scuole (35)<br>[H](mappa-contemplativi-H.md) Vajrayāna e mondo himalayano (46)<br>[I](mappa-contemplativi-I.md) Buddhismo dell'Asia orientale (63) |
| **Cina, Giappone, corpo** | [J](mappa-contemplativi-J.md) Daoismo (31)<br>[K](mappa-contemplativi-K.md) Confucianesimo, Shintō e altre vie dell'Asia (27)<br>[L](mappa-contemplativi-L.md) Arti del corpo (64) |
| **Mediterraneo e monoteismi** | [M](mappa-contemplativi-M.md) Antichità greco-romana e tarda antichità (33)<br>[N](mappa-contemplativi-N.md) Ebraismo (44)<br>[O](mappa-contemplativi-O.md) Cristianesimo orientale (36)<br>[P](mappa-contemplativi-P.md) Cristianesimo occidentale (70)<br>[Q](mappa-contemplativi-Q.md) Islam e sufismo (64) |
| **Popoli e presente** | [R](mappa-contemplativi-R.md) Popoli indigeni, Africa, Americhe, Oceania (54)<br>[S](mappa-contemplativi-S.md) Contemplazione moderna e secolare (94) |

## Alberatura

**A Orientarsi: che cos'è la contemplazione** (65 nodi): A1 Parole e definizioni; A2 Il campo degli studi contemplativi; A3 Dibattiti di metodo; A4 Distinguere le affermazioni; A5 Filosofia della contemplazione; A6 Contemplare fuori dalle religioni: storia di un'idea; A7 Vocabolario comune.

**B Famiglie di pratiche** (92 nodi): B1 Classificare le pratiche; B2 Attenzione e quiete; B3 Osservazione e indagine; B4 Cuore e relazione; B5 Parola, suono, immagine; B6 Corpo e respiro; B7 Tempi e luoghi; B8 Silenzio e solitudine; B9 Contemplazione spontanea; B10 Anatomia di una pratica; B11 Contemplare idee, forme, conoscenza.

**C Veda, Upaniṣad, Yoga** (68 nodi): C1 Radici vediche; C2 Yoga classico; C3 Bhagavad Gītā e vie; C4 Vedānta; C5 Haṭha yoga; C6 Yoga moderno.

**D Śaiva, Śākta, Vaiṣṇava, bhakti** (55 nodi): D1 Tantra; D2 Śivaismi; D3 Śākta; D4 Vaiṣṇava e bhakti; D5 Sant e correnti senza immagine; D6 Maestri e movimenti moderni.

**E Jainismo, Sikh e altre vie dell'Asia meridionale** (26 nodi): E1 Jainismo; E2 Sikh; E3 Altre tradizioni.

**F Buddhismo antico e Theravāda** (55 nodi): F1 Il Buddha e l'insegnamento; F2 Testi e scuole antiche; F3 Pratiche dei testi pāli; F4 Visuddhimagga e mappe; F5 Theravāda moderno.

**G Mahāyāna: idee e scuole** (35 nodi): G1 L'ideale del bodhisattva; G2 Vacuità; G3 Yogācāra e mente; G4 Sūtra e scuole.

**H Vajrayāna e mondo himalayano** (46 nodi): H1 Fondamenti; H2 Scuole tibetane; H3 Pratiche; H4 In Occidente.

**I Buddhismo dell'Asia orientale** (63 nodi): I1 Cina; I2 Giappone; I3 Zen; I4 Arti dello Zen; I5 Corea e Vietnam.

**J Daoismo** (31 nodi): J1 Testi classici; J2 Daoismo religioso; J3 Pratiche.

**K Confucianesimo, Shintō e altre vie dell'Asia** (27 nodi): K1 Confucianesimo; K2 Giappone; K3 Altre tradizioni.

**L Arti del corpo** (64 nodi): L1 Arti interne cinesi; L2 Qigong; L3 Arti marziali e contemplazione; L4 Danza e movimento; L5 Metodi somatici; L6 Corpo che contempla: anatomia e fisiologia; L7 Movimento quotidiano e sport.

**M Antichità greco-romana e tarda antichità** (33 nodi): M1 Filosofia come modo di vivere; M2 Stoicismo; M3 Neoplatonismo; M4 Misteri, gnosi, ermetismo.

**N Ebraismo** (44 nodi): N1 Basi; N2 Mistica antica e medievale; N3 Safed e dopo; N4 Ḥasidismo e Musar; N5 Oggi.

**O Cristianesimo orientale** (36 nodi): O1 Origini; O2 Bisanzio e Slavia; O3 Chiese orientali.

**P Cristianesimo occidentale** (70 nodi): P1 Monachesimo latino; P2 Medioevo; P3 Età moderna; P4 Riforma e correnti; P5 Novecento e oggi.

**Q Islam e sufismo** (64 nodi): Q1 Radici; Q2 Formazione del sufismo; Q3 Poesia; Q4 Pratiche; Q5 Confraternite; Q6 Altre correnti, religioni vicine, oggi.

**R Popoli indigeni, Africa, Americhe, Oceania** (54 nodi): R1 Come avvicinarsi; R2 Asia settentrionale, Artico, Europa del Nord; R3 Americhe; R4 Africa e diaspora; R5 Europa popolare; R6 Oceania; R7 Iran e Vicino Oriente antico.

**S Contemplazione moderna e secolare** (94 nodi): S1 Mindfulness; S2 Psicologia e contemplazione; S3 Esoterismi e nuovi movimenti; S4 Natura, arte, tecnologia; S5 Contemplazione e azione; S6 Arti contemplative oltre le tradizioni; S7 Natura ed ecologia contemplativa; S8 Architettura, luoghi, città; S9 Tecnologia contemplativa.

**T Stati, esperienza, sé** (79 nodi): T1 Descrivere l'esperienza; T2 Attenzione, tempo, corpo; T3 Sé e non sé; T4 Stati non ordinari; T5 Emozioni e trasformazione; T6 Coscienza: teorie e problemi; T7 Lo sviluppo nel tempo; T8 Sonno, sogno, soglie; T9 Tra persone; T10 Emozioni contemplative.

**U Scienza contemplativa** (86 nodi): U1 Fare ricerca; U2 Neuroscienze; U3 Mente e comportamento; U4 Salute; U5 Età evolutiva e scuola; U6 Biologia della contemplazione; U7 Modelli formali e computazionali; U8 Dati, strumenti, ricerca aperta; U9 Ricerca su silenzio, solitudine, natura; U10 Contesti clinici: uso e limiti.

**V Rischi, etica, società** (72 nodi): V1 Sicurezza; V2 Etica della pratica; V3 Potere e comunità; V4 Economia, politica, cultura; V5 Professioni, norme, istituzioni; V6 Etica della ricerca e della tecnologia; V7 Corpi, differenze, accessibilità; V8 Sociologia e politica dell'attenzione; V9 Grandi domande.

**W Pratica e vita** (44 nodi): W1 Pedagogia contemplativa; W3 Costruire una pratica; W4 Risorse; W7 Età della vita; W8 Lavoro e professioni; W9 Questioni aperte.

## Collegamenti con le altre discipline

1636 collegamenti, contati il 24/12/2026. Il verso conta: la prima colonna dice da quali mappe arriva ciò che serve o aiuta a capire, la seconda verso quali mappe si va.

| Mappa | Serve o aiuta prima (⟵) | Si apre dopo (⟶) | Stesso tema (≈) | Tema vicino (⇄) |
|---|---|---|---|---|
| Psicologia | 61 |  | 76 | 312 |
| Filosofia | 43 |  | 162 | 125 |
| Linguistica | 10 |  | 33 | 137 |
| Logica |  |  | 30 | 95 |
| Informatica |  |  |  | 62 |
| Sanscrito e pali | 14 |  | 20 | 26 |
| Religioni | 53 |  |  | 6 |
| Medicina | 58 |  |  |  |
| Antropologia | 39 |  |  | 3 |
| Lingue sinotibetane | 11 |  | 8 | 21 |
| Storia | 40 |  |  |  |
| Arte e immagine | 32 |  |  | 4 |
| Musica | 25 |  |  | 6 |
| Greco e latino | 2 |  | 7 | 10 |
| Teatro e danza | 10 |  |  | 6 |
| Diritto e politica | 15 |  |  |  |
| Sociologia | 13 |  |  | 1 |
| Tecnica e vita pratica | 12 |  |  | 1 |
| Economia | 7 |  |  |  |
| Pedagogia |  |  |  | 7 |
| Letteratura | 6 |  |  | 1 |
| Geografia, Terra, clima | 6 |  |  | 1 |
| Fisica e astronomia | 5 |  |  |  |
| Biologia | 4 |  |  |  |
| Fonti e spirito critico |  |  | 2 | 2 |
| Matematica | 4 |  |  |  |
| Chimica | 2 |  |  |  |

La mappa della logica aveva 79 nodi in attesa di questa mappa: 69 ora puntano a un nodo preciso, 10 restano da collegare (`log:A6.2`, `log:A6.3`, `log:B2.9`, `log:E2.5`, `log:I5.13`, `log:N1.2`, `log:N5.3`, `log:S2.2`, `log:S2.11`, `log:V1.1`).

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

**Handbook on the Philosophy of Meditation (Routledge 2022), 27 capitoli in sei parti.** Le sei parti (filosofia, epistemologia, metafisica, valori, fenomenologia, tradizioni greco-romane e giudaico-cristiane) hanno nodi corrispondenti in A5, T1, T3, T6, V2, V9, M–P. Il confronto è per parti, non per singolo capitolo.

**Vieten e altri 2018, direzioni future della ricerca.** I temi indicati come trascurati (gruppi e relazioni, esperienze mistiche, difficoltà, fenomeni anomali, sviluppo nel tempo) sono in T9, T4, V1, U1.10, T7.

**Non verificato con una fonte sistematica:** rami nuovi su arti, architettura, sport, lavoro ed età della vita (S6, S8, L7, W7, W8); popoli indigeni e religioni africane (R), Asia orientale non buddhista (K), chiese orientali (O3), maestri e movimenti moderni (D6, S3). Gli elenchi di queste parti vengono da conoscenza generale e vanno controllati da chi le conosce.

## Fonti

- Oxford Handbook of Meditation, indice: <https://www.akademika.no/humaniora/filosofi/oxford-handbook-meditation/9780198808640>
- Routledge Handbook of Yoga and Meditation Studies, indice: <https://routledge.com/Routledge-Handbook-of-Yoga-and-Meditation-Studies/Newcombe-OBrien-Kop/p/book/9780367557164>
- Famiglie di meditazione: Dahl, Lutz, Davidson 2015, <https://pmc.ncbi.nlm.nih.gov/articles/PMC4595910>
- Classificazione empirica delle tecniche: Matko, Sedlmeier 2019, <https://pmc.ncbi.nlm.nih.gov/articles/6803504>
- Albero delle pratiche contemplative (CMind): <https://www.contemplativemind.org/practices/tree>. L'immagine è protetta: la mappa ne cita l'esistenza e non la riproduce.
- Studi contemplativi come campo (Brown University): <https://contemplative-studies.brown.edu/about/history>
- Eventi avversi: Farias e altri 2020, <https://pubmed.ncbi.nlm.nih.gov/32820538/>; Varieties of Contemplative Experience, <https://pmc.ncbi.nlm.nih.gov/articles/PMC5443484>
- Mindfulness a scuola: rassegna di meta-analisi 2026, <https://link.springer.com/article/10.1007/s12671-026-02809-7>; studio MYRIAD e rianalisi, <https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11210347/>
- Filosofia della meditazione: <https://routledge.com/Routledge-Handbook-on-the-Philosophy-of-Meditation/Repetti/p/book/9780367649746>
- Direzioni future della ricerca: Vieten e altri 2018, <https://pmc.ncbi.nlm.nih.gov/articles/PMC6221271>
- Modelli computazionali della meditazione avanzata: Tal e altri 2026, <https://pubmed.ncbi.nlm.nih.gov/41475512/>
- Stupore e salute: Monroy, Keltner, <https://pmc.ncbi.nlm.nih.gov/articles/PMC10018061/>
- Silenzio: <https://pmc.ncbi.nlm.nih.gov/articles/PMC8076544>; effetti sul sistema nervoso autonomo, <https://pubmed.ncbi.nlm.nih.gov/37714570/>
- Ecologia contemplativa: <https://texts.mandala.library.virginia.edu/node/67720>
- Tecnologie contemplative: University of Virginia, <https://csc.virginia.edu/research/circl>
- Pratiche africane: Draper-Clarke, Green 2024, <https://doi.org/10.15212/CAET/2024/10/19>. Dadirri: <https://www.mdpi.com/2077-1444/15/2/182>
- Popoli indigeni e ricerca: Mind and Life Institute, <https://www.mindandlife.org/insight/why-we-need-indigenous-wisdom>

## Prossimi passi

1. Revisione umana, a partire dalle aree che l'autore conosce di persona: C (yoga), L (arti del corpo), poi A, B, V, W.
2. Far leggere O, Q, R, N a chi conosce quelle tradizioni.
3. Tipo di contenuto nodo per nodo, dove quello del ramo non è adatto.
4. Rileggere i 32 nodi ancora in attesa di un collegamento con la psicologia.

## Registro modifiche

- **v0.5.0 (26/12/2026)**: **Spiegazioni degli studi contemplativi** (1.303): tradizioni, pratiche, arti del corpo, ricerca scientifica, sicurezza ed etica. Per gli effetti sulla salute le fonti sono schede di enti pubblici e studi di cui si è letto il riassunto.
- **v0.4.1 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 22 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.4.0 (24/12/2026)**: 7 nodi nuovi in coda ai rami che avevano pochi argomenti, scelti rileggendo ogni ramo con meno di sei nodi e scartando ciò che la mappa, o un'altra, aveva già. Codici esistenti invariati.
- **v0.3.0 (24/12/2026)**: tolti i rami W2, W5, W6 e i nodi W1.5–W1.8, W9.7, S8.6, U8.8 (37 nodi): proposte da portare in classe. Restano la pedagogia contemplativa e le reti come fenomeni da studiare (W1.1–W1.4, W1.9). L'area W si chiama ora "Pratica e vita". Collegamenti che ora hanno un verso (`⟶`, aiuta a capire) verso altre mappe principali; livelli intesi come difficoltà. Codici tolti in `../id-ritirati.json`.
- **v0.2.4 (24/12/2026)**: controllo dei contenuti: 4 archi di prerequisito in più (erano impliciti); 7 collegamenti passati da `≈` (stesso tema) a `⇄` (tema vicino). Nessun nodo aggiunto, tolto o rinumerato.
- **v0.2.3 (24/12/2026)**: 341 collegamenti con la nuova mappa della filosofia; tolti gli agganci `◇ fil` ora sostituiti. Nodi, livelli e prerequisiti invariati.
- **v0.2.2 (23/12/2026)**: 186 collegamenti con la nuova mappa della linguistica; tolti gli agganci `◇ lin` ora sostituiti. Nodi, livelli e prerequisiti invariati.
- **v0.2.1 (22/12/2026)**: 406 nodi collegati alla nuova mappa della psicologia (464 collegamenti). Nodi e prerequisiti invariati.
- **v0.2.0 (22/12/2026)**: 285 nodi in 33 rami nuovi, non legati a una tradizione (A5–A7, B8–B11, L6–L7, S6–S9, T6–T10, U6–U10, V5–V9, W5–W9); 77 collegamenti in più con logica e informatica. Nodi esistenti, livelli e ID invariati.
- **v0.1.0 (22/12/2026)**: prima stesura: 23 aree, 1048 nodi, tipo di contenuto, ponti con logica e informatica, confronto con tre fonti.
