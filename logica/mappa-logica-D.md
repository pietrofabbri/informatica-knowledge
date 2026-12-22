# Mappa della logica — Area D: Logica dei predicati

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** la logica del primo ordine e degli ordini superiori: linguaggio, traduzione, semantica, prove, metateoria, teorie.

---

## D1 Linguaggio del primo ordine
- **D1.1** Perché la logica proposizionale non basta · [2] · ⟵ C3.7, E1.1
- **D1.2** Nomi e predicati a un posto · [2] · ⟵ D1.1 · ≈ inf:A2.2.1 · ◇ lin
- **D1.3** Relazioni: predicati a più posti · [2] · ⟵ D1.2, J2.1 · ≈ inf:A2.2.1 · ◇ lin
- **D1.4** Quantificatore universale ed esistenziale · [2] · ⟵ D1.2 · ≈ inf:A2.2.2 · ◇ lin
- **D1.5** Variabili libere e vincolate; portata · [2] · ⟵ D1.4 · ≈ inf:A2.2.1 · ◇ lin
- **D1.6** Simboli di funzione e termini · [3] · ⟵ D1.3, J2.5
- **D1.7** Linguaggio del primo ordine: alfabeto e formule · [3] · ⟵ D1.5, D1.6, C1.7 · ≈ inf:A2.4.1
- **D1.8** Sostituzione e cattura di variabili · [3] · ⟵ D1.5 · ≈ inf:F6.1
- **D1.9** Identità come relazione logica · [2–3] · ⟵ D1.3, A6.1 · ◇ fil
- **D1.10** Dominio del discorso · [2] · ⟵ D1.4 · ≈ inf:A2.2.1 · ◇ lin
- **D1.11** Logica polisorta · [3] · ⟵ D1.7

## D2 Tradurre con i quantificatori
- **D2.1** Tutti, qualche, nessuno · [2] · ⟵ D1.4 · ≈ inf:A2.2.3 · ◇ lin
- **D2.2** Negare i quantificatori · [2] · ⟵ D2.1 · ≈ inf:A2.2.2
- **D2.3** Quantificazione ristretta: tutti con il condizionale, qualche con la congiunzione · [2] · ⟵ D2.1 · ≈ inf:A2.2.3 · ◇ lin
- **D2.4** Quantificatori multipli · [2–3] · ⟵ D2.3, D1.3 · ◇ lin
- **D2.5** L'ordine dei quantificatori: ognuno ama qualcuno · [2–3] · ⟵ D2.4 · ◇ lin
- **D2.6** Almeno, al massimo, esattamente n · [2–3] · ⟵ D2.4, D1.9 · ◇ lin
- **D2.7** Descrizioni definite (Russell) · [3] · ⟵ D2.6 · ◇ lin, fil
- **D2.8** Ambiguità di portata nelle lingue · [3] · ⟵ D2.5, A4.8 · ◇ lin
- **D2.9** Tradurre definizioni matematiche (limite, densità, iniettività) · [3] · ⟵ D2.5
- **D2.10** Dalle domande in lingua alle interrogazioni su una base di dati · [2–3] · ⟵ D2.4 · ≈ inf:L4.9

## D3 Semantica
- **D3.1** Struttura: dominio e interpretazione dei simboli · [3] · ⟵ D1.7 · ≈ inf:A2.2.4
- **D3.2** Assegnazioni e soddisfazione (Tarski) · [3] · ⟵ D3.1 · ≈ inf:A2.2.4 · ◇ lin
- **D3.3** Verità in una struttura; modello di un enunciato · [3] · ⟵ D3.2 · ≈ inf:A2.2.4
- **D3.4** Validità e conseguenza logica al primo ordine · [3] · ⟵ D3.3 · ≈ inf:A2.2.4
- **D3.5** Costruire contromodelli finiti · [2–3] · ⟵ D2.4, A2.3
- **D3.6** Mondi a blocchi: valutare formule in piccole strutture · [2] · ⟵ D1.4, D1.3
- **D3.7** Equivalenze con quantificatori · [2–3] · ⟵ D2.2
- **D3.8** Forma prenessa · [3] · ⟵ D3.7
- **D3.9** Lemma di sostituzione; dipendenza solo dalle variabili libere · [3] · ⟵ D3.2, D1.8
- **D3.10** Dominio vuoto e assunzioni di esistenza · [3] · ⟵ D3.4 · ◇ fil

