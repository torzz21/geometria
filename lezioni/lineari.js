/* Lezione: applicazioni lineari, nucleo, immagine, teorema del rango (capitoli 19, 20 e 24 degli appunti). */
{
  const { C, mix, sp, clamp, seg, rett, punto, freccia, testo, scritta, didascalia, formula, graffa, piano, spazio, matrice, riduzione, aggancia, som, per, app } = M;
  const { pm, col, vec, mul, inv, T, det, rref, rg, ker, risolvi, pol } = G;

  /* esempio guida nel piano: f(x,y) = (x+2y, x+2y) */
  const F = [[1, 2], [1, 2]], f = v => app(F, v), I2 = [[1, 0], [0, 1]], kf = ker(F)[0];
  /* esempio che non schiaccia: g(x,y) = (x+y, y) */
  const L = [[1, 1], [0, 1]], g = v => app(L, v), Li = inv(L);
  /* esempio nello spazio: h(x,y,z) = (x+y, y+z, x+2y+z) */
  const H = [[1, 1, 0], [0, 1, 1], [1, 2, 1]], h = v => app(H, v), kh = ker(H)[0];
  const vv = [[1, 1, 0], [0, 1, 1], [0, 0, 1]], hv = vv.map(h);
  /* esercizio 3x4 */
  const A4 = [[1, 2, 0, 1], [1, 2, 1, 3], [2, 4, 1, 4]], R4 = rref(A4).R, K4 = ker(A4);
  /* f con un parametro, data su tre vettori dipendenti */
  const a1 = [1, 0, 1], a2 = [0, 1, 1], a3 = som(a1, a2, 2), b1 = [1, 1], b2 = [2, -1], b3 = som(b1, b2, 2), an = [1, 1, -1];
  /* controimmagine di un sottospazio: U ha equazione x - 2y + z = 0 */
  const nU = [1, -2, 1], eU = app(T(H), nU);
  /* restrizione al piano z = x + y */
  const RR = [[1, 2, 0], [0, -1, 1], [2, 2, 0]], r1 = app(RR, a1), r2 = app(RR, a2), Rv = [[1, 2], [1, 0]];
  /* polinomi: phi(p) = (p(1), p(-1)) */
  const FP = [[1, 1, 1, 1], [1, -1, 1, -1]], pq = (s, t) => x => 2 + x + s * (x * x - 1) + t * (x ** 3 - x);

  /* due piani affiancati: a sinistra si parte, a destra si arriva */
  const sx = piano({ in: [.4, 1.2, 7.3, 10.9], u: 1.04 }), dx = piano({ in: [8.3, 1.2, 7.3, 10.9], u: 1.04 });
  const coppia = (al, o = {}) => {
    sx.fondo({ al, cornice: true }); dx.fondo({ al, cornice: true });
    scritta(o.a || 'partenza', [3.2, 12.75], C.muted, { ui: true, size: 19, al }); scritta(o.b || 'arrivo', [12.8, 12.75], C.muted, { ui: true, size: 19, al });
    freccia([6.6, 12.6], [9.4, 12.6], C.ink, { al: al * (o.va ?? 1), w: 2.4 }); scritta(o.f || 'f', [8, 13.1], C.ink, { size: 24, al });
  };
  const vola = (v, w, t, c, o = {}) => punto(mix(sx.p(v), dx.p(w), t), c, { r: 5, ...o });
  const campioni = []; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (Math.abs(i + 2 * j) <= 3) campioni.push([i, j]);
  const livello = (c, al, colore = C.due, o = {}) => sx.retta([c, 0], kf, colore, { al, w: 1.6, ...o });
  const nomeKer = (al, y = .42) => testo('Ker(f)', sx.p([-2.45, y]), C.due, { al, size: 22 });
  /* etichetta spinta oltre l'anello delle maniglie */
  const oltre = (v, k = 13) => { const l = Math.hypot(...v) || 1; return { dx: k * v[0] / l, dy: -k * v[1] / l }; };
  const entro = (v, k = 3) => v.map(x => clamp(x, -k, k));
  const num = x => String(+x.toFixed(2)).replace('-', '−').replace('.', ',');
  const casella = (t, x, y, c, al, l = 1.7, o = {}) => { rett(x - l / 2, y - .62, l, 1.24, c, { al, pieno: o.pieno ?? .16, r: .22, w: o.w }); if (t) testo(t, [x, y], c, { size: 24, al }); };

  LEZIONE({
    id: 'lineari', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Che cosa si perde, dove si arriva', dur: { 1: 2.2 },
      html: String.raw`
<p class="lead" data-s="0">Una funzione lineare prende i vettori di uno spazio e li porta in un altro. L’esempio che ci accompagna è \[f:\R^2\to\R^2,\qquad f(x,y)=(x+2y,\;x+2y)\]</p>
<p data-s="1">La applico a un po’ di punti. Finiscono <b>tutti su una retta</b>: il piano si è schiacciato.</p>
<div data-s="2"><p>Da qui nascono le due domande che escono in quasi tutti gli appelli:</p><ul>
<li><b>che cosa si perde?</b> I vettori che finiscono in \(\zero\) formano il <b>nucleo</b>, \(\due{\Ker(f)}\);</li>
<li><b>dove si arriva?</b> I vettori raggiunti formano l’<b>immagine</b>, \(\ris{\Im(f)}\).</li></ul></div>
<div data-s="3"><p>Alla fine saprai:</p><ul>
<li>dire se una funzione è lineare, se esiste e se è unica;</li>
<li>trovare una base di nucleo e immagine con una sola riduzione di Gauss;</li>
<li>dimostrare che \(f\) è iniettiva se e solo se \(\Ker(f)=\{\zero\}\), e il teorema del rango;</li>
<li>calcolare la controimmagine di un vettore e di un sottospazio, anche con i polinomi.</li></ul></div>`,
      disegna(P) {
        coppia(P(0)); const q = P(2);
        campioni.forEach(v => { sx.punto(v, C.dato, { al: P(0) * (1 - .62 * P(1)), r: 5 }); vola(v, f(v), sp(P.lin(1), .05, 1), C.dato, { al: P(0) * clamp(P(1) * 6) }); });
        sx.retta([0, 0], kf, C.due, { al: q, w: 3.4 }); nomeKer(q); dx.retta([0, 0], [1, 1], C.ris, { al: q, w: 3.4, testo: 'Im(f)', dx: -30 }); dx.punto([0, 0], C.due, { al: q, r: 7 });
      }
    },

/* 2 */ {
      id: 'linearita', titolo: 'Che cosa vuol dire lineare', stato: () => ({ u: [1, 1], v: [-2, 1] }),
      html: String.raw`
<p data-s="0">Per vedere bene la regola uso una funzione che non schiaccia, \(g(x,y)=(x+y,\,y)\). A sinistra due vettori \(\dato u\) e \(\due v\) (trascinali), a destra le loro immagini.</p>
<p data-s="1"><b>Rispetta le somme.</b> Il parallelogramma di \(u\) e \(v\) diventa il parallelogramma di \(g(u)\) e \(g(v)\). Quindi sommare prima o dopo è lo stesso: \[g(\dato u+\due v)=g(\dato u)+g(\due v)\]</p>
<div class="uscita" data-s="1"><span data-tex="s"></span></div>
<p data-s="2"><b>Rispetta i multipli</b>: \(g(\lambda u)=\lambda\,g(u)\). In figura \(\lambda=-1\): l’opposto va nell’opposto.</p>
<div class="box def" data-s="3"><span class="tag">Applicazione lineare</span>\(f:V\to W\) è lineare se per tutti i \(u,v\in V\) e i numeri \(\lambda,\mu\) \[f(\lambda u+\mu v)=\lambda f(u)+\mu f(v)\] È la somma e il multiplo in una formula sola. Vale anche con più addendi: \(f\) <b>passa dentro le combinazioni lineari</b>.</div>
<p data-s="4">Prima conseguenza: con \(\lambda=\mu=0\) si ottiene \[f(\zero)=\zero\] Una funzione lineare tiene ferma l’origine. Nota che i due zeri stanno in spazi diversi: quello di partenza e quello di arrivo.</p>`,
      uscite: st => { const s = som(st.u, st.v); return { s: String.raw`g${vec(s)}=${vec(g(s))}=${vec(g(st.u))}+${vec(g(st.v))}` }; },
      maniglie: (P, st) => ['u', 'v'].map(k => ({ p: sx.p(st[k]), col: k === 'u' ? C.dato : C.due, muovi: q => { const w = entro(aggancia(sx.inv(q)), 2); if (w[0] || w[1]) st[k] = w; } })),
      disegna(P, st) {
        coppia(P(0), { f: 'g' }); const { u, v } = st, s = som(u, v), al = P(0), q = P(1), m = P(2);
        const mezzo = (pl, a, b, c, n) => {
          pl.poligono([[0, 0], a, c, b], C.ris, { al: q, pieno: .12, bordo: false }); pl.seg(a, c, C.muted, { al: q, dash: [6, 6], w: 1.8 }); pl.seg(b, c, C.muted, { al: q, dash: [6, 6], w: 1.8 });
          pl.freccia(c, C.ris, { al: q, testo: n[2] }); pl.freccia(per(-1, a), C.dato, { al: m * .8, dash: [7, 6], w: 2.6, testo: n[3] }); pl.freccia(a, C.dato, { al, testo: n[0], ...oltre(a) }); pl.freccia(b, C.due, { al, testo: n[1], ...oltre(b) });
        };
        mezzo(sx, u, v, s, ['u', 'v', 'u + v', '−u']); mezzo(dx, g(u), g(v), g(s), ['g(u)', 'g(v)', 'g(u + v)', '−g(u)']); sx.punto([0, 0], C.ink, { al: P(4), r: 7 }); dx.punto([0, 0], C.ink, { al: P(4), r: 7 });
      }
    },

/* 3 */ {
      id: 'nonlineari', titolo: 'Come si scopre che non è lineare', stato: () => ({ l: 2 }),
      html: String.raw`
<p data-s="0">Prendo funzioni da \(\R\) a \(\R\), così ne vedo il grafico. Se \(f\) è lineare, \(\ris{f(\lambda)}=f(\lambda\cdot1)\) deve essere uguale a \(\base{\lambda f(1)}\) per ogni \(\lambda\). Con \(f(x)=2x\) i due punti coincidono sempre: muovi il cursore.</p>
<div class="cursori" data-s="0"><label><span>\(\lambda\)</span> <input type="range" data-st="l" min="-1.5" max="2" step="0.25"><output data-out="l"></output></label></div>
<p data-s="1"><b>\(f(x)=x+1\)</b>: il grafico è una retta, ma non passa per l’origine. \(f(0)=1\ne0\), quindi <b>non è lineare</b>. È sempre il primo controllo da fare.</p>
<p data-s="2"><b>\(f(x)=x^2\)</b>: qui \(f(0)=0\), eppure non è lineare: \(f(2)=4\) mentre \(2f(1)=2\). Il controllo sullo zero può solo scartare, non promuovere.</p>
<div class="box ricorda" data-s="3"><span class="tag">In più variabili</span>Ogni componente deve essere una somma di <b>numeri per variabili</b>, senza termini noti, prodotti, potenze o valori assoluti.<ul>
<li>\((x+2y,\;3x-z)\): lineare;</li>
<li>\((x+1,\;y)\), \((xy,\;y)\), \((|x|,\;y)\): non lineari.</li></ul></div>
<div class="box esame" data-s="4"><span class="tag">Che cosa scrivere</span>Per dire <b>no</b> basta un controesempio con i numeri. Per dire <b>sì</b> scrivi \(f(\underline x)=A\underline x\): il prodotto di matrici è distributivo, quindi \[A(\lambda\underline x+\mu\underline y)=\lambda A\underline x+\mu A\underline y\]</div>`,
      disegna(P, st) {
        const q = piano({ in: [.4, .5, 15.2, 13], u: 1.55, c: [0, .7] }), l = st.l, tre = P(3), d = [1 - P(1), P(1) * (1 - P(2)), P(2) * (1 - tre)]; q.fondo({ al: P(0) });
        [[x => 2 * x, '2x', 2], [x => x + 1, 'x + 1', 2], [x => x * x, 'x²', 1]].forEach(([y, n, u], i) => {
          const a = P(0) * d[i], b = a + tre * .9; q.curva(x => [x, y(x)], -5, 5, i || tre < .5 ? C.dato : C.ris, { al: b, w: 3 });
          if (i) q.retta([0, 0], [1, u], C.base, { al: a * .8, w: 1.6, dash: [6, 7] });
          q.seg([l, y(l)], [l, l * u], C.errore, { al: a, w: 3 }); q.punto([l, l * u], C.base, { al: a, r: 9, testo: 'λ·f(1)', dx: [52, -52, 48][i], dy: [20, -6, 14][i] }); q.punto([l, y(l)], C.ris, { al: a, r: 6, testo: 'f(λ)', dx: [-34, 34, -34][i], dy: [-18, 18, -14][i] });
          if (a > .5 && tre < .5) didascalia(['f(x) = ' + n, `f(λ) = ${num(y(l))}     λ·f(1) = ${num(l * u)}`], a);
        });
        testo('2x: sì', q.p([-.35, -2.6]), C.ris, { ui: true, size: 21, al: tre }); testo('x + 1: no', q.p([4, 3.8]), C.errore, { ui: true, size: 21, al: tre }); testo('x²: no', q.p([-2.8, 3.9]), C.errore, { ui: true, size: 21, al: tre });
      }
    },

/* 4 */ {
      id: 'base', titolo: 'Basta sapere dove va una base', stato: () => ({ a: [1, -1], b: [1, 1] }),
      html: String.raw`
<p data-s="0">Una funzione qualsiasi va descritta punto per punto. Una lineare no: bastano i valori su una <b>base</b>. Prendo \(\base{v_1}=(1,1)\) e \(\base{v_2}=(-1,1)\).</p>
<p data-s="1">Scelgo <b>liberamente</b> dove mandarli: \(\ris{w_1}\) e \(\ris{w_2}\). Trascinali, qualunque scelta va bene.</p>
<p data-s="2">Adesso non decido più niente. Il vettore \(\due v=2v_1+v_2=(1,3)\) deve andare in \[f(\due v)=2f(v_1)+f(v_2)=2\ris{w_1}+\ris{w_2}\]</p>
<div class="uscita" data-s="2"><span data-tex="m"></span></div>
<div class="box def" data-s="3"><span class="tag">Esistenza e unicità</span>Se \(v_1,\dots,v_n\) è una <b>base</b> di \(V\) e \(w_1,\dots,w_n\) sono vettori qualsiasi di \(W\) (anche uguali o nulli), esiste <b>una e una sola</b> \(f\) lineare con \(f(v_i)=w_i\) per ogni \(i\).</div>
<div class="box spiega" data-s="4"><span class="tag">Perché</span><b>Unica</b>: ogni \(v\) è \(\lambda_1v_1+\dots+\lambda_nv_n\), e la linearità obbliga \[f(v)=\lambda_1w_1+\dots+\lambda_nw_n\] <b>Esiste</b>: uso questa formula come definizione. Ha senso perché i \(\lambda_i\) di \(v\) sono unici. È lineare perché se sommo due vettori si sommano le loro coordinate, e lo stesso vale per i multipli.</div>`,
      uscite: st => { const w = som(per(2, st.a), st.b); return { m: String.raw`f(1,3)=2\,${vec(st.a)}+${vec(st.b)}=${vec(w)}` }; },
      maniglie: (P, st) => P(1) > .5 ? ['a', 'b'].map(k => ({ p: dx.p(st[k]), col: C.ris, muovi: q => { st[k] = entro(aggancia(dx.inv(q)), 2); } })) : [],
      disegna(P, st) {
        const B = [[1, -1], [1, 1]], W = T([st.a, st.b]), v = [1, 3], w = app(W, [2, 1]), q = P(1), c = P(2);
        coppia(P(0)); sx.griglia(B, { al: P(0) * .9, col: C.base }); if (det(W)) dx.griglia(W, { al: q * .8, col: C.ris });
        const passi = (pl, a, b, al, col) => { pl.freccia(a, col, { da: a, al, w: 2.6, dash: [7, 6], libera: true }); pl.freccia(b, col, { da: per(2, a), al, w: 2.6, dash: [7, 6], libera: true }); };
        passi(sx, [1, 1], [-1, 1], c, C.base); passi(dx, st.a, st.b, c, C.ris);
        sx.freccia([1, 1], C.base, { al: P(0), testo: 'v_1', w: 4, dx: 12, dy: 10 }); sx.freccia([-1, 1], C.base, { al: P(0), testo: 'v_2', w: 4 }); sx.freccia(v, C.due, { al: c, testo: 'v', w: 3.6, dx: 16, dy: 10 });
        dx.freccia(st.a, C.ris, { al: q, testo: 'w_1', w: 4, ...oltre(st.a) }); dx.freccia(st.b, C.ris, { al: q, testo: 'w_2', w: 4, ...oltre(st.b) }); dx.freccia(w, C.due, { al: c, testo: 'f(v)', w: 3.6, dy: 14, dx: -10 });
      }
    },

/* 5 */ {
      id: 'immagini', titolo: 'Dai valori su una base alla matrice',
      html: String.raw`
<p data-s="0">Esercizio tipico. \(\ris h:\R^3\to\R^3\) è lineare e so che \[\begin{aligned}h(1,1,0)&=${vec(hv[0])}\\h(0,1,1)&=${vec(hv[1])}\\h(0,0,1)&=${vec(hv[2])}\end{aligned}\] I tre vettori sono una base (il determinante è \(1\)): \(h\) esiste ed è unica. Per la matrice mi servono \(h(e_1),h(e_2),h(e_3)\). Scrivo una riga per ogni vettore: a sinistra \(v\), a destra \(h(v)\).</p>
<p data-s="1">Tolgo la terza riga dalla seconda. A sinistra viene \(v_2-v_3=e_2\). A destra faccio <b>lo stesso conto</b>, e la linearità dice che è proprio \(h(e_2)\).</p>
<p data-s="2">Tolgo la seconda riga dalla prima: a sinistra compare \(e_1\).</p>
<p data-s="3">A destra leggo \(h(e_1),h(e_2),h(e_3)\). Li metto <b>in colonna</b>: \[A=${pm(H)}\] cioè \(h(x,y,z)=(x+y,\;y+z,\;x+2y+z)\).</p>
<div class="box spiega" data-s="4"><span class="tag">Lo stesso con le matrici</span>Con i vettori dati in colonna in \(P\) e le immagini in colonna in \(C\) si ha \(AP=C\), quindi \[A=C\,P^{-1}\] Attento: \(C\) da sola <b>non</b> è la matrice di \(h\) nella base canonica.</div>
<div class="box esame" data-s="5"><span class="tag">Se chiedono solo il rango</span>\(P\) è invertibile, quindi \(\rg(A)=\rg(C)\): si legge già dal testo. Qui \[${vec(hv[0])}=2\,${vec(hv[1])}-3\,${vec(hv[2])}\] e il rango è \(2\).</div>`,
      disegna(P) {
        const r = (i, j) => [...vv[i], ...hv[i]], s0 = [r(0), r(1), r(2)], s1 = [s0[0], som(s0[1], s0[2], -1), s0[2]], s2 = [som(s1[0], s1[1], -1), s1[1], s1[2]], k = P(3);
        const Q = riduzione({ stati: [{ M: s0 }, { M: s1, op: ['', 'II − III', ''] }, { M: s2, op: ['I − II', '', ''] }], P, p: [7, 9.3], size: 34, cw: 1.55, rh: 1.35, barra: 3, al: P(0), col: (i, j) => j < 3 ? C.base : C.ris });
        scritta('v', [Q.cella(0, 1)[0], Q.y1 + .65], C.base, { size: 28, al: P(0) }); scritta('h(v)', [Q.cella(0, 4)[0], Q.y1 + .65], C.ris, { size: 28, al: P(0) });
        [0, 1, 2].forEach(i => scritta('e_' + (i + 1), [Q.x0 - .75, Q.riga(i)], C.base, { size: 24, al: i ? P(1) : P(2) }));
        const R = matrice(H, [8, 3.3], { size: 32, cw: 1.5, rh: 1.2, al: k, nome: 'A =', col: () => C.ris }); [0, 1, 2].forEach(j => scritta(`h(e_${j + 1})`, [R.cella(0, j)[0], R.y1 + .5], C.muted, { size: 19, al: k }));
        freccia([12.4, 6.9], [11.2, 4.6], C.ris, { al: k, w: 2.4 }); testo('righe → colonne', [13.2, 5.4], C.muted, { ui: true, size: 18, al: k });
      }
    },

/* 6 */ {
      id: 'esiste', titolo: 'Esiste? È unica?', stato: () => ({ w: [-2, 1] }),
      html: String.raw`
<p data-s="0">E se i vettori assegnati non sono una base? Primo caso: sono <b>troppi</b>. In \(\R^2\) fisso le immagini di tre vettori, ma \(\due{v_3}=\base{v_1}+\base{v_2}\).</p>
<p data-s="1">La linearità non lascia scelta: \[f(v_3)=f(v_1)+f(v_2)=(1,2)+(1,-1)=(2,1)\] Trascina \(\due{f(v_3)}\): solo in un punto la funzione esiste.</p>
<div class="uscita" data-s="1" data-out="frase"></div>
<p data-s="2">Secondo caso: sono <b>pochi</b>. Fisso solo \(f(v_1)\). Completo a una base con \(v_2\) e la sua immagine è libera: ogni scelta dà una \(f\) diversa. Esiste, ma ce ne sono <b>infinite</b>.</p>
<div class="box ricorda" data-s="3"><span class="tag">I casi possibili</span><ul>
<li>i vettori sono una <b>base</b>: \(f\) esiste ed è unica;</li>
<li>sono <b>indipendenti</b> ma non generano: esiste, non è unica;</li>
<li>sono <b>dipendenti</b>: esiste solo se le immagini rispettano <b>le stesse relazioni</b>. In quel caso è unica se e solo se i vettori generano \(V\).</li></ul></div>`,
      uscite: st => ({ frase: st.w[0] === 2 && st.w[1] === 1 ? 'f(v₃) = (2, 1): la relazione è rispettata, f esiste ed è unica.' : `f(v₃) = (${st.w.map(num).join(', ')}): non è f(v₁) + f(v₂). Nessuna f lineare fa così.` }),
      maniglie: (P, st) => P(1) > .5 && P(2) < .5 ? [{ p: dx.p(st.w), col: C.due, muovi: q => { st.w = entro(aggancia(dx.inv(q))); } }] : [],
      disegna(P, st) {
        const v1 = [2, 1], v2 = [-1, 1], v3 = [1, 2], w1 = [1, 2], w2 = [1, -1], k = P(2), a = P(0) * (1 - k), q = P(1) * (1 - k), ok = st.w[0] === 2 && st.w[1] === 1; coppia(P(0));
        sx.seg(v1, v3, C.muted, { al: a, dash: [6, 6] }); sx.seg(v2, v3, C.muted, { al: a, dash: [6, 6] }); sx.freccia(v1, C.base, { al: P(0), testo: 'v_1' }); sx.freccia(v2, C.base, { al: P(0) * (1 - .55 * k), testo: 'v_2' }); sx.freccia(v3, C.due, { al: a, testo: 'v_3' });
        dx.seg(w1, [2, 1], C.muted, { al: q, dash: [6, 6] }); dx.seg(w2, [2, 1], C.muted, { al: q, dash: [6, 6] }); dx.freccia(w1, C.base, { al: P(0), testo: 'f(v_1)' }); dx.freccia(w2, C.base, { al: a, testo: 'f(v_2)' });
        dx.punto([2, 1], C.ris, { al: q, r: 8, testo: ok ? '' : 'qui', dx: 26, dy: 4 }); dx.freccia(st.w, ok ? C.ris : C.errore, { al: q, testo: 'f(v_3)' });
        [[2, -1], [-1, -2], [-2, 1], [0, -2.6], [2.6, 1]].forEach((w, i) => dx.freccia(w, C.ris, { al: k * .85, dash: [7, 6], w: 2.4, testo: i === 2 ? 'f(v_2) = ?' : '', libera: true }));
      }
    },

/* 7 */ {
      id: 'parametro', titolo: 'L’esercizio con il parametro', stato: () => ({ k: 0 }), ruota: { yaw: .5, pitch: .2 },
      html: String.raw`
<p data-s="0">Per quali \(k\) esiste \(f:\R^3\to\R^2\) lineare con \[\begin{aligned}f${vec(a1)}&=${vec(b1)}\\f${vec(a2)}&=${vec(b2)}\\f${vec(a3)}&=(k+1,\,-1)\;?\end{aligned}\] <b>Prima cosa</b>: i tre vettori sono indipendenti? Cerco una relazione: \[\due{${vec(a3)}}=${vec(a1)}+2\,${vec(a2)}\] Stanno tutti in un piano.</p>
<div class="cursori" data-s="0"><label><span>\(k\)</span> <input type="range" data-st="k" min="-1" max="5" step="1"><output data-out="k"></output></label></div>
<p data-s="1"><b>Seconda</b>: le immagini devono rispettare la stessa relazione. \[f(v_3)=${vec(b1)}+2\,${vec(b2)}=${vec(b3)}\] Quindi \(k+1=5\), cioè \(\base{k=4}\). Portaci il cursore.</p>
<p data-s="2"><b>È unica?</b> No: i vettori dati generano solo un piano. Un vettore \(n\) fuori dal piano può andare dove vuole.</p>
<p data-s="3"><b>Calcolare \(f(2,-1,1)\).</b> È nel piano: \((2,-1,1)=2v_1-v_2\), quindi \[f(2,-1,1)=2\,${vec(b1)}-${vec(b2)}=(0,3)\] Non dipende da come si completa \(f\).</p>
<p data-s="4"><b>Se in più \(f(n)=\zero\)</b>, con \(n=${vec(an)}\), ora \(f\) è determinata. L’immagine contiene \(${vec(b1)}\) e \(${vec(b2)}\), indipendenti: il rango è \(2\). Allora \(\dim\Ker(f)=3-2=1\) (è il teorema del rango, fra poco).</p>`,
      disegna(P, st) {
        const s = spazio({ c: [4.1, 6.3], u: 1.12, L: 2.9 }), d = piano({ in: [8.4, 1.6, 7.2, 10.2], u: .98, c: [2.6, .4] }), w = [st.k + 1, -1], ok = st.k === 4, z = P(3);
        s.assi({ al: P(0) }); s.piano([0, 0, 0], [a1, a2], C.base, { al: P(0) * .8, l: 2.35, pieno: .1 }); s.freccia(a1, C.base, { al: P(0), testo: 'v_1' }); s.freccia(a2, C.base, { al: P(0), testo: 'v_2' }); s.freccia(a3, C.due, { al: P(0) * (1 - z), testo: 'v_3' });
        s.freccia(per(1.3, an), C.ink, { al: P(2), testo: 'n', dash: [7, 6] }); s.freccia([2, -1, 1], C.due, { al: z, testo: '2v_1 − v_2' });
        d.fondo({ al: P(0), cornice: true }); d.freccia(b1, C.base, { al: P(0), testo: 'f(v_1)' }); d.freccia(b2, C.base, { al: P(0), testo: 'f(v_2)', dy: 14, dx: -12 });
        const q = P(1) * (1 - z); d.freccia(per(2, b2), C.base, { da: b1, al: q, dash: [7, 6], w: 2.4, testo: '2f(v_2)', a: 'meta', libera: true }); d.punto(b3, C.ris, { al: q, r: 9 });
        d.freccia(w, ok ? C.ris : C.errore, { al: P(0) * (1 - z), testo: ok ? '' : 'f(v_3)', dy: 12 }); d.freccia([0, 3], C.due, { al: z, testo: '(0, 3)' });
        testo(ok ? 'k = 4: f esiste' : `k = ${num(st.k)}: f non esiste`, [12, 12.55], ok ? C.ris : C.errore, { ui: true, size: 20, al: P(1) * (1 - z) }); testo('R^3', [1.2, 11.2], C.muted, { size: 24, al: P(0) }); testo('R^2', [9, 11.2], C.muted, { size: 24, al: P(0) });
      }
    },

/* 8 */ {
      id: 'nucleo', titolo: 'Il nucleo: che cosa si perde', dur: { 1: 1.8, 2: 1.8 },
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Nucleo</span>\(\due{\Ker(f)}=\{v\in V : f(v)=\zero\}\). Sono i vettori <b>di partenza</b> che finiscono nell’origine.</div>
<p data-s="1">Per la nostra \(f(x,y)=(x+2y,\,x+2y)\) devo risolvere \(x+2y=0\), cioè \(x=-2y\): \[\due{\Ker(f)}=\langle(-2,1)\rangle\] Un’intera retta sparisce in un punto.</p>
<p data-s="2">E gli altri vettori? \((1,1)\) va in \((3,3)\). Se ci aggiungo un vettore del nucleo, l’immagine <b>non cambia</b>: \[f\big((1,1)+\due{(-2,1)}\big)=(3,3)+\zero\] Così ogni retta parallela al nucleo si schiaccia in un punto solo.</p>
<div class="box spiega" data-s="3"><span class="tag">Il nucleo è un sottospazio</span>\(\zero\in\Ker(f)\) perché \(f(\zero)=\zero\). Se \(f(u)=f(v)=\zero\), allora \[f(\lambda u+\mu v)=\lambda\zero+\mu\zero=\zero\] quindi anche \(\lambda u+\mu v\) sta nel nucleo.</div>
<div class="box ricorda" data-s="4"><span class="tag">In pratica</span>Se \(f(\underline x)=A\underline x\), il nucleo è l’insieme delle soluzioni del sistema <b>omogeneo</b> \(A\underline x=\zero\). Più il nucleo è grande, più informazione si perde: sapendo solo \(f(v)=(3,3)\) non posso risalire a \(v\).</div>`,
      disegna(P) {
        coppia(P(0)); const n = [-1.5, -1, -.5, 0, .5, 1, 1.5], q = P(2), u = sp(P.lin(2), .1, .9);
        sx.retta([0, 0], kf, C.due, { al: P(0), w: 3.4 }); nomeKer(P(0));
        [-3, -2, -1, 1, 2, 3].forEach(c => { const a = c === 3 ? 1 : .45; livello(c, q * a, C.dato); n.forEach(t => { const v = som([c, 0], kf, t); if (sx.vede(v) && c === 3) { sx.punto(v, C.dato, { al: q * .35, r: 4 }); vola(v, f(v), u, C.dato, { al: q }); } }); dx.punto([c, c], C.dato, { al: q * a, r: 5.5 }); });
        n.forEach(t => { const v = per(t, kf); sx.punto(v, C.due, { al: P(0) * (1 - .6 * P(1)), r: 5 }); vola(v, [0, 0], P(1), C.due, { al: clamp(P(1) * 5) * P(0) }); });
        dx.punto([0, 0], C.due, { al: P(1), r: 8, testo: 'tutti in 0', dx: 48, dy: 22, size: 20 });
        sx.punto([1, 1], C.ink, { al: q, r: 6.5, testo: '(1, 1)', dx: 22, dy: -20 }); sx.punto([-1, 2], C.ink, { al: q, r: 6.5, testo: '(−1, 2)', dx: 26, dy: -18 }); sx.freccia(kf, C.due, { da: [1, 1], al: q, w: 3, libera: true }); dx.punto([3, 3], C.ink, { al: q, r: 7, testo: '(3, 3)', dx: -44, dy: -8 });
      }
    },

/* 9 */ {
      id: 'immagine', titolo: 'L’immagine: dove si arriva', stato: () => ({ v: [1, -2] }),
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Immagine</span>\(\ris{\Im(f)}=\{f(v) : v\in V\}\). Sono i vettori <b>di arrivo</b> che vengono raggiunti.</div>
<p data-s="0">Trascina \(\dato v\): per quanto lo muovi, \(\ris{f(v)}\) resta su una retta.</p>
<div class="uscita" data-s="0"><span data-tex="v"></span></div>
<p data-s="1">Il motivo è nelle colonne. \(v=x\,e_1+y\,e_2\), quindi \[f(v)=x\,f(e_1)+y\,f(e_2)=x\begin{pmatrix}1\\1\end{pmatrix}+y\begin{pmatrix}2\\2\end{pmatrix}\] L’immagine è lo spazio <b>generato dalle colonne</b> di \(A\).</p>
<p data-s="2">Qui \((2,2)\) è il doppio di \((1,1)\) e non aggiunge niente: \[\ris{\Im(f)}=\langle(1,1)\rangle\] La dimensione dell’immagine si chiama <b>rango</b> di \(f\): qui \(\rg(f)=1\).</p>
<p data-s="3">\(w=(1,3)\) non viene raggiunto: dovrebbe essere \(x+2y=1\) e insieme \(x+2y=3\).</p>
<div class="box att" data-s="4"><span class="tag">Non confondere i due spazi</span>Il nucleo sta in <b>partenza</b>, l’immagine in <b>arrivo</b>. Se \(f:\R^4\to\R^3\), i vettori del nucleo hanno 4 componenti e quelli dell’immagine 3. \(f\) è <b>suriettiva</b> quando \(\Im(f)\) è tutto lo spazio di arrivo. Anche \(\Im(f)\) è un sottospazio, perché \(\lambda f(u)+\mu f(v)=f(\lambda u+\mu v)\).</div>`,
      uscite: st => ({ v: String.raw`\dato{v}=${vec(st.v)}\;\Rightarrow\;\ris{f(v)}=${vec(f(st.v))}` }),
      maniglie: (P, st) => [{ p: sx.p(st.v), col: C.dato, muovi: q => { const v = entro(aggancia(sx.inv(q))); if (Math.abs(v[0] + 2 * v[1]) <= 3) st.v = v; } }],
      disegna(P, st) {
        coppia(P(0)); dx.retta([0, 0], [1, 1], C.ris, { al: mix(.3 * P(0), 1, P(2)), w: mix(2, 3.6, P(2)), testo: P(2) > .5 ? 'Im(f)' : '', dx: -30 });
        sx.freccia([1, 0], C.base, { al: P(1), testo: 'e_1', w: 3.6 }); sx.freccia([0, 1], C.base, { al: P(1), testo: 'e_2', w: 3.6 });
        dx.freccia([2, 2], C.base, { al: P(1), testo: 'f(e_2)', dx: -34, dy: 6, w: 3.4 }); dx.freccia([1, 1], C.base, { al: P(1), testo: 'f(e_1)', dx: -36, dy: 4, w: 4.4 });
        sx.freccia(st.v, C.dato, { al: P(0), testo: 'v', ...oltre(st.v, 9) }); dx.freccia(f(st.v), C.ris, { al: P(0), testo: 'f(v)', dx: 26, dy: 10 }); dx.punto(f(st.v), C.ris, { al: P(0), r: 6 });
        dx.punto([1, 3], C.errore, { al: P(3), r: 7, testo: '(1, 3): non raggiunto', dy: -22, dx: 10, size: 20 });
      }
    },

/* 10 */ {
      id: 'gauss', titolo: 'Il nucleo con Gauss',
      html: String.raw`
<p data-s="0">L’esercizio più frequente: trovare nucleo e immagine di una \(f:\R^4\to\R^3\). \[f(x,y,z,t)=\begin{pmatrix}x+2y+t\\x+2y+z+3t\\2x+4y+z+4t\end{pmatrix}\] Ogni componente dà una <b>riga</b>: \[A=${pm(A4)}\] Basta <b>una sola riduzione</b> per tutti e due.</p>
<p data-s="1">Azzero la prima colonna sotto il pivot.</p>
<p data-s="2">Azzero sotto il secondo pivot, che sta nella <b>terza</b> colonna. I pivot sono due: \(\rg(A)=2\).</p>
<p data-s="3">Le variabili senza pivot sono <b>libere</b>: \(\due y\) e \(\due t\). Il sistema \(A\underline x=\zero\) è diventato \[x+2y+t=0,\qquad z+2t=0\] cioè \(x=-2\due y-\due t\) e \(z=-2\due t\).</p>
<p data-s="4">Un vettore di base per ogni variabile libera: ne metto una a \(1\) e le altre a \(0\).<br>\(y=1,\,t=0\): \(\;\due{${vec(K4[0])}}\)<br>\(y=0,\,t=1\): \(\;\due{${vec(K4[1])}}\) \[\Ker(f)=\langle${vec(K4[0])},\,${vec(K4[1])}\rangle\]</p>
<div class="box esame" data-s="5"><span class="tag">Controllo in dieci secondi</span>Ogni vettore del nucleo, moltiplicato per la matrice <b>di partenza</b>, deve dare zero. Terza riga con il secondo vettore: \(2\cdot(-1)+4\cdot0+1\cdot(-2)+4\cdot1=0\). Torna. E quanti devono essere: \(4-\rg(A)=2\).</div>`,
      disegna(P) {
        const s1 = [A4[0], som(A4[1], A4[0], -1), som(A4[2], A4[0], -2)], s2 = [s1[0], s1[1], som(s1[2], s1[1], -1)], k = P(3), li = j => j === 1 || j === 3;
        const Q = riduzione({ stati: [{ M: A4 }, { M: s1, op: ['', 'II − I', 'III − 2·I'], pivot: [[0, 0]] }, { M: s2, op: ['', '', 'III − II'], pivot: [[0, 0], [1, 2]] }], P, p: [6.6, 9.8], size: 36, cw: 1.75, rh: 1.45, al: P(0), col: (i, j) => k > .5 && li(j) ? C.due : C.ink });
        ['x', 'y', 'z', 't'].forEach((v, j) => { scritta(v, [Q.cella(0, j)[0], Q.y1 + .62], k > .5 ? li(j) ? C.due : C.base : C.muted, { size: 26, al: P(0) }); if (li(j)) scritta('libera', [Q.cella(0, j)[0], Q.y0 - .5], C.due, { ui: true, size: 18, al: k }); else scritta('pivot', [Q.cella(0, j)[0], Q.y0 - .5], C.base, { ui: true, size: 18, al: k }); });
        const o = { size: 27, cw: 1.4, rh: .95, al: P(4), col: () => C.due }, z = 3.5; ['x', 'y', 'z', 't'].forEach((v, i) => scritta(v, [3.4, z + .95 * (1.5 - i)], C.muted, { size: 22, al: P(4) }));
        matrice(K4[0].map(x => [x]), [5.2, z], { ...o, evid: i => i === 1 || i === 3 ? C.due : null }); matrice(K4[1].map(x => [x]), [8.4, z], { ...o, evid: i => i === 1 || i === 3 ? C.due : null }); testo('base di Ker(f)', [12.3, z + .4], C.due, { ui: true, size: 20, al: P(4) }); testo('dimensione 4 − 2 = 2', [12.3, z - .5], C.muted, { ui: true, size: 18, al: P(4) });
      }
    },

/* 11 */ {
      id: 'colonne', titolo: 'L’immagine: le colonne giuste',
      html: String.raw`
<p data-s="0">\(\ris{\Im(f)}\) è generata dalle quattro colonne di \(A\), ma il rango è \(2\): due colonne sono di troppo. Quali?</p>
<p data-s="1">Sulla ridotta si vede subito. Chiamo \(c_1,\dots,c_4\) le colonne: \[c_2=2c_1,\qquad c_4=c_1+2c_3\] Le colonne senza pivot sono combinazioni di quelle con il pivot.</p>
<p data-s="2">Le stesse relazioni valgono nella matrice <b>di partenza</b>: \[(1,3,4)=(1,1,2)+2\,(0,1,1)\]</p>
<p data-s="3">Quindi tengo le colonne \(1\) e \(3\), prese da \(A\): \[\ris{\Im(f)}=\langle(1,1,2),\;(0,1,1)\rangle\]</p>
<div class="box spiega" data-s="4"><span class="tag">Perché le relazioni non cambiano</span>Una relazione fra le colonne è un vettore del nucleo: \(-2c_1+c_2=\zero\) dice che \(${vec(K4[0])}\) risolve \(A\underline x=\zero\). Le operazioni sulle righe non cambiano le soluzioni, quindi nemmeno le relazioni.</div>
<div class="box att" data-s="5"><span class="tag">L’errore classico</span>Prendere le colonne della matrice <b>ridotta</b>. La colonna \((1,0,0)\) non sta nemmeno nell’immagine: qui i vettori di \(\Im(f)\) hanno tutti la terza componente uguale alla somma delle altre due.</div>
<p data-s="6">Conclusione: il nucleo non è nullo, quindi \(f\) <b>non è iniettiva</b> (lo dimostro nella prossima slide). Il rango è \(2\lt3\), quindi <b>non è suriettiva</b>.</p>`,
      disegna(P) {
        const o = { size: 32, cw: 1.55, rh: 1.3 }, pv = j => j === 0 || j === 2, k = P(1), z = P(2), e = P(5);
        const S = matrice(R4, [7.6, 10.3], { ...o, al: P(0), nome: 'ridotta', colNome: C.muted, evid: (i, j) => k > .3 && pv(j) && e < .5 ? C.base : null, col: (i, j) => e > .5 && j === 0 ? C.errore : C.ink });
        const Q = matrice(A4, [7.6, 4], { ...o, al: P(0), nome: 'A', evid: (i, j) => P(3) > .3 && pv(j) ? C.ris : null, col: (i, j) => P(3) > .5 ? pv(j) ? C.ris : C.muted : C.ink });
        const rel = (R, a, c2) => { [0, 1, 2, 3].forEach(j => scritta('c_' + (j + 1), [R.cella(0, j)[0], R.y1 + .5], pv(j) ? c2 : C.muted, { size: 22, al: P(0) })); testo('c_2 = 2c_1', [13.4, (R.y0 + R.y1) / 2 + .55], C.ink, { size: 25, al: a }); testo('c_4 = c_1 + 2c_3', [13.4, (R.y0 + R.y1) / 2 - .55], C.ink, { size: 25, al: a }); };
        rel(S, k, C.base); rel(Q, z, C.ris); freccia([7.6, S.y0 - .25], [7.6, Q.y1 + 1], C.muted, { al: z, w: 2.4 }); testo('stesse relazioni', [10.2, (S.y0 + Q.y1) / 2 + .35], C.muted, { ui: true, size: 18, al: z });
        testo('non è in Im(f)', [3.3, S.y0 - .55], C.errore, { ui: true, size: 18, al: e }); testo('base di Im(f): colonne 1 e 3 di A', [7.6, Q.y0 - .75], C.ris, { ui: true, size: 20, al: P(3) });
      }
    },

/* 12 */ {
      id: 'iniettiva', titolo: 'Iniettiva se e solo se il nucleo è nullo',
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Teorema (lo chiedono)</span>\(f:V\to W\) lineare è <b>iniettiva</b>, cioè vettori diversi hanno immagini diverse, se e solo se \(\Ker(f)=\{\zero\}\).</div>
<p data-s="1"><b>(⇒)</b> Suppongo \(f\) iniettiva e prendo \(v\in\Ker(f)\). Allora \(f(v)=\zero=f(\zero)\). Due vettori con la stessa immagine devono coincidere, quindi \(v=\zero\).</p>
<p data-s="2"><b>(⇐)</b> Suppongo \(\Ker(f)=\{\zero\}\) e prendo \(\dato{v_1}\) e \(\base{v_2}\) con \(f(v_1)=f(v_2)\). Devo dimostrare che \(v_1=v_2\).</p>
<p data-s="3">Guardo la <b>differenza</b>. Per la linearità \[f(v_1-v_2)=f(v_1)-f(v_2)=\zero\] cioè \(\due{v_1-v_2}\in\Ker(f)\). In figura si vede: due vettori con la stessa immagine differiscono per un vettore del nucleo.</p>
<p data-s="4">Ma per ipotesi nel nucleo c’è solo \(\zero\): allora \(v_1-v_2=\zero\), cioè \(v_1=v_2\). \(\square\)</p>
<div class="box att" data-s="5"><span class="tag">Dove si usa la linearità</span>Nel passaggio sulla differenza. Senza, il teorema è falso: \(x^2\) vale \(0\) solo in \(x=0\), ma \(f(1)=f(-1)\) e non è iniettiva.</div>
<div class="box ricorda" data-s="6"><span class="tag">Con le matrici</span>\(\underline x\mapsto A\underline x\) è iniettiva se e solo se \(\rg(A)\) è uguale al <b>numero di colonne</b>: nessuna variabile libera, quindi solo la soluzione nulla.</div>`,
      disegna(P) {
        const a = [1, 1], b = [-1, 2], d = som(a, b, -1), q = P(2), k = P(3); coppia(P(0));
        sx.punto([0, 0], C.ink, { al: P(1), r: 7, testo: '0', dx: -14, dy: 16 }); dx.punto([0, 0], C.ink, { al: P(1), r: 7, testo: '0', dx: -14, dy: -16 });
        if (P(1) > 0) freccia(sx.p([.3, -.35]), mix(sx.p([.3, -.35]), dx.p([-.3, -.35]), Math.max(.02, P(1))), C.muted, { al: P(1) * .8, dash: [6, 7], w: 2 });
        sx.retta([0, 0], kf, C.due, { al: k, w: 2.4 }); nomeKer(k); sx.seg(b, a, C.due, { al: k, dash: [6, 6], w: 2 });
        sx.freccia(a, C.dato, { al: q, testo: 'v_1' }); sx.freccia(b, C.base, { al: q, testo: 'v_2' }); dx.freccia(f(a), C.ris, { al: q, testo: 'f(v_1) = f(v_2)', dx: -62, dy: -6 });
        sx.freccia(d, C.due, { al: k, testo: 'v_1 − v_2', dx: -14, dy: 24 }); dx.punto([0, 0], C.due, { al: k, r: 9, testo: 'f(v_1 − v_2)', dx: 62, dy: 26 });
      }
    },

/* 13 */ {
      id: 'rango', titolo: 'Il teorema del rango',
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Teorema (nullità più rango)</span>Se \(f:V\to W\) è lineare e \(V\) ha dimensione finita, \[\due{\dim\Ker(f)}+\ris{\dim\Im(f)}=\dato{\dim V}\]</div>
<p data-s="0">La dimensione di partenza si divide fra ciò che si perde e ciò che sopravvive. L’abbiamo già visto: \(1+1=2\) nell’esempio guida e \(2+2=4\) nell’esercizio con Gauss. A destra c’è \(V\), <b>non</b> \(W\).</p>
<p data-s="1"><b>Dimostrazione. 1.</b> Prendo una base \(\due{v_1,\dots,v_s}\) del nucleo e la <b>completo</b> a una base di \(V\) con \(\dato{v_{s+1},\dots,v_n}\). In figura \(s=2\) e \(n=5\).</p>
<p data-s="2"><b>2.</b> L’immagine è generata da \(f(v_1),\dots,f(v_n)\). I primi \(s\) sono \(\zero\) e non servono. Quindi \(\ris{f(v_{s+1}),\dots,f(v_n)}\) <b>generano</b> \(\Im(f)\).</p>
<p data-s="3"><b>3.</b> Sono anche <b>indipendenti</b>. Suppongo \[\lambda_{s+1}f(v_{s+1})+\dots+\lambda_nf(v_n)=\zero\] Per linearità \(f(\lambda_{s+1}v_{s+1}+\dots+\lambda_nv_n)=\zero\): quel vettore sta nel nucleo.</p>
<p data-s="4"><b>4.</b> Allora si scrive con la base del nucleo: \[\lambda_{s+1}v_{s+1}+\dots+\lambda_nv_n=\mu_1v_1+\dots+\mu_sv_s\] Porto tutto a sinistra: è una combinazione nulla di \(v_1,\dots,v_n\), che sono una <b>base</b>. Quindi tutti i coefficienti sono zero, anche i \(\lambda\).</p>
<p data-s="5"><b>5.</b> Le immagini rimaste sono una base di \(\Im(f)\) e sono \(n-s\): \[\dim\Im(f)=n-s=\dim V-\dim\Ker(f)\quad\square\]</p>`,
      disegna(P) {
        const x = i => 2.2 + 2.9 * i, y = 10.4, z = 5.6, k = P(1), a = P(0), im = P(2), ind = Math.max(P(3), 0);
        for (let i = 0; i < 5; i++) { const n = i < 2; casella(k > .5 ? 'v_' + (i + 1) : '', x(i), y, k > .5 ? n ? C.due : C.dato : C.dato, a, 2.2); }
        testo('una base di V', [8, 12.9], C.dato, { ui: true, size: 20, al: a * (1 - k) }); graffa(x(0) - 1.1, x(1) + 1.1, y + .8, C.due, { al: k, testo: 'base di Ker(f)', ui: true, size: 20, colTesto: C.due }); graffa(x(2) - 1.1, x(4) + 1.1, y + .8, C.dato, { al: k, testo: 'aggiunti per completare', ui: true, size: 20, colTesto: C.dato });
        const o = [(x(0) + x(1)) / 2, z]; [0, 1].forEach(i => freccia([x(i), y - .75], mix([x(i), y - .75], [mix(x(i), o[0], .75), z + .75], Math.max(.02, im)), C.due, { al: im, w: 2.6 })); punto(o, C.due, { al: im, r: 8 }); testo('0', [o[0], z - .75], C.due, { size: 28, al: im });
        [2, 3, 4].forEach(i => { freccia([x(i), y - .75], mix([x(i), y - .75], [x(i), z + .75], Math.max(.02, im)), C.ris, { al: im, w: 2.6 }); casella(`f(v_${i + 1})`, x(i), z, C.ris, im, 2.2); }); testo('f', [6.55, 8.1], C.ink, { size: 28, al: im });
        const g1 = P(5); graffa(x(2) - 1.1, x(4) + 1.1, z - .8, C.ris, { verso: -1, al: g1, testo: 'base di Im(f): n − s = 3', ui: true, size: 20, colTesto: C.ris }); testo('s = 2', [o[0], z - 1.75], C.due, { ui: true, size: 20, al: g1 });
        testo('generano Im(f)', [x(3), z - 1.25], C.ris, { ui: true, size: 19, al: im * (1 - ind) }); testo('λ_3v_3 + λ_4v_4 + λ_5v_5  sta nel nucleo', [8, 2.6], C.ink, { size: 24, al: ind * (1 - P(4)) }); testo('λ_3v_3 + λ_4v_4 + λ_5v_5 = μ_1v_1 + μ_2v_2', [8, 2.6], C.ink, { size: 24, al: P(4) * (1 - g1) }); testo('i cinque v_i sono indipendenti: tutti i coefficienti sono 0', [8, 1.4], C.muted, { ui: true, size: 18, al: P(4) * (1 - g1) });
        testo('2 + 3 = 5', [8, 1.7], C.ink, { size: 30, al: g1, dritto: true });
      }
    },

/* 14 */ {
      id: 'dimensioni', titolo: 'Che cosa decidono le dimensioni', stato: () => ({ n: 4, m: 3, r: 2 }),
      html: String.raw`
<p data-s="0">Scegli \(\dato n=\dim V\), \(m=\dim W\) e il rango \(\ris r\). Ogni casella è una dimensione. Le \(n-r\) caselle \(\due{\text{magenta}}\) sono il nucleo; le \(m-r\) vuote sono la parte di \(W\) mai raggiunta.</p>
<div class="cursori" data-s="0"><label><span>\(n\)</span> <input type="range" data-st="n" min="1" max="5" step="1"><output data-out="n"></output></label><label><span>\(m\)</span> <input type="range" data-st="m" min="1" max="5" step="1"><output data-out="m"></output></label><label><span>rango</span> <input type="range" data-st="r" min="0" max="5" step="1"><output data-out="rr"></output></label></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1"><b>\(n>m\): mai iniettiva.</b> Il rango è al massimo \(m\), quindi \(\dim\Ker(f)\ge n-m>0\). Per esempio da \(\R^4\) a \(\R^3\) qualcosa si perde sempre. <button class="btn sm" data-az="tanti">da 5 a 3</button></p>
<p data-s="2"><b>\(n\lt m\): mai suriettiva.</b> Il rango è al massimo \(n\), quindi \(\Im(f)\) non può riempire \(W\). <button class="btn sm" data-az="pochi">da 3 a 5</button></p>
<div class="box def" data-s="3"><span class="tag">Stessa dimensione: basta metà del lavoro</span>Se \(\dim V=\dim W=n\): \[f\text{ iniettiva}\iff f\text{ suriettiva}\] Infatti \(\Ker(f)=\{\zero\}\) vuol dire \(\dim\Ker(f)=0\), cioè \(\dim\Im(f)=n\), cioè \(\Im(f)=W\): un sottospazio con la stessa dimensione dello spazio è tutto lo spazio. <button class="btn sm" data-az="pari">da 4 a 4</button></div>
<div class="box att" data-s="4"><span class="tag">Solo in dimensione finita</span>Sui polinomi di ogni grado \(\R[x]\) la derivata è suriettiva (ogni polinomio ha una primitiva) ma non iniettiva (le costanti vanno in \(0\)).</div>`,
      azioni: { tanti: st => Object.assign(st, { n: 5, m: 3, r: 3 }), pochi: st => Object.assign(st, { n: 3, m: 5, r: 3 }), pari: st => Object.assign(st, { n: 4, m: 4, r: 4 }) },
      uscite: st => { const r = Math.min(st.r, st.n, st.m), i = r === st.n, s = r === st.m; return { rr: r, frase: `dim Ker = ${st.n} − ${r} = ${st.n - r}. ` + (i && s ? 'Iniettiva e suriettiva: è un isomorfismo.' : i ? 'Iniettiva ma non suriettiva.' : s ? 'Suriettiva ma non iniettiva.' : 'Né iniettiva né suriettiva.') + (r < st.r ? ' (Il rango non può superare n e m.)' : '') }; },
      disegna(P, st) {
        const a = P(0), { n, m } = st, r = Math.min(st.r, n, m), y = i => 10.7 - 1.75 * i, l = 3.2;
        testo('V', [3.6, 12.4], C.dato, { size: 30, al: a }); testo('W', [12.4, 12.4], C.ink, { size: 30, al: a });
        for (let i = 0; i < n; i++) { const vivo = i < r; rett(3.6 - l / 2, y(i) - .7, l, 1.4, vivo ? C.dato : C.due, { al: a, pieno: vivo ? .22 : .28, r: .22 }); if (vivo) freccia([5.4, y(i)], [10.6, y(i)], C.ris, { al: a, w: 2.8 }); else { freccia([5.4, y(i)], [7.4, y(i)], C.due, { al: a, w: 2.6 }); testo('0', [7.9, y(i)], C.due, { size: 26, al: a }); } }
        for (let i = 0; i < m; i++) { if (i < r) rett(12.4 - l / 2, y(i) - .7, l, 1.4, C.ris, { al: a, pieno: .28, r: .22 }); else { rett(12.4 - l / 2, y(i) - .7, l, 1.4, C.muted, { al: a * .6, pieno: .03, r: .22 }); testo('mai raggiunta', [12.4, y(i)], C.muted, { ui: true, size: 18, al: a }); } }
        testo(`n = ${n}`, [3.6, 1.7], C.dato, { size: 26, al: a, dritto: true }); testo(`m = ${m}`, [12.4, 1.7], C.ink, { size: 26, al: a, dritto: true }); testo(`rango ${r}`, [8, 1.7], C.ris, { ui: true, size: 21, al: a }); if (n > r) testo('nucleo', [3.6, y(n - 1)], C.due, { ui: true, size: 19, al: a }); if (r) testo('Im(f)', [12.4, y(0)], C.ris, { size: 23, al: a });
      }
    },

/* 15 */ {
      id: 'isomorfismi', titolo: 'Isomorfismi: andata e ritorno', dur: { 1: 1.8, 2: 1.8 },
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Parole da sapere</span><b>Isomorfismo</b>: lineare e biiettiva (iniettiva e suriettiva). <b>Endomorfismo</b>: lo spazio di arrivo è lo stesso di partenza, \(f:V\to V\).</div>
<p data-s="1">\(g(x,y)=(x+y,\,y)\) è un isomorfismo: ogni punto di arrivo è raggiunto da un solo punto di partenza.</p>
<p data-s="2">Quindi si può tornare indietro senza dubbi: \[g^{-1}(x,y)=(x-y,\,y)\] Con la nostra \(f\), che schiaccia rette intere, sarebbe impossibile.</p>
<div class="box esame" data-s="3"><span class="tag">Dimostrare che f: Rⁿ → Rⁿ è un isomorfismo se e solo se è iniettiva</span>Se è un isomorfismo è iniettiva per definizione. Viceversa, se è iniettiva \(\Ker(f)=\{\zero\}\), quindi per il teorema del rango \(\dim\Im(f)=n-0=n\). Allora \(\Im(f)\le\R^n\) ha dimensione \(n\), cioè \(\Im(f)=\R^n\): \(f\) è anche suriettiva, dunque biiettiva. \(\square\)</div>
<div class="box spiega" data-s="4"><span class="tag">L’inversa è lineare?</span>Sì. Se \(w_1=f(v_1)\) e \(w_2=f(v_2)\), allora \(\lambda w_1+\mu w_2=f(\lambda v_1+\mu v_2)\). Applico \(f^{-1}\): \[f^{-1}(\lambda w_1+\mu w_2)=\lambda v_1+\mu v_2\] Per \(f(\underline x)=A\underline x\) l’inversa ha matrice \(A^{-1}\).</div>
<p data-s="5">Un isomorfismo conserva la dimensione. E due spazi con la <b>stessa dimensione</b> sono sempre isomorfi: basta mandare una base in una base. Per esempio \[a+bx+cx^2\;\longleftrightarrow\;(a,b,c)\] Per questo i polinomi si possono trattare come vettori di \(\R^n\).</p>`,
      disegna(P) {
        const z = 1 - P(5), q = P(1), t = P(2), B = []; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (Math.abs(i + j) <= 3) B.push([i, j]); coppia(P(0) * z, { f: t > .5 ? 'g^{−1}' : 'g', va: t > .5 ? 0 : 1 });
        sx.griglia(I2, { al: P(0) * .55 * z }); dx.griglia(L, { al: q * .7 * z, col: C.ris });
        B.forEach(v => { sx.punto(v, C.dato, { al: P(0) * z * (1 - .65 * q + .65 * t), r: 5 }); vola(v, g(v), q, C.dato, { al: clamp(q * 5) * z * (1 - .55 * t) }); if (t > 0 && t < 1) vola(v, g(v), 1 - t, C.ris, { al: z }); });
        sx.freccia([1, 1], C.base, { al: P(0) * z, testo: 'v' }); dx.freccia(g([1, 1]), C.base, { al: q * z, testo: 'g(v)' });
        if (t > .5) freccia([9.4, 12.6], [6.6, 12.6], C.ink, { al: (2 * t - 1) * z, w: 2.4 });
        const k = P(5); [['1', 'e_1'], ['x', 'e_2'], ['x²', 'e_3']].forEach(([a, b], i) => { const y = 9.2 - 2 * i; casella(a, 4, y, C.dato, k, 2.6); casella(b, 12, y, C.ris, k, 2.6); freccia([5.6, y], [10.4, y], C.ink, { al: k, doppia: true, w: 2.4 }); });
        testo('polinomi di grado ≤ 2', [4, 11.2], C.dato, { ui: true, size: 20, al: k }); testo('R^3', [12, 11.2], C.ris, { size: 26, al: k }); testo('5 − x + 2x²', [4, 2.6], C.dato, { size: 28, al: k }); testo('(5, −1, 2)', [12, 2.6], C.ris, { size: 28, al: k, dritto: true }); freccia([6.3, 2.6], [9.9, 2.6], C.ink, { al: k, doppia: true, w: 2.4 });
      }
    },

/* 16 */ {
      id: 'controimmagine', titolo: 'La controimmagine di un vettore', stato: () => ({ w: [2, 2] }),
      html: String.raw`
<p data-s="0">\(f^{-1}(\ris w)\) è l’insieme di <b>tutti</b> i \(v\) con \(f(v)=w\). Si scrive così anche quando \(f\) non è invertibile. Trascina \(\ris w\), anche fuori dalla retta.</p>
<div class="uscita" data-s="0"><span data-tex="e"></span></div>
<p data-s="1">Con \(w=(2,2)\) risolvo \(x+2y=2\). <b>Una</b> soluzione è facile: metto \(y=0\) e trovo \(\base{v_0}=(2,0)\). Tutte le altre si ottengono aggiungendo il nucleo: \[f^{-1}(2,2)=\base{(2,0)}+\due{\langle(-2,1)\rangle}\]</p>
<div class="box def" data-s="2"><span class="tag">Soluzione particolare più nucleo</span>Se \(w\notin\Im(f)\), allora \(f^{-1}(w)=\varnothing\). Se \(f(v_0)=w\), allora \[f^{-1}(w)=v_0+\Ker(f)\] Infatti \(f(v)=w=f(v_0)\) equivale a \(f(v-v_0)=\zero\), cioè a \(v-v_0\in\Ker(f)\).</div>
<p data-s="3"><b>Nello spazio.</b> \(h(x,y,z)=(x+y,\,y+z,\,x+2y+z)\) ha nucleo \(\langle${vec(kh)}\rangle\). Per \(h^{-1}(1,2,3)\) risolvo \(x+y=1\), \(y+z=2\) (la terza è la loro somma) e con \(y=0\): \[h^{-1}(1,2,3)=(1,0,2)+\langle${vec(kh)}\rangle\] Invece \(h^{-1}(1,2,4)=\varnothing\): \(1+2\ne4\). Con i ranghi: \(\rg(A)=2\) e \(\rg(A\mid w)=3\).</p>
<div class="box att" data-s="4"><span class="tag">È un sottospazio?</span>Solo se \(w=\zero\), e allora è il nucleo. Negli altri casi non contiene \(\zero\), perché \(f(\zero)=\zero\ne w\). È il nucleo <b>traslato</b>.</div>`,
      uscite: st => { const s = risolvi(F, st.w); return { e: s ? String.raw`f^{-1}${vec(st.w)}=${vec([st.w[0], 0])}+\langle(-2,\,1)\rangle` : String.raw`f^{-1}${vec(st.w)}=\varnothing` }; },
      maniglie: (P, st) => [{ p: dx.p(st.w), col: C.ris, muovi: q => { st.w = entro(aggancia(dx.inv(q))); } }],
      disegna(P, st) {
        const w = st.w, ok = w[0] === w[1], v0 = [w[0], 0], a = P(0); coppia(a); dx.retta([0, 0], [1, 1], C.ris, { al: a * .55, w: 2.4, testo: 'Im(f)', verso: -1, dx: 32 }); sx.retta([0, 0], kf, C.due, { al: a * .8, w: 2 }); if (w[0]) nomeKer(a, w[0] < 0 ? 2 : .42);
        dx.freccia(w, ok ? C.ris : C.errore, { al: a, testo: 'w', ...oltre(w) });
        if (ok) { sx.retta(v0, kf, C.ris, { al: a, w: 3.8 }); testo(w[0] ? 'f^{−1}(w)' : 'f^{−1}(0) = Ker(f)', sx.p([-1.6, (w[0] + 1.6) / 2 + (w[0] < 0 ? -.8 : .8)]), C.ris, { al: a, size: 22 }); if (w[0]) sx.freccia(v0, C.base, { al: P(1), testo: 'v_0', w: 3.6, dy: 22, dx: -16 }); [-1.5, -1, 1].forEach(t => { if (w[0]) sx.freccia(per(t, kf), C.due, { da: v0, al: P(1) * .75, w: 2.4, dash: [6, 6], libera: true }); }); }
        else testo('vuota: nessuno arriva in w', [4.05, 2], C.errore, { ui: true, size: 20, al: a });
      }
    },

/* 17 */ {
      id: 'sottospazio', titolo: 'La controimmagine di un sottospazio', ruota: { yaw: -.3, pitch: .36 },
      html: String.raw`
<p data-s="0">Ora voglio i vettori che finiscono dentro un sottospazio \(\dato U\): \[h^{-1}(\dato U)=\{v : h(v)\in \dato U\}\] Prendo \(h(x,y,z)=(x+y,\,y+z,\,x+2y+z)\) e il piano \(\dato{U}\) di equazione \(X-2Y+Z=0\) nello spazio di arrivo.</p>
<p data-s="1"><b>Sostituisco</b> le tre componenti di \(h\) nell’equazione di \(U\): \[(x+y)-2(y+z)+(x+2y+z)=0\] cioè \[\ris{2x+y-z=0}\] È già l’equazione della controimmagine: un piano, nello spazio di <b>partenza</b>.</p>
<p data-s="2">Una base si legge ricavando \(z=2x+y\): \[h^{-1}(U)=\langle(1,0,2),\;(0,1,1)\rangle\] Provo: \(h(1,0,2)=h(0,1,1)=(1,2,3)\), e \(1-4+3=0\). Sta in \(U\).</p>
<p data-s="3"><b>Controllo</b>: deve contenere il nucleo, perché \(\zero\in U\). Il nucleo è \(\due{\langle${vec(kh)}\rangle}\) e \(2-1-1=0\). Torna. È anche la differenza dei due vettori della base, che infatti hanno la stessa immagine.</p>
<div class="box ricorda" data-s="4"><span class="tag">La ricetta</span>Servono le <b>equazioni</b> di \(U\). Se \(U\) è dato con i generatori, prima trova le equazioni. Poi una sostituzione per ogni equazione. Il risultato è <b>sempre un sottospazio</b>, mai vuoto.</div>
<div class="box att" data-s="5"><span class="tag">Non basta la controimmagine dei generatori</span>I generatori di \(U\) possono non essere raggiunti da \(h\). Con le equazioni questo problema non si presenta.</div>`,
      disegna(P) {
        const s = spazio({ c: [4.1, 6.9], u: 1.12, L: 2.9 }), d = spazio({ c: [11.9, 6.9], u: 1.12, L: 2.9 }), a = P(0);
        s.assi({ al: a }); d.assi({ al: a, nomi: ['X', 'Y', 'Z'] }); scritta('partenza', [4.1, 12.9], C.muted, { ui: true, size: 19, al: a }); scritta('arrivo', [11.9, 12.9], C.muted, { ui: true, size: 19, al: a }); freccia([6.6, 12.7], [9.4, 12.7], C.ink, { al: a, w: 2.4 }); scritta('h', [8, 13.15], C.ink, { size: 24, al: a });
        d.piano([0, 0, 0], { n: nU }, C.dato, { al: a, l: 2.3, testo: 'U', dove: [.8, .8] }); s.piano([0, 0, 0], { n: eU }, C.ris, { al: P(1), l: 2.3, testo: 'h^{−1}(U)', dove: [.9, -1.3] });
        const p1 = [1, 0, 2], p2 = [0, 1, 1], q = P(2); s.freccia(p1, C.base, { al: q, testo: '(1, 0, 2)' }); s.freccia(p2, C.base, { al: q, testo: '(0, 1, 1)' }); s.retta([0, 0, 0], kh, C.due, { al: P(3), l: 2.6, w: 3.4, testo: 'Ker(h)' });
        d.freccia(per(.75, h(p1)), C.base, { al: q, w: 3.2 }); testo('vanno tutti e due in (1, 2, 3)', [11.9, 1.5], C.base, { ui: true, size: 18, al: q }); testo('2x + y − z = 0', [4.1, 1.5], C.ris, { size: 24, al: P(1) });
      }
    },

/* 18 */ {
      id: 'polinomi', titolo: 'Funzioni lineari sui polinomi', stato: () => ({ s: 1, t: -.5 }),
      html: String.raw`
<p data-s="0">\(\varphi:\R[x]_{\le3}\to\R^2\) prende un polinomio e ne legge due valori: \[\varphi(p)=\big(\ris{p(1)},\;\ris{p(-1)}\big)\] È lineare. Scrivo \(a+bx+cx^2+dx^3\) come \((a,b,c,d)\): lo spazio di partenza ha dimensione \(4\).</p>
<p data-s="1"><b>La matrice.</b> In colonna le immagini di \(1,\,x,\,x^2,\,x^3\). Per esempio \(\varphi(x^3)=(1,-1)\). \[A=${pm(FP)}\]</p>
<p data-s="2"><b>Il nucleo.</b> \(a+b+c+d=0\) e \(a-b+c-d=0\). Sommando e sottraendo: \(a=-c\), \(b=-d\). Una base è \((-1,0,1,0)\), \((0,-1,0,1)\), cioè i polinomi \[\due{x^2-1},\qquad\due{x^3-x}\] Infatti si annullano in \(1\) e in \(-1\). Il rango è \(4-2=2\): \(\varphi\) è suriettiva.</p>
<p data-s="3"><b>La controimmagine di \((3,1)\).</b> Una soluzione con \(c=d=0\): \(a+b=3\), \(a-b=1\), cioè \(\base{2+x}\). Tutte le altre: \[\base{2+x}+s\,\due{(x^2-1)}+t\,\due{(x^3-x)}\] Muovi \(s\) e \(t\): la curva cambia, ma passa sempre per gli <b>stessi due punti</b>.</p>
<div class="cursori" data-s="3"><label><span>\(s\)</span> <input type="range" data-st="s" min="-2" max="2" step="0.25"><output data-out="s"></output></label><label><span>\(t\)</span> <input type="range" data-st="t" min="-2" max="2" step="0.25"><output data-out="t"></output></label></div>
<div class="box esame" data-s="4"><span class="tag">Se compare la derivata</span>Stessa ricetta. La riga di \(p(k)\) è \((1,\,k,\,k^2,\,k^3)\); la riga di \(p'(k)\) è \((0,\,1,\,2k,\,3k^2)\). Per \(p'(2)\): \((0,1,4,12)\).</div>`,
      disegna(P, st) {
        const q = piano({ in: [.4, 4.3, 15.2, 9.2], u: 1.36, c: [0, 1.35] }), a = P(0), k = P(2) * (1 - P(3)), n = P(3), p = pq(st.s, st.t), sc = 1 - .75 * k; q.fondo({ al: a, nomi: ['x', 'y'] });
        [1, -1].forEach(x => { q.seg([x, 0], [x, p(x)], C.ris, { al: a * sc, dash: [5, 6], w: 2 }); scritta(num(x), som(q.p([x, 0]), [0, -.4]), C.muted, { ui: true, size: 18, al: a }); });
        q.curva(x => [x, x * x - 1], -5, 5, C.due, { al: k }); q.curva(x => [x, x ** 3 - x], -5, 5, C.due, { al: k, dash: [9, 7] }); q.punto([1, 0], C.due, { al: k, r: 8 }); q.punto([-1, 0], C.due, { al: k, r: 8 });
        testo('x² − 1', q.p([-2.85, 3.2]), C.due, { size: 23, al: k }); testo('x³ − x', q.p([3.05, 4]), C.due, { size: 23, al: k });
        [[-1.5, .5], [1.25, 0], [0, 1], [-.75, -1]].forEach(([s, t]) => q.curva(x => [x, pq(s, t)(x)], -5, 5, C.muted, { al: n * .3, w: 1.6 })); q.curva(x => [x, 2 + x], -5, 5, C.base, { al: n, w: 2.6 }); testo('2 + x', q.p([2.75, 4.25]), C.base, { size: 23, al: n, dx: 26 });
        q.curva(x => [x, p(x)], -5, 5, C.dato, { al: a * sc, w: 3.6 }); q.punto([1, 3], C.ris, { al: a * sc, r: 8, testo: 'p(1) = 3', dx: 54, dy: 12 }); q.punto([-1, 1], C.ris, { al: a * sc, r: 8, testo: 'p(−1) = 1', dx: -58, dy: -8 });
        const Q = matrice(FP, [8.4, 1.85], { size: 27, cw: 1.7, rh: 1, al: P(1), nome: 'A =' }); ['1', 'x', 'x²', 'x³'].forEach((s, j) => scritta(s, [Q.cella(0, j)[0], Q.y1 + .45], C.muted, { size: 21, al: P(1) }));
      }
    },

/* 19 */ {
      id: 'restrizione', titolo: 'La restrizione a un sottospazio', ruota: { yaw: .5, pitch: .2 },
      html: String.raw`
<p data-s="0">\(f:\R^3\to\R^3\) ha matrice \[A=${pm(RR)}\] e \(\dato V\) è il piano \(x+y-z=0\). La <b>restrizione</b> \(f|_V\) è la stessa \(f\), applicata solo ai vettori di \(V\).</p>
<p data-s="1"><b>1.</b> Una base di \(V\): da \(z=x+y\) ottengo \[\base{v_1}=${vec(a1)},\qquad\base{v_2}=${vec(a2)}\]</p>
<p data-s="2"><b>2.</b> Le immagini: \[\ris{f(v_1)}=${vec(r1)},\qquad\ris{f(v_2)}=${vec(r2)}\] Soddisfano tutte e due \(x+y-z=0\): quindi \(f(V)\subseteq V\), e \(f|_V:V\to V\) è un endomorfismo.</p>
<p data-s="3"><b>3.</b> Le riscrivo nella base di \(V\): \[f(v_1)=\base{v_1}+\base{v_2},\qquad f(v_2)=2\base{v_1}\] I coefficienti in colonna: \[f|_V\;\text{ha matrice}\;${pm(Rv)}\]</p>
<div class="box att" data-s="4"><span class="tag">Perché è 2×2</span>\(V\) ha dimensione \(2\): un suo vettore si descrive con due coordinate, anche se in \(\R^3\) ha tre componenti. Qui è facile leggerle: \(a\,v_1+b\,v_2=(a,\,b,\,a+b)\), quindi sono le prime due componenti.</div>
<div class="box spiega" data-s="5"><span class="tag">E se le immagini escono da V?</span>La restrizione esiste lo stesso, ma va da \(V\) a \(\R^3\) e ha matrice \(3\times2\). Il suo nucleo è sempre la parte di nucleo che sta in \(V\): \(\Ker(f|_V)=\Ker(f)\cap V\).</div>`,
      disegna(P) {
        const s = spazio({ c: [6.3, 7], u: 1.7, L: 2.9 }), a = P(0), k = P(3);
        s.assi({ al: a }); s.piano([0, 0, 0], [a1, a2], C.dato, { al: a, l: 2.35, pieno: .13, testo: 'V', dove: [-.85, -.8] }); s.freccia(r1, C.ris, { al: P(2), testo: 'f(v_1)' }); s.freccia(r2, C.ris, { al: P(2), testo: 'f(v_2)', dx: -20 });
        s.freccia(a2, C.base, { da: a1, al: k, dash: [6, 6], w: 2.4 }); s.freccia(a1, C.base, { da: a1, al: k, dash: [6, 6], w: 2.6 }); s.freccia(a1, C.base, { al: P(1), testo: 'v_1', w: 4, dy: 14, dx: -8 }); s.freccia(a2, C.base, { al: P(1), testo: 'v_2', w: 4 });
        const Q = matrice(Rv, [13.1, 2.3], { size: 30, cw: 1.5, rh: 1.15, al: k, col: () => C.base }); testo('v_1', [Q.x0 - .75, Q.riga(0)], C.muted, { size: 20, al: k }); testo('v_2', [Q.x0 - .75, Q.riga(1)], C.muted, { size: 20, al: k }); scritta('f(v_1)', [Q.cella(0, 0)[0], Q.y1 + .5], C.ris, { size: 19, al: k }); scritta('f(v_2)', [Q.cella(0, 1)[0], Q.y1 + .5], C.ris, { size: 19, al: k });
      }
    },

/* 20 */ {
      id: 'composizioni', titolo: 'Quando g dopo f dà zero', dur: { 1: 1.8, 2: 1.8 },
      html: String.raw`
<p data-s="0">Prima la nostra \(f\), poi \(g:\R^2\to\R\), \(g(x,y)=x-y\). La composizione \(g\circ f\) si legge da destra: prima \(f\), poi \(g\). È ancora lineare, e la sua matrice è il prodotto delle matrici: \[\begin{pmatrix}1&-1\end{pmatrix}${pm(F)}=\begin{pmatrix}0&0\end{pmatrix}\]</p>
<p data-s="1">Perché viene zero? \(f\) porta tutto sulla retta \(\ris{\Im(f)}=\langle(1,1)\rangle\).</p>
<p data-s="2">E \(g\) manda in \(0\) proprio quella retta: \(\due{\Ker(g)}=\langle(1,1)\rangle\).</p>
<div class="box def" data-s="3"><span class="tag">Composizione nulla</span>\[g\circ f=0\iff\ris{\Im(f)}\subseteq\due{\Ker(g)}\] <b>(⇒)</b> Un \(w\in\Im(f)\) è \(f(v)\), quindi \(g(w)=g(f(v))=0\).<br><b>(⇐)</b> \(f(v)\) sta in \(\Im(f)\), quindi nel nucleo di \(g\): \(g(f(v))=0\).</div>
<p data-s="4">Passo alle dimensioni: \(\rg(f)\le\dim\Ker(g)\), e per il teorema del rango \(\dim\Ker(g)=\dim W-\rg(g)\), dove \(W\) è lo spazio in mezzo. Quindi \[\rg(f)+\rg(g)\le\dim W\] Qui \(1+1=2\).</p>
<div class="box esame" data-s="5"><span class="tag">Trovare una g con g∘f = 0</span>Trova l’equazione di \(\Im(f)\) e usala come \(g\). Per \(h(x,y,z)=(x+y,\,y+z,\,x+2y+z)\) l’immagine è \(X+Y-Z=0\), quindi va bene \(g(X,Y,Z)=X+Y-Z\). Se invece chiedono \(f\circ f=0\), la condizione è \(\Im(f)\subseteq\Ker(f)\).</div>`,
      disegna(P) {
        const A = piano({ in: [.4, 2.6, 5.4, 8.6], u: .78 }), B = piano({ in: [6.9, 2.6, 5.4, 8.6], u: .78 }), a = P(0), q = P(1), t = P(2), z = [14.6, 6.9]; A.fondo({ al: a, cornice: true, nomi: false }); B.fondo({ al: a, cornice: true, nomi: false });
        seg([z[0], 2.6], [z[0], 11.2], C.muted, { al: a, w: 2 }); punto(z, C.ink, { al: a, r: 5 }); testo('0', [z[0] + .5, z[1]], C.ink, { size: 24, al: a }); testo('R', [z[0], 12], C.muted, { size: 24, al: a }); testo('R^2', [3.1, 12], C.muted, { size: 24, al: a }); testo('R^2', [9.6, 12], C.muted, { size: 24, al: a });
        freccia([4.3, 11.9], [8.4, 11.9], C.dato, { al: a, w: 2.6 }); testo('f', [6.35, 12.5], C.dato, { size: 26, al: a }); freccia([10.8, 11.9], [13.9, 11.9], C.due, { al: a, w: 2.6 }); testo('g', [12.4, 12.5], C.due, { size: 26, al: a });
        B.retta([0, 0], [1, 1], C.due, { al: t, w: 9 }); B.retta([0, 0], [1, 1], C.ris, { al: q, w: 3 }); campioni.forEach(v => { A.punto(v, C.dato, { al: a * (1 - .55 * q), r: 4.5 }); punto(mix(A.p(v), B.p(f(v)), q), C.dato, { al: clamp(q * 5), r: 4.5 }); if (t > 0) punto(mix(B.p(f(v)), z, t), C.ris, { al: clamp(t * 5), r: 4.5 }); }); punto(z, C.due, { al: t, r: 9 });
        testo('Im(f)', [9.6, 1.9], C.ris, { size: 23, al: q * (1 - P(3)) }); testo('Im(f) ⊆ Ker(g)', [9.6, 1.9], C.ris, { size: 23, al: P(3) }); testo('Ker(g)', B.p([-1.2, 2.6]), C.due, { size: 22, al: t });
      }
    },

/* 21 */ {
      id: 'laboratorio', titolo: 'Laboratorio: costruisci la tua funzione', stato: () => ({ a: [2, 1], b: [-1, 1] }),
      html: String.raw`
<p data-s="0">Trascina \(\ris{f(e_1)}\) e \(\ris{f(e_2)}\), cioè le due <b>colonne</b> della matrice. A sinistra compare il nucleo quando c’è.</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<div class="uscita" data-s="0"><span data-tex="k"></span></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<div data-s="1"><p>Prova a ottenere:</p><ol>
<li>una funzione con nucleo \(\langle(1,1)\rangle\): che cosa devono fare le colonne?</li>
<li>una con immagine l’asse \(x\);</li>
<li>una di rango \(0\);</li>
<li>una suriettiva ma non iniettiva. Ci riesci?</li></ol></div>
<div class="box spiega" data-s="2"><span class="tag">Risposte</span><b>1.</b> \(f(e_1)+f(e_2)=\zero\): colonne opposte, non nulle. <b>2.</b> Le due colonne sull’asse \(x\), non tutte e due nulle. <b>3.</b> Tutte e due nell’origine. <b>4.</b> Impossibile: da \(\R^2\) a \(\R^2\) iniettiva e suriettiva vanno insieme.</div>`,
      uscite: st => { const A = T([st.a, st.b]), r = rg(A), k = r ? ker(A) : I2, c = [st.a, st.b].find(v => v[0] || v[1]); return { m: String.raw`A=${pm(A)},\qquad\rg=${r}`, k: r === 2 ? String.raw`\Ker=\{\zero\},\quad\Im=\R^2` : r ? String.raw`\due{\Ker}=\langle${vec(k[0])}\rangle,\quad\ris{\Im}=\langle${vec(G.intero(c))}\rangle` : String.raw`\Ker=\R^2,\quad\Im=\{\zero\}`, frase: r === 2 ? 'Iniettiva e suriettiva: è un isomorfismo. 0 + 2 = 2.' : r ? 'Le colonne sono allineate: né iniettiva né suriettiva. 1 + 1 = 2.' : 'La funzione nulla: si perde tutto. 2 + 0 = 2.' }; },
      maniglie: (P, st) => ['a', 'b'].map(k => ({ p: dx.p(st[k]), col: C.ris, muovi: q => { st[k] = entro(aggancia(dx.inv(q))); } })),
      disegna(P, st) {
        const A = T([st.a, st.b]), r = rg(A), al = P(0), k = r === 1 ? ker(A)[0] : null, c = [st.a, st.b].find(v => v[0] || v[1]); coppia(al); sx.griglia(I2, { al: al * .6 });
        if (r === 2) dx.griglia(A, { al: al * .9, col: C.ris }); if (k) { sx.retta([0, 0], k, C.due, { al, w: 3.6, testo: 'Ker(f)' }); [-2, -1, 1, 2].forEach(i => sx.retta(Math.abs(k[1]) > 0 ? [i * 1.5, 0] : [0, i * 1.5], k, C.due, { al: al * .4, w: 1.4 })); dx.retta([0, 0], c, C.ris, { al, w: 3.2, testo: 'Im(f)' }); }
        if (!r) { sx.poligono([[-4, -6], [4, -6], [4, 6], [-4, 6]], C.due, { al, pieno: .14, bordo: false }); testo('Ker(f) = tutto', [4.05, 9.8], C.due, { ui: true, size: 20, al }); }
        sx.freccia([1, 0], C.dato, { al, testo: 'e_1' }); sx.freccia([0, 1], C.dato, { al, testo: 'e_2' }); dx.freccia(st.a, C.ris, { al, testo: 'f(e_1)', w: 3.8, ...oltre(st.a, 17) }); dx.freccia(st.b, C.ris, { al, testo: 'f(e_2)', w: 3.8, ...oltre(st.b, 17) });
      }
    },

/* 22 */ {
      id: 'passi', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0">Quasi tutti gli esercizi si risolvono con la stessa matrice ridotta. Scrivi \(A\) (in colonna le immagini della base), poi riduci.</p>
<p data-s="1"><b>1. Rango.</b> Conto i pivot: \(r\).</p>
<p data-s="2"><b>2. Nucleo.</b> Variabili libere, una alla volta a \(1\). Devono venire \(n-r\) vettori.</p>
<p data-s="3"><b>3. Immagine.</b> Le colonne dei pivot, prese da \(A\) di partenza.</p>
<p data-s="4"><b>4. Iniettiva e suriettiva.</b> Iniettiva se \(r=n\) (le colonne), suriettiva se \(r=m\) (le righe).</p>
<p data-s="5"><b>5. Controimmagini.</b> Di un vettore: una soluzione più il nucleo. Di un sottospazio: sostituisco \(f(\underline x)\) nelle sue equazioni.</p>
<div class="box esame" data-s="6"><span class="tag">Che cosa scrivere sul foglio</span>Una frase per ogni conclusione: <span class="uni">“\(\Ker(f)\ne\{\zero\}\),</span> quindi \(f\) non è iniettiva”; <span class="uni">“\(\dim\Im(f)=2\lt3\),</span> quindi \(f\) non è suriettiva”. E alla fine il controllo: \[\dim\Ker(f)+\dim\Im(f)=\dim V\]</div>`,
      disegna(P) {
        const o = { size: 28, cw: 1.35, rh: 1.1 }, pv = j => j === 0 || j === 2, z = (k, y, t, u, c) => { const a = P(k); punto([1.2, y], c, { al: a, r: 14 }); scritta(String(k), [1.2, y], C.fondo, { ui: true, size: 21, al: a, alone: false }); testo(t, [2.1, y], c, { ui: true, size: 20, al: a, align: 'left' }); testo(u, [15.4, y], C.ink, { size: 23, al: a, align: 'right', dritto: true }); };
        const Q = matrice(A4, [4.3, 10.9], { ...o, al: P(0), col: (i, j) => P(3) > .5 && pv(j) ? C.ris : C.ink, evid: (i, j) => P(3) > .5 && pv(j) ? C.ris : null }), S = matrice(R4, [11.9, 10.9], { ...o, al: P(0), evid: (i, j) => P(1) > .5 && (i === 0 && j === 0 || i === 1 && j === 2) ? C.base : null, col: (i, j) => P(2) > .5 && !pv(j) ? C.due : C.ink });
        testo('A', [4.3, 13.05], C.muted, { size: 24, al: P(0) }); testo('ridotta', [11.9, 13.05], C.muted, { ui: true, size: 19, al: P(0) }); freccia([Q.x1 + .45, 10.9], [S.x0 - .45, 10.9], C.muted, { al: P(0), w: 2.4 });
        z(1, 7.9, 'pivot', 'r = 2', C.base); z(2, 6.4, 'nucleo', '(−2, 1, 0, 0), (−1, 0, −2, 1)', C.due); z(3, 4.9, 'immagine', '(1, 1, 2), (0, 1, 1)', C.ris); z(4, 3.4, 'iniettiva? suriettiva?', 'no (2 < 4), no (2 < 3)', C.dato); z(5, 1.9, 'controimmagine', 'v_0 + Ker(f)', C.base);
      }
    },

/* 23 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> \(f:\R^5\to\R^3\) è lineare e ha rango \(2\). Quanto vale \(\dim\Ker(f)\)?</p>
<button data-r="no">\(1\)</button><button data-r="si">\(3\)</button><button data-r="no">\(2\)</button></div>
<p data-s="1">\(\dim\Ker(f)=5-2=3\): si sottrae dalla dimensione di <b>partenza</b>. \(3-2=1\) è invece quanto manca all’immagine per riempire \(\R^3\).</p>
<div class="domanda" data-s="1"><p><b>2.</b> \(f(1,0)=(1,2)\), \(f(0,1)=(2,-1)\), \(f(1,1)=(1,1)\). Quante \(f\) lineari così esistono?</p>
<button data-r="no">Una, perché ci sono abbastanza condizioni</button><button data-r="si">Nessuna</button><button data-r="no">Infinite</button></div>
<p data-s="2">Le prime due condizioni fissano già tutto e danno \(f(1,1)=(1,2)+(2,-1)=(3,1)\), diverso da \((1,1)\).</p>
<div class="domanda" data-s="2"><p><b>3.</b> \(f^{-1}(w)=(1,0,2)+\langle(1,-1,1)\rangle\). Quale di questi vettori ha immagine \(w\)?</p>
<button data-r="no">\((1,-1,1)\)</button><button data-r="no">\((2,0,4)\)</button><button data-r="si">\((3,-2,4)\)</button></div>
<p data-s="3">\((3,-2,4)=(1,0,2)+2\,(1,-1,1)\). Il vettore \((1,-1,1)\) sta nel nucleo e va in \(\zero\); \((2,0,4)\) è il doppio della soluzione e va in \(2w\).</p>
<div class="domanda" data-s="3"><p><b>4.</b> La ridotta di \(A\) ha i pivot nelle colonne \(1\) e \(2\). Una base di \(\Im(f)\) è formata da</p>
<button data-r="no">le colonne \(1\) e \(2\) della ridotta</button><button data-r="si">le colonne \(1\) e \(2\) di \(A\)</button><button data-r="no">le prime due righe della ridotta</button></div>
<p data-s="4">Le operazioni sulle righe cambiano lo spazio delle colonne: dalla ridotta si legge solo <b>quali</b> colonne prendere. Le righe non nulle della ridotta generano lo spazio delle righe, che è un’altra cosa.</p>`,
      disegna(P) {
        const fase = P(3) > .5 ? 3 : P(2) > .5 ? 2 : P(1) > .5 ? 1 : 0, al = fase ? clamp(P(fase) * 2 - 1) : P(0) * (1 - clamp(P(1) * 2));
        if (fase === 0) { const y = i => 11.2 - 1.8 * i; for (let i = 0; i < 5; i++) { rett(2.6, y(i) - .7, 3, 1.4, C.dato, { al, pieno: .18, r: .22 }); if (i < 2) freccia([5.9, y(i)], [10.1, y(i)], C.ris, { al, w: 2.8 }); else testo('?', [6.8, y(i)], C.due, { size: 28, al }); } for (let i = 0; i < 3; i++) rett(10.4, y(i) - .7, 3, 1.4, i < 2 ? C.ris : C.muted, { al, pieno: i < 2 ? .25 : .04, r: .22 }); testo('R^5', [4.1, 12.6], C.dato, { size: 26, al }); testo('R^3', [11.9, 12.6], C.ink, { size: 26, al }); }
        if (fase === 1) { coppia(al); sx.freccia([1, 0], C.base, { al, testo: 'e_1' }); sx.freccia([0, 1], C.base, { al, testo: 'e_2' }); sx.freccia([1, 1], C.due, { al, testo: 'e_1 + e_2' }); dx.freccia([1, 2], C.base, { al, testo: 'f(e_1)' }); dx.freccia([2, -1], C.base, { al, testo: 'f(e_2)' }); dx.freccia([1, 1], C.errore, { al, testo: 'assegnato', size: 20, dx: -46, dy: -4 }); }
        if (fase === 2) { coppia(al); const d = [-2, 1], v0 = [1.5, 0]; sx.retta([0, 0], d, C.due, { al, w: 2.6, testo: 'Ker(f)', lato: 1 }); sx.retta(v0, d, C.ris, { al, w: 3.6, testo: 'f^{−1}(w)', lato: -1 }); dx.punto([1.5, 1.5], C.ris, { al, r: 8, testo: 'w' }); dx.punto([0, 0], C.due, { al, r: 8, testo: '0' }); sx.punto(v0, C.base, { al, r: 7 }); }
        if (fase === 3) { const o = { size: 36, cw: 1.7, rh: 1.4 }; matrice([['·', '·', '·'], ['·', '·', '·'], ['·', '·', '·']], [4.2, 7.4], { ...o, al, evid: (i, j) => j < 2 && P(4) > .5 ? C.ris : null }); matrice([[1, 0, '·'], [0, 1, '·'], [0, 0, 0]], [11.8, 7.4], { ...o, al, evid: (i, j) => j < 2 && i === j ? C.base : null }); freccia([7.1, 7.4], [8.9, 7.4], C.muted, { al, w: 2.6 }); testo('A', [4.2, 10.4], C.muted, { size: 28, al }); testo('ridotta', [11.8, 10.4], C.muted, { ui: true, size: 21, al }); }
      }
    },

/* 24 */ {
      id: 'fine', titolo: 'In tre righe',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Una funzione lineare è decisa dai valori su una base. Nucleo: ciò che va in \(\zero\) (in partenza). Immagine: ciò che si raggiunge (in arrivo), generata dalle colonne.</li>
<li>\(\dim\Ker(f)+\dim\Im(f)=\dim V\). Iniettiva se e solo se \(\Ker(f)=\{\zero\}\); da \(\R^n\) a \(\R^n\) basta questo per avere un isomorfismo.</li>
<li>\(f^{-1}(w)\) è vuota oppure è una soluzione particolare più il nucleo.</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="lin-nucleo,lin-immagini,lin-esiste,lin-polinomi,lin-controimmagine,lin-restrizione"></div>`,
      disegna(P, st, t) {
        const s = (1 - Math.cos(t * .6)) / 2, a = P(0); coppia(a); sx.retta([0, 0], kf, C.due, { al: a, w: 3.4 }); nomeKer(a); [-3, -2, -1, 1, 2, 3].forEach(c => livello(c, a * .35, C.dato)); dx.retta([0, 0], [1, 1], C.ris, { al: a, w: 3.4, testo: 'Im(f)', dx: -30 });
        campioni.forEach(v => { const k = Math.abs(v[0] + 2 * v[1]) < .1; sx.punto(v, k ? C.due : C.dato, { al: a * .35, r: 4 }); vola(v, f(v), s, k ? C.due : C.dato, { al: a }); });
      }, vivo: true
    }
    ]
  });
}
