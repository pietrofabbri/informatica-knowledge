// Mappa complessiva: ruota delle discipline. Legge ../grafo-insieme.json (valida-mappa.py --insieme) e ../ponti.json (--ponti).
// Settori = aree (o rami, per l'area aperta); corde = collegamenti tra discipline diverse. I prerequisiti interni si vedono nelle mappe singole.
const $ = s => document.querySelector(s), esc = Mappe.esc, TAU = Math.PI * 2;
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const REL = { corrisponde: 'stesso tema', vicino: 'tema vicino', richiede: 'richiede', sostiene: 'aiuta a capire' };
let N = [], I = {}, AR = {}, DISC = [], RAMI = {}, coppie = [], ganci = [];
let f = { t: 'tutto' }, sopra = null, via = null;      // f: tutto | disc | area | ramo | coppia (due chiavi)
const col = c => `var(--c-${c})`, cod = k => k.slice(0, 3), corto = k => k.slice(4);
const areaDi = id => id.match(/^[a-z]{3}:[A-W]/)[0], ramoDi = id => id.match(/^[a-z]{3}:[A-W]\d+/)?.[0];
const link = id => { const m = DISC.find(d => d.c === cod(id)); return `../${Mappe.url(m.mappa)}#${corto(id)}`; };
const isSup = c => !!DISC.find(d => d.c === c)?.fam;
const breve = t => t.replace('Studi c', 'C').replace('Lingue s', 'S').replace('Fisica e astronomia', 'Fisica').replace('Geografia, Terra, clima', 'Geografia').replace('Tecnica e vita pratica', 'Tecnica').replace('Diritto e politica', 'Diritto').replace('Scuola e pedagogia', 'Pedagogia').replace('Arte e immagine', 'Arte').replace('Musica, danza, teatro', 'Musica');
const it = n => n.toLocaleString('it'), plur = (n, a, b) => `${it(n)} ${n === 1 ? a : b}`;

function prepara(d) {
  N = d.nodi; N.forEach(n => { I[n.id] = n; n.ramo = ramoDi(n.id); n.vic = []; });
  N.forEach(n => n.prereq_espansi.forEach(p => { n.vic.push([p, 'prima']); I[p].vic.push([n.id, 'dopo']); }));
  d.gruppi.forEach(g => { if (g.supporto) document.documentElement.style.setProperty(`--c-${g.codice}`, `var(--c-x${g.famiglia.slice(0, 2)})`); DISC.push({ c: g.codice, nome: g.nome, mappa: g.mappa, fam: g.famiglia, aree: Object.keys(g.aree) }); Object.entries(g.aree).forEach(([a, t]) => AR[a] = { id: a, nome: t, n: 0, rami: [] }); });
  N.forEach(n => { AR[n.area].n++; if (!RAMI[n.ramo]) { RAMI[n.ramo] = { id: n.ramo, nome: d.rami[n.ramo], n: 0 }; AR[n.area].rami.push(n.ramo); } RAMI[n.ramo].n++; });
  coppie = Mappe.ponti.map(x => ({ a: x.da, b: x.a, tipo: x.tipo })); coppie.forEach(p => { I[p.a].vic.push([p.b, p.tipo]); I[p.b].vic.push([p.a, p.tipo === 'richiede' ? 'dopo' : p.tipo === 'sostiene' ? 'sorretto' : p.tipo]); });
  Object.values(Mappe.info).filter(m => m.stato === 'prevista').forEach(m => DISC.push({ c: m.codice, nome: m.nome, prevista: true, aree: [] }));
  const pr = new Set(DISC.filter(x => x.prevista).map(x => x.c)); N.forEach(n => n.agganci.filter(c => pr.has(c)).forEach(c => ganci.push({ a: n.id, b: c + ':', tipo: 'gancio' })));
}

