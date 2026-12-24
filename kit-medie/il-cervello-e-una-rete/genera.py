#!/usr/bin/env python3
"""Controlla le soluzioni del kit e genera stampa.html (carte dei nodi, scheda con la mappa).

Solo libreria standard. Uso: python3 genera.py
"""
from collections import deque
from pathlib import Path

LEGAMI = "AB BC CD DE EA BF DF FG FJ GH HI IJ JK KL LG EH".split()
POS = {"A": (70, 200), "B": (150, 90), "C": (290, 60), "D": (290, 190), "E": (190, 310),
       "F": (420, 125), "G": (560, 200), "H": (470, 330), "I": (620, 340), "J": (640, 90),
       "K": (780, 130), "L": (740, 260)}


def rete(senza_nodi="", senza_legami=()):
    vicini = {n: set() for n in POS if n not in senza_nodi}
    for a, b in LEGAMI:
        if a + b in senza_legami or a in senza_nodi or b in senza_nodi:
            continue
        vicini[a].add(b)
        vicini[b].add(a)
    return vicini


def passi(vicini, da, a):
    """Numero minimo di passaggi, oppure None se non c'e' strada."""
    dist, coda = {da: 0}, deque([da])
    while coda:
        n = coda.popleft()
        for v in vicini[n]:
            if v not in dist:
                dist[v] = dist[n] + 1
                coda.append(v)
    return dist.get(a)


def strade(vicini, da, a):
    """Tutte le strade piu' brevi, scritte come "A-B-F"."""
    minimo, trovate, coda = passi(vicini, da, a), [], [[da]]
    while coda:
        s = coda.pop(0)
        if s[-1] == a:
            trovate.append("-".join(s))
        elif len(s) <= (minimo or 0):
            coda += [s + [v] for v in sorted(vicini[s[-1]]) if v not in s]
    return trovate


def onda(vicini, da="A"):
    """Il gioco dell'onda: chi alza la mano a ogni battito, fino a quando nessuno si aggiunge."""
    alzate, battiti = {da}, []
    while True:
        nuove = {v for n in alzate for v in vicini[n]} - alzate
        if not nuove:
            return battiti
        battiti.append("".join(sorted(nuove)))
        alzate |= nuove


def controlla():
    intera = rete()
    assert len(LEGAMI) == 16 and len(intera) == 12
    assert passi(intera, "A", "K") == 4
    assert passi(rete("F"), "A", "K") == 5
    assert passi(rete("F", ("EH",)), "A", "K") is None
    assert passi(rete("", ("EH",)), "A", "K") == 4
    # F ha piu' legami di tutti, insieme a nessun altro
    gradi = sorted(((len(v), n) for n, v in intera.items()), reverse=True)
    legami_max = [n for g, n in gradi if g == gradi[0][0]]
    assert legami_max == ["F"]
    # togliere un solo nodo qualsiasi (tranne A e K) non isola mai A da K
    for n in POS:
        if n not in "AK":
            assert passi(rete(n), "A", "K") is not None, n
    # le strade scritte nella guida, tutte e sole
    assert strade(intera, "A", "K") == ["A-B-F-J-K"]
    assert strade(rete("F"), "A", "K") == ["A-E-H-G-L-K", "A-E-H-I-J-K"]
    # l'onda: la mano di K si alza al battito 4, poi al 5, poi mai
    assert onda(intera) == ["BE", "CDFH", "GIJ", "KL"]
    assert onda(rete("F")) == ["BE", "CDH", "GI", "JL", "K"]
    assert onda(rete("F", ("EH",))) == ["BE", "CD"]
    # domanda 3 della scheda
    assert strade(intera, "C", "L") == ["C-B-F-G-L", "C-D-F-G-L"]
    assert strade(rete("G"), "C", "L") == ["C-B-F-J-K-L", "C-D-F-J-K-L"]
    return intera, gradi, legami_max


def mappa():
    righe = ['<svg viewBox="0 0 850 400" role="img" aria-label="Mappa della rete">']
    for a, b in LEGAMI:
        (x1, y1), (x2, y2) = POS[a], POS[b]
        righe.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>')
    for n, (x, y) in POS.items():
        righe.append(f'<circle cx="{x}" cy="{y}" r="26"/><text x="{x}" y="{y + 9}">{n}</text>')
    return "\n".join(righe + ["</svg>"])


