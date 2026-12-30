/* Lezione: coniche (capitolo 36 degli appunti). A è la matrice 3x3 completa, B la 2x2 della parte quadratica. */
{
  const { C, mix, sp, clamp, seg, rett, punto, freccia, spezzata, testo, scritta, didascalia, formula, piano, matrice, num, som, per, app, lung } = M;
  const { pm, col, vec, fr, txt, mul, T, det, rg, pol, sist, risolvi } = G;

  /* una conica è la lista dei sei coefficienti di x^2, xy, y^2, x, y, 1 */
  const SI = ['x^2', 'xy', 'y^2', 'x', 'y', ''], eqn = c => pol(c, SI) + '=0', mB = c => [[c[0], c[1] / 2], [c[1] / 2, c[2]]], mA = c => [[c[0], c[1] / 2, c[3] / 2], [c[1] / 2, c[2], c[4] / 2], [c[3] / 2, c[4] / 2, c[5]]];
  const val = (c, [x, y]) => c[0] * x * x + c[1] * x * y + c[2] * y * y + c[3] * x + c[4] * y + c[5], tr = B => B[0][0] + B[1][1], centro = c => risolvi(mB(c), [-c[3] / 2, -c[4] / 2]);
  const tipo = c => { const A = mA(c), B = mB(c), a = det(A), b = det(B), z = x => Math.abs(x) < 1e-9; return !z(a) ? b > 1e-9 ? tr(B) * a < 0 ? 'ellisse' : 'ellisse senza punti reali' : z(b) ? 'parabola' : 'iperbole' : b > 1e-9 ? 'un solo punto' : z(b) ? rg(A) === 1 ? 'una retta doppia' : c[3] * c[3] + c[4] * c[4] > 4 * tr(B) * c[5] ? 'due rette parallele' : 'due rette parallele, ma complesse' : 'due rette incidenti'; };

  /* disegna la conica val(c, X) = 0 su un piano: linea di livello su una griglia, con i pezzi incatenati */
  function traccia(g, c, colore, o = {}) {
    if (!((o.al ?? 1) > .004)) return; const [a, b, p, q] = g.lim, nx = 120, ny = Math.round(nx * (q - p) / (b - a)), X = i => a + (b - a) * i / nx, Y = j => p + (q - p) * j / ny, V = [], W = nx + 1, lati = new Map(), punti = new Map();
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) V.push(val(c, [X(i), Y(j)]) + 1e-9);
    const nodo = (i, j, v) => { const k = 2 * (j * W + i) + v; if (!punti.has(k)) { const f0 = V[j * W + i], f1 = v ? V[(j + 1) * W + i] : V[j * W + i + 1], t = f0 / (f0 - f1); punti.set(k, g.p(v ? [X(i), Y(j + t)] : [X(i + t), Y(j)])); } return k; };
    const lega = (h, k) => { lati.has(h) ? lati.get(h).push(k) : lati.set(h, [k]); lati.has(k) ? lati.get(k).push(h) : lati.set(k, [h]); };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const s = [V[j * W + i] > 0, V[j * W + i + 1] > 0, V[(j + 1) * W + i + 1] > 0, V[(j + 1) * W + i] > 0], E = []; if (s[0] !== s[1]) E.push(nodo(i, j, 0)); if (s[1] !== s[2]) E.push(nodo(i + 1, j, 1)); if (s[2] !== s[3]) E.push(nodo(i, j + 1, 0)); if (s[3] !== s[0]) E.push(nodo(i, j, 1));
      if (E.length === 2) lega(E[0], E[1]); else if (E.length === 4) { const m = val(c, [X(i + .5), Y(j + .5)]) > 0; m === s[0] ? (lega(E[0], E[1]), lega(E[2], E[3])) : (lega(E[0], E[3]), lega(E[1], E[2])); }
    }
    const visti = new Set(), via = k0 => { const L = []; let k = k0; while (k != null && !visti.has(k)) { visti.add(k); L.push(punti.get(k)); k = lati.get(k).find(z => !visti.has(z)); } if (lati.get(k0).length === 2 && L.length > 2) L.push(L[0]); if (L.length > 1) spezzata(L, colore, { w: 3.2, ...o }); };
    lati.forEach((v, k) => { if (v.length === 1 && !visti.has(k)) via(k); }); lati.forEach((v, k) => { if (!visti.has(k)) via(k); });
  }

  /* esempio guida: ellisse con centro (2,1), semiassi 2 e 1, ruotata di 45 gradi */
  const E = [5, -6, 5, -14, 2, 5], B = mB(E), A = mA(E), dB = det(B), dA = det(A), Ce = centro(E), cost = val(E, Ce), r2 = Math.SQRT1_2, v1 = [r2, r2], v2 = [-r2, r2], Q = T([v1, v2]);
  const I = [3, 10, 3, 0, 0, -8], Pa = [1, 2, 1, -6, 2, 5], Kp = k => [1, 2 * k, 4, -2, 0, 0], Fh = h => [5, -6, 5, -14, 2, h], Gh = h => [1, 2, -3, -4, 4, h], Pm = m => [1, 2, 1, -4, -4, 4 - m];
  const S = [2, -4, 5, -8, 14, 5], CS = centro(S), s1 = per(1 / Math.sqrt(5), [2, 1]), s2 = per(1 / Math.sqrt(5), [-1, 2]);     /* esercizio svolto */

  const nc = (x, k = 2) => num(x, k).replace('.', ','), nd = x => String(+x.toFixed(2) + 0).replace('.', '{,}'), rot = (a, [x, y]) => [Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y];
  const ell = (c, a, p, q) => t => som(c, rot(a, [p * Math.cos(t), q * Math.sin(t)])), giro = 2 * Math.PI, P4 = Math.PI / 4;
  const pl = piano({ u: 1.5, c: [1.5, 1] }), sx = (u, c) => piano({ in: [.4, .4, 9.6, 13.2], u, c });                       /* a tutta scena; solo a sinistra */
  const lato = (str, y, colore, al, o = {}) => testo(str, [o.x ?? 12.9, y], colore, { size: 26, dritto: true, al, ...o }), nota = (str, y, colore, al, o = {}) => lato(str, y, colore, al, { ui: true, size: 19, dritto: false, ...o });

  LEZIONE({
    id: 'coniche', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Che curva è?', dur: { 1: 2.4, 2: 2, 3: 2 },
      html: String.raw`
<p class="lead" data-s="0">Mi danno un’equazione di secondo grado in \(x\) e \(y\): \[\dato{5x^2-6xy+5y^2}\] \[\dato{-14x+2y+5=0}\] e mi chiedono che curva è. Così com’è scritta, non si vede quasi niente.</p>
<p data-s="1">È un’<b>ellisse</b>, ma storta e lontana dall’origine. Per questo l’equazione è brutta: la curva è semplice, sono gli assi a essere messi male.</p>
<p data-s="2">Allora la sposto: porto il suo centro nell’origine con una <b>traslazione</b>.</p>
<p data-s="3">Poi la raddrizzo con una <b>rotazione</b>. L’equazione diventa \[\ris{\frac{x^2}4+y^2=1}\] e si legge tutto: semiassi \(2\) e \(1\).</p>
<div class="box ricorda" data-s="4"><span class="tag">Alla fine saprai</span><ul>
<li>dire che conica è con <b>due determinanti</b>, senza disegnarla;</li>
<li>trovare centro, assi, semiassi e asintoti;</li>
<li>scrivere la forma canonica quasi senza conti;</li>
<li>riconoscere i casi degeneri e discutere un parametro.</li></ul></div>`,
      disegna(P0) {
        const m = P0(2), a = P0(3); pl.fondo({ al: P0(0), numeri: 1 }); pl.curva(ell(Ce, P4, 2, 1), 0, giro, C.dato, { al: P0(1) * (1 - .7 * m), fino: P0.lin(1), dash: m > .02 ? [7, 7] : null });
        const c = per(1 - m, Ce); pl.curva(ell(c, P4 * (1 - a), 2, 1), 0, giro, a > .5 ? C.ris : C.dato, { al: m, w: 4 }); pl.punto(c, C.base, { al: P0(1), testo: m > .02 ? '' : 'centro', dx: 6, dy: 20 });
        const u = rot(P4 * (1 - a), [2, 0]), w = rot(P4 * (1 - a), [0, 1]); pl.seg(c, som(c, u), C.base, { al: m, w: 2.6 }); pl.seg(c, som(c, w), C.base, { al: m, w: 2.6 }); pl.seg([0, 0], [2, 0], C.base, { al: P0(4), testo: '2', w: 2.6, size: 25 }); pl.seg([0, 0], [0, 1], C.base, { al: P0(4), testo: '1', w: 2.6, size: 25 });
      }
    },

/* 2 */ {
      id: 'canoniche', titolo: 'Le tre curve, messe comode', stato: () => ({ s: 50 }),
      html: String.raw`
<p data-s="0"><b>Ellisse.</b> \[\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\] Qui \(a=2\), \(b=1\). Per sapere dove taglia gli assi metto \(y=0\): \(x=\pm a\). Poi \(x=0\): \(y=\pm b\). I numeri \(a\) e \(b\) sono i <b>semiassi</b>.</p>
<div data-s="1"><p>Da dove viene? È il luogo dei punti con <b>somma</b> costante \(2a\) delle distanze da due punti, i <b>fuochi</b> \(\base{(\pm c,0)}\), con \(c^2=a^2-b^2=3\).</p>
<div class="cursori"><label><span>punto</span> <input type="range" data-st="s" min="10" max="350" step="5"><output></output></label></div></div>
<div class="uscita" data-s="1"><span data-tex="e"></span></div>
<div data-s="2"><p><b>Iperbole.</b> \[\frac{x^2}{a^2}-\frac{y^2}{b^2}=1\] Taglia l’asse \(x\) in \(\pm a\), ma non l’asse \(y\): con \(x=0\) verrebbe un quadrato negativo. Lontano dall’origine l’\(1\) non conta più, quindi si avvicina agli <b>asintoti</b> \(\frac{x^2}{a^2}-\frac{y^2}{b^2}=0\), cioè \(\due{y=\pm\frac ba x}\). Qui è costante la <b>differenza</b> delle distanze, con \(c^2=a^2+b^2=5\).</p></div>
<div class="uscita" data-s="2"><span data-tex="i"></span></div>
<div data-s="3"><p><b>Parabola.</b> \(x^2=4py\), qui \(p=1\). I punti sono equidistanti dal fuoco \(\base{(0,p)}\) e dalla retta \(\due{y=-p}\). Ha un solo asse e nessun centro.</p></div>
<div class="uscita" data-s="3"><span data-tex="p"></span></div>
<div class="box ricorda" data-s="4"><span class="tag">Che cosa rovina la forma canonica</span>Se c’è \(xy\), la conica è <b>ruotata</b>. Se ci sono termini di primo grado, di solito è <b>spostata</b>. Mettere una conica in forma canonica vuol dire togliere gli uni e gli altri con un movimento rigido.</div>`,
      uscite: st => {
        const a = st.s * Math.PI / 180, X = [2 * Math.cos(a), Math.sin(a)], c = Math.sqrt(3), u = (st.s - 180) / 110, Y = [2 * Math.cosh(u), Math.sinh(u)], f = Math.sqrt(5), Z = [(st.s - 180) / 50, 0]; Z[1] = Z[0] ** 2 / 4; const d = (p, q) => lung(som(p, q, -1));
        const N = x => x.toFixed(2).replace('.', '{,}'); return { e: String.raw`d_1+d_2=${N(d(X, [-c, 0]))}+${N(d(X, [c, 0]))}=4`, i: String.raw`d_1-d_2=${N(d(Y, [-f, 0]))}-${N(d(Y, [f, 0]))}=4`, p: String.raw`\text{dal fuoco }${N(d(Z, [0, 1]))},\quad\text{dalla retta }${N(Z[1] + 1)}` };
      },
      disegna(P0, st) {
        const g = piano({ u: 1.75, c: [0, .4] }), i = clamp(P0(2)), p = clamp(P0(3)), e = P0(0) * (1 - i), h = i * (1 - p), a = st.s * Math.PI / 180, raggi = (X, F, al) => F.forEach((f, k) => { g.seg(f, X, C.ink, { al, w: 2, dash: [6, 5] }); g.punto(f, C.base, { al, testo: F.length > 1 ? 'F_' + (k + 1) : 'F', dy: 20 }); });
        g.fondo({ al: P0(0), numeri: 1 });
        g.curva(ell([0, 0], 0, 2, 1), 0, giro, C.dato, { al: e, w: 3.6 }); const f1 = e * P0(1), X = [2 * Math.cos(a), Math.sin(a)], c = Math.sqrt(3); raggi(X, [[-c, 0], [c, 0]], f1); g.punto(X, C.ris, { al: f1, r: 7 });
        g.seg([0, 0], [2, 0], C.base, { al: e * (1 - P0(1)), testo: 'a', w: 3.4, lato: -1 }); g.seg([0, 0], [0, 1], C.base, { al: e * (1 - P0(1)), testo: 'b', w: 3.4 });
        [1, -1].forEach(z => { g.curva(t => [2 * z * Math.cosh(t), Math.sinh(t)], -2, 2, C.dato, { al: h, w: 3.6 }); g.retta([0, 0], [2, z], C.due, { al: h, dash: [8, 6], testo: z > 0 ? 'y = x/2' : 'y = −x/2', lato: z > 0 ? 1 : -1, size: 20 }); }); const u = (st.s - 180) / 110, Y = [2 * Math.cosh(u), Math.sinh(u)], f = Math.sqrt(5); raggi(Y, [[-f, 0], [f, 0]], h); g.punto(Y, C.ris, { al: h, r: 7 });
        g.curva(t => [t, t * t / 4], -4.4, 4.4, C.dato, { al: p, w: 3.6 }); g.retta([0, -1], [1, 0], C.due, { al: p, testo: 'y = −1', lato: -1, size: 20 }); const z = (st.s - 180) / 50, Z = [z, z * z / 4]; raggi(Z, [[0, 1]], p); g.seg(Z, [z, -1], C.ink, { al: p, w: 2, dash: [6, 5] }); g.punto(Z, C.ris, { al: p, r: 7 });
        didascalia(p > .5 ? 'parabola: x² = 4y' : i > .5 ? 'iperbole: x²/4 − y² = 1' : 'ellisse: x²/4 + y² = 1', P0(0));
      }
    },

/* 3 */ {
      id: 'matrici', titolo: 'Dall’equazione alle due matrici', dur: { 1: 1.6, 2: 2.2 },
      html: String.raw`
<p data-s="0">Una conica è fatta di sei numeri. Li sistemo in una matrice <b>simmetrica</b> \(3\times3\), con righe e colonne che corrispondono a \(x\), \(y\), \(1\).</p>
<p data-s="1">Sulla diagonale: il coefficiente di \(x^2\), quello di \(y^2\) e il termine noto. Vanno <b>interi</b>: \(\dato5\), \(\dato5\), \(\dato5\).</p>
<p data-s="2">Fuori dalla diagonale ogni numero compare <b>due volte</b>, quindi ci va <b>metà</b> del coefficiente: \(-6xy\) diventa \(\base{-3}\) e \(\base{-3}\), \(-14x\) diventa \(\base{-7}\) due volte, \(2y\) diventa \(\base1\) due volte.</p>
<p data-s="3">Il blocco \(2\times2\) in alto a sinistra contiene solo la parte di secondo grado: lo chiamo \(\due B\). \[\due B=${pm(B)},\qquad\det\due B=25-9=${dB}\] \[\det A=${dA},\qquad\tr\,\due B=${tr(B)}\]</p>
<div class="box spiega" data-s="4"><span class="tag">Perché funziona</span>L’equazione è il prodotto \[\begin{pmatrix}x&y&1\end{pmatrix}A\begin{pmatrix}x\\y\\1\end{pmatrix}=0\] Le due caselle \(-3\) danno \(-3xy-3yx=-6xy\). Così posso usare tutto quello che so sulle matrici simmetriche.</div>
<div class="box att" data-s="5"><span class="tag">L’errore che cambia la curva</span>Se dimentico la metà e scrivo \(\errore{-6}\), viene \(\det B=25-36=\errore{-11}\lt0\) e concludo che è un’iperbole. Invece è un’ellisse.</div>`,
      disegna(P0) {
        const pz = [['5x²', 1.7, 0], ['− 6xy', 4, 1], ['+ 5y²', 6.6, 2], ['− 14x', 9.2, 3], ['+ 2y', 11.6, 4], ['+ 5', 13.7, 5]], y0 = 11.6, diag = [0, 2, 5], a = P0(1), b = P0(2);
        pz.forEach(([t, x, k]) => scritta(t, [x, y0], diag.includes(k) ? (a > .5 ? C.dato : C.ink) : (b > .5 ? C.base : C.ink), { size: 33, al: P0(0), dritto: true })); scritta('= 0', [15, y0], C.ink, { size: 33, al: P0(0), dritto: true });
        const Z = matrice(A, [8.2, 5.4], { size: 38, cw: 2.1, rh: 1.75, al: P0(0), nome: 'A =', vis: () => 0 }); ['x', 'y', '1'].forEach((t, i) => { scritta(t, [Z.cella(0, i)[0], Z.y1 + .6], C.muted, { size: 24, al: P0(0) }); scritta(t, [Z.x1 + .9, Z.riga(i)], C.muted, { size: 24, al: P0(0) }); });
        const q = P0(3); rett(Z.x0 + .05, Z.riga(1) - .85, 4.1, 3.45, C.due, { al: q, pieno: .13, r: .2, w: 2.4 }); testo('B', [Z.x0 - 1, Z.y1 + .5], C.due, { size: 32, al: q });
        const vola = (k, da, cel, colore, l) => { const [x, y] = Z.cella(...cel), z = sp(l, 0, 1); if (l > 0) scritta(txt(A[cel[0]][cel[1]]).replace('-', '−'), mix([da, y0 - .4], [x, y], z), colore, { size: 38, dritto: true, al: clamp(l * 4), alone: false }); };
        const l1 = P0.lin(1), l2 = P0.lin(2); [[1.7, [0, 0]], [6.6, [1, 1]], [13.7, [2, 2]]].forEach(([x, c], i) => vola(0, x, c, C.dato, clamp(l1 * 1.8 - .4 * i))); [[4, [0, 1]], [4, [1, 0]], [9.2, [0, 2]], [9.2, [2, 0]], [11.6, [1, 2]], [11.6, [2, 1]]].forEach(([x, c], i) => vola(0, x, c, C.base, clamp(l2 * 2 - .5 * Math.floor(i / 2))));
        testo('metà di −6, −14 e 2', [8.2, 1.7], C.base, { ui: true, size: 21, al: b }); 
      }
    },

/* 4 */ {
      id: 'invarianti', titolo: 'Che cosa non cambia quando la muovo', stato: () => ({ a: 45, p: -2, q: 1 }), azioni: { orig: st => { st.a = 0; st.p = 0; st.q = 0; } },
      html: String.raw`
<p data-s="0">Prendo l’ellisse guida e la sposto senza deformarla. L’equazione cambia tutta, ma tre numeri restano fermi. Provaci.</p>
<div class="cursori" data-s="0"><label><span>angolo</span> <input type="range" data-st="a" min="-90" max="90" step="15"><output data-out="a"></output></label><label><span>destra</span> <input type="range" data-st="p" min="-4" max="2" step="1"><output data-out="p"></output></label><label><span>su</span> <input type="range" data-st="q" min="-3" max="3" step="1"><output data-out="q"></output></label></div>
<div class="bottoni" data-s="0"><button class="btn sm" data-az="orig">Rimetti a posto</button></div>
<p data-s="1">Sono \(\det A\), \(\det B\) e \(\tr\,B\), e si chiamano <b>invarianti</b>. Un movimento rigido è \(\underline x\mapsto Q\underline x+\underline c\) con \(Q\) ortogonale, e sulle matrici fa \[A_1=R^TAR,\qquad B_1=QBQ^T\] dove \(R\), \(3\times3\), descrive il movimento all’indietro e ha \(\det R=\pm1\). Per Binet \(\det A_1=(\pm1)^2\det A\). E \(B_1\) è simile a \(B\): stessi autovalori, quindi stessa traccia e stesso determinante.</p>
<div class="box ricorda" data-s="2"><span class="tag">A che cosa serve</span>Tutto quello che questi numeri dicono sulla curva <b>raddrizzata</b> lo posso leggere già sull’equazione <b>storta</b>, senza muovere niente.</div>
<div class="box att" data-s="3"><span class="tag">Se moltiplico l’equazione</span>\(-f=0\) è la stessa curva di \(f=0\), ma \(\det A\) cambia segno. Non cambiano il segno di \(\det B\) e quello del <b>prodotto</b> \(\tr(B)\det(A)\): per questo nella classificazione si usa il prodotto.</div>`,
      disegna(P0, st) {
        const g = sx(1.12, [.4, .8]), a = st.a * Math.PI / 180, t = [st.p, st.q], q = T([rot(a, [1, 0]), rot(a, [0, 1])]), k = per(-1, app(T(q), t)), R = [[q[0][0], q[1][0], k[0]], [q[0][1], q[1][1], k[1]], [0, 0, 1]], N = mul(T(R), mul(A, R)), al = P0(0);
        g.fondo({ al, numeri: 1 }); g.curva(ell(Ce, P4, 2, 1), 0, giro, C.dato, { al: al * .4, dash: [6, 6], w: 2.4 }); const c = som(app(q, Ce), t); g.curva(ell(c, P4 + a, 2, 1), 0, giro, C.ris, { al, w: 3.8 }); g.punto(c, C.ris, { al });
        const Z = matrice(N.map(r => r.map(x => String(+x.toFixed(1) + 0).replace('.', ',').replace('-', '−'))), [13, 10.4], { size: 21, cw: 1.45, rh: 1.05, al, col: (i, j) => i < 2 && j < 2 ? C.due : C.ink }); nota('la matrice A cambia', Z.y1 + .6, C.muted, al);
        lato('det A = ' + nc(det(N), 0), 6.6, C.ris, al); lato('det B = ' + nc(N[0][0] * N[1][1] - N[0][1] ** 2, 0), 5.3, C.ris, al); lato('tr B = ' + nc(N[0][0] + N[1][1], 0), 4, C.ris, al); nota('questi no', 2.9, C.muted, al);
      }
    },

/* 5 */ {
      id: 'tipo', titolo: 'Riconoscere il tipo con due determinanti',
      html: String.raw`
<p data-s="0">Una conica raddrizzata e centrata è \(\lambda_1x^2+\lambda_2y^2+c=0\), con \(\lambda_1,\lambda_2\) autovalori di \(B\). Lì si vede che \[\det B=\lambda_1\lambda_2,\qquad\det A=\lambda_1\lambda_2\,c\] Sono invarianti, quindi li calcolo sull’equazione di partenza. Comincio da \(\det A\ne0\).</p>
<p data-s="1"><b>\(\det B\gt0\)</b>: autovalori dello stesso segno, la curva si chiude. È un’<b>ellisse</b>. Ha punti reali se \(c\) ha segno opposto agli autovalori. Qui \(\det A\) ha il segno di \(c\) e \(\tr(B)\) quello degli autovalori, quindi la condizione è \(\tr(B)\det(A)\lt0\). Nel nostro caso \(\det B=${dB}\) e \(${tr(B)}\cdot(${dA})\lt0\): <b>ellisse reale</b>. Con \(\tr(B)\det(A)\gt0\) <b>non ci sono punti reali</b>, come in \(x^2+y^2+1=0\).</p>
<p data-s="2"><b>\(\det B\lt0\)</b>: segni opposti, la curva si apre in due rami. È un’<b>iperbole</b>. Esempio: \(3x^2+10xy+3y^2=8\), con \(\det B=9-25=${det(mB(I))}\).</p>
<p data-s="3"><b>\(\det B=0\)</b>: un autovalore è zero, manca un quadrato. È una <b>parabola</b>. Esempio: \[x^2+2xy+y^2-6x+2y+5=0\] \(\det B=1-1=0\) e \(\det A=${det(mA(Pa))}\ne0\).</p>
<div class="box esame" data-s="4"><span class="tag">Come si scrive</span>Prima le due matrici, poi \(\det B\) e \(\det A\), poi una frase: “\(\det A\ne0\), quindi non degenere; \(\det B\gt0\), quindi ellisse; \(\tr(B)\det(A)\lt0\), quindi reale”. Se \(\det A=0\) la conica è <b>degenere</b>: ci arriviamo fra poco.</div>`,
      disegna(P0) {
        const q = (x, y, c, colore, tit, sotto, al, ct = [0, 0], u = .85) => { const g = piano({ in: [x, y, 7.2, 4.2], u, c: ct }); g.fondo({ al, nomi: false, cornice: true }); if (c) traccia(g, c, colore, { al }); testo(tit, [x + 3.6, y + 5.5], colore, { ui: true, size: 21, al }); testo(sotto, [x + 3.6, y + 4.72], C.ink, { size: 20, al, dritto: true }); };
        q(.5, 7.7, E, C.dato, 'ellisse', 'det B > 0,  tr·det A < 0', P0(1), [1.6, 1]); q(8.3, 7.7, [1, 0, 1, 0, 0, 1], C.muted, 'senza punti reali', 'det B > 0,  tr·det A > 0', P0(1)); testo('vuota', [11.9, 9.3], C.muted, { ui: true, size: 20, al: P0(1) }); q(.5, .9, I, C.due, 'iperbole', 'det B < 0', P0(2)); q(8.3, .9, Pa, C.ris, 'parabola', 'det B = 0', P0(3), [2.4, -.6], .7);
        const z = P0(0) * (1 - P0(1)); formula(String.raw`\lambda_1x^2+\lambda_2y^2+c=0`, [8, 8.4], { al: z, size: 34 }); formula(String.raw`B=\begin{pmatrix}\lambda_1&0\\0&\lambda_2\end{pmatrix}\qquad A=\begin{pmatrix}\lambda_1&0&0\\0&\lambda_2&0\\0&0&c\end{pmatrix}`, [8, 5.2], { al: z, size: 27 });
      }
    },

/* 6 */ {
      id: 'centro', titolo: 'Il centro, e la prima mossa', stato: () => ({ s: 100 }), dur: { 3: 2 },
      html: String.raw`
<p data-s="0">Ellisse e iperbole hanno un <b>centro di simmetria</b> \(\base C\): se \(\dato X\) sta sulla conica, ci sta anche il punto opposto rispetto a \(C\).</p>
<div class="cursori" data-s="0"><label><span>\(X\)</span> <input type="range" data-st="s" min="0" max="360" step="5"><output></output></label></div>
<p data-s="1">Per trovarlo cerco la traslazione \(\underline x=\underline X+C\) che fa sparire i termini di primo grado. Sostituendo, i loro coefficienti diventano il doppio delle componenti di \(BC+(a_{10},a_{01})\), dove \(a_{10}\) e \(a_{01}\) sono i primi due numeri dell’ultima colonna di \(A\). Quindi \[B\,C=-\begin{pmatrix}a_{10}\\a_{01}\end{pmatrix}\]</p>
<p data-s="2">Qui \[\begin{cases}5x-3y=7\\-3x+5y=-1\end{cases}\Rightarrow\ \base{C=${vec(Ce)}}\] Sono le due <b>derivate parziali</b> uguagliate a zero, divise per \(2\): è il modo più facile per ricordarlo.</p>
<p data-s="3">Con \(X=x-2\), \(Y=y-1\) la parte quadratica <b>non cambia</b>, il primo grado sparisce e il termine noto diventa \(f(C)\), dove \(f\) è il primo membro dell’equazione: \[f(2,1)=20-12+5-28+2+5=${cost}\] \[\ris{5X^2-6XY+5Y^2-8=0}\]</p>
<div class="box ricorda" data-s="4"><span class="tag">Il termine noto senza sostituire</span>È anche \[\frac{\det A}{\det B}=\frac{${dA}}{${dB}}=${dA / dB}\] Due strade diverse per lo stesso numero: usa la seconda come controllo.</div>
<div class="box att" data-s="5"><span class="tag">Metà, di nuovo</span>\(a_{10}=-7\), non \(-14\). Se metti i coefficienti interi trovi \((4,2)\), il doppio del centro giusto. E se \(\det B=0\) il centro non è unico: la parabola non ne ha.</div>`,
      disegna(P0, st) {
        const m = P0(3), X = ell(Ce, P4, 2, 1)(st.s * Math.PI / 180), Y = som(per(2, Ce), X, -1), f = P0(0) * (1 - P0(2)); pl.fondo({ al: P0(0) * (1 - .55 * m), numeri: 1 }); pl.curva(ell(Ce, P4, 2, 1), 0, giro, m > .5 ? C.ris : C.dato, { al: P0(0), w: 3.6 });
        pl.seg(X, Y, C.ink, { al: f, w: 2, dash: [6, 5] }); pl.punto(X, C.dato, { al: f, r: 7, testo: 'X', dx: 0 }); pl.punto(Y, C.dato, { al: f, r: 7, testo: '2C − X', dy: 20, size: 20 });
        const z = P0(2) * (1 - m); pl.retta(Ce, [3, 5], C.base, { al: z, dash: [8, 6], testo: '5x − 3y = 7', size: 20, dx: -60 }); pl.retta(Ce, [5, 3], C.due, { al: z, dash: [8, 6], testo: '−3x + 5y = −1', size: 20, dx: -40, dy: 4 });
        pl.freccia([4.2, 0], C.base, { da: som(Ce, [-2.1, 0]), al: m, w: 2.6, testo: 'X' }); pl.freccia([0, 4.2], C.base, { da: som(Ce, [0, -2.1]), al: m, w: 2.6, testo: 'Y' }); pl.punto(Ce, C.base, { al: P0(0), r: 7, testo: 'C', dx: m > .5 ? 14 : 0, dy: 20 });
      }
    },

/* 7 */ {
      id: 'assi', titolo: 'Gli assi sono autovettori', stato: () => ({ a: 15 }),
      html: String.raw`
<p data-s="0">Ora la conica è centrata: \(5X^2-6XY+5Y^2=8\). In che direzione sono gli assi? Parto dal centro con un vettore <b>unitario</b> \(\base u\) e guardo quanto lontano è la curva.</p>
<div class="cursori" data-s="0"><label><span>direzione</span> <input type="range" data-st="a" min="0" max="180" step="5"><output data-out="g"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">Il punto \(ru\) sta sulla curva se \(r^2\,(u\cdot Bu)=8\). Quindi \(r\) è massimo quando \(u\cdot Bu\) è minimo, e viceversa. I valori estremi di \(u\cdot Bu\) sono gli <b>autovalori</b> di \(B\), presi sugli autovettori.</p>
<p data-s="2">\[\lambda^2-10\lambda+16=0\ \Rightarrow\ \lambda_1=2,\ \lambda_2=8\] \[B-2I=${pm([[3, -3], [-3, 3]])}\ \Rightarrow\ \base{(1,1)}\] \[B-8I=${pm([[-3, -3], [-3, -3]])}\ \Rightarrow\ \base{(-1,1)}\] Sono perpendicolari, come deve essere per una matrice simmetrica: è il <b>teorema spettrale</b>.</p>
<p data-s="3">I semiassi si leggono subito: \[r_1=\sqrt{\tfrac82}=2,\qquad r_2=\sqrt{\tfrac88}=1\]</p>
<div class="box att" data-s="4"><span class="tag">Il più lungo è quello dell’autovalore più piccolo</span>\(\lambda\) grande vuol dire che la funzione cresce in fretta: si arriva a \(8\) dopo poca strada, quindi l’asse è <b>corto</b>.</div>`,
      uscite: st => { const a = st.a * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], q = u[0] * app(B, u)[0] + u[1] * app(B, u)[1]; return { g: st.a + '°', m: String.raw`u\cdot Bu=${nd(q)}\quad\Rightarrow\quad r=\sqrt{8/${nd(q)}}=${nd(Math.sqrt(8 / q))}` }; },
      disegna(P0, st) {
        const g = piano({ u: 2.5, c: [0, 0] }), a = st.a * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], q = u[0] * app(B, u)[0] + u[1] * app(B, u)[1], r = Math.sqrt(8 / q), X = per(r, u), z = P0(2), f = P0(0) * (1 - P0(3)); g.fondo({ al: P0(0), nomi: ['X', 'Y'] });
        g.retta([0, 0], v1, C.base, { al: z, dash: [8, 6], testo: 'λ_1 = 2', size: 23, dx: -52 }); g.retta([0, 0], v2, C.base, { al: z, dash: [8, 6], testo: 'λ_2 = 8', size: 23, lato: -1, dx: 52 }); g.curva(ell([0, 0], P4, 2, 1), 0, giro, C.dato, { al: P0(0), w: 3.6 });
        g.curva(ell([0, 0], 0, 1, 1), 0, giro, C.muted, { al: f * .5, w: 1.4, dash: [4, 6] }); g.seg([0, 0], X, C.ink, { al: f, w: 2.4 }); g.freccia(u, C.base, { al: f, w: 4 }); g.punto(X, C.ris, { al: f, r: 7, testo: 'r = ' + nc(r), dx: 30 }); testo('u', g.p(som(per(.55, u), [-u[1], u[0]], .14)), C.base, { al: f, size: 23 });
        g.seg([0, 0], per(2, v1), C.ris, { al: P0(3), w: 5, testo: '2', size: 26 }); g.seg([0, 0], v2, C.ris, { al: P0(3), w: 5, testo: '1', size: 26, lato: -1 });
      }
    },