// ---------- geometria ----------
let settori = {}, W, H, R, cx, cy;
// i saperi di supporto sono un settore solo ciascuno (chiave "med:"), finché non li si apre
const chiusa = c => isSup(c) && !(f.id && cod(f.id) === c);
const chiave = id => { if (corto(id) === '') return id; if (chiusa(cod(id))) return cod(id) + ':'; const a = areaDi(id); return (f.t === 'area' && f.id === a) || (f.t === 'ramo' && areaDi(f.id) === a) ? ramoDi(id) : a; };
function disponi() {
  const voci = [], aperta = f.t === 'area' ? f.id : f.t === 'ramo' ? areaDi(f.id) : null;
  DISC.forEach(d => { if (d.prevista) voci.push({ k: d.c + ':', d, p: 13 }); else if (chiusa(d.c)) voci.push({ k: d.c + ':', d, p: 6 + .9 * Math.sqrt(d.aree.reduce((s, a) => s + AR[a].n, 0)) }); else d.aree.forEach(a => a === aperta ? AR[a].rami.forEach(r => voci.push({ k: r, d, p: 7 + Math.sqrt(RAMI[r].n) })) : voci.push({ k: a, d, p: Math.sqrt(AR[a].n) * (aperta ? .8 : 1) })); });
  const gapD = .045, gapS = .014, gap = .004, nS = DISC.filter(d => d.fam).length, tot = voci.reduce((s, v) => s + v.p, 0), util = TAU - gapD * (DISC.length - nS + (nS ? 1 : 0)) - gapS * Math.max(0, nS - 1) - gap * voci.length; let t = -Math.PI / 2, ult = null; settori = {};
  DISC.forEach(d => delete d.s);
  voci.forEach(v => { if (ult && ult !== v.d) t += ult.fam && v.d.fam ? gapS : gapD; const w = v.p / tot * util; settori[v.k] = { k: v.k, d: v.d, t0: t, t1: t + w, m: t + w / 2 }; (v.d.s ??= [t, 0])[1] = t + w; t += w + gap; ult = v.d; });
}
const P = (t, r) => [cx + Math.cos(t) * r, cy + Math.sin(t) * r], F = p => p.map(x => x.toFixed(1)).join(' ');
const fetta = (t0, t1, r0, r1) => { const g = t1 - t0 > Math.PI ? 1 : 0; return `M${F(P(t0, r1))}A${r1} ${r1} 0 ${g} 1 ${F(P(t1, r1))}L${F(P(t1, r0))}A${r0} ${r0} 0 ${g} 0 ${F(P(t0, r0))}Z`; };
const nomeK = k => corto(k) === '' ? DISC.find(d => d.c === cod(k)).nome : AR[k] ? AR[k].nome : RAMI[k].nome;
const dentro = (id, x = f) => x.t === 'tutto' || (x.t === 'disc' ? cod(id) === x.id : x.t === 'area' ? (corto(id) !== '' && areaDi(id) === x.id) : x.t === 'ramo' ? (corto(id) !== '' && ramoDi(id) === x.id) : false);
const tocca = (p, x = f) => x.t === 'coppia' ? [[x.a, x.b], [x.b, x.a]].some(([u, v]) => sta(p.a, u) && sta(p.b, v)) : dentro(p.a, x) || dentro(p.b, x);
const sta = (id, k) => k.length === 3 ? cod(id) === k : corto(k) === '' ? id === k || isSup(cod(k)) && cod(id) === cod(k) : id === k || (AR[k] ? corto(id) !== '' && areaDi(id) === k : corto(id) !== '' && ramoDi(id) === k);

