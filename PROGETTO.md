# Progetto: mappe della conoscenza collegate

**Data:** 24/12/2026 · **Autore:** Pietro Fabbri (con Claude)
Questo file spiega il disegno generale. Per riprendere il lavoro in pratica: `00-LEGGIMI-ripartenza.md`.

## Obiettivo

Collegare informatica, logica, linguistica, greco e latino, sanscrito e pali, lingue sinotibetane, psicologia, studi contemplativi, filosofia, saperi di supporto con mappe dello stesso formato: grafi delle propedeuticità, un argomento per nodo. Ogni disciplina ha la propria mappa; i collegamenti tra discipline sono espliciti e controllati da uno script.

## Stato

| Disciplina | Codice | Stato | Dove |
|---|---|---|---|
| Informatica | `inf` | attiva, v0.7.6, 2447 nodi | cartella principale, `mappa-informatica.md` |
| Logica | `log` | attiva, v0.1.5, 1034 nodi, da rivedere | `logica/`, `logica/mappa-logica.md` |
| Linguistica | `lin` | attiva, v0.1.2, 923 nodi, da rivedere | `linguistica/`, `linguistica/mappa-linguistica.md` |
| Greco e latino | `cla` | attiva, v0.1.1, 586 nodi, da rivedere | `classica/`, `classica/mappa-classica.md` |
| Sanscrito e pali | `san` | attiva, v0.1.1, 328 nodi, da rivedere | `sanscrito/`, `sanscrito/mappa-sanscrito.md` |
| Lingue sinotibetane | `sin` | attiva, v0.1.1, 330 nodi, da rivedere | `sinotibetane/`, `sinotibetane/mappa-sinotibetane.md` |
| Psicologia | `psi` | attiva, v0.2.3, 1075 nodi, da rivedere | `psicologia/`, `psicologia/mappa-psicologia.md` |
| Studi contemplativi | `con` | attiva, v0.2.4, 1333 nodi, da rivedere | `contemplativi/`, `contemplativi/mappa-contemplativi.md` |
| Filosofia | `fil` | attiva, v0.1.1, 712 nodi, da rivedere | `filosofia/`, `filosofia/mappa-filosofia.md` |
| Saperi di supporto | `sup` | attiva, v0.1.0, 297 nodi, da rivedere | `supporto/`, `supporto/mappa-supporto.md` |

**Collegamenti già fatti:** 4244 (studi contemplativi – psicologia 468; studi contemplativi – filosofia 341; filosofia – logica 278; studi contemplativi – saperi di supporto 256; informatica – logica 220; studi contemplativi – linguistica 186; linguistica – logica 184; psicologia – saperi di supporto 178; logica – psicologia 170; studi contemplativi – logica 135; filosofia – saperi di supporto 129; filosofia – psicologia 125; greco e latino – saperi di supporto 125; informatica – linguistica 111; linguistica – psicologia 109; linguistica – lingue sinotibetane 101; greco e latino – linguistica 100; informatica – psicologia 92; informatica – saperi di supporto 92; linguistica – saperi di supporto 85; greco e latino – filosofia 81; linguistica – sanscrito e pali 71; studi contemplativi – informatica 65; filosofia – linguistica 65; greco e latino – sanscrito e pali 62; studi contemplativi – sanscrito e pali 60; studi contemplativi – lingue sinotibetane 43; sanscrito e pali – lingue sinotibetane 34; filosofia – sanscrito e pali 30; sanscrito e pali – saperi di supporto 30; logica – saperi di supporto 29; lingue sinotibetane – saperi di supporto 28; greco e latino – informatica 23; greco e latino – studi contemplativi 20; greco e latino – lingue sinotibetane 20; informatica – lingue sinotibetane 19; filosofia – informatica 17; informatica – sanscrito e pali 15; filosofia – lingue sinotibetane 15; greco e latino – logica 11; greco e latino – psicologia 6; logica – sanscrito e pali 6; logica – lingue sinotibetane 6; psicologia – lingue sinotibetane 2; psicologia – sanscrito e pali 1). Si vedono nella mappa complessiva: <https://pietrofabbri.github.io/informatica-knowledge/insieme/>.

## Perché si parte dalla logica

È la disciplina che tocca tutte le altre: con l'informatica condivide calcolabilità, tipi e verifica; con la linguistica la semantica; con la psicologia lo studio del ragionamento; con la filosofia verità, paradossi e significato; con gli studi contemplativi la logica buddhista e jainista, l'osservazione dei propri pensieri, i limiti dei concetti.

## Tipi di collegamento

