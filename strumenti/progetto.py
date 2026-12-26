#!/usr/bin/env python3
"""Strumenti di lavoro del progetto: fanno i passi ripetitivi. Python 3, solo libreria standard; si lanciano da qualsiasi cartella.

  python3 strumenti/progetto.py stato                         quante spiegazioni ci sono, e che cosa hanno gli altri rami che qui manca
  python3 strumenti/progetto.py prepara mus A B               elenco degli argomenti da spiegare in quelle aree (codice, titolo, livello)
  python3 strumenti/progetto.py applica mus testi.txt ...     dai testi scritti (formato sotto) ai file spiegazioni-<mappa>-<area>.md
  python3 strumenti/progetto.py stile mus [A B]               misure e segnali di stile da rivedere
  python3 strumenti/progetto.py fonti                         fonti non usate, doppie, ancora da controllare
  python3 strumenti/progetto.py fonti --viste chiave ...      segna come controllate le fonti aperte davvero, con la data di oggi
  python3 strumenti/progetto.py versione mus=0.4.0 informatica=0.18.0 --nota "che cosa cambia"
                                                              versioni, date, registri e storia (il numero di informatica è anche quello generale)
  python3 strumenti/progetto.py rigenera                      valida tutto, riscrive JSON, CSV, ponti e i conteggi nei documenti
  python3 strumenti/progetto.py sito CARTELLA                 costruisce il sito in una cartella vuota, come fa la GitHub Action
  python3 strumenti/progetto.py pubblica "v0.18.0: ..."       rigenera, controlla che nessuno abbia pubblicato nel frattempo, commit e push su main

Formato dei testi per `applica` (un'area va scritta tutta intera):
  # A1 mt, tr:musica            da qui in poi queste sono le fonti, se la riga non ne indica altre
  A1.1 Testo della spiegazione.
  A1.2 Testo. @tr:ritmo         fonti solo di questa riga
  A1.3 Testo. @-                nessuna fonte
Una chiave nuova si aggiunge prima a fonti.json. Fanno eccezione s:nome (Stanford Encyclopedia), tr:nome (Treccani) ed ei:nome (Enciclopedia
dell'Italiano): lo strumento crea la scheda ma la segna DA CONTROLLARE, e `pubblica` si ferma finché qualcuno non ha aperto la pagina."""
import sys, os, re, json, glob, subprocess, datetime
from collections import OrderedDict, Counter, defaultdict
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
OGGI = datetime.date.today().strftime('%d/%m/%Y'); SITO = 'https://pietrofabbri.github.io/informatica-knowledge/'; DA = 'DA CONTROLLARE'
leggi = lambda f: open(f, encoding='utf-8').read()
def scrivi(f, s): open(f, 'w', encoding='utf-8').write(s)
def scrivi_json(f, d, i=1): scrivi(f, json.dumps(d, ensure_ascii=False, indent=i) + '\n')
MJ = json.loads(leggi('mappe.json'), object_pairs_hook=OrderedDict); M = OrderedDict((k, v) for k, v in MJ.items() if k[0] != '_')
def cart(k): return '' if M[k]['cartella'] == '.' else M[k]['cartella'] + '/'
def mappa(x):
    for k, v in M.items():
        if x in (k, v['codice']): return k
    sys.exit(f'Mappa sconosciuta: {x}. Esistono: ' + ', '.join(f"{v['codice']} ({k})" for k, v in M.items()))
def nodi(k):
    """codice -> (titolo, livello), nell'ordine dei file"""
    o = OrderedDict()
    for f in sorted(glob.glob(f'{cart(k)}mappa-{k}-?.md')):
        for m in re.finditer(r'^- \*\*([A-W][\d.]+)\*\* (.*?) · \[([\d–]+)\]', leggi(f), re.M): o[m[1]] = (m[2].strip(), m[3])
    return o
RIGA = re.compile(r'^- \*\*([A-W][\d.]+)\*\* \*(.*?)\* — (.*?)(?: · 📖 (.*))?$', re.M)
def in_testo(s): return {m[1]: (m[3], [x.strip() for x in (m[4] or '').split(',') if x.strip()]) for m in RIGA.finditer(s)}
def spiegazioni(k):
    o = {}
    for f in sorted(glob.glob(f'{cart(k)}spiegazioni-{k}-?.md')): o.update(in_testo(leggi(f)))
    return o
