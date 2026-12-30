/* Lezione: prodotto di matrici, inversa, trasposta (capitoli 7, 8, 9 e l'essenziale del 24 degli appunti). */
{
  const { C, mix, sp, clamp, num, seg, spezzata, rett, punto, freccia, testo, scritta, didascalia, formula, piano, matrice, riduzione, som, per, app } = M;
  const { pm, col, vec, fr, txt, mul, inv, T, det, rg } = G;

  /* esempio guida del prodotto */
  const A = [[1, 2], [3, 1]], B = [[2, 0, 1], [1, 3, -1]], AB = mul(A, B), [c1, c2] = T(A), I2 = G.I(2), I3 = G.I(3), O2 = [[0, 0], [0, 0]];
  /* rotazione di 90 gradi e scorrimento */
  const R = [[0, -1], [1, 0]], S = [[1, 1], [0, 1]], SR = mul(S, R), RS = mul(R, S), rot = t => [[Math.cos(t), -Math.sin(t)], [Math.sin(t), Math.cos(t)]], scorre = t => [[1, t], [0, 1]];
  /* due matrici non nulle con prodotto nullo; una 2x2 con determinante 2 */
  const Z1 = [[1, 1], [1, 1]], Z2 = [[1, -1], [-1, 1]], K = [[1, 1], [-1, 1]], Ki = inv(K);
  /* esempio guida dell'inversa */
  const D = [[1, 1, 0], [2, 3, 1], [0, 1, 2]], Di = inv(D), bD = [3, 9, 4], xD = app(Di, bD), acc = X => X.map((r, i) => [...r, ...I3[i]]), D0 = acc(D), D1 = [D0[0], som(D0[1], D0[0], -2), D0[2]], D2 = [D1[0], D1[1], som(D1[2], D1[1], -1)], D3 = [D2[0], som(D2[1], D2[2], -1), D2[2]], D4 = [som(D3[0], D3[1], -1), D3[1], D3[2]];
  const N = [[1, 1, 0], [2, 3, 1], [1, 2, 1]], N0 = acc(N), N1 = [N0[0], som(N0[1], N0[0], -2), som(N0[2], N0[0], -1)], N2 = [N1[0], N1[1], som(N1[2], N1[1], -1)];
  const El = l => [[1, 0, 0], [l, 1, 0], [0, 0, 1]];
  /* mosse del laboratorio */
  const MOSSE = [['ruota di 90°', R], ['scorre', S], ['raddoppia x', [[2, 0], [0, 1]]], ['specchio y = x', [[0, 1], [1, 0]]], ['raddoppia tutto', [[2, 0], [0, 2]]], ['schiaccia su x', [[1, 0], [0, 0]]]];
  /* una lettera F: si riconosce se è girata, inclinata o allo specchio */
  const EFFE = [[0, 0], [.4, 0], [.4, .8], [1, .8], [1, 1.2], [.4, 1.2], [.4, 1.6], [1.2, 1.6], [1.2, 2], [0, 2]], meno = s => String(s).replace(/-/g, '−');
  const effe = (g, X, colo, q = {}) => g.poligono(EFFE.map(p => app(X, p)), colo, { pieno: .35, w: 2.4, ...q });
  const tonda = (x, y0, y1, v, al) => spezzata(Array.from({ length: 19 }, (_, i) => { const t = i / 18; return [x - v * 1.28 * t * (1 - t), y0 + (y1 - y0) * t]; }), C.ink, { al, w: 2 });

  LEZIONE({
    id: 'matrici', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Una matrice è una mossa', dur: { 1: 1.6, 2: 1.6 },
      html: String.raw`
<p class="lead" data-s="0">Una matrice \(2\times2\) prende un punto del piano e lo manda in un altro. Per vederlo uso una lettera F.</p>
<p data-s="1">Questa la <b>ruota</b> di un quarto di giro: \[\dato R=${pm(R)}\]</p>
<p data-s="2">Quest’altra la fa <b>scorrere</b> verso destra, tanto più quanto più è in alto: \[\due S=${pm(S)}\]</p>
<p data-s="3">Le due mosse di fila fanno una mossa sola, e anche lei ha una matrice. Quella matrice è il <b>prodotto</b> \(\due S\dato R\). La regola “righe per colonne” sembra strana, ma è stata scelta apposta: \[\text{moltiplicare}=\text{fare una mossa dopo l’altra}\]</p>
<div data-s="4"><p>Alla fine saprai:</p><ul>
<li>calcolare un prodotto e dire <b>che cosa c’è nelle sue colonne</b>;</li>
<li>perché \(AB\) e \(BA\) sono diversi, e quali semplificazioni sono <b>vietate</b>;</li>
<li>trovare l’<b>inversa</b> con \((A\mid I)\to(I\mid A^{-1})\) e riconoscere quando non esiste;</li>
<li>usare la trasposta.</li></ul></div>`,
      disegna(P) {
        const g = piano({ u: 2.1, c: [.4, 1.1] }), al = P(0), X = mul(scorre(P(2)), rot(Math.PI / 2 * P(1))); g.fondo({ al }); effe(g, I2, C.muted, { al: al * P(1) * .7, pieno: .06, w: 1.5 }); effe(g, R, C.dato, { al: P(2) * .7, pieno: .08, w: 1.5 }); effe(g, X, P(2) > .5 ? C.ris : P(1) > .5 ? C.dato : C.ink, { al });
        didascalia(P(2) > .5 ? 'prima R, poi S' : P(1) > .5 ? 'dopo R' : 'la F di partenza', al);
      }
    },

/* 2 */ {
      id: 'vettore', titolo: 'Matrice per colonna: una combinazione', stato: () => ({ x: 2, y: 1 }),
      html: String.raw`
<p data-s="0">Parto dal caso più semplice, una matrice per una colonna. \[\dato A=${pm(A)}\] Le sue colonne sono due vettori: \(\dato{c_1}=(1,3)\) e \(\due{c_2}=(2,1)\).</p>
<p data-s="1">Moltiplicare per \((x,y)\) vuol dire prendere <b>\(x\) volte la prima colonna e \(y\) volte la seconda</b>: \[A\begin{pmatrix}x\\y\end{pmatrix}=x\,\dato{c_1}+y\,\due{c_2}\]</p>
<div class="cursori" data-s="1"><label><span>\(x\)</span> <input type="range" data-st="x" min="-1" max="2" step="1"><output data-out="x"></output></label><label><span>\(y\)</span> <input type="range" data-st="y" min="-1" max="2" step="1"><output data-out="y"></output></label></div>
<div class="uscita" data-s="1"><span data-tex="m"></span></div>
<p data-s="2">Con \((1,0)\) esce la prima colonna, con \((0,1)\) la seconda: provalo con i cursori. Quindi nelle colonne c’è scritto <b>dove vanno \(e_1\) ed \(e_2\)</b>.</p>
<div class="box ricorda" data-s="3"><span class="tag">Perché è utile</span>Un sistema \(A\underline x=\underline b\) chiede: con quali \(x\) e \(y\) la combinazione delle colonne fa \(\underline b\)? È lo stesso prodotto, letto al contrario.</div>`,
      uscite: st => { const r = app(A, [st.x, st.y]); return { m: String.raw`${st.x}\,\dato{${col(c1)}}${st.y < 0 ? '-' : '+'}${Math.abs(st.y)}\,\due{${col(c2)}}=\ris{${col(r)}}` }; },
      disegna(P, st) {
        const g = piano({ u: .98, c: [1.6, 2.9] }), al = P(0), k = P(1), a = per(st.x, c1), b = per(st.y, c2); g.fondo({ al }); g.griglia(A, { al: k * .7, col: C.muted }); if (st.x && st.x !== 1) g.freccia(a, C.dato, { al: k, dash: [7, 6], w: 2.6, testo: (st.x === -1 ? '−' : meno(st.x)) + 'c_1', dx: -26, dy: 6 }); if (st.y) g.freccia(b, C.due, { da: a, al: k, dash: [7, 6], w: 2.6, testo: (st.y === 1 ? '' : st.y === -1 ? '−' : meno(st.y)) + 'c_2', a: 'meta' });
        g.freccia(c1, C.dato, { al, w: 4, testo: 'c_1', dx: 18, dy: 8 }); g.freccia(c2, C.due, { al, w: 4, testo: 'c_2' }); if (st.x || st.y) g.freccia(som(a, b), C.ris, { al: k, w: 4, testo: 'A(x, y)', dx: 24 });
      }
    },

/* 3 */ {
      id: 'prodotto', titolo: 'Righe per colonne', stato: () => ({ n: 1 }),
      html: String.raw`
<p data-s="0">Ora due matrici. Le dispongo ad angolo: \(\dato A\) a sinistra, \(\due B\) in alto. Ogni casella del risultato sta all’incrocio fra <b>una riga di \(\dato A\)</b> e <b>una colonna di \(\due B\)</b>.</p>
<p data-s="1">Per la prima casella: prima riga per prima colonna. Moltiplico in ordine e sommo: \[1\cdot2+2\cdot1=\ris4\]</p>
<div class="box def" data-s="2"><span class="tag">Prodotto</span>\[(AB)_{ij}=\text{riga }i\text{ di }A\;\cdot\;\text{colonna }j\text{ di }B\] cioè \(a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots\)</div>
<p data-s="3">Scorri le sei caselle, provando a fare il conto prima di guardare:</p>
<div class="cursori" data-s="3"><label><span>casella</span> <input type="range" data-st="n" min="1" max="6" step="1"><output data-out="p"></output></label></div>
<div class="box esame" data-s="4"><span class="tag">Sul foglio</span>La disposizione ad angolo evita quasi tutti gli errori: riga e colonna si incontrano proprio dove va scritto il risultato. Gli errori che restano sono i segni meno.</div>`,
      uscite: st => ({ p: `riga ${Math.floor((st.n - 1) / 3) + 1}, colonna ${(st.n - 1) % 3 + 1}` }),
      disegna(P, st) {
        const al = P(0), n = P(3) > .5 ? st.n - 1 : 0, i = Math.floor(n / 3), j = n % 3, k = P(1), o = { size: 40, cw: 1.8, rh: 1.7 }, QA = matrice(A, [3.6, 5.2], { ...o, al, col: () => C.dato, evid: a => k > .5 && a === i ? C.dato : null }), QB = matrice(B, [10.7, 10.6], { ...o, al, col: () => C.due, evid: (_, b) => k > .5 && b === j ? C.due : null });
        const Q = matrice(AB, [10.7, 5.2], { ...o, al, vis: (a, b) => P(3) > 0 ? Math.max(P(3), a + b === 0 ? k : 0) : a + b === 0 ? k : 0, col: () => C.ris, evid: (a, b) => k > .5 && a === i && b === j ? C.ris : null }); testo('A', [3.6, QA.y1 + .7], C.dato, { size: 32, al }); testo('B', [QB.x0 - 1.1, 10.6], C.due, { size: 32, al }); testo('AB', [15, 5.2], C.ris, { size: 32, al });
        const [x, y] = Q.cella(i, j); freccia([QA.x1 + .5, y], [Q.x0 - .45, y], C.dato, { al: k * .7, w: 2 }); freccia([x, QB.y0 - .25], [x, Q.y1 + .3], C.due, { al: k * .7, w: 2 }); const f = v => v < 0 ? '(' + meno(v) + ')' : v; testo(`${f(A[i][0])} · ${f(B[0][j])}  +  ${f(A[i][1])} · ${f(B[1][j])}  =  ${meno(AB[i][j])}`, [8, 1.8], C.ink, { size: 34, dritto: true, al: k });
      }
    },

/* 4 */ {
      id: 'forme', titolo: 'Quando si possono moltiplicare',
      html: String.raw`
<p data-s="0">Una riga di \(\dato A\) si moltiplica elemento per elemento con una colonna di \(\due B\): devono avere la <b>stessa lunghezza</b>. Scrivo le forme una accanto all’altra: \[(\dato{2\times\underline2})\cdot(\due{\underline2\times3})\]</p>
<p data-s="1">I due numeri <b>interni</b> coincidono: si può. I due <b>esterni</b> danno la forma del risultato, \(\ris{2\times3}\).</p>
<p data-s="2">E \(\due B\dato A\)? \((2\times\errore3)\cdot(\errore2\times2)\): gli interni sono diversi, il prodotto <b>non esiste</b>. Già per questo l’ordine conta.</p>
<p data-s="3">Può anche succedere che esistano tutti e due, ma con forme diverse: se \(\dato A\) è \(3\times2\) e \(\due B\) è \(2\times3\), allora \(AB\) è \(3\times3\) e \(BA\) è \(2\times2\).</p>
<div class="box ricorda" data-s="4"><span class="tag">Da fare sempre per primo</span>\[(m\times n)\cdot(n\times p)\to m\times p\] Se in un esercizio le forme non tornano, la formula che stai usando è sbagliata: è un controllo gratis.</div>`,
      disegna(P) {
        const c = .72, gr = (m, n, x, y, colo, al, nome) => { for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) rett(x - n * c / 2 + j * c + .04, y + m * c / 2 - (i + 1) * c + .04, c - .08, c - .08, colo, { al, pieno: .28, r: .08, w: 1.2 }); testo(nome, [x, y + m * c / 2 + .55], colo, { size: 26, al }); testo(m + ' × ' + n, [x, y - m * c / 2 - .5], C.muted, { ui: true, size: 20, al }); }, sg = (t, x, y, al, colo = C.ink) => testo(t, [x, y], colo, { size: 34, dritto: true, al });
        gr(2, 2, 3, 11.2, C.dato, P(0), 'A'); sg('·', 4.9, 11.2, P(0)); gr(2, 3, 7, 11.2, C.due, P(0), 'B'); sg('=', 9.3, 11.2, P(1)); gr(2, 3, 11.8, 11.2, C.ris, P(1), 'AB'); testo('sì', [14.5, 11.2], C.ris, { ui: true, size: 26, al: P(1) });
        gr(2, 3, 3, 7.1, C.due, P(2), 'B'); sg('·', 4.9, 7.1, P(2)); gr(2, 2, 7, 7.1, C.dato, P(2), 'A'); testo('righe di 3, colonne di 2: no', [12, 7.1], C.errore, { ui: true, size: 21, al: P(2) });
        const q = P(3); gr(3, 2, 1.7, 2.7, C.dato, q, 'A'); gr(2, 3, 4.2, 2.7, C.due, q, 'B'); sg('=', 5.85, 2.7, q); gr(3, 3, 7.5, 2.7, C.ris, q, 'AB'); gr(2, 3, 10.7, 2.7, C.due, q, 'B'); gr(3, 2, 12.9, 2.7, C.dato, q, 'A'); sg('=', 14, 2.7, q); gr(2, 2, 15, 2.7, C.ris, q, 'BA');
      }
    },

/* 5 */ {
      id: 'colonne', titolo: 'Che cosa c’è nelle colonne di AB', dur: { 1: 1.6, 2: 1.6 },
      html: String.raw`
<p data-s="0">La prima colonna di \(\due B\) è \((2,1)\). Leggila come una <b>ricetta</b>: \(2\) volte \(\dato{c_1}\) più \(1\) volta \(\dato{c_2}\). \[\ris{2\,c_1+c_2=(4,7)}\] È la prima colonna di \(AB\).</p>
<p data-s="1">La seconda ricetta è \((0,3)\): tre volte \(c_2\), cioè \(\ris{(6,3)}\).</p>
<p data-s="2">La terza è \((1,-1)\): \(c_1-c_2=\ris{(-1,2)}\).</p>
<div class="box def" data-s="3"><span class="tag">Colonne del prodotto</span>La colonna \(j\) di \(AB\) è \(A\) per la colonna \(j\) di \(B\): una <b>combinazione delle colonne di \(A\)</b>. Quindi \(\rg(AB)\le\rg(A)\): moltiplicando non si esce mai dallo spazio generato dalle colonne di \(A\).</div>
<p data-s="4">Per righe funziona allo stesso modo, con i ruoli scambiati: la riga \(1\) di \(A\) è \((1,2)\), e la riga \(1\) di \(AB\) è \[1\cdot(2,0,1)+2\cdot(1,3,-1)=\ris{(4,6,-1)}\]</p>
<div class="box ricorda" data-s="5"><span class="tag">Destra e sinistra</span>Ciò che moltiplica a <b>destra</b> combina le <b>colonne</b>. Ciò che moltiplica a <b>sinistra</b> combina le <b>righe</b>.</div>`,
      disegna(P) {
        const g = piano({ in: [.4, .4, 8.6, 13.2], u: .98, c: [2.3, 3.2] }), al = P(0), k = P(2) > .5 ? 2 : P(1) > .5 ? 1 : 0, rig = P(4) > .5; g.fondo({ al }); g.griglia(A, { al: al * .7, col: C.dato });
        const via = (a, b, z) => { if (a) g.freccia(per(a, c1), C.dato, { al: z, dash: [7, 6], w: 2.4, libera: true }); g.freccia(per(b, c2), C.dato, { da: per(a, c1), al: z, dash: [7, 6], w: 2.4, libera: true }); }; via(2, 1, al * (1 - P(1))); via(0, 3, P(1) * (1 - P(2))); via(1, -1, P(2) * (1 - P(3)));
        g.freccia(c1, C.dato, { al, w: 4, testo: 'c_1', dx: 24, dy: 12 }); g.freccia(c2, C.dato, { al, w: 4, testo: 'c_2', dy: 16 }); [[4, 7], [6, 3], [-1, 2]].forEach((p, i) => g.punto(p, C.ris, { al: P(i), r: 8, testo: '(' + meno(p.join(', ')) + ')', dx: i === 1 ? -14 : -10, dy: -22, size: 20 }));
        const o = { size: 28, cw: 1.2, rh: 1.15 }, x = 13, e = c => (i, j) => rig ? null : j === k ? c : null; const QA = matrice(A, [x, 11.9], { ...o, al, nome: 'A =', col: () => C.dato, evid: i => rig && i === 0 ? C.dato : null }), QB = matrice(B, [x, 7.7], { ...o, al, nome: 'B =', col: () => C.due, evid: e(C.due) }); matrice(AB, [x, 3.5], { ...o, al, nome: 'AB =', col: () => C.ris, vis: (i, j) => P(j), evid: (i, j) => rig ? i === 0 ? C.ris : null : j === k ? C.ris : null }); void QA; void QB;
        testo(rig ? 'riga 1 di AB = riga 1 + 2 · riga 2 di B' : 'ricetta ' + (k + 1), [rig ? 12.2 : x, 5.6], rig ? C.ink : C.due, { ui: true, size: 19, al });
      }
    },

/* 6 */ {
      id: 'ordine', titolo: 'L’ordine conta', dur: { 1: 1.6, 2: 1.6 },
      html: String.raw`
<p data-s="0">Rotazione \(\dato R\) e scorrimento \(\due S\), nei due ordini possibili. A sinistra farò prima \(\dato R\), a destra prima \(\due S\).</p>
<p data-s="1">Prima mossa: \(\dato R\) a sinistra, \(\due S\) a destra.</p>
<p data-s="2">Seconda mossa, scambiate. Le due F <b>non coincidono</b>.</p>
<p data-s="3">E infatti le matrici sono diverse: \[\due S\dato R=${pm(SR)}\] \[\dato R\due S=${pm(RS)}\]</p>
<div class="box att" data-s="4"><span class="tag">Si legge da destra</span>In \(\due S\dato R\,\underline x\) la prima a toccare \(\underline x\) è \(\dato R\), quella <b>più vicina</b>. Quindi \(SR\) vuol dire “prima \(R\), poi \(S\)”.</div>
<p data-s="5">Qualche coppia commuta (per esempio due rotazioni, o qualunque matrice con \(I\)), ma va verificato ogni volta: non darlo mai per scontato.</p>`,
      disegna(P) {
        const al = P(0), pan = (x, X, m1, m2, t, colo, a1) => { const g = piano({ in: [x, 3.6, 7.3, 8.4], u: 1.45, c: [.2, .9] }); g.fondo({ al, nomi: false, cornice: true }); effe(g, I2, C.muted, { al: al * .6, pieno: .05, w: 1.4 }); effe(g, a1, colo, { al: P(2) * .5, pieno: .05, w: 1.4 }); effe(g, X, P(2) > .5 ? C.ris : P(1) > .5 ? colo : C.ink, { al }); testo(t, [x + 3.65, 12.7], C.ink, { ui: true, size: 21, al }); };
        pan(.5, mul(scorre(P(2)), rot(Math.PI / 2 * P(1))), 0, 0, 'prima R, poi S', C.dato, R); pan(8.2, mul(rot(Math.PI / 2 * P(2)), scorre(P(1))), 0, 0, 'prima S, poi R', C.due, S);
        const o = { size: 26, cw: 1.2, rh: 1.05, al: P(3), col: () => C.ris }; matrice(SR, [4.6, 2], { ...o, nome: 'SR =' }); matrice(RS, [12.3, 2], { ...o, nome: 'RS =' }); testo('≠', [8, 2], C.errore, { size: 34, dritto: true, al: P(3) });
      }
    },

/* 7 */ {
      id: 'zero', titolo: 'AB = O senza che nessuna sia nulla', dur: { 1: 1.6, 2: 1.6 },
      html: String.raw`
<p data-s="0">Con i numeri, se \(ab=0\) uno dei due è zero. Con le matrici no: \[\dato A=${pm(Z1)}\qquad\due B=${pm(Z2)}\]</p>
<p data-s="1">\(\due B\) schiaccia tutto il piano sulla retta di \((1,-1)\): le sue colonne sono \((1,-1)\) e \((-1,1)\).</p>
<p data-s="2">Ma \(\dato A\) manda in zero proprio quella retta: \(A(1,-1)=(1-1,\,1-1)=(0,0)\). Quindi dopo \(\due B\) e poi \(\dato A\) non resta nulla: \[AB=\begin{pmatrix}0&0\\0&0\end{pmatrix}=O\]</p>
<div class="box att" data-s="3"><span class="tag">Semplificazioni vietate</span><ul>
<li>da \(AB=O\) <b>non</b> segue \(A=O\) o \(B=O\);</li>
<li>da \(AB=AC\) <b>non</b> segue \(B=C\): qui \(A\cdot B=A\cdot(2B)=O\).</li></ul></div>
<div class="box spiega" data-s="4"><span class="tag">Quando invece si può</span>Se \(A\) è <b>invertibile</b> posso moltiplicare a sinistra per \(A^{-1}\): da \(AB=AC\) segue \(B=C\), e da \(AB=O\) segue \(B=O\). Quindi la matrice \(A\) di questo esempio non può avere un’inversa.</div>`,
      disegna(P) {
        const g = piano({ u: 1.8, c: [.3, .5] }), al = P(0), X = P(2) > 0 ? mix(Z2, O2, P(2)) : mix(I2, Z2, P(1)); g.fondo({ al }); g.griglia(X, { al: al * .8 * (1 - P(2)), col: C.due }); g.retta([0, 0], [1, -1], C.due, { al: P(1), w: 3, dash: P(2) > .5 ? [8, 8] : null, testo: 'dove arriva B', verso: -1, lato: 1, size: 20, dx: 78, dy: 6 }); effe(g, X, P(2) > .5 ? C.ris : C.due, { al: al * (P(2) > .97 ? 0 : 1) });
        effe(g, I2, C.muted, { al: al * P(1) * .5, pieno: .04, w: 1.4 }); g.punto([0, 0], C.errore, { al: P(2), r: 10, testo: 'tutto qui', dx: -60, dy: 26 }); didascalia(P(2) > .5 ? 'dopo A: tutto nello zero' : P(1) > .5 ? 'dopo B: tutto su una retta' : 'prima di B', al);
      }
    },

/* 8 */ {
      id: 'regole', titolo: 'Che cosa resta vero',
      html: String.raw`
<p data-s="0">Le altre regole dei numeri funzionano ancora. La più importante è l’<b>associatività</b>: \[(AB)\,C=A\,(BC)\] Posso scegliere <b>da dove cominciare</b>, purché non cambi l’ordine dei fattori.</p>
<p data-s="1">È chiaro con le mosse: fare \(C\), poi \(B\), poi \(A\) è una sequenza sola, comunque metta le parentesi. Per questo ha senso scrivere \(A^3\).</p>
<p data-s="2">Vale anche la distributività, \(A(B+C)=AB+AC\), e \(I\) si comporta come \(1\): \(AI=IA=A\). Ma attento ai <b>quadrati</b>: \[(A+B)^2=A^2+\dato{AB}+\due{BA}+B^2\]</p>
<p data-s="3">\(\dato{AB}\) e \(\due{BA}\) sono diversi, quindi non diventano \(2AB\). Con \(S\) e \(R\) di prima: \[(S+R)^2=${pm(mul(S.map((r, i) => som(r, R[i])), S.map((r, i) => som(r, R[i]))))}\] mentre \(S^2+2SR+R^2\) darebbe \[\errore{${pm([0, 1].map(i => [0, 1].map(j => mul(S, S)[i][j] + 2 * SR[i][j] + mul(R, R)[i][j])))}}\]</p>
<div class="box ricorda" data-s="4"><span class="tag">In una riga</span>Tutto come con i numeri, <b>tranne</b> due cose: non si scambiano i fattori e non si divide.</div>`,
      disegna(P) {
        const f = 1 - P(2), al = P(0) * f, k = P(1), y = 7.6, bl = (t, x, c) => { rett(x - 1.05, y - 1.05, 2.1, 2.1, c, { al, pieno: .16, r: .25 }); testo(t, [x, y], c, { size: 38, al }); }; bl('A', 4.2, C.dato); bl('B', 8, C.due); bl('C', 11.8, C.base); const x0 = mix(2.75, 6.55, k); rett(x0, y - 1.6, 6.7, 3.2, C.ris, { al, pieno: .05, r: .45, w: 3 }); testo(k > .5 ? 'prima BC' : 'prima AB', [x0 + 3.35, y + 2.3], C.ris, { ui: true, size: 23, al }); testo('stesso risultato', [8, 4.6], C.ink, { ui: true, size: 22, al: k * f });
        const q = P(2), l = 3.3, X = 4.9, Y = 3.2; [['A²', 0, 1, C.muted], ['AB', 1, 1, C.dato], ['BA', 0, 0, C.due], ['B²', 1, 0, C.muted]].forEach(([t, i, j, c]) => { rett(X + i * (l + .15), Y + j * (l + .15), l, l, c, { al: q, pieno: c === C.muted ? .08 : .25 + .15 * P(3), r: .15 }); testo(t, [X + i * (l + .15) + l / 2, Y + j * (l + .15) + l / 2], c === C.muted ? C.ink : c, { size: 36, al: q }); }); [['A', 0], ['B', 1]].forEach(([t, i]) => { testo(t, [X + i * (l + .15) + l / 2, Y + 2 * l + .8], C.ink, { size: 30, al: q }); testo(t, [X - .7, Y + (1 - i) * (l + .15) + l / 2], C.ink, { size: 30, al: q }); });
        testo('righe: primo fattore, colonne: secondo', [8, 1.8], C.muted, { ui: true, size: 20, al: q });
      }
    },

/* 9 */ {
      id: 'elementari', titolo: 'Le mosse di Gauss sono matrici', stato: () => ({ l: 1 }),
      html: String.raw`
<p data-s="0">Prendo l’identità e ci faccio sopra una mossa di Gauss: \(\mathrm{II}+\lambda\,\mathrm I\). Ottengo una matrice \(\base E\). Moltiplicandola <b>a sinistra</b> di \(M\), la stessa mossa avviene sulle righe di \(M\).</p>
<div class="cursori" data-s="0"><label><span>\(\lambda\)</span> <input type="range" data-st="l" min="-3" max="3" step="1"><output data-out="l"></output></label></div>
<p data-s="1">Metti \(\lambda=-2\): nella seconda riga compare lo zero che serve a Gauss. Ridurre una matrice vuol dire quindi moltiplicarla a sinistra, una mossa dopo l’altra.</p>
<p data-s="2">E <b>a destra</b>? \(M\base E\) agisce sulle <b>colonne</b>: alla prima somma \(\lambda\) volte la seconda. Un altro modo di vedere che \(EM\ne ME\).</p>
<div class="box def" data-s="3"><span class="tag">Matrici elementari</span>Si ottengono da \(I\) con <b>una</b> mossa: scambio di due righe, riga per \(\lambda\ne0\), riga più multiplo di un’altra. Sono tutte <b>invertibili</b>, perché ogni mossa si può disfare. L’inversa di “\(+\lambda\)” è “\(-\lambda\)”.</div>
<div class="box spiega" data-s="4"><span class="tag">A che serve</span>È il motivo per cui funziona il metodo per calcolare l’inversa, che arriva fra poco.</div>`,
      uscite: st => ({ l: st.l }),
      disegna(P, st) {
        const al = P(0), o = { size: 31, cw: 1.28, rh: 1.25 }, E = El(st.l), z = i => i === 1 ? C.base : null, L = [2.75, 7.95, 13.15], sgn = (t, x, y, a) => testo(t, [x, y], C.ink, { size: 34, dritto: true, al: a }); matrice(E, [L[0], 10], { ...o, al, col: (i, j) => i === 1 && !j ? C.base : i === j ? C.ink : C.muted }); sgn('·', 5.35, 10, al); matrice(D, [L[1], 10], { ...o, al, col: () => C.dato }); sgn('=', 10.55, 10, al); matrice(mul(E, D), [L[2], 10], { ...o, al, evid: z, col: () => C.ris }); testo('E', [L[0], 12.6], C.base, { size: 28, al }); testo('M', [L[1], 12.6], C.dato, { size: 28, al }); testo('righe', [L[2], 12.6], C.ris, { ui: true, size: 22, al });
        const a = P(2); matrice(D, [L[0], 4], { ...o, al: a, col: () => C.dato }); sgn('·', 5.35, 4, a); matrice(E, [L[1], 4], { ...o, al: a, col: (i, j) => i === 1 && !j ? C.base : i === j ? C.ink : C.muted }); sgn('=', 10.55, 4, a); matrice(mul(D, E), [L[2], 4], { ...o, al: a, evid: (i, j) => j === 0 ? C.base : null, col: () => C.ris }); testo('M', [L[0], 6.6], C.dato, { size: 28, al: a }); testo('E', [L[1], 6.6], C.base, { size: 28, al: a }); testo('colonne', [L[2], 6.6], C.ris, { ui: true, size: 22, al: a });
      }
    },

/* 10 */ {
      id: 'inversa', titolo: 'L’inversa: la mossa che torna indietro', dur: { 1: 1.6, 2: 1.6 },
      html: String.raw`
<p data-s="0">Con le matrici non si divide. Però a volte una mossa si può <b>disfare</b> con un’altra mossa, e questo basta.</p>
<p data-s="1">\[\dato A=${pm(K)}\] gira la F e la ingrandisce.</p>
<p data-s="2">Quest’altra la riporta <b>esattamente</b> dov’era: \[\ris{A^{-1}}=\tfrac12\begin{pmatrix}1&-1\\1&1\end{pmatrix}\]</p>
<div class="box def" data-s="3"><span class="tag">Matrice inversa</span>\(A\) quadrata è <b>invertibile</b> se esiste \(A^{-1}\) con \[A\,A^{-1}=I=A^{-1}A\] Per le matrici quadrate basta controllarne <b>uno</b>: l’altro segue.</div>
<div class="box spiega" data-s="4"><span class="tag">Perché ce n’è una sola</span>Se \(B\) e \(C\) fossero due inverse, \[B=B(AC)=(BA)C=C\] Ho solo spostato le parentesi: è l’associatività.</div>
<p data-s="5">Serve subito per i sistemi: da \(A\underline x=\underline b\), moltiplicando a sinistra, \(\underline x=A^{-1}\underline b\). Una sola soluzione, per ogni \(\underline b\).</p>`,
      disegna(P) {
        const g = piano({ in: [.4, 3, 15.2, 10.6], u: 1.9, c: [1, .8] }), al = P(0), X = P(2) > 0 ? mul(mix(I2, Ki, P(2)), K) : mix(I2, K, P(1)); g.fondo({ al }); g.griglia(X, { al: al * .45, col: C.dato }); effe(g, I2, C.muted, { al: al * .8, pieno: .06, w: 1.6 }); effe(g, X, P(2) > .5 ? C.ris : P(1) > .5 ? C.dato : C.ink, { al });
        const k = P(1), n = P(2), y = 1.6; testo('F', [4, y], C.ink, { size: 32, al }); testo('A(F)', [12, y], C.dato, { size: 32, al: k }); freccia([5, y + .35], [10.7, y + .35], C.dato, { al: k, w: 3 }); testo('A', [8, y + .95], C.dato, { size: 24, al: k }); freccia([10.7, y - .35], [5, y - .35], C.ris, { al: n, w: 3 }); testo('A^{−1}', [8, y - .8], C.ris, { size: 24, al: n });
      }
    },

/* 11 */ {
      id: 'due', titolo: 'La formula per le 2 × 2', dur: { 1: 1.8, 2: 1.4 },
      html: String.raw`
<p data-s="0">Per le \(2\times2\) c’è una formula da sapere a memoria. In tre mosse.</p>
<p data-s="1"><b>1.</b> Scambio i due numeri della <b>diagonale</b>.</p>
<p data-s="2"><b>2.</b> Cambio <b>segno</b> agli altri due, senza spostarli.</p>
<p data-s="3"><b>3.</b> Divido tutto per \(ad-bc\), il <b>determinante</b>: \[\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\]</p>
<p data-s="4">Perché funziona: moltiplicando le due matrici i termini misti si cancellano. Prima riga: \[ad-bc\qquad -ab+ba=0\] Seconda riga: \(cd-dc=0\) e \(-cb+da=ad-bc\). Resta \((ad-bc)\,I\).</p>
<div class="box att" data-s="5"><span class="tag">E se ad − bc = 0?</span>Non è solo la formula che si blocca: l’inversa <b>non esiste</b>. È il caso della matrice con tutti \(1\), quella che dava \(AB=O\): \(1\cdot1-1\cdot1=0\).</div>`,
      disegna(P) {
        const al = P(0), k = P(1), s = P(2), x = 8, y = 9.3, d = 1.6, arc = Math.sin(Math.PI * k), pos = { a: som(mix([x - d, y + d], [x + d, y - d], k), [.9 * arc, .9 * arc]), d: som(mix([x + d, y - d], [x - d, y + d], k), [-.9 * arc, -.9 * arc]), b: [x + d, y + d], c: [x - d, y - d] }; Object.entries(pos).forEach(([t, p]) => { const m = t === 'b' || t === 'c'; if (m && s > .02) rett(p[0] - 1.1, p[1] - .95, 2.2, 1.9, C.base, { al: s, pieno: .16, bordo: false, r: .2 }); testo((m && s > .5 ? '−' : '') + t, p, m ? s > .5 ? C.base : C.ink : k > .02 ? C.dato : C.ink, { size: 56, al: al * (m ? Math.max(.15, Math.abs(2 * s - 1)) : 1) }); }); tonda(x - 3.1, y - 3, y + 3, 1, al); tonda(x + 3.1, y - 3, y + 3, -1, al);
        const q = P(3); testo('1', [2.8, y + .7], C.ris, { size: 40, dritto: true, al: q }); seg([1.3, y], [4.3, y], C.ris, { al: q, w: 2.6 }); testo('ad − bc', [2.8, y - .8], C.ris, { size: 34, al: q });
        const z = P(4), o = { size: 27, cw: 1.35, rh: 1.1 }, v = 3; matrice([['a', 'b'], ['c', 'd']], [3.1, v], { ...o, al: z }); matrice([['d', '−b'], ['−c', 'a']], [6.8, v], { ...o, al: z }); testo('=', [8.8, v], C.ink, { size: 30, dritto: true, al: z }); matrice([['ad − bc', '0'], ['0', 'ad − bc']], [12.2, v], { ...o, cw: 2.6, al: z, col: (i, j) => i === j ? C.ris : C.muted });
      }
    },

/* 12 */ {
      id: 'metodo', titolo: 'Il metodo: (A | I) → (I | A⁻¹)',
      html: String.raw`
<p data-s="0">Dalle \(3\times3\) in su uso Gauss. Affianco ad \(A\) l’identità e lavoro sulle <b>righe intere</b>, a sinistra e a destra della barra. Obiettivo: far comparire \(I\) a sinistra.</p>
<p data-s="1"><b>In discesa</b>, zeri sotto la diagonale. Prima colonna: \(\mathrm{II}-2\,\mathrm I\).</p>
<p data-s="2">Seconda colonna: \(\mathrm{III}-\mathrm{II}\). I pivot sono tre: l’inversa <b>esiste</b>.</p>
<p data-s="3"><b>In risalita</b>, zeri sopra la diagonale, partendo dall’ultima colonna: \(\mathrm{II}-\mathrm{III}\).</p>
<p data-s="4">\(\mathrm I-\mathrm{II}\). A sinistra c’è \(I\), quindi a destra si legge \[A^{-1}=${pm(Di)}\]</p>
<div class="box ricorda" data-s="5"><span class="tag">Se un pivot non è 1</span>Alla fine divido quella riga, <b>tutta</b>, per il pivot. Le frazioni compaiono solo lì: conviene lasciarle per ultime.</div>
<div class="box att" data-s="6"><span class="tag">Errori tipici</span>Dimenticare di operare sulla parte destra. Mescolare righe e colonne: qui si lavora <b>solo sulle righe</b>. Risalire dalla prima riga: si parte dall’ultimo pivot, altrimenti gli zeri si rovinano.</div>`,
      disegna(P) {
        const S0 = [{ M: D0 }, { M: D1, op: ['', 'II − 2·I', ''] }, { M: D2, op: ['', '', 'III − II'] }, { M: D3, op: ['', 'II − III', ''] }, { M: D4, op: ['I − II', '', ''] }], fine = P(4) > .95, Q = riduzione({ stati: S0, P, p: [6.3, 7.4], size: 40, cw: 1.68, rh: 1.95, barra: 3, al: P(0), col: (i, j) => j > 2 ? (fine ? C.ris : C.ink) : i === j ? C.base : C.dato, evid: (i, j) => fine && j > 2 ? C.ris : null });
        const a = (Q.x0 + Q.cella(0, 2)[0] + .84) / 2, b = (Q.x1 + Q.cella(0, 3)[0] - .84) / 2; testo(fine ? 'I' : P(1) > .1 ? '' : 'A', [a, Q.y1 + .85], fine ? C.ink : C.dato, { size: 34, al: P(0) }); testo(fine ? 'A^{−1}' : P(1) > .1 ? '' : 'I', [b, Q.y1 + .85], fine ? C.ris : C.ink, { size: 34, al: P(0) });
        const g = P(3) > .5 ? 1 : 0; testo(g ? 'risalita: zeri sopra' : 'discesa: zeri sotto', [6.3, 2.9], C.base, { ui: true, size: 23, al: P(1) * (fine ? 0 : 1) }); testo('A · A^{−1} = I', [6.3, 2.9], C.ris, { size: 30, al: fine ? 1 : 0 });
      }
    },

/* 13 */ {
      id: 'perche', titolo: 'Perché quel metodo funziona',
      html: String.raw`
<p data-s="0">Ogni mossa è una matrice elementare che moltiplica <b>a sinistra</b>. Nell’esempio ne ho usate quattro, e alla fine da \(\dato A\) sono arrivato a \(I\): \[\base{E_4E_3E_2E_1}\,\dato A=I\]</p>
<p data-s="1">Quindi il prodotto \(\base{E_4E_3E_2E_1}\) è la matrice che disfa \(A\): è \(\ris{A^{-1}}\). Ma chi lo calcola?</p>
<p data-s="2">Lo calcola la <b>parte destra</b>. Ha subìto le stesse mosse partendo da \(I\): \[\base{E_4E_3E_2E_1}\,I=\ris{A^{-1}}\] L’identità serve a <b>registrare</b> le mosse.</p>
<div class="box spiega" data-s="3"><span class="tag">Un altro modo di vederlo</span>La colonna \(j\) di \(A^{-1}\) è la soluzione di \(A\underline x=e_j\). Con \((A\mid I)\) risolvo <b>tre sistemi insieme</b>: hanno la stessa \(A\), quindi le mosse sono le stesse, e i tre termini noti \(e_1,e_2,e_3\) stanno tutti a destra.</div>
<p data-s="4">Lo stesso trucco vale con qualunque matrice \(B\) a destra: \((A\mid B)\to(I\mid A^{-1}B)\). Si usa nei cambi di base.</p>`,
      disegna(P) {
        const riga = (y, t0, c0, t1, c1x, al, al2) => { const bl = (t, x, c, a) => { rett(x - 1.05, y - .95, 2.1, 1.9, c, { al: a, pieno: .16, r: .25 }); testo(t, [x, y], c, { size: 32, al: a }); }; bl(t0, 1.7, c0, al); for (let i = 0; i < 4; i++) { const a = al * sp(al2, .2 * i, .2 * i + .3), x = 2.95 + 2.6 * i; freccia([x, y], [x + 2.4, y], C.base, { al: a, w: 2.8 }); testo('E_' + (i + 1), [x + 1.15, y + .7], C.base, { size: 25, al: a }); } bl(t1, 14.4, c1x, al * sp(al2, .8, 1)); };
        riga(9.8, 'A', C.dato, 'I', C.ink, P(0), P.lin(0)); riga(5.2, 'I', C.ink, 'A^{−1}', C.ris, P(2), P.lin(2)); testo('le stesse quattro mosse', [8, 7.5], C.base, { ui: true, size: 22, al: P(2) }); testo('E_4E_3E_2E_1 = A^{−1}', [8, 12.3], C.ris, { size: 30, al: P(1) }); testo('A x = e_1,   A x = e_2,   A x = e_3', [8, 2.4], C.ink, { size: 27, al: P(3) });
      }
    },

/* 14 */ {
      id: 'quando', titolo: 'Quando l’inversa non esiste',
      html: String.raw`
<p data-s="0">Provo lo stesso metodo con un’altra matrice. Comincio come al solito.</p>
<p data-s="1">\(\mathrm{II}-2\,\mathrm I\) e \(\mathrm{III}-\mathrm I\). Le ultime due righe, a sinistra, sono <b>uguali</b>.</p>
<p data-s="2">\(\mathrm{III}-\mathrm{II}\): a sinistra c’è una <b>riga di zeri</b>. Il terzo pivot non c’è, e \(I\) non comparirà mai. Mi fermo: la matrice <b>non è invertibile</b>.</p>
<div class="box spiega" data-s="3"><span class="tag">Che cosa vuol dire</span>Con due pivot su tre c’è una variabile libera, quindi \(A\underline x=\underline0\) ha soluzioni <b>non nulle</b>: vettori diversi finiscono tutti in \(\underline0\), e da lì non si può tornare indietro.</div>
<div class="box def" data-s="4"><span class="tag">Quattro modi di dire la stessa cosa</span>Per \(A\) quadrata \(n\times n\):<ul><li>\(A\) è invertibile;</li><li>\(A\) ha \(n\) pivot, cioè \(\rg(A)=n\);</li><li>\(A\underline x=\underline0\) ha solo la soluzione nulla;</li><li>\(\det(A)\ne0\).</li></ul></div>
<div class="box att" data-s="5"><span class="tag">Matrici non quadrate</span>Non hanno un’inversa vera. Possono averla da <b>un lato solo</b>, e allora non è mai unica: \[\begin{pmatrix}1&0&0\\0&1&0\end{pmatrix}\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}=I_2\] \[\begin{pmatrix}0&-1&1\\-1&0&1\end{pmatrix}\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}=I_2\]</div>`,
      disegna(P) {
        const S0 = [{ M: N0 }, { M: N1, op: ['', 'II − 2·I', 'III − I'] }, { M: N2, op: ['', '', 'III − II'] }], Q = riduzione({ stati: S0, P, p: [6.3, 8], size: 40, cw: 1.68, rh: 1.95, barra: 3, al: P(0), col: (i, j) => j > 2 ? C.ink : C.dato, evid: (i, j, k) => k === 2 && P(2) > .95 && i === 2 && j < 3 ? C.errore : k === 1 && P(2) === 0 && P(1) > .95 && i > 0 && j < 3 ? C.base : null });
        testo('solo 2 pivot su 3', [Q.x0 + 2.5, 3.9], C.errore, { ui: true, size: 24, al: P(2) }); testo('nessuna inversa', [Q.x0 + 2.5, 2.7], C.errore, { ui: true, size: 21, al: P(2) });
      }
    },

/* 15 */ {
      id: 'esame', titolo: 'Esercizio da esame, passo per passo',
      html: String.raw`
<p data-s="0">Data \[A=${pm(D)}\] calcola \(\det(A)\), \(A^{-1}\) e risolvi \(A\underline x=${vec(bD)}\).</p>
<p data-s="1"><b>1. Esiste?</b> Riducendo in discesa ho trovato i pivot \(1,1,1\) senza scambi: \[\det(A)=1\cdot1\cdot1=1\ne0\] È invertibile.</p>
<p data-s="2"><b>2. Inversa.</b> \((A\mid I)\to(I\mid A^{-1})\), scrivendo ogni mossa accanto alla riga.</p>
<p data-s="3"><b>3. Controllo.</b> Una riga di \(A\) per <b>tutte</b> le colonne di \(A^{-1}\). La seconda, \((2,3,1)\): \[10-12+2=0\] \[-4+6-1=1\] \[2-3+1=0\] Viene \((0,1,0)\), la seconda riga di \(I\).</p>
<p data-s="4"><b>4. Sistema.</b> Non rifaccio Gauss: uso l’inversa. \[\underline x=A^{-1}\underline b=${pm(Di)}${col(bD)}=${col(xD)}\]</p>
<div class="box esame" data-s="5"><span class="tag">Attenzione al lato</span>\(\underline x=A^{-1}\underline b\), con \(A^{-1}\) a <b>sinistra</b>. Se invece l’equazione è \(XA=B\), l’inversa va a destra: \(X=BA^{-1}\). E se devi risolvere <b>un solo</b> sistema, Gauss diretto è più veloce: l’inversa conviene quando i termini noti cambiano.</div>`,
      disegna(P) {
        const o = { size: 30, cw: 1.35, rh: 1.25 }, c = P(3) * (1 - P(4)), z = P(4), al = P(0); matrice(D, [4.3, 10.4], { ...o, al, nome: 'A =', col: () => C.dato, evid: i => c > .5 && i === 1 ? C.dato : null }); testo('det(A) = 1', [4.3, 7.6], C.ink, { size: 27, dritto: true, al: P(1) }); matrice(Di, [12, 10.4], { ...o, al: P(2), nome: 'A^{−1} =', col: () => C.ris, evid: () => c > .5 ? C.ris : null });
        const y = 3.9; testo('(2, 3, 1) · A^{−1}  =', [5, y], C.dato, { size: 30, dritto: true, al: c }); matrice([[0, 1, 0]], [11.2, y], { ...o, al: c, evid: (i, j) => j === 1 ? C.ris : null });
        matrice(Di, [3.6, y], { ...o, al: z, col: () => C.ris }); testo('·', [6.3, y], C.ink, { size: 36, dritto: true, al: z }); matrice(bD.map(x => [x]), [7.6, y], { ...o, al: z }); testo('=', [9.4, y], C.ink, { size: 34, dritto: true, al: z }); matrice(xD.map(x => [x]), [11.2, y], { ...o, al: z, evid: () => C.ris }); testo('x', [12.9, y], C.ris, { size: 30, al: z });
      }
    },

/* 16 */ {
      id: 'invprodotto', titolo: 'L’inversa di un prodotto',
      html: String.raw`
<p data-s="0">\(\due A\dato B\) vuol dire prima \(\dato B\), poi \(\due A\). Come si torna indietro?</p>
<p data-s="1">Si disfa per prima <b>l’ultima cosa fatta</b>. Metti i calzini e poi le scarpe; per toglierli cominci dalle scarpe. Quindi prima \(\due{A^{-1}}\), poi \(\dato{B^{-1}}\).</p>
<div class="box def" data-s="2"><span class="tag">Inversa di un prodotto</span>Se \(A\) e \(B\) sono invertibili lo è anche \(AB\), e \[(\due A\dato B)^{-1}=\dato{B^{-1}}\due{A^{-1}}\] L’ordine <b>si scambia</b>.</div>
<div class="box spiega" data-s="3"><span class="tag">Dimostrazione</span>\[AB\cdot B^{-1}A^{-1}=A\,\underbrace{BB^{-1}}_{I}\,A^{-1}=AA^{-1}=I\] Con \(A^{-1}B^{-1}\) invece in mezzo resterebbe \(BA^{-1}\), che non si semplifica.</div>
<p data-s="4">Con \(S\) e \(R\): \[(SR)^{-1}=R^{-1}S^{-1}=${pm(mul(inv(R), inv(S)))}\] mentre nell’ordine sbagliato viene un’altra matrice: \[S^{-1}R^{-1}=${pm(mul(inv(S), inv(R)))}\]</p>`,
      disegna(P) {
        const al = P(0), xs = [2.4, 8, 13.6], y = 8; ['x', 'Bx', 'ABx'].forEach((t, i) => { const c = [C.ink, C.dato, C.ris][i]; rett(xs[i] - 1.2, y - 1, 2.4, 2, c, { al, pieno: .14, r: .35 }); testo(t, [xs[i], y], c, { size: 32, al }); });
        const via = (a, b, h, t, c, z) => { const L = Array.from({ length: 25 }, (_, i) => { const s = i / 24; return [mix(a, b, s), y + Math.sign(h) * 1.2 + h * Math.sin(Math.PI * s)]; }); spezzata(L.slice(0, 24), c, { al: clamp(z * 4), w: 3.2, fino: z }); if (z > .9) freccia(L[22], L[24], c, { al: z, w: 3.2, punta: 15 }); testo(t, [(a + b) / 2, y + Math.sign(h) * 1.2 + h * 1.45], c, { size: 32, al: z }); };
        via(xs[0], xs[1], 1.5, 'B', C.dato, P(0)); via(xs[1], xs[2], 1.5, 'A', C.due, P(0)); via(xs[2], xs[1], -1.5, 'A^{−1}', C.due, sp(P.lin(1), 0, .5)); via(xs[1], xs[0], -1.5, 'B^{−1}', C.dato, sp(P.lin(1), .5, 1)); testo('andata', [8, 12.7], C.muted, { ui: true, size: 21, al }); testo('ritorno: prima A^{−1}, poi B^{−1}', [8, 2.4], C.muted, { ui: true, size: 21, al: P(1) });
      }
    },

/* 17 */ {
      id: 'trasposta', titolo: 'La trasposta', dur: { 1: 1.8 },
      html: String.raw`
<p data-s="0">Prendo di nuovo la matrice \(\due B\), con due righe e tre colonne.</p>
<p data-s="1">La <b>trasposta</b> \(B^T\) si ottiene ribaltandola: la prima riga diventa la prima colonna, la seconda riga la seconda colonna. Da \(2\times3\) diventa \(3\times2\), e \[(B^T)_{ij}=B_{ji}\]</p>
<p data-s="2">Il prodotto si comporta come con l’inversa, l’ordine si scambia: \[(AB)^T=B^TA^T\] Qui è obbligatorio anche per le forme: \((3\times2)\cdot(2\times2)\) si può fare, \(A^TB^T\) sarebbe \((2\times2)\cdot(3\times2)\) e non esiste.</p>
<div class="box spiega" data-s="3"><span class="tag">Perché</span>Il posto \((i,j)\) di \((AB)^T\) è il posto \((j,i)\) di \(AB\): riga \(j\) di \(A\) per colonna \(i\) di \(B\). Ma sono la colonna \(j\) di \(A^T\) e la riga \(i\) di \(B^T\): è il posto \((i,j)\) di \(B^TA^T\).</div>
<p data-s="4">Per una matrice quadrata: \(A\) è <b>simmetrica</b> se \(A^T=A\), <b>antisimmetrica</b> se \(A^T=-A\). E se \(A\) è invertibile, \((A^T)^{-1}=(A^{-1})^T\): si può trasporre prima o dopo.</p>
<div class="box ricorda" data-s="5"><span class="tag">Non confonderle</span>La trasposta esiste <b>sempre</b> e si scrive a occhio; l’inversa solo se la matrice è quadrata con \(\det\ne0\). Coincidono in un caso speciale, le matrici ortogonali.</div>`,
      disegna(P) {
        const al = P(0), k = P(1), y = 9.4, d = 2, x = 8; for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const a = [x + (j - 1) * d, y + (.5 - i) * d], b = [x + (i - .5) * d, y + (1 - j) * d], e = sp(P.lin(1), .06 * j, .82 + .06 * j), p = mix(a, b, e), c = i ? C.base : C.due; rett(p[0] - .8, p[1] - .8, 1.6, 1.6, c, { al, pieno: .18, bordo: false, r: .2 }); scritta(meno(B[i][j]), p, c, { size: 40, dritto: true, al, alone: false }); } const hx = mix(3.2, 2.2, k), hy = mix(2.1, 3.1, k); tonda(x - hx, y - hy, y + hy, 1, al); tonda(x + hx, y - hy, y + hy, -1, al); testo(k > .5 ? 'B^T' : 'B', [x - hx - 1.5, y], C.ink, { size: 34, al: al * Math.abs(2 * k - 1) }); testo(k > .5 ? '3 × 2' : '2 × 3', [x + hx + 1.7, y], C.muted, { ui: true, size: 22, al: al * Math.abs(2 * k - 1) });
        const z = P(2), o = { size: 25, cw: 1.05, rh: 1, al: z }, v = 2.9; matrice(T(B), [3, v], { ...o, col: (i, j) => j ? C.base : C.due }); testo('·', [4.8, v], C.ink, { size: 32, dritto: true, al: z }); matrice(T(A), [6.6, v], { ...o, col: () => C.dato }); testo('=', [8.6, v], C.ink, { size: 30, dritto: true, al: z }); matrice(T(AB), [10.6, v], { ...o, col: () => C.ris }); testo('= (AB)^T', [13.4, v], C.ris, { size: 27, al: z });
      }
    },

