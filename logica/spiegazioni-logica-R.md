# Logica, area R: Lambda e tipi — Spiegazioni

**Data:** 25/12/2026 · **Autore:** Pietro Fabbri (con Claude). Una riga per argomento, stesso codice e titolo di `mappa-logica-R.md`. 📖 = dove verificare e approfondire (chiavi in `fonti.json`): le fonti servono a controllare, il testo non ne è un riassunto.

## R1 Lambda calcolo
- **R1.1** *Funzioni come regole di calcolo* — Per la matematica usuale una funzione è una tabella di ingressi e uscite; qui è una ricetta. Due ricette diverse possono dare la stessa tabella, e la differenza conta se interessa come si calcola. · 📖 s:lambda-calculus
- **R1.2** *Astrazione, applicazione, riduzione* — λx. x + 1 è la funzione che aggiunge uno. Applicarla a 3 significa mettere 3 al posto di x. Con queste due sole mosse, creare funzioni e applicarle, si calcola tutto il calcolabile. · 📖 s:lambda-calculus
- **R1.3** *Codificare numeri, booleani, ricorsione* — Il numero 3 è «ripeti tre volte»; vero è «tra due cose prendi la prima». Perfino la ricorsione si ottiene, con una funzione che si applica a sé stessa. I linguaggi funzionali nascono da qui. · 📖 s:lambda-calculus
- **R1.4** *Teorema di Church-Rosser* — Si può semplificare un'espressione in ordini diversi, ma se si arriva a due risultati finali sono lo stesso. Lo dimostrarono Church e Rosser nel 1936. Quindi il valore di un programma non dipende dalla strada. · 📖 s:lambda-calculus
- **R1.5** *Logica combinatoria: S, K, I* — Con tre mattoncini, S, K e I, si fa a meno delle variabili. I restituisce ciò che riceve, K butta via il secondo argomento, S distribuisce. Anzi I si ottiene dagli altri due. · 📖 s:logic-combinatory
- **R1.6** *Modelli del lambda calcolo (Scott)* — Una funzione che accetta sé stessa come argomento sembra non poter vivere tra gli insiemi. Dana Scott nel 1969 trovò spazi in cui le funzioni «continue» su D sono come D stesso. · 📖 s:lambda-calculus
- **R1.7** *Paradosso di Curry nel lambda calcolo* — Se si usa il lambda calcolo libero anche per la logica, si costruisce una frase che dice «se sono vera, allora X», e segue X, qualunque cosa sia. I primi sistemi di Church e Curry caddero così. · 📖 s:curry-paradox

## R2 Tipi semplici
- **R2.1** *Lambda calcolo tipato semplice* — Ogni espressione ha un tipo: numero, o funzione da numeri a numeri. Applicare una funzione al tipo sbagliato è vietato prima ancora di calcolare. È l'antenato dei controlli nei linguaggi di programmazione. · 📖 s:type-theory-church
- **R2.2** *Normalizzazione forte* — Con i tipi semplici ogni calcolo finisce, in qualunque ordine lo si svolga. È una garanzia forte, e ha un prezzo: molte funzioni calcolabili non si possono scrivere. · 📖 s:type-theory-church
- **R2.3** *Sistema T di Gödel* — Ai tipi semplici si aggiungono i numeri e la ripetizione. Bastano per tutte le funzioni che l'aritmetica di Peano sa dimostrare totali, Ackermann compresa. Gödel lo usò nel 1958 per una prova di coerenza. · 📖 s:goedel
- **R2.4** *Polimorfismo: Sistema F* — «Rovescia una lista» funziona per liste di qualsiasi cosa: il tipo diventa un parametro. Girard e Reynolds ci arrivarono indipendentemente, uno dalla logica e l'altro dalla programmazione. · 📖 s:type-theory
- **R2.5** *Il cubo di Barendregt* — Tre arricchimenti possibili, termini che dipendono da tipi, tipi da tipi, tipi da termini, danno otto sistemi: i vertici di un cubo. In un angolo i tipi semplici, in quello opposto il calcolo delle costruzioni. · 📖 s:type-theory

