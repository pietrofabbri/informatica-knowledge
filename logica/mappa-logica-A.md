# Mappa della logica — Area A: Concetti di base

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** che cosa sono ragionamenti, validità, tipi di inferenza, linguaggio e metalinguaggio, definizioni, principi generali. È la porta d'ingresso di tutta la mappa: quasi tutto è affrontabile dal primo biennio.

---

## A1 Ragionamenti e argomenti
- **A1.1** Che cos'è un ragionamento: ricavare qualcosa da ciò che si sa o si suppone · [1] · ⟵ — · ◇ psi
- **A1.2** Enunciato: una frase che può essere vera o falsa · [1] · ⟵ — · ≈ inf:A2.1.1 · ◇ lin
- **A1.3** Frasi che non sono enunciati: domande, ordini, desideri, promesse · [1] · ⟵ A1.2 · ◇ lin
- **A1.4** Premesse e conclusione · [1] · ⟵ A1.1, A1.2
- **A1.5** Parole che segnalano premesse e conclusioni (perché, poiché, quindi, dunque) · [1] · ⟵ A1.4 · ◇ lin
- **A1.6** Argomentare e spiegare: due attività diverse · [1–2] · ⟵ A1.4 · ◇ fil
- **A1.7** Inferenza (atto mentale) e argomento (oggetto linguistico) · [2] · ⟵ A1.4 · ◇ psi, lin
- **A1.8** Premesse implicite ed entimemi · [2] · ⟵ A1.4
- **A1.9** Argomenti a catena: la conclusione di uno è premessa di un altro · [1–2] · ⟵ A1.4
- **A1.10** Ragionare a partire da un'ipotesi: supporre senza affermare · [1] · ⟵ A1.4 · ◇ psi

## A2 Validità e verità
- **A2.1** Verità delle premesse e tenuta del ragionamento sono due questioni distinte · [1] · ⟵ A1.4
- **A2.2** Validità: se le premesse sono vere, la conclusione non può essere falsa · [1–2] · ⟵ A2.1
- **A2.3** Controesempio: un caso con premesse vere e conclusione falsa · [1–2] · ⟵ A2.2
- **A2.4** Argomento fondato: valido e con premesse vere · [2] · ⟵ A2.2
- **A2.5** Forma logica: stesso schema, contenuti diversi · [1–2] · ⟵ A2.2 · ◇ lin
- **A2.6** Conseguenza logica: necessità e formalità · [2–3] · ⟵ A2.5 · ≈ inf:A2.1.7 · ◇ fil
- **A2.7** Coerenza: enunciati che possono essere veri insieme · [1–2] · ⟵ A1.2
- **A2.8** Contraddittori, contrari, subcontrari · [2] · ⟵ A2.7 · ◇ fil
- **A2.9** Equivalenza: enunciati veri esattamente negli stessi casi · [1–2] · ⟵ A1.2 · ≈ inf:A2.1.5
- **A2.10** Monotonia: aggiungere premesse non rovina un argomento valido · [2–3] · ⟵ A2.6
- **A2.11** Condizione necessaria e condizione sufficiente · [1–2] · ⟵ A1.2

## A3 Tipi di inferenza
- **A3.1** Deduzione: la conclusione segue con necessità · [1–2] · ⟵ A2.2
- **A3.2** Induzione: dai casi osservati alla generalizzazione · [1–2] · ⟵ A1.4 · ◇ psi, fil
- **A3.3** Abduzione: l'ipotesi che spiega meglio i fatti · [2] · ⟵ A1.4 · ◇ psi, fil
- **A3.4** Analogia: da somiglianze note ad altre somiglianze · [1–2] · ⟵ A1.4 · ◇ psi
- **A3.5** Deduzione, induzione e abduzione a confronto (Peirce) · [2–3] · ⟵ A3.1, A3.2, A3.3 · ◇ fil
- **A3.6** Forza di un argomento non deduttivo: gradi, non sì o no · [2] · ⟵ A3.2 · ◇ fil
- **A3.7** Inferenza materiale: validità che dipende dal significato delle parole (è scapolo, quindi non è sposato) · [3] · ⟵ A2.5 · ◇ lin, fil

## A4 Linguaggio e metalinguaggio
- **A4.1** Uso e menzione: Roma è una città, "Roma" ha quattro lettere · [1–2] · ⟵ A1.2 · ◇ lin
- **A4.2** Tipo e occorrenza di un segno · [2–3] · ⟵ A4.1 · ◇ lin
- **A4.3** Linguaggio oggetto e metalinguaggio · [2–3] · ⟵ A4.1 · ◇ lin, fil
- **A4.4** Sintassi, semantica e pragmatica · [2] · ⟵ A1.2 · ◇ lin
- **A4.5** Linguaggi naturali e linguaggi formali · [2] · ⟵ A4.4 · ≈ inf:F2.1 · ◇ lin
- **A4.6** Variabili schematiche: parlare di tutti gli enunciati di una certa forma · [3] · ⟵ A4.3, A2.5
- **A4.7** Perché formalizzare: che cosa si guadagna e che cosa si perde · [2] · ⟵ A4.5 · ◇ lin, fil
- **A4.8** Ambiguità lessicale, sintattica e di portata · [1–2] · ⟵ A1.2 · ◇ lin

## A5 Concetti e definizioni
- **A5.1** Concetto, intensione ed estensione · [2] · ⟵ A1.2 · ≈ inf:A3.1.1 · ◇ psi, fil, lin
- **A5.2** Definire: genere prossimo e differenza specifica · [2] · ⟵ A5.1 · ◇ fil
- **A5.3** Definizione nominale, reale, stipulativa, esplicativa · [2–3] · ⟵ A5.2 · ◇ fil
- **A5.4** Difetti delle definizioni: circolari, troppo ampie, troppo strette, oscure · [2] · ⟵ A5.2
- **A5.5** Definizioni esplicite, implicite e contestuali · [3] · ⟵ A5.3 · ◇ fil
- **A5.6** Definizioni ricorsive: caso base e passo · [2–3] · ⟵ A5.2 · ≈ inf:A3.5
- **A5.7** Classificare: divisione, partizione, criteri · [1–2] · ⟵ A1.2 · ◇ psi
- **A5.8** Concetti senza confini netti: prototipi e somiglianze di famiglia · [3] · ⟵ A5.1 · ◇ psi, fil, lin
- **A5.9** Concetto e designazione: come le etichette ritagliano l'esperienza · [3] · ⟵ A5.1 · ◇ con, psi, lin

## A6 Principi logici generali
- **A6.1** Principio di identità · [2] · ⟵ A1.2 · ◇ fil
- **A6.2** Principio di non contraddizione · [2] · ⟵ A2.7 · ◇ fil, con
- **A6.3** Principio del terzo escluso · [2] · ⟵ A2.8 · ◇ fil, con
- **A6.4** Bivalenza e terzo escluso: perché non sono la stessa cosa · [3] · ⟵ A6.3 · ◇ fil
- **A6.5** Principio di ragion sufficiente (principio metafisico, non logico in senso stretto) · [3] · ⟵ A1.6 · ◇ fil
- **A6.6** Ex falso quodlibet: da una contraddizione segue qualunque cosa · [2–3] · ⟵ A6.2, A2.6
