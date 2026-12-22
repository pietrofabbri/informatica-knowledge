# Mappa della logica — Area J: Teoria degli insiemi

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** dagli insiemi intuitivi ai grandi cardinali: relazioni, infinito, ordinali, assiomi, indipendenza.

---

## J1 Insiemi intuitivi
- **J1.1** Insieme e appartenenza · [1] · ⟵ — · ≈ inf:A3.1.1
- **J1.2** Sottoinsiemi e insieme vuoto · [1] · ⟵ J1.1 · ≈ inf:A3.1.2
- **J1.3** Unione, intersezione, differenza e i connettivi logici · [1] · ⟵ J1.2, C1.3, C1.4 · ≈ inf:A3.1.3
- **J1.4** Diagrammi di Venn · [1] · ⟵ J1.3 · ≈ inf:A3.1.1
- **J1.5** Insieme delle parti · [1–2] · ⟵ J1.2 · ≈ inf:A3.1.2
- **J1.6** Definire un insieme con una proprietà · [1–2] · ⟵ J1.1 · ≈ inf:A3.1.1
- **J1.7** Antinomia di Russell · [2–3] · ⟵ J1.6, F2.3 · ◇ fil

## J2 Relazioni e funzioni
- **J2.1** Coppie ordinate, prodotto cartesiano, relazioni · [1–2] · ⟵ J1.3 · ≈ inf:A3.2.1
- **J2.2** Relazioni di equivalenza e partizioni · [2] · ⟵ J2.1 · ≈ inf:A3.2.3
- **J2.3** Relazioni d'ordine e buona fondazione · [2–3] · ⟵ J2.1 · ≈ inf:A3.2.4
- **J2.4** Reticoli e algebre di Boole come ordini · [3] · ⟵ J2.3 · ≈ inf:A4.4.5
- **J2.5** Funzioni · [1–2] · ⟵ J2.1 · ≈ inf:A3.3.1
- **J2.6** Funzioni iniettive, suriettive, biiettive · [2] · ⟵ J2.5 · ≈ inf:A3.3.2

## J3 Infinito e cardinalità
- **J3.1** Contare è mettere in corrispondenza · [1] · ⟵ J1.1 · ≈ inf:A3.4.1 · ◇ psi
- **J3.2** L'albergo di Hilbert · [1–2] · ⟵ J3.1
- **J3.3** Infinito potenziale e infinito attuale · [2] · ⟵ J3.2 · ◇ fil, con
- **J3.4** Insiemi numerabili · [2–3] · ⟵ J3.2, J2.6 · ≈ inf:A3.4.2
- **J3.5** I reali non sono numerabili · [3] · ⟵ J3.4, F4.3 · ≈ inf:A3.4.3
- **J3.6** Teorema di Cantor: le parti sono sempre di più · [3] · ⟵ J3.5, J1.5
- **J3.7** Teorema di Cantor-Schröder-Bernstein · [3] · ⟵ J3.4
- **J3.8** Ipotesi del continuo · [3] · ⟵ J3.6
- **J3.9** Aritmetica dei cardinali · [3] · ⟵ J3.7

## J4 Ordinali e cardinali
- **J4.1** Buoni ordini · [3] · ⟵ J2.3
- **J4.2** Ordinali di von Neumann · [3] · ⟵ J4.1, J5.2
- **J4.3** Aritmetica ordinale · [3–4] · ⟵ J4.2
- **J4.4** Ricorsione transfinita · [3–4] · ⟵ J4.2, F3.6
- **J4.5** Cardinali come ordinali iniziali; numeri aleph · [3–4] · ⟵ J4.2, J3.9
- **J4.6** Cofinalità, cardinali regolari e singolari · [4] · ⟵ J4.5
- **J4.7** Funzione del continuo; teoremi di König ed Easton · [4] · ⟵ J4.6

## J5 Assiomi
- **J5.1** Perché servono gli assiomi · [3] · ⟵ J1.7
- **J5.2** Assiomi di Zermelo-Fraenkel · [3] · ⟵ J5.1, D6.1
- **J5.3** Separazione e rimpiazzamento · [3] · ⟵ J5.2
- **J5.4** Costruire i numeri dentro gli insiemi · [3] · ⟵ J5.2
- **J5.5** Assioma di scelta · [3] · ⟵ J5.2 · ◇ fil
- **J5.6** Lemma di Zorn, buon ordinamento e altri equivalenti · [3–4] · ⟵ J5.5, J4.1
- **J5.7** Conseguenze sorprendenti: Banach-Tarski · [3–4] · ⟵ J5.5
- **J5.8** Assioma di fondazione e gerarchia cumulativa · [3–4] · ⟵ J4.4
- **J5.9** Classi e teoria NBG · [4] · ⟵ J5.2
- **J5.10** Insiemi non ben fondati · [4] · ⟵ J5.8, F3.8
- **J5.11** Nuovi fondamenti di Quine (NF) e altre teorie · [4] · ⟵ J5.2
- **J5.12** Mereologia: parti e tutto senza insiemi · [3–4] · ⟵ D6.1 · ◇ fil, lin, con

## J6 Indipendenza
- **J6.1** Che cosa vuol dire indipendente · [3] · ⟵ J5.2, F1.9
- **J6.2** L'universo costruibile L di Gödel · [4] · ⟵ J4.4, J6.1
- **J6.3** Coerenza relativa di scelta e continuo · [4] · ⟵ J6.2, J3.8
- **J6.4** Forcing: aggiungere insiemi generici · [4] · ⟵ J6.1, K1.4
- **J6.5** Indipendenza dell'ipotesi del continuo (Cohen) · [4] · ⟵ J6.4, J6.3
- **J6.6** Modelli a valori booleani · [4] · ⟵ J6.4
- **J6.7** Assioma di Martin e assiomi di forcing · [4] · ⟵ J6.5
- **J6.8** Invarianti cardinali del continuo · [4] · ⟵ J6.5

## J7 Grandi cardinali e determinatezza
- **J7.1** Cardinali inaccessibili · [4] · ⟵ J4.6, I5.9
- **J7.2** Cardinali misurabili, di Woodin, supercompatti · [4] · ⟵ J7.1
- **J7.3** Gerarchia della forza di coerenza · [4] · ⟵ J7.2
- **J7.4** Assioma di determinatezza · [4] · ⟵ J5.5
- **J7.5** Determinatezza proiettiva e grandi cardinali · [4] · ⟵ J7.4, J7.2
- **J7.6** Programma dei modelli interni · [4] · ⟵ J7.2, J6.2
- **J7.7** Universo o multiverso degli insiemi · [4] · ⟵ J6.5 · ◇ fil

## J8 Teoria descrittiva e combinatoria
- **J8.1** Spazi polacchi e insiemi boreliani · [4] · ⟵ J3.5
- **J8.2** Insiemi analitici e proiettivi · [4] · ⟵ J8.1
- **J8.3** Proprietà di regolarità · [4] · ⟵ J8.2
- **J8.4** Relazioni di equivalenza boreliane · [4] · ⟵ J8.1, J2.2
- **J8.5** Combinatoria infinita: teorema di Ramsey · [3–4] · ⟵ J3.4, F4.1
- **J8.6** Alberi: Kőnig, Aronszajn, Suslin · [4] · ⟵ J8.5, J4.6
