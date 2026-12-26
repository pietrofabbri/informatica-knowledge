# Mappa: Musica. Documento madre

**Versione:** 0.4.0 (prima stesura) · **Data:** 26/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Codice:** `mus` · **Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `musica/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Dagli elementi (ritmo, altezza, timbro) ad armonia, contrappunto e forme; strumenti e voce; storia della musica scritta; jazz, rock, canzone, elettronica; musiche dei popoli; suono, mente e società.

Come le altre mappe è un **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

**Stato:** 378 nodi, 380 archi di prerequisito, 27 rami, 12 aree in 5 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non è un metodo per imparare uno strumento.** Descrive che cosa c'è da sapere, non gli esercizi.
- **Non mette la musica europea al centro.** Le musiche dei popoli hanno un'area propria (K); nella storia europea resta comunque più dettaglio.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ⟶ aiuta a capire (altre mappe) · ≈ stesso tema · ⇄ tema vicino · ▸ tipo di contenuto
```

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

| ▸ Tipo | Significato | Nodi |
|---|---|---|
| `storia` | epoche, autori, opere | 160 |
| `teoria` | concetti e modelli | 84 |
| `tradizione` | repertori e usi di un popolo o di un luogo | 52 |
| `descrizione` | come è fatta una cosa: strumenti, luoghi, generi | 45 |
| `metodo` | come si lavora: tecniche, procedimenti | 23 |
| `ricerca` | risultati e dibattiti | 14 |

## Alberatura

- **[A](mappa-musica-A.md) Elementi** (34 nodi): A1 Gli elementi; A2 Mettere insieme.
- **[D](mappa-musica-D.md) Strumenti e voce** (32 nodi): D1 Classificare e conoscere; D2 La voce.
- **[E](mappa-musica-E.md) Armonia, forma, composizione** (33 nodi): E1 Armonia; E2 Contrappunto e tecniche; E3 Forme e generi.
- **[L](mappa-musica-L.md) Suonare, comporre, ascoltare** (13 nodi): L1 Interpretare e studiare.
- **[B](mappa-musica-B.md) Tradizioni: uno sguardo** (35 nodi): B1 Tradizione europea; B2 Musiche del mondo e popolari.
- **[F](mappa-musica-F.md) Storia della musica europea** (53 nodi): F1 Dalle origini al Barocco; F2 Classici e romantici; F3 Novecento e oggi.
- **[G](mappa-musica-G.md) Opera e teatro musicale** (21 nodi): G1 Opera; G2 Operetta, musical, balletto in musica.
- **[H](mappa-musica-H.md) Jazz, blues, musiche nere** (19 nodi): H1 Blues e gospel; H2 Jazz.
- **[I](mappa-musica-I.md) Rock, pop, canzone** (26 nodi): I1 Rock e dintorni; I2 Pop, canzone, culture urbane.
- **[J](mappa-musica-J.md) Elettronica e registrazione** (19 nodi): J1 Musica elettronica; J2 Registrare e produrre.
- **[K](mappa-musica-K.md) Musiche dei popoli** (52 nodi): K1 Europa e Mediterraneo; K2 Asia e Pacifico; K3 Africa e Americhe.
- **[M](mappa-musica-M.md) Suono, mente, società** (41 nodi): M1 Acustica e percezione; M2 Musica e società; M3 Studiare e pensare la musica.

## Legami con le altre mappe

- **Riceve da:** Fisica e astronomia 3, Diritto e politica 3, Biologia 2, Antropologia 2, Storia 2, Teatro e danza 1, Matematica 1, Medicina 1, Sociologia 1, Religioni 1.
- **È prerequisito di argomenti in:** Teatro e danza 1.
- **Aiuta a capire argomenti in:** Studi contemplativi 25, Linguistica 9, Informatica 6, Psicologia 6, Greco e latino 4, Pedagogia 1, Filosofia 1, Lingue sinotibetane 1, Sanscrito e pali 1.

## Verifica di copertura

Confronto con la sezione musica delle voci fondamentali di Wikipedia (livello 5, dati del 15/10/2026): i temi generali, i generi, le epoche hanno un nodo; singoli brani, singoli interpreti e opere minori sono lasciati fuori di proposito. Il confronto è fatto per somiglianza di parole tra inglese e italiano, quindi è indicativo.

## Limiti

- Titoli, livelli e prerequisiti vengono da conoscenza generale di Claude, senza un manuale di riferimento e senza fonti nodo per nodo. Non ci sono etichette sullo stato delle prove: dove un argomento riguarda un effetto misurabile, il giudizio con la fonte sta nella mappa della psicologia (`psi:S4`, `psi:V4`).
- Nelle parti di storia l'ordine dei prerequisiti è spesso cronologico: aiuta a orientarsi, ma si può entrare anche da un'opera o da un autore.
- Musiche di Africa, Asia e Oceania: un nodo vale spesso per un paese intero.

## Registro modifiche

- **v0.4.0 (26/12/2026)**: **Spiegazioni di musica (378) e di fonti e spirito critico (307)**, con manuali liberi, documenti ufficiali e gli studi già indicati per le affermazioni `⚖`. Norme recenti su greenwashing, querele temerarie e disinformazione controllate sul web. Stima del lavoro che resta in `LAVORI.md`.
- **v0.3.1 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 2 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.3.0 (24/12/2026)**: da sapere di supporto a mappa principale, su richiesta dell'autore: 295 nodi nuovi. Danza e teatro (area C) sono passati alla mappa `tea`, con i vecchi codici in `../id-ritirati.json`.
- **v0.2.0 (24/12/2026)**: 87 nodi, tre aree, tra i saperi di supporto.