| Segno | Significato | Esempio |
|---|---|---|
| `⟵ inf:F4.2` | prerequisito in un'altra mappa: entra nel ragionamento sulle propedeuticità | `sup:E2.4` dolore, dal tessuto al cervello ⟵ `psi:D1.3` sistema nervoso (per ora solo la mappa di supporto usa questo segno) |
| `⟶ psi:E3.1` | solo in `supporto/`: aiuta a capire quel nodo. È un sostegno, non un obbligo: non entra tra i prerequisiti dell'altra mappa e non ne cambia i livelli | `sup:B1.6` onde ⟶ `psi:E3.1` udito |
| `≈ inf:A2.1.4` | stesso tema | `log:C3.3` ≈ `inf:A2.1.4` (tavole di verità) |
| `⇄ log:O3.3` | tema vicino: utile da confrontare, ma non la stessa cosa | `con:G2.4` tetralemma ⇄ `log:O3.3` logica a quattro valori |
| `◇ con` | aggancio a una disciplina che non ha ancora una mappa, o ancora da precisare | `con:T2.6` assorbimento e tratti individuali |

Un collegamento si scrive una volta sola, nella mappa nata dopo; le pagine lo mostrano da entrambe le parti. Il 24/12/2026 tutte le corrispondenze `≈` sono state rilette, comprese quelle tra logica e informatica, nate prima del segno `⇄`: 172 sono diventate `⇄`. Il criterio è la regola 4 qui sotto. La rilettura è stata fatta da Claude, non da una persona.

Quando nasce una mappa nuova, i suoi agganci `◇` si sostituiscono uno alla volta con `≈` o `⟵` verso nodi precisi.

## Saperi di supporto

Le discipline senza una mappa propria (matematica oltre quella già in informatica, fisica, chimica, biologia, medicina, antropologia, sociologia, economia, diritto, storia, geografia, arti, letteratura, religioni, pedagogia, tecnica) stanno insieme in `supporto/`. Un nodo entra solo se aiuta a capire almeno un nodo di un'altra mappa, o se è prerequisito di uno che lo fa: il validatore rifiuta gli altri. In `mappe.json` la mappa ha `"supporto": true`.

Se una di queste discipline cresce, diventa una mappa vera; i nodi di supporto restano, con lo stesso ID, e si collegano alla mappa nuova.

## Regole

1. **Una mappa, una cartella, un codice.** Tutto è dichiarato in `mappe.json` (versione, gruppi, nomi brevi delle aree). Le pagine web e il validatore leggono da lì.
2. **Ogni mappa deve reggersi da sola:** i prerequisiti in altre mappe si usano solo se necessari.
3. **Gli ID non si rinumerano.** Tra mappe diverse si cita sempre il codice.
4. **Niente analogie spacciate per identità.** `≈` vale solo se è davvero lo stesso tema. Somiglianze suggestive (per esempio tra tetralemma e logiche a quattro valori) hanno un nodo proprio, che presenta anche le critiche.
5. **Dare una fonte ai giudizi sulle prove.** Un segno `⚖` vale solo se `fonti-prove.json`, nella cartella della mappa, indica almeno un lavoro con DOI, che cosa ne risulta e fin dove è stato letto (`intero`, `riassunto`, `estratto`, `scheda`, oppure `dati` se sono stati letti i risultati pubblicati). Dove quel file esiste il validatore lo controlla nei due sensi. Nella filosofia esiste anche `⚖ sondaggio`: **non** è uno stato delle prove, dice solo come si dividono i filosofi su una domanda.
6. **Distinguere tipi di affermazione.** Un teorema, un risultato sperimentale, una dottrina e un'esperienza riferita non hanno lo stesso statuto. Nella mappa degli studi contemplativi ogni nodo ha un tipo di contenuto: `▸ metodo, storia, dottrina, pratica, tradizione, ricerca`. La psicologia usa lo stesso marcatore (con in più `teoria` e `clinica`) e aggiunge `⚖`, lo stato delle prove, sui nodi che riguardano un effetto o una convinzione precisa.

## Aggiungere una mappa

1. In `mappe.json` portare la disciplina ad `attiva` e aggiungere `versione`, `cartella`, `gruppi` (al massimo 6, perché ogni gruppo ha un colore; al massimo 23 aree, lettere A–W).
2. Creare `cartella/mappa-<nome>-X.md`, un file per area, con i titoli dei rami `## A1 …`.
3. Validare: `python3 valida-mappa.py cartella/mappa-<nome>-?.md`.
4. Pubblicare con un push: la GitHub Action valida tutte le mappe attive e la nuova compare nel selettore delle due pagine.

## Ordine proposto

1. Rivedere la logica (aree A, B, C, E, F).
2. Rivedere gli studi contemplativi (C e L, poi A, B, V, W).
3. Rivedere la psicologia (B, F, G, H, I, K, R) e rafforzare le fonti più deboli elencate in `psicologia/fonti-prove.md`.
4. Rivedere la linguistica (A, H, I, J, M, Q, W).
5. Rivedere la filosofia (A–F, Q, W; poi G–J con chi conosce quelle tradizioni).
6. Rivedere greco e latino (C–H e J, poi le letterature).
7. Rivedere sanscrito e pali (B–F) con chi conosce le lingue.
8. Rivedere le lingue sinotibetane (C–G, N–O, poi J–K) con chi le conosce.
9. Rivedere i saperi di supporto: prima corpo, medicina e diritto (E, F, J).

Tutte le discipline previste all'inizio hanno una mappa. Il lavoro che resta è soprattutto di revisione umana.
