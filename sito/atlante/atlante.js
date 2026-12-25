// Atlante 3D. Legge ../grafo-<mappa>.json (valida-mappa.py --esporta) e ../ponti.json (--ponti); la mappa si sceglie con ?mappa=.
// Gerarchia: gruppo > area > ramo > argomento. "Fuoco" = il punto della gerarchia che si sta guardando.
// Divide et impera (vista con tutte le discipline): si disegna solo il pezzo che si guarda. Ogni ramo è un "grano", una bolla
// che riassume i suoi argomenti; gli argomenti compaiono quando si apre la loro area. Vedi mostra(), galassia(), scrivi().
// Le forme sono solo funzioni che danno a ogni nodo posizione e scala: gli stessi oggetti si spostano da una all'altra.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let tmp;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
tmp = V();
const FERMO = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SFONDO = '#13161c';

// ---------- colori ----------
const TINTE = ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23', '#9887ef', '#eb6263', '#b08f63', '#d65cc6', '#86aecb', '#b9c258', '#cf9fd6', '#2bb8d3', '#a3cc33', '#e09a7a', '#aab6ff', '#79f2e2']; // palette categoriale scura, in ordine fisso; dal settimo in poi solo per le discipline, che hanno sempre il nome accanto
const PON = ['#2b313c', '#1757ac', '#338ced', '#84b9f3', '#ffffff'];              // quante discipline tocca: spento = nessuna, bianco = cinque o più
const LIV = ['#cce3fd', '#84b9f3', '#338ced', '#1757ac'];                          // chiaro = accessibile, scuro = specialistico
const PASSI = ['#cce3fd', '#9dc8f7', '#6aabf1', '#338ced', '#2370cd', '#1757ac'];
const SBL = ['#1757ac', '#2370cd', '#338ced', '#6aabf1', '#9dc8f7', '#cce3fd'];
const PRIMA = ['#b6d5f8', '#84b9f3', '#519ced', '#2370cd', '#17498f'];             // blu = viene prima; svanisce con la distanza
const DOPO = ['#ffd0b3', '#f9a775', '#e97a3c', '#b85420', '#7c3a18'];              // arancio = viene dopo
const C = h => new THREE.Color(h);
const mix = (a, b, t) => C(a).lerp(C(b), t);
const rampa = (r, t) => { const x = Math.min(Math.max(t, 0), 1) * (r.length - 1), i = Math.min(Math.floor(x), r.length - 2); return mix(r[i], r[i + 1], x - i); };
const TONO = TINTE.map(h => [mix(h, '#ffffff', .5), mix(h, '#ffffff', .22), C(h), mix(h, '#000000', .28)]);

// ---------- dati ----------
let O = [];                                                // tutto ciò che si può disegnare: argomenti, poi (nell'insieme) grani
let N = [], I = {}, GR = [], AR = {}, RAMI = {}, archi = [], maxP = 0, maxS = 1, ordA = [];
let fuoco = { t: 'tutto' }, forma = 'orbita', colore = 'gruppo', passo = 23, livOn = new Set([1, 2, 3, 4]);
let ponte = "", ruoli = null;   // ponte = codice della disciplina da evidenziare
let sopra = null, sopraNodo = null;
const natsort = (a, b) => a.localeCompare(b, 'it', { numeric: true });
const ramoDi = id => id.match(/^(?:[a-z]{3}:)?[A-W]\d+/)[0];
const INS = Mappe.nome === 'insieme';                       // tutte le discipline insieme: i gruppi sono le discipline
let legami = [];                                           // collegamenti tra discipline [nodo, nodo, tipo], solo in INS
const GIALLO = ['#8a7420', '#f2dc7a'];                      // colore dei collegamenti tra discipline
const livT = n => n.liv_min === n.liv_max ? n.liv_min : `${n.liv_min}–${n.liv_max}`;

function prepara(d) {
  if (INS) {                                               // ogni disciplina ha sempre lo stesso colore, come nella ruota
    const posto = { inf: 0, log: 1, con: 2, lin: 3, psi: 4, fil: 5, cla: 6, san: 7, sin: 8, ped: 9, scienze: 10, societa: 11, arti: 12, mus: 13, tea: 14, abi: 15, cri: 16, eti: 17 }, t = [...TINTE], o = [...TONO]; d.gruppi.forEach((g, i) => { const k = posto[g.supporto ? g.famiglia : g.codice]; TINTE[i] = t[k]; TONO[i] = o[k]; });
  }
  N = d.nodi.slice().sort((a, b) => natsort(a.id, b.id));
  N.forEach((n, i) => { n.i = i; I[n.id] = n; n.dopo = []; n.ramo = ramoDi(n.id); n.liv = Math.max(1, Math.ceil((n.liv_min + n.liv_max) / 2 - .5)); });
  N.forEach(n => n.prima = n.prereq_espansi.map(p => { I[p].dopo.push(n); archi.push([I[p], n]); return I[p]; }));
  d.gruppi.forEach((g, gi) => { GR.push({ nome: g.nome, aree: Object.keys(g.aree), gi, supporto: !!g.supporto }); Object.entries(g.aree).forEach(([a, nome]) => { AR[a] = { id: a, nome, gi, nodi: [], rami: [] }; ordA.push(a); }); });
  N.forEach(n => {
    AR[n.area].nodi.push(n);
    if (!RAMI[n.ramo]) { RAMI[n.ramo] = { id: n.ramo, nome: d.rami[n.ramo], area: n.area, nodi: [] }; AR[n.area].rami.push(RAMI[n.ramo]); }
    RAMI[n.ramo].nodi.push(n);
  });
  // argomenti sbloccati, anche indirettamente (bitset in ordine di profondità decrescente)
  const W = Math.ceil(N.length / 32), B = new Map();
  [...N].sort((a, b) => b.profondita - a.profondita).forEach(n => {
    const b = new Uint32Array(W);
    n.dopo.forEach(m => { b[m.i >> 5] |= 1 << (m.i & 31); const q = B.get(m); for (let k = 0; k < W; k++) b[k] |= q[k]; });
    let c = 0; for (let v of b) { v -= (v >>> 1) & 0x55555555; v = (v & 0x33333333) + ((v >>> 2) & 0x33333333); c += (((v + (v >>> 4)) & 0xF0F0F0F) * 0x1010101) >>> 24; }
    n.sbl = c; B.set(n, b);
  });
  if (INS) legami = Mappe.ponti.map(x => [I[x.da], I[x.a], x.tipo]);
  N.forEach(n => n.pon = []); legami.forEach(([a, b]) => { a.pon.push(b); b.pon.push(a); });
  maxP = Math.max(...N.map(n => n.profondita)); maxS = Math.max(...N.map(n => n.sbl));
  sottorami = d.rami; O = N;
  if (INS) {                                               // un grano per ramo: valori medi o massimi dei suoi argomenti
    const media = (q, k) => q.reduce((s, n) => s + n[k], 0) / q.length;
    O = N.concat(Object.values(RAMI).map((b, j) => b.grano = { grano: b, i: N.length + j, id: b.id, titolo: b.nome, area: b.area, ramo: b.id, prima: [], dopo: [], pon: [],
      liv: Math.round(media(b.nodi, 'liv')), profondita: media(b.nodi, 'profondita'), sbl: Math.max(...b.nodi.map(n => n.sbl)) }));
  }
}
let sottorami = {};
const raggioN = n => .55 + 1.9 * Math.sqrt(n.sbl / maxS);

// passi (catena più lunga) da x verso i prerequisiti o verso gli sviluppi
function catena(x, dir) {
  const dentro = new Set([x]), pila = [x]; while (pila.length) for (const m of pila.pop()[dir]) if (!dentro.has(m)) { dentro.add(m); pila.push(m); }
  const contro = dir === 'prima' ? 'dopo' : 'prima', d = new Map([[x, 0]]);
  [...dentro].sort((a, b) => dir === 'prima' ? b.profondita - a.profondita : a.profondita - b.profondita)
    .forEach(n => { if (n !== x) d.set(n, 1 + Math.max(...n[contro].filter(m => dentro.has(m)).map(m => d.get(m)))); });
  d.delete(x); return d;
}
const inFuoco = n => fuoco.t === 'tutto' || (fuoco.t === 'gruppo' ? AR[n.area].gi === fuoco.id : fuoco.t === 'area' ? n.area === fuoco.id : fuoco.t === 'ramo' ? n.ramo === fuoco.id : ruoli && (n === fuoco.n || ruoli.has(n)));
const areaAperta = () => fuoco.t === 'area' ? fuoco.id : fuoco.t === 'ramo' ? RAMI[fuoco.id].area : fuoco.t === 'nodo' ? fuoco.n.area : null;
const raggioG = b => .9 * Math.sqrt(b.nodi.length);        // superficie della bolla in proporzione agli argomenti
// che cosa si disegna adesso: argomenti dell'area aperta e quelli legati alla selezione; il resto come grani
const mostra = n => !INS ? visibile(n) : n.grano ? n.area !== areaAperta() && n.grano.nodi.some(visibile) : visibile(n) && (n.area === areaAperta() || !!ruoli && (ruoli.has(n) || fuoco.n.pon.includes(n)));
const quota = n => n.grano ? (fuoco.t === 'nodo' && forma !== 'citta' ? .5 : 1) * Math.sqrt(n.grano.nodi.filter(visibile).length / n.grano.nodi.length) : 1;   // il grano cresce con gli argomenti già raggiungibili
const visibile = n => n.profondita <= passo && [1, 2, 3, 4].some(l => livOn.has(l) && l >= n.liv_min && l <= n.liv_max);

// ---------- forme ----------
const F = {};              // F[forma] = {p:[Vector3], s:[Vector3]}
const fib = (i, n) => { const y = n === 1 ? 0 : 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = i * 2.399963; return V(Math.cos(a) * r, y, Math.sin(a) * r); };
let centri = {};           // centri[forma][chiave] per aree, rami, gruppi

function galassia(soli, prove = 24) {                      // soli = aree da disporre (una disciplina); senza, tutta la mappa
  // distanza tra aree = quanto dipendono l'una dall'altra (scalamento multidimensionale pesato, deterministico)
  const tutte = !soli, ordA = soli || galassia.ordine();
  if (INS && tutte) return galassiaAPezzi();
  const k = ordA.length, ix = Object.fromEntries(ordA.map((a, i) => [a, i])), L = ordA.map(() => new Float64Array(k));
  archi.forEach(([s, t]) => { if (s.area !== t.area && s.area in ix && t.area in ix) { L[ix[s.area]][ix[t.area]]++; L[ix[t.area]][ix[s.area]]++; } });
  const r = ordA.map(a => 1.05 * Math.sqrt(AR[a].nodi.length)), aff = L.map((q, i) => [...q].map((v, j) => v / Math.sqrt(AR[ordA[i]].nodi.length * AR[ordA[j]].nodi.length)));
  const am = Math.max(...aff.flat()) || 1, d = V(); let P, meglio = Infinity;
  const D = aff.map((q, i) => q.map((v, j) => r[i] + r[j] + 5 + 95 * (1 - Math.sqrt(v / am))));
  const prova = seme => {                                  // più partenze: si tiene quella con meno errore sulle distanze
  const P = ordA.map((_, i) => fib((i * 7 + seme * 5) % k, k).applyAxisAngle(V(0, 0, 1), seme).multiplyScalar(70));
  for (let it = 0; it < 900; it++) {
    const passo = .12 * (1 - it / 1000);
    for (let i = 0; i < k; i++) for (let j = 0; j < i; j++) {
      d.subVectors(P[i], P[j]); const l = d.length() || .01, w = aff[i][j] > 0 ? .3 + 1.6 * Math.sqrt(aff[i][j] / am) : .06;
      const e = (D[i][j] - l) * w * passo; d.multiplyScalar(e / l / 2); P[i].add(d); P[j].sub(d);
      const ux = P[i].x - P[j].x, uz = P[i].z - P[j].z, pl = Math.hypot(ux, uz) || .01, manca = r[i] + r[j] + 7 - pl;   // in pianta le sfere non si coprono
      if (manca > 0) { const g = manca * .25 / pl; P[i].x += ux * g; P[i].z += uz * g; P[j].x -= ux * g; P[j].z -= uz * g; }
    }
    P.forEach(p => p.y *= .95);                            // schiacciata: si legge come una mappa vista dall'alto
  }
  let e = 0; for (let i = 0; i < k; i++) for (let j = 0; j < i; j++) if (aff[i][j] > 0) e += aff[i][j] / am * (P[i].distanceTo(P[j]) - D[i][j]) ** 2;
  if (e >= meglio) return null; meglio = e; return P; };
  for (let q = 0; q < prove; q++) P = prova(q) || P;
  const m = P.reduce((s, p) => s.add(p), V()).divideScalar(k); P.forEach(p => p.sub(m));
  if (!tutte) return { P, r };
  sistemaGalassia(P, r); galassia.prova = { D, P, aff };
}
function sistemaGalassia(P, r) {                           // da centri e raggi delle aree alle posizioni di rami e argomenti
  const p = [], s = [], c = {};
  ordA.forEach((a, i) => {
    c[a] = { p: P[i], r: r[i] };
    AR[a].rami.forEach((b, j) => {
      const rb = .8 * Math.sqrt(b.nodi.length) + .6, cb = P[i].clone().addScaledVector(fib(j, AR[a].rami.length), Math.max(r[i] - rb * .7, 2));
      c[b.id] = { p: cb, r: rb };
      b.nodi.forEach((n, q) => { p[n.i] = cb.clone().addScaledVector(fib(q, b.nodi.length), rb); s[n.i] = V(1, 1, 1).multiplyScalar(raggioN(n) * .74); });
      if (b.grano) { p[b.grano.i] = cb.clone(); s[b.grano.i] = V(1, 1, 1).multiplyScalar(raggioG(b)); }
    });
  });
  centri.galassia = c; F.galassia = { p, s };
}
galassia.ordine = () => ordA;
// Tutte le discipline: si risolve un problema piccolo per volta. 1) le aree di ogni disciplina tra loro; 2) le discipline in cerchio,
// senza sovrapporsi; 3) ogni disciplina ruotata in modo che le aree più collegate guardino verso quelle a cui sono collegate.
// Il costo cresce con il numero di discipline, non con il quadrato di tutte le aree.
function galassiaAPezzi() {
  const pezzi = GR.map(g => ({ g, ...galassia(g.aree, 4) })), pos = {}, rag = {};
  pezzi.forEach(z => { z.R = Math.max(...z.P.map((p, i) => Math.hypot(p.x, p.z) + z.r[i])) + 6; });
  const giroR = z => pezzi.reduce((s, q) => s + 2 * Math.asin(Math.min(1, q.R / z)), 0); let D = Math.max(...pezzi.map(z => z.R)) * 1.02; while (giroR(D) > Math.PI * 2 * .995 && pezzi.length > 1) D *= 1.01;
  // i saperi di supporto stanno in un giro esterno
  const grandi = pezzi.filter(z => !z.g.supporto), piccoli = pezzi.filter(z => z.g.supporto);
  if (piccoli.length) { const g1 = (L, z) => L.reduce((s, q) => s + 2 * Math.asin(Math.min(1, q.R / z)), 0), stretto = (L, d) => { while (g1(L, d) > Math.PI * 2 * .995) d *= 1.01; return d; }, m = Math.max(...grandi.map(z => z.R)); D = stretto(grandi, m * 1.02); const D2 = stretto(piccoli, D + m * .9 + Math.max(...piccoli.map(z => z.R))); [[grandi, D], [piccoli, D2]].forEach(([L, d]) => { let an = Math.PI * .75; L.forEach(z => { const w = Math.asin(Math.min(1, z.R / d)), sp = (Math.PI * 2 - g1(L, d)) / L.length; an += w; z.c = V(Math.cos(an) * d, 0, Math.sin(an) * d); an += w + sp; }); }); }
  else { let an = Math.PI * .75; pezzi.forEach(z => { const w = Math.asin(Math.min(1, z.R / D)); an += w; z.c = pezzi.length > 1 ? V(Math.cos(an) * D, 0, Math.sin(an) * D) : V(); an += w; }); }
  const posa = z => z.g.aree.forEach((a, i) => { pos[a] = z.P[i].clone().applyAxisAngle(V(0, 1, 0), z.th || 0).add(z.c); rag[a] = z.r[i]; }); pezzi.forEach(posa);
  const pesi = new Map(); legami.forEach(([s, t]) => { const k = [s.area, t.area].sort().join('>'); pesi.set(k, (pesi.get(k) || 0) + 1); });
  const lun = z => { let e = 0; pesi.forEach((v, k) => { const [a, b] = k.split('>'); if (AR[a].gi === z.g.gi || AR[b].gi === z.g.gi) e += v * pos[a].distanceTo(pos[b]); }); return e; };
  for (let g = 0; g < 2; g++) pezzi.forEach(z => { let m = Infinity, th = 0; for (let q = 0; q < 24; q++) { z.th = q * Math.PI / 12; posa(z); const e = lun(z); if (e < m) { m = e; th = z.th; } } z.th = th; posa(z); });
  sistemaGalassia(ordA.map(a => pos[a]), ordA.map(a => rag[a]));
}

