# Mappa della linguistica: documento madre

**Versione:** 0.4.0 (solo conoscenza) · **Data:** 26/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `linguistica/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Una mappa della linguistica come **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello". Va dai suoni ai testi, dalle lingue del mondo all'italiano, dalla mente alla società, fino alle macchine.

**Stato:** 905 nodi, 993 archi di prerequisito, 96 rami, 23 aree in 6 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non insegna a parlare "giusto".** La linguistica descrive gli usi; norma, errore e scuola hanno i loro nodi (S2.4, S2.5 e, nella mappa della pedagogia, l'area S).
- **Non sceglie una scuola.** Le teorie della sintassi e del significato stanno una accanto all'altra (I5, K). Dove una tesi è contestata lo dicono il titolo o il segno `⚖`.
- **Non sostituisce l'area P dell'informatica.** Quella spiega come una macchina tratta la lingua; questa, com'è fatta la lingua. I nodi comuni sono collegati con `≈`.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ≈ stesso tema · ⇄ tema vicino · ◇ discipline da collegare · ▸ tipo di contenuto · ⚖ stato delle prove
```

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica.
- **≈** stesso tema in un'altra mappa. **⇄** tema vicino: utile da confrontare, ma non la stessa cosa.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

**▸ Tipo di contenuto** (assegnato per ramo, quindi indicativo per il singolo nodo):

| Tipo | Significato | Nodi |
|---|---|---|
| `metodo` | come si studia, si misura, si lavora, si insegna | 84 |
| `storia` | come è nata la disciplina | 98 |
| `teoria` | modelli e concetti, con le loro critiche | 325 |
| `ricerca` | risultati e dibattiti | 213 |
| `descrizione` | come è fatta una lingua o un gruppo di lingue | 85 |
| `tradizione` | oralità e lingua del sacro | 17 |
| `pratica` | interventi e tecniche | 83 |

**⚖ Stato delle prove.** Presente solo su 64 nodi, quelli che riguardano un effetto o una convinzione precisa. Dove manca non significa "certo": significa che il nodo è un tema, non un'affermazione.

| Stato | Significato | Nodi |
|---|---|---|
| `replicata` | effetto ritrovato più volte, in studi indipendenti | 15 |
| `discussa` | risultati contrastanti o interpretazione aperta | 30 |
| `ridimensionata` | effetto reale, ma più piccolo o più limitato di quanto si racconta | 4 |
| `smentita in parte` | la versione popolare è sbagliata, resta un nucleo valido | 7 |
| `non confermata` | le verifiche non hanno ritrovato l'effetto (o quasi zero), oppure mancano prove adeguate | 6 |
| `smentita` | convinzione diffusa che le prove contraddicono | 2 |

**Ogni giudizio `⚖` ha almeno una fonte**, in [`fonti-prove.md`](fonti-prove.md) (tabella da leggere) e `fonti-prove.json` (stessi dati, usati dal validatore e dal sito). Il validatore rifiuta un `⚖` senza fonte. Limiti da tenere presenti: dei lavori è stato letto al massimo il riassunto, mai il testo intero; 6 sono noti solo dalla scheda bibliografica; per 12 nodi le fonti sostengono il giudizio solo in parte, e il file lo dice. Il giudizio resta una sintesi di Claude.

## Aree

