# Progetto: mappe della conoscenza collegate

**Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
Questo file spiega il disegno generale. Per riprendere il lavoro in pratica: `00-LEGGIMI-ripartenza.md`.

## Obiettivo

Collegare logica, informatica, linguistica, psicologia, studi contemplativi e alcuni temi di filosofia con mappe dello stesso formato: grafi delle propedeuticità, un argomento per nodo. Ogni disciplina ha la propria mappa; i collegamenti tra discipline sono espliciti e controllati da uno script.

## Stato

| Disciplina | Codice | Stato | Dove |
|---|---|---|---|
| Informatica | `inf` | attiva, v0.7.1, 2447 nodi | cartella principale, `mappa-informatica.md` |
| Logica | `log` | attiva, v0.1.0, 1034 nodi, prima stesura da rivedere | `logica/`, `logica/mappa-logica.md` |
| Linguistica | `lin` | prevista | richiamata da 152 nodi della logica |
| Psicologia | `psi` | prevista | richiamata da 129 nodi della logica |
| Studi contemplativi | `con` | prevista | richiamata da 79 nodi della logica |
| Filosofia | `fil` | prevista (solo alcuni temi) | richiamata da 269 nodi della logica |

## Perché si parte dalla logica

È la disciplina che tocca tutte le altre: con l'informatica condivide calcolabilità, tipi e verifica; con la linguistica la semantica; con la psicologia lo studio del ragionamento; con la filosofia verità, paradossi e significato; con gli studi contemplativi la logica buddhista e jainista, l'osservazione dei propri pensieri, i limiti dei concetti.

## Tipi di collegamento

| Segno | Significato | Esempio |
|---|---|---|
| `⟵ inf:F4.2` | prerequisito in un'altra mappa: entra nel ragionamento sulle propedeuticità | (nessuno per ora: la logica è autosufficiente) |
| `≈ inf:A2.1.4` | stesso tema, o molto vicino | `log:C3.3` ≈ `inf:A2.1.4` (tavole di verità) |
| `◇ con, psi` | aggancio a una disciplina che non ha ancora una mappa | `log:U4.4` pensieri come eventi mentali |

Quando nasce una mappa nuova, i suoi agganci `◇` si sostituiscono uno alla volta con `≈` o `⟵` verso nodi precisi.

## Regole

1. **Una mappa, una cartella, un codice.** Tutto è dichiarato in `mappe.json` (versione, gruppi, nomi brevi delle aree). Le pagine web e il validatore leggono da lì.
2. **Ogni mappa deve reggersi da sola:** i prerequisiti in altre mappe si usano solo se necessari.
3. **Gli ID non si rinumerano.** Tra mappe diverse si cita sempre il codice.
4. **Niente analogie spacciate per identità.** `≈` vale solo se è davvero lo stesso tema. Somiglianze suggestive (per esempio tra tetralemma e logiche a quattro valori) hanno un nodo proprio, che presenta anche le critiche.
5. **Distinguere tipi di affermazione.** Un teorema, un risultato sperimentale, una dottrina e un'esperienza riferita non hanno lo stesso statuto. Nelle mappe di psicologia e studi contemplativi converrà aggiungere un marcatore del tipo di evidenza.

## Aggiungere una mappa

1. In `mappe.json` portare la disciplina ad `attiva` e aggiungere `versione`, `cartella`, `gruppi` (al massimo 6, perché ogni gruppo ha un colore; al massimo 23 aree, lettere A–W).
2. Creare `cartella/mappa-<nome>-X.md`, un file per area, con i titoli dei rami `## A1 …`.
3. Validare: `python3 valida-mappa.py cartella/mappa-<nome>-?.md`.
4. Pubblicare con un push: la GitHub Action valida tutte le mappe attive e la nuova compare nel selettore delle due pagine.

## Ordine proposto

1. Rivedere la logica (aree A, B, C, E, F).
2. **Psicologia**, limitata all'inizio a pensiero, attenzione, metacognizione, emozioni, linguaggio: è il ponte tra logica e studi contemplativi.
3. **Studi contemplativi**, che senza la psicologia resterebbero collegati solo per via dottrinale.
4. **Linguistica**, che in parte esiste già nell'area P dell'informatica.
5. **Filosofia**, solo i temi richiamati dalle altre mappe.
