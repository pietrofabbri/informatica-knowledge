# Mappa della logica — Area F: Dimostrazioni e metodo matematico

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** il dimostrare in matematica: che cos'è una prova, tecniche, induzione, strumenti, scoperta, uso del calcolatore.

---

## F1 Che cosa è una dimostrazione
- **F1.1** Congettura, dimostrazione, teorema · [1–2] · ⟵ A2.2 · ≈ inf:A2.3.1
- **F1.2** Ipotesi e tesi · [1–2] · ⟵ F1.1 · ≈ inf:A2.3.1
- **F1.3** Perché gli esempi non bastano e un controesempio sì · [1] · ⟵ A2.3 · ≈ inf:A2.3.1
- **F1.4** Assiomi, definizioni, lemmi, corollari · [2] · ⟵ F1.2, A5.2
- **F1.5** Dimostrazione formale e dimostrazione dei matematici · [3] · ⟵ F1.4, C5.4
- **F1.6** Rigore, evidenza, eleganza · [2–3] · ⟵ F1.4
- **F1.7** Dimostrazioni visive e loro insidie · [1–2] · ⟵ F1.1
- **F1.8** Il metodo assiomatico, da Euclide a Hilbert · [2–3] · ⟵ F1.4
- **F1.9** Geometrie non euclidee: assiomi diversi, mondi coerenti · [2–3] · ⟵ F1.8

## F2 Tecniche di base
- **F2.1** Dimostrazione diretta · [2] · ⟵ F1.2, C5.2 · ⟶ ped:T1.8 · ≈ inf:A2.3.2
- **F2.2** Dimostrazione per contrapposizione · [2] · ⟵ F2.1, C4.3 · ≈ inf:A2.3.2
- **F2.3** Dimostrazione per assurdo · [2] · ⟵ F2.1 · ≈ inf:A2.3.3
- **F2.4** Dimostrazione per casi · [2] · ⟵ F2.1
- **F2.5** Dimostrare un se e solo se · [2] · ⟵ F2.1, C2.3
- **F2.6** Dimostrazioni di esistenza costruttive e non costruttive · [2–3] · ⟵ F2.3 · ⟶ fil:O2.3
- **F2.7** Dimostrazioni di unicità · [2–3] · ⟵ F2.1
- **F2.8** Dimostrare enunciati con più quantificatori · [3] · ⟵ F2.1, D2.5
- **F2.9** Errori tipici nelle dimostrazioni · [2] · ⟵ F2.1, B3.2
- **F2.10** Classici: irrazionalità di radice di 2, infinità dei primi · [2] · ⟵ F2.3

## F3 Induzione
- **F3.1** Principio di induzione sui naturali · [2] · ⟵ F2.1 · ≈ inf:A2.3.4
- **F3.2** L'effetto domino e i falsi teoremi per induzione · [2] · ⟵ F3.1
- **F3.3** Induzione forte e principio del minimo · [2–3] · ⟵ F3.1 · ≈ inf:A2.3.4
- **F3.4** Definizioni ricorsive e dimostrazioni per induzione · [2–3] · ⟵ F3.1, A5.6 · ≈ inf:A3.5
- **F3.5** Induzione strutturale · [3] · ⟵ F3.4 · ≈ inf:A2.3.5
- **F3.6** Induzione ben fondata · [3] · ⟵ F3.3, J2.3
- **F3.7** Induzione transfinita · [3–4] · ⟵ F3.6, J4.3
- **F3.8** Coinduzione · [4] · ⟵ F3.5, K1.6
- **F3.9** Induzione matematica e induzione empirica: stesso nome, cose diverse · [2] · ⟵ F3.1, A3.2

## F4 Strumenti del dimostrare
- **F4.1** Principio dei cassetti · [2] · ⟵ F2.3 · ≈ inf:A4.1.4
- **F4.2** Invarianti · [2–3] · ⟵ F3.1 · ≈ inf:A2.3.6
- **F4.3** Diagonalizzazione · [3] · ⟵ F2.3, J2.6 · ≈ inf:A3.4.3
- **F4.4** Doppio conteggio e biiezioni · [3] · ⟵ F2.1, J2.6
- **F4.5** Metodo probabilistico · [4] · ⟵ F2.6 · ⇄ inf:A7.2.2
- **F4.6** Discesa infinita · [3] · ⟵ F3.3
- **F4.7** Simmetria e "senza perdita di generalità" · [2–3] · ⟵ F2.4

## F5 Trovare dimostrazioni
- **F5.1** Euristica: capire, pianificare, eseguire, verificare (Pólya) · [2] · ⟵ F1.1 · ⟶ ped:T1.6
- **F5.2** Lavorare all'indietro dalla tesi · [2] · ⟵ F5.1, F2.1
- **F5.3** Casi particolari, generalizzazione, analogia · [2] · ⟵ F5.1, A3.4
- **F5.4** Congetture, controesempi e revisione dei concetti (Lakatos) · [3] · ⟵ F5.3, F1.3
- **F5.5** Intuizione e scoperta: il momento dell'insight · [2–3] · ⟵ F5.1
- **F5.6** Scrivere bene una dimostrazione · [2] · ⟵ F2.1
- **F5.7** Perché dimostrare di nuovo ciò che è già dimostrato · [3] · ⟵ F1.6

## F6 Dimostrazioni e calcolatore
- **F6.1** Dimostrazioni con molti casi: il teorema dei quattro colori · [2–3] · ⟵ F2.4 · ⟶ fil:O3.3
- **F6.2** Verificare una dimostrazione con un assistente · [3] · ⟵ F1.5 · ≈ inf:F9.3
- **F6.3** Dimostrare giocando: Natural Number Game e altri ambienti per Lean · [2–3] · ⟵ F3.1 · ⟶ inf:S12.5, mat:C5.13
- **F6.4** Che cosa vuol dire capire una dimostrazione · [3] · ⟵ F1.6
- **F6.5** Fidarsi di una prova che nessuno ha letto · [3] · ⟵ F6.2
- **F6.6** Biblioteche di matematica formalizzata · [3–4] · ⟵ F6.2
