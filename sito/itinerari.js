// Itinerari: un elenco ordinato di argomenti, da un punto di partenza verso una o più mete.
// Qui c'è solo il modello (nessun disegno): lo usa cammino.js. Formato JSON descritto in itinerari/README.md e itinerari/schema.json.
window.Itinerari = ({ N, PRE, DOPO, VIC, disciplina, area, ritirati, radice }) => {
  const FORMATO = 'itinerario-mappe-della-conoscenza', VERSIONE = '1.0', CHIAVE = 'mappe-itinerari', RUOLI = ['partenza', 'meta', 'prerequisito', 'collegamento', 'scelta'];
  const adesso = () => new Date().toISOString().slice(0, 19) + 'Z', vuoto = nome => ({ nome: nome || 'Il mio itinerario', descrizione: '', creato: adesso(), modificato: adesso(), conosciuti: [], passi: [] });
  let S = { attivo: 0, elenco: [vuoto()] }, prima = null, avviso = '';
  const serve = (x, f) => PRE[x]?.forEach((k, a) => k === 's' && f(a));
  const buono = i => i && Array.isArray(i.passi);
  try { const j = JSON.parse(localStorage.getItem(CHIAVE)); if (j?.elenco?.length && j.elenco.every(buono)) { S = j; S.attivo = Math.min(S.attivo | 0, S.elenco.length - 1); S.elenco.forEach(i => { i.conosciuti ??= []; i.passi = i.passi.filter(p => N[p.id]); }); } } catch { }
  const it = () => S.elenco[S.attivo], salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(S)); } catch { } };
  // ogni cambiamento si può annullare una volta
  const cambia = (f, detto = '') => { const c = JSON.stringify(S); f(); it().modificato = adesso(); prima = c; avviso = detto; salva(); };
  const annulla = () => { if (prima) { S = JSON.parse(prima); prima = null; avviso = ''; salva(); } };

  const posto = x => it().passi.findIndex(p => p.id === x), ha = x => posto(x) >= 0;
  // chi parte da un punto ha già ciò che viene prima; lo stesso vale per ciò che dichiara di sapere
  const saputi = (i = it()) => { const v = new Set(), q = [...i.conosciuti]; i.passi.forEach(p => { if (p.ruolo === 'partenza') serve(p.id, a => q.push(a)); }); for (const y of q) if (!v.has(y)) { v.add(y); serve(y, a => q.push(a)); } return v; };
  // prerequisiti di x che mancano, dal più lontano al più vicino
  const mancanti = (x, noti = new Set([...saputi(), ...it().passi.map(p => p.id)])) => { const L = [], v = new Set(); const f = y => serve(y, a => { if (!noti.has(a) && !v.has(a)) { v.add(a); f(a); L.push(a); } }); f(x); return L; };
  const tuttiMancanti = () => { const noti = new Set([...saputi(), ...it().passi.map(p => p.id)]), o = new Map(); it().passi.forEach(p => { if (p.ruolo !== 'partenza') serve(p.id, a => { if (!noti.has(a)) (o.get(a) || o.set(a, []).get(a)).push(p.id); }); }); return o; };
  // passi che vengono prima di qualcosa che gli serve
  const fuoriPosto = () => { const L = []; it().passi.forEach((p, i) => serve(p.id, a => { const j = posto(a); if (j > i) L.push([p.id, a]); })); return L; };
  const ordina = P => { const chi = new Map(P.map(p => [p.id, p])), fatti = new Set(), L = [], f = p => { if (fatti.has(p.id)) return; fatti.add(p.id); serve(p.id, a => chi.has(a) && f(chi.get(a))); L.push(p); }; P.forEach(f); return L; };

  const nuovo = (id, ruolo, per) => ({ id, ruolo, ...(per ? { per } : {}), fatto: false, nota: '' });
  const inserisci = (L, dove) => { L = L.filter(p => N[p.id] && !ha(p.id)); it().passi.splice(dove ?? it().passi.length, 0, ...L); return L.length; };
  const parti = x => cambia(() => { if (ha(x)) it().passi[posto(x)].ruolo = 'partenza'; else inserisci([nuovo(x, 'partenza')], it().passi.filter(p => p.ruolo === 'partenza').length); });
  const aggiungi = x => cambia(() => inserisci([nuovo(x, it().passi.length ? 'scelta' : 'partenza')]));
  const arriva = x => cambia(() => inserisci([...mancanti(x).map(a => nuovo(a, 'prerequisito', x)), nuovo(x, 'meta')]));
  const completa = x => cambia(() => { const chi = x ? [x] : it().passi.map(p => p.id); chi.forEach(y => { if (it().passi[posto(y)].ruolo !== 'partenza') inserisci(mancanti(y).map(a => nuovo(a, 'prerequisito', y)), posto(y)); }); it().passi = ordina(it().passi); });
  const togli = x => cambia(() => it().passi.splice(posto(x), 1), 'Tolto dall\'itinerario.');
  const sposta = (x, v) => cambia(() => { const i = posto(x), j = i + v, P = it().passi; if (j >= 0 && j < P.length) [P[i], P[j]] = [P[j], P[i]]; });

  // la strada più corta dai passi già scelti a x, seguendo qualunque legame: in avanti costa poco, di lato un po' di più, all'indietro molto
  function strada(x) {
    const P = it().passi.map(p => p.id); if (!P.length || ha(x)) return null; const c = new Map(P.map(a => [a, 0])), da = new Map(), B = [[...P]];
    for (let k = 0; k < B.length; k++) for (const a of B[k] || []) { if (c.get(a) !== k) continue; if (a === x) { const L = []; for (let y = x; da.has(y); y = da.get(y)) L.unshift(y); return L; }
      const va = (b, w) => { if (N[b] && k + w < (c.get(b) ?? 1e9)) { c.set(b, k + w); da.set(b, a); (B[k + w] ??= []).push(b); } }; DOPO[a]?.forEach((_, b) => va(b, 2)); VIC[a]?.forEach(([b]) => va(b, 3)); PRE[a]?.forEach((_, b) => va(b, 6)); }
    return null;
  }
  const collega = x => cambia(() => { const L = strada(x); if (L) inserisci(L.map((a, i) => nuovo(a, i === L.length - 1 ? 'meta' : 'collegamento', i === L.length - 1 ? null : x))); it().passi = ordina(it().passi); });

  // come continuare: ciò che i passi aprono (prima ciò che è già alla portata) e i temi vicini
  function proposte() {
    const noti = new Set([...saputi(), ...it().passi.map(p => p.id)]), P = it().passi, o = new Map(), v = new Map();
    P.forEach((p, i) => { DOPO[p.id]?.forEach((k, b) => { if (!noti.has(b)) { const q = o.get(b) || { id: b, da: p.id, peso: 0 }; q.peso += (k === 's' ? 2 : 1) * (1 + i / P.length); q.da = p.id; o.set(b, q); } }); VIC[p.id]?.forEach(([b]) => { if (!noti.has(b) && !v.has(b)) v.set(b, { id: b, da: p.id }); }); });
    const L = [...o.values()]; L.forEach(q => { q.manca = 0; serve(q.id, a => { if (!noti.has(a)) q.manca++; }); }); L.sort((a, b) => a.manca - b.manca || b.peso - a.peso); return { dopo: L, vicini: [...v.values()].filter(q => !o.has(q.id)) };
  }
  // colonne del disegno: ogni passo sta a destra dei passi precedenti a cui è legato
  function gradini() {
    const P = it().passi.map(p => p.id), g = {}, W = {}; const v = (a, b) => PRE[b]?.get(a) || (VIC[a]?.some(([y]) => y === b) ? 'v' : null);
    P.forEach((b, i) => { g[b] = 0; P.slice(0, i).forEach(a => { const k = v(a, b); if (k) { W[a + '>' + b] = k; g[b] = Math.max(g[b], g[a] + 1); } else if (PRE[a]?.has(b)) W[b + '>' + a] = PRE[a].get(b); }); });
    const S = []; P.forEach(x => (S[g[x]] ??= []).push(x)); return { S: S.filter(Boolean), W, g };
  }

  // ---------- JSON
  function esporta() {
    const i = it(), { g, W } = gradini(), T = { s: 'serve', a: 'aiuta', v: 'vicino' }, m = tuttiMancanti(); const rif = x => ({ id: x, titolo: N[x].titolo });
    return { formato: FORMATO, versione_formato: VERSIONE, nome: i.nome, descrizione: i.descrizione, creato: i.creato, modificato: i.modificato, origine: { indirizzo: radice, argomenti: Object.keys(N).length, licenza: 'CC BY-SA 4.0' },
      conosciuti: i.conosciuti.filter(x => N[x]).map(rif),
      passi: i.passi.map((p, k) => { const n = N[p.id]; return { numero: k + 1, id: p.id, titolo: n.titolo, disciplina: disciplina(p.id), area: area(p.id), difficolta: [n.liv_min, n.liv_max], ruolo: p.ruolo, ...(p.per ? { per: p.per } : {}), gradino: g[p.id] + 1, fatto: !!p.fatto, nota: p.nota || '', indirizzo: radice + '#' + p.id }; }),
      legami: Object.entries(W).map(([k, t]) => { const [da, a] = k.split('>'); return { da, a, tipo: T[t] }; }), prerequisiti_mancanti: [...m].map(([x, per]) => ({ ...rif(x), per })) };
  }
  // basta che ci siano i codici: accetta anche un elenco di codici. I codici ritirati passano al loro successore.
  function importa(testo) {
    let j; try { j = typeof testo === 'string' ? JSON.parse(testo) : testo; } catch { throw new Error('Il file non è un JSON leggibile.'); }
    if (Array.isArray(j)) j = { passi: j }; if (!buono(j)) throw new Error('Nel file non c\'è l\'elenco «passi»: non è un itinerario.');
    const persi = [], vivo = x => { x = String(x?.id ?? x); if (!N[x] && ritirati?.[x]) x = ritirati[x]; if (!N[x]) { persi.push(x); return null; } return x; }, visti = new Set(), t = (s, n) => typeof s === 'string' ? s.slice(0, n) : '';
    const n = vuoto(t(j.nome, 120)); n.descrizione = t(j.descrizione, 2000); if (/^\d{4}-/.test(j.creato)) n.creato = t(j.creato, 30); n.conosciuti = [...new Set((Array.isArray(j.conosciuti) ? j.conosciuti : []).map(vivo).filter(Boolean))];
    j.passi.slice(0, 2000).forEach(p => { const id = vivo(p); if (!id || visti.has(id)) return; visti.add(id); n.passi.push({ ...nuovo(id, RUOLI.includes(p?.ruolo) ? p.ruolo : 'scelta', N[p?.per] ? p.per : null), fatto: p?.fatto === true, nota: t(p?.nota, 4000) }); });
    if (!n.passi.length) throw new Error('Nessun argomento del file esiste nella mappa.');
    cambia(() => { if (it().passi.length) { S.elenco.push(n); S.attivo = S.elenco.length - 1; } else S.elenco[S.attivo] = n; }, `Aperto «${n.nome}», ${n.passi.length} passi.` + (persi.length ? ` Non esistono più nella mappa: ${persi.slice(0, 5).join(', ')}${persi.length > 5 ? ' e altri ' + (persi.length - 5) : ''}.` : '')); return persi;
  }
  // indirizzo da condividere: #itinerario/<nome>/<codici>, con > davanti alle partenze e * davanti alle mete
  const indirizzo = () => radice + '#itinerario/' + encodeURIComponent(it().nome) + '/' + it().passi.map(p => ({ partenza: '>', meta: '*' }[p.ruolo] || '') + p.id).join(',');
  const daIndirizzo = h => { const m = h.match(/^itinerario\/([^/]*)\/(.+)$/); if (!m) return false; try { importa({ nome: m[1], passi: m[2].split(',').map(x => ({ id: x.replace(/^[>*]/, ''), ruolo: { '>': 'partenza', '*': 'meta' }[x[0]] })) }); } catch (e) { avviso = e.message; } return true; };

  return { it, tutti: () => S.elenco, attivo: () => S.attivo, scegli: k => { S.attivo = k; prima = null; avviso = ''; salva(); }, crea: () => cambia(() => { S.elenco.push(vuoto('Itinerario ' + (S.elenco.length + 1))); S.attivo = S.elenco.length - 1; }),
    elimina: () => cambia(() => { S.elenco.splice(S.attivo, 1); if (!S.elenco.length) S.elenco.push(vuoto()); S.attivo = Math.min(S.attivo, S.elenco.length - 1); }, 'Itinerario eliminato.'),
    scrivi: (k, v) => { it()[k] = v; it().modificato = adesso(); salva(); }, segna: (x, k, v) => { it().passi[posto(x)][k] = v; it().modificato = adesso(); salva(); }, so: x => cambia(() => it().conosciuti.push(x), `«${N[x].titolo}» e ciò che lo precede: li sai già.`),
    riordina: () => cambia(() => { it().passi = ordina(it().passi); }), annulla, puoAnnullare: () => !!prima, avviso: () => avviso, zitto: () => { avviso = ''; prima = null; }, ha, posto, saputi, mancanti, tuttiMancanti, fuoriPosto, parti, aggiungi, arriva, completa, togli, sposta, strada, collega, proposte, gradini, esporta, importa, indirizzo, daIndirizzo };
};
