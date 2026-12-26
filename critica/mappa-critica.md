# Mappa: Fonti e spirito critico. Documento madre

**Versione:** 0.2.0 (prima stesura) · **Data:** 26/12/2026 · **Autore:** Pietro Fabbri (con Claude) · **Fonti:** `fonti-prove.md`
**Codice:** `cri` · **Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `critica/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Come si sa se qualcosa è vero, o quanto fidarsene: che cos'è una fonte, come si critica, come si cerca, come si cita; verificare notizie e immagini; la disinformazione e che cosa funziona per contrastarla; numeri e grafici; leggere la ricerca; discutere bene; esperti e macchine; storia dello spirito critico; giornalismo e libertà di informazione.

Come le altre mappe è un **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

**Stato:** 307 nodi, 306 archi di prerequisito, 19 rami, 13 aree in 6 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non è una mappa di logica né di psicologia.** Le fallacie stanno in `log:B`, le trappole della mente in `psi:I3`: qui c'è l'uso che se ne fa davanti a una fonte.
- **Non dice a chi credere.** Descrive domande e metodi. Dove un caso è deciso dalle prove lo dice; dove si discute, lo dice.
- **Non è una raccolta di lezioni.** L'educazione ai media come pratica sta in pedagogia (`ped:K2`).

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ⟶ aiuta a capire (altre mappe) · ≈ stesso tema · ⇄ tema vicino · ▸ tipo di contenuto · ⚖ stato delle prove
```

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

| ▸ Tipo | Significato | Nodi |
|---|---|---|
| `metodo` | come si lavora: tecniche, procedimenti | 113 |
| `teoria` | concetti e modelli | 104 |
| `storia` | epoche, autori, opere | 38 |
| `descrizione` | come è fatta una cosa: strumenti, luoghi, generi | 31 |
| `ricerca` | risultati e dibattiti | 18 |
| `pratica` | usi, tecniche, situazioni concrete | 2 |
| `dottrina` | norme e principi | 1 |

**⚖ Stato delle prove:** `replicata`, `discussa`, `ridimensionata`, `smentita in parte`, `non confermata`, `smentita`. Riguarda l'affermazione contenuta nel titolo. Fonti, livello di lettura e limiti: [`fonti-prove.md`](fonti-prove.md).

## Alberatura

- **[A](mappa-critica-A.md) Pensare in modo critico** (20 nodi): A1 Che cosa vuol dire.
- **[B](mappa-critica-B.md) Che cos'è una fonte** (18 nodi): B1 Tipi di fonte.
- **[C](mappa-critica-C.md) Critica delle fonti** (28 nodi): C1 Metodo storico; C2 Falsi.
- **[D](mappa-critica-D.md) Cercare** (18 nodi): D1 Dalla domanda alla ricerca.
- **[E](mappa-critica-E.md) Citare e usare** (17 nodi): E1 Usare le fonti con onestà.
- **[F](mappa-critica-F.md) Verificare** (31 nodi): F1 Metodo di verifica; F2 Immagini, video, luoghi.
- **[G](mappa-critica-G.md) Disinformazione** (29 nodi): G1 Forme e diffusione; G2 Correggere e prevenire.
- **[H](mappa-critica-H.md) Numeri e grafici** (20 nodi): H1 Non farsi ingannare dai numeri.
- **[I](mappa-critica-I.md) Leggere la ricerca** (35 nodi): I1 Capire uno studio; I2 Come funziona la pubblicazione.
- **[J](mappa-critica-J.md) Ragionare bene, discutere bene** (19 nodi): J1 Trappole e ragioni.
- **[K](mappa-critica-K.md) Fidarsi: esperti, istituzioni, macchine** (21 nodi): K1 Autorità e competenza; K2 Macchine che rispondono.
- **[L](mappa-critica-L.md) Storia dello spirito critico** (24 nodi): L1 Figure e svolte.
- **[M](mappa-critica-M.md) Informazione e società** (27 nodi): M1 Giornali e giornalismo; M2 Libertà, censura, diritti.

## Legami con le altre mappe

- **Riceve da:** Diritto e politica 9, Storia 7, Sociologia 5, Geografia, Terra, clima 3, Medicina 2, Religioni 2, Arte e immagine 2, Fisica e astronomia 1, Biologia 1, Economia 1.

## Verifica di copertura

Confronto con i temi ricorrenti di quattro ambiti: metodo storico, educazione all'informazione, verifica dei fatti, lettura della ricerca. Non è stato usato un elenco esterno. Prima di scrivere sono stati cercati i nodi già presenti su questi temi in logica, psicologia, filosofia, informatica, medicina e linguistica: dove un tema c'era già, il nodo nuovo lo richiama con ≈.

## Limiti

- Titoli, livelli e prerequisiti vengono da conoscenza generale di Claude, senza un manuale di riferimento e senza fonti nodo per nodo. Fanno eccezione i nodi con `⚖`, che riguardano affermazioni misurabili: ognuno ha la sua fonte.
- Nelle parti di storia l'ordine dei prerequisiti è spesso cronologico: aiuta a orientarsi, ma si può entrare anche da un'opera o da un autore.
- Regole europee, piattaforme e strumenti di IA cambiano in fretta: `cri:F2`, `cri:G2.11`–`G2.12` e `cri:K2` vanno ricontrollati per primi.

## Registro modifiche

- **v0.2.0 (26/12/2026)**: **Spiegazioni di musica (378) e di fonti e spirito critico (307)**, con manuali liberi, documenti ufficiali e gli studi già indicati per le affermazioni `⚖`. Norme recenti su greenwashing, querele temerarie e disinformazione controllate sul web. Stima del lavoro che resta in `LAVORI.md`.
- **v0.1.1 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 17 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.1.0 (24/12/2026)**: nasce la mappa, su richiesta dell'autore (307 nodi, 16 con lo stato delle prove e 24 lavori consultati).
