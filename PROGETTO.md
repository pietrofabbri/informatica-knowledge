# Progetto: mappe della conoscenza collegate

**Data:** 02/01/2027 · **Autore:** Pietro Fabbri (con Claude)
Questo file spiega il disegno generale. Per riprendere il lavoro in pratica: `00-LEGGIMI-ripartenza.md`.

## Obiettivo

Collegare informatica, logica, linguistica, greco e latino, sanscrito e pali, lingue sinotibetane, psicologia, studi contemplativi, filosofia, etica, pedagogia, musica, teatro e danza, archivi e biblioteche, fonti e spirito critico con mappe dello stesso formato: grafi delle propedeuticità, un argomento per nodo. Ogni disciplina ha la propria mappa; i collegamenti tra discipline sono espliciti e controllati da uno script.

## Stato

| Disciplina | Codice | Stato | Dove |
|---|---|---|---|
| Informatica | `inf` | attiva, v0.45.0, 2476 nodi | cartella principale, `mappa-informatica.md` |
| Logica | `log` | attiva, v0.4.0, 1047 nodi, da rivedere | `logica/`, `logica/mappa-logica.md` |
| Linguistica | `lin` | attiva, v0.4.0, 905 nodi, da rivedere | `linguistica/`, `linguistica/mappa-linguistica.md` |
| Greco e latino | `cla` | attiva, v0.4.0, 583 nodi, da rivedere | `classica/`, `classica/mappa-classica.md` |
| Sanscrito e pali | `san` | attiva, v0.4.0, 330 nodi, da rivedere | `sanscrito/`, `sanscrito/mappa-sanscrito.md` |
| Lingue sinotibetane | `sin` | attiva, v0.4.0, 322 nodi, da rivedere | `sinotibetane/`, `sinotibetane/mappa-sinotibetane.md` |
| Psicologia | `psi` | attiva, v0.5.0, 1067 nodi, da rivedere | `psicologia/`, `psicologia/mappa-psicologia.md` |
| Studi contemplativi | `con` | attiva, v0.5.0, 1303 nodi, da rivedere | `contemplativi/`, `contemplativi/mappa-contemplativi.md` |
| Filosofia | `fil` | attiva, v0.4.0, 621 nodi, da rivedere | `filosofia/`, `filosofia/mappa-filosofia.md` |
| Etica | `eti` | attiva, v0.1.0, 320 nodi, da rivedere | `etica/`, `etica/mappa-etica.md` |
| Pedagogia | `ped` | attiva, v0.3.0, 532 nodi, da rivedere | `pedagogia/`, `pedagogia/mappa-pedagogia.md` |
| Musica | `mus` | attiva, v0.4.0, 378 nodi, da rivedere | `musica/`, `musica/mappa-musica.md` |
| Teatro e danza | `tea` | attiva, v0.2.0, 257 nodi, da rivedere | `teatro/`, `teatro/mappa-teatro.md` |
| Archivi e biblioteche | `abi` | attiva, v0.2.0, 250 nodi, da rivedere | `archivi/`, `archivi/mappa-archivi.md` |
| Fonti e spirito critico | `cri` | attiva, v0.2.0, 307 nodi, da rivedere | `critica/`, `critica/mappa-critica.md` |
| 15 saperi di supporto | `mat`, `fis`, `chi`, `bio`, `med`, `geo`, `tec`, `ant`, `soc`, `eco`, `dir`, `sto`, `rel`, `let`, `art` | attivi, 2735 nodi, da rivedere | `saperi/`, indice e regole in `saperi/README.md` |

