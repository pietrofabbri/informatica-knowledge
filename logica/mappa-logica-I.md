# Mappa della logica — Area I: Calcolabilità e incompletezza

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** che cosa si può calcolare e dimostrare: macchine, indecidibilità, gerarchie, teoremi di Gödel, complessità.

---

## I1 L'idea di algoritmo
- **I1.1** Procedura effettiva: che cosa si può fare seguendo regole · [1–2] · ⟵ A1.1 · ≈ inf:E1.5
- **I1.2** Il problema della decisione (Entscheidungsproblem) · [3] · ⟵ I1.1, C7.6
- **I1.3** Macchine di Turing · [2–3] · ⟵ I1.1 · ≈ inf:F3.1
- **I1.4** Funzioni ricorsive primitive · [3] · ⟵ I1.1, F3.4 · ≈ inf:F3.4
- **I1.5** Minimizzazione e funzioni ricorsive generali · [3] · ⟵ I1.4 · ≈ inf:F3.4
- **I1.6** Lambda-definibilità · [3–4] · ⟵ R1.3, I1.5 · ≈ inf:F3.4
- **I1.7** Tesi di Church-Turing · [3] · ⟵ I1.3, I1.5 · ≈ inf:F3.5, inf:U2.2 · ◇ fil
- **I1.8** Funzione di Ackermann: calcolabile ma non primitiva · [3] · ⟵ I1.4

## I2 Insiemi decidibili e semidecidibili
- **I2.1** Enumerare le macchine; macchina universale · [3] · ⟵ I1.3 · ≈ inf:F3.3
- **I2.2** Insiemi e relazioni decidibili · [3] · ⟵ I1.7 · ≈ inf:F4.3
- **I2.3** Teorema smn · [3–4] · ⟵ I2.1
- **I2.4** Teorema di ricorsione di Kleene: programmi che parlano di sé · [4] · ⟵ I2.3
- **I2.5** Codificare la sintassi con i numeri · [3] · ⟵ I1.4, D1.7
- **I2.6** Insiemi semidecidibili · [3] · ⟵ I2.1, I2.2 · ≈ inf:F4.3
- **I2.7** Teorema di Post: decidibile vuol dire semidecidibile con complemento semidecidibile · [3] · ⟵ I2.6

## I3 Indecidibilità
- **I3.1** Il problema della fermata · [3] · ⟵ I2.1, F4.3 · ≈ inf:F4.2
- **I3.2** Riduzioni e indecidibilità della logica del primo ordine · [3–4] · ⟵ I3.1, D3.4 · ≈ inf:F4.4
- **I3.3** Teorema di Rice · [3–4] · ⟵ I3.1 · ≈ inf:F4.5
- **I3.4** Problema della parola per i gruppi · [4] · ⟵ I3.2 · ≈ inf:F4.6
- **I3.5** Decimo problema di Hilbert (teorema MRDP) · [4] · ⟵ I3.2 · ≈ inf:F4.6
- **I3.6** Piastrellature e corrispondenza di Post · [3–4] · ⟵ I3.2 · ≈ inf:F4.6
- **I3.7** Che cosa dice (e non dice) l'indecidibilità su menti e macchine · [3] · ⟵ I3.1 · ≈ inf:U2.4 · ◇ fil, psi

## I4 Gradi e gerarchie
- **I4.1** Oracoli e riducibilità di Turing · [4] · ⟵ I3.1
- **I4.2** Gradi di Turing e salto · [4] · ⟵ I4.1
- **I4.3** Problema di Post e metodo di priorità · [4] · ⟵ I4.2
- **I4.4** Gerarchia aritmetica · [4] · ⟵ I4.2, D2.5
- **I4.5** Gerarchia iperaritmetica e analitica · [4] · ⟵ I4.4
- **I4.6** Casualità algoritmica · [4] · ⟵ I4.1 · ≈ inf:F10.2
- **I4.7** Analisi calcolabile · [4] · ⟵ I2.2
- **I4.8** Strutture calcolabili · [4] · ⟵ I4.2, H1.2

## I5 I teoremi di incompletezza
- **I5.1** Rappresentare le funzioni calcolabili nell'aritmetica · [3–4] · ⟵ D6.3, I1.5
- **I5.2** Aritmetizzazione della sintassi (numeri di Gödel) · [3–4] · ⟵ I2.5, I5.1
- **I5.3** Indecidibilità essenziale dell'aritmetica di Robinson · [4] · ⟵ I5.1, I3.2
- **I5.4** Primo teorema di incompletezza · [3–4] · ⟵ I5.6 · ≈ inf:A2.5.2 · ◇ fil
- **I5.5** Variante di Rosser · [4] · ⟵ I5.4
- **I5.6** Lemma di diagonalizzazione · [3–4] · ⟵ I5.2, S2.1
- **I5.7** Indefinibilità della verità (Tarski) · [3–4] · ⟵ I5.6 · ◇ fil, lin
- **I5.8** Condizioni di derivabilità · [4] · ⟵ I5.4
- **I5.9** Secondo teorema di incompletezza · [4] · ⟵ I5.8 · ≈ inf:A2.5.2 · ◇ fil
- **I5.10** Teorema di Löb · [4] · ⟵ I5.8
- **I5.11** Incompletezza via problema della fermata · [3] · ⟵ I3.1, D6.4 · ≈ inf:A2.5.2
- **I5.12** Incompletezze concrete: Paris-Harrington e altre · [4] · ⟵ I5.4
- **I5.13** Fraintendimenti di Gödel: che cosa i teoremi non dicono · [3] · ⟵ I5.11 · ≈ inf:U2.5 · ◇ fil, con
- **I5.14** Incompletezza e complessità di Kolmogorov (Chaitin) · [4] · ⟵ I5.11 · ≈ inf:F10.3
- **I5.15** L'argomento di Lucas e Penrose contro il meccanicismo · [3–4] · ⟵ I5.4, I3.7 · ◇ fil, psi

## I6 Logica e complessità
- **I6.1** Tempo polinomiale e problemi trattabili · [3] · ⟵ I1.3 · ≈ inf:F5.1
- **I6.2** SAT e NP-completezza (Cook-Levin) · [3] · ⟵ I6.1, C3.5 · ≈ inf:F5.3
- **I6.3** Formule booleane quantificate e PSPACE · [4] · ⟵ I6.2 · ≈ inf:F5.6
- **I6.4** Complessità dei frammenti decidibili · [4] · ⟵ I6.3, D5.10
- **I6.5** Complessità implicita: logiche che caratterizzano classi · [4] · ⟵ I6.1, N4.3