def pagina(vicini):
    carte = "\n".join(
        f'<div class="carta"><small>Tu sei il nodo</small><b>{n}</b>'
        f'<p>Puoi passare biglietti solo a:</p><i>{" · ".join(sorted(v))}</i></div>'
        for n, v in sorted(vicini.items()))
    riga = '<p class="riga"></p>'
    return f"""<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><title>Il cervello è una rete: da stampare</title>
<style>
@page {{ size: A4; margin: 12mm }}
body {{ font: 13pt/1.4 Arial, Verdana, sans-serif; color: #111; max-width: 186mm; margin: 0 auto }}
section {{ break-after: page }} section:last-child {{ break-after: auto }}
h1 {{ font-size: 18pt; margin: 0 0 4mm }}
.carte {{ display: grid; grid-template-columns: 1fr 1fr; gap: 4mm }}
.carta {{ border: 1.5pt dashed #555; padding: 9mm 3mm 3mm; text-align: center; height: 78mm; box-sizing: border-box; break-inside: avoid }}
.carta b {{ display: block; font-size: 58pt; line-height: 1.1 }} .carta p {{ margin: 1mm }}
.carta i {{ font-style: normal; font-weight: bold; font-size: 22pt }}
svg {{ width: 100%; box-sizing: border-box; border: 1pt solid #999 }} line {{ stroke: #444; stroke-width: 3 }}
circle {{ fill: #fff; stroke: #111; stroke-width: 3 }} svg text {{ font: bold 26px Arial, Verdana, sans-serif; text-anchor: middle }}
table {{ border-collapse: collapse; width: 100% }} td, th {{ border: 1pt solid #555; padding: 2.5mm; text-align: left }}
.scheda {{ font-size: 12pt }} .scheda svg {{ height: 68mm; display: block; margin: 2mm 0 3mm }} .scheda li {{ break-inside: avoid }}
.scheda table {{ margin-top: 2mm }} .scheda td:not(:first-child) {{ height: 6mm }} .sino {{ table-layout: fixed }} .sino th:first-child {{ width: 56% }} .nodi {{ table-layout: fixed }} .nodi th:first-child {{ width: 26% }}
.poi {{ margin: 4mm 0 0 }} .due {{ font-size: 13pt }} .due td:not(:first-child) {{ height: 9mm }}
.riga {{ border-bottom: 1pt solid #888; height: 8mm; margin: 0 }} ol {{ padding-left: 7mm }} ol li {{ margin-top: 3mm }}
</style></head><body>
<section><h1>Carte dei nodi (da ritagliare)</h1><div class="carte">
{carte}
</div></section>
<section class="scheda"><h1>Scheda del gruppo · 1. Il gioco</h1>
<p>Gruppo: ____________________________</p>
{mappa()}
<table><tr><th>Giro</th><th>Che cosa cambia</th><th>Arriva a K?</th><th>Passaggi (onda)</th></tr>
<tr><td>1</td><td>Rete intera</td><td></td><td></td></tr>
<tr><td>2</td><td>F è spento</td><td></td><td></td></tr>
<tr><td>3</td><td>F è spento e il filo E-H è tagliato</td><td></td><td></td></tr></table>
<ol><li>Quale nodo ha più collegamenti? Quanti?{riga}</li>
<li>Giro 2: F è spento, ma il messaggio arriva. Perché?{riga}{riga}</li>
<li>Rete intera: scrivete la strada più breve da C a L. Quanti passaggi sono?{riga}
<p class="poi">Ora si spegne solo G (F è acceso). Il messaggio da C arriva ancora a L? Spiegate.</p>{riga}{riga}</li>
<li>Giro 3: aggiungete un solo filo, per far arrivare di nuovo il messaggio a K. F resta spento. Tra quali nodi lo mettete?{riga}</li></ol></section>
<section class="scheda due"><h1>Scheda del gruppo · 2. Il cervello e i computer</h1>
<ol start="5"><li>Completate.
<table class="nodi"><tr><th></th><th>Un nodo è…</th><th>Un collegamento è…</th></tr>
<tr><td>Nel gioco</td><td></td><td></td></tr>
<tr><td>In Internet</td><td></td><td></td></tr>
<tr><td>Nel cervello</td><td></td><td></td></tr></table></li>
<li>Scrivete sì o no in ogni casella.
<table class="sino"><tr><th></th><th>Rete di computer</th><th>Cervello</th></tr>
<tr><td>È fatta di nodi collegati</td><td></td><td></td></tr>
<tr><td>Conta chi è collegato con chi, non solo quanti nodi ci sono</td><td></td><td></td></tr>
<tr><td>Sul messaggio c’è l’indirizzo di chi lo riceve</td><td></td><td></td></tr>
<tr><td>I collegamenti cambiano da soli mentre si impara</td><td></td><td></td></tr>
<tr><td>L’hanno costruita delle persone</td><td></td><td></td></tr></table></li>
<li>In che cosa il cervello somiglia a una rete di computer?{riga}{riga}</li>
<li>In che cosa è diverso?{riga}{riga}</li></ol></section>
</body></html>
"""


if __name__ == "__main__":
    vicini, gradi, massimi = controlla()
    Path(__file__).with_name("stampa.html").write_text(pagina(vicini), encoding="utf-8")
    print("Soluzioni verificate. Legami per nodo:", ", ".join(f"{n}={g}" for g, n in gradi))
    print("Nodo con piu' legami:", massimi)