**Collegamenti già fatti:** 5793 (studi contemplativi – psicologia 449; studi contemplativi – filosofia 299; filosofia – logica 267; informatica – logica 223; studi contemplativi – linguistica 180; linguistica – logica 178; logica – psicologia 164; studi contemplativi – logica 125; informatica – linguistica 108; etica – filosofia 108; linguistica – psicologia 107; filosofia – psicologia 102; linguistica – lingue sinotibetane 97; greco e latino – linguistica 96; informatica – psicologia 88; pedagogia – psicologia 88; greco e latino – filosofia 75; linguistica – sanscrito e pali 71; filosofia – linguistica 64; studi contemplativi – informatica 62; greco e latino – sanscrito e pali 60; studi contemplativi – sanscrito e pali 60; etica – psicologia 50; studi contemplativi – etica 41; studi contemplativi – lingue sinotibetane 40; sanscrito e pali – lingue sinotibetane 32; studi contemplativi – musica 31; archivi e biblioteche – informatica 26; fonti e spirito critico – informatica 26; filosofia – sanscrito e pali 26; fonti e spirito critico – filosofia 26; etica – informatica 25; fonti e spirito critico – psicologia 22; greco e latino – studi contemplativi 19; filosofia – pedagogia 19; greco e latino – informatica 18; greco e latino – lingue sinotibetane 18; musica – teatro e danza 18; filosofia – informatica 17; informatica – lingue sinotibetane 16; informatica – pedagogia 16; studi contemplativi – teatro e danza 16; musica – psicologia 15; informatica – musica 14; archivi e biblioteche – fonti e spirito critico 14; informatica – sanscrito e pali 13; filosofia – lingue sinotibetane 13; fonti e spirito critico – logica 13; linguistica – pedagogia 12; fonti e spirito critico – etica 12; etica – logica 11; linguistica – musica 10; linguistica – teatro e danza 9; greco e latino – logica 9; greco e latino – teatro e danza 9; psicologia – teatro e danza 8; archivi e biblioteche – linguistica 7; greco e latino – pedagogia 7; studi contemplativi – pedagogia 7; logica – sanscrito e pali 6; logica – lingue sinotibetane 6; fonti e spirito critico – linguistica 6; etica – pedagogia 6; sanscrito e pali – teatro e danza 6; greco e latino – psicologia 5; greco e latino – etica 5; archivi e biblioteche – greco e latino 5; greco e latino – musica 5; studi contemplativi – fonti e spirito critico 4; filosofia – musica 4; pedagogia – teatro e danza 4; greco e latino – fonti e spirito critico 4; logica – pedagogia 3; etica – sanscrito e pali 3; archivi e biblioteche – filosofia 3; lingue sinotibetane – teatro e danza 3; fonti e spirito critico – pedagogia 3; archivi e biblioteche – lingue sinotibetane 2; psicologia – lingue sinotibetane 2; psicologia – sanscrito e pali 1; etica – lingue sinotibetane 1; archivi e biblioteche – etica 1; etica – linguistica 1; pedagogia – lingue sinotibetane 1; musica – pedagogia 1; musica – lingue sinotibetane 1; musica – sanscrito e pali 1; filosofia – teatro e danza 1; informatica – teatro e danza 1; archivi e biblioteche – pedagogia 1; archivi e biblioteche – psicologia 1; archivi e biblioteche – musica 1; archivi e biblioteche – teatro e danza 1; archivi e biblioteche – logica 1; archivi e biblioteche – sanscrito e pali 1; fonti e spirito critico – sanscrito e pali 1; fonti e spirito critico – lingue sinotibetane 1; tra saperi di supporto e mappe principali 1650; tra un sapere di supporto e l'altro 284). Si vedono nella mappa complessiva: <https://pietrofabbri.github.io/informatica-knowledge/insieme/>.

## Perché si parte dalla logica

È la disciplina che tocca tutte le altre: con l'informatica condivide calcolabilità, tipi e verifica; con la linguistica la semantica; con la psicologia lo studio del ragionamento; con la filosofia verità, paradossi e significato; con gli studi contemplativi la logica buddhista e jainista, l'osservazione dei propri pensieri, i limiti dei concetti.

## Tipi di collegamento

| Segno | Significato | Esempio |
|---|---|---|
| `⟵ inf:F4.2` | prerequisito in un'altra mappa: entra nel ragionamento sulle propedeuticità | `med:A3.2` occhio ⟵ `fis:B2.3` lenti e specchi (per ora lo usano solo i saperi di supporto) |
| `⟶ psi:E3.1` | solo in `saperi/`: aiuta a capire quel nodo. È un sostegno, non un obbligo: non entra tra i prerequisiti dell'altra mappa e non ne cambia i livelli | `fis:B1.2` onde ⟶ `psi:E3.1` udito |
| `≈ inf:A2.1.4` | stesso tema | `log:C3.3` ≈ `inf:A2.1.4` (tavole di verità) |
| `⇄ log:O3.3` | tema vicino: utile da confrontare, ma non la stessa cosa | `con:G2.4` tetralemma ⇄ `log:O3.3` logica a quattro valori |
| `◇ con` | aggancio a una disciplina che non ha ancora una mappa, o ancora da precisare | `con:T2.6` assorbimento e tratti individuali |

Un collegamento si scrive una volta sola, nella mappa nata dopo; le pagine lo mostrano da entrambe le parti. L’ultima rilettura completa dei legami tra discipline, con i criteri e l’elenco delle correzioni, è in [`controlli/legami-2026-12-24.md`](controlli/legami-2026-12-24.md). Il 24/12/2026 tutte le corrispondenze `≈` sono state rilette, comprese quelle tra logica e informatica, nate prima del segno `⇄`: 172 sono diventate `⇄`. Il criterio è la regola 4 qui sotto. La rilettura è stata fatta da Claude, non da una persona.

Dal 24/12/2026 anche tra mappe principali si usa `⟶` ("aiuta a capire"): 327 collegamenti che erano `⇄`, senza verso, ora dicono quale dei due argomenti conviene conoscere prima. Il verso è stato scelto leggendo i due titoli uno accanto all'altro, solo dove il primo è più facile e serve davvero al secondo; gli altri sono rimasti `⇄`. Il 2/1/2027 sono state lette tutte le 2638 coppie ancora senza verso: 909 lo hanno ricevuto, 1729 restano `⇄` perché sono temi da confrontare. Criteri, controlli ed elenco: [`controlli/versi-2027-01-02.md`](controlli/versi-2027-01-02.md).

Quando nasce una mappa nuova, i suoi agganci `◇` si sostituiscono uno alla volta con `≈` o `⟵` verso nodi precisi.

## Saperi di supporto

Le discipline che servono alle altre ma non sono tra le principali hanno **una mappa ciascuna**, in `saperi/<nome>/`: matematica, fisica, chimica, biologia, medicina, geografia, tecnica; antropologia, sociologia, economia, diritto; storia, religioni, letteratura, arte. Regole, indice e numeri sono in [`saperi/README.md`](saperi/README.md).

Un nodo entra se aiuta a capire qualcosa in un'altra mappa o se è un tema che chi conosce la disciplina si aspetta di trovare. In `mappe.json` queste mappe hanno `"supporto": true` e una `"famiglia"`, che decide il colore. Se una cresce fino a valere per sé, basta toglierle quel segno e darle un colore proprio: è successo alla pedagogia, alla musica e, nata da un'area della musica, a teatro e danza. Anche l'etica è nata così, da due aree della filosofia.

## Spiegazioni

Ogni argomento può avere una spiegazione: due o tre frasi, un esempio, parole comuni. Dice di che cosa si tratta a chi non lo sa; non sostituisce lo studio. Fatte finora: `informatica` 2476 su 2476, `logica/` 1047 su 1047, `linguistica/` 905 su 905, `classica/` 583 su 583, `sanscrito/` 330 su 330, `sinotibetane/` 322 su 322, `psicologia/` 1067 su 1067, `contemplativi/` 1303 su 1303, `filosofia/` 621 su 621, `etica/` 320 su 320, `pedagogia/` 532 su 532, `musica/` 378 su 378, `teatro/` 257 su 257, `archivi/` 250 su 250, `critica/` 307 su 307, `saperi/matematica/` 177 su 177, `saperi/fisica/` 211 su 211, `saperi/chimica/` 121 su 121, `saperi/biologia/` 217 su 217, `saperi/medicina/` 311 su 311, `saperi/geografia/` 167 su 167, `saperi/tecnica/` 199 su 199, `saperi/antropologia/` 121 su 121, `saperi/sociologia/` 141 su 141, `saperi/economia/` 103 su 103, `saperi/diritto/` 199 su 199, `saperi/storia/` 290 su 290, `saperi/religioni/` 148 su 148, `saperi/letteratura/` 155 su 155, `saperi/arte/` 175 su 175. Totale 13433 su 13433.

- **Dove:** `<cartella>/spiegazioni-<nome>-<area>.md`, accanto alla mappa. Una riga per argomento: `- **C1.5** *Titolo* — testo · 📖 chiave1, chiave2`. Nel testo `_` e `*` si scrivono con la barra rovesciata davanti (`\_`, `\*`); il validatore la toglie. Una disciplina si può fare un'area alla volta, purché l'area sia intera.
- **Fonti:** le chiavi rimandano a `fonti.json`, nella cartella principale: titolo, autore, indirizzo, lingua e **che cosa è stato controllato** (`controllo`). `s:nome` è la voce omonima della Stanford Encyclopedia of Philosophy, `ei:nome` una voce della Enciclopedia dell'Italiano Treccani, `tr:nome` una voce della Treccani in rete.
- **Che cosa garantisce la fonte:** che esista e tratti quel tema. Il testo viene da conoscenza generale di Claude e **non** è un riassunto della fonte, che non è stata riletta. Chi rivede parte da lì.
- **Quando manca una fonte:** si lascia vuoto. Meglio nessuna fonte che una che non c'entra.
- **Temi controversi:** le posizioni una accanto all'altra, senza una preferita.
- **Controllo:** il validatore ferma la pubblicazione se il codice non esiste, il titolo è diverso da quello della mappa, una spiegazione è doppia o una chiave manca in `fonti.json`. Se si cambia un titolo nella mappa va cambiato anche qui.
- **Sito:** `--esporta` scrive `spiegazioni-<nome>.json`, che la pagina scarica solo quando si apre un argomento di quella disciplina.
- **Come si scrivono e in che ordine si prosegue:** [`CONTRIBUIRE.md`](CONTRIBUIRE.md) e [`LAVORI.md`](LAVORI.md).

## Codici ritirati

Quando due argomenti si uniscono o una mappa si divide, il vecchio codice va in `id-ritirati.json` con quello che ne prende il posto. Se un argomento è stato tolto senza erede, il valore è `null`. Un codice ritirato non si riusa: il validatore lo controlla, e il sito porta i vecchi link all'argomento giusto, o alla sua disciplina.

## Regole

0. **Solo conoscenza.** Le mappe dicono che cosa c'è da sapere e in quale ordine. Lezioni, attività, laboratori, strumenti per insegnare non ne fanno parte. Gli **itinerari** (`sito/itinerari/`) sono un modo di attraversare la mappa: un ordine di argomenti, senza dire come insegnarli. La pedagogia è una disciplina come le altre: si descrive che cosa sostiene e che cosa se ne sa.
1. **Una mappa, una cartella, un codice.** Tutto è dichiarato in `mappe.json` (versione, gruppi, nomi brevi delle aree). Le pagine web e il validatore leggono da lì.
2. **Ogni mappa deve reggersi da sola:** i prerequisiti in altre mappe si usano solo se necessari.
3. **Gli ID non si rinumerano.** Tra mappe diverse si cita sempre il codice.
4. **Niente analogie spacciate per identità.** `≈` vale solo se è davvero lo stesso tema. Somiglianze suggestive (per esempio tra tetralemma e logiche a quattro valori) hanno un nodo proprio, che presenta anche le critiche.
5. **Dare una fonte ai giudizi sulle prove.** Un segno `⚖` vale solo se `fonti-prove.json`, nella cartella della mappa, indica almeno un lavoro con DOI, che cosa ne risulta e fin dove è stato letto (`intero`, `riassunto`, `estratto`, `scheda`, oppure `dati` se sono stati letti i risultati pubblicati). Dove quel file esiste il validatore lo controlla nei due sensi. Nella filosofia esiste anche `⚖ sondaggio`: **non** è uno stato delle prove, dice solo come si dividono i filosofi su una domanda.
6. **Distinguere tipi di affermazione.** Un teorema, un risultato sperimentale, una dottrina e un'esperienza riferita non hanno lo stesso statuto. Nella mappa degli studi contemplativi ogni nodo ha un tipo di contenuto: `▸ metodo, storia, dottrina, pratica, tradizione, ricerca`. La psicologia usa lo stesso marcatore (con in più `teoria` e `clinica`) e aggiunge `⚖`, lo stato delle prove, sui nodi che riguardano un effetto o una convinzione precisa.

## Aggiungere una mappa

1. In `mappe.json` portare la disciplina ad `attiva` e aggiungere `versione`, `cartella`, `gruppi` (al massimo 6, perché ogni gruppo ha un colore; al massimo 23 aree, lettere A–W). Per un sapere di supporto vedere `saperi/README.md`.
2. Creare `cartella/mappa-<nome>-X.md`, un file per area, con i titoli dei rami `## A1 …`.
3. Validare: `python3 valida-mappa.py cartella/mappa-<nome>-?.md`.
4. Pubblicare con un push: la GitHub Action valida tutte le mappe attive e la nuova compare nel selettore delle due pagine.

## Ordine proposto

1. Rivedere la logica (aree A, B, C, E, F).
2. Rivedere gli studi contemplativi (C e L, poi A, B, V, W).
3. Rivedere la psicologia (B, F, G, H, I, K, R) e rafforzare le fonti più deboli elencate in `psicologia/fonti-prove.md`.
4. Rivedere la linguistica (A, H, I, J, M, Q, W).
5. Rivedere la filosofia (A–F; poi G–J con chi conosce quelle tradizioni).
6. Rivedere greco e latino (C–H e J, poi le letterature).
7. Rivedere sanscrito e pali (B–F) con chi conosce le lingue.
8. Rivedere le lingue sinotibetane (C–G, N–O, poi J–K) con chi le conosce.
9. Rivedere i saperi di supporto: prima medicina e diritto.
10. Rivedere la pedagogia (C–G, poi H–J).
11. Rivedere musica e teatro: gli elementi (`mus:A`, `mus:E`), poi le storie.
12. Rivedere archivi e fonti: prima `cri:F`, `cri:G` e `cri:K2`, che invecchiano in fretta, poi `abi:B`–`abi:E` con un archivista e un bibliotecario.
13. Rivedere l'etica: prima L, N, O, P, dove le posizioni sono più divise, poi K con chi conosce quelle tradizioni.
14. Rileggere le spiegazioni con le fonti indicate a fianco: prima gli argomenti da cui ne dipendono di più, poi logica G–K, le più tecniche.

Tutte le discipline previste all'inizio hanno una mappa. Il lavoro che resta è soprattutto di revisione umana.