/* 18 */ {
      id: 'laboratorio', titolo: 'Laboratorio: due mosse in ordine diverso', stato: () => ({ a: 1, b: 3 }),
      html: String.raw`
<p data-s="0">Scegli due mosse. A sinistra vedi \(AB\) (prima \(B\), poi \(A\)), a destra \(BA\).</p>
<div class="cursori" data-s="0"><label><span>\(A\)</span> <input type="range" data-st="a" min="1" max="6" step="1"><output data-out="na"></output></label><label><span>\(B\)</span> <input type="range" data-st="b" min="1" max="6" step="1"><output data-out="nb"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<div data-s="1"><p>Quattro esperimenti:</p><ol>
<li>“raddoppia tutto” con qualunque altra: <b>commutano sempre</b>, perché è \(2I\);</li>
<li>“specchio” due volte: torna tutto a posto. Lo specchio è l’inversa di sé stesso;</li>
<li>“schiaccia” due volte: è come farlo una volta sola, \(A^2=A\);</li>
<li>“schiaccia” con “ruota”: il prodotto non è mai invertibile, in nessun ordine.</li></ol></div>
<div class="box spiega" data-s="2"><span class="tag">Che cosa si impara</span>Se in una catena c’è anche una sola mossa che schiaccia, l’intero prodotto non è invertibile. In simboli: \(AB\) è invertibile solo se lo sono <b>tutte e due</b> (per matrici quadrate).</div>`,
      uscite: st => { const [na, X] = MOSSE[st.a - 1], [nb, Y] = MOSSE[st.b - 1], p = mul(X, Y), q = mul(Y, X); return { na, nb, m: String.raw`AB=${pm(p)}\quad BA=${pm(q)}`, frase: (G.ugM(p, q) ? 'Commutano: AB = BA.' : 'Non commutano: AB ≠ BA.') + (det(p) ? '' : ' Prodotto non invertibile.') }; },
      disegna(P, st) {
        const al = P(0), X = MOSSE[st.a - 1][1], Y = MOSSE[st.b - 1][1], pan = (x, U, V, t) => { const g = piano({ in: [x, 1.4, 7.3, 10.6], u: .98, c: [.8, .9] }), W = mul(V, U), s = det(W); g.fondo({ al, nomi: false, cornice: true }); effe(g, I2, C.muted, { al: al * .8, pieno: .06, w: 1.4 }); effe(g, U, C.base, { al: al * .55, pieno: .05, w: 1.6 }); if (s) effe(g, W, C.ris, { al }); else g.poligono(EFFE.map(p => app(W, p)), C.errore, { al, w: 5, pieno: 0 }); testo(t, [x + 3.65, 12.8], C.ink, { size: 26, dritto: true, al }); };
        pan(.5, Y, X, 'AB: prima B, poi A'); pan(8.2, X, Y, 'BA: prima A, poi B');
      }
    },

