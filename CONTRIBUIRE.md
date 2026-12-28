# Come continuare il lavoro

Guida pratica per chi porta avanti il progetto, persona o AI, da qualsiasi account. Il disegno generale è in [`PROGETTO.md`](PROGETTO.md), la storia e il funzionamento delle pagine in [`00-LEGGIMI-ripartenza.md`](00-LEGGIMI-ripartenza.md), chi sta facendo che cosa in [`LAVORI.md`](LAVORI.md).

## Che cosa serve

- **Accesso.** Per pubblicare direttamente bisogna essere collaboratori del repository con permesso di scrittura (GitHub: *Settings → Collaborators*). Senza, si lavora su una copia (*fork*) e si propone una *pull request*.
- **Programmi.** Git e Python 3.9 o successivo, senza librerie. Solo per provare le pagine in un browser: `pip install playwright` e `playwright install chromium`.
- **Sito.** Si pubblica da solo a ogni push su `main`. Se il validatore trova un problema, resta online l'ultima versione corretta.

## Il giro di lavoro

1. **Guardare che cosa c'è già:** `git pull`, poi `python3 strumenti/progetto.py stato`. Il comando elenca anche ciò che si trova negli altri rami: il 26/12/2026 due sessioni hanno spiegato gli stessi 686 argomenti perché nessuna aveva guardato.
2. **Prenotare:** aggiungere una riga a «In corso» in `LAVORI.md` e pubblicarla **prima** di scrivere.
3. **Preparare:** `python3 strumenti/progetto.py prepara mus A B` dà l'elenco degli argomenti da spiegare.
4. **Scrivere** i testi in un file, nel formato descritto da `python3 strumenti/progetto.py` senza argomenti. Il file di lavoro non va nel repository.
5. **Applicare:** `python3 strumenti/progetto.py applica mus testi.txt`. Se manca un argomento o una fonte, non scrive niente e dice che cosa manca. Segnala anche lunghezze e inizi ripetuti.
6. **Aprire le fonti nuove** e segnarle: `python3 strumenti/progetto.py fonti --viste tr:ritmo tr:melodia`.
7. **Rileggere** un campione di almeno venti spiegazioni, più tutte quelle con numeri, date, nomi, leggi o salute.
8. **Dare la versione:** `python3 strumenti/progetto.py versione mus=0.4.0 informatica=0.18.0 --nota "…"`. Il numero di `informatica` è anche quello dell'intero progetto e va sempre indicato.
9. **Provare le pagine**, se è cambiato qualcosa in `sito/`: `progetto.py sito /tmp/sito`, poi `prova-pagine.py /tmp/sito`. Con `--foto` salva le immagini: vanno guardate.
10. **Togliere la prenotazione** da `LAVORI.md` e pubblicare: `python3 strumenti/progetto.py pubblica "v0.18.0: …"`. Il comando si ferma se qualcun altro ha pubblicato nel frattempo o se ci sono fonti da controllare.
11. **Controllare** che la Action sia riuscita (scheda *Actions*) e aprire un argomento nuovo sul sito.

Chi modifica le **mappe** (argomenti, prerequisiti, collegamenti) segue §4 e §6 di `00-LEGGIMI-ripartenza.md`. Per farlo da uno script c'è `strumenti/modifica_mappe.py`.

## Come si scrive una spiegazione

L'autore ha approvato tono e lunghezza il 25/12/2026. Chi continua li mantiene.

**A chi parla.** A una persona curiosa che non conosce l'argomento. Deve capire di che cosa si tratta e perché esiste; non deve impararlo da lì.

**Misura.** Da due a quattro frasi brevi, di solito 33–45 parole. Sotto le 22 e sopra le 58 lo strumento avvisa.

**Come è fatta.**
- Si comincia da qualcosa di concreto: un gesto, un oggetto, una domanda, una scena. Il termine tecnico è già nel titolo e non va ripetuto come definizione.
- Un solo esempio, preciso. «Il treno delle 7:42» vale più di «un mezzo di trasporto».
- Si dice anche il limite, il costo o l'errore tipico, quando c'è.
- Parole comuni. Un termine tecnico che non è nel titolo si spiega o si evita.
- Se l'argomento ha prerequisiti, si può darli per noti, ma il testo deve reggersi da solo.

**Che cosa evitare.**
- «X è una disciplina che…», «In questo argomento…», «È importante notare».
- Lo stesso avvio per molte righe di seguito.
- La battuta finale. Se l'ultima frase non aggiunge un fatto, si toglie: una spiegazione può finire e basta.
- Superlativi, entusiasmo, consigli su come insegnare (`PROGETTO.md`, regola 0).
- Numeri, date e attribuzioni di cui non si è sicuri: si controllano o si tolgono.

