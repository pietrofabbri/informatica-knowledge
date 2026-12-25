# Logica, area L: Modale — Spiegazioni

**Data:** 25/12/2026 · **Autore:** Pietro Fabbri (con Claude). Una riga per argomento, stesso codice e titolo di `mappa-logica-L.md`. 📖 = dove verificare e approfondire (chiavi in `fonti.json`): le fonti servono a controllare, il testo non ne è un riassunto.

## L1 Necessità e possibilità
- **L1.1** *Possibile, necessario, contingente* — Necessario: non può essere altrimenti. Possibile: può essere. Contingente: è, ma poteva non essere. Che 2 + 2 faccia 4 è necessario, che oggi piova no. · 📖 s:logic-modal
- **L1.2** *Quadrato delle modalità* — Necessario e impossibile sono contrari; possibile e «possibile che non» subcontrari: è lo stesso quadrato di tutti e nessuno. Aristotele già ne discuteva. · 📖 s:logic-modal-origins
- **L1.3** *Operatori □ e ◇: linguaggio modale* — □A si legge «necessariamente A», ◇A «possibilmente A». Uno si definisce con l'altro: è possibile che A se non è necessario che non A. Con altri significati gli stessi segni parlano di tempo, doveri, conoscenza. · 📖 s:logic-modal
- **L1.4** *Tipi di modalità: logica, fisica, morale, epistemica* — Andare più veloci della luce è logicamente possibile, fisicamente no. Rubare è possibile ma non permesso. «Dev'essere tardi» parla di ciò che so. Molte discussioni nascono scambiando un tipo per l'altro. · 📖 s:modality-varieties
- **L1.5** *Modalità de re e de dicto* — «Il numero dei pianeti è necessariamente pari»: detto della frase è falso, perché potevano essere sette; detto del numero stesso, otto, è vero. De dicto e de re si distinguono da dove sta il «necessariamente». · 📖 s:logic-modal
- **L1.6** *Perché □ non è verofunzionale* — «Piove» e «2 + 2 = 4» sono entrambe vere, ma solo la seconda lo è per necessità. Quindi non basta conoscere il valore di A per conoscere quello di □A: nessuna tavola di verità può descriverlo. · 📖 s:logic-modal
- **L1.7** *Implicazione stretta (Lewis)* — A Clarence Irving Lewis non piaceva che una falsità implicasse qualsiasi cosa. Propose: A implica B quando è impossibile che A sia vera e B falsa. Così nel 1918 rinacque la logica modale. · 📖 s:logic-modal-origins

## L2 Semantica dei mondi possibili
- **L2.1** *Mondi, accessibilità, verità in un mondo (Kripke)* — Un mondo è un modo completo in cui le cose potrebbero stare; delle frecce dicono quali mondi sono raggiungibili da quali. □A è vera qui se A è vera in tutti i mondi raggiungibili da qui. · 📖 s:logic-modal
- **L2.2** *Validità in un modello e in una cornice* — Un modello dice anche che cosa è vero in ogni mondo; una cornice dà solo i mondi e le frecce. Una formula valida in una cornice lo è comunque si distribuiscano le verità: dipende solo dalla forma delle frecce. · 📖 s:logic-modal
- **L2.3** *Proprietà di accessibilità e formule corrispondenti* — «Se necessariamente A, allora A» vale proprio quando ogni mondo raggiunge sé stesso; «se necessariamente A, necessariamente necessariamente A» quando le frecce sono transitive. Una formula, una geometria. · 📖 s:logic-modal
- **L2.4** *Che cosa sono i mondi possibili* — Per David Lewis gli altri mondi esistono concretamente quanto il nostro; per altri sono storie complete e coerenti, o stati possibili di questo mondo. La semantica funziona comunque: la domanda è metafisica. · 📖 s:possible-worlds
- **L2.5** *Bisimulazione* — Due mondi sono bisimili se hanno le stesse verità e ogni passo fatto da uno si può imitare dall'altro. La logica modale non li distingue. In informatica significa che due sistemi si comportano allo stesso modo. · 📖 s:logic-modal
- **L2.6** *Teorema di van Benthem: il frammento modale del primo ordine* — Una formula modale si può scrivere al primo ordine, quantificando sui mondi. Quali formule del primo ordine sono modali? Quelle che non distinguono mondi bisimili, dimostrò Johan van Benthem. · 📖 s:logic-modal
- **L2.7** *Semantica di intorni* — Invece di frecce, a ogni mondo si associa un elenco di proposizioni «necessarie». È più debole: può valere □A e □B senza □(A e B). Utile per probabilità alte o per obblighi in conflitto. · 📖 s:logic-modal
- **L2.8** *Mondi impossibili* — Mondi in cui la logica stessa è diversa, dove una contraddizione può essere vera. Servono a descrivere chi crede cose incompatibili senza accorgersene, o a ragionare su «se la logica classica fosse sbagliata…». · 📖 s:impossible-worlds

