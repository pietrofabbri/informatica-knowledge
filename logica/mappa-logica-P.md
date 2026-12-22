# Mappa della logica — Area P: Condizionali, incertezza, ragionamento rivedibile

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** condizionali, ragionamento rivedibile, induzione, probabilità, causalità.

---

## P1 Condizionali
- **P1.1** Se nel linguaggio: indicativi e congiuntivi · [2–3] · ⟵ C1.5 · ◇ lin, psi
- **P1.2** Test di Ramsey: supponi l'antecedente e guarda · [3] · ⟵ P1.1 · ◇ psi, fil
- **P1.3** Controfattuali · [2–3] · ⟵ P1.1 · ◇ lin, psi, fil
- **P1.4** Semantica della somiglianza (Stalnaker, Lewis) · [3–4] · ⟵ P1.3, L2.1 · ◇ lin, fil
- **P1.5** Condizionali e probabilità: la tesi di Adams · [4] · ⟵ P1.2, P4.2 · ◇ psi
- **P1.6** Teoremi di trivialità di Lewis · [4] · ⟵ P1.5
- **P1.7** Logiche condizionali · [4] · ⟵ P1.4, L3.1
- **P1.8** Condizionale trivalente di de Finetti · [3–4] · ⟵ P1.2, O1.2 · ◇ psi
- **P1.9** Condizionali biscotto e altri usi non condizionali · [3] · ⟵ P1.1 · ◇ lin
- **P1.10** Controfattuali e cause (Lewis, Pearl) · [4] · ⟵ P1.4 · ≈ inf:A7.1.6 · ◇ fil

## P2 Logica non monotona
- **P2.1** Conclusioni rivedibili: Tweety vola, ma è un pinguino · [2–3] · ⟵ A2.10 · ◇ psi
- **P2.2** Ipotesi del mondo chiuso · [3] · ⟵ P2.1 · ≈ inf:O2.3.1
- **P2.3** Logica dei default (Reiter) · [4] · ⟵ P2.1, D4.1
- **P2.4** Circoscrizione (McCarthy) · [4] · ⟵ P2.1, D7.1
- **P2.5** Logica autoepistemica · [4] · ⟵ P2.1, M1.2
- **P2.6** Relazioni di conseguenza preferenziali (KLM) · [4] · ⟵ P2.1, K4.1
- **P2.7** Eredità con eccezioni · [3] · ⟵ P2.1 · ≈ inf:O2.3.1
- **P2.8** Problema del frame · [3–4] · ⟵ P2.1 · ≈ inf:O2.4.2 · ◇ fil, psi
- **P2.9** Ragionamento per default e stereotipi · [3] · ⟵ P2.1 · ◇ psi, lin

## P3 Induzione e conferma
- **P3.1** Il problema di Hume · [2] · ⟵ A3.2 · ◇ fil
- **P3.2** Paradosso dei corvi · [3] · ⟵ P3.1, C4.3 · ◇ fil
- **P3.3** Il nuovo enigma dell'induzione (verblù) · [3] · ⟵ P3.1 · ◇ fil
- **P3.4** Logica induttiva di Carnap · [4] · ⟵ P3.1, P4.1
- **P3.5** Falsificazione (Popper) · [2] · ⟵ P3.1, C5.2 · ◇ fil
- **P3.6** Conferma ipotetico-deduttiva; tesi di Duhem-Quine · [3] · ⟵ P3.5 · ◇ fil
- **P3.7** Inferenza alla miglior spiegazione · [3] · ⟵ A3.3 · ◇ fil
- **P3.8** Teoria formale dell'apprendimento · [4] · ⟵ P3.1, I2.6 · ≈ inf:F12.1

## P4 Probabilità come logica
- **P4.1** Probabilità come grado di credenza · [2–3] · ⟵ A3.6 · ≈ inf:A7.2.2 · ◇ psi
- **P4.2** Probabilità condizionata e teorema di Bayes · [2–3] · ⟵ P4.1 · ≈ inf:A7.2.4 · ◇ psi
- **P4.3** Coerenza e scommesse olandesi (de Finetti) · [3–4] · ⟵ P4.1 · ◇ fil
- **P4.4** Teorema di Cox · [4] · ⟵ P4.2
- **P4.5** Conferma bayesiana · [3] · ⟵ P4.2, P3.5 · ◇ fil
- **P4.6** Paradosso della lotteria e della prefazione · [3] · ⟵ P4.1, A2.7 · ◇ fil
- **P4.7** Conservazione dell'incertezza nelle inferenze (Adams) · [4] · ⟵ P4.1, C3.7 · ◇ psi
- **P4.8** Funzioni di credenza e possibilità · [4] · ⟵ P4.1 · ≈ inf:O3.1
- **P4.9** Logiche probabilistiche e programmi probabilistici · [4] · ⟵ P4.2, D3.4 · ≈ inf:O3.2
- **P4.10** Monty Hall, tre prigionieri e altri rompicapi · [2] · ⟵ P4.2 · ≈ inf:A7.2.4 · ◇ psi

## P5 Causalità e spiegazione
- **P5.1** Causa: regolarità, controfattuale, intervento · [3] · ⟵ P1.3 · ◇ fil
- **P5.2** Diagrammi causali · [3–4] · ⟵ P5.1 · ≈ inf:A7.1.6
- **P5.3** Spiegazione nomologico-deduttiva e suoi limiti · [3] · ⟵ A1.6, A3.1 · ◇ fil
- **P5.4** Logica dell'abduzione · [4] · ⟵ A3.3, D3.4 · ≈ inf:O2.3.2
- **P5.5** Originazione dipendente: un'analisi non lineare delle cause · [3] · ⟵ P5.1 · ◇ con, fil
