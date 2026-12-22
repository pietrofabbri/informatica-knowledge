# Mappa della logica — Area O: Logiche a più valori e della contraddizione

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** più di due valori, gradi di verità, contraddizioni non esplosive, vaghezza, altre logiche devianti.

---

## O1 Logiche polivalenti
- **O1.1** Più di due valori: perché · [2] · ⟵ A6.3 · ≈ inf:A2.6.1 · ◇ fil
- **O1.2** Logiche a tre valori di Kleene e Łukasiewicz · [3] · ⟵ O1.1, C3.3 · ≈ inf:A2.6.1
- **O1.3** Valori designati e conseguenza · [3] · ⟵ O1.2
- **O1.4** Logica di Łukasiewicz a infiniti valori · [4] · ⟵ O1.3
- **O1.5** Matrici logiche · [4] · ⟵ O1.3
- **O1.6** Tesi di Suszko: i valori sono sempre due? · [4] · ⟵ O1.5 · ◇ fil
- **O1.7** Il NULL di SQL come terzo valore · [2–3] · ⟵ O1.1 · ≈ inf:L5.7
- **O1.8** Riempire o lasciare vuoti: gap e glut · [3–4] · ⟵ O1.2 · ◇ fil

## O2 Logica fuzzy
- **O2.1** Gradi di verità · [2–3] · ⟵ O1.1 · ≈ inf:A2.6.2 · ◇ lin
- **O2.2** Insiemi sfumati · [3] · ⟵ O2.1, J1.6 · ≈ inf:A2.6.2 · ◇ psi
- **O2.3** T-norme e implicazioni residuate · [4] · ⟵ O2.1, O1.4
- **O2.4** Logica BL di Hájek; Gödel e prodotto · [4] · ⟵ O2.3
- **O2.5** Controllo fuzzy · [3] · ⟵ O2.2 · ≈ inf:O3.5
- **O2.6** Grado di verità e probabilità: due cose diverse · [3] · ⟵ O2.1 · ◇ fil

## O3 Logiche paraconsistenti
- **O3.1** Convivere con le contraddizioni senza che tutto segua · [3] · ⟵ A6.6 · ◇ con, fil
- **O3.2** Logica del paradosso (LP) · [3–4] · ⟵ O3.1, O1.3
- **O3.3** Logica a quattro valori di Belnap e Dunn: vero, falso, entrambi, nessuno · [3–4] · ⟵ O3.2 · ◇ con
- **O3.4** Logiche dell'incoerenza formale (da Costa) · [4] · ⟵ O3.1
- **O3.5** Logiche discussive (Jaśkowski) · [4] · ⟵ O3.1, L3.2 · ◇ lin
- **O3.6** Dialeteismo: esistono contraddizioni vere? · [3–4] · ⟵ O3.2 · ◇ fil, con
- **O3.7** Ragionare con basi di dati incoerenti · [4] · ⟵ O3.3 · ≈ inf:L1.4
- **O3.8** Matematica incoerente · [4] · ⟵ O3.2

## O4 Vaghezza
- **O4.1** Il paradosso del mucchio · [1–2] · ⟵ C5.2 · ◇ lin, fil
- **O4.2** Supervalutazionismo · [4] · ⟵ O4.1, O1.8 · ◇ fil, lin
- **O4.3** Vaghezza come ignoranza (epistemicismo) · [3–4] · ⟵ O4.1 · ◇ fil
- **O4.4** Vaghezza con i gradi di verità · [3–4] · ⟵ O4.1, O2.1 · ◇ fil
- **O4.5** Vaghezza di ordine superiore · [4] · ⟵ O4.2 · ◇ fil
- **O4.6** Contestualismo sulla vaghezza · [4] · ⟵ O4.1 · ◇ lin, psi
- **O4.7** Confini del sé e delle cose: il sorite nelle scuole buddhiste · [3] · ⟵ O4.1 · ◇ con, fil

## O5 Altre logiche devianti
- **O5.1** Logica quantistica: la distributività in discussione · [3–4] · ⟵ C4.2 · ≈ inf:T2.1 · ◇ fil
- **O5.2** Perché "non lo so" non è un terzo valore di verità · [3] · ⟵ O1.2, O2.6 · ◇ fil
- **O5.3** Quali proprietà deve avere una negazione? Classica, intuizionista, di De Morgan · [3–4] · ⟵ O1.8, N1.4 · ◇ lin, fil
- **O5.4** Logiche transconsistenti senza transitività o riflessività · [4] · ⟵ K4.1, S2.3 · ◇ fil
