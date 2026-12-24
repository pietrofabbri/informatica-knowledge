// Vista "Temi comuni" della mappa complessiva: mette in evidenza i collegamenti tra discipline.
// Un tema = argomenti legati da "stesso tema" (≈) in mappe diverse, o un argomento solo che ha collegamenti con altre mappe.
// Conta quante discipline con una mappa propria tocca: i saperi di supporto si vedono, uno spicchio per famiglia, ma non entrano nel conto.
// Distanza dal centro = numero di discipline; direzione = verso le discipline che tocca di più; spicchi = quali discipline.
let temi = null, minD = 4, postoT = [];
const ORD = ['inf', 'log', 'fil', 'psi', 'con', 'sin', 'san', 'cla', 'lin', 'xar', 'xso', 'xsc'];   // vicine quelle che hanno più in comune
const FAMC = { scienze: 'xsc', societa: 'xso', arti: 'xar' }, codT = x => { const d = DISC.find(d => d.c === cod(x)); return d.fam ? FAMC[d.fam] : d.c; };   // codice del settore: la disciplina, o la famiglia per i saperi di supporto
const nomeD = c => c[0] === 'x' && c.length === 3 && Object.values(FAMC).includes(c) ? Mappe.FAMIGLIE[Object.keys(FAMC).find(k => FAMC[k] === c)][0] : DISC.find(d => d.c === c).nome;

function calcolaTemi() {
  if (temi) return temi;
  const pa = {}, r = x => { pa[x] ??= x; while (pa[x] !== x) x = pa[x] = pa[pa[x]]; return x; };
  coppie.forEach(p => p.tipo === 'corrisponde' ? pa[r(p.a)] = r(p.b) : (r(p.a), r(p.b)));
  const T = {}; Object.keys(pa).forEach(x => (T[r(x)] ??= { nodi: [], leg: [] }).nodi.push(x));
  coppie.forEach(p => { const a = r(p.a), b = r(p.b); T[a].leg.push(p); if (b !== a) T[b].leg.push(p); });
  const n = {}; coppie.forEach(p => { n[p.a] = (n[p.a] || 0) + 1; n[p.b] = (n[p.b] || 0) + 1; });
  temi = Object.values(T).map(t => {
    const mio = new Set(t.nodi), peso = {}; t.nodi.sort((a, b) => n[b] - n[a] || a.localeCompare(b, 'it', { numeric: true })); t.nodi.forEach(x => peso[codT(x)] = (peso[codT(x)] || 0) + 2);
    t.vicini = [...new Set(t.leg.flatMap(p => [p.a, p.b]).filter(x => !mio.has(x)))]; t.vicini.forEach(x => peso[codT(x)] = (peso[codT(x)] || 0) + 1);
    t.id = t.nodi[0]; t.peso = peso; t.disc = ORD.filter(c => peso[c]); t.nd = t.disc.filter(c => c[0] !== 'x').length; return t;
  }).filter(t => t.nd > 1).sort((a, b) => b.nd - a.nd || b.leg.length - a.leg.length || a.id.localeCompare(b.id));
  return temi;
}
const temaDi = id => calcolaTemi().find(t => t.nodi.includes(id));

