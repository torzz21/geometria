/* Lezione: il determinante (capitolo 26 degli appunti). */
{
  const { C, mix, sp, clamp, num, seg, spezzata, rett, punto, freccia, testo, scritta, didascalia, formula, grafico, tabella, piano, matrice, riduzione, aggancia, som, per, app } = M;
  const { pm, col, vec, fr, txt, mul, inv, T, det, rg } = G;

  /* esempio guida nel piano: colonne v = (3,1), w = (2,2), area 4 */
  const v = [3, 1], w = [2, 2], A = T([v, w]), I2 = [[1, 0], [0, 1]], d2 = (a, b) => a[0] * b[1] - a[1] * b[0], O = [0, 0], QUA = [[0, 0], [1, 0], [1, 1], [0, 1]], CASA = [[0, 1], [-1, 1], [-1, 2], [-.5, 3], [0, 2]];
  /* esempio guida 3x3, determinante 2 */
  const D = [[1, 2, 1], [0, 1, 1], [2, 1, 1]], I3 = G.I(3), senza = (X, i, j) => X.filter((_, a) => a !== i).map(R => R.filter((_, b) => b !== j)), sg = (i, j) => (i + j) % 2 ? -1 : 1;
  const MIN = D.map((R, i) => R.map((_, j) => det(senza(D, i, j)))), COF = MIN.map((R, i) => R.map((x, j) => sg(i, j) * x + 0)), AGG = T(COF);
  const b3 = [4, 1, 3], concol = (X, j, b) => X.map((R, i) => R.map((x, k) => k === j ? b[i] : x)), cram = [0, 1, 2].map(j => det(concol(D, j, b3)));
  /* le sei permutazioni di 1, 2, 3 (indici da 0) */
  const PERM = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [1, 0, 2], [0, 2, 1], [2, 1, 0]], incr = s => { const L = []; for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (s[i] > s[j]) L.push([i, j]); return L; }, segnoP = s => incr(s).length % 2 ? -1 : 1, prodP = s => s.reduce((t, j, i) => t * D[i][j], 1), nomeP = s => '(' + s.map(x => x + 1).join(',') + ')';
  /* 4x4 da esame */
  const Q0 = [[0, 1, 1, 2], [1, 1, 0, -1], [2, 3, 1, 1], [-1, 0, 3, 2]], Q1 = [Q0[1], Q0[0], Q0[2], Q0[3]], Q2 = [Q1[0], Q1[1], som(Q1[2], Q1[0], -2), som(Q1[3], Q1[0])], Q3 = [Q2[0], Q2[1], som(Q2[2], Q2[1], -1), som(Q2[3], Q2[1], -1)], Q4 = [Q3[0], Q3[1], Q3[3], Q3[2]];
  /* orlati e parametro */
  const OR = [[1, 2, 0, 3], [0, 1, 1, 1], [1, 3, 1, 4]], Ak = k => [[k, 3, 1], [1, k, 1], [0, 1, 1]];
  /* Binet */
  const F = [[1, -1], [1, 2]], H = [[2, 1], [0, 1]], FH = mul(F, H);

  const pl = piano({ u: 1.42, c: [1.6, 1.7] }), meno = s => String(s).replace('-', '−');
  /* parallelogramma: verde se il determinante è positivo, ocra se è negativo */
  const para = (g, a, b, q = {}) => g.poligono([O, a, som(a, b), b].map(p => som(q.da || O, p)), q.col || (d2(a, b) < 0 ? C.base : C.ris), { pieno: .25, ...q });
  const mezzo = (a, b, da = O) => som(da, per(.5, som(a, b)));

  LEZIONE({
    id: 'determinante', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Di quanto si ingrandisce un’area', dur: { 1: 2, 2: 1.8 },
      html: String.raw`
<p class="lead" data-s="0">Prendo il quadrato di lati \(e_1\) ed \(e_2\), che ha area \(1\), e una matrice \[A=${pm(A)}\]</p>
<p data-s="1">\(A\) manda \(e_1\) nella sua prima colonna \(\dato{v}=(3,1)\) ed \(e_2\) nella seconda \(\due{w}=(2,2)\). Il quadrato diventa un parallelogramma, e la sua area è \(\ris4\).</p>
<p data-s="2">Non è una particolarità del quadrato: la casetta aveva area \(1{,}5\) e ora ha area \(6\). <b>Ogni</b> figura viene ingrandita quattro volte.</p>
<p data-s="3">Questo fattore è il <b>determinante</b> di \(A\): \[\det(A)=3\cdot2-2\cdot1=\ris4\] A che serve? Un numero solo dice se \(A\) si può invertire: se le aree diventano \(0\), tutto si è schiacciato e non si torna indietro.</p>
<div data-s="4"><p>Alla fine saprai:</p><ul>
<li>da dove viene il <b>segno</b> e perché cambia se scambi due colonne;</li>
<li>calcolare un \(4\times4\) con <b>Gauss</b>, senza sbagliare i segni;</li>
<li>a che cosa servono <b>Laplace</b>, <b>Binet</b>, i <b>cofattori</b> e gli <b>orlati</b>;</li>
<li>studiare una matrice con un <b>parametro</b>.</li></ul></div>`,
      disegna(P) {
        const M0 = mix(I2, A, P(1)), al = P(0), ca = P(2), t = P(1) > .5; pl.fondo({ al: al * .8, nomi: false }); pl.griglia(M0, { al: al * .7 });
        pl.poligono(QUA.map(p => app(M0, p)), C.ris, { al, pieno: .32 }); pl.freccia(app(M0, [1, 0]), C.dato, { al, testo: t ? 'v' : 'e_1', w: 4 }); pl.freccia(app(M0, [0, 1]), C.due, { al, testo: t ? 'w' : 'e_2', w: 4, dx: t ? -20 : 0 });
        testo(t ? 'area 4' : 'area 1', pl.p(app(M0, [.5, .5])), C.ris, { ui: true, size: t ? 24 : 18, al: t ? P(1) : al * (1 - P(1)), dx: t ? 0 : 60 });
        const MC = mix(I2, A, clamp(P.lin(2) * 1.4 - .4) ** .8); pl.poligono(CASA, C.muted, { al: ca * .8, pieno: .15 }); pl.poligono(CASA.map(p => app(MC, p)), C.base, { al: ca, pieno: .3 });
        testo('1,5', pl.p([-1.7, 1.7]), C.muted, { ui: true, size: 20, al: ca }); testo('area 6', pl.p([1.7, 3.15]), C.base, { ui: true, size: 22, al: P.lin(2) > .9 ? ca : 0 });
        didascalia(P(3) > .5 ? 'determinante = fattore di ingrandimento delle aree' : t ? 'le colonne di A sono i nuovi lati' : 'prima di applicare A', al);
      }
    },

/* 2 */ {
      id: 'area', titolo: 'Da dove viene ad − bc', dur: { 2: 1.8 },
      html: String.raw`
<p data-s="0">Quanto vale l’area del parallelogramma di lati \(\dato v=(3,1)\) e \(\due w=(2,2)\)? Si può trovare solo ritagliando.</p>
<p data-s="1">Lo chiudo in un rettangolo: \((3+2)\times(1+2)=15\).</p>
<p data-s="2">Tolgo quello che avanza:</p><ul data-s="2">
<li>due triangoli sotto e sopra \(\dato v\): insieme \(3\cdot1=3\);</li>
<li>due triangoli accanto a \(\due w\): insieme \(2\cdot2=4\);</li>
<li>due rettangoli \(2\times1\): insieme \(4\).</li></ul>
<p data-s="3">\[15-3-4-4=\ris4\] Con le lettere, se \(\dato v=(a,c)\) e \(\due w=(b,d)\): \[(a+b)(c+d)-ac-bd-2bc=ad-bc\]</p>
<div class="box def" data-s="4"><span class="tag">Determinante 2 × 2</span>\[\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc\] Diagonale principale meno l’altra diagonale. In \(\R^3\) il determinante di tre colonne è, allo stesso modo, il <b>volume</b> (con segno) della scatola che formano.</div>`,
      disegna(P) {
        const g = piano({ u: 2.3, c: [2.5, 1.65] }), al = P(0), k = P(2), f = 1 - P(3) * .75; g.fondo({ al: al * .8 }); para(g, v, w, { al, pieno: .18 + .2 * P(3) });
        const pz = [[[O, [3, 0], [3, 1]], C.dato, '1,5', [2.1, .33]], [[[5, 3], [2, 3], [2, 2]], C.dato, '1,5', [2.95, 2.68]], [[[3, 1], [5, 1], [5, 3]], C.due, '2', [4.4, 1.6]], [[O, [2, 2], [0, 2]], C.due, '2', [.6, 1.4]], [[[3, 0], [5, 0], [5, 1], [3, 1]], C.base, '2', [4, .5]], [[[0, 2], [2, 2], [2, 3], [0, 3]], C.base, '2', [1, 2.5]]];
        pz.forEach(([L, c, t, m], i) => { const a = sp(P.lin(2), .14 * i, .14 * i + .3) * f; g.poligono(L, c, { al: a, pieno: .32 }); testo(t, g.p(m), c, { ui: true, size: 22, al: a }); }); void k;
        g.poligono([O, [5, 0], [5, 3], [0, 3]], C.ink, { al: P(1), pieno: 0, w: 2 }); testo('5', g.p([2.5, 0]), C.ink, { ui: true, size: 21, al: P(1), dy: 20 }); testo('3', g.p([5, 1.5]), C.ink, { ui: true, size: 21, al: P(1), dx: 18 });
        g.freccia(v, C.dato, { al, w: 4 }); g.freccia(w, C.due, { al, w: 4 }); testo('v', g.p([1.75, .82]), C.dato, { size: 26, al: al * (1 - k) }); testo('w', g.p([.9, 1.25]), C.due, { size: 26, al: al * (1 - k) });
        testo(P(3) > .5 ? 'area 4' : 'area = ?', g.p([2.5, 1.5]), C.ris, { ui: true, size: 26, al });
      }
    },

/* 3 */ {
      id: 'segno', titolo: 'Che cosa dice il segno', stato: () => ({ w: [2, 2] }),
      html: String.raw`
<p data-s="0">La formula \(ad-bc\) può dare un numero negativo, eppure un’area non è mai negativa. Trascina \(\due w\) e guarda quando succede.</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1">Guarda la rotazione più breve da \(\dato v\) a \(\due w\). Se è <b>antioraria</b>, come da \(e_1\) a \(e_2\), il determinante è positivo. Se è <b>oraria</b> è negativo: per esempio con \(\due w=(2,-1)\) viene \(3\cdot(-1)-2\cdot1=-5\).</p>
<p data-s="2">Se \(\due w\) finisce sulla retta di \(\dato v\), il parallelogramma è schiacciato e il determinante è \(0\). Prova \(\due w=(-3,-1)\).</p>
<div class="box ricorda" data-s="3"><span class="tag">Tre informazioni in un numero</span><ul>
<li><b>valore assoluto</b>: l’area;</li><li><b>segno</b>: il verso in cui si girano le colonne, cioè il loro ordine;</li><li><b>zero</b>: le colonne sono dipendenti.</li></ul></div>`,
      uscite: st => { const x = d2(v, st.w); return { m: String.raw`\det${pm(T([v, st.w]))}=${x}`, frase: x > 0 ? 'Da v a w si gira in senso antiorario: segno +.' : x < 0 ? 'Da v a w si gira in senso orario: segno −.' : st.w[0] || st.w[1] ? 'v e w sono allineati: area zero.' : 'w è il vettore nullo: area zero.' }; },
      maniglie: (P, st) => [{ p: pl.p(st.w), col: C.due, muovi: q => { const x = aggancia(pl.inv(q)); st.w = [clamp(x[0], -3, 5), clamp(x[1], -2, 5)]; } }],
      disegna(P, st) {
        const al = P(0), x = d2(v, st.w), n = st.w[0] || st.w[1]; pl.fondo({ al }); pl.retta(O, v, C.errore, { al: P(2) * .8, dash: [7, 7], testo: 'qui det = 0', lato: 1, w: 1.8, size: 19 });
        para(pl, v, st.w, { al }); if (n && x) pl.arco(O, v, st.w, x < 0 ? C.base : C.ris, { al: P(1), r: 1.25 });
        pl.freccia(v, C.dato, { al, testo: 'v', w: 4 }); pl.freccia(st.w, C.due, { al, testo: 'w', w: 4 }); if (x) testo((x > 0 ? '+' : '−') + Math.abs(x), pl.p(mezzo(v, st.w)), x < 0 ? C.base : C.ris, { ui: true, size: 28, al });
      }
    },

/* 4 */ {
      id: 'scivolo', titolo: 'Allungare e far scivolare', stato: () => ({ l: 1, k: 0 }),
      html: String.raw`
<p data-s="0">Come cambia il determinante quando modifico <b>una sola</b> colonna? Prima mossa: moltiplico \(\dato v\) per \(\lambda\). Un lato si allunga, l’area si allunga con lui: \[\det(\lambda\dato v,\due w)=\lambda\det(\dato v,\due w)\]</p>
<div class="cursori" data-s="0"><label><span>\(\lambda\)</span> <input type="range" data-st="l" min="-1" max="2" step="0.5"><output data-out="l"></output></label></div>
<p data-s="1">Seconda mossa: a \(\due w\) sommo \(k\) volte l’altra colonna. Il lato opposto <b>scivola</b> lungo la retta tratteggiata: stessa base, stessa altezza, quindi stessa area. \[\det(\dato v,\due w+k\dato v)=\det(\dato v,\due w)\]</p>
<div class="cursori" data-s="1"><label><span>\(k\)</span> <input type="range" data-st="k" min="-1" max="1" step="0.25"><output data-out="k"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<div class="box spiega" data-s="2"><span class="tag">A che serve</span>La seconda mossa è quella di Gauss: crea zeri <b>senza cambiare il determinante</b>. E vale anche per le <b>righe</b>, perché \[\det(A^T)=\det(A)\] Tutto quello che dico delle colonne vale per le righe.</div>
<div class="box att" data-s="3"><span class="tag">Una colonna alla volta</span>In \(2A\) raddoppiano <b>tutte e due</b> le colonne: \(\det(2A)=2\cdot2\cdot4=16\), non \(8\). In generale, se \(A\) è \(n\times n\), \[\det(cA)=c^{\,n}\det(A)\]</div>`,
      uscite: st => ({ l: num(st.l, 1).replace(/[.,]0$/, '').replace('.', ','), k: num(st.k, 2).replace(/\.?0+$/, '').replace('.', ',') || '0', m: String.raw`\det\big(${G.pol([st.l], ['\\dato v'], '\\underline0')},\;${G.pol([1, st.k], ['\\due w', '\\dato v'])}\big)=${st.l < 0 ? `(${fr(st.l)})` : fr(st.l)}\cdot4=${fr(4 * st.l)}` }),
      disegna(P, st) {
        const g = piano({ u: 1.25, c: [4.2, 2] }), al = P(0), a = per(st.l, v), b = som(w, v, st.k), q = st.l === 1 && !st.k ? P(3) : 0, f = 1 - q; g.fondo({ al }); g.retta(w, v, C.due, { al: P(1) * f, dash: [7, 7], w: 1.6 }); g.poligono([O, v, som(v, w), w], C.muted, { al: al * .7 * f, pieno: .08 });
        para(g, a, b, { al: al * f }); if (st.l) g.freccia(a, C.dato, { al: al * f, testo: st.l === 1 ? 'v' : 'λv', w: 4 }); g.freccia(b, C.due, { al: al * f, testo: st.k ? 'w + kv' : 'w', w: 4, dx: -12 }); if (st.l) testo('area ' + (st.l < 0 ? '−' : '') + String(Math.abs(4 * st.l)), g.p(mezzo(a, b)), st.l < 0 ? C.base : C.ris, { ui: true, size: 23, al: al * f });
        [[0, 0], v, w, som(v, w)].forEach((da, i) => { const z = q ? sp(P.lin(3), .15 * i, .15 * i + .4) : 0; para(g, v, w, { da, al: z, pieno: .25 }); testo('4', g.p(mezzo(v, w, da)), C.ris, { ui: true, size: 24, al: z }); }); g.freccia(per(2, v), C.dato, { al: q, testo: '2v', w: 4 }); g.freccia(per(2, w), C.due, { al: q, testo: '2w', w: 4, dx: -14 });
      }
    },

/* 5 */ {
      id: 'scambio', titolo: 'Perché lo scambio cambia il segno', dur: { 0: 2, 1: 1.8, 2: 2 },
      html: String.raw`
<p data-s="0">Parto da un fatto evidente: con due colonne <b>uguali</b> i due lati coincidono e l’area è zero. \[\det(\dato v,\dato v)=0\]</p>
<p data-s="1">Secondo fatto: se una colonna è una somma, il determinante si <b>spezza</b>. Con \(\due w=(2,2)\) e \(\base u=(-1,1)\): \[\det(\dato v,\due w+\base u)=\det(\dato v,\due w)+\det(\dato v,\base u)\] cioè \(8=4+4\). Impilo i due pezzi sullo stesso lato \(\dato v\).</p>
<p data-s="2">Ora il trucco: metto \(\dato v+\due w\) in <b>tutte e due</b> le colonne. Fa zero, perché sono uguali. Ma se spezzo prima una colonna e poi l’altra trovo quattro pezzi.</p>
<p data-s="3">Due sono zero (colonne uguali). Restano gli altri due, che quindi sono <b>opposti</b>: \[0=\det(\dato v,\due w)+\det(\due w,\dato v)\] Lo scambio cambia il segno: \(\det(\due w,\dato v)=\base{-4}\). La figura è la stessa, ma il verso è rovesciato.</p>
<div class="box def" data-s="4"><span class="tag">Le tre regole del determinante</span><ol>
<li>è <b>lineare in ogni colonna</b>, tenendo ferme le altre (somme e multipli);</li>
<li>vale \(0\) se due colonne sono uguali;</li><li>\(\det(I)=1\).</li></ol>Bastano a fissarlo: qualunque metodo di calcolo che le rispetta dà lo stesso numero.</div>`,
      disegna(P) {
        const f = 1 - P(2), g = piano({ u: 1.62, c: [2.5, 2.3] }), u = [-1, 1], s = [1, 3], q = P(1), b = P(1) > 0 ? mix(v, w, clamp(P.lin(1) * 3)) : mix(w, v, P(0)); g.fondo({ al: P(0) * f });
        para(g, v, b, { al: P(0) * f, col: C.ris }); const z = sp(P.lin(1), .35, .65), z2 = sp(P.lin(1), .7, 1); para(g, v, u, { da: w, al: z * f, col: C.base, pieno: .25 }); g.poligono([O, v, som(v, s), s], C.ink, { al: z2 * f, pieno: .06, w: 2.4 });
        g.freccia(b, C.due, { al: P(0) * f, w: 4, testo: q > .5 ? 'w' : '', dx: 22, dy: 10 }); g.freccia(v, C.dato, { al: P(0) * f, testo: q > .5 ? 'v' : 'v, v', w: 4, dy: q > .5 ? 0 : 26 }); g.freccia(u, C.base, { da: w, al: z * f, w: 3.4, testo: 'u', a: 'meta' }); g.freccia(s, C.ink, { al: z2 * f, w: 3, testo: 'w + u', dx: -44, dy: 16 });
        testo('4', g.p([2.7, 1.45]), C.ris, { ui: true, size: 26, al: z * f }); testo('4', g.p([3.1, 3.1]), C.base, { ui: true, size: 26, al: z * f }); if (P(0) > .9) testo('area 0', g.p([1.3, 1.15]), C.muted, { ui: true, size: 22, al: P(0) * (1 - clamp(P.lin(1) * 4)) });
        testo('det(v + w, v + w) = 0, spezzato in quattro', [8, 13.3], C.ink, { size: 22, dritto: true, al: P(2) });
        [[v, v, 'det(v, v) = 0', 1.0, 7.1], [v, w, 'det(v, w) = 4', 8.5, 7.1], [w, v, 'det(w, v) = −4', 1.0, .5], [w, w, 'det(w, w) = 0', 8.5, .5]].forEach(([a, c, t, x, y], i) => {
          const al = sp(P.lin(2), .1 + .18 * i, .4 + .18 * i), h = piano({ in: [x, y, 6.6, 4.7], u: .92, c: [2.6, 1.55] }), zero = a === c, sp0 = zero ? 1 - .65 * P(3) : 1; h.fondo({ al: al * sp0, nomi: false }); rett(x, y, 6.6, 4.7, zero ? C.linea : i === 1 ? C.ris : C.base, { al: al * sp0, pieno: .03, r: .2 });
          if (!zero) { para(h, a, c, { al }); h.arco(O, a, c, d2(a, c) < 0 ? C.base : C.ris, { al, r: .95 }); } h.freccia(a, a === v ? C.dato : C.due, { al: al * sp0, w: 3.6, testo: zero ? '' : a === v ? 'v' : 'w', size: 20 }); if (!zero) h.freccia(c, c === v ? C.dato : C.due, { al, w: 3.6, testo: c === v ? 'v' : 'w', size: 20 });
          testo(t, [x + 3.3, y + 5.2], zero ? C.muted : i === 1 ? C.ris : C.base, { size: 24, dritto: true, al: al * sp0 });
        });
      }
    },

/* 6 */ {
      id: 'torri', titolo: 'La definizione: torri e incroci', stato: () => ({ i: 2 }),
      html: String.raw`
<p data-s="0">E per una \(3\times3\)? Le tre regole portano a questa ricetta: scegli tre caselle, <b>una per riga e una per colonna</b>, come torri che non si mangiano. Moltiplica i tre numeri. Le scelte sono \(3\cdot2\cdot1=6\).</p>
<div class="cursori" data-s="0"><label><span>scelta</span> <input type="range" data-st="i" min="1" max="6" step="1"><output data-out="i"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">Ogni scelta è una <b>permutazione</b> \(\sigma\): alla riga \(i\) associa la colonna \(\sigma(i)\). Collego \(i\) con \(\sigma(i)\) e conto gli <b>incroci</b> \(N\). Il segno è \((-1)^N\): pari \(+\), dispari \(-\).</p>
<div class="box spiega" data-s="2"><span class="tag">Da dove viene il segno</span>Ogni incrocio è uno <b>scambio di colonne</b> che serve per rimettere le torri sulla diagonale, e ogni scambio cambia il segno. Senza disegno: conta le coppie in ordine sbagliato. In \((3,1,2)\) sono \(3,1\) e \(3,2\): due, quindi segno \(+\).</div>
<p data-s="3">Sommo i sei prodotti con il loro segno: \[\det(A)=1+4+0-0-1-2=\ris2\]</p>
<div class="box def" data-s="4"><span class="tag">Definizione</span>\[\det(A)=\sum_{\sigma}\mathrm{sgn}(\sigma)\,a_{1\sigma(1)}\cdots a_{n\sigma(n)}\] La somma è su tutte le \(n!\) permutazioni. Se ne componi due, i segni si moltiplicano. Nei conti a mano userai altri metodi: per \(n=4\) gli addendi sono già \(24\).</div>`,
      uscite: st => { const s = PERM[st.i - 1], N = incr(s).length; return { m: String.raw`\sigma=${nomeP(s)}:\;${s.map((j, i) => D[i][j]).join('\\cdot')}=${prodP(s)},\;\;N=${N},\;\;${N % 2 ? '\\base{-}' : '\\ris{+}'}` }; },
      disegna(P, st) {
        const al = P(0), s = PERM[st.i - 1], cs = segnoP(s) < 0 ? C.base : C.ris; const Q = matrice(D, [4.3, 9.3], { al, size: 40, cw: 1.85, rh: 1.65, evid: (i, j) => s[i] === j ? cs : null }); [0, 1, 2].forEach(k => { scritta('c' + (k + 1), [Q.cella(0, k)[0], Q.y1 + .5], C.muted, { ui: true, size: 18, al }); });
        const X = i => 10 + 2 * i, yt = 11.3, yb = 7.5, a = P(1), bend = i => st.i === 6 && i === 1 ? .75 : 0, pos = (i, t) => X(i) + (s[i] - i) * 2 * t + bend(i) * Math.sin(Math.PI * t), L = incr(s);
        testo('riga', [8.75, yt + .15], C.muted, { ui: true, size: 18, al: a }); testo('colonna', [8.55, yb - .15], C.muted, { ui: true, size: 18, al: a });
        [0, 1, 2].forEach(i => { scritta(String(i + 1), [X(i), yt + .45], C.ink, { ui: true, size: 24, al: a }); scritta(String(i + 1), [X(i), yb - .45], C.ink, { ui: true, size: 24, al: a }); const y = t => yt - (yt - yb) * t; if (bend(i)) spezzata(Array.from({ length: 30 }, (_, k) => [pos(i, k / 31), y(k / 31)]), C.dato, { al: a, w: 2.8 }); freccia(bend(i) ? [pos(i, .9), y(.9)] : [X(i), yt], [X(s[i]), yb], C.dato, { al: a, w: 2.8 }); });
        L.forEach(([i, j]) => { let p = 0, q = 1; for (let k = 0; k < 40; k++) { const m = (p + q) / 2; pos(i, m) < pos(j, m) ? p = m : q = m; } punto([pos(i, p), yt - (yt - yb) * p], C.base, { al: a, r: 8 }); });
        testo(L.length === 0 ? 'nessun incrocio: segno +' : (L.length === 1 ? '1 incrocio' : L.length + ' incroci') + ': segno ' + (L.length % 2 ? '−' : '+'), [12, 5.8], cs, { ui: true, size: 22, al: a });
        const r = [['σ', ...PERM.map(nomeP)], ['N', ...PERM.map(p => incr(p).length)], ['', ...PERM.map(p => (segnoP(p) > 0 ? '+' : '−') + prodP(p))]]; tabella({ x: .6, y: 4.3, cw: [1, 2.3, 2.3, 2.3, 2.3, 2.3, 2.3], rh: 1.1, righe: r, al: P(3), size: 22, col: (i, j) => i === 2 && j ? (j > 3 ? C.base : C.ris) : i ? C.ink : C.muted, evid: (i, j) => j === st.i ? cs : null });
      }
    },

/* 7 */ {
      id: 'sarrus', titolo: 'Sarrus: i sei prodotti in un colpo', dur: { 1: 1.8, 2: 1.8 },
      html: String.raw`
<p data-s="0">Per le \(3\times3\) c’è un disegno che trova i sei prodotti da solo. Ricopio a destra le prime due colonne.</p>
<p data-s="1">Le tre diagonali che <b>scendono verso destra</b> hanno il \(+\): \[1\cdot1\cdot1+2\cdot1\cdot2+1\cdot0\cdot1=\ris5\]</p>
<p data-s="2">Le tre che <b>scendono verso sinistra</b> hanno il \(-\): \[1\cdot1\cdot2+1\cdot1\cdot1+2\cdot0\cdot1=\base3\]</p>
<p data-s="3">\[\det(A)=\ris5-\base3=2\] Sono gli stessi sei addendi delle torri.</p>
<div class="box att" data-s="4"><span class="tag">Funziona solo con le 3 × 3</span>In una \(4\times4\) le diagonali sarebbero \(8\), ma gli addendi sono \(24\): ne mancherebbero \(16\). Dalle \(4\times4\) in su servono Gauss o Laplace.</div>`,
      disegna(P) {
        const al = P(0), c = [5.6, 7.3], Q = matrice(D, c, { al, size: 46, cw: 2.1, rh: 2 }), X = j => Q.x0 + 2.1 * (j + .5) + (j > 2 ? .5 : 0), Y = i => Q.riga(i); D.forEach((R, i) => [0, 1].forEach(j => scritta(String(R[j]), [mix(X(j), X(j + 3), P(0)), Y(i)], C.muted, { size: 46, dritto: true, al: al * P(0) ** 3, alone: false })));
        const linea = (a, b, col, t, dash) => { const p = [X(a), Y(0)], q = [X(b), Y(2)], e = [(q[0] - p[0]) * .17, (q[1] - p[1]) * .17], s = [p[0] - e[0], p[1] - e[1]], f = [q[0] + e[0], q[1] + e[1]]; seg(s, mix(s, f, t), col, { al: clamp(t * 4) * .75, w: 5, dash }); return [s, f]; };
        [0, 1, 2].forEach(k => { const t = sp(P.lin(1), .28 * k, .28 * k + .42), [, f] = linea(k, k + 2, C.ris, t); scritta('+' + [0, 1, 2].reduce((r, i) => r * D[i][(k + i) % 3], 1), [f[0] + .25, f[1] - .6], C.ris, { ui: true, size: 28, al: clamp(t * 3 - 2) }); });
        [0, 1, 2].forEach(k => { const t = sp(P.lin(2), .28 * k, .28 * k + .42), [s] = linea(k + 2, k, C.base, t, [12, 9]); scritta('−' + [0, 1, 2].reduce((r, i) => r * D[i][(k + 2 - i) % 3], 1), [s[0] + .25, s[1] + .6], C.base, { ui: true, size: 28, al: clamp(t * 3) }); });
        testo('5 − 3 = 2', [8, 1.6], C.ink, { size: 36, dritto: true, al: P(3) });
      }
    },

/* 8 */ {
      id: 'gauss', titolo: 'Calcolarlo con Gauss',
      html: String.raw`
<p data-s="0">Il metodo che funziona sempre: ridurre a scalini. Prendo di nuovo \[A=${pm(D)}\] e uso solo la mossa che non cambia il determinante: <b>riga più un multiplo di un’altra</b>.</p>
<p data-s="1">\(\mathrm{III}-2\,\mathrm I\): sparisce il \(2\) in basso. Il determinante è lo stesso.</p>
<p data-s="2">\(\mathrm{III}+3\,\mathrm{II}\): la matrice è <b>triangolare</b>, e il determinante è il prodotto della diagonale: \[\det(A)=1\cdot1\cdot2=\ris2\]</p>
<div class="box spiega" data-s="3"><span class="tag">Perché basta la diagonale</span>Pensa alle torri: nell’ultima riga l’unico posto non nullo è l’ultimo. Poi nella penultima resta solo il penultimo, e così via. Tutte le altre scelte incontrano uno zero.</div>
<p data-s="4">Le altre due mosse cambiano il determinante, quindi vanno <b>annotate</b>: uno scambio di righe cambia il segno, moltiplicare una riga per \(\lambda\) moltiplica il determinante per \(\lambda\).</p>
<div class="box att" data-s="5"><span class="tag">L’errore nascosto</span>Per evitare le frazioni viene spontaneo fare \(2\,\mathrm{III}-3\,\mathrm I\). Per un sistema va bene, ma qui la riga \(\mathrm{III}\) è stata moltiplicata per \(2\): il determinante è <b>raddoppiato</b>. La riga che stai cambiando deve avere davanti \(1\).</div>`,
      disegna(P) {
        const S = [{ M: D }, { M: [D[0], D[1], [0, -3, -1]], op: ['', '', 'III − 2·I'] }, { M: [D[0], D[1], [0, 0, 2]], op: ['', '', 'III + 3·II'] }];
        const Q = riduzione({ stati: S, P, p: [6.2, 9.9], size: 44, cw: 2, rh: 1.75, al: P(0), evid: (i, j, k) => k === 2 && P.lin(2) > .95 && i === j ? C.ris : null }); testo(P(2) > .5 ? 'det = 1 · 1 · 2 = 2' : 'det sempre uguale', [P(2) > .5 ? 12.9 : 12.9, P(2) > .5 ? 9.9 : 11.7], P(2) > .5 ? C.ris : C.muted, { size: P(2) > .5 ? 27 : 20, ui: P(2) <= .5, dritto: true, al: Math.max(P(1) * (1 - P(2)), P(2) * 2 - 1) }); void Q;
        const a = P(4); tabella({ x: 1.2, y: 5.7, cw: [8.4, 5.2], rh: 1.15, righe: [['operazione sulle righe', 'determinante'], ['riga + multiplo di un’altra', 'non cambia'], ['scambio di due righe', 'cambia segno'], ['riga moltiplicata per λ', 'moltiplicato per λ']], al: a, size: 24, col: (r, c) => r === 0 ? C.muted : c ? [0, C.ris, C.base, C.base][r] : C.ink, evid: (r, c) => c && r === 3 && P(5) > .5 ? C.errore : null });
        testo('2·III − 3·I   →   det raddoppiato', [8, .75], C.errore, { size: 23, dritto: true, al: P(5) });
      }
    },

/* 9 */ {
      id: 'det4', titolo: 'Esercizio da esame: una 4 × 4',
      html: String.raw`
<p data-s="0">Calcola \(\det(A)\) per \[A=${pm(Q0)}\] In alto tengo il conto del <b>segno</b>.</p>
<p data-s="1">In alto a sinistra c’è uno zero: scambio \(\mathrm I\leftrightarrow\mathrm{II}\). Il segno diventa \(-\).</p>
<p data-s="2">Pulisco la prima colonna: \(\mathrm{III}-2\,\mathrm I\) e \(\mathrm{IV}+\mathrm I\). Il segno non cambia.</p>
<p data-s="3">Seconda colonna: \(\mathrm{III}-\mathrm{II}\) e \(\mathrm{IV}-\mathrm{II}\).</p>
<p data-s="4">Nel terzo posto c’è uno zero: scambio \(\mathrm{III}\leftrightarrow\mathrm{IV}\). Secondo scambio, il segno torna \(+\).</p>
<p data-s="5">Prodotto della diagonale, con il segno: \[\det(A)=+\,1\cdot1\cdot2\cdot1=\ris2\]</p>
<div class="box esame" data-s="6"><span class="tag">Le domande che seguono</span>\(\det(2A)\)? Escono quattro fattori \(2\), uno per riga: \(2^4\cdot2=32\). \(\det(A^3)\)? Il determinante di un prodotto è il prodotto dei determinanti (Binet, fra poco): \(2^3=8\). Scrivi sempre “\(n\) scambi, quindi segno …”.</div>`,
      disegna(P) {
        const S = [{ M: Q0 }, { M: Q1, scambio: [0, 1], op: ['I ↔ II', '', '', ''] }, { M: Q2, op: ['', '', 'III − 2·I', 'IV + I'] }, { M: Q3, op: ['', '', 'III − II', 'IV − II'] }, { M: Q4, scambio: [2, 3], op: ['', '', 'III ↔ IV', ''] }];
        riduzione({ stati: S, P, p: [6.2, 5.9], size: 40, cw: 1.9, rh: 1.7, al: P(0), evid: (i, j) => P(5) > .5 && i === j ? C.ris : null });
        const f = P(4) > .5 ? 2 : P(1) > .5 ? 1 : 0, al = P(0); testo('scambi', [3.1, 12], C.muted, { ui: true, size: 21, al }); testo(String(f), [4.9, 12], C.ink, { ui: true, size: 30, al }); testo('segno', [7.1, 12], C.muted, { ui: true, size: 21, al }); const p = Math.max(1 - Math.abs(2 * P(1) - 1), 1 - Math.abs(2 * P(4) - 1)); rett(8.45, 11.25, 1.5, 1.5, f === 1 ? C.base : C.ris, { al, pieno: .15 + .5 * p, r: .25 }); scritta(f === 1 ? '−' : '+', [9.2, 12], f === 1 ? C.base : C.ris, { ui: true, size: 40, al, alone: false });
        testo('det = 2', [13.4, 12], C.ris, { size: 32, dritto: true, al: P(5) }); testo('det(2A) = 2^4 · 2 = 32', [4.4, 1.2], C.ink, { size: 25, dritto: true, al: P(6) }); testo('det(A^3) = 2^3 = 8', [11.8, 1.2], C.ink, { size: 25, dritto: true, al: P(6) });
      }
    },

/* 10 */ {
      id: 'laplace', titolo: 'Laplace: da una 3 × 3 a tre 2 × 2', stato: () => ({ l: 1 }), dur: { 1: 2 },
      html: String.raw`
<p data-s="0">Lo sviluppo di Laplace <b>abbassa la dimensione</b>: scrive un determinante \(3\times3\) con tre determinanti \(2\times2\), un \(4\times4\) con quattro \(3\times3\), e così via. Scelgo una riga, per esempio la prima.</p>
<p data-s="1">Per ogni suo elemento cancello la <b>sua riga e la sua colonna</b>: resta una matrice più piccola, e il suo determinante si chiama <b>minore</b>. Poi sommo elemento \(\cdot\) minore, con segni alternati \(+\,-\,+\): \[1\cdot0-2\cdot(-2)+1\cdot(-2)=\ris2\]</p>
<div class="box def" data-s="2"><span class="tag">Sviluppo di Laplace</span>Con \(\widehat A_{ij}\) indico \(A\) senza la riga \(i\) e la colonna \(j\). Lungo la riga \(i\): \[\det(A)=\sum_{j}(-1)^{i+j}a_{ij}\det(\widehat A_{ij})\] Lungo una colonna è uguale, sommando su \(i\).</div>
<p data-s="3">La cosa sorprendente: <b>qualunque</b> riga o colonna scelgo, il risultato è lo stesso. Prova tutte e sei le linee.</p>
<div class="cursori" data-s="3"><label><span>linea</span> <input type="range" data-st="l" min="1" max="6" step="1"><output data-out="nome"></output></label></div>
<div class="uscita" data-s="3"><span data-tex="m"></span></div>
<div class="box ricorda" data-s="4"><span class="tag">Per quali matrici funziona</span>Per <b>tutte</b> le matrici quadrate, di qualunque dimensione. Conviene quando una linea ha molti zeri, perché quegli addendi spariscono: qui la seconda riga o la prima colonna.</div>`,
      uscite: st => { const r = st.l <= 3, q = (st.l - 1) % 3; return { nome: (r ? 'riga ' : 'colonna ') + (q + 1), m: [0, 1, 2].map(k => { const [i, j] = r ? [q, k] : [k, q], s = sg(i, j); return (s < 0 ? '-' : k ? '+' : '') + D[i][j] + '\\cdot' + (MIN[i][j] < 0 ? `(${MIN[i][j]})` : MIN[i][j]); }).join('') + '=\\ris2' }; },
      disegna(P, st) {
        const al = P(0), l = P(3) > .3 ? st.l : 1, r = l <= 3, q = (l - 1) % 3; const Q = matrice(D, [8, 11.3], { al, size: 32, cw: 1.45, rh: 1.3, nome: 'A =', evid: (i, j) => (r ? i : j) === q ? C.dato : null });
        [0, 1, 2].forEach(i => [0, 1, 2].forEach(j => scritta(sg(i, j) > 0 ? '+' : '−', [Q.cella(i, j)[0] + 5.4, Q.riga(i)], sg(i, j) > 0 ? C.ris : C.base, { ui: true, size: 26, al: P(1) * ((r ? i : j) === q ? 1 : .35), alone: false }))); testo('segni', [13.4, 8.9], C.muted, { ui: true, size: 18, al: P(1) });
        [0, 1, 2].forEach(k => {
          const [i, j] = r ? [q, k] : [k, q], a = sp(P.lin(1), .28 * k, .28 * k + .4), x = 2.9 + 5.1 * k, y = 5.7, s = sg(i, j), R = matrice(D, [x, y], { al: a, size: 26, cw: 1.12, rh: 1.05, col: (m, n) => m === i && n === j ? C.dato : m === i || n === j ? C.linea : C.ink, evid: (m, n) => m === i && n === j ? C.dato : m !== i && n !== j ? C.ris : null });
          seg([R.x0 + .1, R.riga(i)], [R.x1 - .1, R.riga(i)], C.muted, { al: a * .5, w: 1.6 }); seg([R.cella(0, j)[0], R.y0 + .1], [R.cella(0, j)[0], R.y1 - .1], C.muted, { al: a * .5, w: 1.6 });
          testo((s > 0 ? '+' : '−') + ' ' + D[i][j] + ' · ' + (MIN[i][j] < 0 ? '(' + meno(MIN[i][j]) + ')' : MIN[i][j]), [x, 3.3], s > 0 ? C.ris : C.base, { size: 28, dritto: true, al: a });
        }); testo('somma = 2', [8, 1.6], C.ris, { size: 32, dritto: true, al: sp(P.lin(1), .85, 1) });
      }
    },

/* 11 */ {
      id: 'perchelaplace', titolo: 'Perché Laplace funziona, e a che serve', dur: { 2: 2, 3: 1.8 },
      html: String.raw`
<p data-s="0">Torno alle torri. In ognuna delle sei scelte c’è <b>una e una sola</b> torre nella prima riga: sull’\(1\), sul \(2\) o sull’altro \(1\). Raggruppo i sei prodotti così.</p>
<p data-s="1">Se la prima torre sta su \(a_{11}\), le altre due stanno nelle righe e colonne rimaste. Le scelte possibili sono proprio quelle del determinante \(2\times2\) rimasto: il <b>minore</b>.</p>
<p data-s="2">Se sta su \(a_{12}=2\), porto la sua colonna in prima posizione. È <b>uno scambio</b>, quindi compare un \(-\). Poi sono nel caso di prima.</p>
<p data-s="3">In generale, per portare \(a_{ij}\) nell’angolo servono \(i-1\) scambi di righe e \(j-1\) di colonne: il segno è \((-1)^{i+j}\). È la <b>scacchiera</b>, con il \(+\) in alto a sinistra.</p>
<div class="box spiega" data-s="4"><span class="tag">A che cosa serve</span><ul>
<li><b>Nei conti</b>: con una riga quasi tutta di zeri resta un solo minore.</li>
<li><b>Con un parametro</b>: Gauss può obbligarti a dividere per espressioni che possono annullarsi, Laplace no.</li>
<li><b>Nella teoria</b>: da qui nascono la formula dell’inversa e la regola di Cramer.</li></ul></div>`,
      disegna(P) {
        const f = 1 - P(3), al = P(0) * f, k = P(2), y = 7.6, cw = 2.1, rh = 1.9, X = j => 8 + (j - 1) * cw, Y = i => y + (1 - i) * rh, pos = [mix(X(0), X(1), k), mix(X(1), X(0), k), X(2)], att = k > .5 ? 1 : 0, sel = P(1);
        const bx = (x, yy, c, a) => rett(x - cw / 2 + .08, yy - rh / 2 + .08, cw - .16, rh - .16, c, { al: a, pieno: .24, bordo: false, r: .15 }), arco = Math.sin(Math.PI * k) * .9;
        bx(pos[att], Y(0), C.dato, al * sel); D.forEach((R, i) => R.forEach((t, j) => { if (!i && !sel) bx(pos[j], Y(0), C.dato, al); if (i && j !== att) bx(pos[j], Y(i), C.ris, al * sel * (k > 0 && k < 1 ? .35 : 1)); scritta(String(t), [pos[j] , Y(i) + (j === 1 ? arco * .35 : j === 0 ? -arco * .35 : 0)], sel > .5 && (j === att ? i : !i) ? C.muted : C.ink, { size: 46, dritto: true, al, alone: false }); }));
        [[X(0) - 1.25, 1], [X(2) + 1.25, -1]].forEach(([x, s]) => spezzata(Array.from({ length: 19 }, (_, i) => { const t = i / 18; return [x - s * 1.3 * t * (1 - t), y - 2.9 + 5.8 * t]; }), C.ink, { al, w: 2 }));
        testo(k > .5 ? '− 2 · det(minore)' : '+ 1 · det(minore)', [8, 3], k > .5 ? C.base : C.ris, { size: 32, dritto: true, al: al * (k > .5 ? k * 2 - 1 : sel * (1 - 2 * k)) }); testo('scambio: cambia il segno', [8, 11.8], C.base, { ui: true, size: 23, al: al * sp(P.lin(2), .1, .4) }); testo('una torre nella prima riga', [8, 11.8], C.dato, { ui: true, size: 22, al: al * (1 - sp(P.lin(2), 0, .1)) });
        const g = P(3), n = 5, l = 1.9, x0 = 3.25, y1 = 11.8, L = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [2, 3]]; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const c = sg(i, j) > 0 ? C.ris : C.base; rett(x0 + l * j, y1 - l * (i + 1), l, l, c, { al: g, pieno: .12, bordo: C.linea }); scritta(sg(i, j) > 0 ? '+' : '−', [x0 + l * (j + .5), y1 - l * (i + .5)], c, { ui: true, size: 34, al: g * .9, alone: false }); }
        const c = ([i, j]) => [x0 + l * (j + .82), y1 - l * (i + .82)]; spezzata(L.map(c), C.ink, { al: g, w: 3, fino: sp(P.lin(3), .3, 1) }); punto(c(L[0]), C.ink, { al: g, r: 6 }); if (P.lin(3) > .95) punto(c(L[5]), C.ink, { al: g, r: 6 }); testo('ogni passo, un cambio di segno', [8, 1.3], C.ink, { ui: true, size: 21, al: g }); testo('5 passi: a_{34} ha il segno −', [8, 12.7], C.base, { ui: true, size: 21, al: g });
      }
    },

