# Saperi di supporto: regole comuni e indice

**Data:** 24/12/2026 · **Autore:** Pietro Fabbri (con Claude) · **Progetto generale:** `../PROGETTO.md`.

## Che cosa sono

17 piccole mappe, **una per disciplina**, con gli argomenti che servono a capire le nove mappe principali (informatica, logica, linguistica, greco e latino, sanscrito e pali, lingue sinotibetane, psicologia, studi contemplativi, filosofia).

In tutto 839 nodi: 297 vengono dalla vecchia mappa unica, 542 sono i prerequisiti e gli approfondimenti che mancavano. I collegamenti di sostegno verso le mappe principali sono 1247; i prerequisiti presi da un'altra disciplina sono 227. È una **prima stesura non ancora rivista da una persona**.

### Scienze e tecnica

| Disciplina | Codice | Nodi | Aree | Che cosa contiene |
|---|---|---|---|---|
| **[Matematica](matematica/mappa-matematica.md)** | `mat` | 63 | 3 | geometria, strutture, misura e caso. La matematica di base e discreta sta già in informatica, area A |
| **[Fisica e astronomia](fisica/mappa-fisica.md)** | `fis` | 60 | 4 | moto, energia, onde, cielo, relatività e quanti: l'elettricità e l'elettronica stanno già in informatica, area C |
| **[Chimica](chimica/mappa-chimica.md)** | `chi` | 27 | 3 | sostanze, legami, reazioni, materiali e tossici |
| **[Biologia](biologia/mappa-biologia.md)** | `bio` | 49 | 3 | cellula, geni, evoluzione, ecologia, comportamento animale: genomi e bioinformatica stanno in informatica, area S |
| **[Medicina](medicina/mappa-medicina.md)** | `med` | 90 | 4 | corpo, ragionamento medico, malattie e cure. Serve per orientarsi, non per curarsi o fare diagnosi: per quello c'è il medico |
| **[Geografia, Terra, clima](geografia/mappa-geografia.md)** | `geo` | 42 | 2 | carte, regioni, popolazioni, tempo profondo e clima |
| **[Tecnica e vita pratica](tecnica/mappa-tecnica.md)** | `tec` | 27 | 2 | macchine, costruzioni, libri e strumenti, orto, cucina, lavoro manuale |

### Società

| Disciplina | Codice | Nodi | Aree | Che cosa contiene |
|---|---|---|---|---|
| **[Antropologia](antropologia/mappa-antropologia.md)** | `ant` | 54 | 3 | cultura, etnografia, riti, parentela, tecniche del corpo |
| **[Sociologia](sociologia/mappa-sociologia.md)** | `soc` | 41 | 2 | norme, disuguaglianze, istituzioni, media, migrazioni |
| **[Economia](economia/mappa-economia.md)** | `eco` | 36 | 2 | scelta, prezzi, incentivi, beni comuni, disuguaglianza, economie antiche |
| **[Diritto e politica](diritto/mappa-diritto.md)** | `dir` | 46 | 2 | Stato, Costituzione, diritti, processo, professioni. Serve per orientarsi, non sostituisce un avvocato |
| **[Scuola e pedagogia](pedagogia/mappa-pedagogia.md)** | `ped` | 38 | 2 | idee di scuola, organizzazione, progettare, insegnare, valutare |

### Storia, arti, religioni

| Disciplina | Codice | Nodi | Aree | Che cosa contiene |
|---|---|---|---|---|
| **[Storia](storia/mappa-storia.md)** | `sto` | 90 | 4 | ciò che sta fuori dalla storia greca e romana, che è in Greco e latino (aree S e T) |
| **[Religioni](religioni/mappa-religioni.md)** | `rel` | 44 | 2 | conoscenze di base sulle grandi tradizioni; pratiche e dottrine stanno negli studi contemplativi |
| **[Letteratura](letteratura/mappa-letteratura.md)** | `let` | 40 | 2 | strumenti di lettura, generi, autori richiamati dalle altre mappe |
| **[Arte e immagine](arte/mappa-arte.md)** | `art` | 45 | 2 | guardare un'opera, momenti di storia dell'arte, fotografia, cinema, architettura |
| **[Musica, danza, teatro](musica/mappa-musica.md)** | `mus` | 47 | 3 | ritmo, altezze, timbro, stili; danza, teatro, voce in scena |