function disegnaTemi() {
  const el = $('#ruota'), b = el.getBoundingClientRect(); W = b.width; H = b.height; const mob = W < 700; cx = W / 2; cy = H / 2 + (mob ? 16 : 0); R = Math.max(110, Math.min(W / 2 - (mob ? 32 : 130), H / 2 - (mob ? 40 : 52)));
  const passo = TAU / ORD.length, ang = c => ORD.indexOf(c) * passo - Math.PI / 2, scelto = f.id && temaDi(f.id), L = calcolaTemi().filter(t => t.nd >= minD || t === scelto), Ri = R - 22;
  // fasce concentriche: al centro chi tocca più discipline; ogni fascia ha l'area che serve ai suoi temi
  const w = t => .55 + .3 * t.nd, tot = L.reduce((s, t) => s + (w(t) * 1.28) ** 2, 0), s = Math.min(mob ? 8 : 13, Ri * Math.sqrt((L.length > 600 ? .66 : mob ? .55 : .4) / tot)), fasce = [];
  let q = 0; for (let k = Math.max(...L.map(t => t.nd)); k > 1; k--) { const g = L.filter(t => t.nd === k); if (!g.length) continue; const a = g.reduce((x, t) => x + (w(t) * 1.28) ** 2, 0) / tot, r0 = Ri * Math.sqrt(q); q += a; fasce.push({ k, g, r0, r1: Ri * Math.sqrt(q) }); }
  const cella = s * w({ nd: fasce[0].k }) * 2 + 2, griglia = new Map(), kg = (x, y) => Math.floor(x / cella) + ',' + Math.floor(y / cella);
  const libero = (x, y, r) => { const i = Math.floor(x / cella), j = Math.floor(y / cella); for (let a = i - 1; a <= i + 1; a++) for (let c = j - 1; c <= j + 1; c++) for (const o of griglia.get(a + ',' + c) || []) if (Math.hypot(o.x - x, o.y - y) < o.r + r + 1) return false; return true; };
  postoT = [];
  if (!mob) fasce.forEach((z, i) => [-28, -9, 9, 28].forEach(d => { const o = { x: cx + d, y: cy - (z.r1 - (i === fasce.length - 1 ? 8 : 0)), r: 9 }; if (z.r1 > 40) (griglia.get(kg(o.x, o.y)) || griglia.set(kg(o.x, o.y), []).get(kg(o.x, o.y))).push(o); }));   // posto per le scritte delle fasce
  fasce.forEach(z => z.g.forEach(t => {
    const vx = t.disc.reduce((x, c) => x + t.peso[c] * Math.cos(ang(c)), 0), vy = t.disc.reduce((x, c) => x + t.peso[c] * Math.sin(ang(c)), 0), a0 = Math.atan2(vy, vx), r = s * w(t), da = Math.min(z.r0 + r, z.r1), a = Math.max(da, z.r1 - r * .8);
    let ok = null, primo = null;
    for (let j = 0; j < 400 && !ok; j++) for (let k = 0, m = Math.max(1, Math.ceil((a - da) / (r * .7))); k <= m && !ok; k++) {
      const rr = da + (a - da) * k / m, d = Math.ceil(j / 2) * (j % 2 ? 1 : -1) * .5 * r / Math.max(rr, r), x = cx + Math.cos(a0 + d) * rr, y = cy + Math.sin(a0 + d) * rr; if (Math.abs(d) > Math.PI) continue; primo ??= { x, y }; if (libero(x, y, r)) ok = { x, y };
    }
    const o = { t, ...(ok || primo), r }; (griglia.get(kg(o.x, o.y)) || griglia.set(kg(o.x, o.y), []).get(kg(o.x, o.y))).push(o); postoT.push(o);
  }));
  let h = '';
  fasce.forEach((z, i) => { if (i < fasce.length - 1) h += `<circle cx="${cx}" cy="${cy}" r="${z.r1.toFixed(1)}" fill="none" stroke="var(--line)"/>`; });
  ORD.forEach(c => { const m = ang(c), on = !f.d || f.d === c; h += `<path class="arco ${on ? '' : 'spento'}" d="${fetta(m - passo / 2 + .02, m + passo / 2 - .02, R - 12, R)}" fill="${col(c)}" data-dt="${c}"/>`; });
  h += '<g id="raggi"></g>';
  postoT.forEach((o, i) => {
    const d = o.t.disc, n = d.length, on = (!f.d || o.t.peso[f.d]) && (!f.id || f.id === o.t.id), r1 = o.r, r0 = o.r * .45;
    h += `<g data-t="${i}" class="tema" opacity="${on ? 1 : .13}"><circle cx="${o.x.toFixed(1)}" cy="${o.y.toFixed(1)}" r="${(r1 + .8).toFixed(1)}" fill="var(--bg)"/>${d.map((c, j) => { const g = TAU / n, t0 = ang(d[0]) + j * g, t1 = t0 + g - (n > 1 ? .12 : 0), v = (t, r) => `${(o.x + Math.cos(t) * r).toFixed(1)} ${(o.y + Math.sin(t) * r).toFixed(1)}`, gr = t1 - t0 > Math.PI ? 1 : 0; return `<path d="M${v(t0, r1)}A${r1.toFixed(1)} ${r1.toFixed(1)} 0 ${gr} 1 ${v(t1, r1)}L${v(t1, r0)}A${r0.toFixed(1)} ${r0.toFixed(1)} 0 ${gr} 0 ${v(t0, r0)}Z" fill="${col(c)}"/>`; }).join('')}</g>`;
  });
  // nomi: discipline fuori dal cerchio, numero di discipline sulle fasce, titoli dei temi che ci stanno
  const box = [], sta2 = (x, y, l, a) => { const q = [x - l / 2, y - a / 2, x + l / 2, y + a / 2]; if (box.some(o => q[0] < o[2] && q[2] > o[0] && q[1] < o[3] && q[3] > o[1])) return false; box.push(q); return true; };
  ORD.forEach(c => { const m = ang(c), [x, y] = P(m, R + (mob ? 7 : 12)), C = Math.cos(m), nm = nomeD(c), sp = !mob && nm.length > 14 ? nm.split(/ (?=\S+$)/) : [nm]; h += `<text class="d" data-dt="${c}" x="${x.toFixed(1)}" y="${(y + (sp.length > 1 && Math.abs(C) > .2 ? -8 : 0)).toFixed(1)}" text-anchor="${Math.abs(C) < .2 ? 'middle' : C < 0 ? 'end' : 'start'}" dy="${Math.sin(m) > .9 ? '.9em' : Math.sin(m) < -.9 ? '0' : '.35em'}">${mob ? c : sp.map((r, i) => `<tspan x="${x.toFixed(1)}" dy="${i ? '1.15em' : (Math.sin(m) < -.9 ? '0' : Math.sin(m) > .9 ? '.8em' : '.35em')}">${esc(r)}</tspan>`).join('')}</text>`; });
  fasce.forEach(z => { const y = cy - (z.r1 - (z === fasce[fasce.length - 1] ? 8 : 0)); if (z.r1 > 40 && sta2(cx, y, 78, 14)) h += `<text class="k alone" x="${cx}" y="${y.toFixed(1)}" text-anchor="middle" dy=".35em">${z.k}${mob ? '' : ' discipline'}</text>`; });
  const copre = (x, y, l) => postoT.some(p => Math.max(0, Math.abs(p.x - x) - l / 2) ** 2 + Math.max(0, Math.abs(p.y - y) - 6) ** 2 < (p.r * .7) ** 2);   // un titolo non deve coprire altri temi
  if (!mob) [...postoT].filter(o => (!f.d || o.t.peso[f.d]) && !f.id).sort((a, b) => b.t.nd - a.t.nd || b.t.leg.length - a.t.leg.length).slice(0, 150).forEach(o => { const tx = corto2(I[o.t.id].titolo), l = tx.length * 5.9; if (!copre(o.x, o.y + o.r + 8, l) && Math.hypot(Math.abs(o.x - cx) + l / 2, o.y - cy) < R - 14 && sta2(o.x, o.y + o.r + 8, l, 14)) h += `<text class="alone" x="${o.x.toFixed(1)}" y="${(o.y + o.r + 8).toFixed(1)}" text-anchor="middle" dy=".35em" pointer-events="none">${esc(tx)}</text>`; });
  el.setAttribute('viewBox', `0 0 ${W} ${H}`); el.innerHTML = h;
  if (f.id) raggi(postoT.find(o => o.t.id === f.id));
}
const corto2 = t => { const x = t.split(/[:;(]/)[0].trim(); if (x.length > 11 || x.length === t.length) t = x; return t.length > 30 ? t.slice(0, 29) + '…' : t; };
// raggi colorati dal tema alle sue discipline: più spessi dove i collegamenti sono di più
function raggi(o) {
  const g = $('#raggi'); if (!g) return; if (!o) { g.innerHTML = ''; return; }
  g.innerHTML = o.t.disc.map(c => { const [x, y] = P(ORD.indexOf(c) * TAU / ORD.length - Math.PI / 2, R - 12); return `<path class="corda" d="M${o.x} ${o.y}L${F([x, y])}" stroke="${col(c)}" stroke-width="${Math.min(9, 1.5 + o.t.peso[c]).toFixed(1)}"/>`; }).join('');
}
const pallini = t => t.disc.map(c => `<span style="white-space:nowrap;margin-right:9px">${punto(c)} ${esc(nomeD(c))}</span>`).join(' ');
const rigaTema = t => `<div class="cp"><button class="tm" data-z="${az({ t: 'temi', id: t.id })}">${esc(I[t.id].titolo)}</button><small>${pallini(t)}</small></div>`;

function pannelloTemi() {
  const T = calcolaTemi(), t = f.id && temaDi(f.id);
  if (t) {
    const gruppo = (L, tit) => L.length ? `<h3>${tit}</h3>${[...new Set(L.map(cod))].sort((a, b) => DISC.findIndex(d => d.c === a) - DISC.findIndex(d => d.c === b)).map(c => `<div class="cp"><small>${esc(nomeD(c))}</small>${L.filter(x => cod(x) === c).map(voce).join('')}</div>`).join('')}` : '';
    return `<h2>${esc(I[t.id].titolo)}</h2><p class="nota">Unisce ${t.nd} discipline.</p><p style="font-size:13px;margin:0">${pallini(t)}</p>${gruppo(t.nodi, t.nodi.length > 1 ? 'Lo stesso tema, visto da' : 'L\'argomento')}${gruppo(t.vicini.filter(x => !isSup(cod(x))), 'Temi collegati')}${gruppo(t.vicini.filter(x => isSup(cod(x))), 'Aiuta sapere')}`;
  }
  const L = T.filter(x => x.nd >= minD && (!f.d || x.peso[f.d]));
  return `${f.d ? `<h2>Temi che toccano: ${esc(nomeD(f.d))}</h2>` : ''}<p class="nota">Ogni cerchio è un tema. Gli spicchi colorati dicono quali discipline unisce; <b>più è vicino al centro, più ne unisce</b>.</p>
    <div class="azioni" role="group" aria-label="Quante discipline deve unire un tema">${[3, 4, 5, 6].map(k => `<button class="bt" data-min="${k}" aria-pressed="${k === minD}">Almeno ${k} <span style="color:var(--tx2)">(${it(T.filter(x => x.nd >= k && (!f.d || x.peso[f.d])).length)})</span></button>`).join('')}</div>
    <h3>${L.length > 60 ? `I primi 60 di ${it(L.length)}` : plur(L.length, 'tema', 'temi')}</h3>${L.slice(0, 60).map(rigaTema).join('') || '<p class="nota">Nessun tema con questo filtro.</p>'}`;
}
$('#pan').addEventListener('click', e => { const b = e.target.closest('[data-min]'); if (b) { minD = +b.dataset.min; disegna(); pannello(); $(`[data-min="${minD}"]`).focus(); } });
$('#ruota').addEventListener('click', e => { if (f.t !== 'temi') return; const g = e.target.closest('[data-t]'), d = e.target.dataset.dt; if (g) vai({ t: 'temi', id: postoT[+g.dataset.t].t.id }); else if (d) vai({ t: 'temi', d: f.d === d ? null : d }); else if (f.id || f.d) vai({ t: 'temi' }); });
$('#ruota').addEventListener('pointermove', e => {
  if (f.t !== 'temi' || e.pointerType === 'touch') return; const g = e.target.closest('[data-t]'), o = g && postoT[+g.dataset.t], t = $('#tip');
  raggi(o || (f.id && postoT.find(x => x.t.id === f.id))); t.style.display = o ? 'block' : 'none';
  if (o) { t.innerHTML = `<b>${esc(I[o.t.id].titolo)}</b><small>${pallini(o.t)}</small>`; t.style.left = Math.min(e.clientX + 14, innerWidth - t.offsetWidth - 8) + 'px'; t.style.top = Math.min(e.clientY + 14, innerHeight - t.offsetHeight - 8) + 'px'; }
});
$('#viste').addEventListener('click', e => { const v = e.target.dataset.vista; if (v) vai({ t: v === 'temi' ? 'temi' : 'tutto' }); });
