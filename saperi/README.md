# Saperi di supporto: regole comuni e indice

**Data:** 24/12/2026 · **Autore:** Pietro Fabbri (con Claude) · **Progetto generale:** `../PROGETTO.md`.

## Che cosa sono

15 mappe, **una per disciplina**, nate per dare alle 15 mappe principali (informatica, logica, linguistica, greco e latino, sanscrito e pali, lingue sinotibetane, psicologia, studi contemplativi, filosofia, etica, pedagogia, musica, teatro e danza, archivi e biblioteche, fonti e spirito critico) le conoscenze di contorno di cui hanno bisogno, e poi ampliate fino a coprire i temi principali di ciascuna.

In tutto 2735 nodi. I collegamenti che aiutano a capire un argomento di una mappa principale sono 1379; i prerequisiti presi da un'altra mappa sono 254. È una **prima stesura non ancora rivista da una persona**. La pedagogia, che stava qui, è diventata una mappa principale (`../pedagogia/`); lo stesso è successo alla musica (`../musica/`) e a teatro e danza (`../teatro/`).

### Scienze e tecnica

| Disciplina | Codice | Nodi | Aree | Che cosa contiene |
|---|---|---|---|---|
| **[Matematica](matematica/mappa-matematica.md)** | `mat` | 177 | 4 | geometria, strutture, numeri, analisi, probabilità, storia e idee. Matematica di base, discreta e statistica stanno anche in informatica, area A, da dove questa mappa è collegata |
| **[Fisica e astronomia](fisica/mappa-fisica.md)** | `fis` | 211 | 4 | moto, fluidi, energia, onde, elettricità, materia, quanti, particelle, sistema solare, stelle e universo, relatività; i circuiti stanno in informatica, area C |
| **[Chimica](chimica/mappa-chimica.md)** | `chi` | 121 | 3 | sostanze, elementi, legami, reazioni, composti inorganici e organici, molecole della vita, laboratorio, materiali e tossici |
| **[Biologia](biologia/mappa-biologia.md)** | `bio` | 217 | 3 | cellula, geni, microbi, piante, animali gruppo per gruppo, fisiologia, evoluzione, storia della vita, ambienti, comportamento animale: genomi e bioinformatica stanno in informatica, area S |
| **[Medicina](medicina/mappa-medicina.md)** | `med` | 311 | 6 | corpo, ragionamento medico, malattie per tipo e per apparato, cure, età della vita, salute pubblica, scelte difficili. Serve per orientarsi, non per curarsi o fare diagnosi: per quello c'è il medico |
| **[Geografia, Terra, clima](geografia/mappa-geografia.md)** | `geo` | 167 | 2 | rocce, forme del terreno, tempo profondo, aria e acqua, clima, carte, regioni del mondo, geografia umana |
| **[Tecnica e vita pratica](tecnica/mappa-tecnica.md)** | `tec` | 199 | 3 | macchine, energia, materiali, trasporti, elettronica, costruzioni, libri, agricoltura e cibo, casa, abiti, lavoro manuale |

### Società

| Disciplina | Codice | Nodi | Aree | Che cosa contiene |
|---|---|---|---|---|
| **[Antropologia](antropologia/mappa-antropologia.md)** | `ant` | 121 | 3 | cultura, etnografia, scuole di pensiero, riti, feste, parentela, cura, popoli, tecniche del corpo |
| **[Sociologia](sociologia/mappa-sociologia.md)** | `soc` | 141 | 2 | concetti, classici, disuguaglianze, istituzioni, vita quotidiana, media, sport e tempo libero, conflitto e pace, migrazioni |
| **[Economia](economia/mappa-economia.md)** | `eco` | 103 | 2 | scelta, mercati, imprese, istituzioni, moneta, finanza, paesi, scuole di pensiero |
| **[Diritto e politica](diritto/mappa-diritto.md)** | `dir` | 199 | 5 | Stato, Costituzione, organizzazioni internazionali, processo, diritto privato, pubblico e penale, teoria e storia, scienza politica. Serve per orientarsi, non sostituisce un avvocato |

### Storia, arti, religioni