/* 8 */ {
      id: 'rotazione', titolo: 'La rotazione, con det(Q) = 1', dur: { 3: 2.4 },
      html: String.raw`
<p data-s="0">Metto gli assi nuovi lungo gli autovettori. Prima li <b>normalizzo</b>, cioè li divido per la loro lunghezza \(\sqrt2\): \[\base{v_1}=\tfrac1{\sqrt2}(1,1),\qquad\base{v_2}=\tfrac1{\sqrt2}(-1,1)\]</p>
<p data-s="1">Li metto in colonna: \[Q=\tfrac1{\sqrt2}${pm([[1, -1], [1, 1]])},\qquad\det Q=\tfrac12(1+1)=1\] È una rotazione, qui di \(45^\circ\). Come sempre, \(\underline X=Q\,\underline x'\): entrano le coordinate nuove, escono le vecchie.</p>
<p data-s="2">Sostituisco. Siccome \(Q^{-1}=Q^T\), la parte quadratica diventa \[Q^TBQ=${pm([[2, 0], [0, 8]])}\] cioè \(\ris{2x'^2+8y'^2=8}\). Il termine misto è sparito.</p>
<p data-s="3">Visto dalle coordinate nuove, il disegno è girato e la conica è dritta.</p>
<div class="box att" data-s="4"><span class="tag">Se det(Q) viene −1</span>Con \((1,-1)\) al posto di \((-1,1)\) avrei \(\det Q=-1\): una rotazione con un <b>ribaltamento</b>. L’equazione canonica verrebbe uguale, ma se chiedono una rotazione non va bene. Rimedio: cambia segno a <b>una</b> colonna. Resta un autovettore, e il determinante diventa \(1\).</div>
<div class="box spiega" data-s="5"><span class="tag">Perché sparisce il termine misto</span>Il coefficiente di \(x'y'\) è \(2\,v_1\cdot Bv_2=2\lambda_2\,v_1\cdot v_2\), e i due autovettori sono perpendicolari: fa zero.</div>`,
      disegna(P0) {
        const g = sx(1.95, [0, 0]), k = P0(3), a = -P4 * k, q = P0(4), al = P0(0), R = x => rot(a, x); g.fondo({ al: al * (1 - k), nomi: ['X', 'Y'] }); const G0 = T([R([1, 0]), R([0, 1])]); g.griglia(G0, { al: k * .35, col: C.muted, n: 6 });
        g.retta([0, 0], R(v1), C.base, { al, w: 2, testo: "x'", lato: -1 }); g.retta([0, 0], R(v2), C.base, { al, w: 2, testo: "y'", lato: 1 }); g.curva(ell([0, 0], P4 * (1 - k), 2, 1), 0, giro, P0(2) > .5 ? C.ris : C.dato, { al, w: 3.8 });
        g.freccia(R(v1), C.base, { al, w: 4.4, testo: 'v_1', dx: 12, dy: 18 }); g.freccia(R(v2), C.base, { al, w: 4.4, testo: 'v_2', dx: -20 }); g.freccia(R(per(-1, v2)), C.errore, { al: q, w: 3.4, testo: '−v_2', dash: [7, 5], dx: 24 }); g.arco([0, 0], [1, 0], v1, C.ink, { al: P0(1) * (1 - k), testo: '45°', r: 1, size: 19 });
        const o = { size: 26, cw: 1.2, rh: 1.1 }; matrice(B, [13.2, 11.2], { ...o, al, nome: 'B =', col: () => C.dato }); freccia([13.2, 9.6], [13.2, 8], C.ink, { al: P0(2), w: 2.4 }); testo('Q^T B Q', [14.4, 8.8], C.ink, { size: 22, al: P0(2) }); matrice([[2, 0], [0, 8]], [13.2, 6.4], { ...o, al: P0(2), col: () => C.ris });
        nota('det Q = 1', 3.8, C.ris, P0(1), { x: 13.2, size: 21 }); nota('con −v_2: det Q = −1', 2.8, C.errore, q, { x: 13.1 });
      }
    },

