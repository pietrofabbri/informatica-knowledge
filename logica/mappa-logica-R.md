# Mappa della logica — Area R: Lambda calcolo e tipi

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** lambda calcolo, tipi semplici e dipendenti, proposizioni come tipi.

---

## R1 Lambda calcolo
- **R1.1** Funzioni come regole di calcolo · [3] · ⟵ J2.5 · ⇄ inf:F6.1
- **R1.2** Astrazione, applicazione, riduzione · [3] · ⟵ R1.1, D1.8 · ≈ inf:F6.2
- **R1.3** Codificare numeri, booleani, ricorsione · [3–4] · ⟵ R1.2 · ≈ inf:F6.3
- **R1.4** Teorema di Church-Rosser · [4] · ⟵ R1.2
- **R1.5** Logica combinatoria: S, K, I · [3–4] · ⟵ R1.2
- **R1.6** Modelli del lambda calcolo (Scott) · [4] · ⟵ R1.3, K1.6 · ⇄ inf:F8.3
- **R1.7** Paradosso di Curry nel lambda calcolo · [4] · ⟵ R1.3, S2.3

## R2 Tipi semplici
- **R2.1** Lambda calcolo tipato semplice · [3–4] · ⟵ R1.2 · ≈ inf:F6.6
- **R2.2** Normalizzazione forte · [4] · ⟵ R2.1
- **R2.3** Sistema T di Gödel · [4] · ⟵ R2.2, I1.4
- **R2.4** Polimorfismo: Sistema F · [4] · ⟵ R2.2 · ⇄ inf:F7.3
- **R2.5** Il cubo di Barendregt · [4] · ⟵ R2.4

## R3 Proposizioni come tipi
- **R3.1** Corrispondenza di Curry-Howard · [3–4] · ⟵ R2.1, N1.3 · ⟶ fil:O3.5 · ≈ inf:F7.7
- **R3.2** Prove come programmi, normalizzare come calcolare · [4] · ⟵ R3.1, G2.5
- **R3.3** Logica classica e operatori di controllo · [4] · ⟵ R3.2
- **R3.4** Prove senza rilevanza computazionale · [4] · ⟵ R3.2
- **R3.5** Quantificatori come tipi dipendenti · [4] · ⟵ R3.1 · ⇄ inf:F7.6
- **R3.6** Uguaglianza come tipo e cammini · [4] · ⟵ R3.1 · ⇄ fil:K2.1
- **R3.7** Una storia: da Curry a Martin-Löf · [3–4] · ⟵ R3.1

## R4 Teoria dei tipi dipendenti
- **R4.1** Tipi dipendenti · [4] · ⟵ R3.1 · ≈ inf:F7.6
- **R4.2** Teoria intuizionista dei tipi di Martin-Löf · [4] · ⟵ R4.1 · ⟶ fil:O3.5
- **R4.3** Tipo identità · [4] · ⟵ R4.2
- **R4.4** Calcolo delle costruzioni induttive · [4] · ⟵ R4.1, R2.5
- **R4.5** Teoria omotopica dei tipi e univalenza · [4] · ⟵ R4.3
- **R4.6** Tipi cubici · [4] · ⟵ R4.5
- **R4.7** Universi e paradosso di Girard · [4] · ⟵ R4.2, J1.7
