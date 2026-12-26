"""Libreria per cambiare i .md delle mappe da uno script senza rompere i riferimenti: togliere, unire, aggiungere nodi, cambiare titoli, prerequisiti, collegamenti.
Uso, dalla cartella strumenti:  from modifica_mappe import *; aggiungi('inf:M2','Titolo','2',['inf:M2.1']); salva()
Poi: python3 strumenti/progetto.py rigenera. Chi cambia un titolo lo cambia anche nella spiegazione."""
import re,json,glob,os
from collections import OrderedDict,defaultdict
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
MJ=json.load(open('mappe.json'),object_pairs_hook=OrderedDict)
MAP={v['codice']:(k,v) for k,v in MJ.items() if k[0]!='_'}
FILES={}; N=OrderedDict()                         # N[cod:id] = (file, riga, campi)
LIN=re.compile(r'- \*\*([A-W][\d.]+)\*\* (.*)'); REF=r'(?:[a-z]{3}:)?[A-W]\d+(?:\.\d+)*|(?<![\w:])[A-W](?![\w.])'
for c,(k,v) in MAP.items():
    for f in sorted(glob.glob(f"{v['cartella']}/mappa-{k}-?.md")): FILES[f]=(c,open(f).read().split('\n'))
def indice():
    N.clear()
    for f,(c,L) in FILES.items():
        for i,l in enumerate(L):
            m=LIN.match(l or '')
            if m: N[c+':'+m[1]]=(f,i)
indice()
def riga(x): f,i=N[x]; return FILES[f][1][i]
def metti(x,l): f,i=N[x]; FILES[f][1][i]=l
def titolo(x): return LIN.match(riga(x))[2].split(' · ')[0].strip()
def campo(x,s):
    m=re.search(s+r' ([^·]*)',riga(x)); return [] if not m else [y if ':' in y else x[:4]+y for y in re.findall(REF,m[1])]
def scrivi_campo(x,s,L):
    l=riga(x); L=[y[4:] if y[:4]==x[:4] else y for y in OrderedDict.fromkeys(L)]; m=re.search(r' · '+s+r' ([^·]*?)(?= · |$)',l)
    if m:
        extra='' ; new=(' · '+s+' '+', '.join(L)) if L else (' · ⟵ —' if s=='⟵' else ''); l=l[:m.start()]+new+l[m.end():]
    elif L:
        ordine='⟵⟶≈⇄◇▸⚖'; pos=len(l); 
        for q in ordine[ordine.index(s)+1:]:
            j=l.find(' · '+q)
            if j>=0: pos=min(pos,j)
        l=l[:pos]+' · '+s+' '+', '.join(L)+l[pos:]
    metti(x,l)
