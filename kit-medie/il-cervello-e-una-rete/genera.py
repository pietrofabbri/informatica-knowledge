#!/usr/bin/env python3
"""Controlla le soluzioni del kit e genera stampa.html (carte dei nodi, mappa, scheda).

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
body {{ font: 13pt/1.4 Verdana, Arial, sans-serif; color: #111; max-width: 186mm; margin: 0 auto }}
section {{ break-after: page }} section:last-child {{ break-after: auto }}
h1 {{ font-size: 18pt; margin: 0 0 4mm }}
.carte {{ display: grid; grid-template-columns: 1fr 1fr; gap: 4mm }}
.carta {{ border: 1.5pt dashed #555; padding: 3mm; text-align: center; height: 78mm; box-sizing: border-box; break-inside: avoid }}
.carta b {{ display: block; font-size: 58pt; line-height: 1.1 }} .carta p {{ margin: 1mm }}
.carta i {{ font-style: normal; font-weight: bold; font-size: 22pt }}
svg {{ width: 100%; box-sizing: border-box; border: 1pt solid #999 }} line {{ stroke: #444; stroke-width: 3 }}
circle {{ fill: #fff; stroke: #111; stroke-width: 3 }} svg text {{ font: bold 26px Verdana, Arial, sans-serif; text-anchor: middle }}
table {{ border-collapse: collapse; width: 100% }} td, th {{ border: 1pt solid #555; padding: 2.5mm; text-align: left }}
.riga {{ border-bottom: 1pt solid #888; height: 8mm; margin: 0 }} ol li {{ margin-top: 4mm }}
</style></head><body>
<section><h1>Carte dei nodi (da ritagliare)</h1><div class="carte">
{carte}
</div></section>
<section><h1>Mappa della rete (si mostra solo dopo il giro 3)</h1>
{mappa()}
<p>12 nodi, 16 collegamenti.</p></section>
<section><h1>Scheda: il cervello è una rete</h1>
<p>Nome del gruppo: ______________________</p>
<table><tr><th>Giro</th><th>Che cosa cambia</th><th>Passaggi da A a K</th><th>È arrivato?</th></tr>
<tr><td>1</td><td>Rete intera</td><td></td><td></td></tr>
<tr><td>2</td><td>F è spento</td><td></td><td></td></tr>
<tr><td>3</td><td>F è spento e il filo E-H è tagliato</td><td></td><td></td></tr></table>
<ol><li>Quale nodo ha più collegamenti? Quanti?{riga}</li>
<li>Che cosa è successo al biglietto quando F si è spento?{riga}{riga}</li>
<li>Potete aggiungere un solo collegamento. Quale, perché il messaggio arrivi anche nel giro 3?{riga}</li>
<li>Una cosa in cui il cervello somiglia a questa rete, e una in cui è diverso.{riga}{riga}{riga}</li></ol></section>
</body></html>
"""


if __name__ == "__main__":
    vicini, gradi, massimi = controlla()
    Path(__file__).with_name("stampa.html").write_text(pagina(vicini), encoding="utf-8")
    print("Soluzioni verificate. Legami per nodo:", ", ".join(f"{n}={g}" for g, n in gradi))
    print("Nodi con piu' legami:", massimi)