const T = { H: 6.2, R0: 14, DR: 13 };                      // torre: altezza di un passo, raggio interno, spessore di un livello
function torre() {
  const p = [], s = [], c = {}, gap = Math.min(.035, 1.1 / ordA.length), pesi = ordA.map(a => Math.sqrt(AR[a].nodi.length)), tot = pesi.reduce((x, y) => x + y), util = Math.PI * 2 - gap * ordA.length;
  let a0 = 0; T.sett = {};
  ordA.forEach((a, i) => {
    const w = pesi[i] / tot * util; T.sett[a] = [a0, a0 + w];
    const celle = {}; AR[a].nodi.forEach(n => (celle[n.profondita + '-' + n.liv] ??= []).push(n));
    Object.values(celle).forEach(q => {
      const r0 = T.R0 + (q[0].liv - 1) * T.DR, arco = w * (r0 + T.DR / 2), righe = Math.max(1, Math.min(4, Math.round(Math.sqrt(q.length * T.DR / arco)))), per = Math.ceil(q.length / righe);
      q.forEach((n, j) => {
        const rr = Math.floor(j / per), nr = Math.min(per, q.length - rr * per), an = a0 + w * ((j % per) + .5) / nr, r = r0 + (T.DR - 2) * (rr + .5) / righe + 1;
        p[n.i] = V(Math.cos(an) * r, n.profondita * T.H, Math.sin(an) * r); s[n.i] = V(1, 1, 1).multiplyScalar(raggioN(n) * .8);
      });
    });
    const am = a0 + w / 2, re = T.R0 + 4 * T.DR + 5; c[a] = { p: V(Math.cos(am) * re, 0, Math.sin(am) * re), r: 8 };
    a0 += w + gap;
  });
  Object.values(RAMI).forEach(b => { const m = b.nodi.reduce((x, n) => x.add(p[n.i]), V()).divideScalar(b.nodi.length); c[b.id] = { p: m, r: 6 };
    if (b.grano) { const an = Math.atan2(m.z, m.x), rm = b.nodi.reduce((x, n) => x + Math.hypot(p[n.i].x, p[n.i].z), 0) / b.nodi.length; p[b.grano.i] = V(Math.cos(an) * rm, m.y, Math.sin(an) * rm); s[b.grano.i] = V(1, 1, 1).multiplyScalar(raggioG(b) * .62); } });
  centri.torre = c; F.torre = { p, s };
}

// mappa ad albero "squarified": ogni superficie è proporzionale al numero di argomenti
function riquadri(voci, x, y, w, h) {
  const out = [], q = voci.map(v => ({ v, a: v.peso * w * h / voci.reduce((s, u) => s + u.peso, 0) })).sort((a, b) => b.a - a.a);
  while (q.length) {
    const lato = Math.min(w, h), riga = []; let som = 0, peggio = Infinity;
    while (q.length) {
      const s2 = som + q[0].a, l = s2 / lato, z = Math.max(...[...riga, q[0]].map(e => Math.max(e.a / l / l, l * l / e.a)));
      if (z > peggio) break; peggio = z; som = s2; riga.push(q.shift());
    }
    const l = som / lato; let o = 0;
    riga.forEach(e => { const m = e.a / l; out.push(w >= h ? { v: e.v, x, y: y + o, w: l, h: m } : { v: e.v, x: x + o, y, w: m, h: l }); o += m; });
    if (w >= h) { x += l; w -= l; } else { y += l; h -= l; }
  }
  return out;
}
const lastre = [];
function citta() {
  const p = [], s = [], c = {}, stringi = (r, m) => ({ ...r, x: r.x + m, y: r.y + m, w: Math.max(r.w - 2 * m, .4), h: Math.max(r.h - 2 * m, .4) });
  const lastra = (r, y, sp, col, k) => { lastre.push({ g: /^g\d+$/.test(k), a: k.match(/^(?:[a-z]{3}:)?[A-W]/)?.[0], x: r.x + r.w / 2, z: r.y + r.h / 2, w: r.w, d: r.h, y, sp, col, k }); c[k] = { p: V(r.x + r.w / 2, y + sp, r.y + r.h / 2), r: Math.max(r.w, r.h) / 2 }; };
  riquadri(GR.map(g => ({ g, peso: g.aree.reduce((t, a) => t + AR[a].nodi.length, 0) })), -105, -75, 210, 150).forEach(rg => {
    const g = rg.v.g, q = stringi(rg, 1.3); lastra(q, -2.4, .8, mix(TINTE[g.gi], SFONDO, .84), 'g' + g.gi);
    const qi = stringi(q, .8);
    riquadri(g.aree.map(a => ({ a, peso: AR[a].nodi.length })), qi.x, qi.y, qi.w, qi.h).forEach(ra => {
      const qa = stringi(ra, .6); lastra(qa, -1.6, .8, mix(TINTE[g.gi], SFONDO, .72), ra.v.a); const qb = stringi(qa, .5);
      riquadri(AR[ra.v.a].rami.map(b => ({ b, peso: b.nodi.length })), qb.x, qb.y, qb.w, qb.h).forEach(rb => {
        const qr = stringi(rb, .22); lastra(qr, -.8, .8, mix(TINTE[g.gi], SFONDO, .58), rb.v.b.id);
        if (rb.v.b.grano) { const o = rb.v.b.grano, h = .5 + 46 * Math.sqrt(o.sbl / maxS); p[o.i] = V(qr.x + qr.w / 2, h / 2, qr.y + qr.h / 2); s[o.i] = V(qr.w * .42, h / 2, qr.h * .42); }
        riquadri(rb.v.b.nodi.map(n => ({ n, peso: 1 })), qr.x, qr.y, qr.w, qr.h).forEach(rn => {
          const n = rn.v.n, h = .5 + 46 * Math.sqrt(n.sbl / maxS), e = Math.min(rn.w, rn.h) * .13;
          p[n.i] = V(rn.x + rn.w / 2, h / 2, rn.y + rn.h / 2); s[n.i] = V(rn.w / 2 - e, h / 2, rn.h / 2 - e);
        });
      });
    });
  });
  centri.citta = c; F.citta = { p, s };
}

const CX = 13;                                             // clessidra: distanza tra due passi
let anelli = [];
function clessidra() {
  const x = fuoco.n, p = O.map(() => V()), s = O.map(() => V(1e-4, 1e-4, 1e-4)), per = {}; anelli = [];
  ruoli.forEach((d, n) => (per[d] ??= []).push(n));
  s[x.i] = V(1, 1, 1).multiplyScalar(2.6);
  Object.entries(per).forEach(([d, q]) => {
    d = +d; q.sort((a, b) => ordA.indexOf(a.area) - ordA.indexOf(b.area) || natsort(a.id, b.id));
    const R = q.length === 1 ? 0 : 9 + 7 * Math.sqrt(q.length);
    q.forEach((n, j) => { const a = -Math.PI / 2 + Math.PI * 2 * (j + .5) / q.length, r = R * (q.length < 9 ? 1 : Math.sqrt(.12 + .88 * ((j * .618034) % 1))); p[n.i] = V(d * CX, Math.sin(a) * r, Math.cos(a) * r); s[n.i] = V(1, 1, 1).multiplyScalar(1 + raggioN(n) * .6); });
    anelli.push({ d, R: R + 2.5, n: q.length });
  });
  F.clessidra = { p, s };
}

