# Mappa della pedagogia: documento madre

**Versione:** 0.3.0 (prima stesura) · **Data:** 26/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Codice:** `ped` · **Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `pedagogia/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Una mappa della pedagogia come **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello". Va dalla storia dell'educazione alle teorie, dalla didattica generale alle didattiche delle discipline, dall'infanzia agli adulti, dalle politiche scolastiche alla ricerca educativa.

**Stato:** 532 nodi, 558 archi di prerequisito, 48 rami, 22 aree in 8 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non dice come fare lezione.** Descrive metodi, strumenti e teorie come oggetti di studio: da dove vengono, che cosa sostengono, che cosa se ne sa. Attività, schede e percorsi non fanno parte del progetto.
- **Non sceglie una scuola.** Attivismo, istruzione esplicita, pedagogia critica, personalismo stanno uno accanto all'altro, con le critiche.
- **Non ripete la psicologia dell'educazione.** Come si impara, si ricorda, ci si motiva sta in `psi:G`, `psi:L`, `psi:R`: qui ci sono i collegamenti.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ≈ stesso tema · ⇄ tema vicino · ▸ tipo di contenuto · ⚖ stato delle prove
```

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica.
- **≈** stesso tema in un'altra mappa. **⇄** tema vicino, da confrontare.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo. L'area B non esiste più: era una piccola area pratica del vecchio sapere di supporto, e i suoi 20 codici portano ai nodi di H, I, J, Q, V (`../id-ritirati.json`).

**▸ Tipo di contenuto** (assegnato quasi sempre per ramo, quindi indicativo):

| Tipo | Significato | Nodi |
|---|---|---|
| `teoria` | concetti e modelli, con le loro critiche | 258 |
| `storia` | come si è educato, chi lo ha pensato, quando | 109 |
| `ricerca` | risultati e dibattiti | 105 |
| `metodo` | come si fa ricerca, come funziona una strategia o uno strumento | 40 |
| `descrizione` | come è organizzato un sistema, che cosa dice una norma | 20 |

**⚖ Stato delle prove.** Solo su 17 nodi, quelli che riguardano un effetto misurabile: replicata 8, discussa 4, ridimensionata 3, non confermata 2. Fonti, con DOI e livello di lettura, in [`fonti-prove.md`](fonti-prove.md). Dove manca non significa "certo": significa che il nodo è un tema, non un'affermazione.

## Aree

| Gruppo | Aree (nodi) |
|---|---|
| **Idee e scuola** | [A](mappa-pedagogia-A.md) Idee di educazione, scuola italiana (22) |
| **Storia dell'educazione** | [C](mappa-pedagogia-C.md) Dall'antichità al Settecento (38)<br>[D](mappa-pedagogia-D.md) Otto e Novecento (42)<br>[E](mappa-pedagogia-E.md) Scuola italiana: una storia (23) |
| **Teorie** | [F](mappa-pedagogia-F.md) Concetti e valori (33)<br>[G](mappa-pedagogia-G.md) Teorie dell'apprendimento e dell'istruzione (26) |
| **Didattica generale** | [H](mappa-pedagogia-H.md) Progettazione e curricolo (28)<br>[I](mappa-pedagogia-I.md) Strategie didattiche (26)<br>[J](mappa-pedagogia-J.md) Valutazione (24)<br>[K](mappa-pedagogia-K.md) Tecnologie e media (21) |
| **Età ed esperienze** | [L](mappa-pedagogia-L.md) Infanzia e primo ciclo (18)<br>[M](mappa-pedagogia-M.md) Adolescenti e adulti (19)<br>[N](mappa-pedagogia-N.md) Inclusione e differenze (26)<br>[O](mappa-pedagogia-O.md) Educare fuori dalla scuola (16) |
| **Professione e sistemi** | [P](mappa-pedagogia-P.md) Insegnanti (18)<br>[Q](mappa-pedagogia-Q.md) Sistemi e politiche (32)<br>[R](mappa-pedagogia-R.md) Ricerca educativa (20) |
| **Didattiche delle discipline** | [S](mappa-pedagogia-S.md) Lingue e letterature (23)<br>[T](mappa-pedagogia-T.md) Matematica, scienze, informatica (26)<br>[U](mappa-pedagogia-U.md) Storia, filosofia, arti, corpo (19) |
| **Grandi temi** | [V](mappa-pedagogia-V.md) Cittadinanza, ambiente, valori (20)<br>[W](mappa-pedagogia-W.md) Questioni aperte (12) |

