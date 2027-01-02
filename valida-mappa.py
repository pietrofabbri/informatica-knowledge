#!/usr/bin/env python3
"""Validatore ed esportatore delle mappe del progetto (informatica, logica, ...).
Uso:  python3 valida-mappa.py mappa-informatica-?.md [--esporta]
      python3 valida-mappa.py logica/mappa-logica-?.md [--esporta]
      python3 valida-mappa.py --ponti      (scrive ponti.json: collegamenti tra tutte le mappe attive)
      python3 valida-mappa.py --insieme    (scrive grafo-insieme.json: tutte le mappe attive in un solo grafo, ID con il codice; e cerca/, l'indice delle spiegazioni)
      python3 valida-mappa.py --elenco     (nome e cartella delle mappe attive)
      python3 valida-mappa.py --itinerario file.json ...  (controlla itinerari esportati dalla pagina: codici, ordine, prerequisiti mancanti)
Versione, gruppi e nomi brevi delle aree di ogni mappa stanno in mappe.json, accanto a questo script.
Controlli: ID duplicati, prerequisiti inesistenti, riferimenti "sblocca" inesistenti,
cicli, radici, archi verso aree non dettagliate, inversioni di livello
(nodo con livello minimo inferiore al livello minimo di un suo prerequisito).
Con --dettagli elenca le inversioni di livello.
Codice di uscita: 0 se non ci sono problemi, 1 se ci sono duplicati, riferimenti rotti, cicli o inversioni.
Con --esporta scrive (nella cartella corrente) grafo-<mappa>.json e grafo-<mappa>-archi.csv / -nodi.csv.
Formato riga: - **ID** Titolo · [livello] · ⟵ prerequisiti · ⟶ sblocca · ≈ nodi corrispondenti in altre mappe · ⇄ temi vicini in altre mappe · ◇ discipline da collegare · ▸ tipo di contenuto · ⚖ stato delle prove
Prerequisiti in altre mappe si scrivono con il codice: ⟵ A1.2, inf:F4.2
Nelle mappe dei saperi di supporto (in mappe.json hanno "supporto": true) ⟶ psi:D1.3 vuol dire "aiuta a capire quel nodo". Lì ogni nodo deve
avere un prerequisito o un nodo che ne dipenda, anche in un'altra mappa. Quanti sostengono una mappa principale è un'informazione, non un vincolo.
--ponti controlla il grafo intero: nessun ciclo tra mappe; nessun sapere di supporto isolato, più difficile di ciò che sostiene o più facile
di un suo prerequisito in un'altra mappa; codici ritirati (id-ritirati.json) non riusati e con una destinazione esistente (null = tolto senza erede).
Un riferimento a un nodo intermedio (es. A5.3) vale come "tutti i suoi figli"."""
import re, sys, json, csv, os, glob
QUI = os.path.dirname(os.path.abspath(__file__))
MAPPE = {k: v for k, v in json.load(open(os.path.join(QUI, 'mappe.json'), encoding='utf-8')).items() if not k.startswith('_')}
TIPI = ('metodo', 'storia', 'dottrina', 'pratica', 'tradizione', 'ricerca', 'teoria', 'clinica', 'descrizione')   # che genere di contenuto è un nodo (mappe che ne hanno bisogno)
PROVE = ('replicata', 'discussa', 'ridimensionata', 'smentita in parte', 'non confermata', 'smentita', 'sondaggio')   # stato delle prove; 'sondaggio' = opinioni dei filosofi, non prove
CODICI = {v['codice']: k for k, v in MAPPE.items()}
RITIRATI = os.path.join(QUI, 'id-ritirati.json')
EST = r'\b([a-z]{3}):([A-W]\d+(?:\.\d+)*)'
def leggi_ponti(nome):
    """id -> (titolo, [corrispondenze 'inf:A2.1'], [prerequisiti esterni], [agganci], [temi vicini], tipo, prove, [nodi di altre mappe che aiuta a capire]) per una mappa attiva"""
    out = {}
    for f in sorted(glob.glob(os.path.join(QUI, MAPPE[nome]['cartella'], f'mappa-{nome}-?.md'))):
        for line in open(f, encoding='utf-8'):
            m = re.match(r'- \*\*([A-W][\d.]+)\*\* (.*)', line)
            if not m: continue
            r = m.group(2); campo = lambda c: (re.search(c + ' ([^·]*)', r) or [None, ''])[1]
            out[m.group(1)] = (r.split(' · ')[0].strip(), [f'{a}:{b}' for a, b in re.findall(EST, campo('≈'))],
                               [f'{a}:{b}' for a, b in re.findall(EST, campo('⟵'))], [x.strip() for x in campo('◇').split(',') if x.strip()],
                               [f'{a}:{b}' for a, b in re.findall(EST, campo('⇄'))], campo('▸').strip(), campo('⚖').strip(),
                               [f'{a}:{b}' for a, b in re.findall(EST, campo('⟶'))])
    return out
