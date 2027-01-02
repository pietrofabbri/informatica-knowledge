# Mappa: Etica. Documento madre

**Versione:** 0.2.0 (prima stesura) · **Data:** 02/01/2027 · **Autore:** Pietro Fabbri (con Claude) · **Fonti:** `fonti-prove.md`, `../fonti.json`
**Codice:** `eti` · **Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `etica/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Come si ragiona su che cosa è bene fare e che persone essere: le domande di fondo, le teorie, la vita morale di tutti i giorni, la storia e le etiche delle culture, e i problemi concreti: nascere, curarsi, morire, ricerca, genetica, animali, ambiente, giustizia, pena, guerra, lavoro, professioni, tecnica e intelligenza artificiale.

Come le altre mappe è un **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

**Stato:** 320 nodi, 321 archi di prerequisito, 56 rami, 18 aree in 6 gruppi; 372 collegamenti con le altre mappe. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

**Spiegazioni:** tutti i 320 argomenti ne hanno una, in `spiegazioni-etica-X.md`; 317 indicano una fonte.

**Origine:** 63 nodi vengono dalle aree Q e R della filosofia (v0.2.1), con legami e fonti; 257 sono nuovi.

## Che cosa la mappa non è

- **Non dice chi ha ragione.** Su aborto, fine vita, pena, guerra, animali, migrazioni espone gli argomenti delle diverse parti. Se una spiegazione sembra prendere posizione è un errore da segnalare.
- **Non è consulenza** medica, legale o personale. Dove cita leggi dà un orientamento: le regole cambiano e differiscono tra Paesi.
- **Non ripete le altre mappe.** Il diritto vigente sta in `dir`, la cura in `med`, l'etica dell'IA dal lato tecnico in `inf:U` e `inf:O`, le etiche contemplative in `con:V`, la giustizia come teoria politica in `fil:T`: qui c'è il lato morale, collegato con `≈` o `⇄`.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ⟶ aiuta a capire (altre mappe) · ≈ stesso tema · ⇄ tema vicino · ▸ tipo di contenuto · ⚖ sondaggio o stato delle prove
```

- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

| ▸ Tipo | Significato | Nodi |
|---|---|---|
| `teoria` | concetti, tesi, argomenti con le loro critiche | 273 |
| `storia` | autori e correnti | 21 |
| `tradizione` | etiche di popoli, culture, religioni | 13 |
| `metodo` | come si ragiona su una questione morale | 9 |
| `pratica` | esercizi e modi di vivere | 4 |

**⚖** su 17 nodi: `sondaggio` 15, `replicata` 1, `non confermata` 1. `sondaggio` dice come si dividono i filosofi: non è una prova. Fonti: [`fonti-prove.md`](fonti-prove.md).

## Alberatura

- **[A](mappa-etica-A.md) Orientarsi** (28 nodi): A1 Che cos'è l'etica; A2 Etica e altre regole; A3 Le parole della morale; A4 Ragionare di etica.
- **[B](mappa-etica-B.md) Da dove viene il bene** (25 nodi): B1 Fatti, valori, verità; B2 Relativismo e disaccordo; B3 Ragioni e motivi; B4 Come conosciamo il bene.
- **[C](mappa-etica-C.md) Conseguenze** (17 nodi): C1 L'idea; C2 Varianti; C3 Obiezioni.
- **[D](mappa-etica-D.md) Doveri e principi** (20 nodi): D1 Kant; D2 Principi plurali; D3 Permesso, dovuto, di più.
- **[E](mappa-etica-E.md) Virtù e cura** (17 nodi): E1 Etica delle virtù; E2 Etica della cura; E3 Etiche femministe e critiche.
- **[F](mappa-etica-F.md) Contratto, confronti, dilemmi** (15 nodi): F1 Morale come accordo; F2 Teorie a confronto; F3 Dilemmi.
- **[G](mappa-etica-G.md) Emozioni, coscienza, responsabilità** (20 nodi): G1 Sentire e volere il bene; G2 Coscienza e integrità; G3 Responsabilità.
- **[H](mappa-etica-H.md) Le relazioni** (18 nodi): H1 Parola data e verità; H2 Legami; H3 Dopo il torto.
- **[I](mappa-etica-I.md) Vivere bene** (10 nodi): I1 La vita buona; I2 Pratica personale.
- **[J](mappa-etica-J.md) Storia dell'etica occidentale** (21 nodi): J1 Antichi; J2 Medioevo e prima età moderna; J3 Moderni; J4 Novecento e oggi.
- **[K](mappa-etica-K.md) Etiche dei popoli e delle religioni** (15 nodi): K1 Asia; K2 Tradizioni abramitiche; K3 Africa, Americhe, mondo.
- **[L](mappa-etica-L.md) Nascere, curarsi, morire** (24 nodi): L1 Principi della cura; L2 Inizio della vita; L3 Malattia, limiti, fine; L4 Cura della mente e differenza.
- **[M](mappa-etica-M.md) Ricerca e biotecnologie** (15 nodi): M1 Fare ricerca; M2 Modificare la vita; M3 Cervello e tecnologie.
- **[N](mappa-etica-N.md) Animali, ambiente, clima** (17 nodi): N1 Animali; N2 Ambiente; N3 Clima e futuro.
- **[O](mappa-etica-O.md) Giustizia e diritti** (16 nodi): O1 Che cos'è la giustizia; O2 Diritti; O3 Giustizia nel mondo.
- **[P](mappa-etica-P.md) Pena, guerra, disobbedienza** (14 nodi): P1 Punire; P2 Guerra e pace; P3 Obbedire e disobbedire.
- **[Q](mappa-etica-Q.md) Lavoro, denaro, professioni** (12 nodi): Q1 Economia; Q2 Professioni.
- **[R](mappa-etica-R.md) Tecnica, dati, intelligenza artificiale** (16 nodi): R1 Tecnologia e valori; R2 Intelligenza artificiale; R3 Informazione.