TUTTI = '+refs/heads/*:refs/remotes/origin/*'   # tutti i rami, anche se il repository è stato clonato con un ramo solo
def git(*a): return subprocess.run(['git', *a], capture_output=True, text=True)

def stato():
    qui = {}; tot = fatti = 0
    print(f"{'mappa':<16}{'cod':<5}{'spiegati':>9}{'su':>6}{'con fonte':>11}  aree da fare")
    for k in M:
        n, s = nodi(k), spiegazioni(k); qui[k] = set(s); tot += len(n); fatti += len(s); manca = sorted({i[0] for i in n if i not in s})
        print(f"{k:<16}{M[k]['codice']:<5}{len(s):>9}{len(n):>6}{sum(bool(f) for _, f in s.values()):>11}  {'—' if not manca else 'tutte' if not s else ' '.join(manca)}")
    print(f'\nTotale: {fatti} su {tot}; ne restano {tot - fatti}.')
    if git('fetch', '-q', '--prune', 'origin', TUTTI).returncode: print('Attenzione: non riesco a leggere GitHub, i rami qui sotto possono essere vecchi.')
    for b in git('for-each-ref', '--format=%(refname:short)', 'refs/remotes/origin').stdout.split():
        if b in ('origin', 'origin/HEAD'): continue
        extra = Counter()
        for f in git('ls-tree', '-r', '--name-only', b).stdout.split('\n'):
            m = re.search(r'spiegazioni-(\w+)-([A-W])\.md$', f)
            if m and m[1] in qui:
                e = set(in_testo(git('show', f'{b}:{f}').stdout)) - qui[m[1]]
                if e: extra[f'{m[1]} {m[2]}'] = len(e)
        quando = git('log', '-1', '--format=%cd', '--date=format:%d/%m/%Y %H:%M', b).stdout.strip()
        print(f"Ramo {b} (ultimo commit {quando}): " + ('ha spiegazioni che qui mancano → ' + ', '.join(f'{a} ({n})' for a, n in extra.items()) if extra else 'nessuna spiegazione in più'))
    print('\nPrima di cominciare un\'area guardare anche LAVORI.md: dice chi sta facendo che cosa.')

def prepara(x, *aree):
    k = mappa(x); fatte = spiegazioni(k)
    for a in aree or sorted({i[0] for i in nodi(k)}):
        for l in leggi(f'{cart(k)}mappa-{k}-{a}.md').split('\n'):
            h = re.match(r'##+ ([A-W]\d[\d.]* .*)', l); m = re.match(r'- \*\*([A-W][\d.]+)\*\* (.*?) · \[([\d–]+)\]', l)
            if h: print('\n# ' + re.sub(r'\s*\*\(.*', '', h[1]).strip())
            elif m and m[1] not in fatte: print(f'{m[1]} {m[2]} [{m[3]}]')

ENC = {'s:': ('voce «{}»', '', 'Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/{}/', 'en'),
       'tr:': ('{}', 'Treccani', 'treccani.it, Enciclopedia on line', 'https://www.treccani.it/enciclopedia/{}/', 'it'),
       'ei:': ('{}', "Enciclopedia dell'Italiano", "treccani.it, Enciclopedia dell'Italiano", "https://www.treccani.it/enciclopedia/{}_(Enciclopedia-dell'Italiano)/", 'it')}
def scheda(z):
    p = z.split(':')[0] + ':'; t, a, d, u, l = ENC[p]; n = z[len(p):]
    return dict(titolo=t.format(n if p == 's:' else n.replace('-', ' ').capitalize()), autore=a, dove=d, url=u.format(n), tipo='enciclopedia', lingua=l, controllo=f'{DA}: indirizzo costruito dal nome, pagina non ancora aperta')
def salva_fonti(B): nota = B.pop('_nota'); scrivi_json('fonti.json', {'_nota': nota, **dict(sorted(B.items()))})