function disegna() {
  document.querySelectorAll('#viste button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.vista === 'temi') === (f.t === 'temi'))); $('#comeR').hidden = f.t === 'temi'; $('#comeT').hidden = f.t !== 'temi';
  if (f.t === 'temi') return disegnaTemi();
  const el = $('#ruota'), b = el.getBoundingClientRect(); W = b.width; H = b.height; const mob = W < 700; cx = W / 2; cy = H / 2; R = Math.min(W / 2 - (mob ? 34 : 150), H / 2 - (mob ? 34 : 138)); R = Math.max(R, 110);
  disponi(); const m = new Map(), agg = p => { const [u, v] = [chiave(p.a), chiave(p.b)].sort(), k = u + '>' + v + (p.tipo === 'gancio' ? '*' : ''); m.has(k) ? m.get(k).n++ : m.set(k, { u, v, n: 1, g: p.tipo === 'gancio', acceso: false }); if (!m.get(k).acceso && tocca(p)) m.get(k).acceso = true; };
  coppie.forEach(agg); ganci.forEach(agg);
  const ri = R - 17; let h = '';
  const corda = (u, v, r) => { const A = settori[u], B = settori[v], d = Math.abs(((A.m - B.m + Math.PI) % TAU + TAU) % TAU - Math.PI), k = .75 * (1 - d / Math.PI) ** 1.4; return `M${F(P(A.m, r))}C${F(P(A.m, r * k))} ${F(P(B.m, r * k))} ${F(P(B.m, r))}`; };
  [...m.values()].sort((a, b) => a.acceso - b.acceso || b.g - a.g || a.n - b.n).forEach(c => {
    const s = Math.min(13, c.g ? .6 + .42 * Math.sqrt(c.n) : 1.1 + 1.15 * Math.sqrt(c.n)), d = corda(c.u, c.v, ri - 3), su = sopra && (sopra === c.u || sopra === c.v || settori[c.u].d.c === sopra || settori[c.v].d.c === sopra), on = sopra ? su : c.acceso;
    // colore: la disciplina da cui si guarda; altrimenti quella che arriva "dopo" nel progetto (i saperi di supporto prendono il colore di chi sostengono)
    const alt = f.t !== 'tutto' && f.t !== 'coppia' ? (dentro(c.u) ? c.v : c.u) : [c.u, c.v].sort((x, y) => isSup(cod(x)) - isSup(cod(y)) || DISC.indexOf(settori[y].d) - DISC.indexOf(settori[x].d))[0];
    h += `<path class="corda" d="${d}" stroke="${on && !via ? col(cod(alt)) : 'var(--corda)'}" stroke-width="${s.toFixed(1)}" stroke-opacity="${via ? .07 : on ? (c.g ? .45 : f.t === 'tutto' && !sopra ? Math.min(.85, .16 + .17 * Math.sqrt(c.n)) : .72) : .08}" ${c.g ? 'stroke-dasharray="2 4"' : ''}/>`;
    if (!via && on) h += `<path class="presa" d="${d}" stroke-width="${Math.max(s, 9).toFixed(1)}" data-u="${c.u}" data-v="${c.v}" data-n="${c.n}" data-g="${+c.g}"/>`;
  });
  if (via && via.length) { const pt = via.map(s => P(settori[chiave(s.id)].m + (parseInt(s.id.slice(5)) % 5 - 2) * .004, ri - 4)); for (let i = 1; i < via.length; i++) { const u = chiave(via[i - 1].id), v = chiave(via[i].id); if (u !== v) h += `<path class="corda" d="${corda(u, v, ri - 4)}" stroke="var(--tx)" stroke-width="2.5"/>`; } pt.forEach((p, i) => h += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i && i < pt.length - 1 ? 4 : 6}" fill="${col(cod(via[i].id))}" stroke="var(--bg)" stroke-width="2"/>`); }
  const attivi = new Set(); [...m.values()].forEach(c => { if (c.acceso) { attivi.add(c.u); attivi.add(c.v); } });
  const occ = []; let testo = '';
  Object.values(settori).forEach(s => {
    const vuoto = s.d.prevista, on = via ? via.some(x => chiave(x.id) === s.k) : f.t === 'tutto' || attivi.has(s.k) || (corto(s.k) ? dentro(s.k + (AR[s.k] ? '0.0' : '.0')) : dentro(s.k));
    h += `<path class="arco ${on ? '' : 'spento'}" d="${fetta(s.t0, s.t1, R - 14, R)}" fill="${vuoto ? 'var(--bg)' : col(s.d.c)}" ${vuoto ? `stroke="${col(s.d.c)}" stroke-width="2"` : ''} data-k="${s.k}"/>`;
    if (!mob && !vuoto && on) {   // etichette radiali: saltate se troppo fitte
      const passo = 12.5 / R, prec = occ[occ.length - 1]; if (prec !== undefined && s.m - prec < passo) return; occ.push(s.m);
      const sin = Math.cos(s.m) < 0, [x, y] = P(s.m, R + 7), g = s.m * 180 / Math.PI + (sin ? 180 : 0), tx = corto(s.k) ? nomeK(s.k) : breve(s.d.nome); testo += `<text data-k="${s.k}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)})" text-anchor="${sin ? 'end' : 'start'}" dy=".35em">${esc(tx.length > 25 ? tx.slice(0, 24) + '…' : tx)}</text>`;
    }
  });
  // nomi delle discipline: dentro la ruota, lungo l'arco
  const nomi = [], nomeB = d => mob || d.fam ? breve(d.nome) : d.nome;
  DISC.forEach(d => { const a = (d.s[0] + d.s[1]) / 2; if (d.prevista && !mob) { const sin = Math.cos(a) < 0, [x, y] = P(a, R + 9); testo += `<text class="d" data-d="${d.c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 180 / Math.PI + (sin ? 180 : 0)).toFixed(1)})" text-anchor="${sin ? 'end' : 'start'}" dy=".35em">${esc(d.nome)}</text>`; return; }
    if (d.fam && (mob || chiusa(d.c))) return; const lar = nomeB(d).length * (mob ? 6.9 : d.fam ? 6.6 : 8.4), alt = mob ? 15 : 19; let x, y, q;   // se il nome tocca un altro nome, scende verso il centro
    for (let g = 0; g < 7; g++) { [x, y] = P(a, d.prevista ? R + 12 : R - 40 - g * 15); const x0 = Math.cos(a) < -.15 ? x : Math.cos(a) > .15 ? x - lar : x - lar / 2; q = [x0, y - alt / 2, x0 + lar, y + alt / 2]; if (!nomi.some(o => q[0] < o[2] && q[2] > o[0] && q[1] < o[3] && q[3] > o[1])) break; } nomi.push(q);
    const sin = Math.cos(a) < -.15, des = Math.cos(a) > .15; testo += `<text class="d ${d.fam ? 'pic' : ''}" data-d="${d.c}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${d.prevista ? (sin ? 'end' : des ? 'start' : 'middle') : sin ? 'start' : des ? 'end' : 'middle'}" dy=".35em" style="paint-order:stroke;stroke:var(--bg);stroke-width:5px;stroke-linejoin:round">${esc(nomeB(d))}</text>`; });
  el.setAttribute('viewBox', `0 0 ${W} ${H}`); el.innerHTML = h + testo;
}

// ---------- strada più breve (in ampiezza) fra due argomenti: prerequisiti in entrambi i versi e collegamenti ----------
function strada(a, b) {
  const da = new Map([[a, null]]); let fr = [a];
  while (fr.length && !da.has(b)) { const nu = []; for (const x of fr) for (const [y, r] of I[x].vic) if (!da.has(y)) { da.set(y, [x, r]); nu.push(y); } fr = nu; }
  if (!da.has(b)) return []; const o = []; for (let x = b; x; x = da.get(x)?.[0]) o.unshift({ id: x, r: da.get(x)?.[1] }); return o;
}
const FR = { prima: 'prerequisito di quello sopra', dopo: 'si apre dopo quello sopra', corrisponde: 'stesso tema, altra disciplina', vicino: 'tema vicino, altra disciplina', richiede: 'prerequisito in un\'altra disciplina', sostiene: 'quello sopra aiuta a capirlo', sorretto: 'sapere di supporto per quello sopra' };
const scelti = { da: null, a: null };
function mostraVia() {
  if (!scelti.da || !scelti.a) return; via = strada(scelti.da, scelti.a); f = { t: 'tutto' }; $('#via0').hidden = false;
  $('#via').innerHTML = via.length ? `<p class="nota">${plur(via.length - 1, 'passo', 'passi')}. È una delle strade più brevi, non un ordine di studio.</p><ol class="via">${via.map(s => `<li><i class="pt" style="background:${col(cod(s.id))}"></i>${s.r ? `<small>${FR[s.r]}</small>` : ''}<a href="${link(s.id)}">${esc(I[s.id].titolo)}</a> <small style="display:inline">${esc(DISC.find(d => d.c === cod(s.id)).nome)} ${corto(s.id)}</small></li>`).join('')}</ol>` : '<p class="nota">Nessuna strada: i due argomenti non sono collegati.</p>';
  disegna(); pannello(); history.replaceState(null, '', `#via/${scelti.da}/${scelti.a}`);
}
const togliVia = () => { via = null; scelti.da = scelti.a = null; $('#da').value = $('#a').value = ''; $('#via').innerHTML = ''; $('#via0').hidden = true; };
['da', 'a'].forEach(k => {
  const c = $('#' + k), s = c.nextElementSibling; let sel = 0;
  const pre = id => { scelti[k] = id; c.value = I[id].titolo; s.innerHTML = ''; mostraVia(); };
  c.addEventListener('input', () => { scelti[k] = null; sel = 0; const q = norm(c.value.trim()); s.innerHTML = q.length < 2 ? '' : N.filter(n => norm(n.titolo).includes(q) || norm(n.id) === q || norm(corto(n.id)) === q).sort((x, y) => norm(y.titolo).startsWith(q) - norm(x.titolo).startsWith(q) || x.titolo.length - y.titolo.length).slice(0, 12).map((n, i) => `<button data-i="${n.id}" class="${i ? '' : 'su'}"><i class="pt" style="background:${col(cod(n.id))}"></i> ${esc(n.titolo)}</button>`).join(''); });
  c.addEventListener('keydown', e => { const b = [...s.children]; if (e.key === 'Escape') s.innerHTML = ''; if (!b.length) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); b[sel].className = ''; sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + b.length) % b.length; b[sel].className = 'su'; b[sel].scrollIntoView({ block: 'nearest' }); } if (e.key === 'Enter') pre(b[sel].dataset.i); });
  c.addEventListener('blur', () => setTimeout(() => s.innerHTML = '', 180)); s.addEventListener('pointerdown', e => { const b = e.target.closest('[data-i]'); if (b) { e.preventDefault(); pre(b.dataset.i); } });
});
$('#caso').onclick = () => { const x = () => N[Math.floor(Math.random() * N.length)]; let a = x(), b = x(); while (cod(b.id) === cod(a.id)) b = x(); scelti.da = a.id; scelti.a = b.id; $('#da').value = a.titolo; $('#a').value = b.titolo; mostraVia(); };
$('#via0').onclick = () => { togliVia(); vai({ t: 'tutto' }); };