// ---------- orbita: ciò che si guarda al centro, i suoi vicini intorno ----------
// Ogni legame va in linea dritta dal centro a un vicino, quindi non se ne incrociano due e si sa sempre dove portano.
// Sinistra = serve prima, destra = si apre dopo, dietro = altre discipline. Chi sta in mezzo ha legami nei due versi.
const chiaveF = f => f.t === 'gruppo' ? 'g' + f.id : f.t === 'nodo' ? f.n.id : f.id;
const daChiave = k => /^g\d+$/.test(k) ? { t: 'gruppo', id: +k.slice(1) } : I[k] ? { t: 'nodo', n: I[k] } : RAMI[k] ? { t: 'ramo', id: k } : { t: 'area', id: k };
const sta = (n, k) => /^g\d+$/.test(k) ? AR[n.area].gi === +k.slice(1) : n.id === k || n.ramo === k || n.area === k;
const UN = { gruppo: n => 'g' + AR[n.area].gi, area: n => n.area, ramo: n => n.ramo, nodo: n => n.id };
const giDi = k => { const f = daChiave(k); return f.t === 'gruppo' ? f.id : AR[f.t === 'nodo' ? f.n.area : f.t === 'ramo' ? RAMI[k].area : k].gi; };
const nomeK = k => { const f = daChiave(k); return f.t === 'gruppo' ? GR[f.id].nome : f.t === 'area' ? `${k} ${AR[k].nome}` : f.t === 'ramo' ? `${k} ${RAMI[k].nome}` : `${k} ${f.n.titolo}`; };
const nodiK = k => { const f = daChiave(k); return f.t === 'gruppo' ? GR[f.id].aree.flatMap(a => AR[a].nodi) : f.t === 'area' ? AR[k].nodi : f.t === 'ramo' ? RAMI[k].nodi : [f.n]; };
const raggioK = k => { const t = daChiave(k).t, n = nodiK(k).length; return t === 'gruppo' ? 4 + .16 * Math.sqrt(n) : t === 'area' ? 2 + .3 * Math.sqrt(n) : t === 'ramo' ? 1.7 + .36 * Math.sqrt(n) : 1.2 + raggioN(daChiave(k).n) * .6; };
// i pari grado: stesso livello, stesso genitore
function pari(f = fuoco) { return f.t === 'tutto' || f.t === 'gruppo' ? GR.map(g => 'g' + g.gi) : f.t === 'area' ? (mono() ? ordA : GR[AR[f.id].gi].aree) : f.t === 'ramo' ? AR[RAMI[f.id].area].rami.map(b => b.id) : RAMI[f.n.ramo].nodi.map(n => n.id); }
const figli = f => f.t === 'gruppo' ? GR[f.id].aree : f.t === 'area' ? AR[f.id].rami.map(b => b.id) : f.t === 'ramo' ? RAMI[f.id].nodi.map(n => n.id) : f.t === 'tutto' ? GR.map(g => 'g' + g.gi) : [];
// legami tra f e tutto ciò che è al suo livello: entra = serve a f, esce = f serve a lui, altri = collegamenti tra discipline
function vicini(f = fuoco) {
  const u = UN[f.t], m = new Map(), k = chiaveF(f), agg = (x, c) => { if (x === k) return; const v = m.get(x) || { k: x, entra: 0, esce: 0, altri: 0 }; v[c]++; m.set(x, v); };
  archi.forEach(([s, t]) => { if (!visibile(s) || !visibile(t)) return; const a = sta(s, k), b = sta(t, k); if (a !== b) a ? agg(u(t), 'esce') : agg(u(s), 'entra'); });
  legami.forEach(([s, t]) => { if (!visibile(s) || !visibile(t)) return; const a = sta(s, k), b = sta(t, k); if (a !== b) agg(u(a ? t : s), 'altri'); });
  return [...m.values()].map(v => ({ ...v, n: v.entra + v.esce + v.altri })).sort((a, b) => b.n - a.n);
}
let orb = null;                                            // {R, piatto, voci:[{k, p, r, ruolo}], fili:[{a, b, A, B, tipo, n}]}
function orbita() {
  const p = O.map(() => V()), s = O.map(() => V(1e-4, 1e-4, 1e-4)), voci = [], fili = [], f = fuoco; orb = { voci, fili, piatto: 0, R: 0, taciuti: 0 };
  const metti = (n, q, r) => { p[n.i] = q; s[n.i] = V(1, 1, 1).multiplyScalar(r); }, polo = (R, a, y = 0) => V(Math.cos(a) * R, y, -Math.sin(a) * R);
  const nodiIn = (k, c, r) => { const q = nodiK(k); q.forEach((n, i) => metti(n, q.length === 1 ? c.clone() : c.clone().addScaledVector(fib(i, q.length), r * .68), Math.min(r * .3, raggioN(n) * .42 + .1))); };
  if (f.t === 'tutto') {                                   // tutte le discipline (o i gruppi) in cerchio, archi tra ogni coppia
    const piccolo = k => !!GR[+k.slice(1)].supporto, cerchio = (L, sp, min) => {
      const r = L.map(k => raggioK(k) * (piccolo(k) ? .62 : 1)), giro = r.reduce((x, y) => x + 2 * y + sp, 0), R = Math.max(min, giro / (2 * Math.PI)); let a = Math.PI * .5;
      L.forEach((k, i) => { const w = (2 * r[i] + sp) / giro * Math.PI * 2; if (i) a -= w / 2; voci.push({ k, p: polo(R, a), r: r[i], ruolo: 'figlio', piccolo: piccolo(k) }); a -= w / 2; }); return R; };
    // le discipline principali in cerchio, i saperi di supporto in un giro esterno, famiglia accanto a famiglia
    const R1 = cerchio(figli(f).filter(k => !piccolo(k)), 9, 30), S = figli(f).filter(piccolo); orb.R = S.length ? cerchio(S, 4, R1 + 19) : R1; orb.R1 = R1;
    const m = new Map(), agg = (x, y, v) => { if (x === y) return; const inv = x > y, k = inv ? y + '>' + x : x + '>' + y; m.set(k, m.get(k) || [0, 0]); m.get(k)[inv ? 1 : 0] += v; };
    archi.forEach(([x, y]) => visibile(x) && visibile(y) && agg('g' + AR[x.area].gi, 'g' + AR[y.area].gi, 1)); legami.forEach(([x, y]) => visibile(x) && visibile(y) && agg('g' + AR[x.area].gi, 'g' + AR[y.area].gi, 1));
    const P = Object.fromEntries(voci.map(v => [v.k, v])); m.forEach(([x, y], k) => { const [a, b] = k.split('>'); fili.push({ a, b, A: P[a].p, B: P[b].p, n: x + y, tipo: 'coppia', lieve: P[a].piccolo || P[b].piccolo }); });
  } else {
    const L = figli(f), r0 = L.map(k => f.t === 'ramo' ? raggioK(k) : raggioK(k) * (f.t === 'gruppo' ? .8 : 1)), spazio = f.t === 'ramo' ? 3.4 : 1.6, giro0 = r0.reduce((x, y) => x + 2 * y + spazio, 0), rc0 = L.length < 2 ? 0 : Math.max(f.t === 'ramo' ? 9 : 6, giro0 / (2 * Math.PI)), dentro0 = f.t === 'nodo' ? 3.2 : rc0 + Math.max(...r0) + 2.5;
    if (f.t === 'nodo') metti(f.n, V(), 2.6);
    // chi sta intorno: i più legati, più i pari grado senza legami (così ci si può sempre spostare)
    let W0 = vicini(f); const max = f.t === 'nodo' ? 44 : 26; orb.taciuti = Math.max(0, W0.length - max); W0 = W0.slice(0, max);
    if (f.t === 'area' || f.t === 'gruppo') pari(f).forEach(k => { if (k !== chiaveF(f) && !W0.some(v => v.k === k)) W0.push({ k, entra: 0, esce: 0, altri: 0, n: 0 }); });
    const bil = v => v.entra + v.esce ? (v.esce - v.entra) / (v.esce + v.entra) : 0, mio = f.t === 'gruppo' ? null : giDi(chiaveF(f));
    const dietro = W0.filter(v => mio !== null && INS && giDi(v.k) !== mio).sort((x, y) => giDi(x.k) - giDi(y.k) || ordA.indexOf(x.k) - ordA.indexOf(y.k) || natsort(x.k, y.k)), davanti = W0.filter(v => !dietro.includes(v)).sort((x, y) => bil(x) - bil(y) || natsort(x.k, y.k));
    const largo = v => 2 * raggioK(v.k) + (f.t === 'nodo' || f.t === 'ramo' ? 5.5 : 4.5), som = q => q.reduce((x, v) => x + largo(v), 0);
    // un solo gruppo: occupa tutto il giro, alternando davanti e dietro per tenere l'ordine da sinistra a destra
    const solo = !dietro.length || !davanti.length, tutti = dietro.length ? dietro : davanti, archiG = solo ? [tutti.filter((_, i) => i % 2 === 0), tutti.filter((_, i) => i % 2)] : [davanti, dietro];
    const R = orb.R = Math.max(dentro0 + (f.t === 'nodo' ? 20 : 15), ...archiG.map(q => som(q) / 2.75)), kz = f.t === 'nodo' ? 1 : Math.max(1, Math.min(2.6, .56 * R / dentro0)), r = r0.map(x => x * kz), rc = rc0 * kz, giro = giro0 * kz, dentro = orb.piatto = dentro0 * kz;
    let a = Math.PI * .5; L.forEach((k, i) => { const w = (2 * r[i] + spazio * kz) / giro * Math.PI * 2; if (i) a -= w / 2; const q = polo(rc, a); voci.push({ k, p: q, r: r[i], ruolo: 'figlio' }); a -= w / 2; const x = daChiave(k); if (x.t === 'nodo') metti(x.n, q, visibile(x.n) ? r[i] : 1e-4); else if (x.t === 'ramo') nodiIn(k, q, r[i]); });
    archiG.forEach((q, g) => { const tot = som(q), ampio = Math.min(2.85, Math.max(tot / R, q.length > 1 ? 1.9 : 0)); let t = 0; q.forEach(v => { const l = largo(v) / tot, x = t + l / 2; t += l; const an = Math.PI - (Math.PI - ampio) / 2 - x * ampio, c = polo(R, g ? an : -an, v.n ? bil(v) * 3 : 0), rr = raggioK(v.k); voci.push({ ...v, p: c, r: rr, ruolo: 'vicino' }); const y = daChiave(v.k); if (y.t === 'nodo') metti(y.n, c, rr);
      const dir = c.clone().setY(0).normalize(), lato = V(-dir.z, 0, dir.x), A = dir.clone().multiplyScalar(dentro + .4), B = c.clone().addScaledVector(dir, -rr - .6), due = [v.entra && 'entra', v.esce && 'esce', v.altri && 'altri'].filter(Boolean), sp = x => .13 + .16 * Math.sqrt(x);
      due.forEach((tipo, i) => { const off = lato.clone().multiplyScalar((i - (due.length - 1) / 2) * (sp(v[tipo]) * 2 + .55)); fili.push({ a: chiaveF(f), b: v.k, A: A.clone().add(off), B: B.clone().add(off), n: v[tipo], tipo, r: sp(v[tipo]) }); }); }); });
    // legami interni: tra i figli, tenui; si accendono al passaggio
    if (L.length > 1) { const P = Object.fromEntries(voci.filter(v => v.ruolo === 'figlio').map(v => [v.k, v])), u = UN[daChiave(L[0]).t], m = new Map(), k0 = chiaveF(f); archi.forEach(([x, y]) => { if (!visibile(x) || !visibile(y) || !sta(x, k0) || !sta(y, k0)) return; const a = u(x), b = u(y); if (a !== b) m.set(a + '>' + b, (m.get(a + '>' + b) || 0) + 1); }); m.forEach((n, k) => { const [a, b] = k.split('>'), da = P[a], ad = P[b], d = ad.p.clone().sub(da.p).normalize(); fili.push({ a, b, A: da.p.clone().addScaledVector(d, da.r), B: ad.p.clone().addScaledVector(d, -ad.r), n, tipo: 'interno', r: .09 + .07 * Math.sqrt(n) }); }); }
  }
  F.orbita = { p, s };
}

// ---------- scena ----------
let ren, cam, ctl, scena, sfere, cubi, guida, flussi, W = 1, H = 1, sporco = true;
let cur = { p: [], s: [], c: [] }, da = null, mira = null, tM = 1, camT = null;
const quat = new THREE.Quaternion(), mat = new THREE.Matrix4();

function avviaScena() {
  const el = $('#scena');
  ren = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.setClearColor(SFONDO); el.prepend(ren.domElement);
  scena = new THREE.Scene(); cam = new THREE.PerspectiveCamera(42, 1, .5, 2500); cam.position.set(0, 150, 230);
  scena.add(new THREE.HemisphereLight('#ffffff', '#8b93a5', 2.5)); const sole = new THREE.DirectionalLight('#ffffff', 1.3); sole.position.set(60, 140, 90); scena.add(sole);
  ctl = new OrbitControls(cam, ren.domElement); ctl.enableDamping = !FERMO; ctl.dampingFactor = .12; ctl.maxDistance = 900; ctl.minDistance = 6; ctl.addEventListener('change', () => sporco = true); ctl.addEventListener('start', () => camT = null);
  const m = () => new THREE.MeshLambertMaterial();
  sfere = new THREE.InstancedMesh(new THREE.SphereGeometry(1, N.length > 1500 && !INS ? 14 : 20, N.length > 1500 && !INS ? 10 : 14), m(), O.length); cubi = new THREE.InstancedMesh(new THREE.BoxGeometry(2, 2, 2), m(), O.length);
  [sfere, cubi].forEach(o => { o.frustumCulled = false; o.setColorAt(0, C('#fff')); scena.add(o); });
  guida = new THREE.Group(); flussi = new THREE.Group(); scena.add(guida, flussi);
  const misura = () => { W = el.clientWidth; H = el.clientHeight; ren.setSize(W, H, false); ren.domElement.style.width = W + 'px'; ren.domElement.style.height = H + 'px'; cam.aspect = W / H; if (W > 900 && $('#leg').open) cam.setViewOffset(W, H, 140, 0, W, H); else cam.clearViewOffset(); cam.updateProjectionMatrix();   // scena centrata nella parte libera, a sinistra della legenda
     sporco = true; };
  new ResizeObserver(misura).observe(el); misura();
  $('#leg').addEventListener('toggle', () => { misura(); if (fuoco) inquadra(); });
  eventi(ren.domElement); requestAnimationFrame(giro);
}
const svuota = g => { g.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); }); g.clear(); };
const linea = (punti, col, op = 1, seg = false) => new (seg ? THREE.LineSegments : THREE.Line)(new THREE.BufferGeometry().setFromPoints(punti), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false }));
const cerchio = (r, y) => Array.from({ length: 129 }, (_, i) => V(Math.cos(i / 64 * Math.PI) * r, y, Math.sin(i / 64 * Math.PI) * r));

function disegnaGuida() {
  svuota(guida); solidi = [];
  if (forma === 'orbita') {
    const solido = (k, p, r, op, pieno) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 24), new THREE[pieno ? 'MeshLambertMaterial' : 'MeshBasicMaterial']({ color: TINTE[giDi(k)], transparent: true, opacity: op, depthWrite: pieno })); m.position.copy(p); guida.add(m); solidi.push({ m, k, op }); };
    orb.voci.forEach(v => { const t = daChiave(v.k).t; if (t === 'nodo') return; solido(v.k, v.p, v.r, t === 'ramo' && v.ruolo === 'figlio' ? .2 : v.n === 0 ? .4 : 1, !(t === 'ramo' && v.ruolo === 'figlio')); });
    if (orb.piatto && fuoco.t !== 'nodo') { const g = giDi(chiaveF(fuoco)), d = new THREE.Mesh(new THREE.CircleGeometry(orb.piatto, 72), new THREE.MeshBasicMaterial({ color: TINTE[g], transparent: true, opacity: .13, side: THREE.DoubleSide, depthWrite: false })); d.rotation.x = -Math.PI / 2; d.position.y = -.2; guida.add(d, linea(cerchio(orb.piatto, -.2), TINTE[g], .9)); }
    guida.add(linea(cerchio(orb.R, 0), '#6b7484', .3));
    return;
  }
  if (forma === 'galassia') ordA.forEach(a => {
    const c = centri.galassia[a], acceso = fuoco.t === 'tutto' || (fuoco.t === 'gruppo' ? AR[a].gi === fuoco.id : fuoco.t === 'area' && fuoco.id === a);
    const o = new THREE.Mesh(new THREE.SphereGeometry(c.r + 1.6, 32, 20), new THREE.MeshBasicMaterial({ color: TINTE[AR[a].gi], transparent: true, opacity: acceso ? .11 : .03, depthWrite: false })); o.position.copy(c.p); guida.add(o);
  });
  if (forma === 'torre') {
    const re = T.R0 + 4 * T.DR;
    for (let l = 0; l <= 4; l++) guida.add(linea(cerchio(T.R0 + l * T.DR, -3), '#6b7484', .7));
    for (let d = 0; d <= maxP; d += 5) guida.add(linea(cerchio(re + 1, d * T.H), '#6b7484', d ? .35 : .8));
    ordA.forEach(a => { const [x, y] = T.sett[a], q = [], g = []; for (let i = 0; i <= 20; i++) { const an = x + (y - x) * i / 20, c = Math.cos(an), s = Math.sin(an); q.push(V(c * (re + 1), -3, s * (re + 1)), V(c * (re + 3), -3, s * (re + 3))); if (i < 20) { const k = i * 2; g.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
      const geo = new THREE.BufferGeometry().setFromPoints(q); geo.setIndex(g); guida.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: TINTE[AR[a].gi], side: THREE.DoubleSide }))); });
  }
  if (forma === 'citta') {
    const o = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial(), lastre.length);
    lastre.forEach((l, i) => { mat.compose(V(l.x, l.y + l.sp / 2, l.z), quat, V(l.w, l.sp, l.d)); o.setMatrixAt(i, mat); const on = fuoco.t === 'tutto' || (fuoco.t !== 'nodo' && (l.g ? genitori(fuoco)[1].id === +l.k[1] : fuoco.t === 'gruppo' ? AR[l.a].gi === fuoco.id : fuoco.t === 'area' ? l.a === fuoco.id : l.k === fuoco.id)); o.setColorAt(i, on ? l.col : l.col.clone().lerp(C(SFONDO), .68)); }); guida.add(o);
  }
  if (forma === 'clessidra') {
    anelli.forEach(a => { const g = linea(cerchio(a.R, 0), a.d < 0 ? PRIMA[2] : DOPO[2], .4); g.rotation.z = Math.PI / 2; g.position.x = a.d * CX; guida.add(g); });
  }
}