**Esempi.**

> **E7.1.3** *Ricerca binaria su un array ordinato* — Apri il dizionario a metà: prima o dopo? Butti via l'altra metà. Un milione di voci, venti passi. Funziona solo se è in ordine. Facile da raccontare, e notoriamente facile da sbagliare di uno.

> **G2.2.5** *Liste e tuple* — La lista si allunga e si modifica; la tupla, una volta fatta, resta com'è: buona per una data o un punto. b = a non copia una lista, le dà un secondo nome. Se cambi b, cambia a.

> **R4.4** *Bilinguismo e demenza* — In alcune cliniche i bilingui ricevono la diagnosi qualche anno più tardi. Seguendo nel tempo persone sane, però, la protezione non si vede. Istruzione, migrazione e accesso alle cure confondono i conti. Studiare una lingua ha ottime ragioni proprie, e non occorre prometterne una medica.

## Temi che chiedono attenzione

- **Questioni aperte** (politica, etica, religione, scuole di pensiero): le posizioni una accanto all'altra, con parole che i loro sostenitori accetterebbero, senza una preferita.
- **Affermazioni con lo stato delle prove** (`⚖`): la spiegazione deve dire la stessa cosa del giudizio in `fonti-prove.json`.
- **Salute:** che cosa è, non come curarsi. Niente dosi. Dove serve un medico, lo si dice.
- **Suicidio, autolesionismo, disturbi alimentari:** nessun metodo, nessuna misura, nessun dettaglio; si dice dove trovare aiuto. I recapiti vanno controllati sul sito ufficiale il giorno stesso.
- **Tradizioni e culture:** si distingue ciò che una tradizione afferma da ciò che la ricerca ha trovato.
- **Leggi, prezzi, primati, versioni di programmi, IA:** cambiano. Si controllano sul web e nel testo si mette l'anno.

## Fonti

- Una fonte serve a **verificare**. Garantisce che la pagina esiste e tratta il tema; il testo della spiegazione non ne è un riassunto.
- **Non si scrive mai** che una fonte è stata letta o controllata se non è vero. Il campo `controllo` di `fonti.json` dice che cosa è stato fatto davvero, e quando.
- Se non se ne trova una adatta si lascia vuoto.
- Prima di cominciare una disciplina conviene cercare **una o due opere generali**, libere e affidabili, che ne coprano molte aree.
- Un indirizzo si copia dalla pagina aperta. Non si ricostruisce a memoria.