/* 12 */ {
      id: 'invertibile', titolo: 'Determinante zero: non si torna indietro', dur: { 0: 2 },
      html: String.raw`
<p data-s="0">Prendo \[\errore S=\begin{pmatrix}2&1\\2&1\end{pmatrix},\qquad\det(\errore S)=2\cdot1-1\cdot2=0\] Le colonne sono allineate e tutto il piano finisce su <b>una retta</b>.</p>
<p data-s="1">Punti diversi finiscono nello stesso posto: \((1,0)\) e \((0,2)\) vanno tutti e due in \((2,2)\). Se conosco solo \((2,2)\) non posso sapere da dove venivo: l’inversa <b>non esiste</b>.</p>
<div class="box def" data-s="2"><span class="tag">Criterio di invertibilità</span>Per \(A\) quadrata \(n\times n\) sono la stessa cosa:<ul><li>\(\det(A)\ne0\);</li><li>\(A\) è invertibile;</li><li>\(\rg(A)=n\), cioè le colonne sono indipendenti;</li><li>\(A\underline x=\underline b\) ha una sola soluzione per ogni \(\underline b\).</li></ul></div>
<p data-s="3"><b>Perché.</b> Ogni operazione di Gauss moltiplica il determinante per un numero <b>diverso da zero</b>: \(-1\), \(\lambda\) oppure \(1\). Quindi “essere zero” non cambia durante la riduzione, e basta guardare la fine.</p>
<p data-s="4">Se ci sono \(n\) pivot la diagonale non ha zeri: \(\det\ne0\). Se i pivot sono meno di \(n\) l’ultima riga è tutta nulla: \(\det=0\).</p>`,
      disegna(P) {
        const S = [[2, 1], [2, 1]], f = 1 - P(3), g = piano({ u: 1.75, c: [1.4, 1.5] }), al = Math.min(1, P(0) * 3) * f, M0 = mix(I2, S, P(0)); g.fondo({ al: al * .8, nomi: false }); g.griglia(M0, { al: al * .6 }); g.poligono(QUA.map(p => app(M0, p)), C.ris, { al: al * (1 - P(0)), pieno: .3 }); g.retta(O, [1, 1], C.errore, { al: f * sp(P.lin(0), .7, 1), w: 3.4 });
        const q = P(1); [[1, 0], [0, 2]].forEach((p, i) => { g.punto(p, C.dato, { al: q * f, r: 7, testo: i ? '(0, 2)' : '(1, 0)', dy: i ? -20 : 22, dx: i ? -30 : 0 }); const b = [2, 2], e = mix(p, b, .93); g.freccia(som(e, p, -1), C.dato, { da: p, al: q * f, w: 2.2, dash: [7, 6], libera: true }); }); g.punto([2, 2], C.errore, { al: q * f, r: 8, testo: '(2, 2)', dx: 44, dy: 14 }); didascalia('il piano si schiaccia su una retta', al);
        const a = P(3), b = P(4), o = { size: 32, cw: 1.45, rh: 1.35 }; matrice([['✱', '·', '·'], [0, '✱', '·'], [0, 0, '✱']], [4.1, 8.2], { ...o, al: a, evid: (i, j) => i === j ? C.ris : null, col: (i, j) => i > j ? C.muted : C.ink }); matrice([['✱', '·', '·'], [0, '✱', '·'], [0, 0, 0]], [11.9, 8.2], { ...o, al: a, evid: (i, j) => i === 2 ? C.errore : null, col: (i, j) => i > j || i === 2 ? C.muted : C.ink });
        testo('n pivot', [4.1, 11.1], C.ris, { ui: true, size: 23, al: a }); testo('meno di n pivot', [11.9, 11.1], C.errore, { ui: true, size: 23, al: a }); testo('det ≠ 0', [4.1, 5], C.ris, { size: 32, dritto: true, al: b }); testo('det = 0', [11.9, 5], C.errore, { size: 32, dritto: true, al: b }); testo('invertibile', [4.1, 3.8], C.ris, { ui: true, size: 21, al: b }); testo('non invertibile', [11.9, 3.8], C.errore, { ui: true, size: 21, al: b }); testo('✱ = pivot, diverso da 0', [8, 1.6], C.muted, { ui: true, size: 18, al: a });
      }
    },