/* 9 */ {
      id: 'canonica', titolo: 'La forma canonica in tre numeri', dur: { 1: 2.4 },
      html: String.raw`
<p data-s="0">Traslazione e rotazione servono a capire, ma per scrivere il risultato bastano gli invarianti. Se \(\det B\ne0\): \[\lambda_1x'^2+\lambda_2y'^2+\frac{\det A}{\det B}=0\]</p>
<p data-s="1">Per la guida: autovalori \(2\) e \(8\), \(\frac{${dA}}{${dB}}=-8\). \[2x'^2+8y'^2-8=0\ \Rightarrow\ \ris{\frac{x'^2}4+y'^2=1}\] Per arrivare all’\(1\) divido per il termine noto, dopo averlo portato a destra. I semiassi sono \(\sqrt{-c/\lambda_i}\), con \(c=\frac{\det A}{\det B}\).</p>
<p data-s="2"><b>Gli assi, nelle coordinate di partenza.</b> Sono le rette per il centro \(\base{C=(2,1)}\) con la direzione degli autovettori: \[(2,1)+\langle(1,1)\rangle:\ \base{x-y=1}\] \[(2,1)+\langle(-1,1)\rangle:\ \base{x+y=3}\] Scorciatoia: i coefficienti di un asse sono l’<b>altro</b> autovettore, perché è la sua normale.</p>
<p data-s="3"><b>Il cambio di coordinate</b> completo mette insieme le due mosse: \[\underline x=Q\,\underline x'+C\] Prima giro, poi sposto nel centro. Al contrario, \(\underline x'=Q^T(\underline x-C)\).</p>
<div class="box spiega" data-s="4"><span class="tag">Perché la formula è giusta</span>Dopo le due mosse la matrice \(3\times3\) è diagonale: \(\lambda_1,\lambda_2,c\). Il suo determinante è \(\lambda_1\lambda_2c=\det B\cdot c\), e siccome non è cambiato vale \(\det A\).</div>`,
      disegna(P0) {
        const l = P0(1), al = P0(0); pl.fondo({ al, numeri: 1 }); pl.curva(ell(Ce, P4, 2, 1), 0, giro, C.dato, { al, w: 3.6 }); const b = P0(1) * (1 - P0(2)) + 0; pl.curva(ell(mix(Ce, [0, 0], l), P4 * (1 - l), 2, 1), 0, giro, C.ris, { al: P0(1) > 0 ? .25 + .75 * b : 0, w: 3.2 });
        const z = P0(2); pl.retta(Ce, v1, C.base, { al: z, testo: 'x − y = 1', size: 21, dx: -46 }); pl.retta(Ce, v2, C.base, { al: z, testo: 'x + y = 3', size: 21, lato: -1, dx: 30, verso: 1 }); pl.punto(Ce, C.base, { al, r: 7, testo: 'C', dx: P0(2) > .5 ? 24 : 0, dy: P0(2) > .5 ? 0 : 20 });
        const k = P0(3); pl.freccia(Ce, C.muted, { al: k, w: 2.4, dash: [6, 5] }); pl.freccia(per(1.35, v1), C.ris, { da: Ce, al: k, w: 4, testo: "x'", dx: 12, dy: 14 }); pl.freccia(per(1.35, v2), C.ris, { da: Ce, al: k, w: 4, testo: "y'", dx: -20, dy: 8 });
      }
    },