| Gruppo | Aree (numero di nodi) |
|---|---|
| **Basi e metodo** | [A](mappa-linguistica-A.md) Orientarsi: linguaggio, lingue, segni (53)<br>[B](mappa-linguistica-B.md) Storia del pensiero linguistico (46)<br>[C](mappa-linguistica-C.md) Metodi e dati (42) |
| **Suoni, scritture, segni** | [D](mappa-linguistica-D.md) Fonetica (32)<br>[E](mappa-linguistica-E.md) Fonologia e prosodia (35)<br>[F](mappa-linguistica-F.md) Scrittura (41)<br>[G](mappa-linguistica-G.md) Lingue dei segni e gesti (30) |
| **Grammatica, senso, testo** | [H](mappa-linguistica-H.md) Morfologia (37)<br>[I](mappa-linguistica-I.md) Sintassi (49)<br>[J](mappa-linguistica-J.md) Lessico (49)<br>[K](mappa-linguistica-K.md) Semantica (43)<br>[L](mappa-linguistica-L.md) Pragmatica (34)<br>[M](mappa-linguistica-M.md) Testo, discorso, stile (49) |
| **Lingue e tempo** | [N](mappa-linguistica-N.md) Linguistica storica (35)<br>[O](mappa-linguistica-O.md) Le lingue del mondo (50)<br>[P](mappa-linguistica-P.md) Tipologia e universali (24)<br>[Q](mappa-linguistica-Q.md) Italiano e lingue d'Italia (43) |
| **Mente e società** | [R](mappa-linguistica-R.md) Mente, cervello, acquisizione (45)<br>[S](mappa-linguistica-S.md) Lingua e società (39)<br>[T](mappa-linguistica-T.md) Lingua, cultura, pensiero (38) |
| **Applicazioni e incroci** | [U](mappa-linguistica-U.md) Matematica, informatica e lingua (33)<br>[V](mappa-linguistica-V.md) Linguistica applicata (44)<br>[W](mappa-linguistica-W.md) Incroci e questioni aperte (14) |

## Alberatura

**A Orientarsi: linguaggio, lingue, segni** (53 nodi): A1 Che cosa studia la linguistica; A2 Convinzioni diffuse sulle lingue; A3 Il segno e i suoi tipi; A4 Comunicare; A5 Il linguaggio umano e gli altri animali.

**B Storia del pensiero linguistico** (46 nodi): B1 Antichità e tradizioni non europee; B2 Dal Medioevo all'Ottocento; B3 Strutturalismi; B4 Dal Novecento a oggi.

**C Metodi e dati** (42 nodi): C1 Osservare e raccogliere; C2 Corpora; C3 Misurare e sperimentare; C4 Risolvere problemi linguistici.

**D Fonetica** (32 nodi): D1 Come nascono i suoni; D2 Scrivere i suoni; D3 Il suono come onda; D4 Sentire i suoni.

**E Fonologia e prosodia** (35 nodi): E1 Suoni che distinguono; E2 Processi e regole; E3 Sillaba, accento, ritmo; E4 Melodia.

**F Scrittura** (41 nodi): F1 Che cos'è la scrittura; F2 Storia della scrittura; F3 Ortografia; F4 Leggere.

**G Lingue dei segni e gesti** (30 nodi): G1 Lingue a tutti gli effetti; G2 Storia e società; G3 Lingue che nascono; G4 Gesti di chi parla.

**H Morfologia** (37 nodi): H1 Dentro la parola; H2 Flessione; H3 Formare parole nuove; H4 Tipi e teorie.

**I Sintassi** (49 nodi): I1 Categorie e funzioni; I2 Costituenti e dipendenze; I3 La frase; I4 Ordine e movimento; I5 Teorie della sintassi.

**J Lessico** (49 nodi): J1 Le parole di una lingua; J2 Relazioni tra parole; J3 Dizionari; J4 Parole che viaggiano; J5 Nomi.

**K Semantica** (43 nodi): K1 Significato; K2 Significato delle parole; K3 Significato delle frasi; K4 Metafora e pensiero figurato.

**L Pragmatica** (34 nodi): L1 Dire e fare; L2 Capire il non detto; L3 Cortesia e relazione; L4 Pragmatica e contesto condiviso.

**M Testo, discorso, stile** (49 nodi): M1 Il testo; M2 Conversazione; M3 Discorso e potere; M4 Retorica, stile, poesia.

**N Linguistica storica** (35 nodi): N1 Come cambiano le lingue; N2 Ricostruire; N3 Storie di lingue.

**O Le lingue del mondo** (50 nodi): O1 Quante e dove; O2 Europa e Asia; O3 Africa e Medio Oriente; O4 Oceania e Americhe; O5 Lingue miste e lingue nuove.

**P Tipologia e universali** (24 nodi): P1 Confrontare le lingue; P2 Parametri di variazione; P3 Universali.

**Q Italiano e lingue d'Italia** (43 nodi): Q1 Storia dell'italiano; Q2 Struttura dell'italiano; Q3 Varietà dell'italiano; Q4 Dialetti e minoranze.