## D4 Sistemi di prova
- **D4.1** Regole per il quantificatore universale · [3] · ⟵ C5.4, D1.5
- **D4.2** Regole per il quantificatore esistenziale · [3] · ⟵ D4.1
- **D4.3** Restrizioni sulle variabili: perché servono · [3] · ⟵ D4.2, D1.8
- **D4.4** Regole per l'identità · [3] · ⟵ D1.9, D4.1
- **D4.5** Tableaux al primo ordine · [3] · ⟵ C6.3, D3.4
- **D4.6** Sistemi assiomatici al primo ordine · [3] · ⟵ C6.1, D1.7
- **D4.7** Sequenti al primo ordine · [3] · ⟵ C6.4, D4.2
- **D4.8** Skolemizzazione · [3] · ⟵ D3.8 · ≈ inf:A2.2.5
- **D4.9** Unificazione · [3] · ⟵ D1.6 · ≈ inf:A2.2.5
- **D4.10** Risoluzione al primo ordine · [3] · ⟵ C6.5, D4.8, D4.9 · ≈ inf:A2.2.5
- **D4.11** Teorema di Herbrand · [3–4] · ⟵ D4.8

## D5 Metateoria
- **D5.1** Correttezza al primo ordine · [3] · ⟵ C7.1, D4.3, D3.4 · ≈ inf:A2.4.3
- **D5.2** Costruzione di Henkin · [3] · ⟵ C7.3, D3.3, D4.6
- **D5.3** Teorema di completezza di Gödel · [3] · ⟵ D5.2, D5.1 · ≈ inf:A2.4.3
- **D5.4** Teorema di compattezza · [3] · ⟵ D5.3
- **D5.5** Teorema di Löwenheim-Skolem discendente · [3] · ⟵ D5.2, J3.4
- **D5.6** Teorema di Löwenheim-Skolem ascendente · [3] · ⟵ D5.4, J3.5
- **D5.7** Paradosso di Skolem · [3] · ⟵ D5.5, J3.5 · ◇ fil
- **D5.8** Indecidibilità della validità (Church-Turing) · [3–4] · ⟵ D5.3, I3.2 · ≈ inf:A2.4.4
- **D5.9** Semidecidibilità della validità · [3–4] · ⟵ D5.3, I2.6 · ≈ inf:A2.4.4
- **D5.10** Frammenti decidibili: monadico, a due variabili, guardato, di Bernays-Schönfinkel · [4] · ⟵ D5.8
- **D5.11** Teorema di Lindström · [4] · ⟵ D5.5, H8.1
- **D5.12** Che cosa il primo ordine non sa esprimere: finitezza, raggiungibilità · [3] · ⟵ D5.4

## D6 Teorie del primo ordine
- **D6.1** Teoria, assiomi, teoremi · [3] · ⟵ D3.4 · ≈ inf:A2.4.2
- **D6.2** Teorie di ordini, gruppi, grafi · [3] · ⟵ D6.1
- **D6.3** Aritmetica di Robinson e aritmetica di Peano · [3] · ⟵ D6.1, F3.3 · ≈ inf:A2.5.1
- **D6.4** Teorie complete e teorie assiomatizzabili · [3] · ⟵ D6.1
- **D6.5** Estensioni per definizione ed estensioni conservative · [3–4] · ⟵ D6.1, A5.5
- **D6.6** Interpretare una teoria in un'altra · [4] · ⟵ D6.5

## D7 Ordini superiori e quantificatori generalizzati
- **D7.1** Logica del secondo ordine: quantificare su proprietà · [3] · ⟵ D3.4 · ◇ fil
- **D7.2** Semantica piena e semantica di Henkin · [3–4] · ⟵ D7.1
- **D7.3** Che cosa si guadagna e che cosa si perde al secondo ordine · [3–4] · ⟵ D7.2, D5.3
- **D7.4** Logica monadica del secondo ordine · [4] · ⟵ D7.1 · ≈ inf:F1.4
- **D7.5** Quantificatori plurali · [4] · ⟵ D7.1 · ◇ lin, fil
- **D7.6** Quantificatori generalizzati: la maggior parte, pochi, infiniti · [3–4] · ⟵ D3.2 · ◇ lin
- **D7.7** Logica degli ordini superiori e teoria semplice dei tipi · [4] · ⟵ D7.1, R2.1 · ≈ inf:F6.6
- **D7.8** Logica libera: nomi che non denotano · [4] · ⟵ D3.10 · ◇ fil
- **D7.9** Quantificatori ramificati e logica IF (indipendenza) · [4] · ⟵ D7.6, H7.1 · ◇ lin