## R3 Proposizioni come tipi
- **R3.1** *Corrispondenza di Curry-Howard* — Una proposizione è un tipo, una sua prova è un programma di quel tipo. «Se A allora B» è il tipo delle funzioni da A a B. Due discipline avevano scoperto la stessa cosa con nomi diversi. · 📖 s:type-theory-intuitionistic
- **R3.2** *Prove come programmi, normalizzare come calcolare* — Togliere un giro inutile da una prova è lo stesso che eseguire un passo del programma. Che ogni prova si normalizzi vuol dire che ogni programma così scritto termina. · 📖 s:type-theory-intuitionistic
- **R3.3** *Logica classica e operatori di controllo* — Il terzo escluso sembrava senza contenuto computazionale. Nel 1990 Timothy Griffin notò che corrisponde a operatori che salvano un punto del calcolo e vi ritornano, come tornare indietro in un gioco. · 📖 s:type-theory-intuitionistic
- **R3.4** *Prove senza rilevanza computazionale* — Di certe cose importa solo che siano vere, non come lo si è dimostrato. Segnalarlo permette di buttare via la prova quando si esegue il programma, e di considerare uguali due prove diverse. · 📖 s:type-theory-intuitionistic
- **R3.5** *Quantificatori come tipi dipendenti* — «Per ogni n esiste…» diventa una funzione che, dato n, restituisce un oggetto e la prova che va bene. Il tipo del risultato dipende dal valore in ingresso: per questo servono tipi dipendenti. · 📖 s:type-theory-intuitionistic
- **R3.6** *Uguaglianza come tipo e cammini* — Anche «a è uguale a b» è un tipo, e i suoi elementi sono i modi in cui coincidono. Se si pensano a e b come punti, una prova di uguaglianza è un cammino dall'uno all'altro. · 📖 s:type-theory-intuitionistic
- **R3.7** *Una storia: da Curry a Martin-Löf* — Haskell Curry notò negli anni Trenta una somiglianza tra tipi e assiomi; William Howard la estese nel 1969 in appunti circolati per anni; de Bruijn e Martin-Löf ne fecero linguaggi in cui scrivere matematica. · 📖 s:type-theory-intuitionistic

## R4 Teoria dei tipi dipendenti
- **R4.1** *Tipi dipendenti* — «Vettore di lunghezza n» è un tipo che dipende da un numero. Un programma che unisce due vettori può dichiarare che il risultato è lungo m + n, e il compilatore lo verifica. · 📖 s:type-theory-intuitionistic
- **R4.2** *Teoria intuizionista dei tipi di Martin-Löf* — Per Martin-Löf, dal 1971 in poi, ogni tipo si definisce dicendo come se ne costruiscono gli elementi e come si usano. È insieme una logica, un linguaggio di programmazione e un fondamento per la matematica costruttiva. · 📖 s:type-theory-intuitionistic
- **R4.3** *Tipo identità* — Per ogni due elementi c'è il tipo delle prove che sono uguali. Due prove della stessa uguaglianza sono uguali tra loro? Hofmann e Streicher mostrarono che non si può dimostrare, e lì si aprì un mondo. · 📖 s:type-theory-intuitionistic
- **R4.4** *Calcolo delle costruzioni induttive* — Unisce tipi dipendenti, polimorfismo e tipi definiti per induzione, come numeri, liste, alberi. È la base di Rocq, e in una variante di Lean. · 📖 s:type-theory
- **R4.5** *Teoria omotopica dei tipi e univalenza* — Vladimir Voevodsky propose che strutture equivalenti siano uguali: è l'assioma di univalenza. Ciò che si dimostra per una vale allora per l'altra, come i matematici hanno sempre fatto a parole. · 📖 s:type-theory-intuitionistic
- **R4.6** *Tipi cubici* — L'univalenza come assioma blocca il calcolo: il programma si ferma senza un valore. Trattando i cammini come linee su un cubo si riesce a calcolarla. Così funziona, per esempio, Cubical Agda. · 📖 s:type-theory-intuitionistic
- **R4.7** *Universi e paradosso di Girard* — Se esiste un tipo di tutti i tipi, lui compreso, si può dimostrare qualunque cosa: lo trovò Girard nel 1972. Si rimedia con una scala: ogni universo sta in quello successivo. · 📖 s:type-theory