def liv(x): m=re.search(r'\[(\d)(?:–(\d))?\]',riga(x)); return int(m[1]),int(m[2] or m[1])
RIT=json.load(open('id-ritirati.json'),object_pairs_hook=OrderedDict)
def figli(x): return [n for n in N if n==x or n.startswith(x+'.') or (len(x)==5 and n.startswith(x))]
def togli(via):
    """via = {nodo: destinazione o None}. Chi ne dipendeva eredita i suoi prerequisiti; i collegamenti vanno alla destinazione, o cadono."""
    via={x:d for k,d in via.items() for x in (figli(k) or [k])}
    for x in via: assert x in N,x
    pre={x:campo(x,'⟵') for x in N}
    def risali(p,visti=()):
        if p in visti: return []
        if p in via: return [via[p]] if via[p] else [r for q in pre[p] for r in risali(q,visti+(p,))]
        if p in N: return [p]
        return [p] if any(n not in via for n in figli(p)) else [r for n in figli(p) if n in via and via[n] for r in [via[n]]]
    for x in list(N):
        if x in via: continue
        for s in '⟵⟶≈⇄':
            L=campo(x,s); M=[]
            for p in L:
                if s=='⟵': M+=risali(p)
                elif p in via: M+=[via[p]] if via[p] else []
                elif p in N or any(n not in via for n in figli(p)): M.append(p)
            M=[p for p in OrderedDict.fromkeys(M) if p!=x]
            if M!=L: scrivi_campo(x,s,M)
    for x in sorted(via,key=lambda x:-N[x][1]): f,i=N[x]; FILES[f][1][i]=None
    for f,(c,L) in FILES.items():
        L[:]=[l for l in L if l is not None]
        i=0                                      # rami rimasti vuoti
        while i<len(L):
            if re.match(r'#{2,3} [A-W]\d',L[i]):
                j=i+1; pf=re.match(r'#+ ([A-W][\d.]+)',L[i])[1]
                vuoto=not any(LIN.match(q) and LIN.match(q)[1].startswith(pf+'.') for q in L)
                if vuoto:
                    while j<len(L) and not L[j].startswith('#') and L[j].strip()!='---' and not LIN.match(L[j]): j+=1
                    del L[i:j]; continue
            i+=1
    for a,b in RIT.items():
        if b in via: RIT[a]=via[b]
    for x,d in via.items(): RIT[x]=d
    indice()
    for p in [f"{v['cartella']}/fonti-prove.json" for _,v in MAP.values()]:
        if os.path.exists(p):
            c=[c for c,(k,v) in MAP.items() if p.startswith(v['cartella']+'/')][0]; j=json.load(open(p),object_pairs_hook=OrderedDict); k=[q for q in j if c+':'+q in via]
            for q in k: del j[q]
            if k: json.dump(j,open(p,'w'),ensure_ascii=False,indent=1); open(p,'a').write('\n'); print('fonti tolte',p,k)
def ramo(x,t):
    c,b=x.split(':')
    for f,(cc,L) in FILES.items():
        if cc==c:
            for i,l in enumerate(L):
                if re.match(rf'#+ {re.escape(b)} ',l): L[i]=re.match(r'#+ \S+ ',l)[0]+t; return
    assert 0,x
def ritit(x,t): l=riga(x); m=LIN.match(l); a=m[2].split(' · ')[0]; metti(x,l.replace(a,t,1))
def aggiungi(b,t,lv,pre=(),post=(),tipo=None,extra=''):
    """nodo in coda al ramo b (es. med:A1); restituisce il codice"""
    c,r=b.split(':'); usati=[int(x.rsplit('.',1)[1]) for x in list(N)+[y for y in RIT if y.startswith(c+':')] if x.rsplit('.',1)[0]==b]; i=f'{b}.{max(usati,default=0)+1}'
    for f,(cc,L) in FILES.items():
        if cc!=c: continue
        for h,l in enumerate(L):
            if re.match(rf'#+ {re.escape(r)} ',l):
                e=h+1
                while e<len(L) and not re.match(r'#+ ',L[e]) and L[e].strip()!='---': e+=1
                while not L[e-1].strip(): e-=1
                P=', '.join(p[4:] if p[:4]==c+':' else p for p in pre) or '—'
                L.insert(e,f"- **{i[4:]}** {t} · [{lv}] · ⟵ {P}"+(f" · ⟶ {', '.join(sorted(post))}" if post else '')+(f' · ▸ {tipo}' if tipo else '')+extra); indice(); return i
    assert 0,b
def salva():
    for f,(c,L) in FILES.items():
        if any(LIN.match(l) for l in L): open(f,'w').write('\n'.join(L).rstrip('\n')+'\n')
        elif os.path.exists(f): os.remove(f); print('file tolto',f)
    json.dump(RIT,open('id-ritirati.json','w'),ensure_ascii=False,indent=0); open('id-ritirati.json','a').write('\n')
    json.dump(MJ,open('mappe.json','w'),ensure_ascii=False,indent=2); open('mappe.json','a').write('\n')