/* 19 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> \(A\) è \(2\times3\) e \(B\) è \(3\times4\). \(AB\)</p>
<button data-r="no">è \(3\times3\)</button><button data-r="si">è \(2\times4\)</button><button data-r="no">non si può fare</button></div>
<p data-s="1">I numeri interni coincidono (\(3\) e \(3\)), restano gli esterni. \(BA\) invece non esiste.</p>
<div class="domanda" data-s="1"><p><b>2.</b> \(A\) e \(B\) sono quadrate, \(AB=O\) e \(A\) è <b>invertibile</b>. Allora</p>
<button data-r="si">\(B=O\)</button><button data-r="no">\(B\) può essere qualunque</button><button data-r="no">anche \(B\) è invertibile</button></div>
<p data-s="2">Moltiplico a sinistra per \(A^{-1}\): \(B=A^{-1}O=O\). Senza l’ipotesi su \(A\) sarebbe falso.</p>
<div class="domanda" data-s="2"><p><b>3.</b> \(E\) si ottiene da \(I_3\) scambiando le prime due righe. \(M\cdot E\) è \(M\) con</p>
<button data-r="no">le prime due righe scambiate</button><button data-r="si">le prime due colonne scambiate</button><button data-r="no">tutto uguale</button></div>
<p data-s="3">\(E\) è a <b>destra</b>, quindi agisce sulle colonne. Sulle righe agirebbe \(E\cdot M\).</p>
<div class="domanda" data-s="3"><p><b>4.</b> Riducendo \((A\mid I)\) compare la riga \((0\;0\;0\mid1\;{-1}\;1)\). Che cosa concludi?</p>
<button data-r="no">Ho sbagliato: a destra dovevano esserci zeri</button><button data-r="si">\(A\) non è invertibile</button><button data-r="no">L’ultima riga di \(A^{-1}\) è \((1,-1,1)\)</button></div>
<p data-s="4">Manca un pivot a sinistra, e non c’è altro da fare. La parte destra dice perfino il perché: riga \(\mathrm I\) meno riga \(\mathrm{II}\) più riga \(\mathrm{III}\) di \(A\) fa zero.</p>`,
      disegna(P) {
        const f = P(3) > .5 ? 3 : P(2) > .5 ? 2 : P(1) > .5 ? 1 : 0, a = f ? clamp(P(f) * 2 - 1) : P(0), gr = (m, n, x, y, colo, nome, z) => { const c = .95; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) rett(x - n * c / 2 + j * c + .05, y + m * c / 2 - (i + 1) * c + .05, c - .1, c - .1, colo, { al: z, pieno: .28, r: .1, w: 1.2 }); testo(nome, [x, y + m * c / 2 + .6], colo, { size: 28, al: z }); testo(m + ' × ' + n, [x, y - m * c / 2 - .6], C.muted, { ui: true, size: 21, al: z }); };
        if (f === 0) { gr(2, 3, 4.2, 8, C.dato, 'A', a); testo('·', [7, 8], C.ink, { size: 40, dritto: true, al: a }); gr(3, 4, 10.6, 8, C.due, 'B', a); }
        if (f === 1) { const bl = (t, x, c) => { rett(x - 1.2, 6.8, 2.4, 2.4, c, { al: a, pieno: .15, r: .3 }); testo(t, [x, 8], c, { size: 40, al: a }); }; bl('A', 4, C.dato); bl('B', 7.4, C.due); testo('=', [9.8, 8], C.ink, { size: 38, dritto: true, al: a }); bl('O', 12.2, C.muted); testo('A invertibile', [4, 5.7], C.dato, { ui: true, size: 21, al: a }); }
        if (f === 2) { const o = { size: 34, cw: 1.45, rh: 1.4, al: a }; matrice([['a', 'b', 'c'], ['d', 'e', 'f'], ['g', 'h', 'i']], [5, 8], { ...o, col: () => C.dato }); testo('·', [7.9, 8], C.ink, { size: 38, dritto: true, al: a }); matrice([[0, 1, 0], [1, 0, 0], [0, 0, 1]], [10.9, 8], { ...o, col: (i, j) => i + j === 1 || i + j === 4 ? C.base : C.muted }); testo('M', [5, 11], C.dato, { size: 30, al: a }); testo('E', [10.9, 11], C.base, { size: 30, al: a }); }
        if (f === 3) matrice(N2, [8, 8], { size: 38, cw: 1.7, rh: 1.7, barra: 3, al: a, evid: i => i === 2 ? C.base : null });
      }
    },

/* 20 */ {
      id: 'fine', titolo: 'In tre righe',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Moltiplicare è fare una mossa dopo l’altra, da destra a sinistra. Le colonne di \(AB\) sono combinazioni delle colonne di \(A\).</li>
<li>Niente scambi e niente divisioni: \(AB\ne BA\), e \(AB=O\) non obbliga nessuna delle due a essere nulla.</li>
<li>L’inversa si trova con \((A\mid I)\to(I\mid A^{-1})\); se a sinistra spunta una riga di zeri non esiste. Con inversa e trasposta il prodotto <b>si gira</b>: \(B^{-1}A^{-1}\), \(B^TA^T\).</li></ol></div>
<p data-s="0">Adesso fallo tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="sis-inversa"></div>`,
      disegna(P, st, t) {
        const g = piano({ u: 2.1, c: [.4, .8] }), al = P(0), q = (t * .35) % 4, f = i => M.ease(clamp(q - i)), X = q < 2 ? mul(scorre(f(1)), rot(Math.PI / 2 * f(0))) : mul(scorre(1 - f(2)), rot(Math.PI / 2 * (1 - f(3)))); g.fondo({ al: al * .7 }); effe(g, I2, C.muted, { al: al * .7, pieno: .05, w: 1.5 }); g.griglia(X, { al: al * .35, col: C.dato }); effe(g, X, q < 2 ? C.dato : C.ris, { al });
      }, vivo: true
    }
    ]
  });
}