/* 10 */ {
      id: 'iperbole', titolo: 'L’iperbole: vertici e asintoti',
      html: String.raw`
<p data-s="0">\(\dato{3x^2+10xy+3y^2-8=0}\). Non ci sono termini di primo grado: il centro è l’origine. \[B=${pm(mB(I))},\quad\det B=${det(mB(I))},\quad\det A=${det(mA(I))}\] \(\det B\lt0\): iperbole.</p>
<p data-s="1">Autovalori \(8\), con \(\base{(1,1)}\), e \(-2\), con \(\base{(-1,1)}\). \(\frac{\det A}{\det B}=-8\), quindi \[8x'^2-2y'^2=8\ \Rightarrow\ \ris{x'^2-\frac{y'^2}4=1}\]</p>
<p data-s="2">Con l’\(1\) a destra, la curva taglia l’asse del termine <b>positivo</b>. Qui è \(x'\), direzione \((1,1)\): i <b>vertici</b> distano \(1\) dal centro, sono \(\ris{\pm\frac1{\sqrt2}(1,1)}\).</p>
<p data-s="3"><b>Asintoti.</b> Metto \(0\) al posto di \(8\): resta la parte quadratica, che si fattorizza. Con \(y=mx\): \(3m^2+10m+3=0\), \(m=-3\) e \(m=-\frac13\). \[\due{3x+y=0},\qquad\due{x+3y=0}\] Nelle coordinate nuove sono \(y'=\pm2x'\).</p>
<div class="box ricorda" data-s="4"><span class="tag">Se il centro non è l’origine</span>Le direzioni degli asintoti dipendono solo dalla parte quadratica. Si trovano allo stesso modo, e poi si fanno passare per il <b>centro</b>.</div>`,
      disegna(P0) {
        const g = piano({ u: 1.9, c: [0, 0] }), al = P0(0), z = P0(1); g.fondo({ al, numeri: 1 }); g.retta([0, 0], [1, -3], C.due, { al: P0(3), dash: [9, 6], w: 2.4, testo: '3x + y = 0', size: 22, dx: 44 }); g.retta([0, 0], [3, -1], C.due, { al: P0(3), dash: [9, 6], w: 2.4, testo: 'x + 3y = 0', size: 22, verso: -1, dx: 24, dy: -6 });
        g.retta([0, 0], v1, C.base, { al: z, w: 1.8, testo: "x'" }); g.retta([0, 0], v2, C.base, { al: z, w: 1.8, testo: "y'" }); [1, -1].forEach(s => { g.curva(t => som(per(s * Math.cosh(t), v1), v2, 2 * Math.sinh(t)), -2.4, 2.4, C.dato, { al, w: 3.8 }); g.punto(per(s, v1), C.ris, { al: P0(2), r: 7 }); });
        g.seg([0, 0], v1, C.ris, { al: P0(2), w: 4.4, testo: '1', size: 25, lato: 1 }); didascalia(P0(3) > .5 ? 'gli asintoti: la parte quadratica uguale a 0' : '', P0(3));
      }
    },

