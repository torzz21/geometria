/* Lezione: prodotto scalare, proiezioni ortogonali, Gram–Schmidt, matrici ortogonali (capitoli 29 e 31 degli appunti). */
{
  const { C, mix, sp, clamp, seg, spezzata, rett, punto, freccia, testo, scritta, didascalia, formula, grafico, piano, spazio, matrice, aggancia, som, per, sca, app, lung, uni, num } = M;
  const { pm, col, vec, fr, txt, mul, inv, T, det, cross, gs, proj } = G;

  /* esempio guida nel piano: v = (3,4), w = (2,1) */
  const v = [3, 4], w = [2, 1], lam = sca(v, w) / sca(w, w), pv = per(lam, w), r = som(v, pv, -1), Q2 = T([uni(w), uni(r)]);
  /* esempio guida nello spazio: W = <a1, a2>, terzo vettore x */
  const a1 = [1, 1, 0], a2 = [1, 2, 1], x = [1, 1, 3], n = cross(a1, a2), [w1, w2, w3] = gs([a1, a2, x]), w2f = som(a2, w1, -sca(a2, w1) / sca(w1, w1)), px = proj(x, [a1, a2]), ux = som(x, px, -1), falso = som(per(sca(x, a1) / sca(a1, a1), a1), a2, sca(x, a2) / sca(a2, a2));
  const nn = n.map(a => n.map(b => a * b)), N3 = nn.map((R, i) => R.map((z, j) => 3 * (i === j) - z)), S3 = nn.map((R, i) => R.map((z, j) => 3 * (i === j) - 2 * z)), Pm = N3.map(R => per(1 / 3, R)), Sm = S3.map(R => per(1 / 3, R));
  /* esercizio in R^4 */
  const b1 = [1, 1, 0, 0], b2 = [1, 0, 1, 1], c2 = gs([b1, b2])[1], y4 = [3, -1, 1, 2], p4 = proj(y4, [b1, b2]), r4 = som(y4, p4, -1);
  /* completare a una base ortonormale */
  const o1 = [1, 2, 2], o2 = [0, 1, -1], o3 = cross(o1, o2);
  const R3 = [[0, 0, 1], [1, 0, 0], [0, 1, 0]];

  const O3 = [0, 0, 0], pl = piano({ u: 1.6, c: [1.6, 2.2] }), sz = spazio({ c: [7.2, 6.5], u: 2.05, L: 3 }), sb = spazio({ c: [7.2, 7.3], u: 1.95, L: 3 }), VISTA = { yaw: .15, pitch: .35 };
  const TR = piano({ in: [.4, 3.6, 15.2, 10], u: 1.45, c: [2.6, 2.8] }), LB = piano({ u: 1.6, c: [.6, 1] }); /* piani della triangolare e del laboratorio */
  const it = (z, d = 2) => num(z, d).replace('.', ','), itx = (z, d = 2) => it(z, d).replace('−', '-').replace(',', '{,}');
  const terzo = A => String.raw`\tfrac13${pm(A)}`;
  const radi = z => txt(z).replace('-', '−');

  LEZIONE({
    id: 'euclideo', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Misurare: lunghezze e angoli', dur: { 2: 2.2 },
      html: String.raw`
<p class="lead" data-s="0">Finora i vettori si potevano sommare e allungare. Ma <b>quanto è lungo</b> \(\dato v=(3,4)\)? E <b>che angolo</b> fa con \(\due w=(2,1)\)? Le operazioni di spazio vettoriale non lo sanno dire.</p>
<p data-s="1">Basta aggiungere una sola operazione, il <b>prodotto scalare</b>: da lì escono sia le lunghezze sia gli angoli, e quindi le perpendicolari.</p>
<p data-s="2">A che serve? A lavorare con <b>basi comode</b>. Nel reticolo storto trovare le coordinate vuol dire risolvere un sistema; in quello a quadretti ogni coordinata si calcola da sola. Gram–Schmidt è il modo di passare dal primo al secondo.</p>
<div class="box spiega" data-s="3"><span class="tag">Che cosa saprai fare</span><ul>
<li>dimostrare la disuguaglianza di Cauchy–Schwarz;</li>
<li>trovare l’ortogonale di un sottospazio e la proiezione ortogonale di un vettore;</li>
<li>costruire una base ortonormale con Gram–Schmidt, senza annegare nelle radici;</li>
<li>scrivere la matrice di una proiezione e riconoscere rotazioni e simmetrie.</li></ul></div>`,
      disegna(P) {
        const k = P(2), M0 = T([mix(w, uni(w), k), mix(v, uni(r), k)]), al = P(0); pl.fondo({ al }); pl.griglia(M0, { al: k > 0 ? Math.max(clamp(P.lin(2) * 5), 0) : 0, col: C.base });
        pl.freccia(mix(v, uni(r), k), mix(0, 1, k) > .5 ? C.base : C.dato, { al, testo: k > .5 ? 'q_2' : 'v', w: 4 }); pl.freccia(mix(w, uni(w), k), k > .5 ? C.base : C.due, { al, testo: k > .5 ? 'q_1' : 'w', w: 4 });
        const q = P(1) * (1 - P(2)); pl.arco([0, 0], w, v, C.ris, { al: q, r: 1.5, testo: 'α' }); testo('lunga 5', som(pl.p([1.5, 2]), [-1.5, .3]), C.dato, { ui: true, size: 21, al: q }); testo('lunga √5', som(pl.p([1, .5]), [1.2, -.8]), C.due, { ui: true, size: 21, al: q });
        pl.retto([0, 0], w, r, C.ink, { al: k, l: .4 }); didascalia(k > .5 ? 'base ortonormale' : k > 0 ? 'una base qualsiasi' : '', clamp(P.lin(2) * 5));
      }
    },

/* 2 */ {
      id: 'prodotto', titolo: 'Il prodotto scalare', stato: () => ({ v: [3, 4] }),
      html: String.raw`
<p data-s="0">Moltiplico le componenti corrispondenti e sommo: \[\dato v\cdot\due w=(3,4)\cdot(2,1)=3\cdot2+4\cdot1=10\] Entrano due vettori, esce <b>un numero</b>. Con le colonne si scrive \(v^Tw\).</p>
<p data-s="1">Un vettore con se stesso dà la <b>norma</b>, cioè la lunghezza: \[\lVert v\rVert=\sqrt{v\cdot v}=\sqrt{9+16}=5\] È il teorema di Pitagora con cateti \(3\) e \(4\).</p>
<p data-s="2">E l’angolo? Nel triangolo di lati \(v\), \(w\), \(v-w\) il teorema del coseno dice \[\lVert v-w\rVert^2=\lVert v\rVert^2+\lVert w\rVert^2-2\lVert v\rVert\lVert w\rVert\cos\alpha\] Se invece sviluppo le componenti, al posto dell’ultimo termine trovo \(-2\,v\cdot w\). Quindi \[v\cdot w=\lVert v\rVert\,\lVert w\rVert\cos\ris\alpha\]</p>
<p data-s="3">Ora trascina \(\dato v\). Il <b>segno</b> dice da che parte sta: positivo angolo acuto, <b>zero angolo retto</b>, negativo angolo ottuso.</p>
<div class="uscita" data-s="3"><span data-tex="m"></span></div><div class="uscita" data-s="3" data-out="frase"></div>
<div class="box ricorda" data-s="4"><span class="tag">Le regole di calcolo</span>\(v\cdot w=w\cdot v\); si distribuisce sulle somme e i numeri escono; \(v\cdot v\gt0\) se \(v\ne\underline0\). Perciò si sviluppa come il quadrato di un binomio: \[\lVert v+w\rVert^2=\lVert v\rVert^2+2\,v\cdot w+\lVert w\rVert^2\] Se \(v\perp w\) il doppio prodotto sparisce: è Pitagora.</div>`,
      uscite: st => { const p = sca(st.v, w), c = lung(st.v) ? p / lung(st.v) / lung(w) : 0; return { m: String.raw`${vec(st.v)}\cdot(2,1)=${fr(p)}`, frase: lung(st.v) ? `cos α = ${it(c, 3)}, α ≈ ${num(Math.acos(clamp(c, -1, 1)) * 180 / Math.PI, 0)}°: ${p > 0 ? c > .9999 ? 'stessa direzione' : 'angolo acuto' : p < 0 ? c < -.9999 ? 'versi opposti' : 'angolo ottuso' : 'angolo retto, v ⊥ w'}.` : 'Il vettore nullo è ortogonale a tutti.' }; },
      maniglie: (P, st) => P(3) > .5 ? [{ p: pl.p(st.v), col: C.dato, muovi: q => { const z = aggancia(pl.inv(q)); st.v = [clamp(z[0], -2, 5), clamp(z[1], -1, 5)]; } }] : [],
      disegna(P, st) {
        const al = P(0), a = st.v, p = sca(a, w); pl.fondo({ al });
        const k = P(1) * (1 - P(2)); pl.poligono([[0, 0], [a[0], 0], a], C.dato, { al: k, pieno: .1, dash: [5, 5] }); pl.seg([0, 0], [a[0], 0], C.dato, { al: k, testo: String(a[0]), lato: -1, w: 3 }); pl.seg([a[0], 0], a, C.dato, { al: k, testo: String(a[1]), lato: -1, w: 3 });
        const q = P(2); pl.seg(w, a, C.base, { al: q * (1 - P(3)), w: 2.6, dash: [7, 6], testo: 'v − w', lato: -1 }); const c = Math.abs(p) < 1e-9; if (lung(a)) c ? pl.retto([0, 0], w, a, C.ris, { al: q, l: .5 }) : pl.arco([0, 0], w, a, C.ris, { al: q, r: 1.1, testo: 'α' });
        /* semipiano dove il prodotto è positivo */
        const s = P(3), L = 9, f = [w[0] * L, w[1] * L], g = [-w[1] * L, w[0] * L]; pl.poligono([g, som(g, f), som(per(-1, g), f), per(-1, g)], C.ris, { al: s, pieno: .09, bordo: false }); pl.poligono([g, som(g, f, -1), som(per(-1, g), f, -1), per(-1, g)], C.errore, { al: s, pieno: .09, bordo: false }); pl.retta([0, 0], r, C.muted, { al: s, dash: [6, 6], w: 1.6 });
        testo('v · w > 0', pl.p([5, -1]), C.ris, { size: 24, al: s }); testo('v · w < 0', pl.p([-1.9, 1.2]), C.errore, { size: 24, al: s }); testo('v · w = 0', pl.p([-1.1, 5.2]), C.muted, { size: 22, al: s });
        pl.freccia(w, C.due, { al, testo: 'w', w: 4, dy: 8 }); pl.freccia(a, C.dato, { al, testo: 'v', w: 4, dx: s > .5 ? 12 : 0, dy: s > .5 ? -12 : 0 }); testo('lunghezza 5', som(pl.p([1.5, 2]), [-1.9, .5]), C.dato, { ui: true, size: 21, al: k });
      }
    },

/* 3 */ {
      id: 'ombra', titolo: 'L’ombra su una retta',
      html: String.raw`
<p data-s="0">Accendo una luce perpendicolare alla retta \(\langle\due w\rangle\): \(\dato v\) ci lascia sopra un’ombra. Quell’ombra è la <b>proiezione ortogonale</b> \(\ris p\). Sta sulla retta, quindi è un multiplo \(\ris p=\lambda\,\due w\): manca solo \(\lambda\).</p>
<p data-s="1">Che cosa la caratterizza? Ciò che avanza, \(v-\lambda w\), è <b>perpendicolare</b> a \(w\): \[(v-\lambda w)\cdot w=0\;\Rightarrow\;v\cdot w-\lambda\,(w\cdot w)=0\]</p>
<p data-s="2">Ricavo \(\lambda\) e ho la formula più usata di tutta la lezione: \[\ris p=\frac{\dato v\cdot\due w}{\due w\cdot\due w}\,\due w=\frac{10}{5}\,(2,1)=\ris{(4,2)}\]</p>
<p data-s="3">Il resto è \(\base u=v-p=(3,4)-(4,2)=(-1,2)\). Controllo: \((-1,2)\cdot(2,1)=0\). Ho scritto \(\dato v=\ris p+\base u\), un pezzo lungo \(w\) e uno perpendicolare.</p>
<div class="box spiega" data-s="4"><span class="tag">È il punto più vicino</span>Se prendo un altro punto \(q\) della retta, \(v\), \(p\) e \(q\) formano un triangolo rettangolo in \(p\): l’ipotenusa \(\lVert v-q\rVert\) è più lunga del cateto \(\lVert v-p\rVert\). Quindi la distanza di \(v\) dalla retta è \(\lVert u\rVert=\sqrt5\).</div>
<div class="box att" data-s="5"><span class="tag">Errori tipici</span><ul><li>Sotto ci va \(w\cdot w\), non \(\lVert w\rVert\): qui \(5\), non \(\sqrt5\).</li><li>La frazione è un numero, la proiezione è un <b>vettore</b>: non dimenticare la \(w\) in fondo.</li></ul></div>`,
      disegna(P) {
        const al = P(0), k = P(1), q = [1, .5]; pl.fondo({ al: al * .8 }); pl.retta([0, 0], w, C.due, { al: al * .6, w: 1.6, testo: '⟨w⟩', lato: -1 });
        /* raggi di luce perpendicolari alla retta */
        for (let i = 0; i < 5; i++) { const b = per(.4 + i * .4, w); pl.seg(som(b, r, 1.9), som(b, r, 1.9 - 1.75 * sp(P.lin(0), .2, 1)), C.base, { al: al * .22 * (1 - P(4)), w: 1.4, dash: [3, 7] }); }
        pl.seg(v, mix(v, pv, sp(P.lin(1), 0, .7)), C.base, { al: k * (1 - P(3)), w: 2.4, dash: [7, 6], testo: P(1) > .6 ? 'v − λw' : '', lato: 1, dx: 44, dy: -14 }); pl.retto(pv, per(-1, w), r, C.ink, { al: k, l: .4 });
        pl.freccia(pv, C.ris, { al: P(1), w: 5, testo: P(2) > .5 ? 'p = 2w' : 'p', dy: 18, dx: 6 }); pl.freccia(w, C.due, { al, testo: 'w', w: 4, dy: 24, dx: -10 }); pl.freccia(v, C.dato, { al, testo: 'v', w: 4 });
        pl.freccia(r, C.base, { da: pv, al: P(3), w: 3.4, testo: 'u', a: 'meta', dx: 46, dy: -20 }); pl.freccia(r, C.base, { al: P(3) * (1 - P(4)) * .6, w: 2.4, dash: [6, 5], testo: '(−1, 2)' });
        const d = P(4); pl.punto(q, C.errore, { al: d, testo: 'q', dy: 20 }); pl.seg(q, v, C.errore, { al: d, w: 2.4, dash: [7, 6] });
      }
    },

/* 4 */ {
      id: 'cs', titolo: 'Cauchy–Schwarz, con la dimostrazione', stato: () => ({ l: .5 }),
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Disuguaglianza di Cauchy–Schwarz</span>Per ogni \(v,w\in\R^n\) \[|v\cdot w|\le\lVert v\rVert\,\lVert w\rVert\] con l’uguale solo se \(v\) e \(w\) sono dipendenti.</div>
<p data-s="0">Con i nostri: \(10\le5\sqrt5\approx11{,}18\). Serve a garantire che \(\cos\alpha\) stia fra \(-1\) e \(1\) in ogni \(\R^n\).</p>
<p data-s="1"><b>L’idea.</b> Se \(w=\underline0\) è \(0\le0\). Altrimenti guardo quanto è lungo \(\base{v-\lambda w}\) al variare di \(\lambda\). Muovilo:</p>
<div class="cursori" data-s="1"><label><span>\(\lambda\)</span> <input type="range" data-st="l" min="-0.5" max="4.5" step="0.1"><output data-out="lt"></output></label></div><div class="uscita" data-s="1"><span data-tex="m"></span></div>
<p data-s="2"><b>Passo 1.</b> Una norma al quadrato non è mai negativa. Sviluppo: \[0\le\lVert v-\lambda w\rVert^2=\lVert v\rVert^2-2\lambda\,(v\cdot w)+\lambda^2\lVert w\rVert^2\] In \(\lambda\) è una parabola che non scende mai sotto zero.</p>
<p data-s="3"><b>Passo 2.</b> Scelgo il \(\lambda\) più utile, il <b>vertice</b>: \(\lambda=\frac{v\cdot w}{\lVert w\rVert^2}\) (qui \(2\)). È quello della proiezione. Sostituisco: \[0\le\lVert v\rVert^2-\frac{(v\cdot w)^2}{\lVert w\rVert^2}\]</p>
<p data-s="4"><b>Passo 3.</b> Moltiplico per \(\lVert w\rVert^2\gt0\) e prendo la radice: \[(v\cdot w)^2\le\lVert v\rVert^2\lVert w\rVert^2\;\Rightarrow\;|v\cdot w|\le\lVert v\rVert\lVert w\rVert\]</p>
<p data-s="5"><b>L’uguale.</b> Se vale, per quel \(\lambda\) si ha \(\lVert v-\lambda w\rVert^2=0\), cioè \(v=\lambda w\). Viceversa, se \(v=\lambda w\) i due membri valgono tutti e due \(|\lambda|\,\lVert w\rVert^2\).</p>
<div class="box esame" data-s="6"><span class="tag">All’esame</span>Le frasi che non devono mancare: “\(\lVert v-\lambda w\rVert^2\ge0\) per ogni \(\lambda\)” e “scelgo \(\lambda=v\cdot w/\lVert w\rVert^2\), con \(w\ne\underline0\)”. Il resto è un conto.</div>`,
      uscite: st => ({ lt: it(st.l, 1), m: String.raw`\lVert v-\lambda w\rVert^2=${itx(25 - 20 * st.l + 5 * st.l ** 2)}${Math.abs(st.l - 2) < 1e-9 ? String.raw`\quad\text{è il minimo}` : ''}` }),
      disegna(P, st) {
        const g = piano({ in: [.4, 6.5, 15.2, 7.1], u: 1.18, c: [2.6, 2.4] }), al = P(0), l = st.l, k = P(1), lw = per(l, w); g.fondo({ al: al * .8 }); g.retta([0, 0], w, C.due, { al: al * .5, w: 1.5 });
        g.freccia(som(v, lw, -1), C.base, { da: lw, al: k, w: 3.4, testo: 'v − λw', a: 'meta', dx: 88, dy: 0 }); if (Math.abs(l) > .02) g.freccia(lw, C.ris, { al: k, w: 5, testo: 'λw', dy: 20 }); g.freccia(w, C.due, { al, w: 4, testo: 'w', dy: 24, dx: -8 }); g.freccia(v, C.dato, { al, w: 4, testo: 'v' }); if (Math.abs(l - 2) < 1e-9) g.retto(lw, per(-1, w), r, C.ink, { al: k, l: .36 });
        const h = grafico({ in: [1.7, 1.35, 12.6, 4.1], x: [-.5, 4.5], y: [0, 36] }), f = z => 25 - 20 * z + 5 * z * z; h.assi({ al: k, ty: false, tx: [0, 1, 2, 3, 4], griglia: false }); testo('λ', [14.75, 1.35], C.ink, { size: 22, al: k }); h.curva(f, C.base, { al: k, fino: Math.max(P.lin(2), .0) }); h.punto(l, f(l), C.base, { al: k, r: 7 }); seg(h.p(l, 0), h.p(l, f(l)), C.base, { al: k, w: 2, dash: [5, 5] });
        testo('‖v − λw‖^2', h.p(3.7, 33), C.base, { size: 22, al: k }); h.punto(2, 5, C.ris, { al: P(3), r: 7 }); testo('vertice: λ = 2, valore 5', som(h.p(2, 5), [0, 1.1]), C.ris, { ui: true, size: 20, al: P(3) });
      }
    },

/* 5 */ {
      id: 'triangolare', titolo: 'La disuguaglianza triangolare', stato: () => ({ w: [2, 1] }),
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Disuguaglianza triangolare</span>\[\lVert v+w\rVert\le\lVert v\rVert+\lVert w\rVert\] Un lato di un triangolo non supera la somma degli altri due: la strada diritta è la più corta.</div>
<p data-s="1">Trascina la punta di \(\due w\) e confronta le due strisce in basso.</p><div class="uscita" data-s="1"><span data-tex="m"></span></div>
<p data-s="2"><b>Dimostrazione.</b> Sviluppo il quadrato: \[\lVert v+w\rVert^2=\lVert v\rVert^2+2\,(v\cdot w)+\lVert w\rVert^2\]</p>
<p data-s="3">Per Cauchy–Schwarz \(v\cdot w\le\lVert v\rVert\lVert w\rVert\), quindi \[\lVert v+w\rVert^2\le\lVert v\rVert^2+2\lVert v\rVert\lVert w\rVert+\lVert w\rVert^2\] e a destra c’è \((\lVert v\rVert+\lVert w\rVert)^2\).</p>
<p data-s="4">Sono quadrati di numeri \(\ge0\): posso togliere il quadrato. Fine.</p>
<div class="box ricorda" data-s="5"><span class="tag">Distanza</span>La distanza fra \(u\) e \(v\) è \(d(u,v)=\lVert u-v\rVert\). La disuguaglianza dice che passando per un terzo punto non si accorcia: \(d(u,w)\le d(u,v)+d(v,w)\).</div>`,
      uscite: st => { const s = lung(som(v, st.w)), t = 5 + lung(st.w); return { m: String.raw`\ris{${itx(s)}}${Math.abs(s - t) < 1e-6 ? '=' : String.raw`\lt`}5+${itx(lung(st.w))}=${itx(t)}` }; },
      maniglie: (P, st) => P(1) > .5 ? [{ p: TR.p(som(v, st.w)), col: C.due, muovi: q => { const z = aggancia(som(TR.inv(q), v, -1), .5); st.w = [clamp(z[0], -4.5, 4.5), clamp(z[1], -4, 2)]; } }] : [],
      disegna(P, st) {
        const g = TR, al = P(0), s = som(v, st.w); g.fondo({ al: al * .8 }); g.poligono([[0, 0], v, s], C.ris, { al: al * .5, pieno: .12, bordo: false }); g.freccia(s, C.ris, { al, w: 4.4, testo: 'v + w', a: 'meta', dx: 62, dy: 28 }); g.freccia(v, C.dato, { al, w: 4, testo: 'v', a: 'meta' }); if (lung(st.w) > .1) g.freccia(st.w, C.due, { da: v, al, w: 4, testo: 'w', a: 'meta' });
        const k = P(1), u = 1.22, X = 2.6, L = lung(v), l = lung(st.w), m = lung(s); testo('insieme', [2.3, 2.5], C.muted, { ui: true, size: 18, al: k, align: 'right' }); testo('diretta', [2.3, 1.3], C.muted, { ui: true, size: 18, al: k, align: 'right' });
        rett(X, 2.15, L * u, .7, C.dato, { al: k, pieno: .4 }); if (l > .01) rett(X + L * u, 2.15, l * u, .7, C.due, { al: k, pieno: .4 }); if (m > .01) rett(X, .95, m * u, .7, C.ris, { al: k, pieno: .4 });
      }
    },

/* 6 */ {
      id: 'perp', titolo: 'L’ortogonale di un sottospazio', ruota: VISTA,
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Ortogonale</span>\(W^\perp\) è l’insieme dei vettori perpendicolari a <b>tutti</b> i vettori di \(W\). È un sottospazio. Se \(\dato W\) è un piano di \(\R^3\), \(\due{W^\perp}\) è la retta perpendicolare.</div>
<p data-s="1">Prendo \(\dato W=\langle a_1,a_2\rangle\) con \(a_1=(1,1,0)\), \(a_2=(1,2,1)\). Basta essere perpendicolari ai <b>generatori</b>: se \(x\cdot a_1=0\) e \(x\cdot a_2=0\), allora \(x\cdot(\alpha a_1+\beta a_2)=0\).</p>
<p data-s="2">Quindi è un sistema omogeneo, una riga per generatore: \[\begin{cases}x+y=0\\x+2y+z=0\end{cases}\;\Rightarrow\;\due n=(1,-1,1)\] \(y=-x\), poi \(z=-x-2y=x\). In \(\R^3\) lo stesso vettore viene dal prodotto vettoriale \(a_1\times a_2\).</p>
<p data-s="3">Da qui l’equazione di \(\dato W\): i suoi vettori sono quelli perpendicolari a \(\due n\), cioè \[\dato W:\;\due1\,x\;\due{-\,1}\,y\;\due{+\,1}\,z=0\] I coefficienti dell’equazione <b>sono</b> il vettore di \(W^\perp\).</p>
<p data-s="4">Al contrario: se \(W\) è dato con equazioni, \(W^\perp\) si legge senza conti. In \(\R^4\): \[W:\begin{cases}x-y-z=0\\z-t=0\end{cases}\] \[W^\perp=\langle(1,-1,-1,0),\,(0,0,1,-1)\rangle\]</p>
<div class="box ricorda" data-s="5"><span class="tag">Quanto è grande</span>\(\dim W+\dim W^\perp=n\), e insieme danno tutto lo spazio: \(\R^n=W\oplus W^\perp\). Inoltre \((W^\perp)^\perp=W\).</div>`,
      disegna(P) {
        const al = P(0); sz.assi({ al: al * .8 }); sz.piano(O3, { n }, C.dato, { al, l: 2.35, testo: 'W', dove: [.86, -.86] });
        sz.freccia(a1, C.dato, { al: P(1), testo: 'a_1', w: 4 }); sz.freccia(a2, C.dato, { al: P(1), testo: 'a_2', w: 4 });
        sz.retta(O3, n, C.due, { al: al * .8, l: 2.9, testo: 'W^⊥', w: 2 }); sz.freccia(n, C.due, { al: P(2), testo: 'n', w: 4.4, dx: -18, dy: 14 }); sz.retto(O3, n, a1, C.ink, { al: P(2), l: .32 }); sz.retto(O3, n, a2, C.ink, { al: P(2), l: .32 });
        testo('x − y + z = 0', [11.6, 1.2], C.dato, { size: 26, al: P(3), dritto: true });
      }
    },

/* 7 */ {
      id: 'scomponi', titolo: 'Spezzare un vettore: un pezzo in W, uno in W⊥', ruota: VISTA,
      html: String.raw`
<p data-s="0">Stesso piano \(\dato W\), con \(\due n=(1,-1,1)\), e un vettore \(v=(1,1,3)\). Voglio scriverlo come \(v=\ris p+\due u\), con \(\ris p\in W\) e \(\due u\in W^\perp\). Il modo è uno solo.</p>
<p data-s="1">Il trucco è cominciare dal lato <b>facile</b>: \(W^\perp\) è una retta, e su una retta so proiettare. \[\due u=\frac{v\cdot n}{n\cdot n}\,n=\frac{1-1+3}{3}\,n=(1,-1,1)\]</p>
<p data-s="2">Il resto è la proiezione su \(W\): \[\ris p=v-\due u=(1,1,3)-(1,-1,1)=\ris{(0,2,2)}\] Controllo nell’equazione del piano: \(0-2+2=0\).</p>
<p data-s="3">La <b>distanza</b> di \(v\) da \(W\) è la lunghezza del pezzo che esce dal piano: \[d(v,W)=\lVert\due u\rVert=\sqrt3\] Ogni altro punto di \(W\) è più lontano, ancora per Pitagora.</p>
<div class="box ricorda" data-s="4"><span class="tag">Quale lato scegliere</span>Se \(W\) è dato da <b>una sola</b> equazione, \(W^\perp\) è una retta: proietta lì e sottrai. Non serve nessuna base di \(W\).</div>
<div class="box att" data-s="4"><span class="tag">Leggi bene la domanda</span>\(\due u\) è la proiezione su \(W^\perp\), \(\ris p\) quella su \(W\). Il conto è lo stesso, la risposta no.</div>`,
      disegna(P) {
        const al = P(0), k = P(1), q = P(2); sz.assi({ al: al * .5 }); sz.piano(O3, { n }, C.dato, { al, l: 2.35, testo: 'W', dove: [.86, -.86] }); sz.retta(O3, n, C.due, { al: al * .6, l: 3, testo: 'W^⊥', w: 1.8 });
        sz.freccia(ux, C.due, { al: k, testo: 'u', w: 4.4, dx: -20, dy: 14 }); sz.seg(x, mix(x, ux, clamp(P.lin(1) * 1.6)), C.due, { al: k * .8, w: 2, dash: [6, 6] });
        sz.freccia(px, C.ris, { al: q, testo: 'p', w: 4.6 }); sz.seg(x, mix(x, px, clamp(P.lin(2) * 1.6)), C.due, { al: q, w: P(3) > .5 ? 4 : 2.4, dash: P(3) > .5 ? null : [6, 6] }); sz.retto(px, n, per(-1, px), C.ink, { al: q, l: .32 });
        testo('distanza √3', som(sz.p(som(px, n, .5)), [1.7, 1.1]), C.due, { ui: true, size: 21, al: P(3) }); sz.freccia(x, C.ink, { al, testo: 'v', w: 4.2 });
      }
    },

/* 8 */ {
      id: 'formula', titolo: 'Proiettare con una base ortogonale', ruota: VISTA,
      html: String.raw`
<p data-s="0">Se \(W^\perp\) non è una retta serve l’altra strada: lavorare dentro \(\dato W\), ma con una base <b>ortogonale</b>. Nel nostro piano vanno bene \(\base{w_1}=(1,1,0)\) e \(\base{w_2}=(-1,1,2)\): infatti \(w_1\cdot w_2=0\).</p>
<div class="box def" data-s="1"><span class="tag">Proiezione su W</span>Se \(w_1,\dots,w_k\) è una base <b>ortogonale</b> di \(W\) \[p_W(v)=\frac{v\cdot w_1}{w_1\cdot w_1}w_1+\dots+\frac{v\cdot w_k}{w_k\cdot w_k}w_k\] cioè la somma delle ombre sulle singole rette.</div>
<p data-s="2">Con \(v=(1,1,3)\): \[\tfrac22\,\base{w_1}+\tfrac66\,\base{w_2}=(1,1,0)+(-1,1,2)=\ris{(0,2,2)}\] Lo stesso di prima.</p>
<p data-s="3"><b>Perché funziona.</b> Chiamo \(s\) la somma. Facendo \((v-s)\cdot w_1\) gli altri termini spariscono, perché \(w_i\cdot w_1=0\). Resta \[v\cdot w_1-\frac{v\cdot w_1}{w_1\cdot w_1}\,(w_1\cdot w_1)=0\] e così per ogni \(w_j\): \(v-s\) sta in \(W^\perp\).</p>
<div class="box att" data-s="4"><span class="tag">L’errore più comune</span>Usare la formula con \(a_1=(1,1,0)\), \(a_2=(1,2,1)\), che <b>non</b> sono ortogonali (\(a_1\cdot a_2=3\)). Verrebbe \[\tfrac22a_1+\tfrac66a_2=\errore{(2,3,1)}\] Sta in \(W\), ma \(v-(2,3,1)=(-1,-2,2)\) non è perpendicolare al piano.</div>
<div class="box ricorda" data-s="5"><span class="tag">Due regali</span><ul><li>Se \(W\) è tutto lo spazio, la formula dà le <b>coordinate</b> di \(v\) senza sistemi. In una base ortonormale sono i soli prodotti \(v\cdot w_i\).</li>
<li>Vettori non nulli a due a due ortogonali sono <b>indipendenti</b>: se \(\sum\lambda_iw_i=\underline0\), moltiplico per \(w_j\) e resta \(\lambda_j\lVert w_j\rVert^2=0\).</li></ul></div>`,
      disegna(P) {
        const al = P(0), k = P(2), e = P(4) * (1 - P(5)), g = 1 - .75 * e; sz.assi({ al: al * .4 }); sz.piano(O3, { n }, C.dato, { al, l: 2.35, testo: 'W', dove: [.86, -.86] });
        sz.freccia(w1, C.base, { al, testo: 'w_1', w: 4.4, dy: 6 }); sz.freccia(w2, C.base, { al: al * g, testo: 'w_2', w: 4.4 }); sz.retto(O3, w1, w2, C.ink, { al: al * g, l: .3 });
        sz.seg(x, w1, C.muted, { al: P(1) * g, w: 1.8, dash: [5, 6] }); sz.seg(x, w2, C.muted, { al: P(1) * g, w: 1.8, dash: [5, 6] });
        sz.seg(w1, px, C.base, { al: k * g, w: 2, dash: [7, 6] }); sz.seg(w2, px, C.base, { al: k * g, w: 2, dash: [7, 6] }); sz.freccia(px, C.ris, { al: k, testo: 'p', w: 4.6 }); sz.seg(x, px, C.due, { al: P(3) * g, w: 2.6 }); sz.retto(px, n, per(-1, px), C.ink, { al: P(3) * g, l: .3 });
        sz.freccia(a2, C.dato, { al: e, testo: 'a_2', w: 3.6, dy: 14 }); sz.freccia(falso, C.errore, { al: e, testo: 'sbagliato', w: 4.4, dx: -10, dy: 18, size: 24 }); sz.seg(x, falso, C.errore, { al: e, w: 2, dash: [6, 6] });
        sz.freccia(x, C.ink, { al, testo: 'v', w: 4.2 });
      }
    },

/* 9 */ {
      id: 'gs2', titolo: 'Gram–Schmidt nel piano', dur: { 3: 1.8, 4: 1.6 },
      html: String.raw`
<p data-s="0">Le basi ortogonali sono comode, ma di solito te ne danno una storta: \(\dato{v_1}=(2,1)\), \(\dato{v_2}=(3,4)\). Come la raddrizzo <b>senza cambiare lo spazio</b> generato?</p>
<p data-s="1">Il primo vettore lo tengo: \(\base{w_1}=v_1=(2,1)\).</p>
<p data-s="2">Il secondo ha una parte di troppo, l’ombra su \(w_1\): \[\ris p=\frac{v_2\cdot w_1}{w_1\cdot w_1}\,w_1=\frac{10}5\,(2,1)=\ris{(4,2)}\]</p>
<p data-s="3">La tolgo, e resta solo la parte perpendicolare: \[\base{w_2}=v_2-\ris p=(3,4)-(4,2)=\base{(-1,2)}\]</p>
<p data-s="4">Per averla <b>ortonormale</b> divido ognuno per la sua lunghezza, che qui è \(\sqrt5\) per tutti e due: \[\tfrac1{\sqrt5}(2,1),\qquad\tfrac1{\sqrt5}(-1,2)\]</p>
<div class="box spiega" data-s="5"><span class="tag">Perché lo spazio non cambia</span>\(w_2=v_2-2v_1\) è una combinazione dei vecchi, e \(v_2=w_2+2w_1\) è una combinazione dei nuovi. Si generano a vicenda. E \(w_2\ne\underline0\), altrimenti \(v_2\) sarebbe multiplo di \(v_1\).</div>`,
      disegna(P) {
        const al = P(0), k = P(1), o = P(2), s = P(3), z = P(4), da = per(1 - sp(P.lin(3), .45, 1), pv); pl.fondo({ al: al * .8 }); pl.retta([0, 0], w, C.base, { al: k * .5, w: 1.4 }); pl.griglia(Q2, { al: P(5), col: C.base });
        pl.freccia(pv, C.ris, { al: o * (1 - z), w: 5, testo: 'p', dy: 20 }); pl.seg(v, mix(v, pv, clamp(P.lin(2) * 1.6)), C.muted, { al: o * (1 - z), w: 2, dash: [6, 6] }); pl.retto(pv, per(-1, w), r, C.ink, { al: o * (1 - s), l: .4 });
        pl.freccia(v, C.dato, { al: al * (1 - .65 * s) * (1 - z), testo: 'v_2', w: 4 }); pl.freccia(mix(w, uni(w), z), k > .5 ? C.base : C.dato, { al, testo: z > .5 ? 'q_1' : k > .5 ? 'w_1' : 'v_1', w: 4.4, dy: 24, dx: -6 });
        pl.freccia(mix(r, uni(r), z), C.base, { da, al: s, w: 4.4, testo: z > .5 ? 'q_2' : 'w_2' }); pl.retto([0, 0], w, r, C.ink, { al: s * clamp(P.lin(3) * 6 - 5), l: .4 });
        pl.curva(t => [Math.cos(t), Math.sin(t)], 0, 2 * Math.PI, C.muted, { al: z * .8, w: 1.6, dash: [5, 5] }); testo('raggio 1', pl.p([.95, -.95]), C.muted, { ui: true, size: 18, al: z });
      }
    },

/* 10 */ {
      id: 'gs3', titolo: 'Gram–Schmidt con tre vettori', ruota: VISTA, dur: { 1: 1.8, 3: 2 },
      html: String.raw`
<p data-s="0">Nello spazio: \(\dato{v_1}=(1,1,0)\), \(\dato{v_2}=(1,2,1)\), \(\dato{v_3}=(1,1,3)\). Un vettore alla volta: a ognuno tolgo le ombre su <b>quelli già sistemati</b>.</p>
<p data-s="1">\(\base{w_1}=v_1\). Poi \(v_2\cdot w_1=3\) e \(w_1\cdot w_1=2\): \[w_2=(1,2,1)-\tfrac32(1,1,0)=\big({-\tfrac12},\tfrac12,1\big)\]</p>
<p data-s="2"><b>Il trucco.</b> Moltiplico per \(2\) e continuo con \[\base{w_2}=(-1,1,2)\] Posso: conta solo la <b>direzione</b>. L’ombra su \(w_2\) è la stessa, e l’ortogonalità pure.</p>
<p data-s="3">Al terzo tolgo <b>due</b> ombre. \(v_3\cdot w_1=2\), \(v_3\cdot w_2=6\), \(w_2\cdot w_2=6\): \[\base{w_3}=(1,1,3)-\tfrac22(1,1,0)-\tfrac66(-1,1,2)=\base{(1,-1,1)}\]</p>
<p data-s="4">Solo <b>alla fine</b> divido per le lunghezze \(\sqrt2,\sqrt6,\sqrt3\): \[\tfrac1{\sqrt2}(1,1,0),\;\;\tfrac1{\sqrt6}(-1,1,2),\;\;\tfrac1{\sqrt3}(1,-1,1)\]</p>
<div class="box att" data-s="5"><span class="tag">Tre errori tipici</span><ul>
<li>Togliere le ombre su \(v_1,v_2\) invece che su \(w_1,w_2\).</li>
<li>Normalizzare subito: le radici invadono i conti successivi.</li>
<li>Non controllare. Bastano dieci secondi: \(w_1\cdot w_2\), \(w_1\cdot w_3\), \(w_2\cdot w_3\) devono fare \(0\).</li></ul></div>`,
      disegna(P) {
        const al = P(0), k = P(1), t2 = P(2), h = P(3), z = P(4), v2t = mix(a2, w2f, sp(P.lin(1), .35, 1)), v3t = mix(som(x, w1, -sp(P.lin(3), .1, .5)), w3, sp(P.lin(3), .55, 1)), sh = q => mix(q, per(1.6, uni(q)), z); sz.assi({ al: al * .45 });
        sz.piano(O3, { n }, C.dato, { al: k * .8, l: 2.35 });
        sz.freccia(a2, C.dato, { al: al * (1 - .7 * k) * (1 - t2), testo: 'v_2', w: 3.6, dy: 12 }); sz.freccia(x, C.dato, { al: al * (1 - .7 * h) * (1 - z), testo: 'v_3', w: 3.6, dx: -10 });
        sz.freccia(per(1.5, w1), C.ris, { al: k * (1 - t2) * .9, w: 2.6, dash: [6, 5], testo: '3/2 w_1', dy: 8 }); sz.seg(a2, per(1.5, w1), C.muted, { al: k * (1 - t2), w: 1.8, dash: [5, 6] });
        sz.freccia(sh(w1), k > .5 ? C.base : C.dato, { al, testo: z > .5 ? 'q_1' : k > .5 ? 'w_1' : 'v_1', w: 4.4, dy: 10, dx: k > .5 && t2 < .5 ? -26 : 0 });
        const e = clamp(P.lin(1) * 3 - 1); if (e > 0) sz.freccia(t2 > 0 ? sh(mix(w2f, w2, t2)) : v2t, C.base, { al: e, w: 4.4, testo: z > .5 ? 'q_2' : t2 > .5 ? 'w_2 (doppio)' : 'w_2', dx: t2 > .5 && z < .5 ? 30 : 0 }); sz.retto(O3, w1, w2, C.ink, { al: clamp(P.lin(1) * 6 - 5), l: .28 });
        sz.freccia(px, C.ris, { al: h * (1 - z), w: 2.6, dash: [6, 5], testo: 'ombra di v_3', size: 20, dx: 30 }); sz.seg(x, px, C.muted, { al: h * (1 - z), w: 1.8, dash: [5, 6] }); if (h > 0) sz.freccia(z > 0 ? sh(w3) : v3t, C.base, { al: clamp(P.lin(3) * 5), w: 4.4, testo: z > .5 ? 'q_3' : 'w_3', dx: -12 });
      }
    },

/* 11 */ {
      id: 'esercizio', titolo: 'Esercizio svolto in R⁴',
      html: String.raw`
<p data-s="0">In \(\R^4\) sia \(W\) dato da \(x-y-z=0\) e \(z-t=0\). Trova una base ortonormale di \(W\), una base di \(W^\perp\) e la proiezione di \(v=(3,-1,1,2)\) su \(W\).</p>
<p data-s="1"><b>Base.</b> Liberi \(y\) e \(t\): \(z=t\), \(x=y+t\). Quindi \[\dato{u_1}=(1,1,0,0),\qquad\dato{u_2}=(1,0,1,1)\]</p>
<p data-s="2"><b>Gram–Schmidt.</b> \(u_2\cdot u_1=1\), \(u_1\cdot u_1=2\): \[u_2-\tfrac12u_1=\big(\tfrac12,-\tfrac12,1,1\big)\;\to\;\base{w_2}=(1,-1,2,2)\]</p>
<p data-s="3"><b>Normalizzo.</b> \(w_2\cdot w_2=1+1+4+4=10\): \[\base{q_1}=\tfrac1{\sqrt2}(1,1,0,0),\quad\base{q_2}=\tfrac1{\sqrt{10}}(1,-1,2,2)\]</p>
<p data-s="4"><b>\(W^\perp\)</b> si legge dalle equazioni: \(\langle(1,-1,-1,0),(0,0,1,-1)\rangle\).</p>
<p data-s="5"><b>Proiezione.</b> \(v\cdot w_1=2\), \(v\cdot w_2=3+1+2+4=10\): \[\ris p=\tfrac22w_1+\tfrac{10}{10}w_2=\ris{(2,0,2,2)}\] Il resto \((1,-1,-1,0)\) è proprio uno dei vettori di \(W^\perp\).</p>
<div class="box esame" data-s="6"><span class="tag">All’esame</span>Scrivi la base ortogonale con numeri interi e la usi per <b>tutte</b> le domande dopo; quella con le radici serve solo come risposta. Se l’equazione è <b>una sola</b>, \(W\) ha dimensione \(3\): Gram–Schmidt ha un passo in più, ma per la proiezione conviene passare da \(W^\perp\).</div>`,
      disegna(P) {
        const o = { size: 27, cw: 1.25, rh: 1 }, f = P(3) > .5 ? 3 : P(2) > .5 ? 2 : 1, k = clamp(P(1)), t2 = f === 1 ? 1 - clamp(P(2) * 2) : f === 2 ? clamp(P(2) * 2 - 1) * (1 - clamp(P(3) * 2)) : clamp(P(3) * 2 - 1), a = f === 1 ? P(1) * t2 : t2;
        const E = matrice([[1, -1, -1, 0], [0, 0, 1, -1]], [4.4, 11.2], { ...o, al: P(0), evid: () => P(4) > .5 ? C.due : null, col: () => C.dato }); testo('equazioni di W', [4.4, E.y1 + .6], C.dato, { ui: true, size: 20, al: P(0) }); testo('righe = base di W^⊥', [4.4, E.y0 - .6], C.due, { ui: true, size: 20, al: P(4) });
        const V = f === 1 ? [b1, b2] : f === 2 ? [b1, c2] : [['1/√2', '1/√2', 0, 0], ['1/√10', '−1/√10', '2/√10', '2/√10']], c = f === 1 ? C.dato : C.base; matrice(V, [11.8, 11.2], { ...o, size: f === 3 ? 19 : 27, cw: f === 3 ? 1.68 : 1.25, al: a, col: i => f === 1 && i === 0 ? C.dato : c }); testo(f === 1 ? 'base di W (in riga)' : f === 2 ? 'base ortogonale' : 'base ortonormale', [11.6, 12.8], c, { ui: true, size: 20, al: a });
        const Gm = f === 1 ? [[2, 1], [1, 3]] : f === 2 ? [[2, 0], [0, 10]] : [[1, 0], [0, 1]]; matrice(Gm, [11.6, 7.2], { ...o, size: 32, cw: 1.6, rh: 1.3, al: a, evid: (i, j) => i === j ? f === 3 ? C.ris : null : f === 1 ? C.errore : C.ris }); testo('prodotti scalari fra i due', [11.6, 9], C.muted, { ui: true, size: 18, al: k });
        testo(f === 1 ? 'fuori dalla diagonale: non è 0' : f === 2 ? 'fuori dalla diagonale: 0' : 'è l’identità', [11.6, 5.35], f === 1 ? C.errore : C.ris, { ui: true, size: 19, al: a });
        const q = P(5); testo('v = (3, −1, 1, 2)', [4.4, 7.6], C.ink, { size: 25, al: P(5), dritto: true }); testo('=', [4.4, 6.65], C.ink, { size: 25, al: q }); testo('p = (2, 0, 2, 2)', [4.4, 5.7], C.ris, { size: 25, al: q, dritto: true }); testo('+  (1, −1, −1, 0)', [4.4, 4.7], C.due, { size: 25, al: q, dritto: true }); testo('in W', [8, 5.7], C.ris, { ui: true, size: 19, al: q }); testo('in W^⊥', [8, 4.7], C.due, { ui: true, size: 19, al: q });
        const g = P(6); testo('2 equazioni in R^4: dim W = 2, dim W^⊥ = 2', [8, 2.6], C.muted, { ui: true, size: 19, al: P(1) * (1 - g) }); testo('1 equazione in R^4: dim W = 3, dim W^⊥ = 1', [8, 2.6], C.base, { ui: true, size: 19, al: g });
      }
    },

/* 12 */ {
      id: 'stessa', titolo: 'Vettori con la stessa proiezione', ruota: { yaw: .15, pitch: .3 }, stato: () => ({ s: 1 }),
      html: String.raw`
<p data-s="0">Il vettore \(v=(1,1,3)\) ha proiezione \(\ris p=(0,2,2)\) su \(\dato W=\langle(1,1,0),(1,2,1)\rangle\). Domanda classica: <b>quali altri vettori</b> hanno la stessa proiezione? Muovi il cursore.</p>
<div class="cursori" data-s="0"><label><span>\(s\)</span> <input type="range" data-st="s" min="-1.5" max="1.5" step="0.1"><output data-out="sv"></output></label></div><div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">Posso muovere il vettore solo <b>in verticale rispetto al piano</b>. In formule: \[p_W(x)=p_W(v)\iff p_W(x-v)=\underline0\iff x-v\in W^\perp\]</p>
<p data-s="2">Quindi \[\due L=v+W^\perp=(1,1,3)+\langle(1,-1,1)\rangle\] È la retta per \(v\) perpendicolare al piano. Come punto di partenza va bene anche \(\ris p\).</p>
<p data-s="3"><b>Le equazioni</b>: \(x-v\) deve essere perpendicolare ai generatori di \(W\), cioè \(x\cdot a_i=v\cdot a_i\): \[\begin{cases}x+y=2\\x+2y+z=6\end{cases}\]</p>
<p data-s="4"><b>Il più corto di \(L\).</b> Ogni suo vettore è \(\ris p+s\,\due n\) con \(p\perp n\). Per Pitagora \[\lVert p+s\,n\rVert^2=\lVert p\rVert^2+s^2\lVert n\rVert^2=8+3s^2\] È minimo per \(s=0\): è \(\ris p\) stesso, lungo \(\sqrt8=2\sqrt2\).</p>`,
      uscite: st => ({ sv: it(st.s, 1), m: String.raw`\ris p+${fr(st.s).replace('-', '(-')}${st.s < 0 ? ')' : ''}\,\due n=${vec(som(px, n, st.s).map(z => +z.toFixed(6)))}` }),
      disegna(P, st) {
        const al = P(0), y = som(px, n, st.s); sb.assi({ al: al * .4 }); sb.piano(O3, { n }, C.dato, { al, l: 2.15, testo: 'W', dove: [.86, -.86] }); sb.retta(px, n, C.due, { al: P(2), l: 2.9, testo: 'L', w: 3 });
        sb.seg(px, y, C.due, { al, w: 2.4, dash: [6, 6] }); sb.freccia(px, C.ris, { al, testo: 'p', w: 4.8, dy: 18 }); if (Math.abs(st.s) > .05) { sb.retto(px, per(Math.sign(st.s), n), per(-1, px), C.ink, { al, l: .3 }); sb.freccia(y, C.ink, { al, testo: Math.abs(st.s - 1) < 1e-9 ? 'v' : 'x', w: 4 }); }
        const g = P(4), k = 1.5, X = 3, Y = .95; testo('lunghezza', [2.7, Y + .3], C.muted, { ui: true, size: 18, al: g, align: 'right' }); rett(X, Y, lung(y) * k, .6, C.ink, { al: g, pieno: .4 }); seg([X + lung(px) * k, Y - .2], [X + lung(px) * k, Y + .85], C.ris, { al: g, w: 3 }); testo('minimo √8', [X + lung(px) * k, Y + 1.25], C.ris, { ui: true, size: 18, al: g });
      }
    },

/* 13 */ {
      id: 'matrice', titolo: 'La matrice di una proiezione ortogonale', ruota: { yaw: .3, pitch: .35 },
      html: String.raw`
<p data-s="0">Voglio la matrice \(P\) della proiezione su \(\dato W:\,x-y+z=0\). Al solito: in colonna le immagini di \(e_1,e_2,e_3\). Uso il lato facile, \(p(v)=v-\frac{v\cdot n}{n\cdot n}\,n\), con \(\due n=(1,-1,1)\).</p>
<p data-s="1">\(e_1\cdot n=1\), quindi \[p(e_1)=(1,0,0)-\tfrac13(1,-1,1)=\ris{\tfrac13(2,1,-1)}\] È la prima colonna. Si può andare avanti così con \(e_2\) ed \(e_3\).</p>
<p data-s="2">Oppure tutto insieme. La matrice \(n\,n^T\) (colonna per riga) contiene i prodotti \(n_in_j\), e \[\ris P=I-\frac1{n\cdot n}\,n\,n^T=${terzo(N3)}\]</p>
<p data-s="3">La <b>simmetria</b> rispetto a \(W\) lascia fermo il pezzo in \(W\) e ribalta l’altro: \(s=2p-\mathrm{id}\). \[\base S=2P-I=${terzo(S3)}\]</p>
<p data-s="4"><b>Controlli.</b> \(P\) è simmetrica, ha traccia \(2=\dim W\), e \(P\,n=\underline0\). Gli autovalori di \(S\) si sanno senza conti: \(1,1\) (i vettori di \(W\) stanno fermi) e \(-1\) (su \(n\)).</p>
<div class="box spiega" data-s="5"><span class="tag">Se W ha una base qualsiasi</span>Con una base di \(W\) nelle colonne di \(A\) vale \(P=A(A^TA)^{-1}A^T\). Se la base è ortonormale \(A^TA=I\) e resta \(P=AA^T\). Comoda quando né \(W\) né \(W^\perp\) sono rette.</div>
<div class="box att" data-s="5"><span class="tag">Attento a quale matrice scrivi</span>\(\frac1{n\cdot n}nn^T\) da sola è la proiezione sulla <b>retta</b> \(W^\perp\): ha traccia \(1\).</div>`,
      disegna(P) {
        const g = spazio({ c: [4.6, 6.6], u: 2.5, L: 1.75 }), al = P(0), k = P(1), e = [1, 0, 0], pe = Pm.map(R => R[0]), se = Sm.map(R => R[0]), q = P(3); g.assi({ al: al * .7 }); g.piano(O3, { n }, C.dato, { al, l: 1.4, testo: 'W', dove: [.84, .84] }); g.freccia(per(.9, n), C.due, { al, testo: 'n', w: 3.6 });
        g.seg(e, mix(e, q > 0 ? mix(pe, se, q) : pe, k), C.due, { al: k, w: 2.2, dash: [6, 6] }); g.freccia(pe, C.ris, { al: k, testo: 'p(e_1)', w: 4.4, dy: 4 }); g.freccia(se, C.base, { al: q, testo: 's(e_1)', w: 4 }); g.freccia(e, C.ink, { al, testo: 'e_1', w: 4, dy: 8 });
        const o = { size: 25, cw: .95, rh: .95 }; matrice(nn, [13.2, 11.4], { ...o, al: P(2), nome: 'nn^T =', col: () => C.due }); matrice(N3, [13.2, 7.4], { ...o, al: k, nome: 'P = 1/3', vis: (i, j) => j ? P(2) : 1, col: () => C.ris, evid: (i, j) => P(4) > .5 && i === j ? C.ris : null }); matrice(S3, [13.2, 3.4], { ...o, al: q, nome: 'S = 1/3', col: () => C.base, evid: (i, j) => P(4) > .5 && i === j ? C.base : null });
        testo('traccia 6/3 = 2', [13.2, 5.35], C.ris, { ui: true, size: 18, al: P(4) }); testo('traccia 3/3 = 1', [13.2, 1.35], C.base, { ui: true, size: 18, al: P(4) });
      }
    },

/* 14 */ {
      id: 'ortogonali', titolo: 'Matrici ortogonali',
      html: String.raw`
<p data-s="0">Metto in colonna la base ortonormale trovata con Gram–Schmidt: \[Q=\big(\base{q_1}\;\base{q_2}\big)=\tfrac1{\sqrt5}\begin{pmatrix}2&-1\\1&2\end{pmatrix}\] Che cos’ha di speciale?</p>
<p data-s="1">Calcolo \(Q^TQ\). Le righe di \(Q^T\) sono le colonne di \(Q\), quindi al posto \((i,j)\) c’è \(q_i\cdot q_j\): \(1\) sulla diagonale, \(0\) fuori. Viene \(I\).</p>
<div class="box def" data-s="2"><span class="tag">Matrice ortogonale</span>\(Q\) quadrata con \(Q^TQ=I\). Equivale a dire: le <b>colonne</b> sono una base <b>ortonormale</b>; oppure \(Q^{-1}=Q^T\). L’inversa è gratis.</div>
<p data-s="3">Conserva prodotti scalari, quindi <b>lunghezze e angoli</b> (è un’isometria): \[(Qv)\cdot(Qw)=(Qv)^TQw=v^T\underbrace{Q^TQ}_{I}w=v\cdot w\]</p>
<div class="box spiega" data-s="4"><span class="tag">Il prodotto di ortogonali è ortogonale</span>Siano \(A^TA=I\) e \(B^TB=I\). La trasposta di un prodotto inverte l’ordine: \[(AB)^T(AB)=B^T\underbrace{A^TA}_{I}B=B^TB=I\] È una dimostrazione da saper scrivere: due righe.</div>
<p data-s="5"><b>Il determinante</b> è \(\pm1\): per Binet \(1=\det(Q^TQ)=\det(Q)^2\).</p>
<div class="box att" data-s="6"><span class="tag">Il nome inganna</span>Colonne ortogonali <b>non basta</b>: \(\begin{pmatrix}2&-1\\1&2\end{pmatrix}\), senza dividere per \(\sqrt5\), non è ortogonale. E \(\det=\pm1\) non basta: \(\begin{pmatrix}1&1\\0&1\end{pmatrix}\) ha determinante \(1\) ma allunga \((0,1)\).</div>`,
      disegna(P) {
        const al = P(0), k = P(1), f = P(4) * (1 - P(6)), o = { size: 25, cw: 1.55, rh: 1.15 }, q = P(6), a = al * (1 - f), Q0 = [['2/√5', '−1/√5'], ['1/√5', '2/√5']], QT = [['2/√5', '1/√5'], ['−1/√5', '2/√5']], fase = clamp(P.lin(1) * 4, 0, 3.99) | 0, fin = P.lin(1) >= 1;
        const E = (i, j) => !fin && k > 0 ? [i, j] : null; void E; const ri = fase >> 1, cj = fase & 1, su = k > 0 && !fin;
        const Y = 11.3; matrice(QT, [3.2, Y], { ...o, al: a * k * (1 - q), col: () => C.base, evid: i => su && i === ri ? C.base : null }); const X0 = mix(3.6, 7.6, k); matrice(Q0, [X0, Y], { ...o, al: a * (1 - q), col: () => C.base, evid: (i, j) => su && j === cj ? C.base : null }); testo('Q^T', [3.2, Y + 1.75], C.ink, { size: 24, al: a * k * (1 - q) }); testo('Q', [X0, Y + 1.75], C.ink, { size: 24, al: a * (1 - q) });
        testo('=', [9.95, Y], C.ink, { size: 30, al: a * k * (1 - q) }); matrice([[1, 0], [0, 1]], [11.9, Y], { ...o, size: 30, cw: 1.2, al: a * k * (1 - q), vis: (i, j) => fin ? 1 : fase > 2 * i + j ? 1 : fase === 2 * i + j ? .9 : 0, col: () => C.ris });
        /* la figura che si muove rigidamente */
        const g = piano({ in: [.6, .6, 14.8, 8.2], u: 1.75, c: [1, 1.1] }), m = P(3), th = Math.atan2(1, 2) * m, Rm = [[Math.cos(th), -Math.sin(th)], [Math.sin(th), Math.cos(th)]], sh = [[1, 0], [0, 1]], K = q > 0 ? mix(sh, [[1, 1], [0, 1]], q) : Rm, F = [[1, .0], [1, 2], [2.4, 2], [2.4, 1.6], [1.4, 1.6], [1.4, 1.1], [2, 1.1], [2, .7], [1.4, .7], [1.4, 0]];
        const b = al * (1 - f); g.fondo({ al: b * .7 }); g.poligono(F, C.dato, { al: b * (m > 0 ? .5 : .0), pieno: .1, w: 1.2 }); g.poligono(F.map(z => app(K, z)), q > .3 ? C.errore : C.ris, { al: b * Math.max(m, 0), pieno: .3 }); const c1 = q > 0 ? app(K, [1, 0]) : uni(w), c2 = q > 0 ? app(K, [0, 1]) : uni(r);
        g.freccia(c1, C.base, { al: b, testo: q > .5 ? '(1, 0)' : 'q_1', w: 4.4, dy: 20 }); g.freccia(c2, C.base, { al: b, testo: q > .5 ? '(1, 1)' : 'q_2', w: 4.4 }); if (q < .1) g.retto([0, 0], w, r, C.ink, { al: b, l: .36 });
        testo('figura spostata, non deformata', [10.6, 1.3], C.ris, { ui: true, size: 19, al: b * m * (1 - q) }); testo('det = 1, ma la figura si deforma', [8, Y], C.errore, { ui: true, size: 22, al: q });
        /* blocchi del prodotto */
        const B = (t, X, y, cc, aa) => { rett(X - .95, y - .85, 1.9, 1.7, cc, { al: aa, pieno: .16, r: .25 }); testo(t, [X, y], cc, { size: 32, al: aa }); }, l = P.lin(4), s = sp(l, .55, 1), chiaro = clamp(l * 3) * f; testo('(AB)^T (AB)', [8, 12.2], C.ink, { size: 32, al: f }); const sc = sp(l, .5, .95) * f; [10.95, 7.8].forEach((y, i) => testo('=', [8, y], C.ink, { size: 26, al: i ? sc : chiaro }));
        B('B^T', 4.85, 9.5, C.due, chiaro); B('A^T', 6.95, 9.5, C.dato, chiaro); B('A', 9.05, 9.5, C.dato, chiaro); B('B', 11.15, 9.5, C.due, chiaro); rett(5.85, 8.5, 4.3, 2, C.ris, { al: sc, pieno: 0, w: 2.4, r: .3 }); testo('= I', [13, 9.5], C.ris, { size: 24, al: sc });
        B('B^T', mix(4.85, 6.95, s), mix(9.5, 6.3, s), C.due, sc); B('B', mix(11.15, 9.05, s), mix(9.5, 6.3, s), C.due, sc); testo('= I', [11.2, 6.3], C.ris, { size: 32, al: sc }); testo('det(Q)^2 = 1,  det(Q) = ±1', [8, 3.2], C.ris, { size: 30, al: f * P(5), dritto: true });
      }
    },

/* 15 */ {
      id: 'piano', titolo: 'Nel piano: girare o ribaltare', stato: () => ({ a: 40, tipo: 0 }),
      html: String.raw`
<p data-s="0">La prima colonna di una matrice ortogonale \(2\times2\) ha lunghezza \(1\): è \((\cos\varphi,\sin\varphi)\). La seconda è perpendicolare e lunga \(1\): solo <b>due scelte</b>, una opposta all’altra. Muovi \(\varphi\) e cambia tipo.</p>
<div class="cursori" data-s="0"><label><span>\(\varphi\)</span> <input type="range" data-st="a" min="-180" max="180" step="5"><output data-out="g"></output></label></div><div class="bottoni" data-s="0"><button class="btn sm" data-az="cambia">Cambia la seconda colonna</button></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<div class="box def" data-s="1"><span class="tag">Determinante 1: rotazione</span>\[\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}\] Gira tutto di \(\varphi\) in senso antiorario. La F resta una F.</div>
<div class="box def" data-s="2"><span class="tag">Determinante −1: simmetria</span>\[\begin{pmatrix}\cos\varphi&\sin\varphi\\\sin\varphi&-\cos\varphi\end{pmatrix}\] Ribalta rispetto alla retta inclinata di <b>\(\varphi/2\)</b>. La F diventa allo specchio.</div>
<p data-s="3"><b>Perché \(\varphi/2\)?</b> La prima colonna è l’immagine di \(e_1\). Uno specchio che porta l’angolo \(0\) nell’angolo \(\varphi\) deve stare a metà strada. Per esempio \(\varphi=90^\circ\) dà \(\begin{pmatrix}0&1\\1&0\end{pmatrix}\), che scambia le coordinate: l’asse è \(y=x\), a \(45^\circ\).</p>`,
      azioni: { cambia: st => { st.tipo = 1 - st.tipo; } },
      uscite: st => { const c = Math.cos(st.a * Math.PI / 180), s = Math.sin(st.a * Math.PI / 180), f = z => num(z, 2).replace('−', '-').replace('.', '{,}'); return { g: num(st.a, 0) + '°', m: st.tipo ? String.raw`\begin{pmatrix}${f(c)}&${f(s)}\\${f(s)}&${f(-c)}\end{pmatrix}` : String.raw`\begin{pmatrix}${f(c)}&${f(-s)}\\${f(s)}&${f(c)}\end{pmatrix}`, frase: st.tipo ? `det = −1: simmetria rispetto alla retta a ${num(st.a / 2, 1)}°` : `det = 1: rotazione di ${num(st.a, 0)}°` }; },
      disegna(P, st) {
        const g = piano({ u: 2.1, c: [0, 0] }), al = P(0), a = st.a * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), K = st.tipo ? [[c, s], [s, -c]] : [[c, -s], [s, c]], F = [[1.15, .3], [1.15, 1.9], [2.2, 1.9], [2.2, 1.55], [1.5, 1.55], [1.5, 1.25], [1.95, 1.25], [1.95, .92], [1.5, .92], [1.5, .3]];
        g.fondo({ al: al * .7 }); g.curva(t => [Math.cos(t), Math.sin(t)], 0, 2 * Math.PI, C.muted, { al: al * .5, w: 1.4 }); if (st.tipo) g.retta([0, 0], [Math.cos(a / 2), Math.sin(a / 2)], C.due, { al, w: 2.6, testo: 'asse, φ/2', verso: 1 });
        g.poligono(F, C.dato, { al: al * .7, pieno: .14 }); g.poligono(F.map(z => app(K, z)), C.ris, { al, pieno: .34 }); if (Math.abs(st.a) > 12) g.arco([0, 0], [1, 0], [c, s], C.ink, { al, r: 1.1, testo: 'φ' });
        g.freccia([c, s], C.base, { al, testo: 'q_1', w: 4.4 }); g.freccia([K[0][1], K[1][1]], C.base, { al, testo: 'q_2', w: 4.4 }); g.retto([0, 0], [c, s], [K[0][1], K[1][1]], C.ink, { al, l: .36 });
      }
    },

/* 16 */ {
      id: 'tre', titolo: 'Riconoscere una matrice ortogonale 3×3', ruota: { yaw: .5, pitch: .4 }, dur: { 1: 2.4 },
      html: String.raw`
<p data-s="0">Due matrici e una domanda: che trasformazioni sono? \[R=${pm(R3)},\qquad S=${terzo(S3)}\] Primo controllo per tutte e due: colonne di norma \(1\) e a due a due ortogonali. Fatto.</p>
<p data-s="1"><b>\(\det R=1\): rotazione</b> attorno a una retta. Qui \(e_1\to e_2\to e_3\to e_1\).</p>
<p data-s="2"><b>L’asse</b> è fatto dai vettori che stanno fermi, \(\mathrm{Ker}(R-I)\): da \(z=x\), \(x=y\) viene \[\base{\langle(1,1,1)\rangle}\]</p>
<p data-s="3"><b>L’angolo</b> esce dalla traccia: \[\mathrm{tr}(R)=1+2\cos\theta\] Qui \(0=1+2\cos\theta\), \(\cos\theta=-\frac12\), \(\theta=120^\circ\). Vale perché, in una base ortonormale che comincia con l’asse, la diagonale è \(1,\cos\theta,\cos\theta\), e la traccia non dipende dalla base.</p>
<p data-s="4"><b>\(\det S=-1\)</b>, \(S=S^T\), traccia \(1\): <b>simmetria rispetto a un piano</b>. Gli autovalori sono \(1,1,-1\).</p>
<p data-s="5"><b>Il piano</b> è di nuovo \(\mathrm{Ker}(S-I)\): la prima riga di \(S-I\) è \(\frac13(-2,2,-2)\), e le altre sono sue multiple. Quindi \[\dato{x-y+z=0},\qquad\due{n=(1,-1,1)},\quad Sn=-n\]</p>
<div class="box esame" data-s="6"><span class="tag">All’esame, in ordine</span>1) \(A^TA=I\); 2) il segno del determinante; 3) \(\mathrm{Ker}(A-I)\): è una retta (asse) se \(\det=1\), un piano se è una simmetria; 4) per le rotazioni, la traccia. Traccia \(-1\) vuol dire mezzo giro.</div>`,
      disegna(P) {
        const g = spazio({ c: [7.4, 6.2], u: 2.9, L: 1.75 }), al = P(0), f = P(4), a = al * (1 - f), th = 2 * Math.PI / 3 * P(1), u = uni([1, 1, 1]), rot = z => som(som(per(Math.cos(th), z), cross(u, z), Math.sin(th)), u, (1 - Math.cos(th)) * sca(u, z)), E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
        g.assi({ al: al * .6 }); g.poligono(E, C.dato, { al: a, pieno: .1 }); g.poligono(E.map(rot), C.ris, { al: a, pieno: .16 }); E.forEach((e, i) => { g.freccia(e, C.dato, { al: a * .5, w: 2.4, testo: 'e_' + (i + 1), dx: [-16, 16, 14][i], dy: [4, 4, -8][i] }); g.freccia(rot(e), C.ris, { al: a * P(1), w: 4 }); });
        for (let i = 0; i < 3; i++) g.curva(t => { const z = E[i]; return som(som(per(Math.cos(t), z), cross(u, z), Math.sin(t)), u, (1 - Math.cos(t)) * sca(u, z)); }, 0, Math.max(th, .01), C.ris, { al: a * P(1) * .7, w: 1.6, dash: [4, 5] });
        g.retta(O3, [1, 1, 1], C.base, { al: a * P(2), l: 1.9, testo: 'asse (1, 1, 1)', w: 3 }); testo('θ = 120°', [12.8, 4.2], C.ris, { ui: true, size: 24, al: a * P(3) });
        const q = [1.1, .5, 1], k = P(5), pq = app(Pm, q), sq = app(Sm, q); g.piano(O3, { n }, C.dato, { al: f, l: 1.6, testo: k > .5 ? 'x − y + z = 0' : 'piano fisso', size: 22, dove: [.1, -1.32] }); g.freccia(q, C.ink, { al: f, testo: 'v', w: 4 }); g.freccia(mix(q, sq, f), C.ris, { al: f, testo: 'Sv', w: 4 }); g.seg(q, mix(q, sq, f), C.due, { al: f, w: 2, dash: [6, 6] }); g.punto(pq, C.ink, { al: f, r: 4 }); g.freccia(per(.8, n), C.due, { al: k, testo: 'n', w: 3.6 }); g.freccia(per(-.8, n), C.due, { al: k * .7, testo: 'Sn', w: 3, dash: [6, 5] });
      }
    },

/* 17 */ {
      id: 'completa', titolo: 'Completare a una base ortonormale', ruota: { yaw: -.3, pitch: .5 }, stato: () => ({ a: 0 }),
      html: String.raw`
