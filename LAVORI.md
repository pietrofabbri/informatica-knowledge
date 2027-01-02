# Lavori in corso e in coda

Serve a non fare due volte la stessa cosa. **Chi comincia prenota qui, e pubblica la prenotazione prima di scrivere.** Chi finisce toglie la riga. Come si lavora: [`CONTRIBUIRE.md`](CONTRIBUIRE.md).

## In corso

| Che cosa | Chi | Da quando | Dove (ramo) |
|---|---|---|---|
| Ricerca dentro le spiegazioni ([#3](https://github.com/pietrofabbri/informatica-knowledge/issues/3)) e fonti che mancano ([#6](https://github.com/pietrofabbri/informatica-knowledge/issues/6)) | Claude, progetto 2b | 02/01/2027 | `main` |

Il 26/12/2026 un'altra sessione ha riletto le spiegazioni di informatica (O–U), linguistica, pedagogia e teatro e ha tolto 59 finali a effetto (ramo `cantiere/spiegazioni`, unito). **Si lavora su `main`: quel ramo è allineato e non serve più.**

Una prenotazione ferma da più di tre giorni, senza commit, si considera libera: la si può prendere cambiando nome e data.

## Coda

### 1. Spiegazioni di tutti gli argomenti

<!-- conteggio --> **13433 su 13433** argomenti spiegati, ne restano **0** (02/01/2027).

Ordine: le mappe principali che mancano, poi i saperi di supporto.

- [x] informatica, logica, linguistica, psicologia, filosofia, etica, pedagogia, teatro e danza, archivi e biblioteche
- [x] musica, fonti e spirito critico
- [x] greco e latino
- [x] sanscrito e pali
- [x] lingue sinotibetane
- [x] studi contemplativi
- [x] matematica, fisica, chimica, biologia
- [x] medicina (v0.25.0; il 27/12/2026 C5.1, C5.5 e C5.8 confrontate con linee guida ERC 2025 e Manuale MSD). F3.3, F2.10 e F4.11 cambiano in fretta: situazione al 26/12/2026
- [x] geografia (v0.26.0). Cambiano in fretta: A3.6, A3.8, A3.11, A4.11, A5.21, B4.26, B4.27, B5.12 (situazione al 27/12/2026)
- [x] tecnica (v0.27.0). Cambiano in fretta: A6.14, A8.13 (situazione al 27/12/2026)
- [x] antropologia, sociologia (v0.28.0). Cambiano in fretta: sociologia A3.10, A3.11, B3.1, B4.9, B4.29 (situazione al 27/12/2026)
- [x] economia, diritto (v0.29.0). Situazione al 27/12/2026; cambiano in fretta: economia A2.12, A3.2, A3.8, B1.12, B3.12; diritto A1.12, A1.23, A2.11, A3.5, A3.8, A4.13, B1.19, B2.10, B2.13, B2.15, D1.7, D2.12, D3.3, D3.15. Le norme citate senza una fonte propria rimandano a Normattiva e non sono state rilette
- [x] storia (v0.30.0). Situazione al 27/12/2026; cambiano in fretta: D2.4 (Israele e Palestina), D2.22 (Iran), D2.23 (Ucraina), D4.9 (Siria), D4.10 (Afghanistan), D4.18 (Stati Uniti), D4.27 (migrazioni). Le cifre delle vittime sono stime e i testi lo dicono. La voce «Stregoneria» di Treccani indica almeno un milione di vittime, molto oltre le stime correnti (40-60 mila): per C2.13 non è usata
- [x] religioni (v0.31.0). Cambiano in fretta: A1.8 (percentuali del 2020), B1.26 (musulmani in Italia), B2.12 e B3.16 (intese), B4.6 (papa). Le voci descrivono le fedi senza giudicarne la verità: mantenere questo tono
- [x] letteratura (v0.32.0). Cambiano in fretta: A4.19 (scrittura con l'IA), A4.21 (premi, Nobel 2026), B1.22. Le antologie aperte sono citate solo per gli autori presenti nel loro indice; per molti autori del Novecento la fonte manca e va cercata
- [x] arte (v0.34.0). Cambia in fretta: A2.11 (arte e IA)

### 2. Verso dei collegamenti tra discipline — [#1](https://github.com/pietrofabbri/informatica-knowledge/issues/1)

2610 collegamenti sono `⇄`: dicono che due temi sono vicini, non quale conviene conoscere prima (conteggio del 26/12/2026).

- **Che cosa fare:** leggere le coppie una per una. Se il primo argomento è più facile **e** serve davvero al secondo, il segno diventa `⟶`. Se servono a vicenda, o sono solo da confrontare, resta `⇄`. I criteri già usati sono in `controlli/legami-2026-12-24.md`.
- **Attenzione:** mai un verso scelto per riempire. Nessun ciclo tra mappe.
- **È finito quando:** ogni coppia è stata letta, l'elenco dei cambiamenti è in `controlli/` e il validatore non trova problemi.

### 3. Profondità più uniforme — [#2](https://github.com/pietrofabbri/informatica-knowledge/issues/2)

Nell'informatica M (calcolo distribuito, 61 argomenti), T (quantistica, 68) e V (sistemi informativi, 48) sono le meno dettagliate.

- **Che cosa fare:** confrontarle con tassonomie e manuali aggiornati, aggiungere ciò che manca in coda ai rami, con prerequisiti e spiegazione. Poi lo stesso controllo sui rami con meno di sei argomenti delle altre mappe.
- **Attenzione:** si aggiunge ciò che manca davvero, non per pareggiare i numeri.
- **È finito quando:** il confronto è scritto in `controlli/`, voce per voce, con ciò che è stato escluso e perché.

### 4. Ricerca dentro le spiegazioni — [#3](https://github.com/pietrofabbri/informatica-knowledge/issues/3)

La ricerca guarda solo titoli e codici.

- **Che cosa fare:** cercare anche nel testo, mostrando la frase trovata. I titoli vengono prima. Accenti e maiuscole non contano.
- **Attenzione:** le spiegazioni pesano. L'indice si scarica solo quando si cerca, non all'apertura; va misurato su telefono.
- **È finito quando:** «frigorifero» trova gli argomenti che lo usano come esempio, su computer e telefono, senza rallentare l'apertura della pagina.

### 5. Archivio permanente con DOI — [#4](https://github.com/pietrofabbri/informatica-knowledge/issues/4)

Per citare una versione precisa e conservarla anche se il repository sparisse.

- **Fatto:** `CITATION.cff`, istruzioni in `CONTRIBUIRE.md`.
- **Che cosa fare:** accendere il collegamento, pubblicare una *release* su GitHub, archiviarla su Zenodo e mettere il DOI nel README.
- **Serve l'autore:** il collegamento tra GitHub e Zenodo si fa con il suo account.
- **È finito quando:** il DOI porta all'archivio e il README dice come citare.

### 6. Fonti che mancano — [#6](https://github.com/pietrofabbri/informatica-knowledge/issues/6)

Il 28/12/2026 2228 spiegazioni su 13258 non hanno una fonte. Elenchi: `python3 strumenti/fonti_extra.py senza` (conteggi) e `senza psi` (una mappa).

- **Che cosa fare:** cercare una fonte affidabile, aprirla, aggiungerla. Se smentisce il testo, si corregge il testo.
- **Attenzione:** meglio nessuna fonte che una che non parla di quel tema.
- **È finito quando:** ogni voce è stata cercata e `controlli/` elenca quelle rimaste senza.

### 7. Verifica periodica — [#7](https://github.com/pietrofabbri/informatica-knowledge/issues/7)

Non finisce mai: si ripete. Le voci sono quelle segnate «cambiano in fretta» qui sopra, più informatica O, P, N, T, U e fonti e spirito critico F, G, K2. Frequenze nell'issue. **Prossimo giro: fine marzo 2027.**

### 8. Revisione umana — [#8](https://github.com/pietrofabbri/informatica-knowledge/issues/8)

Nessun esperto ha riletto i testi. Ordine consigliato in `PROGETTO.md`, «Ordine proposto». Un'AI può preparare gli elenchi, non segnare come rivista una mappa.

## Serve l'autore

Cose che un'AI non può fare:

1. Accendere l'interruttore di `informatica-knowledge` su <https://zenodo.org/account/settings/github/> ([#4](https://github.com/pietrofabbri/informatica-knowledge/issues/4)).
2. Eliminare il ramo `cantiere/kit-medie` dalla [pagina dei rami](https://github.com/pietrofabbri/informatica-knowledge/branches) ([#9](https://github.com/pietrofabbri/informatica-knowledge/issues/9)).
3. Trovare persone che rileggano le mappe ([#8](https://github.com/pietrofabbri/informatica-knowledge/issues/8)).

## Più sessioni insieme

- Una sola sessione per lavoro, e la prenotazione si pubblica prima di scrivere.
- I lavori 2 (verso dei collegamenti) e 3 (profondità) cambiano gli stessi file delle mappe: **non insieme sulla stessa mappa**.
- Arte (1) e ricerca nelle spiegazioni (4) toccano file diversi e possono andare in parallelo tra loro e con il 2.
- Se `pubblica` si ferma perché qualcuno ha già pubblicato: `git pull --rebase`, `progetto.py rigenera`, poi di nuovo `pubblica`.

## Quanto lavoro è

Stima del 28/12/2026 per un modello Claude, in token **scritti**. Base: le spiegazioni già fatte, circa 90–100 token l'una. Ciò che il modello rilegge si aggiunge e dipende da come si divide il lavoro.

| Lavoro | Token scritti |
|---|---|
| Ricerca dentro le spiegazioni ([#3](https://github.com/pietrofabbri/informatica-knowledge/issues/3)) e fonti che mancano ([#6](https://github.com/pietrofabbri/informatica-knowledge/issues/6)) | Claude, progetto 2b | 02/01/2027 | `main` |
| Verso dei collegamenti (2610) | 60–100 mila |
| Profondità di M, T, V e dei rami poveri | 50–80 mila |
| Ricerca nelle spiegazioni | 20–30 mila |
| Archivio con DOI | circa 10 mila |
| Fonti che mancano (2228) | non misurato: dipende da quante si trovano al primo tentativo |

## Non in coda

Idee discusse il 26/12/2026 e lasciate da parte per ora: segno di revisione su ogni spiegazione, pulsante «Segnala un errore», «lo so già» in tutta la mappa.