/* 11 */ {
      id: 'parabola', titolo: 'La parabola non ha centro', dur: { 1: 2, 2: 2 },
      html: String.raw`
<p data-s="0">\(\dato{x^2+2xy+y^2-6x+2y+5=0}\). \(\det B=0\), \(\det A=${det(mA(Pa))}\): parabola. Il sistema del centro è \(x+y=3\), \(x+y=-1\): impossibile. Quindi comincio dalla <b>rotazione</b>.</p>
<p data-s="1">Autovalori \(2\), con \(\base{(1,1)}\), e \(0\), con \(\base{(-1,1)}\). Sostituisco \[x=\tfrac{x'-y'}{\sqrt2},\qquad y=\tfrac{x'+y'}{\sqrt2}\] \[2x'^2-2\sqrt2\,x'+4\sqrt2\,y'+5=0\]</p>
<p data-s="2">Resta un solo quadrato. Lo completo: \[2\Big(x'-\tfrac{\sqrt2}2\Big)^2=-4\sqrt2\,\Big(y'+\tfrac{\sqrt2}2\Big)\] e con la <b>traslazione</b> nel vertice \[\ris{x''^2=-2\sqrt2\;y''}\]</p>
<p data-s="3">Il vertice ha \(x'=\frac{\sqrt2}2\), \(y'=-\frac{\sqrt2}2\), cioè \(\base{V=(1,0)}\). L’asse ha la direzione dell’autovettore di <b>\(0\)</b>: per \(V\) è \(\base{x+y=1}\).</p>
<div class="box spiega" data-s="4"><span class="tag">Una strada senza radici</span>\(x^2+2xy+y^2=(x+y)^2\). Cerco \(\alpha\) in modo che in \[(x+y+\alpha)^2=(6+2\alpha)x+(2\alpha-2)y+\alpha^2-5\] a destra ci sia un multiplo di \(x-y\): \(6+2\alpha=2-2\alpha\), \(\alpha=-1\). \[(x+y-1)^2=4(x-y-1)\] Asse \(x+y=1\), tangente nel vertice \(x-y=1\), e dove si incrociano c’è \(V\).</div>`,
      disegna(P0) {
        const g = piano({ u: 1.35, c: [1.4, -.4] }), al = P0(0), k = P0(1), m = P0(2), V = [1, 0], par = (O, a) => t => som(O, rot(a, [t, -t * t / (2 * Math.SQRT2)])); g.fondo({ al, numeri: 1 }); g.curva(par(V, P4), -5, 5, C.dato, { al, w: 3.6 });
        const V1 = rot(-P4, V); g.curva(par(mix(mix(V, V1, k), [0, 0], m), P4 * (1 - k)), -5, 5, C.ris, { al: (k > 0 ? .9 : 0) * (1 - .75 * P0(3)), w: 3 }); g.punto(mix(mix(V, V1, k), [0, 0], m), C.ris, { al: k * (1 - P0(3)) });
        const z = P0(3); g.retta(V, [1, -1], C.base, { al: z, testo: 'x + y = 1', size: 22, verso: -1, dx: 42 }); g.punto(V, C.base, { al: Math.max(z, al * (1 - k)), r: 7, testo: 'V', dx: -20, dy: 4 }); g.retta(V, [1, 1], C.due, { al: P0(4), dash: [8, 6], testo: 'x − y = 1', size: 22, dx: -52 });
        didascalia(z > .5 ? 'di nuovo al suo posto' : m > .5 ? 'poi traslo' : k > .5 ? 'prima ruoto' : '', Math.max(k, z));
      }
    },