<p data-s="0">Ho \(\base{v_1}=\frac13(1,2,2)\), di lunghezza \(1\). Voglio altri due vettori che con lui formino una base ortonormale di \(\R^3\).</p>
<p data-s="1"><b>1.</b> Devono stare nel piano perpendicolare: \[\dato{v_1^\perp}:\;x+2y+2z=0\] Ne scelgo uno a occhio, il più semplice: \(\due{u_2}=(0,1,-1)\).</p>
<p data-s="2"><b>2.</b> Il terzo è perpendicolare a tutti e due. Sistema, oppure prodotto vettoriale: \[(1,2,2)\times(0,1,-1)=\ris{(-4,1,1)}\]</p>
<p data-s="3"><b>3.</b> Divido per le lunghezze \(\sqrt2\) e \(\sqrt{18}=3\sqrt2\): \[\tfrac13(1,2,2),\quad\tfrac1{\sqrt2}(0,1,-1),\quad\tfrac1{3\sqrt2}(-4,1,1)\]</p>
<p data-s="4">Le risposte giuste sono <b>infinite</b>: la coppia può girare nel piano. Provaci. Con \((2,1,-2)\) e \((2,-2,1)\), lunghi \(3\), non compare nemmeno una radice.</p>
<div class="cursori" data-s="4"><label><span>gira</span> <input type="range" data-st="a" min="0" max="360" step="5"><output data-out="g"></output></label></div>
<div class="box ricorda" data-s="5"><span class="tag">Le coordinate, gratis</span>In una base ortonormale la coordinata \(i\) è \(v\cdot v_i\). La prima di \((3,0,3)\) è \[(3,0,3)\cdot\tfrac13(1,2,2)=\tfrac93=3\] qualunque sia il resto della base.</div>`,
      uscite: st => ({ g: num(st.a, 0) + '°' }),
      disegna(P, st) {
        const g = spazio({ c: [7.8, 5.9], u: 3.1, L: 1.6 }), al = P(0), t = st.a * Math.PI / 180, q1 = uni(o1), A2 = uni(o2), A3 = uni(o3), g2 = som(per(Math.cos(t), A2), A3, Math.sin(t)), g3 = som(per(-Math.sin(t), A2), A3, Math.cos(t)); g.assi({ al: al * .5 });
        g.piano(O3, { n: o1 }, C.dato, { al: P(1), l: 1.2, testo: 'v_1^⊥', dove: [.86, .55] }); g.curva(s => som(per(Math.cos(s), A2), A3, Math.sin(s)), 0, 2 * Math.PI, C.muted, { al: P(4) * .8, w: 1.6, dash: [5, 5] });
        g.freccia(g2, C.due, { al: P(1), testo: 'v_2', w: 4.4 }); g.freccia(g3, C.ris, { al: P(2), testo: 'v_3', w: 4.4 }); g.freccia(q1, C.base, { al, testo: 'v_1', w: 4.6 }); g.retto(O3, q1, g2, C.ink, { al: P(1), l: .16 }); g.retto(O3, q1, g3, C.ink, { al: P(2), l: .16 }); g.retto(O3, g2, g3, C.ink, { al: P(2), l: .16 });
      }
    },

/* 18 */ {
      id: 'laboratorio', titolo: 'Laboratorio: raddrizza una base', stato: () => ({ a: [3, 1], b: [2, 3] }),
      html: String.raw`