// ---------- pannello ----------
const dest = []; const az = x => dest.push(x) - 1;
const punto = c => { const v = DISC.find(d => d.c === c)?.prevista; return `<i class="pt ${v ? 'vuoto' : ''}" style="background:${col(c)};border-color:${col(c)}"></i>`; };
const voce = id => `<a href="${link(id)}">${punto(cod(id))}<span class="id">${corto(id)}</span>${esc(I[id].titolo)}</a>`;
const elenco = L => L.map(p => p.tipo === 'gancio' ? `<div class="cp">${voce(p.a)}</div>` : `<div class="cp">${voce(p.a)}${voce(p.b)}<small>${REL[p.tipo]}</small></div>`).join('');
const conta = (L, k) => { const o = {}; L.forEach(p => { const x = k(p); if (x) o[x] = (o[x] || 0) + 1; }); return Object.entries(o).sort((a, b) => b[1] - a[1]); };
const righe = (E, dst) => { const m = Math.max(...E.map(e => e[1])); return E.map(([k, n]) => `<button class="v" data-z="${az(dst(k))}">${punto(cod(k))}<span>${esc(nomeK(k))}</span><span class="n">${n}</span><span class="b" style="width:${n / m * 100}%"></span></button>`).join(''); };
function pannello() {
  dest.length = 0; const g = [{ t: 'tutto' }]; if (f.t === 'disc') g.push(f); if (f.t === 'area') g.push({ t: 'disc', id: cod(f.id) }, f); if (f.t === 'ramo') g.push({ t: 'disc', id: cod(f.id) }, { t: 'area', id: areaDi(f.id) }, f); if (f.t === 'coppia') g.push(f); if (f.t === 'temi') { g[0] = { t: 'temi' }; if (f.d || f.id) g.push(f); }
  const nm = x => x.t === 'temi' ? (x.id ? I[x.id].titolo : x.d ? nomeD(x.d) : 'Temi comuni') : x.t === 'tutto' ? 'Tutte le discipline' : x.t === 'disc' ? DISC.find(d => d.c === x.id).nome : x.t === 'coppia' ? [x.a, x.b].map(k => k.length === 3 ? DISC.find(d => d.c === k).nome : nomeK(k)).join(' e ') : nomeK(x.id);
  $('#bric').innerHTML = g.map((x, i) => i === g.length - 1 ? (i ? `<span aria-current="page">${esc(nm(x))}</span>` : '') : `<button data-z="${az(x)}">${esc(nm(x))}</button><span>›</span>`).join('');
  if (f.t === 'temi') { $('#corpo').innerHTML = pannelloTemi(); return; }
  let h = ''; const L = coppie.filter(p => tocca(p)), G = ganci.filter(p => tocca(p));
  if (f.t === 'tutto') {
    const n = (a, b) => [...coppie, ...ganci].filter(p => (cod(p.a) === a && cod(p.b) === b) || (cod(p.a) === b && cod(p.b) === a)).length, att = DISC.filter(d => !d.prevista && !d.fam);
    h = `<h3>Quanti collegamenti</h3><div style="overflow-x:auto"><table><thead><tr><th></th>${att.map(d => `<th><abbr title="${esc(d.nome)}" style="text-decoration:none">${d.c}</abbr></th>`).join('')}</tr></thead><tbody>${DISC.slice(1).map(d => `<tr><th>${punto(d.c)} <button data-z="${az({ t: 'disc', id: d.c })}">${esc(breve(d.nome))}</button></th>${att.map(e => { const k = DISC.indexOf(e) < DISC.indexOf(d) || d.fam ? n(d.c, e.c) : 0; return `<td>${k ? `<button data-z="${az({ t: 'coppia', a: d.c, b: e.c })}">${k}</button>` : ''}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>
      ${ganci.length ? `<p class="nota" style="margin-top:8px">Punto pieno: collegamenti fra argomenti precisi. Punto vuoto: disciplina ancora senza mappa, argomenti da collegare.</p>` : ''}
      <h3>Temi che uniscono più discipline</h3><p class="nota">Buoni punti di partenza per passare da una disciplina all'altra.</p>${calcolaTemi().slice(0, 12).map(rigaTema).join('')}<p><button class="bt" data-z="${az({ t: 'temi' })}">Vedili tutti nel grafico</button></p>`;
  } else {
    const d = f.t === 'disc' ? DISC.find(x => x.c === f.id) : null, altro = p => dentro(p.a) ? p.b : p.a, kA = id => corto(id) ? areaDi(id) : id;
    h = `<h2>${esc(nm(f))}</h2>` + (d?.prevista ? `<p class="nota">Non ha ancora una mappa. ${plur(G.length, 'argomento la aspetta', 'argomenti la aspettano')}.</p>` : f.t === 'coppia' ? `<p class="nota">${L.length ? plur(L.length, 'collegamento', 'collegamenti') : plur(G.length, 'argomento da collegare', 'argomenti da collegare')}.</p>` : `<p class="nota">${plur(N.filter(n => dentro(n.id)).length, 'argomento', 'argomenti')}, ${plur(L.length, 'collegamento', 'collegamenti')} con altre discipline${G.length ? `, ${it(G.length)} da fare` : ''}.${d ? ` <a href="../${Mappe.url(d.mappa)}">Apri la mappa</a>` : ''}</p>`);
    if (f.t !== 'coppia' && !d?.prevista) {
      const mia = f.t === 'disc' ? kA : ramoDi, E = conta([...L, ...G], p => mia(dentro(p.a) ? p.a : p.b)), V = conta([...L, ...G], p => kA(altro(p)));
      if (f.t !== 'ramo' && E.length) h += `<h3>Da dove partono</h3>${righe(E.slice(0, 12), k => ({ t: f.t === 'disc' ? 'area' : 'ramo', id: k }))}`;
      if (V.length) h += `<h3>Dove portano</h3>${righe(V.slice(0, 12), k => corto(k) ? { t: 'area', id: k } : { t: 'disc', id: cod(k) })}`;
    }
    if (d?.prevista) h += `<h3>Da dove arrivano</h3>${righe(conta(G, p => areaDi(p.a)).slice(0, 12), k => ({ t: 'coppia', a: k, b: d.c + ':' }))}`;
    if (L.length && (f.t !== 'disc')) h += `<h3>Collegamenti</h3>${elenco(L)}`;
    if (G.length && (f.t === 'ramo' || f.t === 'coppia')) h += `<h3>Da collegare</h3>${elenco(G)}`;
    if (!L.length && !G.length) h += '<p class="nota">Nessun collegamento con altre discipline, per ora.</p>';
  }
  $('#corpo').innerHTML = h;
}
function vai(x) { f = x; sopra = null; if (via) togliVia(); $('#tip').style.display = 'none'; disegna(); pannello(); $('#pan').scrollTop = 0; history.replaceState(null, '', '#' + (x.t === 'tutto' ? '' : x.t === 'coppia' ? `${x.a}/${x.b}` : x.t === 'temi' ? 'temi' + (x.id || x.d ? '/' + (x.id || x.d) : '') : x.id)); }
$('#pan').addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b) vai(dest[+b.dataset.z]); });

