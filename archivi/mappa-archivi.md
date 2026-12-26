# Mappa: Archivi e biblioteche. Documento madre

**Versione:** 0.2.0 (prima stesura) · **Data:** 26/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Codice:** `abi` · **Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `archivi/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Archivistica e biblioteconomia, con ciò che le unisce: che cos'è un documento, perché e come si conserva, come si ordina e si descrive, come si trova. Dentro ci sono anche bibliografia, storia del libro e della lettura, restauro, conservazione digitale, diritto di accesso, mestieri.

Come le altre mappe è un **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

**Stato:** 250 nodi, 248 archi di prerequisito, 18 rami, 8 aree in 6 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non fonde le due discipline.** Un archivio si forma da sé mentre qualcuno agisce, una biblioteca si sceglie libro per libro: per questo hanno aree separate (B–C e D–E).
- **Non ripete l'informatica dei documenti.** Formati, metadati, basi di dati stanno in `inf` (aree B e L); qui c'è a che cosa servono.
- **Non è un manuale di catalogazione.** Dice quali norme esistono e che cosa le distingue, non come si applicano campo per campo.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ⟶ aiuta a capire (altre mappe) · ≈ stesso tema · ⇄ tema vicino · ▸ tipo di contenuto
```

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

| ▸ Tipo | Significato | Nodi |
|---|---|---|
| `metodo` | come si lavora: tecniche, procedimenti | 93 |
| `teoria` | concetti e modelli | 84 |
| `descrizione` | come è fatta una cosa: strumenti, luoghi, generi | 34 |
| `storia` | epoche, autori, opere | 24 |
| `dottrina` | norme e principi | 15 |

## Alberatura

- **[A](mappa-archivi-A.md) Documento, informazione, memoria** (16 nodi): A1 Idee di partenza.
- **[B](mappa-archivi-B.md) Archivistica: i principi** (24 nodi): B1 Che cos'è un archivio; B2 Diplomatica e documento.
- **[C](mappa-archivi-C.md) Lavorare in archivio** (52 nodi): C1 Dall'ufficio al deposito; C2 Ordinare e descrivere; C3 Archivi di ogni tipo; C4 Storia degli archivi.
- **[D](mappa-archivi-D.md) La biblioteca** (31 nodi): D1 Che cos'è una biblioteca; D2 Raccolte e servizi.
- **[E](mappa-archivi-E.md) Catalogare e classificare** (32 nodi): E1 Il catalogo; E2 Organizzare il sapere.
- **[F](mappa-archivi-F.md) Bibliografia e libro** (41 nodi): F1 Bibliografia; F2 Il libro come oggetto; F3 Storia delle biblioteche e della lettura.
- **[G](mappa-archivi-G.md) Conservare** (27 nodi): G1 Conservare la carta e il resto; G2 Digitalizzare e conservare il digitale.
- **[H](mappa-archivi-H.md) Accesso, regole, professioni** (27 nodi): H1 Diritto e accesso; H2 Mestieri ed etica.

## Legami con le altre mappe

- **Riceve da:** Storia 7, Diritto e politica 6, Tecnica e vita pratica 3, Arte e immagine 2, Geografia, Terra, clima 1, Sociologia 1, Economia 1.

## Verifica di copertura

Confronto con ciò che di solito compone un corso di base delle due discipline: teoria, metodo, norme, storia, tipi di istituto, conservazione, digitale, diritto, professioni. Non è stato usato un elenco esterno. Verificati in rete il 24/12/2026: Records in Contexts 1.0 (Consiglio internazionale degli archivi, fine 2023), la terza edizione del modello OAIS (ISO 14721:2025), i manifesti IFLA-Unesco delle biblioteche pubbliche (2022) e scolastiche (2025), le norme italiane sul deposito legale (legge 106/2004, DPR 252/2006). Le altre norme citate vengono da conoscenza generale.

## Limiti

- Titoli, livelli e prerequisiti vengono da conoscenza generale di Claude, senza un manuale di riferimento e senza fonti nodo per nodo. Non ci sono etichette sullo stato delle prove: dove un argomento riguarda un effetto misurabile, il giudizio con la fonte sta nella mappa della psicologia (`psi:S4`, `psi:V4`).
- Nelle parti di storia l'ordine dei prerequisiti è spesso cronologico: aiuta a orientarsi, ma si può entrare anche da un'opera o da un autore.
- Il diritto e le istituzioni descritti sono soprattutto italiani.
- Archivi e biblioteche fuori dall'Europa hanno pochi nodi (`abi:C4.9`, `abi:F3.3`–`F3.5`).

## Registro modifiche

- **v0.2.0 (26/12/2026)**: **Spiegazioni di informatica (O–V), linguistica, pedagogia, archivi e biblioteche, teatro e danza**: 2697 argomenti, scritti da un'altra sessione sul ramo `cantiere/spiegazioni` e uniti qui; per informatica H–N tenuti i testi già pubblicati, con 89 fonti in più. Nel repository anche gli strumenti di lavoro (`strumenti/`), la guida per continuare (`CONTRIBUIRE.md`) e il registro dei lavori (`LAVORI.md`). Spiegati 7475 argomenti su 13433.
- **v0.1.1 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 4 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.1.0 (24/12/2026)**: nasce la mappa, su richiesta dell'autore (250 nodi).