<p data-s="0">Trascina \(\dato{v_1}\) e \(\dato{v_2}\): Gram–Schmidt lavora in diretta. In verde l’ombra tolta, in ocra il risultato.</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0"><span data-tex="q"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<div data-s="1"><p>Quattro esperimenti:</p><ol>
<li>rendi i due vettori già perpendicolari: l’ombra sparisce e \(w_2=v_2\);</li>
<li>mettili sulla stessa retta: \(w_2=\underline0\). Gram–Schmidt <b>si accorge</b> che erano dipendenti;</li>
<li>muovi \(v_2\) parallelamente a \(v_1\): \(w_2\) <b>non cambia</b>;</li>
<li>scambia i due vettori: viene un’altra base. L’ordine conta.</li></ol></div>
<div class="bottoni" data-s="1"><button class="btn sm" data-az="scambia">Scambia v₁ e v₂</button></div>
<div class="box spiega" data-s="2"><span class="tag">Un controllo che si vede</span>Il parallelogramma di \(v_1,v_2\) e il rettangolo di \(w_1,w_2\) hanno la stessa area: ho solo fatto scivolare un lato. Infatti \(\det(w_1\;w_2)=\det(v_1\;v_2)\).</div>`,
      azioni: { scambia: st => { [st.a, st.b] = [st.b, st.a]; } },
      uscite: st => { const k = sca(st.b, st.a) / sca(st.a, st.a), z = som(st.b, st.a, -k), d = lung(z) > 1e-9; return { m: String.raw`\base{w_2}=${vec(st.b)}-${k < 0 ? '(' + fr(k) + ')' : fr(k)}\,${vec(st.a)}=${vec(z)}`, q: d ? String.raw`Q=${pm(T([uni(st.a), uni(z)]))}` : String.raw`w_2=\underline0`, frase: !d ? 'I due vettori sono dipendenti: non sono una base.' : Math.abs(k) < 1e-9 ? 'Erano già ortogonali.' : `Coefficiente dell’ombra: ${radi(k)}.` }; },
      maniglie: (P, st) => ['a', 'b'].map(k => ({ p: LB.p(st[k]), col: C.dato, muovi: q => { const z = aggancia(LB.inv(q)); if (z[0] || z[1]) st[k] = [clamp(z[0], -4, 4), clamp(z[1], -3, 4)]; } })),
      disegna(P, st) {
        const g = LB, al = P(0), k = sca(st.b, st.a) / sca(st.a, st.a), p = per(k, st.a), z = som(st.b, p, -1), d = lung(z) > 1e-9; g.fondo({ al: al * .8 }); g.retta([0, 0], st.a, C.base, { al: al * .4, w: 1.3 });
        g.poligono([[0, 0], st.a, som(st.a, st.b), st.b], C.dato, { al: P(2), pieno: .12, w: 1 }); if (d) g.poligono([[0, 0], st.a, som(st.a, z), z], C.base, { al: P(2), pieno: .16, w: 1 });
        if (lung(p) > .05) g.freccia(p, C.ris, { al, w: 6.5, testo: 'ombra', dy: 20, size: 20 }); g.seg(st.b, p, C.muted, { al, w: 1.8, dash: [6, 6] }); g.freccia(st.b, C.dato, { al, w: 3.6, testo: 'v_2' }); g.freccia(st.a, C.dato, { al, w: 3.6, testo: 'v_1 = w_1', dx: 14, dy: 30 }); if (d) { g.freccia(z, C.base, { al, w: 4.4, testo: 'w_2', dx: -8 }); g.retto([0, 0], st.a, z, C.ink, { al, l: .4 }); }
      }
    },

/* 19 */ {
      id: 'passi', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0">Quasi tutte le domande su \(W\le\R^n\) si fanno con gli stessi quattro attrezzi. Decidi prima quale lato è il più facile.</p>
<p data-s="1"><b>\(W^\perp\).</b> \(W\) dato con generatori: risolvi \(w_i\cdot x=0\). Dato con equazioni: i coefficienti sono già la risposta.</p>
<p data-s="2"><b>Base ortonormale.</b> Gram–Schmidt con numeri interi, controllo dei prodotti scalari, radici solo alla fine.</p>
<p data-s="3"><b>Proiezione su \(W\).</b> Se \(W^\perp=\langle n\rangle\): \(v-\frac{v\cdot n}{n\cdot n}n\). Altrimenti la somma delle ombre su una base <b>ortogonale</b> di \(W\).</p>
<p data-s="4"><b>Distanza</b> da \(W\): la norma del resto \(v-p\). <b>Stessa proiezione</b>: \(v+W^\perp\), e il più corto è \(p\).</p>
<div class="box esame" data-s="5"><span class="tag">Il controllo da scrivere sempre</span>“\(p\) soddisfa le equazioni di \(W\)” e “\(v-p\) è ortogonale ai generatori di \(W\)”. Due righe, e la risposta è certamente giusta.</div>`,
      disegna(P) {
        const riga = (k, y, t) => { const a = P(k); punto([1.2, y], C.base, { al: a, r: 15 }); scritta(String(k), [1.2, y], C.fondo, { ui: true, size: 22, al: a, alone: false }); testo(t, [2.1, y], C.ink, { ui: true, size: 20, al: a, align: 'left' }); }, tx = (s, y, c, k) => testo(s, [15.4, y], c, { size: 25, al: P(k), align: 'right', dritto: true });
        riga(1, 12, 'l’ortogonale'); tx('W: x − y + z = 0', 12.35, C.dato, 1); tx('W^⊥ = ⟨(1, −1, 1)⟩', 11.35, C.due, 1);
        riga(2, 9, 'base ortogonale'); tx('(1, 1, 0),  (−1, 1, 2)', 9.35, C.base, 2); tx('norme: √2 e √6', 8.35, C.muted, 2);
        riga(3, 6, 'proiezione'); tx('(1, 1, 3) − 3/3 (1, −1, 1)', 6.35, C.ink, 3); tx('= (0, 2, 2)', 5.35, C.ris, 3);
        riga(4, 3, 'distanza'); tx('‖(1, −1, 1)‖ = √3', 3.35, C.due, 4); tx('0 − 2 + 2 = 0  ✓', 2.35, C.ris, 5);
        [10.4, 7.4, 4.4].forEach((y, i) => seg([.8, y], [15.4, y], C.linea, { al: P(i + 2), w: 1.2 }));
      }
    },

