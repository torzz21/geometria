/* Lezione: spazi vettoriali, sottospazi, generatori (capitoli 10, 11 e 12 degli appunti). */
{
  const { C, mix, sp, clamp, seg, rett, punto, freccia, testo, scritta, didascalia, formula, piano, spazio, matrice, riduzione, aggancia, som, per, app, sca, uni } = M;
  const { pm, col, vec, fr, T, mul, rref, rg, ker } = G;

  /* esempio guida: il piano W: x - y + 2z = 0 di R^3, generato da v1 e v2 */
  const n = [1, -1, 2], v1 = [1, 1, 0], v2 = [0, 2, 1], vs = som(v1, v2), O = [0, 0, 0], A0 = uni(v1), B0 = uni(som(v2, A0, -sca(v2, A0))), e = [0, -1, 1], fuori = [1, 1, 1], VISTA = { yaw: .15, pitch: .5 };
  const w1 = som(per(2, v1), v2, -1);                                        /* 2v1 - v2, sta in W */
  /* secondo piano Z: x + y = 0; retta comune */
  const m = [1, 1, 0], d0 = [-1, 1, 1], z0 = [1, -1, 0];
  /* sistema in R^4: la terza equazione è 2·prima + seconda */
  const E = [[1, 1, 0, -1], [1, 2, 1, 1], [3, 4, 1, -1]], RE = rref(E).R, [g1, g2] = [[1, -1, 1, 0], [3, -2, 0, 1]], si4 = som(per(2, g1), g2), no4 = [1, 0, 1, 1];
  /* polinomi: p1 = 1+x, p2 = x+x^2, p3 = 1+x+x^2 in colonna, q = 2p1 - p2 + 3p3 */
  const H = [[1, 0, 1], [1, 1, 1], [0, 1, 1]], cq = [2, -1, 3], q0 = app(H, cq), r0 = [1, 0, -1], H2 = T([T(H)[0], T(H)[1], r0]);
  /* matrici 2x2 scritte come (a,b,c,d) */
  const A1 = [1, 2, 0, 1], A2 = [0, 1, 3, 2], A12 = som(A1, A2), quad = a => [[a[0], a[1]], [a[2], a[3]]];

  const s3 = spazio({ c: [7.2, 6.4], u: 1.5, L: 3.7 });
  const pianoW = (g, al, o = {}) => g.piano(O, [v1, v2], C.dato, { al, l: 3.1, testo: 'W', dove: [-.84, .8], ...o });
  const base3 = (g, al) => { g.pavimento({ al: al * .8 }); g.assi({ al }); };
  const num = x => G.txt(x).replace('-', '−');

  LEZIONE({
    id: 'spazi', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Un piano da cui non si esce', ruota: VISTA,
      html: String.raw`
<p class="lead" data-s="0">Prendo l’equazione \(x-y+2z=0\). Due soluzioni sono \(\base{v_1}=${vec(v1)}\) e \(\base{v_2}=${vec(v2)}\).</p>
<p data-s="1">Le sommo: \(\ris{v_1+v_2}=${vec(vs)}\). Controllo: \(1-3+2=0\). È ancora una soluzione.</p>
<p data-s="2">Le allungo o le giro al contrario: \(\ris{-v_1}\), \(\ris{2v_1}\), \(\ris{-v_2}\) sono ancora soluzioni. Tutte insieme formano un piano \(\dato W\), e con <b>somme e multipli non se ne esce mai</b>.</p>
<div data-s="3"><p>Un insieme così si chiama <b>sottospazio</b>. Alla fine saprai:</p><ul>
<li>decidere se un insieme è un sottospazio, e dimostrarlo in due righe;</li>
<li>passare da un sistema di equazioni ai suoi <b>generatori</b>;</li>
<li>capire se un vettore è combinazione di altri;</li>
<li>trattare <b>polinomi e matrici</b> come se fossero liste di numeri.</li></ul></div>`,
      disegna(P) {
        base3(s3, P(0)); pianoW(s3, P(2)); const k = sp(P.lin(2), .1, 1);
        s3.freccia(v2, C.base, { da: v1, al: P(1) * (1 - k), dash: [6, 6], w: 2 }); s3.freccia(v1, C.base, { da: v2, al: P(1) * (1 - k), dash: [6, 6], w: 2 });
        s3.freccia(mix(per(.02, v1), per(2, v1), k), C.ris, { al: P(2) * .9, w: 2.4, testo: '2v_1', dy: 8 }); s3.freccia(mix(per(.02, v1), per(-1, v1), k), C.ris, { al: P(2) * .9, w: 2.4, testo: '−v_1', dx: -6 }); s3.freccia(mix(per(.02, v2), per(-1, v2), k), C.ris, { al: P(2) * .9, w: 2.4, testo: '−v_2' });
        s3.freccia(v1, C.base, { al: P(0), testo: P(2) > .5 ? '' : 'v_1', dx: -8, dy: 10 }); s3.freccia(v2, C.base, { al: P(0), testo: 'v_2' }); s3.freccia(vs, C.ris, { al: P(1), testo: 'v_1 + v_2', dx: 32, dy: -6 });
      }
    },

/* 2 */ {
      id: 'spazio', titolo: 'Liste, polinomi, matrici: lo stesso calcolo',
      html: String.raw`
<p data-s="0">Due liste di numeri si sommano posto per posto. Guarda il secondo posto: \(\base2+(\base{-1})=\base1\).</p>
<p data-s="1">Due polinomi si sommano coefficiente per coefficiente. Sono gli stessi quattro numeri, e il conto è lo stesso.</p>
<p data-s="2">Due matrici, casella per casella. Ancora lo stesso conto.</p>
<div class="box def" data-s="3"><span class="tag">Spazio vettoriale</span>Un insieme \(V\) in cui si sanno fare due cose, <b>sommare</b> due elementi e <b>moltiplicarne</b> uno per un numero, senza uscire da \(V\) e con le regole solite:<ul>
<li>la somma è associativa e commutativa, c’è lo zero \(\underline0\) e ogni \(v\) ha l’opposto \(-v\);</li>
<li>\(\lambda(\mu v)=(\lambda\mu)v\), \(\;1\cdot v=v\), \(\;(\lambda+\mu)v=\lambda v+\mu v\), \(\;\lambda(v+w)=\lambda v+\lambda w\).</li></ul></div>
<div class="box spiega" data-s="4"><span class="tag">A che serve una definizione così astratta?</span>A lavorare <b>una volta sola</b>. Ciò che dimostro usando solo queste otto regole vale per le liste, i polinomi, le matrici, le funzioni. I numeri per cui si moltiplica si chiamano <b>scalari</b> (qui i reali \(\R\), in generale un campo \(\K\)); gli elementi di \(V\) si chiamano <b>vettori</b>, anche quando non sono frecce.</div>`,
      disegna(P) {
        const X = [3, 8.1, 13.2], o = { size: 25, cw: .84, rh: 1 }, D = [[1, 2, 0, 3], [2, -1, 1, 0], [3, 1, 1, 3]], K = [C.dato, C.due, C.ris], Y = [11.1, 7.2, 2.9];
        const segni = (y, al, x = [5.55, 10.65]) => { scritta('+', [x[0], y], C.ink, { size: 30, al, dritto: true }); scritta('=', [x[1], y], C.ink, { size: 30, al, dritto: true }); }, nome = (t, y, al) => scritta(t, [.6, y], C.muted, { ui: true, size: 21, al, align: 'left' });
        const c1 = (k, j) => j === 1 ? C.base : K[k];
        nome('liste di numeri', Y[0] + 1.35, P(0)); D.forEach((v, k) => matrice([v], [X[k], Y[0]], { ...o, al: P(0), col: (i, j) => c1(k, j) })); segni(Y[0], P(0));
        nome('polinomi', Y[1] + 1.35, P(1)); [String.raw`\dato1+\base2x+\dato3x^3`, String.raw`\due2\base{{}-1}x+\due1x^2`, String.raw`\ris3+\base1x+\ris1x^2+\ris3x^3`].forEach((t, k) => formula(t, [[2.7, 7.4, 12.8][k], Y[1]], { size: 22, al: P(1) })); segni(Y[1], P(1), [5.05, 9.75]);
        nome('matrici', Y[2] + 1.75, P(2)); D.forEach((v, k) => matrice(quad(v), [X[k], Y[2]], { ...o, size: 27, cw: 1.1, al: P(2), col: (i, j) => c1(k, 2 * i + j) })); segni(Y[2], P(2));
      }
    },

/* 3 */ {
      id: 'regole', titolo: 'Fatti ovvi, ma da dimostrare', stato: () => ({ k: 1.5 }),
      html: String.raw`
<p data-s="0">Muovi \(\lambda\): il vettore \(\ris{\lambda v}\) scorre sulla retta di \(\base{v}\).</p>
<div class="cursori" data-s="0"><label><span>\(\lambda\)</span> <input type="range" data-st="k" min="-2" max="2" step="0.25"><output data-out="k"></output></label></div>
<p data-s="1">Per \(\lambda=0\) si finisce in \(\underline0\). Sembra ovvio, ma le regole non lo dicono: si <b>ricava</b>. \[0v=(0+0)v=0v+0v\] Tolgo \(0v\) da tutte e due le parti e resta \(\underline0=0v\).</p>
<p data-s="2">Per \(\lambda=-1\) si ottiene l’opposto: \[v+(-1)v=(1-1)v=0v=\underline0\] quindi \((-1)v=-v\).</p>
<div class="box spiega" data-s="3"><span class="tag">Se λv = 0, allora λ = 0 oppure v = 0</span>Se \(\lambda\ne0\) posso dividere: \[v=\tfrac1\lambda(\lambda v)=\tfrac1\lambda\,\underline0=\underline0\] È la legge di annullamento del prodotto. La userai spesso, per esempio quando da \(\lambda v=\underline0\) con \(v\ne\underline0\) concludi \(\lambda=0\).</div>
<div class="box att" data-s="4"><span class="tag">Due zeri diversi</span>\(0\) è un numero, \(\underline0\) è un vettore. In \(\R^3\) è \((0,0,0)\), fra i polinomi è il polinomio nullo, fra le matrici è la matrice di tutti zeri.</div>`,
      disegna(P, st) {
        const g = piano({ u: 1.55, c: [0, .2] }), v = [2, 1]; g.fondo({ al: P(0) }); g.retta([0, 0], v, C.base, { al: P(0) * .5, w: 1.4, dash: [5, 6] });
        g.freccia(per(st.k, v), C.ris, { al: P(0), testo: 'λv', w: 6, dx: 10, dy: 24 }); g.freccia(v, C.base, { al: P(0), testo: 'v', w: 2.6, dx: -10, dy: -18, libera: true });
        g.punto([0, 0], C.ink, { al: P(1), testo: '0 · v', dx: 34, dy: 24 }); g.punto([-2, -1], C.ink, { al: P(2), testo: '(−1) · v', dx: 26, dy: 30 });
      }
    },

/* 4 */ {
      id: 'criterio', titolo: 'Sottospazio: il criterio', ruota: VISTA, dur: { 2: 2 },
      html: String.raw`
<p data-s="0">Torno al piano \(\dato W\). Vive dentro \(\R^3\) ma è già uno spazio completo: chi lavora solo con i suoi vettori non ha bisogno di uscire.</p>
<div class="box def" data-s="1"><span class="tag">Sottospazio vettoriale</span>Un sottoinsieme \(S\subseteq V\) è un sottospazio, e si scrive \(S\le V\), se<ul>
<li>non è vuoto;</li><li>se \(\base u,\due w\in S\) allora \(\ris{u+w}\in S\);</li><li>se \(\base u\in S\) e \(\lambda\) è uno scalare, allora \(\lambda\base u\in S\).</li></ul></div>
<p data-s="2">In pratica si controllano insieme somma e multipli, con una <b>combinazione</b> \(\ris{\lambda u+\mu w}\).</p>
<div class="box ricorda" data-s="3"><span class="tag">Il criterio</span>\(S\) è un sottospazio se e solo se <b>1.</b> \(\underline0\in S\) e <b>2.</b> per ogni \(u,w\in S\) e ogni \(\lambda,\mu\) anche \(\lambda u+\mu w\in S\).</div>
<div class="box spiega" data-s="4"><span class="tag">Perché basta</span>Con \(\lambda=\mu=1\) la 2 dà la somma, con \(\mu=0\) dà i multipli. Al contrario, se \(S\) è un sottospazio prendo un suo vettore \(u\): \(0\cdot u=\underline0\) sta in \(S\), e \(\lambda u+\mu w\) è somma di due multipli.</div>
<div class="box esame" data-s="5"><span class="tag">Come si scrive, per W</span>\(\underline0\in W\) perché \(0-0+0=0\). Se \(u,w\in W\), la combinazione \(\lambda u+\mu w\) messa nell’equazione dà \(\lambda\cdot0+\mu\cdot0=0\). Quindi \(W\le\R^3\).</div>`,
      disegna(P) {
        base3(s3, P(0)); pianoW(s3, P(0)); const u = v1, w = [-2, 0, 1], q = P.lin(2), la = mix(1, 2, sp(q, 0, .3)) + mix(0, -2.6, sp(q, .35, .65)) + mix(0, 1.6, sp(q, .7, 1)), mu = mix(1, .6, sp(q, 0, .3)) + mix(0, .5, sp(q, .35, .65)) + mix(0, -.1, sp(q, .7, 1)), a = per(la, u), b = per(mu, w), al = P(1);
        s3.poligono([O, a, som(a, b), b], C.ris, { al: al * .8, pieno: .14, bordo: false }); s3.freccia(b, C.due, { da: a, al, dash: [6, 6], w: 2 }); s3.freccia(a, C.base, { da: b, al, dash: [6, 6], w: 2 });
        s3.freccia(a, C.base, { al: P(0), testo: P(2) > .5 ? 'λu' : 'u' }); s3.freccia(b, C.due, { al: P(0), testo: P(2) > .5 ? 'μw' : 'w' }); s3.freccia(som(a, b), C.ris, { al, testo: P(2) > .5 ? 'λu + μw' : 'u + w', w: 4, dx: 34 });
        s3.punto(O, C.ink, { al: P(3), testo: '0', dx: 14, dy: 14 });
      }
    },

/* 5 */ {
      id: 'no', titolo: 'Quattro modi di non esserlo',
      html: String.raw`
<p data-s="0">Per dire di no basta <b>un solo controesempio</b> con i numeri. Ecco i casi che trovi negli esercizi.</p>
<p data-s="1"><b>Retta che non passa per l’origine</b>, \(y=x+1\). Manca \(\underline0\), e infatti \[(0,1)+(1,2)=(1,3)\] che non è sulla retta: servirebbe \(y=2\).</p>
<p data-s="2"><b>Unione di due rette</b>. Contiene \(\underline0\) e tutti i multipli, eppure \[(2,1)+(-1,1)=(1,2)\] non sta su nessuna delle due.</p>
<p data-s="3"><b>Punti a coordinate intere</b>. Le somme vanno bene, i multipli no: \(\tfrac12(1,1)\) non ha coordinate intere.</p>
<p data-s="4"><b>Il quadrante</b> \(x\ge0,\;y\ge0\). Le somme vanno bene, ma \(-1\cdot(2,1)=(-2,-1)\) esce.</p>
<div class="box esame" data-s="5"><span class="tag">Da dove cominciare</span>Prova subito se \(\underline0\) sta nell’insieme. Se non c’è, hai finito. Se c’è <b>non basta</b>: tre di questi quattro insiemi lo contengono.</div>`,
      disegna(P) {
        const g = [[.4, 7.3], [8.2, 7.3], [.4, .6], [8.2, .6]].map(([x, y], i) => piano({ in: [x, y, 7.4, 6.1], u: [1.12, 1.35, 1.35, 1.2][i], c: [[.9, 1.55], [.3, .75], [.5, .6], [.3, .3]][i] }));
        const tit = (i, t, al) => { const [x, y, , h] = g[i].in; scritta(t, [x + .3, y + h - .45], C.ink, { ui: true, size: 18, al, align: 'left' }); };
        g.forEach((q, i) => q.fondo({ al: P(0) * mix(.45, 1, P(i + 1)), cornice: true, nomi: false }));
        const no = (q, v, al, t, o) => q.freccia(v, C.errore, { al, testo: t, w: 3.4, ...o });
        g[0].retta([0, 1], [1, 1], C.dato, { al: P(1), w: 3 }); g[0].freccia([0, 1], C.base, { al: P(1), dx: -24, dy: 14, testo: '(0, 1)', size: 19 }); g[0].freccia([1, 2], C.base, { al: P(1), testo: '(1, 2)', dx: 38, dy: 16, size: 19 }); no(g[0], [1, 3], P(1), '(1, 3)', { size: 19, dx: -30, dy: 18 }); g[0].punto([0, 0], C.errore, { al: P(1), r: 4 }); tit(0, 'retta spostata', P(1));
        g[1].retta([0, 0], [2, 1], C.dato, { al: P(2), w: 3 }); g[1].retta([0, 0], [-1, 1], C.due, { al: P(2), w: 3 }); g[1].freccia([2, 1], C.dato, { al: P(2), testo: '(2, 1)', size: 19, dy: 18 }); g[1].freccia([-1, 1], C.due, { al: P(2), testo: '(−1, 1)', size: 19, dx: -28, dy: 16 }); no(g[1], [1, 2], P(2), '(1, 2)', { size: 19, dx: 26, dy: 14 }); tit(1, 'due rette', P(2));
        for (let i = -3; i <= 4; i++) for (let j = -2; j <= 3; j++) g[2].punto([i, j], C.dato, { al: P(3), r: 3.6 }); g[2].freccia([1, 1], C.base, { al: P(3), testo: '(1, 1)', size: 19, dx: 14 }); no(g[2], [.5, .5], P(3), '(½, ½)', { size: 19, dx: -46, dy: -22 }); tit(2, 'coordinate intere', P(3));
        g[3].poligono([[0, 0], [6, 0], [6, 6], [0, 6]], C.dato, { al: P(4), pieno: .18 }); g[3].freccia([2, 1], C.base, { al: P(4), testo: '(2, 1)', size: 19 }); no(g[3], [-2, -1], P(4), '(−2, −1)', { size: 19, dx: 14, dy: 8 }); tit(3, 'quadrante', P(4));
      }
    },

/* 6 */ {
      id: 'omogenee', titolo: 'Equazioni omogenee: sempre sì', ruota: VISTA, stato: () => ({ d: 1 }),
      html: String.raw`
<p data-s="0">Tolgo l’origine al piano cambiando il termine noto: \(x-y+2z=d\). Muovi \(d\) e guarda che fine fa la somma di due punti del piano.</p>
<div class="cursori" data-s="0"><label><span>\(d\)</span> <input type="range" data-st="d" min="-1.5" max="1.5" step="0.5"><output data-out="d"></output></label></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1">Se \(p\) e \(q\) danno tutti e due \(d\), la somma dà \(d+d=2d\). Resta nel piano solo se \(2d=d\), cioè se \(\ris{d=0}\).</p>
<div class="box def" data-s="2"><span class="tag">Sistemi omogenei</span>Le soluzioni di \(A\underline x=\underline0\), con \(n\) incognite, formano <b>sempre</b> un sottospazio di \(\K^n\).</div>
<div class="box spiega" data-s="3"><span class="tag">Dimostrazione</span>\(A\underline0=\underline0\). Se \(A\underline x=\underline0\) e \(A\underline y=\underline0\) allora \[A(\lambda\underline x+\mu\underline y)=\lambda A\underline x+\mu A\underline y=\underline0\] È la via più rapida: se riesci a scrivere l’insieme con equazioni lineari uguali a zero, hai finito.</div>
<div class="box att" data-s="4"><span class="tag">Che cosa fa sospettare un no</span>Termini noti (\(=1\)), potenze e prodotti di incognite (\(x^2\), \(xy\)), disuguaglianze (\(x\ge0\)). Di solito non sono sottospazi: cerca un controesempio.</div>`,
      uscite: st => ({ frase: st.d ? `p e q danno ${num(st.d)}, la somma dà ${num(2 * st.d)}: è fuori dal piano.` : 'd = 0: la somma dà 0, quindi resta nel piano. Adesso è un sottospazio.' }),
      disegna(P, st) {
        const s = [st.d, 0, 0], a = som(v1, s), b = som(v2, s), c = som(a, b), ok = !st.d; base3(s3, P(0)); s3.piano(s, [v1, v2], C.dato, { al: P(0), l: 3, testo: 'x − y + 2z = d', dove: [-.6, .42], size: 21 });
        s3.freccia(b, C.base, { da: a, al: P(0) * .8, dash: [6, 6], w: 2 }); s3.freccia(a, C.base, { da: b, al: P(0) * .8, dash: [6, 6], w: 2 }); s3.freccia(a, C.base, { al: P(0), testo: 'p' }); s3.freccia(b, C.base, { al: P(0), testo: 'q' }); s3.freccia(c, ok ? C.ris : C.errore, { al: P(0), testo: 'p + q', w: 4, dx: 26, dy: 4 });
        if (!ok) { const t = per(-st.d / sca(n, n), n); s3.seg(c, som(c, t), C.errore, { al: P(1), dash: [3, 5], w: 2 }); s3.punto(som(c, t), C.dato, { al: P(1), r: 4 }); } s3.punto(O, C.ink, { al: P(0), testo: '0', dx: -14, dy: -12 });
      }
    },

/* 7 */ {
      id: 'intersezione', titolo: 'Intersezione sì, unione no', ruota: { yaw: .32, pitch: .42 },
      html: String.raw`
<p data-s="0">Due sottospazi di \(\R^3\): il solito \(\dato W:\;x-y+2z=0\) e \(\due Z:\;x+y=0\).</p>
<p data-s="1"><b>Intersezione</b>: i vettori che stanno in tutti e due. Qui è la retta generata da \(\ris{${vec(d0)}}\): verifica che soddisfa le due equazioni.</p>
<div class="box spiega" data-s="2"><span class="tag">L’intersezione è sempre un sottospazio</span>\(\underline0\) sta in tutti e due. Se \(u\) e \(w\) stanno in tutti e due, la combinazione \(\lambda u+\mu w\) sta nel primo perché è un sottospazio, e nel secondo per lo stesso motivo.</div>
<p data-s="3">Per calcolarla basta <b>mettere insieme le equazioni</b>. È quello che fa un sistema: ogni equazione in più è un altro piano con cui si taglia.</p>
<p data-s="4"><b>Unione</b>: \(${vec(v1)}\in\dato W\) e \(${vec(z0)}\in\due Z\), ma la somma \(\errore{(2,0,0)}\) dà \(2\) in entrambe le equazioni. È fuori da tutti e due i piani, quindi \(W\cup Z\) non è un sottospazio.</p>`,
      disegna(P) {
        const g = spazio({ c: [7.6, 6.6], u: 1.5, L: 3.7 }); g.assi({ al: P(0) }); pianoW(g, P(0), { l: 2.8 }); g.piano(O, { n: m }, C.due, { al: P(0), l: 2.8, testo: 'Z', dove: [-.86, .84] });
        const k = P(1); g.retta(O, d0, C.ris, { al: k, w: 4.5, l: mix(.1, 3.3, k), testo: 'W ∩ Z', verso: 1 });
        const a = P(4); g.freccia(v1, C.dato, { al: a, testo: '(1, 1, 0)', size: 19, dx: 14, dy: 8 }); g.freccia(z0, C.due, { al: a, testo: '(1, −1, 0)', size: 19, dx: -36, dy: -10 }); g.freccia(z0, C.due, { da: v1, al: a, dash: [6, 6], w: 2 }); g.freccia(v1, C.dato, { da: z0, al: a, dash: [6, 6], w: 2 }); g.freccia([2, 0, 0], C.errore, { al: a, testo: '(2, 0, 0)', w: 4, size: 19, dx: 14, dy: 22 });
      }
    },

/* 8 */ {
      id: 'combinazioni', titolo: 'Combinazioni lineari', ruota: VISTA, stato: () => ({ a: 1, b: 1 }), dur: { 1: 2 },
      html: String.raw`
<p data-s="0">Cambio punto di vista: parto da due vettori soli, \(\base{v_1}=${vec(v1)}\) e \(\base{v_2}=${vec(v2)}\), e mi chiedo <b>dove posso arrivare</b> con somme e multipli.</p>
<div class="cursori" data-s="0"><label><span>\(a\)</span> <input type="range" data-st="a" min="-2" max="2" step="0.5"><output data-out="a"></output></label><label><span>\(b\)</span> <input type="range" data-st="b" min="-1.5" max="1.5" step="0.5"><output data-out="b"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">I punti sono gli arrivi con \(a\) e \(b\) multipli di \(\tfrac12\). Con tutti i valori reali si riempie un piano intero. Guarda quale: è proprio \(\dato W\).</p>
<div class="box def" data-s="2"><span class="tag">Combinazione lineare e span</span>Una <b>combinazione lineare</b> di \(v_1,\dots,v_r\) è un vettore \(\lambda_1v_1+\dots+\lambda_rv_r\). L’insieme di tutte si chiama <b>span</b>: \[\langle v_1,\dots,v_r\rangle=\{\lambda_1v_1+\dots+\lambda_rv_r\}\] I \(v_i\) sono i suoi <b>generatori</b>.</div>
<p data-s="3">Quindi \(\dato W\) si descrive in due modi. Con un’<b>equazione</b>, comoda per controllare se un vettore c’è; con i <b>generatori</b>, comodi per produrne. \[\dato W:\;x-y+2z=0,\qquad\dato W=\langle\base{v_1},\base{v_2}\rangle\]</p>`,
      uscite: st => ({ m: String.raw`${G.pol([st.a, st.b], ['\\base{v_1}', '\\base{v_2}'], '0\\base{v_1}+0\\base{v_2}')}=\ris{${vec(som(per(st.a, v1), v2, st.b))}}` }),
      disegna(P, st) {
        base3(s3, P(0)); pianoW(s3, sp(P.lin(1), .6, 1)); const q = P.lin(1); if (q > 0) for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) { const r = (Math.abs(i) + Math.abs(j)) / 7, z = som(per(i / 2, v1), v2, j / 2); if (Math.abs(sca(z, A0)) < 3 && Math.abs(sca(z, B0)) < 3) s3.punto(z, C.dato, { al: .9 * sp(q, r * .55, r * .55 + .15), r: 2.8, anello: false }); }
        const a = per(st.a, v1), b = per(st.b, v2), c = som(a, b); s3.freccia(a, C.base, { al: P(0), dash: [7, 5], w: 2.6 }); s3.freccia(b, C.base, { da: a, al: P(0), dash: [7, 5], w: 2.6 });
        s3.freccia(v1, C.base, { al: P(0), testo: 'v_1', dy: 12 }); s3.freccia(v2, C.base, { al: P(0), testo: 'v_2', dy: 14, dx: 8 }); s3.freccia(c, C.ris, { al: P(0), w: 4.4, testo: 'av_1 + bv_2', dx: 44 });
      }
    },

/* 9 */ {
      id: 'span', titolo: 'Aggiungere generatori', ruota: VISTA,
      html: String.raw`
<p data-s="0">Un vettore non nullo genera una <b>retta</b> per l’origine: \(\langle\base{v_1}\rangle\).</p>
<p data-s="1">Aggiungo \(\base{v_2}\), che non è sulla retta: lo span cresce e diventa un <b>piano</b>.</p>
<p data-s="2">Aggiungo \(\due{v_3}=(1,3,1)\). Non cambia niente, perché \(\due{v_3}=\base{v_1}+\base{v_2}\) era già nel piano. È un generatore <b>sprecato</b>.</p>
<p data-s="3">Aggiungo invece \(\ris{e}=${vec(e)}\), che è fuori dal piano (\(0+1+2\ne0\)). Adesso si arriva dappertutto: \(\langle v_1,v_2,e\rangle=\R^3\).</p>
<div class="box def" data-s="4"><span class="tag">Proprietà dello span</span>\(\langle v_1,\dots,v_r\rangle\) è un sottospazio, ed è <b>il più piccolo</b> che contiene \(v_1,\dots,v_r\).</div>
<div class="box spiega" data-s="5"><span class="tag">Perché</span>Combinando due combinazioni dei \(v_i\) e raccogliendo i coefficienti ottengo ancora una combinazione dei \(v_i\): è un sottospazio. E un sottospazio che contiene i \(v_i\) è costretto a contenere i loro multipli e le loro somme, quindi tutto lo span.</div>`,
      disegna(P) {
        base3(s3, P(0)); const k = P(1), q = P(3); s3.retta(O, v1, C.dato, { al: P(0) * (1 - .6 * k), w: 3, l: 3.1 });
        for (const z of [-1, 1]) s3.piano(per(z * sp(P.lin(3), .2, 1), e), [v1, v2], C.ris, { al: q * .55, l: 2.6, pieno: .08 });
        s3.piano(O, [v1, v2], C.dato, { al: k, l: 3.1, testo: q < .5 ? 'W' : '', dove: [-.84, .8] });
        s3.freccia(v1, C.base, { al: P(0), testo: 'v_1', dy: 8 }); s3.freccia(v2, C.base, { al: k, testo: 'v_2' }); s3.freccia(vs, C.due, { al: P(2) * (1 - .6 * q), testo: 'v_3 = v_1 + v_2', dx: 50 }); s3.freccia(e, C.ris, { al: q, testo: 'e', w: 4 });
        didascalia(q > .5 ? 'tutto lo spazio' : P(2) > .5 ? 'ancora il piano: v₃ non serve' : k > .5 ? 'un piano' : 'una retta', P(0));
      }
    },

/* 10 */ {
      id: 'appartiene', titolo: 'Questo vettore è nello span?',
      html: String.raw`
<p data-s="0">Domanda da esercizio: \(w=${vec(w1)}\) sta in \(\langle\base{v_1},\base{v_2}\rangle\)? E \(w'=${vec(fuori)}\)? Cerco \(a,b\) con \(a\,\base{v_1}+b\,\base{v_2}=w\). È un <b>sistema</b>: i generatori vanno in colonna, il vettore dopo la barra. Li studio insieme.</p>
<p data-s="1">Tolgo la prima riga dalla seconda.</p>
<p data-s="2">Divido la seconda per \(2\).</p>
<p data-s="3">Tolgo la seconda dalla terza. L’ultima riga decide.</p>
<p data-s="4">Per \(\ris w\) è \(0=0\): il sistema ha soluzione, \(b=-1\) e \(a=2\). Infatti \[2\,${vec(v1)}-${vec(v2)}=\ris{${vec(w1)}}\]</p>
<p data-s="5">Per \(\errore{w'}\) è \(0=1\): impossibile, quindi \(w'\) non è nello span.</p>
<div class="box ricorda" data-s="6"><span class="tag">Due strade</span>Con i <b>generatori</b> devi risolvere un sistema. Se hai l’<b>equazione</b> basta sostituire: \(x-y+2z\) vale \(2-0-2=0\) per \(w\) e \(1-1+2=2\) per \(w'\).</div>`,
      disegna(P) {
        const S = [{ M: T([v1, v2, w1, fuori]) }, { M: [[1, 0, 2, 1], [0, 2, -2, 0], [0, 1, -1, 1]], op: ['', 'II − I', ''] }, { M: [[1, 0, 2, 1], [0, 1, -1, 0], [0, 1, -1, 1]], op: ['', '½ · II', ''] }, { M: [[1, 0, 2, 1], [0, 1, -1, 0], [0, 0, 0, 1]], op: ['', '', 'III − II'], pivot: [[0, 0], [1, 1]] }];
        const Q = riduzione({ stati: S, P, p: [6.8, 7.4], size: 40, cw: 1.85, rh: 1.7, barra: 2, al: P(0), col: (i, j) => j < 2 ? C.base : C.ink, evid: (i, j) => i === 2 && j === 2 && P(4) > .5 ? C.ris : i === 2 && j === 3 && P(5) > .5 ? C.errore : null });
        ['v_1', 'v_2', 'w', "w'"].forEach((t, j) => scritta(t, [Q.cella(0, j)[0], Q.y1 + .8], j < 2 ? C.base : C.ink, { size: 28, al: P(0) }));
        testo('0 = 0', [Q.cella(2, 2)[0], Q.y0 - .75], C.ris, { size: 26, al: P(4), dritto: true }); testo('0 = 1', [Q.cella(2, 3)[0], Q.y0 - .75], C.errore, { size: 26, al: P(5), dritto: true });
        testo('sì: w = 2v_1 − v_2', [5.2, 2.2], C.ris, { ui: true, size: 23, al: P(4) }); testo('no: w′ è fuori', [11.4, 2.2], C.errore, { ui: true, size: 23, al: P(5) });
      }
    },

/* 11 */ {
      id: 'equazioni', titolo: 'Dalle equazioni: quante sono libere?',
      html: String.raw`
<p data-s="0">Esercizio classico: \(\dato W\le\R^4\) è dato dal sistema \[${G.sist(G.omog(E))}\] e si chiede <b>dimensione</b> e <b>base</b>, cioè quanti generatori servono, senza sprechi, e quali. Scrivo solo i coefficienti: i termini noti sono zero e restano zero.</p>
<p data-s="1">Azzero la prima colonna sotto il primo pivot.</p>
<p data-s="2">Tolgo la seconda riga dalla terza: viene una <b>riga di zeri</b>. La terza equazione era conseguenza delle altre e non serviva.</p>
<p data-s="3">Pulisco anche sopra il secondo pivot, così dopo si legge subito.</p>
<p data-s="4">I pivot sono su \(x\) e \(y\). Le altre due incognite, \(\base z\) e \(\base t\), sono <b>libere</b>: le scelgo come voglio. \[\dim W=4-\mathrm{rg}=4-2=\base2\]</p>
<div class="box att" data-s="5"><span class="tag">Errore tipico</span>Contare le equazioni scritte: \(4-3=1\) è sbagliato, perché una era di troppo. Conta il <b>rango</b>, cioè il numero di pivot. L’altro errore è rispondere \(2\) “perché il rango è \(2\)”: qui coincide per caso.</div>`,
      disegna(P) {
        const S = [{ M: E }, { M: [E[0], [0, 1, 1, 2], [0, 1, 1, 2]], op: ['', 'II − I', 'III − 3·I'], pivot: [[0, 0]] }, { M: [E[0], [0, 1, 1, 2], [0, 0, 0, 0]], op: ['', '', 'III − II'], pivot: [[0, 0], [1, 1]] }, { M: RE, op: ['I − II', '', ''], pivot: P(4) > .5 ? [] : [[0, 0], [1, 1]] }];
        const Q = riduzione({ stati: S, P, p: [6.6, 7.6], size: 40, cw: 1.9, rh: 1.7, al: P(0), col: () => C.dato, evid: (i, j) => P(4) > .5 && j > 1 ? C.base : null });
        ['x', 'y', 'z', 't'].forEach((t, j) => scritta(t, [Q.cella(0, j)[0], Q.y1 + .75], P(4) > .5 && j > 1 ? C.base : C.muted, { size: 30, al: P(0) }));
        const x = (a, b) => (Q.cella(0, a)[0] + Q.cella(0, b)[0]) / 2; testo('con pivot', [x(0, 1), Q.y0 - .8], C.muted, { ui: true, size: 21, al: P(4) }); testo('libere', [x(2, 3), Q.y0 - .8], C.base, { ui: true, size: 21, al: P(4) }); testo('4 incognite − 2 pivot = 2 libere', [8, 2], C.base, { ui: true, size: 23, al: P(4) });
      }
    },

/* 12 */ {
      id: 'libere', titolo: 'Una variabile libera alla volta',
      html: String.raw`
<p data-s="0">Rileggo le due righe rimaste come equazioni e ricavo le incognite con pivot: \[x=z+3t,\qquad y=-z-2t\] La soluzione generica dipende solo da \(\base z\) e \(\due t\).</p>
<p data-s="1">Metto \(\base{z=1}\) e \(t=0\): esce \(\base{g_1}=${vec(g1)}\).</p>
<p data-s="2">Metto \(z=0\) e \(\due{t=1}\): esce \(\due{g_2}=${vec(g2)}\).</p>
<p data-s="3">Ogni soluzione è \(z\,\base{g_1}+t\,\due{g_2}\). Quindi una base è \[\dato W=\langle\base{g_1},\due{g_2}\rangle\] E non ci sono sprechi: guardando il terzo e il quarto posto, \(z\,g_1+t\,g_2=\underline0\) obbliga \(z=t=0\).</p>
<p data-s="4">“\(${vec(si4)}\) sta in \(W\)?” Sostituisco in <b>tutte</b> le equazioni: tre zeri, quindi sì. È \(2g_1+g_2\).</p>
<p data-s="5">“E \(${vec(no4)}\)?” La prima equazione torna, la seconda dà \(\errore3\): no. Fermarsi alla prima sarebbe stato un errore.</p>
<div class="box esame" data-s="6"><span class="tag">Controllo in venti secondi</span>Prima di consegnare sostituisci \(g_1\) e \(g_2\) nelle equazioni <b>di partenza</b>, non in quelle ridotte.</div>`,
      disegna(P) {
        const o = { size: 27, rh: 1.02 }, y = 10.2, Q = matrice([['z + 3t'], ['−z − 2t'], ['z'], ['t']], [2.6, y], { ...o, cw: 3, al: P(0), col: () => C.dato }); scritta('=', [5.1, y], C.ink, { size: 32, al: P(1), dritto: true }); scritta('z', [6.1, y], C.base, { size: 34, al: P(1) });
        const B = matrice(g1.map(x => [x]), [7.7, y], { ...o, cw: 1.4, al: P(1), col: () => C.base, evid: i => i === 2 ? C.base : null }); scritta('+  t', [10.1, y], C.due, { size: 34, al: P(2) }); const D = matrice(g2.map(x => [x]), [12.1, y], { ...o, cw: 1.4, al: P(2), col: () => C.due, evid: i => i === 3 ? C.due : null });
        scritta('x', [.55, Q.riga(0)], C.muted, { size: 22, al: P(0) }); scritta('y', [.55, Q.riga(1)], C.muted, { size: 22, al: P(0) }); scritta('z', [.55, Q.riga(2)], C.muted, { size: 22, al: P(0) }); scritta('t', [.55, Q.riga(3)], C.muted, { size: 22, al: P(0) }); testo('g_1', [7.7, B.y0 - .6], C.base, { size: 27, al: P(1) }); testo('g_2', [12.1, D.y0 - .6], C.due, { size: 27, al: P(2) });
        const prova = (w, x, al, buono) => { const R = app(E, w), z = 3.6; matrice(E, [x, z], { size: 22, cw: .76, rh: .95, al, col: () => C.dato }); matrice(w.map(a => [a]), [x + 2.62, z], { size: 22, cw: .76, rh: .95, al }); scritta('=', [x + 3.66, z], C.ink, { size: 24, al, dritto: true }); matrice(R.map(a => [a]), [x + 4.7, z], { size: 22, cw: .76, rh: .95, al, col: i => R[i] ? C.errore : C.ris, evid: i => R[i] ? C.errore : null }); testo(buono ? 'tutti zeri: sì' : 'non tutti zeri: no', [x + 1.5, 1.05], buono ? C.ris : C.errore, { ui: true, size: 21, al }); };
        prova(si4, 2.4, P(4), true); prova(no4, 10.3, P(5), false);
      }
    },

/* 13 */ {
      id: 'polinomi', titolo: 'Un polinomio è una terna di numeri', stato: () => ({ a: 1, b: -2, c: 1 }),
      html: String.raw`
<p data-s="0">I polinomi di grado al più \(2\) formano uno spazio, \(\R[x]_{\le2}\). Ognuno è determinato da tre numeri: muovili.</p>
<div class="cursori" data-s="0"><label><span>termine noto \(a\)</span> <input type="range" data-st="a" min="-3" max="3" step="1"><output data-out="a"></output></label><label><span>di \(x\): \(b\)</span> <input type="range" data-st="b" min="-3" max="3" step="1"><output data-out="b"></output></label><label><span>di \(x^2\): \(c\)</span> <input type="range" data-st="c" min="-2" max="2" step="1"><output data-out="c"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">\((a,b,c)\) sono le <b>coordinate</b> del polinomio rispetto ai generatori \(\base1,\base x,\base{x^2}\): quante volte prendo ciascuno. L’ordine conta: \(x^2-1\) è \((-1,0,1)\), non \((1,-1)\).</p>
<p data-s="2">Sommare polinomi è sommare terne. Quindi ogni domanda sui polinomi diventa una domanda su \(\R^3\), che sai già trattare con Gauss.</p>
<p data-s="3">Anche le condizioni si traducono. “\(p(1)=0\)” vuol dire \(\ris{a+b+c=0}\): un’equazione omogenea, dunque un <b>sottospazio</b>. Prova a ottenerla con i cursori: il punto verde sta sull’asse. “\(p(1)=2\)” invece no.</p>
<div class="box spiega" data-s="4"><span class="tag">E tutti i polinomi insieme?</span>\(\R[x]\) non ha un numero finito di generatori. Combinando \(p_1,\dots,p_s\) il grado non supera mai il più alto dei loro, diciamo \(M\): \(x^{M+1}\) resta fuori.</div>`,
      uscite: st => ({ m: String.raw`p(x)=${G.pol([st.a, st.b, st.c], ['', 'x', 'x^2'])}\;\longleftrightarrow\;\base{(${num(st.a)},\,${num(st.b)},\,${num(st.c)})}` }),
      disegna(P, st) {
        const g = piano({ in: [.4, .5, 10.6, 13], u: 1.5, c: [.5, .6] }), p = x => st.a + st.b * x + st.c * x * x, al = P(0); g.fondo({ al, nomi: ['x', 'p(x)'], numeri: 1 });
        const f = 1 - .7 * P(3); g.curva(x => [x, st.a], -4, 5, C.base, { al: al * .55 * f, w: 1.8, dash: [6, 6] }); g.curva(x => [x, st.b * x], -4, 5, C.base, { al: al * .55 * f, w: 1.8, dash: [6, 6] }); g.curva(x => [x, st.c * x * x], -4, 5, C.base, { al: al * .55 * f, w: 1.8, dash: [6, 6] }); g.curva(x => [x, p(x)], -4, 5, C.dato, { al, w: 4 });
        const k = P(3); g.seg([1, 0], [1, p(1)], C.muted, { al: k, dash: [4, 5] }); g.punto([1, p(1)], p(1) ? C.errore : C.ris, { al: k, r: 8, testo: 'p(1) = ' + num(p(1)), dx: 62, dy: 26 });
        const Q = matrice([[st.a], [st.b], [st.c]], [13.8, 8], { al, size: 36, cw: 1.7, rh: 1.6, col: () => C.base }); ['1', 'x', 'x^2'].forEach((t, i) => scritta(t, [12.1, Q.riga(i)], C.muted, { size: 25, al: P(1) })); testo('coordinate', [13.6, Q.y1 + .8], C.base, { ui: true, size: 21, al: P(1) }); testo('a + b + c = ' + num(st.a + st.b + st.c), [13.4, Q.y0 - 1.1], st.a + st.b + st.c ? C.errore : C.ris, { size: 23, al: k, dritto: true });
      }
    },

/* 14 */ {
      id: 'basepol', titolo: 'Esercizio svolto: tre polinomi e un quarto',
      html: String.raw`
<p data-s="0">\(\base{p_1}=1+x\), \(\base{p_2}=x+x^2\), \(\base{p_3}=1+x+x^2\), \(\dato q=5+4x+2x^2\). Sono una base di \(\R[x]_{\le2}\)? Quali sono le coordinate di \(\dato q\)?<br>Metto le coordinate <b>in colonna</b>, una riga per \(1\), una per \(x\), una per \(x^2\).</p>
<p data-s="1">Tolgo la prima riga dalla seconda.</p>
<p data-s="2">Tolgo la seconda dalla terza. Ci sono <b>tre pivot in tre colonne</b>: nessuno dei \(p_i\) è di troppo e si arriva a ogni polinomio, in un modo solo. È una <b>base</b>.</p>
<p data-s="3">Tolgo la terza riga dalla prima e leggo a destra: \(\ris{(2,-1,3)}\). \[2p_1-p_2+3p_3=5+4x+2x^2=\dato q\;\checkmark\]</p>
<p data-s="4">“Che dimensione ha \(\langle p_1,p_2,\,1-x^2\rangle\)?” Stesso metodo: due soli pivot, quindi \(\base2\). Infatti \(1-x^2=p_1-p_2\) non aggiunge niente.</p>
<div class="box att" data-s="5"><span class="tag">Quale base?</span>\((5,4,2)\) sono le coordinate di \(q\) rispetto a \((1,x,x^2)\), \((2,-1,3)\) quelle rispetto a \((p_1,p_2,p_3)\). Il polinomio è lo stesso. Rispondi sempre dicendo <b>rispetto a quale base</b>.</div>`,
      disegna(P) {
        const S = [{ M: H.map((r, i) => [...r, q0[i]]) }, { M: [[1, 0, 1, 5], [0, 1, 0, -1], [0, 1, 1, 2]], op: ['', 'II − I', ''], pivot: [[0, 0]] }, { M: [[1, 0, 1, 5], [0, 1, 0, -1], [0, 0, 1, 3]], op: ['', '', 'III − II'], pivot: [[0, 0], [1, 1], [2, 2]] }, { M: [[1, 0, 0, 2], [0, 1, 0, -1], [0, 0, 1, 3]], op: ['I − III', '', ''], pivot: [[0, 0], [1, 1], [2, 2]] }];
        const Q = riduzione({ stati: S, P, p: [6.6, 9.3], size: 36, cw: 1.75, rh: 1.45, barra: 3, al: P(0), col: (i, j) => j < 3 ? C.base : P(3) > .5 ? C.ris : C.dato, evid: (i, j) => j === 3 && P(3) > .5 ? C.ris : null });
        ['p_1', 'p_2', 'p_3', 'q'].forEach((t, j) => scritta(t, [Q.cella(0, j)[0], Q.y1 + .7], j < 3 ? C.base : C.dato, { size: 27, al: P(0) })); ['1', 'x', 'x^2'].forEach((t, i) => scritta(t, [Q.x0 - 1, Q.riga(i)], C.muted, { size: 24, al: P(0) * (1 - P(1)) }));
        const a = P(4), o = { size: 26, cw: 1.2, rh: 1.05, al: a, col: (i, j) => j < 2 ? C.base : C.due }, y = 3.1, B = matrice(H2, [3.7, y], o); ['p_1', 'p_2', '1 − x^2'].forEach((t, j) => scritta(t, [B.cella(0, j)[0] + (j > 1 ? .25 : 0), B.y1 + .55], j < 2 ? C.base : C.due, { size: 21, al: a })); freccia([6.2, y], [8.4, y], C.ink, { al: a }); testo('Gauss', [7.3, y + .5], C.muted, { ui: true, size: 19, al: a });
        matrice(rref(H2).R, [10.9, y], { ...o, evid: (i, j) => i === j && i < 2 ? C.base : null }); testo('2 pivot', [14.2, y], C.base, { ui: true, size: 22, al: a });
      }
    },

/* 15 */ {
      id: 'matrici', titolo: 'Una matrice 2×2 è una lista di quattro', dur: { 1: 1.8 },
      html: String.raw`
<p data-s="0">Le matrici reali \(2\times2\) formano uno spazio. Anche qui bastano dei numeri per descriverne una: sono quattro.</p>
<p data-s="1">La <b>srotolo</b> riga per riga e ottengo \((a,b,c,d)\). Da questo momento è un vettore di \(\R^4\).</p>
<p data-s="2">Le matrici <b>simmetriche</b> sono quelle con \(A=A^T\), cioè uguali alla loro trasposta. Nella lista vuol dire \(\due b=\due c\): <b>una</b> equazione omogenea, \(b-c=0\). È un sottospazio, di dimensione \(4-1=3\).</p>
<p data-s="3">Le libere sono \(a\), \(b\) e \(d\). Ne metto una alla volta uguale a \(1\) (e se \(b=1\) anche \(c=1\)): \[\begin{pmatrix}1&0\\0&0\end{pmatrix},\quad\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\begin{pmatrix}0&0\\0&1\end{pmatrix}\] che scritte come liste sono \((1,0,0,0)\), \((0,1,1,0)\), \((0,0,0,1)\).</p>
<div class="box ricorda" data-s="4"><span class="tag">Altre condizioni, stessa idea</span>Traccia nulla: \(a+d=0\). Triangolare superiore: \(c=0\). Diagonale: \(b=0\) e \(c=0\). Ogni condizione lineare è un’equazione nella lista. <br>Attento: \(\det A=0\) è \(ad-bc=0\), che <b>non</b> è lineare, e infatti non dà un sottospazio.</div>`,
      disegna(P) {
        const k = P(1), L = ['a', 'b', 'c', 'd'], Q = matrice([['', ''], ['', '']], [8, 10.6], { al: P(0) * (1 - .7 * k), size: 40, cw: 2, rh: 1.6 }), R = matrice([['', '', '', '']], [8, 6.9], { al: k, size: 40, cw: 2, rh: 1.6, evid: (i, j) => P(2) > .5 && P(3) < .5 && (j === 1 || j === 2) ? C.due : null });
        L.forEach((t, i) => { const da = Q.cella(i >> 1, i % 2), a = R.cella(0, i), s = P(2) > .5 && (i === 1 || i === 2); scritta(t, da, s ? C.due : C.dato, { size: 38, al: P(0) * mix(1, .55, k), alone: false }); const z = sp(P.lin(1), .12 * i, .6 + .12 * i); scritta(t, mix(da, a, z), s ? C.due : C.dato, { size: 38, al: k * clamp(z * 3), alone: false }); });
        testo('b = c', [8, 5.3], C.due, { size: 28, al: P(2) * (1 - P(3)) }); const a = P(3), o = { size: 27, cw: 1.05, rh: 1.05, al: a, col: () => C.base }; [['a', [1, 0, 0, 0], 2.5], ['+ b', [0, 1, 1, 0], 7.6], ['+ d', [0, 0, 0, 1], 12.9]].forEach(([t, v, x]) => { scritta(t, [x - .55, 3], C.ink, { size: 29, al: a, align: 'right' }); matrice(quad(v), [x + 1.1, 3], o); }); testo('tre generatori', [8.4, 1.1], C.base, { ui: true, size: 21, al: a });
      }
    },

/* 16 */ {
      id: 'esmatrici', titolo: 'Esercizio svolto: simmetriche e uno span',
      html: String.raw`
<p data-s="0">\(\dato{U_1}\) sono le matrici simmetriche \(2\times2\) e \(\due{U_2}=\langle A_1,A_2\rangle\) con \[A_1=${pm(quad(A1))},\qquad A_2=${pm(quad(A2))}\] Trova una base di \(U_1\cap U_2\) e la dimensione di \(U_1+U_2\).</p>
<p data-s="1">Un elemento di \(\due{U_2}\) è \(\alpha A_1+\beta A_2\). Lo scrivo tutto: è una matrice con i parametri dentro.</p>
<p data-s="2">Quando sta anche in \(\dato{U_1}\)? Quando i due posti fuori diagonale sono uguali: \[2\alpha+\beta=3\beta\iff\alpha=\beta\]</p>
<p data-s="3">Con \(\alpha=\beta=1\): \[\ris{A_1+A_2}=${pm(quad(A12))}\] Quindi \(U_1\cap U_2\) ha dimensione \(1\), e questa è una sua base.</p>
<p data-s="4">\(\dim U_1=3\), \(\dim U_2=2\). La <b>formula di Grassmann</b>, che dimostrerai nella lezione sulla somma, dice \[\dim(U_1+U_2)=3+2-1=4\] cioè \(U_1+U_2\) è tutto lo spazio.</p>
<div class="box esame" data-s="5"><span class="tag">Che cosa scrivere sul foglio</span>“L’elemento generico di \(U_2\) è \(\alpha A_1+\beta A_2\). È simmetrico se e solo se \(b=c\).” Poi il conto. La somma non è <b>diretta</b>, perché l’intersezione non è solo \(\underline0\).</div>`,
      disegna(P) {
        const o = { size: 29, cw: 1.25, rh: 1.2 }; matrice(quad(A1), [4.2, 11.4], { ...o, al: P(0), nome: 'A_1 =', col: () => C.due }); matrice(quad(A2), [12.2, 11.4], { ...o, al: P(0), nome: 'A_2 =', col: () => C.due });
        const k = P(2), Q = matrice([['α', '2α + β'], ['3β', 'α + 2β']], [9.3, 7.2], { size: 31, cw: 3.1, rh: 1.35, al: P(1), nome: 'αA_1 + βA_2 =', col: (i, j) => i !== j && k > .5 ? C.dato : C.due, evid: (i, j) => i !== j && k > .5 ? C.dato : null }); void Q;
        testo('fuori diagonale uguali: α = β', [8, 5], C.dato, { ui: true, size: 22, al: k }); matrice(quad(A12), [9.3, 2.6], { ...o, al: P(3), nome: 'A_1 + A_2 =', col: () => C.ris }); testo('simmetrica', [12.9, 2.6], C.ris, { ui: true, size: 21, al: P(3) });
      }
    },

/* 17 */ {
      id: 'laboratorio', titolo: 'Laboratorio: è un sottospazio?', stato: () => ({ s: 0, a: [2, 1], b: [-4, -2], k: -1 }),
      html: String.raw`
<p data-s="0">Scegli un insieme, poi trascina \(\base u\) e \(\due w\), che restano sempre <b>dentro</b> l’insieme. Cerca di far uscire la somma o il multiplo.</p>
<div class="bottoni" data-s="0"><button class="btn sm" data-az="r0">retta per 0</button><button class="btn sm" data-az="r1">retta spostata</button><button class="btn sm" data-az="r2">parabola</button><button class="btn sm" data-az="r3">due rette</button><button class="btn sm" data-az="r4">quadrante</button></div>
<div class="cursori" data-s="0"><label><span>\(\lambda\)</span> <input type="range" data-st="k" min="-2" max="2" step="0.5"><output data-out="k"></output></label></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<div data-s="1"><p>Tre sfide:</p><ol>
<li>nel <b>quadrante</b> prova a far uscire la somma: non ci riesci. Che cosa esce, allora?</li>
<li>nelle <b>due rette</b> trova due vettori la cui somma <b>resta</b> dentro. Basta per dire che è un sottospazio?</li>
<li>nella <b>parabola</b> c’è \(\underline0\): serve a qualcosa?</li></ol></div>
<div class="box ricorda" data-s="2"><span class="tag">La morale</span>Un esempio che funziona non dimostra niente: serve “per ogni”. Un esempio che <b>non</b> funziona basta per dire di no. Solo la retta per l’origine resiste a tutte le prove.</div>`,
      azioni: Object.fromEntries([[[2, 1], [-4, -2]], [[0, 1], [2, 2]], [[1, .5], [-2, 2]], [[2, 1], [-1, 1]], [[2, 1], [1, 2]]].map((v, i) => ['r' + i, st => { st.s = i; [st.a, st.b] = v.map(x => x.slice()); }])),
      uscite: st => { const I = INSIEMI[st.s], s = som(st.a, st.b), l = per(st.k, st.a), a = I.in(s), b = I.in(l), z = I.in([0, 0]); return { frase: `${I.nome}. Lo zero ${z ? 'c’è' : '<b>manca</b>'}. u + w = (${num(s[0])}, ${num(s[1])}) ${a ? 'è dentro' : '<b>è fuori</b>'}. λu = (${num(l[0])}, ${num(l[1])}) ${b ? 'è dentro' : '<b>è fuori</b>'}.` }; },
      maniglie: (P, st) => ['a', 'b'].map((k, i) => ({ p: LAB.p(st[k]), col: i ? C.due : C.base, muovi: q => { const v = INSIEMI[st.s].su(LAB.inv(q)); st[k] = [clamp(v[0], -5, 5), v[1]]; } })),
      disegna(P, st) {
        const g = LAB, al = P(0), I = INSIEMI[st.s]; g.fondo({ al, numeri: 1 }); I.disegna(g, al); const s = som(st.a, st.b), l = per(st.k, st.a), c1 = I.in(s) ? C.ris : C.errore, c2 = I.in(l) ? C.ris : C.errore;
        g.seg(st.a, s, C.muted, { al: al * .7, dash: [5, 6] }); g.seg(st.b, s, C.muted, { al: al * .7, dash: [5, 6] }); g.freccia(l, c2, { al, testo: 'λu', w: 3, dash: [9, 5], dx: 16, dy: 18 }); g.freccia(s, c1, { al, testo: 'u + w', w: 4.4, dx: 8, dy: -12 }); g.freccia(st.a, C.base, { al, testo: 'u', w: 4, dx: -14, dy: -12 }); g.freccia(st.b, C.due, { al, testo: 'w', w: 4, dx: -14, dy: -12 });
      }
    },

/* 18 */ {
      id: 'passi', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0">Quasi tutti gli esercizi su spazi e sottospazi sono uno di questi quattro.</p>
<p data-s="1"><b>1. “È un sottospazio?”</b> Controllo \(\underline0\). Se manca, no. Se c’è: cerco equazioni omogenee, oppure verifico \(\lambda u+\mu w\). Se sospetto un no, controesempio con i numeri.</p>
<p data-s="2"><b>2. “Base e dimensione”, dalle equazioni.</b> Riduco, conto i pivot, \(\dim=n-\mathrm{rg}\). Poi una variabile libera alla volta uguale a \(1\), le altre libere a \(0\).</p>
<p data-s="3"><b>3. “\(w\) è combinazione di…?”</b> Generatori in colonna, \(w\) dopo la barra, Gauss. Se compare \(0=\) numero non nullo, no.</p>
<p data-s="4"><b>4. Polinomi o matrici.</b> Prima traduco in liste, poi sono i casi 2 e 3. Alla fine <b>ritraduco</b> la risposta.</p>
<div class="box esame" data-s="5"><span class="tag">Punti che si perdono</span>Rispondere con una lista quando chiedevano un polinomio o una matrice; sostituire in una sola equazione; dire “sottospazio perché contiene lo zero”.</div>`,
      disegna(P) {
        const r = (k, y, t, u, fn) => { const a = P(k); punto([1.2, y], C.base, { al: a, r: 15 }); scritta(String(k), [1.2, y], C.fondo, { ui: true, size: 22, al: a, alone: false }); testo(t, [2.1, y + .35], C.ink, { ui: true, size: 21, al: a, align: 'left' }); testo(u, [2.1, y - .45], C.muted, { ui: true, size: 18, al: a, align: 'left' }); fn(a); };
        r(1, 12, 'è un sottospazio?', 'prima lo zero', a => testo('λu + μw ∈ S', [12.6, 12], C.ris, { size: 27, al: a }));
        r(2, 9, 'base dalle equazioni', 'libere = n − rango', a => matrice(RE.slice(0, 2), [12.6, 9], { size: 25, cw: 1.1, rh: 1.05, al: a, col: (i, j) => j > 1 ? C.base : C.dato, evid: (i, j) => j > 1 ? C.base : null }));
        r(3, 6, 'è combinazione?', 'colonne e barra', a => matrice([[1, 0, 2], [0, 1, -1], [0, 0, 0]], [12.6, 6], { size: 25, cw: 1.1, rh: .9, barra: 2, al: a, col: (i, j) => j > 1 ? C.ris : C.base }));
        r(4, 3, 'polinomi, matrici', 'tutto diventa una lista', a => { testo('5 + 4x + 2x^2', [12.6, 3.75], C.dato, { size: 26, al: a }); freccia([12.6, 3.25], [12.6, 2.45], C.muted, { al: a, w: 2 }); testo('(5, 4, 2)', [12.6, 1.9], C.base, { size: 26, al: a, dritto: true }); });
      }
    },

/* 19 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> \(S=\{(x,y)\mid x^2=4y^2\}\subseteq\R^2\) è un sottospazio?</p>
<button data-r="no">Sì: contiene \(\underline0\) e tutti i multipli dei suoi vettori</button><button data-r="si">No: la somma di due suoi vettori può uscire</button><button data-r="no">No: non contiene \(\underline0\)</button></div>
<p data-s="1">\(x^2=4y^2\) vuol dire \(x=2y\) oppure \(x=-2y\): sono due rette. \((2,1)+(2,-1)=(4,0)\), e \(16\ne0\).</p>
<div class="domanda" data-s="1"><p><b>2.</b> Che cos’è \(\langle(1,2,0),(2,4,0),(0,0,1)\rangle\) in \(\R^3\)?</p>
<button data-r="no">Tutto \(\R^3\), perché i generatori sono tre</button><button data-r="si">Un piano</button><button data-r="no">Una retta</button></div>
<p data-s="2">Il secondo è il doppio del primo e non aggiunge niente. Restano due generatori non allineati: un piano, di equazione \(2x-y=0\).</p>
<div class="domanda" data-s="2"><p><b>3.</b> Un sistema omogeneo di \(4\) equazioni in \(5\) incognite ha rango \(3\). Quanti vettori ha una base delle soluzioni?</p>
<button data-r="no">1, cioè \(5-4\)</button><button data-r="no">3, come il rango</button><button data-r="si">2, cioè \(5-3\)</button></div>
<p data-s="3">Contano le incognite libere: \(5\) incognite meno \(3\) pivot. Una delle quattro equazioni era di troppo.</p>
<div class="domanda" data-s="3"><p><b>4.</b> Coordinate di \(3x^2-2\) rispetto alla base \((1,x,x^2)\)?</p>
<button data-r="no">\((3,0,-2)\)</button><button data-r="no">\((-2,3)\)</button><button data-r="si">\((-2,0,3)\)</button></div>
<p data-s="4">Si segue l’ordine della base: prima il termine noto, poi \(x\) (che manca, quindi \(0\)), poi \(x^2\).</p>`,
      disegna(P) {
        const fase = P(3) > .5 ? 3 : P(2) > .5 ? 2 : P(1) > .5 ? 1 : 0, o = { size: 36, cw: 1.7, rh: 1.5 };
        if (fase === 0) { const g = piano({ u: 1.4, c: [1.4, 0] }), al = P(0), k = P(1); g.fondo({ al }); g.retta([0, 0], [2, 1], C.dato, { al, w: 3 }); g.retta([0, 0], [2, -1], C.dato, { al, w: 3 }); g.freccia([2, 1], C.base, { al: k, testo: '(2, 1)', dy: -8 }); g.freccia([2, -1], C.base, { al: k, testo: '(2, −1)', dy: 12 }); g.freccia([4, 0], C.errore, { al: k, testo: '(4, 0)' }); testo('x^2 = 4y^2', [2.6, 12], C.dato, { size: 27, al }); }
        if (fase === 1) { const a = clamp(P(1) * 2 - 1); s3.assi({ al: a }); s3.piano(O, [[1, 2, 0], [0, 0, 1]], C.dato, { al: P(2) * a, l: 2.8 }); s3.freccia([2, 4, 0].map(x => x * .8), C.due, { al: a, testo: '(2, 4, 0)', dy: 12 }); s3.freccia([.8, 1.6, 0], C.base, { al: a, testo: '(1, 2, 0)', dy: 22, dx: -20 }); s3.freccia([0, 0, 1.3], C.base, { al: a, testo: '(0, 0, 1)', dx: -44 }); }
        if (fase === 2) { const a = clamp(P(2) * 2 - 1), k = P(3); matrice([[1, 0, '·', 0, '·'], [0, 1, '·', 0, '·'], [0, 0, 0, 1, '·'], [0, 0, 0, 0, 0]], [8, 8], { ...o, al: a, col: () => C.dato, evid: (i, j) => i < 3 && j === [0, 1, 3][i] ? C.base : null }); testo('3 pivot in 5 colonne', [8, 3.8], C.base, { ui: true, size: 24, al: a }); void k; }
        if (fase === 3) { const a = clamp(P(3) * 2 - 1), k = P(4), Q = matrice([['?'], ['?'], ['?']], [9, 7.4], { ...o, al: a * (1 - k), col: () => C.muted }); matrice([[-2], [0], [3]], [9, 7.4], { ...o, al: k, col: () => C.base }); ['1', 'x', 'x^2'].forEach((t, i) => scritta(t, [7, Q.riga(i)], C.muted, { size: 29, al: a })); testo('3x^2 − 2', [8.4, 11.2], C.dato, { size: 34, al: a }); }
      }
    },

/* 20 */ {
      id: 'fine', titolo: 'In tre righe', ruota: VISTA,
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Sottospazio: contiene \(\underline0\) e ogni combinazione \(\lambda u+\mu w\) dei suoi vettori. Le soluzioni di un sistema omogeneo lo sono sempre.</li>
<li>Lo span è l’insieme di tutte le combinazioni. Dalle equazioni ai generatori: Gauss, poi una variabile libera alla volta. \(\dim=n-\mathrm{rg}\).</li>
<li>Polinomi e matrici: si passa alle liste di coefficienti, si fanno i conti, si torna indietro.</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="spa-equazioni,spa-polinomi,spa-matrici"></div>`,
      disegna(P, st, t) {
        base3(s3, P(0)); pianoW(s3, P(0)); const a = 1.5 * Math.cos(t * .6), b = 1.15 * Math.sin(t * .6 + .7), p = per(a, v1), c = som(p, v2, b); s3.freccia(p, C.base, { al: P(0), dash: [7, 5], w: 2.6 }); s3.freccia(per(b, v2), C.base, { da: p, al: P(0), dash: [7, 5], w: 2.6 });
        s3.freccia(v1, C.base, { al: P(0), testo: 'v_1', dy: 10 }); s3.freccia(v2, C.base, { al: P(0), testo: 'v_2' }); s3.freccia(c, C.ris, { al: P(0), w: 4.4 });
      }, vivo: true
    }
    ]
  });

  /* insiemi del laboratorio: su(q) porta un punto dentro l'insieme, in(v) dice se ci sta */
  const LAB = piano({ u: 1.25, c: [0, .6] }), mezzo = x => Math.round(x * 2) / 2, uguale = (a, b) => Math.abs(a - b) < 1e-6;
  const INSIEMI = [
    { nome: 'y = x/2', in: v => uguale(v[1], v[0] / 2), su: q => { const x = aggancia((q[0] * 2 + q[1]) * .4); return [clamp(x, -5, 5), clamp(x, -5, 5) / 2]; }, disegna: (g, al) => g.retta([0, 0], [2, 1], C.dato, { al, w: 3.4 }) },
    { nome: 'y = x/2 + 1', in: v => uguale(v[1], v[0] / 2 + 1), su: q => { const x = clamp(aggancia((q[0] * 2 + q[1] - 1) * .4), -5, 5); return [x, x / 2 + 1]; }, disegna: (g, al) => g.retta([0, 1], [2, 1], C.dato, { al, w: 3.4 }) },
    { nome: 'y = x²/2', in: v => uguale(v[1], v[0] ** 2 / 2), su: q => { const x = clamp(mezzo(q[0]), -3, 3); return [x, x * x / 2]; }, disegna: (g, al) => g.curva(t => [t, t * t / 2], -4, 4, C.dato, { al, w: 3.4 }) },
    { nome: 'Le rette y = x/2 e y = −x', in: v => uguale(v[1], v[0] / 2) || uguale(v[1], -v[0]), su: q => { const a = clamp(aggancia((q[0] * 2 + q[1]) * .4), -5, 5), b = clamp(aggancia((q[0] - q[1]) / 2), -4, 4), A = [a, a / 2], B = [b, -b], d = p => Math.hypot(p[0] - q[0], p[1] - q[1]); return d(A) < d(B) ? A : B; }, disegna: (g, al) => { g.retta([0, 0], [2, 1], C.dato, { al, w: 3.4 }); g.retta([0, 0], [1, -1], C.dato, { al, w: 3.4 }); } },
    { nome: 'x ≥ 0 e y ≥ 0', in: v => v[0] > -1e-6 && v[1] > -1e-6, su: q => [clamp(mezzo(q[0]), 0, 5), clamp(mezzo(q[1]), 0, 5)], disegna: (g, al) => g.poligono([[0, 0], [9, 0], [9, 9], [0, 9]], C.dato, { al, pieno: .18 }) }
  ];
}