## L3 Sistemi modali
- **L3.1** *Sistema minimo K e regola di necessitazione* — K contiene la logica proposizionale, la legge che □ passa attraverso «se… allora», e la regola: ciò che è dimostrato è necessario. È la base comune, valida per qualunque disposizione di frecce. · 📖 s:logic-modal
- **L3.2** *Sistemi T, D, B, S4, S5* — Aggiungendo assiomi si caratterizzano letture diverse. T: ciò che è necessario è vero. S4: è necessario che sia necessario. S5: tutti i mondi si vedono. D va bene per gli obblighi, che possono essere violati. · 📖 s:logic-modal
- **L3.3** *Completezza con il modello canonico* — Come mondi si prendono tutti gli insiemi di formule coerenti e completi. In questo grande modello è vero esattamente ciò che il sistema dimostra. È il metodo standard per provare la completezza. · 📖 s:logic-modal
- **L3.4** *Proprietà del modello finito e decidibilità* — Se una formula può essere falsa, lo è già in un modello con pochi mondi. Allora si può decidere: si cercano insieme una prova e un controesempio finito, e uno dei due arriva. · 📖 s:logic-modal
- **L3.5** *Teorema di Sahlqvist* — Per una grande famiglia di formule, riconoscibile dalla forma, un procedimento ricava automaticamente quale proprietà delle frecce esprimono, e garantisce la completezza. Le formule usate di solito vi rientrano. · 📖 s:logic-modal
- **L3.6** *Logiche multimodali* — Più operatori insieme: ciò che sa Anna, ciò che sa Bruno, ciò che accadrà. Il bello sta nelle interazioni: Anna sa che Bruno non sa. · 📖 s:logic-combining
- **L3.7** *Tableaux e sequenti per logiche modali* — Le prove modali si cercano costruendo mondi: per falsificare □A si apre un nuovo mondo dove A è falsa. Etichettare le formule col mondo in cui valgono rende il gioco ordinato. · 📖 s:logic-modal
- **L3.8** *Complessità delle logiche modali* — Decidere S5 è difficile quanto SAT; decidere K, T o S4 sembra più difficile, PSPACE-completo. Curiosamente avere più frecce può semplificare. · 📖 s:computational-complexity
- **L3.9** *Incompletezza rispetto alle cornici* — Non ogni logica modale corrisponde a una classe di cornici: alcune, coerenti e definite da un solo assioma, non sono descritte da nessuna. Lo si scoprì negli anni Settanta, e aprì la strada alle semantiche algebriche. · 📖 s:logic-modal