/* 12 */ {
      id: 'degenere', titolo: 'Quando il centro sta sulla conica', stato: () => ({ h: 5, j: 3 }),
      html: String.raw`
<p data-s="0">Cambio solo il termine noto della guida: \[\dato{5x^2-6xy+5y^2-14x+2y}+h=0\] Il centro non dipende da \(h\): resta \(\base{(2,1)}\). Porta \(h\) fino a \(13\) e oltre.</p>
<div class="cursori" data-s="0"><label><span>\(h\)</span> <input type="range" data-st="h" min="-3" max="17" step="1"><output data-out="h"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span><br><span data-out="t"></span></div>
<p data-s="1">La forma canonica è \(2x'^2+8y'^2+f(C)=0\), con \(f(C)=h-13\). Quindi \(\det A=\det B\cdot f(C)=16(h-13)\): si annulla <b>quando il centro sta sulla conica</b>. Per \(h=13\) resta \(2x'^2+8y'^2=0\): un <b>solo punto</b>, il centro.</p>
<div data-s="2"><p>Con \(\det B\lt0\) il caso limite è diverso: \[\due{x^2+2xy-3y^2-4x+4y}+h=0\] \(\det B=-4\), centro \(\base{(1,1)}\), \(\det A=-4h\).</p>
<div class="cursori"><label><span>\(h\)</span> <input type="range" data-st="j" min="-6" max="6" step="1"><output data-out="j"></output></label></div></div>
<div class="uscita" data-s="2"><span data-out="t2"></span></div>
<p data-s="3">Per \(h=0\) l’iperbole diventa i suoi asintoti: <b>due rette incidenti</b> nel centro. Le trovo come prima, \(x=my\): \(m^2+2m-3=0\), \(m=1\) e \(m=-3\). Per \((1,1)\): \[(x-y)(x+3y-4)=0\]</p>
<div class="box ricorda" data-s="4"><span class="tag">Conica con centro e det(A) = 0</span>\(\det B\gt0\): un punto. \(\det B\lt0\): due rette che si incontrano nel centro. Per trovare il valore critico del parametro basta sostituire il centro nell’equazione.</div>`,
      uscite: st => ({ m: String.raw`\det A=16(${st.h}-13)=${16 * (st.h - 13)}`, t: tipo(Fh(st.h)), t2: 'det A = ' + txt(-4 * st.j).replace('-', '−') + ': ' + tipo(Gh(st.j)) }),
      disegna(P0, st) {
        const k = P0(2), a = P0(0) * (1 - k); pl.fondo({ al: P0(0), numeri: 1 }); for (const h of [-3, 1, 5, 9, 12]) traccia(pl, Fh(h), C.muted, { al: a * .35, w: 1.3 }); if (st.h < 13) traccia(pl, Fh(st.h), C.dato, { al: a, w: 3.8 }); pl.punto(Ce, st.h === 13 ? C.ris : C.base, { al: a, r: st.h === 13 ? 9 : 6, testo: 'C', dy: 20 });
        for (const h of [-6, -2, 2, 6]) traccia(pl, Gh(h), C.muted, { al: k * .35, w: 1.3 }); if (st.j) traccia(pl, Gh(st.j), C.due, { al: k, w: 3.8 }); const z = k * (st.j ? .35 + .3 * P0(3) : 1); pl.retta([1, 1], [1, 1], C.ris, { al: z, w: st.j ? 2 : 3.8, dash: st.j ? [8, 6] : null, testo: 'x − y = 0', size: 21, dx: -48 }); pl.retta([1, 1], [3, -1], C.ris, { al: z, w: st.j ? 2 : 3.8, dash: st.j ? [8, 6] : null, testo: 'x + 3y = 4', size: 21, dx: -40, dy: 66 }); pl.punto([1, 1], C.base, { al: k, r: 7, testo: 'C', dy: 22 });
        didascalia(k > .5 ? tipo(Gh(st.j)) : tipo(Fh(st.h)), P0(0));
      }
    },

/* 13 */ {
      id: 'parallele', titolo: 'L’altro caso degenere: det(A) = det(B) = 0', stato: () => ({ m: 1 }),
      html: String.raw`
<p data-s="0">Se \(\det B=0\) la parte quadratica è un quadrato, a meno di una costante. Se anche \(\det A=0\), in tutta l’equazione compare una <b>sola combinazione</b> di \(x\) e \(y\). Per esempio \[\dato{x^2+2xy+y^2-4x-4y+3=0}\]</p>
<p data-s="1">Chiamo \(s=x+y\): \[s^2-4s+3=0\ \Rightarrow\ s=1,\ s=3\] Sono due <b>rette parallele</b>: \(\ris{x+y=1}\) e \(\ris{x+y=3}\).</p>
<div data-s="2"><p>In generale \((x+y-2)^2=m\). Muovi \(m\).</p><div class="cursori"><label><span>\(m\)</span> <input type="range" data-st="m" min="-2" max="4" step="1"><output data-out="m"></output></label></div></div>
<div class="uscita" data-s="2"><span data-tex="a"></span><br><span data-out="t"></span></div>
<p data-s="3">Per \(m=0\) le due rette coincidono: è una <b>retta doppia</b>. I determinanti non distinguono i casi, il <b>rango</b> sì: \(\rg\,A=2\) per le parallele, \(\rg\,A=1\) per la doppia. Con \(m\lt0\) il rango è \(2\), ma le due rette sono complesse e non ci sono punti reali.</p>
<div class="box ricorda" data-s="4"><span class="tag">Tutte le degeneri, det(A) = 0</span><ul><li>\(\det B\gt0\): un solo punto.</li><li>\(\det B\lt0\): due rette incidenti.</li><li>\(\det B=0\), \(\rg\,A=2\): due rette parallele, reali o complesse.</li><li>\(\det B=0\), \(\rg\,A=1\): una retta doppia.</li></ul></div>`,
      uscite: st => ({ a: String.raw`A=${pm(mA(Pm(st.m)))},\quad\rg\,A=${rg(mA(Pm(st.m)))}`, t: tipo(Pm(st.m)) }),
      disegna(P0, st) {
        const g = piano({ u: 1.6, c: [1, 1] }), al = P0(0), m = st.m, d = m >= 0 ? Math.sqrt(m) : 0; g.fondo({ al, numeri: 1 }); g.retta([1, 1], [1, -1], C.base, { al: al * (m ? .5 : 0), dash: [6, 7], w: 1.6 }); const n = (s, k) => g.retta([s / 2, s / 2], [1, -1], C.ris, { al, w: m ? 3.8 : 6, testo: P0(1) > .5 ? 'x + y = ' + nc(s, s % 1 ? 2 : 0) : '', lato: k, size: 22, verso: -k, dx: 50 * k, dy: -4 * k });
        if (m > 0) { n(2 - d, -1); n(2 + d, 1); } else if (!m) n(2, 1); else testo('nessun punto reale', g.p([1, 1]), C.muted, { ui: true, size: 24, al }); didascalia(tipo(Pm(m)), al);
      }
    },

/* 14 */ {
      id: 'parametro', titolo: 'Una conica con un parametro', stato: () => ({ k: 3 }), dur: { 1: 7 },
      html: String.raw`
<p data-s="0">Al variare di \(k\) considera \[\dato{x^2}+2k\,\dato{xy}+\dato{4y^2-2x=0}\] Per \(k=0\) è un’ellisse. Che cosa succede quando \(k\) cresce?</p>
<p data-s="1">Guarda \(k\) che va da \(0\) a \(3\). L’ellisse si allunga, il centro scappa via, per \(k=2\) è all’infinito e la curva resta aperta: <b>parabola</b>. Subito dopo il centro rientra dall’altra parte e compare un secondo ramo: <b>iperbole</b>.</p>
<p data-s="2">Con i conti: \[A=\begin{pmatrix}1&k&-1\\k&4&0\\-1&0&0\end{pmatrix},\qquad\begin{aligned}\det B&=4-k^2\\\det A&=-4\end{aligned}\] \(\det A\) non si annulla mai: nessun caso degenere.</p>
<div data-s="3"><p>\(\det B=0\) per \(k=\pm2\): <b>parabole</b>. Per \(-2\lt k\lt2\) è \(\det B\gt0\) e \(\tr(B)\det(A)=5\cdot(-4)\lt0\): <b>ellissi reali</b>. Per \(|k|\gt2\): <b>iperboli</b>.</p>
<div class="cursori"><label><span>\(k\)</span> <input type="range" data-st="k" min="-3" max="3" step="0.25"><output data-out="k"></output></label></div></div>
<div class="uscita" data-s="3"><span data-tex="m"></span></div>
<div class="box att" data-s="4"><span class="tag">det(B) = 0 non basta</span>\(x^2+2kxy+4y^2-2x-4y+1=0\) per \(k=2\) diventa \((x+2y-1)^2=0\): retta doppia, non parabola. Dopo aver trovato i \(k\) con \(\det B=0\) devi <b>sempre</b> controllare che lì \(\det A\ne0\).</div>
<div class="box esame" data-s="5"><span class="tag">L’ordine che funziona</span><ol><li>\(\det B\) e \(\det A\) in funzione di \(k\).</li><li>I \(k\) con \(\det A=0\), uno per uno.</li><li>I \(k\) con \(\det B=0\).</li><li>Il segno di \(\det B\) negli intervalli che restano.</li></ol></div>`,
      uscite: st => ({ m: String.raw`\det B=${nd(4 - st.k ** 2)},\quad\text{${tipo(Kp(st.k))}}` }),
      disegna(P0, st) {
        const g = piano({ u: 1.02, c: [1.2, -.9] }), l = P0.lin(1), k = P0(3) > .02 ? st.k : 3 * l, al = P0(0), d = 4 - k * k; g.fondo({ al, numeri: 2 }); [0, 1, 2, 3].forEach(z => traccia(g, Kp(z), C.muted, { al: .3 * P0(2) * (1 - P0(3)), w: 1.3 }));
        const c = Math.abs(d) < .04 ? C.ris : d > 0 ? C.dato : C.due; traccia(g, Kp(k), c, { al, w: 3.8 }); if (Math.abs(d) > .04) { const O = [4 / d, -k / d]; g.punto(O, C.base, { al, r: 6.5, testo: g.vede(O) ? 'centro' : '', dy: 22, size: 20 }); }
        didascalia(['k = ' + nc(k), Math.abs(d) < .04 ? 'parabola' : d > 0 ? 'ellisse' : 'iperbole'], al);
      }
    },

