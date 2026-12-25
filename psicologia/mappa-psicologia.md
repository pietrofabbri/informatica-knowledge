# Mappa della psicologia: documento madre

**Versione:** 0.5.0 (solo conoscenza) · **Data:** 25/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `psicologia/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Una mappa della psicologia come **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello". Va dalla storia e dai metodi ai processi di base, alla persona, alla società, alla salute e alla professione.

**Stato:** 1067 nodi, 1159 archi di prerequisito, 98 rami, 23 aree in 6 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non serve per fare diagnosi, su di sé o su altri.** L'area U descrive i quadri clinici per studiarli. Per un disagio reale i nodi di riferimento sono V1.9 (quando e come chiedere aiuto) e R3.12 (a scuola).
- **Non è un manuale di tecniche.** L'area V dice che cosa sono le terapie e quanto sono sostenute dalle prove; per praticarle servono formazione e titoli (W1).
- **Non mette tutte le teorie sullo stesso piano, ma nemmeno ne sceglie una.** Dove una teoria è storica o discussa, il titolo o il segno `⚖` lo dicono.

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
| `metodo` | come si studia, si misura, si lavora, si insegna | 110 |
| `storia` | come è nata la disciplina | 11 |
| `teoria` | modelli e concetti, con le loro critiche | 138 |
| `ricerca` | risultati e dibattiti | 651 |
| `clinica` | disturbi: descrizione, non strumento di diagnosi | 50 |
| `pratica` | interventi e tecniche | 107 |

**⚖ Stato delle prove.** Presente solo su 131 nodi, quelli che riguardano un effetto o una convinzione precisa. Dove manca non significa "certo": significa che il nodo è un tema, non un'affermazione.

| Stato | Significato | Nodi |
|---|---|---|
| `replicata` | effetto ritrovato più volte, in studi indipendenti | 30 |
| `discussa` | risultati contrastanti o interpretazione aperta | 61 |
| `ridimensionata` | effetto reale, ma più piccolo o più limitato di quanto si racconta | 24 |
| `smentita in parte` | la versione popolare è sbagliata, resta un nucleo valido | 7 |
| `non confermata` | le verifiche non hanno ritrovato l'effetto (o quasi zero), oppure mancano prove adeguate | 5 |
| `smentita` | convinzione diffusa che le prove contraddicono | 4 |

**Ogni giudizio `⚖` ha almeno una fonte**, in [`fonti-prove.md`](fonti-prove.md) (tabella da leggere) e `fonti-prove.json` (stessi dati, usati dal validatore e dal sito). Il validatore rifiuta un `⚖` senza fonte. Limiti da tenere presenti: dei lavori è stato letto al massimo il riassunto, mai il testo intero; 17 sono noti solo dalla scheda bibliografica; per 20 nodi le fonti sostengono il giudizio solo in parte, e il file lo dice. Il giudizio resta una sintesi di Claude.

## Aree

| Gruppo | Aree (numero di nodi) |
|---|---|
| **Basi e metodo** | [A](mappa-psicologia-A.md) Che cos'è la psicologia: storia e teorie (52)<br>[B](mappa-psicologia-B.md) Metodi di ricerca (50)<br>[C](mappa-psicologia-C.md) Statistica e misura psicologica (39) |
| **Cervello e processi di base** | [D](mappa-psicologia-D.md) Cervello e comportamento (54)<br>[E](mappa-psicologia-E.md) Percezione e azione (43)<br>[F](mappa-psicologia-F.md) Attenzione e coscienza (46)<br>[G](mappa-psicologia-G.md) Apprendimento (35)<br>[H](mappa-psicologia-H.md) Memoria (32) |
| **Pensiero ed emozioni** | [I](mappa-psicologia-I.md) Pensiero e decisione (70)<br>[J](mappa-psicologia-J.md) Linguaggio e comunicazione (37)<br>[K](mappa-psicologia-K.md) Emozioni (50)<br>[L](mappa-psicologia-L.md) Motivazione (28) |
| **Persona e sviluppo** | [M](mappa-psicologia-M.md) Sviluppo (58)<br>[N](mappa-psicologia-N.md) Personalità e differenze individuali (36)<br>[O](mappa-psicologia-O.md) Sé, identità, relazioni strette (35) |
| **Società, scuola, lavoro** | [P](mappa-psicologia-P.md) Psicologia sociale (64)<br>[Q](mappa-psicologia-Q.md) Cultura, comunità, ambiente (36)<br>[R](mappa-psicologia-R.md) Educazione e scuola (40)<br>[S](mappa-psicologia-S.md) Lavoro, economia, sport, tecnologia (50) |
| **Salute e professione** | [T](mappa-psicologia-T.md) Psicologia della salute (38)<br>[U](mappa-psicologia-U.md) Psicopatologia (66)<br>[V](mappa-psicologia-V.md) Psicoterapia e interventi (68)<br>[W](mappa-psicologia-W.md) Professione e altri campi (40) |

## Alberatura

**A Che cos'è la psicologia: storia e teorie** (52 nodi): A1 Orientarsi; A2 Radici e nascita; A3 Scuole classiche; A4 Svolta cognitiva e oltre; A5 Questioni di fondo.

**B Metodi di ricerca** (50 nodi): B1 Pensare come un ricercatore; B2 Disegni di ricerca; B3 Metodi qualitativi e misti; B4 Affidabilità della ricerca; B5 Etica della ricerca.

**C Statistica e misura psicologica** (39 nodi): C1 Statistica per la psicologia; C2 Misurare la mente; C3 Strumenti.

**D Cervello e comportamento** (54 nodi): D1 Le basi; D2 Metodi delle neuroscienze; D3 Ritmi, sonno, veglia; D4 Neuropsicologia; D5 Biologia di esperienze complesse.

**E Percezione e azione** (43 nodi): E1 Dai sensi alla percezione; E2 Visione; E3 Altri sensi; E4 Corpo, spazio, tempo; E5 Azione.

**F Attenzione e coscienza** (46 nodi): F1 Attenzione; F2 Funzioni esecutive e controllo; F3 Mente che vaga; F4 Coscienza; F5 Stati alterati.

**G Apprendimento** (35 nodi): G1 Condizionamento; G2 Oltre il condizionamento; G3 Studiare bene; G4 Abitudini ed esperti.

**H Memoria** (32 nodi): H1 Come è fatta la memoria; H2 Memoria di lavoro; H3 Dimenticare e sbagliare; H4 Usare la memoria.

**I Pensiero e decisione** (70 nodi): I1 Concetti e categorie; I2 Ragionamento; I3 Giudizio e intuizione; I4 Decidere; I5 Problemi, creatività, saggezza; I6 Conoscere il proprio pensiero.

**J Linguaggio e comunicazione** (37 nodi): J1 Linguaggio e mente; J2 Acquisire il linguaggio; J3 Leggere e scrivere; J4 Comunicare.

**K Emozioni** (50 nodi): K1 Che cosa sono; K2 Singole emozioni; K3 Regolare le emozioni; K4 Benessere.

**L Motivazione** (28 nodi): L1 Teorie; L2 Obiettivi e azione; L3 Motivazioni specifiche.

**M Sviluppo** (58 nodi): M1 Pensare lo sviluppo; M2 Prima infanzia e infanzia; M3 Adolescenza; M4 Età adulta e vecchiaia; M5 Famiglia.

**N Personalità e differenze individuali** (36 nodi): N1 Personalità; N2 Intelligenza; N3 Differenze.

**O Sé, identità, relazioni strette** (35 nodi): O1 Il sé; O2 Identità; O3 Relazioni strette.

**P Psicologia sociale** (64 nodi): P1 Pensare gli altri; P2 Atteggiamenti e persuasione; P3 Influenza e gruppi; P4 Rapporti tra gruppi; P5 Aiutare e nuocere; P6 Vita sociale digitale.

**Q Cultura, comunità, ambiente** (36 nodi): Q1 Psicologia culturale; Q2 Religione e spiritualità; Q3 Comunità; Q4 Ambiente.

**R Educazione e scuola** (40 nodi): R1 Imparare a scuola; R2 Classe e relazioni; R3 Bisogni educativi e inclusione.

**S Lavoro, economia, sport, tecnologia** (50 nodi): S1 Lavoro e organizzazioni; S2 Economia e consumi; S3 Errore umano, sicurezza, tecnologia; S4 Sport, arte, musica.

**T Psicologia della salute** (38 nodi): T1 Comportamenti e salute; T2 Stress; T3 Malattia e cura.

**U Psicopatologia** (66 nodi): U1 Normalità e disturbo; U2 Ansia, trauma, ossessioni; U3 Umore; U4 Psicosi e altri quadri; U5 Dipendenze e corpo; U6 Età evolutiva.

**V Psicoterapia e interventi** (68 nodi): V1 Curare con le parole; V2 Approcci cognitivo-comportamentali; V3 Approcci psicodinamici; V4 Altri approcci; V5 Interventi oltre la terapia.

**W Professione e altri campi** (40 nodi): W1 Diventare psicologo in Italia; W2 Psicologia giuridica; W3 Altri campi.

## Collegamenti con le altre discipline

1339 collegamenti, contati il 24/12/2026. Il verso conta: la prima colonna dice da quali mappe arriva ciò che serve o aiuta a capire, la seconda verso quali mappe si va.

| Mappa | Serve o aiuta prima (⟵) | Si apre dopo (⟶) | Stesso tema (≈) | Tema vicino (⇄) |
|---|---|---|---|---|
| Studi contemplativi |  | 61 | 76 | 312 |
| Logica | 11 | 16 | 44 | 93 |
| Filosofia |  | 2 | 45 | 76 |
| Linguistica | 10 |  | 42 | 55 |
| Medicina | 85 | 5 | 1 | 4 |
| Pedagogia |  | 26 | 3 | 59 |
| Informatica | 7 |  | 15 | 66 |
| Sociologia | 30 |  | 4 | 4 |
| Biologia | 21 |  |  | 4 |
| Fonti e spirito critico |  |  | 15 | 7 |
| Diritto e politica | 18 |  |  | 1 |
| Antropologia | 18 |  |  | 2 |
| Economia | 17 |  |  | 1 |
| Musica | 6 |  |  | 9 |
| Storia | 7 |  |  | 4 |
| Geografia, Terra, clima | 8 |  |  | 1 |
| Teatro e danza | 4 |  |  | 4 |
| Arte e immagine | 7 |  |  | 1 |
| Matematica | 6 |  |  |  |
| Greco e latino |  |  | 1 | 4 |
| Tecnica e vita pratica | 2 |  |  | 2 |
| Religioni | 2 |  |  | 2 |
| Chimica | 3 |  |  |  |
| Letteratura | 3 |  |  |  |
| Fisica e astronomia | 2 |  |  | 1 |
| Lingue sinotibetane |  |  |  | 2 |
| Sanscrito e pali |  |  |  | 1 |
| Archivi e biblioteche |  |  | 1 |  |

Le altre mappe avevano 583 nodi in attesa della psicologia: 549 ora puntano a un nodo preciso. Ne restano 34 (2 della logica, 32 degli studi contemplativi), quasi tutti dottrine o pratiche per cui un parallelo psicologico sarebbe forzato: si potranno collegare solo dopo una lettura più attenta.

**Attenzione ai falsi amici.** La psicologia della Gestalt (A3.1, percezione) e la terapia della Gestalt (V4.2) condividono il nome, non la teoria: per questo solo la seconda è collegata a `con:S2.9`.

## Verifica di copertura

**Fatta il 23/12/2026 con i codici di classificazione di APA PsycInfo.** Le categorie principali e le sottocategorie sono state confrontate una per una, a occhio, con i rami della mappa. Il confronto ha portato 28 nodi nuovi: C3.11, C3.12, D1.13, E3.11, N3.9, Q3.10, Q4.9, Q4.10, R2.13, S1.19, S1.20, S4.12, T3.13, T3.14, T3.15, U1.16, U5.9, U6.11, U6.12, V5.13, V5.14, V5.15, W1.14, W2.12, W2.13, W2.14, W2.15, W3.11.

Limiti: la stessa APA avverte che quei codici descrivono il contenuto della banca dati, non la disciplina. Il confronto dice che nessuna categoria è scoperta, non che ogni ramo sia completo. Resta da fare il confronto con l'indice di un manuale universitario.

## Fonti

Le fonti dei giudizi `⚖` sono in [`fonti-prove.md`](fonti-prove.md). Qui sotto quelle usate per la struttura e per singoli temi.

- Codici di classificazione APA PsycInfo: <https://www.apa.org/pubs/databases/training/class-codes>
- Replicabilità: British Psychological Society, <https://bps.org.uk/research-digest/ten-famous-psychology-findings-its-been-difficult-replicate>; esaurimento dell'io, Hagger e altri 2016, <https://osf.io/jymhe/>, e studio in 36 laboratori, <https://pubmed.ncbi.nlm.nih.gov/34520296/>; repliche in psicologia sociale, <https://www.cambridge.org/core/product/644ABEF1EAF738198007E7836AAC81C3/core-reader>
- Studio efficace: <https://pmc.ncbi.nlm.nih.gov/articles/PMC10950551>. Stili di apprendimento: <https://link.springer.com/article/10.1007/s10648-025-10002-w>
- Coscienza, collaborazione Cogitate: Nature 2025, <https://pubmed.ncbi.nlm.nih.gov/40307561/>
- Futuro del DSM: American Journal of Psychiatry 2026, <https://psychiatryonline.org/doi/pdf/10.1176/appi.ajp.20250878?download=true>. HiTOP: <https://pubmed.ncbi.nlm.nih.gov/39480338/>
- Laurea abilitante: Ordine degli Psicologi dell'Emilia-Romagna, <https://www.ordinepsicologier.it/it/legge-lauree-abilitanti-e-decreti-attuativi-tpv-e-ppv>

## Prossimi passi

1. Leggere almeno il riassunto dei lavori segnati `scheda` e cercare una seconda fonte per i nodi segnati "in parte".
2. Confrontare la mappa con l'indice di un manuale universitario.
3. Revisione umana, a partire da B, F, G, H, I, K, R: le più utili a scuola.
4. Psicologia dell'educazione e studi contemplativi: verificare che i collegamenti `≈` reggano.
5. Non verificato: situazione normativa dello psicologo scolastico (R3.10).

## Registro modifiche

- **v0.5.0 (25/12/2026)**: ogni argomento ha una spiegazione breve, in `spiegazioni-psicologia-X.md` (1067 su 1067); per 749 è indicata una fonte. Regole e limiti: [`PROGETTO.md`](../PROGETTO.md), «Spiegazioni». Nodi, codici e livelli invariati.
- **v0.4.1 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 23 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.4.0 (24/12/2026)**: 4 nodi nuovi in coda ai rami che avevano pochi argomenti, scelti rileggendo ogni ramo con meno di sei nodi e scartando ciò che la mappa, o un'altra, aveva già. Codici esistenti invariati.
- **v0.3.0 (24/12/2026)**: tolto il ramo W4 "Insegnare la psicologia" (12 nodi). L'area R resta: è psicologia dell'educazione, cioè conoscenza su come si impara a scuola. Collegamenti che ora hanno un verso (`⟶`, aiuta a capire) verso altre mappe principali; livelli intesi come difficoltà. Codici tolti in `../id-ritirati.json`.
- **v0.2.3 (24/12/2026)**: controllo dei contenuti: 13 archi di prerequisito in più (erano impliciti); 17 collegamenti passati da `≈` (stesso tema) a `⇄` (tema vicino). Nessun nodo aggiunto, tolto o rinumerato.
- **v0.2.2 (24/12/2026)**: 123 collegamenti con la nuova mappa della filosofia; tolti gli agganci `◇ fil` ora sostituiti. Nodi, livelli e prerequisiti invariati.
- **v0.2.1 (23/12/2026)**: 109 collegamenti con la nuova mappa della linguistica; tolti gli agganci `◇ lin` ora sostituiti. Nodi, livelli e prerequisiti invariati.
- **v0.2.0 (23/12/2026)**: confronto con le categorie APA e 28 nodi nuovi; una o più fonti per ognuno dei 131 giudizi `⚖`, con DOI verificato; 14 etichette corrette (elenco in `fonti-prove.md`); le fonti compaiono nella scheda del nodo sul sito.
- **v0.1.0 (22/12/2026)**: prima stesura: 23 aree, 1047 nodi, tipo di contenuto, stato delle prove, ponti con le altre tre mappe.