## Alberatura

- **[A](mappa-pedagogia-A.md) Idee di educazione, scuola italiana** (22 nodi): A1 Idee; A2 La scuola italiana.
- **[C](mappa-pedagogia-C.md) Dall'antichità al Settecento** (38 nodi): C1 Mondi antichi; C2 Medioevo; C3 Età moderna.
- **[D](mappa-pedagogia-D.md) Otto e Novecento** (42 nodi): D1 Ottocento; D2 Scuole nuove e attivismo; D3 Dopo il 1945.
- **[E](mappa-pedagogia-E.md) Scuola italiana: una storia** (23 nodi): E1 Dall'Unità al fascismo; E2 La Repubblica.
- **[F](mappa-pedagogia-F.md) Concetti e valori** (33 nodi): F1 Concetti fondamentali; F2 Correnti.
- **[G](mappa-pedagogia-G.md) Teorie dell'apprendimento e dell'istruzione** (26 nodi): G1 Come si pensa che si impari; G2 Modelli dell'istruzione.
- **[H](mappa-pedagogia-H.md) Progettazione e curricolo** (28 nodi): H1 Didattica come campo di studio; H2 Curricolo; H3 Tempi, spazi, ambienti.
- **[I](mappa-pedagogia-I.md) Strategie didattiche** (26 nodi): I1 Metodi; I2 Gestire tempi, gruppi, differenze.
- **[J](mappa-pedagogia-J.md) Valutazione** (24 nodi): J1 Fondamenti; J2 Strumenti e sistemi.
- **[K](mappa-pedagogia-K.md) Tecnologie e media** (21 nodi): K1 Tecnologie dell'educazione; K2 Educare ai media.
- **[L](mappa-pedagogia-L.md) Infanzia e primo ciclo** (18 nodi): L1 Da zero a sei anni; L2 Crescere a scuola.
- **[M](mappa-pedagogia-M.md) Adolescenti e adulti** (19 nodi): M1 Adolescenza e scelta; M2 Adulti e vita intera.
- **[N](mappa-pedagogia-N.md) Inclusione e differenze** (26 nodi): N1 Pedagogia speciale; N2 Culture, lingue, generi.
- **[O](mappa-pedagogia-O.md) Educare fuori dalla scuola** (16 nodi): O1 Famiglia e comunità.
- **[P](mappa-pedagogia-P.md) Insegnanti** (18 nodi): P1 Chi insegna.
- **[Q](mappa-pedagogia-Q.md) Sistemi e politiche** (32 nodi): Q1 Educazione comparata; Q2 Uguaglianza e risorse; Q3 Scuola italiana oggi.
- **[R](mappa-pedagogia-R.md) Ricerca educativa** (20 nodi): R1 Come si studia l'educazione; R2 Leggere le prove.
- **[S](mappa-pedagogia-S.md) Lingue e letterature** (23 nodi): S1 Lingua prima; S2 Lingue straniere e seconde; S3 Letteratura, latino e greco.
- **[T](mappa-pedagogia-T.md) Matematica, scienze, informatica** (26 nodi): T1 Matematica; T2 Scienze; T3 Informatica.
- **[U](mappa-pedagogia-U.md) Storia, filosofia, arti, corpo** (19 nodi): U1 Storia, geografia, società; U2 Filosofia, religioni, logica; U3 Arti e corpo.
- **[V](mappa-pedagogia-V.md) Cittadinanza, ambiente, valori** (20 nodi): V1 Cittadini e pianeta; V2 Persona.
- **[W](mappa-pedagogia-W.md) Questioni aperte** (12 nodi): W1 Discussioni di oggi.

## Legami con le altre mappe