// archi raccolti: un tubo per ogni coppia, spessore = quanti legami; blu entra nel fuoco, arancio ne esce
function tubo(a, b, r, c0, c1, su, op) {
  const m = a.clone().add(b).multiplyScalar(.5); m.y += su; const cv = new THREE.QuadraticBezierCurve3(a, m, b), g = new THREE.TubeGeometry(cv, 24, r, 6), n = g.attributes.position.count, col = new Float32Array(n * 3), x = C(c0), y = C(c1), z = C();
  for (let i = 0; i < n; i++) { z.lerpColors(x, y, Math.floor(i / 7) / 24); z.toArray(col, i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: op, depthWrite: false }));
}
function disegnaFlussi() {
  svuota(flussi); flussi.visible = true; curve = []; const P = F[forma].p;
  if (forma === 'orbita') {
    orb.fili.forEach(q => { const tutto = q.tipo === 'coppia', su = tutto ? q.A.distanceTo(q.B) * .22 : q.tipo === 'interno' ? 0 : 1.5, ta = TINTE[giDi(q.a)], tb = TINTE[giDi(q.b)], [c0, c1] = q.tipo === 'entra' ? [PRIMA[1], PRIMA[1]] : q.tipo === 'esce' ? [DOPO[2], DOPO[2]] : q.tipo === 'interno' ? ['#5b6475', '#c9d0db'] : [ta, tb], r = q.r || (.12 + .055 * Math.sqrt(q.n));
      const m = registra(tubo(q.A, q.B, r, c0, c1, su, tutto ? (q.lieve ? .1 : .5) : q.tipo === 'interno' ? .3 : .85), q.a, q.b, q.n, q.tipo, puntiArco(q.A, q.B, su)); flussi.add(m);
      if (q.tipo === 'entra' || q.tipo === 'esce') { const pt = curve[curve.length - 1].punti, f = freccia(pt[q.tipo === 'entra' ? 4 : 10], q.tipo === 'entra' ? pt[3].clone().sub(pt[5]) : pt[11].clone().sub(pt[9]), r + .5, c0); curve[curve.length - 1].f = f; flussi.add(f); } });
    applicaLuce(); return;
  }
  if (fuoco.t === 'nodo') {
    const x = fuoco.n, q = [], col = [], scuro = C(SFONDO), pieno = forma === 'clessidra';
    archi.forEach(([s, t]) => {
      const ds = s === x ? 0 : ruoli.get(s), dt = t === x ? 0 : ruoli.get(t); if (ds === undefined || dt === undefined || !visibile(s) || !visibile(t)) return;
      if (ds > 0 && !pieno || ds < 0 && dt > 0 || s === x || t === x) return;
      const c = C(dt <= 0 ? PRIMA[2] : DOPO[2]).lerp(scuro, dt > 0 ? .62 : .3); q.push(P[s.i], P[t.i]); [c.clone().lerp(scuro, .45), c].forEach(e => col.push(e.r, e.g, e.b));
    });
    if (q.length) { const g = new THREE.BufferGeometry().setFromPoints(q); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); flussi.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .9, depthWrite: false }))); }
    const su = forma === 'clessidra' ? 0 : forma === 'citta' ? 26 : 5, r = forma === 'clessidra' ? .16 : .22, cima = n => forma === 'citta' ? V(P[n.i].x, P[n.i].y * 2, P[n.i].z) : P[n.i];
    const arco = (a, b, tipo, u, c0, c1, h) => flussi.add(registra(tubo(cima(a), cima(b), r, c0, c1, h, .95), x.id, u.id, 1, tipo, puntiArco(cima(a), cima(b), h)));
    x.prima.filter(visibile).forEach(n => arco(n, x, 'entra', n, PRIMA[3], PRIMA[0], su)); x.dopo.filter(visibile).forEach(n => arco(x, n, 'esce', n, DOPO[0], DOPO[3], su));
    if (!pieno) x.pon.filter(visibile).forEach(n => arco(x, n, 'altri', n, GIALLO[1], GIALLO[1], su * 3));
    curve.forEach(c => { if (c.tipo === 'entra') c.punti.reverse(); }); applicaLuce(); return;
  }
  const c = centri[forma]; if (!c || (fuoco.t === 'tutto' && forma !== 'galassia')) return applicaLuce();   // l'insieme dei flussi si legge solo nella galassia
  const fine = fuoco.t === 'ramo', k = n => fine && n.area === RAMI[fuoco.id].area ? n.ramo : n.area, cont = new Map();
  archi.forEach(([s, t]) => { if (!visibile(s) || !visibile(t)) return; let a, b; if (fuoco.t === 'tutto') { a = s.area; b = t.area; } else { const fs = inFuoco(s), ft = inFuoco(t); if (fs === ft) return; a = fs && fine ? fuoco.id : k(s); b = ft && fine ? fuoco.id : k(t); } if (a !== b) cont.set(a + '>' + b, (cont.get(a + '>' + b) || 0) + 1); });
  // collegamenti tra discipline: gialli, senza verso
  const cp = new Map(); legami.forEach(([s, t]) => { if (!visibile(s) || !visibile(t)) return; let a = s.area, b = t.area; if (fuoco.t !== 'tutto') { const fs = inFuoco(s), ft = inFuoco(t); if (fs === ft) return; if (ft) [s, t] = [t, s]; a = fine ? fuoco.id : s.area; b = t.area; } else if (a > b) [a, b] = [b, a]; cp.set(a + '>' + b, (cp.get(a + '>' + b) || 0) + 1); });
  let q = [...cont].sort((x, y) => y[1] - x[1]); q = q.slice(0, fuoco.t === 'tutto' ? 34 : 30);
  // spessore in proporzione a ciò che si guarda; nella galassia gli archi partono dal bordo delle sfere
  const fu = N.filter(inFuoco), o = fu.reduce((x, n) => x.add(P[n.i]), V()).divideScalar(fu.length), est = Math.min(1, Math.max(...fu.map(n => P[n.i].distanceTo(o))) / 75);
  if (INS && fuoco.t === 'tutto') q = q.slice(0, 18);
  [...cp].sort((x, y) => y[1] - x[1]).slice(0, 45).forEach(([kk, v]) => { const [a, b] = kk.split('>'), A = c[a].p, B = c[b].p, su = forma === 'citta' ? 14 + A.distanceTo(B) * .3 : A.distanceTo(B) * .16; flussi.add(registra(tubo(A, B, (.16 + .16 * Math.sqrt(v)) * (fuoco.t === 'tutto' ? 1.5 : est), TINTE[AR[RAMI[a]?.area || a].gi], TINTE[AR[b].gi], su, fuoco.t === 'tutto' ? .4 : .85), a, b, v, 'altri', puntiArco(A, B, su))); });
  q.forEach(([kk, v]) => {
    const [a, b] = kk.split('>'), bordo = (u, w) => forma === 'galassia' ? c[u].p.clone().lerp(c[w].p, Math.min(.45, c[u].r / c[u].p.distanceTo(c[w].p))) : c[u].p, A = bordo(a, b), B = bordo(b, a), entra = fuoco.t !== 'tutto' && (fine ? b === fuoco.id : fuoco.t === 'area' ? b === fuoco.id : AR[b].gi === fuoco.id), r = (.1 + .13 * Math.sqrt(v)) * est;
    const col = fuoco.t === 'tutto' ? ['#3b4250', '#aeb6c4'] : entra ? [PRIMA[3], PRIMA[0]] : [DOPO[0], DOPO[3]], su = forma === 'citta' ? 14 + A.distanceTo(B) * .3 : forma === 'torre' ? -A.distanceTo(B) * .05 : A.distanceTo(B) * .16;
    flussi.add(registra(tubo(A, B, r, col[0], col[1], su, fuoco.t === 'tutto' ? .4 : .9), a, b, v, 'flusso', puntiArco(A, B, su)));
  });
  applicaLuce();
}

// discipline a cui un argomento è collegato; per una bolla (un ramo intero) la media dei suoi argomenti
const nDisc = n => n.nd ??= n.grano ? n.grano.nodi.reduce((s, x) => s + nDisc(x), 0) / n.grano.nodi.length : Mappe.discipline(n).size;
function coloreNodo(n) {
  if (fuoco.t === 'nodo') {
    if (n === fuoco.n) return C('#ffffff'); const d = ruoli.get(n); if (n.grano) return C(TINTE[AR[n.area].gi]).lerp(C(SFONDO), .8); if (d === undefined) return n.pon.includes(fuoco.n) ? C(forma === 'orbita' ? TINTE[AR[n.area].gi] : GIALLO[1]) : C('#262b35');
    const diretto = d < 0 ? fuoco.n.prima.includes(n) : fuoco.n.dopo.includes(n), r = d < 0 ? PRIMA : DOPO; return diretto ? C(r[0]) : rampa(r.slice(1), (Math.abs(d) - 1) / 9);
  }
  const g = AR[n.area].gi, c = colore === 'gruppo' ? TONO[g][n.liv - 1].clone() : colore === 'livello' ? C(LIV[n.liv - 1]) : colore === 'passi' ? rampa(PASSI, n.profondita / maxP) : colore === 'ponti' ? rampa(PON, nDisc(n) / (n.grano ? 2 : 5)) : rampa(SBL, Math.log1p(n.sbl) / Math.log1p(maxS));
  const q = n.grano && ponte ? n.grano.nodi.filter(x => Mappe.tocca(x, ponte)).length / n.grano.nodi.length : 0;   // grano acceso in proporzione
  if (q) return inFuoco(n) ? c.lerp(C(SFONDO), .7 * (1 - Math.min(1, q * 2))) : c.lerp(C(SFONDO), .84);
  return inFuoco(n) && (!ponte || !n.grano && Mappe.tocca(n, ponte)) ? c : c.lerp(C(SFONDO), .84);
}
function verso(durata = 1100) {
  const f = F[forma], z = V(1e-4, 1e-4, 1e-4); da = cur.p.length ? { p: cur.p.map(v => v.clone()), s: cur.s.map(v => v.clone()), c: cur.c.map(v => v.clone()) } : null;
  const basso = i => forma === 'citta' && fuoco.t !== 'tutto' && !inFuoco(O[i]);   // fuori dal fuoco i palazzi si abbassano
  mira = { p: f.p, s: f.s.map((v, i) => mostra(O[i]) && (!O[i].grano || forma !== 'clessidra') ? (basso(i) ? V(v.x, .3, v.z) : forma === 'citta' ? V(v.x, v.y * quota(O[i]), v.z) : inFuoco(O[i]) || O[i].grano ? v.clone().multiplyScalar(quota(O[i]) * (forma === 'torre' && O[i].grano && fuoco.t !== 'tutto' && !inFuoco(O[i]) ? .35 : 1)) : fuoco.t === 'nodo' && fuoco.n.pon.includes(O[i]) ? v : v.clone().multiplyScalar(.4)) : z), c: O.map(coloreNodo) };
  if (forma === 'citta') mira.p = f.p.map((v, i) => mostra(O[i]) ? (basso(i) ? V(v.x, .3, v.z) : quota(O[i]) < 1 ? V(v.x, v.y * quota(O[i]), v.z) : v) : V(v.x, 0, v.z));
  if (forma === 'orbita') mira.s = f.s.map((v, i) => v.x > .001 && visibile(O[i]) ? v : z);
  // da qui in poi si lavora solo su ciò che si vede prima o dopo lo spostamento
  vivi = O.filter((_, i) => mira.s[i].x > .001 || da && da.s[i].x > .001).map(n => n.i);
  if (!da || FERMO) { cur = { p: mira.p.map(v => v.clone()), s: mira.s.map(v => v.clone()), c: mira.c.map(v => v.clone()) }; tM = 1; } else { tM = 0; verso.t0 = performance.now(); verso.d = durata; }
  scrivi(); sporco = true;
}
let vivi = []; const posto = [];                          // indici disegnati; posto[k] = quale oggetto sta nella posizione k
function scrivi() {
  const cubo = forma === 'citta' && tM > .35; sfere.visible = !cubo; cubi.visible = cubo; const o = cubo ? cubi : sfere;
  let k = 0; posto.length = 0;                             // solo gli oggetti visibili arrivano alla scheda grafica
  for (const i of vivi) { if (cur.s[i].x < .001) continue; mat.compose(cur.p[i], quat, cur.s[i]); o.setMatrixAt(k, mat); o.setColorAt(k, cur.c[i]); posto[k++] = i; }
  o.count = k; o.boundingSphere = null;
  o.instanceMatrix.needsUpdate = true; o.instanceColor.needsUpdate = true;
}
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function giro(t) {
  requestAnimationFrame(giro);
  if (tM < 1) {
    tM = Math.min(1, (t - verso.t0) / verso.d); if (tM < 0) tM = 0;
    for (const i of vivi) { const k = ease(Math.min(1, Math.max(0, tM * 1.35 - .35 * O[i].profondita / maxP))); cur.p[i].lerpVectors(da.p[i], mira.p[i], k); cur.s[i].lerpVectors(da.s[i], mira.s[i], k); cur.c[i].lerpColors(da.c[i], mira.c[i], k); }
    scrivi(); sporco = true;
  }
  if (camT) { const k = ease(Math.min(1, (t - camT.t0) / camT.d)); cam.position.lerpVectors(camT.p0, camT.p1, k); ctl.target.lerpVectors(camT.q0, camT.q1, k); sporco = true; if (k >= 1) camT = null; }
  muovi(t); ctl.update(); if (!sporco) return; sporco = false; ren.render(scena, cam); etichette();
}

