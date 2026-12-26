# Mappa: Teatro e danza. Documento madre

**Versione:** 0.2.0 (prima stesura) · **Data:** 26/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Codice:** `tea` · **Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `teatro/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Il teatro come arte dell'attore, del testo e della scena, la sua storia, i teatri del mondo; la danza come tecnica, storia e pratica sociale; circo, teatro di figura, varietà, arte di strada; il teatro visto da chi lo studia.

Come le altre mappe è un **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

**Stato:** 257 nodi, 255 archi di prerequisito, 20 rami, 10 aree in 6 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non è un corso di recitazione o di danza.** Descrive metodi e tecniche: da dove vengono e che cosa chiedono.
- **Non ripete la letteratura.** I testi come letteratura stanno in `let` e in `cla`; qui c'è come vanno in scena.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ⟶ aiuta a capire (altre mappe) · ≈ stesso tema · ⇄ tema vicino · ▸ tipo di contenuto
```

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

| ▸ Tipo | Significato | Nodi |
|---|---|---|
| `storia` | epoche, autori, opere | 86 |
| `tradizione` | repertori e usi di un popolo o di un luogo | 44 |
| `teoria` | concetti e modelli | 43 |
| `pratica` | usi, tecniche, situazioni concrete | 33 |
| `descrizione` | come è fatta una cosa: strumenti, luoghi, generi | 26 |
| `metodo` | come si lavora: tecniche, procedimenti | 25 |

## Alberatura

- **[A](mappa-teatro-A.md) Teatro: le basi** (19 nodi): A1 Teatro.
- **[B](mappa-teatro-B.md) Danza: le basi** (14 nodi): B1 Danza.
- **[C](mappa-teatro-C.md) Recitare** (28 nodi): C1 L'attore; C2 Voce e corpo in scena; C3 Improvvisazione.
- **[D](mappa-teatro-D.md) Regia, scena, tecnica** (29 nodi): D1 Regia e drammaturgia; D2 Mestieri della scena; D3 Luoghi.
- **[E](mappa-teatro-E.md) Storia del teatro: dalle origini al Seicento** (22 nodi): E1 Antichità e Medioevo; E2 Rinascimento e Barocco.
- **[F](mappa-teatro-F.md) Storia del teatro: dal Settecento a oggi** (48 nodi): F1 Sette e Ottocento; F2 Novecento; F3 Oggi.
- **[G](mappa-teatro-G.md) Teatri del mondo** (19 nodi): G1 Asia; G2 Africa, Americhe, altri mondi.
- **[H](mappa-teatro-H.md) Danza** (50 nodi): H1 Balletto e danza moderna; H2 Danze popolari e sociali; H3 Danza, corpo, sapere.
- **[I](mappa-teatro-I.md) Altri spettacoli** (16 nodi): I1 Circo, figura, varietà.
- **[J](mappa-teatro-J.md) Teatro, società, pensiero** (12 nodi): J1 Studiare il teatro.

## Legami con le altre mappe

- **Riceve da:** Letteratura 7, Antropologia 4, Medicina 3, Arte e immagine 2, Pedagogia 1, Musica 1, Sociologia 1, Economia 1, Storia 1.
- **È prerequisito di argomenti in:** Letteratura 2, Musica 1.
- **Aiuta a capire argomenti in:** Studi contemplativi 10, Greco e latino 4, Linguistica 4, Psicologia 4, Sanscrito e pali 3, Lingue sinotibetane 2, Pedagogia 1.

## Verifica di copertura

Confronto con la sezione arti dello spettacolo delle voci fondamentali di Wikipedia (livello 5, dati del 15/10/2026): i temi generali, i generi, le epoche hanno un nodo; singoli brani, singoli interpreti e opere minori sono lasciati fuori di proposito. Il confronto è fatto per somiglianza di parole tra inglese e italiano, quindi è indicativo.

## Limiti

- Titoli, livelli e prerequisiti vengono da conoscenza generale di Claude, senza un manuale di riferimento e senza fonti nodo per nodo. Non ci sono etichette sullo stato delle prove: dove un argomento riguarda un effetto misurabile, il giudizio con la fonte sta nella mappa della psicologia (`psi:S4`, `psi:V4`).
- Nelle parti di storia l'ordine dei prerequisiti è spesso cronologico: aiuta a orientarsi, ma si può entrare anche da un'opera o da un autore.
- La danza ha meno nodi del teatro (area B e area H).

## Registro modifiche

- **v0.2.0 (26/12/2026)**: **Spiegazioni di informatica (O–V), linguistica, pedagogia, archivi e biblioteche, teatro e danza**: 2697 argomenti, scritti da un'altra sessione sul ramo `cantiere/spiegazioni` e uniti qui; per informatica H–N tenuti i testi già pubblicati, con 89 fonti in più. Nel repository anche gli strumenti di lavoro (`strumenti/`), la guida per continuare (`CONTRIBUIRE.md`) e il registro dei lavori (`LAVORI.md`). Spiegati 7475 argomenti su 13433.
- **v0.1.2 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 1 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.1.1 (24/12/2026)**: i gruppi diventano sei, il massimo previsto: «Altri spettacoli» si unisce a «Teatro e società». Nodi e codici invariati.
- **v0.1.0 (24/12/2026)**: nasce la mappa, su richiesta dell'autore. Le aree A e B vengono dalla vecchia area C della musica; il resto è nuovo (212 nodi).