/* 13 */ {
      id: 'binet', titolo: 'Binet: due ingrandimenti di fila', dur: { 0: 1.6, 1: 1.6 },
      html: String.raw`
<p data-s="0">Applico prima una matrice \(\dato B\) che <b>raddoppia</b> le aree: \[\dato B=${pm(H)},\qquad\det(\dato B)=2\]</p>
<p data-s="1">Poi una matrice \(\due A\) che le <b>triplica</b>. In tutto l’area fa \(1\to2\to6\). \[\due A=${pm(F)},\qquad\det(\due A)=3\]</p>
<div class="box def" data-s="2"><span class="tag">Teorema di Binet</span>\[\det(AB)=\det(A)\det(B)\] Fare \(B\) e poi \(A\) è la matrice \[AB=${pm(FH)},\qquad\det(AB)=2\cdot3-0\cdot2=6\]</div>
<div class="box spiega" data-s="3"><span class="tag">Dimostrazione</span>Se \(A\) è invertibile, è un prodotto di matrici elementari, cioè di operazioni di Gauss. Ognuna moltiplica il determinante di ciò che ha a destra per il suo fattore: i fattori insieme fanno \(\det(A)\), che a destra ci sia \(I\) oppure \(B\). Se \(A\) non è invertibile, neanche \(AB\) lo è, perché \(\rg(AB)\le\rg(A)\): i due membri sono \(0\).</div>
<p data-s="4"><b>A che serve.</b> A non fare conti: \[\det(A^k)=\det(A)^k\qquad\det(A^{-1})=\frac1{\det(A)}\] La seconda viene da \(AA^{-1}=I\): tornare indietro divide le aree. E \(\det(AB)=\det(BA)\) anche se \(AB\ne BA\).</p>
<div class="box att" data-s="5"><span class="tag">Con la somma non vale</span>\(\det(I+I)=\det(2I)=4\), ma \(\det(I)+\det(I)=2\). Moltiplicativo sì, additivo no.</div>`,
      disegna(P) {
        const g = piano({ in: [.4, .4, 10, 13.2], u: 1.75, c: [1.6, 2.4] }), al = P(0), fine = 1 - P(5), M1 = P(1) > 0 ? mul(mix(I2, F, P(1)), H) : mix(I2, H, P(0)); g.fondo({ al: al }); g.griglia(M1, { al: al * .5 * fine, col: P(1) > .5 ? C.due : C.dato });
        g.poligono(QUA, C.muted, { al: al * .9 * fine, pieno: .2 }); g.poligono(QUA.map(p => app(M1, p)), C.ris, { al: al * fine, pieno: .28 }); if (P(0) > .9) testo('area ' + (P(1) > .5 ? 6 : 2), g.p(app(M1, [.5, .5])), C.ris, { ui: true, size: 25, al: al * fine * Math.abs(2 * P(1) - 1), dy: P(1) > .5 ? -4 : 0 });
        const q = P(5); g.poligono([O, [2, 0], [2, 2], [0, 2]], C.errore, { al: q, pieno: .15 }); g.poligono(QUA, C.ris, { al: q, pieno: .35 }); testo('1', g.p([.5, .5]), C.ris, { ui: true, size: 24, al: q }); testo('2I: area 4', g.p([1, 2.35]), C.errore, { ui: true, size: 22, al: q });
        const x = 13.3, o = { size: 25, cw: .95, rh: .95 }; matrice(H, [x, 12], { ...o, al, nome: 'B =', col: () => C.dato }); testo('× 2', [x - .4, 10.5], C.dato, { ui: true, size: 21, al }); matrice(F, [x, 8.7], { ...o, al: P(1), nome: 'A =', col: () => C.due }); testo('× 3', [x - .4, 7.2], C.due, { ui: true, size: 21, al: P(1) }); seg([11, 6.4], [15.4, 6.4], C.linea, { al: P(2) }); matrice(FH, [x, 5], { ...o, al: P(2), nome: 'AB =', col: () => C.ris }); testo('× 6', [x - .4, 3.5], C.ris, { ui: true, size: 23, al: P(2) }); testo('A^{−1}:  × 1/3', [x - .2, 1.7], C.due, { size: 22, dritto: true, al: P(4) });
      }
    },