const DIR = { orbita: V(0, 1, .78), galassia: V(.1, 1.25, .75), torre: V(.25, .5, 1), citta: V(-.25, .8, .85), clessidra: V(.1, .22, 1) };
function inquadra() {
  const P = F[forma].p, S = F[forma].s, solo = fuoco.t === 'nodo' && forma !== 'clessidra', pt = [], m = V();
  if (forma === 'orbita') { [...orb.voci, { p: V(), r: orb.piatto }].forEach(v => { for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) pt.push(V(v.p.x + a * v.r, v.p.y + b * v.r * (v.ruolo && fuoco.t === 'tutto' ? .8 : .4), v.p.z + a * b * v.r)); m.add(v.p); }); }
  else O.forEach((n, i) => { if (!solo && !mostra(n)) return; if (solo ? (n === fuoco.n || fuoco.n.prima.includes(n) || fuoco.n.dopo.includes(n) || fuoco.n.pon.includes(n)) : inFuoco(n)) { const q = S[i]; for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) pt.push(V(P[i].x + a * q.x, P[i].y + b * q.y, P[i].z + a * b * q.z)); m.add(P[i]); } });
  m.divideScalar(pt.length / 4 || 1); if ((fuoco.t === 'tutto' || fuoco.t === 'gruppo') && forma === 'torre') ordA.forEach(a => pt.push(centri.torre[a].p));
  let dir = DIR[forma].clone(); if (forma === 'torre' && fuoco.t !== 'tutto') { const o = V(m.x, 0, m.z); if (o.length() > 12) dir = o.normalize().setY(.35); }
  dir.normalize(); const dx = V().crossVectors(V(0, 1, 0), dir).normalize(), su = V().crossVectors(dir, dx), largo = W > 900, conLeg = largo && $('#leg').open, colon = forma === 'orbita' && fuoco.t !== 'tutto';
  // parte libera dello schermo: a destra c'è la legenda, sotto la barra
  const tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect, uh = Math.max(.3, (W - (conLeg ? 350 : 50) - (colon ? (largo ? fuoco.t === 'nodo' ? 580 : 480 : 170) : 0)) / W), uv = Math.max(.5, (H - (largo ? forma === 'orbita' ? 205 : 165 : 220)) / H), min = fuoco.t === 'nodo' && forma !== 'orbita' ? 40 : 16;
  const q1 = m.clone(); let dist = min;
  for (let k = 0; k < 14; k++) {
    let l = 1e9, r = -1e9, b = 1e9, t = -1e9;
    pt.forEach(p => { tmp.copy(p).sub(q1); const z = Math.max(dist - tmp.dot(dir), 1), x = tmp.dot(dx) / z / th, y = tmp.dot(su) / z / tv; l = Math.min(l, x); r = Math.max(r, x); b = Math.min(b, y); t = Math.max(t, y); });
    q1.addScaledVector(dx, (l + r) / 2 * dist * th).addScaledVector(su, (b + t) / 2 * dist * tv); dist = Math.max(min, dist * Math.max((r - l) / 2 / uh, (t - b) / 2 / uv));
  }
  if (forma === 'galassia' && (fuoco.t === 'area' || fuoco.t === 'gruppo')) dist *= fuoco.t === 'area' ? 1.9 : 1.15;   // si allarga quanto basta per vedere dove vanno gli archi
  const p1 = q1.clone().addScaledVector(dir, dist);
  if (FERMO || !inquadra.gia) { cam.position.copy(p1); ctl.target.copy(q1); inquadra.gia = true; } else camT = { p0: cam.position.clone(), q0: ctl.target.clone(), p1, q1, t0: performance.now(), d: 1100 };
  sporco = true;
}

// ---------- etichette (poche, per priorità, mai sovrapposte) ----------
const vivaio = [];
function etichette() {
  colonne();
  const L = [], P = tM < 1 ? cur.p : F[forma].p, nodo = fuoco.t === 'nodo', c = centri[forma];
  const agg = (p, txt, cls, pr, az, dy = 0, pt) => L.push({ p, txt, cls, pr, az, dy, pt });
  const eN = (n, pr, cls = '') => agg(forma === 'citta' ? V(P[n.i].x, P[n.i].y + cur.s[n.i].y, P[n.i].z) : P[n.i], `${n.id} ${n.titolo.length > 40 ? n.titolo.slice(0, 38) + '…' : n.titolo}`, cls, pr, () => vai({ t: 'nodo', n }), -13);
  if (tM >= 1 && forma === 'orbita') {
    const figliV = orb.voci.filter(v => v.ruolo === 'figlio'), tutto = fuoco.t === 'tutto', sc = H / 2 / Math.tan(cam.fov * Math.PI / 360);
    figliV.forEach(v => { const f = daChiave(v.k); if (f.t === 'nodo' && !visibile(f.n)) return; const px = v.r * sc / v.p.distanceTo(cam.position), on = !legati || legati.has(v.k) || [...legati].some(k => dentroK(k, v.k)), solo = legati && on ? 1e6 : 0;
      if (tutto) agg(v.p, v.piccolo ? nomeK(v.k).split(/, | e /)[0].replace('Scuola', 'Pedagogia') : nomeK(v.k), (v.piccolo ? 'pic' : 'gruppo') + (on ? '' : ' spenta'), 2e5 + nodiK(v.k).length + solo, () => vai(f), px * .55, TINTE[giDi(v.k)]);
      else agg(v.p, acceso === v.k ? nomeK(v.k).slice(0, 44) : v.k.replace(/^[a-z]{3}:/, ''), 'cod' + (on ? '' : ' spenta'), acceso === v.k ? 4e6 : 3e5, () => vai(f), f.t === 'ramo' ? -px + 4 : 0); });
    if (!tutto) agg(V(), fuoco.t === 'nodo' ? fuoco.n.id : nomeF(fuoco).slice(0, 40), 'scelto', 3e6, null);
    curve.forEach(c => { if (c.tipo === 'coppia' && legati && c.m.material.opacity > .5) agg(c.punti[7], String(c.n), 'num', 1.1e6 + c.n, () => scegliCurva(c)); });
    if (!tutto) { const x = orb.R * .8; if (orb.fili.some(q => q.tipo === 'entra')) agg(V(-x, 0, 0), '← serve prima', 'asse prima', 8e4, null); if (orb.fili.some(q => q.tipo === 'esce')) agg(V(x, 0, 0), 'si apre dopo →', 'asse dopo', 8e4, null); }
  } else if (tM >= 1) {
    if (legati) legati.forEach(k => { const f = daChiave(k); if (f.t !== 'gruppo' && f.t !== 'nodo' && c?.[k]) agg(forma === 'galassia' ? c[k].p.clone().setY(c[k].p.y + c[k].r + 1) : c[k].p, nomeK(k), 'area', 2e6, () => vai(f), 0, TINTE[giDi(k)]); });
    if (nodo) { eN(fuoco.n, 1e6, 'scelto'); [...fuoco.n.prima, ...fuoco.n.dopo, ...(forma === 'clessidra' ? [] : fuoco.n.pon)].filter(visibile).forEach(n => eN(n, 5e4 + n.sbl)); if (forma === 'clessidra') { ruoli.forEach((d, n) => { if (visibile(n)) eN(n, 1000 - Math.abs(d) * 50 + n.sbl / maxS); }); anelli.forEach(a => { if (Math.abs(a.d) % 2 || Math.abs(a.d) === anelli.length) agg(V(a.d * CX, -a.R, 0), a.d < 0 ? `${-a.d} pass${a.d === -1 ? 'o' : 'i'} prima` : `${a.d} pass${a.d === 1 ? 'o' : 'i'} dopo`, 'asse', 6e4 - Math.abs(a.d), null, 12); }); } }
    if (sopraNodo && !nodo && !sopraNodo.grano) eN(sopraNodo, 9e5); if (sopraNodo?.grano) agg(P[sopraNodo.i], `${sopraNodo.id} ${sopraNodo.titolo}`, '', 9e5, null, -16);
    if (c) {
      const aree = fuoco.t === 'tutto' || fuoco.t === 'gruppo' ? ordA.filter(a => fuoco.t === 'tutto' || AR[a].gi === fuoco.id) : [];
      aree.forEach(a => agg(forma === 'galassia' ? c[a].p.clone().setY(c[a].p.y + c[a].r + 1) : c[a].p, `${a} ${AR[a].nome}`, 'area', 1e5 + AR[a].nodi.length, () => vai({ t: 'area', id: a }), 0, TINTE[AR[a].gi]));
      if (fuoco.t !== 'tutto') ordA.forEach(a => { if (!aree.includes(a) && a !== (fuoco.t === 'area' ? fuoco.id : null)) agg(c[a].p, `${a} ${AR[a].nome}`, 'asse', nodo ? 50 : 300 + AR[a].nodi.length, () => vai({ t: 'area', id: a })); });
      if (fuoco.t === 'area') AR[fuoco.id].rami.forEach(b => agg(c[b.id].p, `${b.id} ${b.nome}`, 'area', 1e4 + b.nodi.length, () => vai({ t: 'ramo', id: b.id }), forma === 'citta' ? 0 : -8));
      if (fuoco.t === 'ramo') RAMI[fuoco.id].nodi.filter(visibile).forEach(n => eN(n, 1e4 + n.sbl));
    }
    if (forma === 'torre') { const re = T.R0 + 4 * T.DR + 3, a = Math.atan2(cam.position.z - ctl.target.z, cam.position.x - ctl.target.x) + 1.75; for (let d = 0; d <= maxP; d += 5) agg(V(Math.cos(a) * re, d * T.H, Math.sin(a) * re), d ? `${d} passi` : 'base', 'asse', 2e5); }
  }
  const occ = []; let u = 0; const mob = W <= 900, max = mob ? (forma === 'orbita' ? 26 : 14) : forma === 'orbita' ? 90 : 46; const proib = [$('#forme'), $('#pari'), $('#leg'), $('#basso')].map(e => [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]);
  L.sort((a, b) => b.pr - a.pr);
  for (const l of L) {
    if (u >= max) break; tmp.copy(l.p).project(cam); if (tmp.z > 1 || Math.abs(tmp.x) > 1 || Math.abs(tmp.y) > 1) continue;
    const w = (l.txt.length * (/gruppo/.test(l.cls) ? 8.3 : /area|scelto/.test(l.cls) ? 7.3 : 6.3)) + (l.pt ? 26 : 13), h = 21, x = Math.min(Math.max((tmp.x + 1) / 2 * W - w / 2, 4), W - w - 4), y0 = (1 - tmp.y) / 2 * H + l.dy - h / 2;
    // se il posto è occupato prova poco sopra o poco sotto
    let y = null; for (const o of l.cls === 'area' || l.cls === 'gruppo' ? [0, 23, -23, 46] : [0]) if (![...occ, ...proib].some(q => x < q[2] && x + w > q[0] && y0 + o < q[3] + 2 && y0 + o + h > q[1] - 2)) { y = y0 + o; break; }
    if (y === null) continue; occ.push([x, y, x + w, y + h]);
    let e = vivaio[u]; if (!e) { e = document.createElement('button'); e.tabIndex = -1; $('#et').append(e); vivaio.push(e); }
    const cl = 'et ' + l.cls; if (e.className !== cl) e.className = cl; const html = (l.pt ? `<span class="pt" style="background:${l.pt}"></span>` : '') + esc(l.txt); if (e._h !== html) { e.innerHTML = html; e._h = html; }
    e._k = l.k; e.onclick = l.az; e.style.pointerEvents = l.az ? '' : 'none'; e.style.display = ''; e.style.transform = `translate(${x + w / 2}px,${y}px) translateX(-50%)`; u++;
  }
  for (; u < vivaio.length; u++) vivaio[u].style.display = 'none';
}

// nomi dei vicini in due colonne ai lati, ognuno unito alla sua sfera da una linea: nessun nome può essere scambiato
let etCol = [];
function preparaColonne() {
  const el = $('#nomi'), corto = W <= 900; etCol = [];
  if (forma !== 'orbita' || fuoco.t === 'tutto') { el.innerHTML = ''; $('#guidaCol').innerHTML = ''; return; }
  const V1 = orb.voci.filter(v => v.ruolo === 'vicino'), nome = k => { const f = daChiave(k), t = f.t === 'gruppo' ? GR[f.id].nome : f.t === 'area' ? AR[k].nome : f.t === 'ramo' ? RAMI[k].nome : f.n.titolo, m = corto ? 15 : 31; return `${f.t === 'gruppo' ? '' : `<b>${corto ? k.replace(/^[a-z]{3}:/, '') : k}</b> `}${esc(t.length > m ? t.slice(0, m - 1) + '…' : t)}`; };
  el.innerHTML = V1.map((v, i) => `<div class="vo" data-i="${i}" data-k="${v.k}"><button data-k="${v.k}" title="${esc(nomeK(v.k))}"><i class="pt" style="background:${TINTE[giDi(v.k)]}"></i>${nome(v.k)}</button>${corto || fuoco.t === 'nodo' ? '' : ['entra', 'esce', 'altri'].filter(t => v[t]).map(t => `<button class="c ${t}" data-t="${t}" data-k="${v.k}" title="${v[t]} ${TIPO[t]}: elenco">${v[t]}</button>`).join('')}</div>`).join('');
  $('#guidaCol').innerHTML = V1.map(v => `<polyline style="stroke:${TINTE[giDi(v.k)]}"/>`).join('');
  etCol = V1.map((v, i) => ({ v, e: el.children[i], l: $('#guidaCol').children[i], w: 0 })); etCol.forEach(o => { o.w = o.e.offsetWidth; o.v.mostra = daChiave(o.v.k).t !== 'nodo' || visibile(daChiave(o.v.k).n); if (!o.v.mostra) o.e.style.display = 'none'; });
}
function colonne() {
  if (!etCol.length) { $('#fuori').textContent = ''; return; } const corto = W <= 900, sc = H / 2 / Math.tan(cam.fov * Math.PI / 360), alto = corto ? 104 : 104, basso = H - (corto ? 160 : 84), passo0 = corto ? 19 : 25; $('#guidaCol').setAttribute('viewBox', `0 0 ${W} ${H}`);
  const Q = etCol.filter(o => o.v.mostra).map(o => { const s = sch(o.v.p) || [-99, -99]; return { o, x: s[0], y: s[1], r: o.v.r * sc / o.v.p.distanceTo(cam.position) }; }), c = sch(V()) || [W / 2, H / 2], sx = Math.min(...Q.map(q => q.x - q.r)), dx = Math.max(...Q.map(q => q.x + q.r)), lim = $('#leg').open && !corto ? W - 292 : W - 8;
  let fuori = 0;
  [Q.filter(q => q.x < c[0]), Q.filter(q => q.x >= c[0])].forEach((L, lato) => {
    // se i nomi non ci stanno prima si avvicinano, poi restano quelli con più legami; gli altri sono nell'elenco a fianco e compaiono passando sulla sfera
    const passoY = Math.max(19, Math.min(passo0, (basso - alto) / Math.max(1, L.length - 1))), posti = Math.floor((basso - alto) / passoY + 1.01), n = q => (legSel || acceso) && legati?.has(q.o.v.k) ? 1e6 : (q.o.v.entra || 0) + (q.o.v.esce || 0) + (q.o.v.altri || 0);
    const tieni = L.length > posti || corto ? new Set([...L].sort((a, b) => n(b) - n(a)).slice(0, posti).filter(q => !corto || n(q))) : null;
    L.forEach(q => { const si = !tieni || tieni.has(q); q.o.e.style.display = si ? '' : 'none'; q.o.l.style.display = si ? '' : 'none'; if (!si) fuori++; }); if (tieni) L = L.filter(q => tieni.has(q));
    // in ordine d'altezza, senza sovrapporsi: due passate, prima verso il basso poi verso l'alto
    L.sort((a, b) => a.y - b.y); let y = alto; L.forEach(q => { q.Y = Math.max(y, q.y); y = q.Y + passoY; }); y = basso; [...L].reverse().forEach(q => { q.Y = Math.min(y, q.Y); y = q.Y - passoY; });
    L.forEach(q => { const w = q.o.w, X = lato ? Math.min(dx + 22, lim - w) : Math.max(sx - 22 - w, 8), bordo = lato ? X - 3 : X + w + 3, gomito = lato ? bordo - 9 : bordo + 9, d = Math.hypot(gomito - q.x, q.Y - q.y) || 1, x0 = q.x + (gomito - q.x) / d * q.r, y0 = q.y + (q.Y - q.y) / d * q.r;
      const on = !legati || legati.has(q.o.v.k); q.o.e.style.transform = `translate(${X.toFixed(1)}px,${(q.Y - 11).toFixed(1)}px)`; q.o.e.style.opacity = on ? 1 : .42; q.o.l.setAttribute('points', `${x0.toFixed(1)},${y0.toFixed(1)} ${gomito.toFixed(1)},${q.Y.toFixed(1)} ${bordo.toFixed(1)},${q.Y.toFixed(1)}`); q.o.l.style.opacity = on ? .75 : .1; });
  });
  const t = fuori ? `${fuori} vicini senza nome qui: sono nell'elenco` : ''; if ($('#fuori').textContent !== t) $('#fuori').textContent = t;
}