def applica(x, *file):
    k = mappa(x); S = OrderedDict(); err = []; B = json.loads(leggi('fonti.json')); nuove = []; N = nodi(k)
    for f in file:
        base = '-'
        for l in leggi(f).split('\n'):
            l = l.strip()
            if not l: continue
            if l[0] == '#': base = ' '.join(l.split()[2:]) or '-'; continue
            m = re.match(r'([A-W][\d.]+) (.*?)(?: ?@([^@]*))?$', l)
            if not m: err.append(f'riga non riconosciuta: {l[:70]}'); continue
            t = m[2].strip().replace(' · ', ' × ')
            if m[1] in S: err.append(f'{m[1]} doppio')
            if '📖' in t or len(t) < 70: err.append(f'{m[1]} troppo corto o con segni riservati')
            S[m[1]] = (t, [z.strip() for z in (m[3] or base).split(',') if z.strip() not in ('', '-')])
    aree = sorted({i[0] for i in S}); attesi = {i for i in N if i[0] in aree}
    if attesi - set(S): err.append('mancano: ' + ', '.join(sorted(attesi - set(S))))
    if set(S) - attesi: err.append('non esistono nella mappa: ' + ', '.join(sorted(set(S) - attesi)))
    for i, (_, fo) in S.items():
        for z in fo:
            if z in B: continue
            if z.split(':')[0] + ':' in ENC and ':' in z: B[z] = scheda(z); nuove.append(z)
            else: err.append(f'{i}: la fonte {z} non è in fonti.json')
    if err: sys.exit('Niente è stato scritto.\n- ' + '\n- '.join(err))
    nomi = {a: b for g in M[k]['gruppi'] for a, b in g['aree'].items()}
    for a in aree:
        o = []
        for l in leggi(f'{cart(k)}mappa-{k}-{a}.md').split('\n'):
            h = re.match(r'##+ ([A-W]\d[\d.]* .*)', l); m = re.match(r'- \*\*([A-W][\d.]+)\*\*', l)
            if h: o += ['', '## ' + re.sub(r'\s*\*\(.*', '', h[1]).strip()]
            if m: t, fo = S[m[1]]; o.append(f"- **{m[1]}** *{N[m[1]][0]}* — " + re.sub(r'([_*])', r'\\\1', t) + (' · 📖 ' + ', '.join(fo) if fo else ''))
        scrivi(f'{cart(k)}spiegazioni-{k}-{a}.md', f"# {M[k]['nome']}, area {a}: {nomi[a]} — Spiegazioni\n\n**Data:** {OGGI} · **Autore:** Pietro Fabbri (con Claude). Una riga per argomento, stesso codice e titolo di `mappa-{k}-{a}.md`. 📖 = dove verificare e approfondire (chiavi in `fonti.json`): le fonti servono a controllare, il testo non ne è un riassunto.\n" + '\n'.join(o) + '\n')
    salva_fonti(B); print(f'{len(S)} spiegazioni scritte, aree {" ".join(aree)}; {sum(not f for _, f in S.values())} senza fonte.')
    if nuove: print('Schede nuove, da aprire una per una:\n' + '\n'.join(f"  {z}  {B[z]['url']}" for z in dict.fromkeys(nuove)))
    stile(k, *aree)

