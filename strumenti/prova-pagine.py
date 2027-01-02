#!/usr/bin/env python3
"""Prova le pagine del sito in un browser vero, su computer, tablet e telefono. Serve Playwright: pip install playwright; playwright install chromium.
  python3 strumenti/progetto.py sito /tmp/sito && python3 strumenti/prova-pagine.py /tmp/sito
  opzioni: --foto CARTELLA     salva le immagini delle pagine, da guardare
           --chrome PERCORSO   usa un Chrome già installato
           --cdn CARTELLA      three.js e force-graph da una cartella node_modules, se la rete non li fa scaricare
Esce con 1 se una prova non passa. Controlla: errori, pagine più larghe dello schermo, spiegazioni che non compaiono, navigazione, ricerca,
tasto indietro, itinerari (costruire, esportare, reimportare), Atlante e viste secondarie."""
import sys, os, json, asyncio, argparse, threading, functools, http.server, glob, tempfile
from playwright.async_api import async_playwright
a = argparse.ArgumentParser(); a.add_argument('sito'); a.add_argument('--foto'); a.add_argument('--chrome'); a.add_argument('--cdn'); A = a.parse_args()
class Muto(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *x): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Muto, directory=A.sito)); threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{srv.server_port}/'; male = []
def prova(nome, bene, extra=''):
    print(('  ok   ' if bene else '  NO   ') + nome, extra)
    if not bene: male.append(nome)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=A.chrome, args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']); err = []
        async def pagina(w=1440, h=860, tocco=False):
            c = await b.new_context(viewport=dict(width=w, height=h), has_touch=tocco, is_mobile=tocco, accept_downloads=True); g = await c.new_page(); g.on('pageerror', lambda e: err.append(str(e)[:200]))
            if A.cdn:
                async def r(x):
                    u = x.request.url; await x.fulfill(path=os.path.join(A.cdn, 'three/' + u.split('three@')[1].split('/', 1)[1] if 'three@' in u else 'force-graph/dist/force-graph.min.js'), content_type='application/javascript')
                await g.route('https://cdn.jsdelivr.net/**', r)
            return g
        async def foto(g, n):
            if A.foto: os.makedirs(A.foto, exist_ok=True); await g.screenshot(path=f'{A.foto}/{n}.png')
        # spiegazioni e larghezza: il primo e l'ultimo argomento spiegato di ogni mappa, più i livelli superiori
        S = {j['codice']: j['spiegazioni'] for f in glob.glob(A.sito + '/spiegazioni-*.json') for j in [json.load(open(f, encoding='utf-8'))]}
        for w, h, t in ((1440, 860, False), (820, 1100, True), (390, 780, True), (360, 700, True)):
            g = await pagina(w, h, t); larghe = []; mute = []
            for c, s in S.items():
                I = list(s)
                for u in (f'{c}:{I[0]}', f'{c}:{I[-1]}', c, f'{c}:{I[0][0]}'):
                    await g.goto('about:blank'); await g.goto(U + '#' + u); await g.wait_for_function('window.Cammino')
                    if u.split(':')[-1] in s:
                        try: await g.wait_for_selector('.spiega .testo', timeout=5000)
                        except Exception: mute.append(u)
                    if await g.evaluate('document.documentElement.scrollWidth>innerWidth'): larghe.append(u)
            prova(f'{w} px: {len(S)} mappe con spiegazioni', not larghe and not mute, f'larghe {larghe} mute {mute}' if larghe or mute else ''); await foto(g, f'argomento-{w}')
        g = await pagina(); await g.goto(U); await g.wait_for_function('window.Cammino'); await foto(g, 'inizio')
        for x in ('inf', 'inf:E', 'inf:E3', 'inf:E3.1'): await g.click(f'.c[data-x="{x}"]')
        dove = lambda: g.evaluate('location.hash')
        prova('si scende fino a un argomento', await dove() == '#inf:E3.1', await dove()); await g.go_back(); prova('tasto indietro', await dove() == '#inf:E3', await dove())
        pezzi = []; g.on('request', lambda r: pezzi.append(r.url) if '/cerca/' in r.url else None); await g.reload(); await g.wait_for_function('window.Cammino'); prima = len(pezzi)
        await g.fill('#cerca', 'FRIGORIFERO'); await g.wait_for_selector('#testi button mark'); t = await g.eval_on_selector_all('#testi button mark', 'L => L.map(x => x.textContent.toLowerCase())'); await foto(g, 'ricerca-testi'); prova('ricerca nelle spiegazioni', len(t) > 2 and set(t) == {'frigorifero'} and not prima, f'{len(t)} frasi, {prima} pezzi prima di cercare')
        await g.fill('#cerca', 'dijkstra'); await g.press('#cerca', 'Enter'); prova('ricerca', (await dove()).startswith('#inf:E'), await dove())
        await g.goto(U + '#itinerario'); await g.wait_for_function('window.Cammino'); await g.click('[data-esempio] >> nth=0'); await g.wait_for_function('Cammino.I.it().passi.length>0'); n = await g.evaluate('Cammino.I.it().passi.length'); await foto(g, 'itinerario')
        async with g.expect_download() as d: await g.click('[data-it=esporta]')
        f = os.path.join(tempfile.mkdtemp(), 'it.json'); await (await d.value).save_as(f); await g.click('[data-it=nuovo]'); await g.click('[data-it=importa]'); await g.set_input_files('#filejson', f); await g.wait_for_function('Cammino.I.it().passi.length>0')
        prova('itinerario: esportare e reimportare', await g.evaluate('Cammino.I.it().passi.length') == n, f'{n} passi')
        for u in ('atlante/', 'atlante/?mappa=insieme', 'strati/', 'insieme/', 'insieme/#temi'):
            e = len(err); q = await pagina(1300, 800); await q.goto(U + u); await q.wait_for_timeout(3500); prova(u, len(err) == e); await foto(q, u.strip('/').replace('/', '-').replace('?', '-').replace('#', '')); await q.close()
        prova('nessun errore nelle pagine', not err, err[:5] if err else ''); await b.close()
asyncio.run(main()); sys.exit(f'{len(male)} prove non passate' if male else 0)
