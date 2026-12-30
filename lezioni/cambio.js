/* Lezione: matrici associate e cambio di base (capitoli 21, 22 e 23 degli appunti). MODELLO per le altre lezioni. */
{
  const { C, mix, sp, clamp, seg, rett, punto, freccia, testo, scritta, didascalia, formula, piano, matrice, riduzione, aggancia, som, per, app } = M;
  const { pm, col, vec, fr, txt, mul, inv, T, det } = G;

  /* esempio guida: f(x,y) = (2x+y, x+2y), base nuova v1 = (2,1), v2 = (1,1) */
  const A = [[2, 1], [1, 2]], P = [[2, 1], [1, 1]], Pi = inv(P), AP = mul(A, P), N = mul(Pi, AP), [v1, v2] = T(P), f = v => app(A, v), I2 = [[1, 0], [0, 1]];
  const c = [-1, 2], w = app(P, c), d = app(N, c), fw = f(w);               /* w ha coordinate c in B'; d sono le coordinate di f(w) */
  /* esempio con partenza e arrivo diversi: f(x,y,z) = (3x+2y-z, y+4z), base di arrivo (1,1), (1,-1) */
  const F = [[3, 2, -1], [0, 1, 4]], B1 = [[1, 1], [1, -1]], F1 = mul(inv(B1), F);
  /* due basi di R^2 */
  const BB = [[1, 1], [1, -1]], CC = [[2, 1], [1, 1]], TT = mul(inv(CC), BB);
  /* f assegnata sulla base (1,1), (1,-1) */
  const H = [[2, -2], [0, 0]], H0 = mul(H, inv(BB));

  const pl = piano({ u: 1.42, c: [1.6, 1.7] });                              /* piano a tutta scena */
  const vecchio = (al = 1) => pl.fondo({ al }), nuovo = (al, col = C.base) => pl.griglia(P, { al, col });
  /* somma a·v1 + b·v2 disegnata come cammino */
  const cammino = (g, a, b, al, o = {}) => { const p = per(a, v1); g.freccia(p, C.base, { al: al * clamp((o.fino ?? 1) * 2), w: 2.6, dash: [7, 6], testo: o.t1, a: 'meta', libera: true }); g.freccia(per(b, v2), C.base, { da: p, al: al * clamp((o.fino ?? 1) * 2 - 1), w: 2.6, dash: [7, 6], testo: o.t2, a: 'meta', libera: true }); };

  LEZIONE({
    id: 'cambio', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'La stessa funzione, due matrici', dur: { 1: 2 },
      html: String.raw`
<p class="lead" data-s="0">Prendo una funzione lineare: \(f(x,y)=(2x+y,\;x+2y)\). È una regola che sposta i punti del piano.</p>
<p data-s="1">Eccola all’opera: il reticolo si deforma, e ogni punto va dove dice la regola. Nella base canonica la descrive la matrice \[\dato{A}=${pm(A)}\]</p>
<p data-s="2">Ora <b>non tocco la funzione</b>: cambio solo il reticolo con cui misuro. Uso i passi \(\base{v_1}=${vec(v1)}\) e \(\base{v_2}=${vec(v2)}\) invece di \(e_1\) ed \(e_2\). La stessa \(f\) è descritta da un’altra matrice: \[\base{A'}=${pm(N)}\]</p>
<div data-s="3"><p>Alla fine saprai:</p><ul>
<li>che cosa c’è <b>nelle colonne</b> di \(A\), di \(P\), di \(AP\) e di \(A'\);</li>
<li>perché nella formula \(A'=P^{-1}AP\) c’è \(P^{-1}\) a sinistra;</li>
<li>fare il conto con il metodo \((P\mid AP)\to(I\mid A')\), senza calcolare \(P^{-1}\);</li>
<li>non confondere un <b>vettore</b> con le sue <b>coordinate</b>, che è l’errore da cui nascono tutti gli altri.</li></ul></div>`,
      disegna(P0) {
        const p = P0(1) * (1 - P0(2)), M0 = mix(I2, A, p); vecchio(P0(0) * .8);
        pl.griglia(M0, { al: P0(0) * (1 - P0(2)) }); nuovo(P0(2));
        pl.freccia(app(M0, [1, 0]), C.dato, { al: P0(0) * (1 - P0(2)), testo: p > .5 ? 'f(e_1)' : 'e_1' }); pl.freccia(app(M0, [0, 1]), C.dato, { al: P0(0) * (1 - P0(2)), testo: p > .5 ? 'f(e_2)' : 'e_2' });
        pl.freccia(v1, C.base, { al: P0(2), testo: 'v_1' }); pl.freccia(v2, C.base, { al: P0(2), testo: 'v_2', dx: -10 });
        didascalia(P0(2) > .5 ? 'stesso piano, passi diversi' : 'f deforma il piano', P0(0));
      }
    },

/* 2 */ {
      id: 'colonne', titolo: 'Nelle colonne ci sono le immagini',
      html: String.raw`
<p data-s="0">Da dove viene la matrice \(\dato{A}\)? Basta chiedere a \(f\) dove manda i vettori della base. Il resto lo fa la linearità.</p>
<p data-s="1">\(\ris{f(e_1)}=f(1,0)=(2,1)\). Lo scrivo <b>in colonna</b>: è la prima colonna di \(A\).</p>
<p data-s="2">\(\ris{f(e_2)}=f(0,1)=(1,2)\): è la seconda colonna.</p>
<p data-s="3">E per un vettore qualsiasi? \((x,y)=x\,e_1+y\,e_2\), quindi per linearità \[f(x,y)=x\,\ris{f(e_1)}+y\,\ris{f(e_2)}=x\begin{pmatrix}2\\1\end{pmatrix}+y\begin{pmatrix}1\\2\end{pmatrix}\] che è proprio \(A\) per la colonna \((x,y)\).</p>
<div class="box ricorda" data-s="4"><span class="tag">Da ricordare</span>La colonna \(j\) dice <b>dove va il vettore \(j\) della base</b>. Vale per ogni matrice di questa lezione: quando sei perso, chiediti sempre che cosa c’è nelle colonne.</div>`,
      disegna(P0) {
        vecchio(P0(0)); pl.freccia([1, 0], C.dato, { al: P0(0), testo: 'e_1' }); pl.freccia([0, 1], C.dato, { al: P0(0), testo: 'e_2' });
        pl.freccia(mix([1, 0], f([1, 0]), P0(1)), C.ris, { al: P0(1), testo: 'f(e_1)' }); pl.freccia(mix([0, 1], f([0, 1]), P0(2)), C.ris, { al: P0(2), testo: 'f(e_2)' });
        const Q = matrice(A, [12.6, 3], { al: P0(0), size: 30, cw: 1.35, rh: 1.15, nome: 'A =', vis: (i, j) => j ? P0(2) : P0(1), evid: (i, j) => (j ? P0(2) : P0(1)) > .5 && P0(4) < .5 ? C.ris : null });
        scritta('f(e_1)', [Q.cella(0, 0)[0], Q.y1 + .5], C.ris, { size: 19, al: P0(1) }); scritta('f(e_2)', [Q.cella(0, 1)[0], Q.y1 + .5], C.ris, { size: 19, al: P0(2) });
      }
    },

/* 3 */ {
      id: 'ricetta', titolo: 'La matrice associata a due basi',
      html: String.raw`
<p data-s="0">Nella base canonica i vettori sono già scritti con le loro componenti. In generale servono <b>due basi</b>: una nello spazio da cui parti e una in quello in cui arrivi. Prendo \(f:\R^3\to\R^2\), \[f(x,y,z)=(3x+2y-z,\;y+4z)\] con la base canonica \(\E\) in partenza e \(\base{B'}=\big(\base{w_1}=(1,1),\;\base{w_2}=(1,-1)\big)\) in arrivo.</p>
<p data-s="1"><b>1.</b> Calcolo le immagini della base di partenza: \[f(e_1)=(3,0),\quad f(e_2)=(2,1),\quad f(e_3)=(-1,4)\]</p>
<p data-s="2"><b>2.</b> Riscrivo ogni immagine con la base di arrivo. La prima: \[(3,0)=\tfrac32\,\base{w_1}+\tfrac32\,\base{w_2}\]</p>
<p data-s="3"><b>3.</b> I due coefficienti vanno <b>in colonna</b>. Lo stesso per le altre due: \[(2,1)=\tfrac32\base{w_1}+\tfrac12\base{w_2},\qquad(-1,4)=\tfrac32\base{w_1}-\tfrac52\base{w_2}\]</p>
<div class="box def" data-s="4"><span class="tag">Matrice associata</span>\(\M^{B'}_{B}(f)\) ha nella colonna \(j\) le coordinate <b>in \(B'\)</b> dell’immagine del vettore \(j\) di \(B\). In basso sta la base di chi <b>entra</b>, in alto quella con cui <b>scrivi il risultato</b>.</div>
<div class="box att" data-s="5"><span class="tag">Attento alle parole</span>“Base di partenza” qui vuol dire base dello spazio di partenza. Quando invece si cambia base nello <i>stesso</i> spazio conviene dire <b>base vecchia</b> e <b>base nuova</b>: da qui in poi farò così.</div>`,
      disegna(P0) {
        const g = piano({ in: [.4, 4.6, 9.4, 9], u: 1.5, c: [1.7, 1.2] }); g.fondo({ al: P0(0) }); const w1 = [1, 1], w2 = [1, -1];
        g.freccia(w1, C.base, { al: P0(0), testo: 'w_1', dx: 16, dy: 22 }); g.freccia(w2, C.base, { al: P0(0), testo: 'w_2' });
        g.freccia([3, 0], C.ris, { al: P0(1), testo: 'f(e_1)' });
        g.freccia([1.5, 1.5], C.base, { al: P0(2), dash: [7, 6], w: 2.4, testo: '3/2 w_1', a: 'meta', dx: -26, dy: -4, libera: true }); g.freccia([1.5, -1.5], C.base, { da: [1.5, 1.5], al: P0(2), dash: [7, 6], w: 2.4, testo: '3/2 w_2', a: 'meta', dx: 44, dy: -16, libera: true });
        const o = { size: 25, cw: 1.15, rh: 1.05 }, Q = matrice(F, [12.9, 11.4], { ...o, al: P0(1), evid: (i, j) => j === 0 && P0(2) > .5 && P0(3) < .5 ? C.ris : null }); testo('immagini, in canonica', [12.9, Q.y1 + .55], C.muted, { ui: true, size: 18, al: P0(1) });
        const R = matrice(F1, [12.9, 7.4], { ...o, cw: 1.3, rh: 1.15, al: P0(2), vis: (i, j) => j ? sp(P0.lin(3), .2 * j, .4 + .25 * j) : 1, col: () => C.base }); testo("le stesse, scritte in B'", [12.9, R.y1 + .55], C.base, { ui: true, size: 18, al: P0(2) });
        freccia([12.9, Q.y0 - .25], [12.9, R.y1 + 1.0], C.muted, { al: P0(2), w: 2 });
        formula(String.raw`\M^{\,\base{B'}}_{\,\E}(f)`, [5, 2.6], { al: P0(4), size: 40 }); testo('scrivo il risultato in B′', [5.9, 3.55], C.base, { ui: true, size: 18, al: P0(4), align: 'left' }); testo('entrano i vettori di questa base', [5.9, 1.55], C.ink, { ui: true, size: 18, al: P0(4), align: 'left' });
      }
    },

/* 4 */ {
      id: 'coordinate', titolo: 'Un vettore, due indirizzi', stato: () => ({ w: [0, 1] }),
      html: String.raw`
<p data-s="0">Torniamo al piano. Il vettore \(\due{w}\) è una freccia: esiste senza bisogno di numeri. I numeri arrivano quando scelgo una base. Trascinalo.</p>
<div class="uscita" data-s="0"><span data-tex="canon"></span></div>
<p data-s="1">Con la base nuova \(\base{v_1}=(2,1)\), \(\base{v_2}=(1,1)\) la domanda è: <b>quanti \(v_1\) e quanti \(v_2\) servono</b> per arrivare a \(\due{w}\)?</p>
<div class="uscita" data-s="1"><span data-tex="nuove"></span></div>
<p data-s="2">Le coordinate sono i passi lungo il reticolo ocra: prima lungo \(v_1\), poi lungo \(v_2\).</p>
<div class="box att" data-s="3"><span class="tag">L’errore da cui nascono gli altri</span>\((0,1)\) e \((-1,2)\) sono due liste di numeri diverse, ma la freccia è la stessa. Quando scrivi due numeri fra parentesi chiediti sempre: <b>coordinate in quale base?</b></div>`,
      uscite: st => { const k = app(Pi, st.w); return { canon: String.raw`\due{w}=${vec(st.w)}\ \text{in canonica}`, nuove: String.raw`\due{w}=${G.pol(k, ['\\base{v_1}', '\\base{v_2}'], '\\underline0')}\;\Rightarrow\;${vec(k)}\ \text{in }\base{B'}` }; },
      maniglie: (P0, st) => [{ p: pl.p(st.w), col: C.due, muovi: q => { const v = aggancia(pl.inv(q)); st.w = [clamp(v[0], -3, 6), clamp(v[1], -2, 6)]; } }],
      disegna(P0, st) {
        vecchio(P0(0)); nuovo(P0(1)); const k = app(Pi, st.w);
        pl.freccia(v1, C.base, { al: P0(1), testo: 'v_1', w: 4 }); pl.freccia(v2, C.base, { al: P0(1), testo: 'v_2', w: 4 });
        cammino(pl, k[0], k[1], P0(2), { t1: G.pol([k[0]], ['v_1'], '').replace('-', '−'), t2: G.pol([k[1]], ['v_2'], '').replace('-', '−'), fino: P0.lin(2) });
        pl.freccia(st.w, C.due, { al: P0(0), testo: 'w', w: 4, dx: -16, dy: -10 });
      }
    },

/* 5 */ {
      id: 'p', titolo: 'P: dalle coordinate nuove alle vecchie',
      html: String.raw`
<p data-s="0">Metto in colonna i vettori della <b>base nuova</b>, scritti nella vecchia: \[P=\big(\base{v_1}\;\base{v_2}\big)=${pm(P)}\]</p>
<p data-s="1">Prendo le coordinate nuove di \(\due{w}\), cioè \(\base{(-1,2)}\), e calcolo \[P\begin{pmatrix}-1\\2\end{pmatrix}=-1\begin{pmatrix}2\\1\end{pmatrix}+2\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}0\\1\end{pmatrix}\]</p>
<p data-s="2">Sono le coordinate <b>vecchie</b> di \(\due{w}\). Moltiplicare per \(P\) vuol dire fare davvero la combinazione \(-v_1+2v_2\) e leggere dove si arriva.</p>
<div class="box ricorda" data-s="3"><span class="tag">Da ricordare</span>\[\dato{\underline x_{\text{vecchie}}}=P\;\base{\underline x_{\text{nuove}}}\] \(P\) ha in colonna i vettori <b>nuovi</b>, <b>entrano</b> le coordinate nuove ed <b>escono</b> quelle vecchie. Sembra al contrario, ma è così: conosco i \(v_i\) nella base vecchia, quindi è lì che so scrivere il risultato.</div>`,
      disegna(P0) {
        vecchio(P0(0)); nuovo(P0(0) * .8); pl.freccia(v1, C.base, { al: P0(0), testo: 'v_1', w: 4 }); pl.freccia(v2, C.base, { al: P0(0), testo: 'v_2', w: 4 });
        cammino(pl, c[0], c[1], P0(1), { t1: '−v_1', t2: '2v_2', fino: P0.lin(1) }); pl.freccia(w, C.due, { al: P0(2), testo: 'w', w: 4 });
        const y = 2.1, al = P0(1); rett(5.6, y - 1.45, 9.7, 2.9, C.pannello, { al: al * .95, pieno: .96, bordo: C.linea, r: .25 });
        matrice([['−1'], ['2']], [6.7, y], { al, size: 26, cw: 1, col: () => C.base }); freccia([7.8, y], [9.3, y], C.ink, { al }); testo('P', [8.5, y + .5], C.ink, { al, size: 24 });
        matrice([['0'], ['1']], [10.3, y], { al: P0(2), size: 26, cw: 1, col: () => C.dato }); testo('nuove', [6.7, y - 1.18], C.base, { ui: true, size: 16, al }); testo('vecchie', [10.3, y - 1.18], C.dato, { ui: true, size: 16, al: P0(2) }); testo('stesso vettore w', [13.2, y], C.due, { ui: true, size: 18, al: P0(2) });
      }
    },

/* 6 */ {
      id: 'pinversa', titolo: 'P⁻¹: dalle vecchie alle nuove',
      html: String.raw`
<p data-s="0">Domanda opposta: conosco \(\due{w}=\dato{(0,1)}\) nella base vecchia e voglio le coordinate nuove. Devo <b>annullare</b> \(P\): \[\base{\underline x_{\text{nuove}}}=P^{-1}\,\dato{\underline x_{\text{vecchie}}}\]</p>
<p data-s="1">Per una \(2\times2\) l’inversa è immediata (scambio la diagonale, cambio segno agli altri due, divido per il determinante, che qui è \(1\)): \[P^{-1}=${pm(Pi)}\]</p>
<p data-s="2">\[P^{-1}\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}-1\\2\end{pmatrix}\] Torna: \(\due w=-\base{v_1}+2\base{v_2}\).</p>
<div class="box spiega" data-s="3"><span class="tag">Che cosa c’è nelle colonne di P⁻¹</span>I vettori <b>vecchi</b> scritti nella base nuova: \(e_1=\base{v_1}-\base{v_2}\) ed \(e_2=-\base{v_1}+2\base{v_2}\). È la stessa regola di prima con i ruoli scambiati.</div>
<div class="box att" data-s="4"><span class="tag">P⁻¹ non è l’identità</span>Anche se la base vecchia è quella canonica, \(P^{-1}\) resta l’inversa di \(P\). L’identità verrebbe solo se la base nuova fosse uguale alla vecchia.</div>`,
      disegna(P0) {
        vecchio(P0(0)); nuovo(P0(0) * .8); pl.freccia(v1, C.base, { al: P0(0), testo: 'v_1', w: 4 }); pl.freccia(v2, C.base, { al: P0(0), testo: 'v_2', w: 4 });
        const k = P0(3); pl.freccia(w, C.due, { al: P0(0) * (1 - k), testo: 'w', w: 4 }); cammino(pl, c[0], c[1], P0(2) * (1 - k), { t1: '−v_1', t2: '2v_2', fino: P0.lin(2) });
        pl.freccia([1, 0], C.dato, { al: k, testo: 'e_1 = v_1 − v_2', dx: 46, dy: 12 }); pl.freccia([0, 1], C.dato, { al: k, testo: 'e_2 = −v_1 + 2v_2', dx: -46, dy: -6 }); pl.freccia([-1, -1], C.base, { da: v1, al: k, dash: [7, 6], w: 2.4, testo: '−v_2', a: 'meta', libera: true });
        const y = 2.1, al = P0(1); rett(5.6, y - 1.45, 9.7, 2.9, C.pannello, { al: al * .95, pieno: .96, bordo: C.linea, r: .25 });
        matrice([['0'], ['1']], [6.7, y], { al, size: 26, cw: 1, col: () => C.dato }); freccia([7.8, y], [9.3, y], C.ink, { al }); testo('P^{−1}', [8.5, y + .5], C.ink, { al, size: 24 });
        matrice([['−1'], ['2']], [10.3, y], { al: P0(2), size: 26, cw: 1, col: () => C.base }); testo('vecchie', [6.7, y - 1.18], C.dato, { ui: true, size: 16, al }); testo('nuove', [10.3, y - 1.18], C.base, { ui: true, size: 16, al: P0(2) }); testo('stesso vettore w', [13.2, y], C.due, { ui: true, size: 18, al: P0(2) });
      }
    },

/* 7 */ {
      id: 'ap', titolo: 'Che cosa c’è in AP',
      html: String.raw`
<p data-s="0">Voglio la matrice di \(f\) nella base nuova. Come sempre parto dalle immagini dei vettori della base: \(\ris{f(v_1)}\) e \(\ris{f(v_2)}\).</p>
<p data-s="1">\[\ris{f(v_1)}=\dato A\begin{pmatrix}2\\1\end{pmatrix}=\begin{pmatrix}2\cdot2+1\cdot1\\1\cdot2+2\cdot1\end{pmatrix}=\begin{pmatrix}5\\4\end{pmatrix}\]</p>
<p data-s="2">\[\ris{f(v_2)}=\dato A\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}2+1\\1+2\end{pmatrix}=\begin{pmatrix}3\\3\end{pmatrix}\]</p>
<p data-s="3">Fare i due conti insieme è il prodotto \(AP\): \[AP=${pm(A)}${pm(P)}=${pm(AP)}\]</p>
<div class="box ricorda" data-s="4"><span class="tag">Da ricordare</span>Le colonne di \(AP\) sono \(\ris{f(v_1)}\) e \(\ris{f(v_2)}\), ma scritte ancora nella <b>base vecchia</b>. Manca solo l’ultima traduzione.</div>`,
      disegna(P0) {
        const g = piano({ in: [.4, .4, 9.2, 13.2], u: 1.42, c: [2.4, 2.9] }); g.fondo({ al: P0(0) }); g.griglia(P, { al: P0(0) * .7, col: C.base });
        g.freccia(mix(v1, f(v1), P0(1)), C.ris, { al: P0(1), testo: 'f(v_1)', dx: -20, dy: -12 }); g.freccia(mix(v2, f(v2), P0(2)), C.ris, { al: P0(2), testo: 'f(v_2)', dx: -16 });
        g.freccia(v1, C.base, { al: P0(0), testo: 'v_1', w: 4, dy: 12 }); g.freccia(v2, C.base, { al: P0(0), testo: 'v_2', w: 4, dx: -16 });
        const o = { size: 26, cw: 1.1, rh: 1.05 }; matrice(P, [12.9, 11], { ...o, al: P0(0), nome: 'P =', col: () => C.base });
        const Q = matrice(AP, [12.9, 6.2], { ...o, al: P0(1), nome: 'AP =', vis: (i, j) => j ? P0(2) : 1, col: () => C.ris }); freccia([12.9, 9.7], [12.9, 7.95], C.ink, { al: P0(1), w: 2.2 }); testo('per A', [13.7, 8.85], C.dato, { ui: true, size: 18, al: P0(1) });
        scritta('f(v_1)', [Q.cella(0, 0)[0], Q.y0 - .5], C.ris, { size: 19, al: P0(1) }); scritta('f(v_2)', [Q.cella(0, 1)[0], Q.y0 - .5], C.ris, { size: 19, al: P0(2) }); testo('in coordinate vecchie', [12.9, Q.y0 - 1.3], C.muted, { ui: true, size: 18, al: P0(4) });
      }
    },

/* 8 */ {
      id: 'aprimo', titolo: 'Da AP ad A′: riscrivere le colonne',
      html: String.raw`
<p data-s="0">Le colonne di \(A'\) devono essere le stesse immagini, ma con le <b>coordinate nuove</b>. Quindi guardo \(\ris{f(v_1)}=(5,4)\) sul reticolo ocra.</p>
<p data-s="1">Per arrivarci servono <b>un</b> passo \(\base{v_1}\) e <b>tre</b> passi \(\base{v_2}\): \[\ris{f(v_1)}=1\,\base{v_1}+3\,\base{v_2}\] Prima colonna di \(A'\): \((1,3)\).</p>
<p data-s="2">\(\ris{f(v_2)}=(3,3)\) è semplicemente tre volte \(\base{v_2}\): \[\ris{f(v_2)}=0\,\base{v_1}+3\,\base{v_2}\] Seconda colonna: \((0,3)\).</p>
<p data-s="3">\[A'=${pm(N)}\] Tradurre dalle coordinate vecchie alle nuove è il mestiere di \(P^{-1}\), una colonna alla volta: \[A'=P^{-1}\cdot AP\]</p>
<div class="box spiega" data-s="4"><span class="tag">Che cosa si vede in A′ e non in A</span>La seconda colonna \((0,3)\) dice che \(f\) manda \(v_2\) in \(3v_2\): non lo gira, lo allunga soltanto. \(v_2\) è un <b>autovettore</b>, e la base nuova lo rende evidente.</div>`,
      disegna(P0) {
        const g = piano({ in: [.4, .4, 9.2, 13.2], u: 1.42, c: [2.4, 2.9] }); g.fondo({ al: P0(0) }); g.griglia(P, { al: P0(0), col: C.base }); const q = P0(2);
        const passo = (k, da, v, t, i, n) => g.freccia(v, C.base, { da, al: k, w: 3, testo: t, a: 'meta', libera: true });
        const l = P0.lin(1), al1 = 1 - q; passo(sp(l, 0, .25) * al1, [0, 0], v1, 'v_1'); for (let i = 0; i < 3; i++) passo(sp(l, .25 + .25 * i, .5 + .25 * i) * al1, som(v1, v2, i), v2, 'v_2');
        const m = P0.lin(2); for (let i = 0; i < 3; i++) passo(sp(m, .3 * i, .3 * i + .4), per(i, v2), v2, 'v_2');
        g.punto(f(v1), C.ris, { r: 8, al: P0(0), testo: 'f(v_1)', dx: -36 }); g.punto(f(v2), C.ris, { r: 8, al: P0(0), testo: 'f(v_2)', dx: -36 });
        const o = { size: 26, cw: 1.1, rh: 1.05 }; matrice(AP, [12.9, 11], { ...o, al: P0(0), nome: 'AP =', col: () => C.ris }); testo('coordinate vecchie', [12.9, 9.4], C.muted, { ui: true, size: 17, al: P0(0) });
        const Q = matrice(N, [12.9, 5.4], { ...o, al: P0(1), nome: "A' =", vis: (i, j) => j ? P0(2) : 1, col: () => C.base, evid: (i, j) => j === 1 && P0(4) > .5 ? C.base : null }); testo('coordinate nuove', [12.9, 3.8], C.base, { ui: true, size: 17, al: P0(1) });
        freccia([12.9, 8.9], [12.9, 6.9], C.ink, { al: P0(3), w: 2.2 }); testo('per P^{−1}', [13.9, 7.9], C.ink, { size: 22, al: P0(3) }); void Q;
      }
    },

/* 9 */ {
      id: 'formula', titolo: 'La formula, letta come un viaggio', dur: { 1: 1.6, 2: 1.6, 3: 1.6 },
      html: String.raw`
<p data-s="0">Ho le coordinate nuove di \(\due w\), \(\base{(-1,2)}\), e voglio quelle nuove di \(\ris{f(w)}\). Ma \(A\) capisce solo le coordinate vecchie. Allora faccio il giro.</p>
<p data-s="1"><b>\(P\)</b>: traduco da nuove a vecchie. \[P\begin{pmatrix}-1\\2\end{pmatrix}=\begin{pmatrix}0\\1\end{pmatrix}\]</p>
<p data-s="2"><b>\(A\)</b>: applico la funzione. \[A\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}\]</p>
<p data-s="3"><b>\(P^{-1}\)</b>: ritraduco da vecchie a nuove. \[P^{-1}\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}-1\\3\end{pmatrix}\]</p>
<div class="box def" data-s="4"><span class="tag">Cambio di base</span>La strada diretta è \(A'\), quindi \[A'=P^{-1}AP\] Si legge <b>da destra a sinistra</b>, perché il primo fattore che tocca il vettore è quello a destra.</div>
<p data-s="5">Controllo con la strada diretta: \[${pm(N)}\begin{pmatrix}-1\\2\end{pmatrix}=\begin{pmatrix}-1\\3\end{pmatrix}\] e infatti \(-\base{v_1}+3\base{v_2}=(1,2)=\ris{f(w)}\).</p>`,
      disegna(P0) {
        const S = { a: [3.6, 10.4], b: [3.6, 3.6], c: [12.4, 3.6], d: [12.4, 10.4] }, o = { size: 30, cw: 1.2, rh: 1.1 }, al = P0(0);
        const nodo = (p, v, col, a, t, sotto) => { rett(p[0] - 1.35, p[1] - 1.45, 2.7, 2.9, col, { al: a, pieno: .1, r: .3 }); matrice(v, p, { ...o, al: a, col: () => col }); testo(t, [p[0], p[1] + (sotto ? -1.95 : 1.95)], col, { ui: true, size: 19, al: a }); };
        nodo(S.a, [['−1'], ['2']], C.base, al, 'w, nuove'); nodo(S.b, [['0'], ['1']], C.dato, P0(1), 'w, vecchie', true); nodo(S.c, [['1'], ['2']], C.dato, P0(2), 'f(w), vecchie', true); nodo(S.d, [['−1'], ['3']], C.base, Math.max(P0(3), 0), 'f(w), nuove');
        const via = (a, b, t, k, dx, dy, col = C.ink) => { freccia(a, mix(a, b, Math.max(.02, k)), col, { al: clamp(k * 4), w: 3.4, punta: 16 }); testo(t, [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy], col, { size: 32, al: k }); };
        via([3.6, 8.7], [3.6, 5.3], 'P', P0(1), -.7, 0); via([5.2, 3.6], [10.8, 3.6], 'A', P0(2), 0, .75, C.dato); via([12.4, 5.3], [12.4, 8.7], 'P^{−1}', P0(3), 1.1, 0); via([5.2, 10.4], [10.8, 10.4], "A'", P0(4), 0, .75, C.base);
        testo('sopra: coordinate nuove', [8, 8.6], C.base, { ui: true, size: 18, al: .9 * al }); testo('sotto: coordinate vecchie', [8, 5.4], C.dato, { ui: true, size: 18, al: .9 * al }); seg([5.6, 7], [10.4, 7], C.linea, { al, dash: [5, 6] });
      }
    },

/* 10 */ {
      id: 'ordine', titolo: 'Perché P⁻¹ e P non si semplificano',
      html: String.raw`
<p data-s="0">In \(P^{-1}AP\) ci sono \(P^{-1}\) e \(P\): viene voglia di semplificarli e concludere \(A'=A\). Non si può.</p>
<p data-s="1">In mezzo c’è \(A\), e con le matrici <b>l’ordine conta</b>. Se si potessero scambiare avrei \(P^{-1}PA=A\), ma in generale \(AP\ne PA\): \[AP=${pm(AP)},\qquad PA=${pm(mul(P, A))}\]</p>
<p data-s="2">Quando invece sono <b>vicine</b> si cancellano davvero: \[P^{-1}P=I\] È quello che succede nelle potenze: \[(A')^2=P^{-1}A\,\underbrace{PP^{-1}}_{I}\,AP=P^{-1}A^2P\]</p>
<div class="box att" data-s="3"><span class="tag">Le due confusioni tipiche</span><ul>
<li>\(PAP^{-1}\) invece di \(P^{-1}AP\): controlla che a <b>destra</b> ci sia la matrice che legge le coordinate nuove, cioè \(P\) con i vettori nuovi in colonna.</li>
<li>\(P\) con i vettori in riga: vanno sempre in colonna.</li></ul></div>`,
      disegna(P0) {
        const y = 10.2, k = P0(1), blocco = (t, x, y, col, al, l = 2) => { rett(x - l / 2, y - .85, l, 1.7, col, { al, pieno: .16, r: .25 }); testo(t, [x, y], col, { size: 32, al }); };
        blocco('P^{−1}', 5, y, C.ink, P0(0)); blocco('A', 8, y, C.dato, P0(0)); blocco('P', 11, y, C.ink, P0(0)); testo('in mezzo c’è A: non si toccano', [8, y - 1.6], C.errore, { ui: true, size: 20, al: k }); seg([6.2, y - .95], [6.2, y + .95], C.errore, { al: k, w: 3 }); seg([9.8, y - .95], [9.8, y + .95], C.errore, { al: k, w: 3 });
        const q = P0(2), z = 5, sc = sp(P0.lin(2), .5, 1); [['P^{−1}', 2.6, C.ink], ['A', 4.9, C.dato], ['P', 7.2, C.ink], ['P^{−1}', 9.5, C.ink], ['A', 11.8, C.dato], ['P', 14.1, C.ink]].forEach(([t, x, col], i) => { const mezzo = i === 2 || i === 3; blocco(t, mezzo ? mix(x, 8.35, sc) : i < 2 ? mix(x, x + 1.1, sc) : mix(x, x - 1.1, sc), z, mezzo ? C.ris : col, q * (mezzo ? 1 - sc * .999 : 1), 1.9); });
        testo('vicine: P · P^{−1} = I, spariscono', [8, z - 1.6], C.ris, { ui: true, size: 20, al: q }); testo('I', [8.35, z], C.ris, { size: 30, al: q * clamp(P0.lin(2) * 3 - 2) }); testo("(A')^2 =", [1.2, z + 1.5], C.ink, { size: 24, al: q });
      }
    },

/* 11 */ {
      id: 'gauss', titolo: 'Il metodo: (P | AP) → (I | A′)',
      html: String.raw`
<p data-s="0">Per avere \(A'=P^{-1}(AP)\) non serve calcolare \(P^{-1}\). Affianco \(P\) e \(AP\), poi riduco le righe finché a <b>sinistra</b> compare l’identità.</p>
<p data-s="1">Scambio le righe, così il primo pivot è \(1\).</p>
<p data-s="2">Tolgo \(2\) volte la prima riga dalla seconda.</p>
<p data-s="3">Cambio segno alla seconda riga.</p>
<p data-s="4">Tolgo la seconda riga dalla prima. A sinistra c’è \(I\), a destra si legge \(A'\).</p>
<div class="box spiega" data-s="5"><span class="tag">Perché funziona</span>Le operazioni sulle righe equivalgono a moltiplicare a sinistra per una matrice \(E\). Se \(EP=I\), allora \(E=P^{-1}\): la stessa \(E\) ha moltiplicato anche la parte destra, che è diventata \(P^{-1}(AP)=A'\).</div>
<div class="box att" data-s="6"><span class="tag">Che cosa va dove</span>A sinistra \(P\) (base nuova), a destra \(AP\) (immagini). Se a destra metti \(A\) invece di \(AP\) ottieni \(P^{-1}A\), che non è \(A'\).</div>`,
      disegna(P0) {
        const S = [{ M: [[2, 1, 5, 3], [1, 1, 4, 3]] }, { M: [[1, 1, 4, 3], [2, 1, 5, 3]], scambio: [0, 1], op: ['I ↔ II', ''] }, { M: [[1, 1, 4, 3], [0, -1, -3, -3]], op: ['', 'II − 2·I'] }, { M: [[1, 1, 4, 3], [0, 1, 3, 3]], op: ['', '−II'] }, { M: [[1, 0, 1, 0], [0, 1, 3, 3]], op: ['I − II', ''] }];
        const k = P0(4), Q = riduzione({ stati: S, P: P0, p: [7.4, 7.6], size: 42, cw: 1.9, rh: 1.75, barra: 2, al: P0(0), col: (i, j) => j > 1 ? (k > .5 ? C.base : C.ris) : C.ink });
        const x1 = (Q.cella(0, 0)[0] + Q.cella(0, 1)[0]) / 2, x2 = (Q.cella(0, 2)[0] + Q.cella(0, 3)[0]) / 2; const tit = k > .5 ? k * 2 - 1 : P0(0) * (1 - P0(1)); scritta(k > .5 ? 'I' : 'P', [x1, Q.y1 + .9], C.ink, { size: 32, al: tit }); scritta(k > .5 ? "A'" : 'AP', [x2, Q.y1 + .9], k > .5 ? C.base : C.ris, { size: 32, al: tit });
        formula(String.raw`E\,(P\mid AP)=(EP\mid EAP)=(I\mid P^{-1}AP)`, [8, 2.4], { al: P0(5), size: 27 });
      }
    },

/* 12 */ {
      id: 'controlli', titolo: 'Tre controlli da dieci secondi',
      html: String.raw`
<p data-s="0">\(A\) e \(A'\) descrivono la stessa funzione, quindi alcune quantità <b>devono</b> coincidere.</p>
<p data-s="1"><b>La traccia</b>, cioè la somma della diagonale: \(2+2=4\) e \(1+3=4\).</p>
<p data-s="2"><b>Il determinante</b>: \(2\cdot2-1\cdot1=3\) e \(1\cdot3-0\cdot3=3\).</p>
<p data-s="3"><b>Un vettore di prova</b>: è il controllo più forte. Con \(\due w\) di coordinate nuove \((-1,2)\) le due strade danno lo stesso punto \((1,2)\): lo abbiamo fatto nella slide del viaggio.</p>
<div class="box esame" data-s="4"><span class="tag">All’esame</span>Traccia e determinante uguali non dimostrano che \(A'\) sia giusta, ma se sono <b>diversi</b> hai sicuramente sbagliato un conto. Vale solo per gli endomorfismi con la stessa base in partenza e in arrivo.</div>`,
      disegna(P0) {
        const o = { size: 40, cw: 1.8, rh: 1.6 }; const q = (i, j) => P0(2) > .5 && P0(3) < .5 ? (i === j ? C.ris : C.errore) : P0(1) > .5 && P0(2) < .5 && i === j ? C.base : null;
        matrice(A, [4.6, 9.4], { ...o, al: P0(0), nome: 'A =', evid: q, col: () => C.dato }); matrice(N, [12.3, 9.4], { ...o, al: P0(0), nome: "A' =", evid: q, col: () => C.base });
        testo('traccia', [8, 5.8], C.ink, { ui: true, size: 21, al: P0(1) }); testo('2 + 2 = 4', [4.6, 5.8], C.dato, { size: 28, al: P0(1), dritto: true }); testo('1 + 3 = 4', [12.3, 5.8], C.base, { size: 28, al: P0(1), dritto: true });
        testo('determinante', [8, 4.2], C.ink, { ui: true, size: 21, al: P0(2) }); testo('4 − 1 = 3', [4.6, 4.2], C.dato, { size: 28, al: P0(2), dritto: true }); testo('3 − 0 = 3', [12.3, 4.2], C.base, { size: 28, al: P0(2), dritto: true });
        testo('f(w)', [8, 2.6], C.ink, { size: 25, al: P0(3) }); testo('(1, 2)', [4.6, 2.6], C.dato, { size: 28, al: P0(3), dritto: true }); testo('−v_1 + 3v_2 = (1, 2)', [12.3, 2.6], C.base, { size: 26, al: P0(3), dritto: true });
      }
    },

/* 13 */ {
      id: 'duebasi', titolo: 'Da una base qualsiasi a un’altra',
      html: String.raw`
<p data-s="0">Negli esercizi a volte nessuna delle due basi è canonica. Per esempio \[\dato B=\big((1,1),(1,-1)\big),\qquad\base{B'}=\big((2,1),(1,1)\big)\] Ho le coordinate di un vettore in \(\dato B\) e le voglio in \(\base{B'}\).</p>
<p data-s="1">Passo dalla canonica. Metto le basi in colonna: \[\dato{S}=${pm(BB)},\qquad\base{P}=${pm(CC)}\] \(\dato S\) porta da \(\dato B\) alla canonica, \(\base P^{-1}\) dalla canonica a \(\base{B'}\).</p>
<p data-s="2">La matrice cercata è \(T=\base{P}^{-1}\dato S\). Si calcola con lo stesso trucco di prima: \[(\base P\mid\dato S)\longrightarrow(I\mid T),\qquad T=${pm(TT)}\]</p>
<p data-s="3">Le colonne sono i vettori di \(\dato B\) scritti in \(\base{B'}\). Verifico la seconda: \[2\,(2,1)-3\,(1,1)=(1,-1)\]</p>
<div class="box att" data-s="4"><span class="tag">“Da B a B′” è ambiguo</span>C’è chi lo dice dei vettori e chi delle coordinate, e le due matrici sono una l’inversa dell’altra. Guarda che cosa ti chiedono: <b>quali coordinate entrano e quali escono</b>.</div>`,
      disegna(P0) {
        const o = { size: 28, cw: 1.2, rh: 1.1 }, n = (t, p, col, al) => { rett(p[0] - 2.1, p[1] - .75, 4.2, 1.5, col, { al, pieno: .14, r: .3 }); testo(t, p, col, { ui: true, size: 21, al }); };
        n('coordinate in B', [3, 11], C.dato, P0(0)); n('coordinate in B′', [13, 11], C.base, P0(0)); n('canonica', [8, 6.4], C.ink, P0(1));
        freccia([3.4, 10.1], [6.4, 7.3], C.dato, { al: P0(1), w: 3.2 }); testo('S', [4.3, 8.4], C.dato, { size: 30, al: P0(1) }); freccia([9.6, 7.3], [12.6, 10.1], C.base, { al: P0(1), w: 3.2 }); testo('P^{−1}', [11.9, 8.4], C.base, { size: 30, al: P0(1) });
        freccia([5.3, 11], [10.7, 11], C.ris, { al: P0(2), w: 3.6 }); testo('T = P^{−1}S', [8, 11.7], C.ris, { size: 28, al: P0(2) }); matrice(TT, [8.4, 3], { ...o, al: P0(2), nome: 'T =', col: () => C.ris, evid: (i, j) => j && P0(3) > .5 ? C.ris : null });
        testo('seconda colonna: (1, −1) = 2·(2, 1) − 3·(1, 1)', [8, 1.1], C.ris, { ui: true, size: 18, al: P0(3) });
      }
    },

/* 14 */ {
      id: 'data', titolo: 'Quando f è data su una base scomoda',
      html: String.raw`
<p data-s="0">Caso classico da esame. So solo che \[f(1,1)=(2,0),\qquad f(1,-1)=(-2,0)\] e mi chiedono la matrice nella base canonica.</p>
<p data-s="1">Chiamo \(E\) la base \(\big((1,1),(1,-1)\big)\). Le immagini in colonna danno \(\M^{\E}_{E}(f)\): entrano vettori di \(E\), escono componenti. \[C=${pm(H)}\]</p>
<p data-s="2">Ma so anche come si ottiene \(C\) partendo da \(A\): \(C=AP\), con \(P=${pm(BB)}\). È la stessa \(AP\) di prima: colonne \(=\) immagini dei vettori nuovi.</p>
<p data-s="3">Quindi ricavo \(A\) moltiplicando a <b>destra</b> per \(P^{-1}\): \[A=CP^{-1}=${pm(H)}\cdot\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}=${pm(H0)}\] cioè \(f(x,y)=(2y,0)\).</p>
<div class="box spiega" data-s="4"><span class="tag">Senza matrici, con la linearità</span>\(e_1=\tfrac12\big((1,1)+(1,-1)\big)\), quindi \(f(e_1)=\tfrac12\big((2,0)+(-2,0)\big)=(0,0)\). Allo stesso modo \(f(e_2)=\tfrac12\big((2,0)-(-2,0)\big)=(2,0)\). Se i vettori sono semplici è spesso la strada più veloce.</div>`,
      disegna(P0) {
        const g = piano({ in: [.4, .4, 8.4, 13.2], u: 1.7, c: [.3, .3] }), k = P0(1); g.fondo({ al: P0(0) }); g.freccia([1, 1], C.base, { al: P0(0), testo: '(1, 1)', dx: 20 }); g.freccia([1, -1], C.base, { al: P0(0), testo: '(1, −1)', dx: 22 });
        const q = P0(4); g.freccia(mix([1, 1], [2, 0], k), C.ris, { al: k * (1 - q), testo: 'f(1, 1)', dy: 20, dx: -14 }); g.freccia(mix([1, -1], [-2, 0], k), C.ris, { al: k * (1 - q), testo: 'f(1, −1)', dy: 22, dx: 22 });
        g.freccia([1, 0], C.dato, { al: q, testo: 'e_1' }); g.freccia([0, 1], C.dato, { al: q, testo: 'e_2', dx: -14 }); g.freccia([2, 0], C.ris, { al: q, testo: 'f(e_2)', dy: -22, dx: -14, libera: true }); g.punto([0, 0], C.ris, { al: q, testo: 'f(e_1) = 0', dx: -54, dy: 16 });
        const o = { size: 27, cw: 1.15, rh: 1.05 }; matrice(H, [12.8, 11.2], { ...o, al: P0(1), nome: 'C =', col: () => C.ris }); testo('C = A P', [12.4, 8.6], C.ink, { size: 27, al: P0(2) }); matrice(BB, [12.8, 6.6], { ...o, al: P0(2), nome: 'P =', col: () => C.base }); matrice(H0, [12.8, 2.8], { ...o, al: P0(3), nome: 'A =', col: () => C.dato });
      }
    },

/* 15 */ {
      id: 'composizione', titolo: 'Comporre funzioni è moltiplicare matrici',
      html: String.raw`
<p data-s="0">\(\dato{f}:U\to V\) e poi \(\due{g}:V\to W\). Che matrice ha \(g\circ f\)?</p>
<p data-s="1">Entrano coordinate in \(B_U\), \(\dato{f}\) le trasforma in coordinate in \(B_V\), \(\due{g}\) le riceve e scrive il risultato in \(B_W\).</p>
<div class="box def" data-s="2"><span class="tag">Matrice della composizione</span>\[\M^{B_W}_{B_U}(g\circ f)=\due{\M^{B_W}_{B_V}(g)}\;\dato{\M^{B_V}_{B_U}(f)}\] L’indice in alto di quella a destra deve essere uguale all’indice in basso di quella a sinistra.</div>
<p data-s="3">Il cambio di base è un caso particolare. Nelle caselle esterne metto la funzione <b>identità</b>, che non muove i vettori ma ne cambia le coordinate: \[\M^{B'}_{B'}(f)=\underbrace{\M^{B'}_{B}(\id)}_{P^{-1}}\;\underbrace{\M^{B}_{B}(f)}_{A}\;\underbrace{\M^{B}_{B'}(\id)}_{P}\]</p>
<p data-s="4">Gli indici si incastrano: \(B'\to B\), \(B\to B\), \(B\to B'\). Se non combaciano, la formula è sbagliata. È il modo più sicuro per ricordarla.</p>`,
      disegna(P0) {
        const y = 9.8, box = (t, x, col, al, l = 2.2, yy = y) => { rett(x - l / 2, yy - .8, l, 1.6, col, { al, pieno: .14, r: .3 }); testo(t, [x, yy], col, { size: 27, al }); };
        box('B_U', 2.6, C.ink, P0(0)); box('B_V', 8, C.ink, P0(0)); box('B_W', 13.4, C.ink, P0(0)); freccia([3.9, y], [6.7, y], C.dato, { al: P0(1), w: 3.4 }); testo('f', [5.3, y + .6], C.dato, { size: 28, al: P0(1) }); freccia([9.3, y], [12.1, y], C.due, { al: P0(1), w: 3.4 }); testo('g', [10.7, y + .6], C.due, { size: 28, al: P0(1) });
        const a = P0(2); freccia([2.6, 11.3], [13.4, 11.3], C.ris, { al: a, w: 3 }); testo('g ∘ f', [8, 12], C.ris, { size: 28, al: a });
        const z = 4.6, b = P0(3); box("B'", 1.8, C.base, b, 1.7, z); box('B', 6, C.dato, b, 1.7, z); box('B', 10, C.dato, b, 1.7, z); box("B'", 14.2, C.base, b, 1.7, z); [[2.8, 5, 'P', 'id', C.ink], [7, 9, 'A', 'f', C.dato], [11, 13.2, 'P^{−1}', 'id', C.ink]].forEach(([p, q, t, u, col]) => { freccia([p, z], [q, z], col, { al: b, w: 3.2 }); testo(t, [(p + q) / 2, z + .75], col, { size: 27, al: b }); testo(u, [(p + q) / 2, z - .6], C.muted, { size: 20, al: b }); });
        testo('il vettore viaggia verso destra, le matrici si scrivono da destra a sinistra', [8, 2.3], C.muted, { ui: true, size: 17, al: P0(4) });
      }
    },

/* 16 */ {
      id: 'pq', titolo: 'Il caso generale: A′ = P⁻¹AQ',
      html: String.raw`
<p data-s="0">Se \(f:V\to W\) va da uno spazio a un altro, posso cambiare <b>due</b> basi, ognuna per conto suo.</p>
<p data-s="1">\(\due Q\) ha in colonna i vettori nuovi di \(V\) (scritti nella base vecchia di \(V\)): serve per <b>entrare</b>.</p>
<p data-s="2">\(P\) ha in colonna i vettori nuovi di \(W\): \(\base{P^{-1}}\) serve per <b>uscire</b>.</p>
<div class="box def" data-s="3"><span class="tag">Cambio di base, caso generale</span>\[A'=\base{P^{-1}}\,\dato A\,\due Q\] Si riduce \((P\mid AQ)\to(I\mid A')\). Se cambi solo la base di partenza \(P=I\); se cambi solo quella di arrivo \(Q=I\).</div>
<p data-s="4">Esempio già visto: \(f:\R^3\to\R^2\) con la base di arrivo cambiata in \((1,1),(1,-1)\). Qui \(Q=I\) e \[A'=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}${pm(F)}=${pm(F1)}\]</p>
<div class="box ricorda" data-s="5"><span class="tag">Endomorfismi</span>Se \(V=W\) e uso la stessa base nuova in partenza e in arrivo, \(Q=P\) e ritrovo \(A'=P^{-1}AP\).</div>`,
      disegna(P0) {
        const S = [[3.4, 10], [12.6, 10], [3.4, 4], [12.6, 4]], n = (p, a, b, col, al) => { rett(p[0] - 1.9, p[1] - 1, 3.8, 2, col, { al, pieno: .12, r: .3 }); testo(a, [p[0], p[1] + .3], col, { size: 27, al }); testo(b, [p[0], p[1] - .5], C.muted, { ui: true, size: 16, al }); };
        n(S[2], 'V', 'base vecchia', C.dato, P0(0)); n(S[3], 'W', 'base vecchia', C.dato, P0(0)); n(S[0], 'V', 'base nuova', C.base, P0(0)); n(S[1], 'W', 'base nuova', C.base, P0(0));
        freccia([5.5, 4], [10.5, 4], C.dato, { al: P0(0), w: 3.4 }); testo('A', [8, 4.7], C.dato, { size: 32, al: P0(0) }); freccia([3.4, 8.8], [3.4, 5.2], C.due, { al: P0(1), w: 3.4 }); testo('Q', [2.6, 7], C.due, { size: 32, al: P0(1) });
        freccia([12.6, 5.2], [12.6, 8.8], C.base, { al: P0(2), w: 3.4 }); testo('P^{−1}', [13.8, 7], C.base, { size: 32, al: P0(2) }); freccia([5.5, 10], [10.5, 10], C.ris, { al: P0(3), w: 3.6 }); testo("A' = P^{−1}AQ", [8, 10.75], C.ris, { size: 28, al: P0(3) });
      }
    },

/* 17 */ {
      id: 'laboratorio', titolo: 'Laboratorio: scegli tu la base', stato: () => ({ a: [2, 1], b: [1, 1] }),
      html: String.raw`
<p data-s="0">Trascina \(\base{v_1}\) e \(\base{v_2}\). La funzione \(f\) è sempre la stessa; guarda come cambia \(A'\).</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<div data-s="1"><p>Tre esperimenti:</p><ol>
<li>metti \(v_1=(1,1)\) e \(v_2=(1,-1)\): \(A'\) diventa <b>diagonale</b>;</li>
<li>scambia i due vettori: si scambiano sia le colonne sia le righe;</li>
<li>allinea i due vettori: non sono più una base, \(P\) non è invertibile e \(A'\) non esiste.</li></ol></div>
<div class="box ricorda" data-s="2"><span class="tag">A che cosa serve tutto questo</span>A cercare la base in cui \(f\) è <b>più semplice da descrivere</b>. Trovare quella in cui \(A'\) è diagonale è l’argomento della lezione sugli autovalori.</div>`,
      uscite: st => { const P1 = T([st.a, st.b]), D = det(P1); if (!D) return { m: String.raw`P=${pm(P1)},\qquad\det(P)=0`, frase: 'I due vettori sono allineati: non formano una base.' }; const N1 = mul(inv(P1), mul(A, P1)); return { m: String.raw`P=${pm(P1)}\;\Rightarrow\;\base{A'}=${pm(N1)}`, frase: !N1[0][1] && !N1[1][0] ? 'A′ è diagonale: tutti e due sono autovettori.' : !N1[1][0] ? 'v₁ non cambia direzione: è un autovettore.' : !N1[0][1] ? 'v₂ non cambia direzione: è un autovettore.' : 'Traccia 4 e determinante 3, come sempre.' }; },
      maniglie: (P0, st) => ['a', 'b'].map(k => ({ p: pl.p(st[k]), col: C.base, muovi: q => { const v = aggancia(pl.inv(q)); if (v[0] || v[1]) st[k] = [clamp(v[0], -2, 3), clamp(v[1], -2, 3)]; } })),
      disegna(P0, st) {
        vecchio(P0(0)); const P1 = T([st.a, st.b]); if (det(P1)) pl.griglia(P1, { al: P0(0), col: C.base });
        pl.freccia(f(st.a), C.ris, { al: P0(0) * .85, testo: 'f(v_1)', w: 2.6 }); pl.freccia(f(st.b), C.ris, { al: P0(0) * .85, testo: 'f(v_2)', w: 2.6, dx: -22 }); pl.freccia(st.a, C.base, { al: P0(0), testo: 'v_1', w: 4, dx: 14, dy: 12 }); pl.freccia(st.b, C.base, { al: P0(0), testo: 'v_2', w: 4, dx: -22, dy: -6 });
      }
    },

/* 18 */ {
      id: 'passi', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0">\(f:\R^n\to\R^n\) con matrice \(A\) nella base canonica, e una base nuova \(B'\).</p>
<p data-s="1"><b>1.</b> Scrivo \(P\): i vettori di \(B'\) <b>in colonna</b>.</p>
<p data-s="2"><b>2.</b> Calcolo \(AP\): in colonna le immagini, in coordinate vecchie.</p>
<p data-s="3"><b>3.</b> Riduco \((P\mid AP)\) fino a \((I\mid A')\).</p>
<p data-s="4"><b>4.</b> Controllo traccia e determinante. Poi una colonna a caso: con i suoi numeri devo ritrovare \(f(v_j)\).</p>
<div class="box esame" data-s="5"><span class="tag">Che cosa scrivere sul foglio</span>Una riga prima dei conti: “\(P\) ha in colonna i vettori di \(B'\), quindi \(A'=P^{-1}AP\)”. Se poi sbagli un numero, si vede che il metodo era giusto.</div>`,
      disegna(P0) {
        const o = { size: 25, cw: 1.05, rh: 1 }, r = (k, y, t) => { const a = P0(k); punto([1.2, y], C.base, { al: a, r: 15 }); scritta(String(k), [1.2, y], C.fondo, { ui: true, size: 22, al: a, alone: false }); testo(t, [2.1, y], C.ink, { ui: true, size: 20, al: a, align: 'left' }); };
        r(1, 12, 'base nuova in colonna'); matrice(P, [12.4, 12], { ...o, al: P0(1), nome: 'P =', col: () => C.base }); r(2, 9, 'immagini, coordinate vecchie'); matrice(AP, [12.4, 9], { ...o, al: P0(2), nome: 'AP =', col: () => C.ris });
        r(3, 6, 'riduco fino a I'); matrice([[1, 0, 1, 0], [0, 1, 3, 3]], [11.8, 6], { ...o, al: P0(3), barra: 2, col: (i, j) => j > 1 ? C.base : C.ink }); r(4, 3, 'controllo'); testo('traccia 4 = 4,  det 3 = 3', [12, 3.4], C.ris, { ui: true, size: 20, al: P0(4) }); testo('v_1 + 3v_2 = (5, 4) = f(v_1)', [12, 2.5], C.ris, { size: 22, al: P0(4), dritto: true });
      }
    },

/* 19 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> \(P\) ha in colonna i vettori della base nuova. \(P\underline x\) che cosa calcola?</p>
<button data-r="no">Le coordinate nuove di un vettore, partendo dalle vecchie</button><button data-r="si">Le coordinate vecchie di un vettore, partendo dalle nuove</button><button data-r="no">L’immagine di un vettore tramite f</button></div>
<p data-s="1">Fa la combinazione \(x_1v_1+x_2v_2\) e la legge nella base vecchia. \(f\) non c’entra: il vettore è sempre lo stesso.</p>
<div class="domanda" data-s="1"><p><b>2.</b> La seconda colonna di \(A'\) è \((5,0)\). Che cosa vuol dire?</p>
<button data-r="no">\(f(v_2)=5v_2\), quindi \(v_2\) è un autovettore</button><button data-r="si">\(f(v_2)=5v_1\)</button><button data-r="no">\(f(v_2)=(5,0)\) in coordinate canoniche</button></div>
<p data-s="2">La colonna \(2\) contiene le coordinate <b>nuove</b> di \(f(v_2)\): \(5v_1+0v_2\). Sarebbe un autovettore se la colonna fosse \((0,5)\).</p>
<div class="domanda" data-s="2"><p><b>3.</b> \(\det(A)=6\) e la base nuova ha \(\det(P)=2\). Quanto vale \(\det(A')\)?</p>
<button data-r="no">12</button><button data-r="no">3</button><button data-r="si">6</button></div>
<p data-s="3">Per Binet \(\det(P^{-1}AP)=\frac12\cdot6\cdot2=6\): i due fattori si compensano sempre.</p>
<div class="domanda" data-s="3"><p><b>4.</b> Hai \(C\), con le immagini di \(v_1,v_2\) in colonna (coordinate canoniche). Come trovi \(A\)?</p>
<button data-r="no">\(A=P^{-1}C\)</button><button data-r="si">\(A=CP^{-1}\)</button><button data-r="no">\(A=P^{-1}CP\)</button></div>
<p data-s="4">\(C=AP\), quindi moltiplico a destra per \(P^{-1}\). \(P^{-1}C\) sarebbe invece \(A'\).</p>`,
      disegna(P0) {
        const al = P0(0), fase = P0(3) > .5 ? 3 : P0(2) > .5 ? 2 : P0(1) > .5 ? 1 : 0, o = { size: 38, cw: 1.7, rh: 1.5 };
        if (fase === 0) { vecchio(al); nuovo(al * .8); pl.freccia(v1, C.base, { al, testo: 'v_1', w: 4 }); pl.freccia(v2, C.base, { al, testo: 'v_2', w: 4 }); }
        if (fase === 1) { const a = clamp(P0(1) * 2 - 1); matrice([['·', 5], ['·', 0]], [8.6, 8], { ...o, al: a, nome: "A' =", col: () => C.base, evid: (i, j) => j ? C.base : null }); testo('f(v_2) = ?', [9.4, 5.4], C.ris, { size: 30, al: a }); }
        if (fase === 2) { const a = clamp(P0(2) * 2 - 1); testo('det(P^{−1}) · det(A) · det(P)', [8, 8.6], C.ink, { size: 32, al: a }); testo('?  ·  6  ·  2', [8, 6.6], C.base, { size: 36, al: a * (1 - P0(3)) }); }
        if (fase === 3) { const a = clamp(P0(3) * 2 - 1); [['A', C.dato, 4], ['P', C.base, 8], ['C', C.ris, 12]].forEach(([t, k, x]) => { rett(x - 1.1, 6.9, 2.2, 2.2, k, { al: a, pieno: .15, r: .3 }); testo(t, [x, 8], k, { size: 38, al: a }); }); testo('·', [6, 8], C.ink, { size: 40, al: a }); testo('=', [10, 8], C.ink, { size: 36, al: a }); testo('A = C · P^{−1}', [8, 4.8], C.dato, { size: 32, al: P0(4) }); }
      }
    },

/* 20 */ {
      id: 'fine', titolo: 'In tre righe',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Nelle colonne c’è sempre “dove va il vettore \(j\) della base”, scritto nella base di arrivo.</li>
<li>\(P\) ha i vettori nuovi in colonna: entrano coordinate nuove, escono vecchie. \(P^{-1}\) fa il contrario.</li>
<li>\(A'=P^{-1}AP\), letta da destra: traduco, applico \(f\), ritraduco. Si calcola con \((P\mid AP)\to(I\mid A')\).</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="lin-cambio,lin-coordinate,lin-basi"></div>`,
      disegna(P0, st, t) {
        const s = (1 - Math.cos(t * .7)) / 2, M0 = mix(I2, A, s); vecchio(P0(0) * .7); pl.griglia(mul(M0, P), { al: P0(0), col: C.base }); pl.freccia(app(M0, v1), C.base, { al: P0(0), w: 4 }); pl.freccia(app(M0, v2), C.base, { al: P0(0), w: 4 });
      }, vivo: true
    }
    ]
  });
}
