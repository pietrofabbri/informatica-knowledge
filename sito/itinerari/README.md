# Itinerari

Un itinerario è un elenco ordinato di argomenti della mappa: si parte da un punto, si sceglie dove arrivare, e la mappa mette in fila ciò che serve in mezzo. Si costruisce nella [pagina principale](https://pietrofabbri.github.io/informatica-knowledge/#itinerario), con il tasto **Itinerario**; si esporta e si riapre come file JSON.

L'itinerario dice in che ordine conviene incontrare gli argomenti. Non contiene lezioni, esercizi né tempi: la mappa raccoglie conoscenza (vedi `PROGETTO.md`, regola 0).

## Costruirne uno

1. **Parti da** un argomento: con la ricerca, con «Parti da qui» nella scheda, o con il + su un riquadro. Chi parte da un punto è considerato già in possesso di ciò che viene prima.
2. **Arriva a** una meta, in uno di due modi:
   - *con tutte le basi*: aggiunge ogni prerequisito che manca, dal più lontano al più vicino;
   - *per collegamenti*: segue la catena più breve di legami, anche tra discipline diverse. In avanti un legame costa 2, tra temi vicini 3, all'indietro 6. Può lasciare fuori dei prerequisiti: la pagina li elenca sotto «Manca prima».
3. **Continua** con le proposte a destra: ciò che i passi scelti aprono (prima gli argomenti che hanno già tutte le basi) e i temi vicini, per deviare.
4. **Correggi**: sposta, togli, spunta i passi fatti, scrivi una nota, dichiara «lo so già». Se un passo viene prima di qualcosa che gli serve, la pagina lo segnala e offre di rimettere in ordine.
5. **Esporta JSON** o **Copia indirizzo**. L'indirizzo contiene nome, passi, partenze e mete; note, spunte e «lo so già» viaggiano solo nel file.

Gli itinerari sono salvati nel browser (`localStorage`, chiave `mappe-itinerari`): cancellando i dati del sito si perdono, quindi conviene esportarli.

## Il file

Lo schema formale è in [`schema.json`](schema.json) (JSON Schema 2020-12). Esempi: [`violino-irlandese.json`](violino-irlandese.json), [`mente-e-meditazione.json`](mente-e-meditazione.json), [`reti-neurali.json`](reti-neurali.json), [`controllare-una-notizia.json`](controllare-una-notizia.json).

| Campo | Che cosa contiene |
|---|---|
| `formato`, `versione_formato` | `itinerario-mappe-della-conoscenza`, `1.0` |
| `nome`, `descrizione`, `creato`, `modificato` | testo libero e date ISO 8601 in UTC |
| `origine` | indirizzo della mappa, numero di argomenti al momento dell'esportazione, licenza |
| `conosciuti` | argomenti che si sanno già; vale anche per tutto ciò che li precede |
| `passi` | l'elenco, nell'ordine in cui si percorre |
| `passi[].id` | codice dell'argomento, `disciplina:codice` (`mus:K1.2`): l'unico campo obbligatorio |
| `passi[].ruolo` | `partenza`, `meta`, `prerequisito` (aggiunto perché serve), `collegamento` (tappa di una catena), `scelta` (aggiunto a mano) |
| `passi[].per` | la meta per cui il passo è stato aggiunto |
| `passi[].gradino` | colonna del disegno: a pari gradino l'ordine è libero |
| `passi[].fatto`, `nota` | avanzamento e appunti personali |
| `passi[].titolo`, `disciplina`, `area`, `difficolta`, `indirizzo` | ripetuti dalla mappa, perché il file si legga anche da solo |
| `legami` | archi tra i passi: `serve` (prerequisito), `aiuta` (aiuta a capire), `vicino` (stesso tema o tema vicino, senza un prima e un dopo) |
| `prerequisiti_mancanti` | ciò che serve ai passi e non è né nell'itinerario né tra le cose già sapute |

### Scriverne uno a mano

Basta l'elenco dei codici: tutto il resto si ricalcola all'apertura.

```json
["mus:A1.3", "mus:B2.6", "mus:K1.1", "mus:K1.2"]
```

oppure

```json
{ "nome": "Musica irlandese", "passi": [ { "id": "mus:A1.3", "ruolo": "partenza" }, { "id": "mus:K1.2", "ruolo": "meta" } ] }
```

All'apertura i codici ritirati passano al loro successore (`id-ritirati.json`), quelli inesistenti si saltano e la pagina li nomina, i ripetuti contano una volta. I file con un itinerario non toccano quelli già presenti: se quello aperto ha dei passi, se ne aggiunge uno nuovo.

### Controllarlo senza il sito

```bash
python3 valida-mappa.py --itinerario sito/itinerari/*.json
```

Segnala codici inesistenti o ritirati, passi ripetuti e passi fuori ordine (uscita 1); elenca come note i prerequisiti mancanti.

## Il codice

`sito/itinerari.js` è il modello, senza disegno: calcola prerequisiti, ordine, catene, proposte, gradini, importazione ed esportazione. `sito/cammino.js` lo usa per il disegno (`itinerario()`) e per il pannello (`schedaItinerario()`).
