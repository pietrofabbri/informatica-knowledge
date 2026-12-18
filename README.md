# Mappa dell'informatica: grafo delle propedeuticità

Una mappa completa dell'informatica e delle sue intersezioni con altre discipline (matematica, fisica, linguistica, biologia, società). È organizzata come **grafo orientato aciclico**: ogni nodo è un argomento, ogni arco dice "per capire questo serve prima quello".

Usi previsti: progettazione didattica (curricoli verticali per indirizzo e anno), *skill tree* di piattaforme o giochi didattici, orientamento.

**Versione 0.6.2 (18/12/2026)** · 23 aree · 2443 nodi · 3864 archi · nessun ciclo · nessuna inversione di livello.

**Mappa interattiva:** <https://pietrofabbri.github.io/informatica-knowledge/>. Quattro viste: **Strati** (colonne = passi di prerequisiti dalla base, righe = aree; colore = gruppo di aree, tono = livello, grandezza = quanti argomenti sblocca; clic su un nodo per vederne prerequisiti e sviluppi), **Matrice tra aree** (quanti legami vanno da ogni area a ogni altra; clic su una casella per vederli sugli strati), **Rete** (grafo a forze) e **Percorso del nodo** (tutti i prerequisiti a strati, dall'alto in basso). Si può cercare un argomento, evidenziare per area e livello e copiare l'elenco dei prerequisiti in ordine di studio. Un nodo si può linkare direttamente, per esempio <https://pietrofabbri.github.io/informatica-knowledge/#E5.2>.

## Da dove cominciare

1. [`00-LEGGIMI-ripartenza.md`](00-LEGGIMI-ripartenza.md): guida per riprendere il lavoro, anche con un'altra AI e senza contesto.
2. [`mappa-informatica.md`](mappa-informatica.md): documento madre con scopo, alberatura delle 23 aree, verifica di copertura con cinque tassonomie (ACM CCS 2012, CS2023, SWEBOK v4, arXiv cs, proposta CINI) e registro modifiche.
3. `mappa-informatica-A.md` … `mappa-informatica-W.md`: un file per area, un nodo per riga. Il formato è descritto in `mappa-informatica-A.md`, §Convenzioni.

## Formato di un nodo

```
- **ID** Titolo · [livello] · ⟵ prerequisiti diretti · ⟶ nodi che sblocca in altre aree
```

Livelli: `[1]` primo biennio, `[2]` triennio, `[3]` università, `[4]` specialistico.

## Come si aggiorna il sito

La GitHub Action `.github/workflows/pubblica-mappa.yml` parte a ogni push su `main`: esegue il validatore, rigenera il grafo e pubblica `sito/index.html` su GitHub Pages. Se il validatore trova problemi (cicli, riferimenti rotti, inversioni di livello), la pubblicazione si ferma e resta online l'ultima versione corretta. Configurazione una tantum: *Settings → Pages → Build and deployment → Source: GitHub Actions*.

Per provare il sito in locale: `python3 valida-mappa.py mappa-informatica-?.md --esporta`, poi copiare `sito/index.html` accanto a `grafo-informatica.json` e aprire la cartella con `python3 -m http.server`.

## Validare ed esportare

Serve solo Python 3 (libreria standard):

```bash
python3 valida-mappa.py mappa-informatica-?.md              # controlli
python3 valida-mappa.py mappa-informatica-?.md --dettagli   # elenca le inversioni di livello
python3 valida-mappa.py mappa-informatica-?.md --esporta    # rigenera JSON e CSV
```

I file `.md` sono la fonte di verità. `grafo-informatica.json` e i due CSV (nodi e archi, per Gephi, Graphviz, D3 o un foglio di calcolo) si rigenerano dai `.md` e non vanno modificati a mano.

## Licenze

- **Contenuti della mappa** (file `.md` e grafo esportato): [Creative Commons Attribuzione – Condividi allo stesso modo 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.it), testo in [`LICENSE`](LICENSE). Si possono riusare e modificare, anche a fini commerciali, citando l'autore e rilasciando le opere derivate con la stessa licenza.
- **Codice** (`valida-mappa.py`, `sito/`, workflow): licenza MIT, testo in [`LICENSE-codice`](LICENSE-codice).

Citazione suggerita: *Pietro Fabbri, Mappa dell'informatica: grafo delle propedeuticità, v0.6.2, 2026, https://github.com/pietrofabbri/informatica-knowledge, CC BY-SA 4.0.*

## Autore

Pietro Fabbri, con l'assistenza di Claude.