def stile(x, *aree):
    k = mappa(x); S = {i: t for i, (t, _) in spiegazioni(k).items() if not aree or i[0] in aree}
    if not S: return print('Nessuna spiegazione.')
    w = {i: len(t.split()) for i, t in S.items()}; print(f'Parole: media {sum(w.values()) / len(w):.0f}, da {min(w.values())} a {max(w.values())}.')
    lunghe = [f'{i} ({n})' for i, n in w.items() if n > 58 or n < 22]
    if lunghe: print('Fuori misura (meno di 22 o più di 58 parole):', ', '.join(lunghe[:30]))
    inizi = Counter(' '.join(t.split()[:2]).lower() for t in S.values()); r = [f'«{a}» ×{n}' for a, n in inizi.most_common(8) if n > max(3, len(S) // 60)]
    if r: print('Inizi ripetuti:', ', '.join(r))
    for nome, e in (('non X ma Y', r"\b[Nn]on (?:è|sono|solo) [^.;:]{3,40}, (?:ma|è|sono) "), ('trattino lungo', '—'), ('parole di riempimento', r'\b(?:fondamentale|cruciale|affascinante|in realtà|semplicemente)\b')):
        q = [i for i, t in S.items() if re.search(e, t)]
        if len(q) > len(S) / 25: print(f'{nome}: {len(q)} volte ({", ".join(q[:8])}…)')

def fonti(*a):
    B = json.loads(leggi('fonti.json'))
    if a and a[0] == '--viste':
        for z in a[1:]: B[z]['controllo'] = f'aperta il {OGGI}: la pagina esiste e tratta il tema; testo non riletto'
        salva_fonti(B); return print(f'{len(a) - 1} fonti segnate come controllate.')
    usate = Counter(z for k in M for _, f in spiegazioni(k).values() for z in f); u = defaultdict(list)
    for z, v in B.items():
        if z != '_nota': u[v['url']].append(z)
    da = [z for z, v in B.items() if z != '_nota' and DA in v['controllo']]
    print(f'{len(B) - 1} fonti.\nNon usate: ' + (', '.join(z for z in B if z != '_nota' and z not in usate) or 'nessuna'))
    print('Stesso indirizzo: ' + ('; '.join(' = '.join(v) for v in u.values() if len(v) > 1) or 'nessuna')); print('Da controllare: ' + (', '.join(da) or 'nessuna')); return da

def versione(*a):
    nota = a[a.index('--nota') + 1]; V = OrderedDict((mappa(p.split('=')[0]), p.split('=')[1]) for p in a[:a.index('--nota')])
    for k, v in V.items():
        M[k]['versione'] = v; f = f'{cart(k)}mappa-{k}.md'; s = leggi(f); s = re.sub(r'(\*\*Versione:\*\* )[\d.]+', rf'\g<1>{v}', s, count=1); s = re.sub(r'(\*\*Data:\*\* )[\d/]+', rf'\g<1>{OGGI}', s, count=1)
        s = re.sub(rf'^- \*\*v{re.escape(v)} \(.*\n', '', s, flags=re.M); s, n = re.subn(r'## Registro modifiche\n+', lambda m: m[0] + f'- **v{v} ({OGGI})**: {nota}\n', s, count=1); assert n, f'{f}: manca «## Registro modifiche»'; scrivi(f, s)
    scrivi_json('mappe.json', MJ, 2)
    if 'informatica' in V:
        G = V['informatica']; s = leggi('mappa-informatica.md'); scrivi('mappa-informatica.md', re.sub(r'\(aggiornato alla v[\d.]+, [\d/]+\)', f'(aggiornato alla v{G}, {OGGI})', s))
        s = leggi('README.md'); s = re.sub(r'\*\*Versione [\d.]+ \([\d/]+\)', f'**Versione {G} ({OGGI})', s); scrivi('README.md', re.sub(r'propedeuticità, v[\d.]+, 2026', f'propedeuticità, v{G}, 2026', s))
        if os.path.exists('CITATION.cff'):
            s = leggi('CITATION.cff'); iso = '-'.join(reversed(OGGI.split('/'))); s = re.sub(r'^version: .*', f'version: {G}', s, flags=re.M); scrivi('CITATION.cff', re.sub(r'^date-released: .*', f'date-released: {iso}', s, flags=re.M))
        s = leggi('00-LEGGIMI-ripartenza.md'); s = re.sub(r'\*\*Data del pacchetto:\*\* [\d/]+', f'**Data del pacchetto:** {OGGI}', s); s = re.sub(r'\*\*Versione della mappa:\*\* [\d.]+', f'**Versione della mappa:** {G}', s)
        s = re.sub(rf'^\| {re.escape(G)} \|.*\n', '', s, flags=re.M); r = [m for m in re.finditer(r'^\| \d+\.\d+\.\d+ \|.*\n', s, flags=re.M)][-1]; scrivi('00-LEGGIMI-ripartenza.md', s[:r.end()] + f'| {G} | {OGGI} | {nota} |\n' + s[r.end():])
    print('Versioni:', dict(V))

def valida(dove=None):
    male = []
    for k in M:
        a = [sys.executable, f'{R}/valida-mappa.py', *(sorted(os.path.basename(f) if not dove else f for f in glob.glob(f'{R}/{cart(k)}mappa-{k}-?.md'))), '--esporta']   + (['--dettagli'] if dove else [])   # nomi senza cartella: finiscono nel JSON
        r = subprocess.run(a, cwd=dove or f'{R}/{cart(k)}', capture_output=True, text=True)
        if r.returncode: male.append(k); print(r.stdout[-1500:], r.stderr[-500:])
    for o in ('--ponti', '--insieme') if dove else ('--ponti',):
        r = subprocess.run([sys.executable, f'{R}/valida-mappa.py', o], cwd=dove or R, capture_output=True, text=True)
        if r.returncode: male.append(o); print(r.stdout[-1500:], r.stderr[-500:])
    if male: sys.exit('Problemi in: ' + ', '.join(male))
    print(f'{len(M)} mappe valide.')

def documenti():
    """Riscrive tabelle e conteggi di README, PROGETTO e LEGGIMI a partire dai file. Si può ripetere."""
    N = {k: len(nodi(k)) for k in M}; S = {k: s for k in M if (s := spiegazioni(k))}; NT = sum(N.values()); ST = sum(map(len, S.values())); con = sum(bool(f) for s in S.values() for _, f in s.values())
    P = json.loads(leggi('ponti.json')); P = P.get('ponti', P) if isinstance(P, dict) else P; cc = Counter(tuple(sorted((x['da'][:3], x['a'][:3]))) for x in P); cod = {v['codice']: v['nome'] for v in M.values()}
    PR = {k: v for k, v in M.items() if not v.get('supporto')}; SU = {k: v for k, v in M.items() if v.get('supporto')}; low = lambda x: x[0].lower() + x[1:]; el = ', '.join(low(v['nome']) for v in PR.values())
    def cambia(f, coppie):
        s = leggi(f)
        for e, r, fl in coppie:
            s, n = re.subn(e, lambda m, r=r: r(m) if callable(r) else r, s, count=1, flags=fl)
            if not n: print(f'Attenzione, {f}: non trovo più il punto da aggiornare: {e[:60]}')
        scrivi(f, s)
    r = ['| Mappa | Argomenti | Prima e dopo | Atlante 3D | Documento madre |', '|---|---|---|---|---|']
    for k, v in PR.items():
        dm = f'{cart(k)}mappa-{k}.md'; q = '' if k == 'informatica' else f'?mappa={k}'; f = f'{cart(k)}fonti-prove.md'
        r.append(f"| **{v['nome']}** v{v['versione']}{'' if k == 'informatica' else ' (prima stesura' + (f', [fonti]({f})' if os.path.exists(f) else '') + ')'} | {N[k]} | [apri]({SITO}{q}) | [apri]({SITO}atlante/{q}) | [`{dm}`]({dm}) |")
    r += ['', f'**[Saperi di supporto](saperi/README.md)** ({sum(N[k] for k in SU)} argomenti): {len(SU)} piccole mappe, una per disciplina.', '', '| Gruppo | Discipline (argomenti) |', '|---|---|']
    r += [f'| {t} | ' + ', '.join(f"[{v['nome']}]({SITO}?mappa={k}) ({N[k]})" for k, v in SU.items() if v['famiglia'] == f) + ' |' for f, t in (('scienze', 'Scienze e tecnica'), ('societa', 'Società'), ('arti', 'Storia, arti, religioni'))]
    intere = ', '.join(f'{low(M[k]["nome"])} ({len(s)})' for k, s in S.items() if len(s) == N[k]); parte = ', '.join(f'{low(M[k]["nome"])} ({len(s)} su {N[k]})' for k, s in S.items() if len(s) < N[k])
    cambia('README.md', [(r'\(\d+ argomenti, \d+ collegamenti\)', f'({NT} argomenti, {len(P)} collegamenti)', 0),
        (r'\| Mappa \| Argomenti .*?\| Storia, arti, religioni \|[^\n]*', '\n'.join(r), re.S),
        (r'\*\*Spiegazioni:\*\*.*?\n\n', f'**Spiegazioni:** {ST} argomenti su {NT} hanno una spiegazione breve con un esempio; {con} indicano anche dove verificare. Mappe complete: {intere}.' + (f' In corso: {parte}.' if parte else '') + ' Come sono fatte e che cosa è stato controllato: [`PROGETTO.md`](PROGETTO.md#spiegazioni).\n\n', re.S)])
    r = ['| Disciplina | Codice | Stato | Dove |', '|---|---|---|---|'] + [f"| {v['nome']} | `{v['codice']}` | attiva, v{v['versione']}, {N[k]} nodi{'' if k == 'informatica' else ', da rivedere'} | " + ('cartella principale, `mappa-informatica.md`' if not cart(k) else f'`{cart(k)}`, `{cart(k)}mappa-{k}.md`') + ' |' for k, v in PR.items()]
    r.append(f"| {len(SU)} saperi di supporto | {', '.join('`' + v['codice'] + '`' for v in SU.values())} | attivi, {sum(N[k] for k in SU)} nodi, da rivedere | `saperi/`, indice e regole in `saperi/README.md` |"); CP = {v['codice'] for v in PR.values()}
    cambia('PROGETTO.md', [(r'(\*\*Data:\*\* )[\d/]+', lambda m: m[1] + OGGI, 0), (r'\| Disciplina \| Codice .*?\n\n', '\n'.join(r) + '\n\n', re.S),
        (r'(\*\*Collegamenti già fatti:\*\* )\d+ \(.*?\)\.', lambda m: m[1] + f'{len(P)} (' + '; '.join(f'{low(cod[a])} – {low(cod[b])} {q}' for (a, b), q in cc.most_common() if a in CP and b in CP) + f'; tra saperi di supporto e mappe principali {sum(q for (a, b), q in cc.items() if (a in CP) != (b in CP))}; tra un sapere di supporto e l\'altro {sum(q for (a, b), q in cc.items() if a not in CP and b not in CP)}).', 0),
        (r'Fatte finora: .*? Totale \d+ su \d+\.', 'Fatte finora: ' + ', '.join(f'`{cart(k) or "informatica"}` {len(s)} su {N[k]}' for k, s in S.items()) + f'. Totale {ST} su {NT}.', 0)])
    cambia('LAVORI.md', [(r'(<!-- conteggio -->).*', lambda m: m[1] + f' **{ST} su {NT}** argomenti spiegati, ne restano **{NT - ST}** ({OGGI}).', 0)])
    g = json.loads(leggi('grafo-informatica.json'))['nodi']; cambia('00-LEGGIMI-ripartenza.md', [(r'## 5\. Stato attuale \(verificato il [\d/]+\)', f'## 5. Stato attuale (verificato il {OGGI})', 0), (r'- \d+ nodi, ', f'- {len(g)} nodi, ', 0)])
    print(f'Documenti: {NT} argomenti, {len(P)} collegamenti, {ST} spiegazioni ({con} con una fonte).')

def rigenera(): valida(); documenti()
def sito(c):
    c = os.path.abspath(c); os.makedirs(c, exist_ok=True)
    if os.listdir(c) and not os.path.exists(c + '/mappe.js'): sys.exit(f'{c} non è vuota')
    valida(c); subprocess.run(['cp', '-r', f'{R}/sito/.', c], check=True); print(f'Sito pronto. Per aprirlo: python3 -m http.server 8767 -d {c}')
def pubblica(msg):
    if git('fetch', '-q', '--prune', 'origin', TUTTI).returncode: sys.exit('Non riesco a leggere GitHub.')
    if git('rev-parse', '--abbrev-ref', 'HEAD').stdout.strip() != 'main': sys.exit('Si pubblica dal ramo main: unire prima il ramo.')
    n = git('rev-list', '--count', 'HEAD..origin/main').stdout.strip()
    if n != '0': sys.exit(f'Su GitHub ci sono {n} commit che qui mancano. Prima: git pull, rigenera, e guardare LAVORI.md.')
    if fonti(): sys.exit('Ci sono fonti da controllare: aprirle, poi `fonti --viste chiave ...`, oppure toglierle.')
    rigenera(); git('add', '-A'); r = git('commit', '-m', msg); print(r.stdout.strip().split('\n')[0] or r.stderr)
    r = subprocess.run(['git', 'push', 'origin', 'main'], capture_output=True, text=True); print(r.stderr.strip().split('\n')[-1])
    if r.returncode: sys.exit('Push non riuscito.')

if __name__ == '__main__':
    C = dict(stato=stato, prepara=prepara, applica=applica, stile=stile, fonti=fonti, versione=versione, rigenera=rigenera, sito=sito, pubblica=pubblica)
    if len(sys.argv) < 2 or sys.argv[1] not in C: sys.exit(__doc__)
    C[sys.argv[1]](*sys.argv[2:])
