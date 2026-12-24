# Mappa: Saperi di supporto. Documento madre

**Versione:** 0.1.0 (prima stesura) · **Data:** 24/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `supporto/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Raccoglie gli argomenti di discipline **senza una mappa propria** (matematica oltre quella già in informatica, fisica, chimica, biologia, medicina, antropologia, sociologia, economia, diritto, storia, geografia, arti, letteratura, religioni, pedagogia, tecnica) che servono a capire ciò che è già nelle altre mappe.

**Regola di ingresso:** un nodo entra solo se aiuta a capire almeno un nodo di un'altra mappa, oppure se è un prerequisito di un nodo che lo fa. Il validatore rifiuta i nodi che non servono a nulla.

**Stato:** 297 nodi in 41 rami, 322 archi di prerequisito interni, 16 prerequisiti presi da altre mappe, 936 collegamenti di sostegno verso 792 nodi. Quasi tutti sostengono direttamente un'altra mappa; quelli che non lo fanno (1) ci sono perché un altro nodo di supporto li richiede. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non è una mappa di medicina, antropologia, storia o delle altre discipline.** Mancano parti enormi, apposta. Che un tema non ci sia vuol dire solo che nessun'altra mappa lo richiama.
- **Non ripete ciò che c'è già.** La matematica di base, la probabilità, la statistica, l'elettricità, la genetica e i sistemi complessi stanno in informatica (aree A, C, S), la statistica per la ricerca e il cervello in psicologia (C, D), la storia greca e romana in greco e latino (S, T).
- **I nodi di medicina e diritto servono per orientarsi**, non per curarsi, diagnosticare o decidere una causa.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti · ⟶ nodi di altre mappe che aiuta a capire · ▸ tipo di contenuto
```

- **⟵** prerequisiti, anche di altre mappe: `⟵ B1.6, inf:A6.1.3`.
- **⟶** "aiuta a capire": `⟶ psi:E3.1`. È un **sostegno, non un obbligo**: il nodo sostenuto si può affrontare anche senza, con più fatica o meno profondità. Per questo non compare tra i prerequisiti delle altre mappe e non ne cambia i livelli.
- **Livelli:** `[1]` primo biennio, `[2]` triennio, `[3]` università, `[4]` specialistico. Un sapere di supporto non può essere più difficile del nodo che sostiene.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

Controlli automatici: ID, prerequisiti e destinazioni esistenti; nessun nodo inutile; nessun ciclo, nemmeno passando da una mappa all'altra; livelli.

## Aree

| Gruppo | Aree (numero di nodi) |
|---|---|
| **Numeri, materia, Terra** | [A](mappa-supporto-A.md) Matematica (20)<br>[B](mappa-supporto-B.md) Fisica e cielo (17)<br>[C](mappa-supporto-C.md) Chimica, Terra, clima (15) |
| **Vita e corpo** | [D](mappa-supporto-D.md) Biologia ed evoluzione (18)<br>[E](mappa-supporto-E.md) Corpo umano (18)<br>[F](mappa-supporto-F.md) Medicina e salute pubblica (24) |
| **Società** | [G](mappa-supporto-G.md) Antropologia culturale (26)<br>[H](mappa-supporto-H.md) Sociologia (16)<br>[I](mappa-supporto-I.md) Economia (11)<br>[J](mappa-supporto-J.md) Diritto e politica (18) |
| **Tempo e luoghi** | [K](mappa-supporto-K.md) Storia (33)<br>[L](mappa-supporto-L.md) Geografia e popolazioni (8) |
| **Arti, lettere, religioni** | [M](mappa-supporto-M.md) Arte e immagine (14)<br>[N](mappa-supporto-N.md) Musica, danza, teatro (13)<br>[O](mappa-supporto-O.md) Letteratura (10)<br>[P](mappa-supporto-P.md) Religioni: conoscenze di base (14) |
| **Scuola e vita pratica** | [Q](mappa-supporto-Q.md) Scuola e pedagogia (11)<br>[R](mappa-supporto-R.md) Tecnica, materiali, vita pratica (11) |