/* 14 */ {
      id: 'inversa', titolo: 'L’inversa con i cofattori', stato: () => ({ n: 6 }), dur: { 3: 2 },
      html: String.raw`
<p data-s="0">Con Laplace si scrive una <b>formula</b> per l’inversa. Uso \[A=${pm(D)},\qquad\det(A)=2\]</p>
<p data-s="1"><b>1. I nove minori.</b> Al posto \((i,j)\) metto il determinante che resta togliendo riga \(i\) e colonna \(j\).</p>
<div class="cursori" data-s="1"><label><span>posto</span> <input type="range" data-st="n" min="1" max="9" step="1"><output data-out="p"></output></label></div>
<div class="uscita" data-s="1"><span data-tex="m"></span></div>
<p data-s="2"><b>2. I segni a scacchiera.</b> Un minore con il suo segno si chiama <b>cofattore</b>.</p>
<p data-s="3"><b>3. La trasposta.</b> Ribalto rispetto alla diagonale: le righe diventano colonne. Questa matrice \(C\) si chiama <b>aggiunta</b>.</p>
<p data-s="4"><b>4. Divido per il determinante.</b> \[A^{-1}=\frac1{\det(A)}\,C=\frac12${pm(AGG)}\]</p>
<div class="box esame" data-s="5"><span class="tag">All’esame</span>Se \(\det(A)=0\) scrivi “non è invertibile” e hai finito. Altrimenti controlla una riga: la prima di \(A\) per le tre colonne di \(C\) deve dare \((2,0,0)\). Per una \(3\times3\) va bene questo metodo oppure \((A\mid I)\to(I\mid A^{-1})\); per una \(4\times4\) servirebbero sedici determinanti \(3\times3\), quindi usa Gauss.</div>
<div class="box spiega" data-s="6"><span class="tag">Un solo elemento</span>Se ti serve solo il posto \((1,3)\) dell’inversa, basta un cofattore: quello con gli indici scambiati, riga \(3\) e colonna \(1\). Qui \((A^{-1})_{13}=\frac{1}{2}\).</div>`,
      uscite: st => { const i = Math.floor((st.n - 1) / 3), j = (st.n - 1) % 3; return { p: `riga ${i + 1}, colonna ${j + 1}`, m: String.raw`\det${pm(senza(D, i, j))}=${MIN[i][j]}` }; },
      disegna(P, st) {
        const i0 = Math.floor((st.n - 1) / 3), j0 = (st.n - 1) % 3, al = P(0), k = P(1), solo = P(2) < .5; const Q = matrice(D, [4.6, 10.9], { al, size: 34, cw: 1.5, rh: 1.4, nome: 'A =', evid: (i, j) => k > .5 && solo ? (i !== i0 && j !== j0 ? C.ris : null) : null, col: (i, j) => k > .5 && solo && (i === i0 || j === j0) ? C.linea : C.dato });
        const s2 = P(2), s3 = P(3), s4 = P(4), cx = 8.2, cy = 4.7, cw = 2.25, rh = 1.55, val = (i, j) => s2 > .5 ? COF[i][j] : MIN[i][j], tit = s4 > .5 ? 'A^{−1} = C / 2' : s3 > .5 ? 'C = trasposta dei cofattori' : s2 > .5 ? 'cofattori' : 'minori';
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const a = [cx + (j - 1) * cw, cy + (1 - i) * rh], b = [cx + (i - 1) * cw, cy + (1 - j) * rh], e = sp(P.lin(3), .05, .95), g = Math.sin(Math.PI * e) * .3 * Math.sign(j - i), p = som(mix(a, b, e), [g, g]), cam = sg(i, j) < 0 && MIN[i][j], h = cam ? Math.abs(2 * s2 - 1) : 1, fin = s4 > .5 ? txt(COF[i][j] / 2) : txt(val(i, j));
          if (solo && k > .5 && i === i0 && j === j0) rett(a[0] - .85, a[1] - .7, 1.7, 1.4, C.ris, { al: k, pieno: .26, bordo: false, r: .12 }); if (s2 > 0 && s3 < .02) rett(a[0] - .85, a[1] - .7, 1.7, 1.4, sg(i, j) > 0 ? C.ris : C.base, { al: s2, pieno: .1, bordo: false, r: .12 });
          scritta(meno(fin), p, s4 > .5 ? C.ris : s2 > .5 && sg(i, j) < 0 && MIN[i][j] ? C.base : C.ink, { size: 36, dritto: true, al: k * h * (s4 > 0 && s4 < 1 ? Math.abs(2 * s4 - 1) : 1), alone: false }); }
        [[cx - 3.5, 1], [cx + 3.5, -1]].forEach(([x, s]) => spezzata(Array.from({ length: 19 }, (_, i) => { const t = i / 18; return [x - s * 1.28 * t * (1 - t), cy - 2.4 + 4.8 * t]; }), C.ink, { al: k, w: 2 })); testo(tit, [cx, 7.75], s4 > .5 ? C.ris : C.ink, { size: 24, dritto: true, al: k });
        seg([cx - 3, cy + 2.05], [cx + 3, cy - 2.05], C.muted, { al: Math.sin(Math.PI * P(3)), dash: [6, 6] }); testo('det(A) = 2', [11.8, 11.9], C.dato, { size: 27, dritto: true, al }); testo('≠ 0, quindi A è invertibile', [11.8, 10.9], C.muted, { ui: true, size: 20, al }); testo('prima riga di A per C: (2, 0, 0)', [8, 1.2], C.ris, { ui: true, size: 21, al: P(5) });
      }
    },

