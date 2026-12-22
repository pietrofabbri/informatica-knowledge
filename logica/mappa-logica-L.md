# Mappa della logica — Area L: Logica modale

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** necessità e possibilità: mondi possibili, sistemi modali, quantificazione, dimostrabilità, usi in informatica.

---

## L1 Necessità e possibilità
- **L1.1** Possibile, necessario, contingente · [2] · ⟵ A2.2 · ◇ fil, lin
- **L1.2** Quadrato delle modalità · [2] · ⟵ L1.1, E2.1
- **L1.3** Operatori □ e ◇: linguaggio modale · [3] · ⟵ L1.1, C1.7 · ≈ inf:A2.6.3
- **L1.4** Tipi di modalità: logica, fisica, morale, epistemica · [2–3] · ⟵ L1.1 · ◇ fil, lin
- **L1.5** Modalità de re e de dicto · [3] · ⟵ L1.1, D1.5 · ◇ lin, fil
- **L1.6** Perché □ non è verofunzionale · [3] · ⟵ L1.3, C3.10
- **L1.7** Implicazione stretta (Lewis) · [3] · ⟵ L1.3, C2.4

## L2 Semantica dei mondi possibili
- **L2.1** Mondi, accessibilità, verità in un mondo (Kripke) · [3] · ⟵ L1.3, J2.1 · ≈ inf:A2.6.3 · ◇ lin, fil
- **L2.2** Validità in un modello e in una cornice · [3] · ⟵ L2.1
- **L2.3** Proprietà di accessibilità e formule corrispondenti · [3–4] · ⟵ L2.2
- **L2.4** Che cosa sono i mondi possibili · [3–4] · ⟵ L2.1 · ◇ fil
- **L2.5** Bisimulazione · [4] · ⟵ L2.1 · ≈ inf:F13.5
- **L2.6** Teorema di van Benthem: il frammento modale del primo ordine · [4] · ⟵ L2.5, D3.4
- **L2.7** Semantica di intorni · [4] · ⟵ L2.1
- **L2.8** Mondi impossibili · [4] · ⟵ L2.1, O3.1 · ◇ fil

## L3 Sistemi modali
- **L3.1** Sistema minimo K e regola di necessitazione · [3–4] · ⟵ L2.2, C6.1
- **L3.2** Sistemi T, D, B, S4, S5 · [3–4] · ⟵ L3.1, L2.3
- **L3.3** Completezza con il modello canonico · [4] · ⟵ L3.2, C7.3
- **L3.4** Proprietà del modello finito e decidibilità · [4] · ⟵ L3.3
- **L3.5** Teorema di Sahlqvist · [4] · ⟵ L3.3
- **L3.6** Logiche multimodali · [4] · ⟵ L3.2
- **L3.7** Tableaux e sequenti per logiche modali · [4] · ⟵ L3.2, C6.3
- **L3.8** Complessità delle logiche modali · [4] · ⟵ L3.4, I6.3
- **L3.9** Incompletezza rispetto alle cornici · [4] · ⟵ L3.3

## L4 Logica modale quantificata
- **L4.1** Domini costanti e domini variabili · [4] · ⟵ L2.1, D3.3
- **L4.2** Formule di Barcan · [4] · ⟵ L4.1 · ◇ fil
- **L4.3** Designatori rigidi e identità necessaria · [3–4] · ⟵ L1.5, D1.9 · ◇ fil, lin
- **L4.4** Teoria delle controparti · [4] · ⟵ L4.3 · ◇ fil
- **L4.5** Argomenti ontologici modali: analisi della forma · [3–4] · ⟵ L3.2 · ◇ fil

## L5 Logica della dimostrabilità
- **L5.1** Leggere □ come "è dimostrabile" · [4] · ⟵ I5.8, L3.2
- **L5.2** La logica GL e il teorema di Solovay · [4] · ⟵ L5.1, I5.10
- **L5.3** Punti fissi modali · [4] · ⟵ L5.2
- **L5.4** Logiche della giustificazione · [4] · ⟵ L5.1, M1.2 · ◇ fil

## L6 Logiche modali in informatica
- **L6.1** Logiche descrittive e ontologie · [4] · ⟵ L2.5 · ≈ inf:O2.3.3 · ◇ lin
- **L6.2** Logica ibrida: nominare i mondi · [4] · ⟵ L2.1
- **L6.3** μ-calcolo modale · [4] · ⟵ L2.5, K1.6
- **L6.4** Logica di Hennessy-Milner · [4] · ⟵ L2.5 · ≈ inf:F13.5
- **L6.5** Logiche spaziali e topologiche · [4] · ⟵ L3.2
