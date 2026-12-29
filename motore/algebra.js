/* Algebra lineare per le esercitazioni: conti, scrittura in LaTeX, lettura delle risposte.
   I numeri sono double, ma nascono sempre da interi piccoli: frazioni e radici si ricostruiscono esattamente. */
(() => {
  const EPS = 1e-7, ab = Math.abs, zero = x => ab(x) < EPS, mcd = (a, b) => { a = ab(a); b = ab(b); while (b) [a, b] = [b, a % b]; return a; };

  /* ---------- scrittura dei numeri ---------- */
  function raz(x, max = 5000) { /* [n, d] oppure null */
    const s = x < 0 ? -1 : 1; x = ab(x); let h0 = 0, h1 = 1, k0 = 1, k1 = 0, y = x;
    for (let i = 0; i < 24; i++) { const a = Math.floor(y + 1e-9); [h0, h1] = [h1, a * h1 + h0]; [k0, k1] = [k1, a * k1 + k0]; if (k1 > max) return null; if (ab(h1 / k1 - x) < 1e-12 * Math.max(1, x)) return [s * h1, k1]; y = 1 / (y - a); }
    return null;
  }
  function radice(x) { /* x = a·√b / c */
    const q = raz(x * x, 200000); if (!q) return null; let n = q[0] * q[1], c = q[1], a = 1;
    for (let p = 2; p * p <= n; p++) while (n % (p * p) === 0) { n /= p * p; a *= p; }
    const g = mcd(a, c); return [Math.sign(x) * a / g, n, c / g];
  }
  const forma = (x, frac, rad) => {
    if (zero(x)) return '0'; const q = raz(x); if (q) return q[1] === 1 ? String(q[0]) : frac(q[0], q[1]);
    const r = radice(x); if (!r) return x.toFixed(4); const s = r[0] < 0 ? '-' : '', a = ab(r[0]), su = (a === 1 ? '' : a) + rad(r[1]); return r[2] === 1 ? s + su : s + frac(su, r[2]);
  };
  const fr = x => forma(x, (n, d) => String(n)[0] === '-' ? `-\\frac{${String(n).slice(1)}}{${d}}` : `\\frac{${n}}{${d}}`, n => `\\sqrt{${n}}`);
  const txt = x => forma(x, (n, d) => `${n}/${d}`, n => `√${n}`);

  /* ---------- matrici ---------- */
  const T = A => A[0].map((_, j) => A.map(r => r[j])), dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
  const mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
  const app = (A, v) => A.map(r => dot(r, v)), som = (u, v, k = 1) => u.map((x, i) => x + k * v[i]), per = (k, v) => v.map(x => k * x), norma = v => Math.sqrt(dot(v, v));
  const I = n => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j))), diag = d => d.map((x, i) => d.map((_, j) => i === j ? x : 0));
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const pul = x => ab(x - Math.round(x)) < 1e-9 ? Math.round(x) + 0 : x;
  function rref(M) {
    const A = M.map(r => r.slice()), m = A.length, n = m ? A[0].length : 0, piv = []; let i = 0;
    for (let j = 0; j < n && i < m; j++) {
      let p = i; for (let k = i; k < m; k++) if (ab(A[k][j]) > ab(A[p][j])) p = k; if (ab(A[p][j]) < EPS) continue;
      [A[i], A[p]] = [A[p], A[i]]; const d = A[i][j]; A[i] = A[i].map(x => x / d);
      for (let k = 0; k < m; k++) if (k !== i && A[k][j]) { const f = A[k][j]; A[k] = A[k].map((x, c) => x - f * A[i][c]); }
      piv.push(j); i++;
    }
    return { R: A.map(r => r.map(x => ab(x) < 1e-10 ? 0 : pul(x))), piv };
  }
  const rg = M => M.length ? rref(M).piv.length : 0;
  /* multiplo intero più semplice, primo coefficiente non nullo positivo */
  function intero(v, segno = true) {
    const q = v.map(x => raz(x)); if (q.some(x => !x)) return v; const d = q.reduce((s, [, b]) => s * b / mcd(s, b), 1), w = v.map(x => Math.round(x * d)), g = w.reduce((s, x) => mcd(s, x), 0) || 1, p = w.find(x => x) || 1;
    return w.map(x => x / g * (segno && p < 0 ? -1 : 1) + 0);
  }
  function ker(M, n = M[0].length) {
    if (!M.length) return I(n); const { R, piv } = rref(M), lib = [...Array(n).keys()].filter(j => !piv.includes(j));
    return lib.map(j => { const v = Array(n).fill(0); v[j] = 1; piv.forEach((p, i) => v[p] = -R[i][j]); const w = intero(v); return w[j] < 0 ? w.map(x => -x + 0) : w; });
  }
  function det(M) { const n = M.length; if (n === 1) return M[0][0]; let s = 0; for (let j = 0; j < n; j++) if (M[0][j]) s += (j % 2 ? -1 : 1) * M[0][j] * det(M.slice(1).map(r => r.filter((_, k) => k !== j))); return pul(s); }
  const inv = M => { const n = M.length; return rref(M.map((r, i) => [...r, ...I(n)[i]])).R.map(r => r.slice(n)); };
  /* una soluzione particolare di Ax=b, o null */
  function risolvi(A, b) { const n = A[0].length, { R, piv } = rref(A.map((r, i) => [...r, b[i]])); if (piv.includes(n)) return null; const x = Array(n).fill(0); piv.forEach((p, i) => x[p] = R[i][n]); return x; }
  const colonne = B => T(B), dentro = (v, B) => rg([...B, v]) === rg(B), uguali = (a, b) => a.length === b.length && a.every((x, i) => ab(x - b[i]) < 1e-6), ugM = (A, B) => A.length === B.length && A.every((r, i) => uguali(r, B[i]));
  function intersezione(U, W) { /* basi di due span */
    const n = U[0].length, S = colonne([...U, ...W.map(v => per(-1, v))]); return ker(S).map(c => { let v = Array(n).fill(0); U.forEach((u, i) => v = som(v, u, c[i])); return intero(v); }).filter(v => v.some(x => x));
  }
  function gs(V) { const W = []; V.forEach(v => { let w = v; W.forEach(u => w = som(w, u, -dot(v, u) / dot(u, u))); if (norma(w) > EPS) W.push(intero(w, false)); }); return W; }
  const proj = (v, W) => gs(W).reduce((s, w) => som(s, w, dot(v, w) / dot(w, w)), v.map(() => 0)), unita = v => per(1 / norma(v), v);

  /* ---------- LaTeX ---------- */
  const vec = v => `(${v.map(fr).join(',\\,')})`, pm = (M, b) => b == null ? `\\begin{pmatrix}${M.map(r => r.map(x => typeof x === 'string' ? x : fr(x)).join('&')).join('\\\\')}\\end{pmatrix}`
    : `\\left(\\begin{array}{${'r'.repeat(b)}|${'r'.repeat(M[0].length - b)}}${M.map(r => r.map(x => typeof x === 'string' ? x : fr(x)).join('&')).join('\\\\')}\\end{array}\\right)`;
  const col = v => pm(v.map(x => [x])), span = B => B.length ? `\\langle${B.map(vec).join(',\\;')}\\rangle` : '\\{\\underline0\\}';
  /* somma formale: coefficienti (numeri) per simboli */
  function pol(c, s, z = '0') { let t = ''; c.forEach((x, i) => { if (zero(x)) return; const a = ab(x), k = s[i] && zero(a - 1) ? '' : fr(a); t += (x < 0 ? '-' : t ? '+' : '') + k + (s[i] || ''); }); return t || z; }
  const par = (c, v = 't') => pol([...c].reverse(), [...c].map((_, i) => i === 0 ? '' : i === 1 ? v : `${v}^${i}`).reverse()); /* polinomio nel parametro, c = [c0, c1, ...] */
  const VAR = { 2: ['x', 'y'], 3: ['x', 'y', 'z'], 4: ['x', 'y', 'z', 't'], 5: ['x', 'y', 'z', 't', 'u'] };
  const eq = (c, V) => { const n = c.length - 1; return `${pol(c.slice(0, n), V || VAR[n])}=${fr(c[n])}`; }; /* c = [coefficienti..., termine noto] */
  const sist = (E, V) => E.length === 1 ? eq(E[0], V) : `\\begin{cases}${E.map(c => eq(c, V)).join('\\\\')}\\end{cases}`;
  const omog = E => E.map(r => [...r, 0]), aff = (P, D) => `${vec(P)}+${span(D)}`;
  const ROM = ['\\mathrm{I}', '\\mathrm{II}', '\\mathrm{III}', '\\mathrm{IV}', '\\mathrm{V}'];
  /* Gauss a scala con interi: catena di matrici con le operazioni. detta=true: solo operazioni che non cambiano il determinante (più gli scambi) */
  function gauss(M, barra, detta) {
    let A = M.map(r => detta || r.every(Number.isInteger) ? r.slice() : intero(r, false)), i = 0, scambi = 0; const m = A.length, n = A[0].length, pezzi = [pm(A, barra)];
    for (let j = 0; j < n && i < m; j++) {
      const c = [...Array(m).keys()].filter(k => k >= i && !zero(A[k][j])); if (!c.length) continue;
      const p = c.reduce((a, b) => ab(ab(A[b][j]) - 1) < ab(ab(A[a][j]) - 1) - EPS ? b : a), ops = []; if (p !== i) { [A[i], A[p]] = [A[p], A[i]]; scambi++; pezzi.push(`\\xrightarrow{${ROM[i]}\\leftrightarrow${ROM[p]}}`, pm(A, barra)); }
      for (let k = i + 1; k < m; k++) { const a = A[k][j], d = A[i][j]; if (zero(a)) continue; const g = detta ? d : mcd(a, d) * Math.sign(d), u = d / g, v = a / g, B = A[k].map((x, c) => pul(u * x - v * A[i][c]));
        ops.push(`${zero(u - 1) ? '' : fr(u)}${ROM[k]}${v < 0 ? '+' : '-'}${zero(ab(v) - 1) ? '' : fr(ab(v))}${ROM[i]}`); A[k] = detta ? B : B.some(x => x) ? B : B; }
      if (ops.length) pezzi.push(`\\xrightarrow{\\substack{${ops.join('\\\\')}}}`, pm(A, barra)); i++;
    }
    return { html: `\\[${pezzi.join('')}\\]`, A, scambi, rango: i };
  }

  /* ---------- lettura delle risposte ---------- */
  function val(s, env = {}) { /* espressione: 3/2, -√2/2, sqrt(3), rad3, 2(x-1), 2x+y, x^2 */
    s = String(s).toLowerCase().replace(/[−–—]/g, '-').replace(/[·×]/g, '*').replace(/\s+/g, '').replace(/sqrt|rad|\\sqrt/g, '√').replace(/[{[]/g, '(').replace(/[}\]]/g, ')').replace(/½/g, '(1/2)').replace(/²/g, '^2'); if (!s) return NaN; let i = 0;
    const somma = () => { let v = 0, g = 1, primo = true; for (;;) { if (s[i] === '+' || s[i] === '-') { while (s[i] === '+' || s[i] === '-') { if (s[i] === '-') g = -g; i++; } } else if (!primo) return v; v += g * prodotto(); g = 1; primo = false; } };
    const prodotto = () => { let v = potenza(); for (;;) { const c = s[i]; if (c === '*') { i++; v *= potenza(segno()); } else if (c === '/') { i++; v /= potenza(segno()); } else if (c && /[0-9.(√a-z]/.test(c)) v *= potenza(); else return v; } };
    const segno = () => { let g = 1; while (s[i] === '-' || s[i] === '+') { if (s[i] === '-') g = -g; i++; } return g; };
    const potenza = (g = 1) => { let v = atomo(); if (s[i] === '^') { i++; v = Math.pow(v, segno() * atomo()); } return g * v; };
    const atomo = () => {
      if (s[i] === '(') { i++; const v = somma(); if (s[i] !== ')') throw 0; i++; return v; } if (s[i] === '√') { i++; return Math.sqrt(segno() * atomo()); }
      const m = /^(\d+([.,]\d+)?|\.\d+)/.exec(s.slice(i)); if (m) { i += m[0].length; return parseFloat(m[0].replace(',', '.')); }
      if (s[i] in env) return env[s[i++]]; throw 0;
    };
    try { const v = somma(); return i === s.length && isFinite(v) ? v : NaN; } catch (e) { return NaN; }
  }
  function vettore(s) { /* "(1,0,2)", "1 0 2", "1/√2 (1,1,0)", "(1,1,0)/√2" */
    s = s.trim().replace(/[⟨⟩<>]/g, ''); let k = 1, i = 0, d = 0, a = -1, b = -1, v = false; for (; i < s.length; i++) { if (s[i] === '(') { if (!d++) { a = i; v = false; } } else if (s[i] === ')') { if (!--d && v) { b = i; break; } } else if (/[,;]/.test(s[i]) && d === 1) v = true; }
    if (b > 0) { const pre = s.slice(0, a).trim().replace(/\*$/, ''), post = s.slice(b + 1).trim(); if (pre) k *= pre === '-' ? -1 : val(pre); if (post) { if (!/^[/*]/.test(post)) return null; k *= val('1' + post); } s = s.slice(a + 1, b); }
    else if (/^\([^()]*\)$/.test(s)) s = s.slice(1, -1);
    const p = (/[,;]/.test(s) ? s.split(/[,;]/) : s.split(/\s+/)).map(x => k * val(x)); return p.length && p.every(isFinite) ? p : null;
  }
  /* più vettori: uno per riga, oppure separati da virgole tra una parentesi e l'altra */
  function vettori(s) {
    const out = []; s.split(/\n/).forEach(l => { let d = 0, v = false, a = 0; const n = l.includes('('); for (let i = 0; i < l.length; i++) { const c = l[i]; if (c === '(') { if (!d++) v = false; } else if (c === ')') { d--; if (!d && v && /^\s*\(/.test(l.slice(i + 1))) { out.push(l.slice(a, i + 1)); a = i + 1; } } else if (/[,;]/.test(c)) { if (d === 1) v = true; else if (!d && n && /\(/.test(l.slice(i)) && /\)/.test(l.slice(a, i))) { out.push(l.slice(a, i)); a = i + 1; } } } out.push(l.slice(a)); });
    return out.map(x => x.trim().replace(/^[,;]+|[,;]+$/g, '')).filter(Boolean).map(vettore);
  }
  function equazione(s, V) { /* "2x-y=3" -> [2,-1,...,3] oppure null */
    s = s.replace(/x_?([1-5])/gi, (_, n) => V[n - 1] || '?'); const p = s.split('='); if (p.length !== 2) return null; const f = v => { const e = Object.fromEntries(V.map((x, i) => [x, v[i]])); return val(p[0], e) - val(p[1], e); };
    const z = V.map(() => 0), c0 = f(z), c = V.map((_, i) => f(V.map((_, j) => +(i === j))) - c0), q = V.map((_, i) => 1.37 + i * .71); if (![c0, ...c].every(isFinite) || ab(f(q) - c0 - dot(c, q)) > 1e-6) return null; return [...c, -c0].map(x => ab(x) < 1e-12 ? 0 : x);
  }

  /* ---------- caso ---------- */
  function caso(seme) {
    let a = seme >>> 0; const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    r.i = (x, y) => x + Math.floor(r() * (y - x + 1)); r.nz = (x, y) => { let v; do v = r.i(x, y); while (!v); return v; }; r.s = L => L[Math.floor(r() * L.length)];
    r.m = L => { L = L.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
    r.v = (n, k = 3) => { let v; do v = Array.from({ length: n }, () => r.i(-k, k)); while (v.every(x => !x)); return v; };
    r.mat = (m, n, k = 3) => Array.from({ length: m }, () => Array.from({ length: n }, () => r.i(-k, k)));
    /* matrice intera con determinante ±1 e coefficienti piccoli (anche nell'inversa) */
    r.uni = (n, k = 3) => { for (;;) { let M = I(n); for (let s = 0; s < n * 2 + 1; s++) { const i = r.i(0, n - 1), j = (i + r.i(1, n - 1)) % n; M[i] = som(M[i], M[j], r.s([1, -1, 1, -1, 2])); } M = r.m(M); const J = inv(M); if (M.flat().every(x => ab(x) <= k) && J.flat().every(x => ab(x) <= k + 3) && M.flat().filter(x => !x).length <= n * n / 2) return M; } };
    return r;
  }
  window.G = { EPS, zero, mcd, raz, fr, txt, T, dot, mul, app, som, per, norma, I, diag, cross, pul, rref, rg, intero, ker, det, inv, risolvi, dentro, uguali, ugM, intersezione, gs, proj, unita, vec, pm, col, span, pol, par, VAR, eq, sist, omog, aff, gauss, val, vettore, vettori, equazione, caso };
})();