/* 15 */ {
      id: 'trasposta', titolo: 'Perché bisogna trasporre',
      html: String.raw`
<p data-s="0">Provo il prodotto \(A\cdot C\) e guardo un posto sulla diagonale: prima riga di \(A\) per prima colonna di \(C\). \[1\cdot0+2\cdot2+1\cdot(-2)=\ris2\] Elementi della prima riga per i <b>loro</b> cofattori: è lo sviluppo di Laplace, quindi viene \(\det(A)\).</p>
<p data-s="1">Ora un posto fuori dalla diagonale: prima riga di \(A\) per la <b>seconda</b> colonna di \(C\), cioè per i cofattori della seconda riga. \[1\cdot(-1)+2\cdot(-1)+1\cdot3=0\]</p>
<p data-s="2">Non è un caso. I cofattori della riga \(2\) non dipendono dalla riga \(2\), che viene cancellata. Quindi quella somma è lo sviluppo di Laplace di una matrice <b>con la riga \(1\) copiata al posto della \(2\)</b>: due righe uguali, determinante \(0\).</p>
<p data-s="3">Vale per tutti i posti: \[A\cdot C=\begin{pmatrix}2&0&0\\0&2&0\\0&0&2\end{pmatrix}=\det(A)\,I\] e dividendo per \(\det(A)\) si ottiene l’inversa.</p>
<div class="box ricorda" data-s="4"><span class="tag">Quindi</span>Nel prodotto le <b>righe</b> di \(A\) incontrano le <b>colonne</b> di \(C\): perché ogni riga trovi i suoi cofattori, questi devono stare in colonna. Ecco la trasposta, ed ecco perché gli indici si scambiano: \[(A^{-1})_{ij}=\frac{(-1)^{i+j}\det(\widehat A_{\due{ji}})}{\det(A)}\]</div>`,
      disegna(P) {
        const al = P(0), j0 = P(1) > .5 ? 1 : 0, tutti = P(3) > .5, o = { size: 33, cw: 1.4, rh: 1.4 }, y = 10.2; const Q = matrice(D, [2.9, y], { ...o, cw: 1.25, al, col: () => C.dato, evid: (i, j) => !tutti && i === 0 ? C.dato : null }), R = matrice(AGG, [7.75, y], { ...o, cw: 1.3, al, evid: (i, j) => !tutti && j === j0 ? C.base : null }); testo('A', [2.9, Q.y1 + .6], C.dato, { size: 28, al }); testo('C', [7.75, R.y1 + .6], C.ink, { size: 28, al }); testo('·', [5.25, y], C.ink, { size: 40, al }); testo('=', [10.55, y], C.ink, { size: 34, al });
        matrice(I3.map(r => per(2, r)), [13.4, y], { ...o, cw: 1.25, al, vis: (i, j) => i === 0 && j === 0 ? 1 : i === 0 && j === 1 ? P(1) : P(3), col: (i, j) => i === j ? C.ris : C.muted, evid: (i, j) => !tutti && i === 0 && j === j0 ? C.ris : tutti && i === j ? C.ris : null }); testo(tutti ? 'colonna i = cofattori della riga i' : 'cofattori della riga ' + (j0 + 1), [tutti ? 7.75 : R.cella(0, j0)[0], R.y0 - .65], tutti ? C.muted : C.base, { ui: true, size: 20, al });
        const a = P(2), E = [D[0], D[0], D[2]], X = matrice(E, [6.4, 4], { ...o, al: a, evid: i => i < 2 ? C.errore : null }); testo('riga 1', [X.x1 + 1.4, X.riga(0)], C.errore, { ui: true, size: 21, al: a }); testo('riga 1, copiata', [X.x1 + 2.2, X.riga(1)], C.errore, { ui: true, size: 21, al: a }); testo('det = 0', [2, 4], C.errore, { size: 28, dritto: true, al: a });
      }
    },

