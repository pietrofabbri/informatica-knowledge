// Parte comune alle due pagine (mappa 2D e Atlante 3D): quale mappa mostrare e ponti con le altre.
// La mappa si sceglie con ?mappa=<nome>; i nomi sono le chiavi di mappe.json. Senza parametro: informatica.
window.Mappe = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nome = (new URLSearchParams(location.search).get('mappa') || 'informatica').replace(/[^a-z]/g, '');
  let info = {}, ponti = {}, base = '';
  const url = (m, resto = '') => (m === 'informatica' ? '?' : `?mappa=${m}`) + resto;
  async function carica(radice) {
    base = radice;
    const [g, p] = await Promise.all([fetch(`${base}grafo-${nome}.json`), fetch(`${base}ponti.json`)]);
    if (!g.ok) throw new Error('dati'); const dati = await g.json();
    if (p.ok) {
      const j = await p.json(); info = j.mappe; const mio = dati.codice, chi = Object.fromEntries(Object.entries(info).map(([k, v]) => [v.codice, k]));
      const agg = (id, altro, titolo, tipo) => { const [c, i] = altro.split(':'); (ponti[id] ??= []).push({ codice: c, mappa: chi[c], id: i, titolo, tipo }); };
      j.ponti.forEach(x => { const [a, i] = x.da.split(':'), [b, k] = x.a.split(':'); if (a === mio) agg(i, x.a, x.titolo_a, x.tipo); if (b === mio) agg(k, x.da, x.titolo_da, x.tipo === 'richiede' ? 'serve a' : x.tipo); });
    }
    document.title = document.title.replace(/informatica|logica/i, dati.nome.toLowerCase());
    return dati;
  }
  // codici delle discipline a cui un nodo è collegato: ponti già fatti e agganci previsti
  const discipline = n => new Set([...(ponti[n.id] || []).map(p => p.codice), ...(n.agganci || [])]);
  const diCodice = c => Object.values(info).find(m => m.codice === c)?.nome || c;
  function scelta(el) {
    el.innerHTML = Object.entries(info).filter(([, m]) => m.stato === 'attiva').map(([k, m]) => k === nome ? `<b aria-current="page">${esc(m.nome)}</b>` : `<a href="${url(k)}">${esc(m.nome)}</a>`).join(' ');
  }
  function opzioni(nodi, scelto) {
    const cont = {}; nodi.forEach(n => discipline(n).forEach(c => cont[c] = (cont[c] || 0) + 1)); if (!Object.keys(cont).length) return '';
    return `<option value="">Nessuna</option>` + Object.entries(cont).sort((a, b) => b[1] - a[1]).map(([c, k]) => `<option value="${c}" ${c === scelto ? 'selected' : ''}>${esc(diCodice(c))} (${k})</option>`).join('');
  }
  // blocco per il pannello di un nodo; hash = come la pagina scrive un nodo nell'indirizzo
  function blocco(n, hash) {
    const p = ponti[n.id] || [], a = (n.agganci || []).map(diCodice); if (!p.length && !a.length) return ''; const fr = { corrisponde: 'stesso tema', richiede: 'prerequisito', 'serve a': 'serve a' };
    return '<h3>Ponti con altre discipline</h3>' + p.map(x => `<p class="ponte"><a href="${url(x.mappa, '#' + hash(x.id))}">${esc(diCodice(x.codice))} ${x.id}</a> ${esc(x.titolo)} <span>${fr[x.tipo]}</span></p>`).join('') + (a.length ? `<p class="ponte"><span>Da collegare quando ci sarà la mappa:</span> ${esc(a.join(', ').toLowerCase())}</p>` : '');
  }
  return { nome, carica, scelta, opzioni, blocco, discipline, url, diCodice };
})();