## Collegamenti con le altre discipline

372 collegamenti, contati il 25/12/2026.

| Mappa | Serve o aiuta prima (⟵) | Si apre dopo (⟶) | Stesso tema (≈) | Tema vicino (⇄) |
|---|---|---|---|---|
| Filosofia | 10 | 6 | 41 | 51 |
| Psicologia |  |  | 8 | 42 |
| Studi contemplativi |  | 9 | 7 | 25 |
| Diritto e politica | 6 |  |  | 24 |
| Informatica |  |  | 10 | 15 |
| Biologia | 7 |  |  | 10 |
| Medicina | 3 | 1 | 2 | 9 |
| Storia |  |  |  | 13 |
| Fonti e spirito critico |  |  |  | 12 |
| Logica |  |  | 4 | 7 |
| Economia | 3 |  | 1 | 7 |
| Pedagogia |  |  | 1 | 5 |
| Antropologia | 2 |  |  | 3 |
| Greco e latino |  |  |  | 5 |
| Sociologia |  |  |  | 5 |
| Religioni |  |  |  | 4 |
| Geografia, Terra, clima | 1 |  |  | 3 |
| Sanscrito e pali |  |  |  | 3 |
| Tecnica e vita pratica |  |  |  | 3 |
| Linguistica |  |  |  | 1 |
| Fisica e astronomia |  |  |  | 1 |
| Lingue sinotibetane |  |  |  | 1 |
| Archivi e biblioteche |  |  |  | 1 |

## Verifica di copertura

Confronto con le voci di etica nell'indice della Stanford Encyclopedia of Philosophy (consultato il 25/12/2026): metaetica, teorie normative, psicologia morale, bioetica, ambiente, giustizia, tecnica hanno tutte un'area. Lasciati fuori di proposito: singoli autori minori e le questioni interne più specialistiche. Il confronto è stato fatto da Claude leggendo i titoli delle voci, non il loro contenuto.

## Limiti

- Titoli, livelli, prerequisiti e spiegazioni vengono da conoscenza generale di Claude. Le fonti indicate accanto alle spiegazioni servono a verificare: è stato controllato che esistano, non sono state rilette.
- La Stanford Encyclopedia è in inglese e guarda soprattutto alla filosofia analitica: le etiche non occidentali (area K) hanno meno nodi e meno fonti.
- Le etiche religiose (K2) hanno un nodo per tradizione: molto meno di quanto ciascuna meriti.
- Leggi, linee guida e regole sull'IA (L, M, R) invecchiano in fretta e vanno ricontrollate per prime.

## Registro modifiche

- **v0.2.0 (02/01/2027)**: **Rami con pochi argomenti**: 7 argomenti nuovi in etica, diritto e geografia, tutti con una fonte; gli altri rami corti restano così, con il motivo in `controlli/profondita-2027-01-02.md`. Finito il lavoro sulla profondità.
- **v0.1.0 (25/12/2026)**: nasce la mappa, su richiesta dell'autore (320 nodi, tutti con una spiegazione).