/* 16 */ {
      id: 'cramer', titolo: 'Cramer: le incognite come rapporti di aree', dur: { 1: 1.8 },
      html: String.raw`
<p data-s="0">Un sistema chiede <b>quanti \(\dato v\) e quanti \(\due w\)</b> servono per fare \(\ris b\): \[\begin{cases}3x+2y=4\\x+2y=0\end{cases}\qquad x\,\dato v+y\,\due w=\ris{(4,0)}\]</p>
<p data-s="1">Metto \(\ris b\) al posto di \(\dato v\). Il parallelogramma di lati \(\ris b\) e \(\due w\) è quello di lati \(x\dato v\) e \(\due w\), solo scivolato: ha area \(x\) volte \(\det(A)\). \[\det(\ris b,\due w)=x\,\det(\dato v,\due w)\]</p>
<p data-s="2">Quindi \(x\) è un rapporto di aree: \[x=\frac{\det(\ris b,\due w)}{\det(\dato v,\due w)}=\frac{8}{4}=2\] e, allo stesso modo, \(y=\dfrac{\det(\dato v,\ris b)}{\det(\dato v,\due w)}=\dfrac{-4}4=-1\).</p>
<div class="box def" data-s="3"><span class="tag">Regola di Cramer</span>Se \(\det(A)\ne0\), l’unica soluzione di \(A\underline x=\underline b\) è \[x_i=\frac{\det(A_i)}{\det(A)}\] dove \(A_i\) è \(A\) con \(\underline b\) <b>al posto della colonna</b> \(i\).</div>
<p data-s="4">Nella \(3\times3\) guida, con \(\underline b=${vec(b3)}\), i tre determinanti sono \(${cram.join(',\\;')}\). Diviso \(2\): \[(x,y,z)=${vec(cram.map(x => x / 2))}\]</p>
<div class="box att" data-s="5"><span class="tag">Quando usarla</span>Per le \(2\times2\), con un parametro, o se serve una sola incognita. Se \(\det(A)=0\) <b>non dice nulla</b>: il sistema può avere infinite soluzioni o nessuna, e si decide con Gauss.</div>`,
      disegna(P) {
        const f = 1 - P(4), g = piano({ u: 1.38, c: [3.7, 1.4] }), al = P(0) * f, b = [4, 0], e = sp(P.lin(1), .05, .4), s = sp(P.lin(1), .5, 1), a = P(1) > 0 ? mix(mix(v, per(2, v), e), b, s) : v; g.fondo({ al }); g.retta(O, w, C.due, { al: al * P(1) * .7, dash: [6, 7], w: 1.4 }); g.retta(per(2, v), w, C.due, { al: al * P(1) * .7, dash: [6, 7], w: 1.4 });
        para(g, v, w, { al: al * (1 - .6 * P(1)), pieno: .3, col: C.muted }); para(g, a, w, { al: al * P(1), pieno: .25, col: C.ris }); g.freccia(per(2, v), C.dato, { al: al * P(1), w: 2.4, dash: [7, 6], testo: '2v', a: 'punta' });
        g.freccia(v, C.dato, { al, testo: 'v', w: 4, dy: -14, dx: -8 }); g.freccia(w, C.due, { al, testo: 'w', w: 4, dx: -14 }); g.freccia(b, C.ris, { al, testo: 'b', w: 4, dy: 18 }); if (P(1) > .9 || !P(1)) testo(P(1) ? 'area 8 = 2 · 4' : 'area 4', g.p(P(1) ? [3.35, .42] : [2.3, 1.5]), P(1) ? C.ris : C.muted, { ui: true, size: 23, al });
        testo('x = 8 / 4 = 2', [12.6, 1.6], C.ris, { size: 28, dritto: true, al: P(2) * f });
        const q = P(4), o = { size: 28, cw: 1.12, rh: 1.12 }; matrice(D, [5.4, 11], { ...o, al: q, nome: 'A =', col: () => C.dato }); matrice(b3.map(x => [x]), [12, 11], { ...o, al: q, nome: 'b =', col: () => C.ris });
        [0, 1, 2].forEach(j => { const z = sp(P.lin(4), .2 + .2 * j, .55 + .2 * j), x = 2.9 + 5.1 * j; matrice(concol(D, j, b3), [x, 6], { ...o, al: z, col: (_, k) => k === j ? C.ris : C.dato, evid: (_, k) => k === j ? C.ris : null }); testo('det(A_' + (j + 1) + ') = ' + meno(cram[j]), [x, 3.7], C.ink, { size: 25, dritto: true, al: z }); testo('xyz'[j] + ' = ' + meno(cram[j] / 2), [x, 2.5], C.ris, { size: 28, al: z }); });
      }
    },

