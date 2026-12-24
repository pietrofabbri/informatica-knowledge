# Saperi di supporto: regole comuni e indice

**Data:** 24/12/2026 · **Autore:** Pietro Fabbri (con Claude) · **Progetto generale:** `../PROGETTO.md`.

## Che cosa sono

16 mappe, **una per disciplina**, nate per dare alle 10 mappe principali (informatica, logica, linguistica, greco e latino, sanscrito e pali, lingue sinotibetane, psicologia, studi contemplativi, filosofia, pedagogia) le conoscenze di contorno di cui hanno bisogno, e poi ampliate fino a coprire i temi principali di ciascuna.

In tutto 1550 nodi. I collegamenti che aiutano a capire un argomento di una mappa principale sono 1372; i prerequisiti presi da un'altra mappa sono 266. È una **prima stesura non ancora rivista da una persona**. La pedagogia, che stava qui, è diventata una mappa principale (`../pedagogia/`).

### Scienze e tecnica

| Disciplina | Codice | Nodi | Aree | Che cosa contiene |
|---|---|---|---|---|
| **[Matematica](matematica/mappa-matematica.md)** | `mat` | 107 | 4 | geometria, strutture, numeri, misura e caso, storia e idee. La matematica di base e discreta sta già in informatica, area A |
| **[Fisica e astronomia](fisica/mappa-fisica.md)** | `fis` | 98 | 4 | moto, energia, onde, materia, quanti, cielo, relatività: l'elettricità e l'elettronica stanno in informatica, area C |
| **[Chimica](chimica/mappa-chimica.md)** | `chi` | 53 | 3 | sostanze, legami, reazioni, molecole della vita, materiali e tossici |
| **[Biologia](biologia/mappa-biologia.md)** | `bio` | 90 | 3 | cellula, geni, regni, evoluzione, ecologia, comportamento animale: genomi e bioinformatica stanno in informatica, area S |
| **[Medicina](medicina/mappa-medicina.md)** | `med` | 220 | 6 | corpo, ragionamento medico, malattie per tipo e per apparato, cure, età della vita, salute pubblica, scelte difficili. Serve per orientarsi, non per curarsi o fare diagnosi: per quello c'è il medico |
| **[Geografia, Terra, clima](geografia/mappa-geografia.md)** | `geo` | 70 | 2 | rocce e tempo profondo, clima, carte, regioni, popolazioni |
| **[Tecnica e vita pratica](tecnica/mappa-tecnica.md)** | `tec` | 53 | 2 | macchine, costruzioni, libri e strumenti, orto, cucina, lavoro manuale |

### Società

| Disciplina | Codice | Nodi | Aree | Che cosa contiene |
|---|---|---|---|---|
| **[Antropologia](antropologia/mappa-antropologia.md)** | `ant` | 87 | 3 | cultura, etnografia, scuole di pensiero, riti, parentela, cura, tecniche del corpo |
| **[Sociologia](sociologia/mappa-sociologia.md)** | `soc` | 74 | 2 | concetti, classici, disuguaglianze, istituzioni, media, migrazioni |
| **[Economia](economia/mappa-economia.md)** | `eco` | 67 | 2 | scelta, mercati, istituzioni, moneta, paesi, scuole di pensiero |
| **[Diritto e politica](diritto/mappa-diritto.md)** | `dir` | 161 | 5 | Stato, Costituzione, organizzazioni internazionali, processo, diritto privato, pubblico e penale, teoria e storia, scienza politica. Serve per orientarsi, non sostituisce un avvocato |

### Storia, arti, religioni

| Disciplina | Codice | Nodi | Aree | Che cosa contiene |
|---|---|---|---|---|
| **[Storia](storia/mappa-storia.md)** | `sto` | 147 | 4 | metodo e storia del mondo fuori da quella greca e romana, che è in Greco e latino (aree S e T) |
| **[Religioni](religioni/mappa-religioni.md)** | `rel` | 73 | 2 | conoscenze di base sulle grandi tradizioni; pratiche e dottrine stanno negli studi contemplativi |
| **[Letteratura](letteratura/mappa-letteratura.md)** | `let` | 81 | 2 | strumenti di lettura, generi, critica, letteratura italiana e del mondo |
| **[Arte e immagine](arte/mappa-arte.md)** | `art` | 82 | 2 | guardare un'opera, tecniche, storia dell'arte, fotografia, cinema, architettura, moda |
| **[Musica, danza, teatro](musica/mappa-musica.md)** | `mus` | 87 | 3 | elementi, forme, tradizioni europee e del mondo; danza, teatro, voce in scena |

## Regole

1. **Un nodo entra per due ragioni:** aiuta a capire qualcosa in un'altra mappa, oppure è un tema che chi conosce la disciplina si aspetta di trovare. Deve avere almeno un prerequisito, o un nodo che ne dipenda: niente argomenti isolati.
2. **Si parte da zero.** Per ogni nodo ci sono i prerequisiti fino alla base, nella stessa disciplina o in un'altra.
3. **Non si ripete ciò che c'è già.** Matematica di base, probabilità e statistica, elettricità, genomi, teoria dei giochi stanno in informatica (aree A, C, S); statistica per la ricerca e cervello in psicologia (C, D); storia greca e romana in greco e latino (S, T); pratiche religiose negli studi contemplativi; bioetica in filosofia (R1).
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

Se una di queste mappe cresce fino a valere per sé, come è successo alla pedagogia: togliere `"supporto"` e `"famiglia"`, spostare la cartella fuori da `saperi/` e darle un colore proprio nei tre file indicati in `../00-LEGGIMI-ripartenza.md`.

## Prossimi passi

1. Revisione umana: prima medicina e diritto, dove un errore pesa di più.
2. Medicina e diritto da ricontrollare ogni anno: norme e linee guida cambiano.