// ---------- puntatore sulla ruota ----------
const rq = $('#ruota'), daK = k => corto(k) === '' ? { t: 'disc', id: cod(k) } : AR[k] ? { t: 'area', id: k } : { t: 'ramo', id: k };
rq.addEventListener('click', e => { if (f.t === 'temi') return; const s = e.target.dataset; if (s.k) vai(daK(s.k)); else if (s.d) vai({ t: 'disc', id: s.d }); else if (s.u) vai({ t: 'coppia', a: s.u, b: s.v }); else if (e.target === rq && f.t !== 'tutto') vai({ t: 'tutto' }); });
rq.addEventListener('pointermove', e => {
  if (f.t === 'temi') return;
  const s = e.target.dataset, t = $('#tip'), n = e.pointerType === 'touch' ? null : s.k || s.d || null; let h = '';
  if (s.k) h = `<b>${esc(nomeK(s.k))}</b><small>${esc(DISC.find(d => d.c === cod(s.k)).nome)}${AR[s.k] || isSup(cod(s.k)) ? ` · ${it(AR[s.k] ? AR[s.k].n : N.filter(n => cod(n.id) === cod(s.k)).length)} argomenti · ${[...coppie, ...ganci].filter(p => sta(p.a, s.k) || sta(p.b, s.k)).length} collegamenti` : ''}</small>`;
  else if (s.u) h = `<b>${esc(nomeK(s.u))}</b> e <b>${esc(nomeK(s.v))}</b><small>${+s.g ? plur(+s.n, 'argomento da collegare', 'argomenti da collegare') : plur(+s.n, 'collegamento', 'collegamenti')}. Clic per l'elenco</small>`;
  if (!via && f.t === 'tutto' && n !== sopra) { sopra = n; disegna(); }
  t.style.display = h && e.pointerType !== 'touch' ? 'block' : 'none'; if (h) { t.innerHTML = h; t.style.left = Math.min(e.clientX + 14, innerWidth - t.offsetWidth - 8) + 'px'; t.style.top = Math.min(e.clientY + 14, innerHeight - t.offsetHeight - 8) + 'px'; }
});
rq.addEventListener('pointerleave', () => { $('#tip').style.display = 'none'; if (f.t === 'temi') return raggi(f.id && postoT.find(x => x.t.id === f.id)); if (sopra) { sopra = null; disegna(); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && !e.target.matches('input')) vai(f.t === 'temi' ? { t: 'temi' } : f.t === 'ramo' ? { t: 'area', id: areaDi(f.id) } : f.t === 'area' ? { t: 'disc', id: cod(f.id) } : { t: 'tutto' }); });