// ---------- puntatore ----------
const raggio = new THREE.Raycaster();
function trova(mx, my) {
  if (forma === 'citta' && tM >= 1) {
    raggio.setFromCamera(new THREE.Vector2(mx / W * 2 - 1, 1 - my / H * 2), cam); const a = raggio.intersectObject(cubi)[0]; return a ? O[posto[a.instanceId]] : null;
  }
  let m = null, best = 1e9; const sc = H / 2 / Math.tan(cam.fov * Math.PI / 360);
  posto.forEach(i => { const n = O[i]; if (forma === 'clessidra' && !inFuoco(n)) return; const z = tmp.copy(cur.p[i]).distanceTo(cam.position); tmp.project(cam); if (tmp.z > 1) return; const d = Math.hypot((tmp.x + 1) / 2 * W - mx, (1 - tmp.y) / 2 * H - my), r = Math.max(7, cur.s[i].x * sc / z + 2); if (d < r) { const p = z + d * 2 + (inFuoco(n) ? 0 : 1e4); if (p < best) { best = p; m = n; } } });
  return m;
}
// Un clic scende di un solo gradino nella gerarchia; doppio clic va dritto all'argomento
const gradino = n => { if (fuoco.t === 'nodo') return { t: 'nodo', n }; if (fuoco.t === 'tutto' || fuoco.t === 'gruppo' || (fuoco.t === 'area' && n.area !== fuoco.id) || (fuoco.t === 'ramo' && n.area !== RAMI[fuoco.id].area)) return { t: 'area', id: n.area }; if (fuoco.t === 'area' || n.ramo !== fuoco.id) return { t: 'ramo', id: n.ramo }; return { t: 'nodo', n }; };
const nomeF = f => f.t === 'tutto' ? 'Tutta la mappa' : f.t === 'gruppo' ? GR[f.id].nome : f.t === 'area' ? `${f.id} ${AR[f.id].nome}` : f.t === 'ramo' ? `${f.id} ${RAMI[f.id].nome}` : `${f.n.id} ${f.n.titolo}`;
function eventi(el) {
  let giu = null, tim = null; const loc = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  el.addEventListener('pointerdown', e => giu = [e.clientX, e.clientY]);
  el.addEventListener('pointermove', e => {
    if (e.buttons || e.pointerType === 'touch') { $('#tip').style.display = 'none'; return; }
    const n = sotto(...loc(e)), t = $('#tip'), vicino = () => { t.style.display = 'block'; t.style.left = Math.min(e.clientX + 14, innerWidth - t.offsetWidth - 8) + 'px'; t.style.top = Math.min(e.clientY + 14, innerHeight - t.offsetHeight - 8) + 'px'; }; if (n !== sopraNodo) { sopraNodo = n; sporco = true; }
    if (!n) {
      const zc = forma === 'orbita' ? trovaZona(...loc(e)) : null, c = zc ? null : trovaCurva(...loc(e)), z = zc || (c ? null : trovaZona(...loc(e))); el.style.cursor = z || c ? 'pointer' : 'grab'; accendi(z || c || null);
      if (z) { const f = daChiave(z), q = curve.filter(x => tocca(x, z)), io = fuoco.t === 'tutto' ? null : chiaveF(fuoco), v = forma === 'orbita' && orb.voci.find(x => x.k === z && x.ruolo === 'vicino'); t.innerHTML = `<b>${esc(nomeK(z))}</b><small>${f.t === 'nodo' ? `livello ${livT(f.n)} · sblocca ${f.n.sbl}` : `${nodiK(z).length} argomenti`}</small>${v && io ? `<small>${[v.entra && `${v.entra} servono prima`, v.esce && `${v.esce} si aprono dopo`, v.altri && `${v.altri} collegamenti tra discipline`].filter(Boolean).join(' · ') || 'Nessun legame diretto'}</small>` : ''}<small>Clic: vai qui</small>`; vicino(); }
      else if (c) { t.innerHTML = `${titoloCurva(c)}<small>${c.n} ${c.n === 1 ? 'legame' : 'legami'}. Clic: elenco</small>`; vicino(); } else t.style.display = 'none';
      return;
    }
    el.style.cursor = 'pointer'; accendi(fuoco.t === 'nodo' ? n.id : n.area === areaAperta() ? n.ramo : n.area); const g = gradino(n);
    if (n.grano) t.innerHTML = `<b>${n.id}</b> ${esc(n.titolo)}<small>${esc(AR[n.area].nome)}<br>${n.grano.nodi.length} argomenti in questo ramo</small><small>Clic: apri ${esc(nomeF(g))}</small>`; else t.innerHTML = `<b>${n.id}</b> ${esc(n.titolo)}<small>${esc(AR[n.area].nome)} › ${esc(RAMI[n.ramo].nome)}<br>livello ${livT(n)} · ${n.profondita} passi dalla base · sblocca ${n.sbl}</small><small>${g.t === 'nodo' ? 'Clic: seleziona' : `Clic: apri ${esc(nomeF(g))}. Doppio clic: seleziona`}</small>`;
    t.style.display = 'block'; t.style.left = Math.min(e.clientX + 14, innerWidth - t.offsetWidth - 8) + 'px'; t.style.top = Math.min(e.clientY + 14, innerHeight - t.offsetHeight - 8) + 'px';
  });
  el.addEventListener('pointerleave', () => { $('#tip').style.display = 'none'; sopraNodo = null; accendi(null); sporco = true; });
  el.addEventListener('click', e => { if (!giu || Math.hypot(e.clientX - giu[0], e.clientY - giu[1]) > 5) return; const n = sotto(...loc(e)); if (!n) { const zc = forma === 'orbita' ? trovaZona(...loc(e)) : null, c = zc ? null : trovaCurva(...loc(e), e.pointerType === 'touch'), z = zc || (c ? null : trovaZona(...loc(e))); if (z) vai(daChiave(z)); else if (c) scegliCurva(c); else if (legSel) scegliCurva(null); return; } clearTimeout(tim); if (n.grano) return vai(e.detail > 1 || n.area === areaAperta() ? { t: 'ramo', id: n.ramo } : { t: 'area', id: n.area }); if (e.detail > 1 || fuoco.t === 'nodo') vai({ t: 'nodo', n: e.detail > 1 && el._n ? el._n : n }); else { el._n = n; tim = setTimeout(() => vai(gradino(n)), 230); } });
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (legSel) scegliCurva(null); else if ($('#cerca').value) { $('#cerca').value = ''; pannello(); } else su(); } else if (!e.target.matches?.('input, select') && !e.metaKey && !e.ctrlKey && !e.altKey) { if (e.key === 'ArrowRight') accanto(1); else if (e.key === 'ArrowLeft') accanto(-1); else if (e.key === 'ArrowDown') { const g = figli(fuoco); if (g.length) vai(daChiave(g.includes(daDove) ? daDove : g[0])); } else if (e.key === 'ArrowUp') su(); else return; e.preventDefault(); } });
}
// mappe piccole (saperi di supporto): ogni gruppo è un'area sola, quindi il gradino "gruppo" si salta
const mono = () => !INS && GR.every(g => g.aree.length === 1);
const genitori = f => { const o = [{ t: 'tutto' }]; if (f.t === 'tutto') return o; const a = f.t === 'nodo' ? f.n.area : f.t === 'ramo' ? RAMI[f.id].area : f.t === 'area' ? f.id : null; if (!mono()) o.push({ t: 'gruppo', id: a ? AR[a].gi : f.id }); if (a) o.push({ t: 'area', id: a }); if (f.t === 'ramo' || f.t === 'nodo') o.push({ t: 'ramo', id: f.t === 'ramo' ? f.id : f.n.ramo }); if (f.t === 'nodo') o.push(f); return o; };
let daDove = null;   // da dove si è risaliti: ↓ ci riporta lì
const su = () => { const g = genitori(fuoco); if (g.length > 1) { daDove = chiaveF(fuoco); vai(g[g.length - 2]); } };