## Regole

1. **Ogni nodo serve a qualcosa.** Entra solo se aiuta a capire un nodo di una mappa principale, oppure se è un prerequisito di un nodo che lo fa. La catena può attraversare più discipline: `fis:B2.3` Lenti serve a `med:A3.2` Occhio, che serve a `psi:E2.1`.
2. **Si parte da zero.** Per ogni nodo ci sono i prerequisiti fino alla base, nella stessa disciplina o in un'altra.
3. **Non si ripete ciò che c'è già.** Matematica di base, probabilità e statistica, elettricità, genomi stanno in informatica (aree A, C, S); statistica per la ricerca e cervello in psicologia (C, D); storia greca e romana in greco e latino (S, T); pratiche religiose negli studi contemplativi.
4. **Non sono corsi completi.** Un tema assente vuol dire solo che nessuna mappa principale lo richiama.
5. **Medicina e diritto servono per orientarsi**, non per curarsi, fare diagnosi o decidere una causa.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti · ⟶ nodi delle mappe principali che aiuta a capire · ▸ tipo di contenuto
```

- **⟵** prerequisiti, anche di altre mappe: `⟵ B1.6, bio:A1.8, inf:A6.1.3`.
- **⟶** "aiuta a capire": è un **sostegno, non un obbligo**. Il nodo sostenuto si può affrontare anche senza, con più fatica. Per questo non compare tra i prerequisiti delle mappe principali e non ne cambia i livelli.
- **Livelli:** `[1]` primo biennio, `[2]` triennio, `[3]` università, `[4]` specialistico. Un nodo non può essere più facile dei suoi prerequisiti, né più difficile di ciò che sostiene.
- **ID stabili** da questa versione: non si rinumerano, i nodi nuovi vanno in coda al ramo.

`valida-mappa.py` controlla: ID, prerequisiti e destinazioni esistenti; livelli; con `--ponti` anche che nessun nodo sia inutile, che non ci siano cicli tra mappe e che i livelli tornino tra una mappa e l'altra.

## Che cosa sostengono

| Mappa | Collegamenti | Nodi sostenuti |
|---|---|---|
| Studi contemplativi | 335 | 1333 |
| Psicologia | 238 | 1075 |
| Filosofia | 181 | 712 |
| Greco e latino | 164 | 586 |
| Informatica | 117 | 2441 |
| Linguistica | 106 | 923 |
| Sanscrito e pali | 40 | 328 |
| Lingue sinotibetane | 35 | 330 |
| Logica | 31 | 1034 |

## Vecchi codici

Per poche ore i saperi di supporto sono stati una mappa sola, con codice `sup`. I codici nuovi sono in [`../id-ritirati.json`](../id-ritirati.json); i vecchi link del sito continuano a funzionare.

## Come sono state fatte

Titoli, livelli e prerequisiti vengono da conoscenza generale di Claude, senza un manuale di riferimento. Ogni collegamento verso le mappe principali è stato riletto accanto al titolo di arrivo. Un prerequisito nuovo che avrebbe reso più difficile un argomento già pubblicato è stato scartato. Non ci sono etichette sullo stato delle prove.

## Aggiungere una disciplina o un nodo

1. Nodo: una riga in coda al ramo, con almeno un `⟶`, oppure citato come prerequisito da un altro nodo utile.
2. Disciplina: cartella `saperi/<nome>/` con `mappa-<nome>-A.md` e documento madre, più una voce in `../mappe.json` con `"supporto": true` e `"famiglia"` (`scienze`, `societa` o `arti`, che ne decide il colore).
3. Validare la mappa, poi `python3 valida-mappa.py --ponti`.

Se una di queste mappe cresce fino a valere per sé, basta togliere `"supporto": true` e darle un colore proprio nei tre file indicati in `../00-LEGGIMI-ripartenza.md`.

## Prossimi passi

1. Revisione umana: prima medicina e diritto, dove un errore pesa di più.
2. Segnare i nodi delle mappe principali ancora scoperti.
