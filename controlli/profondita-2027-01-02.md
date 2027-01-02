# Profondità delle aree M, T e V (2 gennaio 2027)

Lavoro 2 di `LAVORI.md`. **Come si è fatto:** titolo per titolo si è confrontata la mappa con il capitolo «Parallel and Distributed Computing» del programma internazionale CS2023 (letto) e, dove non c'è un programma letto, con un elenco di argomenti standard compilato da Claude a memoria: per T e V il confronto è quindi più debole e va riguardato da chi insegna la materia. Prima di aggiungere si è cercato ogni argomento in tutta la mappa dell'informatica. Gli argomenti nuovi stanno in fondo ai rami; nessun codice è cambiato.

## Aggiunti

### M · Calcolo parallelo, distribuito, cloud (17)

- **M2.10** Località e falsa condivisione della cache
- **M2.11** Strutture dati senza blocchi (lock-free)
- **M3.13** Quorum: quanti devono rispondere
- **M3.14** Trovare i servizi: registri e nomi
- **M3.15** Riprovare senza fare danni: idempotenza e attese crescenti
- **M3.16** Accorgersi che un nodo è caduto
- **M3.17** Blocchi con scadenza (lease)
- **M3.18** Protocolli a pettegolezzo (gossip)
- **M4.13** Sicurezza nel cloud: chi risponde di che cosa
- **M4.14** Molti clienti sulla stessa macchina (multi-tenancy)
- **M5.7** File system paralleli
- **M5.8** Salvare lo stato e ripartire nei calcoli lunghi
- **M7.8** Alberi di Merkle
- **M7.9** Oracoli: portare nella catena dati dal mondo
- **M7.10** Secondo livello: raccogliere molte operazioni in una (rollup)
- **M7.11** Errori nei contratti intelligenti
- **M7.12** Gettoni unici (NFT)

### T · Calcolo quantistico (12)

- **T2.8** Stati misti e operatore densità
- **T2.9** Misurare in basi diverse
- **T2.10** Disuguaglianze di Bell
- **T3.7** Circuiti di Clifford: quando basta un computer normale
- **T4.10** Ritorno di fase (phase kickback)
- **T4.11** Passeggiate quantistiche
- **T4.12** Ricottura quantistica e calcolo adiabatico
- **T4.13** Calcolare soltanto misurando
- **T5.8** Stimare le risorse di un algoritmo quantistico
- **T7.6** Stati magici e fabbriche di porte T
- **T8.7** Misurare quanto vale un computer quantistico
- **T8.8** Simulare circuiti con reti tensoriali

### V · Sistemi informativi e organizzazioni (12)

- **V1.6** Conservare documenti e conoscenze di chi lavora
- **V2.7** Regole di decisione scritte in tabella (DMN)
- **V3.7** Acquisti: richiesta, offerte, ordine
- **V3.8** Produzione: distinta base e ordini di lavoro
- **V3.9** Personale: presenze, ferie, stipendi
- **V3.10** Scambio di documenti tra aziende (EDI)
- **V3.11** Anagrafiche uniche di clienti e prodotti (master data)
- **V5.7** Cassa, magazzino e negozio online collegati
- **V7.7** Costo totale di possesso
- **V7.8** Inventario di macchine, programmi e licenze
- **V7.9** Strumenti usati senza permesso (shadow IT)
- **V7.10** Controlli e revisione dei sistemi (audit)

## Già presenti altrove, non ripetuti

Lavoro e profondità di un calcolo (E11.1), modelli di memoria (D11.6, F13.6), NUMA (D11.5), chiamate a procedura remota (J10.5), partizionamento dei dati (L14.2), commit a due fasi e saga (L14.3), dati replicati senza conflitti (Q13.4), consistenza finale (L7.7), MapReduce (E11.5, L8.6), osservabilità (H14.2), stallo (I3.6), librerie di algebra lineare (S12.4), ridondanza e punti di ripristino in generale (I12.6), protocollo informatico (L13.6), contratti intelligenti e diritto (S16.5), crittografia post-quantistica (N10.2), rifiuti elettronici (C17.7, U6.4).

## Lasciati fuori, e perché

- **M:** istantanee distribuite di Chandy e Lamport, memoria condivisa partizionata (PGAS), accesso diretto alla memoria remota (RDMA): da specialisti, e senza una fonte aperta letta. Organizzazioni autonome (DAO) e finanza decentrata: usi, più che conoscenze di informatica; il nucleo è già nei contratti intelligenti.
- **T:** algoritmo per i sistemi lineari (HHL), amplificazione di ampiezza, campionamento di bosoni, sensori quantistici, criogenia: non si sono trovate fonti tra quelle già scaricate. Sono i primi candidati per un secondo giro.
- **V:** valore della catena di Porter, fedeltà e abbandono dei clienti: economia aziendale, non informatica. Mercati elettronici pubblici: accennati negli acquisti, le regole cambiano spesso.

## Fonti

Dei 41 argomenti nuovi, 37 hanno una fonte aperta e letta nel passo che riguarda l'argomento. Ne sono senza: anagrafiche uniche, costo totale di possesso, strumenti usati senza permesso, controlli e revisione dei sistemi.
