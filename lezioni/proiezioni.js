/* Lezione: proiezioni e simmetrie (capitolo 25 degli appunti). */
{
  const { C, mix, sp, clamp, seg, rett, punto, cerchio, freccia, testo, scritta, didascalia, piano, spazio, matrice, aggancia, som, per, app, lung } = M;
  const { pm, col, vec, mul, inv, T, det, diag, pol } = G;

  /* esempio guida: U = <(1,1)>, W = <(1,0)>, v = (-1,2) = 2(1,1) - 3(1,0) */
  const I2 = [[1, 0], [0, 1]], u1 = [1, 1], w1 = [1, 0], v = [-1, 2], O2 = [0, 0];
  const scomponi = (v, a, b) => { const k = app(inv(T([a, b])), v); return { k, u: per(k[0], a), w: per(k[1], b) }; };
  const matP = (a, b) => { const Q = T([a, b]); return mul(mul(Q, diag([1, 0])), inv(Q)); }, matS = A => A.map((R, i) => R.map((x, j) => 2 * x - (i === j)));
  const P = T([u1, w1]), Pi = inv(P), D = diag([1, 0]), A = matP(u1, w1), S = matS(A), { u, w } = scomponi(v, u1, w1), sv = som(u, w, -1), cB = app(Pi, v);
  /* esempio nello spazio: U = <(1,0,1), (0,1,1)>, W = <(1,1,1)> */
  const a1 = [1, 0, 1], a2 = [0, 1, 1], ta = [1, 1, 1], H = T([a1, a2, ta]), Hi = inv(H), D3 = diag([1, 1, 0]), HD = mul(H, D3), A3 = mul(HD, Hi), S3 = matS(A3), v3 = [0, 2, 1], c3 = app(Hi, v3), p3 = app(A3, v3), s3 = app(S3, v3);
  /* matrici da riconoscere */
  const RA = [[2, -2], [1, -1]], RS = matS(RA);

  const pl = piano({ u: 1.3, c: [1.2, 1] }), num = x => String(+x.toFixed(2)).replace('-', '−').replace('.', ','), gradi = a => a * Math.PI / 180;
  const oltre = (v, k = 13) => { const l = Math.hypot(...v) || 1; return { dx: k * v[0] / l, dy: -k * v[1] / l }; };
  const rette = (al, a = u1, b = w1, o = {}) => { pl.retta(O2, a, C.dato, { al, w: 2.8, testo: 'U', lato: -1, ...o.u }); pl.retta(O2, b, C.due, { al, w: 2.8, testo: 'W', lato: -1, ...o.w }); };
  const griglia = (M0, al) => { pl.griglia(M0, { al, col: C.muted }); for (let i = -2; i <= 4; i++) for (let j = -2; j <= 4; j++) pl.punto(app(M0, [i, j]), C.ink, { al: al * .75, r: 3.6 }); };
  const raggio = (a, b, k, al) => pl.seg(a, mix(a, b, k), C.due, { al, dash: [7, 6], w: 2.4 });

  LEZIONE({
    id: 'proiezioni', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Un’ombra e uno specchio', dur: { 1: 1.6, 2: 1.6 },
      html: String.raw`
<p class="lead" data-s="0">Due funzioni lineari molto speciali. Per costruirle servono due sottospazi: qui la retta \(\dato U\) e la direzione \(\due W\).</p>
<p data-s="1">La <b>proiezione</b> fa scivolare \(v\) lungo la direzione \(\due W\) finché non tocca \(\dato U\). Il punto d’arrivo è \(\ris{\pi(v)}\).</p>
<p data-s="2">La <b>simmetria</b> non si ferma: attraversa \(\dato U\) e prosegue di altrettanto, fino a \(\ris{\sigma(v)}\).</p>
<div data-s="3"><p>Alla fine saprai:</p><ul>
<li>scomporre un vettore in una parte in \(U\) e una in \(W\);</li>
<li>scrivere la matrice di \(\pi\) e di \(\sigma\) nella base canonica, in due modi;</li>
<li>dire subito chi sono nucleo e immagine;</li>
<li>riconoscere una proiezione o una simmetria guardando la sua matrice.</li></ul></div>`,
      disegna(P0) {
        pl.fondo({ al: P0(0) }); rette(P0(0)); raggio(v, u, P0(1), P0(1)); raggio(u, sv, P0(2), P0(2));
        pl.freccia(mix(v, u, P0(1)), C.ris, { al: P0(1), w: 4, testo: P0(1) > .8 ? 'π(v)' : '', dy: -8 }); pl.freccia(mix(u, sv, P0(2)), C.ris, { al: P0(2), w: 3, testo: P0(2) > .8 ? 'σ(v)' : '' }); pl.freccia(v, C.ink, { al: P0(0), testo: 'v' });
      }
    },

/* 2 */ {
      id: 'ombra', titolo: 'L’idea: un’ombra', stato: () => ({ a: null }), dur: { 2: 2, 3: 2 },
      html: String.raw`
<p data-s="0">Pensa a un’asta piantata su un pendio. L’asta è \(v\), il pendio è la retta \(\dato U\).</p>
<p data-s="1">Il sole manda raggi tutti <b>paralleli</b> fra loro. Quello che passa per la punta dell’asta tocca il pendio in un punto: lì finisce l’ombra.</p>
<p data-s="2">Se il sole si sposta, l’asta e il pendio restano gli stessi, ma l’ombra cambia.</p>
<p data-s="3">Quindi per parlare di un’ombra servono <b>due</b> informazioni: <b>dove cade</b>, \(\dato U\), e <b>da che direzione</b> arriva la luce, \(\due W\). Trascina il sole.</p>
<div class="box att" data-s="4"><span class="tag">Non è per forza perpendicolare</span>I raggi perpendicolari al pendio sono solo un caso particolare, la proiezione <b>ortogonale</b>. In generale \(W\) può avere qualsiasi direzione, tranne quella di \(U\): con i raggi paralleli al pendio l’ombra non cade da nessuna parte.</div>`,
      maniglie: (P0, st) => { const a = st.a ?? mix(mix(180, 90, P0(2)), 135, P0(3)), d = [Math.cos(gradi(a)), Math.sin(gradi(a))]; return P0(1) > .5 ? [{ p: pl.p(som(v, d, 3)), col: C.base, muovi: q => { const z = som(pl.inv(q), v, -1); let g = Math.atan2(z[1], z[0]) * 180 / Math.PI; if (g < -90) g += 360; st.a = clamp(g, 65, 205); } }] : []; },
      disegna(P0, st) {
        const a = st.a ?? mix(mix(180, 90, P0(2)), 135, P0(3)), d = [Math.cos(gradi(a)), Math.sin(gradi(a))], t = 3 / (d[1] - d[0]), o = som(v, d, -t), k = P0(1); pl.fondo({ al: P0(0) * .7 });
        for (let i = -5; i <= 6; i++) { const b = [i * 1.1, i * 1.1]; pl.seg(b, som(b, d, 14), C.due, { al: k * .22, w: 1.4 }); }
        pl.retta(O2, u1, C.dato, { al: P0(0), w: 3.4, testo: 'U (pendio)', lato: -1, dx: 18, dy: 8 }); const sole = som(v, d, 3); pl.seg(sole, mix(sole, o, k), C.due, { al: k, w: 2.6, dash: [7, 6] });
        cerchio(pl.p(sole), .5, C.base, { al: k, pieno: .55 }); pl.freccia(o, C.ris, { al: sp(P0.lin(1), .6, 1), w: 4.4, testo: 'ombra', dx: 34, dy: 26, size: 24 }); pl.freccia(v, C.ink, { al: P0(0), testo: 'v (asta)', dx: -46, dy: 34 });
        if (k > .5) didascalia(Math.abs(a - 135) < 2 ? 'raggi perpendicolari a U' : 'raggi obliqui', k);
      }
    },

/* 3 */ {
      id: 'somma', titolo: 'L’ingrediente: la somma diretta', stato: () => ({ v: [-1, 2] }),
      html: String.raw`
<p data-s="0">L’esempio che ci accompagna: \[\dato U=\langle(1,1)\rangle,\qquad\due W=\langle(1,0)\rangle\] Voglio scrivere \(v\) come somma di un pezzo in \(U\) e uno in \(W\).</p>
<p data-s="1">Dalla punta di \(v\) traccio la parallela a \(\due W\): dove incontra \(U\) c’è il pezzo \(\dato u\). Quello che manca è \(\due w=v-u\). Trascina \(v\).</p>
<div class="uscita" data-s="1"><span data-tex="s"></span></div>
<p data-s="2">Con i conti: cerco \(\alpha\) e \(\beta\) con \[\alpha\,\dato{(1,1)}+\beta\,\due{(1,0)}=(-1,2)\] La seconda componente dà \(\alpha=2\), la prima \(\beta=-3\).</p>
<div class="box def" data-s="3"><span class="tag">Somma diretta</span>\(V=U\oplus W\) vuol dire \(U+W=V\) e \(U\cap W=\{\zero\}\). La prima condizione dice che la scomposizione <b>esiste</b>, la seconda che è <b>unica</b>. In pratica: una base di \(U\) e una di \(W\), messe insieme, formano una base di \(V\).</div>
<div class="box spiega" data-s="4"><span class="tag">Perché è unica</span>Se \(v=u+w=u'+w'\), allora \[u-u'=w'-w\] A sinistra c’è un vettore di \(U\), a destra uno di \(W\): è lo stesso vettore, quindi sta in \(U\cap W=\{\zero\}\). Allora \(u=u'\) e \(w=w'\).</div>`,
      uscite: st => { const q = scomponi(st.v, u1, w1); return { s: String.raw`${vec(st.v)}=\dato{${vec(q.u)}}+\due{${vec(q.w)}}` }; },
      maniglie: (P0, st) => P0(1) > .5 ? [{ p: pl.p(st.v), col: C.ink, muovi: q => { const z = aggancia(pl.inv(q)); st.v = [clamp(z[0], -4, 6), clamp(z[1], -3, 5)]; } }] : [],
      disegna(P0, st) {
        const x = st.v, q = scomponi(x, u1, w1), l = P0.lin(1), a = sp(l, 0, .5), b = sp(l, .4, .9), z = P0(2) * (1 - P0(3)); pl.fondo({ al: P0(0) }); rette(P0(0));
        for (let i = 1; i <= Math.abs(q.k[0]); i++) pl.punto(per(i * Math.sign(q.k[0]), u1), C.dato, { al: z, r: 6 }); for (let i = 1; i <= Math.abs(q.k[1]); i++) pl.punto(som(q.u, w1, i * Math.sign(q.k[1])), C.due, { al: z, r: 6 });
        raggio(x, q.u, a, P0(1) * .7); pl.freccia(q.u, C.dato, { al: b, testo: 'u', w: 4, dy: 24, dx: 6 }); pl.freccia(q.w, C.due, { da: q.u, al: b, testo: 'w', a: 'meta', w: 3.4, libera: true, dy: -6 }); pl.freccia(x, C.ink, { al: P0(0), testo: 'v', ...oltre(x) });
      }
    },

/* 4 */ {
      id: 'proiezione', titolo: 'La proiezione: nucleo e immagine', dur: { 2: 2.2 },
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Proiezione su U parallelamente a W</span>Se \(V=U\oplus W\), \[\pi_{U,W}:V\to V,\qquad v=\dato u+\due w\;\longmapsto\;\dato u\] Tengo il pezzo in \(U\) e butto quello in \(W\).</div>
<p data-s="1">Per \(v=(-1,2)=\dato{(2,2)}+\due{(-3,0)}\) ottengo \(\ris{\pi(v)}=(2,2)\).</p>
<p data-s="2">Ora la applico a tutto il piano: ogni punto scivola lungo \(W\) e tutto si schiaccia su \(U\). Chi sta già in \(U\) non si muove, perché \(u=u+\zero\). Quindi \[\Im(\pi)=\dato U\]</p>
<p data-s="3">Finiscono in \(\zero\) i vettori che non hanno pezzo in \(U\), cioè quelli di \(W\): \[\Ker(\pi)=\due W\] Controllo con il teorema del rango: \(1+1=2\).</p>
<div class="box spiega" data-s="4"><span class="tag">Perché è lineare</span>Se \(v=u+w\) e \(v'=u'+w'\), allora \[v+v'=(u+u')+(w+w')\] con \(u+u'\in U\) e \(w+w'\in W\). La scomposizione è unica, quindi è <b>questa</b>, e \(\pi(v+v')=u+u'=\pi(v)+\pi(v')\). Allo stesso modo \(\lambda v=\lambda u+\lambda w\) dà \(\pi(\lambda v)=\lambda\,\pi(v)\).</div>`,
      disegna(P0) {
        const q = P0(2), M0 = mix(I2, A, q), k = P0(3); pl.fondo({ al: P0(0) * .7 }); griglia(M0, q > 0 ? clamp(q * 5) * .9 : 0); rette(P0(0));
        pl.retta(O2, u1, C.dato, { al: q * .3, w: 11 }); pl.retta(O2, w1, C.due, { al: k * .3, w: 11 }); testo('Im(π) = U', pl.p([3.2, 4.4]), C.dato, { al: q, size: 24 }); testo('Ker(π) = W', pl.p([4.8, -.7]), C.due, { al: k, size: 24 });
        [-3, -2, -1, 1, 2, 3].forEach(i => { pl.punto([i, 0], C.due, { al: k, r: 6 }); if (k > 0 && k < 1) pl.punto([i * (1 - k), 0], C.due, { al: k, r: 6 }); }); pl.punto(O2, C.due, { al: k, r: 9 });
        raggio(v, u, P0(1), P0(1)); pl.freccia(mix(v, u, P0(1)), C.ris, { al: P0(1), w: 4.2, testo: 'π(v)', dx: 26, dy: 16 }); pl.freccia(v, C.ink, { al: P0(0), testo: 'v' });
      }
    },

/* 5 */ {
      id: 'quadrato', titolo: 'Proiettare due volte', dur: { 1: 1.8, 5: 1.8 },
      html: String.raw`
<p data-s="0">Che cosa succede se proietto un vettore già proiettato?</p>
<p data-s="1">La prima volta \(v\) va in \(\ris{\pi(v)}\), che sta in \(U\).</p>
<p data-s="2">La seconda volta <b>non succede niente</b>: i vettori di \(U\) restano fermi. L’ombra di un’ombra è l’ombra stessa: \[\pi\circ\pi=\pi\]</p>
<div class="box def" data-s="3"><span class="tag">È la carta d’identità delle proiezioni</span>Se \(f:V\to V\) è lineare e \(f\circ f=f\), allora \(f\) è una proiezione: quella su \(\Im(f)\) parallelamente a \(\Ker(f)\).</div>
<div class="box spiega" data-s="4"><span class="tag">Dimostrazione</span>Scrivo \(v=f(v)+\big(v-f(v)\big)\). Il primo pezzo sta in \(\Im(f)\). Il secondo sta nel nucleo: \[f\big(v-f(v)\big)=f(v)-f(f(v))=\zero\] Quindi \(V=\Im(f)+\Ker(f)\). La somma è diretta: se \(z=f(x)\) e \(f(z)=\zero\), allora \(z=f(x)=f(f(x))=f(z)=\zero\). Il pezzo che \(f\) conserva è \(f(v)\), cioè quello in \(\Im(f)\). \(\square\)</div>
<p data-s="5">Schiacciare su una retta non basta. \(f(x,y)=(y,0)\) manda \(e_2\) in \(e_1\), ma poi \(e_1\) in \(\zero\): la seconda volta si muove ancora, quindi <b>non</b> è una proiezione.</p>`,
      disegna(P0) {
        const k = P0(1), e = 1 - P0(5), q = P0(2), n = P0(3) * e, f = 1 - e; pl.fondo({ al: P0(0) * .7 }); griglia(mix(I2, A, k), .6 * P0(0) * e); rette(P0(0) * e, u1, w1, { u: { testo: n > .5 ? '' : 'U' }, w: { testo: n > .5 ? '' : 'W' } });
        testo('Im(f)', pl.p([3.9, 4.9]), C.dato, { al: n, size: 24 }); testo('Ker(f)', pl.p([5.4, -.6]), C.due, { al: n, size: 24 });
        raggio(v, u, k, k * (1 - n) * e); pl.freccia(per(-1, som(u, v, -1)), C.due, { da: u, al: n, w: 3.4, testo: 'v − f(v)', a: 'meta', libera: true, dy: -8 }); pl.freccia(mix(v, u, k), C.ris, { al: k * e, w: 4.2, testo: n > .5 ? 'f(v)' : q > .5 ? 'π(π(v)) = π(v)' : 'π(v)', dx: q > .5 && n < .5 ? 66 : 26, dy: 14 }); pl.freccia(v, C.ink, { al: P0(0) * e, testo: 'v' });
        if (q > 0 && q < 1) { cerchio(pl.p(u), .3 + 1.2 * q, C.ris, { al: 1 - q, w: 3 }); }
        const g = sp(P0.lin(5), .3, 1); griglia(mix(I2, [[0, 1], [0, 0]], g), .5 * f); pl.freccia([0, 2], C.base, { al: f, testo: 'a' }); pl.freccia(mix([0, 2], [2, 0], g), C.ris, { al: g, testo: 'f(a)', dy: 24, w: 4 }); pl.punto(O2, C.errore, { al: g, r: 9, testo: 'f(f(a)) = 0', dx: -66, dy: 24 }); if (f > .5) didascalia(['f(x, y) = (y, 0)', 'a = (0, 2) → (2, 0) → (0, 0)'], f);
      }
    },

/* 6 */ {
      id: 'base', titolo: 'La matrice nella base giusta', dur: { 2: 1.8 },
      html: String.raw`
<p data-s="0">La matrice ha in colonna le immagini dei vettori della base. Scelgo una base <b>fatta apposta</b>: prima un vettore di \(U\), poi uno di \(W\), \[B=\big(\dato{u_1}=(1,1),\;\due{w_1}=(1,0)\big)\]</p>
<p data-s="1">Con questi passi \(v=2\,\dato{u_1}-3\,\due{w_1}\): le sue coordinate in \(B\) sono \((2,-3)\).</p>
<p data-s="2">Proietto: \(\pi(u_1)=u_1\) e \(\pi(w_1)=\zero\). In coordinate le colonne sono \((1,0)\) e \((0,0)\): \[D=${pm(D)}\] La seconda coordinata si <b>cancella</b>: \((2,-3)\mapsto(2,0)\).</p>
<div class="box ricorda" data-s="3"><span class="tag">In generale</span>Base adattata: prima una base di \(U\) (\(r\) vettori), poi una di \(W\) (\(s\) vettori). La matrice della proiezione è \[D=\mathrm{Diag}(\underbrace{1,\dots,1}_{r},\underbrace{0,\dots,0}_{s})\]</div>
<div class="box spiega" data-s="4"><span class="tag">Due controlli gratis</span>Cambiando base la traccia non cambia, quindi per ogni matrice di \(\pi\) \[\tr=r=\dim U\] E se \(W\ne\{\zero\}\) il determinante è \(0\): da una proiezione non si torna indietro.</div>`,
      disegna(P0) {
        const g = piano({ in: [.4, .4, 9.6, 13.2], u: 1.22, c: [.7, 1] }), q = P0(2), M0 = mul(P, [[1, 0], [0, 1 - q]]), k = P0(1); g.fondo({ al: P0(0) }); g.griglia(M0, { al: P0(0) * .8, col: C.base }); g.retta(O2, u1, C.dato, { al: P0(0) * .9, w: 2.4, testo: 'U', lato: -1 }); g.retta(O2, w1, C.due, { al: P0(0) * .9, w: 2.4, testo: 'W', lato: -1 });
        [0, 1].forEach(i => g.freccia(u1, C.dato, { da: per(i, u1), al: k * .8, w: 2.6, dash: [7, 6], libera: true })); const p0 = app(M0, [2, 0]), wi = app(M0, [0, -1]); [0, 1, 2].forEach(i => g.freccia(wi, C.due, { da: som(p0, wi, i), al: k * (1 - q), w: 2.6, dash: [7, 6], libera: true }));
        g.freccia(app(M0, [2, -3]), q > .5 ? C.ris : C.ink, { al: P0(0), testo: q > .5 ? 'π(v)' : 'v', w: 3.8, dx: q > .5 ? 26 : 0, dy: q > .5 ? 12 : 0 }); g.freccia(u1, C.dato, { al: P0(0), testo: 'u_1', w: 4.2, dy: 28, dx: 10 }); if (q < .9) g.freccia(app(M0, [0, 1]), C.due, { al: P0(0) * (1 - q), testo: 'w_1', w: 4.2, dy: 26, dx: -10 });
        const o = { size: 28, cw: 1.1, rh: 1.05 }; matrice([['2'], [q > .5 ? '0' : '−3']], [13.4, 10.4], { ...o, al: k, col: i => i ? C.due : C.dato }); testo(q > .5 ? 'π(v) in B' : 'v in B', [13.4, 12], C.muted, { ui: true, size: 19, al: k }); const Q = matrice(D, [13.7, 5.2], { ...o, size: 32, cw: 1.3, rh: 1.2, al: q, nome: 'D =', col: (i, j) => j ? C.due : C.dato }); testo('π(u_1)', [Q.cella(0, 0)[0] - .1, Q.y1 + .5], C.dato, { size: 20, al: q }); testo('π(w_1)', [Q.cella(0, 1)[0] + .2, Q.y1 + .5], C.due, { size: 20, al: q });
      }
    },

/* 7 */ {
      id: 'canonica', titolo: 'Dalla base giusta alla canonica', dur: { 1: 1.5, 2: 1.5, 3: 1.5 },
      html: String.raw`
<p data-s="0">Il testo dell’esercizio vuole la matrice nella base <b>canonica</b>. So proiettare solo in coordinate \(B\), quindi faccio un viaggio: traduco, proietto, ritraduco. \(P\) ha in colonna i vettori di \(B\): \[P=${pm(P)},\qquad P^{-1}=${pm(Pi)}\]</p>
<p data-s="1"><b>\(P^{-1}\)</b> traduce \(v=(-1,2)\) in coordinate \(B\): \((2,-3)\).</p>
<p data-s="2"><b>\(D\)</b> cancella la coordinata lungo \(W\): \((2,0)\).</p>
<p data-s="3"><b>\(P\)</b> torna alla canonica: \(2\,(1,1)+0\,(1,0)=(2,2)\).</p>
<div class="box def" data-s="4"><span class="tag">La formula</span>\[A=P\,D\,P^{-1}\] Si legge da destra. Qui \[A=${pm(mul(P, D))}${pm(Pi)}=${pm(A)}\] cioè \(\pi(x,y)=(y,y)\).</div>
<div class="box att" data-s="5"><span class="tag">Perché non P⁻¹DP</span>Nella lezione sul cambio di base partivo dalla canonica e volevo la matrice nella base nuova: \(A'=P^{-1}AP\). Qui è il <b>contrario</b>: conosco quella nella base nuova, \(D=P^{-1}AP\), e ricavo \(A=PDP^{-1}\).</div>`,
      disegna(P0) {
        const Z = { a: [3.6, 10.4], b: [3.6, 3.6], c: [12.4, 3.6], d: [12.4, 10.4] }, o = { size: 30, cw: 1.2, rh: 1.1 }, al = P0(0);
        const nodo = (p, x, c, a, t, sotto) => { rett(p[0] - 1.35, p[1] - 1.45, 2.7, 2.9, c, { al: a, pieno: .1, r: .3 }); matrice(col0(x), p, { ...o, al: a, col: () => c }); testo(t, [p[0], p[1] + (sotto ? -1.95 : 1.95)], c, { ui: true, size: 19, al: a }); }, col0 = x => x.map(y => [y]);
        nodo(Z.a, v, C.dato, al, 'v, canonica'); nodo(Z.b, cB, C.base, P0(1), 'v, in B', true); nodo(Z.c, app(D, cB), C.base, P0(2), 'π(v), in B', true); nodo(Z.d, u, C.dato, P0(3), 'π(v), canonica');
        const via = (a, b, t, k, dx, dy, c = C.ink) => { freccia(a, mix(a, b, Math.max(.02, k)), c, { al: clamp(k * 4), w: 3.4, punta: 16 }); testo(t, [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy], c, { size: 32, al: k }); };
        via([3.6, 8.7], [3.6, 5.3], 'P^{−1}', P0(1), -1.2, 0); via([5.2, 3.6], [10.8, 3.6], 'D', P0(2), 0, .75, C.base); via([12.4, 5.3], [12.4, 8.7], 'P', P0(3), .8, 0); via([5.2, 10.4], [10.8, 10.4], 'A', P0(4), 0, .75, C.ris);
        testo('qui si vuole la matrice', [8, 8.6], C.dato, { ui: true, size: 18, al }); testo('qui proiettare è facile', [8, 5.4], C.base, { ui: true, size: 18, al }); seg([5.6, 7], [10.4, 7], C.linea, { al, dash: [5, 6] });
      }
    },

/* 8 */ {
      id: 'veloce', titolo: 'Il metodo veloce', stato: () => ({ t: 1 }),
      html: String.raw`
<p data-s="0">Senza invertire \(P\). \(\pi(v)\) è l’<b>unico</b> vettore che sta in \(U\) e che si ottiene da \(v\) togliendo un multiplo di \(\due{w_1}\). Quindi cerco il numero \(t\) per cui \[v-t\,\due{w_1}\in\dato U\] Muovi \(t\) finché il punto non cade su \(U\).</p>
<div class="cursori" data-s="0"><label><span>\(t\)</span> <input type="range" data-st="t" min="-5" max="3" step="0.5"><output data-out="t"></output></label></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1"><b>Con un vettore generico.</b> \(U\) ha equazione \(x=y\). Tolgo \(t\,(1,0)\) da \((x,y)\): \[(x-t,\;y)\] Sta in \(U\) se \(x-t=y\), cioè \(t=x-y\).</p>
<p data-s="2">Sostituisco: \[\pi(x,y)=\big(x-(x-y),\,y\big)=(y,\,y)\] È la stessa formula trovata con \(PDP^{-1}\).</p>
<div class="box ricorda" data-s="3"><span class="tag">Quando usarlo</span>Va benissimo quando \(W\) è una <b>retta</b> e di \(U\) hai (o trovi subito) l’equazione. Se \(W\) ha due generatori togli \(t\,w_1+s\,w_2\) e imponi due equazioni.</div>
<div class="box esame" data-s="4"><span class="tag">Il controllo</span>Per ogni \(v\) devono valere due cose: \(\pi(v)\in U\) e \(v-\pi(v)\in W\). Con \(e_2\): \(\pi(0,1)=(1,1)\in U\) e \((0,1)-(1,1)=(-1,0)\in W\). Torna.</div>`,
      uscite: st => ({ frase: `v − t·w₁ = (${num(-1 - st.t)}; 2): ` + (st.t === -3 ? 'sta in U, ed è π(v).' : 'non sta in U.') }),
      disegna(P0, st) {
        const t = st.t, sol = P0(1) * (1 - P0(4)), x = som(v, w1, -t), ok = Math.abs(t + 3) < .01; pl.fondo({ al: P0(0) }); rette(P0(0)); pl.retta(v, w1, C.due, { al: P0(0) * .55, w: 1.8, dash: [6, 7] });
        pl.freccia(per(-t, w1), C.due, { da: v, al: P0(0), w: 3.2, libera: true, testo: Math.abs(t) > .4 ? '−t·w_1' : '', a: 'meta', dx: t > 0 ? -30 : 0, dy: t > 0 ? -46 : -4 }); pl.freccia(x, ok ? C.ris : C.muted, { al: P0(0), w: 4, testo: ok ? 'π(v)' : 'v − t·w_1', dx: ok ? 26 : t > 0 ? -34 : 20, dy: ok ? 14 : 24 }); pl.freccia(v, C.ink, { al: P0(0), testo: 'v' }); if (ok) pl.punto(u, C.ris, { al: P0(0), r: 8 }); if (!ok) pl.freccia(u, C.ris, { al: P0(1), w: 4, testo: 'π(v)', dx: 26, dy: 14 }); testo('t = x − y = −3', pl.p([4.4, 1.35]), C.ris, { al: sol, size: 24 });
        const e2 = P0(4); pl.freccia([0, 1], C.base, { al: e2, testo: 'e_2', dx: -12, w: 3.6 }); pl.freccia([1, 1], C.ris, { al: e2, w: 3.6, testo: 'π(e_2)', dx: 32, dy: 22 }); raggio([0, 1], [1, 1], 1, e2);
      }
    },

/* 9 */ {
      id: 'spazio', titolo: 'Nello spazio: scomporre un vettore', ruota: { yaw: .9, pitch: .19 },
      html: String.raw`
<p data-s="0">L’esercizio tipico è in \(\R^3\), con un piano e una retta: \[\dato U=\langle${vec(a1)},\,${vec(a2)}\rangle,\qquad\due W=\langle${vec(ta)}\rangle\] Chiamo \(\dato{u_1},\dato{u_2},\due\tau\) i tre vettori. In colonna hanno determinante \(${det(H)}\ne0\): sono una base, quindi \(\R^3=U\oplus W\).</p>
<p data-s="1">Scompongo \(v=${vec(v3)}\): cerco \(\alpha\dato{u_1}+\beta\dato{u_2}+\gamma\due\tau=v\), \[\begin{cases}\alpha+\gamma=0\\\beta+\gamma=2\\\alpha+\beta+\gamma=1\end{cases}\] Terza meno prima: \(\beta=1\). Poi \(\gamma=1\) e \(\alpha=-1\).</p>
<p data-s="2">Tengo solo la parte in \(U\): \[\ris{\pi(v)}=-\dato{u_1}+\dato{u_2}=${vec(p3)}\] La parte in \(W\) è \(\due\tau=${vec(ta)}\), e la somma fa \(v\).</p>
<p data-s="3">Per la simmetria la parte in \(W\) cambia segno: \[\ris{\sigma(v)}=${vec(p3)}-${vec(ta)}=${vec(s3)}\] Ruota la scena: \(v\) e \(\sigma(v)\) stanno sulla stessa parallela a \(W\), da parti opposte del piano.</p>
<div class="box att" data-s="4"><span class="tag">Leggi bene che cosa chiedono</span>Su \(U\) lungo \(W\) tieni la parte in \(U\). Su \(W\) lungo \(U\) è l’altra proiezione, e tieni la parte in \(W\). Le due insieme fanno l’identità: \[\pi_{U,W}+\pi_{W,U}=\id\]</div>`,
      disegna(P0) {
        const s = spazio({ c: [7.6, 6.6], u: 1.75, L: 3 }), a = P0(0), q = P0(1), k = P0(2), z = P0(3); s.assi({ al: a }); s.piano([0, 0, 0], [a1, a2], C.dato, { al: a, l: 2.7, testo: 'U', dove: [-.85, .85] }); s.retta([0, 0, 0], ta, C.due, { al: a, l: 3.3, testo: 'W' });
        const f = 1 - .6 * k; s.freccia(a1, C.dato, { al: a * f, testo: 'u_1', w: 3 }); s.freccia(a2, C.dato, { al: a * f, testo: 'u_2', w: 3, dy: -4 }); s.freccia(ta, C.due, { al: a * f, testo: 'τ', w: 3, dx: -10, dy: -6 });
        s.seg(v3, mix(v3, p3, Math.max(k, .001)), C.due, { al: k, dash: [7, 6], w: 2.4 }); s.seg(p3, mix(p3, s3, Math.max(z, .001)), C.due, { al: z, dash: [7, 6], w: 2.4 }); s.freccia(mix(v3, p3, k), C.ris, { al: k, w: 4, testo: 'π(v)', dy: 10, dx: 12 }); s.freccia(mix(p3, s3, z), C.ris, { al: z, w: 3.2, testo: 'σ(v)' }); s.freccia(v3, C.ink, { al: q, testo: 'v', w: 3.6 }); s.punto(p3, C.ris, { al: k, r: 6 });
      }
    },

/* 10 */ {
      id: 'matrice', titolo: 'Nello spazio: la matrice',
      html: String.raw`
<p data-s="0">Stessi \(\dato U\) e \(\due W\). La base adattata va in colonna in \(H\) (prima \(U\), poi \(W\)), e \(D\) ha tanti \(1\) quant’è \(\dim U\).</p>
<p data-s="1"><b>1.</b> \(HD\) è immediato: moltiplicare a destra per \(D\) <b>azzera la colonna di \(\due\tau\)</b>.</p>
<p data-s="2"><b>2.</b> Moltiplico per \(H^{-1}\): \[A=HD\,H^{-1}=${pm(A3)}\]</p>
<p data-s="3"><b>Con il metodo veloce</b> ci metto meno. \(U\) ha equazione \(z=x+y\). Tolgo \(t\,(1,1,1)\) e impongo che il risultato stia in \(U\): \[z-t=(x-t)+(y-t)\] cioè \(t=x+y-z\). Sostituisco: \[\pi(x,y,z)=\begin{pmatrix}x-t\\y-t\\z-t\end{pmatrix}=\begin{pmatrix}-y+z\\-x+z\\-x-y+2z\end{pmatrix}\]</p>
<p data-s="4"><b>La simmetria</b> si ricava da qui senza altri conti (fra poco vediamo perché): \[2A-I=${pm(S3)}\]</p>
<div class="box esame" data-s="5"><span class="tag">Controlli da fare sempre</span><ul>
<li>traccia di \(A\): \(0+0+2=2=\dim U\);</li>
<li>\(A\,\tau=\zero\): ogni riga di \(A\) ha somma \(0\);</li>
<li>\(A\,u_1=u_1\): prima colonna più terza, \((1,0,1)\).</li></ul></div>`,
      disegna(P0) {
        const o = { size: 27, cw: 1.12, rh: 1.05 }, t = (s, Q, c, a) => testo(s, [(Q.x0 + Q.x1) / 2, Q.y1 + .55], c, { size: 25, al: a }), q = P0(1), k = P0(2), z = P0(4), cc = (i, j) => j < 2 ? C.dato : C.due;
        t('H', matrice(H, [2.9, 10.9], { ...o, al: P0(0), col: cc }), C.ink, P0(0)); t('D', matrice(D3, [8, 10.9], { ...o, al: P0(0), col: (i, j) => i === j ? cc(i, j) : C.muted }), C.base, P0(0)); t('H^{−1}', matrice(Hi, [13.1, 10.9], { ...o, al: P0(0) }), C.ink, P0(0));
        t('H D', matrice(HD, [2.9, 6.3], { ...o, al: q, col: cc, evid: (i, j) => j === 2 && k < .5 ? C.due : null }), C.ink, q); testo('·', [5.25, 6.3], C.ink, { size: 34, al: k }); t('H^{−1}', matrice(Hi, [7.6, 6.3], { ...o, al: k }), C.ink, k); testo('=', [10.2, 6.3], C.ink, { size: 30, al: k });
        t('A', matrice(A3, [12.85, 6.3], { ...o, al: k, col: () => C.ris, evid: (i, j) => P0(5) > .5 && i === j ? C.ris : null }), C.ris, k); testo('traccia 2 = dim U', [12.9, 4.1], C.ris, { ui: true, size: 18, al: P0(5) }); matrice(S3, [6.2, 2.1], { ...o, rh: .95, al: z, nome: '2A − I =', col: () => C.ris }); testo('simmetria', [10.2, 2.1], C.muted, { ui: true, size: 19, al: z });
      }
    },

/* 11 */ {
      id: 'simmetria', titolo: 'La simmetria: σ = 2π − id', dur: { 1: 1.4, 2: 1.4 },
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Simmetria rispetto a U lungo W</span>Se \(V=U\oplus W\), \[\sigma_{U,W}:V\to V,\qquad v=\dato u+\due w\;\longmapsto\;\dato u-\due w\] Il pezzo in \(W\) non si butta: cambia segno.</div>
<p data-s="1">Da \(v\) faccio il passo che mi porta su \(U\): è \(\pi(v)-v=-\due w=(3,0)\).</p>
<p data-s="2">Lo ripeto uguale, e arrivo al simmetrico: \[\ris{\sigma(v)}=(2,2)+(3,0)=(5,2)\] \(\pi(v)\) è il <b>punto medio</b> fra \(v\) e \(\sigma(v)\).</p>
<p data-s="3">In formula, il punto d’arrivo più lo stesso passo: \[\sigma(v)=\pi(v)+\big(\pi(v)-v\big)=2\pi(v)-v\]</p>
<div class="box ricorda" data-s="4"><span class="tag">Da ricordare</span>\[\sigma=2\pi-\id\qquad\text{matrici: }\;S=2A-I\] Qui \[S=2${pm(A)}-${pm(I2)}=${pm(S)}\] cioè \(\sigma(x,y)=(2y-x,\,y)\).</div>
<p data-s="5">Verifico sui vettori della base adattata: \(\sigma(1,1)=(1,1)\) resta fermo, \(\sigma(1,0)=(-1,0)\) cambia segno. Torna.</p>`,
      disegna(P0) {
        const k = P0(1), q = P0(2), z = P0(5); pl.fondo({ al: P0(0) }); rette(P0(0)); pl.freccia(per(Math.max(k, .02), som(u, v, -1)), C.due, { da: v, al: k * (1 - z * .6), w: 3.4, testo: k > .6 ? '−w' : '', a: 'meta', libera: true }); pl.freccia(per(Math.max(q, .02), som(u, v, -1)), C.due, { da: u, al: q * (1 - z * .6), w: 3.4, testo: q > .6 ? '−w' : '', a: 'meta', libera: true });
        pl.freccia(u, C.ris, { al: k * (1 - z * .6), w: 4, testo: 'π(v)', dx: 24, dy: 26 }); pl.freccia(sv, C.ris, { al: q * (1 - z * .6), w: 3.4, testo: 'σ(v)' }); pl.freccia(v, C.ink, { al: P0(0) * (1 - z * .6), testo: 'v' });
        pl.freccia(u1, C.dato, { al: z, w: 4.4, testo: 'σ(u_1) = u_1', dx: -62, dy: -14 }); pl.freccia(w1, C.due, { al: z * .6, w: 3.4, testo: 'w_1', dy: 24, dx: -6 }); pl.freccia(per(-1, w1), C.due, { al: z, w: 4.4, testo: 'σ(w_1) = −w_1', dy: 26, dx: -20 });
      }
    },

/* 12 */ {
      id: 'specchio', titolo: 'Lo specchio due volte, e lo specchio vero', stato: () => ({ a: 180 }), dur: { 1: 1.6, 2: 2 },
      html: String.raw`
<p data-s="0">Applico \(\sigma\) due volte. La prima porta \(v\) dall’altra parte…</p>
<p data-s="1">…la seconda lo riporta dov’era: \(u-w\mapsto u-(-w)=v\). Quindi \[\sigma\circ\sigma=\id,\qquad\sigma^{-1}=\sigma\] Al contrario di una proiezione, una simmetria è un <b>isomorfismo</b>: \(\Ker(\sigma)=\{\zero\}\), \(\Im(\sigma)=V\).</p>
<p data-s="2">Sul piano intero: i punti di \(U\) restano fermi, gli altri si scambiano. Nella base adattata la matrice è \[\mathrm{Diag}(\underbrace{1,\dots,1}_{r},\underbrace{-1,\dots,-1}_{s})\] con \(r=\dim U\) e \(s=\dim W\). La traccia è \(r-s\), il determinante \((-1)^s\).</p>
<p data-s="3">È uno specchio vero? Solo se \(\due W\) è <b>perpendicolare</b> a \(\dato U\). Gira \(W\) e confronta le lunghezze di \(v\) e \(\sigma(v)\).</p>
<div class="cursori" data-s="3"><label><span>angolo di \(W\)</span> <input type="range" data-st="a" min="90" max="190" step="5"><output data-out="ang"></output></label></div>
<div class="uscita" data-s="3" data-out="frase"></div>
<div class="box att" data-s="4"><span class="tag">Obliqua non vuol dire sbagliata</span>Anche con \(W\) storto \(\sigma\) è una simmetria: è lineare e \(\sigma\circ\sigma=\id\). Semplicemente non conserva le lunghezze. Nella definizione non c’è nessun angolo retto.</div>`,
      uscite: st => { const b = [Math.cos(gradi(st.a)), Math.sin(gradi(st.a))], q = scomponi(v, u1, b), s = som(q.u, q.w, -1); return { ang: st.a + '°', frase: `lunghezza di v: ${num(lung(v))},  di σ(v): ${num(lung(s))}` + (st.a === 135 ? '. Uguali: W è perpendicolare a U.' : '') }; },
      disegna(P0, st) {
        const b = [Math.cos(gradi(st.a)), Math.sin(gradi(st.a))], q = scomponi(v, u1, b), s = som(q.u, q.w, -1), k = P0(1), g = P0(2) * (1 - P0(3)), n = P0(3); pl.fondo({ al: P0(0) * .8 }); griglia(mix(I2, S, P0(2)), .7 * g); rette(P0(0), u1, per(-1, b), { w: { lato: -1 } });
        pl.seg(v, s, C.due, { al: P0(0), dash: [7, 6], w: 2.2 }); pl.punto(q.u, C.dato, { al: P0(0), r: 6 }); pl.freccia(s, C.ris, { al: P0(0), w: 4, testo: 'σ(v)' }); pl.freccia(v, C.ink, { al: P0(0), testo: k > .5 && n < .5 ? 'v = σ(σ(v))' : 'v', dx: k > .5 && n < .5 ? -14 : 0 });
        if (k > 0 && k < 1) pl.freccia(mix(s, v, k), C.ris, { al: 1, w: 3 }); if (st.a === 135) pl.retto(q.u, u1, som(v, q.u, -1), C.ink, { al: n, l: .4 });
      }
    },

/* 13 */ {
      id: 'riconoscere', titolo: 'Riconoscerle dalla matrice',
      html: String.raw`
<p data-s="0">Al contrario: ho una matrice e chiedono che cosa fa. \[A=${pm(RA)}\] Il test è il <b>quadrato</b>.</p>
<p data-s="1">\[A^2=\begin{pmatrix}4-2&-4+2\\2-1&-2+1\end{pmatrix}=${pm(RA)}=A\] Quindi \(A\) è una <b>proiezione</b>.</p>
<p data-s="2">Su che cosa e lungo che cosa? \(\dato U=\Im(A)\), dalle colonne: \(\langle(2,1)\rangle\). \(\due W=\Ker(A)\): \(2x-2y=0\) dà \(\langle(1,1)\rangle\). È la proiezione su \(\langle(2,1)\rangle\) parallelamente a \(\langle(1,1)\rangle\).</p>
<p data-s="3">Un’altra: \[S=${pm(RS)},\qquad S^2=${pm(mul(RS, RS))}=I\] Quindi \(S\) è una <b>simmetria</b>.</p>
<p data-s="4">\(\dato U\) sono i vettori <b>fermi</b>, \(S\underline x=\underline x\): \(2x-4y=0\), cioè \(\langle(2,1)\rangle\). \(\due W\) sono quelli che <b>cambiano segno</b>, \(S\underline x=-\underline x\): \(4x-4y=0\), cioè \(\langle(1,1)\rangle\). Infatti \(S=2A-I\).</p>
<div class="box spiega" data-s="5"><span class="tag">Perché basta S² = I</span>Scrivo \[v=\tfrac12\big(v+\sigma(v)\big)+\tfrac12\big(v-\sigma(v)\big)\] Se \(\sigma\circ\sigma=\id\), il primo pezzo resta fermo e il secondo cambia segno: la scomposizione \(v=u+w\) c’è sempre. È unica, perché un vettore sia fermo sia opposto a sé stesso è \(\zero\).</div>
<div class="box att" data-s="6"><span class="tag">La traccia da sola non basta</span>Questa matrice ha traccia \(1\), ma non è una proiezione: \[\begin{pmatrix}1&1\\1&0\end{pmatrix}^2=\begin{pmatrix}2&1\\1&1\end{pmatrix}\]</div>`,
      disegna(P0) {
        const g = piano({ in: [.4, 5.4, 15.2, 8.2], u: 1.05, c: [2.4, 1.1] }), q = P0(2), k = P0(3), a = [2, 1], b = [1, 1], z = [2, 0], r = scomponi(z, a, b), n = P0(4); g.fondo({ al: P0(0) });
        const M0 = mix(I2, RA, P0(1)); g.griglia(M0, { al: P0(0) * .75 * (1 - k), col: C.muted }); g.retta(O2, a, C.dato, { al: q, w: 3, testo: 'U', lato: -1 }); g.retta(O2, b, C.due, { al: q, w: 3, testo: 'W' });
        const s = app(RS, z); g.seg(z, k > .5 ? s : r.u, C.due, { al: q, dash: [7, 6], w: 2.2 }); g.freccia(r.u, C.ris, { al: q * (1 - .55 * k), w: 4, testo: 'Av', dy: 24, dx: 6 }); g.freccia(s, C.ris, { al: k, w: 3.6, testo: 'Sv', dx: 8 }); g.freccia(z, C.ink, { al: q, testo: 'v', dy: 22, dx: -8 }); g.freccia(b, C.due, { al: n * .7, w: 3.4 }); g.freccia(mix(b, per(-1, b), n), C.due, { al: n, w: 4, testo: 'S(1, 1) = (−1, −1)', dx: 100, dy: 4, size: 20 });
        const o = { size: 30, cw: 1.3, rh: 1.15 }; matrice(RA, [3.5, 2.9], { ...o, al: P0(0), nome: 'A =', col: () => C.ris }); testo('A^2 = A', [3.5, 1], C.ris, { size: 25, al: P0(1) }); matrice(RS, [11.7, 2.9], { ...o, al: k, nome: 'S =', col: () => C.ris }); testo('S^2 = I', [11.7, 1], C.ris, { size: 25, al: k });
      }
    },

/* 14 */ {
      id: 'laboratorio', titolo: 'Laboratorio: scegli U e W', stato: () => ({ u: [2, 1], w: [0, 1], v: [4, 5], g: 0 }),
      html: String.raw`
<p data-s="0">Trascina \(\dato{u_1}\), \(\due{w_1}\) e \(v\). Le matrici si aggiornano.</p>
<div class="uscita" data-s="0"><span data-tex="p"></span></div>
<div class="uscita" data-s="0"><span data-tex="s"></span></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<div class="bottoni" data-s="0"><button class="btn sm" data-az="fermo">piano fermo</button><button class="btn sm" data-az="dopoP">dopo π</button><button class="btn sm" data-az="dopoS">dopo σ</button></div>
<div data-s="1"><p>Quattro esperimenti:</p><ol>
<li>\(u_1=(2,1)\) e \(w_1=(-1,2)\): sono perpendicolari, e le due matrici diventano <b>simmetriche</b>;</li>
<li>avvicina \(W\) a \(U\): \(\pi(v)\) scappa lontano. Quando coincidono non esiste più;</li>
<li>raddoppia \(u_1\): non cambia niente, conta solo la retta;</li>
<li>scambia \(U\) e \(W\): la nuova matrice è \(I-A\).</li></ol></div>
<div class="box ricorda" data-s="2"><span class="tag">Che cosa resta uguale</span>Con due rette nel piano, qualunque scelta fai, \(A\) ha traccia \(1\) e determinante \(0\); \(S\) ha traccia \(0\) e determinante \(-1\).</div>`,
      azioni: { fermo: st => { st.g = 0; }, dopoP: st => { st.g = 1; }, dopoS: st => { st.g = 2; } },
      uscite: st => { if (!det([st.u, st.w])) return { p: String.raw`\dato U=\due W=\langle${vec(st.u)}\rangle`, s: String.raw`\text{la somma non è diretta}`, frase: 'π e σ non sono definite.' }; const B = matP(st.u, st.w), q = scomponi(st.v, st.u, st.w); return { p: String.raw`\pi:\;A=${pm(B)}`, s: String.raw`\sigma:\;2A-I=${pm(matS(B))}`, frase: `π(v) = (${q.u.map(G.txt).join(', ').replace(/-/g, '−')}),  σ(v) = (${som(q.u, q.w, -1).map(G.txt).join(', ').replace(/-/g, '−')})` }; },
      maniglie: (P0, st) => ['u', 'w', 'v'].map((k, i) => ({ p: pl.p(st[k]), col: [C.dato, C.due, C.ink][i], muovi: q => { const z = aggancia(pl.inv(q)); if (z[0] || z[1]) st[k] = i < 2 ? [clamp(z[0], -3, 4), clamp(z[1], -3, 4)] : [clamp(z[0], -4, 6), clamp(z[1], -4, 5)]; } })),
      disegna(P0, st) {
        const al = P0(0), ok = det([st.u, st.w]); pl.fondo({ al }); if (ok && st.g) griglia(st.g === 1 ? matP(st.u, st.w) : matS(matP(st.u, st.w)), al * .7); pl.retta(O2, st.u, C.dato, { al: al * .8, w: 2.4, testo: 'U', lato: -1 }); pl.retta(O2, st.w, C.due, { al: al * .8, w: 2.4, testo: ok ? 'W' : '' });
        if (ok) { const q = scomponi(st.v, st.u, st.w), s = som(q.u, q.w, -1); pl.seg(st.v, s, C.due, { al, dash: [7, 6], w: 2 }); pl.freccia(s, C.ris, { al, w: 3.2, testo: 'σ(v)' }); pl.freccia(q.u, C.ris, { al, w: 4.4, testo: 'π(v)', dx: 26, dy: 16 }); }
        pl.freccia(st.u, C.dato, { al, w: 3.6, testo: 'u_1', ...oltre(st.u), libera: true }); pl.freccia(st.w, C.due, { al, w: 3.6, testo: 'w_1', ...oltre(st.w), dx: -20, libera: true }); pl.freccia(st.v, C.ink, { al, testo: 'v', ...oltre(st.v) });
      }
    },

/* 15 */ {
      id: 'passi', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0">Dati \(U\) e \(W\) in \(\R^n\), si vogliono le matrici canoniche di \(\pi\) e \(\sigma\).</p>
<p data-s="1"><b>1.</b> Metto in colonna una base di \(U\) e poi una di \(W\): è \(H\). Se \(\det(H)\ne0\), \(\R^n=U\oplus W\).</p>
<p data-s="2"><b>2.</b> Calcolo \(\pi\): con \(HDH^{-1}\), oppure togliendo a \((x,y,z)\) un multiplo di \(\tau\) e imponendo l’equazione di \(U\).</p>
<p data-s="3"><b>3.</b> La simmetria: \(S=2A-I\).</p>
<p data-s="4"><b>4.</b> Controllo: \(\tr(A)=\dim U\), \(A\,u_i=u_i\), \(A\,\tau=\zero\).</p>
<div class="box esame" data-s="5"><span class="tag">Che cosa scrivere sul foglio</span>“\(\pi(u_1)=u_1\), \(\pi(u_2)=u_2\), \(\pi(\tau)=\zero\), quindi nella base \((u_1,u_2,\tau)\) la matrice è \(D=\mathrm{Diag}(1,1,0)\) e in quella canonica è \(HDH^{-1}\)”. Questa riga dimostra che hai capito, anche se poi sbagli un conto.</div>`,
      disegna(P0) {
        const o = { size: 25, cw: 1, rh: .92 }, r = (k, y, t) => { const a = P0(k); punto([1.2, y], C.base, { al: a, r: 15 }); scritta(String(k), [1.2, y], C.fondo, { ui: true, size: 22, al: a, alone: false }); testo(t, [2.1, y], C.ink, { ui: true, size: 20, al: a, align: 'left' }); };
        r(1, 11.8, 'base adattata'); matrice(H, [11.6, 11.8], { ...o, al: P0(1), nome: 'H =', col: (i, j) => j < 2 ? C.dato : C.due }); r(2, 8.3, 'proiezione'); matrice(A3, [11.6, 8.3], { ...o, al: P0(2), nome: 'A =', col: () => C.ris }); r(3, 4.8, 'simmetria'); matrice(S3, [11.6, 4.8], { ...o, al: P0(3), nome: '2A − I =', col: () => C.ris });
        r(4, 1.9, 'controllo'); testo('traccia 2 = dim U,  A^2 = A,  S^2 = I', [10.8, 1.9], C.ris, { size: 23, al: P0(4), dritto: true });
      }
    },

/* 16 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> \(U=\langle(1,0)\rangle\) e \(W=\langle(1,1)\rangle\). Quanto fa \(\pi_{U,W}(3,2)\)?</p>
<button data-r="no">\((3,0)\)</button><button data-r="si">\((1,0)\)</button><button data-r="no">\((2,2)\)</button></div>
<p data-s="1">\((3,2)=(1,0)+2\,(1,1)\): tengo \((1,0)\). \((3,0)\) sarebbe la proiezione perpendicolare, \((2,2)\) è la parte in \(W\).</p>
<div class="domanda" data-s="1"><p><b>2.</b> \(\pi\) è una proiezione di \(\R^5\) su un sottospazio di dimensione \(3\). Quanto valgono traccia e determinante?</p>
<button data-r="si">\(3\) e \(0\)</button><button data-r="no">\(3\) e \(1\)</button><button data-r="no">\(5\) e \(0\)</button></div>
<p data-s="2">In una base adattata è \(\mathrm{Diag}(1,1,1,0,0)\), e cambiando base traccia e determinante non cambiano.</p>
<div class="domanda" data-s="2"><p><b>3.</b> \(A\) è la matrice di una proiezione. Che cosa fa \(I-A\)?</p>
<button data-r="no">È la simmetria rispetto a \(U\)</button><button data-r="no">È l’inversa di \(A\)</button><button data-r="si">Proietta su \(W\) lungo \(U\)</button></div>
<p data-s="3">\(v-\pi(v)=w\): resta la parte in \(W\). La simmetria è \(2A-I\), e \(A\) in generale non ha inversa.</p>
<div class="domanda" data-s="3"><p><b>4.</b> \(\sigma\) è una simmetria di \(\R^3\) con \(\dim U=2\). Quanto vale \(\dim\Ker(\sigma)\)?</p>
<button data-r="no">\(1\), perché \(\dim W=1\)</button><button data-r="si">\(0\)</button><button data-r="no">\(2\)</button></div>
<p data-s="4">\(\sigma\circ\sigma=\id\), quindi \(\sigma\) è invertibile e il nucleo è \(\{\zero\}\). \(W\) è il nucleo della <b>proiezione</b>; la simmetria lo ribalta.</p>`,
      disegna(P0) {
        const fase = P0(3) > .5 ? 3 : P0(2) > .5 ? 2 : P0(1) > .5 ? 1 : 0, al = fase ? clamp(P0(fase) * 2 - 1) : P0(0) * (1 - clamp(P0(1) * 2));
        if (fase === 0) { pl.fondo({ al }); rette(al, [1, 0], [1, 1]); pl.freccia([3, 2], C.ink, { al, testo: 'v = (3, 2)', dx: 40 }); }
        if (fase === 1) { matrice(diag([1, 1, 1, 0, 0]), [8.4, 7.4], { size: 32, cw: 1.5, rh: 1.3, al, nome: 'D =', col: (i, j) => i === j ? i < 3 ? C.dato : C.due : C.muted, evid: (i, j) => i === j && P0(2) > .3 ? i < 3 ? C.dato : C.due : null }); }
        if (fase === 2) { pl.fondo({ al }); rette(al); const k = P0(3); pl.freccia(u, C.dato, { al: al * .7, testo: 'Av', dx: 22, dy: 12 }); pl.freccia(som(v, u, -1), C.ris, { al: k, da: u, w: 3.6, testo: 'v − Av', a: 'meta', dy: -6, libera: true }); pl.freccia(v, C.ink, { al, testo: 'v' }); }
        if (fase === 3) { pl.fondo({ al: al * .8 }); rette(al); griglia(mix(I2, S, (P0(3) - .5) * 2), al * .6); pl.freccia([2, 0], C.due, { al, testo: 'w', dy: 22 }); pl.freccia([-2, 0], C.ris, { al, testo: 'σ(w) = −w', dy: 24 }); }
      }
    },

/* 17 */ {
      id: 'fine', titolo: 'In tre righe', dur: {},
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Con \(V=U\oplus W\) ogni \(v\) è \(u+w\) in un solo modo. \(\pi(v)=u\) e \(\sigma(v)=u-w\), quindi \(\sigma=2\pi-\id\).</li>
<li>\(\Im(\pi)=U\), \(\Ker(\pi)=W\). Matrice canonica: \(HDH^{-1}\) con \(D=\mathrm{Diag}(1,\dots,1,0,\dots,0)\).</li>
<li>\(A^2=A\): proiezione. \(S^2=I\): simmetria.</li></ol></div>
<p data-s="0">Adesso fallo tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="lin-proiezione"></div>`,
      disegna(P0, st, t) {
        const k = 1 - Math.cos(t * .7), a = P0(0); pl.fondo({ al: a * .7 }); griglia(mix(I2, A, k), a * .7); rette(a); pl.seg(v, sv, C.due, { al: a * .7, dash: [7, 6], w: 2 }); pl.punto(u, C.dato, { al: a, r: 6 }); pl.freccia(v, C.ink, { al: a * .5, testo: 'v' }); pl.freccia(mix(v, u, k), C.ris, { al: a, w: 4 });
      }, vivo: true
    }
    ]
  });
}
