#!/usr/bin/env python3
"""Due aiuti per le fonti. Python 3, solo libreria standard; si lancia da qualsiasi cartella.

  python3 strumenti/fonti_extra.py senza              quante spiegazioni non hanno una fonte, mappa per mappa
  python3 strumenti/fonti_extra.py senza let [A B]    elenco di quelle spiegazioni (codice e inizio del testo)
  python3 strumenti/fonti_extra.py aggiungi < file    aggiunge schede a fonti.json, una per riga:
      chiave|titolo|autore|dove|url|tipo|lingua|controllo
  «controllo» dice che cosa è stato davvero letto e quando. Se manca, la scheda resta DA CONTROLLARE
  e `progetto.py pubblica` si ferma finché qualcuno non ha aperto la pagina.
"""
import glob, json, os, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

def mappe():
    for p in sorted(glob.glob('**/spiegazioni-*.json', recursive=True)):
        yield json.load(open(p, encoding='utf-8'))

def senza(codice=None, aree=()):
    totale = 0
    for d in mappe():
        if codice and d['codice'] != codice: continue
        voci = [(k, v) for k, v in d['spiegazioni'].items() if not v.get('fonti') and (not aree or k[0] in aree)]
        totale += len(voci)
        if codice:
            for k, v in voci: print(k, v['testo'][:90])
        else: print(f"{d['mappa']:16}{d['codice']:5}{len(voci):5} su {len(d['spiegazioni'])}")
    print('Totale senza fonte:', totale)

def aggiungi():
    schede = json.load(open('fonti.json', encoding='utf-8')); nota = schede.pop('_nota', None)
    for n, riga in enumerate(sys.stdin, 1):
        if not riga.strip(): continue
        p = [x.strip() for x in riga.split('|')]
        if len(p) not in (7, 8): sys.exit(f'riga {n}: servono 7 o 8 campi, ce ne sono {len(p)}. Non ho scritto niente.')
        if p[0] in schede: sys.exit(f'riga {n}: la chiave {p[0]} esiste già. Non ho scritto niente.')
        schede[p[0]] = dict(titolo=p[1], autore=p[2], dove=p[3], url=p[4], tipo=p[5], lingua=p[6],
                            controllo=p[7] if len(p) == 8 and p[7] else 'DA CONTROLLARE')
    with open('fonti.json', 'w', encoding='utf-8') as f:
        json.dump({**({'_nota': nota} if nota else {}), **dict(sorted(schede.items()))}, f, ensure_ascii=False, indent=1); f.write('\n')

if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['senza']: senza(a[1] if len(a) > 1 else None, a[2:])
    elif a == ['aggiungi']: aggiungi()
    else: print(__doc__)