/* 15 */ {
      id: 'esame', titolo: 'Un esercizio da appello, svolto', dur: { 4: 2 },
      html: String.raw`
<p data-s="0">\[\dato{2x^2-4xy+5y^2-8x+14y+5=0}\] Riconoscere la conica, trovare centro, assi, forma canonica e il cambio di coordinate.</p>
<p data-s="1"><b>Tipo.</b> \[A=${pm(mA(S))},\qquad B=${pm(mB(S))}\] \(\det B=10-4=6\), \(\det A=${det(mA(S))}\), \(\tr\,B=7\). Non degenere, \(\det B\gt0\), \(7\cdot(-36)\lt0\): <b>ellisse reale</b>.</p>
<p data-s="2"><b>Centro.</b> \[\begin{cases}2x-2y=4\\-2x+5y=-7\end{cases}\Rightarrow\ \base{C=${vec(CS)}}\] Controllo: \(f(1,-1)=2+4+5-8-14+5=-6=\frac{-36}6\).</p>
<p data-s="3"><b>Assi.</b> \(\lambda^2-7\lambda+6=0\): \(\lambda_1=1\) con \((2,1)\), \(\lambda_2=6\) con \((-1,2)\). Le rette per \(C\) sono \[\base{x-2y=3},\qquad\base{2x+y=1}\]</p>
<p data-s="4"><b>Forma canonica.</b> \[x'^2+6y'^2-6=0\ \Rightarrow\ \ris{\frac{x'^2}6+y'^2=1}\] Semiassi \(\sqrt6\), nella direzione \((2,1)\), e \(1\).</p>
<p data-s="5"><b>Cambio di coordinate.</b> Autovettori normalizzati in colonna, con l’ordine e i segni che danno \(\det Q=1\): \[\underline x=\tfrac1{\sqrt5}${pm([[2, -1], [1, 2]])}\underline x'+${col(CS)}\] \(\det Q=\frac15(4+1)=1\): è una rotazione.</p>
<div class="box esame" data-s="6"><span class="tag">Due controlli finali</span>Somma e prodotto degli autovalori: \(1+6=7=\tr\,B\), \(1\cdot6=6=\det B\). E un vertice: \(C+(-1,2)/\sqrt5\) dista \(1\) dal centro, come il semiasse corto.</div>`,
      disegna(P0) {
        const g = piano({ u: 1.6, c: [1.1, -.6] }), al = P0(0), a = Math.atan2(1, 2), s6 = Math.sqrt(6); g.fondo({ al, numeri: 1 }); g.curva(ell(CS, a, s6, 1), 0, giro, C.dato, { al, w: 3.8 }); g.retta(CS, s1, C.base, { al: P0(3), dash: [8, 6], testo: 'x − 2y = 3', size: 21, dx: -30 }); g.retta(CS, s2, C.base, { al: P0(3), dash: [8, 6], testo: '2x + y = 1', size: 21, dx: -46, lato: 1 });
        const l = P0(4), z = l * (1 - P0(5)); g.curva(ell(mix(CS, [0, 0], l), a * (1 - l), s6, 1), 0, giro, C.ris, { al: l > 0 ? .15 + .85 * z : 0, w: 3 }); g.seg(CS, som(CS, s1, s6), C.ris, { al: P0(4), w: 4.6, testo: '√6', size: 24, lato: -1 }); g.seg(CS, som(CS, s2), C.ris, { al: P0(4), w: 4.6, testo: '1', size: 24 });
        g.freccia(per(1.4, s1), C.ink, { da: CS, al: P0(5), w: 3.4, testo: "x'", dy: -16 }); g.freccia(per(1.6, s2), C.ink, { da: CS, al: P0(5), w: 3.4, testo: "y'", dx: -14 }); g.punto(CS, C.base, { al: P0(2), r: 7, testo: 'C', dx: -16, dy: 18 });
      }
    },

/* 16 */ {
      id: 'laboratorio', titolo: 'Laboratorio: la tua conica', stato: () => ({ a: 1, b: -1, d: 2, e: -2, f: 1, c: -3 }), azioni: { ell: st => Object.assign(st, { a: 1, b: -1, d: 2, e: -2, f: 1, c: -3 }), par: st => Object.assign(st, { a: 1, b: 2, d: 1, e: -4, f: 2, c: 0 }), rette: st => Object.assign(st, { a: 1, b: 1, d: -2, e: -1, f: 1, c: 0 }) },
      html: String.raw`
<p data-s="0">Scegli i sei coefficienti. La scena mostra curva, centro e assi.</p>
<div class="cursori" data-s="0"><label><span>\(x^2\)</span> <input type="range" data-st="a" min="-4" max="4" step="1"><output data-out="a"></output></label><label><span>\(xy\)</span> <input type="range" data-st="b" min="-6" max="6" step="1"><output data-out="b"></output></label><label><span>\(y^2\)</span> <input type="range" data-st="d" min="-4" max="4" step="1"><output data-out="d"></output></label><label><span>\(x\)</span> <input type="range" data-st="e" min="-6" max="6" step="1"><output data-out="e"></output></label><label><span>\(y\)</span> <input type="range" data-st="f" min="-6" max="6" step="1"><output data-out="f"></output></label><label><span>noto</span> <input type="range" data-st="c" min="-6" max="6" step="1"><output data-out="c"></output></label></div>
<div class="bottoni" data-s="0"><button class="btn sm" data-az="ell">Ellisse</button><button class="btn sm" data-az="par">Parabola</button><button class="btn sm" data-az="rette">Due rette</button></div>
<div class="uscita" data-s="0"><span data-tex="m"></span><br><span data-out="t"></span></div>
<div data-s="1"><p>Da provare:</p><ol><li>cambia solo i coefficienti di \(x\), \(y\) e il termine noto: \(\det B\) resta fermo, e la curva non cambia <b>famiglia</b> (al massimo degenera o sparisce);</li><li>premi “Due rette” e muovi di un passo il termine noto: ricompare un’<b>iperbole</b>;</li><li>premi “Parabola” e aggiungi \(1\) al coefficiente di \(xy\): basta a romperla.</li></ol></div>`,
      uscite: st => { const c = [st.a, st.b, st.d, st.e, st.f, st.c]; if (!st.a && !st.b && !st.d) return { m: 'B=0', t: 'Non c’è più la parte di secondo grado: non è una conica.' }; return { m: String.raw`\det B=${fr(det(mB(c)))},\quad\det A=${fr(det(mA(c)))}`, t: tipo(c) }; },
      disegna(P0, st) {
        const c = [st.a, st.b, st.d, st.e, st.f, st.c], al = P0(0), g = piano({ u: 1.25, c: [0, 0] }), Bm = mB(c), t0 = tipo(c); g.fondo({ al, numeri: 1 }); if (!st.a && !st.b && !st.d) { didascalia('non è una conica', al); return; }
        const b = det(Bm); if (Math.abs(b) > 1e-9) { const O = centro(c), a = Math.atan2(2 * Bm[0][1], Bm[0][0] - Bm[1][1]) / 2; if (Bm[0][1] || Bm[0][0] !== Bm[1][1]) { g.retta(O, [Math.cos(a), Math.sin(a)], C.base, { al: al * .7, w: 1.6, dash: [7, 7] }); g.retta(O, [-Math.sin(a), Math.cos(a)], C.base, { al: al * .7, w: 1.6, dash: [7, 7] }); } g.punto(O, t0 === 'un solo punto' ? C.ris : C.base, { al, r: t0 === 'un solo punto' ? 9 : 6, testo: 'C', dy: 20 }); }
        if (t0 === 'una retta doppia') { const n = Bm[0][0] ? [Bm[0][0], Bm[0][1]] : [0, Bm[1][1]], k = Bm[0][0] ? st.e / 2 : st.f / 2; g.retta(per(-k / (n[0] ** 2 + n[1] ** 2), n), [-n[1], n[0]], C.dato, { al, w: 5 }); } else if (t0 !== 'un solo punto') traccia(g, c, C.dato, { al, w: 3.8 }); didascalia(t0, al);
      }
    },

