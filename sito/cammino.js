// Pagina principale. Una sola regola a ogni scala (tutto, disciplina, area, ramo, argomento):
// a sinistra ciò che serve prima, al centro dove sei, a destra ciò che si apre dopo.
// Legge grafo-insieme.json (valida-mappa.py --insieme) e ponti.json (--ponti). Indirizzo: #inf:E3.1 (argomento), #inf:E (area), #inf (disciplina), #inf:E3.1/tutto (tutto il percorso).
// #itinerario apre l'itinerario che si sta costruendo (modello in itinerari.js), #itinerario/<nome>/<codici> uno condiviso.
// Restano validi i vecchi indirizzi ?mappa=<nome>#E3.1 e i codici ritirati.
(async () => {
  const $ = s => document.querySelector(s), esc = Mappe.esc, piano = $('#piano'), it = n => n.toLocaleString('it'), plur = (n, a, b) => `${it(n)} ${n === 1 ? a : b}`;
  const stretto = () => matchMedia('(max-width:900px)').matches;
  let d, p;
  try { [d, p] = await Promise.all(['grafo-insieme.json', 'ponti.json'].map(f => fetch(f).then(r => { if (!r.ok) throw 0; return r.json(); }))); }
  catch { $('#avviso').innerHTML = 'I dati della mappa non si sono caricati. Ricarica la pagina; se non basta, i testi sono nel <a href="https://github.com/pietrofabbri/informatica-knowledge">repository</a>.'; return; }

  // ---------- dati
  const IT = '@itinerario'; let I;
  const N = {}, DISC = {}, AREA = {}, RAMO = d.rami, FIGLI = { '': [] }, COL = c => { const x = DISC[c]; return x.famiglia ? Mappe.FAMIGLIE[x.famiglia][1] : Mappe.COLORE[c]; };
  d.gruppi.forEach(g => { DISC[g.codice] = g; FIGLI[''].push(g.codice); FIGLI[g.codice] = Object.keys(g.aree); Object.assign(AREA, g.aree); });
  const pref = (id, f) => { let q = id; while (q.includes('.')) { q = q.slice(0, q.lastIndexOf('.')); if (f(q)) return q; } return null; };
  const ramiDi = {}; d.nodi.forEach(n => { N[n.id] = n; const r = n.id.match(/^.{4}[A-W]\d+/)[0]; ramiDi[r] = (ramiDi[r] || 0) + 1; });
  const PADRE = {};                                                     // argomento → ramo (o sotto-ramo, nei rami grandi) → area → disciplina → ''
  Object.keys(AREA).forEach(a => PADRE[a] = a.slice(0, 3)); Object.keys(DISC).forEach(c => PADRE[c] = '');
  const agg = (p, x) => { const l = FIGLI[p] ??= []; if (!l.includes(x)) l.push(x); PADRE[x] = p; };
  d.nodi.forEach(n => {
    const r = n.id.match(/^.{4}[A-W]\d+/)[0], s = ramiDi[r] > 22 ? pref(n.id, q => q !== r && RAMO[q] && !N[q]) : null, a = n.area;
    if (s && s.split('.').length > 2) { const s1 = s.split('.').slice(0, 2).join('.'); if (RAMO[s1] && !N[s1]) { agg(a, r); agg(r, s1); agg(s1, n.id); return; } }
    agg(a, r); if (s) { agg(r, s); agg(s, n.id); } else agg(r, n.id);
  });
  const su = x => { const l = []; while (x) { l.unshift(x); x = PADRE[x]; } return l; };   // [disciplina, area, ramo, …, x]
  const VIA = {}; d.nodi.forEach(n => VIA[n.id] = su(n.id));
  const nomeSolo = x => x === IT ? I.it().nome : N[x]?.titolo || DISC[x]?.nome || AREA[x] || RAMO[x] || x, cod = x => x.slice(0, 3);
  const quanti = {}; d.nodi.forEach(n => VIA[n.id].forEach(x => quanti[x] = (quanti[x] || 0) + 1));

  // legami con un verso: prerequisiti (servono) e sostegni (aiutano a capire)
  const PRE = {}, DOPO = {}, VIC = {}; const lega = (a, b, k) => { if (!N[a] || !N[b] || a === b) return; (PRE[b] ??= new Map()).has(a) || PRE[b].set(a, k); (DOPO[a] ??= new Map()).has(b) || DOPO[a].set(b, k); };
  d.nodi.forEach(n => n.prereq_espansi.forEach(a => lega(a, n.id, 's')));
  p.ponti.forEach(x => { if (x.tipo === 'richiede') lega(x.a, x.da, 's'); else if (x.tipo === 'sostiene') lega(x.da, x.a, 'a'); else { (VIC[x.da] ??= []).push([x.a, x.tipo]); (VIC[x.a] ??= []).push([x.da, x.tipo]); } });
  const LEG = []; Object.entries(DOPO).forEach(([a, m]) => m.forEach((k, b) => LEG.push([a, b, k])));
  const chiusura = (x, M) => { const v = new Set(), q = [x]; for (const y of q) M[y]?.forEach((k, z) => { if (k === 's' && !v.has(z)) { v.add(z); q.push(z); } }); v.delete(x); return v; };

  I = Itinerari({ N, PRE, DOPO, VIC, disciplina: x => DISC[cod(x)].nome, area: x => AREA[N[x].area], ritirati: p.ritirati, radice: location.origin + location.pathname });

  // ---------- disporre: chi serve sta a sinistra di chi ne ha bisogno
  // Tra argomenti il verso è esatto. Tra aree o discipline ci sono legami nei due sensi: vince il verso prevalente.
  function ordina(X, w) {
    const r = {}; X.forEach((x, i) => r[x] = i * .001);
    for (let k = 0; k < 250; k++) X.forEach(b => { let s = 0, t = 0; X.forEach(a => { if (a === b) return; const f = w[a + '>' + b] || 0, g = w[b + '>' + a] || 0; s += f * (r[a] + 1) + g * (r[a] - 1); t += f + g; }); if (t) r[b] = r[b] * .3 + .7 * s / (t + .4); });
    return r;
  }
  function strati(X, w, foglie) {
    const strati = [];
    if (foglie) {                                                       // argomenti: un passo per ogni prerequisito in fila
      const s = {}, f = x => s[x] ??= (s[x] = 0, Math.max(0, ...X.filter(a => w[a + '>' + x]).map(a => f(a) + 1))); X.forEach(f);
      X.forEach(x => (strati[s[x]] ??= []).push(x)); return strati.filter(Boolean);
    }
    const r = ordina(X, w), L = [...X].sort((a, b) => r[a] - r[b]), posto = Math.max(3, Math.floor((piano.clientWidth - (F ? 380 : 20)) / 184)), alt = Math.max(3, Math.ceil(X.length / posto)), max = Math.max(...Object.values(w), 1);
    let c = []; L.forEach(x => { const forte = c.some(a => { const v = (w[a + '>' + x] || 0) - (w[x + '>' + a] || 0); return v > 0 && v >= max * .22; }); if (c.length && strati.length < posto - 1 && (c.length >= alt + 1 || (forte && c.length >= Math.max(2, alt - 1)))) { strati.push(c); c = []; } c.push(x); }); if (c.length) strati.push(c);
    return strati;
  }

  // dentro ogni colonna, ciascuno all'altezza di ciò a cui è legato: le frecce si incrociano meno
  function pettina(S, w) {
    const pos = {}, metti = l => l.forEach((x, i) => pos[x] = (i + .5) / l.length); S = S.map(l => [...l]); S.forEach(metti);
    const incroci = () => { let n = 0; for (let i = 1; i < S.length; i++) { const E = []; S[i - 1].forEach(a => S[i].forEach(b => { if (w[a + '>' + b]) E.push([pos[a], pos[b]]); })); for (let j = 0; j < E.length; j++) for (let k = j + 1; k < E.length; k++) if ((E[j][0] - E[k][0]) * (E[j][1] - E[k][1]) < 0) n++; } return n; };
    let bene = S.map(l => [...l]), min = incroci();
    for (let g = 0; g < 10 && min; g++) { const avanti = g % 2 === 0, I_ = S.map((_, i) => i); (avanti ? I_ : I_.reverse()).forEach(i => { const m = {}; S[i].forEach(x => { let a = 0, t = 0; S.forEach((l, j) => { if (avanti ? j < i : j > i) l.forEach(y => { const v = (w[y + '>' + x] || 0) + (w[x + '>' + y] || 0); if (v) { const k = Math.sqrt(v) / Math.abs(j - i); a += k * pos[y]; t += k; } }); }); m[x] = t ? a / t : pos[x]; }); S[i].sort((x, y) => m[x] - m[y]); metti(S[i]); }); const n = incroci(); if (n < min) { min = n; bene = S.map(l => [...l]); } }
    return bene;
  }

  // ---------- che cosa si vede
  let F = '', tutto = false, scelto = null, W = {}, MOTIVI = {}, zonaDi = {}, aperti = new Set();
  const liv = n => { const f = '●'.repeat(n.liv_max) + '○'.repeat(4 - n.liv_max); return `<span class="liv" title="Difficoltà ${n.liv_min}${n.liv_max > n.liv_min ? '–' + n.liv_max : ''} su 4">${f}</span>`; };
  const sotto = x => N[x] ? liv(N[x]) + (F && cod(x) !== cod(F) ? ' ' + esc(DISC[cod(x)].nome) : '') : plur(quanti[x] || 0, 'argomento', 'argomenti') + (x.length > 3 && cod(x) !== cod(F) ? ', ' + esc(DISC[cod(x)].nome) : '');
  const carta = (x, cl = '', nota = '') => { const b = `<button class="c ${N[x] ? 'foglia' : ''} ${cl}" data-x="${x}" style="--k:${COL(cod(x))}"><b>${esc(nomeSolo(x))}</b><small>${sotto(x)}${nota}${N[x] ? conta(x) : ''}</small></button>`; return N[x] ? `<div class="cw">${b}${piu(x)}</div>` : b; };
  // quanti argomenti servono subito prima e quanti si aprono subito dopo
  const conta = x => { const n = [...(PRE[x]?.values() || [])].filter(k => k === 's').length, m = [...(DOPO[x]?.values() || [])].filter(k => k === 's').length; return ` <span class="conta">${n ? `<i class="p" title="Ne servono ${n} subito prima">←${n}</i>` : ''}${m ? `<i class="d" title="Ne apre ${m} subito dopo">${m}→</i>` : ''}</span>`; };
  const piu = x => { const k = I.posto(x); return `<button class="piu ${k < 0 ? '' : 'dentro'}" data-metti="${x}" title="${k < 0 ? 'Aggiungi all\'itinerario' : 'Togli dall\'itinerario'}" aria-label="${k < 0 ? 'Aggiungi all\'itinerario' : 'Togli dall\'itinerario, passo ' + (k + 1)}: ${esc(N[x].titolo)}">${k < 0 ? '+' : k + 1}</button>`; };
  // unità fuori dal fuoco: stesso gradino se è la stessa disciplina, altrimenti la disciplina intera
  const unita = (id, g) => cod(id) !== cod(F) ? cod(id) : VIA[id][Math.min(g, VIA[id].length - 1)];

  function raccogli() {
    W = {}; MOTIVI = {}; const gr = su(F).length, dentro = new Set(FIGLI[F]), prima = {}, dopo = {}; const piu = (a, b, l) => { const k = a + '>' + b; W[k] = (W[k] || 0) + 1; (MOTIVI[k] ??= []).push(l); };
    const ha = id => !F || VIA[id][gr - 1] === F, figlio = id => VIA[id][gr];
    LEG.forEach(l => { const [a, b] = l, A = ha(a), B = ha(b); if (!A && !B) return;
      if (A && B) { const x = figlio(a), y = figlio(b); if (x !== y) piu(x, y, l); }
      else if (B) { const u = unita(a, gr - 1); piu(u, figlio(b), l); piu(u, '*', l); prima[u] = (prima[u] || 0) + 1; }
      else { const u = unita(b, gr - 1); piu(figlio(a), u, l); piu('*', u, l); dopo[u] = (dopo[u] || 0) + 1; } });
    // un'area vicina può dare e ricevere: sta dalla parte che pesa di più, l'altro verso è detto nella scheda
    Object.keys(prima).forEach(u => { if (dopo[u]) { if (prima[u] >= dopo[u]) delete dopo[u]; else delete prima[u]; } });
    const o = m => Object.entries(m).sort((a, b) => b[1] - a[1]).map(x => x[0]); return { dentro: [...dentro], prima: o(prima), dopo: o(dopo) };
  }
  const elenco = (L, max, chi, cl) => { const v = aperti.has(chi) ? L : L.slice(0, max); return v.map(x => carta(x, cl?.(x))).join('') + (v.length < L.length ? `<button class="altri" data-altri="${chi}">altri ${L.length - v.length}</button>` : ''); };
  const zona = (cl, t, s, dentro) => `<section class="zona ${cl}"><h2><span>${t}<small>${s}</small></span></h2><div class="col">${dentro}</div></section>`;
  const strato = (h, passo) => `<div class="strato">${passo ? `<div class="passo">${passo}</div>` : ''}${h}</div>`;

  function disegna() {
    aperti.F === F + tutto || (aperti = new Set(), aperti.F = F + tutto); scelto = null; let h;
    if (F === IT) h = itinerario(); else if (N[F] && tutto) h = percorso(); else if (N[F]) h = argomento(); else {
      const r = raccogli(), foglie = r.dentro.every(x => N[x]), S0 = strati(r.dentro, W, foglie), taglia = (L, c) => aperti.has(c) ? L : L.slice(0, 9), S1 = pettina([taglia(r.prima, 'p'), ...S0, taglia(r.dopo, 'd')], W), S = S1.slice(1, -1);
      r.prima = [...S1[0], ...r.prima.slice(S1[0].length)]; r.dopo = [...S1.at(-1), ...r.dopo.slice(S1.at(-1).length)]; const nota = i => S.length < 2 ? '' : foglie ? `passo ${i + 1}${i ? '' : ', si comincia qui'}` : `fascia ${i + 1}${i === 0 ? ', le basi' : i === S.length - 1 ? ', sopra le altre' : ''}`;
      const dice = !F ? ['Le discipline', stretto() ? 'dall\'alto in basso: prima quelle che servono a molte, poi quelle che si appoggiano ad altre' : 'da quelle che servono a molte (a sinistra) a quelle che si appoggiano ad altre (a destra)'] : [esc(nomeSolo(F)), S.length > 1 ? `dentro, ${stretto() ? 'dall\'alto in basso' : 'da sinistra a destra'}: ciò che viene prima e ciò che viene dopo` : 'argomenti senza un ordine obbligato'];
      h = (r.prima.length ? zona('prima', 'Serve prima', 'viene da fuori', strato(elenco(r.prima, 9, 'p'))) : '') + zona('qui', dice[0], dice[1], S.map((l, i) => strato(l.map(x => carta(x)).join(''), nota(i))).join('')) + (r.dopo.length ? zona('dopo', 'Si apre dopo', 'porta fuori', strato(elenco(r.dopo, 9, 'd'))) : '');
    }
    piano.innerHTML = `<div id="tela" ${F === IT ? 'class="itin"' : ''}>${inCima() ? `<div class="cima"><h2>${esc(N[F].titolo)}</h2><div class="spiega" id="spiega" hidden></div></div>` : ''}${h}<svg id="fili" aria-hidden="true"></svg></div>`; briciole(); scheda(); frase(); segni(); misura(); fili();
    if (F === IT) { document.title = 'Itinerario: ' + I.it().nome; return; } const q = piano.querySelector('.fuoco') || piano.querySelector('.zona.qui'); if (!stretto() && q) { const t = $('#tela'); if (t.scrollWidth > piano.clientWidth) piano.scrollLeft = N[F] && !tutto ? q.getBoundingClientRect().left - piano.getBoundingClientRect().left + piano.scrollLeft - piano.clientWidth / 2 + q.offsetWidth / 2 : tutto ? t.scrollWidth : 0; }
    document.title = (F ? nomeSolo(F) + ': prima e dopo' : 'Mappe della conoscenza: che cosa viene prima, che cosa si apre dopo');
  }
  // le colonne si stringono finché tutto entra; se non basta, si scorre di lato
  function misura() {
    const t = $('#tela'); if (stretto()) return; for (const [w, g, z] of [[186, 56, 26], [172, 44, 22], [156, 34, 17], [146, 28, 14]]) { t.style.setProperty('--w', w + 'px'); t.style.setProperty('--g', g + 'px'); t.style.setProperty('--z', z + 'px'); if (t.scrollWidth <= piano.clientWidth) break; }
  }
  const prio = L => L.sort((a, b) => (a[1] === 's' ? 0 : 1) - (b[1] === 's' ? 0 : 1) || (cod(a[0]) === cod(F) ? 0 : 1) - (cod(b[0]) === cod(F) ? 0 : 1) || a[0].localeCompare(b[0], 'it', { numeric: true }));
  function argomento() {
    const pr = prio([...(PRE[F] || [])]), dp = prio([...(DOPO[F] || [])]); W = {}; MOTIVI = {}; const v = (a, b) => W[a + '>' + b] = 1, k = Object.fromEntries([...pr, ...dp]);
    pr.forEach(([a]) => v(a, F)); dp.forEach(([b]) => v(F, b)); const P1 = pr.map(x => x[0]), D1 = dp.map(x => x[0]), visti = new Set([F, ...P1, ...D1]);
    const P2 = [], D2 = []; P1.filter(a => k[a] === 's').slice(0, aperti.has('p') ? 99 : 9).forEach(a => PRE[a]?.forEach((q, z) => { if (q === 's' && !visti.has(z)) { if (!P2.includes(z)) P2.push(z); v(z, a); } else if (q === 's' && P1.includes(z)) v(z, a); }));
    D1.filter(a => k[a] === 's').slice(0, aperti.has('d') ? 99 : 9).forEach(a => DOPO[a]?.forEach((q, z) => { if (q === 's' && !visti.has(z)) { if (!D2.includes(z)) D2.push(z); v(a, z); } }));
    { const t = (L, c, m) => aperti.has(c) ? L : L.slice(0, m), Q = pettina([t(P2, 'pp', 7), t(P1, 'p', 9), [F], t(D1, 'd', 9), t(D2, 'dd', 7)], W); [[P2, Q[0]], [P1, Q[1]], [D1, Q[3]], [D2, Q[4]]].forEach(([L, q]) => L.splice(0, q.length, ...q)); }
    const cl = x => k[x] === 'a' ? 'aiuto' : '', n = chiusura(F, PRE).size, vic = VIC[F] || [];
    return (P1.length ? zona('prima', 'Serve prima', n > P1.length ? `in tutto ${plur(n, 'argomento', 'argomenti')}, fino alle basi` : 'i passi da cui si arriva qui', (P2.length ? strato(elenco(P2, 7, 'pp'), 'due passi prima') : '') + strato(elenco(P1, 9, 'p', cl), 'un passo prima')) : zona('prima', 'Serve prima', 'niente', strato('<p class="vuoto">Si può cominciare da qui: non ha prerequisiti.</p>')))
      + zona('qui', 'Sei qui', esc(su(F).slice(0, -1).map(nomeSolo).slice(-2).join(', ')), strato(`<div class="c fuoco" data-x="${F}" style="--k:${COL(cod(F))}"><b>${esc(N[F].titolo)}</b><small>${sotto(F)}</small></div>` + (vic.length ? `<div class="vicini"><span>Vicini in altre discipline, senza un prima e un dopo</span>${elenco(vic.map(x => x[0]), 5, 'v')}</div>` : '')))
      + (D1.length ? zona('dopo', 'Si apre dopo', 'i passi che diventano possibili', strato(elenco(D1, 9, 'd', cl), 'un passo dopo') + (D2.length ? strato(elenco(D2, 7, 'dd'), 'due passi dopo') : '')) : zona('dopo', 'Si apre dopo', 'niente, per ora', strato('<p class="vuoto">È un punto di arrivo: nessun altro argomento della mappa lo richiede.</p>')));
  }
  function percorso() {
    const X = [...chiusura(F, PRE), F]; W = {}; MOTIVI = {}; X.forEach(b => PRE[b]?.forEach((k, a) => { if (k === 's' && X.includes(a)) W[a + '>' + b] = 1; })); const s = new Set(X), S = [], g = {}, f = x => { if (g[x] !== undefined) return g[x]; let m = 0; PRE[x]?.forEach((k, a) => { if (k === 's' && s.has(a)) m = Math.max(m, f(a) + 1); }); return g[x] = m; };
    // ogni argomento il più tardi possibile: appena prima di quando serve
    X.forEach(f); const T = g[F], tardi = {}, h = x => { if (tardi[x] !== undefined) return tardi[x]; let m = x === F ? T : Infinity; DOPO[x]?.forEach((k, b) => { if (k === 's' && s.has(b)) m = Math.min(m, h(b) - 1); }); return tardi[x] = m; };
    X.forEach(x => (S[h(x)] ??= []).push(x));
    pettina(S.filter(Boolean), W).forEach((l, i) => S.filter(Boolean)[i].splice(0, l.length, ...l));
    return zona('prima', `Tutto ciò che serve prima di «${esc(N[F].titolo)}»`, `${plur(X.length - 1, 'argomento', 'argomenti')} in ${plur(T, 'passo', 'passi')}: nello stesso passo l'ordine è libero`, S.map((l, i) => l ? strato(l.map(x => carta(x, x === F ? 'fuoco' : '')).join(''), i === T ? 'arrivo' : 'passo ' + (i + 1)) : '').join(''));
  }

  // sul telefono le frecce diventano parole: ogni carta dice dopo che cosa viene
  function segni() {
    if (!stretto()) return; const V = {}, K = {}; piano.querySelectorAll('.zona .strato').forEach((c, i) => c.querySelectorAll(':scope > .c, :scope > .cw > .c').forEach(e => { V[e.dataset.x] = e; K[e.dataset.x] = i; })); const in_ = {};
    Object.keys(W).forEach(k => { const [a, b] = k.split('>'), n = W[k] - (W[b + '>' + a] || 0); if (!V[a] || !V[b] || b === F || K[a] >= K[b] || (n <= 0 && !(N[a] && N[b]))) return; (in_[b] ??= []).push([a, n]); });
    Object.entries(in_).forEach(([b, l]) => { if (l.length === 1 && l[0][0] === F || V[b].closest('.zona.prima') && !N[b]) return; l.sort((x, y) => y[1] - x[1]); const m = N[b] ? 1 : 2; V[b].insertAdjacentHTML('beforeend', `<small class="da"><span aria-hidden="true">↑</span> dopo ${l.slice(0, m).map(q => esc(nomeSolo(q[0]).split(/[:;(]/)[0].trim())).join(' · ')}${l.length > m && N[b] ? ` e ${l.length - m === 1 ? 'un altro' : `altri ${l.length - m}`}` : ''}</small>`); });
  }

  // ---------- fili: sempre da sinistra a destra. Azzurro: ciò che serve prima. Arancio: ciò che si apre dopo
  function fili() {
    const svg = $('#fili'); if (!svg || stretto()) return; const t = $('#tela'), R = t.getBoundingClientRect(), C = {}, Z = {}, K = {}; svg.setAttribute('width', t.scrollWidth); svg.setAttribute('height', t.scrollHeight);
    piano.querySelectorAll('.zona .strato').forEach((c, i) => c.querySelectorAll(':scope > .c, :scope > .cw > .c').forEach(e => { const r = e.getBoundingClientRect(), x = e.dataset.x; C[x] = [r.left - R.left, r.right - R.left, (r.top + r.bottom) / 2 - R.top, r.height]; K[x] = i; Z[x] = e.closest('.zona').classList; }));
    const foglie = !!N[F] || F === IT || FIGLI[F].every(x => N[x]), in_ = {}, E = []; Object.entries(W).forEach(([k, v]) => { const [a, b] = k.split('>'); if (!C[a] || !C[b] || C[a][1] > C[b][0] || (F === IT && !I.ha(b))) return; const n = v - (W[b + '>' + a] || 0); if (n > 0 || foglie) (in_[b] ??= []).push([a, Math.max(n, 1)]); });
    // a riposo, tra gruppi, solo il legame più forte di ciascuno: gli altri compaiono passando sopra
    const esce = {}; Object.entries(in_).forEach(([b, l]) => l.sort((x, y) => y[1] - x[1]).forEach(([a, n], i) => { const forte = foglie || i < 1; if (forte) esce[a] = 1; E.push([a, b, n, forte]); }));
    E.filter(e => !e[3]).sort((x, y) => y[2] - x[2] || (K[x[1]] - K[x[0]]) - (K[y[1]] - K[y[0]])).forEach(e => { if (!esce[e[0]]) esce[e[0]] = e[3] = 1; });
    // ogni freccia ha il suo punto d'arrivo e di partenza sul bordo della carta
    const lato = (i, j) => { const g = {}; E.filter(e => e[3]).forEach(e => (g[e[i]] ??= []).push(e)); Object.entries(g).forEach(([x, l]) => { l.sort((p, q) => C[p[j]][2] - C[q[j]][2]); const passo = Math.min(9, (C[x][3] - 18) / l.length); l.forEach((e, q) => e[4 + i] = (q - (l.length - 1) / 2) * passo); }); }; lato(0, 1); lato(1, 0);
    svg.innerHTML = E.sort((x, y) => (K[y[1]] - K[y[0]]) - (K[x[1]] - K[x[0]])).map(([a, b, n, forte, da = 0, aa = 0]) => {
      const x1 = C[a][1], y1 = C[a][2] + da, x2 = C[b][0], y2 = C[b][2] + aa, m = Math.max(14, (x2 - x1) * .45), w = foglie ? 1.8 : Math.min(5, 1.2 + Math.sqrt(n) * .4), aiuta = N[a] && N[b] && PRE[b]?.get(a) !== 's', colore = Z[b].contains('dopo') ? 'v-d' : Z[a].contains('prima') ? 'v-p' : '', cl = `f ${colore} ${K[b] - K[a] > 1 ? 'lontano' : ''}`, at = `data-a="${a}" data-b="${b}" ${forte ? '' : 'data-debole style="display:none"'}`;
      return `<path class="${cl} ${aiuta ? 'aiuto' : ''}" ${at} stroke-width="${w.toFixed(1)}" d="M${x1} ${y1}C${x1 + m} ${y1} ${x2 - m - 6} ${y2} ${x2 - 8} ${y2}"/><path class="${cl} testa" ${at} d="M${x2 - 10} ${y2 - 5}L${x2 - 1} ${y2}L${x2 - 10} ${y2 + 5}Z"/>`; }).join('');
  }
  function accendi(x) {
    const t = $('#tela'), svg = $('#fili'); if (!t) return; t.querySelectorAll('.p,.d,.p2,.d2,.su').forEach(e => { if (!e.classList.contains('zona')) e.classList.remove('p', 'd', 'p2', 'd2', 'su'); }); t.classList.toggle('acceso', !!x); svg.classList.toggle('acceso', !!x);
    svg.querySelectorAll('[data-debole]').forEach(e => e.style.display = 'none'); if (!x) return frase();
    const vis = {}; t.querySelectorAll('.c').forEach(e => vis[e.dataset.x] = e); vis[x]?.classList.add('su'); const P = [], D = [];
    Object.keys(W).forEach(k => { const [a, b] = k.split('>'), n = W[k] - (W[b + '>' + a] || 0); if (a === '*' || b === '*' || (n < 0) || (n === 0 && a > b)) return; if (b === x && vis[a]) P.push(a); if (a === x && vis[b]) D.push(b); });
    const n_ = (a, b) => W[a + '>' + b], mp = Math.max(...P.map(a => n_(a, x)), 1), md = Math.max(...D.map(b => n_(x, b)), 1);   // bordo pieno: legami che contano; tratteggiato: pochi legami
    P.forEach(a => vis[a].classList.add(n_(a, x) >= mp * .15 ? 'p' : 'p2')); D.forEach(b => vis[b].classList.add(n_(x, b) >= md * .15 ? 'd' : 'd2'));
    if (N[x]) { const lon = (S, M, c, vietati) => { const q = [...S]; for (const y of q) M[y]?.forEach((k, z) => { if ((k === 's' || F === IT) && vis[z] && W[(M === PRE ? z + '>' + y : y + '>' + z)] && !q.includes(z)) { q.push(z); if (z !== x && !vis[z].classList.contains(c[0])) vis[z].classList.add(c); } }); return q; }; lon(P, PRE, 'p2'); lon(D, DOPO, 'd2'); }
    svg.querySelectorAll('path').forEach(e => { const a = e.dataset.a, b = e.dataset.b, pp = b === x || N[x] && ((vis[b]?.classList.contains('p') || vis[b]?.classList.contains('p2')) && (vis[a]?.classList.contains('p2') || vis[a]?.classList.contains('p'))), dd = a === x || N[x] && ((vis[a]?.classList.contains('d') || vis[a]?.classList.contains('d2')) && (vis[b]?.classList.contains('d2') || vis[b]?.classList.contains('d'))); e.classList.toggle('p', !!pp && a !== x); e.classList.toggle('d', !!dd && b !== x); if ((pp || dd) && (a === x || b === x)) e.style.display = ''; });
    frase(x, P, D);
  }

  // ---------- parole
  const lista = L => { const v = L.slice(0, 4).map(x => stretto() ? `<button class="nome" data-vai="${x}">${esc(nomeSolo(x))}</button>` : esc(nomeSolo(x))); return v.join(', ') + (L.length > 4 ? ` e altri ${L.length - 4}` : ''); }, peso = (L, k) => L.sort((a, b) => k(b) - k(a));
  function frase(x, P = [], D = []) {
    const L = `<span class="legenda">${N[F] || F && F !== IT && FIGLI[F]?.every(x => N[x]) ? '<span><b class="p">←2</b> <b class="d">5→</b> quanti ne servono e quanti ne apre</span>' : ''}<span><svg width="34" height="10"><path d="M1 5H31m-5 -4l5 4l-5 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>serve per</span><span><svg width="34" height="10"><path d="M1 5H31" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 4"/></svg>aiuta a capire</span></span>`;
    if (F === IT && !x) { $('#frase').innerHTML = `<span>${I.it().passi.length ? 'Il + aggiunge un argomento, il numero lo toglie; un clic sul riquadro lo apre.' : ''}</span>` + L; return; }
    if (!x || x === F) { $('#frase').innerHTML = (stretto() ? '' : `<span>${N[F] ? 'Scegli un passo prima o dopo per spostarti lì.' : FIGLI[F]?.every(x => N[x]) ? 'Passa su un argomento per seguirne la catena.' : 'Qui solo le frecce principali: passa su un riquadro per vederle tutte.'}</span>` + L); return; }
    const n = nomeSolo(x), pz = []; peso(P, a => W[a + '>' + x]); peso(D, b => W[x + '>' + b]); if (P.length) pz.push(`<span class="p">prima serve</span> ${lista(P)}`); if (D.length) pz.push(`<span class="d">dopo si apre</span> ${lista(D)}`);
    $('#frase').innerHTML = `<span><b>${esc(n)}</b>: ${pz.join('; ') || 'nessun legame con ciò che si vede qui'}.</span>` + (stretto() ? `<button class="tasto pieno" data-vai="${x}">Apri</button>` : '');
  }
  // sul telefono la spiegazione sta in cima, prima di ciò che serve; sullo schermo largo sta nel pannello a destra
  const inCima = () => stretto() && N[F] && !tutto && DISC[cod(F)].spiegazioni;
  const riga = (x, n, k) => `<button class="riga" data-vai="${x}" style="--k:${COL(cod(x))}"><i></i><span>${esc(nomeSolo(x))}</span>${n ? `<em>${n}</em>` : ''}</button>`;
  const motivi = (k, x, n) => `<details data-k="${k}"><summary class="riga" style="--k:${COL(cod(x))}"><i></i><span>${esc(nomeSolo(x))}</span><em>${plur(n, 'legame', 'legami')}</em></summary><div class="el"></div></details>`;
  function scheda() {
    const s = $('#scheda'); let h = '';
    if (F === IT) return schedaItinerario(); if (!F) h = `<h1>Mappe della conoscenza</h1><p>${it(d.nodi.length)} argomenti di ${FIGLI[''].length} discipline. Per ognuno si vede <b style="color:var(--prima)">che cosa serve prima</b> e <b style="color:var(--dopo)">che cosa si apre dopo</b>.</p>
      <p class="n">La regola è la stessa a ogni scala: si legge ${stretto() ? 'dall\'alto in basso' : 'da sinistra a destra'}. Apri una disciplina, poi un'area, un ramo, un argomento.</p>
      <p><button class="tasto pieno" data-it="apri">${I.it().passi.length ? 'Riprendi il tuo itinerario' : 'Costruisci un itinerario'}</button></p>
      <h3>Provane uno</h3>${['inf:E5.2', 'con:C6.2', 'fil:M1.1', 'ped:G1.5', 'med:C1.4', 'san:N2.4'].filter(x => N[x]).map(x => riga(x)).join('')}<p><button class="tasto" id="caso">Un argomento a caso</button></p>
      <h3>Altre viste</h3><p class="n"><a href="atlante/?mappa=insieme">Atlante 3D</a>, per esplorare a volo d'uccello. Le viste precedenti restano disponibili: <a href="strati/">strati di una disciplina</a>, <a href="insieme/">ruota dei collegamenti</a>, <a href="insieme/#temi">temi comuni</a>.</p>
      <h3>Come leggere</h3><p class="n">Tra due argomenti il verso è esatto: il primo serve per il secondo, o aiuta a capirlo (tratteggio). Tra due discipline o due aree i legami possono andare nei due sensi: la posizione segue il verso prevalente. I pallini indicano la difficoltà, da 1 a 4; ${stretto() ? 'la riga «↑ dopo…» dice da dove si arriva' : 'le frecce azzurre portano da ciò che serve prima, le arancio a ciò che si apre dopo'}.</p>
      <p class="n">Testi, dati e codice: <a href="https://github.com/pietrofabbri/informatica-knowledge">repository</a>. Autore: Pietro Fabbri. Contenuti con licenza <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.it">CC BY-SA 4.0</a>; prima stesura fatta con l'IA, da rivedere.</p>`;
    else if (N[F]) {
      const n = N[F], P = chiusura(F, PRE), D = chiusura(F, DOPO), radice = !P.size;
      h = `<p class="n">${esc(DISC[cod(F)].nome)}, ${F.slice(4)}</p><h1>${esc(n.titolo)}</h1><p>${liv(n)} <span class="n">difficoltà ${n.liv_min}${n.liv_max > n.liv_min ? '–' + n.liv_max : ''} su 4</span></p>${DISC[cod(F)].spiegazioni && !inCima() ? '<div class="spiega" id="spiega" hidden></div>' : ''}
        <p>${radice ? 'Non richiede altro.' : `Richiede in tutto <b>${plur(P.size, 'argomento', 'argomenti')}</b>.`} ${D.size ? `Ne apre, direttamente o più avanti, <b>${it(D.size)}</b>.` : ''}</p>
        ${radice ? '' : `<button class="tasto pieno" data-tutto="${tutto ? 0 : 1}">${tutto ? 'Torna ai passi vicini' : 'Tutto il percorso dalle basi'}</button>`}`;
      const k = I.posto(F), nu = I.it().passi.length, man = k < 0 && nu ? I.mancanti(F).length : 0;
      h += `<h3>Itinerario</h3>` + (k >= 0 ? `<p>È il passo ${k + 1} di «${esc(I.it().nome)}».</p><button class="tasto" data-it="apri">Vedi l'itinerario</button><button class="tasto" data-metti="${F}">Togli</button>`
        : !nu ? `<button class="tasto" data-it="parti" data-n="${F}">Parti da qui</button>${radice ? '' : `<button class="tasto" data-it="arriva" data-n="${F}">Arriva qui dalle basi</button>`}`
        : `<button class="tasto" data-metti="${F}">Aggiungi come prossimo passo</button>${man ? `<button class="tasto" data-it="arriva" data-n="${F}">Aggiungi con ${plur(man, 'prerequisito', 'prerequisiti')}</button>` : ''}`);
      if (n.tipo) h += `<p class="ponte"><span>Tipo di contenuto:</span> ${Mappe.TIPI[n.tipo] || esc(n.tipo)}</p>`;
      if (n.prove) h += `<h3>${n.prove === 'sondaggio' ? 'Che cosa ne pensano i filosofi' : 'Stato delle prove'}</h3><p class="ponte"><b>${esc(n.prove)}</b>: ${Mappe.PROVE[n.prove] || ''}</p>${Mappe.fonti(n)}`;
      const v = VIC[F] || []; if (v.length) h += `<h3>Vicini in altre discipline</h3>${v.map(([x, t]) => riga(x, t === 'corrisponde' ? 'stesso tema' : DISC[cod(x)].nome)).join('')}`;
      h += `<p class="n" style="margin-top:18px"><a href="atlante/${DISC[cod(F)].mappa === 'informatica' ? '' : '?mappa=' + DISC[cod(F)].mappa}#/${F.slice(4)}">Vedi nell'Atlante 3D</a></p>`;
    } else {
      const E = Object.keys(MOTIVI), pr = E.filter(k => k.endsWith('>*')).map(k => [k, k.slice(0, -2), W[k]]).sort((a, b) => b[2] - a[2]), dp = E.filter(k => k.startsWith('*>')).map(k => [k, k.slice(2), W[k]]).sort((a, b) => b[2] - a[2]);
      const basi = d.nodi.filter(n => VIA[n.id].includes(F)).sort((a, b) => (DOPO[b.id]?.size || 0) - (DOPO[a.id]?.size || 0)).slice(0, 5);
      h = `<p class="n">${su(F).slice(0, -1).map(nomeSolo).map(esc).join(', ')}</p><h1>${esc(nomeSolo(F))}</h1><p class="n">${plur(quanti[F] || 0, 'argomento', 'argomenti')}</p>`
        + (pr.length ? `<h3 class="p">Serve prima</h3>${pr.slice(0, 14).map(([k, x, n]) => motivi(k, x, n)).join('')}` : '<h3 class="p">Serve prima</h3><p class="n">Niente da fuori: si può cominciare da qui.</p>') + (dp.length ? `<h3 class="d">Si apre dopo</h3>${dp.slice(0, 14).map(([k, x, n]) => motivi(k, x, n)).join('')}` : '') + `<h3>Argomenti su cui poggiano più cose</h3>${basi.map(n => riga(n.id, DOPO[n.id]?.size)).join('')}`;
    }
    s.innerHTML = h; s.scrollTop = 0; if (N[F]) Mappe.spiega($('#spiega'), DISC[cod(F)].mappa, F.slice(4));
    s.querySelectorAll('details[data-k]').forEach(e => e.ontoggle = () => { const q = e.querySelector('.el'); if (q.innerHTML) return; const l = MOTIVI[e.dataset.k], x = e.dataset.k.replace('>*', '').replace('*>', ''); q.innerHTML = l.slice(0, 12).map(([a, b, k]) => `<p><button data-vai="${a}">${esc(N[a].titolo)}</button> <span class="n">${k === 's' ? 'serve per' : 'aiuta a capire'}</span> <button data-vai="${b}">${esc(N[b].titolo)}</button></p>`).join('') + (l.length > 12 ? `<p class="n">e altri ${l.length - 12}</p>` : '') + `<p><button data-vai="${x}">Vai a ${esc(nomeSolo(x))}</button></p>`; });
  }
  // ---------- itinerario: il disegno e il pannello per costruirlo
  function itinerario() {
    const P = I.it().passi; W = {}; MOTIVI = {}; if (!P.length) return zona('qui', esc(I.it().nome), 'ancora senza passi', strato(`<p class="vuoto">Scegli da dove partire: cerca un argomento ${stretto() ? 'qui sotto' : 'qui a fianco'}, oppure esplora la mappa e premi + su un riquadro.</p>`));
    const { S, W: w } = I.gradini(), m = I.tuttiMancanti(), q = I.proposte(), M = [...m.keys()], D = q.dopo.slice(0, aperti.has('d') ? 60 : 6), V = q.vicini.slice(0, aperti.has('v') ? 60 : 4);
    Object.keys(w).forEach(k => W[k] = 1); M.forEach(a => m.get(a).forEach(b => W[a + '>' + b] = 1)); [...D, ...V].forEach(({ id }) => P.forEach(p => { if (PRE[id]?.has(p.id) || VIC[id]?.some(([y]) => y === p.id)) W[p.id + '>' + id] = 1; }));
    const altri = (L, l, c) => L.length > l.length && !aperti.has(c) ? `<button class="altri" data-altri="${c}">altri ${L.length - l.length}</button>` : '';
    return (M.length ? zona('prima', 'Manca prima', 'prerequisiti non ancora nell\'itinerario', strato(elenco(M, 9, 'p'))) : '')
      + zona('qui', esc(I.it().nome), `${plur(P.length, 'passo', 'passi')}, ${stretto() ? 'dall\'alto in basso' : 'da sinistra a destra'}`, S.map(l => strato(l.map(x => { const o = P[I.posto(x)]; return carta(x, o.ruolo + (o.fatto ? ' fatto' : '')); }).join(''))).join(''))
      + (D.length || V.length ? zona('dopo', 'Puoi continuare con', 'ciò che i tuoi passi aprono', strato(D.map(o => carta(o.id, '', o.manca ? `, ${o.manca === 1 ? 'manca 1 base' : `mancano ${o.manca} basi`}` : ', alla portata')).join('') + altri(q.dopo, D, 'd') + (V.length ? `<div class="passo" style="margin-top:14px">temi vicini, per deviare</div>${V.map(o => carta(o.id, 'aiuto')).join('')}${altri(q.vicini, V, 'v')}` : ''))) : '');
  }
  const RUOLO = { partenza: 'partenza', meta: 'meta', prerequisito: 'serve per', collegamento: 'porta a', scelta: '' };
  let metaScelta = null, incolla = false;
  function schedaItinerario() {
    const s = $('#scheda'), i = I.it(), P = i.passi, y = s.scrollTop, storti = I.fuoriPosto(), m = I.tuttiMancanti(), T = I.tutti(); let h = '';
    if (T.length > 1) h += `<select id="quale" aria-label="Quale itinerario">${T.map((t, k) => `<option value="${k}" ${k === I.attivo() ? 'selected' : ''}>${esc(t.nome)} (${t.passi.length})</option>`).join('')}</select>`;
    h += `<input id="nomeit" value="${esc(i.nome)}" aria-label="Nome dell'itinerario" maxlength="120">`;
    if (I.avviso()) h += `<p class="msg" role="status">${esc(I.avviso())} ${I.puoAnnullare() ? '<button data-it="annulla">Annulla</button>' : ''}</p>`; else if (I.puoAnnullare()) h += '<p class="n"><button class="sott" data-it="annulla">Annulla l\'ultima modifica</button></p>';
    if (P.length) { const f = P.filter(q => q.fatto).length, c = new Set(P.map(q => cod(q.id))).size; h += `<p class="n">${plur(P.length, 'passo', 'passi')} in ${plur(c, 'disciplina', 'discipline')}${f ? `, ${f} già fatti` : ''}.</p>`; }
    h += `<h3>${P.length ? 'Arriva a' : 'Parti da'}</h3><div class="campo"><input id="meta" type="search" autocomplete="off" placeholder="${P.length ? 'Cerca una meta' : 'Cerca un punto di partenza'}" aria-label="${P.length ? 'Cerca una meta' : 'Cerca un punto di partenza'}"><div class="menu" id="sugmeta"></div></div>`;
    if (metaScelta && P.length && !I.ha(metaScelta)) { const x = metaScelta, k = I.mancanti(x), r = I.strada(x); h += `<div class="scelta"><b>${esc(N[x].titolo)}</b><p class="n">Come ci vuoi arrivare?</p><button class="tasto" data-it="arriva" data-n="${x}">Con tutte le basi: ${plur(k.length + 1, 'passo', 'passi')}</button>`
      + (r ? `<button class="tasto" data-it="collega" data-n="${x}">Per collegamenti: ${plur(r.length, 'passo', 'passi')}</button><p class="n">${r.map(a => esc(N[a].titolo)).join(' → ')}</p>` : '<p class="n">Nessuna catena di collegamenti porta lì dai tuoi passi.</p>') + '</div>'; }
    if (storti.length) h += `<div class="scelta"><p>${esc(N[storti[0][0]].titolo)} viene prima di ${esc(N[storti[0][1]].titolo)}, che gli serve${storti.length > 1 ? `, e altri ${storti.length - 1} casi simili` : ''}.</p><button class="tasto" data-it="riordina">Metti in ordine</button></div>`;
    if (m.size) h += `<h3 class="p">Manca prima (${m.size})</h3>${[...m.keys()].slice(0, 6).map(x => `<div class="riga" style="--k:${COL(cod(x))}"><i></i><span><button data-vai="${x}">${esc(N[x].titolo)}</button></span><button class="sott" data-it="so" data-n="${x}">lo so già</button></div>`).join('')}${m.size > 6 ? `<p class="n">e altri ${m.size - 6}</p>` : ''}<button class="tasto" data-it="completa">Aggiungi tutte le basi</button>`;
    if (P.length) h += `<h3>Passi</h3><ol id="passi">${P.map((q, k) => `<li class="${q.fatto ? 'fatto' : ''}" style="--k:${COL(cod(q.id))}"><input type="checkbox" data-fatto="${q.id}" ${q.fatto ? 'checked' : ''} aria-label="Fatto: ${esc(N[q.id].titolo)}"><div><button data-vai="${q.id}">${k + 1}. ${esc(N[q.id].titolo)}</button><small>${esc(DISC[cod(q.id)].nome)}${RUOLO[q.ruolo] ? ', ' + RUOLO[q.ruolo] : ''}${q.per && N[q.per] && RUOLO[q.ruolo].includes(' ') ? ' ' + esc(N[q.per].titolo) : ''}</small><details ${q.nota ? 'open' : ''}><summary>nota</summary><textarea data-nota="${q.id}" rows="2" aria-label="Nota su ${esc(N[q.id].titolo)}">${esc(q.nota || '')}</textarea></details></div><span class="muovi"><button data-it="su" data-n="${q.id}" aria-label="Sposta prima" ${k ? '' : 'disabled'}>↑</button><button data-it="giu" data-n="${q.id}" aria-label="Sposta dopo" ${k < P.length - 1 ? '' : 'disabled'}>↓</button><button data-metti="${q.id}" aria-label="Togli">×</button></span></li>`).join('')}</ol>`;
    h += '<h3>File e condivisione</h3>' + (P.length ? '<button class="tasto pieno" data-it="esporta">Esporta JSON</button><button class="tasto" data-it="link">Copia indirizzo</button>' : '') + '<button class="tasto" data-it="importa">Importa JSON</button>'
      + (incolla ? '<div class="scelta"><input type="file" id="filejson" accept=".json,application/json" aria-label="Scegli un file JSON"><p class="n">oppure incolla qui il contenuto</p><textarea id="testojson" rows="4" aria-label="Contenuto JSON"></textarea><button class="tasto" data-it="leggi">Apri</button></div>' : '')
      + `<p><button class="sott" data-it="nuovo">Nuovo itinerario</button>${P.length || T.length > 1 ? ' <button class="sott" data-it="elimina">Elimina questo</button>' : ''}</p><p class="n">Gli itinerari restano in questo browser: per conservarli o portarli altrove, esportali. <a href="https://github.com/pietrofabbri/informatica-knowledge/blob/main/sito/itinerari/README.md">Formato del file</a>.</p>`
      + (P.length ? '' : `<h3>Esempi</h3>${[['violino-irlandese', 'Dal suono al violino irlandese'], ['mente-e-meditazione', 'Mente, attenzione, meditazione'], ['reti-neurali', 'Dalle basi alle reti neurali'], ['controllare-una-notizia', 'Controllare una notizia']].map(([f, t]) => `<button class="riga" data-esempio="${f}" style="--k:var(--dopo)"><i></i><span>${t}</span></button>`).join('')}`);
    s.innerHTML = h; s.scrollTop = y;
    $('#nomeit').onchange = e => { I.scrivi('nome', e.target.value.trim() || 'Itinerario'); disegna(); }; if ($('#quale')) $('#quale').onchange = e => { I.scegli(+e.target.value); metaScelta = null; disegna(); };
    s.querySelectorAll('[data-fatto]').forEach(e => e.onchange = () => { I.segna(e.dataset.fatto, 'fatto', e.checked); disegna(); }); s.querySelectorAll('[data-nota]').forEach(e => e.onchange = () => I.segna(e.dataset.nota, 'nota', e.value));
    const cm = $('#meta'), sm = $('#sugmeta'); cm.oninput = () => { sm.innerHTML = voci(trova(cm.value).filter(x => N[x]), 'data-meta'); }; cm.onkeydown = e => { if (e.key === 'Enter') sm.querySelector('button')?.click(); else if (e.key === 'Escape') sm.innerHTML = ''; };
    if ($('#filejson')) $('#filejson').onchange = async e => { const f = e.target.files[0]; if (f) leggi(await f.text()); };
  }
  function leggi(t) { try { I.importa(t); incolla = false; metaScelta = null; if (F === IT) disegna(); else vai(IT); } catch (e) { $('#scheda').querySelector('.msg')?.remove(); $('#nomeit').insertAdjacentHTML('afterend', `<p class="msg" role="alert">${esc(e.message)}</p>`); $('#scheda').scrollTop = 0; } }
  async function gesto(a, x) {
    if (a === 'apri') return vai(IT); if (a === 'parti') { I.parti(x); return vai(IT); }
    if (a === 'arriva' || a === 'collega') { I[a](x); metaScelta = null; return F === IT ? disegna() : vai(IT); }
    if (a === 'su' || a === 'giu') I.sposta(x, a === 'su' ? -1 : 1); else if (a === 'so') I.so(x); else if (a === 'completa') I.completa(); else if (a === 'riordina') I.riordina(); else if (a === 'annulla') I.annulla(); else if (a === 'elimina') I.elimina();
    else if (a === 'nuovo') { I.crea(); I.zitto(); metaScelta = null; } else if (a === 'importa') incolla = !incolla; else if (a === 'leggi') return leggi($('#testojson').value);
    else if (a === 'esporta') { const j = JSON.stringify(I.esporta(), null, 2), l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([j], { type: 'application/json' })); l.download = 'itinerario-' + (piatto(I.it().nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'senza-nome') + '.json'; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5000); return; }
    else if (a === 'link') { const u = I.indirizzo(), b = $('[data-it="link"]'); try { await navigator.clipboard.writeText(u); b.textContent = 'Copiato'; } catch { b.insertAdjacentHTML('afterend', `<textarea rows="3" readonly aria-label="Indirizzo da copiare">${esc(u)}</textarea>`); b.nextElementSibling.select(); } return; }
    disegna(); if (a === 'su' || a === 'giu') { const q = $(`#passi [data-it="${a}"][data-n="${x}"]`); (q?.disabled ? q.parentNode.querySelector('button:not(:disabled)') : q)?.focus(); }
  }
  const contatore = () => { const n = I.it().passi.length; $('#itin').innerHTML = `Itinerario${n ? ` <b>${n}</b>` : ''}`; $('#itin').classList.toggle('su', F === IT); };
  function briciole() {
    contatore();
    const L = ['', ...su(F)]; $('#via').innerHTML = L.map((x, i) => (i ? '<span class="sep" aria-hidden="true">›</span>' : '') + `<button data-vai="${x}" ${x === F ? 'class="su" aria-current="page"' : ''}>${x === IT ? 'Itinerario' : x ? esc(nomeSolo(x)) : 'Tutte le discipline'}</button>` + (x === IT ? '' : x && !N[x] || (x && FIGLI[PADRE[x]]?.length > 1) ? `<button class="giu" data-pari="${x}" aria-label="Scegli al posto di ${esc(nomeSolo(x))}">▾</button>` : '')).join(''); $('#via').scrollLeft = 9999;
  }
  function pari(b) {
    chiudi(); const x = b.dataset.pari, m = document.createElement('div'); m.className = 'menu'; m.id = 'pari'; const L = FIGLI[PADRE[x]], v = y => `<button data-vai="${y}" ${y === x ? 'class="su"' : ''}>${esc(nomeSolo(y))}</button>`;
    m.innerHTML = PADRE[x] === '' ? '<b class="t">Discipline principali</b>' + L.filter(y => !DISC[y].famiglia).map(v).join('') + Object.entries(Mappe.FAMIGLIE).map(([f, [t]]) => `<b class="t">${t}</b>` + L.filter(y => DISC[y].famiglia === f).map(v).join('')).join('') : L.map(v).join('');
    document.body.append(m); const r = b.getBoundingClientRect(); m.style.position = 'fixed'; m.style.top = r.bottom + 4 + 'px'; m.style.left = Math.max(8, Math.min(r.left - 60, innerWidth - m.offsetWidth - 8)) + 'px'; m.querySelector('.su')?.scrollIntoView({ block: 'center' });
  }
  const chiudi = () => { $('#pari')?.remove(); $('#sug').innerHTML = ''; };

  // ---------- muoversi
  const valido = x => x === '' || x === IT || N[x] || DISC[x] || AREA[x] || (PADRE[x] !== undefined && FIGLI[x]);
  function vai(x, t = false, scrivi = true) { if (!valido(x)) return; F = x; tutto = !!(t && N[x]); chiudi(); if (scrivi) history.pushState(null, '', location.pathname + (x ? '#' + (x === IT ? 'itinerario' : x) + (tutto ? '/tutto' : '') : '')); disegna(); if (stretto()) scrollTo(0, 0); }
  function daIndirizzo() {
    let tolto = false; const hh = location.hash.slice(1); if (/^itinerario/.test(hh)) { const [k, n, r] = hh.split('/'); if (r) { let q = n; try { q = decodeURIComponent(n); } catch { } I.daIndirizzo([k, q.replace(/\//g, ' '), decodeURIComponent(r)].join('/')); } history.replaceState(null, '', location.pathname + '#itinerario'); return vai(IT, false, false); }
    let h = decodeURIComponent(location.hash.slice(1)), m = new URLSearchParams(location.search).get('mappa'), t = /\/tutto$/.test(h); h = h.replace(/\/tutto$/, '').replace(/^\//, '');
    const chi = m === 'supporto' ? 'sup' : m && m !== 'insieme' ? d.gruppi.find(g => g.mappa === m)?.codice : null; if (/^[A-W](\d|$)/.test(h)) h = (chi || 'inf') + ':' + h; else if (!h && chi && DISC[chi]) h = chi;
    if (!valido(h) && p.ritirati && h in p.ritirati) { tolto = !p.ritirati[h]; h = p.ritirati[h] || h.slice(0, 3); } while (h && !valido(h)) h = h.includes('.') ? h.slice(0, h.lastIndexOf('.')) : h.length > 5 ? h.slice(0, 5) : h.length > 3 ? h.slice(0, 3) : '';
    const giusto = location.pathname + (h ? '#' + h + (t && N[h] ? '/tutto' : '') : ''); if (giusto !== location.pathname + location.search + location.hash) history.replaceState(null, '', giusto); vai(h, t, false);
    if (tolto) $('#scheda').insertAdjacentHTML('afterbegin', '<p class="n">L\'argomento che cercavi non fa più parte della mappa: riguardava come insegnare, e il progetto raccoglie solo conoscenze.</p>');
  }
  document.addEventListener('click', e => {
    const q = s => e.target.closest(s); let b;
    if (b = q('[data-pari]')) return pari(b); if (b = q('[data-altri]')) { aperti.add(b.dataset.altri); const k = piano.scrollLeft, y = piano.scrollTop; const s = aperti; disegna(); piano.scrollLeft = k; piano.scrollTop = y; return; }
    if (b = q('[data-metti]')) { const x = b.dataset.metti, k = I.ha(x); k ? I.togli(x) : I.aggiungi(x); if (F !== IT) I.zitto(); const l = piano.scrollLeft, y = piano.scrollTop; disegna(); piano.scrollLeft = l; piano.scrollTop = y; $(`.piu[data-metti="${x}"]`)?.focus({ preventScroll: true }); return; }
    if (b = q('[data-it]')) return gesto(b.dataset.it, b.dataset.n); if (b = q('[data-meta]')) { const x = b.dataset.meta; if (I.it().passi.length) metaScelta = x; else I.parti(x); return disegna(); }
    if (b = q('[data-esempio]')) return void fetch(`itinerari/${b.dataset.esempio}.json`).then(r => r.ok ? r.text() : Promise.reject()).then(leggi, () => {});
    if (b = q('[data-tutto]')) return vai(F, b.dataset.tutto === '1'); if (b = q('[data-vai]')) return vai(b.dataset.vai); if (q('#caso')) return vai(d.nodi[Math.random() * d.nodi.length | 0].id);
    if (b = q('.c')) { const x = b.dataset.x; if (x === F && N[x]) return; if (tocco && scelto !== x) { scelto = x; accendi(x); return; } return vai(x); }
    if (!q('.campo')) chiudi(); if (scelto && !q('#frase')) { scelto = null; accendi(null); }
  });
  let tocco = false; addEventListener('pointerdown', e => tocco = e.pointerType === 'touch', true);
  piano.addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const b = e.target.closest('.c'); accendi(b && b.dataset.x !== F ? b.dataset.x : null); });
  piano.addEventListener('pointerleave', () => { if (!tocco) accendi(null); }); piano.addEventListener('focusin', e => { const b = e.target.closest('.c'); if (b && !tocco) accendi(b.dataset.x !== F ? b.dataset.x : null); });
  addEventListener('keydown', e => { if (e.target.matches('input,textarea,select')) return; if (e.key === 'Escape') { if ($('#pari')) chiudi(); else if (F) vai(tutto ? F : PADRE[F] || ''); } });
  addEventListener('popstate', daIndirizzo); addEventListener('hashchange', daIndirizzo); let att, largo = stretto(); addEventListener('resize', () => { clearTimeout(att); att = setTimeout(() => { if (largo !== stretto()) { largo = stretto(); disegna(); } else { misura(); fili(); } }, 120); });

  // ---------- cercare
  const piatto = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(), indice = [...Object.keys(DISC), ...Object.keys(AREA), ...d.nodi.map(n => n.id)].map(x => [x, piatto(nomeSolo(x))]); const cerca = $('#cerca'), sug = $('#sug');
  function trova(s) {
    const q = piatto(s.trim()); if (q.length < 2) return []; const w = q.split(/\s+/), r = []; for (const [x, t] of indice) { if (!w.every(z => t.includes(z)) && x.toLowerCase() !== q && x.slice(4).toLowerCase() !== q) continue; r.push([x, (t === q ? 0 : t.startsWith(q) ? 1 : w.every(z => (' ' + t).includes(' ' + z)) ? 2 : 3) + (N[x] ? .5 : 0) + t.length / 500]); }
    return r.sort((a, b) => a[1] - b[1]).slice(0, 60).map(x => x[0]);
  }
  const voci = (L, dato) => L.slice(0, 40).map((x, i) => `<button ${dato}="${x}" ${i ? '' : 'class="su"'}>${esc(nomeSolo(x))}<small>${esc(x.length > 3 ? su(x).slice(0, -1).map(nomeSolo).slice(0, 2).join(', ') : 'disciplina')}</small></button>`).join('') || '<small style="padding:8px 10px">Nessun argomento con queste parole.</small>';
  // dentro le spiegazioni: si scaricano solo i pezzi di indice con le iniziali delle parole cercate (cerca/fr.json), poi i testi dei risultati mostrati
  const PEZZI = {}, pezzo = f => PEZZI[f] ??= fetch(`cerca/${f}.json`).then(r => { if (r.ok) return r.json(); if (r.status === 404) return {}; throw 0; }).catch(() => { delete PEZZI[f]; return null; });
  async function trovaTesti(s) {
    const w = (piatto(s).match(/[\p{L}\p{N}]+/gu) || []).filter(z => z.length > 2); if (!w.length) return [];
    const I = await Promise.all(w.map(z => pezzo(/^[a-z0-9]{2}/.test(z) ? z.slice(0, 2) : '_'))); if (I.includes(null)) return null;
    let voti; w.forEach((z, k) => { const m = new Map(); for (const p in I[k]) if (p.startsWith(z)) for (const n of I[k][p]) m.set(n, Math.max(m.get(n) || 0, z.length / p.length)); voti = voti ? new Map([...voti].filter(([n]) => m.has(n)).map(([n, v]) => [n, v + m.get(n)])) : m; });
    return [...voti].sort((a, b) => b[1] - a[1] || a[0] - b[0]).map(([n]) => d.nodi[n].id);
  }
  // la frase che contiene la parola, con la parola in evidenza; la lunghezza cambia togliendo gli accenti, quindi si confronta lettera per lettera
  function frammento(t, s) {
    const w = (piatto(s).match(/[\p{L}\p{N}]+/gu) || []).filter(z => z.length > 2); let q = '', pos = []; [...t].reduce((i, c) => { for (const z of piatto(c)) { q += z; pos.push(i); } return i + c.length; }, 0); pos.push(t.length);
    const S = []; for (const z of w) for (let i = -1; (i = q.indexOf(z, i + 1)) >= 0;) if (!i || !/[\p{L}\p{N}]/u.test(q[i - 1])) S.push([pos[i], pos[i + z.length]]); S.sort((a, b) => a[0] - b[0]); if (!S.length) return esc(t.slice(0, 120));
    let da = Math.max(...['. ', '? ', '! '].map(x => t.lastIndexOf(x, S[0][0]) + 2).filter(i => i > 1), 0), a = t.slice(S[0][1]).search(/[.?!](\s|$)/); a = a < 0 ? t.length : S[0][1] + a + 1;
    if (S[0][0] - da > 70) da = t.indexOf(' ', S[0][0] - 60) + 1; if (a - da > 170) a = Math.max(S[0][1], t.lastIndexOf(' ', da + 165));
    let h = da && !/[.?!] $/.test(t.slice(0, da)) ? '… ' : '', i = da; for (const [x, y] of S) if (x >= i && y <= a) { h += esc(t.slice(i, x)) + '<mark>' + esc(t.slice(x, y)) + '</mark>'; i = y; }
    return h + esc(t.slice(i, a)) + (a < t.length && !/[.?!]$/.test(t.slice(0, a)) ? ' …' : '');
  }
  let giro = 0, attesa;
  async function anche(s, gia, quanti = 8) {
    const io = giro, vivo = () => io === giro && sug.querySelector('#testi'); let L = await trovaTesti(s); if (!vivo()) return;
    if (!L) { $('#testi').innerHTML = '<small class="n">Non riesco a cercare nelle spiegazioni: manca la connessione?</small>'; return; }
    L = L.filter(x => !gia.has(x)); const M = L.slice(0, quanti), T = Object.assign({}, ...await Promise.all([...new Set(M.map(x => `${cod(x)}-${x[4]}`))].map(f => pezzo('testi/' + f)))); if (!vivo()) return;
    $('#testi').innerHTML = L.length ? `<b class="t">Nelle spiegazioni (${L.length})</b>` + M.map(x => `<button data-vai="${x}">${esc(nomeSolo(x))}<small>${esc(DISC[cod(x)].nome)}</small><q>${frammento(T[x] || '', s)}</q></button>`).join('') + (L.length > quanti ? `<button id="ancora">Mostra altri ${Math.min(20, L.length - quanti)}</button>` : '') : gia.size ? '' : '<small class="n">Nemmeno nelle spiegazioni.</small>';
    const b = $('#ancora'); if (b) b.onclick = e => { e.stopPropagation(); anche(s, gia, quanti + 20); };
  }
  cerca.oninput = () => {
    const s = cerca.value, q = piatto(s.trim()); giro++; clearTimeout(attesa); if (q.length < 2) { sug.innerHTML = ''; return; }
    const L = trova(s); sug.innerHTML = voci(L, 'data-vai') + (q.length > 2 ? '<div id="testi" aria-live="polite"></div>' : ''); if (q.length > 2) attesa = setTimeout(() => anche(s, new Set(L)), 250);
  };
  cerca.onkeydown = e => { const L = [...sug.querySelectorAll('button')], i = L.findIndex(b => b.classList.contains('su')); if (e.key === 'Enter' && L[i]) { L[i].click(); cerca.blur(); cerca.value = ''; } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const j = Math.max(0, Math.min(L.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))); L[i]?.classList.remove('su'); L[j]?.classList.add('su'); L[j]?.scrollIntoView({ block: 'nearest' }); } else if (e.key === 'Escape') { sug.innerHTML = ''; } };
  window.Cammino = { I, N, PRE, DOPO, W: () => W, vai, FIGLI, PADRE, su }; daIndirizzo();
})();