## L4 Logica modale quantificata
- **L4.1** *Domini costanti e domini variabili* — Negli altri mondi ci sono le stesse cose che qui? Se sì, il dominio è costante e la logica semplice; se possono nascere o mancare individui, bisogna decidere che cosa dire di chi non c'è. · 📖 s:logic-modal
- **L4.2** *Formule di Barcan* — «Se è possibile che esista un F, allora esiste qualcosa che è possibilmente F.» Mia sorella poteva esistere: c'è allora qualcosa che poteva essere mia sorella? Chi accetta la formula di Ruth Barcan deve dire di sì. · 📖 s:logic-modal
- **L4.3** *Designatori rigidi e identità necessaria* — «Espero» e «Fosforo» indicano lo stesso pianeta in ogni situazione possibile; «la stella della sera» no. Per Saul Kripke segue che, se sono identici, lo sono per necessità, anche se lo si è scoperto osservando. · 📖 s:rigid-designators
- **L4.4** *Teoria delle controparti* — Per Lewis nessuno sta in due mondi. «Avrei potuto fare il medico» significa che in un altro mondo qualcuno di molto simile a me lo fa. Kripke obiettò che di quel tale non m'importa nulla. · 📖 s:identity-transworld
- **L4.5** *Argomenti ontologici modali: analisi della forma* — Se è possibile che esista un essere necessario, allora, in S5, esiste. La forma è valida; tutto il peso cade sulla premessa. Chi non è convinto può partire da «è possibile che non esista» e concludere l'opposto. · 📖 s:ontological-arguments

## L5 Logica della dimostrabilità
- **L5.1** *Leggere □ come "è dimostrabile"* — Se □A vuol dire «A è dimostrabile nell'aritmetica», quali leggi valgono? Non «se è dimostrabile allora è vero», almeno non come teorema: è ciò che insegna Gödel. · 📖 s:logic-provability
- **L5.2** *La logica GL e il teorema di Solovay* — GL ha un assioma insolito: se è dimostrabile che «se A è dimostrabile allora A», allora A è dimostrabile. Robert Solovay provò nel 1976 che cattura esattamente ciò che l'aritmetica sa dire della propria dimostrabilità. · 📖 s:logic-provability
- **L5.3** *Punti fissi modali* — In GL ogni equazione del tipo «p equivale a qualcosa che parla di □p» ha una soluzione, unica. Le frasi autoreferenziali di Gödel si possono così calcolare come si risolve un'equazione. · 📖 s:logic-provability
- **L5.4** *Logiche della giustificazione* — Invece di «c'è una prova di A» si scrive «t è una prova di A», e le prove si combinano. Sergei Artemov le usò per legare S4 all'aritmetica; oggi servono a parlare di ragioni per credere. · 📖 s:logic-justification
- **L5.5** *Dimostrabilità in teorie diverse* — Che cosa dimostra una teoria della dimostrabilità in un'altra più forte o più debole? Le leggi cambiano. Studiare più teorie insieme aiuta anche a misurarne la forza. · 📖 s:logic-provability

## L6 Logiche modali in informatica
- **L6.1** *Logiche descrittive e ontologie* — «Padre: uomo con almeno un figlio». Le logiche descrittive definiscono concetti così, con un linguaggio abbastanza ristretto da potersi calcolare. Su di esse poggia OWL, lo standard per le ontologie del web. · 📖 s:logic-modal
- **L6.2** *Logica ibrida: nominare i mondi* — La logica modale parla di mondi senza poterli chiamare per nome. Aggiungendo nomi e «in quel mondo vale…» si può dire «torno al punto di partenza», mantenendo quasi tutte le buone proprietà. · 📖 s:logic-hybrid
- **L6.3** *μ-calcolo modale* — Con due operatori di punto fisso si dice «prima o poi» o «per sempre» in qualunque combinazione. Contiene come casi particolari quasi tutte le logiche usate per verificare sistemi, ma le formule sono difficili da leggere. · 📖 s:logic-modal
- **L6.4** *Logica di Hennessy-Milner* — «Dopo l'azione a può accadere…» Due processi soddisfano le stesse formule esattamente quando sono bisimili, se in ogni stato le scelte sono finite. Hennessy e Milner la usarono per dire quando due programmi sono equivalenti. · 📖 s:logic-modal
- **L6.5** *Logiche spaziali e topologiche* — Se □ vuol dire «all'interno di», la logica S4 parla di spazio: McKinsey e Tarski mostrarono nel 1944 che le sue leggi sono quelle dell'interno negli spazi topologici. · 📖 s:logic-modal
