# Mappa della logica — Area C: Logica proposizionale

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** la logica degli enunciati: linguaggio, traduzione, semantica, forme normali, sistemi di prova, metateoria, applicazioni.

---

## C1 Linguaggio proposizionale
- **C1.1** Enunciati semplici e composti · [1] · ⟵ A1.2 · ≈ inf:A2.1.1
- **C1.2** Negazione · [1] · ⟵ C1.1 · ≈ inf:A2.1.2 · ◇ lin
- **C1.3** Congiunzione · [1] · ⟵ C1.1 · ≈ inf:A2.1.2 · ◇ lin
- **C1.4** Disgiunzione inclusiva ed esclusiva · [1] · ⟵ C1.1 · ≈ inf:A2.1.3 · ◇ lin
- **C1.5** Condizionale materiale · [1–2] · ⟵ C1.1 · ≈ inf:A2.1.3 · ◇ lin, psi
- **C1.6** Bicondizionale · [1–2] · ⟵ C1.5 · ≈ inf:A2.1.3
- **C1.7** Alfabeto e formule ben formate · [2] · ⟵ C1.2, C1.3, C1.4, C1.5, A4.5 · ≈ inf:A2.4.1
- **C1.8** Parentesi, priorità, connettivo principale · [1–2] · ⟵ C1.3, C1.4, C1.5
- **C1.9** Albero sintattico di una formula; sottoformule · [2–3] · ⟵ C1.7 · ≈ inf:A4.3.3 · ◇ lin
- **C1.10** Notazione polacca e altre notazioni · [3] · ⟵ C1.9
- **C1.11** Induzione strutturale sulle formule · [3] · ⟵ C1.9, F3.5 · ≈ inf:A2.3.5

## C2 Tradurre dal linguaggio naturale
- **C2.1** Tradurre e, o, non, se... allora · [1–2] · ⟵ C1.2, C1.3, C1.4, C1.5 · ◇ lin
- **C2.2** Ma, sebbene, a meno che, solo se, né... né · [2] · ⟵ C2.1 · ◇ lin
- **C2.3** Solo se, se, se e solo se · [2] · ⟵ C2.1, A2.11, C1.6
- **C2.4** I paradossi dell'implicazione materiale · [2–3] · ⟵ C1.5, C3.2 · ◇ lin, fil, psi
- **C2.5** Che cosa la traduzione perde: tempo, causa, contrasto · [2–3] · ⟵ C2.2 · ◇ lin
- **C2.6** O inclusivo o esclusivo: significato o implicatura? · [3] · ⟵ C1.4, T2.3 · ◇ lin

## C3 Semantica
- **C3.1** Valutazioni: assegnare valori di verità · [1–2] · ⟵ C1.1
- **C3.2** Tavole di verità dei connettivi · [1] · ⟵ C1.2, C1.3, C1.4 · ≈ inf:A2.1.4
- **C3.3** Tavola di verità di una formula composta · [1] · ⟵ C3.2, C1.8 · ≈ inf:A2.1.4
- **C3.4** Tautologie, contraddizioni, formule contingenti · [1–2] · ⟵ C3.3 · ≈ inf:A2.1.4
- **C3.5** Soddisfacibilità · [2] · ⟵ C3.4 · ≈ inf:F14.1
- **C3.6** Equivalenza logica · [1–2] · ⟵ C3.3, A2.9 · ≈ inf:A2.1.5
- **C3.7** Conseguenza logica semantica e sua verifica con le tavole · [2] · ⟵ C3.3, A2.6 · ≈ inf:A2.1.7
- **C3.8** Ricerca abbreviata di un controesempio · [2] · ⟵ C3.7
- **C3.9** Teorema di deduzione semantico · [3] · ⟵ C3.7
- **C3.10** Verofunzionalità: il valore del tutto dipende solo dai valori delle parti · [2–3] · ⟵ C3.3 · ◇ lin
- **C3.11** Dimensione delle tavole: 2 alla n righe · [1–2] · ⟵ C3.3 · ≈ inf:A4.1.1

