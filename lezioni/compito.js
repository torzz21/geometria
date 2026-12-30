/* Lezione: un appello intero, svolto. Il compito è inventato; i conti sono ricontrollati in strumenti/conti/compito.py */
{
  const { C, mix, sp, clamp, seg, rett, punto, freccia, testo, scritta, formula, piano, spazio, matrice, riduzione, poligono, spezzata, cerchio, aggancia, som, per, app, sca, uni } = M;
  const { pm, col, vec, fr, mul, inv, T, det, ker, rg, cross } = G;

  /* esercizio 1: U = <u1,u2>, V_a: x-y+z=0, y-z+t=0, x+(a-1)z+t=0 */
  const u1 = [1, 1, 0, 1], u2 = [0, 1, 1, 2], Va = a => [[1, -1, 1, 0], [0, 1, -1, 1], [1, 0, a - 1, 1]], BV1 = [[1, 1, 0, -1], [0, 1, 1, 0]], w0 = som(u1, u2, -1);
  /* esercizio 2: f(v_i) assegnati */
  const V3 = [[1, 1, 0], [0, 1, 1], [0, 0, 1]], W3 = [[2, 1, 3], [1, 2, 3], [0, 1, 1]], H = T(V3), CC = T(W3), A = mul(CC, inv(H)), A1 = mul(inv(H), CC), n0 = [1, -1, 1];
  /* esercizio 3: S_k */
  const Sk = k => [[1, 2, 0], [2, 1, 0], [k, k, 3]], S0 = Sk(0), r2 = Math.SQRT1_2;
  /* esercizio 4: retta A0 + <d>, punto P0, conica x²+4xy+y²-6x-6y+3=0 */
  const A0 = [1, 0, 1], d = [1, 2, 2], P1 = [4, 3, 1], Hp = som(A0, d), nn = [2, -2, 1], K = per(1 / 3, nn), B2 = [[1, 2], [2, 1]], A3 = [[1, 2, -3], [2, 1, -3], [-3, -3, 3]];

  const ui = (t, p, colore, al, o = {}) => testo(t, p, colore, { ui: true, size: 19, al, ...o });
  const fra = (P, a, b) => P(a) * (1 - (b == null ? 0 : P(b)));
  const sm = X => pm(X).replace('\\begin{pmatrix}', '{\\large\\left(\\begin{smallmatrix}').replace('\\end{pmatrix}', '\\end{smallmatrix}\\right)}');
  const celle = (n, x, y, l, colore, al, h) => { for (let i = 0; i < n; i++) rett(x + i * l + .06, y, l - .12, h || l - .12, colore(i), { al, pieno: .3, r: .14 }); };
  const blocco = (t, p, colore, al, o = {}) => { const l = o.l || 2.2, h = o.h || 1.6; rett(p[0] - l / 2, p[1] - h / 2, l, h, colore, { al, pieno: o.pieno ?? .16, r: .25 }); testo(t, p, o.colTesto || colore, { size: o.size || 28, al, ui: o.ui }); };
  const iper = piano({ u: 1.35, c: [1.2, 1] }), Rot = [[r2, -r2], [r2, r2]], suR = (X, Y) => som([1, 1], app(Rot, [X, Y]));
  const iper0 = piano({ u: 1.6, c: [0, 0] });
  const VOCI = [['lettura', 5, C.muted], ['esercizio 1', 30, C.dato], ['esercizio 2', 30, C.due], ['esercizio 3', 30, C.base], ['esercizio 4', 30, C.ris], ['teoria', 15, C.dato], ['controllo', 10, C.errore]];

  LEZIONE({
    id: 'compito', slides: [

/* 1 */ {
      id: 'testo', titolo: 'Il compito',
      html: String.raw`
<p class="lead" data-s="0">Un compito completo, della forma di quelli <b>degli anni scorsi</b>: quattro esercizi e tre domande di teoria, 2 ore e 30. Prima di andare avanti, provalo da solo con un foglio e l’orologio.</p>
<p data-s="0">Quest’anno pare che ci sia più teoria e niente coniche. Quindi salta il punto 4(d) e la domanda (c), e usa quel tempo per due domande in più prese dalla <a href="#g-teoria">teoria da scrivere</a>.</p>
<div class="box def" data-s="0"><span class="tag">Esercizio 1</span>In \(\R^4\) siano \(\dato U=\langle(1,1,0,1),(0,1,1,2)\rangle\) e, per \(a\in\R\), \[\due{V_a}:\ \begin{cases}x-y+z=0\\y-z+t=0\\x+(a-1)z+t=0\end{cases}\] (a) Dimensione e base di \(V_a\) al variare di \(a\). (b) Equazioni cartesiane di \(U\). (c) Per \(a=1\), una base di \(U\cap V_1\). (d) Per quali \(a\) la somma \(U+V_a\) è diretta? È mai tutto \(\R^4\)?</div>
<div class="box def" data-s="1"><span class="tag">Esercizio 2</span>\(f:\R^3\to\R^3\) è lineare e \[\begin{aligned}f(1,1,0)&=(2,1,3)\\f(0,1,1)&=(1,2,3)\\f(0,0,1)&=(0,1,1)\end{aligned}\] (a) Perché \(f\) esiste ed è unica? Scriverne la matrice \(A\) nella base canonica. (b) Basi di nucleo e immagine. (c) Per quali \(k\) il vettore \((1,2,k)\) ha controimmagine non vuota? Trovarla. (d) Matrice di \(f\) nella base \(B=\big((1,1,0),(0,1,1),(0,0,1)\big)\).</div>
<div class="box def" data-s="2"><span class="tag">Esercizio 3</span>Per \(k\in\R\) sia \[S_k=\begin{pmatrix}1&2&0\\2&1&0\\k&k&3\end{pmatrix}\] (a) Autovalori e molteplicità algebriche. (b) Per quali \(k\) è diagonalizzabile? (c) Per \(k=0\), una base ortonormale di autovettori. (d) Segno della forma bilineare di matrice \(S_0\), e un vettore isotropo non nullo.</div>
<div class="box def" data-s="3"><span class="tag">Esercizio 4</span>In \(\R^3\) siano \(r=(1,0,1)+\langle(1,2,2)\rangle\) e \(P=(4,3,1)\). (a) Distanza di \(P\) da \(r\) e punto di \(r\) più vicino. (b) Piano \(\pi\) che contiene \(r\) e \(P\). (c) Distanza dell’origine da \(\pi\). (d) Nel piano, tipo, centro e forma canonica della conica \[x^2+4xy+y^2-6x-6y+3=0\]</div>
<div class="box def" data-s="4"><span class="tag">Teoria</span>(a) Enunciare il teorema spettrale. (b) \(f:V\to V\) lineare, \(\dim V=n\) e \(f\circ f=0\): mostrare che \(\Im\,f\subseteq\Ker\,f\) e che \(\rg\,f\le n/2\). (c) Scrivere l’equazione di un’ellisse con centro \((2,-1)\) che passa per \((2,1)\).</div>`,
      disegna(P) {
        const q = (i, x, y, t, colore) => { const al = P(i); rett(x, y, 7.3, 6.1, C.linea, { al, pieno: 0, r: .3 }); ui(t, [x + 3.65, y + 5.5], colore, al, { size: 20 }); return al; };
        const a = q(0, .5, 7.2, '1. sottospazi', C.dato), S = spazio({ c: [4.1, 9.7], u: .62, L: 3 }); S.piano([0, 0, 0], [[1, 0, 0], [0, 1, 0]], C.dato, { al: a, l: 2.7 }); S.piano([0, 0, 0], [[1, 0, 0], [0, .5, 1]], C.due, { al: a, l: 2.4 }); S.retta([0, 0, 0], [1, 0, 0], C.ris, { al: a, l: 2.6, w: 3.4 });
        const b = q(1, 8.2, 7.2, '2. funzione lineare', C.due), g1 = piano({ in: [8.5, 7.6, 2.8, 4.4], u: .8, c: [.3, .3] }), g2 = piano({ in: [12.4, 7.6, 2.8, 4.4], u: .8, c: [.3, .3] }); g1.griglia([[1, 0], [0, 1]], { al: b * .8 }); g2.griglia([[1, .5], [.3, 1]], { al: b * .9, col: C.due }); freccia([11.45, 9.8], [12.25, 9.8], C.ink, { al: b }); testo('f', [11.85, 10.4], C.ink, { size: 25, al: b });
        const c = q(2, .5, .6, '3. autovalori', C.base), g3 = piano({ in: [.8, .9, 6.7, 4.7], u: .8, c: [0, 0] }); g3.fondo({ al: c * .8, nomi: false }); g3.freccia([1.7, 1.7], C.base, { al: c, w: 4 }); g3.freccia([1.2, -1.2], C.base, { al: c, w: 4 }); g3.retto([0, 0], [1, 1], [1, -1], C.ink, { al: c });
        const e = q(3, 8.2, .6, '4. rette, piani, coniche', C.ris), g4 = piano({ in: [8.5, .9, 6.7, 4.7], u: .62, c: [1, 1] }); g4.fondo({ al: e * .8, nomi: false }); for (const s of [1, -1]) g4.curva(x => suR(s * Math.cosh(x), Math.sqrt(3) * Math.sinh(x)), -2, 2, C.ris, { al: e });
      }
    },

/* 2 */ {
      id: 'tempo', titolo: 'Organizzare 2 ore e 30', stato: () => ({ a: 30, b: 30, c: 30, d: 30, e: 15 }),
      html: String.raw`
<p data-s="0">Sono 150 minuti. Un piano che funziona: 5 per leggere tutto, 30 per esercizio, 15 per la teoria, 10 per controllare. Prova a cambiarlo e guarda che cosa resta.</p>
<div class="cursori" data-s="0"><label><span>esercizio 1</span> <input type="range" data-st="a" min="15" max="60" step="5"><output data-out="a"></output></label><label><span>esercizio 2</span> <input type="range" data-st="b" min="15" max="60" step="5"><output data-out="b"></output></label><label><span>esercizio 3</span> <input type="range" data-st="c" min="15" max="60" step="5"><output data-out="c"></output></label><label><span>esercizio 4</span> <input type="range" data-st="d" min="15" max="60" step="5"><output data-out="d"></output></label><label><span>teoria</span> <input type="range" data-st="e" min="5" max="30" step="5"><output data-out="e"></output></label></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1"><b>I 5 minuti di lettura.</b> Accanto a ogni punto scrivi una parola sola, il metodo: “Gauss”, “colonne”, “Gram–Schmidt”, “normale”. Se non ti viene la parola, segna un punto interrogativo e vai avanti.</p>
<p data-s="2"><b>L’ordine.</b> Parti dall’esercizio che sai fare meglio, non per forza dal primo. Qui l’esercizio 3 e la conica usano <b>la stessa matrice</b> \(${sm(B2)}\): farli uno dopo l’altro fa risparmiare un conto.</p>
<p data-s="3"><b>La regola dello stop.</b> Finito il tempo di un esercizio, scrivi su che punto sei e passa oltre. Un punto (c) dipende spesso dal (b): se il (b) non viene, scrivi “supponiamo che la matrice sia…” e fai vedere il metodo.</p>
<div class="box esame" data-s="4"><span class="tag">Se fai solo il secondo parziale</span>Nei primi appelli degli ultimi anni erano due esercizi e due domande di teoria in 90 minuti: 5 di lettura, 30 per esercizio, 15 di teoria, 10 di controllo.</div>
<div class="box esame" data-s="4"><span class="tag">Con più teoria</span>Metti la teoria <b>prima</b> degli esercizi lunghi: se la sai, sono punti veloci. Calcola 4 minuti per una definizione o un enunciato e 10 per una dimostrazione. Se una non ti viene in 10 minuti, scrivi ipotesi e tesi e vai avanti.</div>`,
      uscite: st => { const s = 5 + st.a + st.b + st.c + st.d + st.e, m = x => x + ' min'; return { a: m(st.a), b: m(st.b), c: m(st.c), d: m(st.d), e: m(st.e), frase: s > 150 ? `Sei fuori di ${s - 150} minuti: qualcosa resterà bianco.` : s > 140 ? `Restano ${150 - s} minuti per controllare: pochi.` : `Restano ${150 - s} minuti per controllare.` }; },
      disegna(P, st) {
        const D = [5, st.a, st.b, st.c, st.d, st.e], s = D.reduce((x, y) => x + y, 0), L = [...D, Math.max(0, 150 - s)], u = 10.3 / 150, x0 = 4.6; let t = 0; const evid = P(1) * (1 - P(2)), ab = P(2) * (1 - P(3));
        VOCI.forEach(([n, , colore], i) => { const y = 11.6 - 1.42 * i, larg = L[i] * u, f = evid > .01 ? mix(1, i === 0 ? 1 : .3, evid) : ab > .01 ? mix(1, i === 3 || i === 4 ? 1 : .3, ab) : 1, al = P(0) * f, fuori = t + L[i] > 150; scritta(n, [4.3, y], C.ink, { ui: true, size: 20, al, align: 'right' }); if (larg > 0) { rett(x0 + t * u, y - .45, Math.min(larg, 15.6 - x0 - t * u), .9, fuori ? C.errore : colore, { al, pieno: .4, r: .12 }); const dentro = larg > 1.3; scritta(String(L[i]), dentro ? [x0 + t * u + larg / 2, y] : [i ? x0 + t * u - .35 : x0 + t * u + larg + .35, y], dentro ? C.ink : colore, { ui: true, size: 19, al }); } t += L[i]; });
        seg([x0, 2.1], [x0, 12.4], C.muted, { al: P(0) * .6, w: 1.4 }); seg([x0 + 150 * u, 2.1], [x0 + 150 * u, 12.4], C.errore, { al: P(0), w: 1.8, dash: [7, 6] }); [0, 30, 60, 90, 120, 150].forEach(m => scritta(String(m), [x0 + m * u, 1.6], C.muted, { ui: true, size: 18, al: P(0) })); ui('minuti', [x0 + 75 * u, .85], C.muted, P(0), { size: 18 });
      }
    },

/* 3 */ {
      id: 'parametro', titolo: 'Esercizio 1 (a): dimensione con un parametro', dur: { 2: 1.6, 3: 1.6 },
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> \(V_a\) è dato con <b>equazioni</b>: è lo spazio delle soluzioni di un sistema omogeneo. La dimensione è \(4-\rg\), quindi mi serve il rango. Metodo: <b>Gauss</b>, tenendo \(a\) come lettera. Tempo: 10 minuti.</p>
<p data-s="1">Scrivo i coefficienti nell’ordine \(x,y,z,t\). Attento agli zeri: nella seconda equazione manca \(x\), nella terza manca \(y\).</p>
<p data-s="2">Tolgo la prima riga dalla terza.</p>
<p data-s="3">Tolgo la seconda riga dalla terza. Resta un solo coefficiente con il parametro: \(a-1\). È qui che si dividono i casi, <b>non prima</b>.</p>
<p data-s="4"><b>\(a=1\)</b>: rango \(2\), dimensione \(2\). Dalle due equazioni ricavo \(y=x+z\) e \(t=-x\), con \(x,z\) libere: \[V_1=\langle${vec(BV1[0])},\,${vec(BV1[1])}\rangle\] <b>\(a\ne1\)</b>: rango \(3\), dimensione \(1\). La terza riga dà \(z=0\), poi \(y=x\), \(t=-x\): \[V_a=\langle(1,1,0,-1)\rangle\]</p>
<div class="box esame" data-s="5"><span class="tag">Sul foglio</span>“Se \(a\ne1\): \(\rg=3\), \(\dim V_a=1\), base … Se \(a=1\): \(\rg=2\), \(\dim V_1=2\), base …”. Due casi, due risposte cerchiate. <b>Controllo:</b> \((1,1,0,-1)\) nelle tre equazioni: \(1-1+0=0\), \(1-0-1=0\), \(1+0-1=0\).</div>`,
      disegna(P) {
        const q = P(4), R = [{ M: [[1, '−1', 1, 0], [0, 1, '−1', 1], [1, 0, 'a − 1', 1]] }, { M: [[1, '−1', 1, 0], [0, 1, '−1', 1], [0, 1, 'a − 2', 1]], op: ['', '', 'III − I'] }, { M: [[1, '−1', 1, 0], [0, 1, '−1', 1], [0, 0, 'a − 1', 0]], op: ['', '', 'III − II'], pivot: [[0, 0], [1, 1]] }];
        ui('V_a: tre equazioni, quattro incognite', [8, 12.8], C.due, P(0), { size: 20 }); const Q = riduzione({ stati: R, P, da: 2, p: [6.6, 8.6], size: 34, cw: [1.5, 1.5, 2.6, 1.5], rh: 1.5, al: P(0), evid: (i, j, k) => k === 2 && i === 2 && j === 2 && P(3) > .5 ? C.errore : null }); ['x', 'y', 'z', 't'].forEach((t, j) => scritta(t, [Q.cella(0, j)[0], Q.y1 + .6], C.muted, { size: 25, al: P(1) }));
        [['a = 1', 'terza riga nulla', 'dim 2', C.ris, 4.2], ['a ≠ 1', 'terzo pivot', 'dim 1', C.dato, 11.8]].forEach(([t, s, r, colore, x]) => { rett(x - 3.3, 1.3, 6.6, 3.6, colore, { al: q, pieno: .1, r: .3 }); testo(t, [x, 4.2], colore, { size: 29, al: q }); ui(s, [x, 3.1], C.ink, q, { size: 19 }); ui(r, [x, 2.1], colore, q, { size: 22 }); });
      }
    },

/* 4 */ {
      id: 'equazioni', titolo: 'Esercizio 1 (b), (c): equazioni e intersezione', dur: { 1: 1.4, 2: 1.4 },
      html: String.raw`
<p data-s="0"><b>(b) Come si legge.</b> \(U\) è dato con <b>generatori</b>, lo voglio con equazioni. Chiedo: quali \((x,y,z,t)\) sono combinazione di \(u_1,u_2\)? È un sistema con matrice completa \((u_1\ u_2\mid\underline x)\), e deve essere compatibile. Tempo: 12 minuti per (b) e (c).</p>
<p data-s="1">Riduco: prima la colonna di \(u_1\).</p>
<p data-s="2">Poi quella di \(u_2\). Nelle ultime due righe a sinistra ci sono solo zeri.</p>
<p data-s="3">Il sistema ha soluzione solo se anche a destra c’è zero: \[\dato U:\ \begin{cases}x-y+z=0\\x-2y+t=0\end{cases}\] <b>Controllo:</b> \(4-2=2\) equazioni, e \((1,1,0,1)\), \((0,1,1,2)\) le soddisfano.</p>
<p data-s="4"><b>(c)</b> Conviene usare generatori da una parte ed equazioni dall’altra: sono solo due incognite. Il generico vettore di \(U\) è \[\alpha u_1+\beta u_2=(\alpha,\;\alpha+\beta,\;\beta,\;\alpha+2\beta)\]</p>
<p data-s="5">Lo metto nelle equazioni di \(V_1\). La prima è sempre vera. La seconda dà \((\alpha+\beta)-\beta+(\alpha+2\beta)=2\alpha+2\beta=0\), cioè \(\beta=-\alpha\): \[\ris{U\cap V_1}=\langle u_1-u_2\rangle=\langle${vec(w0)}\rangle\]</p>
<div class="box att" data-s="6"><span class="tag">Errore tipico</span>Confrontare i generatori (“sono tutti diversi, quindi l’intersezione è zero”). Due sottospazi possono incontrarsi in un vettore che non compare in nessuna delle due liste, come qui.</div>`,
      disegna(P) {
        const z = 1 - P(4), al = P(0) * z, R = [{ M: [[1, 0, 'x'], [1, 1, 'y'], [0, 1, 'z'], [1, 2, 't']] }, { M: [[1, 0, 'x'], [0, 1, 'y − x'], [0, 1, 'z'], [0, 2, 't − x']], op: ['', 'II − I', '', 'IV − I'] }, { M: [[1, 0, 'x'], [0, 1, 'y − x'], [0, 0, 'x − y + z'], [0, 0, 'x − 2y + t']], op: ['', '', 'III − II', 'IV − 2·II'] }];
        const Q = riduzione({ stati: R, P, da: 1, p: [6.3, 7.4], size: 33, cw: [1.4, 1.4, 4], rh: 1.5, barra: 2, al, col: (i, j) => j < 2 ? C.dato : C.ink, evid: (i, j, k) => k === 2 && P(3) > .5 && i > 1 ? j === 2 ? C.ris : C.muted : null }); scritta('u_1', [Q.cella(0, 0)[0], Q.y1 + .6], C.dato, { size: 25, al }); scritta('u_2', [Q.cella(0, 1)[0], Q.y1 + .6], C.dato, { size: 25, al }); ui('deve essere 0', [13.3, 5.2], C.ris, P(3) * z, { size: 20 });
        const b = P(4), c = P(5), S = spazio({ c: [8, 7.6], u: 1.25, L: 3.4 }); S.piano([0, 0, 0], [[1, 0, 0], [0, 1, 0]], C.dato, { al: b, l: 3.3, testo: 'U', dove: [.8, .8] }); S.piano([0, 0, 0], [[1, 0, 0], [0, .5, 1]], C.due, { al: b, l: 2.9, testo: 'V_1', dove: [-.8, .84] }); S.retta([0, 0, 0], [1, 0, 0], C.ris, { al: c, l: 3.6, w: 4.4 }); S.freccia([1.5, 0, 0], C.ris, { al: c, w: 5, testo: '(1, 0, −1, −1)', dx: -96, dy: -16 }); ui('disegno schematico: in R⁴ due piani si incontrano in una retta', [8, 1.5], C.muted, b, { size: 18 }); ui('Il vettore generico di U entra nelle equazioni di V_1', [8, 12.8], C.ink, b, { size: 20 });
      }
    },

/* 5 */ {
      id: 'somma', titolo: 'Esercizio 1 (d): somma diretta, e mai tutto lo spazio', stato: () => ({ a: 3 }),
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> “Diretta” vuol dire \(U\cap V_a=\{\zero\}\). “Tutto \(\R^4\)” vuol dire \(\dim(U+V_a)=4\). Sono due domande diverse, e il ponte è <b>Grassmann</b>. Tempo: 8 minuti.</p>
<p data-s="1"><b>\(a=1\).</b> L’intersezione ha dimensione \(1\), l’ho trovata nel punto (c): la somma <b>non</b> è diretta, e \(\dim(U+V_1)=2+2-1=3\).</p>
<p data-s="2"><b>\(a\ne1\).</b> \(V_a=\langle(1,1,0,-1)\rangle\). Sta in \(U\)? Provo le equazioni del punto (b): \(x-2y+t=1-2-1=-2\ne0\). No. Quindi l’intersezione è \(\{\zero\}\), la somma è <b>diretta</b> e ha dimensione \(2+1=3\).</p>
<p data-s="3">In tutti e due i casi la dimensione è \(3\): \(U+V_a\) non è <b>mai</b> tutto \(\R^4\). Prova altri valori di \(a\).</p>
<div class="cursori" data-s="3"><label><span>\(a\)</span> <input type="range" data-st="a" min="-2" max="4" step="1"><output data-out="a"></output></label></div>
<div class="uscita" data-s="3"><span data-tex="g"></span></div>
<div class="box esame" data-s="4"><span class="tag">Sul foglio</span>Una frase per caso: “Per \(a\ne1\) \(V_a\not\subseteq U\) e \(\dim V_a=1\), quindi \(U\cap V_a=\{\zero\}\)”. La risposta senza il perché vale poco: le regole del compito chiedono di mostrare i passaggi.</div>
<div class="box ricorda" data-s="5"><span class="tag">Che cosa ho riusato</span>La base di \(V_a\) da (a), le equazioni di \(U\) da (b), l’intersezione da (c). I punti di un esercizio sono quasi sempre una scala: prima di fare un conto nuovo, guarda quelli già fatti.</div>`,
      uscite: st => { const n = 4 - rg(Va(st.a)), i = 2 + n - rg([u1, u2, ...ker(Va(st.a))]); return { a: String(st.a).replace('-', '−'), g: String.raw`\dim(U+V_a)=\dato2+\due{${n}}-\ris{${i}}=${2 + n - i}` }; },
      disegna(P, st) {
        const a = P(3) > .5 ? st.a : P(2) > .5 ? 2 : 1, al = P(0), B = ker(Va(a)), n = B.length, i = 2 + n - rg([u1, u2, ...B]), l = 2, x0 = 1.6; ui(P(2) > .5 && P(3) < .5 ? 'a ≠ 1' : `a = ${String(a).replace('-', '−')}`, [8, 12.7], C.base, al, { size: 25 });
        testo('U', [1, 10.4], C.dato, { size: 30, al }); celle(2, x0, 9.4, l, j => i && j === 1 ? C.ris : C.dato, al); testo('V_a', [1, 7.4], C.due, { size: 30, al }); celle(n, x0 + l * (2 - i), 6.4, l, j => i && j === 0 ? C.ris : C.due, al); if (i) { ui('in comune', [x0 + 1.5 * l, 8.85], C.ris, al, { size: 19 }); }
        testo('U + V_a', [1.5, 5], C.ink, { size: 27, al }); celle(4, x0, 2.4, l, j => j < 2 ? i && j === 1 ? C.ris : C.dato : j < 2 + n - i ? C.due : C.muted, al); ui('mai raggiunta', [x0 + 3.5 * l, 1.8], C.muted, al, { size: 19 }); ui('dimensione 3', [x0 + 1.5 * l, 1.8], C.ink, al, { size: 20 });
        rett(10.6, 7.6, 4.8, 2.6, i ? C.errore : C.ris, { al, pieno: .14, r: .3 }); ui(i ? 'non diretta' : 'diretta', [13, 9.3], i ? C.errore : C.ris, al, { size: 23 }); ui(i ? 'un vettore in comune' : 'solo lo zero in comune', [13, 8.4], C.ink, al, { size: 18 });
      }
    },

/* 6 */ {
      id: 'esiste', titolo: 'Esercizio 2 (a): f esiste, è unica, e la sua matrice', dur: { 2: 1.6, 3: 1.6 },
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> Una funzione lineare è decisa dai valori su una <b>base</b>. Quindi la domanda “esiste? è unica?” si riduce a: i tre vettori assegnati sono una base di \(\R^3\)? Tempo: 10 minuti.</p>
<p data-s="1">Li metto in riga e accanto a ognuno scrivo la sua immagine. A sinistra la matrice è già a scalini con tre pivot: sono indipendenti, quindi una base. <b>\(f\) esiste ed è unica.</b></p>
<p data-s="2">Ora la matrice. Ogni riga dice “vettore \(\mid\) immagine”, e per la linearità posso combinare le righe: sottrarre due vettori sottrae le immagini. Voglio arrivare a \(e_1,e_2,e_3\). Seconda meno terza: \(f(0,1,0)=(1,1,2)\).</p>
<p data-s="3">Prima meno seconda: \(f(1,0,0)=(1,0,1)\).</p>
<p data-s="4">Le immagini di \(e_1,e_2,e_3\) vanno <b>in colonna</b>: \[A=${pm(A)}\]</p>
<div class="box ricorda" data-s="5"><span class="tag">Controllo</span>Moltiplico \(A\) per uno dei vettori dati: \(A\,(0,1,1)^T=(1,2,3)^T\). Torna. Un errore comune è lasciare le immagini in riga, cioè scrivere \(A^T\): questo controllo lo scopre subito.</div>`,
      disegna(P) {
        const R = [{ M: V3.map((v, i) => [...v, ...W3[i]]) }, { M: [[1, 1, 0, 2, 1, 3], [0, 1, 0, 1, 1, 2], [0, 0, 1, 0, 1, 1]], op: ['', 'II − III', ''] }, { M: [[1, 0, 0, 1, 0, 1], [0, 1, 0, 1, 1, 2], [0, 0, 1, 0, 1, 1]], op: ['I − II', '', ''] }];
        const q = P(4), Q = riduzione({ stati: R, P, da: 2, p: [6.6, 9.4], size: 33, cw: 1.45, rh: 1.4, barra: 3, al: P(0), col: (i, j) => j > 2 ? C.ris : C.dato, evid: (i, j, k) => i === j && P(1) > .5 && P(2) < .1 ? C.base : null }); ui('vettore', [Q.cella(0, 1)[0], Q.y1 + .6], C.dato, P(0), { size: 21 }); ui('immagine', [Q.cella(0, 4)[0], Q.y1 + .6], C.ris, P(0), { size: 21 });
        const k = q, X = matrice(A, [mix(8.9, 8.9, k), 3.4], { size: 33, cw: 1.45, rh: 1.4, al: q, nome: 'A =', col: () => C.ris, vis: (i, j) => sp(P.lin(4), .15 * j, .45 + .2 * j) }); ['f(e_1)', 'f(e_2)', 'f(e_3)'].forEach((t, j) => scritta(t, [X.cella(0, j)[0], X.y1 + .5], C.ris, { size: 20, al: q })); ui('le righe verdi', [3.3, 3.9], C.muted, q, { size: 19 }); ui('diventano colonne', [3.3, 3.1], C.muted, q, { size: 19 }); ui('tre pivot: è una base', [6.6, 5.9], C.base, fra(P, 1, 2), { size: 21 });
      }
    },

/* 7 */ {
      id: 'nucleo', titolo: 'Esercizio 2 (b): nucleo e immagine', dur: { 1: 1.4, 2: 1.4 },
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> Nucleo: soluzioni di \(A\underline x=\zero\). Immagine: spazio generato dalle colonne di \(A\). Una sola riduzione risponde a tutte e due. Tempo: 7 minuti.</p>
<p data-s="1">Tolgo la prima riga dalla terza.</p>
<p data-s="2">Tolgo la seconda dalla terza: riga nulla. Rango \(2\).</p>
<p data-s="3"><b>Nucleo.</b> Dalla forma ridotta \(y=-z\) e \(x=-y=z\). Con \(z=1\): \[\due{\Ker\,f}=\langle(1,-1,1)\rangle\]</p>
<p data-s="4"><b>Immagine.</b> I pivot stanno nelle colonne 1 e 2, quindi prendo le colonne 1 e 2 della matrice <b>di partenza</b>, non di quella ridotta: \[\ris{\Im\,f}=\langle(1,0,1),(1,1,2)\rangle\]</p>
<div class="box ricorda" data-s="5"><span class="tag">Controllo</span>Dimensioni: \(1+2=3\), come vuole il teorema del rango. E il vettore del nucleo va a zero: \[A\,(1,-1,1)^T=(1-1,\,-1+1,\,1-2+1)^T=\zero\] Trenta secondi, e i due risultati sono sicuri.</div>`,
      disegna(P) {
        const R = [{ M: A }, { M: [[1, 1, 0], [0, 1, 1], [0, 1, 1]], op: ['', '', 'III − I'] }, { M: [[1, 1, 0], [0, 1, 1], [0, 0, 0]], op: ['', '', 'III − II'], pivot: [[0, 0], [1, 1]] }], o = { size: 32, cw: 1.45, rh: 1.35 };
        const X = matrice(A, [3.6, 9.6], { ...o, al: P(0), col: () => C.dato, evid: (i, j) => j < 2 && P(4) > .5 ? C.ris : null }); ui('A', [3.6, X.y1 + .6], C.dato, P(0), { size: 24 }); riduzione({ ...o, stati: R, P, da: 1, p: [10.3, 9.6], al: P(1) }); freccia([6.3, 9.6], [7.6, 9.6], C.ink, { al: P(1), w: 3 }); ui('colonne da prendere', [3.6, 7], C.ris, P(4), { size: 19 }); ui('dicono quali: 1 e 2', [10.3, 7], C.base, P(4), { size: 19 });
        const l = 1.9, x0 = 5; celle(3, x0, 2.6, l, i => i === 0 ? C.due : C.ris, P(3) * 1); ui('Ker f: 1', [x0 + l / 2, 5], C.due, P(3), { size: 20 }); ui('Im f: 2', [x0 + 2 * l, 5], C.ris, P(4), { size: 20 }); ui('1 + 2 = 3, la dimensione di partenza', [8, 1.7], C.ink, P(5), { size: 20 });
      }
    },

/* 8 */ {
      id: 'controimmagine', titolo: 'Esercizio 2 (c): la controimmagine', stato: () => ({ k: 3 }), ruota: { yaw: .42, pitch: .3 },
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> \(f^{-1}(w)\) non vuota vuol dire \(w\in\Im\,f\). Quindi serve l’<b>equazione</b> dell’immagine, e poi una soluzione particolare più il nucleo. Tempo: 8 minuti.</p>
<div class="cursori" data-s="0"><label><span>\(w=(1,2,k)\), con \(k\)</span> <input type="range" data-st="k" min="0" max="5" step="1"><output data-out="k"></output></label></div>
<p data-s="1">Nelle colonne di \(A\) la terza componente è la somma delle prime due: \[\ris{\Im\,f}:\ z=x+y\] È un’equazione vera per tutte le colonne, e un piano ha una sola equazione: è quella giusta.</p>
<p data-s="2">\((1,2,k)\) la soddisfa se \(k=1+2=3\). Muovi il cursore: solo per \(k=3\) il punto entra nel piano e a sinistra compare la controimmagine.</p>
<p data-s="3">Per \(k=3\) una soluzione è già nel testo: \(f(0,1,1)=(1,2,3)\). Quindi \[f^{-1}(1,2,3)=(0,1,1)+\langle(1,-1,1)\rangle\] Una retta parallela al nucleo, che non passa per \(\zero\).</p>
<div class="box att" data-s="4"><span class="tag">Errori tipici</span>Scrivere solo la soluzione particolare, o rispondere che è un sottospazio: lo è solo se \(w=\zero\). Per \(k\ne3\) la risposta è “vuota”, e va scritta.</div>`,
      uscite: st => ({ k: String(st.k) }),
      disegna(P, st) {
        const k = st.k, al = P(0), S = spazio({ c: [4.2, 7.2], u: .92, L: 3 }), Z = spazio({ c: [11.8, 6.4], u: .92, L: 3 }), ok = k === 3; ui('partenza', [4.2, 13], C.muted, al, { size: 20 }); ui('arrivo', [11.8, 13], C.muted, al, { size: 20 }); S.assi({ al }); Z.assi({ al, l: 3.6 });
        S.retta([0, 0, 0], n0, C.due, { al, l: 3, testo: 'Ker f' }); Z.piano([.6, .8, 1.4], { n: [1, 1, -1] }, C.ris, { al: P(1), l: 2.6, testo: 'Im f', dove: [-.75, -.8] }); const w = [1, 2, k]; Z.seg([1, 2, 0], [1, 2, 5], C.muted, { al: al * .7, dash: [5, 5] }); Z.punto(w, ok ? C.ris : C.errore, { al, r: 8, testo: `w, k = ${k}`, dx: 46, dy: -18 });
        const q = P(1) * (ok ? 1 : 0); S.retta([0, 1, 1], n0, C.base, { al: q, l: 3, w: 4 }); S.punto([0, 1, 1], C.base, { al: q, r: 7, testo: '(0, 1, 1)', dx: 44, dy: 6 }); ui(ok ? 'controimmagine: retta parallela a Ker f' : 'controimmagine vuota', [5, 2], ok ? C.base : C.errore, P(1), { size: 20 }); ui(ok ? 'w sta nel piano' : 'w fuori dal piano', [12.4, 2], ok ? C.ris : C.errore, P(1), { size: 20 });
      }
    },

/* 9 */ {
      id: 'base', titolo: 'Esercizio 2 (d): la matrice nella base B', dur: { 2: 1.5, 3: 1.5 },
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> “Matrice di \(f\) nella base \(B\)”: colonna \(j\) \(=\) coordinate <b>in \(B\)</b> di \(f(v_j)\). Le immagini \(f(v_j)\) sono già nel testo, non serve calcolare \(AH\). Devo solo riscriverle in \(B\). Tempo: 5 minuti.</p>
<p data-s="1">Metto a sinistra \(H\), con i vettori di \(B\) in colonna, e a destra \(C\), con le loro immagini in colonna. Riduco finché a sinistra c’è \(I\): a destra leggo \(\base{A'}=H^{-1}C\).</p>
<p data-s="2">Seconda riga meno prima.</p>
<p data-s="3">Terza riga meno seconda. Finito in due mosse, perché \(H\) è triangolare.</p>
<p data-s="4">\[\base{A'}=${pm(A1)}\]</p>
<div class="box ricorda" data-s="5"><span class="tag">Controllo</span>\(A\) e \(A'\) sono simili: tracce \(1+1+1=3\) e \(2+1+0=3\). Poi una colonna: la seconda, \((1,1,2)\), deve dare \(f(v_2)\): \(1(1,1,0)+1(0,1,1)+2(0,0,1)=(1,2,3)\). Torna.</div>`,
      disegna(P) {
        const X = H.map((r, i) => [...r, ...CC[i]]), sub = (M0, i, j) => M0.map((r, k) => k === i ? som(r, M0[j], -1) : r), X1 = sub(X, 1, 0), X2 = sub(X1, 2, 1), k = P(3); const Q = riduzione({ stati: [{ M: X }, { M: X1, op: ['', 'II − I', ''] }, { M: X2, op: ['', '', 'III − II'] }], P, da: 2, p: [6.8, 8.6], size: 35, cw: 1.6, rh: 1.6, barra: 3, al: P(0), col: (i, j) => j > 2 ? k > .5 ? C.base : C.ris : C.ink });
        const x1 = Q.cella(0, 1)[0], x2 = Q.cella(0, 4)[0], al = k > .5 ? k * 2 - 1 : P(1) * (1 - 2 * k); scritta(k > .5 ? 'I' : 'H', [x1, Q.y1 + .8], C.ink, { size: 31, al }); scritta(k > .5 ? "A'" : 'C', [x2, Q.y1 + .8], k > .5 ? C.base : C.ris, { size: 31, al }); ui('v_1, v_2, v_3 in colonna', [x1, Q.y0 - .7], C.ink, fra(P, 1, 2), { size: 19 }); ui('immagini in colonna', [x2, Q.y0 - .7], C.ris, fra(P, 1, 2), { size: 19 });
        ui('traccia di A: 3', [4.4, 3.4], C.dato, P(5), { size: 21 }); ui('traccia di A′: 3', [11, 3.4], C.base, P(5), { size: 21 }); testo('v_1 + v_2 + 2v_3 = (1, 2, 3)', [8, 1.9], C.ris, { size: 26, al: P(5) });
      }
    },

/* 10 */ {
      id: 'autovalori', titolo: 'Esercizio 3 (a), (b): autovalori con un parametro', stato: () => ({ k: 0 }),
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> “Per quali \(k\) è diagonalizzabile” si decide in due tempi: prima gli autovalori, poi, solo per quelli <b>doppi</b>, la dimensione dell’autospazio. Tempo: 12 minuti.</p>
<p data-s="1"><b>(a)</b> La terza colonna di \(S_k-tI\) ha due zeri: sviluppo lungo quella, e \(k\) sparisce. \[\begin{aligned}\det(S_k-tI)&=(3-t)\big((1-t)^2-4\big)\\&=(3-t)(3-t)(-1-t)\end{aligned}\]</p>
<p data-s="2">Autovalori, per <b>ogni</b> \(k\): \(3\) con molteplicità algebrica \(2\), \(-1\) con molteplicità \(1\). <b>Controllo:</b> \(3+3-1=5\), e la traccia è \(1+1+3=5\).</p>
<p data-s="3"><b>(b)</b> \(-1\) è semplice, non dà problemi. Guardo \(3\): \[S_k-3I=\begin{pmatrix}-2&2&0\\2&-2&0\\k&k&0\end{pmatrix}\] Le prime due righe sono opposte. La terza, \((k,k,0)\), è indipendente dalla prima se \(k\ne0\).</p>
<p data-s="4">Quindi \(\dim V_3=3-\rg\) vale \(2\) se \(k=0\) e \(1\) se \(k\ne0\). <b>Diagonalizzabile solo per \(k=0\).</b></p>
<div class="cursori" data-s="4"><label><span>\(k\)</span> <input type="range" data-st="k" min="-2" max="2" step="1"><output data-out="k"></output></label></div>
<div class="box att" data-s="5"><span class="tag">Errore tipico</span>Sviluppare tutto il determinante e ritrovarsi un polinomio di terzo grado da scomporre. Prima di svolgere guarda dove sono gli zeri, e <b>tieni i fattori</b>: \((1-t)^2-4\) è una differenza di quadrati.</div>`,
      uscite: st => ({ k: String(st.k).replace('-', '−') }),
      disegna(P, st) {
        const o = { size: 28, cw: 1.65, rh: 1.2 }, k = st.k, sk = String(k).replace('-', '−'), q = P(3), g = P(4), al = P(0); const X = matrice([['1 − t', 2, 0], [2, '1 − t', 0], ['k', 'k', '3 − t']], [mix(8, 4.6, q), 10.2], { ...o, al, evid: (i, j) => P(1) > .5 && q < .5 ? j === 2 ? C.base : i < 2 ? C.dato : null : null }); ui('S_k − tI', [mix(8, 4.6, q), X.y1 + .6], C.ink, al, { size: 21 });
        const a = P(1) * (1 - q); testo('(3 − t)', [5.2, 6.4], C.base, { size: 31, al: a }); testo('( (1 − t)^2 − 4 )', [10, 6.4], C.dato, { size: 31, al: a }); const b = P(2) * (1 - q); [['3', 2, C.base, 5.4], ['−1', 1, C.dato, 10.6]].forEach(([t, m, colore, x]) => { cerchio([x, 3.6], 1.15, colore, { al: b, pieno: .14 }); testo(t, [x, 3.6], colore, { size: 32, al: b, dritto: true }); ui(m === 2 ? 'doppio' : 'semplice', [x, 1.8], colore, b, { size: 20 }); });
        const Y = matrice([[-2, 2, 0], [2, -2, 0], [g > .5 ? k : 'k', g > .5 ? k : 'k', 0]], [12, 10.2], { ...o, cw: 1.35, al: q, evid: (i) => i === 2 ? k || g < .5 ? C.due : C.muted : null }); ui('S_k − 3I', [12, Y.y1 + .6], C.ink, q, { size: 21 });
        const n = k ? 1 : 2, l = 1.7; ui(`k = ${sk}`, [2.2, 6.6], C.due, g, { size: 24 }); ui('autovettori trovati', [4.6, 5.3], C.muted, g, { size: 19 }); celle(3, 2, 3, l, i => i < n ? C.base : i === n && n === 1 ? C.muted : C.dato, g * 1); if (n === 2) { ui('λ = 3', [2 + l, 2.3], C.base, g, { size: 19 }); ui('λ = −1', [2 + 2.5 * l, 2.3], C.dato, g, { size: 19 }); } else { ui('λ = 3', [2 + l / 2, 2.3], C.base, g, { size: 19 }); ui('manca', [2 + 1.5 * l, 2.3], C.errore, g, { size: 19 }); ui('λ = −1', [2 + 2.5 * l, 2.3], C.dato, g, { size: 19 }); }
        rett(9, 2.9, 6.2, 2.2, n === 2 ? C.ris : C.errore, { al: g, pieno: .14, r: .3 }); ui(n === 2 ? 'diagonalizzabile' : 'non diagonalizzabile', [12.1, 4.4], n === 2 ? C.ris : C.errore, g, { size: 21 }); ui(`geometrica ${n}, algebrica 2`, [12.1, 3.5], C.ink, g, { size: 18 });
      }
    },

/* 11 */ {
      id: 'ortonormale', titolo: 'Esercizio 3 (c): la base ortonormale', ruota: { yaw: .25, pitch: .42 },
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> \(S_0\) è reale e simmetrica: per il teorema spettrale la base ortonormale <b>esiste di sicuro</b>. Metodo: autospazi, Gram–Schmidt solo <b>dentro</b> un autospazio, poi divido per le lunghezze. Tempo: 10 minuti.</p>
<p data-s="1">\(\lambda=3\): resta la sola equazione \(-2x+2y=0\), cioè \(x=y\) con \(z\) libera. \[\base{V_3}=\langle(1,1,0),(0,0,1)\rangle\] Sono già perpendicolari: Gram–Schmidt non serve.</p>
<p data-s="2">\(\lambda=-1\): \(2x+2y=0\) e \(4z=0\). \[\due{V_{-1}}=\langle(1,-1,0)\rangle\] È perpendicolare a tutto \(V_3\) senza averlo chiesto: autovalori distinti, matrice simmetrica.</p>
<p data-s="3">Divido per le lunghezze \(\sqrt2,\,1,\,\sqrt2\) e metto in colonna: \[Q=\begin{pmatrix}\frac1{\sqrt2}&0&\frac1{\sqrt2}\\ \frac1{\sqrt2}&0&-\frac1{\sqrt2}\\0&1&0\end{pmatrix}\]</p>
<p data-s="4">\[Q^TS_0Q=\begin{pmatrix}3&0&0\\0&3&0\\0&0&-1\end{pmatrix}\] Gli autovalori vanno nello <b>stesso ordine</b> delle colonne.</p>
<div class="box ricorda" data-s="5"><span class="tag">Controllo</span>Tre prodotti scalari fra le colonne: tutti \(0\). E un autovettore: \(S_0(1,-1,0)^T=(-1,1,0)^T\), cioè \(-1\) volte. Se il testo dice “ortonormale” e tu lasci \((1,1,0)\), perdi il punto per un \(\sqrt2\).</div>`,
      disegna(P) {
        const S = spazio({ c: [5, 6.8], u: 1.5, L: 3 }), al = P(0), s = P(3), a = mix([1.6, 1.6, 0], [1.4 * r2, 1.4 * r2, 0], s), b = mix([0, 0, 1.6], [0, 0, 1.4], s), c = mix([1.6, -1.6, 0], [1.4 * r2, -1.4 * r2, 0], s); S.assi({ al }); S.pavimento({ al, l: 2 }); S.piano([0, 0, 0], [[1, 1, 0], [0, 0, 1]], C.base, { al: P(1), l: 2.4, testo: 'V_3', dove: [.82, .84] }); S.retta([0, 0, 0], [1, -1, 0], C.due, { al: P(2), l: 2.5, w: 1.8, testo: 'V_{−1}', dx: 14, dy: -24 });
        S.freccia(a, C.base, { al: P(1), w: 4.4, testo: 'q_1', dy: 16 }); S.freccia(b, C.base, { al: P(1), w: 4.4, testo: 'q_2', dx: 14 }); S.freccia(c, C.due, { al: P(2), w: 4.4, testo: 'q_3', dy: 16 }); S.retto([0, 0, 0], [1, 1, 0], [1, -1, 0], C.ris, { al: P(2) }); S.retto([0, 0, 0], [0, 0, 1], [1, -1, 0], C.ris, { al: P(2) });
        matrice(S0, [12.9, 11], { size: 26, cw: 1.1, rh: 1.05, al, nome: 'S_0 =', col: () => C.dato }); matrice([['1/√2', 0, '1/√2'], ['1/√2', 0, '−1/√2'], [0, 1, 0]], [12.7, 7], { size: 23, cw: 1.45, rh: 1.1, al: P(3), nome: 'Q =', col: (i, j) => j < 2 ? C.base : C.due }); matrice([[3, 0, 0], [0, 3, 0], [0, 0, -1]], [12.9, 3], { size: 26, cw: 1.1, rh: 1.05, al: P(4), nome: 'D =', col: (i, j) => i !== j ? C.muted : j < 2 ? C.base : C.due }); ui('lunghezza 1', [4.6, 1.5], C.ris, P(3), { size: 21 });
      }
    },

/* 12 */ {
      id: 'segno', titolo: 'Esercizio 3 (d): il segno e un vettore isotropo', stato: () => ({ v: [2, 1] }),
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> Il segno di una forma simmetrica si legge dai <b>segni degli autovalori</b>, che ho già: \(3,3,-1\). Ce ne sono di positivi e di negativi, quindi la forma è <b>indefinita</b>. Tempo: 8 minuti.</p>
<p data-s="1">Scritta per esteso: \[g(v,v)=x^2+4xy+y^2+3z^2\] Nel disegno sono sul piano \(z=0\). Trascina \(v\): nella zona rossa il valore è negativo, fuori è positivo.</p>
<div class="uscita" data-s="1"><span data-tex="q"></span></div>
<p data-s="2"><b>Isotropo</b>: \(g(v,v)=0\), con \(v\ne\zero\). Sul piano \(z=0\) verrebbero radici. Conviene partire da un vettore <b>negativo</b> con numeri interi e correggere con \(z\): \((1,-2,0)\) dà \(1-8+4=-3\).</p>
<p data-s="3">Mi manca \(+3\), e \(3z^2=3\) con \(z=1\): \[\ris{v=(1,-2,1)},\qquad g(v,v)=-3+3=0\]</p>
<div class="box att" data-s="4"><span class="tag">Non confondere</span>Isotropo non vuol dire “nel nucleo”. Qui \(\det S_0=-9\ne0\): il nucleo della forma è \(\{\zero\}\), eppure un vettore isotropo non nullo c’è. Succede sempre quando la forma è indefinita.</div>`,
      uscite: st => { const [x, y] = st.v, q = x * x + 4 * x * y + y * y; return { q: String.raw`v=${vec([x, y, 0])}\;\Rightarrow\;g(v,v)=${q < 0 ? `\\errore{${q}}` : `\\ris{${q}}`}` }; },
      maniglie: (P, st) => P(1) > .5 && P(2) < .5 ? [{ p: iper0.p(st.v), col: C.ink, muovi: q => { const v = aggancia(iper0.inv(q)); if (v[0] || v[1]) st.v = [clamp(v[0], -4, 4), clamp(v[1], -3, 3)]; } }] : [],
      disegna(P, st) {
        const al = P(0), g = iper0, r = Math.sqrt(3), a = [9, 9 * (-2 + r)], b = [9, 9 * (-2 - r)]; g.fondo({ al: al * .8 }); for (const s of [1, -1]) { g.poligono([[0, 0], per(s, a), per(s, b)], C.errore, { al: P(1), pieno: .13, bordo: false }); } g.retta([0, 0], a, C.errore, { al: P(1), dash: [7, 6], w: 1.8 }); g.retta([0, 0], b, C.errore, { al: P(1), dash: [7, 6], w: 1.8 });
        g.freccia([1.5, 1.5], C.base, { al: al * (1 - .7 * P(1)), testo: 'λ = 3', dx: 16, w: 4 }); g.freccia([1.5, -1.5], C.due, { al: al * (1 - .7 * P(1)), testo: 'λ = −1', dx: 22, w: 4 }); testo('+', g.p([3, 2.6]), C.ris, { size: 44, al: P(1), dritto: true }); testo('+', g.p([-3, -2.6]), C.ris, { size: 44, al: P(1), dritto: true }); testo('−', g.p([-2.6, 2.6]), C.errore, { size: 44, al: P(1), dritto: true }); testo('−', g.p([4, -1.9]), C.errore, { size: 44, al: P(1), dritto: true });
        const [x, y] = st.v, q = x * x + 4 * x * y + y * y, h = fra(P, 1, 2); g.freccia(st.v, q < 0 ? C.errore : C.ris, { al: h, testo: 'v', w: 4.4, dx: 12 }); const m = P(2); g.freccia([1, -2], C.errore, { al: m, testo: '(1, −2, 0): −3', w: 4.4, dx: 74, dy: 12 }); ui('alzo z a 1: aggiungo 3 e arrivo a 0', [4.2, 1.2], C.ris, P(3), { size: 21 });
      }
    },

/* 13 */ {
      id: 'distanza', titolo: 'Esercizio 4 (a): distanza di un punto da una retta', ruota: { yaw: -.5, pitch: .28 },
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> “Punto più vicino” in geometria vuol dire <b>perpendicolare</b>. Cerco \(H\in\dato r\) con \(P-H\) perpendicolare alla direzione \(\dato d=(1,2,2)\). Tempo: 8 minuti.</p>
<p data-s="1">Il generico punto di \(r\) è \((1+t,\,2t,\,1+2t)\). Il piano per \(P=(4,3,1)\) perpendicolare a \(r\) ha come coefficienti \(d\): \[x+2y+2z=4+6+2=12\]</p>
<p data-s="2">Ci metto dentro il punto di \(r\): \[(1+t)+4t+(2+4t)=3+9t=12\] quindi \(t=1\) e \(\ris H=(2,2,3)\).</p>
<p data-s="3">\[P-\ris H=(2,1,-2),\qquad \mathrm{dist}=\sqrt{4+1+4}=3\]</p>
<div class="box spiega" data-s="4"><span class="tag">La stessa cosa con la proiezione</span>\(P-A=(3,3,0)\) con \(A=(1,0,1)\). Il parametro è \(t=\frac{(P-A)\cdot d}{d\cdot d}=\frac{9}{9}=1\). È lo stesso conto senza scrivere il piano: usa quella che ricordi meglio.</div>
<div class="box ricorda" data-s="5"><span class="tag">Controllo</span>\((2,1,-2)\cdot(1,2,2)=2+2-4=0\): è davvero perpendicolare. Se non viene zero, il punto \(H\) è sbagliato, ed è inutile calcolare la distanza.</div>`,
      disegna(P) {
        const S = spazio({ c: [5.6, 4.6], u: 1.42, L: 3.6 }), al = P(0); S.assi({ al: al * (.8 - .5 * P(4)), l: 3.4 }); S.retta(A0, d, C.dato, { al, l: 5, w: 3.2, testo: 'r', dx: 10 }); S.punto(A0, C.dato, { al, testo: 'A', dx: 16, dy: 14 }); S.punto(P1, C.due, { al, r: 7, testo: 'P', dx: 16 }); S.freccia(per(1 / 3 * 1.6, d), C.dato, { da: som(A0, d, 1.02), al: al * (1 - P(1)), w: 4, testo: 'd', a: 'meta', dx: -26 });
        S.piano(Hp, { n: d }, C.base, { al: fra(P, 1, 4) * .9, l: 3.1, pieno: .1 }); const k = P(2); S.punto(som(A0, d, mix(0, 1, k)), C.ris, { al: k, r: 7, testo: 'H', dx: -18, dy: -6 }); S.seg(P1, Hp, C.ris, { al: P(3), w: 4, testo: '3', dy: -16 }); S.retto(Hp, som(P1, Hp, -1), per(-1, d), C.ink, { al: P(2), l: .4 }); const e = P(4); S.freccia(som(P1, A0, -1), C.due, { da: A0, al: e, w: 2.6, dash: [7, 6], testo: 'P − A', a: 'meta', dx: 10, dy: 34 }); S.freccia(d, C.base, { da: A0, al: e, w: 4.4, testo: 't d', a: 'meta', dx: -8, dy: -4 });
        ui('piano per P perpendicolare a r', [8, 1.2], C.base, fra(P, 1, 3), { size: 20 }); ui('distanza 3, punto H = (2, 2, 3)', [8, 1.2], C.ris, P(3), { size: 21 });
      }
    },

/* 14 */ {
      id: 'piano', titolo: 'Esercizio 4 (b), (c): il piano e la distanza dall’origine', ruota: { yaw: .12, pitch: .3 },
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> Un piano è un punto più <b>due direzioni</b>. Una è \(\dato d\), l’altra va da un punto di \(r\) a \(P\): \(\due{P-A}=(3,3,0)\). Per l’equazione serve la <b>normale</b>. Tempo: 10 minuti.</p>
<p data-s="1">La normale è perpendicolare a tutte e due: prodotto vettoriale. \[(1,2,2)\times(3,3,0)=(-6,\,6,\,-3)\] Conta solo la direzione, quindi divido per \(-3\): \(\base n=(2,-2,1)\).</p>
<p data-s="2">Il termine noto viene dal passaggio per \(A=(1,0,1)\): \(2-0+1=3\). \[\pi:\ 2x-2y+z=3\] <b>Controllo</b> con \(P\): \(8-6+1=3\). Torna.</p>
<p data-s="3"><b>(c)</b> Distanza di \(O\) da \(\pi\): sostituisco \(O\) nell’equazione e divido per la lunghezza della normale. \[\frac{|2\cdot0-2\cdot0+0-3|}{\sqrt{4+4+1}}=\frac33=1\]</p>
<p data-s="4">Il punto più vicino è sulla retta per \(O\) con direzione \(n\): \(t\,(2,-2,1)\), con \(9t=3\). Quindi \(\ris K=\frac13(2,-2,1)\), e la sua lunghezza è proprio \(1\). Qui \(K\) cade su \(r\) (è il punto con \(t=-\frac13\)): è un caso di questi numeri, non una regola.</p>
<div class="box att" data-s="5"><span class="tag">Errori tipici</span>Dividere per \(9\) invece che per \(\sqrt9\); dimenticare il termine noto nel numeratore (verrebbe \(0\), cioè “l’origine sta nel piano”); sbagliare il segno del secondo elemento del prodotto vettoriale. Quest’ultimo si scopre con \(n\cdot d=2-4+2=0\).</div>`,
      disegna(P) {
        const S = spazio({ c: [6.4, 6], u: 1.45, L: 3.4 }), al = P(0), M0 = [2.2, 1.3, 1.2]; S.assi({ al: al * .9, l: 3.2 }); S.piano(M0, { n: nn }, C.base, { al: mix(.25, 1, P(2)) * al, l: 2.7, pieno: .13, testo: P(2) > .5 ? 'π' : '', dove: [-.84, .84] }); S.retta(A0, d, C.dato, { al: al * .8, l: 3.8, w: 2.2, testo: 'r', dx: 8 }); S.punto(A0, C.dato, { al, testo: 'A', dx: -16, dy: 12 }); S.punto(P1, C.due, { al, r: 7, testo: 'P', dx: 14 }); S.freccia(d, C.dato, { da: A0, al: al * (1 - .5 * P(3)), w: 4, testo: 'd', a: 'meta' }); S.freccia(som(P1, A0, -1), C.due, { da: A0, al: al * (1 - .5 * P(3)), w: 4, testo: 'P − A', a: 'meta', dy: -18, dx: 34 });
        S.freccia(per(.75, nn), C.base, { da: A0, al: P(1) * (1 - .6 * P(3)), w: 4, testo: 'n' }); S.punto([0, 0, 0], C.ink, { al, r: 6, testo: 'O', dx: 16, dy: 14 }); S.seg([0, 0, 0], K, C.ris, { al: P(3), w: 4.6, testo: P(4) > .5 ? '' : '1', dy: 20 }); S.punto(K, C.ris, { al: P(4), r: 7, testo: 'K', dx: -14, dy: -12 }); ui('la distanza si misura lungo la normale', [8, 1.1], C.ris, P(3), { size: 20 });
      }
    },

/* 15 */ {
      id: 'conica', titolo: 'Esercizio 4 (d): la conica (anni scorsi)', dur: { 2: 1.6, 3: 1.8 },
      html: String.raw`
<p data-s="0"><b>Come si legge.</b> “Tipo, centro, forma canonica” è una ricetta fissa: due matrici, il centro, gli autovalori. Tempo: 12 minuti. Il \(4xy\) si divide in due, e lo stesso i termini di primo grado: \[B=${pm(B2)},\qquad A=${pm(A3)}\]</p>
<p data-s="1"><b>Tipo.</b> \(\det B=1-4=-3\lt0\) e \(\det A=9\ne0\): <b>iperbole</b>, non degenere.</p>
<p data-s="2"><b>Centro.</b> \(B\,\underline c=(3,3)^T\), cioè \(x+2y=3\) e \(2x+y=3\): \(\base c=(1,1)\). Traslando lì spariscono i termini di primo grado. Il nuovo termine noto è il valore nel centro: \[1+4+1-6-6+3=-3\]</p>
<p data-s="3"><b>Assi.</b> \(B\) è il blocco di \(S_0\): autovalori \(\base3\) e \(\due{-1}\), già trovati nell’esercizio 3, con autovettori \((1,1)\) e \((1,-1)\). Ruoto di \(45^\circ\).</p>
<p data-s="4"><b>Forma canonica.</b> Autovalori come coefficienti, più il termine noto: \[3X^2-Y^2-3=0,\qquad X^2-\frac{Y^2}{3}=1\] \[\begin{pmatrix}x\\y\end{pmatrix}=\tfrac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}\begin{pmatrix}X\\Y\end{pmatrix}+\begin{pmatrix}1\\1\end{pmatrix}\] La matrice ha determinante \(1\): è una rotazione.</p>
<div class="box ricorda" data-s="5"><span class="tag">Controllo</span>Il vertice \(X=1,\ Y=0\) deve stare sulla curva di partenza. È \(x=y=1+\frac1{\sqrt2}\), e con \(x=y\) l’equazione diventa \(6x^2-12x+3=0\), cioè \((x-1)^2=\frac12\). Torna.</div>`,
      disegna(P) {
        const g = iper, al = P(0), r = Math.sqrt(3), k = P(3), R0 = (X, Y) => som([1, 1], app([[Math.cos(k * Math.PI / 4), -Math.sin(k * Math.PI / 4)], [Math.sin(k * Math.PI / 4), Math.cos(k * Math.PI / 4)]], [X, Y])); g.fondo({ al: al * .9 }); for (const s of [1, -1]) g.curva(t => suR(s * Math.cosh(t), r * Math.sinh(t)), -2.4, 2.4, C.dato, { al }); g.punto([1, 1], C.base, { al: P(2), r: 7, testo: P(3) > .5 ? 'c' : 'centro (1, 1)', dx: P(3) > .5 ? 0 : -58, dy: P(3) > .5 ? 24 : 20 });
        for (const [v, colore, t] of [[[1, 0], C.base, 'X'], [[0, 1], C.due, 'Y']]) { g.retta([1, 1], som(R0(...v), [1, 1], -1), colore, { al: P(2) * .7, dash: [6, 6], w: 1.6 }); const f = som(R0(...per(2.6, v)), [1, 1], -1); g.freccia(f, colore, { da: [1, 1], al: P(2), testo: k > .5 ? t : t + '′', w: 3.4, dx: 10 }); } if (P(4) > 0) { for (const s of [1, -1]) g.punto(suR(s, 0), C.ris, { al: P(4), r: 7, testo: s > 0 ? 'vertice' : '', dx: 44, dy: 8 }); for (const s of [1, -1]) g.retta([1, 1], app(Rot, [1, s * r]), C.muted, { al: P(4) * .7, w: 1.4, dash: [4, 6] }); }
        testo('det B = −3 < 0: iperbole', [4.2, 1.2], C.dato, { size: 24, al: P(1), dritto: true });
      }
    },

/* 16 */ {
      id: 'teoria', titolo: 'La teoria: tre risposte in 15 minuti',
      html: String.raw`
<p data-s="0"><b>(a) Enunciato.</b> “Sia \(A\in\M_n(\R)\) <b>simmetrica</b>. Allora \(\R^n\) ha una base <b>ortonormale</b> formata da autovettori di \(A\).” Ipotesi e tesi, senza altro. Due minuti.</p>
<p data-s="1"><b>(b) Dimostrazione, prima parte.</b> Ipotesi: \(f\circ f=0\). Tesi: \(\ris{\Im\,f}\subseteq\due{\Ker\,f}\). Prendo \(w\in\Im\,f\): per definizione \(w=f(v)\) per qualche \(v\). Allora \[f(w)=f(f(v))=\zero\] cioè \(w\in\Ker\,f\).</p>
<p data-s="2"><b>Seconda parte.</b> Un sottospazio contenuto in un altro ha dimensione minore o uguale: \(\rg\,f\le\dim\Ker\,f\). Per il <b>teorema del rango</b> \(\dim\Ker\,f=n-\rg\,f\). Metto insieme: \[\rg\,f\le n-\rg\,f\quad\Rightarrow\quad 2\rg\,f\le n\]</p>
<p data-s="3"><b>(c) Esempio.</b> Centro \((2,-1)\): uso \(x-2\) e \(y+1\). Il punto \((2,1)\) sta \(2\) sopra il centro, quindi il semiasse verticale è \(2\); l’altro lo scelgo io, per esempio \(3\): \[\frac{(x-2)^2}{9}+\frac{(y+1)^2}{4}=1\] <b>Controllo:</b> in \((2,1)\) viene \(0+\frac44=1\).</p>
<div class="box esame" data-s="4"><span class="tag">Come si trova l’idea in (b)</span>Non serve un colpo di genio. Traduco le parole del testo con le definizioni (“sta nell’immagine” \(=\) “è \(f\) di qualcosa”), poi uso l’unica ipotesi che ho. Per la disuguaglianza: compare \(n\), quindi penso subito al teorema del rango.</div>`,
      disegna(P) {
        const a = fra(P, 0, 1), g = piano({ in: [2.6, 2.6, 10.8, 9.4], u: 1.5, c: [0, 0] }); g.fondo({ al: a * .8, nomi: false }); g.curva(t => app(Rot, [2.6 * Math.cos(t), 1.4 * Math.sin(t)]), 0, 2 * Math.PI, C.muted, { al: a, w: 1.8 }); g.freccia(per(1.4 * r2 * 1.4, [1, 1]), C.base, { al: a, w: 4, testo: 'q_1' }); g.freccia(per(1.4 * r2, [-1, 1]), C.base, { al: a, w: 4, testo: 'q_2' }); g.retto([0, 0], [1, 1], [-1, 1], C.ris, { al: a, l: .5 }); ui('A simmetrica: gli assi sono perpendicolari', [8, 1.6], C.base, a, { size: 20 });
        const b = P(1) * (1 - P(3)), c = P(2) * (1 - P(3)), ov = (x, y, rx, ry, colore, p) => poligono(Array.from({ length: 61 }, (_, i) => [x + rx * Math.cos(i * Math.PI / 30), y + ry * Math.sin(i * Math.PI / 30)]), colore, { al: b, pieno: p, w: 2.4 }); [2.7, 8, 13.3].forEach((x, i) => { ov(x, 9.2, 2, 3.4, C.muted, .06); testo('V', [x, 13.1], C.muted, { size: 25, al: b }); if (i === 1) { ov(x, 8.8, 1.6, 2.4, C.due, .16); ov(x, 8.4, .95, 1.2, C.ris, .32); testo('Ker f', [x, 10.4], C.due, { size: 22, al: b }); testo('Im f', [x, 8.4], C.ris, { size: 21, al: b }); } }); seg([2.7, 12.5], [8, 9.58], C.ris, { al: b, w: 2 }); seg([2.7, 5.85], [8, 7.22], C.ris, { al: b, w: 2 }); seg([8, 11.16], [13.3, 9.2], C.due, { al: b, w: 2 }); seg([8, 6.44], [13.3, 9.2], C.due, { al: b, w: 2 }); punto([13.3, 9.2], C.due, { al: b, r: 7 }); testo('0', [13.8, 9.2], C.due, { size: 24, al: b, dritto: true }); testo('f', [5.3, 12], C.ink, { size: 26, al: b }); testo('f', [10.7, 12], C.ink, { size: 26, al: b });
        const l = 1.7, x0 = 3.75; celle(5, x0, 2.6, l, i => i < 3 ? C.due : C.ris, c); ui('Ker f: n − rg f', [x0 + 1.5 * l, 4.7], C.due, c, { size: 20 }); ui('rg f', [x0 + 4 * l, 4.7], C.ris, c, { size: 20 }); ui('le verdi non possono superare le magenta', [8, 1.5], C.ink, c, { size: 20 });
        const e = P(3), h = piano({ u: 1.6, c: [2, -.4] }); h.fondo({ al: e * .9, numeri: 1 }); h.curva(t => [2 + 3 * Math.cos(t), -1 + 2 * Math.sin(t)], 0, 2 * Math.PI, C.dato, { al: e }); h.punto([2, -1], C.base, { al: e, r: 7, testo: 'centro', dy: 24 }); h.punto([2, 1], C.ris, { al: e, r: 7, testo: '(2, 1)', dx: 30 }); h.seg([2, -1], [2, 1], C.ris, { al: e, dash: [6, 6], testo: '2', lato: 1 }); h.seg([2, -1], [5, -1], C.muted, { al: e, dash: [6, 6], testo: '3', lato: -1 });
      }
    },

/* 17 */ {
      id: 'foglio', titolo: 'Che cosa scrivere sul foglio',
      html: String.raw`
<p data-s="0">Prendo il punto 1(c), l’intersezione \(U\cap V_1\). La bella copia ha sempre quattro pezzi. Il primo dice <b>che cosa faccio</b>: “Metto il vettore generico di \(U\) nelle equazioni di \(V_1\)”.</p>
<p data-s="1">Poi il <b>conto</b>, una riga per passaggio, senza saltare quello in cui decidi qualcosa.</p>
<p data-s="2">Poi il <b>risultato</b>, cerchiato e completo: la base <b>e</b> la dimensione. Cerchiare le risposte lo chiedono le regole di molti compiti.</p>
<p data-s="3">Infine il <b>controllo</b>, in una riga. Fa vedere che il risultato è giusto anche a chi corregge.</p>
<div class="box spiega" data-s="4"><span class="tag">Perché conviene</span>Se in una riga c’è un errore di segno ma il metodo è scritto, di solito resta una parte dei punti. Se c’è solo un numero sbagliato, non c’è niente da salvare.</div>
<div class="box esame" data-s="5"><span class="tag">Frasi pronte</span><ul>
<li>“\(H\) ha in colonna i vettori di \(B\), quindi \(A'=H^{-1}AH\)”.</li>
<li>“\(S_0\) è simmetrica reale, quindi per il teorema spettrale…”.</li>
<li>“Per \(k\ne0\) la molteplicità geometrica di \(3\) è \(1\lt2\), quindi non è diagonalizzabile”.</li></ul></div>`,
      disegna(P) {
        const al = P(0); rett(1.2, .8, 13.6, 12.4, C.pannello, { al, pieno: 1, bordo: C.linea, r: .3 }); for (let i = 0; i < 8; i++) seg([1.8, 11.9 - 1.42 * i], [14.2, 11.9 - 1.42 * i], C.linea, { al: al * .45, w: 1 });
        const fascia = (k, y, h, colore, n) => { rett(1.2, y, .32, h, colore, { al: P(k), pieno: .8, bordo: false }); ui(n, [13.9, y + h - .4], colore, P(k), { size: 18, align: 'right' }); };
        fascia(0, 10.6, 2.2, C.dato, '1. metodo'); testo('1(c)  a = 1.  Vettore generico di U:', [2, 12.4], C.ink, { size: 22, al, align: 'left', dritto: true }); testo('(α, α+β, β, α+2β)  nelle equazioni di V_1', [2, 11.1], C.ink, { size: 22, al, align: 'left', dritto: true });
        fascia(1, 7.1, 3.1, C.base, '2. conto'); testo('x − y + z = α − (α+β) + β = 0,  sempre', [2, 9.2], C.ink, { size: 22, al: P(1), align: 'left', dritto: true }); testo('y − z + t = 2α + 2β = 0,  quindi β = −α', [2, 7.8], C.ink, { size: 22, al: P(1), align: 'left', dritto: true });
        fascia(2, 3.6, 3.1, C.ris, '3. risultato'); rett(1.9, 3.95, 9.6, 1.7, C.ris, { al: P(2), pieno: .1, r: .8, w: 2.4 }); testo('U ∩ V_1 = ⟨(1, 0, −1, −1)⟩,  dim 1', [6.7, 4.8], C.ris, { size: 24, al: P(2), dritto: true });
        fascia(3, 1.1, 2.1, C.due, '4. controllo'); testo('1−0−1 = 0,   0+1−1 = 0,   1+0−1 = 0', [2, 1.8], C.ink, { size: 22, al: P(3), align: 'left', dritto: true });
      }
    },

/* 18 */ {
      id: 'errori', titolo: 'Gli errori che costano punti',
      html: String.raw`
<p data-s="0"><b>1. Dividere per una lettera.</b> Da \((a-1)z=0\) non puoi scrivere \(z=0\) e basta: vale solo se \(a\ne1\). Ogni volta che dividi per un’espressione con il parametro, apri i due casi.</p>
<p data-s="1"><b>2. Righe al posto di colonne.</b> Le immagini dei vettori della base vanno in <b>colonna</b>. Con le righe ottieni \(A^T\), che ha gli stessi autovalori: te ne accorgi solo provando un vettore.</p>
<p data-s="2"><b>3. Dimenticare di normalizzare.</b> “Ortonormale” chiede lunghezza \(1\). E nella distanza da un piano si divide per la lunghezza della normale, che è la radice della somma dei quadrati.</p>
<p data-s="3"><b>4. Dimezzare male nella conica.</b> In \(4xy\) il coefficiente \(4\) si divide fra due posti: nella matrice va \(2\). Lo stesso per \(-6x\): va \(-3\).</p>
<p data-s="4"><b>5. Leggere il nucleo e l’immagine dalla matrice sbagliata.</b> Il nucleo si legge dalla matrice <b>ridotta</b>. Per l’immagine la ridotta dice quali colonne, ma le colonne si prendono dalla matrice <b>di partenza</b>.</p>
<div class="box att" data-s="5"><span class="tag">E uno che non è di calcolo</span>Lasciare in bianco un punto perché dipende da uno che non è venuto. Scrivi “suppongo che \(A\) sia…” e fai vedere il metodo sul resto.</div>`,
      disegna(P) {
        const fase = [4, 3, 2, 1].find(k => P(k) > .5) || 0, a = fase ? clamp(P(fase) * 2 - 1) : P(0) * clamp(1 - 2 * P(1)), o = { size: 32, cw: 1.55, rh: 1.4 };
        ui('sbagliato', [4.2, 12.6], C.errore, P(0), { size: 22 }); ui('giusto', [11.8, 12.6], C.ris, P(0), { size: 22 }); seg([8, 1], [8, fase === 3 ? 10.4 : 12.9], C.linea, { al: P(0), w: 1.6 });
        if (fase === 0) { testo('(a − 1) z = 0', [4.2, 9.6], C.ink, { size: 30, al: a }); freccia([4.2, 8.8], [4.2, 6.8], C.errore, { al: a, w: 3 }); testo('z = 0', [4.2, 5.8], C.errore, { size: 32, al: a }); testo('(a − 1) z = 0', [11.8, 9.6], C.ink, { size: 30, al: a }); freccia([11.2, 8.8], [10, 6.8], C.ris, { al: a, w: 3 }); freccia([12.4, 8.8], [13.6, 6.8], C.ris, { al: a, w: 3 }); testo('a ≠ 1', [9.9, 6], C.ris, { size: 25, al: a }); testo('z = 0', [9.9, 4.8], C.ris, { size: 28, al: a }); testo('a = 1', [13.8, 6], C.ris, { size: 25, al: a }); testo('z libera', [13.8, 4.8], C.ris, { size: 28, al: a }); }
        if (fase === 1) { matrice(T(A), [4.2, 7.6], { ...o, al: a, evid: i => i === 0 ? C.errore : null }); matrice(A, [11.8, 7.6], { ...o, al: a, evid: (i, j) => j === 0 ? C.ris : null }); ui('f(e_1) in riga', [4.2, 4.6], C.errore, a, { size: 20 }); ui('f(e_1) in colonna', [11.8, 4.6], C.ris, a, { size: 20 }); }
        if (fase === 2) { [[4.2, Math.SQRT2, C.errore, '(1, 1) è lungo √2'], [11.8, 1, C.ris, 'diviso per √2']].forEach(([x, m, colore, t]) => { const g = piano({ in: [x - 3.4, 4, 6.8, 7.4], u: 2.1, c: [.2, .2] }); g.fondo({ al: a * .8, nomi: false }); g.curva(s => [Math.cos(s), Math.sin(s)], 0, 2 * Math.PI, C.muted, { al: a, w: 1.8 }); g.freccia([m * r2, m * r2], colore, { al: a, w: 4.6 }); ui(t, [x, 3], colore, a, { size: 21 }); }); }
        if (fase === 3) { testo('x^2 + 4xy + y^2 − 6x − 6y + 3', [8, 11.3], C.dato, { size: 26, al: a, alone: C.fondo }); matrice([[1, 4, -6], [4, 1, -6], [-6, -6, 3]], [4.2, 7.4], { ...o, al: a, evid: (i, j) => i !== j ? C.errore : null }); matrice(A3, [11.8, 7.4], { ...o, al: a, evid: (i, j) => i !== j ? C.ris : null }); ui('coefficienti interi', [4.2, 4.4], C.errore, a, { size: 20 }); ui('metà per parte', [11.8, 4.4], C.ris, a, { size: 20 }); }
        if (fase === 4) { matrice([[1, 1, 0], [0, 1, 1], [0, 0, 0]], [4.2, 7.6], { ...o, al: a, evid: (i, j) => j < 2 ? C.errore : null }); matrice(A, [11.8, 7.6], { ...o, al: a, evid: (i, j) => j < 2 ? C.ris : null }); ui('colonne della ridotta', [4.2, 4.6], C.errore, a, { size: 20 }); ui('(1, 1, 0) non sta in Im f', [4.2, 3.6], C.ink, a, { size: 19 }); ui('colonne di A', [11.8, 4.6], C.ris, a, { size: 20 }); }
      }
    },

/* 19 */ {
      id: 'controllo', titolo: 'Controllare tutto in 10 minuti',
      html: String.raw`
<p data-s="0">Rifare i conti da capo non serve: ripeti gli stessi errori. Serve una <b>prova diversa</b>, corta, che il risultato giusto deve superare. Una per punto, un minuto l’una.</p>
<p data-s="1"><b>Esercizio 1.</b> Ogni vettore trovato nelle equazioni di partenza. Poi Grassmann: \(2+2-1=3\). Le dimensioni devono tornare.</p>
<p data-s="2"><b>Esercizio 2.</b> \(A\) per un vettore dato nel testo, \(A\) per il vettore del nucleo, \(\dim\Ker+\dim\Im=3\), traccia di \(A\) uguale a quella di \(A'\).</p>
<p data-s="3"><b>Esercizio 3.</b> Somma degli autovalori \(=\) traccia, prodotto \(=\) determinante: \(3+3-1=5\) e \(3\cdot3\cdot(-1)=-9\). Colonne di \(Q\): lunghezza \(1\), prodotti scalari \(0\).</p>
<p data-s="4"><b>Esercizio 4.</b> \(H\) soddisfa le equazioni di \(r\) e \((P-H)\cdot d=0\); \(A\) e \(P\) stanno in \(\pi\); un vertice sta sulla conica.</p>
<div class="box esame" data-s="5"><span class="tag">Se un controllo non torna</span>Non cancellare subito. Scrivi accanto “il controllo non torna, l’errore è qui o qui”. Se hai tempo cerca il primo passaggio in cui il controllo fallisce, partendo dall’inizio. Poi rileggi il testo: a volte l’errore è un segno copiato male.</div>`,
      disegna(P) {
        const V = [['Es. 1', C.dato, 'vettori nelle equazioni', '2 + 2 − 1 = 3'], ['Es. 2', C.due, 'A · nucleo = 0', 'traccia 3 = 3'], ['Es. 3', C.base, 'somma 5, prodotto −9', 'colonne lunghe 1'], ['Es. 4', C.ris, '(P − H) · d = 0', 'vertice sulla curva']];
        V.forEach(([n, colore, a, b], i) => { const y = 11.2 - 2.9 * i, al = P(i + 1), f = mix(.35, 1, al) * P(0); rett(.8, y - 1.15, 14.4, 2.3, colore, { al: f, pieno: .06 + .06 * al, r: .3 }); ui(n, [2.3, y], colore, f, { size: 24 }); ui(a, [4.4, y + .5], C.ink, al, { size: 20, align: 'left' }); ui(b, [4.4, y - .5], C.ink, al, { size: 20, align: 'left' }); const s = sp(P.lin(i + 1), .4, 1); spezzata([[13.2, y], [13.7, y - .55], [14.6, y + .65]], C.ris, { al, w: 5, fino: s }); });
      }
    },

/* 20 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> Il testo chiede “base ortonormale di autovettori” di una matrice con un parametro. Che cosa guardi per prima cosa?</p>
<button data-r="no">Il determinante</button><button data-r="si">Per quali valori è simmetrica</button><button data-r="no">Se gli autovalori sono distinti</button></div>
<p data-s="1">Una base ortonormale di autovettori esiste solo se la matrice è simmetrica, e se lo è esiste sempre. Autovalori distinti danno una base di autovettori, ma in generale non perpendicolari.</p>
<div class="domanda" data-s="1"><p><b>2.</b> \(U\) è dato con generatori, \(W\) con equazioni. Qual è il modo più corto per \(U\cap W\)?</p>
<button data-r="no">Trovare i generatori di \(W\) e uguagliare le due combinazioni</button><button data-r="si">Mettere il vettore generico di \(U\) nelle equazioni di \(W\)</button><button data-r="no">Trovare i vettori comuni alle due liste di generatori</button></div>
<p data-s="2">Le incognite sono solo i coefficienti della combinazione. Il primo metodo funziona, ma le incognite raddoppiano.</p>
<div class="domanda" data-s="2"><p><b>3.</b> \(\det B\gt0\) per la matrice \(2\times2\) di una conica. Che cosa puoi scrivere?</p>
<button data-r="no">È un’ellisse</button><button data-r="si">È un’ellisse, oppure un punto solo, oppure non ha punti reali</button><button data-r="no">È un’iperbole</button></div>
<p data-s="3">\(\det B\) da solo non basta. Se \(\det A=0\) è un punto; altrimenti il segno di \(\tr(B)\det(A)\) distingue l’ellisse vera (negativo) da quella senza punti reali (positivo).</p>
<div class="domanda" data-s="3"><p><b>4.</b> Sono passati 45 minuti e sei bloccato sull’esercizio 1(c). Che cosa fai?</p>
<button data-r="no">Insisto: gli altri punti dipendono da questo</button><button data-r="no">Cancello e ricomincio l’esercizio</button><button data-r="si">Scrivo il metodo, lascio spazio e passo all’esercizio 2</button></div>
<p data-s="4">I punti facili sono sparsi in tutto il compito: se resti fermo qui, non ci arrivi. Il metodo scritto può già prendere qualcosa.</p>`,
      disegna(P) {
        const fase = [3, 2, 1].find(k => P(k) > .5) || 0, a = fase ? clamp(P(fase) * 2 - 1) : P(0) * clamp(1 - 2 * P(1)), g = piano({ u: 1.35, c: [0, 0] });
        if (fase === 0) { matrice([[2, 'k', 0], [1, 2, 0], [0, 0, 1]], [8, 7.6], { size: 40, cw: 1.8, rh: 1.6, al: a, evid: (i, j) => i + j === 1 ? C.base : null }); ui('k = ?', [8, 3.6], C.base, a, { size: 26 }); }
        if (fase === 1) { const S = spazio({ c: [8, 7], u: 1.5, L: 3 }); S.piano([0, 0, 0], [[1, 0, 0], [0, 1, 0]], C.dato, { al: a, l: 2.8, testo: 'U: generatori', dove: [1.02, 1.3] }); S.piano([0, 0, 0], [[1, 0, 0], [0, .4, 1]], C.due, { al: a, l: 2.5, testo: 'W: equazioni', dove: [.6, 1.22] }); S.retta([0, 0, 0], [1, 0, 0], C.ris, { al: a, l: 3, w: 4.4 }); }
        if (fase === 2) { [[4, 'det A ≠ 0', 0], [8, 'det A = 0', 1], [12, 'det A ≠ 0', 2]].forEach(([x, t, i]) => { rett(x - 1.8, 5.4, 3.6, 4.6, C.linea, { al: a, pieno: 0, r: .3 }); if (i === 0) spezzata(Array.from({ length: 61 }, (_, j) => [x + 1.35 * Math.cos(j * Math.PI / 30), 7.7 + .85 * Math.sin(j * Math.PI / 30)]), C.dato, { al: a, w: 3 }); if (i === 1) punto([x, 7.7], C.dato, { al: a, r: 8 }); if (i === 2) ui('vuoto', [x, 7.7], C.muted, a, { size: 21 }); testo(t, [x, 4.5], C.ink, { size: 23, al: a * P(3) }); }); ui('det B > 0', [8, 11.4], C.base, a, { size: 23 }); }
        if (fase === 3) { const u = 13 / 150; VOCI.reduce((t, [, m, colore], i) => { rett(1.5 + t * u, 7, m * u - .06, 1.6, colore, { al: a, pieno: i === 2 ? .5 : .2, r: .12 }); return t + m; }, 0); seg([1.5 + 45 * u, 6.2], [1.5 + 45 * u, 9.6], C.errore, { al: a, w: 3.6 }); ui('sei qui: 45 minuti', [1.5 + 45 * u, 10.2], C.errore, a, { size: 21 }); ui('è già il tempo dell’esercizio 2', [1.5 + 50 * u, 5.4], C.due, a, { size: 20 }); } void g;
      }
    },

/* 21 */ {
      id: 'fine', titolo: 'In tre righe',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Prima leggi tutto e scrivi il metodo accanto a ogni punto. Poi parti da ciò che sai fare meglio, con un tempo fissato.</li>
<li>I punti di un esercizio sono una scala, e a volte anche gli esercizi: qui la conica era già mezza fatta nell’esercizio 3.</li>
<li>Ogni risultato ha un controllo corto e diverso dal conto. Dieci minuti di controlli valgono più di un punto tentato di corsa.</li></ol></div>
<p data-s="0"><b>Esercizio 1</b>, con numeri sempre nuovi:</p><div class="allena" data-s="0" data-es="spa-diretta,spa-intersezione"></div>
<p data-s="0"><b>Esercizio 2:</b></p><div class="allena" data-s="0" data-es="lin-immagini,lin-controimmagine,lin-cambio"></div>
<p data-s="0"><b>Esercizio 3:</b></p><div class="allena" data-s="0" data-es="aut-parametro,euc-spettrale,euc-forma"></div>
<p data-s="0"><b>Esercizio 4:</b></p><div class="allena" data-s="0" data-es="aff-punto-retta,aff-piano-parallelo,aff-proiezione"></div>
<p data-s="0"><b>Teoria:</b></p><div class="allena" data-s="0" data-es="teo-enu-spettrale,teo-dim-composta,teo-dim-ab0"></div>`,
      disegna(P, st, t) {
        const g = iper, al = P(0), r = Math.sqrt(3), s = 1.7 * Math.sin(t * .8), X = suR(Math.cosh(s), r * Math.sinh(s)), Y = suR(-Math.cosh(s), -r * Math.sinh(s)); g.fondo({ al: al * .8, nomi: false }); g.retta([1, 1], [1, 1], C.base, { al: al * .7, dash: [6, 6], w: 1.8 }); g.retta([1, 1], [1, -1], C.due, { al: al * .7, dash: [6, 6], w: 1.8 }); for (const k of [1, -1]) g.curva(x => suR(k * Math.cosh(x), r * Math.sinh(x)), -2.4, 2.4, C.dato, { al }); g.seg(X, Y, C.muted, { al, dash: [5, 6] }); g.punto(X, C.ris, { al, r: 8 }); g.punto(Y, C.ris, { al, r: 8 }); g.punto([1, 1], C.base, { al, r: 7, testo: 'centro', dx: 44, dy: 12 });
      }, vivo: true
    }
    ]
  });
}
