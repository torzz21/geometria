/* Lezione: rette, piani e distanze (capitoli 34 e 35 degli appunti, con il prodotto vettoriale del 33). */
{
  const { C, mix, sp, clamp, seg, rett, punto, freccia, testo, scritta, didascalia, formula, grafico, spazio, matrice, num, som, per, sca, lung } = M;
  const { pm, col, vec, fr, txt, cross, det, rg, eq, sist, aff, risolvi, intero, pol } = G;

  /* esempio guida: A, B, Cc stanno sul piano pi: x+2y+2z=4; r passa per Cc e A (sta nel piano); s passa per P ed è parallela al piano */
  const A = [2, 1, 0], B = [0, 0, 2], Cc = [0, 2, 0], P = [1, 3, 3], D = [3, 3, 1], v = [2, -1, 0], w = [0, 1, -1], n = cross(v, w), d0 = sca(n, Cc);
  const diff = (a, b) => som(a, b, -1), piede = (X, n, d) => som(X, n, (d - sca(n, X)) / sca(n, n)), H = piede(P, n, d0), Sim = diff(per(2, H), P);
  const q = [1, 0, 1], tq = (d0 - sca(n, P)) / sca(n, q), X0 = som(P, q, tq);                                     /* terza retta, per P, e il punto in cui buca pi (sta anche su r) */
  const qp = som(q, n, -sca(q, n) / sca(n, n)), qi = intero(qp);                                                    /* ombra della direzione q sul piano */
  const tD = sca(diff(D, Cc), v) / sca(v, v), Q = som(Cc, v, tD), nD = intero(cross(v, diff(D, Q)));               /* punto di r più vicino a D */
  /* parametri dei punti di minima distanza di P1+t d1 e P2+u d2 (null se parallele) */
  const vicini = (P1, d1, P2, d2) => { const E = diff(P1, P2); return risolvi([[sca(d1, d1), -sca(d1, d2)], [sca(d1, d2), -sca(d2, d2)]], [-sca(E, d1), -sca(E, d2)]); };
  const [tm, um] = vicini(A, v, P, w), Q1 = som(A, v, tm), Q2 = som(P, w, um);
  /* esercizio svolto */
  const E = { P: [1, 0, 2], v: [1, 2, 1], Q: [3, 2, 0], w: [1, 0, 1] }; E.n = cross(E.v, E.w); E.m = intero(E.n); E.d = diff(E.P, E.Q); E.det = det([E.v, E.w, E.d]);

  const nc = (x, k = 2) => num(x, k).replace('.', ','), nt = (x, k = 2) => num(x, k).replace('.', '{,}').replace('−', '-'), VISTA = { yaw: .15, pitch: .28 };
  const g = spazio({ c: [5.2, 5], u: 1.66, L: 3.4 }), k = spazio({ c: [4, 5.2], u: 1.42, L: 3.4 });                    /* a tutta scena; più a sinistra, per lasciare posto ai conti */
  const rr = (s, al, o = {}) => s.retta([1, 1.5, 0], v, C.dato, { al, l: 3.7, w: 3.2, testo: 'r', verso: -1, ...o }), ss = (s, al, o = {}) => s.retta([1, 3.5, 2.5], w, C.due, { al, l: 2.3, w: 3.2, testo: 's', ...o });
  const pi = (s, al, o = {}) => s.piano([1, 1, .5], [v, w], C.base, { al, l: 2.9, testo: 'π', ...o });
  const pto = (s, X, nome, colore, al, o = {}) => s.punto(X, colore, { al, testo: nome, r: 6, ...o });
  const riga = (str, y, colore, al, o = {}) => testo(str, [o.x ?? 13, y], colore, { ui: true, size: 20, al, ...o });
  const sfondo = (s, al, o = {}) => s.assi({ al, ...o });

  LEZIONE({
    id: 'rette', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Due rette che non si toccano mai', dur: { 1: 5, 2: 1.8 }, ruota: VISTA,
      html: String.raw`
<p class="lead" data-s="0">Nello spazio due rette possono non essere parallele e non incontrarsi lo stesso. Si chiamano <b>sghembe</b>, come \(\dato r\) e \(\due s\) qui a fianco. Ruota la scena: da certe direzioni sembra che si tocchino, ma è solo prospettiva.</p>
<p data-s="1">Quanto distano? Se prendo un punto su \(\dato r\) e uno su \(\due s\), la lunghezza del segmento cambia di continuo.</p>
<p data-s="2">C’è però una coppia di punti <b>più vicini di tutti</b>, e si riconosce subito: lì il segmento è perpendicolare a tutte e due le rette. Misura \(\ris{3}\).</p>
<p data-s="3">Per trovarlo useremo un piano che contiene \(\dato r\) ed è parallelo a \(\due s\). Una sola figura contiene quasi tutto quello che si chiede all’appello.</p>
<div class="box ricorda" data-s="4"><span class="tag">Alla fine saprai</span><ul>
<li>scrivere rette e piani in forma <b>parametrica</b> e <b>cartesiana</b>, e passare dall’una all’altra;</li>
<li>dire come stanno fra loro due rette, o una retta e un piano;</li>
<li>proiettare un punto su un piano o su una retta;</li>
<li>calcolare <b>tutte le distanze</b> con un’idea sola: cercare la perpendicolare.</li></ul></div>`,
      disegna(P0) {
        const l = P0.lin(1), f = P0(2), t = mix(mix(.9, .2, l) + .55 * Math.sin(2 * Math.PI * l), tm, f), u = mix(mix(-.8, 1.7, l) + .5 * Math.sin(3 * Math.PI * l), um, f), a = som(A, v, t), b = som(P, w, u), al = P0(1);
        sfondo(g, P0(0)); pi(g, P0(3)); g.piano([2, 3, 2.5], [v, w], C.muted, { al: P0(3) * .7, l: 3, pieno: .1 }); rr(g, P0(0)); ss(g, P0(0));
        g.seg(a, b, f > .5 ? C.ris : C.ink, { al, w: 3 }); g.punto(a, C.dato, { al, r: 6 }); g.punto(b, C.due, { al, r: 6 }); testo(nc(lung(diff(a, b))), g.p(mix(a, b, .5)), f > .5 ? C.ris : C.ink, { al, size: 25, dritto: true, dx: 30, dy: 8 });
        g.retto(Q1, per(-1, v), n, C.ris, { al: P0(2) }); g.retto(Q2, w, per(-1, n), C.ris, { al: P0(2) });
      }
    },

/* 2 */ {
      id: 'retta', titolo: 'Una retta: un punto più una direzione', dur: { 1: 1.8 }, stato: () => ({ t: 1 }), ruota: VISTA,
      html: String.raw`
<p data-s="0">I sottospazi vettoriali di dimensione 1 sono solo le rette <b>per l’origine</b>, come \(\base{\langle(2,-1,0)\rangle}\). Come descrivo una retta che non ci passa?</p>
<p data-s="1">La sposto. Prendo un punto \(\dato{C=(0,2,0)}\) e lo sommo a tutti i vettori del sottospazio: \[\dato r=C+\base{\langle v\rangle}=(0,2,0)+\base{\langle(2,-1,0)\rangle}\]</p>
<div class="box def" data-s="2"><span class="tag">Sottospazio affine</span>È un insieme \(L=P+W\): un punto \(P\) più un sottospazio vettoriale \(W\), che si chiama <b>giacitura</b>. Se \(\dim W=1\) è una retta, se \(\dim W=2\) è un piano. La giacitura dice la direzione, il punto dice dove sta.</div>
<div data-s="3"><p><b>Retta per due punti.</b> La differenza di due punti è il vettore che porta dall’uno all’altro. Per \(\dato C\) e \(\dato{A=(2,1,0)}\): \[\base v=A-C=(2,-1,0)\] Le <b>equazioni parametriche</b> dicono dove sei al tempo \(t\): \[x=2t,\qquad y=2-t,\qquad z=0\]</p>
<div class="cursori"><label><span>\(t\)</span> <input type="range" data-st="t" min="-1" max="2" step="0.5"><output data-out="t"></output></label></div></div>
<div class="uscita" data-s="3"><span data-tex="x"></span></div>
<div class="box att" data-s="4"><span class="tag">Stessa retta, scritture diverse</span>\((2,1,0)+\langle(-4,2,0)\rangle\) è ancora \(\dato r\): un altro suo punto e un multiplo della direzione. Per una retta <b>parallela</b> tengo la direzione e cambio punto: per \(\due{P=(1,3,3)}\) è \((1,3,3)+\langle(2,-1,0)\rangle\).</div>`,
      uscite: st => ({ x: String.raw`C+${st.t < 0 ? `(${fr(st.t)})` : fr(st.t)}\,\base v=${vec(som(Cc, v, st.t))}` }),
      disegna(P0, st) {
        const m = P0(1); sfondo(g, P0(0)); g.retta([0, 0, 0], v, C.base, { al: P0(0) * (1 - .45 * m), l: 3.7, w: 2, dash: [7, 6], testo: 'W', verso: -1 });
        g.retta(per(m, Cc), v, C.dato, { al: m, l: 4.4, w: 3.4, testo: m > .8 ? 'r' : '' }); g.freccia(v, C.base, { al: P0(0) * (1 - P0(3)), testo: 'v', dy: 14 }); g.freccia(per(m, Cc), C.muted, { al: m * (1 - P0(3)), dash: [5, 5], w: 2.2 });
        pto(g, Cc, 'C', C.dato, m); pto(g, A, 'A', C.dato, P0(3), { dy: 22 }); g.freccia(v, C.base, { da: Cc, al: P0(3), w: 4, testo: 'v = A − C', a: 'meta', dx: 34, dy: 24 });
        const X = som(Cc, v, st.t); g.punto(X, C.ris, { al: P0(3), r: 7, testo: 't = ' + nc(st.t, st.t % 1 ? 1 : 0), dy: -26, dx: -20 });
        g.retta(som(P, v, .3), v, C.due, { al: P0(4), l: 3, testo: 'parallela' }); pto(g, P, 'P', C.due, P0(4));
      }
    },

/* 3 */ {
      id: 'cartesiane', titolo: 'Dai parametri alle equazioni', ruota: { yaw: .42, pitch: .4 },
      html: String.raw`
<p data-s="0">Le parametriche servono a <b>costruire</b> punti. Le equazioni cartesiane servono a <b>controllarli</b>: sostituisco le coordinate e vedo se tornano. Per passare dalle prime alle seconde elimino il parametro. \[\dato r:\quad x=2t,\quad y=2-t,\quad z=0\]</p>
<p data-s="1">Ricavo \(t\) da una componente, \(t=2-y\), e lo sostituisco nelle altre: \[x=2(2-y)\ \Rightarrow\ \base{x+2y=4}\] In \(z=0\) il parametro non c’è: è <b>già</b> un’equazione. \[\dato r:\ \begin{cases}\base{x+2y=4}\\\due{z=0}\end{cases}\]</p>
<p data-s="2">Ogni equazione da sola è un <b>piano</b>. La retta è il posto in cui valgono tutte e due, cioè l’intersezione dei due piani. Servono \(3-1=2\) equazioni: ognuna toglie una dimensione.</p>
<p data-s="3">Adesso il controllo è immediato. \(\ris{(4,0,0)}\): \(4+0=4\) e \(0=0\), sta su \(r\). \(\errore{(1,1,0)}\): \(1+2=3\ne4\), non ci sta, anche se appartiene al piano \(\due{z=0}\).</p>
<div class="box att" data-s="4"><span class="tag">Due errori frequenti</span><ul><li>Fermarsi a una sola equazione: nello spazio \(x+2y=4\) è un piano verticale, non una retta.</li><li>Lasciare \(t\) in un’equazione: se c’è ancora il parametro, l’eliminazione non è finita.</li></ul></div>`,
      disegna(P0) {
        const c = [1, 1.5, 0], g = spazio({ c: [6.8, 6.4], u: 1.62, L: 3.3 }); sfondo(g, P0(0)); g.piano(c, [[0, 0, 1], v], C.base, { al: P0(1), l: 2.9, testo: 'x + 2y = 4', dove: [.8, .5], dx: -10 }); g.piano(c, [v, [1, 2, 0]], C.due, { al: P0(2), l: 2.9, testo: 'z = 0', dove: [.8, .84], size: 21 });
        rr(g, P0(0)); pto(g, [4, 0, 0], '(4, 0, 0)', C.ris, P0(3), { dx: -44, dy: 6 }); pto(g, [1, 1, 0], '(1, 1, 0)', C.errore, P0(3), { dy: 22, dx: -20 });
      }
    },

/* 4 */ {
      id: 'parametriche', titolo: 'E ritorno: dalle equazioni ai parametri', ruota: { yaw: .75, pitch: .3 },
      html: String.raw`
<p data-s="0">All’appello la retta arriva spesso così, come intersezione di due piani: \[\dato\ell:\ \begin{cases}\base{x-2y=0}\\\due{2y+z=2}\end{cases}\] Mi servono un punto e una direzione.</p>
<p data-s="1"><b>Un punto.</b> Fisso io una variabile, quella che semplifica di più, e risolvo. Con \(y=0\) viene \(x=0\), \(z=2\): \(\dato{B=(0,0,2)}\).</p>
<p data-s="2"><b>La direzione.</b> Se \(X\) e \(B\) risolvono lo stesso sistema, nella differenza \(X-B\) i termini noti si cancellano. Quindi la direzione risolve il sistema <b>omogeneo</b>: \[\begin{cases}x-2y=0\\2y+z=0\end{cases}\Rightarrow\ \begin{matrix}x=2y\\z=-2y\end{matrix}\] Con \(y=1\): \(\base{v=(2,1,-2)}\).</p>
<p data-s="3">\[\dato\ell=(0,0,2)+\base{\langle(2,1,-2)\rangle}\] Con il parametro a \(1\) trovo \((2,1,0)\), cioè il punto \(\dato A\) di prima: \(\ell\) è la retta \(AB\).</p>
<div class="box spiega" data-s="4"><span class="tag">La scorciatoia per la direzione</span>\(v\) è ortogonale ai coefficienti di tutte e due le equazioni, \((1,-2,0)\) e \((0,2,1)\). Fra poco avremo lo strumento che trova un vettore così in una riga: il prodotto vettoriale.</div>
<div class="box att" data-s="5"><span class="tag">Attento ai termini noti</span>Per la direzione vanno messi a <b>zero</b>, per il punto no. Se li lasci in tutti e due i conti trovi due punti, non un punto e una direzione.</div>`,
      disegna(P0) {
        const c = [1, .5, 1], vl = [2, 1, -2], g = spazio({ c: [8.4, 5.6], u: 1.8, L: 3.4 }); sfondo(g, P0(0)); g.piano(c, [vl, cross(vl, [1, -2, 0])], C.base, { al: P0(0) * (1 - .3 * P0(3)), l: 2.7, testo: 'x − 2y = 0', dove: [-.8, .9], dx: 30, size: 21 }); g.piano(c, [vl, cross(vl, [0, 2, 1])], C.due, { al: P0(0) * (1 - .3 * P0(3)), l: 2.7, testo: '2y + z = 2', dove: [.72, -.84], size: 21 });
        g.retta(c, vl, C.dato, { al: P0(0), l: 3.7, w: 3.4, testo: 'ℓ' }); pto(g, B, 'B', C.dato, P0(1), { dx: -18, dy: -10 }); g.freccia(vl, C.base, { da: mix([0, 0, 0], B, P0(3)), al: P0(2), w: 4, testo: 'v', a: 'meta', dy: 6 }); pto(g, A, 'A', C.dato, P0(3), { dx: 20, dy: -6 });
      }
    },

/* 5 */ {
      id: 'normale', titolo: 'Che cosa dicono i coefficienti di un piano', stato: () => ({ d: 9, a: 60 }), ruota: VISTA,
      html: String.raw`
<p data-s="0">Un piano ha una sola equazione. Prendo \[\base\pi:\ x+2y+2z=4\] e metto i coefficienti in un vettore: \(\base{n=(1,2,2)}\). Che cos’ha a che fare \(n\) con il piano?</p>
<p data-s="1">Il primo membro è il prodotto scalare \(n\cdot X\). Prendo due punti di \(\pi\), \(\dato A\) e \(\ris X\): \[n\cdot X=4,\qquad n\cdot A=4\] Sottraggo: \(n\cdot(X-A)=0\).</p>
<p data-s="2">Quindi \(n\) è <b>perpendicolare a ogni vettore che sta nel piano</b>. Si chiama <b>normale</b>. Fai girare \(\ris X\): l’angolo resta retto.</p>
<div class="cursori" data-s="2"><label><span>giro di \(X\)</span> <input type="range" data-st="a" min="0" max="360" step="5"><output data-out="a"></output></label></div>
<div class="box def" data-s="3"><span class="tag">Piano per un punto con normale assegnata</span>\[n\cdot X=n\cdot A\] I coefficienti sono quelli di \(n\), il termine noto si trova <b>sostituendo il punto</b>. Con \(n=(1,2,2)\) e \(A=(2,1,0)\): \(2+2+0=4\).</div>
<div data-s="4"><p>E se cambio solo il termine noto? La normale resta, il piano scivola parallelo a sé stesso.</p>
<div class="cursori"><label><span>\(d\)</span> <input type="range" data-st="d" min="-5" max="13" step="1"><output data-out="d"></output></label></div></div>
<div class="uscita" data-s="4"><span data-tex="e"></span></div>`,
      uscite: st => ({ e: String.raw`x+2y+2z=${st.d}` + (st.d === 13 ? String.raw`\quad\text{passa per }\due{P}` : st.d === 4 ? String.raw`\quad\text{è }\base\pi` : st.d === 0 ? String.raw`\quad\text{passa per l’origine}` : '') }),
      disegna(P0, st) {
        const a = st.a * Math.PI / 180, e1 = per(1 / lung(v), v), e2 = per(1 / 3, cross(n, e1)), X = som(som(A, e1, -1.9 * Math.cos(a)), e2, 1.9 * Math.sin(a)); sfondo(g, P0(0)); pi(g, P0(0), { testo: P0(4) > .5 && st.d !== 4 ? '' : 'π' });
        const o = P0(4), f = P0(1) * (1 - o); g.piano(som([1, 1, .5], n, (st.d - 4) / 9), [v, w], C.ris, { al: o * (st.d === 4 ? 0 : 1), l: 3, testo: 'd = ' + num(st.d, 0), dove: [-.8, .84] }); pto(g, P, 'P', C.due, o);
        g.freccia(n, C.base, { da: A, al: P0(0), w: 4, testo: 'n' }); pto(g, A, 'A', C.dato, P0(0), { dy: 20, dx: -6 }); g.freccia(diff(X, A), C.ris, { da: A, al: f, w: 3 }); pto(g, X, 'X', C.ris, f); g.retto(A, diff(X, A), n, C.ink, { al: P0(2) * (1 - o), l: .4 });
      }
    },

/* 6 */ {
      id: 'piano', titolo: 'Il piano per tre punti', dur: { 1: 4 }, ruota: VISTA,
      html: String.raw`
<p data-s="0">\(\dato{A=(2,1,0)}\), \(\dato{B=(0,0,2)}\), \(\dato{C=(0,2,0)}\). Da \(C\) partono due vettori che stanno nel piano: \[A-C=(2,-1,0),\qquad B-C=(0,-2,2)\] Del secondo mi interessa solo la direzione: uso \((0,1,-1)\). In forma parametrica \(\pi=C+\langle\base v,\base w\rangle\) con \(v=(2,-1,0)\), \(w=(0,1,-1)\).</p>
<p data-s="1">Per l’equazione serve un vettore perpendicolare a tutti e due. Lo dà il <b>prodotto vettoriale</b>. Ogni componente è un determinante \(2\times2\) che <b>salta</b> la colonna corrispondente: \[v\times w=\begin{pmatrix}v_2w_3-v_3w_2\\v_3w_1-v_1w_3\\v_1w_2-v_2w_1\end{pmatrix}=\begin{pmatrix}1-0\\0+2\\2-0\end{pmatrix}=\base{\begin{pmatrix}1\\2\\2\end{pmatrix}}\] Controllo subito: \(n\cdot v=2-2=0\), \(n\cdot w=2-2=0\).</p>
<p data-s="2">Passaggio per \(C\): \(1\cdot0+2\cdot2+2\cdot0=4\). \[\base{\pi:\ x+2y+2z=4}\] Sostituisco gli altri due punti: \(A\) dà \(2+2=4\), \(B\) dà \(2\cdot2=4\).</p>
<p data-s="3"><b>Piano parallelo</b> per \(\due{P=(1,3,3)}\): stessa normale, nuovo termine noto. \(1+6+6=13\), quindi \(x+2y+2z=13\).</p>
<div class="box att" data-s="4"><span class="tag">Attento al secondo segno</span>La componente centrale è \(v_3w_1-v_1w_3\), non il contrario: è lì che si sbaglia. Le due verifiche \(n\cdot v=0\) e \(n\cdot w=0\) lo scoprono in cinque secondi. Se \(v\times w=\zero\), i tre punti sono allineati e il piano non è uno solo.</div>`,
      disegna(P0) {
        sfondo(k, P0(0)); pi(k, P0(2)); k.poligono([A, B, Cc], C.dato, { al: P0(0) * (1 - .5 * P0(2)), pieno: .14 }); k.freccia(v, C.base, { da: Cc, al: P0(0), w: 4, testo: 'v', a: 'meta', dx: 4, dy: 20 }); k.freccia(w, C.base, { da: Cc, al: P0(0), w: 4, testo: 'w' });
        pto(k, A, 'A', C.dato, P0(0), { dy: 20 }); pto(k, B, 'B', C.dato, P0(0), { dx: -16, dy: -8 }); pto(k, Cc, 'C', C.dato, P0(0), { dy: -20 }); const l = P0.lin(1); k.freccia(n, C.base, { da: Cc, al: sp(l, .75, 1), w: 4, testo: 'n' });
        k.piano(som([1, 1, .5], n), [v, w], C.due, { al: P0(3), l: 2.2 }); pto(k, P, 'P', C.due, P0(3), { dx: 14 });
        const fase = l >= 1 || l <= 0 ? -1 : Math.min(2, Math.floor(l * 3.4)), T0 = matrice([v, w], [13, 11.6], { size: 26, cw: 1.1, rh: 1.05, al: P0(1), evid: (i, j) => fase >= 0 && j !== fase ? C.base : null }); scritta('v', [T0.x0 - .75, T0.riga(0)], C.base, { size: 24, al: P0(1) }); scritta('w', [T0.x0 - .75, T0.riga(1)], C.base, { size: 24, al: P0(1) });
        matrice([n], [13, 8.6], { size: 28, cw: 1.1, rh: 1.05, al: P0(1), vis: (i, j) => sp(l, .28 * j + .12, .28 * j + .28), col: () => C.base, evid: (i, j) => j === fase ? C.base : null }); testo('v × w', [13, 9.75], C.ink, { size: 23, al: P0(1) });
        riga('x + 2y + 2z = 4', 3.2, C.base, P0(2), { ui: false, size: 25, dritto: true }); riga('x + 2y + 2z = 13', 2, C.due, P0(3), { ui: false, size: 25, dritto: true });
      }
    },

/* 7 */ {
      id: 'rettapiano', titolo: 'Una retta e un piano', ruota: VISTA,
      html: String.raw`
<p data-s="0">Il piano è \(\base\pi:\ x+2y+2z=4\), con normale \(\base{n=(1,2,2)}\). Una retta \(P+\langle v\rangle\) può starci dentro, essergli parallela o bucarlo. La prima domanda è sempre: <b>quanto vale \(v\cdot n\)?</b> Se è \(0\), la direzione sta nella giacitura del piano.</p>
<p data-s="1">\(\dato r=(0,2,0)+\langle(2,-1,0)\rangle\): \(v\cdot n=2-2=0\). E il punto? \(0+4+0=4\) sta in \(\pi\). Quindi \(\dato r\) è <b>contenuta</b> in \(\pi\).</p>
<p data-s="2">\(\due s=(1,3,3)+\langle(0,1,-1)\rangle\): \(v\cdot n=2-2=0\), ma il punto dà \(1+6+6=13\ne4\). \(\due s\) è <b>parallela</b> e non tocca \(\pi\).</p>
<p data-s="3">\(q=(1,3,3)+\langle(1,0,1)\rangle\): \(v\cdot n=1+2=3\ne0\), quindi è <b>incidente</b>. Per il punto sostituisco \((1+t,\,3,\,3+t)\) nel piano: \[(1+t)+6+2(3+t)=4\] cioè \(13+3t=4\), \(t=-3\): il punto è \(\ris{X_0=${vec(X0)}}\).</p>
<div class="box ricorda" data-s="4"><span class="tag">Da ricordare</span><ul><li>\(v\cdot n\ne0\): incidente, un punto solo.</li><li>\(v\cdot n=0\) e il punto <b>non</b> sta in \(\pi\): parallela.</li><li>\(v\cdot n=0\) e il punto sta in \(\pi\): contenuta.</li></ul></div>
<div class="box att" data-s="5"><span class="tag">Parallelo a chi?</span>La retta è parallela al piano quando \(v\) è <b>perpendicolare</b> a \(n\). Se invece \(v\) è multiplo di \(n\), la retta è perpendicolare al piano.</div>`,
      disegna(P0) {
        sfondo(k, P0(0)); pi(k, P0(0), { l: 3 }); k.freccia(n, C.base, { da: [1, 1, .5], al: P0(0) * (1 - P0(3)), w: 3.6, testo: 'n' }); rr(k, P0(1), { verso: 1 }); ss(k, P0(2)); pto(k, Cc, 'C', C.dato, P0(1) * (1 - P0(3)), { dy: 20 }); pto(k, P, 'P', C.due, P0(2), { dx: 16, dy: -10 });
        const l = P0.lin(3); k.seg(som(P, q, 1), som(P, q, mix(1, -3.7, sp(l, 0, .7))), C.ink, { al: P0(3) > 0 ? 1 : 0, w: 3 }); testo('q', k.p(som(P, q, 1.2)), C.ink, { al: P0(3) }); pto(k, X0, 'X_0', C.ris, sp(l, .6, 1), { r: 7, dy: 24 });
        const T = [['', 'v · n', 'punto'], ['r', '0', '4 = 4'], ['s', '0', '13 ≠ 4'], ['q', '3', '']], c = [C.muted, C.dato, C.due, C.ink]; T.forEach((R, i) => { const al = i ? P0(i) : P0(0), y = 11.6 - 1.05 * i; R.forEach((x, j) => scritta(x, [[11.1, 12.5, 14.5][j], y], j ? (i ? C.ink : C.muted) : c[i], { al, ui: !i, size: i ? 23 : 19, dritto: j > 0 })); }); seg([10.7, 11.05], [15.5, 11.05], C.linea, { al: P0(0) });
        [['contenuta', C.dato], ['parallela', C.due], ['incidente', C.ris]].forEach(([t, c], i) => riga((i ? i > 1 ? 'q ' : 's ' : 'r ') + t, 6.5 - .9 * i, c, P0(4)));
      }
    },

/* 8 */ {
      id: 'parametri', titolo: 'Retta e piano con due parametri', stato: () => ({ h: 1, k: 2 }), ruota: VISTA,
      html: String.raw`
<p data-s="0">\(\base\pi:\ x+2y+2z=4\) è fisso, la retta dipende da \(h\) e \(k\): \[\dato{r_{h,k}}=(k,2,1)+\langle(2,h,0)\rangle\] \(h\) la fa <b>girare</b>, \(k\) la fa <b>scivolare</b>. Provali.</p>
<div class="cursori" data-s="0"><label><span>\(h\)</span> <input type="range" data-st="h" min="-3" max="2" step="1"><output data-out="h"></output></label><label><span>\(k\)</span> <input type="range" data-st="k" min="-4" max="3" step="1"><output data-out="k"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span><br><span data-out="frase"></span></div>
<p data-s="1"><b>Prima la direzione.</b> Parallela a \(\pi\) se e solo se \(v\cdot n=0\): \[2+2h=0\ \Rightarrow\ h=-1\]</p>
<p data-s="2"><b>Poi il punto.</b> Con \(h=-1\), la retta è contenuta in \(\pi\) se il suo punto ci sta: \[k+4+2=4\ \Rightarrow\ k=-2\] Per \(h=-1\) e \(k\ne-2\) è parallela e disgiunta.</p>
<p data-s="3">Per \(h\ne-1\) c’è sempre un punto solo, <b>qualunque sia \(k\)</b>. Con \(h=1\), \(k=2\) sostituisco \((2+2t,\,2+t,\,1)\): \[8+4t=4,\quad t=-1\ \Rightarrow\ (0,1,1)\]</p>
<div class="box esame" data-s="4"><span class="tag">Come si scrive</span>Apri con “\(r\) è parallela a \(\pi\) se e solo se \(v\cdot n=0\)”. La domanda su \(k\) ha senso <b>solo dopo</b> aver fissato \(h=-1\): con un altro \(h\) la retta buca il piano e non può esserci contenuta.</div>`,
      uscite: st => { const u = [2, st.h, 0], a = sca(n, u), b = sca(n, [st.k, 2, 1]); return { m: String.raw`v\cdot n=${a},\qquad n\cdot(k,2,1)=${b}`, frase: a ? 'Incidente nel punto (' + som([st.k, 2, 1], u, (4 - b) / a).map(txt).join(', ').replace(/-/g, '−') + ').' : b === 4 ? 'Contenuta nel piano.' : 'Parallela al piano, senza punti in comune.' }; },
      disegna(P0, st) {
        const u = [2, st.h, 0], X = [st.k, 2, 1], a = sca(n, u), b = sca(n, X), c0 = a ? C.dato : b === 4 ? C.ris : C.due; sfondo(g, P0(0)); pi(g, P0(0), { l: 3 }); g.retta(X, u, c0, { al: P0(0), l: 4, w: 3.4, testo: 'r' }); pto(g, X, '(k, 2, 1)', C.dato, P0(0), { dx: 20 }); g.freccia(n, C.base, { da: [1, 1, .5], al: P0(0) * .8, testo: 'n' });
        if (a) { const I = som(X, u, (4 - b) / a); if (lung(I) < 6) pto(g, I, 'r ∩ π', C.ris, P0(0), { r: 7, dy: 24 }); } didascalia(a ? 'incidente' : b === 4 ? 'contenuta' : 'parallela', P0(0));
      }
    },

/* 9 */ {
      id: 'duerette', titolo: 'Due rette nello spazio: tre casi', ruota: { yaw: .3, pitch: .32 },
      html: String.raw`
<p data-s="0">Confronto \(\dato r=(0,2,0)+\langle(2,-1,0)\rangle\) con altre tre rette. Si guardano <b>prima le direzioni</b>, poi i punti in comune.</p>
<p data-s="1">\(r'=(3,3,1)+\langle(-4,2,0)\rangle\): le direzioni sono proporzionali. Se avessero un punto in comune sarebbero la stessa retta; ma \((3,3,1)\) ha \(z=1\), mentre su \(\dato r\) è \(z=0\). <b>Parallele</b>.</p>
<p data-s="2">\(q=(1,3,3)+\langle(1,0,1)\rangle\): direzioni non proporzionali. Uguaglio i punti generici, con <b>due parametri diversi</b>: \[\begin{cases}2t=1+u\\2-t=3\\0=3+u\end{cases}\Rightarrow\ t=-1,\ u=-3\] La prima equazione è soddisfatta: \(-2=-2\). <b>Incidenti</b> in \(\ris{(-2,3,0)}\).</p>
<p data-s="3">\(\due s=(1,3,3)+\langle(0,1,-1)\rangle\): \[\begin{cases}2t=1\\2-t=3+u\\0=3-u\end{cases}\Rightarrow\ t=\tfrac12,\ u=3\] ma la seconda chiede \(\frac32=6\): impossibile. Né parallele né incidenti: <b>sghembe</b>.</p>
<div class="box att" data-s="4"><span class="tag">Una lettera per retta</span>Se usi \(t\) per tutte e due le rette stai chiedendo che passino dal punto comune <b>nello stesso istante</b>. Con \(\dato r\) e \(q\) troveresti \(2t=1+t\) e \(2-t=3\), cioè \(t=1\) e \(t=-1\): sembrerebbero sghembe, e invece si incontrano.</div>`,
      disegna(P0) {
        const s2 = 1 - .72 * P0(2), s3 = 1 - .72 * P0(3); sfondo(g, P0(0)); rr(g, P0(0), { l: 4, verso: 1 }); g.retta(som(D, v, -.6), v, C.ink, { al: P0(1) * s2, l: 3, w: 3, testo: "r'" });
        g.seg(som(P, q, .9), som(P, q, -3.6), C.ink, { al: P0(2) * s3, w: 3 }); testo('q', g.p(som(P, q, 1.1)), C.ink, { al: P0(2) * s3 }); pto(g, X0, 'X_0', C.ris, P0(2) * s3, { r: 7, dy: 24 }); ss(g, P0(3), { l: 2.7 });
        didascalia(P0(3) > .5 ? 'r e s: sghembe' : P0(2) > .5 ? 'r e q: incidenti' : P0(1) > .5 ? 'r e r′: parallele' : 'la retta r', P0(0));
      }
    },

/* 10 */ {
      id: 'determinante', titolo: 'Il determinante che decide', stato: () => ({ c: 2 }), ruota: { yaw: .35, pitch: .3 },
      html: String.raw`
<p data-s="0">Per distinguere incidenti e sghembe c’è un modo più rapido del sistema. Sposto \(\due{s_c}=(c,1,1)+\langle(0,1,-1)\rangle\) con il cursore e guardo il vettore \(\ris{P_s-P_r}\), che porta da un punto di \(\dato r\) a uno di \(\due{s_c}\).</p>
<div class="cursori" data-s="0"><label><span>\(c\)</span> <input type="range" data-st="c" min="-3" max="3" step="1"><output data-out="c"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span><br><span data-out="frase"></span></div>
<div class="box spiega" data-s="1"><span class="tag">Perché funziona</span>Un punto in comune vuol dire \(P_r+tv=P_s+uw\), cioè \(P_s-P_r=tv-uw\). Quindi le rette si incontrano <b>se e solo se</b> \(P_s-P_r\) è combinazione di \(v\) e \(w\): i tre vettori stanno in un piano e il parallelepipedo si <b>schiaccia</b>.</div>
<div class="box def" data-s="2"><span class="tag">Rette non parallele</span>\[\det(v,w,P_s-P_r)\ \begin{cases}=0&\text{incidenti}\\\ne0&\text{sghembe}\end{cases}\] Il segno non importa, e nemmeno se scrivi i vettori per righe o per colonne. Per \(\dato r\) e \(\due s\) dell’esempio guida viene \(${det([v, w, diff(P, Cc)])}\): sghembe.</div>
<div data-s="3"><p>Lo stesso, detto con i <b>ranghi</b>:</p><div class="scorri"><table class="dati"><tr><th>rg(v, w)</th><th>rg(v, w, Pₛ − Pᵣ)</th><th>posizione</th></tr><tr><td>1</td><td>1</td><td>coincidenti</td></tr><tr><td>1</td><td>2</td><td>parallele</td></tr><tr><td>2</td><td>2</td><td>incidenti</td></tr><tr><td>2</td><td>3</td><td>sghembe</td></tr></table></div></div>
<p data-s="4">Se le rette sono date con equazioni, metto insieme le quattro equazioni, sistema \((A\mid b)\), e uso Rouché–Capelli: \(\rg\,A=3\) e \(\rg(A\mid b)=4\) vuol dire sghembe; tutti e due \(3\), incidenti. Se \(\rg\,A=2\) sono parallele, o coincidenti quando anche \(\rg(A\mid b)=2\).</p>`,
      uscite: st => { const u = diff([st.c, 1, 1], Cc), x = det([v, w, u]); return { m: String.raw`\det${pm([v, w, u])}=${x}`, frase: x ? 'Volume diverso da zero: sghembe.' : 'Volume zero: complanari, si incontrano nel punto C.' }; },
      disegna(P0, st) {
        const Pc = [st.c, 1, 1], u = diff(Pc, Cc), al = P0(0), f = (a, b, c) => som(som(som(Cc, v, a), w, b), u, c); sfondo(g, al * .8, { l: 3.6 });
        [[[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]]].forEach(F => g.poligono(F.map(p => f(...p)), C.ris, { al: al * .8, pieno: .09, w: 1.2 }));
        rr(g, al); g.retta(som(Pc, w, .2), w, C.due, { al, l: 2.6, w: 3.2, testo: 's' }); g.freccia(v, C.base, { da: Cc, al, testo: 'v', a: 'meta', dy: 20 }); g.freccia(w, C.base, { da: Cc, al, testo: 'w' }); if (lung(u) > .1) g.freccia(u, C.ris, { da: Cc, al }); pto(g, Cc, 'P_r', C.dato, al, { dy: -20, dx: 8 }); pto(g, Pc, 'P_s', C.due, al, { dx: -20, dy: -12 });
      }
    },

/* 11 */ {
      id: 'proiezione', titolo: 'Proiettare un punto su un piano', dur: { 1: 2 }, ruota: { yaw: .05, pitch: .22 },
      html: String.raw`
<p data-s="0">Qual è il punto di \(\base\pi:\ x+2y+2z=4\) più vicino a \(\due{P=(1,3,3)}\)? Quello che si raggiunge scendendo <b>dritti</b>, cioè lungo la normale \(\base{n=(1,2,2)}\).</p>
<p data-s="1">Scrivo la retta per \(P\) con direzione \(n\) e la interseco con il piano: \[(1+t,\;3+2t,\;3+2t)\] \[(1+t)+2(3+2t)+2(3+2t)=4\] cioè \(13+9t=4\), \(t=-1\): \(\ris{H=(0,1,1)}\).</p>
<div class="box spiega" data-s="2"><span class="tag">Perché è il più vicino</span>Per ogni altro \(X\) del piano, \(P-H\) e \(H-X\) sono perpendicolari. Per Pitagora \[d(P,X)^2=d(P,H)^2+d(H,X)^2\] che è più grande di \(d(P,H)^2\). La distanza è un’ipotenusa, il minimo è il cateto.</div>
<p data-s="3">\(d(P,\pi)=\lVert P-H\rVert=\lVert(1,2,2)\rVert=\ris3\). Rifacendo il conto con le lettere, \(t=\frac{d-n\cdot P}{n\cdot n}\) e la distanza è \(|t|\,\lVert n\rVert\): \[d(P,\pi)=\frac{|n\cdot P-d|}{\lVert n\rVert}=\frac{|13-4|}{\sqrt9}=\ris3\] È anche la distanza fra \(\pi\) e il piano parallelo per \(P\), \(x+2y+2z=13\).</p>
<p data-s="4"><b>Simmetrico.</b> Continuo per lo stesso tratto oltre \(H\). Siccome \(H\) è il punto medio, \[\ris{P'}=2H-P=(0,2,2)-(1,3,3)=${vec(Sim)}\]</p>
<div class="box att" data-s="5"><span class="tag">Il valore assoluto e la radice</span>\(n\cdot P-d\) è positivo da una parte del piano e negativo dall’altra, quindi serve \(|\cdot|\). E non dimenticare di dividere per \(\lVert n\rVert\): \(9\) sarebbe la distanza solo se \(n\) fosse lungo \(1\). Se l’equazione è \(ax+by+cz+e=0\), al posto di \(-d\) c’è \(+e\).</div>`,
      disegna(P0) {
        sfondo(g, P0(0) * .8); pi(g, P0(0), { l: 3.1 }); const l = P0.lin(1), X = [3.2, .4, 0]; g.retta(H, n, C.base, { al: P0(1) * .8, l: 4.2, w: 1.6, dash: [6, 6] }); g.freccia(per(.5, n), C.base, { da: [2, 0, 1], al: P0(0), testo: 'n' });
        g.seg(P, mix(P, H, sp(l, .1, .8)), C.ris, { al: P0(1) > 0 ? 1 : 0, w: 4 }); pto(g, H, 'H', C.ris, sp(l, .7, 1), { r: 7, dx: -18, dy: 6 }); g.retto(H, n, diff(X, H), C.ink, { al: P0(2), l: .5 });
        const a = P0(2) * (1 - P0(4)); g.poligono([P, H, X], C.ink, { al: a * .6, pieno: .08, bordo: false }); g.seg(P, X, C.ink, { al: a, w: 2.2 }); g.seg(H, X, C.ink, { al: a, w: 2.2, dash: [6, 5] }); pto(g, X, 'X', C.ink, a, { dy: 20 });
        testo('3', g.p(mix(P, H, .5)), C.ris, { al: P0(3), size: 26, dritto: true, dx: -14, dy: -12 }); pto(g, P, 'P', C.due, P0(0), { r: 7 }); g.seg(H, mix(H, Sim, P0(4)), C.ris, { al: P0(4), w: 4, dash: [8, 6] }); pto(g, Sim, "P'", C.ris, P0(4), { r: 7, dx: 18, dy: 8 });
      }
    },

/* 12 */ {
      id: 'asse', titolo: 'I punti equidistanti da due punti', stato: () => ({ a: 30 }), ruota: { yaw: .05, pitch: .22 },
      html: String.raw`
<p data-s="0">Dati \(\due{P=(1,3,3)}\) e \(\due{P'=(-1,-1,-1)}\), dove stanno i punti \(X\) con \(d(X,P)=d(X,P')\)?</p>
<p data-s="1">Uno lo conosco: il <b>punto medio</b>, \(\frac{P+P'}2=\ris{H=(0,1,1)}\). E se da \(H\) mi muovo in perpendicolare al segmento, le due distanze crescono allo stesso modo.</p>
<div class="cursori" data-s="1"><label><span>giro di \(X\)</span> <input type="range" data-st="a" min="0" max="360" step="5"><output data-out="a"></output></label></div>
<p data-s="2">Quindi è il piano per il punto medio con normale \(P-P'=(2,4,4)\), cioè \((1,2,2)\): \[x+2y+2z=0+2+2=4\] È di nuovo \(\base\pi\). Si chiama <b>piano asse</b> del segmento.</p>
<div class="box spiega" data-s="3"><span class="tag">La conferma con i conti</span>Uguaglio i quadrati delle distanze. \(x^2\), \(y^2\), \(z^2\) compaiono da tutte e due le parti e si cancellano: \[-2x-6y-6z+19=2x+2y+2z+3\] cioè \(4x+8y+8z=16\). Per questo viene un piano e non una superficie curva.</div>
<p data-s="4"><b>Più vicino a chi?</b> Il piano divide lo spazio in due metà. Per \(\dato{D=(3,3,1)}\) confronto i quadrati: \[\begin{aligned}d(D,P)^2&=4+0+4=8\\d(D,P')^2&=16+16+4=36\end{aligned}\] \(D\) è più vicino a \(\due P\). E la distanza di \(P\) dal piano è metà di \(d(P,P')=6\), cioè \(3\).</p>`,
      disegna(P0, st) {
        const a = st.a * Math.PI / 180, e1 = per(1 / lung(v), v), e2 = per(1 / 3, cross(n, e1)), X = som(som(H, e1, 2.5 * Math.cos(a)), e2, 2.5 * Math.sin(a)), f = P0(1) * (1 - P0(4)); sfondo(g, P0(0) * .8); pi(g, P0(2), { l: 3.1 });
        g.seg(P, Sim, C.due, { al: P0(0), w: 2.4, dash: [7, 6] }); g.curva(t => som(som(H, e1, 2.5 * Math.cos(t)), e2, 2.5 * Math.sin(t)), 0, 2 * Math.PI, C.muted, { al: f * .6, w: 1.4, dash: [4, 6] });
        g.seg(X, P, C.ink, { al: f, w: 2.6 }); g.seg(X, Sim, C.ink, { al: f, w: 2.6 }); g.seg(X, H, C.ris, { al: f, w: 1.8, dash: [5, 5] }); testo(nc(lung(diff(X, P))), g.p(mix(X, P, .5)), C.ink, { al: f, size: 21, dritto: true, dx: 10, dy: -10 }); testo(nc(lung(diff(X, Sim))), g.p(mix(X, Sim, .5)), C.ink, { al: f, size: 21, dritto: true, dx: 10, dy: 14 });
        pto(g, P, 'P', C.due, P0(0), { r: 7 }); pto(g, Sim, "P'", C.due, P0(0), { r: 7, dy: 22 }); pto(g, H, 'H', C.ris, P0(1), { r: 7, dx: -18, dy: 0 }); pto(g, X, 'X', C.ink, f, { dy: 20 });
        const h = P0(4); g.seg(D, P, C.dato, { al: h, w: 3 }); g.seg(D, Sim, C.dato, { al: h, w: 2, dash: [6, 5] }); pto(g, D, 'D', C.dato, h, { r: 7, dx: 18, dy: 4 }); testo('√8', g.p(mix(D, P, .5)), C.dato, { al: h, size: 22, dritto: true, dx: 20 }); testo('6', g.p(mix(D, Sim, .5)), C.dato, { al: h, size: 22, dritto: true, dy: 18 });
      }
    },

/* 13 */ {
      id: 'ombra', titolo: 'Proiettare una retta su un piano', dur: { 1: 1.6, 2: 2 }, ruota: { yaw: .5, pitch: .16 },
      html: String.raw`
<p data-s="0">Una luce lontana illumina il piano \(\base\pi\) in direzione perpendicolare. Che ombra fa la retta \(q=(1,3,3)+\langle(1,0,1)\rangle\)? Bastano un punto e una direzione.</p>
<p data-s="1"><b>Il punto.</b> La proiezione di \(\due P\) la conosco già: \(\ris{H=(0,1,1)}\).</p>
<p data-s="2"><b>La direzione.</b> A \(u=(1,0,1)\) tolgo la parte lungo la normale \(\base n\): \[u-\frac{u\cdot n}{n\cdot n}\,n=(1,0,1)-\frac39(1,2,2)\] \[=${vec(qp)}\] cioè la direzione \(\ris{(2,-2,1)}\).</p>
<p data-s="3">\[\ris{q'}=(0,1,1)+\langle(2,-2,1)\rangle\] Un controllo gratis: il punto in cui \(q\) buca il piano è ombra di sé stesso, quindi deve stare su \(q'\). Infatti \((0,1,1)-(2,-2,1)=\ris{(-2,3,0)}\).</p>
<div class="box ricorda" data-s="4"><span class="tag">I casi particolari</span><ul><li>Retta parallela a \(\pi\): la direzione non cambia, basta proiettare un punto.</li><li>Retta perpendicolare a \(\pi\): la parte lungo \(n\) è tutto \(u\), resta \(\zero\) e l’ombra è un <b>punto</b>.</li></ul></div>`,
      disegna(P0) {
        const f = P0(2), l = P0.lin(2), g = spazio({ c: [6.7, 5.6], u: 1.66, L: 3.4 }); sfondo(g, P0(0) * .7); pi(g, P0(0), { l: 3 }); g.seg(som(P, q, 1), X0, C.ink, { al: P0(0), w: 3.2 }); testo('q', g.p(som(P, q, 1.2)), C.ink, { al: P0(0) });
        for (let i = 0; i < 9; i++) { const X = som(P, q, 1 - i * .5), Y = piede(X, n, 4), a = sp(l, i * .06, i * .06 + .4); if (i !== 2) g.seg(X, mix(X, Y, a), C.base, { al: a > 0 ? .5 : 0, w: 1.6, dash: [5, 5] }); }
        g.poligono([som(P, q, 1), X0, piede(som(P, q, 1), n, 4)], C.base, { al: f, pieno: .07, bordo: false }); g.seg(X0, mix(X0, piede(som(P, q, 1), n, 4), sp(l, .3, 1)), C.ris, { al: f > 0 ? 1 : 0, w: 4 }); testo("q'", g.p(piede(som(P, q, 1.35), n, 4)), C.ris, { al: f, dy: 8 });
        g.seg(P, mix(P, H, P0(1)), C.ris, { al: P0(1), w: 3 }); pto(g, H, 'H', C.ris, P0(1), { r: 7, dy: 22 }); pto(g, P, 'P', C.due, P0(0), { r: 7 }); g.freccia(q, C.ink, { da: P, al: f, w: 4, testo: 'u', a: 'meta', dy: 0 }); g.freccia(qp, C.ris, { da: H, al: f, w: 4 }); pto(g, X0, 'X_0', C.ris, P0(3), { r: 7, dy: 22 });
      }
    },

/* 14 */ {
      id: 'puntoretta', titolo: 'Distanza di un punto da una retta', stato: () => ({ t: 2.5 }), ruota: { yaw: .35, pitch: .85 },
      html: String.raw`
<p data-s="0">\(\due{D=(3,3,1)}\) e \(\dato r=(0,2,0)+\langle(2,-1,0)\rangle\). Il punto generico della retta è \(\ris{Q_t}=(2t,\,2-t,\,0)\). Muovilo e cerca la posizione più vicina a \(D\).</p>
<div class="cursori" data-s="0"><label><span>\(t\)</span> <input type="range" data-st="t" min="-1" max="3" step="0.25"><output data-out="t"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">Il minimo si ha quando \(D-Q\) è <b>perpendicolare</b> alla retta, cioè \((D-Q)\cdot v=0\). Chiamo \(R=(0,2,0)\) il punto base: \[t=\frac{(D-R)\cdot v}{v\cdot v}=\frac{(3,1,1)\cdot(2,-1,0)}{5}=\frac55=1\] \(\ris{Q=(2,1,0)}\) e \(d(D,r)=\lVert(1,2,1)\rVert=\ris{\sqrt6}\).</p>
<p data-s="2"><b>Con un piano.</b> Il piano per \(D\) ortogonale a \(r\) ha per normale la direzione della retta: \(\base{2x-y=3}\). Buca \(r\) proprio in \(Q\): \(4t-(2-t)=3\) dà \(t=1\).</p>
<p data-s="3"><b>Con un’area</b>, se serve solo la distanza. Il parallelogramma di lati \(D-R\) e \(v\) ha base \(\lVert v\rVert\) e altezza \(d\): \[d=\frac{\lVert(D-R)\times v\rVert}{\lVert v\rVert}=\frac{\lVert${vec(cross(diff(D, Cc), v))}\rVert}{\sqrt5}=\frac{\sqrt{30}}{\sqrt5}=\ris{\sqrt6}\]</p>
<p data-s="4"><b>Altre richieste tipiche.</b> Simmetrico di \(D\): \(2Q-D=${vec(diff(per(2, Q), D))}\). Piano che contiene \(r\) e \(D\): le direzioni sono \(v\) e \(D-Q=(1,2,1)\), la normale è \(v\times(1,2,1)=${vec(cross(v, diff(D, Q)))}\), quindi \(${eq([...nD, sca(nD, Q)])}\).</p>`,
      uscite: st => { const e = diff(D, som(Cc, v, st.t)); return { m: String.raw`d(D,Q_t)=${nt(lung(e))},\qquad(D-Q_t)\cdot v=${nt(sca(e, v))}` }; },
      disegna(P0, st) {
        const X = som(Cc, v, st.t), f = P0(2) * (1 - P0(3)), a = P0(3), ok = Math.abs(st.t - tD) < 1e-9, k = spazio({ c: [5.4, 7.6], u: 1.36, L: 3.4 }); sfondo(k, P0(0) * .8); k.piano(Q, { n: v }, C.base, { al: f, l: 2.1, testo: '2x − y = 3', dove: [.5, .84], size: 21 }); k.poligono([Cc, som(Cc, v), som(D, v), D], C.base, { al: a, pieno: .16 });
        k.retta([1.6, 1.2, 0], v, C.dato, { al: P0(0), l: 4.3, w: 3.2, testo: 'r' }); k.freccia(v, C.base, { da: Cc, al: a, w: 4, testo: 'v', a: 'meta', dy: 22 }); k.seg(D, X, ok ? C.ris : C.ink, { al: P0(0) * (1 - .8 * a), w: 2.8 }); k.seg(D, Q, C.ris, { al: P0(1), w: 3.4 }); k.retto(Q, per(-1, v), diff(D, Q), C.ris, { al: P0(1), l: .34 });
        pto(k, D, 'D', C.due, P0(0), { r: 7 }); pto(k, X, 'Q_t', C.ris, P0(0) * (1 - P0(1) * (ok ? 1 : 0)), { dy: 22 }); pto(k, Q, 'Q', C.ris, P0(1), { r: 7, dy: 22, dx: -8 }); pto(k, Cc, 'R', C.dato, P0(1), { dy: -20 });
        const G0 = grafico({ x: [-1, 3], y: [0, 7], in: [11.1, 7.6, 4.2, 4.4] }), h = t => lung(diff(D, som(Cc, v, t))); G0.assi({ al: P0(0), tx: [-1, 0, 1, 2, 3], ty: false, assey: false }); G0.curva(h, C.ink, { al: P0(0) }); seg(G0.p(1, 0), G0.p(1, Math.sqrt(6)), C.ris, { al: P0(1), dash: [5, 5] }); punto(G0.p(st.t, h(st.t)), C.ris, { al: P0(0), r: 7 }); testo('distanza al variare di t', [13.2, 12.6], C.muted, { ui: true, size: 18, al: P0(0) }); testo('√6', G0.p(1, Math.sqrt(6)), C.ris, { al: P0(1), size: 23, dritto: true, dy: -22 });
      }
    },

/* 15 */ {
      id: 'pianoparallelo', titolo: 'Il piano parallelo a due rette', dur: { 1: 2 }, ruota: { yaw: .1, pitch: .6 },
      html: String.raw`
<p data-s="0">Domanda classica: scrivere il piano che <b>contiene</b> \(\dato r\) ed è <b>parallelo</b> a \(\due s\). Le direzioni sono \(\dato{v=(2,-1,0)}\) e \(\due{w=(0,1,-1)}\).</p>
<p data-s="1">Nella giacitura devono starci tutte e due le direzioni. Porto \(\due w\) su un punto di \(r\): i due vettori generano il piano. La normale è \(\base{n=v\times w=(1,2,2)}\).</p>
<p data-s="2">Lo faccio passare per un punto di \(\dato r\), per esempio \((0,2,0)\): \[\base{x+2y+2z=4}\] È il nostro \(\pi\). Controllo: ogni punto \((1,\,3+u,\,3-u)\) di \(\due s\) dà \(1+6+6=13\), mai \(4\).</p>
<p data-s="3"><b>Variante.</b> Il piano per \(D=(3,3,1)\) parallelo a \(\dato r\) e a \(\due s\) ha la stessa normale: \(3+6+2=11\), quindi \(\ris{\sigma:\ x+2y+2z=11}\).</p>
<p data-s="4">Quanto dista \(\dato r\) da \(\ris\sigma\)? Sono paralleli, quindi tutti i punti di \(r\) hanno la <b>stessa distanza</b>: ne uso uno. \[d(r,\sigma)=\frac{|4-11|}3=\frac73\approx2{,}33\] È meno di \(d(D,r)=\sqrt6\approx2{,}45\): \(D\) è solo uno dei punti di \(\sigma\), e la distanza dal piano è il minimo su tutti.</p>
<div class="box esame" data-s="5"><span class="tag">Se le rette non sono sghembe</span>Incidenti: la stessa ricetta dà il piano che le <b>contiene</b> tutte e due. Parallele: \(v\times w=\zero\), quindi come seconda direzione uso \(P_s-P_r\).</div>`,
      disegna(P0) {
        const f = P0(3), g = spazio({ c: [6, 6.6], u: 1.6, L: 3.4 }); sfondo(g, P0(0) * .7); pi(g, P0(2)); g.piano([2, 7 / 3, 13 / 6], [v, w], C.ris, { al: f, l: 2.6, testo: 'σ', dove: [-.84, .8] }); rr(g, P0(0), { l: 3, verso: 1 }); ss(g, P0(0) * (1 - .4 * f));
        g.freccia(v, C.dato, { da: Cc, al: P0(0) * (1 - f), w: 4.4, testo: 'v', a: 'meta', dy: 22 }); const da = mix(som(P, w, .2), Cc, P0(1)); g.freccia(w, C.due, { da, al: P0(0) * (1 - f), w: 4.4, testo: 'w', dx: 6, dy: 4 }); g.freccia(n, C.base, { da: Cc, al: P0(1) * (1 - f), w: 4, testo: 'n', dx: 4 });
        pto(g, D, 'D', C.ris, f, { r: 7, dx: 18 }); g.seg(D, Q, C.ink, { al: P0(4), w: 2.4 }); testo('√6', g.p(mix(D, Q, .4)), C.ink, { al: P0(4), size: 22, dritto: true, dx: -22, dy: 4 }); g.seg(A, som(A, n, 7 / 9), C.ris, { al: P0(4), w: 3.6 }); testo('7/3', g.p(som(A, n, 5 / 9)), C.ris, { al: P0(4), size: 23, dritto: true, dx: 24, dy: 4 });
      }
    },

/* 16 */ {
      id: 'sghembe', titolo: 'Distanza fra due rette sghembe', dur: { 2: 1.8 }, ruota: { yaw: .05, pitch: .2 },
      html: String.raw`
<p data-s="0">Ora la domanda dell’inizio si risolve da sola. \(\dato r\) sta in \(\base\pi:\ x+2y+2z=4\), \(\due s\) sta nel piano parallelo \(x+2y+2z=13\). Le due rette sono chiuse in un <b>sandwich</b>: nessun segmento che le unisce può essere più corto dello spessore.</p>
<p data-s="1">Lo spessore è la distanza di un punto qualsiasi di \(\due s\) da \(\base\pi\): \[d(r,s)=d(P,\pi)=\frac{|13-4|}3=\ris3\]</p>
<p data-s="2">In una formula sola: \(13-4\) è \(n\cdot P-n\cdot C=n\cdot(P-C)\), e con \(n=v\times w\) questo è il <b>determinante</b> di prima. \[d(r,s)=\frac{|\det(v,w,P_s-P_r)|}{\lVert v\times w\rVert}=\frac{|${det([v, w, diff(P, Cc)])}|}3=\ris3\]</p>
<div class="box spiega" data-s="3"><span class="tag">La stessa formula con i volumi</span>\(|\det|\) è il volume del parallelepipedo di spigoli \(v,w,P_s-P_r\), \(\lVert v\times w\rVert\) è l’area della sua base. Volume diviso area di base \(=\) <b>altezza</b>, cioè lo spessore del sandwich.</div>
<div class="box att" data-s="4"><span class="tag">Quando la formula non si usa</span><ul><li><b>Parallele</b>: \(v\times w=\zero\) e viene \(\frac00\). Prendi un punto di una retta e calcola la distanza dall’altra: per \(r\) e la parallela per \(D\) è \(d(D,r)=\sqrt6\).</li><li><b>Incidenti</b>: il determinante è \(0\) e la distanza è \(0\), come deve essere.</li></ul></div>`,
      disegna(P0) {
        const f = P0(3), al = P0(0), z = P0(2), u = diff(P, Cc); sfondo(g, al * .5); pi(g, al, { testo: '4', dove: [-.8, -.86] }); g.piano(som([1, 1, .5], n), [v, w], C.muted, { al, l: 3, pieno: .1, testo: '13', dove: [-.8, -.86], colTesto: C.ink }); rr(g, al); ss(g, al);
        g.seg(P, H, C.ris, { al: P0(1) * (1 - .3 * f), w: 4 }); g.retto(H, n, v, C.ris, { al: P0(1), l: .34 }); testo('3', g.p(mix(P, H, .5)), C.ris, { al: P0(1), size: 26, dritto: true, dx: -16, dy: -6 });
        const c = (a, b, e) => som(som(som(Cc, v, a), w, b), u, e); [[[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]].forEach((F, i) => g.poligono(F.map(p => c(...p)), C.ris, { al: f * .8, pieno: i ? .07 : .25, w: 1.3 }));
        g.freccia(v, C.base, { da: Cc, al: z, w: 4, testo: 'v', a: 'meta', dy: 20 }); g.freccia(w, C.base, { da: Cc, al: z, w: 4, testo: 'w', dx: 4, dy: 8 }); g.freccia(u, C.ink, { da: Cc, al: z, w: 3 }); pto(g, Cc, 'P_r', C.dato, z, { dy: 24 }); pto(g, P, 'P_s', C.due, al, { r: 7 });
      }
    },

/* 17 */ {
      id: 'minima', titolo: 'I punti di minima distanza', stato: () => ({ t: 0.5, u: 0 }), azioni: { trova: st => { st.t = tm; st.u = um; } }, ruota: { yaw: .15, pitch: .25 },
      html: String.raw`
<p data-s="0">A volte la distanza non basta e chiedono <b>dove</b> si realizza. Prendo i punti generici, con due parametri diversi: \[\dato{Q_1}=(2+2t,\;1-t,\;0),\qquad\due{Q_2}=(1,\;3+u,\;3-u)\] Prova a mano a rendere il segmento più corto possibile.</p>
<div class="cursori" data-s="0"><label><span>\(t\)</span> <input type="range" data-st="t" min="-2" max="1" step="0.25"><output data-out="t"></output></label><label><span>\(u\)</span> <input type="range" data-st="u" min="-1" max="2" step="0.25"><output data-out="u"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span><br><span data-tex="o"></span></div>
<p data-s="1">Nel punto giusto \(Q_1-Q_2\) è perpendicolare a <b>tutte e due</b> le direzioni, quindi i due prodotti scalari qui sopra devono essere zero. \[Q_1-Q_2=(1+2t,\;-2-t-u,\;-3+u)\]</p>
<p data-s="2">\[\begin{aligned}(Q_1-Q_2)\cdot v&=4+5t+u=0\\ (Q_1-Q_2)\cdot w&=1-t-2u=0\end{aligned}\] Due equazioni e due incognite: \(t=-1\), \(u=1\).</p>
<div class="bottoni" data-s="2"><button class="btn sm" data-az="trova">Porta i punti lì</button></div>
<p data-s="3">\[\dato{Q_1=${vec(Q1)}},\qquad\due{Q_2=${vec(Q2)}}\] \(Q_1-Q_2=${vec(diff(Q1, Q2))}\), lungo \(\ris3\). Deve essere un multiplo di \(\base{n=(1,2,2)}\): lo è. La retta per i due punti è la <b>perpendicolare comune</b>.</p>
<div class="box esame" data-s="4"><span class="tag">Controllo incrociato</span>La lunghezza di \(Q_1-Q_2\) deve coincidere con la formula del determinante. Se ti chiedono sia la distanza sia i punti, fai <b>prima i punti</b>: la distanza viene gratis, e la formula resta come verifica.</div>`,
      uscite: st => { const e = diff(som(A, v, st.t), som(P, w, st.u)); return { m: String.raw`d(Q_1,Q_2)=${nt(lung(e))}`, o: String.raw`(Q_1-Q_2)\cdot v=${nt(sca(e, v))},\quad(Q_1-Q_2)\cdot w=${nt(sca(e, w))}` }; },
      disegna(P0, st) {
        const a = som(A, v, st.t), b = som(P, w, st.u), ok = Math.abs(st.t - tm) + Math.abs(st.u - um) < 1e-9, al = P0(0), f = P0(3); sfondo(g, al * .7); rr(g, al, { l: 4 }); ss(g, al, { l: 2.6 }); g.retta(mix(Q1, Q2, .5), n, C.ris, { al: f * .7, l: 2.8, w: 1.6, dash: [6, 6] });
        g.seg(Q1, Q2, C.ris, { al: f, w: 4 }); g.seg(a, b, ok ? C.ris : C.ink, { al: al * (ok ? 1 : 1 - .7 * f), w: 3.4 }); if (!(f > .5 && !ok)) testo(nc(lung(diff(a, b))), g.p(mix(a, b, .5)), ok ? C.ris : C.ink, { al, size: 24, dritto: true, dx: 28, dy: 6 });
        const nomi = f < .5 || ok; pto(g, a, nomi ? 'Q_1' : '', C.dato, al, { r: 7, dy: 22 }); pto(g, b, nomi ? 'Q_2' : '', C.due, al, { r: 7, dx: 16 }); if (!ok) { pto(g, Q1, 'Q_1', C.ris, f, { r: 7, dy: 22 }); pto(g, Q2, 'Q_2', C.ris, f, { r: 7, dx: 16 }); }
        g.retto(Q1, per(-1, v), n, C.ris, { al: Math.max(f, ok ? al : 0) }); g.retto(Q2, w, per(-1, n), C.ris, { al: Math.max(f, ok ? al : 0) });
      }
    },

/* 18 */ {
      id: 'esame', titolo: 'Un esercizio da appello, svolto', ruota: { yaw: -.25, pitch: .3 },
      html: String.raw`
<p data-s="0">\[\dato r=${aff(E.P, [E.v])},\qquad\due s:\ ${sist([[1, 0, -1, 3], [0, 1, 0, 2]])}\] Scrivere \(s\) in forma parametrica, dire come stanno \(r\) e \(s\), calcolarne la distanza e trovare il piano che contiene \(r\) ed è parallelo a \(s\).</p>
<p data-s="1"><b>Forma parametrica.</b> Con \(z=0\) trovo il punto \((3,2,0)\). Il sistema omogeneo \(x=z,\ y=0\) dà la direzione: \[\due s=${aff(E.Q, [E.w])}\]</p>
<p data-s="2"><b>Posizione.</b> \((1,2,1)\) e \((1,0,1)\) non sono proporzionali. \(P_r-P_s=${vec(E.d)}\) e \[\det${pm([E.v, E.w, E.d])}=${E.det}\ne0\] Le rette sono <b>sghembe</b>.</p>
<p data-s="3"><b>Distanza.</b> \(v\times w=${vec(E.n)}\), di norma \(\sqrt8=2\sqrt2\): \[d(r,s)=\frac{|${E.det}|}{2\sqrt2}=\ris{2\sqrt2}\]</p>
<p data-s="4"><b>Piano.</b> Normale \((2,0,-2)\), cioè \(\base{(1,0,-1)}\). Passaggio per \((1,0,2)\): \(1-2=-1\), quindi \[\base{x-z=-1}\]</p>
<div class="box esame" data-s="5"><span class="tag">Controlli da scrivere</span>Il punto generico di \(r\), \((1+t,\,2t,\,2+t)\), soddisfa \(x-z=-1\) per ogni \(t\): la retta è contenuta. Su \(s\) vale \(x-z=3\), quindi la distanza è \(\frac{|3-(-1)|}{\sqrt2}=2\sqrt2\). Torna con il determinante.</div>`,
      disegna(P0) {
        const s = spazio({ c: [5.6, 3.6], u: 1.6, L: 4 }), [a, b] = vicini(E.P, E.v, E.Q, E.w), X = som(E.P, E.v, a), Y = som(E.Q, E.w, b), al = P0(0); sfondo(s, al * .8, { l: 4 }); s.piano(X, [E.v, E.w], C.base, { al: P0(4), l: 2.5, testo: 'x − z = −1', dove: [-.45, .84], size: 21 });
        const cc = P0(1), m = 1 - P0(2); s.piano(som(E.Q, E.w, 1.4), [E.w, [0, 1, 0]], C.due, { al: al * m, l: 2.2, pieno: .1 }); s.piano(som(E.Q, E.w, 1.4), [E.w, [1, 0, -1]], C.due, { al: al * m, l: 2.2, pieno: .1 });
        s.retta(som(E.P, E.v, .7), E.v, C.dato, { al, l: 3.3, w: 3.2, testo: 'r' }); s.retta(som(E.Q, E.w, 1.4), E.w, C.due, { al, l: 3, w: 3.2, testo: 's' }); pto(s, E.P, 'P_r', C.dato, al, { dx: -20 }); pto(s, E.Q, 'P_s', C.due, cc, { dy: 22 }); s.freccia(E.w, C.base, { da: E.Q, al: cc, w: 4, testo: 'w', a: 'meta', dy: 6 }); s.freccia(E.v, C.base, { da: E.P, al: P0(2), w: 4, testo: 'v', a: 'meta' });
        s.seg(X, Y, C.ris, { al: P0(3), w: 4 }); testo('2√2', s.p(mix(X, Y, .5)), C.ris, { al: P0(3), size: 24, dritto: true, dy: -20 }); s.retto(X, E.v, diff(Y, X), C.ris, { al: P0(3) }); s.retto(Y, E.w, diff(X, Y), C.ris, { al: P0(3) });
      }
    },

/* 19 */ {
      id: 'laboratorio', titolo: 'Laboratorio: muovi la seconda retta', stato: () => ({ a: 0, b: 1, c: -1, p: 3 }), ruota: VISTA,
      html: String.raw`
<p data-s="0">\(\dato r=(0,2,0)+\langle(2,-1,0)\rangle\) è ferma. Di \(\due s=(p,1,1)+\langle(a,b,c)\rangle\) decidi tutto tu.</p>
<div class="cursori" data-s="0"><label><span>\(a\)</span> <input type="range" data-st="a" min="-2" max="2" step="1"><output data-out="a"></output></label><label><span>\(b\)</span> <input type="range" data-st="b" min="-2" max="2" step="1"><output data-out="b"></output></label><label><span>\(c\)</span> <input type="range" data-st="c" min="-2" max="2" step="1"><output data-out="c"></output></label><label><span>\(p\)</span> <input type="range" data-st="p" min="-3" max="3" step="1"><output data-out="p"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span><br><span data-out="frase"></span></div>
<div data-s="1"><p>Tre esperimenti:</p><ol>
<li>metti \(a=2\), \(b=-1\), \(c=0\): le rette diventano <b>parallele</b>, il prodotto vettoriale si annulla e la formula del determinante non serve più;</li>
<li>torna a \((0,1,-1)\) e porta \(p\) a \(0\): si <b>incontrano</b>;</li>
<li>muovi \(p\) senza toccare la direzione: la distanza cambia, ma la perpendicolare comune ha <b>sempre la stessa direzione</b>, quella di \(v\times w\).</li></ol></div>
<div class="box ricorda" data-s="2"><span class="tag">L’idea che resta</span>Tutte le distanze di questa lezione sono la lunghezza di un segmento perpendicolare a quello che c’è in gioco: al piano, alla retta, o a tutte e due le rette.</div>`,
      uscite: st => {
        const z = [st.a, st.b, st.c], S0 = [st.p, 1, 1]; if (!lung(z)) return { m: String.raw`w=\zero`, frase: 'Il vettore nullo non è una direzione: s non è una retta.' }; const x = cross(v, z), e = diff(S0, Cc);
        if (!lung(x)) { const dd = lung(cross(e, v)) / lung(v); return { m: String.raw`v\times w=\zero`, frase: 'Parallele. Distanza ' + nc(dd) + ', calcolata da un punto.' }; }
        const q0 = det([v, z, e]); return { m: String.raw`\det=${q0},\quad v\times w=${vec(x)}`, frase: q0 ? 'Sghembe. Distanza ' + Math.abs(q0) + ' / ' + txt(lung(x)) + (lung(x) % 1 ? ' ≈ ' + nc(Math.abs(q0) / lung(x)) : ' = ' + txt(Math.abs(q0) / lung(x))) + '.' : 'Incidenti. Distanza 0.' };
      },
      disegna(P0, st) {
        const z = [st.a, st.b, st.c], S0 = [st.p, 1, 1], al = P0(0); sfondo(g, al * .8); rr(g, al, { l: 4.2 }); pto(g, S0, 'P_s', C.due, al, { r: 6, dx: 18 }); if (!lung(z)) return; g.retta(S0, z, C.due, { al, l: 3.4, w: 3.2, testo: 's' });
        const x = cross(v, z), par = !lung(x), c = par ? [sca(diff(S0, A), v) / 5, 0] : vicini(A, v, S0, z), a = som(A, v, c[0]), b = som(S0, z, c[1]), dd = lung(diff(a, b));
        if (dd > .01) { g.seg(a, b, C.ris, { al, w: 4 }); g.punto(a, C.ris, { al }); g.punto(b, C.ris, { al }); testo(nc(dd), g.p(mix(a, b, .5)), C.ris, { al, size: 24, dritto: true, dx: 30, dy: 4 }); } else pto(g, a, 'r ∩ s', C.ris, al, { r: 7, dy: 24 });
        didascalia(par ? 'parallele' : dd > .01 ? 'sghembe' : 'incidenti', al);
      }
    },

/* 20 */ {
      id: 'ricetta', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0">Prima di ogni conto porto tutto in forma comoda: rette come <b>punto più direzione</b>, piani come <b>equazione</b>, da cui leggo la normale.</p>
<p data-s="1"><b>Due rette.</b> Direzioni proporzionali? Se sì sono parallele (o coincidenti) e la distanza è quella di un punto dall’altra retta.</p>
<p data-s="2">Se no, calcolo \(\det(v,w,P_s-P_r)\). Zero: incidenti. Diverso da zero: sghembe, e lo stesso numero diviso \(\lVert v\times w\rVert\) è la distanza.</p>
<p data-s="3"><b>Retta e piano.</b> \(v\cdot n\ne0\): incidenti. \(v\cdot n=0\): controllo un punto; se non sta nel piano la distanza è quella del punto dal piano.</p>
<p data-s="4"><b>“Trova il punto…”</b> Scrivo il punto generico con un parametro e impongo la condizione: stare nel piano, essere perpendicolare alla retta, essere perpendicolare a tutte e due.</p>
<div class="box esame" data-s="5"><span class="tag">Che cosa scrivere sul foglio</span>Ogni volta la condizione <b>in parole</b> prima del conto: “\(P-Q\) deve essere ortogonale a \(v\)”. E alla fine un controllo: il punto trovato sostituito nelle equazioni di partenza.</div>`,
      disegna(P0) {
        const box = (x, y, t, c, al, l = 3.4, s2) => { rett(x - l / 2, y - .72, l, 1.44, c, { al, pieno: .14, r: .28 }); testo(t, [x, y + (s2 ? .27 : 0)], c, { ui: true, size: 20, al }); if (s2) testo(s2, [x, y - .32], C.ink, { ui: true, size: 18, al }); }, fr0 = (a, b, t, al, dx) => { freccia(a, b, C.muted, { al, w: 2.2 }); testo(t, [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2], C.muted, { ui: true, size: 18, al }); };
        box(8, 12.6, 'v e w proporzionali?', C.ink, P0(1), 5.6); fr0([6, 11.8], [3.6, 10.6], 'sì', P0(1), -.55); box(3, 9.8, 'parallele', C.dato, P0(1), 4.6, 'punto–retta'); fr0([10, 11.8], [11.4, 10.6], 'no', P0(2), .65); box(11.6, 9.8, 'det = 0?', C.ink, P0(2), 3.6);
        fr0([10.6, 9], [9.2, 7.8], 'sì', P0(2), -.55); box(8.4, 7, 'incidenti', C.ris, P0(2), 3.8, 'distanza 0'); fr0([12.4, 9], [13, 7.8], 'no', P0(2), .6); box(13.2, 7, 'sghembe', C.due, P0(2), 4.3, '|det| / ‖v × w‖');
        const z = P0(3); seg([.8, 5.6], [15.2, 5.6], C.linea, { al: z }); testo('retta e piano', [2.9, 4.2], C.muted, { ui: true, size: 20, al: z }); box(8, 4.2, 'v · n = 0?', C.ink, z, 4.4); freccia([10.3, 4.2], [11, 4.2], C.muted, { al: z, w: 2.2 }); testo('no', [10.65, 4.75], C.muted, { ui: true, size: 18, al: z }); box(13.1, 4.2, 'incidenti', C.ris, z, 4, 'un punto');
        fr0([8, 3.4], [8, 2.4], 'sì', z, .5); box(8, 1.6, 'punto nel piano?', C.ink, z, 4.4); freccia([10.3, 1.6], [11, 1.6], C.muted, { al: z, w: 2.2 }); testo('no', [10.65, 2.15], C.muted, { ui: true, size: 18, al: z }); box(13.1, 1.6, 'parallele', C.dato, z, 4, 'punto–piano'); freccia([5.7, 1.6], [5, 1.6], C.muted, { al: z, w: 2.2 }); testo('sì', [5.35, 2.15], C.muted, { ui: true, size: 18, al: z }); box(2.9, 1.6, 'contenuta', C.dato, z, 4, 'distanza 0');
      }
    },

/* 21 */ {
      id: 'prova', titolo: 'Mettiti alla prova', ruota: VISTA,
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> Piano \(3x-z=5\) e retta \((0,0,0)+\langle(1,0,3)\rangle\). Come stanno?</p>
<button data-r="no">Perpendicolari</button><button data-r="si">Parallele, senza punti in comune</button><button data-r="no">Incidenti in un punto</button></div>
<p data-s="1">La normale è \((3,0,-1)\) e \(v\cdot n=3-3=0\): la direzione sta nella giacitura. L’origine dà \(0\ne5\), quindi la retta non tocca il piano.</p>
<div class="domanda" data-s="1"><p><b>2.</b> Per due rette trovi \(\det(v,w,P_s-P_r)=0\). Che cosa puoi concludere?</p>
<button data-r="no">Sono incidenti</button><button data-r="no">Sono sghembe</button><button data-r="si">Stanno in uno stesso piano: incidenti oppure parallele</button></div>
<p data-s="2">Il determinante è zero anche quando \(v\) e \(w\) sono proporzionali. Per questo le direzioni si confrontano <b>prima</b>.</p>
<div class="domanda" data-s="2"><p><b>3.</b> Quanto dista \((1,1,1)\) dal piano \(2x-y+2z=6\)?</p>
<button data-r="no">\(3\)</button><button data-r="si">\(1\)</button><button data-r="no">\(\frac13\)</button></div>
<p data-s="3">\(|2-1+2-6|=3\), diviso \(\sqrt{4+1+4}=3\). \(3\) dimentica la norma, \(\frac13\) divide per \(n\cdot n=9\) senza la radice.</p>
<div class="domanda" data-s="3"><p><b>4.</b> Che direzione ha la retta \(\begin{cases}x+y=2\\z=1\end{cases}\) ?</p>
<button data-r="no">\((1,1,0)\)</button><button data-r="no">\((1,1,1)\)</button><button data-r="si">\((1,-1,0)\)</button></div>
<p data-s="4">Risolve il sistema omogeneo \(x+y=0\), \(z=0\). \((1,1,0)\) è una <b>normale</b>: i coefficienti dicono che cosa è perpendicolare, non dove va la retta.</p>`,
      disegna(P0) {
        const f = P0(3) > .5 ? 3 : P0(2) > .5 ? 2 : P0(1) > .5 ? 1 : 0, a = f ? clamp(P0(f) * 2 - 1) : P0(0), s = spazio({ c: [7.4, 5], u: 1.6, L: 3.8 }); sfondo(s, a * .8);
        if (f === 0) { s.piano([5 / 3, .8, 0], { n: [3, 0, -1] }, C.base, { al: a, l: 2.6, testo: '3x − z = 5', dove: [.7, .84] }); s.retta([0, 0, 0], [1, 0, 3], C.dato, { al: a, l: 3.6, testo: 'r' }); }
        if (f === 1) { s.piano([1, 1, .5], [v, w], C.muted, { al: a, l: 3, pieno: .1 }); s.retta([1, 1.5, 0], v, C.dato, { al: a, l: 3, testo: '?' }); s.retta([0, 1, 1], w, C.due, { al: a * (1 - P0(2)), l: 2.8, testo: '?' }); s.retta([1, .2, 1.3], v, C.due, { al: a * (1 - P0(2)), l: 2.6, dash: [8, 6], testo: '?' }); }
        if (f === 2) { const X = [1, 1, 1], N = [2, -1, 2], F = piede(X, N, 6), al3 = a * (1 - P0(3)); s.piano(F, { n: N }, C.base, { al: al3, l: 2.5, testo: '2x − y + 2z = 6', dove: [-.4, .86], size: 21 }); s.seg(X, F, C.ris, { al: al3, w: 4 }); pto(s, X, '(1, 1, 1)', C.due, al3, { dy: 22 }); testo('?', s.p(mix(X, F, .5)), C.ris, { al: al3, size: 26, dx: -14, dy: -10 }); }
        if (f === 3) { s.piano([1, 1, 1], { n: [1, 1, 0] }, C.base, { al: a, l: 2.2, testo: 'x + y = 2', dove: [.4, .84], size: 21 }); s.piano([1, 1, 1], { n: [0, 0, 1] }, C.due, { al: a, l: 2.2, testo: 'z = 1', dove: [-.8, .6], size: 21 }); s.retta([1, 1, 1], [1, -1, 0], C.dato, { al: a, l: 2.9, w: 3.4 }); s.freccia([1, -1, 0], C.ris, { da: [1, 1, 1], al: P0(4), w: 4.4, testo: '(1, −1, 0)', dy: 18 }); }
      }
    },

/* 22 */ {
      id: 'fine', titolo: 'In tre righe', ruota: { yaw: .1, pitch: .24 },
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Retta: punto più direzione. Piano: \(n\cdot X=d\), e la normale si trova con \(v\times w\).</li>
<li>Posizione: prima si confrontano le direzioni, poi un punto. Per due rette non parallele decide \(\det(v,w,P_s-P_r)\).</li>
<li>Distanza: si cerca il segmento perpendicolare. Punto–piano \(\frac{|n\cdot P-d|}{\lVert n\rVert}\), rette sghembe \(\frac{|\det|}{\lVert v\times w\rVert}\).</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="aff-retta,aff-piano,aff-posizione,aff-punto-retta,aff-piano-parallelo,aff-proiezione,aff-parametri,aff-asse,aff-minima"></div>`,
      disegna(P0, st, t) {
        const al = P0(0), z = .5 + .5 * Math.cos(t * .6), a = som(A, v, mix(tm, .6, z)), b = som(P, w, mix(um, -.7, z)), e = lung(diff(a, b)), ok = e < 3.02; sfondo(g, al * .6); pi(g, al * .8); g.piano(som([1, 1, .5], n), [v, w], C.muted, { al: al * .7, l: 3, pieno: .08 }); rr(g, al); ss(g, al);
        g.seg(Q1, Q2, C.ris, { al: al * .5, w: 2, dash: [6, 6] }); g.seg(a, b, ok ? C.ris : C.ink, { al, w: 3.6 }); g.punto(a, C.dato, { al, r: 6 }); g.punto(b, C.due, { al, r: 6 }); testo(nc(e), g.p(mix(a, b, .5)), ok ? C.ris : C.ink, { al, size: 24, dritto: true, dx: 30, dy: 6 });
      }, vivo: true
    }
    ]
  });
}