/* 17 */ {
      id: 'orlati', titolo: 'Il rango con gli orlati',
      html: String.raw`
<p data-s="0">Il determinante esiste solo per le matrici quadrate, ma serve a trovare il rango di <b>qualunque</b> matrice. Il rango è l’ordine del più grande <b>minore non nullo</b>, cioè del più grande quadrato, preso scegliendo righe e colonne, con determinante \(\ne0\).</p>
<p data-s="1">Cerco un \(2\times2\) non nullo: \[\det\begin{pmatrix}1&2\\0&1\end{pmatrix}=1\ne0\] Quindi il rango è <b>almeno</b> \(2\).</p>
<p data-s="2">Per arrivare a \(3\) servirebbe un \(3\times3\) non nullo. In tutto sono quattro, ma basta provare quelli che <b>contengono</b> il quadrato già trovato, aggiungendo una riga e una colonna: sono gli <b>orlati</b>. Primo: \(\det=0\).</p>
<p data-s="3">Secondo orlato: anche questo vale \(0\). Non ce ne sono altri, quindi \(\rg(A)=2\).</p>
<div class="box spiega" data-s="4"><span class="tag">Perché bastano gli orlati</span>Un orlato nullo dice che la colonna aggiunta dipende dalle prime due, almeno nelle righe che guarda. Se sono tutti nulli dipende <b>in tutte le righe</b>. Qui \(c_3=-2c_1+c_2\) e \(c_4=c_1+c_2\): le colonne del quadrato generano le altre.</div>
<div class="box esame" data-s="5"><span class="tag">Quanti sono, e quando conviene</span>In una matrice \(m\times n\), gli orlati di un quadrato \(r\times r\) sono \((m-r)(n-r)\): qui \(1\cdot2=2\). Se ne trovi uno <b>non nullo</b> il rango sale: riparti da quello. Conviene con matrici piccole o con un parametro; altrimenti Gauss è più rapido.</div>`,
      disegna(P) {
        const al = P(0), f = P(4) > .5 ? 3 : P(3) > .5 ? 2 : P(2) > .5 ? 1 : 0, c = f === 1 ? 2 : f === 2 ? 3 : -1; const Q = matrice(OR, [7.4, 9.2], { al, size: 44, cw: 2, rh: 1.75, nome: 'A =', evid: (i, j) => i < 2 && j < 2 && P(1) > .5 ? C.ris : c > 0 && (i === 2 && (j < 2 || j === c) || j === c) ? C.base : null });
        [0, 1, 2, 3].forEach(j => scritta('c_' + (j + 1), [Q.cella(0, j)[0], Q.y1 + .55], C.muted, { size: 22, al })); const a = P(1) * (1 - P(2)); testo('quadrato 2 × 2: det = 1', [7.4, 4.9], C.ris, { ui: true, size: 23, al: a }); testo('rango almeno 2', [7.4, 3.7], C.ink, { ui: true, size: 21, al: a });
        const E = j => OR.map(r => [r[0], r[1], r[j]]), or = (j, x, z) => { matrice(E(j), [x, 3.6], { size: 27, cw: 1.1, rh: 1.05, al: z, evid: (m, n) => m < 2 && n < 2 ? C.ris : C.base }); testo('det = 0', [x + 3.1, 3.6], C.base, { size: 26, dritto: true, al: z }); }; const g = 1 - P(4); or(2, 3.1, P(2) * g); or(3, 10.6, P(3) * g);
        testo('c_3 = −2c_1 + c_2', [5, 4], C.ris, { size: 29, al: P(4) }); testo('c_4 = c_1 + c_2', [11, 4], C.ris, { size: 29, al: P(4) }); testo('rango = 2', [8, 2.2], C.ink, { size: 32, dritto: true, al: P(4) });
      }
    },

/* 18 */ {
      id: 'parametro', titolo: 'Esercizio da esame: un parametro', stato: () => ({ k: 1 }),
      html: String.raw`
<p data-s="0">Per quali \(k\) la matrice non è invertibile? E che rango ha per quei valori? \[A_k=\begin{pmatrix}k&3&1\\1&k&1\\0&1&1\end{pmatrix}\] Muovi \(k\): il determinante cambia, e in due punti vale zero.</p>
<div class="cursori" data-s="0"><label><span>\(k\)</span> <input type="range" data-st="k" min="-3" max="4" step="0.5"><output data-out="kk"></output></label></div><div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1"><b>1.</b> Laplace lungo la terza riga, che <b>non contiene \(k\)</b> e ha uno zero: \[-1\cdot(k-1)+1\cdot(k^2-3)=k^2-k-2\]</p>
<p data-s="2"><b>2.</b> Scompongo: \(k^2-k-2=(k-2)(k+1)\). Non è invertibile per \[k=2\qquad\text{e}\qquad k=-1\] Per tutti gli altri valori il rango è \(3\).</p>
<p data-s="3"><b>3.</b> Il rango nei casi speciali si guarda <b>a mano</b>, con il numero al posto di \(k\). Per \(k=2\) scambio \(\mathrm I\leftrightarrow\mathrm{II}\) e tolgo \(2\) volte la prima: \[${pm(Ak(2))}\to\begin{pmatrix}1&2&1\\0&-1&-1\\0&1&1\end{pmatrix}\] Le ultime due righe sono opposte: \(\rg=2\).</p>
<p data-s="4"><b>4.</b> Il nucleo è l’insieme delle soluzioni di \(A_k\underline x=\underline0\). La sua dimensione è \(n-\rg\): per \(k=2\) \[\dim\Ker(A_2)=3-2=1\]</p>
<div class="box esame" data-s="5"><span class="tag">Che cosa scrivere</span>“\(\det(A_k)=(k-2)(k+1)\), quindi per \(k\ne2,-1\) la matrice è invertibile e il rango è \(3\).” Poi i valori speciali uno per uno. Errore tipico: dire che dove \(\det=0\) il rango è sempre \(2\). È solo <b>minore di \(3\)</b>: va controllato. Basta un minore \(2\times2\) non nullo per concludere che è \(2\).</div>`,
      uscite: st => { const x = det(Ak(st.k)); return { kk: num(st.k, 1).replace('.0', '').replace('.', ','), frase: `det = ${num(x, 2).replace(/\.?0+$/, '').replace('.', ',') || '0'}, rango ${rg(Ak(st.k))}${x ? ': invertibile' : ': non invertibile'}` }; },
      disegna(P, st) {
        const al = P(0), k = st.k, x = det(Ak(k)), g = grafico({ x: [-3.3, 4.3], y: [-3.5, 10.8], in: [1.2, .9, 8.6, 11.8] }); g.assi({ al, tx: [-3, -2, -1, 1, 2, 3, 4], ty: false, assey: false }); seg(g.p(0, -3.5), g.p(0, 10.8), C.muted, { al: al * .5, w: 1.4 }); scritta('k', g.p(4.35, .55), C.muted, { size: 21, al }); scritta('det(A_k)', som(g.p(0, 10.5), [1.35, .2]), C.dato, { size: 22, al }); g.curva(t => t * t - t - 2, C.dato, { al, w: 3.2, da: -3.1, a: 4.1 });
        [-1, 2].forEach(r => { punto(g.p(r, 0), C.errore, { al: Math.max(P(2), !x && r === k ? al : 0), r: 9 }); testo('k = ' + meno(r), g.p(r, 0), C.errore, { size: 20, dritto: true, al: P(2), dy: -24, dx: r < 0 ? 34 : -34 }); }); seg(g.p(k, 0), g.p(k, x), C.base, { al, w: 2.4, dash: [6, 5] }); punto(g.p(k, x), C.base, { al, r: 8 });
        const Q = matrice(Ak(k).map(r => r.map(t => num(t, 1).replace('.0', '').replace('.', ','))), [12.9, 9.7], { al, size: 30, cw: 1.45, rh: 1.3, col: (i, j) => i === j && i < 2 ? C.base : C.ink, evid: i => i === 2 && P(1) > .5 && P(2) < .5 ? C.dato : null }); testo('det = ' + num(x, 2).replace(/\.?0+$/, '').replace('.', ','), [12.9, Q.y0 - .95], x ? C.ris : C.errore, { size: 28, dritto: true, al }); testo('rango ' + rg(Ak(k)), [12.9, Q.y0 - 2], x ? C.ris : C.errore, { ui: true, size: 23, al });
        testo('(k − 2)(k + 1)', [12.9, 3.7], C.dato, { size: 26, dritto: true, al: P(2) }); testo('dim Ker = 3 − 2 = 1', [12.9, 2.4], C.due, { size: 24, dritto: true, al: P(4) });
      }
    },

/* 19 */ {
      id: 'laboratorio', titolo: 'Laboratorio: il determinante di una funzione', stato: () => ({ a: [2, 0], b: [1, 1] }),
      html: String.raw`
<p data-s="0">Trascina \(\dato{f(e_1)}\) e \(\due{f(e_2)}\), cioè le colonne di \(A\). La casetta grigia ha area \(1{,}5\); quella colorata è la sua immagine.</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<div data-s="1"><p>Quattro esperimenti:</p><ol>
<li>colonne \((1,0)\) e \((1,1)\): la casetta si inclina, ma \(\det=1\), area uguale;</li>
<li>colonne \((0,1)\) e \((1,0)\): \(\det=-1\), la casetta è <b>allo specchio</b>;</li>
<li>colonne allineate: la casetta sparisce;</li>
<li>scambia fra loro due colonne qualsiasi: cambia solo il segno.</li></ol></div>
<div class="box def" data-s="2"><span class="tag">Determinante di un endomorfismo</span>Se \(f\) va da uno spazio in sé stesso, \(\det(f)\) è il determinante della sua matrice in una base <b>qualsiasi</b>, la stessa in partenza e in arrivo. Non importa quale: se cambio base \(A'=P^{-1}AP\), e per Binet \[\det(A')=\tfrac1{\det(P)}\det(A)\det(P)=\det(A)\]</div>
<p data-s="3">È naturale: “di quanto \(f\) ingrandisce le aree” è un fatto che riguarda \(f\), non il modo di scriverla. E \(f\) è un isomorfismo (cioè invertibile) esattamente quando \(\det(f)\ne0\).</p>`,
      uscite: st => { const x = d2(st.a, st.b); return { m: String.raw`\det${pm(T([st.a, st.b]))}=${x}`, frase: x === 0 ? 'Area 0: f non è invertibile.' : `Area della casetta: 1,5 · ${Math.abs(x)} = ${String(1.5 * Math.abs(x)).replace('.', ',')}${x < 0 ? '. Segno −: è ribaltata.' : '.'}` }; },
      maniglie: (P, st) => ['a', 'b'].map((k, i) => ({ p: pl.p(st[k]), col: i ? C.due : C.dato, muovi: q => { const x = aggancia(pl.inv(q)); st[k] = [clamp(x[0], -2, 4), clamp(x[1], -2, 4)]; } })),
      disegna(P, st) {
        const al = P(0), M0 = T([st.a, st.b]), x = det(M0), casa = [[0, 0], [1, 0], [1, 1], [.5, 2], [0, 1]], porta = [[.15, 0], [.4, 0], [.4, .55], [.15, .55]], col = x < 0 ? C.base : C.ris; pl.fondo({ al }); if (x) pl.griglia(M0, { al: al * .45, col }); pl.poligono(casa, C.muted, { al: al * .9, pieno: .12 }); pl.poligono(porta, C.muted, { al: al * .9, pieno: .3 });
        if (x) { pl.poligono(casa.map(p => app(M0, p)), col, { al, pieno: .28, w: 2.4 }); pl.poligono(porta.map(p => app(M0, p)), col, { al, pieno: .5 }); } if (st.a[0] || st.a[1]) pl.freccia(st.a, C.dato, { al, testo: 'f(e_1)', w: 4 }); if (st.b[0] || st.b[1]) pl.freccia(st.b, C.due, { al, testo: 'f(e_2)', w: 4 });
      }
    },