- **Riceve da:** Psicologia 26, Sociologia 20, Diritto e politica 19, Storia 15, Medicina 9, Informatica 8, Filosofia 8, Economia 7, Antropologia 5, Letteratura 5, Geografia, Terra, clima 4, Arte e immagine 4, Linguistica 3, Matematica 3, Tecnica e vita pratica 2, Musica 1, Teatro e danza 1, Religioni 1.
- **È prerequisito di argomenti in:** Teatro e danza 1.

96 argomenti di didattica che stavano nelle altre mappe hanno qui il loro erede.

## Verifica di copertura

Confronto con i quattro settori universitari italiani della pedagogia (decreto ministeriale 639 del 2/5/2024):

| Settore | Dove |
|---|---|
| PAED-01/A Pedagogia generale e sociale | A, F, G, M, N2, O, V, W |
| PAED-01/B Storia della pedagogia e dell'educazione | C, D, E, L2 (letteratura per l'infanzia) |
| PAED-02/A Didattica e pedagogia speciale | H, I, K, N1, S, T, U |
| PAED-02/B Pedagogia sperimentale | J, R |

Politiche e sistemi scolastici (Q) e professione docente (P) attraversano più settori. Il confronto riguarda i nomi dei settori, non un manuale: può mancare qualcosa dentro ciascuno.

## Aggiornamenti verificati (24/12/2026)

- **Maturità (Q3.7, E2.13):** decreto-legge 127/2025, convertito nella legge 164/2025; prima applicazione a giugno 2026, colloquio su quattro discipline, commissioni ridotte (<https://sapere.virgilio.it/scuola/mondo-scuola/esame-di-maturita-2026-nuovo-modello-di-diploma-cosa-cambia>).
- **Disabilità (N1.8):** il d.lgs. 62/2024 si applica in tutta Italia dal 1/1/2027; il PEI resta lo strumento della scuola (<https://www.tecnicadellascuola.it/riforma-disabilita-dal-1-gennaio-2027-il-d-lgs-62-2024-entra-in-vigore-le-ripercussioni-sulla-scuola>).

## Limiti

- Titoli, livelli e prerequisiti vengono da conoscenza generale di Claude, senza un manuale di riferimento. Le fonti riguardano solo i nodi con `⚖`, e nessun lavoro è stato letto per intero.
- Sguardo soprattutto europeo e nordamericano: le tradizioni di altre parti del mondo sono poche (C1.13–C1.15, C2.5, D2.15, D3.1, O1.16).

## Prossimi passi

1. Revisione umana, meglio con chi insegna pedagogia: prima C–G, poi H–J.
2. Fonti per altri nodi con un effetto misurabile (S1.2 fonica, S1.5 grammatica, P1.8 formazione in servizio, V2.6 prevenzione delle dipendenze).
3. Più storia dell'educazione fuori dall'Europa.

## Registro modifiche

- **v0.3.0 (26/12/2026)**: **Spiegazioni di informatica (O–V), linguistica, pedagogia, archivi e biblioteche, teatro e danza**: 2697 argomenti, scritti da un'altra sessione sul ramo `cantiere/spiegazioni` e uniti qui; per informatica H–N tenuti i testi già pubblicati, con 89 fonti in più. Nel repository anche gli strumenti di lavoro (`strumenti/`), la guida per continuare (`CONTRIBUIRE.md`) e il registro dei lavori (`LAVORI.md`). Spiegati 7475 argomenti su 13433.
- **v0.2.2 (25/12/2026)**: i legami con l'etica puntano alla nuova mappa `etica/`. Nodi e codici invariati.
- **v0.2.1 (24/12/2026)**: controllo dei legami con le altre mappe; cambiati: 7 (tolti, spostati o ridimensionati da `≈` e `⟶` a `⇄`); tolti i prerequisiti già compresi in un altro. Nodi e codici invariati. Elenco: [`controlli/legami-2026-12-24.md`](../controlli/legami-2026-12-24.md).
- **v0.2.0 (24/12/2026)**: da sapere di supporto (38 nodi) a mappa principale, su richiesta dell'autore: 532 nodi, 17 giudizi sulle prove con fonte. Raccoglie, come conoscenza, le didattiche tolte dalle altre mappe.
- **v0.1.0 (24/12/2026)**: piccola mappa di supporto, due aree.
