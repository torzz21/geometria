/* Lezione: la forma di Jordan (capitolo 28 degli appunti). */
{
  const { C, mix, sp, clamp, seg, rett, punto, freccia, testo, scritta, didascalia, piano, spazio, matrice, aggancia, som, per, app, lung, uni } = M;
  const { pm, vec, mul, inv, T, det } = G;
  const menoL = (X, l) => X.map((R, i) => R.map((x, j) => x - l * (i === j)));
  const matJ = B => { const n = B.reduce((s, b) => s + b[1], 0), X = Array.from({ length: n }, () => Array(n).fill(0)); let i = 0; B.forEach(([l, p]) => { for (let k = 0; k < p; k++, i++) { X[i][i] = l; if (k) X[i - 1][i] = 1; } }); return X; };

  /* esempio guida 2x2: autovalore 2 doppio, un solo autovettore (1,1) */
  const A = [[1, 1], [-1, 3]], N = menoL(A, 2), v1 = [1, 1], u = [0, 1], P2 = T([v1, u]), J2 = [[2, 1], [0, 2]];
  /* 3x3 */
  const B = [[2, 0, 0], [1, 2, 1], [0, 0, 2]], NB = menoL(B, 2), bu = [1, 0, 0], bn = [0, 1, 0], bw = [1, 0, -1], PB = T([bn, bu, bw]), JB = matJ([[2, 2], [2, 1]]);
  const E = [[1, 1, 0], [0, 2, 1], [1, -1, 3]], NE = menoL(E, 2), NE2 = mul(NE, NE), eu = [0, 0, 1], e2 = [0, 1, 1], e1 = [1, 1, 0], PE = T([e1, e2, eu]), JE = matJ([[2, 3]]);
  const F = [[1, 0, 0], [1, 1, 2], [0, 0, 3]], NF = menoL(F, 1), NF2 = mul(NF, NF), fu = [1, 0, 0], fn = [0, 1, 0], fw = [0, 1, 1], PF = T([fn, fu, fw]), JF = matJ([[1, 2], [3, 1]]);
  const O3 = [0, 0, 0], it = (z, d = 2) => String(+z.toFixed(d)).replace('-', '−').replace('.', ','), COL = [C.base, C.due, C.dato, C.ris, C.ink], PIANO = piano({ u: 1.5, c: [0, .3] }), LAB = piano({ in: [.4, 5.2, 15.2, 8.4], u: 1.15, c: [0, .6] });
  /* quale blocco contiene la casella (i, j) */
  const nelBlocco = (B, i, j) => { let a = 0; for (let k = 0; k < B.length; k++) { const p = B[k][1] ?? B[k]; if (i >= a && i < a + p && j >= a && j < a + p) return k; a += p; } return -1; };
  const disJ = (B, p, o = {}) => { const X = matJ(B); return matrice(X, p, { ...o, evid: (i, j) => { const k = nelBlocco(B, i, j); return k >= 0 ? COL[k % 4] : null; }, col: (i, j) => i === j ? C.ink : X[i][j] ? C.ris : C.muted }); };
  /* catene come colonne di pallini: ogni freccia è un'applicazione di N; il pallino in basso va in 0 */
  const pile = (L, cx, y, o = {}) => { const dx = o.dx || 1.7, dy = o.dy || 1.55, al = o.al ?? 1, x0 = cx - dx * (L.length - 1) / 2; L.forEach((p, k) => { const x = x0 + k * dx, c = COL[k % 4]; for (let i = 0; i < p; i++) { const Y = y + dy * (i + 1); freccia([x, Y - .22], [x, Y - dy + (i ? .24 : .32)], c, { al: al * .8, w: 2.2, punta: 8 }); punto([x, Y], c, { r: 8, al: al * (o.liv ? o.liv(i + 1) : 1) }); } testo('0', [x, y], C.muted, { size: 20, al, dritto: true, ferma: true }); }); };
  const PART = [[1, 1, 1, 1], [2, 1, 1], [2, 2], [3, 1], [4]], dimK = (L, i) => L.reduce((s, x) => s + Math.min(i, x), 0);

  LEZIONE({
    id: 'jordan', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Quando gli autovettori non bastano', dur: { 1: 2.2 },
      html: String.raw`
<p class="lead" data-s="0">Prendo \(\dato A=${pm(A)}\). Traccia \(4\), determinante \(4\): \[P_A(t)=t^2-4t+4=(t-2)^2\] Un solo autovalore, \(2\), doppio.</p>
<p data-s="1">Applico \(A\) a frecce in tutte le direzioni. Una sola retta resta ferma: \(\base{\langle(1,1)\rangle}\).</p>
<p data-s="2">Per diagonalizzare servono <b>due</b> autovettori indipendenti, e ce n’è uno. La matrice diagonale non esiste. Qual è allora la matrice più semplice che posso ottenere? Questa: \[\ris J=${pm(J2)}\] Quasi diagonale, con un \(1\) che ricorda l’autovettore mancante.</p>
<div class="box spiega" data-s="3"><span class="tag">Che cosa saprai fare</span><ul>
<li>dire com’è fatta \(J\) guardando solo dei <b>ranghi</b>;</li>
<li>trovare \(P\) con \(P^{-1}AP=J\), \(2\times2\) e \(3\times3\);</li>
<li>decidere se due matrici sono simili anche quando non sono diagonalizzabili;</li>
<li>calcolare \(A^k\).</li></ul></div>`,
      disegna(P0) {
        const g = piano({ u: 2, c: [0, 0] }), al = P0(0), k = P0(1), s = P0(2); g.fondo({ al: al * .8 }); g.curva(t => [Math.cos(t), Math.sin(t)], 0, 2 * Math.PI, C.muted, { al: al * .45, w: 1.4, dash: [4, 6] }); g.retta([0, 0], v1, C.base, { al: k * .8, w: 2.2, testo: 'l’unica retta ferma', size: 19, lato: 1, dx: -96 });
        for (let i = 0; i < 20; i++) { const t = i * Math.PI / 10 + .12, a = [Math.cos(t), Math.sin(t)], b = app(A, a); let d = Math.atan2(b[1], b[0]) - t; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; const R = mix(1, lung(b), k), z = t + d * k; g.freccia(a, C.dato, { al: al * (1 - .75 * k), w: 2, punta: 9, libera: true }); if (k > 0) g.freccia([R * Math.cos(z), R * Math.sin(z)], C.ris, { al: k * (1 - .55 * s), w: 2.2, punta: 9, libera: true }); }
        const w = uni(v1); g.freccia(per(2, w), C.ris, { al: k, w: 5 }); g.freccia(w, C.base, { al: k, w: 5 });
      }
    },

/* 2 */ {
      id: 'blocco', titolo: 'Che cos’è un blocco di Jordan', stato: () => ({ p: 3, l: 2 }),
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Blocco di Jordan</span>\(J_p(\lambda)\) è la matrice \(p\times p\) con \(\lambda\) sulla diagonale, \(\ris1\) <b>subito sopra</b> e \(0\) altrove.</div>
<div class="cursori" data-s="0"><label><span>\(p\)</span> <input type="range" data-st="p" min="1" max="5" step="1"><output data-out="p"></output></label><label><span>\(\lambda\)</span> <input type="range" data-st="l" min="-3" max="4" step="1"><output data-out="l"></output></label></div>
<p data-s="1">È triangolare: l’unico autovalore è \(\lambda\), con molteplicità <b>algebrica</b> \(p\).</p>
<p data-s="2">Tolgo \(\lambda\) dalla diagonale: restano \(p-1\) righe con un \(1\), già a scalini. Il rango è \(p-1\), quindi la molteplicità <b>geometrica</b> è \[m_\lambda=p-(p-1)=1\] Ogni blocco porta <b>un solo</b> autovettore, per quanto sia grande.</p>
<div class="uscita" data-s="2" data-out="frase"></div>
<div class="box def" data-s="3"><span class="tag">Matrice in forma di Jordan</span>Blocchi messi uno dopo l’altro sulla diagonale, zeri fuori. L’autovalore può ripetersi in blocchi diversi. Una matrice <b>diagonale</b> è il caso con tutti i blocchi lunghi \(1\).</div>`,
      uscite: st => ({ p: String(st.p), l: it(st.l), frase: st.p === 1 ? 'p = 1: algebrica 1, geometrica 1. È un numero solo, già diagonale.' : `Algebrica ${st.p}, geometrica 1: ${st.p === 2 ? 'manca un autovettore' : `mancano ${st.p - 1} autovettori`}.` }),
      disegna(P0, st) {
        const al = P0(0), q = P0(2), z = P0(3), L = [[st.l, st.p]], X = matJ(L), Y = X.map((R, i) => R.map((x, j) => i === j ? (q > .5 ? 0 : x) : x)), o = { size: 32, cw: 1.45, rh: 1.3 };
        matrice(Y, [8, mix(7.6, 9.6, z)], { ...o, al: al * (1 - z), nome: q > .5 ? 'J − λI =' : 'J =', vis: (i, j) => i === j ? Math.abs(2 * q - 1) : 1, evid: (i, j) => i === j && q < .5 ? C.base : j === i + 1 ? C.ris : null, col: (i, j) => i === j ? (q > .5 ? C.muted : C.base) : j === i + 1 ? C.ris : C.muted });
        testo('righe a scalini: rango p − 1', [8, 2.6], C.ris, { ui: true, size: 21, al: q * (1 - z) }); if (z > 0) { disJ([[2, 3], [2, 1], [5, 2]], [8, 7.6], { size: 30, cw: 1.4, rh: 1.25, al: z }); testo('tre blocchi: lunghi 3, 1 e 2', [8, 2.6], C.ink, { ui: true, size: 21, al: z }); }
      }
    },

/* 3 */ {
      id: 'catena', titolo: 'Che cosa chiede quell’1: la catena', stato: () => ({ u: [0, 1] }),
      html: String.raw`
<p data-s="0">Cerco una base \((v_1,v_2)\) in cui la matrice sia \(${pm(J2)}\). Leggo le <b>colonne</b>: dicono dove vanno \(v_1\) e \(v_2\). \[\begin{aligned}A\,\base{v_1}&=2\base{v_1}\\A\,\due{v_2}&=2\due{v_2}+\base{v_1}\end{aligned}\]</p>
<p data-s="1">Chiamo \(N=A-2I=${pm(N)}\). Le due condizioni diventano \[N\base{v_1}=\underline0,\qquad N\due{v_2}=\base{v_1}\]</p>
<p data-s="2">È una <b>catena</b>: \[\due{v_2}\xrightarrow{N}\base{v_1}\xrightarrow{N}\underline0\] Il primo vettore della base è un autovettore. Il secondo no, ma \(N\) lo manda sul primo.</p>
<p data-s="3">Trascina \(\due u\): \(Nu\) cade <b>sempre</b> sulla retta degli autovettori. Quindi scelgo \(\due{v_2=u}\) a piacere (fuori dalla retta) e ricavo \(\base{v_1=Nu}\).</p>
<div class="uscita" data-s="3"><span data-tex="m"></span></div><div class="uscita" data-s="3" data-out="frase"></div>
<div class="box spiega" data-s="4"><span class="tag">Perché cade sempre lì</span>Qui \(N^2=0\) (controlla: \(N\cdot N\) è la matrice nulla). Allora \(N(Nu)=\underline0\) per ogni \(u\), cioè \(Nu\) sta nel nucleo di \(N\), che è l’autospazio.</div>`,
      uscite: st => { const z = app(N, st.u); return { m: String.raw`N${vec(st.u)}=${vec(z)}`, frase: lung(z) < 1e-9 ? 'u è un autovettore: Nu = 0 e la catena non parte. Spostalo.' : 'Nu è un autovettore: (Nu, u) è una base giusta.' }; },
      maniglie: (P0, st) => P0(3) > .5 ? [{ p: PIANO.p(st.u), col: C.due, muovi: q => { const z = aggancia(PIANO.inv(q)); if (z[0] || z[1]) st.u = [clamp(z[0], -4, 4), clamp(z[1], -3, 4)]; } }] : [],
      disegna(P0, st) {
        const g = PIANO, al = P0(0), k = P0(1), z = app(N, st.u), a = app(A, st.u); g.fondo({ al }); g.retta([0, 0], v1, C.base, { al: al * .8, w: 2, testo: 'autovettori', size: 19, verso: -1, lato: -1, dx: 30 });
        const zero = lung(z) < 1e-9; if (!zero) { g.freccia(per(2, st.u), C.muted, { al: al * (1 - P0(3)) * .8, w: 2.4, dash: [6, 5], testo: '2v_2', dx: -26 }); g.freccia(a, C.ris, { al: al * (1 - P0(3)), w: 3.6, testo: 'Av_2', dx: 18 }); g.freccia(z, C.base, { da: per(2, st.u), al: al * (1 - P0(3)), w: 3, testo: 'v_1', a: 'meta', dy: -6 }); g.freccia(z, C.base, { al: Math.max(k, P0(3)), w: 4.6, testo: P0(3) > .5 ? 'Nu' : 'v_1', dx: 16, dy: 8 }); if (P0(2) > .02) g.curva(t => { const m = som(per(1 - t, st.u), z, t), d = uni([-(z[1] - st.u[1]), z[0] - st.u[0]]); return som(m, d, .5 * 4 * t * (1 - t)); }, .06, .94, C.ink, { al: P0(2) * .8, w: 1.8, dash: [5, 5], fino: 1 }); }
        g.freccia(st.u, zero ? C.errore : C.due, { al, w: 4.6, testo: P0(3) > .5 ? 'u' : 'v_2', dx: -14, dy: 6 });
      }
    },

/* 4 */ {
      id: 'duedue', titolo: 'Il conto 2×2, dall’inizio alla fine',
      html: String.raw`
<p data-s="0"><b>1. Autovalori.</b> \(\dato A=${pm(A)}\) ha \(P_A(t)=(t-2)^2\): \(\lambda=2\), algebrica \(2\).</p>
<p data-s="1"><b>2. Rango.</b> \[N=A-2I=${pm(N)}\] Le righe sono uguali: rango \(1\), quindi \(m_2=2-1=1\). Un autovettore, <b>un blocco</b>, lungo \(2\). So già che \(\ris J=${pm(J2)}\).</p>
<p data-s="2"><b>3. Scelgo \(u\)</b> che non sia un autovettore. Il più comodo: \(\due{u=(0,1)}\). \[\base{Nu}=${pm(N)}\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}1\\1\end{pmatrix}\]</p>
<p data-s="3"><b>4. Scrivo \(P\)</b>: prima \(\base{Nu}\), poi \(\due u\). \[P=\big(\base{Nu}\;\;\due u\big)=${pm(P2)}\]</p>
<div class="box ricorda" data-s="4"><span class="tag">Controllo senza inversa</span>\(AP=PJ\): \[${pm(A)}${pm(P2)}=${pm(mul(A, P2))}\] \[${pm(P2)}${pm(J2)}=${pm(mul(P2, J2))}\] Uguali: giusto.</div>
<p data-s="5">Con un altro \(u\) viene un’altra \(P\), giusta anche quella. \(J\) invece non cambia. Con \(u=(1,0)\): \(Nu=(-1,-1)\) e \(P=${pm(T([app(N, [1, 0]), [1, 0]]))}\).</p>`,
      disegna(P0) {
        const al = P0(0), o = { size: 30, cw: 1.45, rh: 1.3 }, e = P0(4); matrice(A, [4, 11.6], { ...o, al, nome: 'A =', col: () => C.dato }); matrice(N, [12.2, 11.6], { ...o, al: P0(1), nome: 'N =', evid: (i, j) => i === j ? C.base : null }); testo('rango 1', [12.2, 9.6], C.muted, { ui: true, size: 20, al: P0(1) });
        const y = 7.3, c = P0(2), X = [3, 8, 13]; [['u', C.due, '(0, 1)'], ['Nu', C.base, '(1, 1)'], ['0', C.muted, '']].forEach(([t, k, v], i) => { const a = i ? sp(P0.lin(2), .2 + .3 * i, .5 + .3 * i) : c; rett(X[i] - 1.2, y - .75, 2.4, 1.5, k, { al: a, pieno: .15, r: .25 }); testo(t, [X[i], y], k, { size: 30, al: a, ferma: true }); if (v) testo(v, [X[i], y - 1.35], k, { size: 22, al: a, dritto: true, ferma: true }); if (i) { freccia([X[i - 1] + 1.4, y], [X[i] - 1.4, y], C.ink, { al: a, w: 2.2, punta: 10 }); testo('N', [(X[i - 1] + X[i]) / 2, y + .5], C.ink, { size: 22, al: a, ferma: true }); } });
        const f = P0(3); const Q = matrice(P2, [4, 2.8], { ...o, al: f, nome: 'P =', col: (i, j) => j ? C.due : C.base }); ['Nu', 'u'].forEach((t, j) => testo(t, [Q.cella(0, j)[0], Q.y1 + .35], j ? C.due : C.base, { size: 21, al: f, ferma: true })); disJ([[2, 2]], [12.2, 2.8], { ...o, al: f, nome: 'J =' }); testo('AP = PJ', [8, .9], C.ris, { size: 25, al: e });
      }
    },

/* 5 */ {
      id: 'errori', titolo: 'Due errori che si fanno sempre',
      html: String.raw`
<p data-s="0">Parto dalla \(P\) giusta: \(\base{Nu}=(1,1)\), \(\due u=(0,1)\).</p>
<div class="box att" data-s="1"><span class="tag">Errore 1: l’ordine</span>Se metto prima \(u\) e poi \(Nu\), l’\(1\) finisce <b>sotto</b> la diagonale: \[\begin{pmatrix}2&0\\1&2\end{pmatrix}\] La catena si scrive <b>dalla fine</b>: per primo l’autovettore, per ultimo \(u\).</div>
<div class="box att" data-s="2"><span class="tag">Errore 2: l’autovettore qualunque</span>Risolvo \(Nv=\underline0\), trovo \(v=(2,2)\), scelgo \(u=(0,1)\) e li metto insieme. Viene \[\begin{pmatrix}2&\frac12\\0&2\end{pmatrix}\] perché \(Au=2u+(1,1)=2u+\frac12v\). La prima colonna non può essere un autovettore qualsiasi: deve essere <b>proprio</b> \(Nu\).</div>
<div class="box ricorda" data-s="3"><span class="tag">Quindi</span>Prima scelgo \(u\), poi <b>calcolo</b> \(Nu\). Mai il contrario, se non vuoi risolvere un altro sistema: partendo da \(v_1\) dovresti trovare \(u\) da \(Nu=v_1\).</div>`,
      disegna(P0) {
        const o = { size: 30, cw: 1.45, rh: 1.3 }, R = [[10.9, P2, 'giusta', C.ris, ['Nu', 'u'], P0(0)], [6.9, T([u, v1]), 'ordine scambiato', C.errore, ['u', 'Nu'], P0(1)], [2.9, T([[2, 2], u]), 'autovettore a caso', C.errore, ['v', 'u'], P0(2)]];
        R.forEach(([y, X, t, c, n, al]) => { const Y = mul(inv(X), mul(A, X)); const Q = matrice(X, [4, y], { ...o, al, nome: 'P =', col: (i, j) => n[j] === 'u' ? C.due : C.base }); n.forEach((s, j) => testo(s, [Q.cella(0, j)[0], Q.y1 + .4], C.muted, { size: 20, al, ferma: true })); freccia([6.4, y], [8.2, y], C.ink, { al, w: 2.2, punta: 10 }); matrice(Y, [11.4, y], { ...o, al, evid: (i, j) => i !== j && Y[i][j] ? c : null, col: (i, j) => i === j ? C.ink : Y[i][j] ? c : C.muted }); testo(t, [11.4, y + 1.75], c, { ui: true, size: 20, al }); });
      }
    },

/* 6 */ {
      id: 'nuclei', titolo: 'Salire con le potenze di N', ruota: { yaw: .25, pitch: .34 },
      html: String.raw`
<p data-s="0">Ora una \(3\times3\): \[\dato A=${pm(E)}\quad P_A(t)=(2-t)^3\] \[N=A-2I=${pm(NE)}\]</p>
<p data-s="1">\(N\) ha rango \(2\): \(\base{\Ker(N)}\) è una <b>retta</b>, \(\langle(1,1,0)\rangle\). Un autovettore solo, ne servirebbero tre.</p>
<p data-s="2">Guardo \(N^2=${pm(NE2)}\). Rango \(1\): \(\due{\Ker(N^2)}\) è un <b>piano</b>, \(x-y+z=0\), e contiene la retta. Infatti se \(Nv=\underline0\) anche \(N^2v=\underline0\).</p>
<p data-s="3">\(N^3=0\): \(\Ker(N^3)\) è <b>tutto</b> lo spazio. Dimensione \(3\), proprio la molteplicità algebrica.</p>
<p data-s="4">La catena scende un gradino alla volta. \(\ris u=(0,0,1)\) è fuori dal piano, \(\due{Nu}=(0,1,1)\) è nel piano ma fuori dalla retta, \(\base{N^2u}=(1,1,0)\) è sulla retta, e poi \(\underline0\).</p>
<div class="box def" data-s="5"><span class="tag">In generale</span>I nuclei \(\Ker(N)\subseteq\Ker(N^2)\subseteq\dots\) crescono finché la dimensione arriva a \(n_\lambda\), la molteplicità algebrica, e poi si fermano. Diagonalizzabile vuol dire che ci si arriva <b>subito</b>, con \(\Ker(N)\).</div>`,
      disegna(P0) {
        const g = spazio({ c: [7.8, 6.2], u: 3.1, L: 1.6 }), al = P0(0), c = P0(4); g.assi({ al: al * .8 }); g.piano(O3, { n: [1, -1, 1] }, C.due, { al: P0(2), l: 1.35, testo: 'Ker N^2', dove: [-.78, -.8] }); g.retta(O3, e1, C.base, { al: P0(1), l: 1.75, w: 2.6, testo: 'Ker N', dy: 14 });
        g.freccia(eu, C.ris, { al: Math.max(P0(3) * .9, c), w: 4.6, testo: 'u', dx: -14 }); const a = sp(P0.lin(4), .1, .5), b = sp(P0.lin(4), .5, .95); g.freccia(e2, C.due, { al: a, w: 4.6, testo: 'Nu', dy: -6 }); g.freccia(e1, C.base, { al: b, w: 4.6, testo: 'N^2u', dx: 26, dy: -14 }); g.seg(eu, e2, C.ink, { al: a * .8, w: 1.8, dash: [5, 5] }); g.seg(e2, e1, C.ink, { al: b * .8, w: 1.8, dash: [5, 5] });
        testo(P0(3) > .5 ? 'dimensioni: 1, 2, 3' : P0(2) > .5 ? 'dimensioni: 1, 2' : 'dimensioni: 1', [8, .95], C.ink, { ui: true, size: 21, al: P0(1) });
      }
    },

/* 7 */ {
      id: 'conta', titolo: 'Contare i blocchi con i ranghi', stato: () => ({ k: 1 }),
      html: String.raw`
<p data-s="0">Ogni colonna di pallini è una <b>catena</b>, cioè un blocco; ogni freccia è una moltiplicazione per \(N=A-\lambda I\). Matrice \(4\times4\) con il solo autovalore \(\lambda\): cambia i blocchi.</p>
<div class="cursori" data-s="0"><label><span>blocchi</span> <input type="range" data-st="k" min="0" max="4" step="1"><output data-out="bl"></output></label></div>
<p data-s="1"><b>Prima riga dal basso</b>: i pallini che \(N\) manda in \(0\), uno per catena. \[\text{numero di blocchi}=m_\lambda=n-\rg(N)\]</p>
<p data-s="2"><b>Seconda riga</b>: quelli che spariscono solo con \(N^2\). Con \(d_i=\dim\Ker(N^i)\), nella riga \(i\) ce ne sono \(d_i-d_{i-1}\): è il numero di blocchi <b>lunghi almeno</b> \(i\).</p>
<div class="uscita" data-s="2"><span data-tex="m"></span></div>
<div class="box ricorda" data-s="3"><span class="tag">Le tre regole</span><ul><li>Quanti blocchi: la molteplicità <b>geometrica</b>.</li><li>Somma delle lunghezze: la molteplicità <b>algebrica</b>.</li><li>Blocco più lungo: il primo \(k\) con \(d_k=n_\lambda\).</li></ul></div>
<p data-s="4"><b>Esempio.</b> \(4\times4\), \(\rg(N)=2\), \(\rg(N^2)=1\), \(\rg(N^3)=0\). Allora \(d=2,3,4\), con aumenti \(2,1,1\): due blocchi, di cui uno lungo almeno \(3\). Quindi \(3+1\). Se invece \(\rg(N^2)=0\): \(d=2,4\), aumenti \(2,2\), quindi \(2+2\).</p>`,
      uscite: st => { const L = PART[st.k], D = [1, 2, 3, 4].map(i => dimK(L, i)), n = D.findIndex(x => x === 4) + 1; return { bl: L.join(' + '), m: String.raw`${D.slice(0, n).map((d, i) => `d_${i + 1}=${d}`).join(',\\;')}` }; },
      disegna(P0, st) {
        const L = PART[Math.round(st.k)], al = P0(0), y = 3, dy = 1.9, h = Math.max(...L); pile(L, 4.6, y, { al, dy, dx: 1.75 }); disJ(L.map(p => [2, p]), [12.2, 7.6], { size: 27, cw: 1.25, rh: 1.2, al }); testo('con λ = 2', [12.2, 4.3], C.muted, { ui: true, size: 19, al });
        for (let i = 1; i <= h; i++) { const a = i === 1 ? P0(1) : P0(2), Y = y + dy * i, n = L.filter(p => p >= i).length; rett(1.1, Y - .55, 7, 1.1, i === 1 ? C.base : C.ink, { al: a * .8, pieno: .05, r: .25 }); testo(String(n), [8.55, Y], i === 1 ? C.base : C.ink, { size: 25, al: a, dritto: true, ferma: true }); }
        testo('quanti sono in ogni riga', [5.6, 1.5], C.muted, { ui: true, size: 19, al: P0(2) });
      }
    },

/* 8 */ {
      id: 'dueuno', titolo: '3×3 con due blocchi: lunghi 2 e 1', ruota: { yaw: .5, pitch: .32 },
      html: String.raw`
<p data-s="0">\[\dato A=${pm(B)}\] Sviluppo lungo la prima riga: \(P_A(t)=(2-t)^3\). Un autovalore, algebrica \(3\).</p>
<p data-s="1"><b>1. Blocchi.</b> \[N=A-2I=${pm(NB)}\] Rango \(1\), quindi \(m_2=3-1=2\): <b>due</b> blocchi con somma \(3\). Solo \(2+1\). \[\ris J=${pm(JB)}\]</p>
<p data-s="2"><b>2. Autospazio.</b> \(x+z=0\): il piano \(\base{V_2=\langle(0,1,0),(1,0,-1)\rangle}\).</p>
<p data-s="3"><b>3. Catena lunga 2.</b> Scelgo \(\due u\) <b>fuori</b> dal piano: \(\due{u=(1,0,0)}\). Poi \(\base{Nu=(0,1,0)}\), che sta nel piano.</p>
<p data-s="4"><b>4. Blocco lungo 1.</b> Mi serve un altro autovettore, <b>indipendente da</b> \(Nu\): \(\dato{w=(1,0,-1)}\).</p>
<div class="box ricorda" data-s="5"><span class="tag">P, nell’ordine dei blocchi</span>\[P=\big(\base{Nu}\;\;\due u\;\;\dato w\big)=${pm(PB)}\] Controllo: \(AP=PJ=${pm(mul(PB, JB))}\).</div>
<div class="box att" data-s="6"><span class="tag">L’errore tipico</span>Prendere due autovettori a caso e poi aggiungere \(u\). Il conto torna solo se uno dei due è proprio \(Nu\): perciò si parte da \(u\).</div>`,
      disegna(P0) {
        const g = spazio({ c: [7.8, 6.6], u: 3, L: 1.6 }), al = P0(0); g.assi({ al: al * .8 }); g.piano(O3, { n: [1, 0, 1] }, C.base, { al: P0(2), l: 1.45, testo: 'V_2', dove: [.82, .82] }); g.freccia(bu, C.due, { al: P0(3), w: 4.6, testo: 'u', dy: 10 }); const a = sp(P0.lin(3), .4, .95); g.freccia(bn, C.base, { al: a, w: 4.6, testo: 'Nu', dy: 18 }); g.seg(bu, bn, C.ink, { al: a * .8, w: 1.8, dash: [5, 5] }); g.freccia(bw, C.dato, { al: P0(4), w: 4.6, testo: 'w' });
        testo('2 + 1', [8, 1], C.ris, { size: 28, al: P0(1), dritto: true });
      }
    },

/* 9 */ {
      id: 'lunga', titolo: '3×3 con un blocco solo, lungo 3',
      html: String.raw`
<p data-s="0">Riprendo \(\dato A=${pm(E)}\), con \(P_A(t)=(2-t)^3\).</p>
<p data-s="1"><b>1. Blocchi.</b> \(N=${pm(NE)}\) ha rango \(2\): \(m_2=1\), <b>un blocco solo</b>, lungo \(3\).</p>
<p data-s="2"><b>2. Il punto di partenza.</b> Serve \(\ris u\) con \(N^2u\ne\underline0\). \[N^2=${pm(NE2)}\] Basta che \(x-y+z\ne0\): \(\ris{u=(0,0,1)}\).</p>
<p data-s="3"><b>3. La catena.</b> \(\due{Nu}\) è la terza colonna di \(N\): \((0,1,1)\). Poi \(\base{N^2u}=N(0,1,1)^T=(1,1,0)\).</p>
<p data-s="4"><b>4. In \(P\) dalla fine</b>: \[P=\big(\base{N^2u}\;\;\due{Nu}\;\;\ris u\big)=${pm(PE)}\] \[J=${pm(JE)}\]</p>
<div class="box ricorda" data-s="5"><span class="tag">Un trucco</span>Prova prima i vettori \(e_1,e_2,e_3\): \(N^2e_j\) è la <b>colonna</b> \(j\) di \(N^2\). Se quella colonna non è nulla, \(u=e_j\) va bene, e \(Ne_j\) è la colonna \(j\) di \(N\). Zero conti in più.</div>`,
      disegna(P0) {
        const o = { size: 27, cw: 1.25, rh: 1.15 }, al = P0(0), h = P0(3); matrice(E, [4, 11.3], { ...o, al: al * (1 - P0(1)), nome: 'A =', col: () => C.dato }); matrice(NE, [4, 11.3], { ...o, al: P0(1), nome: 'N =', evid: (i, j) => j === 2 && h > .5 ? C.due : null }); matrice(NE2, [12, 11.3], { ...o, al: P0(2), nome: 'N^2 =', evid: (i, j) => j === 2 ? C.base : null });
        const X = [1.9, 6, 10.1, 14.1], y = 7; [['u', C.ris], ['Nu', C.due], ['N^2u', C.base], ['0', C.muted]].forEach(([t, c], i) => { const a = i ? sp(P0.lin(3), .25 * i - .15, .25 * i + .2) : P0(2); rett(X[i] - 1, y - .65, 2, 1.3, c, { al: a, pieno: .15, r: .25 }); testo(t, [X[i], y], c, { size: 26, al: a, ferma: true }); testo(['(0, 0, 1)', '(0, 1, 1)', '(1, 1, 0)', ''][i], [X[i], y - 1.15], c, { size: 20, al: a, dritto: true, ferma: true }); if (i) freccia([X[i - 1] + 1.15, y], [X[i] - 1.15, y], C.ink, { al: a, w: 2.2, punta: 9 }); });
        const f = P0(4); matrice(PE, [4, 2.6], { ...o, al: f, nome: 'P =', col: (i, j) => [C.base, C.due, C.ris][j] }); disJ([[2, 3]], [12, 2.6], { ...o, al: f, nome: 'J =' });
      }
    },

/* 10 */ {
      id: 'duevalori', titolo: '3×3 con due autovalori',
      html: String.raw`
<p data-s="0">\[\dato A=${pm(F)}\] Sviluppo lungo la prima riga: \(P_A(t)=(1-t)^2(3-t)\).</p>
<p data-s="1">Ogni autovalore si tratta <b>per conto suo</b>. \(\dato{\lambda=3}\) è semplice: un blocco lungo \(1\), con un autovettore. \(V_3=\langle\dato{(0,1,1)}\rangle\).</p>
<p data-s="2">\(\base{\lambda=1}\) è doppio: \[N=A-I=${pm(NF)}\] Rango \(2\), \(m_1=1\lt2\): un blocco lungo \(2\).</p>
<p data-s="3">Attenzione alla scelta di \(\due u\): deve stare in \(\Ker(N^2)\) ma non in \(\Ker(N)\). \[N^2=${pm(NF2)}\] \(\Ker(N^2)\) è \(z=0\). Prendo \(\due{u=(1,0,0)}\), \(\base{Nu=(0,1,0)}\).</p>
<p data-s="4">\[P=\big(\base{Nu}\;\;\due u\;\;\dato w\big)=${pm(PF)}\] \[J=${pm(JF)}\]</p>
<div class="box att" data-s="5"><span class="tag">Con un altro autovalore non basta “fuori dal nucleo”</span>\((0,0,1)\) non è in \(\Ker(N)\), ma \(N^2(0,0,1)^T=(0,4,4)\ne\underline0\): la catena non finisce in zero. Con un autovalore solo il problema non c’era, perché una potenza di \(N\) era tutta nulla.</div>`,
      disegna(P0) {
        const o = { size: 28, cw: 1.35, rh: 1.2 }, al = P0(0); matrice(F, [8, 11.4], { ...o, al, nome: 'A =', col: () => C.dato }); const a = P0(1), b = P0(2), c = P0(3);
        rett(.8, 4.9, 8.4, 4, C.base, { al: b, pieno: .07, r: .3 }); testo('λ = 1:  un blocco lungo 2', [5, 8.3], C.base, { ui: true, size: 20, al: b }); [['u', C.due, 2.4], ['Nu', C.base, 5], ['0', C.muted, 7.6]].forEach(([t, k, x], i) => { const q = i ? sp(P0.lin(3), .3 * i, .3 * i + .3) : c; testo(t, [x, 6.8], k, { size: 30, al: q, ferma: true }); testo(['(1, 0, 0)', '(0, 1, 0)', ''][i], [x, 5.7], k, { size: 20, al: q, dritto: true, ferma: true }); if (i) freccia([x - 1.95, 6.8], [x - .7, 6.8], C.ink, { al: q, w: 2.2, punta: 9 }); });
        rett(9.8, 4.9, 5.4, 4, C.dato, { al: a, pieno: .07, r: .3 }); testo('λ = 3:  lungo 1', [12.5, 8.3], C.dato, { ui: true, size: 20, al: a }); testo('w', [12.5, 6.8], C.dato, { size: 30, al: a, ferma: true }); testo('(0, 1, 1)', [12.5, 5.7], C.dato, { size: 20, al: a, dritto: true, ferma: true });
        const f = P0(4); matrice(PF, [4.2, 2.5], { ...o, al: f, nome: 'P =', col: (i, j) => [C.base, C.due, C.dato][j] }); matrice(JF, [12, 2.5], { ...o, al: f, nome: 'J =', evid: (i, j) => i < 2 && j < 2 ? C.base : i === 2 && j === 2 ? C.dato : null, col: (i, j) => i === j ? C.ink : JF[i][j] ? C.ris : C.muted });
      }
    },

/* 11 */ {
      id: 'tabella', titolo: 'Fino a 3×3 basta un rango', stato: () => ({ m: 2 }),
      html: String.raw`
<p data-s="0">Matrice \(3\times3\) con un autovalore triplo: muovi la molteplicità geometrica.</p>
<div class="cursori" data-s="0"><label><span>\(m_\lambda\)</span> <input type="range" data-st="m" min="1" max="3" step="1"><output data-out="m"></output></label></div><div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1">\(3\) si scrive in <b>un solo modo</b> come somma di \(1\), \(2\) o \(3\) numeri: \(3\), \(2+1\), \(1+1+1\). Quindi \(m_\lambda\) decide già \(J\).</p>
<p data-s="2">Con un autovalore <b>doppio</b> è ancora più semplice: \(m=2\), due blocchi lunghi \(1\) (diagonale); \(m=1\), un blocco lungo \(2\).</p>
<div class="box att" data-s="3"><span class="tag">Dalla molteplicità 4 non basta più</span>Con \(n_\lambda=4\) e \(m_\lambda=2\) i blocchi possono essere \(3+1\) oppure \(2+2\). Per scegliere serve anche \(\rg(N^2)\): se \(N^2=0\) è \(2+2\), altrimenti è \(3+1\).</div>`,
      uscite: st => ({ m: String(st.m), frase: ['Rango di N: 2. Un blocco lungo 3.', 'Rango di N: 1. Un blocco lungo 2 e uno lungo 1.', 'Rango di N: 0, cioè N = 0. A è già λI: diagonale.'][st.m - 1] }),
      disegna(P0, st) {
        const L = [[3], [2, 1], [1, 1, 1]][Math.round(st.m) - 1], al = P0(0), q = P0(3), a = al * (1 - q); pile(L, 4, 4.4, { al: a, dy: 1.9, dx: 2 }); disJ(L.map(p => [2, p]), [11.6, 7.4], { size: 34, cw: 1.6, rh: 1.45, al: a }); testo(L.join(' + '), [11.6, 3.8], C.ink, { size: 30, al: a, dritto: true });
        testo('due 4×4, tutte e due con m = 2', [8, 13.2], C.ink, { ui: true, size: 21, al: q });
        if (q > 0) [[[3, 1], 4.2], [[2, 2], 11.8]].forEach(([L, x]) => { disJ(L.map(p => [2, p]), [x, 10.1], { size: 24, cw: 1.1, rh: 1.05, al: q }); pile(L, x, 2.4, { al: q, dy: 1.45, dx: 2 }); testo(L.join(' + '), [x, 1.2], C.ink, { size: 26, al: q, dritto: true }); });
      }
    },

/* 12 */ {
      id: 'simili', titolo: 'Simili o no: decide J', stato: () => ({ a: 2, b: 3 }),
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Criterio</span>Due matrici con le radici tutte nel campo sono simili <b>se e solo se</b> hanno la stessa forma di Jordan, a parte l’ordine dei blocchi.</div>
<p data-s="1"><b>Perché.</b> Se hanno la stessa \(J\), sono simili tutte e due a \(J\), quindi tra loro. Viceversa, se sono simili hanno gli stessi ranghi \(\rg(A-\lambda I)^i\), e quei ranghi contano i blocchi.</p>
<p data-s="2"><b>Esempio.</b> \[\dato A=${pm(B)}\quad\due B=${pm(E)}\] Tutte e due hanno \((2-t)^3\): stessa traccia, stesso determinante, stessi autovalori. Ma \(\rg(A-2I)=1\) e \(\rg(B-2I)=2\): blocchi \(2+1\) contro \(3\). <b>Non simili.</b></p>
<p data-s="3">Prova con le \(4\times4\): scegli i blocchi delle due matrici e guarda quale rango le distingue.</p>
<div class="cursori" data-s="3"><label><span>\(A\)</span> <input type="range" data-st="a" min="0" max="4" step="1"><output data-out="a"></output></label><label><span>\(B\)</span> <input type="range" data-st="b" min="0" max="4" step="1"><output data-out="b"></output></label></div><div class="uscita" data-s="3" data-out="frase"></div>
<div class="box esame" data-s="4"><span class="tag">All’esame</span>Ordine dei controlli: polinomio caratteristico, poi molteplicità geometriche. Se qualcosa è diverso, non sono simili e hai finito. Se è tutto uguale e nessun autovalore ha molteplicità \(4\) o più, <b>sono simili</b>.</div>`,
      uscite: st => { const a = PART[st.a], b = PART[st.b], i = [1, 2, 3].find(i => dimK(a, i) !== dimK(b, i)); return { a: a.join(' + '), b: b.join(' + '), frase: !i ? 'Stessi blocchi: simili.' : i === 1 ? `Non simili: rg(N) è ${4 - dimK(a, 1)} per A e ${4 - dimK(b, 1)} per B.` : `rg(N) è uguale (${4 - dimK(a, 1)}), ma rg(N${i === 2 ? '²' : '³'}) è ${4 - dimK(a, i)} per A e ${4 - dimK(b, i)} per B: non simili.` }; },
      disegna(P0, st) {
        const q = P0(3), al = P0(0) * (1 - q); [[4.2, 'A', [2, 1], C.dato], [11.8, 'B', [3], C.due]].forEach(([x, n, L, c]) => { testo(n, [x, 12.6], c, { size: 30, al: P0(0) }); disJ(L.map(p => [2, p]), [x, 9.6], { size: 27, cw: 1.3, rh: 1.2, al }); pile(L, x, 2.6, { al, dy: 1.45, dx: 2 }); });
        if (q > 0) [[4.2, PART[Math.round(st.a)]], [11.8, PART[Math.round(st.b)]]].forEach(([x, L]) => { disJ(L.map(p => [2, p]), [x, 9.7], { size: 24, cw: 1.15, rh: 1.05, al: q }); pile(L, x, .9, { al: q, dy: 1.45, dx: 1.6 }); });
        const ok = q > .5 ? st.a === st.b : false; testo(ok ? '~' : '≁', [8, 9.6], ok ? C.ris : C.errore, { size: 40, al: Math.max(P0(2), q), dritto: true });
      }
    },

/* 13 */ {
      id: 'teorema', titolo: 'Il teorema, e che cosa scrivere', stato: () => ({ x: false }),
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Teorema (forma di Jordan)</span>Se \(P_A(t)\) ha <b>tutte le radici in</b> \(\K\), esiste \(P\) invertibile con \(P^{-1}AP=J\) in forma di Jordan. \(J\) è unica, a parte l’ordine dei blocchi.</div>
<p data-s="1"><b>Su \(\C\)</b> l’ipotesi è sempre vera: ogni matrice quadrata ha una forma di Jordan. <b>Su \(\R\)</b> no: \(\begin{pmatrix}0&-1\\1&0\end{pmatrix}\) ha polinomio \(t^2+1\), senza radici reali.</p>
<p data-s="2"><b>I due ostacoli.</b> Una matrice può non essere diagonalizzabile perché mancano le <b>radici</b> (rimedio: passare a \(\C\)) o perché mancano gli <b>autovettori</b> (rimedio: Jordan). Sono due problemi diversi.</p>
<div class="box spiega" data-s="3"><span class="tag">Dimostrazione breve: un blocco lungo almeno 2 non si diagonalizza</span>L’unico autovalore di \(J_p(\lambda)\) è \(\lambda\). Se fosse diagonalizzabile, la diagonale sarebbe \(\lambda I\): \[P^{-1}J_p(\lambda)P=\lambda I\] Allora \(J_p(\lambda)=P(\lambda I)P^{-1}=\lambda I\). Ma sopra la diagonale c’è un \(1\): assurdo.</div>
<div class="box ricorda" data-s="4"><span class="tag">Conseguenza</span>\(A\) è diagonalizzabile se e solo se ha tutte le radici nel campo e <b>tutti i blocchi lunghi 1</b>. È il criterio \(m_\lambda=n_\lambda\) detto con i blocchi.</div>`,
      disegna(P0) {
        const al = P0(0), q = P0(3), a = al * (1 - q), box = (x, y, w, t, c, k) => { rett(x - w / 2, y - .75, w, 1.5, c, { al: k, pieno: .13, r: .3 }); testo(t, [x, y], c, { ui: true, size: 20, al: k, ferma: true }); }, f = (p, r, k, t, dx) => { freccia(p, r, C.ink, { al: k, w: 2.2, punta: 10 }); if (t) testo(t, [(p[0] + r[0]) / 2 + dx, (p[1] + r[1]) / 2], C.muted, { ui: true, size: 18, al: k, ferma: true }); };
        box(8, 12.3, 8, 'radici tutte nel campo?', C.dato, a); f([6, 11.4], [4.4, 9.9], a, 'sì', -.8); f([10, 11.4], [11.8, 9.9], a, 'no', .8); box(4.4, 9, 7, 'm = n per ogni λ?', C.base, a); box(12, 9, 6, 'passa a ℂ', C.errore, (1 - q) * P0(1)); f([3.2, 8.1], [2.6, 6.4], a, 'sì', -.8); f([5.8, 8.1], [8.2, 6.4], a, 'no', .8); box(2.9, 5.5, 4.4, 'diagonale', C.ris, a); box(9.4, 5.5, 6, 'Jordan, con degli 1', C.ris, a);
        matrice([[2, 0], [0, 2]], [2.9, 2.6], { size: 26, cw: 1.2, rh: 1.1, al: a }); disJ([[2, 2]], [9.4, 2.6], { size: 26, cw: 1.2, rh: 1.1, al: a });
        if (q > 0) { const o = { size: 34, cw: 1.6, rh: 1.5 }; disJ([[2, 3]], [3.9, 8.4], { ...o, al: q }); testo('=', [8, 8.4], C.errore, { size: 44, al: q, dritto: true }); testo('?', [8, 9.7], C.errore, { size: 34, al: q, dritto: true }); matrice(matJ([[2, 1], [2, 1], [2, 1]]), [12.1, 8.4], { ...o, al: q, evid: (i, j) => j === i + 1 ? C.errore : null }); testo('gli 1 dovrebbero sparire: assurdo', [8, 3.6], C.errore, { ui: true, size: 21, al: q }); }
      }
    },

/* 14 */ {
      id: 'potenze', titolo: 'A che serve: le potenze', stato: () => ({ k: 3 }),
      html: String.raw`
<p data-s="0">Come con la diagonale: \(A=PJP^{-1}\) e quindi \(A^k=PJ^kP^{-1}\). Serve \(J^k\).</p>
<p data-s="1">Scrivo \(J=\lambda I+N\) con \(N=\begin{pmatrix}0&1\\0&0\end{pmatrix}\) e \(N^2=0\). Nella formula del binomio tutti i termini con \(N^2,N^3,\dots\) spariscono: \[J^k=\lambda^kI+k\lambda^{k-1}N\]</p>
<div class="box def" data-s="2"><span class="tag">Potenza di un blocco lungo 2</span>\[\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}^k=\begin{pmatrix}\lambda^k&k\lambda^{k-1}\\0&\lambda^k\end{pmatrix}\]</div>
<div class="cursori" data-s="2"><label><span>\(k\)</span> <input type="range" data-st="k" min="1" max="7" step="1"><output data-out="k"></output></label></div><div class="uscita" data-s="2"><span data-tex="m"></span></div>
<div class="box ricorda" data-s="3"><span class="tag">Con un solo autovalore, anche senza P</span>Se \(N=A-\lambda I\) ha \(N^2=0\), vale subito \[A^k=\lambda^kI+k\lambda^{k-1}N\] Per l’esempio guida e \(k=3\): \[8I+12N=${pm(mul(A, mul(A, A)))}\]</div>
<div class="box att" data-s="4"><span class="tag">Due errori</span>L’\(1\) in alto <b>non</b> resta \(1\). E il binomio vale solo perché \(\lambda I\) commuta con tutto: per due matrici qualunque \((A+B)^2\ne A^2+2AB+B^2\).</div>
<p data-s="5"><b>In Fisica</b> quel fattore \(k\) è il motivo per cui nell’oscillatore con smorzamento critico, dove le due radici coincidono, compare \(t\,e^{-\gamma t}\) accanto a \(e^{-\gamma t}\).</p>`,
      uscite: st => ({ k: String(st.k), m: String.raw`${st.k}\cdot2^{${st.k - 1}}=${st.k * 2 ** (st.k - 1)}` }),
      disegna(P0, st) {
        const k = Math.round(st.k), al = P0(0), o = { size: 32, cw: 2.3, rh: 1.4 }, z = 2 ** k, w = k * 2 ** (k - 1); matrice(J2, [8, 11.4], { ...o, cw: 1.5, al, nome: 'J =', evid: (i, j) => j > i ? C.ris : null, col: (i, j) => i === j ? C.base : j > i ? C.ris : C.muted });
        const a = P0(1) * (1 - P0(2)); matrice([[2, 0], [0, 2]], [4.2, 7], { ...o, cw: 1.4, al: a, col: (i, j) => i === j ? C.base : C.muted }); testo('+', [7.4, 7], C.ink, { size: 34, al: a, dritto: true }); matrice([[0, 1], [0, 0]], [10.6, 7], { ...o, cw: 1.4, al: a, col: (i, j) => j > i ? C.ris : C.muted }); testo('λI  +  N,   con N^2 = 0', [7.4, 4.8], C.muted, { size: 24, al: a });
        const b = P0(2); matrice([[z, w], [0, z]], [8.6, 7.3], { ...o, al: b, nome: `J^${k} =`, evid: (i, j) => j > i ? C.ris : null, col: (i, j) => i === j ? C.base : j > i ? C.ris : C.muted }); const S = A.map((R, i) => R.map((x, j) => z * (i === j) + w * N[i][j])); matrice(S, [8.6, 3], { ...o, cw: 2.6, al: P0(3), nome: `A^${k} =`, col: () => C.dato });
      }
    },

/* 15 */ {
      id: 'laboratorio', titolo: 'Laboratorio: scegli la base', stato: () => ({ v: [1, 0], w: [0, 1] }),
      html: String.raw`
<p data-s="0">Trascina \(\base{v_1}\) e \(\due{v_2}\): sotto vedi \(P^{-1}AP\) per l’esempio guida \(\dato A=${pm(A)}\). Obiettivo: arrivare a \(${pm(J2)}\).</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<div class="bottoni" data-s="1"><button class="btn sm" data-az="scambia">Scambia \(v_1\) e \(v_2\)</button><button class="btn sm" data-az="catena">Metti \(v_1=Nv_2\)</button></div>
<ul data-s="1"><li>Metti \(v_1\) sulla retta degli autovettori: in basso a sinistra compare lo \(0\).</li><li>Ora muovi \(v_2\): il numero in alto a destra cambia, ma non diventa <b>mai</b> \(0\). È la prova che \(A\) non si diagonalizza.</li><li>Quel numero è \(1\) quando \(v_1\) è proprio \(Nv_2\).</li></ul>
<p data-s="2">Lo scambio porta l’\(1\) sotto la diagonale: stessi vettori, ordine sbagliato.</p>`,
      azioni: { scambia: st => { [st.v, st.w] = [st.w, st.v]; }, catena: st => { const z = app(N, st.w); if (lung(z) > 1e-9) st.v = z; else { st.w = [0, 1]; st.v = [1, 1]; } } },
      uscite: st => { const X = T([st.v, st.w]); if (Math.abs(det(X)) < 1e-9) return { m: String.raw`\det(P)=0`, frase: 'v₁ e v₂ sono dipendenti: non sono una base.' }; const Y = mul(inv(X), mul(A, X)), z = x => Math.abs(x) < 1e-9; return { m: String.raw`P^{-1}AP=${pm(Y)}`, frase: z(Y[1][0]) ? (z(Y[0][1] - 1) ? 'Fatto: forma di Jordan.' : 'v₁ è un autovettore, ma non è Nv₂: in alto a destra non c’è 1.') : z(Y[0][1]) ? 'L’autovettore è al secondo posto: scambia i due vettori.' : 'Nessuno dei due è un autovettore.' }; },
      maniglie: (P0, st) => [['v', C.base], ['w', C.due]].map(([k, c]) => ({ p: LAB.p(st[k]), col: c, muovi: q => { const z = aggancia(LAB.inv(q)); if (z[0] || z[1]) st[k] = [clamp(z[0], -5, 5), clamp(z[1], -2, 3)]; } })),
      disegna(P0, st) {
        const g = LAB, al = P0(0), X = T([st.v, st.w]), ok = Math.abs(det(X)) > 1e-9; g.fondo({ al, cornice: true }); g.retta([0, 0], v1, C.base, { al: al * .45, w: 1.6, dash: [7, 6] }); g.freccia(st.w, C.due, { al, w: 4.4, testo: 'v_2', dx: -12 }); g.freccia(st.v, C.base, { al, w: 4.4, testo: 'v_1', dx: 14 });
        if (ok) { const Y = mul(inv(X), mul(A, X)), z = x => Math.abs(x) < 1e-9, f = z(Y[1][0]) && z(Y[0][1] - 1); matrice(Y, [9, 2.7], { size: 32, cw: 2.4, rh: 1.45, al, nome: 'P^{−1}AP =', evid: (i, j) => i > j ? (z(Y[1][0]) ? C.ris : C.errore) : i < j && z(Y[1][0]) ? (f ? C.ris : C.base) : null }); } else testo('non è una base', [8, 2.7], C.errore, { ui: true, size: 26, al });
      }
    },

/* 16 */ {
      id: 'passi', titolo: 'La ricetta',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">1. Autovalori</span>\(P_A(t)\), radici con molteplicità algebrica \(n_\lambda\). Se non sono tutte nel campo, \(J\) su quel campo non c’è.</div>
<div class="box ricorda" data-s="1"><span class="tag">2. Blocchi</span>Per ogni \(\lambda\) multiplo, \(N=A-\lambda I\) e \(m_\lambda=n-\rg(N)\): sono i blocchi. La somma delle lunghezze è \(n_\lambda\). Se \(n_\lambda\ge4\) può servire \(\rg(N^2)\). Ora \(J\) è scritta.</div>
<div class="box ricorda" data-s="2"><span class="tag">3. Catene</span>Per il blocco più lungo (\(k\)): \(u\) con \(N^ku=\underline0\) e \(N^{k-1}u\ne\underline0\). Poi calcola \(Nu,\dots,N^{k-1}u\). Per i blocchi lunghi \(1\) aggiungi autovettori indipendenti dagli \(N^{k-1}u\) già trovati.</div>
<div class="box ricorda" data-s="3"><span class="tag">4. P</span>Catena per catena, dalla <b>fine</b> (l’autovettore) all’inizio (\(u\)), nello stesso ordine dei blocchi di \(J\).</div>
<div class="box ricorda" data-s="4"><span class="tag">5. Controllo</span>\(AP=PJ\). Bastano due prodotti.</div>
<div class="box esame" data-s="5"><span class="tag">Se chiedono solo J</span>Fermati al punto 2: \(J\) si scrive dai soli ranghi, senza cercare \(P\). Scrivi però quale rango hai usato e perché dà quei blocchi.</div>`,
      disegna(P0) {
        const V = [['autovalori', C.dato], ['ranghi: quanti blocchi', C.base], ['u, Nu, N²u …', C.due], ['P, dalla fine', C.base], ['AP = PJ', C.ris]]; V.forEach(([t, c], i) => { const y = 11.9 - 2.4 * i, a = P0(i); rett(3.4, y - .75, 9.2, 1.5, c, { al: a, pieno: .13, r: .3 }); testo(t, [8, y], c, { ui: true, size: 24, al: a, ferma: true }); testo(String(i + 1), [2.4, y], c, { size: 30, al: a, dritto: true, ferma: true }); if (i) freccia([8, y + 1.6], [8, y + .82], C.ink, { al: a, w: 2, punta: 9 }); });
        const q = P0(5); M.graffa && seg([13.2, 12.6], [13.2, 8.8], C.ris, { al: q, w: 3 }); testo('J è già', [14.4, 11.1], C.ris, { ui: true, size: 19, al: q, ferma: true }); testo('scritta', [14.4, 10.4], C.ris, { ui: true, size: 19, al: q, ferma: true });
      }
    },