def prerequisiti(tutte):
    """Prerequisiti dentro ogni mappa, con il codice davanti ('inf:A2.1'), e livelli (minimo, massimo). Quelli verso altre mappe sono in leggi_ponti."""
    pre, liv = {}, {}
    for k, nodi in tutte.items():
        c = MAPPE[k]['codice']
        for f in sorted(glob.glob(os.path.join(QUI, MAPPE[k]['cartella'], f'mappa-{k}-?.md'))):
            for line in open(f, encoding='utf-8'):
                m = re.match(r'- \*\*([A-W][\d.]+)\*\* (.*)', line)
                if not m: continue
                x, r = f'{c}:{m.group(1)}', m.group(2); l = re.search(r'\[(\d)(?:–(\d))?\]', r); liv[x] = (int(l.group(1)), int(l.group(2) or l.group(1)))
                q = re.search(r'⟵ ([^·]*)', r); pre[x] = [f'{c}:{p}' for p in re.findall(r'(?<![a-z]:)\b([A-W]\d+(?:\.\d+)*)', q.group(1))] if q else []
    figli = {}                                       # un riferimento a un nodo intermedio vale come tutti i suoi figli
    for x in pre:
        p = x
        while '.' in p: p = p.rsplit('.', 1)[0]; figli.setdefault(p, []).append(x)
    return {x: [n for p in l for n in ([p] if p in pre else figli.get(p, []))] for x, l in pre.items()}, liv
def controlla_insieme(tutte):
    """Grafo di tutte le mappe: prerequisiti interni ed esterni più i legami 'sostiene'. Restituisce i problemi trovati."""
    pre, liv = prerequisiti(tutte); guai = []
    for k, nodi in tutte.items():
        c = MAPPE[k]['codice']
        for i, v in nodi.items():
            pre[f'{c}:{i}'] += v[2]
            for x in v[7]:
                pre[x].append(f'{c}:{i}')
                if liv[f'{c}:{i}'][0] > liv[x][1]: guai.append(f'livello: {c}:{i} {liv[c + ":" + i]} sostiene {x} {liv[x]}')
    grado = {x: 0 for x in pre}; dopo = {}
    for x, l in pre.items():
        for p in set(l): grado[x] += 1; dopo.setdefault(p, []).append(x)
    coda = [x for x, g in grado.items() if not g]
    for x in coda:
        for y in dopo.get(x, []):
            grado[y] -= 1
            if not grado[y]: coda.append(y)
    sup = {v['codice'] for v in MAPPE.values() if v.get('supporto')}
    for k, nodi in tutte.items():
        c = MAPPE[k]['codice']
        for i, v in nodi.items():
            if c in sup: guai += [f'livello: {c}:{i} {liv[c + ":" + i]} richiede {x} {liv[x]}' for x in v[2] if liv[c + ':' + i][0] < liv[x][0]]
    utili = [x for x in pre if x[:3] not in sup]; visti = set(utili)   # si risale dalle mappe principali: ciò che non si raggiunge non serve a nessuno
    for x in utili:
        for p in pre[x]:
            if p not in visti: visti.add(p); utili.append(p)
    capo = {p for l in pre.values() for p in l}; guai += [f'sapere di supporto isolato (nessun prerequisito, nessun nodo che ne dipenda): {x}' for x in pre if x[:3] in sup and not pre[x] and x not in capo]
    print(f'saperi di supporto: {sum(x[:3] in sup for x in pre)} nodi, di cui {sum(x[:3] in sup for x in visti)} sostengono una mappa principale, da soli o tramite altri')
    if os.path.exists(RITIRATI):
        rit = {a: b for a, b in json.load(open(RITIRATI, encoding='utf-8')).items() if a[0] != '_'}
        guai += [f'codice ritirato riusato: {a}' for a in rit if a in pre] + [f'codice ritirato {a}: la destinazione {b} non esiste' for a, b in rit.items() if b and b not in pre]
    if len(coda) < len(pre): guai.append('ciclo tra mappe che coinvolge: ' + ', '.join(sorted(set(pre) - set(coda))[:12]))
    return guai