**R Mente, cervello, acquisizione** (45 nodi): R1 Acquisire la lingua madre; R2 Capire e produrre; R3 Cervello; R4 Più lingue; R5 Difficoltà di linguaggio.

**S Lingua e società** (39 nodi): S1 Variazione; S2 Atteggiamenti e giudizi; S3 Lingua, genere, inclusione; S4 Lingue in contatto; S5 Politiche e diritti.

**T Lingua, cultura, pensiero** (38 nodi): T1 Relatività linguistica; T2 Etnografia del parlare; T3 Oralità; T4 Lingua e sacro; T5 Dire l'esperienza.

**U Matematica, informatica e lingua** (33 nodi): U1 Linguaggi formali; U2 Quantità; U3 Trattare la lingua con il computer; U4 Modelli linguistici.

**V Linguistica applicata** (44 nodi): V1 Imparare una lingua: che cosa si sa; V2 Tradurre; V3 Lingua chiara e professioni; V4 Lingua e legge; V5 Altre applicazioni.

**W Incroci e questioni aperte** (14 nodi): W3 Incroci con altri saperi; W4 Fonti e domande aperte.

## Collegamenti con le altre discipline

1046 collegamenti, contati il 24/12/2026. Il verso conta: la prima colonna dice da quali mappe arriva ciò che serve o aiuta a capire, la seconda verso quali mappe si va.

| Mappa | Serve o aiuta prima (⟵) | Si apre dopo (⟶) | Stesso tema (≈) | Tema vicino (⇄) |
|---|---|---|---|---|
| Studi contemplativi |  | 10 | 33 | 137 |
| Logica | 8 |  | 62 | 108 |
| Informatica |  | 21 | 56 | 31 |
| Psicologia |  | 10 | 42 | 55 |
| Lingue sinotibetane |  | 13 | 14 | 70 |
| Greco e latino | 6 | 12 | 21 | 57 |
| Sanscrito e pali |  | 6 | 13 | 52 |
| Filosofia |  | 7 | 22 | 35 |
| Letteratura | 19 |  |  | 2 |
| Storia | 13 |  |  | 1 |
| Pedagogia |  | 3 | 1 | 8 |
| Antropologia | 11 |  |  | 2 |
| Medicina | 12 |  |  |  |
| Biologia | 11 |  |  |  |
| Musica | 9 |  |  | 1 |
| Diritto e politica | 9 |  |  |  |
| Teatro e danza | 4 |  |  | 5 |
| Sociologia | 7 |  |  | 1 |
| Archivi e biblioteche |  |  | 3 | 4 |
| Fonti e spirito critico |  |  | 3 | 3 |
| Geografia, Terra, clima | 6 |  |  |  |
| Matematica | 2 |  |  |  |
| Religioni | 2 |  |  |  |
| Fisica e astronomia | 2 |  |  |  |
| Arte e immagine | 1 |  |  |  |

Le altre mappe avevano 394 nodi in attesa della linguistica: 388 ora puntano a un nodo preciso. Ne restano 6, in cui il legame con la lingua è troppo indiretto per un collegamento onesto: `log` H7.1, H7.2, I5.7, T4.4, W2.6 e `con` S4.2.

**Attenzione ai falsi amici.** "Grammatica" vuol dire cose diverse per il linguista (il sistema che i parlanti conoscono), per la scuola (le regole da seguire) e per l'informatico (regole di riscrittura): vedi A1.6 e U1.2. "Attenzione" nei modelli linguistici non è l'attenzione umana (U4.6).

## Verifica di copertura

Confronto a occhio con due classificazioni, fatto il 23/12/2026:

| Fonte | Che cosa copre | Esito |
|---|---|---|
| Linguistics and Language Behavior Abstracts (LLBA) | 29 ambiti della principale banca dati della disciplina | ogni ambito ha almeno un ramo; più leggeri didattica speciale (R5.7), udito (D4.7, G2.6), misura delle abilità (V1.9, V2.12) |
| Classificazione della biblioteca dell'Università tecnica di Monaco | linguistica generale, applicata, storica, lingue pianificate, singole lingue | coperta, tranne le singole lingue diverse dall'italiano, presenti solo come famiglie (area O) |

