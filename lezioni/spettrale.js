/* Lezione: forme bilineari e teorema spettrale (capitoli 30 e 32 degli appunti). */
{
  const { C, mix, sp, clamp, seg, rett, punto, freccia, testo, scritta, didascalia, formula, piano, spazio, matrice, aggancia, som, per, sca, app, lung, uni, num } = M;
  const { pm, col, vec, fr, mul, inv, T, det, gs } = G;

  /* esempio guida 2x2: autovalori 3 e 1, autovettori (1,1) e (-1,1) */
  const A = [[2, 1], [1, 2]], v1 = [1, 1], v2 = [-1, 1], P1 = [[1, 1], [1, -1]], cong = mul(T(P1), mul(A, P1)), simi = mul(inv(P1), mul(A, P1));
  const v = [1, 2], w = [3, -1], Aw = app(A, w), gvw = sca(v, Aw);
  /* esempio guida 3x3: autovalori 4, 1, 1; V_4 = <n>, V_1 il piano x - y + z = 0 */
  const n = [1, -1, 1], nn = n.map(a => n.map(b => a * b)), S = nn.map((R, i) => R.map((x, j) => x + (i === j))), b1 = [1, 1, 0], b2 = [-1, 0, 1], c2 = gs([b1, b2])[1];
  /* forma dell'esercizio: S - 2I, autovalori 2, -1, -1 */
  const F = S.map((R, i) => R.map((x, j) => x - 2 * (i === j))), fv = [1, 1, 0], fw = [1, 2, 1];

  const O3 = [0, 0, 0], VISTA = { yaw: .15, pitch: .35 }, it = (z, d = 2) => num(z, d).replace('.', ','), itx = (z, d = 2) => it(z, d).replace('−', '-').replace(',', '{,}'), itn = z => it(z, Math.abs(z - Math.round(z)) < 1e-9 ? 0 : 2), men = s => String(s).replace('-', '−');
  /* autovalori e autovettori di una simmetrica 2x2 [[a,b],[b,c]] */
  const eig = (a, b, c) => { const m = (a + c) / 2, d = Math.hypot((a - c) / 2, b), l = [m + d, m - d], u = Math.abs(b) < 1e-12 ? (a >= c ? [1, 0] : [0, 1]) : uni([b, l[0] - a]); return { l, u, z: [-u[1], u[0]] }; };
  const nome = l => { const p = l.filter(x => x > 1e-9).length, q = l.filter(x => x < -1e-9).length, N = l.length; return p === N ? 'definita positiva' : q === N ? 'definita negativa' : p && q ? 'indefinita' : p ? 'semidefinita positiva' : q ? 'semidefinita negativa' : 'nulla'; };
  const colore = s => /positiva/.test(s) ? C.ris : /negativa/.test(s) ? C.errore : C.base;
  const sommaG = String.raw`2x_1y_1+x_1y_2+x_2y_1+2x_2y_2`;
  const itc = z => men(+z.toFixed(2)).replace('.', ',');
  const OP = piano({ u: 1.7, c: [0, 0] }), QD = piano({ u: 1.8, c: [0, 0] });
  const FIORI = [[2, 1, 2], [1, 2, 1], [1, 1, 1], [-2, 1, -2]];

  LEZIONE({
    id: 'spettrale', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Le matrici con gli assi perpendicolari', dur: { 1: 2 },
      html: String.raw`
<p class="lead" data-s="0">Prendo \(\dato A=${pm(A)}\), che è <b>simmetrica</b>: gli elementi si specchiano rispetto alla diagonale, \(A^T=A\). Guardo che cosa fa a una circonferenza.</p>
<p data-s="1">La trasforma in un’ellisse. I due assi dell’ellisse sono le direzioni che \(A\) <b>non gira</b>, gli autovettori: \(\base{(1,1)}\), che diventa tre volte più lungo, e \(\base{(-1,1)}\), che resta com’è.</p>
<p data-s="2">E sono <b>perpendicolari</b>. Non è un caso: succede per ogni matrice simmetrica, di qualunque dimensione. È il <b>teorema spettrale</b>.</p>
<div class="box spiega" data-s="3"><span class="tag">Che cosa saprai fare</span><ul>
<li>leggere la matrice di una <b>forma bilineare</b> e dirne il segno;</li>
<li>non confondere \(P^TAP\) con \(P^{-1}AP\);</li>
<li>trovare una base <b>ortonormale</b> di autovettori, anche con un autovalore doppio;</li>
<li>scrivere tre dimostrazioni brevi che all’appello chiedono spesso.</li></ul></div>`,
      disegna(P0) {
        const g = piano({ u: 1.9, c: [0, 0] }), al = P0(0), k = P0(1), K = mix([[1, 0], [0, 1]], A, k), ce = X => t => app(X, [Math.cos(t), Math.sin(t)]); g.fondo({ al: al * .8 });
        g.curva(ce([[1, 0], [0, 1]]), 0, 2 * Math.PI, C.dato, { al: al * (1 - .5 * k), w: 2.4, dash: k > 0 ? [6, 6] : null }); g.curva(ce(K), 0, 2 * Math.PI, C.ris, { al: k, w: 3.2 });
        for (let i = 0; i < 16; i++) { const t = i * Math.PI / 8, p = [Math.cos(t), Math.sin(t)]; g.seg(p, app(K, p), C.ris, { al: k * .35, w: 1.3 }); g.punto(app(K, p), C.ris, { al: k * .8, r: 3.2 }); }
        const q = P0(2); g.retta([0, 0], v1, C.base, { al: q * .6, w: 1.5 }); g.retta([0, 0], v2, C.base, { al: q * .6, w: 1.5 }); g.freccia(app(K, uni(v1)), C.base, { al: k, w: 4.4, testo: 'per 3', dx: 40, dy: 16 }); g.freccia(app(K, uni(v2)), C.base, { al: k, w: 4.4, testo: 'per 1', dx: -34, dy: 14 }); g.retto([0, 0], v1, v2, C.ink, { al: q, l: .45 });
      }
    },

/* 2 */ {
      id: 'forma', titolo: 'Forma bilineare: due vettori, un numero', dur: { 2: 2, 3: 1.6 },
      html: String.raw`
<p data-s="0">Il prodotto scalare prende due vettori e dà un numero, ed è lineare in ciascuno dei due. Se tengo solo questa proprietà ho una <b>forma bilineare</b>. Per esempio, con \(v=(x_1,x_2)\) e \(w=(y_1,y_2)\): \[g(v,w)=${sommaG}\]</p>
<p data-s="1">Quattro coefficienti, una matrice: al posto \((i,j)\) va il numero davanti a \(x_iy_j\). \[\dato A=${pm(A)},\qquad a_{ij}=g(e_i,e_j)\]</p>
<p data-s="2">Così \(g(v,w)=v^T\dato A\,w\). Con \(v=(1,2)\), \(\due w=(3,-1)\) calcolo prima \[\dato A\,\due w=\begin{pmatrix}2\cdot3-1\\3-2\end{pmatrix}=${col(Aw)}\]</p>
<p data-s="3">poi il prodotto scalare con \(v\): \[g(v,w)=(1,2)\cdot(5,1)=5+2=\ris7\]</p>
<div class="box def" data-s="4"><span class="tag">Forma simmetrica</span>\(g(v,w)=g(w,v)\) per ogni \(v,w\). Succede se e solo se \(A^T=A\): il coefficiente di \(x_1y_2\) è uguale a quello di \(x_2y_1\). Da qui in poi le forme sono simmetriche.</div>
<div class="box att" data-s="5"><span class="tag">Leggere la matrice in tre variabili</span>Un pezzo come \(3(x_1y_3+x_3y_1)\) riempie <b>due</b> caselle, \((1,3)\) e \((3,1)\), con \(3\) tutte e due. Un pezzo \(-x_2y_2\) va solo sulla diagonale. Il prodotto scalare usuale ha matrice \(I\).</div>`,
      disegna(P0) {
        const al = P0(0), k = P0(1), a = P0(2), b = P0(3), o = { size: 34, cw: 1.45, rh: 1.35 }, l = P0.lin(1), y = 8.6;
        testo('g(v, w) = 2x_1y_1 + x_1y_2 + x_2y_1 + 2x_2y_2', [8, 12.4], C.ink, { size: 29, al });
        const m = al * (1 - k), fr1 = (a, b, c) => freccia(a, b, c, { al: m, w: 3.4 }); rett(6.4, 5.4, 3.2, 3.2, C.dato, { al: m, pieno: .16, r: .4 }); testo('g', [8, 7], C.dato, { size: 50, al: m }); testo('v', [2.4, 8.6], C.ink, { size: 36, al: m }); testo('w', [2.4, 5.4], C.due, { size: 36, al: m }); fr1([3.1, 8.5], [6.2, 7.7], C.ink); fr1([3.1, 5.5], [6.2, 6.3], C.due); fr1([9.8, 7], [12, 7], C.ris); testo('un numero', [13.7, 7], C.ris, { ui: true, size: 23, al: m }); testo('lineare in v e lineare in w', [8, 3.9], C.muted, { ui: true, size: 20, al: m });
        const Q = matrice(A, [7.4, y], { ...o, al: k, vis: (i, j) => clamp(l * 4 - (2 * i + j) * .8), col: () => C.dato, evid: (i, j) => a > 0 && P0.lin(2) < 1 && i === (P0.lin(2) > .5 ? 1 : 0) ? C.dato : null }); testo('A', [7.4, Q.y1 + .7], C.dato, { size: 28, al: k });
        ['y_1', 'y_2'].forEach((t, j) => testo(t, [Q.cella(0, j)[0], Q.y0 - .65], C.muted, { size: 24, al: k * (1 - a) })); ['x_1', 'x_2'].forEach((t, i) => testo(t, [Q.x0 - 1, Q.riga(i)], C.muted, { size: 24, al: k * (1 - a) }));
        matrice([[1, 2]], [3.4, y], { ...o, al: a, col: () => C.ink, evid: () => b > .5 ? C.ink : null }); testo('v^T', [3.4, y + 1.5], C.ink, { size: 26, al: a }); matrice([[3], [-1]], [10.7, y], { ...o, al: a, col: () => C.due }); testo('w', [10.7, y + 2.05], C.due, { size: 26, al: a });
        const z = 4.6; matrice([[1, 2]], [3.8, z], { ...o, al: b, col: () => C.ink }); testo('·', [6.05, z], C.ink, { size: 34, al: b, ferma: true }); const c = P0.lin(2); matrice([[5], [1]], [mix(8.9, 7.9, b), z], { ...o, al: a, vis: i => i ? clamp(c * 4 - 2.8) : clamp(c * 4 - 1.2), col: () => C.ris }); testo('Aw =', [6.6, z], C.ris, { size: 28, al: a * (1 - b) }); testo('= 7', [10.1, z], C.ris, { size: 40, al: b, dritto: true });
        testo('A^T = A: lo stesso numero ai due lati della diagonale', [8, 1.8], C.dato, { ui: true, size: 20, al: P0(4) }); [[0, 1], [1, 0]].forEach(([i, j]) => { const p = Q.cella(i, j); rett(p[0] - .62, p[1] - .58, 1.24, 1.16, C.base, { al: P0(4), pieno: 0, r: .2, w: 2.4 }); });
      }
    },

/* 3 */ {
      id: 'congruenza', titolo: 'Cambiare base: PᵀAP, non P⁻¹AP',
      html: String.raw`
<p data-s="0">Prendo la base nuova \(\base{p_1}=(1,1)\), \(\base{p_2}=(1,-1)\) e la metto in colonna: \(P=${pm(P1)}\). Che matrice ha \(g\) nella base nuova?</p>
<p data-s="1">Sostituisco \(v=Pv'\) e \(w=Pw'\) nella formula: \[g(v,w)=(Pv')^TA\,(Pw')=v'^T\,\underbrace{P^TA\,P}_{A'}\,w'\] A sinistra c’è la <b>trasposta</b>, perché \(v\) entra trasposto.</p>
<p data-s="2">\[\ris{A'=P^TAP}=${pm(cong)}\] Si controlla con la definizione: \(g(p_1,p_1)=2+1+1+2=6\).</p>
<p data-s="3">Per un <b>endomorfismo</b> la stessa \(A\) cambia in un altro modo: \[P^{-1}AP=${pm(simi)}\] Sono due oggetti diversi che per caso si scrivono con la stessa tabella di numeri.</p>
<div class="box att" data-s="4"><span class="tag">Che cosa si conserva</span>Con \(P^{-1}AP\) restano uguali autovalori, traccia e determinante. Con \(P^TAP\) <b>no</b>: \(\det(A')=\det(P)^2\det(A)\), qui \(4\cdot3=12\). Restano uguali il rango e <b>quanti</b> autovalori sono positivi, negativi e nulli (teorema di Sylvester).</div>
<div class="box ricorda" data-s="5"><span class="tag">Quando le due formule coincidono</span>Quando \(P^T=P^{-1}\), cioè quando \(P\) è una matrice <b>ortogonale</b>. Ecco perché le basi ortonormali sono così preziose in questa lezione.</div>`,
      disegna(P0) {
        const o = { size: 31, cw: 1.35, rh: 1.25 }, al = P0(0), B = (t, x, y, cc, a, l = 1.7) => { rett(x - l / 2, y - .75, l, 1.5, cc, { al: a, pieno: .15, r: .25 }); testo(t, [x, y], cc, { size: 29, al: a }); };
        testo('forma bilineare', [4.2, 12.9], C.ris, { ui: true, size: 21, al: P0(1) }); testo('endomorfismo', [11.8, 12.9], C.due, { ui: true, size: 21, al: P0(3) }); seg([8, 2.2], [8, 13], C.linea, { al: P0(3), dash: [5, 6] });
        B('P^T', 2.3, 11, C.ris, P0(1)); B('A', 4.2, 11, C.dato, P0(1)); B('P', 6.1, 11, C.base, P0(1)); B('P^{−1}', 9.9, 11, C.due, P0(3)); B('A', 11.8, 11, C.dato, P0(3)); B('P', 13.7, 11, C.base, P0(3));
        matrice(cong, [4.2, 7.4], { ...o, al: P0(2), col: () => C.ris }); matrice(simi, [11.8, 7.4], { ...o, al: P0(3), col: () => C.due }); testo('=', [4.2, 9.35], C.ink, { size: 26, al: P0(2) }); testo('=', [11.8, 9.35], C.ink, { size: 26, al: P0(3) });
        const a = P0(4); testo('det 12, traccia 8', [4.2, 4.9], C.errore, { ui: true, size: 20, al: a }); testo('det 3, traccia 4', [11.8, 4.9], C.ris, { ui: true, size: 20, al: a }); testo('cambiano', [4.2, 3.9], C.errore, { ui: true, size: 18, al: a }); testo('come A', [11.8, 3.9], C.ris, { ui: true, size: 18, al: a });
        const g = piano({ in: [.9, .7, 14.2, 12.2], u: 1.75, c: [.6, 0] }), q = al * (1 - P0(1)); g.fondo({ al: q }); g.griglia(P1, { al: q, col: C.base }); g.freccia([1, 1], C.base, { al: q, testo: 'p_1', w: 4.2 }); g.freccia([1, -1], C.base, { al: q, testo: 'p_2', w: 4.2 }); testo('P^T = P^{−1}: le due formule sono la stessa', [8, 1.5], C.base, { ui: true, size: 20, al: P0(5) });
      }
    },

/* 4 */ {
      id: 'nucleo', titolo: 'Il nucleo: forme degeneri', ruota: VISTA,
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Nucleo (o radicale)</span>\(\Ker(g)\) è l’insieme dei \(v\) con \(g(v,w)=0\) per <b>ogni</b> \(w\): i vettori che la forma non vede. Se c’è solo \(\underline0\), \(g\) è <b>non degenere</b>.</div>
<p data-s="1">Come si trova? \(g(w,v)=w^T(Av)\) è zero per ogni \(w\) solo se \(Av=\underline0\): basta provare con \(w=e_1,e_2,\dots\), che leggono le componenti di \(Av\) una per una. Quindi è il nucleo della matrice.</p>
<div class="box ricorda" data-s="2"><span class="tag">Criterio</span>\[g\text{ non degenere}\iff\det(A)\ne0\] e \(\dim\Ker(g)=n-\rg(A)\).</div>
<p data-s="3"><b>Esempio</b> degenere in \(\R^3\): \[A=${pm(nn)}\] Le righe sono tutte multiple di \(\due n=(1,-1,1)\): rango \(1\), nucleo di dimensione \(2\), il piano \(\base{x-y+z=0}\).</p>
<p data-s="4">Si capisce il perché: \(g(v,w)=(v\cdot n)(w\cdot n)\). La forma guarda solo la componente lungo \(n\). Con \(v=(1,1,0)\), che sta nel piano, \(g(v,w)=0\) qualunque sia \(w\).</p>
<div class="box att" data-s="5"><span class="tag">Nucleo e isotropi</span>\(v\) è <b>isotropo</b> se \(g(v,v)=0\). Chi sta nel nucleo è isotropo, ma non viceversa: con \(\begin{pmatrix}0&1\\1&0\end{pmatrix}\) si ha \(g(e_1,e_1)=0\), però \(g(e_1,e_2)=1\).</div>`,
      disegna(P0) {
        const g = spazio({ c: [7.4, 6.6], u: 2.05, L: 3 }), al = P0(0), k = P0(3), q = P0(4), x = [1, -.2, 2], s = sca(x, n) / 3; g.assi({ al: al * .7 * (1 - P0(1) * (1 - k)) }); const o = { size: 26, cw: 1, rh: .95 };
        g.piano(O3, { n }, C.base, { al: k, l: 2.3, testo: 'Ker(g)', dove: [.8, -.86] }); g.retta(O3, n, C.due, { al: k * .6, l: 2.7, w: 1.6 }); g.freccia(n, C.due, { al: k, testo: 'n', w: 4, dx: -16, dy: 14 });
        g.freccia([1, 1, 0], C.base, { al: q, testo: 'v', w: 4.4 }); g.freccia(x, C.ink, { al: q, testo: 'w', w: 4 }); g.seg(x, per(s, n), C.muted, { al: q, w: 1.8, dash: [6, 6] }); testo('g(v, w) = 0 · (w · n) = 0', [11.4, 1.1], C.ris, { size: 25, al: q });
        const a = P0(1) * (1 - k); matrice([['·', '·', '·'], ['·', '·', '·'], ['·', '·', '·']], [5, 6.8], { size: 34, cw: 1.2, rh: 1.1, al: a, col: () => C.dato, nome: 'A' }); matrice([['v_1'], ['v_2'], ['v_3']], [8.9, 6.8], { size: 28, cw: 1.1, rh: 1.1, al: a }); testo('=', [10.6, 6.8], C.ink, { size: 32, al: a }); matrice([[0], [0], [0]], [12.2, 6.8], { size: 32, cw: 1, rh: 1.1, al: a, col: () => C.ris }); void o;
      }
    },

/* 5 */ {
      id: 'ortogonale', titolo: 'Ortogonali rispetto a g', stato: () => ({ w: [1, 0], tipo: 0 }),
      html: String.raw`
<p data-s="0">Con una forma simmetrica qualsiasi dico ancora che \(v\) e \(w\) sono <b>ortogonali</b> se \(g(v,w)=0\). Ma non vuol dire più “a novanta gradi”. Trascina \(\due w\): la retta verde è il suo ortogonale.</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">Come si calcola: \(g(v,w)=v\cdot(A\,w)\). Quindi \(\ris{W^\perp}\) è la retta perpendicolare, nel senso usuale, ad \(\base{Aw}\). Con \(\due w=(1,0)\): \[\base{Aw}=(2,1),\qquad\ris{W^\perp:\;2x+y=0}\]</p>
<p data-s="2">Metti \(\due w\) su \((1,1)\) o \((1,-1)\): l’angolo torna retto. Sono gli <b>autovettori</b>, le direzioni in cui \(Aw\) è allineato con \(w\). Lì le due idee di perpendicolare coincidono.</p>
<p data-s="3">Può succedere di peggio. Con \(\begin{pmatrix}0&1\\1&0\end{pmatrix}\) e \(w=(1,0)\) viene \(W^\perp=W\): un vettore isotropo è ortogonale a <b>sé stesso</b>.</p>
<div class="bottoni" data-s="3"><button class="btn sm" data-az="cambia">Cambia forma</button></div>
<div class="box ricorda" data-s="4"><span class="tag">In pratica</span>Per avere \(W^\perp\) basta imporre \(g(x,w_i)=0\) sui vettori di una <b>base</b> di \(W\): un’equazione per vettore, con coefficienti \(A\,w_i\).</div>`,
      azioni: { cambia: st => { st.tipo = 1 - st.tipo; st.w = [1, 0]; } },
      uscite: st => { const K = st.tipo ? [[0, 1], [1, 0]] : A, z = app(K, st.w), d = [z[1], -z[0]]; return { m: String.raw`A=${pm(K)},\quad \due w=${vec(st.w)},\quad \ris{W^\perp=\langle${vec(G.intero(d))}\rangle}` }; },
      maniglie: (P0, st) => [{ p: OP.p(st.w), col: C.due, muovi: q => { const z = aggancia(OP.inv(q)); if (z[0] || z[1]) st.w = [clamp(z[0], -3, 3), clamp(z[1], -3, 3)]; } }],
      disegna(P0, st) {
        const g = OP, al = P0(0), K = st.tipo ? [[0, 1], [1, 0]] : A, z = app(K, st.w), d = [-z[1], z[0]], pq = Math.abs(sca(d, st.w)) < 1e-9, stesso = Math.abs(d[0] * st.w[1] - d[1] * st.w[0]) < 1e-9; g.fondo({ al: al * .8 });
        g.retta([0, 0], st.w, C.due, { al: al * .4, w: 1.5 }); g.retta([0, 0], d, C.ris, { al, w: 3.4, testo: 'W^⊥', dx: 40 }); if (P0(1) > 0 && !(stesso && 0)) { g.freccia(z, C.base, { al: P0(1), w: 3.6, testo: 'Aw' }); g.retto([0, 0], z, d, C.base, { al: P0(1), l: .5 }); }
        g.freccia(st.w, C.due, { al, w: 4.4, testo: 'w', dx: 12, dy: 20 }); didascalia(pq ? 'autovettore: angolo retto' : stesso ? 'w è isotropo: W⊥ = W' : 'g(v, w) = 0, ma non a 90°', al);
      }
    },

/* 6 */ {
      id: 'dimensione', titolo: 'Quanto è grande W⊥: la dimostrazione',
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Dimensione dell’ortogonale</span>Se \(g\) è <b>non degenere</b> su \(V\), \(\dim V=n\), per ogni \(W\le V\) \[\dim W+\dim W^\perp=n\]</div>
<p data-s="1"><b>1.</b> Fisso una base di \(V\), con \(\dato A\) matrice di \(g\). Metto in colonna in \(M\) una base \(w_1,\dots,w_k\) di \(W\). Quindi \(M\) è \(n\times k\) e ha rango \(k=\dim W\).</p>
<p data-s="2"><b>2.</b> \(x\in W^\perp\) se e solo se \(w_i^TAx=0\) per ogni \(i\). Tutte insieme: \[(M^T\dato A)\,x=\underline0\] È un sistema omogeneo di \(k\) equazioni in \(n\) incognite.</p>
<p data-s="3"><b>3.</b> \(\dato A\) è invertibile, perché \(g\) è non degenere. Moltiplicare per un’invertibile non cambia il rango: \[\rg(M^TA)=\rg(M^T)=\rg(M)=k\]</p>
<p data-s="4"><b>4.</b> Le soluzioni di un sistema omogeneo di rango \(k\) hanno dimensione \(n-k\). Quindi \(\dim W^\perp=n-\dim W\). Fine.</p>
<p data-s="5"><b>Esempio</b> con \(A\) qui a fianco e \(W=\langle e_1,e_2\rangle\): \(M^TA\) sono le prime due righe. \[\begin{cases}2x-y+z=0\\-x+2y-z=0\end{cases}\;\Rightarrow\;W^\perp=\langle(1,-1,-3)\rangle\] \(2+1=3\), come deve essere.</p>
<div class="box spiega" data-s="6"><span class="tag">Due conseguenze</span>\((W^\perp)^\perp=W\): contiene \(W\) e ha la stessa dimensione. Se poi \(g(v,v)\gt0\) per ogni \(v\ne\underline0\), come nel prodotto scalare, nessun vettore non nullo è ortogonale a sé stesso, quindi \(W\cap W^\perp=\{\underline0\}\) e \(V=W\oplus W^\perp\).</div>`,
      disegna(P0) {
        const y = 10.4, u = .72, f = 1 - .0, bl = (x, y, r, c, t, sotto, cc, al) => { rett(x - c * u / 2, y - r * u / 2, c * u, r * u, cc, { al, pieno: .16, r: .12 }); testo(t, [x, y], cc, { size: 30, al }); testo(sotto, [x, y - r * u / 2 - .55], C.muted, { ui: true, size: 18, al }); };
        const k = P0(1), q = P0(2), t = P0(3); bl(3.6, y, 2, 5, 'M^T', 'k righe, n colonne', C.due, k * f); bl(8.4, y, 5, 5, 'A', 'n × n, invertibile', C.dato, k); bl(11.6, y, 5, .9, 'x', '', C.ink, q); testo('=', [12.75, y], C.ink, { size: 30, al: q }); testo('0', [13.7, y], C.ink, { size: 32, al: q, dritto: true });
        testo('rango k', [3.6, y + 1.4], C.due, { ui: true, size: 20, al: k }); testo('rango n', [8.4, y + 2.4], C.dato, { ui: true, size: 20, al: t }); testo('il prodotto ha ancora rango k', [8, 6.2], C.ris, { ui: true, size: 22, al: t * (1 - P0(5)) }); testo('dim W^⊥ = n − k', [8, 4.6], C.ris, { size: 32, al: P0(4) * (1 - P0(5)) });
        const e = P0(5), o = { size: 28, cw: 1.2, rh: 1.05 }; matrice(S, [4.6, 3.6], { ...o, al: e, nome: 'A =', col: () => C.dato, evid: i => i < 2 ? C.due : null }); freccia([7, 3.9], [8.6, 3.9], C.ink, { al: e }); testo('W^⊥', [10.9, 4.9], C.ris, { size: 28, al: e }); testo('⟨(1, −1, −3)⟩', [11.9, 3.7], C.ris, { size: 28, al: e, dritto: true }); testo('g(e_1, x) = 2 + 1 − 3 = 0', [11.8, 2.3], C.muted, { size: 21, al: e });
      }
    },

/* 7 */ {
      id: 'autovettori', titolo: 'Autovettori perpendicolari: la dimostrazione',
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Autovettori di una simmetrica</span>Se \(A\) è simmetrica reale, autovettori relativi ad autovalori <b>distinti</b> sono ortogonali.</div>
<p data-s="1"><b>Ipotesi.</b> \(Av=\base\lambda v\), \(Aw=\due\mu w\), con \(\lambda\ne\mu\). Con la nostra \(A\): \(v=(1,1)\), \(\lambda=3\) e \(w=(-1,1)\), \(\mu=1\).</p>
<p data-s="2"><b>La chiave.</b> Una matrice simmetrica si può <b>spostare</b> da un lato all’altro del prodotto scalare: \[(Av)\cdot w=(Av)^Tw=v^TA^Tw=v^TAw=v\cdot(Aw)\] Qui, e solo qui, serve \(A^T=A\).</p>
<p data-s="3"><b>Il conto.</b> A sinistra metto \(\lambda v\), a destra \(\mu w\): \[\base\lambda\,(v\cdot w)=(Av)\cdot w=v\cdot(Aw)=\due\mu\,(v\cdot w)\]</p>
<p data-s="4">Porto tutto da una parte: \[(\base\lambda-\due\mu)\,(v\cdot w)=0\] Il primo fattore non è zero, quindi \(\ris{v\cdot w=0}\). Fine.</p>
<div class="box esame" data-s="5"><span class="tag">All’esame</span>Quattro righe. Non dimenticare di dire <b>dove</b> usi la simmetria e <b>dove</b> usi \(\lambda\ne\mu\). Se \(\lambda=\mu\) il risultato non vale: dentro lo stesso autospazio due autovettori possono formare qualunque angolo.</div>`,
      disegna(P0) {
        const g = piano({ in: [.4, 5.9, 15.2, 7.7], u: 1.25, c: [.6, 1.7] }), al = P0(0), k = P0(1); g.fondo({ al: al * .8 }); g.retta([0, 0], v1, C.base, { al: k * .5, w: 1.4 }); g.retta([0, 0], v2, C.due, { al: k * .5, w: 1.4 });
        g.freccia(mix(v1, app(A, v1), k), C.ris, { al: k, w: 3, testo: 'Av = 3v', dx: 30 }); g.freccia(v1, C.base, { al, w: 4.6, testo: 'v', dy: 22, dx: 4 }); g.freccia(v2, C.due, { al, w: 4.6, testo: k > .5 ? 'w = Aw' : 'w', dx: -14 }); g.retto([0, 0], v1, v2, C.ris, { al: P0(4), l: .5 });
        const a = P0(3), b = P0(2), y = 4.1; testo('(Av) · w', [5.1, y], C.ink, { size: 30, al: b }); testo('=', [8, y], C.ink, { size: 30, al: b }); testo('v · (Aw)', [10.9, y], C.ink, { size: 30, al: b }); testo('A passa dall’altra parte: serve A^T = A', [8, y - 1.05], C.dato, { ui: true, size: 19, al: b * (1 - a) });
        testo('λ (v · w)', [5.1, 2.3], C.base, { size: 30, al: a }); testo('=', [8, 2.3], C.ink, { size: 30, al: a }); testo('μ (v · w)', [10.9, 2.3], C.due, { size: 30, al: a }); [5.1, 10.9].forEach(X => testo('=', [X, 3.2], C.muted, { size: 22, al: a })); testo('λ ≠ μ: può essere solo v · w = 0', [8, 1.1], C.ris, { ui: true, size: 21, al: P0(4) });
      }
    },

/* 8 */ {
      id: 'teorema', titolo: 'Il teorema spettrale',
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Teorema spettrale</span>Se \(A\) è una matrice reale <b>simmetrica</b>, \(\R^n\) ha una base <b>ortonormale</b> di autovettori di \(A\). Cioè esiste \(Q\) ortogonale con \[Q^TAQ=Q^{-1}AQ=D\ \text{diagonale}\]</div>
<p data-s="1">Rispetto alla diagonalizzazione solita ci sono tre regali: gli autovalori sono <b>tutti reali</b>, le molteplicità tornano <b>sempre</b>, e la base si può prendere <b>ortonormale</b>. Non c’è niente da controllare: basta vedere che \(A^T=A\).</p>
<p data-s="2"><b>L’idea della dimostrazione.</b> Prendo un autovettore \(\base{v_1}\) lungo \(1\) e lo completo a una base ortonormale, le colonne di \(Q_1\). La matrice \(M=Q_1^TAQ_1\) ha la prima colonna \((\base\lambda,0,0)\), perché \(Av_1=\lambda v_1\).</p>
<p data-s="3">\(M\) è ancora simmetrica: \(M^T=Q_1^TA^TQ_1=M\). Quindi anche la prima <b>riga</b> è \((\base\lambda,0,0)\).</p>
<p data-s="4">Resta un blocco \(\dato{A'}\) simmetrico, più piccolo di uno. Su quello <b>ricomincio</b>, finché la matrice è tutta diagonale. È una dimostrazione per induzione.</p>
<div class="box spiega" data-s="5"><span class="tag">Perché gli autovalori sono reali</span>Se \(Av=\lambda v\) con \(v\) complesso, calcolo \(\overline v^{\,T}Av\) in due modi. Viene \(\lambda\,\overline v^{\,T}v=\overline\lambda\,\overline v^{\,T}v\), e \(\overline v^{\,T}v=\sum|z_i|^2\gt0\). Quindi \(\lambda=\overline\lambda\).</div>
<div class="box ricorda" data-s="6"><span class="tag">A che serve in Fisica</span>Il tensore d’inerzia è simmetrico: ogni corpo rigido ha tre assi principali perpendicolari. Lo stesso vale per i modi normali di oscillatori accoppiati.</div>`,
      disegna(P0) {
        const al = P0(0), k = P0(2), r = P0(3), b = P0(4), fin = sp(P0.lin(4), .5, 1), o = { size: 44, cw: 2.1, rh: 1.9 }, X = [['λ', '∗', '∗'], ['0', '∗', '∗'], ['0', '∗', '∗']];
        const cella = (i, j) => i === 0 && j === 0 ? (k > .5 ? 'λ' : '∗') : j === 0 ? (k > .5 ? '0' : '∗') : i === 0 ? (r > .5 ? '0' : '∗') : i === j ? (fin > .5 ? (i === 1 ? 'λ_2' : 'λ_3') : '∗') : fin > .5 ? '0' : '∗';
        const vis = (i, j) => { const z = j === 0 ? k : i === 0 ? r : fin; return z > 0 && z < 1 ? Math.abs(2 * z - 1) : 1; }, m = X.map((R, i) => R.map((_, j) => cella(i, j)));
        const Q = matrice(m.map(R => R.map(() => '')), [8, 7.6], { ...o, al }); m.forEach((R, i) => R.forEach((t, j) => testo(t, Q.cella(i, j), t[0] === 'λ' ? C.base : t === '0' ? C.muted : C.ink, { size: 44, al: al * vis(i, j), ferma: true, dritto: t === '0' })));
        testo('A simmetrica', [8, Q.y1 + .9], C.dato, { ui: true, size: 24, al: al * (1 - k) }); testo('M = Q_1^T A Q_1', [8, Q.y1 + .9], C.ink, { size: 30, al: k * (1 - fin) }); testo('Q^T A Q = D', [8, Q.y1 + .9], C.ris, { size: 32, al: fin });
        const c = Q.cella(0, 0); rett(c[0] - .95, Q.y0 + .05, 1.9, 5.6, C.base, { al: k * (1 - fin), pieno: .12, r: .2 }); testo('perché Av_1 = λv_1', [3.3, Q.y0 - .7], C.base, { ui: true, size: 19, al: k * (1 - fin) }); rett(Q.x0 + .1, c[1] - .85, 6.1, 1.7, C.due, { al: r * (1 - fin), pieno: .1, r: .2 }); testo('perché è simmetrica', [12.9, c[1] + 1.9], C.due, { ui: true, size: 19, al: r * (1 - fin) });
        rett(Q.x0 + 2.15, Q.y0 + .05, 4.1, 3.7, C.dato, { al: b, pieno: .12, r: .2, w: 2.4 }); testo("A': simmetrica, più piccola. Ricomincio", [10, Q.y0 - .75], C.dato, { ui: true, size: 19, al: b * (1 - .0) }); void X;
      }
    },

/* 9 */ {
      id: 'viceversa', titolo: 'Vale anche il viceversa', stato: () => ({ s: 2.5 }),
      html: String.raw`
<p data-s="0">Solo le simmetriche hanno questa proprietà? Prova: \(A_s=\begin{pmatrix}2&1\\s&2\end{pmatrix}\). Muovi \(s\) e guarda l’angolo fra le due rette di autovettori.</p>
<div class="cursori" data-s="0"><label><span>\(s\)</span> <input type="range" data-st="s" min="0" max="4" step="0.25"><output data-out="sv"></output></label></div><div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1">L’angolo è retto solo per \(s=1\), quando la matrice è simmetrica. Vale in generale.</p>
<div class="box def" data-s="1"><span class="tag">Enunciato</span>Se \(\R^n\) ha una base <b>ortonormale</b> di autovettori di \(A\), allora \(A\) è <b>simmetrica</b>.</div>
<p data-s="2"><b>1.</b> Metto la base in colonna: \(Q\) è ortogonale, cioè \(Q^{-1}=Q^T\). Le colonne sono autovettori, quindi \(Q^{-1}AQ=D\), con \(D\) diagonale.</p>
<p data-s="3"><b>2.</b> Ricavo \(A\): \[A=QDQ^{-1}=QDQ^T\]</p>
<p data-s="4"><b>3.</b> Faccio la trasposta. Inverte l’ordine, e \(D^T=D\): \[A^T=(QDQ^T)^T=(Q^T)^T\,D^T\,Q^T=QDQ^T=A\] Fine.</p>
<div class="box ricorda" data-s="5"><span class="tag">Quindi, all’esame</span>“Esiste una base ortonormale di autovettori?” ha una risposta senza conti: <b>sì se e solo se \(A=A^T\)</b>. Attento: una matrice non simmetrica può essere diagonalizzabile, ma con una base che non è ortonormale.</div>`,
      uscite: st => { const s = st.s, r = Math.sqrt(s), a = Math.acos(clamp((1 - s) / (1 + s), -1, 1)) * 180 / Math.PI; return { sv: itc(s), m: String.raw`A_s=\begin{pmatrix}2&1\\${itc(s).replace(',', '{,}')}&2\end{pmatrix},\quad\lambda=2\pm${Math.abs(2 * r % 1) < 1e-9 ? itx(r, r % 1 ? 1 : 0) : String.raw`\sqrt{${itc(s).replace(',', '{,}')}}`}`, frase: s === 0 ? 'Autovalore doppio e una sola retta: non è nemmeno diagonalizzabile.' : s === 1 ? 'Angolo 90°: la matrice è simmetrica.' : `Angolo fra le due rette: ${num(Math.min(a, 180 - a), 0)}°` }; },
      disegna(P0, st) {
        const al = P0(0), z = P0(2), g = piano({ in: mix([.4, .4, 15.2, 13.2], [.4, 6.9, 15.2, 6.7], z), u: mix(2, 1.45, z), c: [0, 0] }), r = Math.sqrt(st.s), a = [1, r], b = [1, -r], ok = st.s === 1, c = ok ? C.ris : C.base; g.fondo({ al: al * .8 }); const f = 1;
        g.retta([0, 0], a, c, { al: al * f, w: 3.2 }); if (st.s > 0) { g.retta([0, 0], b, c, { al: al * f, w: 3.2 }); ok ? g.retto([0, 0], a, b, C.ris, { al: al * f, l: .6 }) : g.arco([0, 0], b, a, C.errore, { al: al * f, r: 1.3 }); } g.freccia(per(1.6, uni(a)), c, { al: al * f, w: 4.4, testo: '(1, √s)', dx: -40 }); if (st.s > 0) g.freccia(per(1.6, uni(b)), c, { al: al * f, w: 4.4, testo: '(1, −√s)', dx: -44 });
        const B = (t, x, y, cc, aa) => { rett(x - .95, y - .75, 1.9, 1.5, cc, { al: aa, pieno: .2, r: .25 }); testo(t, [x, y], cc, { size: 30, al: aa }); }, y1 = 5.2, y2 = 1.9, k = P0(3), q = P0(4), l = sp(P0.lin(4), .1, .9);
        testo('A  =', [3.4, y1], C.dato, { size: 34, al: k }); B('Q', 5.6, y1, C.base, k); B('D', 7.8, y1, C.ink, k); B('Q^T', 10, y1, C.base, k); testo('A^T  =', [3.2, y2], C.dato, { size: 34, al: q }); B(l > .5 ? 'Q' : 'Q^T', mix(10, 5.6, l), y2 + Math.sin(Math.PI * l) * .9, C.base, q); B('D', 7.8, y2, C.ink, q); B(l > .5 ? 'Q^T' : 'Q', mix(5.6, 10, l), y2 - Math.sin(Math.PI * l) * .9, C.base, q); testo('= A', [12.4, y2], C.ris, { size: 34, al: q * clamp(P0.lin(4) * 5 - 4) }); testo('trasporre inverte l’ordine e scambia Q con Q^T', [8, 3.55], C.muted, { ui: true, size: 19, al: q }); testo('Q^{−1}AQ = D', [8, 5.2], C.ink, { size: 30, al: z * (1 - k) });
      }
    },

/* 10 */ {
      id: 'dueperdue', titolo: 'Che cosa fa A = QDQᵀ', dur: { 2: 1.8, 3: 1.8, 4: 1.8 },
      html: String.raw`
<p data-s="0">Facciamo il conto per \(A=${pm(A)}\). \(P_A(t)=t^2-4t+3\): autovalori \(3\) e \(1\). Autovettori \((1,1)\) e \((-1,1)\), già perpendicolari. Divido per \(\sqrt2\): \[Q=\tfrac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix},\quad D=\begin{pmatrix}3&0\\0&1\end{pmatrix}\]</p>
<p data-s="1">\(A=QDQ^T\) si legge come tre mosse, da destra a sinistra. Seguile sulla circonferenza.</p>
<p data-s="2"><b>\(Q^T\)</b>: una <b>rotazione</b> di \(-45^\circ\). Porta i due autovettori sugli assi.</p>
<p data-s="3"><b>\(D\)</b>: allungo lungo gli assi, \(3\) volte in orizzontale e \(1\) in verticale.</p>
<p data-s="4"><b>\(Q\)</b>: ruoto indietro di \(45^\circ\). Il risultato è l’ellisse di \(A\), con gli assi al loro posto.</p>
<div class="box spiega" data-s="5"><span class="tag">L’idea da tenere</span>Una matrice simmetrica è un <b>allungamento lungo assi perpendicolari</b>, guardato da un riferimento storto. Diagonalizzarla vuol dire girare la testa fino a vedere gli assi dritti.</div>`,
      disegna(P0) {
        const g = piano({ u: 1.9, c: [0, 0] }), al = P0(0), a = -Math.PI / 4 * P0(2) + Math.PI / 4 * P0(4), R = [[Math.cos(-Math.PI / 4 * P0(2)), -Math.sin(-Math.PI / 4 * P0(2))], [Math.sin(-Math.PI / 4 * P0(2)), Math.cos(-Math.PI / 4 * P0(2))]], b = Math.PI / 4 * P0(4), Z = [[Math.cos(b), -Math.sin(b)], [Math.sin(b), Math.cos(b)]], K = mul(Z, mul([[1 + 2 * P0(3), 0], [0, 1]], R)); void a;
        g.fondo({ al: al * .8 }); g.curva(t => [Math.cos(t), Math.sin(t)], 0, 2 * Math.PI, C.dato, { al: al * .35, w: 1.6, dash: [5, 6] }); g.curva(t => app(K, [Math.cos(t), Math.sin(t)]), 0, 2 * Math.PI, C.ris, { al, w: 3 }); for (let i = 0; i < 8; i++) g.punto(app(K, [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)]), C.ris, { al: al * .8, r: 3.4 });
        g.freccia(app(K, uni(v1)), C.base, { al, w: 4.6, testo: 'q_1' }); g.freccia(app(K, uni(v2)), C.base, { al, w: 4.6, testo: 'q_2' }); const f = P0(4) > .5 ? 'Q: ruoto di +45°' : P0(3) > .5 ? 'D: allungo per 3 e per 1' : P0(2) > .5 ? 'Qᵀ: ruoto di −45°' : 'partenza'; didascalia(f, al * P0(1));
      }
    },

/* 11 */ {
      id: 'doppio', titolo: 'Una 3×3 con un autovalore doppio', ruota: VISTA,
      html: String.raw`
<p data-s="0">L’esercizio tipico: trova \(Q\) ortogonale e \(D\) diagonale con \(Q^TAQ=D\) per \[\dato A=${pm(S)}\] È simmetrica: si può fare di sicuro.</p>
<p data-s="1"><b>1. Autovalori.</b> In \(A-tI\) sommo la riga \(\mathrm{II}\) alla \(\mathrm I\): diventa \((1-t,\,1-t,\,0)\) e raccolgo \(1-t\). Resta un polinomio di grado \(2\): \[P_A(t)=(1-t)(t^2-5t+4)=(1-t)^2(4-t)\] Controllo: \(1+1+4=6\), la traccia.</p>
<p data-s="2"><b>2. \(V_4\).</b> Risolvo \((A-4I)x=\underline0\): \[\due{V_4=\langle(1,-1,1)\rangle}\]</p>
<p data-s="3"><b>3. \(V_1\).</b> \(A-I\) ha tre righe multiple di \((1,-1,1)\): resta <b>una</b> equazione, \[\base{V_1:\;x-y+z=0}\] un piano. Una sua base: \((1,1,0)\), \((-1,0,1)\).</p>
<p data-s="4"><b>Che cosa è gratis e che cosa no.</b> \(V_4\) è perpendicolare a tutto \(V_1\): la sua direzione sono proprio i coefficienti del piano. Ma i <b>due vettori dentro \(V_1\)</b> hanno prodotto scalare \(-1\): vanno raddrizzati.</p>
<div class="box ricorda" data-s="5"><span class="tag">Un controllo che non costa niente</span>Se \(A\) è simmetrica, ogni autovettore di \(V_4\) deve essere perpendicolare a ogni vettore di \(V_1\). Se non succede, c’è un errore di conto.</div>`,
      disegna(P0) {
        const g = spazio({ c: [7, 6.5], u: 2.05, L: 3 }), al = P0(0), k = P0(3), q = P0(4); g.assi({ al: al * .6 }); g.piano(O3, { n }, C.base, { al: k, l: 2.35, testo: 'V_1', dove: [.86, -.86] }); g.retta(O3, n, C.due, { al: P0(2) * .7, l: 2.9, w: 2, testo: 'V_4' }); g.freccia(n, C.due, { al: P0(2), w: 4.4, testo: '(1, −1, 1)', dy: 32, dx: -34 });
        g.freccia(b1, C.base, { al: k, w: 4.2, testo: '(1, 1, 0)', dx: 36, dy: 14 }); g.freccia(b2, C.base, { al: k, w: 4.2, testo: '(−1, 0, 1)', dx: -20 }); g.retto(O3, n, b1, C.ink, { al: q, l: .3 }); g.curva(t => { const a = uni(b1), b = uni(c2); return som(per(.62 * Math.cos(t), a), b, .62 * Math.sin(t)); }, 0, Math.acos(sca(uni(b1), uni(b2))), C.errore, { al: q, w: 2.6 }); testo('120°, non 90°', som(g.p([.35, .75, .9]), [3.9, .2]), C.errore, { ui: true, size: 20, al: q });
        testo('4', [13.6, 12.4], C.due, { size: 32, al: P0(1), dritto: true }); testo('1  (doppio)', [13.6, 11.3], C.base, { size: 28, al: P0(1), dritto: true }); testo('autovalori', [13.6, 13.2], C.muted, { ui: true, size: 18, al: P0(1) });
      }
    },

/* 12 */ {
      id: 'qd', titolo: 'Gram–Schmidt dentro l’autospazio, poi Q e D', ruota: VISTA,
      html: String.raw`
<p data-s="0"><b>4. Raddrizzo la base di \(V_1\).</b> Tengo \(\base{(1,1,0)}\) e tolgo l’ombra all’altro: \[(-1,0,1)+\tfrac12(1,1,0)=\big({-\tfrac12},\tfrac12,1\big)\to\base{(-1,1,2)}\]</p>
<p data-s="1">Resta <b>dentro</b> \(V_1\), quindi è ancora un autovettore: \(-1-1+2=0\). Per questo Gram–Schmidt si fa in ogni autospazio separatamente, mai mescolando autospazi diversi.</p>
<p data-s="2"><b>5. Divido per le norme</b> \(\sqrt2,\sqrt6,\sqrt3\) e metto in colonna: \[Q=\begin{pmatrix}\frac1{\sqrt2}&-\frac1{\sqrt6}&\frac1{\sqrt3}\\\frac1{\sqrt2}&\frac1{\sqrt6}&-\frac1{\sqrt3}\\0&\frac2{\sqrt6}&\frac1{\sqrt3}\end{pmatrix}\]</p>
<p data-s="3"><b>6. \(D\)</b> ha gli autovalori <b>nello stesso ordine</b> delle colonne: \[D=\begin{pmatrix}1&0&0\\0&1&0\\0&0&4\end{pmatrix}\] La verifica più comoda è \(AQ=QD\), una colonna alla volta: \(A(1,-1,1)^T=(4,-4,4)^T\).</p>
<div class="box att" data-s="4"><span class="tag">Errori tipici</span><ul>
<li>Dividere per le norme senza prima raddrizzare: le colonne sono lunghe \(1\) ma \(Q^TQ\ne I\).</li>
<li>Scambiare le colonne di \(Q\) e non quelle di \(D\).</li>
<li>Calcolare \(Q^{-1}\) con Gauss: è \(Q^T\), non serve nessun conto.</li></ul></div>`,
      disegna(P0) {
        const g = spazio({ c: [4.6, 8], u: 1.75, L: 2.7 }), al = P0(0), z = P0(2), l = sp(P0.lin(0), .2, 1), sh = q => mix(q, per(1.5, uni(q)), z), o = { size: 20, cw: 1.62, rh: 1.1 }; g.assi({ al: al * .5 }); g.piano(O3, { n }, C.base, { al, l: 2.1, testo: 'V_1', dove: [.82, -.84] });
        g.freccia(b2, C.muted, { al: al * .7 * (1 - z), w: 2.4, testo: '(−1, 0, 1)', dx: -26, size: 20 }); g.freccia(sh(n), C.due, { al, w: 4.2, testo: z > .5 ? 'q_3' : '', dx: -6 }); g.freccia(sh(b1), C.base, { al, w: 4.2, testo: z > .5 ? 'q_1' : '(1, 1, 0)', dx: z > .5 ? 0 : 20 }); g.freccia(sh(mix(b2, c2, l)), C.base, { al, w: 4.2, testo: z > .5 ? 'q_2' : l > .8 ? '(−1, 1, 2)' : '', dx: z > .5 ? 0 : 20 }); g.retto(O3, b1, c2, C.ink, { al: al * clamp(l * 5 - 4), l: .28 });
        const Q = matrice([['1/√2', '−1/√6', '1/√3'], ['1/√2', '1/√6', '−1/√3'], [0, '2/√6', '1/√3']], [12.4, 10], { ...o, al: z, col: (i, j) => j < 2 ? C.base : C.due }); testo('Q', [12.4, Q.y1 + .6], C.ink, { size: 27, al: z }); const K = matrice([[1, 0, 0], [0, 1, 0], [0, 0, 4]], [12.4, 4.3], { ...o, size: 27, al: P0(3), col: (i, j) => i !== j ? C.muted : j < 2 ? C.base : C.due }); testo('D', [12.4, K.y1 + .6], C.ink, { size: 27, al: P0(3) });
        for (let j = 0; j < 3; j++) seg([Q.cella(0, j)[0], Q.y0 - .3], [Q.cella(0, j)[0], K.y1 + 1.15], j < 2 ? C.base : C.due, { al: P0(3) * .7, w: 1.8, dash: [4, 5] });
      }
    },

/* 13 */ {
      id: 'parametro', titolo: 'Con un parametro: guarda la simmetria', stato: () => ({ k: 0 }),
      html: String.raw`
<p data-s="0">“Per quali \(k\) esiste una base <b>ortonormale</b> di \(\R^3\) formata da autovettori di \(A_k\)?” \[A_k=\begin{pmatrix}2&k-3&1\\1-k&2&-1\\1&-1&k\end{pmatrix}\]</p>
<div class="cursori" data-s="0"><label><span>\(k\)</span> <input type="range" data-st="k" min="-1" max="4" step="1"><output data-out="k"></output></label></div>
<p data-s="1">Sembra che serva il polinomio caratteristico con il parametro dentro. <b>Non serve.</b> Per il teorema spettrale e il suo viceversa la condizione è solo \(A_k=A_k^T\).</p>
<p data-s="2">Confronto le coppie rispetto alla diagonale. Due sono già uguali. L’ultima chiede \[k-3=1-k\iff\ris{k=2}\] La diagonale non conta: non ha un simmetrico con cui confrontarsi.</p>
<p data-s="3">Per \(k=2\) ritrovo \[A_2=${pm(S)}\] cioè la matrice di prima, con la stessa \(Q\) e la stessa \(D\).</p>
<div class="box att" data-s="4"><span class="tag">Leggi la parola “ortonormale”</span>Se la domanda è “per quali \(k\) è <b>diagonalizzabile</b>”, la simmetria basta ma non è necessaria: possono esserci altri valori, e allora si devono confrontare le molteplicità. È la lezione sugli autovalori.</div>`,
      disegna(P0, st) {
        const al = P0(0), k = st.k, m = [[2, k - 3, 1], [1 - k, 2, -1], [1, -1, k]], ok = k === 2, q = P0(1); const Q = matrice(m, [7.6, 8], { size: 44, cw: 2.2, rh: 2, al, col: (i, j) => i + j === 1 ? (ok ? C.ris : C.errore) : (i + j === 2 && i !== j) || i + j === 3 ? C.dato : C.ink, evid: (i, j) => q > .5 && i !== j ? (i + j === 1 ? (ok ? C.ris : C.errore) : C.dato) : null });
        seg([Q.x0 + .1, Q.y1 - .1], [Q.x1 - .1, Q.y0 + .1], C.muted, { al: q * .7, w: 2, dash: [7, 7] }); [[0, 1], [0, 2], [1, 2]].forEach(([i, j]) => { const a = Q.cella(i, j), b = Q.cella(j, i), d = uni(som(b, a, -1)); freccia(som(a, d, .85), som(b, d, -.85), i + j === 1 ? (ok ? C.ris : C.errore) : C.dato, { al: q * .75, w: 2, doppia: true }); });
        testo('A_k =', [Q.x0 - .7, 8], C.ink, { size: 34, al, align: 'right' }); testo(ok ? 'k = 2: simmetrica, base ortonormale sì' : `k = ${men(k)}: ${men(k - 3)} ≠ ${men(1 - k)}, base ortonormale no`, [8, 3.4], ok ? C.ris : C.errore, { ui: true, size: 23, al });
      }
    },

/* 14 */ {
      id: 'segno', titolo: 'Il segno di una forma', stato: () => ({ a: 20, i: 0 }),
      html: String.raw`
<p data-s="0">Metto lo <b>stesso</b> vettore nei due posti: \(q(v)=g(v,v)\). Che segno ha? Giro \(v\) sulla circonferenza unitaria e disegno in quella direzione un petalo lungo \(|q(v)|\): verde se è positivo, rosso se è negativo.</p>
<div class="cursori" data-s="0"><label><span>direzione</span> <input type="range" data-st="a" min="0" max="360" step="5"><output data-out="g"></output></label></div><div class="bottoni" data-s="0"><button class="btn sm" data-az="cambia">Cambia matrice</button></div><div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1">Il valore più grande e il più piccolo di \(q\) si trovano sugli <b>autovettori</b>. Se \(u\) è un autovettore lungo \(1\), \[q(u)=u\cdot Au=u\cdot\lambda u=\base\lambda\]</p>
<p data-s="2">Nella base ortonormale di autovettori spariscono i termini misti: \[q(v)=\base{\lambda_1}\,x_1'^2+\base{\lambda_2}\,x_2'^2+\dots\] I quadrati sono \(\ge0\): il segno lo decidono solo gli autovalori.</p>
<div class="box def" data-s="3"><span class="tag">I casi</span><ul>
<li><b>Definita positiva</b> (\(q\gt0\) se \(v\ne\underline0\)): tutti i \(\lambda_i\gt0\).</li>
<li><b>Definita negativa</b>: tutti i \(\lambda_i\lt0\).</li>
<li><b>Indefinita</b> (prende tutti e due i segni): ce n’è uno positivo e uno negativo.</li>
<li><b>Semidefinita</b> positiva o negativa: nessuno del segno opposto. Se c’è uno \(0\) non è definita, e \(g\) è degenere.</li></ul></div>
<div class="box ricorda" data-s="4"><span class="tag">Prodotti scalari</span>Una forma simmetrica <b>definita positiva</b> si chiama prodotto scalare. Valgono ancora Cauchy–Schwarz, Gram–Schmidt e \(V=W\oplus W^\perp\), perché le dimostrazioni usano solo queste proprietà.</div>`,
      azioni: { cambia: st => { st.i = (st.i + 1) % FIORI.length; } },
      uscite: st => { const [a, b, c] = FIORI[st.i], e = eig(a, b, c), t = st.a * Math.PI / 180, u = [Math.cos(t), Math.sin(t)]; return { g: num(st.a, 0) + '°', m: String.raw`A=${pm([[a, b], [b, c]])},\quad q(v)=${itx(a * u[0] ** 2 + 2 * b * u[0] * u[1] + c * u[1] ** 2)}`, frase: `Autovalori ${men(Math.round(e.l[0]))} e ${men(Math.round(e.l[1]))}: ${nome(e.l)}.` }; },
      disegna(P0, st) {
        const [a, b, c] = FIORI[st.i], g = piano({ u: 1.85, c: [0, 0] }), al = P0(0), q = t => { const x = Math.cos(t), y = Math.sin(t); return a * x * x + 2 * b * x * y + c * y * y; }, f = t => per(Math.abs(q(t)), [Math.cos(t), Math.sin(t)]); g.fondo({ al: al * .8 }); g.curva(t => [Math.cos(t), Math.sin(t)], 0, 2 * Math.PI, C.muted, { al: al * .6, w: 1.4, dash: [4, 6] });
        const N = 240, giri = []; for (let i = 0; i <= N; i++) { const t = i / N * 2 * Math.PI, s = q(t) >= 0; if (!giri.length || giri.at(-1).s !== s) giri.push({ s, p: [] }); giri.at(-1).p.push(f(t)); } giri.forEach(z => { const cc = z.s ? C.ris : C.errore; if (z.p.length > 2) g.poligono([[0, 0], ...z.p], cc, { al, pieno: .2, bordo: false }); for (let i = 1; i < z.p.length; i++) g.seg(z.p[i - 1], z.p[i], cc, { al, w: 2.8 }); });
        const e = eig(a, b, c), k = P0(1); g.retta([0, 0], e.u, C.base, { al: k * .7, w: 1.8 }); g.retta([0, 0], e.z, C.base, { al: k * .7, w: 1.8 }); testo('λ_1 = ' + men(Math.round(e.l[0])), g.p([1.65, 3.2]), C.base, { size: 25, al: k }); testo('λ_2 = ' + men(Math.round(e.l[1])), g.p([-1.65, 3.2]), C.base, { size: 25, al: k });
        const t = st.a * Math.PI / 180; g.freccia([Math.cos(t), Math.sin(t)], C.ink, { al, w: 3.6, testo: 'v' }); g.punto(f(t), q(t) >= 0 ? C.ris : C.errore, { al, r: 7 }); g.seg([Math.cos(t), Math.sin(t)], f(t), C.ink, { al: al * .6, w: 1.6, dash: [4, 5] });
      }
    },

/* 15 */ {
      id: 'criteri', titolo: 'Il segno senza trovare gli autovalori', stato: () => ({ l: [3, 1] }),
      html: String.raw`
<p data-s="0">Nel \(2\times2\) il determinante è \(\lambda_1\lambda_2\) e la traccia è \(\lambda_1+\lambda_2\). Trascina il punto \((\lambda_1,\lambda_2)\): i due segni dicono in che quadrante sei.</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<div class="box ricorda" data-s="1"><span class="tag">2×2, matrice (a, b; b, c)</span><ul>
<li>\(\det\lt0\): <b>indefinita</b>.</li>
<li>\(\det\gt0\) e \(a\gt0\): <b>definita positiva</b>.</li>
<li>\(\det\gt0\) e \(a\lt0\): <b>definita negativa</b>.</li>
<li>\(\det=0\): degenere, semidefinita.</li></ul></div>
<p data-s="2"><b>3×3, con i segni del polinomio.</b> Le radici sono tutte reali, quindi vale la regola di Cartesio: tante radici positive quanti sono i <b>cambi di segno</b> dei coefficienti. Per la matrice delle slide precedenti \[P_A(t)=-t^3+6t^2-9t+4\] cambia segno \(3\) volte: tre autovalori positivi.</p>
<p data-s="3"><b>3×3, con i minori.</b> \(g\) è definita positiva se e solo se sono positivi i tre determinanti in alto a sinistra (criterio di Sylvester, qui solo enunciato). Per la stessa matrice: \[2,\qquad\begin{vmatrix}2&-1\\-1&2\end{vmatrix}=3,\qquad\det A=4\]</p>
<div class="box att" data-s="4"><span class="tag">Numeri positivi non vuol dire forma positiva</span>\(\begin{pmatrix}1&2\\2&1\end{pmatrix}\) ha tutti gli elementi positivi, ma \(\det=-3\): è indefinita. Infatti \(q(1,-1)=1-4+1=-2\). E \(\det\gt0\) da solo, in una \(3\times3\), non basta: due autovalori negativi danno un prodotto positivo.</div>`,
      uscite: st => { const [a, b] = st.l; return { m: String.raw`\det=${fr(a * b)},\qquad\tr=${fr(a + b)}`, frase: `λ₁ = ${men(a)}, λ₂ = ${men(b)}: ${nome(st.l)}${a * b === 0 ? ' (degenere)' : ''}.` }; },
      maniglie: (P0, st) => [{ p: QD.p(st.l), col: C.base, muovi: q => { const z = aggancia(QD.inv(q)); st.l = [clamp(z[0], -4, 4), clamp(z[1], -3, 3)]; } }],
      disegna(P0, st) {
        const g = QD, al = P0(0), L = 9; [[1, 1, C.ris], [-1, -1, C.errore], [-1, 1, C.base], [1, -1, C.base]].forEach(([a, b, c]) => g.poligono([[0, 0], [a * L, 0], [a * L, b * L], [0, b * L]], c, { al, pieno: .1, bordo: false })); g.fondo({ al, nomi: ['λ_1', 'λ_2'], numeri: true });
        const t = (s, p, c) => testo(s, g.p(p), c, { ui: true, size: 21, al }), z = (s, p, c) => testo(s, g.p(p), c, { size: 22, al }); t('definita positiva', [2.35, 3.05], C.ris); z('det > 0,  tr > 0', [2.35, 2.55], C.ris); t('definita negativa', [-2.35, -2.5], C.errore); z('det > 0,  tr < 0', [-2.35, -3], C.errore); t('indefinita', [-2.35, 3.05], C.base); z('det < 0', [-2.35, 2.55], C.base); t('indefinita', [2.35, -2.5], C.base); z('det < 0', [2.35, -3], C.base);
        g.punto(st.l, C.ink, { al, r: 7 });
      }
    },

/* 16 */ {
      id: 'forma3', titolo: 'Esercizio svolto: una forma su R³', stato: () => ({ s: 2 }),
      html: String.raw`
<p data-s="0">Su \(\R^3\) sia \[g(x,y)=-(x_1y_2+x_2y_1)\] \[\qquad+(x_1y_3+x_3y_1)-(x_2y_3+x_3y_2)\] Matrice, valore su due vettori, segno, base ortogonale.</p>
<p data-s="1"><b>Matrice.</b> Niente \(x_iy_i\), quindi diagonale nulla: \[\dato A=${pm(F)}\] Per \(v=${vec(fv)}\), \(w=${vec(fw)}\): \(Aw=${vec(app(F, fw))}\) e \(g(v,w)=-1-2=${sca(fv, app(F, fw))}\).</p>
<p data-s="2"><b>Autovalori.</b> \(A+I\) ha rango \(1\) (tre righe multiple di \((1,-1,1)\)): \(-1\) è autovalore con autospazio di dimensione \(2\). La traccia è \(0\), quindi il terzo è \(2\). \[\base{2,\;-1,\;-1}\]</p>
<p data-s="3"><b>Segno.</b> Uno positivo e due negativi: <b>indefinita</b>. \(\det A=2\ne0\): <b>non degenere</b>.</p>
<p data-s="4"><b>Base ortogonale sia per \(g\) sia per il prodotto scalare.</b> Una base ortogonale di autovettori fa tutte e due le cose, perché \(g(v_i,v_j)=v_i\cdot(\lambda_jv_j)=\lambda_j\,(v_i\cdot v_j)=0\): \[\base{(1,-1,1),\;(1,1,0),\;(-1,1,2)}\]</p>
<p data-s="5"><b>E se cambio la diagonale?</b> \(A\) è la matrice della slide con l’autovalore doppio (autovalori \(4,1,1\)) meno \(2I\). Togliere \(sI\) abbassa tutti gli autovalori di \(s\), senza toccare gli autovettori. Prova:</p>
<div class="cursori" data-s="5"><label><span>\(s\)</span> <input type="range" data-st="s" min="0" max="5" step="0.5"><output data-out="sv"></output></label></div><div class="uscita" data-s="5" data-out="frase"></div>`,
      uscite: st => ({ sv: it(st.s, 1), frase: `Autovalori ${it(4 - st.s, st.s % 1 ? 1 : 0)}, ${it(1 - st.s, st.s % 1 ? 1 : 0)}, ${it(1 - st.s, st.s % 1 ? 1 : 0)}: ${nome([4 - st.s, 1 - st.s, 1 - st.s])}.` }),
      disegna(P0, st) {
        const al = P0(0), s = st.s, K = S.map((R, i) => R.map((x, j) => i === j ? it(x - s, s % 1 ? 1 : 0) : men(x))), k = P0(1); matrice(K, [8.4, 10], { size: 34, cw: 1.7, rh: 1.4, al: k, nome: P0(5) > .5 && s !== 2 ? 'B =' : 'A =', col: (i, j) => i === j ? C.base : C.dato, evid: (i, j) => i === j && P0(5) > .5 ? C.base : null });
        [['−1 davanti a x_1y_2 e x_2y_1', 9.6], ['+1 davanti a x_1y_3 e x_3y_1', 8], ['−1 davanti a x_2y_3 e x_3y_2', 6.4]].forEach(([t, y], i) => testo(t, [8, y], C.dato, { size: 27, al: al * (1 - k) })); testo('0 davanti a x_iy_i', [8, 11.2], C.base, { size: 27, al: al * (1 - k) });
        const q = P0(2), X = l => 8 + l * 1.35, y = 4.2; seg([1, y], [15, y], C.muted, { al: q, w: 2 }); for (let i = -5; i <= 5; i++) { seg([X(i), y - .12], [X(i), y + .12], C.muted, { al: q, w: 1.4 }); if (i % 2 === 0) scritta(men(i), [X(i), y - .62], C.muted, { ui: true, size: 17, al: q }); } rett(8.05, y - .1, 6.95, .2, C.ris, { al: q, pieno: .5, bordo: false }); rett(1, y - .1, 6.95, .2, C.errore, { al: q, pieno: .5, bordo: false });
        punto([X(4 - s), y], C.due, { al: q, r: 10 }); punto([X(1 - s), y], C.base, { al: q, r: 10 }); punto([X(1 - s), y + .55], C.base, { al: q, r: 10 }); const nm = nome([4 - s, 1 - s, 1 - s]); testo(nm, [8, 1.9], colore(nm), { ui: true, size: 25, al: P0(3) }); testo('autovalori', [2.2, y + .8], C.muted, { ui: true, size: 18, al: q });
      }
    },

/* 17 */ {
      id: 'laboratorio', titolo: 'Laboratorio: costruisci la tua forma', stato: () => ({ a: 2, b: 1, c: 2 }),
      html: String.raw`
<p data-s="0">\(q(x,y)=a\,x^2+2b\,xy+c\,y^2\). Le curve sono i punti con \(\ris{q=1}\) e con \(\errore{q=-1}\); in ocra gli assi degli autovettori.</p>
<div class="cursori" data-s="0"><label><span>\(a\)</span> <input type="range" data-st="a" min="-3" max="3" step="1"><output data-out="a"></output></label><label><span>\(b\)</span> <input type="range" data-st="b" min="-3" max="3" step="1"><output data-out="b"></output></label><label><span>\(c\)</span> <input type="range" data-st="c" min="-3" max="3" step="1"><output data-out="c"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<div data-s="1"><p>Da provare:</p><ol>
<li>parti da \(2,1,2\) e aumenta \(b\): l’ellisse si allunga, per \(b=2\) si spezza in due rette parallele (\(\det=0\)), poi diventa un’iperbole;</li>
<li>metti \(b=0\): gli assi ocra sono quelli cartesiani, non c’è niente da ruotare;</li>
<li>cerca una forma definita negativa: la curva verde sparisce;</li>
<li>qualunque cosa fai, gli assi restano <b>perpendicolari</b>.</li></ol></div>
<div class="box ricorda" data-s="2"><span class="tag">A che cosa serve</span>Sono le <b>coniche</b>. Ruotare gli assi per togliere il termine \(xy\) è esattamente trovare \(Q\) con \(Q^TAQ=D\): è il primo passo della lezione sulle coniche.</div>`,
      uscite: st => { const e = eig(st.a, st.b, st.c), D = st.a * st.c - st.b ** 2; return { m: String.raw`A=${pm([[st.a, st.b], [st.b, st.c]])},\quad\det=${D}`, frase: `Autovalori ${itn(e.l[0])} e ${itn(e.l[1])}: ${nome(e.l)}.` }; },
      disegna(P0, st) {
        const g = piano({ u: 2.2, c: [0, 0] }), al = P0(0), { l, u, z } = eig(st.a, st.b, st.c); g.fondo({ al: al * .8 }); if (Math.abs(l[0] - l[1]) > 1e-9) { g.retta([0, 0], u, C.base, { al: al * .8, w: 2 }); g.retta([0, 0], z, C.base, { al: al * .8, w: 2 }); }
        const pt = (x, y) => som(per(x, u), z, y), livello = (h, col) => { const a = l[0] * h, b = l[1] * h, q = { al, w: 3.4 }, e = 1e-9; if (a > e && b > e) g.curva(t => pt(Math.cos(t) / Math.sqrt(a), Math.sin(t) / Math.sqrt(b)), 0, 2 * Math.PI, col, q); else if (a > e && b < -e || a < -e && b > e) { const s = a > 0, A0 = 1 / Math.sqrt(Math.abs(a)), B0 = 1 / Math.sqrt(Math.abs(b)); [1, -1].forEach(k => g.curva(t => s ? pt(k * A0 * Math.cosh(t), B0 * Math.sinh(t)) : pt(A0 * Math.sinh(t), k * B0 * Math.cosh(t)), -3.4, 3.4, col, q)); } else if (a > e || b > e) [1, -1].forEach(k => g.retta(a > e ? per(k / Math.sqrt(a), u) : per(k / Math.sqrt(b), z), a > e ? z : u, col, { al, w: 3.4 })); };
        livello(1, C.ris); livello(-1, C.errore); if (Math.abs(l[0] - l[1]) > 1e-9) { g.freccia(per(.9, u), C.base, { al, w: 4, testo: 'λ_1', dx: 26, dy: 6 }); g.freccia(per(.9, z), C.base, { al, w: 4, testo: 'λ_2', dx: -26, dy: 6 }); } testo(nome(l), [8, 1.2], colore(nome(l)), { ui: true, size: 24, al });
      }
    },

/* 18 */ {
      id: 'passi', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0">Due famiglie di domande, un solo conto: autovalori e autovettori di una matrice simmetrica.</p>
<p data-s="1"><b>Prima di tutto</b> scrivi “\(A\) è simmetrica, quindi per il teorema spettrale…”. Con un parametro, è la condizione \(A=A^T\).</p>
<p data-s="2"><b>Autovalori</b>, con il controllo di traccia e determinante. Poi una base di ogni autospazio.</p>
<p data-s="3"><b>Gram–Schmidt</b> solo negli autospazi di dimensione almeno \(2\). Poi le norme, \(Q\) e \(D\) con lo stesso ordine.</p>
<p data-s="4"><b>Se è una forma</b>: matrice dai coefficienti; \(\det\ne0\) vuol dire non degenere; il segno dagli autovalori (o dal determinante, se è \(2\times2\)).</p>
<div class="box esame" data-s="5"><span class="tag">Che cosa scrivere sul foglio</span>La verifica \(v_i\cdot v_j=0\) per le tre coppie e una riga \(Av=\lambda v\) per ogni autovettore. Così, se la matrice \(Q\) ha un segno sbagliato, si vede che il metodo era giusto.</div>`,
      disegna(P0) {
        const riga = (k, y, t) => { const a = P0(k); punto([1.2, y], C.base, { al: a, r: 15 }); scritta(String(k), [1.2, y], C.fondo, { ui: true, size: 22, al: a, alone: false }); testo(t, [2.1, y], C.ink, { ui: true, size: 20, al: a, align: 'left' }); }, tx = (s, y, c, k, x = 15.4) => testo(s, [x, y], c, { size: 25, al: P0(k), align: 'right', dritto: true });
        riga(1, 12, 'simmetrica?'); matrice(S, [12.9, 12], { size: 21, cw: 1.1, rh: .8, al: P0(1), col: () => C.dato }); riga(2, 9, 'autovalori, autospazi'); tx('4:  (1, −1, 1)', 9.4, C.due, 2); tx('1:  (1, 1, 0), (−1, 0, 1)', 8.4, C.base, 2);
        riga(3, 6, 'raddrizza e normalizza'); tx('(1, 1, 0), (−1, 1, 2)', 6.4, C.base, 3); tx('norme √2, √6, √3', 5.4, C.muted, 3); riga(4, 3, 'segno della forma'); tx('4, 1, 1  > 0', 3.4, C.ris, 4); tx('definita positiva', 2.4, C.ris, 4); [10.4, 7.4, 4.4].forEach((y, i) => seg([.8, y], [15.4, y], C.linea, { al: P0(i + 2), w: 1.2 }));
      }
    },

/* 19 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> Una forma bilineare ha matrice \(A\) con \(\det(A)=3\). Cambio base con \(\det(P)=2\). Quanto vale il determinante della nuova matrice?</p>
<button data-r="no">3</button><button data-r="no">6</button><button data-r="si">12</button></div>
<p data-s="1">\(\det(P^TAP)=2\cdot3\cdot2=12\). Resterebbe \(3\) per un endomorfismo, con \(P^{-1}AP\).</p>
<div class="domanda" data-s="1"><p><b>2.</b> \(A\) è \(2\times2\) simmetrica con autovalori \(5\) e \(1\), e \((1,2)\) è autovettore di \(5\). Un autovettore di \(1\)?</p>
<button data-r="si">\((2,-1)\)</button><button data-r="no">\((2,1)\)</button><button data-r="no">Non si può sapere senza conoscere \(A\)</button></div>
<p data-s="2">Deve essere perpendicolare a \((1,2)\), e nel piano c’è una sola direzione perpendicolare.</p>
<div class="domanda" data-s="2"><p><b>3.</b> Com’è la forma con matrice \(\begin{pmatrix}1&3\\3&2\end{pmatrix}\)?</p>
<button data-r="no">Definita positiva: i numeri sono tutti positivi</button><button data-r="si">Indefinita</button><button data-r="no">Degenere</button></div>
<p data-s="3">\(\det=2-9=-7\lt0\): i due autovalori hanno segno opposto. Per esempio \(q(1,-1)=1-6+2=-3\), mentre \(q(1,0)=1\).</p>
<div class="domanda" data-s="3"><p><b>4.</b> \(A\) simmetrica: \(V_4=\langle(1,-1,1)\rangle\), \(V_1=\langle(1,1,0),(0,1,1)\rangle\). Come ottieni \(Q\)?</p>
<button data-r="no">Divido i tre vettori per le loro norme</button><button data-r="si">Gram–Schmidt sui due di \(V_1\), poi divido per le norme</button><button data-r="no">Non si può: l’autovalore \(1\) è doppio</button></div>
<p data-s="4">\((1,1,0)\cdot(0,1,1)=1\): vanno raddrizzati fra loro. Con \((1,-1,1)\) sono già perpendicolari tutti e due. L’autovalore doppio non è mai un ostacolo per una simmetrica.</p>`,
      disegna(P0) {
        const al = P0(0), f = P0(3) > .5 ? 3 : P0(2) > .5 ? 2 : P0(1) > .5 ? 1 : 0, e = k => clamp(P0(k) * 2 - 1);
        if (f === 0) { ['P^T', 'A', 'P'].forEach((t, i) => { const x = 4.4 + 3.6 * i, c = i === 1 ? C.dato : C.base; rett(x - 1.3, 7.2, 2.6, 2.4, c, { al, pieno: .15, r: .3 }); testo(t, [x, 8.4], c, { size: 40, al }); testo(['det = ?', 'det = 3', 'det = 2'][i], [x, 6.3], C.muted, { ui: true, size: 21, al }); }); }
        if (f === 1) { const a = e(1), g = piano({ u: 1.9, c: [.4, .8] }); g.fondo({ al: a }); g.retta([0, 0], [1, 2], C.base, { al: a * .6, w: 1.6 }); g.freccia([1, 2], C.base, { al: a, w: 4.4, testo: '(1, 2)', dx: 26 }); testo('autovalore 5', g.p([2.6, 2.3]), C.base, { ui: true, size: 20, al: a }); testo('e l’altro?', g.p([2.4, -1]), C.due, { ui: true, size: 22, al: a }); }
        if (f === 2) { const a = e(2); matrice([[1, 3], [3, 2]], [8, 8], { size: 52, cw: 2.3, rh: 2.1, al: a, col: () => C.dato }); testo('q(x, y) = x^2 + 6xy + 2y^2', [8, 4.2], C.ink, { size: 32, al: a }); }
        if (f === 3) { const a = e(3), g = spazio({ c: [7.6, 6.2], u: 2.5, L: 2.5 }); g.assi({ al: a * .5 }); g.piano(O3, { n }, C.base, { al: a, l: 1.9, testo: 'V_1', dove: [.84, -.84] }); g.freccia(n, C.due, { al: a, w: 4.4, testo: 'V_4', dx: -10 }); g.freccia([1, 1, 0], C.base, { al: a, w: 4.2 }); g.freccia([0, 1, 1], C.base, { al: a, w: 4.2 }); }
      }
    },

/* 20 */ {
      id: 'fine', titolo: 'In tre righe',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Una forma bilineare è \(v^TAw\) e cambia base con \(P^TAP\); un endomorfismo con \(P^{-1}AP\). Con \(P\) ortogonale è la stessa cosa.</li>
<li>\(A\) simmetrica \(\iff\) base ortonormale di autovettori. Autospazi diversi sono già perpendicolari; dentro lo stesso serve Gram–Schmidt.</li>
<li>Il segno di \(g(v,v)\) è scritto negli autovalori: tutti positivi, tutti negativi, oppure misti.</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="euc-spettrale,euc-simmetrica-parametro,euc-forma"></div>`,
      disegna(P0, st, t) {
        const g = piano({ u: 1.9, c: [0, 0] }), al = P0(0), b = 1.35 * Math.sin(t * .5), e = eig(2, b, 1.2); g.fondo({ al: al * .6 }); g.curva(s => app([[2, b], [b, 1.2]], [Math.cos(s), Math.sin(s)]), 0, 2 * Math.PI, C.ris, { al, w: 3.2 }); g.curva(s => [Math.cos(s), Math.sin(s)], 0, 2 * Math.PI, C.dato, { al: al * .6, w: 1.8, dash: [5, 6] }); g.retta([0, 0], e.u, C.base, { al: al * .5, w: 1.4 }); g.retta([0, 0], e.z, C.base, { al: al * .5, w: 1.4 }); g.freccia(per(e.l[0], e.u), C.base, { al, w: 4.2 }); if (Math.abs(e.l[1]) > .05) g.freccia(per(e.l[1], e.z), C.base, { al, w: 4.2 }); g.retto([0, 0], e.u, e.z, C.ink, { al, l: .4 });
      }, vivo: true
    }
    ]
  });
}
