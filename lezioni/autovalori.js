/* Lezione: autovalori, autospazi, diagonalizzazione (capitolo 27 degli appunti). */
{
  const { C, mix, sp, clamp, seg, rett, punto, freccia, testo, scritta, didascalia, grafico, piano, spazio, matrice, aggancia, som, per, app, lung, uni, num } = M;
  const { pm, col, vec, fr, mul, inv, T, det, rg, intero } = G;

  /* esempio guida: f(x,y) = (2y, x+y), autovalori 2 e -1 */
  const A = [[0, 2], [1, 1]], v1 = [1, 1], v2 = [2, -1], H = T([v1, v2]), D = mul(inv(H), mul(A, H)), Hi = inv(H), menoT = (X, t) => X.map((R, i) => R.map((x, j) => x - t * (i === j)));
  const pot = (X, k) => k ? mul(X, pot(X, k - 1)) : X.map((R, i) => R.map((_, j) => +(i === j)));
  /* famiglia 3x3: A_t = (t,1,1; 0,1,0; 1,1,t); l'esempio guida è A_2 (diagonalizzabile), A_0 non lo è */
  const At = t => [[t, 1, 1], [0, 1, 0], [1, 1, t]], B2 = At(2), B0 = At(0), p1 = [-1, 1, 0], p2 = [-1, 0, 1], q3 = [1, 0, 1], H3 = T([p1, p2, q3]);
  /* triangolare con parametro */
  const Ah = h => [[2, 0, 0], [1, 1, 0], [h, 3, 2]];
  /* dagli autovettori alla matrice */
  const Hc = T([[1, 1, 0], [0, 1, 0], [1, 0, 1]]), Dc = [[2, 0, 0], [0, 0, 0], [0, 0, 1]], Ac = mul(Hc, mul(Dc, inv(Hc))), xc = [3, 1, 1];

  const O3 = [0, 0, 0], it = (z, d = 2) => String(+z.toFixed(d)).replace('-', '−').replace('.', ','), itx = (z, d = 2) => String(+z.toFixed(d)).replace('.', '{,}'), LB = piano({ u: 1.7, c: [0, 0] }), AV = piano({ u: 1.55, c: [.6, .4] });
  /* autovalori reali e direzioni di una 2x2 */
  const eig = X => { const m = (X[0][0] + X[1][1]) / 2, q = m * m - det(X); if (q < -1e-9) return []; const r = Math.sqrt(Math.max(0, q)), L = r < 1e-7 ? [m] : [m + r, m - r]; return L.map(l => { const N = menoT(X, l), R = lung(N[0]) >= lung(N[1]) ? N[0] : N[1]; return { l, d: lung(R) < 1e-7 ? null : uni([-R[1], R[0]]) }; }); };
  const allineati = (a, b) => Math.abs(a[0] * b[1] - a[1] * b[0]) < 1e-6;

  LEZIONE({
    id: 'autovalori', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Le direzioni che non girano', dur: { 1: 2.2 },
      html: String.raw`
<p class="lead" data-s="0">Prendo \(f(x,y)=(2y,\;x+y)\), con matrice \(\dato A=${pm(A)}\). Le frecce azzurre sono vettori in tutte le direzioni.</p>
<p data-s="1">Applico \(f\). Quasi tutte le frecce <b>cambiano direzione</b>: per descrivere la funzione così servirebbero infinite informazioni.</p>
<p data-s="2">Due rette però restano dov’erano. Su \(\base{\langle(1,1)\rangle}\) \(f\) raddoppia; su \(\base{\langle(2,-1)\rangle}\) cambia solo il verso. In una base presa da quelle rette, \(f\) è semplicissima: \[\begin{pmatrix}2&0\\0&-1\end{pmatrix}\]</p>
<div class="box spiega" data-s="3"><span class="tag">Che cosa saprai fare</span><ul>
<li>trovare autovalori e autovettori, \(2\times2\) e \(3\times3\);</li>
<li>decidere se una matrice è <b>diagonalizzabile</b>, anche con un parametro;</li>
<li>scrivere \(H\) e \(D\), e controllarle senza calcolare \(H^{-1}\);</li>
<li>calcolare potenze e dire se due matrici sono simili.</li></ul></div>`,
      disegna(P0) {
        const g = piano({ u: 2.35, c: [0, 0] }), al = P0(0), k = P0(1), s = P0(2); g.fondo({ al: al * .8 }); g.curva(t => [Math.cos(t), Math.sin(t)], 0, 2 * Math.PI, C.muted, { al: al * .45, w: 1.4, dash: [4, 6] });
        g.retta([0, 0], v1, C.base, { al: s * .7, w: 2 }); g.retta([0, 0], v2, C.base, { al: s * .7, w: 2 });
        for (let i = 0; i < 20; i++) { const t = i * Math.PI / 10 + .17, u = [Math.cos(t), Math.sin(t)]; g.freccia(u, C.dato, { al: al * (1 - .7 * k), w: 2, punta: 9 }); if (k > 0) { const a = u, b = app(A, u), ta = Math.atan2(a[1], a[0]); let d = Math.atan2(b[1], b[0]) - ta; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; const R = mix(1, lung(b), k), z = ta + d * k; g.freccia([R * Math.cos(z), R * Math.sin(z)], C.ris, { al: k * (1 - .65 * s), w: 2.2, punta: 9 }); } }
        [[v1, 'v_1', 'f(v_1) = 2v_1', 70], [v2, 'v_2', 'f(v_2) = −v_2', -20]].forEach(([v, n, m, dx]) => { g.freccia(uni(v), C.base, { al: s, w: 4.4, testo: n, dx: 14, dy: 16 }); g.freccia(app(A, uni(v)), C.ris, { al: s, w: 3.6, testo: m, dx, dy: dx < 0 ? -26 : 14 }); });
      }
    },

/* 2 */ {
      id: 'autovettore', titolo: 'Autovettori: trovali trascinando', stato: () => ({ v: [2, 0] }),
      html: String.raw`
<p data-s="0">Trascina \(\due v\) finché \(\ris{f(v)}\) cade sulla <b>stessa retta</b>. Ci sono due direzioni da trovare.</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<div class="box def" data-s="1"><span class="tag">Autovettore e autovalore</span>\(v\ne\underline0\) è un <b>autovettore</b> di \(f\) se esiste un numero \(\lambda\) con \[f(v)=\lambda\,v\] \(\lambda\) è il suo <b>autovalore</b>: dice di quanto si allunga la retta di \(v\).</div>
<p data-s="2">Se \(\lambda\gt1\) allunga, se \(0\lt\lambda\lt1\) accorcia, se \(\lambda\lt0\) inverte anche il verso. Se \(\lambda=0\) schiaccia \(v\) nello zero: gli autovettori di \(0\) sono i vettori non nulli del nucleo.</p>
<div class="box ricorda" data-s="3"><span class="tag">Verificare un autovettore</span>Non serve nessun polinomio. Calcolo \(Av\) e guardo se è un <b>multiplo</b> di \(v\): \[${pm(A)}\begin{pmatrix}2\\-1\end{pmatrix}=\begin{pmatrix}-2\\1\end{pmatrix}=-1\begin{pmatrix}2\\-1\end{pmatrix}\] Sì, con \(\lambda=-1\).</div>
<div class="box att" data-s="4"><span class="tag">Tre precisazioni</span><ul><li>\(v=\underline0\) non vale mai: \(f(\underline0)=\lambda\underline0\) per ogni \(\lambda\), non direbbe niente.</li><li>\(\lambda=0\) invece è permesso.</li><li>Se \(v\) è autovettore lo sono anche \(2v\), \(-v\), \(\frac13v\): conta la retta, non il vettore.</li></ul></div>`,
      uscite: st => { const z = app(A, st.v), i = st.v[0] ? 0 : 1; return { m: String.raw`f${vec(st.v)}=${vec(z)}`, frase: allineati(z, st.v) ? `Trovato: è un autovettore, con λ = ${it(z[i] / st.v[i])}.` : 'f(v) punta da un’altra parte: non è un autovettore.' }; },
      maniglie: (P0, st) => [{ p: AV.p(st.v), col: C.due, muovi: q => { const z = aggancia(AV.inv(q)); if (z[0] || z[1]) st.v = [clamp(z[0], -3, 4), clamp(z[1], -3, 3)]; } }],
      disegna(P0, st) {
        const g = AV, al = P0(0), z = app(A, st.v), ok = allineati(z, st.v), s = P0(1); g.fondo({ al }); g.retta([0, 0], st.v, ok ? C.base : C.due, { al: al * (ok ? .9 : .4), w: ok ? 3 : 1.5 }); g.retta([0, 0], v1, C.base, { al: s * .45, w: 1.5, dash: [6, 7] }); g.retta([0, 0], v2, C.base, { al: s * .45, w: 1.5, dash: [6, 7] });
        if (!ok) g.arco([0, 0], st.v, z, C.errore, { al: al * .9, r: 1.1 }); g.freccia(z, C.ris, { al, w: 5, testo: 'f(v)', dx: 14 }); g.freccia(st.v, ok ? C.base : C.due, { al, w: 4, testo: 'v', dx: 12, dy: 20 }); didascalia(ok ? 'stessa retta!' : 'f(v) ha girato', al);
      }
    },

/* 3 */ {
      id: 'polinomio', titolo: 'Da dove viene il polinomio caratteristico', stato: () => ({ t: .5 }),
      html: String.raw`
<p data-s="0">Trascinare va bene nel piano. Per fare i conti riscrivo la condizione: \[Av=\lambda v\iff(A-\lambda I)\,v=\underline0\] Cerco un \(v\ne\underline0\) che \(A-\lambda I\) manda in zero: deve avere un <b>nucleo</b>.</p>
<p data-s="1">Una matrice quadrata ha nucleo non nullo quando <b>schiaccia</b> il piano, cioè quando il determinante è zero. Muovi \(t\) e guarda il parallelogramma \(\dato{A-tI}\):</p>
<div class="cursori" data-s="1"><label><span>\(t\)</span> <input type="range" data-st="t" min="-2" max="3" step="0.1"><output data-out="tv"></output></label></div><div class="uscita" data-s="1"><span data-tex="m"></span></div>
<p data-s="2">Si appiattisce solo per \(t=\base2\) e \(t=\base{-1}\). L’area con segno è un polinomio in \(t\): \[P_A(t)=\det\begin{pmatrix}-t&2\\1&1-t\end{pmatrix}=t^2-t-2\]</p>
<div class="box def" data-s="3"><span class="tag">Polinomio caratteristico</span>\(P_A(t)=\det(A-tI)\), di grado \(n\). Gli autovalori sono <b>le sue radici</b> nel campo in cui lavoro (qui \(\R\)). Quindi sono al più \(n\).</div>
<div class="box ricorda" data-s="4"><span class="tag">Due controlli gratis</span>Se le radici sono tutte reali, contate con le ripetizioni: la loro <b>somma</b> è la traccia (\(2-1=1\)) e il loro <b>prodotto</b> è il determinante (\(2\cdot(-1)=-2\)).</div>`,
      uscite: st => ({ tv: it(st.t, 1), m: String.raw`\det(A-tI)=${itx(st.t * st.t - st.t - 2)}${Math.abs(st.t * st.t - st.t - 2) < 1e-9 ? String.raw`\quad\Rightarrow\ \text{autovalore!}` : ''}` }),
      disegna(P0, st) {
        const g = piano({ in: [.4, 6.2, 15.2, 7.4], u: 1.25, c: [.3, .8] }), al = P0(0), t = st.t, N = menoT(A, t), [a, b] = T(N), k = P0(1), d = t * t - t - 2, ze = Math.abs(d) < 1e-9; g.fondo({ al }); g.griglia(N, { al: al * .8, n: 14, col: ze ? C.base : C.dato });
        g.poligono([[0, 0], a, som(a, b), b], ze ? C.base : d > 0 ? C.ris : C.errore, { al: k, pieno: .28 }); g.freccia(a, C.dato, { al, w: 4 }); g.freccia(b, C.dato, { al, w: 4 }); if (ze) { const v = Math.abs(t - 2) < 1e-6 ? v1 : v2; g.retta([0, 0], v, C.due, { al: k, w: 2.4, dash: [7, 6] }); g.freccia(v, C.due, { al: k, w: 4, testo: 'va in 0', dx: 46, dy: t > 0 ? 16 : -12 }); }
        const h = grafico({ in: [1.4, 1, 13.2, 4.3], x: [-2, 3], y: [-3, 4.5] }), f = z => z * z - z - 2; h.assi({ al: P0(2), ty: false, tx: [-2, -1, 1, 2, 3], griglia: false }); h.curva(f, C.dato, { al: P0(2), fino: P0.lin(2) }); testo('P_A(t) = t^2 − t − 2', [8, 4.9], C.dato, { size: 24, al: P0(2) }); [-1, 2].forEach(z => h.punto(z, 0, C.base, { al: P0(2), r: 7 })); h.punto(t, f(t), ze ? C.base : C.ink, { al: P0(2), r: 6 }); seg(h.p(t, 0), h.p(t, f(t)), d > 0 ? C.ris : C.errore, { al: P0(2), w: 3 });
      }
    },

/* 4 */ {
      id: 'duedue', titolo: 'Il conto 2×2, dall’inizio alla fine',
      html: String.raw`
<p data-s="0"><b>1. Polinomio.</b> Per una \(2\times2\) c’è la scorciatoia: \[P_A(t)=t^2-\tr(A)\,t+\det(A)\] Con \(\dato A=${pm(A)}\): traccia \(1\), determinante \(-2\).</p>
<p data-s="1">\[t^2-t-2=(t-2)(t+1)\] Autovalori \(\base{\lambda_1=2}\) e \(\base{\lambda_2=-1}\).</p>
<p data-s="2"><b>2. Autospazio di \(2\).</b> Tolgo \(2\) dalla diagonale e risolvo: \[A-2I=${pm(menoT(A, 2))}\;\Rightarrow\;x=y\] \[\base{V_2=\langle(1,1)\rangle}\]</p>
<p data-s="3"><b>3. Autospazio di \(-1\).</b> Togliere \(-1\) è aggiungere \(1\): \[A+I=${pm(menoT(A, -1))}\;\Rightarrow\;x=-2y\] \[\base{V_{-1}=\langle(2,-1)\rangle}\]</p>
<div class="box def" data-s="4"><span class="tag">Autospazio</span>\(V_\lambda=\Ker(A-\lambda I)\): tutti gli autovettori di \(\lambda\), più lo zero. È un sottospazio.</div>
<div class="box att" data-s="5"><span class="tag">Un allarme utile</span>Le righe di \(A-\lambda I\) devono essere <b>dipendenti</b>. Se il sistema ti dà solo la soluzione nulla, \(\lambda\) non è un autovalore: hai sbagliato il polinomio. Non andare avanti.</div>`,
      disegna(P0) {
        const al = P0(0), a = P0(1), b = P0(2), c = P0(3), o = { size: 30, cw: 1.4, rh: 1.25 }; matrice(A, [3.6, 11.4], { ...o, al, nome: 'A =', col: () => C.dato, evid: (i, j) => i === j && a < .5 ? C.dato : null }); testo('traccia 1,  det −2', [11.2, 12], C.ink, { size: 27, al, dritto: true }); testo('(t − 2)(t + 1)', [11.2, 10.8], C.base, { size: 29, al: a, dritto: true });
        const g = piano({ in: [.4, .5, 7.2, 8.6], u: 1.3, c: [.4, .2] }); g.fondo({ al }); g.retta([0, 0], v1, C.base, { al: b, w: 2, testo: 'V_2', lato: 1 }); g.freccia(v1, C.base, { al: b, w: 4.4, testo: '(1, 1)', dx: 34, dy: 16 }); g.retta([0, 0], v2, C.base, { al: c, w: 2, testo: 'V_{−1}', verso: -1, lato: -1 }); g.freccia(v2, C.base, { al: c, w: 4.4, testo: '(2, −1)', dy: 26, dx: -16 });
        matrice(menoT(A, 2), [13, 7.2], { ...o, size: 28, al: b, nome: 'A − 2I =', evid: (i, j) => i === j ? C.base : null }); testo('le righe sono multiple', [12.6, 5.3], C.muted, { ui: true, size: 18, al: b }); matrice(menoT(A, -1), [13, 3], { ...o, size: 28, al: c, nome: 'A + I =', evid: (i, j) => i === j ? C.base : null }); testo('anche qui', [12.6, 1.15], C.muted, { ui: true, size: 18, al: c });
      }
    },

/* 5 */ {
      id: 'hd', titolo: 'H e D: la matrice nella base giusta', dur: { 1: 2 },
      html: String.raw`
<p data-s="0">Metto gli autovettori <b>in colonna</b>: \[\base H=\big(v_1\;v_2\big)=${pm(H)}\] È la matrice del cambio di base, quella che nella lezione sul cambio di base si chiamava \(P\).</p>
<p data-s="1">Nella base \((v_1,v_2)\) la matrice di \(f\) è \(H^{-1}AH\). Le sue colonne sono \(f(v_1)=2v_1\) e \(f(v_2)=-v_2\), scritte in quella base: \[H^{-1}AH=\ris D=${pm(D)}\]</p>
<div class="box def" data-s="2"><span class="tag">Diagonalizzabile</span>\(A\) è diagonalizzabile se esiste \(H\) invertibile con \(H^{-1}AH\) diagonale. Equivale a dire: esiste una <b>base di autovettori</b>.</div>
<p data-s="3"><b>Il controllo giusto</b> è \(AH=HD\): niente inversa. Colonna per colonna dice \(Av_j=\lambda_jv_j\). \[${pm(A)}${pm(H)}=${pm(mul(A, H))}=${pm(H)}${pm(D)}\]</p>
<div class="box att" data-s="4"><span class="tag">L’ordine</span>Se in \(H\) metto prima \(v_2\), in \(D\) va prima \(-1\). L’ordine è libero, ma deve essere <b>lo stesso</b> nelle due matrici.</div>
<div class="box ricorda" data-s="5"><span class="tag">H non è unica</span>Ogni colonna si può moltiplicare per una costante \(c\ne0\): resta un autovettore, e \(\det(H)\) si moltiplica per \(c\). Quindi si può avere \(\det(H)\) uguale a qualunque numero non nullo. Qui \(\det(H)=-3\): per averlo \(5\) moltiplico una colonna per \(-\frac53\).</div>`,
      disegna(P0) {
        const g = piano({ in: [.4, 5.6, 15.2, 8], u: 1.25, c: [.6, .4] }), al = P0(0), k = P0(1); g.fondo({ al: al * .8 }); g.griglia(H, { al: al * .9, col: C.base, n: 12 }); g.freccia(mix(v1, app(A, v1), k), C.ris, { al: k, w: 6, testo: '2v_1', dx: 16 }); g.freccia(mix(v2, app(A, v2), k), C.ris, { al: k, w: 4, testo: '−v_2', dx: -10 }); g.freccia(v1, C.base, { al, w: 4, testo: 'v_1', dx: 16, dy: 18 }); g.freccia(v2, C.base, { al, w: 4, testo: 'v_2', dy: 18 });
        const o = { size: 29, cw: 1.3, rh: 1.2 }, y = 3, q = P0(3), w = P0(4), x = i => mix(i ? 1 : 0, i ? 0 : 1, sp(P0.lin(4), .1, .9)); const xa = mix(3.6, 3.3, q); matrice(H, [xa, y], { ...o, al: al * (1 - w), nome: 'H =', col: () => C.base }); matrice(D, [mix(10.6, 8.6, q), y], { ...o, al: k * (1 - w), nome: 'D =', col: (i, j) => i === j ? C.ris : C.muted }); testo('AH = HD', [13.4, y], C.ink, { size: 30, al: q * (1 - w) });
        /* scambio delle colonne: le due matrici cambiano insieme */
        [['H =', H, 4.6, C.base], ['D =', D, 11.4, C.ris]].forEach(([n, X, cx, c]) => { const Q = matrice([['', ''], ['', '']], [cx, y], { ...o, cw: 1.7, al: w, nome: n }); const xs = [Q.cella(0, 0)[0], Q.cella(0, 1)[0]], ys = [Q.riga(0), Q.riga(1)]; [0, 1].forEach(j => { const pos = mix(xs[0], xs[1], x(j)); (n === 'H =' ? [X[0][j], X[1][j]] : [0, 1].map(i => { const l = D[j][j], mia = x(j) > .5 ? 1 : 0; return i === mia ? l : 0; })).forEach((z, i) => testo(it(z), [pos, ys[i]], n === 'D =' && !z ? C.muted : j ? C.due : c, { size: 29, al: w * (n === 'D =' ? Math.abs(2 * x(0) - 1) : 1), ferma: true, dritto: true })); }); });
        testo('stesso ordine nelle due matrici', [8, .95], C.muted, { ui: true, size: 19, al: w });
      }
    },

/* 6 */ {
      id: 'indipendenti', titolo: 'Autovalori diversi, autovettori indipendenti', dur: { 1: 1.8 },
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Enunciato</span>Autovettori relativi ad autovalori <b>a due a due distinti</b> sono linearmente indipendenti.</div>
<p data-s="1"><b>L’idea.</b> \(f\) allunga \(v_1\) e \(v_2\) di fattori diversi, quindi una loro combinazione \(s=v_1+v_2\) cambia direzione. Se però \(s\) fosse \(\underline0\), resterebbe \(\underline0\): i due fattori diversi non lo permettono.</p>
<p data-s="2"><b>Dimostrazione per due.</b> Sia \(a\,v_1+b\,v_2=\underline0\). Applico \(f\): \[a\,\lambda_1v_1+b\,\lambda_2v_2=\underline0\]</p>
<p data-s="3">Moltiplico invece la prima per \(\lambda_2\) e la sottraggo: \(v_2\) sparisce. \[a\,(\lambda_1-\lambda_2)\,v_1=\underline0\]</p>
<p data-s="4">\(\lambda_1\ne\lambda_2\) e \(v_1\ne\underline0\), quindi \(a=0\). Resta \(b\,v_2=\underline0\), quindi \(b=0\). Fine. Con più vettori si ripete lo stesso trucco: ogni volta ne sparisce uno (induzione).</p>
<div class="box ricorda" data-s="5"><span class="tag">La conseguenza più comoda</span>Se \(A\) è \(n\times n\) e ha \(n\) autovalori <b>distinti</b>, ho \(n\) autovettori indipendenti: una base. Quindi \(A\) è <b>diagonalizzabile</b>, senza altri conti. Il viceversa è falso: \(I\) è diagonale e ha un solo autovalore.</div>`,
      disegna(P0) {
        const g = piano({ in: [.4, 5.4, 15.2, 8.2], u: 1.3, c: [1.4, 1.1] }), al = P0(0), k = P0(1), a = mix(v1, app(A, v1), k), b = mix(v2, app(A, v2), k), s = som(a, b); g.fondo({ al: al * .8 }); g.retta([0, 0], v1, C.base, { al: al * .4, w: 1.4 }); g.retta([0, 0], v2, C.due, { al: al * .4, w: 1.4 });
        g.seg(a, s, C.muted, { al, w: 1.8, dash: [6, 6] }); g.seg(b, s, C.muted, { al, w: 1.8, dash: [6, 6] }); g.freccia([3, 0], C.muted, { al: k * .7, w: 2.4, dash: [6, 5], testo: 's' }); if (lung(b) > .05) g.freccia(b, C.due, { al, w: 4.2, testo: k > .5 ? '−v_2' : 'v_2', dy: 8 }); g.freccia(a, C.base, { al, w: 4.2, testo: k > .5 ? '2v_1' : 'v_1' }); g.freccia(s, C.ris, { al, w: 4.4, testo: k > .5 ? 'f(s)' : 's', dx: -14, dy: k > .5 ? 0 : -8 });
        const R = [['a v_1  +  b v_2  =  0', 4.4, P0(2), C.ink], ['a λ_1v_1  +  b λ_2v_2  =  0', 3.2, P0(2), C.ink], ['a (λ_1 − λ_2) v_1  =  0', 1.9, P0(3), C.ris]]; R.forEach(([t, y, q, c]) => testo(t, [mix(8, 6.4, P0(3)), y], c, { size: 28, al: q })); testo('per λ_2', [11.4, 4.4], C.due, { size: 24, al: P0(3) }); testo('sottraggo', [11.9, 1.9], C.muted, { ui: true, size: 18, al: P0(3) * (1 - P0(4)) }); testo('quindi a = 0', [12.2, 1.9], C.ris, { ui: true, size: 21, al: P0(4) });
      }
    },

/* 7 */ {
      id: 'tre', titolo: 'Una 3×3 con un autovalore doppio', ruota: { yaw: .6, pitch: .3 },
      html: String.raw`
<p data-s="0">Stesso metodo, con \[\dato A=${pm(B2)}\]</p>
<p data-s="1"><b>1. Polinomio.</b> Sviluppo dove ci sono più zeri, la seconda riga: \[P_A(t)=(1-t)\begin{vmatrix}2-t&1\\1&2-t\end{vmatrix}\] \[=(1-t)\big((2-t)^2-1\big)=(1-t)^2(3-t)\] Il fattore \(1-t\) si <b>raccoglie</b>: mai moltiplicare tutto e poi cercare le radici di un polinomio di terzo grado.</p>
<p data-s="2"><b>2. Autovalore \(3\).</b> \[A-3I=${pm(menoT(B2, 3))}\] La seconda riga dà \(y=0\), la prima \(x=z\): \(\due{V_3=\langle(1,0,1)\rangle}\).</p>
<p data-s="3"><b>3. Autovalore \(1\), doppio.</b> \[A-I=${pm(menoT(B2, 1))}\] Rango \(1\): resta la sola equazione \(x+y+z=0\), un <b>piano</b>. \[\base{V_1=\langle(-1,1,0),\,(-1,0,1)\rangle}\]</p>
<p data-s="4"><b>4. Base di autovettori.</b> Due dal piano, uno dalla retta: \[H=${pm(H3)},\quad D=\begin{pmatrix}1&0&0\\0&1&0\\0&0&3\end{pmatrix}\]</p>
<div class="box ricorda" data-s="5"><span class="tag">Dentro un autospazio sei libero</span>Ogni vettore del piano \(V_1\) è un autovettore: puoi scegliere qualunque base del piano. Invece la somma di un vettore di \(V_1\) e uno di \(V_3\) <b>non</b> è un autovettore.</div>`,
      disegna(P0) {
        const g = spazio({ c: [7.6, 6.4], u: 2.15, L: 2.5 }), al = P0(0), k = P0(3), q = P0(2); g.assi({ al: al * .8 }); g.piano(O3, { n: [1, 1, 1] }, C.base, { al: k, l: 2, testo: 'V_1', dove: [.84, .84] }); g.retta(O3, q3, C.due, { al: q, l: 3.1, w: 2, testo: 'V_3: per 3' });
        g.freccia(per(1.5, q3), C.ris, { al: q * .9, w: 2.6, dash: [7, 5], testo: '' }); g.freccia(per(.75, q3), C.due, { al: q, w: 4.4, testo: '(1, 0, 1)', dx: -44, dy: 6 }); g.freccia(p1, C.base, { al: k, w: 4.4, testo: '(−1, 1, 0)', dx: 4, dy: -24 }); g.freccia(p2, C.base, { al: k, w: 4.4, testo: '(−1, 0, 1)' });
        testo('V_1: vettori fermi', [11.6, 1.6], C.base, { ui: true, size: 21, al: k }); testo('P_A(t) = (1 − t)^2 (3 − t)', [8, 13], C.ink, { size: 28, al: P0(1) });
      }
    },

/* 8 */ {
      id: 'molteplicita', titolo: 'Le due molteplicità',
      html: String.raw`
<p data-s="0">Nell’esempio \(1\) era radice <b>doppia</b> e l’autospazio aveva dimensione <b>due</b>. Sono due numeri diversi, e non sempre coincidono.</p>
<div class="box def" data-s="1"><span class="tag">Algebrica e geometrica</span><ul>
<li><b>Algebrica</b> \(n_\lambda\): quante volte \(\lambda\) è radice di \(P_A\).</li>
<li><b>Geometrica</b> \(m_\lambda=\dim V_\lambda\): quanti autovettori indipendenti ha. Si calcola con il rango: \[m_\lambda=n-\rg(A-\lambda I)\]</li></ul></div>
<p data-s="2">Vale sempre \[1\le m_\lambda\le n_\lambda\] \(m_\lambda\ge1\) perché se \(\lambda\) è autovalore un autovettore c’è.</p>
<p data-s="3"><b>Perché \(m_\lambda\le n_\lambda\).</b> Prendo una base di \(V_\lambda\), con \(m\) vettori, e la completo a una base di tutto lo spazio. Le prime \(m\) colonne della matrice hanno solo \(\base\lambda\) sulla diagonale.</p>
<p data-s="4">Il determinante a blocchi dà \[P(t)=(\base\lambda-t)^m\cdot\det(B-tI)\] Il fattore \((\lambda-t)\) compare <b>almeno</b> \(m\) volte: \(n_\lambda\ge m\). Fine.</p>
<div class="box ricorda" data-s="5"><span class="tag">Quando non serve calcolare m</span>Se \(\lambda\) è radice <b>semplice</b> (\(n_\lambda=1\)) allora \(m_\lambda=1\) per forza. Il rango va calcolato solo per gli autovalori multipli.</div>`,
      disegna(P0) {
        const al = P0(0), k = P0(1), o = { size: 26, cw: 1.15, rh: 1 }, y = 10.9; matrice(B2, [4, y], { ...o, al, nome: 'A =', col: () => C.dato }); const righe = [['λ', 'n', 'm'], ['1', '2', '2'], ['3', '1', '1']], X = [9.6, 11.6, 13.6]; righe.forEach((R, i) => R.forEach((t, j) => testo(t, [X[j], y + 1.25 - 1.25 * i], i ? [C.base, C.ink, C.ris][j] : C.muted, { size: 28, al: j === 0 ? al : j === 1 ? k : k * clamp(P0.lin(1) * 3 - 2), ferma: true, dritto: i > 0 }))); seg([8.8, y + .62], [14.4, y + .62], C.linea, { al, w: 1.6 }); testo('algebrica', [11.6, y + 2.15], C.muted, { ui: true, size: 18, al: k }); testo('geometrica', [13.8, y + 2.15], C.ris, { ui: true, size: 18, al: k });
        testo('1 ≤ m ≤ n', [8, 7.8], C.ink, { size: 32, al: P0(2) }); const b = P0(3), q = P0(4), x0 = 4.6, y0 = 1.1, L = 5.6, h = 2.3; rett(x0, y0 + L - h, h, h, C.base, { al: b, pieno: .2 }); rett(x0, y0, h, L - h, C.muted, { al: b, pieno: .05 }); rett(x0 + h, y0 + L - h, L - h, h, C.muted, { al: b, pieno: .1 }); rett(x0 + h, y0, L - h, L - h, C.dato, { al: b, pieno: .16 });
        [['λ', .38, 1.92], ['λ', 1.15, 1.15], ['λ', 1.92, .38], ['0', .55, .5], ['0', 1.75, 1.8]].forEach(([t, a, c], i) => testo(t, [x0 + a, y0 + L - h + c], i < 3 ? C.base : C.muted, { size: i < 3 ? 26 : 22, al: b, ferma: true, dritto: i > 2 })); testo('0', [x0 + h / 2, y0 + (L - h) / 2], C.muted, { size: 32, al: b, ferma: true, dritto: true }); testo('∗', [x0 + h + (L - h) / 2, y0 + L - h / 2], C.muted, { size: 30, al: b, ferma: true }); testo('B', [x0 + h + (L - h) / 2, y0 + (L - h) / 2], C.dato, { size: 32, al: b, ferma: true });
        testo('m colonne', [2.8, y0 + L - h / 2], C.base, { ui: true, size: 19, al: b }); testo('(λ − t)^m', [12.7, y0 + L - h / 2], C.base, { size: 28, al: q }); testo('per  det(B − tI)', [13, y0 + (L - h) / 2], C.dato, { size: 24, al: q });
      }
    },

/* 9 */ {
      id: 'decidi', titolo: 'È diagonalizzabile? Due matrici quasi uguali', ruota: { yaw: .45, pitch: .3 },
      html: String.raw`
<p data-s="0">Cambio solo due numeri sulla diagonale: \[\dato A=${pm(B2)},\qquad\due B=${pm(B0)}\] \(\due B\) ha \(P_B(t)=(1-t)(t^2-1)\), autovalori \(1,1,-1\). Anche qui \(1\) è doppio.</p>
<p data-s="1">Per \(\dato A\) sappiamo già: \(\rg(A-I)=1\), quindi \[m_1=3-1=2=n_1\] Ho un piano e una retta: una base di autovettori c’è.</p>
<p data-s="2">Per \(\due B\): \[B-I=${pm(menoT(B0, 1))}\] La prima e la terza riga <b>non</b> sono multiple: rango \(2\), quindi \[m_1=3-2=\errore1\lt2=n_1\]</p>
<p data-s="3">\(V_1=\langle(1,0,1)\rangle\) e \(V_{-1}=\langle(1,0,-1)\rangle\): solo due rette, tutte e due nel piano \(y=0\). Con vettori presi da lì non si genera \(\R^3\). \(\due B\) <b>non è diagonalizzabile</b>.</p>
<div class="box att" data-s="4"><span class="tag">Gli scambi più frequenti</span><ul>
<li>Scrivere il rango al posto di \(m\): \(m=n-\rg\).</li>
<li>Dire “autovalore doppio, quindi non diagonalizzabile”. \(\dato A\) dimostra che non è vero.</li>
<li>Dire “ha tutte le radici reali, quindi sì”. \(\due B\) dimostra che non basta.</li></ul></div>`,
      disegna(P0) {
        const al = P0(0), a = spazio({ c: [4.1, 7.6], u: 1.35, L: 2.3 }), b = spazio({ c: [12, 7.6], u: 1.35, L: 2.3 }), k = P0(1), q = P0(3); seg([8, 1.4], [8, 12.6], C.linea, { al, dash: [5, 6] }); testo('A', [4.1, 12.9], C.dato, { size: 32, al }); testo('B', [12, 12.9], C.due, { size: 32, al });
        a.assi({ al: al * .7 }); a.piano(O3, { n: [1, 1, 1] }, C.base, { al: k, l: 1.7, testo: 'V_1', dove: [.8, .8] }); a.retta(O3, q3, C.due, { al: k, l: 2.5, w: 3, testo: 'V_3' }); b.assi({ al: al * .7 }); b.piano(O3, { n: [0, 1, 0] }, C.muted, { al: q * .7, l: 1.7, pieno: .08, testo: 'y = 0', dove: [.8, -1.2] }); b.retta(O3, [1, 0, 1], C.base, { al: P0(2), l: 2.3, w: 3, testo: 'V_1' }); b.retta(O3, [1, 0, -1], C.due, { al: q, l: 2.3, w: 3, testo: 'V_{−1}' });
        testo('m = 2, n = 2', [4.1, 2.9], C.ris, { size: 26, al: k, dritto: true }); testo('m = 1, n = 2', [12, 2.9], C.errore, { size: 26, al: P0(2), dritto: true }); testo('piano + retta', [4.1, 1.9], C.ris, { ui: true, size: 20, al: k }); testo('due rette sole', [12, 1.9], C.errore, { ui: true, size: 20, al: q });
      }
    },

/* 10 */ {
      id: 'criterio', titolo: 'Il criterio, e i due modi di fallire', stato: () => ({ s: 1 }),
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Criterio di diagonalizzabilità</span>\(A\) è diagonalizzabile se e solo se valgono <b>tutte e due</b>:<ol><li>\(P_A(t)\) ha tutte le radici nel campo (qui \(\R\));</li><li>\(m_\lambda=n_\lambda\) per ogni autovalore.</li></ol></div>
<p data-s="1">Guarda i due modi di fallire in \(A_s=\begin{pmatrix}1&1\\s&1\end{pmatrix}\), con \(P(t)=(1-t)^2-s\). Muovi \(s\):</p>
<div class="cursori" data-s="1"><label><span>\(s\)</span> <input type="range" data-st="s" min="-2" max="3" step="0.25"><output data-out="sv"></output></label></div><div class="uscita" data-s="1" data-out="frase"></div>
<p data-s="2">\(s\gt0\): due rette, si diagonalizza. \(s=0\): le due rette si <b>fondono</b> in una, \(m_1=1\lt2\): fallisce la 2. \(s\lt0\): nessuna direzione resta ferma, \(f\) gira tutto: fallisce la 1.</p>
<p data-s="3"><b>Perché vale il criterio.</b> Autospazi diversi sono in somma diretta: unendo le loro basi ho \(\sum m_\lambda\) vettori indipendenti. Sono una base se e solo se \(\sum m_\lambda=n\). Ma \[\textstyle\sum m_\lambda\le\sum n_\lambda\le n\] e c’è l’uguale solo se \(m_\lambda=n_\lambda\) sempre e le radici ci sono tutte.</p>
<div class="box spiega" data-s="4"><span class="tag">Dipende dal campo</span>\(\begin{pmatrix}0&-1\\1&0\end{pmatrix}\) è la rotazione di \(90^\circ\): \(P(t)=t^2+1\). Su \(\R\) non ha autovalori; su \(\C\) ha \(i\) e \(-i\), ed è diagonalizzabile.</div>`,
      uscite: st => { const s = st.s, r = Math.sqrt(Math.abs(s)); return { sv: it(s), frase: s > 0 ? `Autovalori ${it(1 + r)} e ${it(1 - r)}: distinti, diagonalizzabile.` : s === 0 ? 'Autovalore 1 doppio, una sola retta: non diagonalizzabile.' : 'Nessun autovalore reale: non diagonalizzabile su R.' }; },
      disegna(P0, st) {
        const g = piano({ u: 1.9, c: [0, 0] }), al = P0(0), s = st.s, X = [[1, 1], [s, 1]], E = eig(X); g.fondo({ al: al * .8 }); for (let i = 0; i < 16; i++) { const t = i * Math.PI / 8, u = [Math.cos(t), Math.sin(t)], z = app(X, u); g.freccia(u, C.dato, { al: al * .45, w: 1.8, punta: 8 }); g.seg(u, z, C.muted, { al: al * .4, w: 1.2, dash: [3, 5] }); g.punto(z, C.ris, { al: al * .85, r: 4 }); }
        g.curva(t => app(X, [Math.cos(t), Math.sin(t)]), 0, 2 * Math.PI, C.ris, { al: al * .8, w: 2 }); E.forEach((e, i) => { g.retta([0, 0], e.d, C.base, { al, w: 3.2 }); testo('λ = ' + it(e.l), g.p(((d, k) => som(per(k * 2.65, d), per(-k * .5, [-d[1], d[0]])))(e.d[0] < 0 ? per(-1, e.d) : e.d, i ? -1 : 1)), C.base, { size: 22, al }); }); const t = s > 0 ? ['due rette: sì', C.ris] : s === 0 ? ['una retta sola: no', C.errore] : ['nessuna retta: no', C.errore]; testo(t[0], [8, 1.2], t[1], { ui: true, size: 24, al });
      }
    },

/* 11 */ {
      id: 'parametro', titolo: 'Per quali h? Guarda solo l’autovalore doppio', stato: () => ({ h: 0 }),
      html: String.raw`
<p data-s="0">Al variare di \(h\) sia \[A_h=\begin{pmatrix}2&0&0\\1&1&0\\h&3&2\end{pmatrix}\] Per quali \(h\) è diagonalizzabile?</p>
<p data-s="1"><b>1. Autovalori.</b> È <b>triangolare</b>: sono i numeri sulla diagonale, \(2,1,2\). Non dipendono da \(h\). L’autovalore \(1\) è semplice, non dà problemi. Conta solo \(\base2\), con \(n_2=2\).</p>
<p data-s="2"><b>2. Che cosa serve.</b> \(m_2=2\), cioè \(\rg(A_h-2I)=3-2=1\): \[A_h-2I=\begin{pmatrix}0&0&0\\1&-1&0\\h&3&0\end{pmatrix}\] La terza riga deve essere <b>multipla</b> della seconda. Muovi \(h\):</p>
<div class="cursori" data-s="2"><label><span>\(h\)</span> <input type="range" data-st="h" min="-5" max="2" step="1"><output data-out="h"></output></label></div><div class="uscita" data-s="2"><span data-tex="m"></span></div>
<p data-s="3"><b>3. La condizione.</b> Due righe sono proporzionali quando il minore si annulla: \[1\cdot3-(-1)\cdot h=0\iff\ris{h=-3}\]</p>
<p data-s="4"><b>4. \(H\) e \(D\) per \(h=-3\).</b> \(V_2\): resta \(x=y\), quindi \((1,1,0)\) e \((0,0,1)\). \(V_1\): \(x=0\), \(z=-3y\), quindi \((0,1,-3)\). \[H=\begin{pmatrix}1&0&0\\1&0&1\\0&1&-3\end{pmatrix},\quad D=\begin{pmatrix}2&0&0\\0&2&0\\0&0&1\end{pmatrix}\]</p>
<div class="box att" data-s="5"><span class="tag">La z libera non basta</span>In \(A_h-2I\) la terza colonna è nulla, quindi \((0,0,1)\) è un autovettore per ogni \(h\). Ma ne serve un <b>secondo</b>, e c’è solo per \(h=-3\). Per esempio con \(h=0\): \(V_2=\langle(0,0,1)\rangle\) e basta.</div>`,
      uscite: st => ({ m: String.raw`\rg(A_h-2I)=${rg(menoT(Ah(st.h), 2))}\;\Rightarrow\;m_2=${3 - rg(menoT(Ah(st.h), 2))}${st.h === -3 ? String.raw`\quad\ris{\text{sì}}` : String.raw`\quad\errore{\text{no}}`}` }),
      disegna(P0, st) {
        const al = P0(0), h = st.h, k = P0(2), ok = h === -3, N = [[2, 0, 0], [1, 1, 0], ['h', 3, 2]], o = { size: 33, cw: 1.6, rh: 1.35 }; matrice(N, [8.6, 9], { ...o, al: 1 - k > .02 ? al * (1 - k) : 0, nome: 'A_h =', col: (i, j) => i === j ? C.base : C.dato, evid: (i, j) => i === j && P0(1) > .5 ? C.base : null }); testo('triangolare: gli autovalori sono sulla diagonale', [8, 5.7], C.base, { ui: true, size: 21, al: P0(1) * (1 - k) });
        matrice([[0, 0, 0], [1, -1, 0], [h, 3, 0]], [9, 11.1], { ...o, size: 29, rh: 1.15, al: k, nome: 'A_h − 2I =', col: i => i === 1 ? C.dato : i === 2 ? C.due : C.muted, evid: (i, j) => i === 2 && j < 2 ? (ok ? C.ris : C.errore) : null });
        const g = piano({ in: [.8, 1.7, 14.4, 6.7], u: 1.05, c: [-.6, 1] }); g.fondo({ al: k, nomi: ['x', 'y'] }); g.retta([0, 0], [1, -1], C.dato, { al: k * .6, w: 1.6, dash: [6, 6] }); g.freccia([h, 3], C.due, { al: k, w: 4.2, testo: `(${it(h)}, 3)`, dx: -30, dy: -4 }); g.freccia([1, -1], C.dato, { al: k, w: 4.2, testo: '(1, −1)', dx: 46, dy: -8 }); testo(ok ? 'righe allineate: rango 1' : 'righe non allineate: rango 2', [8, 1], ok ? C.ris : C.errore, { ui: true, size: 21, al: k });
      }
    },

/* 12 */ {
      id: 'parametro2', titolo: 'Quando anche gli autovalori dipendono da t', stato: () => ({ t: 1 }),
      html: String.raw`
<p data-s="0">Ora sia \[A_t=\begin{pmatrix}t&1&1\\0&1&0\\1&1&t\end{pmatrix}\] Per quali \(t\in\R\) <b>non</b> è diagonalizzabile? (Uso \(\lambda\) per la variabile del polinomio, perché \(t\) è già occupata.)</p>
<p data-s="1"><b>1. Autovalori.</b> Laplace sulla seconda riga: \[(1-\lambda)\big((t-\lambda)^2-1\big)\] \[\lambda=1,\qquad\lambda=t-1,\qquad\lambda=t+1\] Sul grafico sono tre rette al variare di \(t\).</p>
<div class="cursori" data-s="1"><label><span>\(t\)</span> <input type="range" data-st="t" min="-1" max="3" step="0.5"><output data-out="tv"></output></label></div><div class="uscita" data-s="1" data-out="frase"></div>
<p data-s="2"><b>2. Dove si incontrano?</b> \(t-1\) e \(t+1\) mai. Uno dei due vale \(1\) per \(\base{t=2}\) e per \(\base{t=0}\). Per <b>tutti gli altri</b> \(t\) gli autovalori sono distinti: diagonalizzabile, finito.</p>
<p data-s="3"><b>3. I due casi speciali</b>, uno alla volta, con il rango: \[A_2-I=${pm(menoT(B2, 1))}\ \text{rango }1,\ \ris{m_1=2}\] \[A_0-I=${pm(menoT(B0, 1))}\ \text{rango }2,\ \errore{m_1=1}\]</p>
<p data-s="4"><b>Risposta:</b> \(A_t\) non è diagonalizzabile solo per \(\errore{t=0}\).</p>
<div class="box esame" data-s="5"><span class="tag">All’esame</span>L’errore che costa di più è fermarsi al passo 2 e rispondere “\(t=0\) e \(t=2\)”. Due autovalori uguali sono solo un <b>sospetto</b>: decide il rango. E i casi speciali si controllano tutti, non solo il primo.</div>`,
      uscite: st => { const t = st.t, r = rg(menoT(At(t), 1)); return { tv: it(t), frase: `Autovalori 1, ${it(t - 1)}, ${it(t + 1)}: ${t === 0 || t === 2 ? `1 è doppio e m₁ = ${3 - r}, ${r === 1 ? 'diagonalizzabile' : 'NON diagonalizzabile'}` : 'distinti, diagonalizzabile'}.` }; },
      disegna(P0, st) {
        const h = grafico({ in: [1.6, 1.5, 12.8, 11.2], x: [-1.4, 3.4], y: [-2.8, 4.8] }), al = P0(0), k = P0(1), t = st.t, l = P0.lin(1); h.assi({ al, tx: [-1, 1, 2, 3], ty: [-2, -1, 1, 2, 3, 4], griglia: true, assey: true }); testo('t', [14.9, h.Y(0)], C.ink, { size: 24, al }); testo('autovalori', [2.6, 13.2], C.ink, { ui: true, size: 18, al });
        h.curva(() => 1, C.dato, { al: k, fino: l, w: 3.2 }); h.curva(z => z - 1, C.base, { al: k, fino: l, w: 3.2 }); h.curva(z => z + 1, C.due, { al: k, fino: l, w: 3.2 }); testo('λ = 1', h.p(3.05, 1.35), C.dato, { size: 24, al: k }); testo('t + 1', h.p(2.35, 3.85), C.due, { size: 24, al: k }); testo('t − 1', h.p(3.1, 2.75), C.base, { size: 24, al: k });
        seg(h.p(t, -2.8), h.p(t, 4.6), C.ink, { al: k * .7, w: 1.8, dash: [5, 6] }); [[1, C.dato], [t - 1, C.base], [t + 1, C.due]].forEach(([y, c]) => h.punto(t, y, c, { al: k, r: 7 }));
        const q = P0(2), z = P0(3); [[0, z > .5 ? C.errore : C.ink, 'no'], [2, z > .5 ? C.ris : C.ink, 'sì']].forEach(([a, c, s]) => { const p = h.p(a, 1); M.cerchio(p, .5, c, { al: q, w: 3 }); testo(s, som(p, [.75, -.75]), c, { ui: true, size: 26, al: z }); });
      }
    },

/* 13 */ {
      id: 'vettore', titolo: 'Quando un vettore è un autovettore', ruota: { yaw: .6, pitch: .3 }, stato: () => ({ t: 2 }),
      html: String.raw`
<p data-s="0">Riprendo \(\dato A=${pm(B2)}\) e chiedo: per quali \(t\) il vettore \[\due{v_t}=(t,\;1-t,\;1)\] è un suo autovettore?</p>
<div class="cursori" data-s="0"><label><span>\(t\)</span> <input type="range" data-st="t" min="-1" max="3" step="0.5"><output data-out="tv"></output></label></div><div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1"><b>1.</b> Calcolo \(A\,v_t\), senza cercare gli autovalori: \[A\,v_t=\begin{pmatrix}2t+(1-t)+1\\1-t\\t+(1-t)+2\end{pmatrix}=\ris{\begin{pmatrix}t+2\\1-t\\3\end{pmatrix}}\]</p>
<p data-s="2"><b>2.</b> Impongo \(A\,v_t=\lambda v_t\) e comincio dalla componente <b>più semplice</b>, quella senza \(t\): la terza dice \(3=\lambda\cdot1\), quindi \(\base{\lambda=3}\).</p>
<p data-s="3"><b>3.</b> Con \(\lambda=3\) la seconda diventa \(1-t=3(1-t)\), cioè \(\ris{t=1}\). La prima deve essere d’accordo: \(t+2=3t\), ancora \(t=1\). \[v_1=(1,0,1),\qquad A\,v_1=(3,0,3)\]</p>
<div class="box att" data-s="4"><span class="tag">Devono tornare tutte</span>Se due componenti dessero valori diversi di \(t\), la risposta sarebbe “per nessun \(t\)”. E se una componente si annulla non dividere: scrivi l’equazione e risolvila.</div>
<div class="box spiega" data-s="5"><span class="tag">L’altra strada</span>Conosco già gli autospazi: \(V_1:\,x+y+z=0\) e \(V_3=\langle(1,0,1)\rangle\). La somma delle componenti di \(v_t\) è sempre \(2\), quindi non sta mai in \(V_1\). Sta in \(V_3\) solo se \(1-t=0\).</div>`,
      uscite: st => { const v = [st.t, 1 - st.t, 1]; return { tv: it(st.t), m: String.raw`\due{v_t}=${vec(v)},\quad\ris{A\,v_t=${vec(app(B2, v))}}` }; },
      disegna(P0, st) {
        const g = spazio({ c: [7.4, 4.6], u: 1.75, L: 3.4 }), al = P0(0), t = st.t, v = [t, 1 - t, 1], z = app(B2, v), ok = t === 1; g.assi({ al: al * .7 }); g.piano(O3, { n: [1, 1, 1] }, C.muted, { al: P0(5) * .8, l: 1.9, testo: 'V_1', dove: [.84, .84] }); g.retta(O3, q3, C.base, { al: al * (ok ? 1 : .55), l: 4.4, w: ok ? 3 : 1.6, testo: 'V_3' }); g.seg([-1, 2, 1], [3, -2, 1], C.due, { al: al * .6, w: 1.8, dash: [6, 6] });
        g.freccia(z, C.ris, { al, w: 4.4, testo: 'Av', dx: ok ? 48 : 12, dy: ok ? 6 : 0 }); g.freccia(v, C.due, { al, w: 4.4, testo: 'v_t', dx: ok ? -24 : 6, dy: ok ? -6 : 22 }); testo(ok ? 'allineati: autovettore, λ = 3' : 'direzioni diverse', [8, 13], ok ? C.ris : C.errore, { ui: true, size: 23, al });
      }
    },

/* 14 */ {
      id: 'costruisci', titolo: 'Al contrario: dagli autovettori alla matrice',
      html: String.raw`
<p data-s="0">Di un endomorfismo di \(\R^3\) conosco solo gli autovettori \[\base{v_1}=(1,1,0),\;\base{v_2}=(0,1,0),\;\base{v_3}=(1,0,1)\] con autovalori \(2,\,0,\,1\). Che matrice ha nella base canonica?</p>
<p data-s="1">So \(H\) e \(D\), e so che \(D=H^{-1}AH\). Ricavo \(A\): \[\dato A=\base H\,D\,\base H^{-1}\]</p>
<p data-s="2">L’inversa: \(\base H^{-1}=${pm(inv(Hc))}\). Moltiplicare per \(D\) a destra è facile: moltiplica le <b>colonne</b> di \(H\) per \(2,0,1\).</p>
<p data-s="3">\[\dato A=${pm(mul(Hc, Dc))}${pm(inv(Hc))}=${pm(Ac)}\] Controllo: traccia \(2+0+1=3\).</p>
<p data-s="4"><b>Calcolare \(f^3(3,1,1)\).</b> Senza potenze di matrici: scrivo il vettore con gli autovettori, \[(3,1,1)=2v_1-v_2+v_3\] e su ognuno \(f^3\) moltiplica per \(\lambda^3\): \[2\cdot8\,v_1-0\,v_2+1\,v_3=\ris{(17,16,1)}\]</p>
<div class="box ricorda" data-s="5"><span class="tag">Rango e nucleo, a occhio</span>\(\Ker f\) è l’autospazio di \(0\): qui \(\langle v_2\rangle\). Per una matrice diagonalizzabile il rango è il numero di autovalori <b>non nulli</b>, contati con le ripetizioni: qui \(2\).</div>
<div class="box att" data-s="5"><span class="tag">Attento al verso</span>\(H^{-1}DH\) è un’altra matrice. A destra di \(A\) ci va ciò che legge le coordinate canoniche, cioè \(H^{-1}\).</div>`,
      disegna(P0) {
        const o = { size: 25, cw: 1, rh: 1 }, al = P0(0), y = 11, a = P0(1), k = P0(2), q = P0(3), x4 = P0(4); const Q = matrice(Hc, [3, y], { ...o, al, col: () => C.base }); testo('H', [3, y + 2.1], C.base, { size: 27, al }); matrice(Dc, [7.7, y], { ...o, al, col: (i, j) => i === j ? C.ris : C.muted }); testo('D', [7.7, y + 2.1], C.ris, { size: 27, al }); matrice(inv(Hc), [12.6, y], { ...o, al: k, col: () => C.base }); testo('H^{−1}', [12.6, y + 2.1], C.base, { size: 27, al: a }); rett(10.9, y - 1.5, 3.4, 3, C.base, { al: a * (1 - k), pieno: .08, r: .2 });
        ['v_1', 'v_2', 'v_3'].forEach((t, j) => testo(t, [Q.cella(0, j)[0], Q.y0 - .5], C.base, { size: 20, al: al * (1 - a) }));
        matrice(Ac, [7.7, 6.6], { ...o, size: 28, cw: 1.25, rh: 1.1, al: q, nome: 'A =', col: () => C.dato });
        const R = [['2 v_1', '× 2^3 = 8', '16 v_1'], ['−v_2', '× 0', '0'], ['v_3', '× 1', 'v_3']]; R.forEach((r, i) => { const yy = 3.9 - i * 1.15, d = clamp(P0.lin(4) * 3 - i * .6); testo(r[0], [3.4, yy], C.base, { size: 26, al: x4 }); freccia([4.8, yy], [10, yy], C.ris, { al: x4 * d, w: 2 }); testo(r[1], [7.4, yy + .42], C.ris, { size: 21, al: x4 * d, dritto: true }); testo(r[2], [11.2, yy], C.ink, { size: 26, al: x4 * d }); });
      }
    },

/* 15 */ {
      id: 'potenze', titolo: 'Potenze di una matrice', stato: () => ({ k: 3 }),
      html: String.raw`
<p data-s="0">Quanto fa \(\dato A^5\), con \(\dato A=${pm(A)}\)? Quattro prodotti di matrici, oppure una riga. Da \(A=HDH^{-1}\): \[A^2=HD\,\underbrace{H^{-1}H}_{I}\,DH^{-1}=HD^2H^{-1}\]</p>
<div class="box def" data-s="1"><span class="tag">Potenze</span>\[A^k=H\,D^k\,H^{-1}\] e \(D^k\) si calcola elevando i numeri sulla diagonale.</div>
<p data-s="2">\(D^5=\begin{pmatrix}32&0\\0&-1\end{pmatrix}\), quindi \[A^5=${pm(H)}\begin{pmatrix}32&0\\0&-1\end{pmatrix}\cdot\tfrac13\begin{pmatrix}1&2\\1&-1\end{pmatrix}\] \[=\tfrac13\begin{pmatrix}32&-2\\32&1\end{pmatrix}\begin{pmatrix}1&2\\1&-1\end{pmatrix}=\ris{${pm(pot(A, 5))}}\] Controllo: traccia \(32-1=31\).</p>
<p data-s="3"><b>Che cosa succede ripetendo \(f\)?</b> Parto da \(x=(3,0)=v_1+v_2\). Dopo \(k\) volte ho \(2^kv_1+(-1)^kv_2\). Muovi \(k\): per restare nella figura divido per \(2^k\).</p>
<div class="cursori" data-s="3"><label><span>\(k\)</span> <input type="range" data-st="k" min="0" max="8" step="1"><output data-out="k"></output></label></div><div class="uscita" data-s="3"><span data-tex="m"></span></div>
<div class="box spiega" data-s="4"><span class="tag">Vince l’autovalore più grande</span>La direzione di \(A^kx\) si avvicina a quella di \(v_1\), l’autovettore con \(|\lambda|\) più grande. Per questo gli autovalori dicono come evolve un sistema nel tempo.</div>`,
      uscite: st => ({ m: String.raw`A^{${st.k}}\,(3,0)^T=${vec(app(pot(A, st.k), [3, 0]))}` }),
      disegna(P0, st) {
        const B = (t, x, y, c, a, l = 1.5) => { rett(x - l / 2, y - .68, l, 1.36, c, { al: a, pieno: .16, r: .22 }); testo(t, [x, y], c, { size: 26, al: a }); }, al = P0(0), q = P0(3), y = mix(9.4, 12.5, q), s = sp(P0.lin(1), .1, .8); testo('A^2 =', [1.4, y], C.dato, { size: 27, al });
        const X = [['H', 3.2], ['D', 5], ['H^{−1}', 6.8], ['H', 8.6], ['D', 10.4], ['H^{−1}', 12.2]]; X.forEach(([t, x], i) => { const m = i === 2 || i === 3; B(t, m ? mix(x, 7.7, s) : i < 2 ? x + 1.5 * s : x - 1.5 * s, y, m ? C.muted : t === 'D' ? C.ris : C.base, al * (m ? 1 - s : 1)); });
        const z = P0(2) * (1 - q), o = { size: 32, cw: 1.7, rh: 1.4 }; matrice([[2, 0], [0, -1]], [4, 4.9], { ...o, al: z, nome: 'D =', col: (i, j) => i === j ? C.ris : C.muted }); freccia([6.2, 4.9], [8.4, 4.9], C.ink, { al: z }); testo('alla quinta', [7.3, 5.5], C.muted, { ui: true, size: 18, al: z }); matrice([[32, 0], [0, -1]], [11.7, 4.9], { ...o, al: z, nome: 'D^5 =', col: (i, j) => i === j ? C.ris : C.muted });
        const g = piano({ in: [.4, .5, 15.2, 10.7], u: 2.5, c: [1.5, .2] }), k = st.k, pt = i => som(v1, v2, (-.5) ** i); g.fondo({ al: q }); g.retta([0, 0], v1, C.base, { al: q, w: 2.4, testo: 'V_2' }); for (let i = 0; i < k; i++) { g.seg(pt(i), pt(i + 1), C.muted, { al: q * .7, w: 1.6, dash: [4, 5] }); g.punto(pt(i), C.muted, { al: q, r: 4 }); } g.freccia(v1, C.base, { al: q, w: 3.6, testo: 'v_1', dx: -2, dy: 44 }); g.freccia(pt(k), C.ris, { al: q, w: 4.4, testo: k ? `A^${k}x : 2^${k}` : 'x', dx: !k ? 10 : k % 2 ? -62 : 50, dy: !k ? 24 : k % 2 ? 22 : 6 });
      }
    },

/* 16 */ {
      id: 'simili', titolo: 'Due matrici sono simili?',
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Matrici simili</span>\(A\) e \(B\) sono simili se \(B=P^{-1}AP\) per qualche \(P\) invertibile: sono la <b>stessa funzione</b> in due basi diverse.</div>
<p data-s="1">Allora hanno lo stesso polinomio caratteristico, perché \[P^{-1}AP-tI=P^{-1}(A-tI)P\] e per Binet i determinanti di \(P^{-1}\) e \(P\) si compensano. Quindi stessi autovalori, traccia, determinante, rango, e stesse \(m_\lambda\). Basta <b>una</b> differenza per dire no.</p>
<p data-s="2"><b>Prima prova.</b> Confronto \(\dato A\) (autovalori \(1,1,3\), con \(m_1=2\)) con \(B_1\). Ha autovalori \(2,2,1\): <b>no</b>, anche se la traccia è \(5\) per tutte e due.</p>
<p data-s="3"><b>Seconda.</b> \(B_2\) ha autovalori \(1,1,3\) come \(\dato A\). Ma \(\rg(B_2-I)=2\), quindi \(m_1=1\): \(B_2\) non è diagonalizzabile e \(\dato A\) sì. <b>No</b>.</p>
<p data-s="4"><b>Terza.</b> \(B_3\): autovalori \(1,1,3\) e \(\rg(B_3-I)=1\), quindi \(m_1=2\). Sono <b>tutte e due diagonalizzabili</b> con gli stessi autovalori: <b>sì</b>.</p>
<div class="box spiega" data-s="5"><span class="tag">Perché basta, e chi è P</span>Se \(H^{-1}AH=D\) e \(K^{-1}BK=D\), allora \(H^{-1}AH=K^{-1}BK\), da cui \[B=(HK^{-1})^{-1}A\,(HK^{-1})\] cioè \(P=HK^{-1}\): passo da \(A\) a \(D\), e da \(D\) a \(B\).</div>
<div class="box att" data-s="6"><span class="tag">In che ordine controllare</span>Traccia e determinante (veloci, ma servono solo a dire no); poi gli autovalori; poi le molteplicità geometriche dei multipli. Stesso \(P_A\) da solo <b>non</b> dimostra che sono simili.</div>`,
      disegna(P0) {
        const al = P0(0), o = { size: 24, cw: 1, rh: .95 }, q = P0(1); matrice(B2, [mix(8, 3.5, q), 11], { ...o, al, nome: 'A =', col: () => C.dato }); testo('autovalori 1, 1, 3', [10.6, 11.6], C.dato, { size: 25, al: q, dritto: true }); testo('m_1 = 2', [10.6, 10.5], C.dato, { size: 25, al: q });
        const X = [[[[2, 1, 0], [0, 2, 0], [0, 0, 1]], 'B_1', '2, 2, 1', 0, 'no', 2], [[[1, 2, 0], [0, 1, 0], [0, 0, 3]], 'B_2', '1, 1, 3', 1, 'no', 3], [[[3, 1, 2], [0, 1, 0], [0, 0, 1]], 'B_3', '1, 1, 3', 2, 'sì', 4]]; X.forEach(([Z, n, l, m, e, k], i) => { const x = 2.9 + 5.1 * i, a = P0(k), c = e === 'sì' ? C.ris : C.errore; matrice(Z, [x, 6.4], { ...o, al: a }); testo(n, [x, 8.35], C.ink, { size: 24, al: a }); testo(l, [x, 4.15], i ? C.ris : C.errore, { size: 25, al: a, dritto: true }); if (i) testo('m_1 = ' + m, [x, 3.1], m === 2 ? C.ris : C.errore, { size: 24, al: a }); testo(e, [x, 1.7], c, { ui: true, size: 32, al: a }); });
        seg([.8, 9.1], [15.2, 9.1], C.linea, { al: q, w: 1.2 });
      }
    },

/* 17 */ {
      id: 'laboratorio', titolo: 'Laboratorio: costruisci la matrice', stato: () => ({ a: [0, 1], b: [2, 1], v: [1, -1] }),
      html: String.raw`
<p data-s="0">Le due maniglie azzurre sono \(\dato{f(e_1)}\) e \(\dato{f(e_2)}\), cioè le colonne di \(A\). La magenta è un vettore di prova. In ocra le rette di autovettori, se ci sono.</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div><div class="uscita" data-s="0" data-out="prova"></div>
<div data-s="1"><p>Prova a ottenere:</p><ol>
<li>una matrice <b>senza</b> autovettori reali. Suggerimento: una rotazione, colonne \((0,1)\) e \((-1,0)\);</li>
<li>una con <b>una sola</b> retta: colonne \((1,0)\) e \((1,1)\);</li>
<li>una in cui <b>tutti</b> i vettori sono autovettori: colonne \((2,0)\) e \((0,2)\);</li>
<li>una con autovalore \(0\): le due colonne allineate, e una retta che finisce tutta nello zero;</li>
<li>rette ocra perpendicolari: scegli una matrice <b>simmetrica</b>.</li></ol></div>
<div class="box ricorda" data-s="2"><span class="tag">Che cosa osservare</span>Quando \(\due v\) sta su una retta ocra, \(\ris{f(v)}\) resta su quella retta. Appena esce, \(f(v)\) gira.</div>`,
      uscite: st => { const X = T([st.a, st.b]), E = eig(X), z = app(X, st.v), D0 = det(X), tr = X[0][0] + X[1][1], i = st.v[0] ? 0 : 1; return { m: String.raw`A=${pm(X)},\quad P_A=${G.pol([1, -tr, D0], ['t^2', 't', ''])}`, frase: !E.length ? 'Nessun autovalore reale: non diagonalizzabile su R.' : E.length === 2 ? `Autovalori ${it(E[0].l)} e ${it(E[1].l)}: diagonalizzabile.` : E[0].d ? `Autovalore ${it(E[0].l)} doppio, una sola retta: non diagonalizzabile.` : `Autovalore ${it(E[0].l)} doppio, tutto il piano: è già diagonale.`, prova: allineati(z, st.v) ? `v è un autovettore, λ = ${it(z[i] / st.v[i])}.` : 'v non è un autovettore.' }; },
      maniglie: (P0, st) => ['a', 'b', 'v'].map(k => ({ p: LB.p(st[k]), col: k === 'v' ? C.due : C.dato, muovi: q => { const z = aggancia(LB.inv(q)), w = [clamp(z[0], -4, 4), clamp(z[1], -3, 3)]; if (k !== 'v' || w[0] || w[1]) st[k] = w; } })),
      disegna(P0, st) {
        const g = LB, al = P0(0), X = T([st.a, st.b]), E = eig(X), z = app(X, st.v); g.fondo({ al }); E.forEach(e => e.d && g.retta([0, 0], e.d, C.base, { al, w: 3 })); g.freccia(st.a, C.dato, { al, w: 3.4, testo: 'f(e_1)', dx: -16, dy: -14 }); g.freccia(st.b, C.dato, { al, w: 3.4, testo: 'f(e_2)', dx: 16, dy: -14 }); g.freccia(z, C.ris, { al, w: 5, testo: 'f(v)', dx: 14 }); g.freccia(st.v, C.due, { al, w: 3.8, testo: 'v', dx: 16, dy: 20 });
      }
    },

/* 18 */ {
      id: 'passi', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0">\(A\) quadrata \(n\times n\). Sempre lo stesso ordine:</p>
<p data-s="1"><b>1.</b> \(P_A(t)=\det(A-tI)\), sviluppando dove ci sono zeri e raccogliendo i fattori. Controllo: somma \(=\) traccia, prodotto \(=\) determinante. Se è triangolare leggo la diagonale.</p>
<p data-s="2"><b>2.</b> Radici non tutte reali: non diagonalizzabile, fine. Radici tutte distinte: diagonalizzabile. Radici multiple: calcolo \(m_\lambda=n-\rg(A-\lambda I)\) solo per quelle.</p>
<p data-s="3"><b>3.</b> Con un parametro: prima trovo i valori in cui due autovalori coincidono, poi li esamino <b>uno per uno</b>.</p>
<p data-s="4"><b>4.</b> \(H\) con le basi degli autospazi in colonna, \(D\) nello stesso ordine, verifica \(AH=HD\).</p>
<div class="box esame" data-s="5"><span class="tag">Che cosa scrivere sul foglio</span>“\(1\) ha molteplicità algebrica \(2\) e geometrica \(3-\rg(A-I)=2\); \(3\) è semplice. Le molteplicità coincidono, quindi \(A\) è diagonalizzabile.” È la frase che giustifica la risposta: i conti da soli non lo fanno.</div>`,
      disegna(P0) {
        const riga = (k, y, t) => { const a = P0(k); punto([1.2, y], C.base, { al: a, r: 15 }); scritta(String(k), [1.2, y], C.fondo, { ui: true, size: 22, al: a, alone: false }); testo(t, [2.1, y], C.ink, { ui: true, size: 20, al: a, align: 'left' }); }, tx = (s, y, c, k) => testo(s, [15.4, y], c, { size: 25, al: P0(k), align: 'right', dritto: true });
        riga(1, 12, 'polinomio'); tx('(1 − t)^2 (3 − t)', 12.4, C.dato, 1); tx('1 + 1 + 3 = 5 = traccia', 11.4, C.muted, 1); riga(2, 9, 'molteplicità'); tx('λ = 1:  n = 2,  m = 3 − 1 = 2', 9.4, C.base, 2); tx('λ = 3:  semplice', 8.4, C.muted, 2); riga(3, 6, 'parametro'); tx('t − 1 = 1  oppure  t + 1 = 1', 6.4, C.due, 3); tx('due casi da controllare', 5.4, C.muted, 3); riga(4, 3, 'H e D'); tx('(−1, 1, 0), (−1, 0, 1), (1, 0, 1)', 3.4, C.base, 4); tx('Diag(1, 1, 3)', 2.4, C.ris, 4);
        [10.4, 7.4, 4.4].forEach((y, i) => seg([.8, y], [15.4, y], C.linea, { al: P0(i + 2), w: 1.2 }));
      }
    },

/* 19 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> \((1,1)\) è un autovettore di \(\begin{pmatrix}2&1\\0&3\end{pmatrix}\)?</p>
<button data-r="si">Sì, con autovalore \(3\)</button><button data-r="no">Sì, con autovalore \(2\)</button><button data-r="no">Per saperlo serve il polinomio caratteristico</button></div>
<p data-s="1">\(A(1,1)^T=(3,3)^T=3\,(1,1)^T\). Un prodotto basta.</p>
<div class="domanda" data-s="1"><p><b>2.</b> \(A\) è \(3\times3\), \(P_A(t)=(2-t)^2(5-t)\) e \(\rg(A-2I)=2\). È diagonalizzabile?</p>
<button data-r="no">Sì: il rango \(2\) è uguale alla molteplicità \(2\)</button><button data-r="no">Sì: le radici sono tutte reali</button><button data-r="si">No: \(m_2=1\)</button></div>
<p data-s="2">\(m_2=3-\rg(A-2I)=3-2=1\lt2\). Il rango non è la molteplicità: va sottratto da \(3\).</p>
<div class="domanda" data-s="2"><p><b>3.</b> \(H=(v_1\;v_2\;v_3)\) dà \(D=\mathrm{Diag}(4,1,1)\). Scambio la prima e la terza colonna di \(H\). Che cosa diventa \(D\)?</p>
<button data-r="no">Resta \(\mathrm{Diag}(4,1,1)\)</button><button data-r="si">\(\mathrm{Diag}(1,1,4)\)</button><button data-r="no">Non è più diagonale</button></div>
<p data-s="3">In \(D\) gli autovalori seguono l’ordine delle colonne: ora l’autovettore di \(4\) è al terzo posto.</p>
<div class="domanda" data-s="3"><p><b>4.</b> \(A\) e \(B\) hanno lo stesso polinomio caratteristico. \(A\) è diagonalizzabile, \(B\) no. Sono simili?</p>
<button data-r="no">Sì, lo stesso polinomio basta</button><button data-r="no">Sì, perché hanno la stessa traccia e lo stesso determinante</button><button data-r="si">No</button></div>
<p data-s="4">Se \(B\) fosse simile ad \(A\), che è simile a una diagonale, sarebbe diagonalizzabile anche \(B\).</p>`,
      disegna(P0) {
        const al = P0(0), f = P0(3) > .5 ? 3 : P0(2) > .5 ? 2 : P0(1) > .5 ? 1 : 0, e = k => clamp(P0(k) * 2 - 1);
        if (f === 0) { const g = piano({ u: 2, c: [1.2, 1.4] }); g.fondo({ al }); g.griglia([[2, 1], [0, 3]], { al: al * .8 }); g.freccia([1, 1], C.due, { al, w: 4.4, testo: '(1, 1)', dx: 30, dy: 10 }); }
        if (f === 1) { const a = e(1); testo('(2 − t)^2 (5 − t)', [8, 9.4], C.base, { size: 42, al: a, dritto: true }); testo('rg(A − 2I) = 2', [8, 6.6], C.dato, { size: 36, al: a, dritto: true }); testo('m_2 = ?', [8, 4.2], C.ris, { size: 36, al: a * (1 - P0(2)) }); }
        if (f === 2) { const a = e(2), s = [C.base, C.dato, C.dato]; ['v_1', 'v_2', 'v_3'].forEach((t, i) => { const x = 4.8 + 3.2 * i; rett(x - 1.1, 7, 2.2, 4.4, s[i], { al: a, pieno: .15, r: .3 }); testo(t, [x, 9.2], s[i], { size: 34, al: a }); testo(['4', '1', '1'][i], [x, 5.6], s[i], { size: 34, al: a, dritto: true }); }); M.spezzata([[4.8, 4.7], [4.8, 3.6], [11.2, 3.6], [11.2, 4.7]], C.ink, { al: a, w: 2.4 }); testo('scambio', [8, 2.9], C.ink, { ui: true, size: 22, al: a }); }
        if (f === 3) { const a = e(3); [['A', C.dato, 4.4], ['D', C.ris, 8], ['B', C.due, 11.6]].forEach(([t, c, x]) => { rett(x - 1.15, 6.4, 2.3, 2.3, c, { al: a, pieno: .15, r: .3 }); testo(t, [x, 7.55], c, { size: 38, al: a }); }); testo('~', [6.2, 7.55], C.ris, { size: 38, al: a }); testo('~ ?', [9.8, 7.55], C.errore, { size: 34, al: a }); testo('stesso polinomio caratteristico', [8, 4.4], C.muted, { ui: true, size: 21, al: a }); }
      }
    },

/* 20 */ {
      id: 'fine', titolo: 'In tre righe',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>\(Av=\lambda v\) con \(v\ne\underline0\): una direzione che non gira. Gli autovalori sono le radici di \(\det(A-tI)\), gli autovettori stanno in \(\Ker(A-\lambda I)\).</li>
<li>Diagonalizzabile vuol dire base di autovettori: radici tutte reali e \(m_\lambda=n_\lambda\). Il rango si calcola solo per gli autovalori multipli.</li>
<li>\(H\) ha gli autovettori in colonna, \(D\) gli autovalori nello stesso ordine: \(AH=HD\), \(A^k=HD^kH^{-1}\).</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="aut-2x2,aut-3x3,aut-decidi,aut-parametro,aut-parametro2,aut-vettore,aut-costruisci,aut-potenze,aut-simili"></div>`,
      disegna(P0, st, t) {
        const g = piano({ u: 2.2, c: [0, 0] }), al = P0(0), a = t * .5, u = [Math.cos(a), Math.sin(a)], z = app(A, u), v = Math.abs(u[0] * z[1] - u[1] * z[0]) / lung(z) < .07; g.fondo({ al: al * .6 }); g.retta([0, 0], v1, C.base, { al: al * .7, w: v ? 3 : 1.8 }); g.retta([0, 0], v2, C.base, { al: al * .7, w: v ? 3 : 1.8 }); g.curva(s => [Math.cos(s), Math.sin(s)], 0, 2 * Math.PI, C.dato, { al: al * .5, w: 1.4, dash: [5, 6] }); g.curva(s => app(A, [Math.cos(s), Math.sin(s)]), 0, 2 * Math.PI, C.ris, { al: al * .5, w: 1.4, dash: [5, 6] }); g.freccia(z, C.ris, { al, w: 4.4 }); g.freccia(u, v ? C.base : C.dato, { al, w: 4.4 });
      }, vivo: true
    }
    ]
  });
}
