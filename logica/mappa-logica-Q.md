# Mappa della logica — Area Q: Logica computazionale

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** soddisfacibilità, dimostrazione automatica, programmazione logica, verifica, assistenti alla dimostrazione, IA.

---

## Q1 Soddisfacibilità
- **Q1.1** Codificare un problema come formula · [2–3] · ⟵ C4.7, C3.5 · ≈ inf:F14.1
- **Q1.2** Algoritmo DPLL · [3] · ⟵ Q1.1 · ≈ inf:F14.2
- **Q1.3** Apprendimento di clausole (CDCL) · [4] · ⟵ Q1.2 · ≈ inf:F14.2
- **Q1.4** Casi facili: 2-SAT e clausole di Horn · [3] · ⟵ Q1.1
- **Q1.5** Conteggio di modelli e MaxSAT · [4] · ⟵ Q1.3
- **Q1.6** Certificati di insoddisfacibilità e prove enormi · [4] · ⟵ Q1.3, G5.2
- **Q1.7** Formule booleane quantificate · [4] · ⟵ Q1.3, I6.3
- **Q1.8** Transizione di fase nel SAT casuale · [4] · ⟵ Q1.1 · ≈ inf:F14.6

## Q2 Dimostrazione automatica
- **Q2.1** Universo di Herbrand e procedure di semidecisione · [3–4] · ⟵ D4.11, D5.9
- **Q2.2** Strategie di risoluzione · [4] · ⟵ D4.10
- **Q2.3** Ragionare con l'uguaglianza: paramodulazione e sovrapposizione · [4] · ⟵ Q2.2
- **Q2.4** Riscrittura di termini e completamento di Knuth-Bendix · [4] · ⟵ D4.9
- **Q2.5** SMT: teorie combinate · [4] · ⟵ Q1.3, D6.1 · ≈ inf:F14.3
- **Q2.6** Cercare controesempi in modo automatico (model finding) · [3–4] · ⟵ D3.5, Q1.1
- **Q2.7** Dimostratori per ordini superiori · [4] · ⟵ Q2.3, D7.7
- **Q2.8** Induzione automatica · [4] · ⟵ Q2.4, F3.5
- **Q2.9** La congettura di Robbins e altri successi · [4] · ⟵ Q2.3, K1.2

## Q3 Programmazione logica
- **Q3.1** Fatti, regole, domande · [2–3] · ⟵ D1.4 · ≈ inf:G3.4.1
- **Q3.2** Clausole di Horn e risoluzione SLD · [3] · ⟵ Q3.1, D4.10, Q1.4 · ≈ inf:G3.4.2
- **Q3.3** Modello minimo di Herbrand e punto fisso · [4] · ⟵ Q3.2, K1.6
- **Q3.4** Negazione come fallimento · [3–4] · ⟵ Q3.2, P2.2
- **Q3.5** Modelli stabili e answer set programming · [4] · ⟵ Q3.4 · ≈ inf:G3.4.4
- **Q3.6** Datalog e interrogazioni ricorsive · [4] · ⟵ Q3.3 · ≈ inf:G3.4.3
- **Q3.7** Programmazione logica induttiva: imparare regole dagli esempi · [4] · ⟵ Q3.2, A3.2
- **Q3.8** L'ordine delle clausole e il taglio in Prolog: dove la logica cede al controllo · [3] · ⟵ Q3.2 · ≈ inf:G3.4.2

## Q4 Verifica di sistemi
- **Q4.1** Specificare con la logica: precondizioni e postcondizioni · [3] · ⟵ D2.9 · ≈ inf:F8.4
- **Q4.2** Logica di Hoare · [3–4] · ⟵ Q4.1, F4.2 · ≈ inf:F8.4
- **Q4.3** Precondizione più debole · [4] · ⟵ Q4.2 · ≈ inf:F8.5
- **Q4.4** Model checking · [4] · ⟵ M3.4 · ≈ inf:F9.2
- **Q4.5** Sintesi: costruire il programma dalla specifica · [4] · ⟵ Q4.4, H7.3
- **Q4.6** Modellare con Alloy, TLA+ e simili · [3–4] · ⟵ D3.5, M3.1 · ≈ inf:F9.1
- **Q4.7** Contratti e asserzioni nel codice · [2–3] · ⟵ C3.3, A2.11
- **Q4.8** Verificare i sistemi di IA: che cosa si può garantire · [4] · ⟵ Q4.2 · ≈ inf:F9.3

## Q5 Assistenti alla dimostrazione
- **Q5.1** Nucleo fidato e tattiche · [4] · ⟵ F1.5, R4.1 · ≈ inf:F9.3
- **Q5.2** Panorama: Isabelle, Rocq, Lean, Agda, Mizar, HOL Light · [4] · ⟵ Q5.1 · ≈ inf:F9.3
- **Q5.3** Librerie di matematica formalizzata (mathlib) · [4] · ⟵ Q5.2 · ≈ inf:S12.5
- **Q5.4** Grandi formalizzazioni: quattro colori, Feit-Thompson, Keplero, impacchettamento di sfere · [4] · ⟵ Q5.3
- **Q5.5** Progetti a blueprint e collaborazione aperta · [4] · ⟵ Q5.3
- **Q5.6** Software verificato: compilatori e nuclei di sistema · [4] · ⟵ Q5.1, Q4.2 · ≈ inf:F9.6
- **Q5.7** L'enunciato formale dice davvero ciò che volevamo? · [4] · ⟵ Q5.1, A4.7 · ◇ fil

## Q6 Logica e intelligenza artificiale
- **Q6.1** IA simbolica: rappresentare conoscenza con la logica · [2–3] · ⟵ D2.3 · ≈ inf:O2.3.1 · ◇ psi
- **Q6.2** Grafi di conoscenza e ontologie · [3] · ⟵ Q6.1 · ≈ inf:O2.3.3 · ◇ lin
- **Q6.3** Pianificazione e calcolo delle situazioni · [4] · ⟵ Q6.1, P2.8 · ≈ inf:O2.4.2
- **Q6.4** Modelli linguistici e ragionamento: che cosa riescono a fare · [2–3] · ⟵ A3.1, B3.2 · ≈ inf:O6.12 · ◇ psi, lin
- **Q6.5** Valutare il ragionamento logico di un'IA: coerenza, effetto del contenuto · [3] · ⟵ Q6.4, U1.4 · ≈ inf:O14.3 · ◇ psi
- **Q6.6** Sistemi neuro-simbolici · [4] · ⟵ Q6.1, Q6.4
- **Q6.7** Autoformalizzazione: dal testo matematico al codice formale · [4] · ⟵ Q5.7, Q6.4 · ≈ inf:S12.5 · ◇ lin
- **Q6.8** Dimostratori basati su apprendimento e verifica formale (AlphaProof e successori) · [4] · ⟵ Q6.7
- **Q6.9** Risultati nuovi ottenuti con IA e verificati formalmente · [4] · ⟵ Q6.8 · ◇ fil
- **Q6.10** Spiegare una decisione automatica con la logica · [3–4] · ⟵ Q6.1 · ≈ inf:O10.3 · ◇ psi