## Alberatura

**A Matematica** (20 nodi): A1 Spazio e forme; A2 Numeri e strutture; A3 Misurare e contare.

**B Fisica e cielo** (17 nodi): B1 Materia, energia, onde; B2 Tempo, spazio, universo.

**C Chimica, Terra, clima** (15 nodi): C1 Sostanze; C2 Terra e tempo profondo.

**D Biologia ed evoluzione** (18 nodi): D1 Viventi; D2 Evoluzione; D3 Comportamento animale.

**E Corpo umano** (18 nodi): E1 Apparati; E2 Sensi e voce; E3 Muoversi.

**F Medicina e salute pubblica** (24 nodi): F1 Ragionare in medicina; F2 Malattie, cure, prevenzione; F3 Curare insieme.

**G Antropologia culturale** (26 nodi): G1 Guardare gli altri e sé stessi; G2 Riti, simboli, credenze; G3 Società e corpi.

**H Sociologia** (16 nodi): H1 Vivere in società; H2 Moderno e contemporaneo.

**I Economia** (11 nodi): I1 Scegliere e scambiare; I2 Economia e società.

**J Diritto e politica** (18 nodi): J1 Stato e potere; J2 Regole in pratica.

**K Storia** (33 nodi): K1 Mondo antico e medievale fuori da Grecia e Roma; K2 Età moderna; K3 Novecento.

**L Geografia e popolazioni** (8 nodi): L1 Luoghi e persone.

**M Arte e immagine** (14 nodi): M1 Guardare; M2 Storie e linguaggi.

**N Musica, danza, teatro** (13 nodi): N1 Suoni; N2 Corpo in scena.

**O Letteratura** (10 nodi): O1 Strumenti; O2 Opere e autori da conoscere.

**P Religioni: conoscenze di base** (14 nodi): P1 Orientarsi; P2 Le grandi tradizioni in breve.

**Q Scuola e pedagogia** (11 nodi): Q1 Pensare la scuola; Q2 Fare lezione.

**R Tecnica, materiali, vita pratica** (11 nodi): R1 Costruire e misurare; R2 Vita pratica.

## Che cosa sostiene

| Mappa | Collegamenti | Nodi sostenuti | Nodi della mappa |
|---|---|---|---|
| Studi contemplativi | 256 | 213 | 1333 |
| Psicologia | 176 | 155 | 1075 |
| Filosofia | 129 | 107 | 712 |
| Greco e latino | 125 | 94 | 586 |
| Linguistica | 85 | 77 | 923 |
| Informatica | 78 | 69 | 2447 |
| Sanscrito e pali | 30 | 26 | 328 |
| Logica | 29 | 26 | 1034 |
| Lingue sinotibetane | 28 | 25 | 330 |

Un nodo non sostenuto non è per forza un nodo che sta in piedi da solo: può mancare il collegamento.

## Come è stata fatta

Ho riletto i titoli delle aree che più si appoggiano ad altre discipline (non tutte le aree delle nove mappe), chiedendomi quali presuppongono conoscenze che nel progetto non ci sono, e ho scritto solo quelle, con i loro prerequisiti. Ogni collegamento è stato riletto accanto al titolo di arrivo. Titoli, livelli e collegamenti vengono da conoscenza generale di Claude, senza un manuale o un programma come riferimento, e non ci sono etichette sullo stato delle prove.

## Quando un'area merita una mappa propria

Se un'area cresce molto, o se la si vuole insegnare per sé, conviene farne una mappa vera. I nodi di qui allora restano, con lo stesso ID, e si collegano alla mappa nuova.

## Prossimi passi

1. Revisione: prima E e F (corpo e medicina) e J (diritto), dove un errore pesa di più.
2. Segnare i nodi delle altre mappe che sembrano ancora scoperti.
3. Decidere quale area far crescere per prima.

## Registro modifiche

- **v0.1.0 (24/12/2026)**: prima stesura: 18 aree, 297 nodi, 936 collegamenti di sostegno. Nuovo segno `⟶ codice:ID` tra mappe.
