# Mappa della logica — Area H: Teoria dei modelli

**Versione:** 1.0 · **Data:** 22/12/2026 · **Autore:** Pietro Fabbri (con Claude)
**Documento madre e convenzioni:** `mappa-logica.md`. **Formato delle righe:** come nella mappa dell'informatica, più `≈` (nodo corrispondente in un'altra mappa) e `◇` (disciplina da collegare).
**Ambito:** il rapporto tra teorie e strutture: compattezza, categoricità, tipi, stabilità, modelli finiti, giochi.

---

## H1 Strutture e mappe
- **H1.1** Sottostrutture, omomorfismi, immersioni · [3] · ⟵ D3.1
- **H1.2** Isomorfismo · [3] · ⟵ H1.1
- **H1.3** Equivalenza elementare · [3] · ⟵ H1.2, D3.3
- **H1.4** Immersioni elementari e criterio di Tarski-Vaught · [3–4] · ⟵ H1.3
- **H1.5** Diagramma di una struttura · [3–4] · ⟵ H1.4
- **H1.6** Insiemi definibili · [3] · ⟵ D3.3
- **H1.7** Automorfismi e indefinibilità · [3–4] · ⟵ H1.6, H1.2
- **H1.8** Giochi di Ehrenfeucht-Fraïssé · [3–4] · ⟵ H1.3
- **H1.9** Isomorfismo parziale e metodo avanti e indietro · [3–4] · ⟵ H1.2

## H2 Usare la compattezza
- **H2.1** Modelli non standard dell'aritmetica · [3–4] · ⟵ D5.4, D6.3
- **H2.2** Assiomatizzabilità di classi di strutture · [3–4] · ⟵ D5.4, D6.2
- **H2.3** Teoremi di preservazione (Łoś-Tarski e altri) · [4] · ⟵ H2.2, H1.5
- **H2.4** Ultrafiltri e ultraprodotti; teorema di Łoś · [4] · ⟵ D5.4, K1.4
- **H2.5** Analisi non standard di Robinson · [4] · ⟵ H2.4
- **H2.6** Strutture pseudofinite · [4] · ⟵ H2.4

## H3 Teorie complete ed eliminazione dei quantificatori
- **H3.1** Categoricità in una cardinalità; test di Vaught · [3–4] · ⟵ D5.6, D6.4
- **H3.2** Ordini densi senza estremi · [3–4] · ⟵ H3.1, H1.9
- **H3.3** Eliminazione dei quantificatori · [4] · ⟵ H3.1
- **H3.4** Campi algebricamente chiusi e principio di Lefschetz · [4] · ⟵ H3.3
- **H3.5** Campi reali chiusi: la decidibilità della geometria (Tarski) · [4] · ⟵ H3.3
- **H3.6** Aritmetica di Presburger · [4] · ⟵ H3.3
- **H3.7** Model-completezza · [4] · ⟵ H3.3, H1.4
- **H3.8** Teorie decidibili e indecidibili a confronto · [4] · ⟵ H3.5, I5.3

## H4 Tipi e modelli speciali
- **H4.1** Tipi e spazi di tipi · [4] · ⟵ D5.4, H1.6
- **H4.2** Omissione di tipi · [4] · ⟵ H4.1
- **H4.3** Modelli atomici, primi, saturi, omogenei · [4] · ⟵ H4.2
- **H4.4** Teorie ω-categoriche (Ryll-Nardzewski) · [4] · ⟵ H4.3, H3.1
- **H4.5** Limiti di Fraïssé · [4] · ⟵ H1.9
- **H4.6** Modelli con indiscernibili · [4] · ⟵ H4.1

## H5 Stabilità e classificazione
- **H5.1** Teorema di Morley · [4] · ⟵ H4.3, H3.1
- **H5.2** Teorie stabili, superstabili, ω-stabili · [4] · ⟵ H5.1
- **H5.3** Rango di Morley e forking · [4] · ⟵ H5.2
- **H5.4** Programma di classificazione di Shelah · [4] · ⟵ H5.3
- **H5.5** Teorie semplici e NIP · [4] · ⟵ H5.3
- **H5.6** Teoria geometrica dei modelli; congettura di Zilber · [4] · ⟵ H5.3
- **H5.7** Classi elementari astratte · [4] · ⟵ H5.4

## H6 Strutture ordinate e applicazioni
- **H6.1** O-minimalità · [4] · ⟵ H3.5
- **H6.2** Applicazioni alla teoria dei numeri (Pila-Wilkie, André-Oort) · [4] · ⟵ H6.1
- **H6.3** Campi valutati, p-adici e principio di Ax-Kochen · [4] · ⟵ H2.4, H3.3
- **H6.4** Logica continua per strutture metriche · [4] · ⟵ H2.4
- **H6.5** Corpi reali chiusi ed eliminazione dei quantificatori · [4] · ⟵ H6.1
- **H6.6** Insiemi definibili e geometria mansueta · [4] · ⟵ H6.1

## H7 Semantica dei giochi
- **H7.1** Verità come strategia vincente (Hintikka) · [3–4] · ⟵ D3.3 · ◇ lin, fil
- **H7.2** Giochi dialogici di Lorenzen · [4] · ⟵ H7.1, N1.2 · ◇ lin
- **H7.3** Giochi infiniti e determinatezza · [4] · ⟵ H7.1, J7.4
- **H7.4** Logica con dipendenze: Hintikka e Väänänen · [4] · ⟵ H7.1
- **H7.5** Semantica dei giochi per i programmi · [4] · ⟵ H7.2

## H8 Modelli finiti e logiche astratte
- **H8.1** Logiche astratte: che cosa conta come logica · [4] · ⟵ D5.4, D7.1
- **H8.2** Teoria dei modelli finiti: perché la compattezza fallisce · [4] · ⟵ H1.8, D5.12
- **H8.3** Teorema di Trakhtenbrot · [4] · ⟵ H8.2, I3.2
- **H8.4** Leggi zero-uno · [4] · ⟵ H8.2
- **H8.5** Complessità descrittiva: NP è la logica esistenziale del secondo ordine (Fagin) · [4] · ⟵ H8.2, D7.1, I6.2 · ⇄ inf:F5.2
- **H8.6** Logiche con punto fisso e tempo polinomiale · [4] · ⟵ H8.5
- **H8.7** Logiche infinitarie · [4] · ⟵ H8.1
- **H8.8** Modelli finiti e teoria delle basi di dati · [4] · ⟵ H8.2 · ⇄ inf:L4.9