/* 20 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> Qual è la proiezione ortogonale di \((2,4)\) sulla retta \(\langle(1,1)\rangle\)?</p>
<button data-r="no">\((6,6)\)</button><button data-r="si">\((3,3)\)</button><button data-r="no">\(3\)</button></div>
<p data-s="1">\(\frac{2+4}{1+1}(1,1)=(3,3)\). \((6,6)\) dimentica di dividere per \(w\cdot w\); \(3\) è solo il coefficiente, la proiezione è un vettore.</p>
<div class="domanda" data-s="1"><p><b>2.</b> In \(\R^3\) sia \(W:\,x-2y+z=0\). Quale è una base di \(W^\perp\)?</p>
<button data-r="no">\((2,1,0),\ (-1,0,1)\)</button><button data-r="si">\((1,-2,1)\)</button><button data-r="no">\((1,2,1)\)</button></div>
<p data-s="2">I coefficienti dell’equazione. I due vettori della prima risposta sono invece una base di \(W\).</p>
<div class="domanda" data-s="2"><p><b>3.</b> Con Gram–Schmidt trovi \(w_2=\big(\frac12,1,-\frac12\big)\). Puoi continuare con \((1,2,-1)\)?</p>
<button data-r="si">Sì, è la stessa direzione</button><button data-r="no">Sì, ma alla fine devo dividere per 2</button><button data-r="no">No, cambia lo spazio generato</button></div>
<p data-s="3">Un multiplo non nullo genera la stessa retta ed è ortogonale agli stessi vettori. Alla fine dividi per la <b>sua</b> norma, \(\sqrt6\), e basta.</p>
<div class="domanda" data-s="3"><p><b>4.</b> \(\begin{pmatrix}1&1\\1&-1\end{pmatrix}\) è una matrice ortogonale?</p>
<button data-r="no">Sì, le colonne sono ortogonali</button><button data-r="no">Sì, è simmetrica</button><button data-r="si">No, le colonne non hanno norma 1</button></div>
<p data-s="4">Le colonne sono lunghe \(\sqrt2\), e \(A^TA=2I\). Diventa ortogonale dividendo per \(\sqrt2\): allora è una simmetria del piano.</p>`,
      disegna(P) {
        const al = P(0), f = P(3) > .5 ? 3 : P(2) > .5 ? 2 : P(1) > .5 ? 1 : 0, e = k => clamp(P(k) * 2 - 1), g = piano({ u: 1.9, c: [1.6, 2.2] });
        if (f === 0) { const q = P(1); g.fondo({ al }); g.retta([0, 0], [1, 1], C.due, { al: al * .6, w: 1.6 }); g.freccia([2, 4], C.dato, { al, testo: '(2, 4)', w: 4 }); g.freccia([1, 1], C.due, { al, testo: '(1, 1)', w: 4, dx: 26, dy: 12 }); void q; }
        if (f === 1) { const a = e(1); sz.assi({ al: a * .6 }); sz.piano(O3, { n: [1, -2, 1] }, C.dato, { al: a, l: 2.6, testo: 'W', dove: [.86, -.86] }); testo('x − 2y + z = 0', [8, 1.6], C.dato, { size: 30, al: a, dritto: true }); }
        if (f === 2) { const a = e(2); g.fondo({ al: a * .4, assi: false }); g.freccia([3, 0], C.base, { da: [0, 1], al: a, w: 4.4, testo: 'w_1' }); g.freccia([0, 1.5], C.base, { da: [0, 1], al: a, w: 5, testo: 'w_2', dx: -34, dy: 26 }); g.freccia([0, 3], C.ris, { da: [0, 1], al: a * .7, w: 3, dash: [7, 6], testo: '2w_2' }); g.retto([0, 1], [1, 0], [0, 1], C.ink, { al: a, l: .4 }); }
        if (f === 3) { const a = e(3); const h = piano({ u: 3.4, c: [.4, 0] }); h.fondo({ al: a }); h.curva(t => [Math.cos(t), Math.sin(t)], 0, 2 * Math.PI, C.muted, { al: a, w: 1.8, dash: [5, 5] }); h.freccia([1, 1], C.base, { al: a, testo: '(1, 1)', w: 4.4 }); h.freccia([1, -1], C.base, { al: a, testo: '(1, −1)', w: 4.4 }); h.retto([0, 0], [1, 1], [1, -1], C.ink, { al: a, l: .4 }); testo('raggio 1', h.p([-1, .95]), C.muted, { ui: true, size: 19, al: a }); }
      }
    },

/* 21 */ {
      id: 'fine', titolo: 'In tre righe', ruota: VISTA,
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>L’ombra di \(v\) su \(w\) è \(\dfrac{v\cdot w}{w\cdot w}\,w\). Tutto il resto si costruisce con questa formula: Cauchy–Schwarz, proiezioni, Gram–Schmidt.</li>
<li>\(v=p+u\) con \(p\in W\) e \(u\in W^\perp\): calcola il pezzo più facile e sottrai. Per sommare le ombre serve una base <b>ortogonale</b>.</li>
<li>\(Q^TQ=I\) vuol dire colonne ortonormali: \(Q\) conserva lunghezze e angoli, e l’inversa è la trasposta.</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="euc-perp,euc-gs,euc-proiezione,euc-matrice,euc-ortogonale,euc-completa"></div>`,
      disegna(P, st, t) {
        const al = P(0), a = t * .6, q = som(per(2.1 * Math.cos(a), uni(w1)), uni(w2), 2.1 * Math.sin(a)), z = som(q, n, .8 + .35 * Math.sin(1.7 * a)); sz.assi({ al: al * .4 }); sz.piano(O3, { n }, C.dato, { al, l: 2.35 }); sz.freccia(q, C.ris, { al, w: 4.4 }); sz.seg(z, q, C.due, { al, w: 2.4, dash: [6, 6] }); sz.freccia(z, C.base, { al, w: 4.2 }); sz.retto(q, n, per(-1, q), C.ink, { al, l: .3 });
      }, vivo: true
    }
    ]
  });
}