## C4 Equivalenze e forme normali
- **C4.1** Leggi di De Morgan e doppia negazione · [1–2] · ⟵ C3.6 · ≈ inf:A2.1.5
- **C4.2** Commutatività, associatività, distributività, assorbimento · [1–2] · ⟵ C3.6 · ≈ inf:D1.3
- **C4.3** Contronominale, conversa, inversa · [1–2] · ⟵ C3.6 · ◇ psi
- **C4.4** Esportazione e importazione · [2] · ⟵ C3.6
- **C4.5** Sostituzione uniforme e sostituzione di equivalenti · [3] · ⟵ C3.6, C1.9
- **C4.6** Forma normale negativa · [2–3] · ⟵ C4.1
- **C4.7** Forma normale disgiuntiva e congiuntiva · [2] · ⟵ C4.1, C4.2 · ≈ inf:A2.1.6
- **C4.8** Dualità · [3] · ⟵ C4.7
- **C4.9** Trasformazione di Tseitin · [3–4] · ⟵ C4.7
- **C4.10** Completezza funzionale: {¬,∧}, NAND, NOR · [2–3] · ⟵ C4.7 · ≈ inf:A2.1.8
- **C4.11** Teorema di Post sulle classi di funzioni booleane · [4] · ⟵ C4.10
- **C4.12** Diagrammi di decisione binaria · [3–4] · ⟵ C4.7

## C5 Deduzione naturale
- **C5.1** Regola di inferenza: passare da premesse a conclusione guardando solo la forma · [2] · ⟵ C3.7 · ≈ inf:A2.1.7
- **C5.2** Modus ponens e modus tollens · [1–2] · ⟵ C1.5, A2.2 · ≈ inf:A2.1.7 · ◇ psi
- **C5.3** Sillogismo disgiuntivo e sillogismo ipotetico · [1–2] · ⟵ C5.2, C1.4
- **C5.4** Regole di introduzione ed eliminazione · [2–3] · ⟵ C5.1, C5.2 · ≈ inf:A2.1.7
- **C5.5** Assunzioni temporanee e loro scarico · [2–3] · ⟵ C5.4, A1.10
- **C5.6** Prova condizionale · [2–3] · ⟵ C5.5
- **C5.7** Prova per casi · [2–3] · ⟵ C5.5
- **C5.8** Riduzione all'assurdo · [2–3] · ⟵ C5.5 · ≈ inf:A2.3.3
- **C5.9** Stile di Fitch e stile di Gentzen · [3] · ⟵ C5.6, C5.7, C5.8
- **C5.10** Regole derivate · [2–3] · ⟵ C5.4
- **C5.11** Strategie per trovare una prova · [2–3] · ⟵ C5.6, C5.8 · ◇ psi

## C6 Altri sistemi di prova
- **C6.1** Sistemi assiomatici alla Hilbert · [3] · ⟵ C5.1, A4.6 · ≈ inf:A2.4.2
- **C6.2** Teorema di deduzione · [3] · ⟵ C6.1, F3.3
- **C6.3** Alberi semantici (tableaux) · [2–3] · ⟵ C3.8, C4.1
- **C6.4** Calcolo dei sequenti proposizionale · [3] · ⟵ C5.9
- **C6.5** Risoluzione proposizionale · [3] · ⟵ C4.7 · ≈ inf:A2.2.5
- **C6.6** Confronto tra sistemi: brevità, naturalezza, automazione · [3] · ⟵ C6.1, C6.3, C6.4, C6.5

## C7 Metateoria proposizionale
- **C7.1** Correttezza: ciò che si dimostra è valido · [3] · ⟵ C5.4, C1.11 · ≈ inf:A2.4.3
- **C7.2** Coerenza sintattica · [3] · ⟵ C7.1
- **C7.3** Insiemi massimali coerenti · [3] · ⟵ C7.2
- **C7.4** Completezza: ciò che è valido si dimostra · [3] · ⟵ C7.3 · ≈ inf:A2.4.3
- **C7.5** Compattezza proposizionale · [3] · ⟵ C7.4
- **C7.6** Decidibilità della logica proposizionale · [3] · ⟵ C3.11, C3.7 · ≈ inf:A2.4.4
- **C7.7** Interpolazione di Craig proposizionale · [3–4] · ⟵ C7.4, C4.7
- **C7.8** Complessità: SAT è NP-completo, la validità è co-NP-completa · [3–4] · ⟵ C7.6, I6.2 · ≈ inf:F5.3

## C8 Applicazioni e giochi
- **C8.1** Rompicapi di cavalieri e furfanti · [1] · ⟵ C3.2
- **C8.2** Griglie logiche e problemi alla Einstein · [1] · ⟵ A1.10 · ≈ inf:E1.9
- **C8.3** Circuiti logici come formule · [1–2] · ⟵ C3.3 · ≈ inf:D1.2
- **C8.4** Condizioni composte nei programmi · [1–2] · ⟵ C3.3 · ≈ inf:E4.3
- **C8.5** Filtri e ricerche con operatori booleani · [1] · ⟵ C1.3, C1.4
- **C8.6** Sudoku e colorazioni codificati come formule · [3] · ⟵ C4.7, C3.5 · ≈ inf:F14.1
- **C8.7** Leggere regolamenti e contratti come formule · [2] · ⟵ C2.2 · ◇ lin