Limiti: il confronto dice che nessun ambito è scoperto, non che ogni ramo sia completo. Le lingue del mondo sono descritte per famiglie, non una per una: Glottolog 5.3 (marzo 2026) ne conta 7674 parlate, in 246 famiglie e 183 lingue isolate.

## Fonti

Le fonti dei giudizi `⚖` sono in [`fonti-prove.md`](fonti-prove.md). Qui sotto quelle usate per la struttura.

- LLBA, ambiti coperti: <https://about.proquest.com/es/products-services/llba-set-c>
- Classificazione della Technische Universität München: <https://ub.tum.de/en/tum-systematik/LIN>
- Glottolog: <https://glottolog.org/glottolog/glottologinformation>
- Olimpiadi internazionali di linguistica, regolamento: <https://www.ioling.org/regulations/online/>
- Legge 482 del 1999: <https://www.normattiva.it/eli/id/1999/12/20/099G0557/ORIGINAL>. Dodici minoranze: <https://www.regione.veneto.it/web/relazioni-internazionali/minoranze-linguistiche>
- Riconoscimento della LIS (legge 69 del 2021, articolo 34-ter): <https://seer.unisc.br/index.php/signo/article/view/18741/11185>

Titoli, livelli e prerequisiti vengono in gran parte da conoscenza generale di Claude, non da un manuale: vanno rivisti.

## Prossimi passi

1. Revisione umana, a partire dalle aree più utili a scuola: A, H, I, J, M, Q, W.
2. Confrontare la mappa con l'indice di un manuale universitario italiano.
3. Leggere i lavori segnati `scheda` e cercare una seconda fonte per i nodi segnati "in parte".
4. Approfondire le singole lingue, se serve (per ora solo l'italiano ha un'area propria).

## Registro modifiche

- **v0.4.0 (26/12/2026)**: **Spiegazioni di informatica (O–V), linguistica, pedagogia, archivi e biblioteche, teatro e danza**: 2697 argomenti, scritti da un'altra sessione sul ramo `cantiere/spiegazioni` e uniti qui; per informatica H–N tenuti i testi già pubblicati, con 89 fonti in più. Nel repository anche gli strumenti di lavoro (`strumenti/`), la guida per continuare (`CONTRIBUIRE.md`) e il registro dei lavori (`LAVORI.md`). Spiegati 7475 argomenti su 13433.
- **v0.3.1 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 32 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.3.0 (24/12/2026)**: 11 nodi nuovi in coda ai rami che avevano pochi argomenti, scelti rileggendo ogni ramo con meno di sei nodi e scartando ciò che la mappa, o un'altra, aveva già. Codici esistenti invariati.
- **v0.2.0 (24/12/2026)**: tolti i rami W1, W2, i percorsi W3.1–W3.5, W4.1, W4.2, W4.5 e i nodi V1.9, V1.10 (31 nodi): quelli su come si insegna una lingua hanno un erede nella mappa della pedagogia (area S). L'area W si chiama ora "Incroci e questioni aperte". Collegamenti che ora hanno un verso (`⟶`, aiuta a capire) verso altre mappe principali; livelli intesi come difficoltà. Codici tolti in `../id-ritirati.json`.
- **v0.1.2 (24/12/2026)**: controllo dei contenuti: 7 archi di prerequisito in più (erano impliciti); 64 collegamenti passati da `≈` (stesso tema) a `⇄` (tema vicino); 1 collegamento nuovo o con destinazione corretta; nota aggiornata su Shcherbakova 2023 (rettifica pubblicata, avviso di preoccupazione tolto). Nessun nodo aggiunto, tolto o rinumerato.
- **v0.1.1 (24/12/2026)**: 64 collegamenti con la nuova mappa della filosofia; tolti gli agganci `◇ fil` ora sostituiti. Nodi, livelli e prerequisiti invariati.
- **v0.1.0 (23/12/2026)**: prima stesura: 23 aree, 923 nodi, tipo di contenuto (con il nuovo tipo `descrizione`), stato delle prove con una o più fonti per ciascuno dei 64 giudizi, ponti con le altre quattro mappe.
