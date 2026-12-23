# Progetto: mappe della conoscenza collegate

**Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
Questo file spiega il disegno generale. Per riprendere il lavoro in pratica: `00-LEGGIMI-ripartenza.md`.

## Obiettivo

Collegare logica, informatica, linguistica, psicologia, studi contemplativi e alcuni temi di filosofia con mappe dello stesso formato: grafi delle propedeuticità, un argomento per nodo. Ogni disciplina ha la propria mappa; i collegamenti tra discipline sono espliciti e controllati da uno script.

## Stato

| Disciplina | Codice | Stato | Dove |
|---|---|---|---|
| Informatica | `inf` | attiva, v0.7.4, 2447 nodi | cartella principale, `mappa-informatica.md` |
| Logica | `log` | attiva, v0.1.3, 1034 nodi, prima stesura da rivedere | `logica/`, `logica/mappa-logica.md` |
| Studi contemplativi | `con` | attiva, v0.2.2, 1333 nodi, prima stesura da rivedere | `contemplativi/`, `contemplativi/mappa-contemplativi.md` |
| Linguistica | `lin` | attiva, v0.1.0, 923 nodi, prima stesura da rivedere | `linguistica/`, `linguistica/mappa-linguistica.md` |
| Psicologia | `psi` | attiva, v0.2.1, 1075 nodi, copertura e fonti controllate, revisione umana da fare | `psicologia/`, `psicologia/mappa-psicologia.md` |
| Filosofia | `fil` | prevista (solo alcuni temi) | richiamata da 797 nodi (333 studi contemplativi, 269 logica, 120 psicologia, 59 linguistica, 16 informatica) |

**Collegamenti già fatti:** 1739 (psicologia e studi contemplativi 468, logica e informatica 219, linguistica e studi contemplativi 186, linguistica e logica 184, psicologia e logica 170, logica e studi contemplativi 135, linguistica e informatica 111, linguistica e psicologia 109, psicologia e informatica 92, informatica e studi contemplativi 65). Si vedono nella mappa complessiva: <https://pietrofabbri.github.io/informatica-knowledge/insieme/>.

## Perché si parte dalla logica

È la disciplina che tocca tutte le altre: con l'informatica condivide calcolabilità, tipi e verifica; con la linguistica la semantica; con la psicologia lo studio del ragionamento; con la filosofia verità, paradossi e significato; con gli studi contemplativi la logica buddhista e jainista, l'osservazione dei propri pensieri, i limiti dei concetti.

## Tipi di collegamento

| Segno | Significato | Esempio |
|---|---|---|
| `⟵ inf:F4.2` | prerequisito in un'altra mappa: entra nel ragionamento sulle propedeuticità | (nessuno per ora: la logica è autosufficiente) |
| `≈ inf:A2.1.4` | stesso tema | `log:C3.3` ≈ `inf:A2.1.4` (tavole di verità) |
| `⇄ log:O3.3` | tema vicino: utile da confrontare, ma non la stessa cosa | `con:G2.4` tetralemma ⇄ `log:O3.3` logica a quattro valori |
| `◇ fil, psi` | aggancio a una disciplina che non ha ancora una mappa, o ancora da precisare | `con:T2.6` assorbimento e tratti individuali |

Un collegamento si scrive una volta sola, nella mappa nata dopo; le pagine lo mostrano da entrambe le parti. Le 219 corrispondenze tra logica e informatica sono nate prima del segno `⇄`: alcune andranno riclassificate.

Quando nasce una mappa nuova, i suoi agganci `◇` si sostituiscono uno alla volta con `≈` o `⟵` verso nodi precisi.

## Regole

1. **Una mappa, una cartella, un codice.** Tutto è dichiarato in `mappe.json` (versione, gruppi, nomi brevi delle aree). Le pagine web e il validatore leggono da lì.
2. **Ogni mappa deve reggersi da sola:** i prerequisiti in altre mappe si usano solo se necessari.
3. **Gli ID non si rinumerano.** Tra mappe diverse si cita sempre il codice.
4. **Niente analogie spacciate per identità.** `≈` vale solo se è davvero lo stesso tema. Somiglianze suggestive (per esempio tra tetralemma e logiche a quattro valori) hanno un nodo proprio, che presenta anche le critiche.
5. **Dare una fonte ai giudizi sulle prove.** Un segno `⚖` vale solo se `fonti-prove.json`, nella cartella della mappa, indica almeno un lavoro con DOI, che cosa ne risulta e fin dove è stato letto (`intero`, `riassunto`, `estratto`, `scheda`). Dove quel file esiste il validatore lo controlla nei due sensi.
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
5. **Filosofia**, ultima mappa prevista: solo i temi richiamati dalle altre mappe.
