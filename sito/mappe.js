// Parte comune alle pagine (mappa 2D, Atlante 3D, mappa complessiva): quale mappa mostrare e ponti con le altre.
// La mappa si sceglie con ?mappa=<nome>; i nomi sono le chiavi di mappe.json. Senza parametro: informatica.
// ?mappa=insieme (solo Atlante e mappa complessiva): tutte le discipline in un grafo solo, con ID come inf:A2.1.4.
window.Mappe = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nome = (new URLSearchParams(location.search).get('mappa') || 'informatica').replace(/[^a-z]/g, '');
  const INVERSO = { richiede: 'serve a', sostiene: 'sorretto da' };
  // un colore fisso per disciplina (fondo chiaro); gli stessi, con la versione scura, sono in insieme/index.html (--c-xxx) e in atlante.js (TINTE)
  const COLORE = { inf: '#257de0', log: '#f47230', con: '#00b894', lin: '#f2a600', psi: '#ee7fac', fil: '#008a17', cla: '#6a4ce2', san: '#d0333a', sin: '#8a6a45', ped: '#b5179e', mus: '#0092ad', tea: '#7ba300', abi: '#a14e30', cri: '#3f4fa8', eti: '#0a4d4a' };
  // i saperi di supporto (16 discipline) hanno il colore della loro famiglia, volutamente smorzato, e sempre il nome accanto
  const FAMIGLIE = { scienze: ['Scienze e tecnica', '#4f7391'], societa: ['Società', '#7f8a2f'], arti: ['Storia, arti, religioni', '#a06aa8'] };
  let info = {}, ponti = {}, elenco = [], base = '';
  const url = (m, resto = '') => (m === 'informatica' ? '?' : `?mappa=${m}`) + resto;
  // codici ritirati (id-ritirati.json): i vecchi link portano all'argomento che ne ha preso il posto
  async function vecchiLink(radice) {
    const h = decodeURIComponent(location.hash), vecchia = nome === 'supporto'; if (!vecchia && !/[A-W]\d/.test(h)) return;
    const j = await fetch(`${radice}ponti.json`).then(r => r.ok ? r.json() : null).catch(() => null); if (!j) return; const chi = Object.fromEntries(Object.entries(j.mappe).map(([k, v]) => [v.codice, k])), mio = vecchia ? 'sup' : j.mappe[nome]?.codice;
    const m = h.match(/([a-z]{3}:)?([A-W]\d+(?:\.\d+)*)/), n = m && j.ritirati?.[(m[1] || mio + ':') + m[2]];
    if (vecchia) { location.replace(n ? `${location.pathname}${url(chi[n.slice(0, 3)])}${h.replace(m[0], n.slice(4))}` : `${location.pathname}${url('medicina')}`); await new Promise(() => {}); }
    if (n) history.replaceState(null, '', location.pathname + location.search + h.replace(m[0], nome === 'insieme' ? n : n.slice(4)));
  }
  async function carica(radice) {
    base = radice; await vecchiLink(radice);
    const [g, p] = await Promise.all([fetch(`${base}grafo-${nome}.json`), fetch(`${base}ponti.json`)]);
    if (!g.ok) throw new Error('dati'); const dati = await g.json();
    if (p.ok) {
      const j = await p.json(); info = j.mappe; const mio = dati.codice, chi = Object.fromEntries(Object.entries(info).map(([k, v]) => [v.codice, k]));
      const agg = (id, altro, titolo, tipo) => { const [c, i] = altro.split(':'); (ponti[id] ??= []).push({ codice: c, mappa: chi[c], id: i, titolo, tipo }); };
      elenco = j.ponti; Object.values(info).forEach(v => { if (v.supporto) COLORE[v.codice] = FAMIGLIE[v.famiglia][1]; });
      if (nome === 'insieme') j.ponti.forEach(x => {
        const agg = (da, a, t, tipo) => { const c = a.slice(0, 3); (ponti[da] ??= []).push({ codice: c, mappa: 'insieme', id: a, titolo: t, tipo }); };
        agg(x.da, x.a, x.titolo_a, x.tipo); agg(x.a, x.da, x.titolo_da, INVERSO[x.tipo] || x.tipo);
      }); else j.ponti.forEach(x => { const [a, i] = x.da.split(':'), [b, k] = x.a.split(':'); if (a === mio) agg(i, x.a, x.titolo_a, x.tipo); if (b === mio) agg(k, x.da, x.titolo_da, INVERSO[x.tipo] || x.tipo); });
    }
    document.title = document.title.replace(/informatica/i, dati.nome.toLowerCase());
    return dati;
  }
  const TIPI = { metodo: 'metodo', storia: 'storia', pratica: 'pratica', tradizione: 'tradizione, scuola o maestro', dottrina: 'dottrina: la mappa la descrive, non la sostiene', ricerca: 'ricerca: risultati e dibattiti, sempre provvisori', teoria: 'teoria: un modello, con le sue critiche', descrizione: 'descrizione: come è fatta una lingua o un gruppo di lingue', clinica: 'clinica: descrive, non serve per fare diagnosi' };
  const LETTURA = { intero: 'letto per intero', riassunto: 'letto il riassunto', estratto: 'letta parte del riassunto', scheda: 'non letto, solo la scheda', dati: 'letti i dati pubblicati' };
  const fonti = n => (n.fonti || []).map(x => `<p class="ponte">${/^10\.[^\s"<>]+$/.test(x.doi) ? `<a href="https://doi.org/${encodeURI(x.doi)}" target="_blank" rel="noopener">${esc(x.autore)} ${esc(String(x.anno))}</a>` : esc(x.autore)}: ${esc(x.esito)}. <span>(${LETTURA[x.lettura] || ''}${x.avviso ? '; ' + esc(x.avviso) : ''})</span></p>`).join('') + (n.giudizio === 'parziale' ? '<p class="ponte"><span>Queste fonti sostengono il giudizio solo in parte.</span></p>' : '');
  const PROVE = { sondaggio: 'non è una prova: come si dividono i filosofi su questa domanda', replicata: 'effetto ritrovato più volte', discussa: 'risultati contrastanti o interpretazione aperta', ridimensionata: 'effetto più piccolo o più limitato di quanto si racconta', 'smentita in parte': 'la versione popolare è sbagliata, resta un nucleo valido', 'non confermata': 'le verifiche non lo hanno ritrovato, o mancano prove adeguate', smentita: 'convinzione diffusa, contraddetta dalle prove' };
  // spiegazioni degli argomenti: un file per disciplina, scaricato solo quando serve (e una volta sola)
  const SPIEGA = {};
  const spiegazioni = m => info[m] && !info[m].spiegazioni ? null : SPIEGA[m] ??= fetch(`${base}spiegazioni-${m}.json`).then(r => r.ok ? r.json() : null).catch(() => { delete SPIEGA[m]; return null; });
  const via = u => /^https:\/\/[^\s"<>]+$/.test(u) ? u : '#';
  function testoSpiega(j, id) {
    const v = j?.spiegazioni[id]; if (!v) return '';
    const f = v.fonti.map(k => j.fonti[k]).filter(Boolean).map(x => `<li><a href="${esc(via(x.url))}" target="_blank" rel="noopener">${esc((x.autore ? x.autore + ', ' : '') + x.titolo)}</a>, ${esc(x.dove)}${x.anno ? ' ' + esc(x.anno) : ''}${x.lingua === 'en' ? ' <span>(in inglese)</span>' : ''}</li>`).join('');
    return `<p class="testo">${esc(v.testo)}</p>` + (f ? `<div class="appr"><span>Per verificare e approfondire</span><ul>${f}</ul></div>` : '');
  }
  // riempie un riquadro del pannello, se nel frattempo non è stato aperto altro
  async function spiega(el, m, id) { if (!el) return; const h = testoSpiega(await spiegazioni(m), id); if (el.isConnected) { el.innerHTML = h; el.hidden = !h; } }
  // codici delle discipline a cui un nodo è collegato: ponti già fatti e agganci previsti
  const discipline = n => new Set([...(ponti[n.id] || []).map(p => p.codice), ...(n.agganci || [])]);
  const tocca = (n, c) => c === '*' ? discipline(n).size > 0 : discipline(n).has(c);   // '*' = una qualunque
  const diCodice = c => Object.values(info).find(m => m.codice === c)?.nome || c;
  // cambia mappa; insieme = indirizzo della vista con tutte le discipline. I saperi di supporto stanno in un elenco a parte, per famiglia
  function scelta(el, insieme, radice = '') {
    const voce = ([k, m]) => k === nome ? `<b aria-current="page">${esc(m.nome)}</b>` : `<a href="${radice}${url(k)}">${esc(m.nome)}</a>`, att = Object.entries(info).filter(([, m]) => m.stato === 'attiva'), sup = att.filter(([, m]) => m.supporto);
    el.innerHTML = (nome === 'insieme' ? '<b aria-current="page">Tutte insieme</b> ' : `<a href="${insieme}">Tutte insieme</a> `) + att.filter(([, m]) => !m.supporto).map(voce).join(' ')
      + (sup.length ? `<details class="sup" style="margin:6px 0 0" ${info[nome]?.supporto ? 'open' : ''}><summary style="cursor:pointer">Saperi di supporto (${sup.length})</summary>${Object.entries(FAMIGLIE).map(([f, [t, c]]) => `<div style="margin:5px 0;line-height:1.7"><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${c};box-shadow:0 0 0 1px rgba(255,255,255,.35);margin-right:6px"></i><span style="opacity:.75">${t}:</span> ${sup.filter(([, m]) => m.famiglia === f).map(voce).join(', ')}</div>`).join('')}</details>` : '');
  }
  function opzioni(nodi, scelto) {
    const cont = {}; nodi.forEach(n => discipline(n).forEach(c => cont[c] = (cont[c] || 0) + 1)); if (!Object.keys(cont).length) return '';
    return `<option value="">Nessuna</option><option value="*" ${scelto === '*' ? 'selected' : ''}>Tutte le discipline (${nodi.filter(n => discipline(n).size).length})</option>` + Object.entries(cont).sort((a, b) => b[1] - a[1]).map(([c, k]) => `<option value="${c}" ${c === scelto ? 'selected' : ''}>${esc(diCodice(c))} (${k})</option>`).join('');
  }
  // blocco per il pannello di un nodo; hash = come la pagina scrive un nodo nell'indirizzo
  function blocco(n, hash) {
    const p = ponti[n.id] || [], a = (n.agganci || []).map(diCodice); if (!p.length && !a.length && !n.tipo && !n.prove) return ''; const fr = { corrisponde: 'stesso tema', vicino: 'tema vicino', richiede: 'prerequisito', 'serve a': 'serve a', sostiene: 'aiuta a capire', 'sorretto da': 'sapere di supporto' };
    const tipo = n.tipo ? `<p class="ponte"><span>Tipo di contenuto:</span> ${TIPI[n.tipo] || esc(n.tipo)}</p>` : '', prove = n.prove ? `<p class="ponte"><span>${n.prove === 'sondaggio' ? 'Che cosa ne pensano i filosofi' : 'Stato delle prove'}:</span> <b>${esc(n.prove)}</b>: ${PROVE[n.prove] || ''}</p>${fonti(n)}` : '';
    return tipo + prove + (p.length || a.length ? '<h3>Ponti con altre discipline</h3>' : '') + p.map(x => `<p class="ponte"><i style="display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;background:${COLORE[x.codice]};box-shadow:0 0 0 1px rgba(255,255,255,.35)"></i><a href="${url(x.mappa, '#' + hash(x.id))}">${esc(diCodice(x.codice))} ${x.id.replace(/^[a-z]{3}:/, '')}</a> ${esc(x.titolo)} <span>${fr[x.tipo]}</span></p>`).join('') + (a.length ? `<p class="ponte"><span>Ancora da collegare:</span> ${esc(a.join(', ').toLowerCase())}</p>` : '');
  }
  return { spiega, TIPI, PROVE, fonti, FAMIGLIE, get ponti() { return elenco; }, get info() { return info; }, esc, nome, carica, scelta, opzioni, blocco, discipline, tocca, COLORE, url, diCodice };
})();