if '--elenco' in sys.argv:
    [print(k, v['cartella']) for k, v in MAPPE.items() if v['stato'] == 'attiva']; sys.exit(0)
if '--ponti' in sys.argv:
    tutte = {k: leggi_ponti(k) for k, v in MAPPE.items() if v['stato'] == 'attiva'}; ponti = []
    for k, nodi in tutte.items():
        for i, (t, pari, pre, _, vicini, _, _, serve) in nodi.items():
            for tipo, l in (('corrisponde', pari), ('richiede', pre), ('vicino', vicini), ('sostiene', serve)):
                for x in l:
                    c, j = x.split(':'); ponti.append({'da': f"{MAPPE[k]['codice']}:{i}", 'titolo_da': t, 'a': x, 'titolo_a': tutte[CODICI[c]][j][0], 'tipo': tipo})
    rit = {a: b for a, b in json.load(open(RITIRATI, encoding='utf-8')).items() if a[0] != '_'} if os.path.exists(RITIRATI) else {}
    con_sp = {k for k, v in MAPPE.items() if glob.glob(os.path.join(QUI, v['cartella'], f'spiegazioni-{k}-?.md'))}
    json.dump({'mappe': {k: {**v, **({'spiegazioni': True} if k in con_sp else {})} for k, v in MAPPE.items()}, 'ponti': ponti, 'ritirati': rit}, open('ponti.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    guai = controlla_insieme(tutte); [print('PROBLEMA', g) for g in guai]
    print(f'ponti.json: {len(ponti)} collegamenti tra mappe; cicli e livelli tra mappe: ' + ('da correggere' if guai else 'nessun problema')); sys.exit(1 if guai else 0)
if '--itinerario' in sys.argv:
    # Controlla itinerari esportati dalla pagina (formato in sito/itinerari/README.md): codici, ordine, prerequisiti mancanti.
    tutte = {k: leggi_ponti(k) for k, v in MAPPE.items() if v['stato'] == 'attiva'}; pre, _ = prerequisiti(tutte); male = 0
    for k, nodi in tutte.items():
        for i, v in nodi.items(): pre[f"{MAPPE[k]['codice']}:{i}"] += v[2]
    rit = {a: b for a, b in json.load(open(RITIRATI, encoding='utf-8')).items() if a[0] != '_'} if os.path.exists(RITIRATI) else {}
    for f in sys.argv[sys.argv.index('--itinerario') + 1:]:
        j = json.load(open(f, encoding='utf-8')); err, note = [], []
        if isinstance(j, dict) and '$schema' in j and 'passi' not in j: print(f'{f}: è uno schema, non un itinerario; saltato'); continue
        P = [p if isinstance(p, dict) else {'id': p} for p in (j['passi'] if isinstance(j, dict) else j)]
        ids = [p['id'] for p in P]; vivi = [x for x in ids if x in pre]
        err += [f'{x}: codice ritirato, ora è {rit[x]}' if rit.get(x) else f'{x}: non esiste nella mappa' for x in ids if x not in pre] + [f'{x}: ripetuto' for x in sorted({x for x in ids if ids.count(x) > 1})]
        noti, coda = set(), [c['id'] if isinstance(c, dict) else c for c in (j.get('conosciuti', []) if isinstance(j, dict) else [])] + [a for p in P if p.get('ruolo') == 'partenza' for a in pre.get(p['id'], [])]
        for x in coda:                               # chi parte da un punto ha già ciò che viene prima
            if x not in noti: noti.add(x); coda += pre.get(x, [])
        for n, x in enumerate(vivi):
            for a in dict.fromkeys(pre[x]):
                if a in vivi[n + 1:]: err.append(f'ordine: {a} serve a {x} ma viene dopo')
                elif a not in vivi and a not in noti: note.append(f'manca {a}, che serve a {x}')
        print(f"{f}: {len(ids)} passi, {'da correggere' if err else 'in ordine'}{f', {len(note)} prerequisiti mancanti' if note else ''}"); [print('  PROBLEMA', e) for e in err]; [print('  nota:', e) for e in note]; male += bool(err)
    sys.exit(1 if male else 0)
def indice_testi(nodi):
    """Per cercare dentro le spiegazioni senza scaricarle tutte. Scrive cerca/<due lettere>.json (parola -> posizioni in grafo-insieme.json)
    e cerca/testi/<codice>-<area>.json (i testi di un'area). La pagina prende solo i pezzi che servono alla parola cercata."""
    import unicodedata
    testi = {f"{d['codice']}:{i}": v['testo'] for f in sorted(glob.glob('spiegazioni-*.json')) for d in [json.load(open(f, encoding='utf-8'))] for i, v in d['spiegazioni'].items()}
    os.makedirs('cerca/testi', exist_ok=True); pezzi, aree = {}, {}
    for n, x in enumerate(v['id'] for v in nodi):
        if x not in testi: continue
        aree.setdefault(x[:3] + '-' + x[4], {})[x] = testi[x]
        piatto = ''.join(c for c in unicodedata.normalize('NFD', testi[x]) if not unicodedata.category(c).startswith('M')).lower()
        for w in {w for w in re.findall(r'[^\W_]+', piatto) if len(w) > 2}:
            pezzi.setdefault(w[:2] if re.fullmatch('[a-z0-9]{2}', w[:2]) else '_', {}).setdefault(w, []).append(n)
    scrivi = lambda f, d: json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    for k, d in pezzi.items(): scrivi(f'cerca/{k}.json', d)
    for k, d in aree.items(): scrivi(f'cerca/testi/{k}.json', d)
    print(f'cerca/: {len(testi)} spiegazioni, {sum(map(len, pezzi.values()))} parole in {len(pezzi)} pezzi')
if '--insieme' in sys.argv:
    # Unisce i grafi già esportati nella cartella corrente. Gruppi = discipline; ogni ID prende davanti il codice della mappa (inf:A2.1.4).
    nodi, rami, gruppi = [], {}, []
    for k, v in MAPPE.items():
        if v['stato'] != 'attiva': continue
        d = json.load(open(f'grafo-{k}.json', encoding='utf-8')); c = d['codice'] + ':'
        gruppi.append({'nome': v['nome'], 'codice': v['codice'], 'mappa': k, **({'spiegazioni': len(json.load(open(f'spiegazioni-{k}.json', encoding='utf-8'))['spiegazioni'])} if os.path.exists(f'spiegazioni-{k}.json') else {}), **({'supporto': True, 'famiglia': v['famiglia']} if v.get('supporto') else {}), 'aree': {c + a: t for g in v['gruppi'] for a, t in g['aree'].items()},
                       'gruppi': [{'nome': g['nome'], 'aree': [c + a for a in g['aree']]} for g in v['gruppi']]})
        rami.update({c + r: t for r, t in d['rami'].items()})
        for n in d['nodi']:
            est = lambda l: [x if re.match(EST, x) else c + x for x in l]
            nodi.append({**{q: n[q] for q in ('titolo', 'liv_min', 'liv_max', 'profondita', 'agganci', 'tipo', 'prove', 'fonti', 'giudizio') if q in n}, 'id': c + n['id'], 'area': c + n['area'], 'prereq': est(n['prereq']), 'prereq_espansi': est(n['prereq_espansi'])})
    json.dump({'mappa': 'insieme', 'nome': 'Tutte le discipline', 'codice': '', 'versione': ' + '.join(f"{v['nome'].lower()} {v['versione']}" for v in MAPPE.values() if v['stato'] == 'attiva'),
               'gruppi': gruppi, 'rami': rami, 'nodi': nodi}, open('grafo-insieme.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'grafo-insieme.json: {len(nodi)} nodi, {len(gruppi)} discipline'); indice_testi(nodi); sys.exit(0)
files = [f for f in sys.argv[1:] if not f.startswith('--')]
export = '--esporta' in sys.argv
MAPPA = re.match(r'mappa-(\w+)-', os.path.basename(files[0])).group(1); CFG = MAPPE[MAPPA]
ID = r'(?<![a-z]:)\b([A-W]\d+(?:\.\d+)*)'
nodes, dup, rami = {}, [], {}
for f in files:
    for line in open(f, encoding='utf-8'):
        h = re.match(r'#{2,3} ([A-W]\d+(?:\.\d+)*) (.+)', line)
        if h: rami[h.group(1)] = re.sub(r'\s*\*\(.*?\)\*|\s*· \[\d(?:–\d)?\]', '', h.group(2)).strip()   # via note e livello: resta solo il nome
        m = re.match(r'- \*\*([A-W][\d.]+)\*\* (.*)', line)
        if not m: continue
        nid, rest = m.group(1), m.group(2)
        if nid in nodes: dup.append(nid)
        parts = [p.strip() for p in rest.split(' · ')]
        title = parts[0]
        lev = re.search(r'\[(\d)(?:–(\d))?\]', rest)
        lmin, lmax = (int(lev.group(1)), int(lev.group(2) or lev.group(1))) if lev else (None, None)
        pre = re.search(r'⟵ ([^·]*)', rest); out = re.search(r'⟶ ([^·]*)', rest)
        nodes[nid] = dict(id=nid, area=nid[0], titolo=title, liv_min=lmin, liv_max=lmax,
                          prereq=re.findall(ID, pre.group(1)) if pre else [],
                          sblocca=re.findall(ID, out.group(1)) if out else [], file=f)
areas = {n[0] for n in nodes}
def expand(p): return [p] if p in nodes else [k for k in nodes if k.startswith(p + '.')]
estern = leggi_ponti(MAPPA); cache = {}; ponti_rotti = []; tipi_errati = []
FONTI = os.path.join(QUI, MAPPE[MAPPA]['cartella'], 'fonti-prove.json')   # facoltativo: se c'è, ogni nodo con ⚖ deve avere almeno una fonte con DOI, e viceversa
fonti = json.load(open(FONTI, encoding='utf-8')) if os.path.exists(FONTI) else None
if fonti is not None:
    con_prove = {n for n, x in estern.items() if x[6]}
    tipi_errati += [(n, 'stato delle prove senza fonte, o fonte senza stato') for n in sorted(con_prove ^ set(fonti))]
    tipi_errati += [(n, 'fonte incompleta') for n, v in fonti.items() if not v['fonti'] or not all(x.get('doi', '').startswith('10.') and x.get('esito') and x.get('lettura') in ('intero', 'riassunto', 'estratto', 'scheda', 'dati') for x in v['fonti'])]
for n, (_, pari, pre, ganci, vicini, tipo, prove, serve) in estern.items():
    if tipo and tipo not in TIPI: tipi_errati.append((n, tipo))
    if prove and prove not in PROVE: tipi_errati.append((n, prove))
    for x in pari + pre + vicini + serve:
        c, j = x.split(':'); nome = CODICI.get(c)
        if not nome or MAPPE[nome]['stato'] != 'attiva' or j not in cache.setdefault(nome, leggi_ponti(nome)): ponti_rotti.append((n, x))
    ponti_rotti += [(n, g) for g in ganci if g not in CODICI]
# Spiegazioni (facoltative): spiegazioni-<mappa>-<area>.md, righe "- **ID** *Titolo* — testo · 📖 chiavi di fonti.json". Codice e titolo devono essere quelli della mappa.
spiega, sp_errate = {}, []
BIBLIO = {k: v for k, v in json.load(open(os.path.join(QUI, 'fonti.json'), encoding='utf-8')).items() if k[0] != '_'} if os.path.exists(os.path.join(QUI, 'fonti.json')) else {}
for f in sorted(glob.glob(os.path.join(QUI, CFG['cartella'], f'spiegazioni-{MAPPA}-?.md'))):
    for line in open(f, encoding='utf-8'):
        if not line.startswith('- **'): continue
        m = re.match(r'- \*\*([A-W][\d.]+)\*\* \*(.+?)\* — (.+?)(?: · 📖 (.+))?$', line.rstrip())
        if not m: sp_errate.append(('riga non leggibile', line[:40])); continue
        i, t, testo, fo = m.groups(); fo = [x.strip() for x in fo.split(',')] if fo else []
        if i not in nodes: sp_errate.append((i, 'argomento inesistente')); continue
        if t != nodes[i]['titolo']: sp_errate.append((i, 'titolo diverso dalla mappa'))
        if i in spiega: sp_errate.append((i, 'spiegato due volte'))
        sp_errate += [(i, f'fonte {x} non in fonti.json') for x in fo if x not in BIBLIO]
        spiega[i] = {'testo': re.sub(r'\\([_*])', r'\1', testo), 'fonti': fo}  # nei .md _ e * sono protetti da \
missing = [(n, p) for n, d in nodes.items() for p in d['prereq'] if p[0] in areas and not expand(p)]
bad_out = [(n, p) for n, d in nodes.items() for p in d['sblocca'] if p[0] in areas and not expand(p)]
external = sorted({(n, p) for n, d in nodes.items() for p in d['prereq'] if p[0] not in areas})
g = {n: sorted({q for p in d['prereq'] if p[0] in areas for q in expand(p)}) for n, d in nodes.items()}
sys.setrecursionlimit(100000); state, cycles, depth = {}, [], {}
def dfs(u, path):
    state[u] = 1; best = 0
    for v in g[u]:
        if state.get(v) == 1: cycles.append(path + [u, v]); continue
        if not state.get(v): dfs(v, path + [u])
        best = max(best, depth.get(v, 0) + 1)
    depth[u] = best; state[u] = 2
for n in g:
    if not state.get(n): dfs(n, [])
inv = [(n, q) for n in g for q in g[n] if nodes[n]['liv_min'] and nodes[q]['liv_min'] and nodes[n]['liv_min'] < nodes[q]['liv_min']]
print(f"File: {len(files)}  Nodi: {len(nodes)}  Archi di prerequisito (espansi): {sum(len(v) for v in g.values())}")
senza_titolo = sorted({re.match(r'[A-W]\d+', n).group() for n in nodes} - set(rami))
print(f"Rami: {len(rami)}  Rami senza titolo: {senza_titolo or 'nessuno'}")
print(f"Duplicati: {dup or 'nessuno'}")
print(f"Prerequisiti inesistenti: {missing or 'nessuno'}")
print(f"Riferimenti 'sblocca' inesistenti: {bad_out or 'nessuno'}")
print(f"Ponti verso altre mappe: {sum(len(e[1]) + len(e[2]) + len(e[4]) + len(e[7]) for e in estern.values())}  rotti: {ponti_rotti or 'nessuno'}")
print(f"Tipi di contenuto o stati delle prove non previsti: {tipi_errati or 'nessuno'}")
print(f"Spiegazioni: {len(spiega)} su {len(nodes)}, con una fonte {sum(1 for v in spiega.values() if v['fonti'])}; errori: {sp_errate or 'nessuno'}")
print(f"Cicli: {cycles or 'nessuno'}")
print(f"Radici ({sum(1 for d in nodes.values() if not d['prereq'])}):", [n for n, d in nodes.items() if not d['prereq']])
print(f"Archi verso aree non dettagliate ({len(external)}):", external)
print(f"Catena di prerequisiti più lunga: {max(depth.values())} passi")
print(f"Inversioni di livello (nodo più 'basso' di un suo prerequisito): {len(inv)}")
for a in sorted(areas):
    k = [n for n in nodes if n[0] == a]
    print(f"  Area {a}: {len(k)} nodi")
if export:
    for n in nodes: nodes[n]['prereq_espansi'] = g[n]; nodes[n]['profondita'] = depth[n]; nodes[n]['corrisponde'], nodes[n]['richiede'], nodes[n]['agganci'], nodes[n]['vicini'], nodes[n]['tipo'], nodes[n]['prove'], nodes[n]['sostiene'] = estern[n][1:]
    for n, v in (fonti or {}).items(): nodes[n]['fonti'], nodes[n]['giudizio'] = v['fonti'], v['giudizio']
    json.dump({'mappa': MAPPA, 'nome': CFG['nome'], 'codice': CFG['codice'], 'versione': CFG['versione'], 'formato': 'nodi con prerequisiti diretti ed espansi; gerarchia gruppi > aree > rami > nodi',
               'gruppi': CFG['gruppi'], 'rami': rami, 'nodi': list(nodes.values())}, open(f'grafo-{MAPPA}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if spiega: json.dump({'mappa': MAPPA, 'codice': CFG['codice'], 'spiegazioni': spiega, 'fonti': {k: BIBLIO[k] for k in sorted({x for v in spiega.values() for x in v['fonti']}) if k in BIBLIO}}, open(f'spiegazioni-{MAPPA}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    with open(f'grafo-{MAPPA}-nodi.csv', 'w', newline='', encoding='utf-8') as fh:
        w = csv.writer(fh); w.writerow(['id', 'area', 'titolo', 'liv_min', 'liv_max', 'profondita', 'prerequisiti_diretti'])
        for d in nodes.values(): w.writerow([d['id'], d['area'], d['titolo'], d['liv_min'], d['liv_max'], d['profondita'], ' '.join(d['prereq'])])
    with open(f'grafo-{MAPPA}-archi.csv', 'w', newline='', encoding='utf-8') as fh:
        w = csv.writer(fh); w.writerow(['da_prerequisito', 'a_nodo'])
        for n in g:
            for q in g[n]: w.writerow([q, n])
    print(f"Esportati: grafo-{MAPPA}.json, grafo-{MAPPA}-nodi.csv, grafo-{MAPPA}-archi.csv")
if inv and '--dettagli' in sys.argv:
    for n, q in inv: print(f"  {n} [{nodes[n]['liv_min']}] ⟵ {q} [{nodes[q]['liv_min']}]")
# Esito: codice di uscita 1 se c'è qualcosa da correggere (lo usa la GitHub Action per fermare la pubblicazione)
if dup or missing or bad_out or cycles or inv or ponti_rotti or tipi_errati or senza_titolo or sp_errate:
    print("ESITO: ci sono problemi da correggere"); sys.exit(1)
print("ESITO: nessun problema")