/* 20 */ {
      id: 'metodo', titolo: 'Quale metodo scegliere',
      html: String.raw`
<p data-s="0">I metodi danno tutti lo stesso numero: scegli quello con meno conti. Prima di partire <b>guarda la matrice</b>: due righe uguali o proporzionali, o una riga di zeri, danno subito \(0\).</p>
<p data-s="1"><b>\(3\times3\)</b>: Sarrus, oppure Laplace se c’è uno zero.</p>
<p data-s="2"><b>Una linea quasi tutta di zeri</b>: Laplace lungo quella linea. Resta un solo minore: \[\det\begin{pmatrix}1&4&2\\0&3&0\\1&5&4\end{pmatrix}=+3\cdot(1\cdot4-2\cdot1)=6\]</p>
<p data-s="3"><b>\(4\times4\) o più</b>: Gauss, con il conto degli scambi. Puoi anche creare gli zeri in una colonna con Gauss e poi sviluppare con Laplace lungo quella colonna.</p>
<p data-s="4"><b>Un blocco di zeri nell’angolo</b>: il determinante è il prodotto dei due blocchi sulla diagonale. Qui \(1\cdot3=3\). Il blocco in alto a destra non conta. Senza il blocco di zeri la regola è <b>falsa</b>.</p>
<div class="box esame" data-s="5"><span class="tag">Controllo finale</span>Rifai il conto lungo un’altra riga o colonna: se i due numeri sono diversi c’è un errore, quasi sempre un segno.</div>`,
      disegna(P) {
        const r = (k, y, t, s) => { const a = P(k); punto([1.1, y], C.base, { al: a, r: 15 }); scritta(String(k), [1.1, y], C.fondo, { ui: true, size: 22, al: a, alone: false }); testo(t, [2, y + .4], C.ink, { ui: true, size: 22, al: a, align: 'left' }); testo(s, [2, y - .5], C.muted, { ui: true, size: 19, al: a, align: 'left' }); }, o = { size: 22, cw: .95, rh: .85 }, x = 12.9;
        r(1, 12, '3 × 3', 'Sarrus o Laplace'); matrice(D, [x, 12], { ...o, al: P(1) }); r(2, 8.8, 'una linea di zeri', 'Laplace: resta un minore'); matrice([[1, 4, 2], [0, 3, 0], [1, 5, 4]], [x, 8.8], { ...o, al: P(2), evid: (i, j) => i === 1 ? C.dato : j !== 1 ? C.ris : null });
        r(3, 5.4, '4 × 4', 'Gauss, contando gli scambi'); matrice([[1, 1, 0, -1], [0, 1, 1, 2], [0, 0, 2, -1], [0, 0, 0, 1]], [x, 5.4], { ...o, al: P(3), evid: (i, j) => i === j ? C.ris : null, col: (i, j) => i > j ? C.muted : C.ink }); r(4, 1.95, 'blocco di zeri', 'prodotto dei due blocchi'); matrice([[1, 2, 7, 5], [1, 3, 4, 6], [0, 0, 2, 1], [0, 0, 3, 3]], [x, 1.95], { ...o, rh: .72, al: P(4), evid: (i, j) => i < 2 && j < 2 || i > 1 && j > 1 ? C.ris : null, col: (i, j) => (i > 1) !== (j > 1) ? C.muted : C.ink });
      }
    },

/* 21 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> \(A\) è \(4\times4\) e \(\det(A)=3\). Scambio due righe e poi moltiplico <b>una</b> riga per \(2\). Il nuovo determinante è</p>
<button data-r="no">\(6\)</button><button data-r="no">\(-48\)</button><button data-r="si">\(-6\)</button></div>
<p data-s="1">Lo scambio dà \(-3\), la riga raddoppiata dà \(-6\). \(-48\) verrebbe raddoppiando tutte e quattro le righe, perché \(2^4=16\).</p>
<div class="domanda" data-s="1"><p><b>2.</b> \(B\) è \(3\times3\) con \(\det(B)=2\). Quanto vale \(\det(3B)\)?</p>
<button data-r="no">\(6\)</button><button data-r="si">\(54\)</button><button data-r="no">\(18\)</button></div>
<p data-s="2">Escono tre fattori \(3\), uno per riga: \(27\cdot2=54\).</p>
<div class="domanda" data-s="2"><p><b>3.</b> Per calcolare il posto \((1,3)\) di \(A^{-1}\) con i cofattori, da \(A\) cancello</p>
<button data-r="no">riga \(1\) e colonna \(3\)</button><button data-r="si">riga \(3\) e colonna \(1\)</button><button data-r="no">riga \(1\) e colonna \(1\)</button></div>
<p data-s="3">Gli indici si scambiano per via della trasposta. Il segno invece è lo stesso, perché \(1+3=3+1\).</p>
<div class="domanda" data-s="3"><p><b>4.</b> In una \(3\times5\) hai trovato un minore \(2\times2\) non nullo. Quanti \(3\times3\) devi controllare per sapere se il rango è \(2\)?</p>
<button data-r="no">Tutti e \(10\)</button><button data-r="si">\(3\)</button><button data-r="no">Uno: se è nullo, il rango è \(2\)</button></div>
<p data-s="4">Solo gli orlati: \((3-2)(5-2)=3\). Uno solo nullo non basta: gli altri due potrebbero non esserlo.</p>`,
      disegna(P) {
        const f = P(3) > .5 ? 3 : P(2) > .5 ? 2 : P(1) > .5 ? 1 : 0, a = f ? clamp(P(f) * 2 - 1) : P(0), box = (t, x, y, c, z) => { rett(x - 1.5, y - .9, 3, 1.8, c, { al: z, pieno: .14, r: .3 }); testo(t, [x, y], c, { size: 34, dritto: true, al: z }); };
        if (f === 0) { const b = P(1); box('3', 2.6, 8, C.dato, a); freccia([4.4, 8], [6.2, 8], C.base, { al: a }); testo('scambio', [5.3, 9.1], C.base, { ui: true, size: 20, al: a }); box('?', 8, 8, C.ink, a * (1 - b)); freccia([9.8, 8], [11.6, 8], C.base, { al: a }); testo('riga × 2', [10.7, 9.1], C.base, { ui: true, size: 20, al: a }); box('?', 13.4, 8, C.ris, a * (1 - b)); }
        if (f === 1) { const M0 = [['a', 'b', 'c'], ['d', 'e', 'f'], ['g', 'h', 'i']].map(r => r.map(x => '3' + x)); matrice(M0, [8.6, 8], { size: 38, cw: 2, rh: 1.7, al: a, nome: '3B =', evid: i => [C.dato, C.due, C.base][i] }); testo('quante volte esce il 3?', [8.2, 4], C.ink, { ui: true, size: 23, al: a }); }
        if (f === 2) { const o = { size: 34, cw: 1.6, rh: 1.5, al: a }; matrice([['·', '·', '?'], ['·', '·', '·'], ['·', '·', '·']], [12.1, 8], { ...o, evid: (i, j) => i === 0 && j === 2 ? C.ris : null }); testo('A^{−1}', [12.1, 11.2], C.ris, { size: 30, al: a }); matrice([1, 2, 3].map(i => [1, 2, 3].map(j => 'a')).map((r, i) => r.map((_, j) => String(i + 1) + ',' + (j + 1))), [4, 8], { ...o, size: 28, col: () => C.dato }); testo('A', [4, 11.2], C.dato, { size: 30, al: a }); testo('(riga, colonna)', [4, 4.8], C.muted, { ui: true, size: 19, al: a }); }
        if (f === 3) { const c = P(4); matrice(Array.from({ length: 3 }, () => Array(5).fill('·')), [8, 8], { size: 40, cw: 1.8, rh: 1.6, al: a, evid: (i, j) => i < 2 && j < 2 ? C.ris : c > .5 && (i === 2 && j < 2) ? C.base : c > .5 && j > 1 ? [C.dato, C.due, C.base][j - 2] : null }); testo('minore non nullo', [5.4, 11], C.ris, { ui: true, size: 21, al: a }); testo('una colonna in più: 3 scelte', [10, 4.6], C.ink, { ui: true, size: 22, al: c }); }
      }
    },

/* 22 */ {
      id: 'fine', titolo: 'In tre righe',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Il determinante è il <b>fattore con cui cambiano le aree</b> (o i volumi), con un segno per il verso. Vale zero esattamente quando la matrice <b>non è invertibile</b>.</li>
<li>Si calcola con Gauss (scambio: cambia segno; riga più multiplo: non cambia) o con Laplace, che conviene dove ci sono zeri o un parametro.</li>
<li>\(\det(AB)=\det(A)\det(B)\), \(\det(cA)=c^n\det(A)\), e i cofattori <b>trasposti</b>, divisi per il determinante, danno l’inversa.</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="sis-det4,sis-det-parametro,sis-inversa"></div>`,
      disegna(P, st, t) {
        const s = Math.cos(t * .6), b = [mix(-1, 2, (1 + s) / 2), 2.2 * s + .2], x = d2(v, b); pl.fondo({ al: P(0) * .7 }); para(pl, v, b, { al: P(0), pieno: .3 }); pl.freccia(v, C.dato, { al: P(0), w: 4 }); pl.freccia(b, C.due, { al: P(0), w: 4 }); testo((x < 0 ? '−' : '+') + num(Math.abs(x), 1).replace('.', ','), [13.2, 12], x < 0 ? C.base : C.ris, { ui: true, size: 34, al: P(0) });
      }, vivo: true
    }
    ]
  });
}