function daHash() {
  const [a, b, c] = decodeURIComponent(location.hash.slice(1)).split('/'), ok = k => DISC.some(d => d.c === k || d.c + ':' === k) || AR[k] || RAMI[k];
  if (a === 'via' && I[b] && I[c]) { scelti.da = b; scelti.a = c; $('#da').value = I[b].titolo; $('#a').value = I[c].titolo; $('#boxVia').open = true; return mostraVia(); }
  if (a === 'temi') { const t = I[b] && temaDi(b); if (t && t.nd < minD) minD = Math.max(3, t.nd); return vai({ t: 'temi', id: t ? t.id : null, d: ORD.includes(b) ? b : null }); }
  vai(b && ok(a) && ok(b) ? { t: 'coppia', a, b } : AR[a] ? { t: 'area', id: a } : RAMI[a] ? { t: 'ramo', id: a } : DISC.some(d => d.c === a) ? { t: 'disc', id: a } : { t: 'tutto' });
}
Mappe.carica('../').then(d => {
  prepara(d); Mappe.scelta($('#scelta'), './', '../'); const k = DISC.filter(x => !x.prevista && !x.fam).length, ks = DISC.filter(x => x.fam).length;
  $('#info').innerHTML = `${it(N.length)} argomenti in ${k} discipline principali e ${ks} di supporto, ${it(coppie.length)} collegamenti tra una e l'altra. <a href="../atlante/?mappa=insieme">Vedi in 3D</a>`;
  daHash(); addEventListener('hashchange', daHash); new ResizeObserver(disegna).observe(rq);
}).catch(e => { console.error(e); $('#info').textContent = 'Non riesco a caricare i dati della mappa. Ricarica la pagina.'; });
