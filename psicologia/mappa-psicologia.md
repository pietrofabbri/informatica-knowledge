# Mappa della psicologia: documento madre

**Versione:** 0.1.0 (prima stesura completa) · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Repository:** <https://github.com/pietrofabbri/informatica-knowledge>, cartella `psicologia/`. **Progetto generale:** `../PROGETTO.md`.

## Che cos'è

Una mappa della psicologia come **grafo orientato aciclico delle propedeuticità**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello". Va dalla storia e dai metodi ai processi di base, alla persona, alla società, alla salute e alla professione.

**Stato:** 1047 nodi, 1125 archi di prerequisito, 99 rami, 23 aree in 6 gruppi. Nessun ciclo, nessun riferimento rotto, nessuna inversione di livello. È una **prima stesura non ancora rivista da una persona**.

## Che cosa la mappa non è

- **Non serve per fare diagnosi, su di sé o su altri.** L'area U descrive i quadri clinici per studiarli. Per un disagio reale i nodi di riferimento sono V1.9 (quando e come chiedere aiuto) e R3.12 (a scuola).
- **Non è un manuale di tecniche.** L'area V dice che cosa sono le terapie e quanto sono sostenute dalle prove; per praticarle servono formazione e titoli (W1).
- **Non mette tutte le teorie sullo stesso piano, ma nemmeno ne sceglie una.** Dove una teoria è storica o discussa, il titolo o il segno `⚖` lo dicono.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ≈ stesso tema · ⇄ tema vicino · ◇ discipline da collegare · ▸ tipo di contenuto · ⚖ stato delle prove
```

- **Livelli:** `[1]` primo biennio, `[2]` triennio, `[3]` università, `[4]` specialistico.
- **≈** stesso tema in un'altra mappa. **⇄** tema vicino: utile da confrontare, ma non la stessa cosa.
- **ID stabili:** non si rinumerano; i nodi nuovi vanno in coda al ramo.

**▸ Tipo di contenuto** (assegnato per ramo, quindi indicativo per il singolo nodo):

| Tipo | Significato | Nodi |
|---|---|---|
| `metodo` | come si studia, si misura, si lavora, si insegna | 119 |
| `storia` | come è nata la disciplina | 11 |
| `teoria` | modelli e concetti, con le loro critiche | 136 |
| `ricerca` | risultati e dibattiti | 635 |
| `clinica` | disturbi: descrizione, non strumento di diagnosi | 47 |
| `pratica` | interventi e tecniche | 99 |

**⚖ Stato delle prove.** Presente solo su 131 nodi, quelli che riguardano un effetto o una convinzione precisa. Dove manca non significa "certo": significa che il nodo è un tema, non un'affermazione.

| Stato | Significato | Nodi |
|---|---|---|
| `replicata` | effetto ritrovato più volte, in studi indipendenti | 32 |
| `discussa` | risultati contrastanti o interpretazione aperta | 62 |
| `ridimensionata` | effetto reale, ma più piccolo o più limitato di quanto si racconta | 21 |
| `smentita in parte` | la versione popolare è sbagliata, resta un nucleo valido | 6 |
| `non confermata` | le repliche ampie non hanno ritrovato l'effetto, o lo hanno trovato vicino a zero | 2 |
| `smentita` | convinzione diffusa che le prove contraddicono | 8 |

I giudizi `⚖` sono una **sintesi di Claude**, in gran parte da conoscenza generale. Sono stati confrontati con fonti solo per esaurimento dell'io, priming sociale, studio distribuito e pratica del recupero, stili di apprendimento. Tutti gli altri vanno verificati prima di usarli in un testo o in classe.

## Aree

| Gruppo | Aree (numero di nodi) |
|---|---|
| **Basi e metodo** | [A](mappa-psicologia-A.md) Che cos'è la psicologia: storia e teorie (52)<br>[B](mappa-psicologia-B.md) Metodi di ricerca (50)<br>[C](mappa-psicologia-C.md) Statistica e misura psicologica (37) |
| **Cervello e processi di base** | [D](mappa-psicologia-D.md) Cervello e comportamento (53)<br>[E](mappa-psicologia-E.md) Percezione e azione (42)<br>[F](mappa-psicologia-F.md) Attenzione e coscienza (46)<br>[G](mappa-psicologia-G.md) Apprendimento (35)<br>[H](mappa-psicologia-H.md) Memoria (29) |
| **Pensiero ed emozioni** | [I](mappa-psicologia-I.md) Pensiero e decisione (70)<br>[J](mappa-psicologia-J.md) Linguaggio e comunicazione (37)<br>[K](mappa-psicologia-K.md) Emozioni (49)<br>[L](mappa-psicologia-L.md) Motivazione (28) |
| **Persona e sviluppo** | [M](mappa-psicologia-M.md) Sviluppo (58)<br>[N](mappa-psicologia-N.md) Personalità e differenze individuali (35)<br>[O](mappa-psicologia-O.md) Sé, identità, relazioni strette (35) |
| **Società, scuola, lavoro** | [P](mappa-psicologia-P.md) Psicologia sociale (64)<br>[Q](mappa-psicologia-Q.md) Cultura, comunità, ambiente (33)<br>[R](mappa-psicologia-R.md) Educazione e scuola (39)<br>[S](mappa-psicologia-S.md) Lavoro, economia, sport, tecnologia (47) |
| **Salute e professione** | [T](mappa-psicologia-T.md) Psicologia della salute (35)<br>[U](mappa-psicologia-U.md) Psicopatologia (62)<br>[V](mappa-psicologia-V.md) Psicoterapia e interventi (65)<br>[W](mappa-psicologia-W.md) Professione, applicazioni, didattica (46) |

## Alberatura

**A Che cos'è la psicologia: storia e teorie** (52 nodi): A1 Orientarsi; A2 Radici e nascita; A3 Scuole classiche; A4 Svolta cognitiva e oltre; A5 Questioni di fondo.

**B Metodi di ricerca** (50 nodi): B1 Pensare come un ricercatore; B2 Disegni di ricerca; B3 Metodi qualitativi e misti; B4 Affidabilità della ricerca; B5 Etica della ricerca.

**C Statistica e misura psicologica** (37 nodi): C1 Statistica per la psicologia; C2 Misurare la mente; C3 Strumenti.

**D Cervello e comportamento** (53 nodi): D1 Le basi; D2 Metodi delle neuroscienze; D3 Ritmi, sonno, veglia; D4 Neuropsicologia; D5 Biologia di esperienze complesse.

**E Percezione e azione** (42 nodi): E1 Dai sensi alla percezione; E2 Visione; E3 Altri sensi; E4 Corpo, spazio, tempo; E5 Azione.

**F Attenzione e coscienza** (46 nodi): F1 Attenzione; F2 Funzioni esecutive e controllo; F3 Mente che vaga; F4 Coscienza; F5 Stati alterati.

**G Apprendimento** (35 nodi): G1 Condizionamento; G2 Oltre il condizionamento; G3 Studiare bene; G4 Abitudini ed esperti.

**H Memoria** (29 nodi): H1 Come è fatta la memoria; H2 Memoria di lavoro; H3 Dimenticare e sbagliare; H4 Usare la memoria.

**I Pensiero e decisione** (70 nodi): I1 Concetti e categorie; I2 Ragionamento; I3 Giudizio e intuizione; I4 Decidere; I5 Problemi, creatività, saggezza; I6 Conoscere il proprio pensiero.

**J Linguaggio e comunicazione** (37 nodi): J1 Linguaggio e mente; J2 Acquisire il linguaggio; J3 Leggere e scrivere; J4 Comunicare.

**K Emozioni** (49 nodi): K1 Che cosa sono; K2 Singole emozioni; K3 Regolare le emozioni; K4 Benessere.

**L Motivazione** (28 nodi): L1 Teorie; L2 Obiettivi e azione; L3 Motivazioni specifiche.

**M Sviluppo** (58 nodi): M1 Pensare lo sviluppo; M2 Prima infanzia e infanzia; M3 Adolescenza; M4 Età adulta e vecchiaia; M5 Famiglia.

**N Personalità e differenze individuali** (35 nodi): N1 Personalità; N2 Intelligenza; N3 Differenze.

**O Sé, identità, relazioni strette** (35 nodi): O1 Il sé; O2 Identità; O3 Relazioni strette.

**P Psicologia sociale** (64 nodi): P1 Pensare gli altri; P2 Atteggiamenti e persuasione; P3 Influenza e gruppi; P4 Rapporti tra gruppi; P5 Aiutare e nuocere; P6 Vita sociale digitale.

**Q Cultura, comunità, ambiente** (33 nodi): Q1 Psicologia culturale; Q2 Religione e spiritualità; Q3 Comunità; Q4 Ambiente.

**R Educazione e scuola** (39 nodi): R1 Imparare a scuola; R2 Classe e relazioni; R3 Bisogni educativi e inclusione.

**S Lavoro, economia, sport, tecnologia** (47 nodi): S1 Lavoro e organizzazioni; S2 Economia e consumi; S3 Errore umano, sicurezza, tecnologia; S4 Sport, arte, musica.

**T Psicologia della salute** (35 nodi): T1 Comportamenti e salute; T2 Stress; T3 Malattia e cura.

**U Psicopatologia** (62 nodi): U1 Normalità e disturbo; U2 Ansia, trauma, ossessioni; U3 Umore; U4 Psicosi e altri quadri; U5 Dipendenze e corpo; U6 Età evolutiva.

**V Psicoterapia e interventi** (65 nodi): V1 Curare con le parole; V2 Approcci cognitivo-comportamentali; V3 Approcci psicodinamici; V4 Altri approcci; V5 Interventi oltre la terapia.

**W Professione, applicazioni, didattica** (46 nodi): W1 Diventare psicologo in Italia; W2 Psicologia giuridica; W3 Altri campi; W4 Insegnare la psicologia.

## Collegamenti con le altre discipline

| Verso | Stesso tema (≈) | Tema vicino (⇄) | Da collegare (◇) |
|---|---|---|---|
| Studi contemplativi | 91 | 373 | |
| Logica | 49 | 120 | |
| Informatica | 16 | 75 | |
| Filosofia | | | 118 |
| Linguistica | | | 52 |

Le altre mappe avevano 583 nodi in attesa della psicologia: 549 ora puntano a un nodo preciso. Ne restano 34 (2 della logica, 32 degli studi contemplativi), quasi tutti dottrine o pratiche per cui un parallelo psicologico sarebbe forzato: si potranno collegare solo dopo una lettura più attenta.

**Attenzione ai falsi amici.** La psicologia della Gestalt (A3.1, percezione) e la terapia della Gestalt (V4.2) condividono il nome, non la teoria: per questo solo la seconda è collegata a `con:S2.9`.

## Verifica di copertura

**Non ancora fatta in modo sistematico.** Il confronto previsto con i codici di classificazione di APA PsycInfo (22 categorie e 135 sottocategorie) non è stato completato: l'elenco completo non è stato letto. La stessa APA avverte che quei codici descrivono il contenuto della banca dati, non la disciplina. È il primo controllo da fare nella prossima revisione, insieme all'indice di un manuale universitario.

## Fonti

- Codici di classificazione APA PsycInfo: <https://www.apa.org/pubs/databases/training/class-codes>
- Replicabilità: British Psychological Society, <https://bps.org.uk/research-digest/ten-famous-psychology-findings-its-been-difficult-replicate>; esaurimento dell'io, Hagger e altri 2016, <https://osf.io/jymhe/>, e studio in 36 laboratori, <https://pubmed.ncbi.nlm.nih.gov/34520296/>; repliche in psicologia sociale, <https://www.cambridge.org/core/product/644ABEF1EAF738198007E7836AAC81C3/core-reader>
- Studio efficace: <https://pmc.ncbi.nlm.nih.gov/articles/PMC10950551>. Stili di apprendimento: <https://link.springer.com/article/10.1007/s10648-025-10002-w>
- Coscienza, collaborazione Cogitate: Nature 2025, <https://pubmed.ncbi.nlm.nih.gov/40307561/>
- Futuro del DSM: American Journal of Psychiatry 2026, <https://psychiatryonline.org/doi/pdf/10.1176/appi.ajp.20250878?download=true>. HiTOP: <https://pubmed.ncbi.nlm.nih.gov/39480338/>
- Laurea abilitante: Ordine degli Psicologi dell'Emilia-Romagna, <https://www.ordinepsicologier.it/it/legge-lauree-abilitanti-e-decreti-attuativi-tpv-e-ppv>

## Prossimi passi

1. Completare la verifica di copertura (vedi sopra).
2. Controllare i segni `⚖` uno per uno, con una fonte per ciascuno.
3. Revisione umana, a partire da B, F, G, H, I, K, R: le più utili a scuola.
4. Psicologia dell'educazione e studi contemplativi: verificare che i collegamenti `≈` reggano.
5. Non verificato: situazione normativa dello psicologo scolastico (R3.10).

## Registro modifiche

- **v0.1.0 (22/12/2026)**: prima stesura: 23 aree, 1047 nodi, tipo di contenuto, stato delle prove, ponti con le altre tre mappe.