// ---------- riconoscere i legami ----------
// Ogni arco disegnato è registrato in "curve" con i suoi due capi: si può indicare, evidenziare, cliccare per avere l'elenco esatto.
let curve = [], solidi = [], acceso = null, legSel = null;   // acceso = chiave di un'area/ramo/argomento, oppure una curva
const TIPO = { entra: 'servono prima', esce: 'si aprono dopo', altri: 'collegamenti tra discipline', coppia: 'legami', interno: 'legami di propedeuticità', flusso: 'legami di propedeuticità' };
const registra = (m, a, b, n, tipo, punti) => { m.userData = { op: m.material.opacity }; const c = { m, a, b, n, tipo, punti }; m.userData.c = c; curve.push(c); return m; };
const puntiArco = (a, b, su, k = 14) => { const m = a.clone().add(b).multiplyScalar(.5); m.y += su; const cv = new THREE.QuadraticBezierCurve3(a, m, b); return cv.getPoints(k); };
const freccia = (pt, dir, r, col) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, r * 2.6, 12), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .95 })); m.position.copy(pt); m.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().normalize()); return m; };
const sch = p => { tmp.copy(p).project(cam); return tmp.z > 1 ? null : [(tmp.x + 1) / 2 * W, (1 - tmp.y) / 2 * H]; };
// l'argomento sotto il puntatore; se è fuori dal fuoco e ci passa un arco, vince l'arco
function sotto(mx, my) { if (forma === 'orbita') return null; const n = trova(mx, my); return n && fuoco.t !== 'tutto' && !inFuoco(n) && trovaCurva(mx, my) ? null : n; }
function trovaCurva(mx, my, tocco) {
  let best = tocco ? 15 : 8, m = null;
  for (const c of curve) { if (c.tipo === 'interno' && c.m.material.opacity < .1) continue; let q = null; for (const p of c.punti) { const s = sch(p); if (s && q) { const dx = s[0] - q[0], dy = s[1] - q[1], l = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((mx - q[0]) * dx + (my - q[1]) * dy) / l)), d = Math.hypot(q[0] + t * dx - mx, q[1] + t * dy - my); if (d < best) { best = d; m = c; } } q = s; } }
  return m;
}
// zone cliccabili: tutta la sfera, la lastra o lo spicchio di un'area, non solo i suoi punti
function trovaZona(mx, my) {
  if (tM < 1) return null; raggio.setFromCamera(new THREE.Vector2(mx / W * 2 - 1, 1 - my / H * 2), cam);
  if (forma === 'orbita') { const sc = H / 2 / Math.tan(cam.fov * Math.PI / 360); let m = null, best = 1e9; orb.voci.forEach(v => { const z = v.p.distanceTo(cam.position), s = sch(v.p); if (!s) return; const d = Math.hypot(s[0] - mx, s[1] - my), r = Math.max(11, v.r * sc / z + 3); if (d < r && z + d < best) { best = z + d; m = v.k; } }); return m; }
  if (forma === 'galassia') { let m = null, best = 1e9; const s = new THREE.Sphere(), q = V(); ordA.forEach(a => { const c = centri.galassia[a]; s.set(c.p, c.r + 1.6); if (raggio.ray.intersectSphere(s, q)) { const d = q.distanceTo(raggio.ray.origin); if (d < best) { best = d; m = a; } } }); return m; }
  if (forma === 'citta') { const h = guida.children[0] && raggio.intersectObject(guida.children[0])[0]; if (!h) return null; const k = lastre[h.instanceId].k; if (fuoco.t === 'tutto' || fuoco.t === 'gruppo') return AR[k] ? k : RAMI[k] ? RAMI[k].area : k; return k; }
  if (forma === 'torre') { const q = V(); if (!raggio.ray.intersectPlane(new THREE.Plane(V(0, 1, 0), 3), q)) return null; const R = Math.hypot(q.x, q.z), an = (Math.atan2(q.z, q.x) + Math.PI * 2) % (Math.PI * 2); return R > T.R0 && R < T.R0 + 4 * T.DR + 8 ? ordA.find(a => an >= T.sett[a][0] && an <= T.sett[a][1]) || null : null; }
  return null;
}
const tocca = (c, k) => { const d = x => x === k || (daChiave(k).t !== 'nodo' && nodiK(k).length && dentroK(x, k)); return d(c.a) || d(c.b); };
const dentroK = (x, k) => { const f = daChiave(x); return f.t === 'gruppo' ? false : /^g\d+$/.test(k) ? giDi(x) === +k.slice(1) : f.t === 'ramo' ? RAMI[x].area === k : f.t === 'nodo' ? f.n.ramo === k || f.n.area === k : false; };
let legati = null;                                         // chiavi legate a ciò che è acceso: le altre etichette si attenuano
function accendi(x) {
  if (x === acceso) return; acceso = x; applicaLuce();
}
function applicaLuce() {
  const x = acceso ?? legSel, uno = x && typeof x === 'object'; legati = null; svuotaPalline();
  if (x) { legati = new Set(uno ? [x.a, x.b] : [x]); if (!uno) curve.forEach(c => { if (tocca(c, x)) { legati.add(c.a); legati.add(c.b); } }); }
  const su = c => !x || (uno ? c === x || (c.a === x.a && c.b === x.b && c.tipo === x.tipo) : tocca(c, x)), nulla = x && !uno && !curve.some(su);
  if (nulla) legati = null;
  curve.forEach(c => { const v = !x || nulla ? c.m.userData.op : su(c) ? Math.max(.95, c.m.userData.op) : .05; c.m.material.opacity = v; if (c.f) c.f.material.opacity = v; if (x && !nulla && su(c)) palline(c); });
  solidi.forEach(q => { q.m.material.opacity = !legati || legati.has(q.k) || !uno && dentroK(q.k, x) ? q.op : q.op * .28; });
  sporco = true;
}
// palline che scorrono lungo i legami accesi: danno il verso
let corsa = []; const svuotaPalline = () => { corsa.forEach(q => { scena.remove(q.m); q.m.geometry.dispose(); q.m.material.dispose(); }); corsa = []; };
function palline(c) {
  if (FERMO || corsa.length > 40 || c.tipo === 'altri' || c.tipo === 'coppia') return;
  const m = new THREE.Mesh(new THREE.SphereGeometry(.55, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })); scena.add(m); corsa.push({ m, c });
}
function muovi(t) { corsa.forEach(q => { const P = q.c.punti, inv = q.c.tipo === 'entra', k = (t / 1700) % 1, x = (inv ? 1 - k : k) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(x)); q.m.position.lerpVectors(P[i], P[i + 1], x - i); }); if (corsa.length) sporco = true; }
// tutti i legami fra due chiavi, argomento per argomento
function elencoLegami(a, b, tipo) {
  const o = [], dir = (s, t) => tipo === 'altri' ? 0 : sta(s, a) && sta(t, b) ? 1 : sta(s, b) && sta(t, a) ? -1 : 0;
  if (tipo !== 'altri') archi.forEach(([s, t]) => { if (!visibile(s) || !visibile(t)) return; const d = dir(s, t); if (!d || tipo === 'entra' && d > 0 || (tipo === 'esce' || tipo === 'interno' || tipo === 'flusso') && d < 0) return; o.push({ s, t, tipo: 'prima' }); });
  if (tipo === 'altri' || tipo === 'coppia') legami.forEach(([s, t, q]) => { if (!visibile(s) || !visibile(t)) return; if (sta(s, a) && sta(t, b) || sta(s, b) && sta(t, a)) o.push({ s, t, tipo: q }); });
  return o;
}
const fraseCurva = c => c.tipo === 'entra' ? [c.b, c.a, 'serve a'] : c.tipo === 'altri' || c.tipo === 'coppia' ? [c.a, c.b, 'e'] : [c.a, c.b, 'serve a'];
const titoloCurva = c => { const [x, y, v] = fraseCurva(c); return `<b>${esc(nomeK(x))}</b> ${v} <b>${esc(nomeK(y))}</b>`; };
function scegliCurva(c) { legSel = c; acceso = null; $('#tip').style.display = 'none'; applicaLuce(); pannello(); legSel && $('#corpo').focus?.(); }
const QUALE = { prima: 'serve a', corrisponde: 'stesso tema', vicino: 'tema vicino', richiede: 'richiede', sostiene: 'aiuta a capire' };
function pannelloCurva(c) {
  const L = elencoLegami(c.a, c.b, c.tipo), [x, y] = fraseCurva(c);
  return `<h2>${titoloCurva(c)}</h2><p class="nota">${L.length} ${L.length === 1 ? 'legame' : 'legami'}: ${TIPO[c.tipo]}.</p><div class="azioni"><button class="bt" data-z="${az(daChiave(x))}">Vai a ${esc(nomeK(x).slice(0, 32))}</button><button class="bt" data-z="${az(daChiave(y))}">Vai a ${esc(nomeK(y).slice(0, 32))}</button><button class="bt" id="aTogli">Chiudi</button></div>` +
    L.slice(0, 150).map(q => `<div class="lg">${rigaN(q.s)}<small>${QUALE[q.tipo] || q.tipo}</small>${rigaN(q.t)}</div>`).join('') + (L.length > 150 ? `<p class="nota">E altri ${L.length - 150}.</p>` : '');
}
// striscia dei pari grado: dove sei e dove puoi andare restando allo stesso livello
function striscia() {
  const L = pari(), io = fuoco.t === 'tutto' ? null : chiaveF(fuoco), g = genitori(fuoco), su1 = g.length > 1 ? g[g.length - 2] : null, che = fuoco.t === 'tutto' || fuoco.t === 'gruppo' ? (INS ? 'Discipline' : mono() ? 'Aree' : 'Gruppi') : fuoco.t === 'area' ? 'Aree' : fuoco.t === 'ramo' ? 'Rami' : 'Argomenti';
  $('#pari').innerHTML = `${su1 ? `<button class="su" title="Risali a: ${esc(nomeF(su1))} (Esc)" aria-label="Risali a ${esc(nomeF(su1))}">↑ ${esc(su1.t === 'tutto' ? 'Tutto' : nomeF(su1).slice(0, 26))}</button>` : ''}<span class="che">${che}</span><button class="fr" data-d="-1" title="Precedente (←)" aria-label="Precedente">‹</button><div class="lista">${L.map(k => { const f = daChiave(k), t = f.t === 'gruppo' ? GR[f.id].nome : f.t === 'nodo' ? f.n.titolo : f.t === 'area' ? AR[k].nome : RAMI[k].nome; return `<button data-k="${k}" ${k === io ? 'aria-current="true"' : ''} title="${esc(nomeK(k))}"><i class="pt" style="background:${TINTE[giDi(k)]}"></i>${f.t === 'gruppo' ? '' : `<b>${k.replace(/^[a-z]{3}:/, '')}</b> `}${esc(t.length > 24 ? t.slice(0, 23) + '…' : t)}</button>`; }).join('')}</div><button class="fr" data-d="1" title="Successivo (→)" aria-label="Successivo">›</button>`;
  const c = $('#pari [aria-current]'), l = $('#pari .lista'); if (c) l.scrollLeft = c.offsetLeft - l.offsetLeft - l.clientWidth / 2 + c.offsetWidth / 2;
}
const accanto = d => { const L = pari(), i = fuoco.t === 'tutto' ? (d > 0 ? -1 : 0) : L.indexOf(chiaveF(fuoco)); vai(daChiave(L[(i + d + L.length) % L.length])); };

// ---------- navigazione ----------
const FAI = Object.fromEntries(Object.entries({ galassia, torre, citta }).map(([k, f]) => [k, () => { if (!F[k]) f(); }]));   // una forma si calcola solo quando serve
function vai(f, nuova) {
  if (f.t === 'gruppo' && mono()) f = { t: 'area', id: GR[f.id].aree[0] };
  const prec = forma; if (nuova) forma = nuova;
  if (forma === 'clessidra' && f.t !== 'nodo') { if (nuova === 'clessidra') f = { t: 'nodo', n: esempio(f) }; else forma = vai.ultima || 'orbita'; }
  if (forma !== 'clessidra') vai.ultima = forma;
  fuoco = f; ruoli = null; sopraNodo = null; acceso = legSel = null; legati = null; $('#tip').style.display = 'none';
  if (f.t === 'nodo') { ruoli = new Map(); catena(f.n, 'prima').forEach((d, n) => ruoli.set(n, -d)); catena(f.n, 'dopo').forEach((d, n) => ruoli.set(n, d)); if (forma === 'clessidra') clessidra(); if (f.n.profondita > passo) { passo = maxP; $('#passo').value = passo; } }
  FAI[forma]?.(); if (forma === 'orbita') orbita();
  $('#cerca').value = ''; verso(prec === forma && forma !== 'clessidra' ? 650 : 1200); disegnaGuida(); disegnaFlussi(); inquadra(); pannello(); legenda(); testoPasso(); bottoni(); striscia(); preparaColonne();
  const h = '#' + forma + (f.t === 'tutto' ? '' : '/' + chiaveF(f)); if (h !== decodeURIComponent(location.hash)) history[vai.muto ? 'replaceState' : 'pushState'](null, '', h);   // il tasto Indietro del browser torna al passo prima
}
// se non c'è un argomento scelto, la clessidra parte dal più "centrale": molti prerequisiti e molti sviluppi
function esempio(f) { const v = fuoco; fuoco = f; const q = N.filter(inFuoco); fuoco = v; return q.map(n => [n, catena(n, 'prima').size * n.sbl]).sort((a, b) => b[1] - a[1])[0][0]; }
function aggiorna() { if (forma === 'orbita') { orbita(); disegnaGuida(); preparaColonne(); } verso(380); disegnaFlussi(); testoPasso(); }
function testoPasso() { const k = N.filter(n => visibile(n) && inFuoco(n) && (!ponte || fuoco.t === 'nodo' || Mappe.tocca(n, ponte))).length; $('#passoT').textContent = `${passo === maxP ? 'Tutti i passi' : `Fino a ${passo} passi dalla base`}: ${k.toLocaleString('it')} argomenti`; }