/* 17 */ {
      id: 'ricetta', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0"><b>1.</b> Scrivo \(A\) e \(B\), con le metà fuori dalla diagonale, e calcolo \(\det B\) e \(\det A\).</p>
<p data-s="1"><b>2.</b> Se \(\det A\ne0\) il tipo lo dice \(\det B\). Per l’ellisse aggiungo il segno di \(\tr(B)\det(A)\).</p>
<p data-s="2"><b>3.</b> Se \(\det A=0\) è degenere, e il tipo lo dice ancora \(\det B\), insieme a \(\rg\,A\) quando \(\det B=0\).</p>
<p data-s="3"><b>4.</b> Con centro: autovalori di \(B\), centro da \(B\,C=-(a_{10},a_{01})\), forma canonica con \(\frac{\det A}{\det B}\), assi per \(C\) con la direzione degli autovettori.</p>
<p data-s="4"><b>5.</b> Parabola: prima ruoto, poi completo il quadrato.</p>
<div class="box esame" data-s="5"><span class="tag">Prima di consegnare</span>Somma degli autovalori \(=\tr\,B\), prodotto \(=\det B\), autovettori perpendicolari, valore dell’equazione nel centro \(=\frac{\det A}{\det B}\). Quattro controlli, un minuto.</div>`,
      disegna(P0) {
        const box = (x, y, t, c, al, l = 4.3, s2) => { rett(x - l / 2, y - .72, l, 1.44, c, { al, pieno: .14, r: .28 }); testo(t, [x, y + (s2 ? .27 : 0)], c, { ui: true, size: 20, al }); if (s2) testo(s2, [x, y - .32], C.ink, { ui: true, size: 18, al }); }, a1 = P0(1), a2 = P0(2);
        box(8, 12.7, 'det B  e  det A', C.ink, P0(0), 5.4); const tt = (x, t, c, al) => { freccia([8 + (x > 8 ? 1 : -1), 11.9], [x, 10.95], C.muted, { al, w: 2.2 }); testo(t, [x, 10.35], c, { ui: true, size: 21, al }); }; tt(6, 'det A ≠ 0', C.dato, a1); tt(12.6, 'det A = 0', C.due, a2);
        [['det B > 0', 8.6, 'ellisse', 'reale se tr · det A < 0', 'un punto', 'il centro'], ['det B < 0', 6.7, 'iperbole', 'due asintoti per C', 'rette incidenti', 'nel centro'], ['det B = 0', 4.8, 'parabola', 'niente centro', 'parallele o doppia', 'rg A = 2 o 1']].forEach(([r, y, p, q, s, t]) => { testo(r, [1.9, y], C.ink, { size: 23, dritto: true, al: Math.max(a1, a2) }); box(6.2, y, p, C.dato, a1, 5.2, q); box(12.6, y, s, C.due, a2, 5.2, t); });
        formula(String.raw`\lambda_1x'^2+\lambda_2y'^2+\frac{\det A}{\det B}=0`, [5.4, 2.2], { al: P0(3), size: 24, col: C.ris }); testo('parabola: ruoto,', [13, 2.6], C.base, { ui: true, size: 18, al: P0(4) }); testo('poi completo il quadrato', [12.7, 1.8], C.base, { ui: true, size: 18, al: P0(4) });
      }
    },

/* 18 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> Quanto vale \(\det B\) per \(x^2+4xy+y^2+6x-1=0\)?</p>
<button data-r="no">\(-15\)</button><button data-r="si">\(-3\)</button><button data-r="no">\(5\)</button></div>
<p data-s="1">\(B=${pm([[1, 2], [2, 1]])}\), \(1-4=-3\): iperbole. \(-15\) viene se dimentichi la metà, \(5\) se sbagli un segno nel determinante.</p>
<div class="domanda" data-s="1"><p><b>2.</b> Un’ellisse ha forma canonica \(x'^2+9y'^2=9\). Qual è il semiasse più lungo?</p>
<button data-r="no">\(9\), nella direzione dell’autovettore di \(9\)</button><button data-r="no">\(3\), nella direzione dell’autovettore di \(9\)</button><button data-r="si">\(3\), nella direzione dell’autovettore di \(1\)</button></div>
<p data-s="2">Divido per \(9\): \(\frac{x'^2}9+y'^2=1\). Il semiasse lungo è \(\sqrt{9/1}=3\), lungo \(x'\), che è la direzione dell’autovalore <b>piccolo</b>.</p>
<div class="domanda" data-s="2"><p><b>3.</b> \(\det A=0\) e \(\det B=5\). Che cos’è?</p>
<button data-r="no">Un’ellisse</button><button data-r="si">Un solo punto</button><button data-r="no">Due rette incidenti</button></div>
<p data-s="3">Autovalori dello stesso segno e termine noto zero: \(\lambda_1x'^2+\lambda_2y'^2=0\) solo nel centro. Le due rette vengono con \(\det B\lt0\).</p>
<div class="domanda" data-s="3"><p><b>4.</b> Per \(k=3\) trovi \(\det B=0\). È una parabola?</p>
<button data-r="no">Sì, sempre</button><button data-r="no">No, è un’ellisse molto lunga</button><button data-r="si">Solo se per \(k=3\) è \(\det A\ne0\)</button></div>
<p data-s="4">Se anche \(\det A=0\) è degenere: due rette parallele o una retta doppia, e decide il rango di \(A\).</p>`,
      disegna(P0) {
        const f = P0(3) > .5 ? 3 : P0(2) > .5 ? 2 : P0(1) > .5 ? 1 : 0, a = f ? clamp(P0(f) * 2 - 1) : P0(0), g = piano({ u: 1.25, c: [0, 0] }), s = P0(4);
        if (f === 0) { formula('x^2+4xy+y^2+6x-1=0', [8, 9.4], { al: a, size: 33, col: C.dato }); matrice([[1, '?'], ['?', 1]], [8.6, 5.6], { size: 40, cw: 2, rh: 1.7, al: a, nome: 'B =', col: (i, j) => i === j ? C.dato : C.base, evid: (i, j) => i === j ? null : C.base }); }
        if (f === 1) { g.fondo({ al: a, nomi: ["x'", "y'"], numeri: 1 }); g.curva(ell([0, 0], 0, 3, 1), 0, giro, C.dato, { al: a, w: 3.8 }); g.freccia([1, 0], C.base, { al: a, testo: 'λ = 1', dy: 24, w: 4 }); g.freccia([0, 1], C.base, { al: a, testo: 'λ = 9', w: 4, dx: 34 }); }
        if (f === 2) { g.fondo({ al: a, nomi: ["x'", "y'"] }); [3, 2, 1].forEach(r => g.curva(ell([0, 0], 0, r * 1.2, r * .7), 0, giro, C.dato, { al: a * .22 * r, w: 2, dash: [6, 6] })); g.punto([0, 0], C.ris, { al: a, r: 9 }); testo('il termine noto va a 0', g.p([0, -3.2]), C.muted, { ui: true, size: 20, al: a }); }
        if (f === 3) { const q = (x, c, t, k) => { const z = piano({ in: [x, 4.4, 4.7, 5.4], u: .8, c: c === Pa ? [2, -.6] : [1, 1] }); z.fondo({ al: a, nomi: false, cornice: true }); if (c) traccia(z, c, k, { al: a }); else z.retta([1, 1], [1, -1], k, { al: a, w: 5 }); testo(t, [x + 2.35, 3.7], k, { ui: true, size: 19, al: a }); testo(c === Pa ? 'det A ≠ 0' : c ? 'rg A = 2' : 'rg A = 1', [x + 2.35, 10.4], C.ink, { size: 22, dritto: true, al: s }); }; q(.5, Pa, 'parabola', C.dato); q(5.65, Pm(1), 'parallele', C.due); q(10.8, null, 'retta doppia', C.ris); testo('sempre det B = 0', [8, 12], C.base, { ui: true, size: 23, al: a }); }
      }
    },

/* 19 */ {
      id: 'fine', titolo: 'In tre righe',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Sei coefficienti, due matrici simmetriche: fuori dalla diagonale va <b>metà</b>.</li>
<li>\(\det A\) dice se è degenere, \(\det B\) dice la famiglia: \(\gt0\) ellisse, \(\lt0\) iperbole, \(=0\) parabola.</li>
<li>Autovettori di \(B\) \(=\) assi, autovalori e \(\frac{\det A}{\det B}\) \(=\) forma canonica. L’autovalore piccolo dà l’asse lungo.</li></ol></div>
<p data-s="0">Adesso falle tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="con-tipo,con-canonica,con-parametro,con-degenere"></div>`,
      disegna(P0, st, t) {
        const g = piano({ u: 1.02, c: [1.2, -.9] }), al = P0(0), k = 1.5 - 1.5 * Math.cos(t * .45), d = 4 - k * k; g.fondo({ al: al * .8 }); [0, 1, 2, 3].forEach(z => traccia(g, Kp(z), C.muted, { al: al * .22, w: 1.2 })); traccia(g, Kp(k), Math.abs(d) < .12 ? C.ris : d > 0 ? C.dato : C.due, { al, w: 3.8 });
        didascalia(Math.abs(d) < .12 ? 'parabola' : d > 0 ? 'ellisse' : 'iperbole', al);
      }, vivo: true
    }
    ]
  });
}
