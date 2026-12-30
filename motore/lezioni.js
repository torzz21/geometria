/* Motore delle lezioni animate di Geometria (stesso impianto di quello di Statistica).
   Ogni slide è una funzione pura del passo raggiunto, quindi avanti e indietro funzionano sempre.
   Regole per scrivere una lezione: strumenti/LEZIONI.md. */
(() => {
  'use strict';

  /* ---------- colori: il significato è fisso in tutti gli episodi ---------- */
  const C = {
    dato: '#4C9FEA', base: '#CC9317', due: '#D36BC0', ris: '#1BA881', errore: '#E8605A',
    ink: '#E8E6E1', muted: '#98A2B1', linea: '#34435A', fondo: '#0A0E14', pannello: '#131A25'
  };
  const FMATH = '"STIX Two Text", "Times New Roman", serif';
  const FUI = '"Space Grotesk", system-ui, sans-serif';

  /* ---------- matematica ---------- */
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const mix = (a, b, t) => typeof a === 'number' ? a + (b - a) * t : a.map((x, i) => mix(x, b[i], t));
  const sp = (p, a, b) => ease(clamp((p - a) / (b - a)));
  const num = (x, d = 2) => { let s = x.toFixed(d); if (+s === 0) s = s.replace('-', ''); return s.replace('-', '−'); };
  const somma = a => a.reduce((s, x) => s + x, 0);
  /* generatore ripetibile: stesso seme, stessa simulazione */
  function caso(seme = 1) {
    let a = seme >>> 0;
    const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    r.intero = (a, b) => a + Math.floor(r() * (b - a + 1));
    return r;
  }

  /* ---------- scena: coordinate logiche fisse 16 x 14, y verso l'alto ---------- */
  const LW = 16, LH = 14;
  let cv, ctx, strato, W = 0, H = 0, dpr = 1, s = 1, ox = 0, oy = 0, fk = 1, sporco = true;
  const S = p => [ox + p[0] * s, oy - p[1] * s];
  const invS = (X, Y) => [(X - ox) / s, (oy - Y) / s];
  function misura() {
    const r = document.getElementById('stage').getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.max(1, Math.round(r.width * dpr)); cv.height = Math.max(1, Math.round(r.height * dpr));
    W = cv.width; H = cv.height;
    s = Math.min(W / LW, H / LH); ox = (W - LW * s) / 2; oy = H - (H - LH * s) / 2;
    fk = clamp(s / dpr / 50, .56, 1.4) * dpr; sporco = true;
  }
  const px = n => n * fk;

  function traccia(al, col, w, dash, fn) {
    if (!(al > .004)) return;
    ctx.save(); ctx.globalAlpha = Math.min(1, al); ctx.strokeStyle = col; ctx.lineWidth = px(w); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (dash) ctx.setLineDash(dash.map(px));
    ctx.beginPath(); fn(); ctx.stroke(); ctx.restore();
  }
  /* o = { al, w, dash } in tutte le primitive */
  function seg(a, b, col = C.ink, o = {}) { const A = S(a), B = S(b); traccia(o.al ?? 1, col, o.w ?? 2, o.dash, () => { ctx.moveTo(...A); ctx.lineTo(...B); }); }
  function spezzata(pts, col = C.ink, o = {}) {
    const n = pts.length, f = clamp(o.fino ?? 1) * (n - 1); if (n < 2 || f <= 0) return;
    traccia(o.al ?? 1, col, o.w ?? 2.5, o.dash, () => {
      ctx.moveTo(...S(pts[0])); const k = Math.floor(f);
      for (let i = 1; i <= k; i++) ctx.lineTo(...S(pts[i]));
      if (k < n - 1) ctx.lineTo(...S(mix(pts[k], pts[k + 1], f - k)));
    });
  }
  function poligono(pts, col, o = {}) {
    const al = o.al ?? 1; if (!(al > .004) || pts.length < 3) return;
    ctx.save(); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...S(p)) : ctx.moveTo(...S(p))); ctx.closePath();
    ctx.globalAlpha = Math.min(1, al * (o.pieno ?? .3)); ctx.fillStyle = col; ctx.fill();
    if (o.bordo !== false) { ctx.globalAlpha = Math.min(1, al); ctx.strokeStyle = o.bordo || col; ctx.lineWidth = px(o.w ?? 1.5); ctx.lineJoin = 'round'; ctx.stroke(); }
    ctx.restore();
  }
  /* rettangolo: angolo in basso a sinistra, larghezza, altezza; o.r = raggio (unità logiche) */
  function rett(x, y, w, h, col, o = {}) {
    const al = o.al ?? 1; if (!(al > .004)) return;
    const [X, Y] = S([x, y + h]); ctx.save(); ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(X, Y, w * s, h * s, Math.max(0, Math.min((o.r ?? 0), Math.abs(w) / 2, Math.abs(h) / 2)) * s) : ctx.rect(X, Y, w * s, h * s);
    ctx.globalAlpha = Math.min(1, al * (o.pieno ?? .3)); ctx.fillStyle = col; ctx.fill();
    if (o.bordo !== false) { ctx.globalAlpha = Math.min(1, al); ctx.strokeStyle = o.bordo || col; ctx.lineWidth = px(o.w ?? 1.5); ctx.stroke(); }
    ctx.restore();
  }
  function punto(p, col = C.dato, o = {}) {
    const al = o.al ?? 1; if (!(al > .004)) return; const A = S(p);
    ctx.save(); ctx.globalAlpha = Math.min(1, al); ctx.fillStyle = col; ctx.strokeStyle = C.fondo; ctx.lineWidth = px(1.5);
    ctx.beginPath(); ctx.arc(A[0], A[1], px(o.r ?? 5), 0, 7); ctx.fill(); if (o.anello !== false) ctx.stroke(); ctx.restore();
  }
  /* cerchio con raggio in unità logiche */
  function cerchio(p, r, col, o = {}) {
    const al = o.al ?? 1; if (!(al > .004)) return; const A = S(p);
    ctx.save(); ctx.beginPath(); ctx.arc(A[0], A[1], Math.max(0, r * s), 0, 7);
    if (o.pieno) { ctx.globalAlpha = Math.min(1, al * o.pieno); ctx.fillStyle = col; ctx.fill(); }
    if (o.dash) ctx.setLineDash(o.dash.map(px));
    if (o.bordo !== false) { ctx.globalAlpha = Math.min(1, al); ctx.strokeStyle = o.bordo || col; ctx.lineWidth = px(o.w ?? 2); ctx.stroke(); }
    ctx.restore();
  }
  function freccia(a, b, col = C.ink, o = {}) {
    const al = o.al ?? 1; if (!(al > .004)) return;
    const A = S(a), B = S(b), dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy); if (L < 1.5 * dpr) return;
    const ux = dx / L, uy = dy / L, h = Math.min(px(o.punta ?? 12), L * .5), hw = h * .55, w = px(o.w ?? 2.6);
    ctx.save(); ctx.globalAlpha = Math.min(1, al); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round';
    if (o.dash) ctx.setLineDash(o.dash.map(px));
    const testa = (X, Y, vx, vy) => { ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X - vx * h - vy * hw, Y - vy * h + vx * hw); ctx.lineTo(X - vx * h + vy * hw, Y - vy * h - vx * hw); ctx.closePath(); ctx.fill(); };
    const q = o.doppia ? h * .8 : 0;
    ctx.beginPath(); ctx.moveTo(A[0] + ux * q, A[1] + uy * q); ctx.lineTo(B[0] - ux * h * .8, B[1] - uy * h * .8); ctx.stroke(); ctx.setLineDash([]);
    testa(B[0], B[1], ux, uy); if (o.doppia) testa(A[0], A[1], -ux, -uy); ctx.restore();
    if (o.testo) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; testo(o.testo, m, o.colTesto || C.ink, { al, dy: o.dy ?? -13, dx: o.dx ?? 0, size: o.size }); }
  }
  /* graffa orizzontale fra x1 e x2, alla quota y; verso = 1 apre in alto, -1 in basso */
  function graffa(x1, x2, y, col, o = {}) {
    const v = o.verso ?? 1, h = .28 * v, m = (x1 + x2) / 2;
    spezzata([[x1, y], [x1, y + h], [m, y + h], [m, y + 2 * h], [m, y + h], [x2, y + h], [x2, y]], col, { w: 2, al: o.al });
    if (o.testo) testo(o.testo, [m, y + 3.4 * h], o.colTesto || C.ink, { al: o.al, size: o.size, ui: o.ui });
  }

  /* ---------- etichette ---------- */
  let coda = [], ostacoli = [], problemi = [], prova = false;
  const font = (o, k = 1) => { const z = px(o.size || 19) * k; return o.ui ? `${o.peso || 500} ${z * .78}px ${FUI}` : `${o.dritto ? '' : 'italic '}500 ${z}px ${FMATH}`; };
  /* etichetta che si sposta da sola se ne coprirebbe un'altra. o: { al, size, ui, align, base, dx, dy, ferma } */
  function testo(str, p, col = C.ink, o = {}) {
    const al = o.al ?? 1; if (!(al > .004) || str === '' || str == null) return; const A = S(p);
    coda.push({ str: String(str), col, o, al: Math.min(1, al), x: A[0] + px(o.dx || 0), y: A[1] + px(o.dy || 0) });
  }
  /* scritta fissa: non si sposta mai (numeri degli assi, tabelle) */
  const scritta = (str, p, col, o = {}) => testo(str, p, col, { ...o, ferma: true });
  /* pedici e apici: 'v_1', 'x_{12}', 'A^T'; '\_' resta un trattino basso */
  const spezzoni = new Map();
  function pezzi(str) {
    let L = spezzoni.get(str); if (L) return L; L = []; let i = 0, t = '';
    const via = () => { if (t) L.push({ t, k: 1, y: 0 }); t = ''; };
    while (i < str.length) { const c = str[i]; if ((c === '_' || c === '^') && i + 1 < str.length) { via(); let x = str[i + 1]; i += 2; if (x === '{') { const j = str.indexOf('}', i); x = str.slice(i, j); i = j + 1; } L.push({ t: x, k: .68, y: c === '_' ? .24 : -.36 }); } else { t += c; i++; } }
    via(); spezzoni.set(str, L); return L;
  }
  function larghezza(L) { const z = px(L.o.size || 19); return pezzi(L.str).reduce((w, p) => { ctx.font = font(L.o, p.k); return w + ctx.measureText(p.t).width + (p.k < 1 ? z * .03 : 0); }, 0); }
  function scatola(L) {
    const w = larghezza(L), h = px(L.o.size || 19) * (L.o.ui ? .95 : 1.1), a = L.o.align || 'center', b = L.o.base || 'middle';
    return [a === 'left' ? L.x : a === 'right' ? L.x - w : L.x - w / 2, b === 'top' ? L.y : b === 'bottom' ? L.y - h : L.y - h / 2, w, h];
  }
  const tocca = (a, b, m) => a[0] < b[0] + b[2] + m && b[0] < a[0] + a[2] + m && a[1] < b[1] + b[3] + m && b[1] < a[1] + a[3] + m;
  const DIR = [[0, -1], [0, 1], [1, 0], [-1, 0], [.71, -.71], [-.71, -.71], [.71, .71], [-.71, .71]];
  function etichette() {
    const messi = ostacoli.slice(), m = 1.5 * dpr, nota = (t, L) => { if (prova && L.al > .5) problemi.push(t + ': "' + L.str + '"'); };
    coda.sort((a, b) => (b.o.ferma ? 1 : 0) - (a.o.ferma ? 1 : 0));
    for (const L of coda) {
      const b = scatola(L), h = b[3]; let ok = null;
      if (L.o.ferma) {
        ok = { dx: 0, dy: 0, box: b };
        if (messi.some(q => tocca(b, q, -2 * dpr))) nota('scritta sovrapposta', L);
      } else cerca: for (const r of [0, .4, .8, 1.3, 1.9, 2.6, 3.4]) for (const [ux, uy] of r ? DIR : [[0, 0]]) {
        const c = [b[0] + ux * r * h, b[1] + uy * r * h, b[2], h];
        if (c[0] < 2 || c[1] < 2 || c[0] + c[2] > W - 2 || c[1] + c[3] > H - 2 || messi.some(q => tocca(c, q, m))) continue;
        ok = { dx: ux * r * h, dy: uy * r * h, box: c }; break cerca;
      }
      if (!ok) { ok = { dx: 0, dy: 0, box: b }; nota('etichetta senza posto', L); }
      const c = ok.box; if (c[0] < -1 || c[1] < -1 || c[0] + c[2] > W + 1 || c[1] + c[3] > H + 1) nota('fuori dalla scena', L);
      if (L.al > .3) messi.push(ok.box);
      ctx.save(); ctx.globalAlpha = L.al; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = px(4.5); ctx.strokeStyle = L.o.alone || C.fondo; ctx.fillStyle = L.col;
      for (const giro of L.o.alone === false ? [1] : [0, 1]) { let x = c[0]; const y = c[1] + c[3] / 2, z = px(L.o.size || 19); for (const p of pezzi(L.str)) { ctx.font = font(L.o, p.k); if (giro) ctx.fillText(p.t, x, y + p.y * z); else ctx.strokeText(p.t, x, y + p.y * z); x += ctx.measureText(p.t).width + (p.k < 1 ? z * .03 : 0); } }
      ctx.restore();
    }
    coda = []; ostacoli = [];
  }
  /* riquadro in alto a sinistra della scena: una o due righe */
  function didascalia(righe, al = 1) {
    if (!Array.isArray(righe)) righe = [righe]; righe = righe.filter(Boolean); if (!(al > .004) || !righe.length) return;
    let fs = px(14.5); const pad = px(9); ctx.save(); ctx.globalAlpha = al; ctx.font = `500 ${fs}px ${FUI}`;
    let wm = Math.max(...righe.map(r => ctx.measureText(r).width)); const max = W - px(24) - 2 * pad;
    if (wm > max) { fs *= max / wm; wm = max; ctx.font = `500 ${fs}px ${FUI}`; if (prova && fs < px(11)) problemi.push('didascalia troppo lunga: "' + righe.join(' / ') + '"'); }
    const lh = fs * 1.45, x = px(12), y = px(12), w = wm + 2 * pad, h = righe.length * lh + pad * 1.2;
    ctx.fillStyle = 'rgba(19,26,37,.92)'; ctx.strokeStyle = C.linea; ctx.lineWidth = dpr; ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, w, h, px(8)) : ctx.rect(x, y, w, h); ctx.fill(); ctx.stroke(); ostacoli.push([x, y, w, h]);
    ctx.fillStyle = C.ink; ctx.textBaseline = 'middle'; righe.forEach((r, i) => ctx.fillText(r, x + pad, y + pad * .6 + lh * (i + .5))); ctx.restore();
  }

  /* ---------- formule LaTeX sulla scena ---------- */
  const cache = new Map(); let usate = new Map();
  /* formula(tex, [x,y], { al, size, col, align: 'left'|'right'|'center' }) */
  function formula(tex, p, o = {}) {
    const al = o.al ?? 1; if (!(al > .004) || !window.MathJax || !MathJax.tex2svg) return;
    const n = (usate.get(tex) || 0) + 1; usate.set(tex, n); const key = tex + '\u0001' + n;
    let F = cache.get(key);
    if (!F) {
      const el = document.createElement('div'); el.style.fontSize = '40px';
      try { el.appendChild(MathJax.tex2svg(tex, { display: true })); } catch (e) { el.textContent = tex; }
      const mc = el.querySelector('mjx-container'); if (mc) { mc.removeAttribute('display'); mc.style.display = 'inline-block'; }
      if (el.querySelector('[data-mml-node="merror"]') || !mc) problemi.push('formula sbagliata: ' + tex);
      strato.appendChild(el); const r = el.getBoundingClientRect(); F = { el, w: r.width / 40, h: r.height / 40 }; cache.set(key, F);
    }
    const f = px(o.size || 22) / dpr, w = F.w * f, h = F.h * f, A = S(p).map(v => v / dpr);
    const x = o.align === 'left' ? A[0] : o.align === 'right' ? A[0] - w : A[0] - w / 2, y = A[1] - h / 2;
    F.el.style.cssText = `font-size:${f}px;transform:translate(${x}px,${y}px);opacity:${Math.min(1, al)};color:${o.col || C.ink}`;
    if (al > .3) {
      const b = [x * dpr, y * dpr, w * dpr, h * dpr];
      if (prova && al > .5) {
        if (b[0] < -1 || b[1] < -1 || b[0] + b[2] > W + 1 || b[1] + b[3] > H + 1) problemi.push('formula fuori dalla scena: ' + tex);
        if (ostacoli.some(q => tocca(b, q, -2 * dpr))) problemi.push('formula sovrapposta: ' + tex);
      }
      ostacoli.push(b);
    }
  }
  function chiudiFormule() { for (const [k, F] of cache) { const [tex, n] = k.split('\u0001'); if ((usate.get(tex) || 0) < +n) F.el.style.opacity = 0; } usate = new Map(); }

  /* ---------- grafici ---------- */
  const passo = (a, b, n = 6) => { const g = (b - a) / n, e = 10 ** Math.floor(Math.log10(g)), m = g / e; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e; };
  /* grafico({ x:[a,b], y:[c,d], in:[x0,y0,largh,alt] }) -> oggetto con i metodi qui sotto */
  function grafico(o) {
    const [bx, by, bw, bh] = o.in || [1.6, 1.6, 13.4, 10.4], [xa, xb] = o.x, [ya, yb] = o.y || [0, 1], g = { o };
    const X = x => bx + (x - xa) / (xb - xa) * bw, Y = y => by + (y - ya) / (yb - ya) * bh;
    g.p = (x, y) => [X(x), Y(y)]; g.X = X; g.Y = Y;
    g.inv = p => [xa + (p[0] - bx) / bw * (xb - xa), ya + (p[1] - by) / bh * (yb - ya)];
    /* assi({ tx, ty, nx, ny, dx, dy, griglia, al }): tx/ty = tacche (array, [valore,'testo'] o false); nx/ny = nomi; dx/dy = decimali */
    g.assi = (a = {}) => {
      const al = a.al ?? 1, auto = (p, q, n) => { const st = passo(p, q, n), r = []; for (let v = Math.ceil(p / st - 1e-9) * st; v <= q + 1e-9 * Math.abs(st); v += st) r.push(v); return r; };
      const tx = a.tx === false ? [] : a.tx || auto(xa, xb, 7), ty = a.ty === false ? [] : a.ty || auto(ya, yb, 5);
      const dec = L => { const v = L.filter(t => typeof t === 'number'); for (let d = 0; d < 6; d++) if (v.every(t => Math.abs(t * 10 ** d - Math.round(t * 10 ** d)) < 1e-6 * 10 ** d + 1e-9)) return d; return 6; };
      const y0 = Y(clamp(0, ya, yb)), dX = a.dx ?? dec(tx), dY = a.dy ?? dec(ty);
      if (a.griglia !== false) ty.forEach(t => { const v = Array.isArray(t) ? t[0] : t; seg([bx, Y(v)], [bx + bw, Y(v)], C.muted, { w: 1, al: .16 * al }); });
      seg([bx, y0], [bx + bw, y0], C.muted, { w: 1.4, al: .8 * al });
      if (ty.length || a.assey) seg([bx, by], [bx, by + bh], C.muted, { w: 1.4, al: .5 * al });
      tx.forEach(t => { const [v, q] = Array.isArray(t) ? t : [t, num(t, dX)]; seg([X(v), y0], [X(v), y0 - .14], C.muted, { w: 1.3, al: .8 * al }); scritta(q, [X(v), y0 - .48], C.muted, { ui: true, size: a.size || 17, al }); });
      ty.forEach(t => { const [v, q] = Array.isArray(t) ? t : [t, num(t, dY)]; scritta(q, [bx - .18, Y(v)], C.muted, { ui: true, size: a.size || 17, al, align: 'right' }); });
      if (a.nx) scritta(a.nx, [bx + bw, y0 - 1.08], C.ink, { ui: true, size: 18, al, align: 'right' });
      if (a.ny) scritta(a.ny, [bx - .1, by + bh + .42], C.ink, { ui: true, size: 18, al, align: 'left' });
      return g;
    };
    /* curva(f, colore, { da, a, fino, al, w, dash }) ; fino 0..1 la disegna progressivamente */
    g.curva = (f, col = C.base, c = {}) => {
      const a = c.da ?? xa, b = c.a ?? xb, n = c.n || 220, v = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; v.push([X(x), Y(f(x))]); }
      spezzata(v, col, { w: 2.8, ...c }); return g;
    };
    /* area(f, a, b, colore, { al, pieno }) sotto la curva, da y = 0 */
    g.area = (f, a, b, col = C.base, c = {}) => {
      if (b <= a) return g; const n = c.n || 120, v = [[X(a), Y(0)]]; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; v.push([X(x), Y(f(x))]); } v.push([X(b), Y(0)]);
      poligono(v, col, { pieno: .38, bordo: false, ...c }); return g;
    };
    /* linea verticale / orizzontale con etichetta in cima */
    g.vert = (x, col = C.ink, c = {}) => { const y1 = c.y ?? yb; seg([X(x), Y(c.da ?? 0)], [X(x), Y(y1)], col, { w: 2, ...c }); if (c.testo) testo(c.testo, [X(x), Y(y1)], c.colTesto || C.ink, { al: c.al, dy: -13, size: c.size, ui: c.ui }); return g; };
    g.oriz = (y, col = C.ink, c = {}) => { seg([X(c.da ?? xa), Y(y)], [X(c.a ?? xb), Y(y)], col, { w: 2, ...c }); if (c.testo) testo(c.testo, [X(c.a ?? xb), Y(y)], c.colTesto || C.ink, { al: c.al, dy: -13, align: 'right', size: c.size, ui: c.ui }); return g; };
    g.punto = (x, y, col, c) => { punto([X(x), Y(y)], col, c); return g; };
    return g;
  }
  /* tabella({ x, y, cw:[...], rh, righe:[[...]], al, vis:(r,c)=>alfa, col:(r,c)=>colore, evid:(r,c)=>colore|null, size }) ; (x,y) = angolo in alto a sinistra */
  function tabella(o) {
    const rh = o.rh || .8, al = o.al ?? 1, tot = somma(o.cw);
    o.righe.forEach((R, r) => {
      let x = o.x; const y = o.y - rh * r;
      R.forEach((v, c) => {
        const a = al * (o.vis ? o.vis(r, c) : 1), e = o.evid && o.evid(r, c); if (e) rett(x + .04, y - rh + .04, o.cw[c] - .08, rh - .08, e, { pieno: .24, bordo: false, r: .1, al: a });
        scritta(v, [x + o.cw[c] / 2, y - rh / 2], (o.col && o.col(r, c)) || (r === 0 && o.testa !== false ? C.muted : C.ink), { ui: true, size: o.size || 19, al: a, alone: false }); x += o.cw[c];
      });
      if (r < o.righe.length - 1) seg([o.x, y - rh], [o.x + tot, y - rh], C.linea, { w: r === 0 && o.testa !== false ? 1.6 : 1, al: al * (o.vis ? Math.max(...R.map((_, c) => o.vis(r, c))) : 1) });
    });
  }

  /* ---------- il piano: coordinate vere, stessa unità sui due assi ---------- */
  const som = (a, b, k = 1) => a.map((x, i) => x + k * b[i]), per = (k, a) => a.map(x => k * x), sca = (a, b) => a.reduce((t, x, i) => t + x * b[i], 0), app = (A, v) => A.map(R => sca(R, v)), lung = a => Math.hypot(...a), uni = a => per(1 / (lung(a) || 1), a);
  const aggancia = (v, g = 1) => Array.isArray(v) ? v.map(x => Math.round(x / g) * g + 0) : Math.round(v / g) * g + 0;
  /* piano({ in:[x0,y0,larg,alt], u: unità logiche per 1, c:[centro] }) ; tutto ciò che esce dal riquadro viene tagliato */
  function piano(o = {}) {
    const [bx, by, bw, bh] = o.in || [.4, .4, 15.2, 13.2], u = o.u || 1, c = o.c || [0, 0], g = { u, c, in: [bx, by, bw, bh] };
    const X0 = bx + bw / 2, Y0 = by + bh / 2, lim = [c[0] - bw / 2 / u, c[0] + bw / 2 / u, c[1] - bh / 2 / u, c[1] + bh / 2 / u]; g.lim = lim;
    g.p = v => [X0 + (v[0] - c[0]) * u, Y0 + (v[1] - c[1]) * u]; g.inv = p => [(p[0] - X0) / u + c[0], (p[1] - Y0) / u + c[1]];
    const vede = v => v[0] >= lim[0] - .02 && v[0] <= lim[1] + .02 && v[1] >= lim[2] - .02 && v[1] <= lim[3] + .02; g.vede = vede;
    const dentro = fn => { const A = S([bx, by + bh]), B = S([bx + bw, by]); ctx.save(); ctx.beginPath(); ctx.rect(A[0], A[1], B[0] - A[0], B[1] - A[1]); ctx.clip(); fn(); ctx.restore(); return g; };
    const nome = (t, v, col, q) => { if (t && vede(v)) testo(t, g.p(v), col, { al: q.al, size: q.size || 22, dx: q.dx, dy: q.dy }); };
    /* fondo({ al, assi, nomi, numeri, cornice }) */
    g.fondo = (q = {}) => {
      const al = q.al ?? 1; dentro(() => {
        for (let i = Math.ceil(lim[0]); i <= lim[1]; i++) seg(g.p([i, lim[2]]), g.p([i, lim[3]]), C.muted, { w: 1, al: .11 * al });
        for (let j = Math.ceil(lim[2]); j <= lim[3]; j++) seg(g.p([lim[0], j]), g.p([lim[1], j]), C.muted, { w: 1, al: .11 * al });
        if (q.assi !== false) { seg(g.p([lim[0], 0]), g.p([lim[1], 0]), C.muted, { w: 1.4, al: .5 * al }); seg(g.p([0, lim[2]]), g.p([0, lim[3]]), C.muted, { w: 1.4, al: .5 * al }); }
      });
      if (q.nomi !== false && q.assi !== false) { const [a, b] = q.nomi || ['x', 'y']; scritta(a, som(g.p([lim[1], 0]), [-.22, .32]), C.muted, { al, size: 18 }); scritta(b, som(g.p([0, lim[3]]), [.3, -.25]), C.muted, { al, size: 18 }); }
      if (q.numeri) { const n = typeof q.numeri === 'number' ? q.numeri : 1; for (let i = Math.ceil(lim[0] + .4); i <= lim[1] - .4; i++) if (i && i % n === 0) scritta(num(i, 0), som(g.p([i, 0]), [0, -.32]), C.muted, { ui: true, size: 14, al: .8 * al }); for (let j = Math.ceil(lim[2] + .4); j <= lim[3] - .4; j++) if (j && j % n === 0) scritta(num(j, 0), som(g.p([0, j]), [-.18, 0]), C.muted, { ui: true, size: 14, al: .8 * al, align: 'right' }); }
      if (q.cornice) rett(bx, by, bw, bh, C.linea, { pieno: 0, r: .2, al, w: 1.2 }); return g;
    };
    /* reticolo trasformato da M: le immagini delle rette a coordinate intere */
    g.griglia = (M, q = {}) => dentro(() => { const n = q.n || 24, f = (x, y) => g.p(app(M, [x, y])), col = q.col || C.dato, al = q.al ?? 1; for (let i = -n; i <= n; i++) { seg(f(i, -n), f(i, n), col, { w: i ? 1.1 : 2, al: (i ? .34 : .75) * al }); seg(f(-n, i), f(n, i), col, { w: i ? 1.1 : 2, al: (i ? .34 : .75) * al }); } });
    /* freccia(v, col, { da, testo, a: 'punta'|'meta', dx, dy, al, w, dash }) ; v = vettore, da = punto di applicazione */
    g.freccia = (v, col = C.dato, q = {}) => { const da = q.da || [0, 0], b = som(da, v); dentro(() => freccia(g.p(da), g.p(b), col, { w: q.w || 3.2, al: q.al, dash: q.dash, punta: q.punta || 14 }));
      if (q.testo) { const d = uni(v), fuori = q.a === 'meta' ? som(som(da, v, .5), [-d[1], d[0]], .42 / u) : som(b, d, .42 / u); nome(q.testo, fuori, q.colTesto || col, q); } if ((q.al ?? 1) > .3 && vede(b) && !q.libera) { const A = S(g.p(b)), k = px(6); ostacoli.push([A[0] - k, A[1] - k, 2 * k, 2 * k]); } return g; };
    /* retta({ per, d }) o retta passante per P con direzione d, lunga quanto il riquadro */
    g.retta = (P, d, col = C.base, q = {}) => { const e = uni(d), L = 2 * (bw + bh) / u; dentro(() => seg(g.p(som(P, e, -L)), g.p(som(P, e, L)), col, { w: q.w || 2, al: q.al, dash: q.dash }));
      if (q.testo) { let t = null; for (let k = L; k > -L; k -= .1) { const v = som(P, e, (q.verso || 1) * k), m = .55 / u; if (v[0] > lim[0] + m && v[0] < lim[1] - m && v[1] > lim[2] + m && v[1] < lim[3] - m) { t = v; break; } } if (t) nome(q.testo, som(t, [-e[1], e[0]], .4 / u * (q.lato || 1)), q.colTesto || col, q); } return g; };
    g.seg = (a, b, col = C.ink, q = {}) => { dentro(() => seg(g.p(a), g.p(b), col, q)); if (q.testo) { const d = uni(som(b, a, -1)); nome(q.testo, som(som(a, som(b, a, -1), .5), [-d[1], d[0]], .4 / u * (q.lato || 1)), q.colTesto || col, q); } return g; };
    g.punto = (v, col = C.dato, q = {}) => { if (vede(v)) punto(g.p(v), col, { r: q.r || 5.5, al: q.al }); if (q.testo) nome(q.testo, v, q.colTesto || col, { dy: -18, ...q }); return g; };
    g.poligono = (L, col = C.dato, q = {}) => dentro(() => poligono(L.map(g.p), col, { pieno: .22, ...q }));
    /* curva(t => [x, y], a, b, col, { fino }) */
    g.curva = (f, a, b, col = C.base, q = {}) => { const n = q.n || 240, L = []; for (let i = 0; i <= n; i++) L.push(g.p(f(a + (b - a) * i / n))); return dentro(() => spezzata(L, col, { w: 3, ...q })); };
    /* angolo fra a e b con vertice O; retto: quadratino */
    g.retto = (O, a, b, col = C.ink, q = {}) => { const k = (q.l || .32) / u, e = per(k, uni(a)), f = per(k, uni(b)); return dentro(() => spezzata([som(O, e), som(som(O, e), f), som(O, f)].map(g.p), col, { w: 1.8, al: q.al })); };
    g.arco = (O, a, b, col = C.ink, q = {}) => { const s0 = Math.atan2(a[1], a[0]); let d = Math.atan2(b[1], b[0]) - s0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; const R = (q.r || .8) / u, f = t => som(O, [R * Math.cos(s0 + d * t), R * Math.sin(s0 + d * t)]); dentro(() => spezzata(Array.from({ length: 33 }, (_, i) => g.p(f(i / 32 * (q.fino ?? 1)))), col, { w: 2, al: q.al })); if (q.testo) nome(q.testo, som(O, per((R + .38 / u) / R, som(f(.5), O, -1))), q.colTesto || col, q); return g; };
    return g;
  }

  /* ---------- lo spazio: proiezione ortogonale, si ruota trascinando (slide con ruota: true) ---------- */
  const cam = { yaw: .55, pitch: .38 };
  /* spazio({ c:[x,y] centro sulla scena, u, L: semilato della zona mostrata }) */
  function spazio(o = {}) {
    const c = o.c || [8, 6.6], u = o.u || 1.35, L = o.L || 4, g = { u, L };
    g.p = v => { const a = Math.cos(cam.yaw), b = Math.sin(cam.yaw), p = Math.cos(cam.pitch), q = Math.sin(cam.pitch); return [c[0] + u * (-b * v[0] + a * v[1]), c[1] + u * (p * v[2] - q * (a * v[0] + b * v[1]))]; };
    g.vista = () => [Math.cos(cam.pitch) * Math.cos(cam.yaw), Math.cos(cam.pitch) * Math.sin(cam.yaw), Math.sin(cam.pitch)]; /* direzione verso chi guarda */
    const nome = (t, v, col, q) => t && testo(t, g.p(v), col, { al: q.al, size: q.size || 22, dx: q.dx, dy: q.dy });
    g.assi = (q = {}) => { const l = q.l || L, al = q.al ?? 1, n = q.nomi || ['x', 'y', 'z']; [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e, i) => { seg(g.p(per(-l * (q.meno ?? .35), e)), g.p([0, 0, 0]), C.muted, { w: 1.2, al: .35 * al, dash: [4, 5] }); freccia(g.p([0, 0, 0]), g.p(per(l, e)), C.muted, { w: 1.6, al: .75 * al, punta: 9 }); testo(n[i], g.p(per(l * 1.07, e)), C.muted, { size: 18, al }); }); return g; };
    g.pavimento = (q = {}) => { const l = q.l || Math.floor(L), al = (q.al ?? 1) * .16; for (let i = -l; i <= l; i++) { seg(g.p([i, -l, 0]), g.p([i, l, 0]), C.muted, { w: 1, al }); seg(g.p([-l, i, 0]), g.p([l, i, 0]), C.muted, { w: 1, al }); } return g; };
    g.freccia = (v, col = C.dato, q = {}) => { const da = q.da || [0, 0, 0], b = som(da, v), A = g.p(da), B = g.p(b); freccia(A, B, col, { w: q.w || 3.2, al: q.al, dash: q.dash, punta: q.punta || 13 }); if (q.testo) { const d = uni(som(B, A, -1)), P = q.a === 'meta' ? som(som(A, som(B, A, -1), .5), [-d[1], d[0]], .4) : som(B, d, .42); testo(q.testo, P, q.colTesto || col, { al: q.al, size: q.size || 22, dx: q.dx, dy: q.dy }); } return g; };
    g.seg = (a, b, col = C.ink, q = {}) => { seg(g.p(a), g.p(b), col, q); if (q.testo) nome(q.testo, som(a, som(b, a, -1), .5), q.colTesto || col, { dy: -14, ...q }); return g; };
    /* retta per P con direzione d, da -l a l */
    g.retta = (P, d, col = C.base, q = {}) => { const e = uni(d), l = q.l || L; seg(g.p(som(P, e, -l)), g.p(som(P, e, l)), col, { w: q.w || 2.6, al: q.al, dash: q.dash }); nome(q.testo, som(P, e, l * 1.08 * (q.verso || 1)), q.colTesto || col, q); return g; };
    /* piano per P generato da a e b (o normale n): quadrato di semilato l con reticolo leggero */
    g.piano = (P, k, col = C.base, q = {}) => { let a, b; if (k.n) { const n = uni(k.n); a = uni(Math.abs(n[2]) < .95 ? [-n[1], n[0], 0] : [1, 0, 0]); a = uni(som(a, n, -sca(a, n))); b = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]]; } else { a = uni(k[0]); b = uni(som(k[1], a, -sca(k[1], a))); } const l = q.l || L * .8, f = (x, y) => g.p(som(som(P, a, x * l), b, y * l)), al = q.al ?? 1;
      poligono([f(-1, -1), f(1, -1), f(1, 1), f(-1, 1)], col, { pieno: q.pieno ?? .16, w: 1.4, al }); for (let i = -2; i <= 2; i++) { seg(f(i / 3, -1), f(i / 3, 1), col, { w: 1, al: .2 * al }); seg(f(-1, i / 3), f(1, i / 3), col, { w: 1, al: .2 * al }); } if (q.testo) testo(q.testo, f(...(q.dove || [.86, .86])), q.colTesto || col, { al, size: q.size || 22, dx: q.dx, dy: q.dy }); return g; };
    g.punto = (v, col = C.dato, q = {}) => { punto(g.p(v), col, { r: q.r || 5.5, al: q.al }); if (q.testo) nome(q.testo, v, q.colTesto || col, { dy: -18, ...q }); return g; };
    g.poligono = (V, col = C.dato, q = {}) => { poligono(V.map(g.p), col, { pieno: .22, ...q }); return g; };
    g.curva = (f, a, b, col = C.base, q = {}) => { const n = q.n || 160, V = []; for (let i = 0; i <= n; i++) V.push(g.p(f(a + (b - a) * i / n))); spezzata(V, col, { w: 3, ...q }); return g; };
    g.retto = (O, a, b, col = C.ink, q = {}) => { const k = q.l || .3, e = per(k, uni(a)), f = per(k, uni(b)); spezzata([som(O, e), som(som(O, e), f), som(O, f)].map(g.p), col, { w: 1.8, al: q.al }); return g; };
    return g;
  }

  /* ---------- matrici sulla scena ---------- */
  const casella = x => typeof x === 'number' ? G.txt(x).replace('-', '−') : String(x);
  function tonde(x0, x1, y0, y1, al, col = C.ink) { const h = y1 - y0, b = Math.min(.32, h * .16), f = (x, v) => Array.from({ length: 19 }, (_, i) => { const t = i / 18; return [x - v * b * 4 * t * (1 - t), y0 + h * t]; }); spezzata(f(x0, 1), col, { w: 2, al }); spezzata(f(x1, -1), col, { w: 2, al }); }
  /* matrice(A, [x, y] = centro, { size, cw, rh, al, vis:(i,j), col:(i,j), evid:(i,j) => colore, barra: colonna, nome, tonde })
     cw può essere una lista (una larghezza per colonna). Restituisce { x0, x1, y0, y1, cella(i,j), riga(i) } */
  function matrice(A, p, o = {}) {
    const m = A.length, n = A[0].length, size = o.size || 24, rh = o.rh || .92, cw = Array.isArray(o.cw) ? o.cw : Array(n).fill(o.cw || 1.05), W0 = somma(cw), x0 = p[0] - W0 / 2, y1 = p[1] + m * rh / 2, al = o.al ?? 1;
    const cx = j => x0 + somma(cw.slice(0, j)) + cw[j] / 2, cy = i => y1 - rh * (i + .5), Q = { x0, x1: x0 + W0, y0: y1 - m * rh, y1, cella: (i, j) => [cx(j), cy(i)], riga: cy };
    A.forEach((R, i) => R.forEach((v, j) => { const a = al * (o.vis ? o.vis(i, j) : 1), e = o.evid && o.evid(i, j); if (e) rett(cx(j) - cw[j] / 2 + .05, cy(i) - rh / 2 + .05, cw[j] - .1, rh - .1, e, { pieno: .26, bordo: false, r: .12, al: a }); scritta(casella(v), cx && [cx(j), cy(i)], (o.col && o.col(i, j)) || C.ink, { size, al: a, dritto: true, alone: false }); }));
    if (o.tonde !== false) tonde(x0 - .02, x0 + W0 + .02, Q.y0 - .04, y1 + .04, al, o.colTonde); if (o.barra) seg([x0 + somma(cw.slice(0, o.barra)), Q.y0], [x0 + somma(cw.slice(0, o.barra)), y1], C.muted, { w: 1.4, al: .8 * al });
    if (o.nome) scritta(o.nome, [x0 - .42 - Math.min(.32, m * rh * .16), p[1]], o.colNome || C.ink, { size: size * 1.08, al, align: 'right' }); return Q;
  }
  /* riduzione({ stati:[{ M, op:['', 'II − 2I'], scambio:[0,1], pivot:[[0,0]] }], P, da, p, ... }): Gauss animato. Lo stato k compare con il passo da + k - 1;
     op[i] è l'operazione scritta accanto alla riga i mentre la riga cambia; le opzioni di matrice() valgono anche qui */
  function riduzione(o) {
    const { stati, P, da = 1 } = o; let k = 0; while (k + 1 < stati.length && P(da + k) > 0) k++; const A = stati[k], prec = stati[Math.max(0, k - 1)], t = k ? P(da + k - 1) : 1, al = o.al ?? 1, rh = o.rh || .92, sw = A.scambio, q = { ...o, al };
    const muta = (i, j) => casella(prec.M[i][j]) !== casella(A.M[i][j]), riga = A.M.map((_, i) => A.M[0].some((_, j) => muta(i, j))), nuovo = t > .5 || k === 0, piv = (A.pivot || []);
    if (sw && t < 1) { const B = prec.M, n = B[0].length, cw = Array.isArray(o.cw) ? o.cw : Array(n).fill(o.cw || 1.05), Q = matrice(B, o.p, { ...q, vis: i => sw.includes(i) ? 0 : 1 }), e = t; sw.forEach((i, z) => { const y = mix(Q.riga(i), Q.riga(sw[1 - z]), e); B[i].forEach((v, j) => { const x = Q.cella(0, j)[0] + (z ? 1 : -1) * Math.sin(Math.PI * e) * .18; scritta(casella(v), [x, y], z ? C.due : C.dato, { size: o.size || 24, al, dritto: true, alone: false }); }); void cw; }); etic(Q); return Q; }
    const Q = matrice(nuovo ? A.M : prec.M, o.p, { ...q, vis: (i, j) => k && !sw && muta(i, j) ? Math.abs(2 * t - 1) : 1, evid: (i, j) => o.evid && o.evid(i, j, k) || (k && t < 1 && !sw && riga[i] ? C.dato : t > .5 && piv.some(z => z[0] === i && z[1] === j) ? C.base : null) }); etic(Q);
    function etic(Q) { if (!A.op) return; const dopo = P(da + k) > 0 ? 0 : 1; A.op.forEach((s, i) => s && scritta(s, [Q.x1 + .55, Q.riga(i)], C.base, { size: (o.size || 24) * .8, al: al * dopo * clamp(t * 3), align: 'left', dritto: true })); }
    return Q;
  }

  /* ---------- stato della lezione ---------- */
  const $ = i => document.getElementById(i);
  let ruotata = false, LEZ = null, slides = [], sezioni = [], cur = 0, step = 0, prog = [], target = [], st = {}, t0 = 0;
  const calmo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = k => k > slides[cur]._n ? 0 : ease(clamp(prog[k] ?? 0));
  P.lin = k => k > slides[cur]._n ? 0 : clamp(prog[k] ?? 0); /* senza easing: per accumulare dati */

  /* progressi: solo in questo browser */
  const CHIAVE = 'geometria-lezioni-v1';
  const leggi = () => { try { return JSON.parse(localStorage.getItem(CHIAVE)) || {}; } catch (e) { return {}; } };
  function salva() { if (prova) return; try { const d = leggi(), e = d[LEZ.id] || {}; e.slide = cur; e.tot = slides.length; e.t = Date.now(); e.max = Math.max(e.max || 0, cur + (step === slides[cur]._n ? 1 : 0)); d[LEZ.id] = e; localStorage.setItem(CHIAVE, JSON.stringify(d)); } catch (e) { } }

  function disegna(t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = C.fondo; ctx.fillRect(0, 0, W, H); coda = []; ostacoli = [];
    const sl = slides[cur];
    try {
      sl.disegna(P, st, t);
      if (sl.maniglie) sl.maniglie(P, st).forEach(h => { cerchio(h.p, .3, h.col || C.ink, { w: 2 }); punto(h.p, h.col || C.ink, { r: 3.5 }); });
    } catch (e) { const m = 'errore nel disegno, slide ' + (cur + 1) + ' passo ' + step + ': ' + e.message; if (!disegna.visti.has(m)) { disegna.visti.add(m); console.error(m, e); problemi.push(m); } }
    if (sl.ruota && !ruotata && !prova) scritta('trascina per ruotare', [15.6, .45], C.muted, { ui: true, size: 15, align: 'right', al: .8 * P(0) });
    etichette(); chiudiFormule();
  }
  disegna.visti = new Set();

  let ultimo = 0;
  function fotogramma(t) {
    requestAnimationFrame(fotogramma); if (!LEZ || $('app').hidden) return;
    const dt = Math.min(.05, (t - ultimo) / 1000); ultimo = t; const sl = slides[cur]; let anim = false;
    for (let k = 0; k < prog.length; k++) if (prog[k] !== target[k]) {
      const d = dt / (calmo ? .2 : (sl.dur && sl.dur[k]) || (k === 0 ? .7 : 1.25));
      prog[k] = target[k] > prog[k] ? Math.min(target[k], prog[k] + d) : Math.max(target[k], prog[k] - (sl.dur && sl.dur[k] > 2 ? dt / 1.25 : d)); anim = true;
    }
    const vivo = sl.vivo && !prova && (typeof sl.vivo === 'function' ? sl.vivo(P, st) : true);
    if ((anim || sporco || vivo) && W > 1) { sporco = false; disegna((t - t0) / 1000); }
  }

  function entra(i, fine, passoIniziale) {
    cur = i; const sl = slides[i]; st = sl.stato ? sl.stato() : {}; if (sl.ruota) { cam.yaw = sl.ruota.yaw ?? .55; cam.pitch = sl.ruota.pitch ?? .38; } ruotata = false; cv.style.touchAction = sl.ruota ? 'none' : 'pan-y';
    step = fine ? sl._n : clamp(passoIniziale || 0, 0, sl._n); prog = Array(sl._n + 1).fill(0); target = prog.map((_, k) => k <= step ? 1 : 0);
    if (fine || passoIniziale) for (let k = fine ? 1 : 0; k <= step; k++) prog[k] = 1;
    sezioni.forEach((e, j) => e.hidden = j !== i); $('panel').scrollTop = 0; t0 = performance.now();
    sezioni[i].querySelectorAll('[data-st]').forEach(e => { if (e.type === 'checkbox') e.checked = !!st[e.dataset.st]; else e.value = st[e.dataset.st]; });
    uscite(); aggiorna(); sporco = true; salva();
    try { history.replaceState(null, '', '#l-' + LEZ.id + '/' + (sl.id || i + 1)); } catch (e) { }
  }
  function avanti() {
    const sl = slides[cur];
    if (step < sl._n) { step++; target[step] = 1; aggiorna(); salva(); return true; }
    if (cur < slides.length - 1) { entra(cur + 1); return true; } return false;
  }
  function indietro() { if (step > 0) { target[step] = 0; step--; aggiorna(); } else if (cur > 0) entra(cur - 1, true); }

  function tex(el, str) { el.innerHTML = ''; if (window.MathJax && MathJax.tex2svg) try { el.appendChild(MathJax.tex2svg(str, { display: el.dataset.display !== undefined })); } catch (e) { el.textContent = str; } }
  function uscite() {
    const sl = slides[cur], v = sl.uscite ? sl.uscite(st) : {};
    sezioni[cur].querySelectorAll('[data-out]').forEach(e => { const k = e.dataset.out, x = v[k] ?? st[k]; const t = typeof x === 'number' ? String(+x.toFixed(4)).replace('-', '−').replace('.', ',') : x ?? ''; if (e.innerHTML !== t) e.innerHTML = t; });
    sezioni[cur].querySelectorAll('[data-tex]').forEach(e => { const x = v[e.dataset.tex]; if (x != null && e._t !== x + !!window.MathJax?.tex2svg) { e._t = x + !!window.MathJax?.tex2svg; tex(e, x); } });
  }
  function aggiorna() {
    const sl = slides[cur], sec = sezioni[cur], pan = $('panel'); let ora = null, giu = null;
    sec.querySelectorAll('[data-s]').forEach(e => { const k = +e.dataset.s; e.classList.toggle('on', k <= step); e.classList.toggle('past', k < step && !e.querySelector('[data-st],[data-az],[data-r]') && !e.matches('.cursori,.bottoni,.uscita,.domanda')); const q = k === step && step > 0; if (q && !e.classList.contains('now')) { e.classList.add('now'); ora = ora || e; giu = e; } else if (!q) e.classList.remove('now'); });
    if (ora) requestAnimationFrame(() => { const r = ora.getBoundingClientRect(), q = pan.getBoundingClientRect(); const z = giu.getBoundingClientRect(), d = z.bottom > q.bottom - 8 ? Math.min(z.bottom - q.bottom + 28, r.top - q.top - 12) : r.top < q.top ? r.top - q.top - 12 : 0; if (d) pan.scrollBy({ top: d, behavior: calmo || prova ? 'auto' : 'smooth' }); });
    $('titolo').textContent = sl.titolo; $('count').textContent = (cur + 1) + ' / ' + slides.length; $('menu').value = cur;
    $('dots').innerHTML = Array.from({ length: sl._n + 1 }, (_, k) => `<span class="dot${k < step ? ' on' : k === step ? ' now' : ''}"></span>`).join('');
    $('riemp').style.width = ((cur + (sl._n ? step / sl._n : 1)) / slides.length * 100).toFixed(2) + '%';
    $('prev').disabled = cur === 0 && step === 0; stringi();
    const fine = cur === slides.length - 1 && step === sl._n, dopo = successivo();
    $('next').textContent = fine ? (dopo ? 'Prossima lezione →' : 'Torna all’indice') : step === sl._n ? 'Slide successiva →' : 'Avanti →';
  }
  const successivo = () => { const i = ELENCO.findIndex(e => e.id === LEZ.id); return ELENCO[i + 1]; };
  function premiAvanti() { if (!avanti()) { const d = successivo(); location.hash = d ? 'l-' + d.id : ''; } }

  /* ---------- interazione ---------- */
  function collega() {
    cv = $('cv'); ctx = cv.getContext('2d'); strato = $('strato'); new ResizeObserver(misura).observe($('stage'));
    let presa = null, gira = null; const sxy = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; };
    const colpo = e => { const sl = slides[cur]; if (!sl || !sl.maniglie) return -1; const [x, y] = sxy(e); let m = -1, d = 30 * dpr; sl.maniglie(P, st).forEach((h, i) => { const A = S(h.p), q = Math.hypot(A[0] - x, A[1] - y); if (q < d) { d = q; m = i; } }); return m; };
    cv.addEventListener('pointerdown', e => { const i = colpo(e); if (i < 0 && slides[cur] && slides[cur].ruota) { gira = [e.clientX, e.clientY]; ruotata = true; } else if (i >= 0) presa = i; else return; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; e.preventDefault(); });
    cv.addEventListener('pointermove', e => { if (gira) { cam.yaw -= (e.clientX - gira[0]) * .008; cam.pitch = clamp(cam.pitch + (e.clientY - gira[1]) * .006, -.2, 1.45); gira = [e.clientX, e.clientY]; sporco = true; } else if (presa !== null) { const h = slides[cur].maniglie(P, st)[presa]; if (h) h.muovi(invS(...sxy(e))); uscite(); sporco = true; } else if (slides[cur]) cv.style.cursor = colpo(e) >= 0 || slides[cur].ruota ? 'grab' : 'default'; });
    const lascia = () => { presa = null; gira = null; cv.style.cursor = 'default'; }; cv.addEventListener('pointerup', lascia); cv.addEventListener('pointercancel', lascia);
    cv.addEventListener('touchstart', e => { if (presa !== null) e.preventDefault(); }, { passive: false }); cv.addEventListener('touchmove', e => { if (presa !== null) e.preventDefault(); }, { passive: false });
    window.addEventListener('keydown', e => {
      const q = (e.target && e.target.tagName) || ''; if ($('app').hidden || /INPUT|SELECT|TEXTAREA/.test(q) || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key;
      if ((k === ' ' || k === 'Enter') && /BUTTON|^A$/.test(q)) return;
      if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(k)) { e.preventDefault(); premiAvanti(); } else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); indietro(); }
    });
    $('next').onclick = premiAvanti; $('prev').onclick = indietro;
    $('menu').onchange = () => { entra(+$('menu').value); $('menu').blur(); };
    $('fs').onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => { }); } catch (e) { } };
    const pan = $('panel');
    const cambia = e => { const k = e.target.dataset && e.target.dataset.st; if (!k) return; st[k] = e.target.type === 'checkbox' ? e.target.checked : +e.target.value; const sl = slides[cur]; if (sl.cambia) sl.cambia(st, k); uscite(); sporco = true; };
    pan.addEventListener('input', cambia); pan.addEventListener('change', cambia);
    pan.addEventListener('click', e => {
      const r = e.target.closest('[data-r]'); if (r) { r.classList.add(r.dataset.r === 'si' ? 'giusta' : 'sbagliata'); return; }
      const b = e.target.closest('[data-az]'); if (!b) return; const sl = slides[cur]; if (sl.azioni && sl.azioni[b.dataset.az]) sl.azioni[b.dataset.az](st); b.blur();
      sezioni[cur].querySelectorAll('[data-st]').forEach(x => { if (x.type === 'checkbox') x.checked = !!st[x.dataset.st]; else x.value = st[x.dataset.st]; }); uscite(); sporco = true;
    });
  }

  /* ---------- caricamento di una lezione ---------- */
  const registrati = {};
  window.LEZIONE = def => { registrati[def.id] = def; };
  const pronti = {};
  function carica(id) { return pronti[id] || (pronti[id] = new Promise((si, no) => { if (registrati[id]) return si(); const e = document.createElement('script'); e.src = 'lezioni/' + id + '.js'; e.onload = () => registrati[id] ? si() : no(new Error('file vuoto')); e.onerror = () => { delete pronti[id]; no(new Error('non trovato')); }; document.body.appendChild(e); })); }
  /* la punteggiatura dopo una formula non deve andare a capo da sola */
  window.unisci = r => {
    const w = document.createTreeWalker(r, 4), L = []; while (w.nextNode()) if (/\\\)[.,;:!?)”]/.test(w.currentNode.data)) L.push(w.currentNode);
    L.forEach(n => {
      const f = document.createDocumentFragment(), t = n.data; let i = 0;
      t.replace(/\\\((?:(?!\\\))[^])*\\\)[.,;:!?)”]+/g, (m, k) => { const s = document.createElement('span'); s.className = 'uni'; s.textContent = m; f.append(t.slice(i, k), s); i = k + m.length; });
      f.append(t.slice(i)); n.replaceWith(f);
    });
  };
  /* <div class="allena" data-s="3" data-es="lin-cambio,lin-matrice"></div>: rimandi agli esercizi del sito */
  const fissi = [];
  const allena = e => e.querySelectorAll('.allena').forEach(b => { b.innerHTML = b.dataset.es.split(',').map(i => { const x = window.PROVA.LISTA.find(y => y.id === i.trim()); if (!x) { fissi.push('esercizio inesistente: ' + i); return ''; } return `<a href="#e-${x.id}">${x.titolo}</a>`; }).join(''); });
  let matePronta; const mate = new Promise(r => matePronta = r); window.onMathReady = () => matePronta(); setTimeout(() => matePronta(), 6000); if (window.MathJax && MathJax.typesetPromise) matePronta();
  async function apri(id, slide, passoN) {
    await carica(id); LEZ = registrati[id]; slides = LEZ.slides; const info = ELENCO.find(e => e.id === id) || { titolo: id, cap: '' };
    $('casa').hidden = true; $('ese').hidden = true; $('app').hidden = false; document.title = info.titolo + ' · Geometria'; $('sopra').textContent = 'Lezione ' + (1 + ELENCO.findIndex(e => e.id === id)) + (info.cap ? ' · negli appunti: ' + info.cap : '');
    const pan = $('panel'); pan.innerHTML = ''; $('menu').innerHTML = ''; cache.forEach(F => F.el.remove()); cache.clear();
    sezioni = slides.map((sl, i) => {
      const e = document.createElement('section'); e.className = 'testo'; e.hidden = true; e.innerHTML = sl.html; allena(e); pan.appendChild(e); let n = 0; e.querySelectorAll('[data-s]').forEach(x => n = Math.max(n, +x.dataset.s)); sl._n = n;
      const o = document.createElement('option'); o.value = i; o.textContent = (i + 1) + '. ' + sl.titolo; $('menu').appendChild(o); return e;
    });
    misura(); { const i = slide(), r = leggi()[id]; entra(i >= 0 ? i : r && r.slide < r.tot - 1 ? r.slide : 0, false, passoN); } await mate;
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetClear && MathJax.typesetClear(); unisci(pan); await MathJax.typesetPromise([pan]).catch(e => problemi.push('MathJax: ' + e.message)); }
    stringi();
    uscite(); sporco = true;
  }
  /* formule centrate più larghe del pannello: si rimpiccioliscono invece di scorrere */
  function stringi() { const L = []; if (sezioni[cur]) sezioni[cur].querySelectorAll('mjx-container[display="true"]').forEach(m => { m.style.fontSize = ''; const l = m.clientWidth, w = m.scrollWidth; if (l && w > l + 1) { const q = Math.floor(97 * l / w); m.style.fontSize = Math.max(60, q) + '%'; if (q < 70) L.push('formula troppo larga (' + q + '%), spezzala: ' + (m.closest('[data-s]')?.dataset.s ?? '')); } }); return L; }
  window.addEventListener('resize', () => { if (LEZ && !$('app').hidden) stringi(); });
  /* '#l-cambio', '#l-cambio/4', '#l-cambio/4.2', '#l-cambio/formula' */
  function rotta(h) {
    const m = /^l-([a-z0-9]+)(?:\/([a-z0-9-]+)(?:\.(\d+))?)?$/.exec(h); if (!m || !ELENCO.some(e => e.id === m[1])) return false;
    const vai = () => { const q = m[2]; if (!q) return -1; return /^\d+$/.test(q) ? clamp(+q - 1, 0, slides.length - 1) : Math.max(0, slides.findIndex(x => x.id === q)); };
    $('app').hidden = false;
    if (LEZ && LEZ.id === m[1]) { const i = vai(); misura(); entra(i < 0 ? 0 : i, false, +m[3] || 0); stringi(); return true; }
    apri(m[1], vai, +m[3] || 0).catch(e => { $('app').hidden = true; LEZ = null; location.hash = ''; const a = $('avviso'); if (a) a.textContent = 'Questa lezione non si è caricata (' + e.message + ').'; }); return true;
  }
  window.LEZIONI = { rotta, leggi, CHIAVE, chiudi() { $('app').hidden = true; } };

  window.M = { C, clamp, ease, mix, sp, num, somma, caso, seg, spezzata, poligono, rett, punto, cerchio, freccia, graffa, testo, scritta, didascalia, formula, grafico, tabella, piano, spazio, cam, matrice, riduzione, aggancia, som, per, sca, app, lung, uni };
  /* appiglio per strumenti/prova_lezioni.py */
  window.PROVA_LEZ = {
    async apri(id) { prova = true; await apri(id, () => 0); await (document.fonts ? document.fonts.ready : 0); return slides.map(x => ({ id: x.id, titolo: x.titolo, passi: x._n })); },
    vai(i, k) { problemi = []; cur = i; entra(i, false, k); for (const q of [.3, .7]) { prog = prog.map((_, j) => j < k ? 1 : j === k ? q : 0); disegna(1); } problemi = problemi.filter(x => /^errore/.test(x)); prog = prog.map((_, j) => j <= k ? 1 : 0); disegna(3); sporco = false; const p = problemi.concat(stringi(), fissi.splice(0)); problemi = []; if (sezioni[i].querySelector('[data-mml-node="merror"]')) p.push('formula sbagliata nel testo'); if (/\\\(|\\\[|\$\{/.test(sezioni[i].innerText)) p.push('LaTeX non composto nel testo'); return [...new Set(p)]; },
    /* muove tutto ciò che si può muovere nella slide i: cursori, pulsanti, punti, rotazione. Segnala errori e valori rotti */
    usa(i) {
      entra(i, true); problemi = []; const sl = slides[i], sec = sezioni[i], guai = new Set(); let n = 0;
      const guarda = che => { n++; uscite(); disegna(2); sec.querySelectorAll('[data-out],[data-tex]').forEach(e => { if (/NaN|undefined|Infinity|∞|\bnull\b/.test(e.textContent) || e.querySelector('[data-mml-node="merror"]')) guai.add(che + ': uscita rotta «' + e.textContent.slice(0, 60) + '»'); }); problemi.filter(x => /^errore|formula sbagliata/.test(x)).forEach(x => guai.add(che + ': ' + x)); problemi = []; };
      sec.querySelectorAll('[data-st]').forEach(e => { const k = e.dataset.st, v = st[k]; if (!(k in st)) guai.add('cursore senza stato: ' + k); for (let q = 0; q <= 12; q++) { if (e.type === 'checkbox') st[k] = !!(q % 2); else { e.value = +e.min + (e.max - e.min) * q / 12; st[k] = +e.value; } if (sl.cambia) sl.cambia(st, k); guarda(k + '=' + st[k]); } if (e.type !== 'checkbox' && (v < +e.min || v > +e.max)) guai.add('valore iniziale fuori dal cursore: ' + k); st[k] = v; });
      sec.querySelectorAll('[data-az]').forEach(b => { if (!sl.azioni || !sl.azioni[b.dataset.az]) return guai.add('pulsante senza azione: ' + b.dataset.az); for (let q = 0; q < 4; q++) { sl.azioni[b.dataset.az](st); guarda(b.dataset.az); } });
      if (sl.maniglie) { const N = sl.maniglie(P, st).length; for (let h = 0; h < N; h++) for (const w of [[1, 1], [8, 7], [15, 13], [3.1, 9.7], [12.2, 3.3], [8, 1], [2, 6.9], [9.4, 9.4], [6.6, 5.2]]) { const m = sl.maniglie(P, st)[h]; if (m) { m.muovi(w); guarda('punto ' + (h + 1)); const z = sl.maniglie(P, st)[h]; if (z && z.p.some(x => !isFinite(x))) guai.add('punto perso'); } } }
      if (sl.ruota) for (const [y, q] of [[0, 0], [1.5, 1.4], [3, -.2], [4.5, .6], [6, .3]]) { cam.yaw = y; cam.pitch = q; guarda('rotazione'); }
      return { n, guai: [...guai] };
    }
  };
  window.addEventListener('DOMContentLoaded', () => { collega(); requestAnimationFrame(fotogramma); if (document.fonts) document.fonts.ready.then(() => sporco = true); });
})();