/* 17 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> \(A\) è \(3\times3\) con \(P_A(t)=(5-t)^3\) e \(\rg(A-5I)=1\). Quanti blocchi ha?</p>
<button data-r="no">Uno, come il rango</button><button data-r="si">Due</button><button data-r="no">Tre, come la molteplicità algebrica</button></div>
<p data-s="1">\(m_5=3-1=2\): due blocchi, lunghi \(2\) e \(1\).</p>
<div class="domanda" data-s="1"><p><b>2.</b> \(N=A-\lambda I\), \(Nu=v\ne\underline0\), \(Nv=\underline0\). Per avere l’\(1\) sopra la diagonale, \(P\) è</p>
<button data-r="si">\((v\;\;u)\)</button><button data-r="no">\((u\;\;v)\)</button><button data-r="no">È indifferente</button></div>
<p data-s="2">La seconda colonna di \(J\) dice \(Au=1\cdot v+\lambda u\): il primo vettore della base deve essere \(v=Nu\).</p>
<div class="domanda" data-s="2"><p><b>3.</b> \(\begin{pmatrix}3&1\\0&3\end{pmatrix}^4\) ha in alto a destra</p>
<button data-r="no">\(1\)</button><button data-r="no">\(81\)</button><button data-r="si">\(108\)</button></div>
<p data-s="3">\(k\lambda^{k-1}=4\cdot27=108\). Sulla diagonale c’è \(81\).</p>
<div class="domanda" data-s="3"><p><b>4.</b> \(A\) è \(4\times4\), un solo autovalore, \(\rg(N)=2\) e \(N^2=0\). I blocchi sono</p>
<button data-r="no">\(3+1\)</button><button data-r="si">\(2+2\)</button><button data-r="no">Non si può sapere</button></div>
<p data-s="4">I blocchi sono \(4-2=2\). Se \(N^2=0\) nessuno è più lungo di \(2\): resta solo \(2+2\).</p>`,
      disegna(P0) {
        const al = P0(0), f = P0(3) > .5 ? 3 : P0(2) > .5 ? 2 : P0(1) > .5 ? 1 : 0, e = k => clamp(P0(k) * 2 - 1);
        if (f === 0) { testo('(5 − t)^3', [8, 9.6], C.base, { size: 44, al, dritto: true }); testo('rg(A − 5I) = 1', [8, 6.6], C.dato, { size: 36, al, dritto: true }); }
        if (f === 1) { const a = e(1); [['u', C.due, 3], ['v', C.base, 8], ['0', C.muted, 13]].forEach(([t, c, x], i) => { rett(x - 1.2, 6.8, 2.4, 1.8, c, { al: a, pieno: .15, r: .3 }); testo(t, [x, 7.7], c, { size: 36, al: a, ferma: true }); if (i) { freccia([x - 3.6, 7.7], [x - 1.4, 7.7], C.ink, { al: a, w: 2.4 }); testo('N', [x - 2.5, 8.3], C.ink, { size: 24, al: a, ferma: true }); } }); }
        if (f === 2) disJ([[3, 2]], [8, 7.4], { size: 46, cw: 2.2, rh: 2, al: e(2) });
        if (f === 3) { const a = e(3); pile([3, 1], 4.4, 4, { al: a, dy: 1.8, dx: 2 }); pile([2, 2], 11.6, 4, { al: a, dy: 1.8, dx: 2 }); testo('3 + 1', [4.4, 2.6], C.ink, { size: 28, al: a, dritto: true }); testo('2 + 2', [11.6, 2.6], C.ink, { size: 28, al: a, dritto: true }); }
      }
    },

/* 18 */ {
      id: 'fine', titolo: 'In tre righe',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Se mancano autovettori, la matrice più semplice è \(J\): blocchi con \(\lambda\) sulla diagonale e \(1\) subito sopra.</li>
<li>Molteplicità geometrica \(=\) numero di blocchi, algebrica \(=\) somma delle lunghezze. Fino a \(3\times3\) basta questo.</li>
<li>Un blocco è una catena \(u\to Nu\to\dots\to\underline0\), e in \(P\) si scrive dalla fine. Controllo: \(AP=PJ\).</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="jor-conta,jor-2x2,jor-3x3,jor-potenze,jor-simili"></div>`,
      disegna(P0, st, t) {
        const g = piano({ u: 2, c: [0, 0] }), al = P0(0), a = t * .45, w = per(1.9, [Math.cos(a), Math.sin(a)]), z = app(N, w); g.fondo({ al: al * .6 }); g.retta([0, 0], v1, C.base, { al: al * .7, w: 2 }); g.curva(s => per(1.9, [Math.cos(s), Math.sin(s)]), 0, 2 * Math.PI, C.due, { al: al * .4, w: 1.4, dash: [5, 6] }); g.seg(w, z, C.muted, { al: al * .6, w: 1.6, dash: [5, 5] }); if (lung(z) > .05) g.freccia(z, C.base, { al, w: 4.4, testo: 'Nu', libera: true }); g.freccia(w, C.due, { al, w: 4.4, testo: 'u', libera: true });
      }, vivo: true
    }
    ]
  });
}
