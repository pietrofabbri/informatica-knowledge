# Mappa della logica — Area G: Teoria della dimostrazione

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** le prove come oggetti di studio: eliminazione del taglio, ordinali, contenuto computazionale, complessità, matematica inversa.

---

## G1 Le prove come oggetti
- **G1.1** Le derivazioni come oggetti matematici · [3] · ⟵ C5.9
- **G1.2** Il programma di Hilbert · [3] · ⟵ F1.8, G1.1 · ⟶ fil:O2.4
- **G1.3** Prove di coerenza relativa · [4] · ⟵ G1.1, D6.6
- **G1.4** Regole ammissibili e regole derivabili · [3–4] · ⟵ G1.1
- **G1.5** Calcoli dei sequenti classico (LK) e intuizionista (LJ) · [3–4] · ⟵ C6.4, N1.4
- **G1.6** Regole strutturali: indebolimento, contrazione, scambio · [3–4] · ⟵ G1.5
- **G1.7** Regole invertibili e ricerca di prove · [4] · ⟵ G1.5

## G2 Eliminazione del taglio e normalizzazione
- **G2.1** La regola del taglio: usare un lemma · [3–4] · ⟵ G1.5
- **G2.2** Teorema di eliminazione del taglio (Hauptsatz) · [4] · ⟵ G2.1
- **G2.3** Proprietà della sottoformula · [4] · ⟵ G2.2
- **G2.4** Coerenza come conseguenza dell'eliminazione del taglio · [4] · ⟵ G2.3
- **G2.5** Normalizzazione in deduzione naturale (Prawitz) · [4] · ⟵ G1.1
- **G2.6** Teorema dell'intervallo (midsequent) e legame con Herbrand · [4] · ⟵ G2.2, D4.11
- **G2.7** Interpolazione dimostrata con il taglio · [4] · ⟵ G2.2, C7.7
- **G2.8** Quanto si allungano le prove senza taglio · [4] · ⟵ G2.2
- **G2.9** Armonia tra introduzione ed eliminazione (Dummett, tonk) · [4] · ⟵ G2.5

## G3 Analisi ordinale
- **G3.1** Coerenza dell'aritmetica secondo Gentzen · [4] · ⟵ G2.4, D6.3, F3.7
- **G3.2** L'ordinale ε₀ · [4] · ⟵ J4.3
- **G3.3** Ordinale di una teoria · [4] · ⟵ G3.1, G3.2
- **G3.4** Teorema di Goodstein e idra: verità non dimostrabili in PA · [4] · ⟵ G3.2, I5.4
- **G3.5** Predicatività e limite di Feferman-Schütte · [4] · ⟵ G3.3
- **G3.6** Teorie impredicative e notazioni ordinali · [4] · ⟵ G3.5

## G4 Interpretazioni e contenuto computazionale
- **G4.1** Traduzioni negative di Gödel e Gentzen · [4] · ⟵ N1.5
- **G4.2** Realizzabilità di Kleene · [4] · ⟵ N1.3, I2.1
- **G4.3** Interpretazione Dialectica · [4] · ⟵ G4.1, R2.3
- **G4.4** Estrarre programmi e limiti dalle prove (proof mining) · [4] · ⟵ G4.2, G4.3
- **G4.5** Metodo epsilon di Hilbert · [4] · ⟵ G1.2

## G5 Complessità delle prove
- **G5.1** Lunghezza delle prove proposizionali · [4] · ⟵ C7.8, C6.6
- **G5.2** Sistemi di prova: risoluzione, Frege, Frege esteso · [4] · ⟵ G5.1
- **G5.3** Limiti inferiori per il principio dei cassetti · [4] · ⟵ G5.2, F4.1
- **G5.4** Teoremi di accelerazione · [4] · ⟵ G5.1, I5.4
- **G5.5** Aritmetica limitata · [4] · ⟵ G5.2, D6.3

## G6 Matematica inversa e predicatività
- **G6.1** Aritmetica del secondo ordine · [4] · ⟵ D7.1, D6.3
- **G6.2** Quali assiomi servono per un teorema: matematica inversa · [4] · ⟵ G6.1
- **G6.3** I cinque sistemi principali: RCA₀, WKL₀, ACA₀, ATR₀, Π¹₁-CA₀ · [4] · ⟵ G6.2, I2.2
- **G6.4** Fenomeni fuori dalla classificazione: Ramsey per le coppie · [4] · ⟵ G6.3
- **G6.5** Lemma di König debole e compattezza · [4] · ⟵ G6.2
- **G6.6** Predicativismo da Weyl a Feferman · [4] · ⟵ G6.1

## G7 Semantica basata sulle prove
- **G7.1** Il significato dei connettivi dato dalle regole · [3–4] · ⟵ C5.4, A4.4
- **G7.2** Validità basata sulle prove (Dummett, Prawitz) · [4] · ⟵ G7.1, G2.9
- **G7.3** Identità tra prove: quando due prove sono la stessa · [4] · ⟵ G2.5
- **G7.4** Reti di prova · [4] · ⟵ G7.3, N4.3
- **G7.5** Inferenza profonda e calcoli ciclici · [4] · ⟵ G1.7
- **G7.6** Sequenti etichettati, ipersequenti e altri formalismi · [4] · ⟵ G1.7, L2.1