| Disciplina | Codice | Nodi | Aree | Che cosa contiene |
|---|---|---|---|---|
| **[Storia](storia/mappa-storia.md)** | `sto` | 290 | 4 | metodo e storia del mondo fuori da quella greca e romana, che è in Greco e latino (aree S e T) |
| **[Religioni](religioni/mappa-religioni.md)** | `rel` | 148 | 2 | grandi tradizioni e loro correnti, miti e credenze, religioni antiche e nuove; pratiche e dottrine contemplative stanno negli studi contemplativi |
| **[Letteratura](letteratura/mappa-letteratura.md)** | `let` | 155 | 2 | strumenti di lettura, generi, critica, letteratura italiana e letterature per lingua |
| **[Arte e immagine](arte/mappa-arte.md)** | `art` | 175 | 2 | guardare un'opera, generi, tecniche, arti applicate, storia dell'arte, fotografia, cinema, architettura, moda |

## Regole

1. **Un nodo entra per due ragioni:** aiuta a capire qualcosa in un'altra mappa, oppure è un tema che chi conosce la disciplina si aspetta di trovare. Deve avere almeno un prerequisito, o un nodo che ne dipenda: niente argomenti isolati.
2. **Si parte da zero.** Per ogni nodo ci sono i prerequisiti fino alla base, nella stessa disciplina o in un'altra.
3. **Non si ripete ciò che c'è già.** Matematica discreta e statistica, circuiti, genomi, teoria dei giochi stanno in informatica (aree A, C, S); quando un tema compare da due lati, per esempio il limite come idea e come calcolo, i due nodi sono collegati; statistica per la ricerca e cervello in psicologia (C, D); storia greca e romana in greco e latino (S, T); pratiche religiose negli studi contemplativi; bioetica in filosofia (R1).
4. **Solo conoscenza.** Niente lezioni, attività, percorsi.
5. **Medicina e diritto servono per orientarsi**, non per curarsi, fare diagnosi o decidere una causa.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti · ⟶ nodi di altre mappe che aiuta a capire · ▸ tipo di contenuto
```

- **⟵** prerequisiti, anche di altre mappe: `⟵ B1.6, bio:A1.8, inf:A6.1.3`.
- **⟶** "aiuta a capire": è un **sostegno, non un obbligo**. Il nodo sostenuto si può affrontare anche senza, con più fatica. Per questo non compare tra i prerequisiti delle mappe principali e non ne cambia i livelli.
- **Livelli:** `[1]` di base, `[2]` intermedio, `[3]` avanzato, `[4]` specialistico: indicano la **difficoltà**, non una classe scolastica. Un nodo non può essere più facile dei suoi prerequisiti, né più difficile di ciò che sostiene.
- **ID stabili:** non si rinumerano, i nodi nuovi vanno in coda al ramo.

`valida-mappa.py` controlla: ID, prerequisiti e destinazioni esistenti; livelli; con `--ponti` anche che nessun nodo sia isolato, che non ci siano cicli tra mappe e che i livelli tornino tra una mappa e l'altra.

## Vecchi codici

Per poche ore i saperi di supporto sono stati una mappa sola, con codice `sup`. I codici nuovi sono in [`../id-ritirati.json`](../id-ritirati.json); i vecchi link del sito continuano a funzionare.

## Come sono state fatte

Titoli, livelli e prerequisiti vengono da conoscenza generale di Claude, senza un manuale di riferimento. Ogni collegamento verso un'altra mappa è stato riletto accanto al titolo di arrivo. I nodi nuovi sono stati confrontati per somiglianza con tutti gli altri titoli, per non creare doppioni. Per medicina e diritto le novità di legge citate sono state controllate sul web il 24/12/2026: elenco e fonti nei loro documenti madre. Non ci sono etichette sullo stato delle prove.

## Aggiungere una disciplina o un nodo

1. Nodo: una riga in coda al ramo, con almeno un prerequisito o un `⟶`.
2. Disciplina: cartella `saperi/<nome>/` con `mappa-<nome>-A.md` e documento madre, più una voce in `../mappe.json` con `"supporto": true` e `"famiglia"` (`scienze`, `societa` o `arti`, che ne decide il colore).
3. Validare la mappa, poi `python3 valida-mappa.py --ponti`.

Se una di queste mappe cresce fino a valere per sé, come è successo a pedagogia, musica e teatro: togliere `"supporto"` e `"famiglia"`, spostare la cartella fuori da `saperi/` e darle un colore proprio nei tre file indicati in `../00-LEGGIMI-ripartenza.md`.

## Prossimi passi

1. Revisione umana: prima medicina e diritto, dove un errore pesa di più.
2. Medicina e diritto da ricontrollare ogni anno: norme e linee guida cambiano.