| Disciplina | Opere usate |
|---|---|
| Informatica, matematica, fisica | manuali OpenStax, *Mathematics for Computer Science* (MIT), *Operating Systems: Three Easy Pieces*, documentazione ufficiale (Python, MDN, W3C), OWASP |
| Logica, filosofia, etica | Stanford Encyclopedia of Philosophy (`s:`) |
| Psicologia | OpenStax *Psychology*, lavori con DOI |
| Linguistica | Enciclopedia dell'Italiano (`ei:`), Treccani (`tr:`), lavori con DOI |
| Pedagogia, teatro, archivi | Treccani (`tr:`), documenti ufficiali (Ministero, UNESCO, OCSE), siti degli enti |
| Musica | *Open Music Theory*, *Understanding Music*, *Resonances* (manuali liberi), *Sensing Sound and Music*, liste UNESCO |
| Fonti e spirito critico | *Choosing and Using Sources*, *Verification Handbook*, *Dove sono le prove?*, *Debunking Handbook*, Stanford Encyclopedia, lavori con DOI |
| Greco e latino | testi originali in Perseus, grammatiche di Allen e Greenough (latino) e Smyth (greco), OpenStax *World History*, Smarthistory, *Mythology Unbound*, lavori con DOI |
| Sanscrito e pali | *Learn Sanskrit*, dizionari di Colonia, Macdonell (storia della letteratura, opera datata), Access to Insight, SuttaCentral, Stanford Encyclopedia |
| Lingue sinotibetane | *Learning Chinese* (MIT), *Introduction to Classical Chinese*, Chinese Text Project, Tibetan and Himalayan Library, Jäschke (grammatica, opera datata) |
| Studi contemplativi | Stanford Encyclopedia, Pluralism Project (Harvard), schede NCCIH, Access to Insight, SuttaCentral; per gli effetti, rassegne e studi trovati su PubMed (letti i riassunti, non gli articoli interi) |
| Matematica e fisica | Manuali liberi OpenStax (Precalculus, Calculus, Statistics, University Physics, Astronomy), Judson (algebra), MacTutor (storia), Stanford Encyclopedia |
| Chimica e biologia | Manuali liberi OpenStax (Chemistry, Biology, Anatomy and Physiology), Stanford Encyclopedia per i temi discussi |
| Medicina | ISSalute ed EpiCentro (Istituto superiore di sanità), OMS, linee guida ERC 2025 in italiano per il primo soccorso, OpenStax, Stanford Encyclopedia per i temi discussi |
| Geografia | Manuali liberi (Physical Geology, World Regional Geography, The Nature of Geographic Information), Organizzazione meteorologica mondiale, Global Carbon Budget, INGV, Nazioni Unite |
| Tecnica | Manuali OpenStax di fisica, chimica, biologia e storia, Stanford Encyclopedia, Istituto superiore di sanità per cibo e sicurezza; molte voci di storia materiale sono ancora senza fonte |
| Antropologia e sociologia | Manuali OpenStax (Introduction to Anthropology, Introduction to Sociology 3e), Stanford Encyclopedia, Treccani, Rapporto annuale Istat 2026 |
| Economia e diritto | Principles of Economics 3e (OpenStax), Costituzione (Senato), Normattiva, Istat, Stanford Encyclopedia; per le norme recenti una fonte propria con la data |
| Storia | World History 1 e 2 (OpenStax), Treccani per l'Italia, Enciclopedia dell'Olocausto, relazione italo-slovena, Atlante delle stragi; notizie datate per i fatti del 2026 |
| Religioni | Pluralism Project (Harvard), Treccani, Stanford Encyclopedia, Pew Research per i numeri, dossier della Camera per le intese |
| Letteratura | Treccani e Enciclopedia dell'italiano per gli italiani; antologie aperte di University of North Georgia Press per il resto, controllando prima nell'indice che l'autore ci sia |
| Ancora da fare | per le mappe umanistiche partire da Treccani; per scienze e medicina da OpenStax, OMS, Istituto superiore di sanità, manuale MSD |

## Riprendere da un'altra chat o da un altro account

Si apre una chat con un'AI che può usare Git e si incolla questo messaggio:

> Lavora sul repository https://github.com/pietrofabbri/informatica-knowledge. Leggi AGENTS.md e i file che indica. Guarda lo stato con `python3 strumenti/progetto.py stato`, prendi il primo lavoro libero in LAVORI.md, prenotalo e portalo avanti fino alla pubblicazione. Salva spesso, una disciplina o un gruppo di aree alla volta. Alla fine dimmi che cosa hai fatto e che cosa resta.

Se l'account non è tra i collaboratori, l'AI lavora su un *fork* e propone una *pull request*. Per aggiungere un collaboratore: *Settings → Collaborators → Add people* nel repository.

I rami `cantiere/…` sono vecchi luoghi di lavoro già uniti a `main`: si lavora su `main`, o su un ramo nuovo creato da `main`.

## Pubblicare una versione con DOI

1. Una volta sola, l'autore entra in <https://zenodo.org> con il suo account GitHub, apre la pagina GitHub delle impostazioni (<https://zenodo.org/account/settings/github/>) e accende l'interruttore accanto a `informatica-knowledge`.
2. Poi si pubblica una *release*: `gh api repos/pietrofabbri/informatica-knowledge/releases -f tag_name=v0.19.0 -f name='v0.19.0' -f body='…'`, oppure dalla pagina *Releases*. Le release fatte **prima** di accendere l'interruttore non vengono archiviate.
3. Zenodo legge titolo, autore e licenza da `CITATION.cff` e assegna il DOI. Il DOI va messo nel README.

Conviene una release per ogni tappa importante, non per ogni commit.

## Gli strumenti

| File | A che cosa serve |
|---|---|
| `valida-mappa.py` | controlla ed esporta; lo usa anche la GitHub Action |
| `strumenti/progetto.py` | stato, testi, fonti, versioni, documenti, sito locale, pubblicazione. Senza argomenti mostra le istruzioni |
| `strumenti/fonti_extra.py` | elenca le spiegazioni senza fonte; aggiunge schede a `fonti.json` |
| `strumenti/prova-pagine.py` | prova il sito in un browser, su quattro larghezze di schermo |
| `strumenti/modifica_mappe.py` | funzioni per cambiare le mappe da uno script |

I conteggi in `README.md`, `PROGETTO.md` e `LAVORI.md` li riscrive `progetto.py rigenera`: non si modificano a mano.