const FORME = {
  orbita: ['Orbita', 'Che cosa è legato a che cosa', [['Tutto insieme', 'Le sfere sono ' + (INS ? 'le discipline: al centro le principali, nel giro esterno i saperi di supporto, colorati per famiglia' : mono() ? 'le aree' : 'i gruppi di aree') + '. Più sono grandi, più argomenti contengono. Clic su una per entrare.'], ['Al centro', 'Ciò che stai guardando, con dentro le sue parti.'], ['Intorno', 'Ciò a cui è legato, allo stesso livello. A sinistra quello che serve prima, a destra quello che si apre dopo' + (INS ? ', dietro le altre discipline' : '') + '.'], ['Per spostarti', 'Clic su una sfera al centro per entrare, su una intorno per passare lì. Frecce ← → per i pari grado, ↑ per risalire, ↓ per entrare.']]],
  galassia: ['Galassia', 'Quali aree sono vicine tra loro', [['Distanza', 'Le aree che dipendono molto l\'una dall\'altra tendono a stare vicine. È un\'indicazione di massima: per il confronto guarda lo spessore degli archi. Dentro ogni sfera, un grappolo è un ramo.' + (INS ? ' Tra una disciplina e l\'altra la distanza non ha significato: contano gli archi gialli.' : '')], ['Grandezza', 'Quanti argomenti sblocca, anche indirettamente.']]],
  torre: ['Torre', 'Da dove si parte e quanto si sale', [['Altezza', 'Passi di prerequisiti dalla base. In basso si può cominciare subito.'], ['Distanza dal centro', 'Livello: 1 al centro, 4 all\'esterno.'], ['Spicchio', 'L\'area.'], ['Grandezza', 'Quanti argomenti sblocca.']]],
  citta: ['Città', 'Che cosa regge tutto il resto', [['Altezza', 'Quanti argomenti sblocca, anche indirettamente (scala a radice quadrata: un palazzo alto il doppio ne sblocca il quadruplo).'], ['Quartieri', 'Gruppo, area, ramo: una lastra dentro l\'altra. Più è estesa, più argomenti contiene.']]],
  clessidra: ['Clessidra', 'Che cosa serve prima, che cosa si apre dopo', [['Orizzontale', 'Al centro l\'argomento scelto. A sinistra i prerequisiti, a destra gli sviluppi, ordinati per passi.'], ['Larghezza del disco', 'Quanti argomenti ci sono a quel passo.']]]
};
$('#forme').innerHTML = Object.entries(FORME).map(([k, f]) => `<button data-f="${k}" title="${f[1]}">${f[0]}</button>`).join('');
$('#forme').onclick = e => { const k = e.target.dataset.f; if (k) vai(fuoco, k); };
const bottoni = () => document.querySelectorAll('#forme button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === forma));

function legenda() {
  const f = FORME[forma], sc = (r, a, b) => `<div class="sc">${r.map(c => `<i style="background:${c}"></i>`).join('')}</div><div class="sc2"><span>${a}</span><span>${b}</span></div>`, nodo = fuoco.t === 'nodo';
  const grani = INS && !nodo && forma !== 'clessidra' && forma !== 'orbita', GR1 = forma === 'citta' ? 'Ogni palazzo è un ramo, alto quanto il suo argomento che sblocca di più. Apri un\'area per vedere i singoli argomenti.' : 'Ogni bolla è un ramo: più è grande, più argomenti contiene. Apri un\'area per vedere i singoli argomenti, grandi in base a quanti ne sbloccano.';
  const tuttoOrb = forma === 'orbita' && fuoco.t === 'tutto';   // qui le sfere sono intere discipline: colore e ponti valgono solo per i singoli argomenti
  let h = `<b>${f[1]}</b><dl>${grani ? `<dt>${forma === 'citta' ? 'Palazzi' : 'Bolle'}</dt><dd>${GR1}</dd>` : ''}${f[2].filter(([a]) => !(grani && a === 'Grandezza') && !(forma === 'orbita' && (fuoco.t === 'tutto' ? /Al centro|Intorno/ : /Tutto insieme/).test(a))).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}${tuttoOrb ? '' : '<dt>Colore</dt>'}</dl>`;
  if (nodo) h += `<dd style="margin:0;color:var(--tx2)">Più è chiaro, meno passi lo separano dall'argomento scelto (in bianco).${INS ? (forma === 'orbita' ? ' Le altre discipline hanno il loro colore.' : ` <span style="color:${GIALLO[1]}">Giallo</span>: collegamenti con un\'altra disciplina.`) : ''}</dd>${sc([...PRIMA].reverse().concat('#ffffff', DOPO), 'viene prima', 'viene dopo')}`;
  else {
    if (!tuttoOrb) h += `<select id="col" aria-label="Che cosa indica il colore">${[['gruppo', INS ? 'Disciplina e livello' : 'Gruppo di aree e livello'], ['livello', 'Solo il livello'], ['passi', 'Passi dalla base'], ['sblocca', 'Argomenti sbloccati'], ['ponti', 'Discipline collegate']].map(([k, t]) => `<option value="${k}" ${k === colore ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
    if (!tuttoOrb) h += colore === 'gruppo' ? `<div class="gr">${GR.map((g, i) => `<span><i class="pt" style="background:${TINTE[i]}"></i>${esc(g.nome)}</span>`).join('')}</div>${sc(TONO[0].map(c => '#' + c.getHexString()), 'livello 1', 'livello 4')}` : colore === 'livello' ? sc(LIV, '1 biennio', '4 specialistico') : colore === 'passi' ? sc(PASSI, 'base', maxP + ' passi') : colore === 'ponti' ? sc(PON, 'nessuna', grani ? 'in media 2 per argomento' : '5 o più') : sc(SBL, 'nessuno', maxS.toLocaleString('it'));
    if (forma === 'orbita') h += `<dl><dt>Fili</dt><dd>${fuoco.t === 'tutto' ? 'Ogni filo unisce due sfere e ne porta i due colori. Passa su una sfera per vedere solo i suoi, con il loro numero; clic su un filo o sul numero per l\'elenco.</dd></dl>' : '<span style="color:var(--prima)">Blu</span>: serve prima. <span style="color:var(--dopo)">Arancio</span>: si apre dopo.' + (INS ? ' Due colori sfumati: collegamento tra discipline.' : '') + ' Il numero accanto a un nome dice quanti legami sono: un clic li elenca tutti.</dd></dl>'}`;
    else if (fuoco.t !== 'tutto' || forma === 'galassia') h += `<dl><dt>Archi</dt><dd>${fuoco.t === 'tutto' ? 'I flussi più forti tra aree: più spesso, più legami. Vanno dal capo scuro (prerequisito) a quello chiaro.' : '<span style="color:var(--prima)">Blu</span>: ciò che serve prima. <span style="color:var(--dopo)">Arancio</span>: ciò che si apre dopo. Più spesso, più legami.'}${INS ? ` Con due colori sfumati: collegamenti tra discipline.` : ''} Passa su un arco per sapere che cosa unisce, clic per l\'elenco.</dd></dl>`;
  }
  const op = nodo || tuttoOrb ? '' : Mappe.opzioni(N, ponte); if (op) h += `<dl><dt>Evidenzia i ponti verso</dt></dl><select id="ponte" aria-label="Disciplina da evidenziare">${op}</select>`;
  $('#legC').innerHTML = h; if ($('#ponte')) $('#ponte').onchange = e => { ponte = e.target.value; verso(500); testoPasso(); }; const s = $('#col'); if (s) s.onchange = () => { colore = s.value; verso(500); legenda(); };
}

// ---------- pannello: la gerarchia a parole ----------
// vicini di ciò che si guarda: il nome porta lì, il numero apre l'elenco dei legami
const voceL = []; function righeLegami() {
  voceL.length = 0; const L = vicini(), blocco = (tipo, tit, col) => { const q = L.filter(v => v[tipo]).sort((a, b) => b[tipo] - a[tipo]).slice(0, 12); if (!q.length) return ''; const m = q[0][tipo]; return `<h3 style="color:${col}">${tit}</h3>` + q.map(v => `<div class="vl" data-h="${v.k}"><button data-z="${az(daChiave(v.k))}"><i class="pt" style="background:${TINTE[giDi(v.k)]}"></i> ${esc(nomeK(v.k))}</button><button class="q" data-l="${voceL.push({ a: chiaveF(fuoco), b: v.k, n: v[tipo], tipo }) - 1}" title="Elenco dei legami">${v[tipo]}</button><span class="b" style="width:${v[tipo] / m * 100}%"></span></div>`).join(''); };
  return blocco('entra', 'Serve prima', 'var(--prima)') + blocco('esce', 'Si apre dopo', 'var(--dopo)') + blocco('altri', 'In altre discipline', 'var(--tx)');
}
const dest = []; const az = f => dest.push(f) - 1;
const riga = (f, id, t, n, b, col) => `<button class="v" data-z="${az(f)}"><span class="id">${id}</span><span>${esc(t)}</span><span class="n">${n}</span>${b === undefined ? '' : `<span class="b" style="width:${Math.max(1.5, b * 100)}%;background:${col}"></span>`}</button>`;
const rigaN = (n, col) => riga({ t: 'nodo', n }, `<i class="pt" style="background:${col || '#' + TONO[AR[n.area].gi][n.liv - 1].getHexString()}"></i> ${n.id}`, n.titolo, 'liv. ' + livT(n));
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function pannello() {
  dest.length = 0; const q = norm($('#cerca').value.trim()), g = genitori(fuoco);
  $('#bric').innerHTML = g.map((f, i) => i === g.length - 1 ? `<span aria-current="page">${esc(f.t === 'nodo' ? f.n.id : f.t === 'tutto' ? 'Tutta la mappa' : nomeF(f))}</span>` : `<button data-z="${az(f)}">${esc(nomeF(f))}</button><span>›</span>`).join('');
  let h = '';
  if (q.length > 1) {
    const r = N.filter(n => norm(n.id).startsWith(q) || norm(n.titolo).includes(q)).sort((a, b) => (norm(b.id) === q) - (norm(a.id) === q) || b.sbl - a.sbl), rb = Object.values(RAMI).filter(b => norm(b.nome).includes(q));
    h = rb.length || r.length ? (rb.length ? '<h3>Rami</h3>' + rb.slice(0, 8).map(b => riga({ t: 'ramo', id: b.id }, b.id, b.nome, b.nodi.length)).join('') : '') + (r.length ? `<h3>Argomenti (${r.length})</h3>` + r.slice(0, 60).map(n => rigaN(n)).join('') : '') : '<p class="nota">Nessun argomento contiene queste parole. Prova con un termine più breve.</p>';
  } else if (legSel) { h = pannelloCurva(legSel);
  } else if (fuoco.t === 'tutto' || fuoco.t === 'gruppo') {
    const m = Math.max(...ordA.map(a => AR[a].nodi.length));
    if (fuoco.t === 'tutto') h = `<p class="nota">Scegli ${INS ? 'una disciplina o ' : mono() ? '' : 'un gruppo o '}un\'area, qui o nella scena. A ogni clic scendi di un gradino: ${INS ? 'disciplina, ' : mono() ? '' : 'gruppo, '}area, ramo, argomento. Con Esc risali.</p>`; else h = `<h2>${esc(GR[fuoco.id].nome)}</h2>`;
    GR.filter(x => fuoco.t === 'tutto' || x.gi === fuoco.id).forEach(x => h += (fuoco.t === 'tutto' && !mono() ? `<h3><i class="pt" style="background:${TINTE[x.gi]}"></i><button data-z="${az({ t: 'gruppo', id: x.gi })}">${esc(x.nome)}</button></h3>` : '') + x.aree.map(a => riga({ t: 'area', id: a }, a, AR[a].nome, AR[a].nodi.length, AR[a].nodi.length / m, TINTE[x.gi])).join('')); if (fuoco.t === 'gruppo') h += righeLegami();
  } else if (fuoco.t === 'area') {
    const A = AR[fuoco.id], m = Math.max(...A.rami.map(b => b.nodi.length));
    h = `<h2>${A.id} ${esc(A.nome)}</h2><p class="nota">${A.nodi.length} argomenti in ${A.rami.length} rami.</p><h3>Rami</h3>` + A.rami.map(b => riga({ t: 'ramo', id: b.id }, b.id, b.nome, b.nodi.length, b.nodi.length / m, TINTE[A.gi])).join('') + righeLegami();
  } else if (fuoco.t === 'ramo') {
    const b = RAMI[fuoco.id]; h = `<h2>${b.id} ${esc(b.nome)}</h2><p class="nota">${b.nodi.length} argomenti.</p>`; let ult = null;
    b.nodi.forEach(n => { const sr = (n.id.match(/^(?:[a-z]{3}:)?[A-W]\d+\.\d+(?=\.)/) || [null])[0]; if (sr !== ult && sr) h += `<h3>${sr} ${esc(sottorami[sr] || '')}</h3>`; ult = sr; h += rigaN(n); }); h += righeLegami();
  } else {
    const n = fuoco.n, pr = [...ruoli].filter(e => e[1] < 0).map(e => e[0]).sort((a, b) => a.profondita - b.profondita || natsort(a.id, b.id));
    h = `<h2>${esc(n.titolo)}</h2><p class="nota">${n.id} · livello ${livT(n)}</p><div class="cifre"><div><b>${pr.length}</b><span>prerequisiti in tutto</span></div><div><b>${n.profondita}</b><span>passi dalla base</span></div><div><b>${n.sbl}</b><span>argomenti che sblocca</span></div></div>
      <div class="spiega" id="spiega" hidden></div>
      <div class="azioni">${forma === 'clessidra' ? '' : '<button class="bt on" id="aCle">Apri nella clessidra</button>'}<button class="bt" id="aCop">Copia l'ordine di studio</button></div>
      <h3 style="color:var(--prima)">Serve subito prima (${n.prima.length})</h3>${n.prima.map(x => rigaN(x, PRIMA[1])).join('') || '<p class="nota">Niente: è un punto di partenza.</p>'}
      <h3 style="color:var(--dopo)">Si apre subito dopo (${n.dopo.length})</h3>${n.dopo.map(x => rigaN(x, DOPO[1])).join('') || '<p class="nota">Nessun argomento lo richiede direttamente.</p>'}
      ${Mappe.blocco(n, i => 'clessidra/' + i)}
      ${pr.length ? `<h3>Ordine di studio completo (${pr.length})</h3>${pr.map(x => rigaN(x)).join('')}` : ''}`;
    setTimeout(() => { if ($('#aCle')) $('#aCle').onclick = () => vai(fuoco, 'clessidra'); if ($('#aCop')) $('#aCop').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText([...pr, n].map(x => `${x.id}\t${x.titolo}\t${livT(x)}`).join('\n')); b.textContent = 'Copiato'; } catch { b.textContent = 'Copia non consentita dal browser'; } setTimeout(() => b.textContent = "Copia l'ordine di studio", 1800); }; });
  }
  $('#corpo').innerHTML = h; $('#corpo').scrollTop = 0; if (fuoco.t === 'nodo') { const x = fuoco.n.id; Mappe.spiega($('#spiega'), INS ? GR.find(g => x.startsWith(g.codice + ':'))?.mappa || Object.entries(Mappe.info).find(([, m]) => m.codice === x.slice(0, 3))?.[0] : Mappe.nome, INS ? x.slice(4) : x); } if ($('#aTogli')) $('#aTogli').onclick = () => scegliCurva(null);
}
$('#pan').addEventListener('click', e => { const l = e.target.closest('[data-l]'), b = e.target.closest('[data-z]'); if (l) { const v = voceL[+l.dataset.l]; scegliCurva(curve.find(c => c.b === v.b && c.tipo === v.tipo) || v); } else if (b) vai(dest[+b.dataset.z]); });
$('#pan').addEventListener('pointerover', e => { const h = e.target.closest('[data-h]'); if (!legSel) accendi(h ? h.dataset.h : null); }); $('#pan').addEventListener('pointerleave', () => accendi(null));
const colK = e => e.target.closest('.vo')?.dataset.k;
$('#nomi').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.t) scegliCurva(curve.find(c => c.b === b.dataset.k && c.tipo === b.dataset.t)); else vai(daChiave(b.dataset.k)); });
$('#nomi').addEventListener('pointerover', e => { const k = colK(e); if (k && !legSel) accendi(k); }); $('#nomi').addEventListener('pointerout', e => { if (!e.relatedTarget?.closest?.('.vo') && !legSel) accendi(null); });
$('#pari').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) vai(daChiave(b.dataset.k)); else if (b.dataset.d) accanto(+b.dataset.d); else su(); });
$('#pari').addEventListener('pointerover', e => { const b = e.target.closest('[data-k]'); if (!legSel && fuoco.t !== 'nodo') accendi(b && b.dataset.k !== (fuoco.t === 'tutto' ? null : chiaveF(fuoco)) ? b.dataset.k : null); }); $('#pari').addEventListener('pointerleave', () => accendi(null));
$('#cerca').addEventListener('input', pannello);
$('#cerca').addEventListener('keydown', e => { if (e.key === 'Enter') $('#corpo [data-z]')?.click(); });

let tasto = null;
const ferma = () => { clearInterval(tasto); tasto = null; $('#play').textContent = 'Fai crescere'; };
$('#passo').oninput = e => { ferma(); passo = +e.target.value; aggiorna(); };
$('#play').onclick = () => { if (tasto) return ferma(); passo = passo >= maxP ? 0 : passo; $('#passo').value = passo; aggiorna(); $('#play').textContent = 'Pausa'; tasto = setInterval(() => { if (passo >= maxP) return ferma(); passo++; $('#passo').value = passo; aggiorna(); }, 520); };
$('#livelli').innerHTML = 'Livello ' + [['1', 'di base'], ['2', 'intermedio'], ['3', 'avanzato'], ['4', 'specialistico']].map(([l, t]) => `<label title="${t}"><input type="checkbox" checked value="${l}">${l}</label>`).join('');
$('#livelli').onchange = e => { const l = +e.target.value; e.target.checked ? livOn.add(l) : livOn.delete(l); aggiorna(); };

function daHash() {
  const [f, k] = decodeURIComponent(location.hash.slice(1)).split('/'), chi = k || (FORME[f] ? '' : f);
  const x = I[chi] ? { t: 'nodo', n: I[chi] } : RAMI[chi] ? { t: 'ramo', id: chi } : AR[chi] ? { t: 'area', id: chi } : /^g\d+$/.test(chi || '') && GR[+chi.slice(1)] ? { t: 'gruppo', id: +chi.slice(1) } : { t: 'tutto' };
  vai.muto = true; vai(x, FORME[f] ? f : x.t === 'nodo' ? 'clessidra' : 'orbita'); vai.muto = false;
}
const blocco = m => { const a = $('#avviso'); a.style.display = 'grid'; a.innerHTML = `<p>${m}<br><a href="../">Apri la mappa principale</a></p>`; $('#info').textContent = ''; };
try {
  const d = await Mappe.carica('../'); prepara(d); Mappe.scelta($('#scelta'), '?mappa=insieme'); const piatta = '../#' + (INS ? '' : d.codice); $('#passo').max = passo = maxP; $('#passo').value = maxP;
  $('#info').innerHTML = `${N.length.toLocaleString('it')} argomenti, ${INS ? d.gruppi.filter(g => !g.supporto).length + ' discipline e ' + d.gruppi.filter(g => g.supporto).length + ' saperi di supporto' : 'versione ' + d.versione}. <a href="${piatta}">Mappa principale</a>`;
  try { avviaScena(); } catch { throw new Error('webgl'); }
  daHash(); addEventListener('hashchange', daHash);
  window.__atlante = { ren: () => ren, disegna: () => ren.render(scena, cam), disegnati: () => posto.length, curve: () => curve, orb: () => orb, schermo: p => sch(p), trovaCurva, trovaZona, vai, daChiave, luce: () => [acceso, legati && [...legati]], galassia, N, archi, stato: () => ({ forma, fuoco, tM }) };
} catch (e) { console.error(e); blocco(e.message === 'webgl' ? 'Questo browser non riesce a mostrare la grafica 3D.' : 'Non riesco a caricare i dati della mappa. Ricarica la pagina.'); }
