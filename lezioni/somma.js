/* Lezione: somma e intersezione di sottospazi (capitoli 16, 17 e 18 degli appunti). */
{
  const { C, mix, sp, clamp, seg, rett, punto, cerchio, freccia, testo, scritta, didascalia, formula, graffa, piano, spazio, matrice, riduzione, aggancia, som, per, app, sca } = M;
  const { pm, vec, T, mul, rref, rg, ker } = G;

  /* esempio guida in R^3: U: x - y + z = 0, W: x + y = 0, che si incontrano nella retta di k0 */
  const O = [0, 0, 0], nU = [1, -1, 1], nW = [1, 1, 0], u1 = [1, 1, 0], u2 = [0, 1, 1], w1 = [1, -1, 0], w2 = [0, 0, 1], k0 = [-1, 1, 2], v0 = som(u2, w1), VISTA = { yaw: .32, pitch: .42 };
  /* equazioni di uno span in R^4: c = a + b */
  const a4 = [1, 1, 0, 2], b4 = [1, 2, 1, 1], c4 = som(a4, b4), EC = [[1, -1, 1, 0], [-3, 1, 0, 1]];
  /* esercizio in R^4: U = <p1, p2>, W: x - y - z = 0, x - t = 0 */
  const p1 = [1, 1, 1, 2], p2 = [0, 1, 0, 1], EW = [[1, -1, -1, 0], [1, 0, 0, -1]], qa = [1, 1, 0, 1], qb = [1, 0, 1, 1], ES = [0, 1, 1, -1];
  /* somma diretta con parametro: U = <r1, r2>, V_a: x + t = 0, a x + y + z = 0 */
  const r1 = [1, 0, 1, 0], r2 = [0, 1, 1, 1], EV = a => [[1, 0, 0, 1], [a, 1, 1, 0]], V2 = [[0, -1, 1, 0], [-1, 2, 0, 1]], i1 = som(r1, r2, -1);

  const s3 = spazio({ c: [7.6, 6.5], u: 1.65, L: 3.4 }), assi = al => s3.assi({ al }), num = x => G.txt(x).replace('-', '−');
  const pU = (al, o = {}) => s3.piano(O, [u1, u2], C.dato, { al, l: 2.6, testo: 'U', dove: [.84, .84], ...o }), pW = (al, o = {}) => s3.piano(O, { n: nW }, C.due, { al, l: 2.6, testo: 'W', dove: [-.86, .84], ...o });

  LEZIONE({
    id: 'somma', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Due sottospazi insieme', ruota: VISTA,
      html: String.raw`
<p class="lead" data-s="0">In \(\R^3\) prendo due piani per l’origine, \(\dato U:\;x-y+z=0\) e \(\due W:\;x+y=0\).</p>
<p data-s="1">Prima domanda: che cosa hanno <b>in comune</b>? Una retta, quella di \(\ris{${vec(k0)}}\). È l’<b>intersezione</b> \(U\cap W\).</p>
<p data-s="2">Seconda domanda: dove arrivo se posso <b>sommare</b> un vettore di \(\dato U\) e uno di \(\due W\)? Per esempio \(\dato{${vec(u2)}}+\due{${vec(w1)}}=\base{${vec(v0)}}\), che è fuori da tutti e due. In questo caso arrivo dappertutto. È la <b>somma</b> \(U+W\).</p>
<div data-s="3"><p>Le due risposte sono legate: \(3=2+2-1\). Alla fine saprai:</p><ul>
<li>passare dai generatori alle <b>equazioni</b> e viceversa;</li>
<li>calcolare intersezione e somma in \(\R^4\), dove non si vede niente;</li>
<li>usare e dimostrare la formula di <b>Grassmann</b>;</li>
<li>riconoscere una <b>somma diretta</b>, anche con un parametro.</li></ul></div>`,
      disegna(P) {
        assi(P(0)); pU(P(0)); pW(P(0)); s3.retta(O, k0, C.ris, { al: P(1), w: 4.5, l: mix(.1, 3, P(1)), testo: 'U ∩ W', dx: 20, dy: -12 }); const a = P(2);
        s3.freccia(u2, C.dato, { al: a, w: 4, testo: 'u', dx: 6 }); s3.freccia(w1, C.due, { al: a, w: 4, testo: 'w' }); s3.freccia(w1, C.due, { da: u2, al: a, dash: [6, 6], w: 2 }); s3.freccia(u2, C.dato, { da: w1, al: a, dash: [6, 6], w: 2 }); s3.freccia(v0, C.base, { al: a, w: 4, testo: 'u + w', dx: -36, dy: -12 });
      }
    },

/* 2 */ {
      id: 'dueforme', titolo: 'Due modi di descrivere un sottospazio',
      html: String.raw`
<p data-s="0">Con i <b>generatori</b> dico come si costruiscono i vettori: \(\dato U=\langle${vec(u1)},${vec(u2)}\rangle\).</p>
<p data-s="1">Con le <b>equazioni cartesiane</b> dico quale condizione devono soddisfare: \(\dato U:\;x-y+z=0\). È lo stesso piano.</p>
<p data-s="2">Servono a cose diverse. Con i generatori <b>produco</b> vettori: \(2\,${vec(u1)}-${vec(u2)}=${vec(som(per(2, u1), u2, -1))}\). Con le equazioni <b>controllo</b>: \(2-1-1=0\), quindi quel vettore sta in \(U\).</p>
<p data-s="3">Dalle equazioni ai generatori lo sai già fare: <b>risolvi il sistema</b> e metti una variabile libera alla volta uguale a \(1\).</p>
<p data-s="4">Dai generatori alle equazioni serve un’idea nuova, e la vediamo adesso.</p>
<div class="box ricorda" data-s="5"><span class="tag">Quanti e quante</span>In \(\R^n\), se \(\dim U=d\) servono \(d\) generatori oppure \(n-d\) equazioni. Qui \(d=2\) e \(3-2=1\) equazione.</div>`,
      disegna(P) {
        const b = (x, col, al, t) => { rett(x - 3.1, 7.2, 6.2, 4, col, { al, pieno: .1, r: .35 }); scritta(t, [x, 10.65], col, { ui: true, size: 21, al }); }; b(3.9, C.base, P(0), 'generatori'); b(12.1, C.dato, P(1), 'equazioni');
        matrice(u1.map(x => [x]), [2.8, 8.8], { size: 27, cw: 1, rh: .85, al: P(0), col: () => C.base }); matrice(u2.map(x => [x]), [5.1, 8.8], { size: 27, cw: 1, rh: .85, al: P(0), col: () => C.base }); scritta('x − y + z = 0', [12.1, 8.8], C.dato, { size: 31, al: P(1) });
        scritta('per produrre', [3.9, 6.5], C.muted, { ui: true, size: 20, al: P(2) }); scritta('per controllare', [12.1, 6.5], C.muted, { ui: true, size: 20, al: P(2) });
        freccia([11.4, 11.6], [4.6, 11.6], C.ris, { al: P(3), w: 3.4 }); scritta('risolvo il sistema', [8, 12.25], C.ris, { ui: true, size: 21, al: P(3) });
        const k = P(4); freccia([4.6, 5.1], [11.4, 5.1], C.errore, { al: k, w: 3.4 }); scritta('come si fa?', [8, 4.45], C.errore, { ui: true, size: 21, al: k }); testo('2 generatori + 1 equazione = 3', [8, 2.2], C.ink, { ui: true, size: 23, al: P(5) });
      }
    },

/* 3 */ {
      id: 'cartesiane', titolo: 'Dai generatori alle equazioni: l’idea', ruota: VISTA,
      html: String.raw`
<p data-s="0">Cerco un’equazione \(ax+by+cz=0\) vera su tutto \(\dato U\). Le incognite adesso sono i <b>coefficienti</b> \(\base{a,b,c}\).</p>
<p data-s="1">Basta che sia vera sui due generatori: se vale su \(u_1\) e \(u_2\), per linearità vale su ogni \(\alpha u_1+\beta u_2\).</p>
<p data-s="2">Sostituisco \(\dato{u_1}=${vec(u1)}\) e \(\dato{u_2}=${vec(u2)}\): \[a+b=0,\qquad b+c=0\] È un sistema omogeneo, e i generatori sono le sue <b>righe</b>.</p>
<p data-s="3">Soluzione: \(b=-c\), \(a=c\). Con \(c=1\) trovo \(\base{(1,-1,1)}\), cioè \[x-y+z=0\]</p>
<div class="box spiega" data-s="4"><span class="tag">Che cosa si vede</span>Il vettore dei coefficienti è <b>perpendicolare</b> ai generatori: \(ax+by+cz=0\) dice proprio questo (lo riprenderai con il prodotto scalare). C’è una sola direzione perpendicolare a un piano, quindi una sola equazione, a meno di multipli.</div>`,
      disegna(P) {
        assi(P(0)); pU(P(0)); s3.freccia(u1, C.dato, { al: P(0), testo: 'u_1', w: 4, dy: 12 }); s3.freccia(u2, C.dato, { al: P(0), testo: 'u_2', w: 4 }); const k = P(3); s3.freccia(per(1.15 * Math.max(.02, k), nU), C.base, { al: k, w: 4.4, testo: '(a, b, c)', dx: -8 }); s3.retto(O, nU, u1, C.ink, { al: P(4), l: .32 }); s3.retto(O, nU, u2, C.ink, { al: P(4), l: .32 });
      }
    },

/* 4 */ {
      id: 'equazioni', titolo: 'Esercizio svolto: equazioni di uno span',
      html: String.raw`
<p data-s="0">In \(\R^4\) sia \(\dato W=\langle${vec(a4)},${vec(b4)},${vec(c4)}\rangle\). Trova dimensione ed equazioni.<br>Metto i generatori <b>in riga</b>: è insieme la matrice per il rango e il sistema nei coefficienti \(a,b,c,d\).</p>
<p data-s="1">Seconda meno prima, terza meno due volte la prima.</p>
<p data-s="2">Terza meno seconda: riga di zeri. Il terzo generatore era di troppo, \(\dim W=2\). Servono \(4-2=\base2\) equazioni.</p>
<p data-s="3">Prima meno seconda, per leggere subito: \[a=c-3d,\qquad b=-c+d\]</p>
<p data-s="4">Una libera alla volta. \(c=1,d=0\) dà \(\base{(1,-1,1,0)}\); \(c=0,d=1\) dà \(\base{(-3,1,0,1)}\). Li rileggo come equazioni: \[\dato W:\;\begin{cases}x-y+z=0\\-3x+y+t=0\end{cases}\]</p>
<div class="box esame" data-s="5"><span class="tag">Controllo obbligatorio</span>Sostituisci i generatori. \(${vec(a4)}\): \(1-1+0=0\) e \(-3+1+2=0\). \(${vec(b4)}\): \(1-2+1=0\) e \(-3+2+1=0\). Dieci secondi, e sei sicuro.</div>
<div class="box att" data-s="6"><span class="tag">Non confondere i due usi</span>I numeri \((1,-1,1,0)\) sono i <b>coefficienti</b> di un’equazione, non un vettore di \(W\).</div>`,
      disegna(P) {
        const S = [{ M: [a4, b4, c4] }, { M: [a4, [0, 1, 1, -1], [0, 1, 1, -1]], op: ['', 'II − I', 'III − 2·I'], pivot: [[0, 0]] }, { M: [a4, [0, 1, 1, -1], [0, 0, 0, 0]], op: ['', '', 'III − II'], pivot: [[0, 0], [1, 1]] }, { M: [[1, 0, -1, 3], [0, 1, 1, -1], [0, 0, 0, 0]], op: ['I − II', '', ''], pivot: [[0, 0], [1, 1]] }];
        const Q = riduzione({ stati: S, P, p: [6.6, 9.3], size: 37, cw: 1.8, rh: 1.45, al: P(0), col: () => C.dato }); ['a', 'b', 'c', 'd'].forEach((t, j) => scritta(t, [Q.cella(0, j)[0], Q.y1 + .7], P(4) > .5 && j > 1 ? C.base : C.muted, { size: 29, al: P(0) }));
        const al = P(4), o = { size: 30, cw: 1.45, rh: 1.2, al, col: () => C.base }; const R = matrice(EC, [5.4, 3.2], { ...o, evid: (i, j) => j > 1 && EC[i][j] ? C.base : null }); scritta('x − y + z = 0', [12.1, R.riga(0)], C.dato, { size: 27, al }); scritta('−3x + y + t = 0', [12.1, R.riga(1)], C.dato, { size: 27, al }); freccia([8.9, 3.2], [9.6, 3.2], C.muted, { al, w: 2.2 });
      }
    },

/* 5 */ {
      id: 'bastano', titolo: 'Quando le equazioni sono abbastanza', ruota: VISTA,
      html: String.raw`
<p data-s="0">Voglio descrivere la retta \(\ris R=\langle${vec(k0)}\rangle\) in \(\R^3\).</p>
<p data-s="1">\(\dato{x-y+z=0}\) è vera su \(\ris R\), ma non basta: le sue soluzioni sono un piano intero.</p>
<p data-s="2">Aggiungo \(\due{x+y=0}\), anche lei vera su \(\ris R\). Adesso restano solo i vettori di \(\ris R\).</p>
<p data-s="3">Aggiungo \(2x+z=0\), sempre vera. Non cambia niente, perché è la somma delle altre due.</p>
<div class="box def" data-s="4"><span class="tag">Criterio</span>Sia \(\dim S=d\) in \(\R^n\). Se i generatori di \(S\) soddisfano un sistema omogeneo di <b>rango</b> \(n-d\), le soluzioni sono esattamente \(S\).</div>
<div class="box spiega" data-s="5"><span class="tag">Perché</span>\(S\) è contenuto nelle soluzioni, che hanno dimensione \(n-(n-d)=d\). Un sottospazio con la stessa dimensione di quello che lo contiene è uguale a lui.</div>
<p data-s="6"><b>Un’altra strada</b>, comoda se ci sono pochi parametri: scrivo \((x,y,z)=(-s,s,2s)\), ricavo \(s=y\) e sostituisco: \(x=-y\), \(z=2y\). Sono altre equazioni, ma danno la stessa retta.</p>`,
      disegna(P) {
        assi(P(0)); pU(P(1), { testo: 'x − y + z = 0', dove: [.55, .45], size: 20 }); pW(P(2), { testo: 'x + y = 0', dove: [-.6, .86], size: 20 }); s3.piano(O, { n: [2, 0, 1] }, C.ink, { al: P(3) * .75, l: 2.6, pieno: .06, testo: '2x + z = 0', dove: [.5, -.86], size: 20 }); s3.retta(O, k0, C.ris, { al: P(0), w: 5, l: 3, testo: 'R' });
        didascalia(P(3) > .5 ? 'rango ancora 2: sempre la retta' : P(2) > .5 ? 'rango 2: la retta' : P(1) > .5 ? 'rango 1: un piano, troppo' : 'la retta da descrivere', P(0));
      }
    },

/* 6 */ {
      id: 'unione', titolo: 'L’unione non va bene', ruota: VISTA,
      html: String.raw`
<p data-s="0">Voglio un sottospazio che contenga sia \(\dato U\) sia \(\due W\). La prima idea è l’unione \(U\cup W\), i vettori che stanno in almeno uno dei due.</p>
<p data-s="1">Ma \(\dato{u=${vec(u2)}}\) è solo in \(U\) e \(\due{w=${vec(w1)}}\) è solo in \(W\): la somma \(\errore{${vec(v0)}}\) non è in nessuno dei due. L’unione non è un sottospazio.</p>
<div class="box def" data-s="2"><span class="tag">Teorema</span>\(U\cup W\) è un sottospazio se e solo se \(U\subseteq W\) oppure \(W\subseteq U\).</div>
<div class="box spiega" data-s="3"><span class="tag">Dimostrazione</span>Se uno contiene l’altro, l’unione è il più grande dei due. Altrimenti esistono \(u\in U\setminus W\) e \(w\in W\setminus U\). Se \(u+w\) fosse in \(U\), anche \(w=(u+w)-u\) sarebbe in \(U\): assurdo. Se fosse in \(W\), ci sarebbe anche \(u=(u+w)-w\): assurdo.</div>
<p data-s="4">Quindi bisogna aggiungere almeno tutte le somme \(u+w\). La sorpresa è che basta questo.</p>`,
      disegna(P) {
        assi(P(0)); pU(P(0)); pW(P(0)); const a = P(1); s3.freccia(w1, C.due, { da: u2, al: a, dash: [6, 6], w: 2 }); s3.freccia(u2, C.dato, { da: w1, al: a, dash: [6, 6], w: 2 }); s3.freccia(u2, C.dato, { al: a, w: 4, testo: 'u', dx: 6 }); s3.freccia(w1, C.due, { al: a, w: 4, testo: 'w' }); s3.freccia(v0, C.errore, { al: a, w: 4.4, testo: 'u + w', dx: -36, dy: -12 });
      }
    },

/* 7 */ {
      id: 'somma', titolo: 'La somma di due sottospazi', ruota: { yaw: .2, pitch: .48 }, dur: { 1: 2, 3: 2 },
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Somma</span>\[U+W=\{u+w\;\mid\;u\in U,\;w\in W\}\] È un sottospazio, il <b>più piccolo</b> che contiene \(U\) e \(W\).</div>
<p data-s="1">Due rette diverse: faccio scorrere la prima lungo la seconda, e la somma è il <b>piano</b> che le contiene.</p>
<p data-s="2">Per avere generatori della somma <b>metto insieme</b> quelli di \(U\) e quelli di \(W\): \[\langle\dato{u_1,\dots,u_r}\rangle+\langle\due{w_1,\dots,w_s}\rangle=\langle\dato{u_1,\dots,u_r},\due{w_1,\dots,w_s}\rangle\]</p>
<p data-s="3">Piano più una retta che ne esce: scorrendo, il piano riempie tutto lo spazio.</p>
<div class="box att" data-s="4"><span class="tag">Mettere insieme due basi non dà sempre una base</span>I generatori sì, ma possono esserci vettori di troppo: con i due piani dell’inizio ne avrei quattro in \(\R^3\). Per la dimensione della somma serve il <b>rango</b>.</div>
<div class="box spiega" data-s="5"><span class="tag">Perché è un sottospazio</span>\(\underline0=\underline0+\underline0\), e una combinazione di \(u+w\) e \(u'+w'\) si riordina in \[(\lambda u+\mu u')+(\lambda w+\mu w')\] che è di nuovo “uno di \(U\) più uno di \(W\)”.</div>`,
      disegna(P) {
        const q = P.lin(1), z = P(3); assi(P(0)); for (let i = 1; i <= 6; i++) for (const e of [-1, 1]) { const f = sp(q, 0, 1) * i / 6 * 2.3 * e; s3.retta(per(f / Math.SQRT2, u2), u1, C.dato, { al: P(1) * .4 * (1 - z), w: 1.6, l: 2.4 }); }
        s3.piano(O, [u1, u2], C.ris, { al: sp(q, .6, 1) * .8, l: 2.45, pieno: .1, testo: z > .5 ? '' : 'U + W', dove: [-.5, .88] }); for (const e of [-1, 1]) s3.piano(per(e * sp(P.lin(3), .1, 1) * 1.3, w2), [u1, u2], C.ris, { al: z * .55, l: 2.45, pieno: .07 });
        s3.retta(O, u1, C.dato, { al: P(0), w: 4, l: 2.7, testo: 'U', dy: 6 }); s3.retta(O, u2, C.due, { al: P(0), w: 4, l: 2.7, testo: 'W' }); s3.retta(O, w2, C.base, { al: z, w: 4, l: 2.9, testo: 'altra retta', dx: -46 });
      }
    },

/* 8 */ {
      id: 'interseca', titolo: 'Intersezione: il vettore generico', ruota: VISTA, stato: () => ({ a: 1, b: -1 }),
      html: String.raw`
<p data-s="0">Se ho le equazioni di tutti e due, le <b>metto insieme</b> e risolvo. Ma spesso uno è dato con i generatori. Allora cammino dentro \(\dato U\) e guardo quando capito in \(\due W\).</p>
<div class="cursori" data-s="0"><label><span>\(\alpha\)</span> <input type="range" data-st="a" min="-2" max="2" step="0.5"><output data-out="a"></output></label><label><span>\(\beta\)</span> <input type="range" data-st="b" min="-2" max="2" step="0.5"><output data-out="b"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">Il <b>vettore generico</b> di \(\dato U\) è \[\alpha\,${vec(u1)}+\beta\,${vec(u2)}=(\alpha,\;\alpha+\beta,\;\beta)\]</p>
<p data-s="2">Lo metto nell’equazione di \(\due W\), \(x+y=0\): \[\alpha+(\alpha+\beta)=0\iff\beta=-2\alpha\]</p>
<p data-s="3">Con \(\alpha=-1\) e \(\beta=2\): \(\ris{${vec(k0)}}\). Quindi \(U\cap W=\langle\ris{${vec(k0)}}\rangle\), di dimensione \(1\).</p>
<div class="box ricorda" data-s="4"><span class="tag">Quale strada</span><ul><li>Due sistemi di equazioni: li unisco.</li><li>Generatori ed equazioni: vettore generico nelle equazioni dell’altro.</li><li>Generatori e generatori: trovo prima le equazioni di uno dei due.</li></ul></div>`,
      uscite: st => { const p = som(per(st.a, u1), u2, st.b), v = p[0] + p[1]; return { m: String.raw`${vec(p)}:\quad x+y=${v ? String.raw`\errore{${G.fr(v)}}` : String.raw`\ris{0}`}` }; },
      disegna(P, st) {
        assi(P(0)); pU(P(0), { l: 2.9 }); pW(P(0) * .9, { l: 2.6, pieno: .1 }); s3.retta(O, k0, C.ris, { al: P(3), w: 3, l: 3, testo: 'U ∩ W', dx: 20, dy: -12 }); const x = per(st.a, u1), p = som(x, u2, st.b), v = p[0] + p[1], al = P(0);
        s3.freccia(x, C.dato, { al, dash: [7, 5], w: 2.6 }); s3.freccia(per(st.b, u2), C.dato, { da: x, al, dash: [7, 5], w: 2.6 }); if (v) { const f = som(p, nW, -v / 2); s3.seg(p, f, C.errore, { al, dash: [3, 5], w: 2 }); s3.punto(f, C.due, { al, r: 4 }); } if (st.a || st.b) s3.freccia(p, v ? C.base : C.ris, { al, w: 4.4, testo: v ? 'non in W' : 'in W', dx: 26 });
      }
    },

/* 9 */ {
      id: 'grassmann', titolo: 'La formula di Grassmann',
      html: String.raw`
<p data-s="0">Quanto è grande \(U+W\)? Costruisco una base adatta, un pezzo alla volta. Nel disegno \(\dim U=3\) e \(\dim W=2\).</p>
<p data-s="1">Parto da ciò che hanno in comune: una base \(\base{f_1,\dots,f_z}\) di \(U\cap W\). Qui \(z=1\).</p>
<p data-s="2">La <b>completo</b> a una base di \(\dato U\), aggiungendo \(\dim U-z\) vettori \(\dato{u}\).</p>
<p data-s="3">Riparto dagli stessi \(\base f\) e completo a una base di \(\due W\), aggiungendo \(\dim W-z\) vettori \(\due{w}\).</p>
<p data-s="4">Tutti insieme generano \(U+W\), e sono indipendenti (lo dimostro nella prossima slide). Li conto: \[z+(\dim U-z)+(\dim W-z)\]</p>
<div class="box def" data-s="5"><span class="tag">Formula di Grassmann</span>\[\dim(U+W)=\dim U+\dim W-\dim(U\cap W)\]</div>
<div class="box spiega" data-s="6"><span class="tag">Perché “meno”</span>In \(\dim U+\dim W\) i vettori \(\base f\) sono contati <b>due volte</b>. Qui \(3+2-1=4\).</div>`,
      disegna(P) {
        const X = [2.6, 6.2, 9.8, 13.4], y = 7.2, b = (t, x, col, al, dy = 0) => { rett(x - 1.3, y - 1 + dy, 2.6, 2, col, { al, pieno: .18, r: .3 }); testo(t, [x, y + dy], col, { size: 34, al }); }, e = P(6);
        b('f_1', X[2], C.base, P(1)); b('u_1', X[1], C.dato, P(2), 0); b('u_2', X[0], C.dato, P(2)); b('w_1', X[3], C.due, P(3));
        graffa(X[0] - 1.4, X[2] + 1.4, 8.75, C.dato, { al: P(2), testo: 'base di U: 3 vettori', ui: true, size: 22, colTesto: C.dato }); graffa(X[2] - 1.4, X[3] + 1.4, 5.65, C.due, { al: P(3), verso: -1, testo: 'base di W: 2 vettori', ui: true, size: 22, colTesto: C.due });
        graffa(X[0] - 1.4, X[3] + 1.4, 11, C.ris, { al: P(4), testo: 'base di U + W: 4 vettori', ui: true, size: 22, colTesto: C.ris }); testo('contato due volte', [X[2] - 4.4, 4.6], C.base, { ui: true, size: 21, al: e }); freccia([X[2] - 2.1, 4.9], [X[2] - .9, 6], C.base, { al: e, w: 2.4 }); testo('3 + 2 − 1 = 4', [8, 2], C.ink, { size: 34, al: P(5), dritto: true });
      }
    },

/* 10 */ {
      id: 'indipendenza', titolo: 'Grassmann: il passo da dimostrare',
      html: String.raw`
<p data-s="0">Resta da vedere che gli \(\base{f_i}\), i \(\dato{u_k}\) e i \(\due{w_j}\) insieme sono <b>indipendenti</b>. Prendo una loro combinazione nulla: \[\textstyle\sum\alpha_i\base{f_i}+\sum\beta_k\dato{u_k}+\sum\gamma_j\due{w_j}=\underline0\]</p>
<p data-s="1">Porto i \(\due w\) da soli a sinistra: \[\textstyle\sum\gamma_j\due{w_j}=-\sum\alpha_i\base{f_i}-\sum\beta_k\dato{u_k}\] Chiamo \(\ris v\) questo vettore. A sinistra si vede che sta in \(\due W\), a destra che sta in \(\dato U\).</p>
<p data-s="2">Quindi \(\ris v\in U\cap W\), e lo so scrivere con i soli \(\base f\): \[\textstyle\ris v=\sum\delta_i\base{f_i}\]</p>
<p data-s="3">Ma allora \(\sum\gamma_j\due{w_j}-\sum\delta_i\base{f_i}=\underline0\). Gli \(\base f\) e i \(\due w\) sono una <b>base di</b> \(\due W\): tutti i \(\gamma_j\) e i \(\delta_i\) sono zero, e \(\ris v=\underline0\).</p>
<p data-s="4">Resta \(\sum\alpha_i\base{f_i}+\sum\beta_k\dato{u_k}=\underline0\), e questa è una base di \(\dato U\): anche \(\alpha_i=0\) e \(\beta_k=0\). Fine.</p>
<div class="box esame" data-s="5"><span class="tag">L’idea da ricordare</span>Isolare un gruppo, accorgersi che quel vettore sta in <b>tutti e due</b> i sottospazi, usare la base dell’intersezione. Il resto è solo ordine.</div>`,
      disegna(P) {
        const al = P(0), a = [5.7, 8.2], b = [10.3, 8.2], R = 3.7; cerchio(a, R, C.dato, { al, pieno: .1 }); cerchio(b, R, C.due, { al, pieno: .1 }); scritta('U', [3, 11.7], C.dato, { size: 34, al }); scritta('W', [13, 11.7], C.due, { size: 34, al }); scritta('U ∩ W', [8, 12.2], C.base, { size: 25, al }); seg([8, 11.8], [8, 10.7], C.base, { al: al * .7, w: 1.6 });
        scritta('u_k', [3.6, 7.6], C.dato, { size: 30, al }); scritta('w_j', [12.6, 7.6], C.due, { size: 30, al }); scritta('f_i', [8, 9.9], C.base, { size: 30, al });
        const z = [8, 5.95]; punto(z, C.ink, { al, r: 5 }); scritta('0', [8.45, 5.6], C.ink, { size: 22, al }); const v = mix(mix([11.2, 9.6], [8.1, 8.4], sp(P.lin(2), 0, .8)), z, sp(P.lin(3), .1, .9)); punto(v, C.ris, { al: P(1), r: 9 }); testo('v', [v[0] + .55, v[1] + .3], C.ris, { size: 29, al: P(1) * (1 - P(3)) });
        testo(P(4) > .5 ? 'α = β = γ = 0: indipendenti' : P(3) > .5 ? 'v = 0, quindi γ = 0' : P(2) > .5 ? 'v sta in tutti e due' : 'v sta in W, perché è fatto di w', [8, 2.6], P(4) > .5 ? C.ris : C.ink, { ui: true, size: 24, al: P(1) * Math.max(Math.abs(2 * P(2) - 1) * Math.abs(2 * P(3) - 1) * Math.abs(2 * P(4) - 1), .02) });
      }
    },

/* 11 */ {
      id: 'intersezione', titolo: 'Esercizio svolto: intersezione in R⁴',
      html: String.raw`
<p data-s="0">\(\dato U=\langle${vec(p1)},${vec(p2)}\rangle\) e \[\due W:\;${G.sist(G.omog(EW))}\] Trova una base di \(W\) e una di \(U\cap W\).</p>
<p data-s="1"><b>Base di</b> \(\due W\). Due equazioni indipendenti, dimensione \(4-2=2\). \(y\) e \(z\) libere, \(x=y+z\), \(t=x\): \[\due W=\langle${vec(qa)},${vec(qb)}\rangle\]</p>
<p data-s="2"><b>Intersezione.</b> Il vettore generico di \(\dato U\) è \[(\alpha,\;\alpha+\beta,\;\alpha,\;2\alpha+\beta)\]</p>
<p data-s="3">Lo metto nelle due equazioni di \(\due W\). Danno tutte e due \(-\alpha-\beta=0\), cioè \(\base{\beta=-\alpha}\).</p>
<p data-s="4">Con \(\alpha=1\), \(\beta=-1\): \[${vec(p1)}-${vec(p2)}=\ris{${vec(som(p1, p2, -1))}}\] Quindi \(U\cap W=\langle\ris{${vec(qb)}}\rangle\), dimensione \(1\).</p>
<div class="box att" data-s="5"><span class="tag">L’errore classico</span>Rispondere \((\alpha,\beta)=(1,-1)\). Quelli sono i <b>coefficienti</b>: la risposta è il vettore di \(\R^4\) che si ottiene usandoli.</div>
<div class="box ricorda" data-s="6"><span class="tag">Che cosa può uscire</span>Se l’unica soluzione è \(\alpha=\beta=0\), l’intersezione è \(\{\underline0\}\). Se le equazioni diventano tutte \(0=0\), allora \(U\subseteq W\).</div>`,
      disegna(P) {
        const o = { size: 27, rh: 1.15 }, y = 10; matrice(EW, [3, y], { ...o, cw: 1.1, al: P(0), col: () => C.due, evid: (i, j) => P(1) > .5 && P(2) < .5 && (j === 1 || j === 2) ? C.due : null }); ['x', 'y', 'z', 't'].forEach((t, j) => scritta(t, [3 + (j - 1.5) * 1.1, y + 1.75], C.muted, { size: 23, al: P(0) }));
        matrice([['α'], ['α + β'], ['α'], ['2α + β']], [7.6, y], { ...o, cw: 2.4, al: P(2), col: () => C.dato }); scritta('=', [9.75, y], C.ink, { size: 30, al: P(3), dritto: true }); matrice([['−α − β'], ['−α − β']], [12, y], { ...o, cw: 2.4, al: P(3), col: () => C.base }); testo('= 0', [14.5, y], C.base, { size: 28, al: P(3), dritto: true }); testo('equazioni di W', [3, y - 1.95], C.due, { ui: true, size: 19, al: P(0) }); testo('generico di U', [7.6, y - 3], C.dato, { ui: true, size: 19, al: P(2) });
        const k = P(4), z = 3.7, c = (v, x, col) => matrice(v.map(e => [e]), [x, z], { size: 27, cw: 1.2, rh: 1, al: k, col: () => col }); c(p1, 4, C.dato); scritta('−', [5.7, z], C.ink, { size: 32, al: k, dritto: true }); c(p2, 7.4, C.dato); scritta('=', [9.1, z], C.ink, { size: 30, al: k, dritto: true }); c(qb, 10.8, C.ris); testo('in U ∩ W', [13.6, z], C.ris, { size: 27, al: k });
      }
    },

/* 12 */ {
      id: 'sommaeq', titolo: 'Esercizio svolto: la somma e la sua equazione',
      html: String.raw`
<p data-s="0">Stessi \(\dato U\) e \(\due W\). Con Grassmann la dimensione della somma è immediata: \[\dim(U+W)=2+2-1=\base3\] Serve \(4-3=1\) equazione.</p>
<p data-s="1">Tre generatori indipendenti: i due di \(\dato U\) e un vettore di \(\due W\) che <b>non</b> sia in \(U\), per esempio \(\due{${vec(qa)}}\). Li metto in riga, nelle incognite \(a,b,c,d\).</p>
<p data-s="2">Terza meno prima: tre pivot, come previsto. \(d\) è libera.</p>
<p data-s="3">Dal basso, con \(d=-1\): \(c=1\), \(b=1\), \(a=-1-1+2=0\). \[\ris{U+W:\;y+z-t=0}\]</p>
<p data-s="4">Verifica su tutti e quattro i generatori: \(1+1-2\), \(1+0-1\), \(1+0-1\), \(0+1-1\). Tutti zeri.</p>
<div class="box ricorda" data-s="5"><span class="tag">Un controllo in più</span>\(W\subseteq U+W\), quindi l’equazione della somma deve essere una combinazione di quelle di \(W\). Qui \[y+z-t=(x-t)-(x-y-z)\]</div>
<div class="box att" data-s="6"><span class="tag">Non incrociare le regole</span>Somma: si uniscono i <b>generatori</b>. Intersezione: si uniscono le <b>equazioni</b>. Unire le equazioni per avere la somma è un errore frequente.</div>`,
      disegna(P) {
        const S = [{ M: [p1, p2, qa] }, { M: [p1, p2, [0, 0, -1, -1]], op: ['', '', 'III − I'], pivot: [[0, 0], [1, 1], [2, 2]] }], a = P(1);
        const Q = riduzione({ stati: S, P, da: 2, p: [6.8, 8.8], size: 40, cw: 1.9, rh: 1.6, al: a, col: i => i < 2 ? C.dato : C.due }); ['a', 'b', 'c', 'd'].forEach((t, j) => scritta(t, [Q.cella(0, j)[0], Q.y1 + .75], j > 2 && P(2) > .5 ? C.base : C.muted, { size: 30, al: a }));
        scritta('U', [Q.x0 - 1, (Q.riga(0) + Q.riga(1)) / 2], C.dato, { size: 32, al: a }); scritta('W', [Q.x0 - 1, Q.riga(2)], C.due, { size: 32, al: a * (1 - P(2)) }); testo('2 + 2 − 1 = 3', [8, 7], C.base, { size: 40, al: P(0) * (1 - clamp(a * 2)), dritto: true });
        const k = P(3); matrice([ES], [5.1, 3.4], { size: 34, cw: 1.45, rh: 1.3, al: k, col: () => C.ris }); testo('y + z − t = 0', [12, 3.4], C.ris, { size: 33, al: k }); freccia([8.6, 3.4], [9.5, 3.4], C.muted, { al: k, w: 2.4 }); testo('coefficienti', [5.1, 2.2], C.muted, { ui: true, size: 19, al: k }); testo('equazione di U + W', [12, 2.2], C.muted, { ui: true, size: 19, al: k });
      }
    },

/* 13 */ {
      id: 'diretta', titolo: 'Somma diretta: un solo modo', ruota: VISTA, stato: () => ({ t: 0 }),
      html: String.raw`
<p data-s="0">Con i due piani \(\base v=${vec(v0)}\) si scrive come \(\dato u+\due w\) in <b>tanti</b> modi: posso spostare un pezzo di \(U\cap W\) da un addendo all’altro. Muovi \(s\).</p>
<div class="cursori" data-s="0"><label><span>\(s\)</span> <input type="range" data-st="t" min="-0.75" max="0.75" step="0.25"><output data-out="t"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">Se in comune c’è solo \(\underline0\) non c’è niente da spostare. Sostituisco il piano \(\due W\) con la retta \(\due{L=\langle${vec(w1)}\rangle}\): la scrittura è <b>una sola</b>.</p>
<div class="box def" data-s="2"><span class="tag">Somma diretta</span>Se \(U\cap W=\{\underline0\}\) la somma si dice diretta e si scrive \(U\oplus W\). Succede se e solo se ogni vettore di \(U+W\) si scrive in <b>un solo modo</b> come \(u+w\).</div>
<div class="box spiega" data-s="3"><span class="tag">Intersezione nulla ⇒ scrittura unica</span>Sia \(u+w=u'+w'\). Allora \[u-u'=w'-w\] A sinistra un vettore di \(U\), a destra uno di \(W\): sta in \(U\cap W=\{\underline0\}\). Quindi \(u=u'\) e \(w=w'\).</div>
<div class="box spiega" data-s="4"><span class="tag">Scrittura unica ⇒ intersezione nulla</span>Sia \(v\in U\cap W\). Lo scrivo in due modi, \(v=v+\underline0\) e \(v=\underline0+v\). Devono coincidere, quindi \(v=\underline0\).</div>
<div class="box esame" data-s="5"><span class="tag">All’appello</span>È una delle dimostrazioni più chieste. Servono <b>tutti e due</b> i versi, e la riga “sta in \(U\) e in \(W\), quindi nell’intersezione”.</div>`,
      uscite: st => ({ m: String.raw`\base v=\dato{${vec(som(u2, k0, st.t))}}+\due{${vec(som(w1, k0, -st.t))}}` }),
      disegna(P, st) {
        const q = P(1), t = st.t * (1 - q), a = som(u2, k0, t), b = som(w1, k0, -t), al = P(0); assi(al); pU(al); pW(al * (1 - q)); s3.retta(O, k0, C.ris, { al: al * (1 - q), w: 3, l: 3, testo: 'U ∩ W', dx: 20, dy: -12 }); s3.retta(O, w1, C.due, { al: q, w: 3.4, l: 2.6, testo: 'L', dy: -6 });
        s3.freccia(b, C.due, { da: a, al, dash: [6, 6], w: 2 }); s3.freccia(a, C.dato, { da: b, al, dash: [6, 6], w: 2 }); s3.freccia(a, C.dato, { al, w: 4.2, testo: 'u', dx: 6 }); s3.freccia(b, C.due, { al, w: 4.2, testo: 'w', dy: 14, dx: -8 }); s3.freccia(v0, C.base, { al, w: 4.2, testo: 'v', dx: -12, dy: -10 });
      }
    },

/* 14 */ {
      id: 'criterio', titolo: 'U ⊕ W = V: come si controlla', ruota: VISTA, stato: () => ({ k: 1 }),
      html: String.raw`
<p data-s="0">Il piano \(\dato U\) è fisso e la retta \(\due{L=\langle q\rangle}\) si inclina. Per quali posizioni \(U\oplus L=\R^3\)?</p>
<div class="cursori" data-s="0"><label><span>inclinazione</span> <input type="range" data-st="k" min="0" max="1" step="0.25"><output data-out="k"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">Sempre, tranne quando \(\due L\) finisce <b>dentro</b> \(\dato U\): lì l’intersezione è tutta \(L\) e la somma resta \(U\).</p>
<div class="box def" data-s="2"><span class="tag">Criterio</span>Se \(\dim U+\dim W=\dim V\), allora \[U\oplus W=V\iff U\cap W=\{\underline0\}\]</div>
<div class="box spiega" data-s="3"><span class="tag">Perché</span>Con Grassmann: se l’intersezione è nulla, \(\dim(U+W)=\dim U+\dim W=\dim V\). Un sottospazio di \(V\) con la sua stessa dimensione è \(V\).</div>
<div class="box ricorda" data-s="4"><span class="tag">In pratica</span>Metti insieme una base di \(U\) e una di \(W\). La somma è diretta e dà \(V\) se e solo se <b>tutte insieme</b> sono una base di \(V\): matrice quadrata, tanti pivot quante righe (o determinante non nullo).</div>
<div class="box att" data-s="5"><span class="tag">Prima conta</span>Se \(\dim U+\dim W>\dim V\) la somma non può essere diretta. Se è minore può essere diretta, ma non è tutto \(V\).</div>`,
      uscite: st => { const q = QK(st.k), r = rg([u1, u2, q]); return { m: String.raw`\due q=${vec(q)},\quad\mathrm{rg}(u_1,u_2,q)=${r === 3 ? String.raw`\ris3` : String.raw`\errore2`}` }; },
      disegna(P, st) {
        const q = QK(st.k), ok = st.k > 0, al = P(0); assi(al); pU(al); s3.retta(O, q, ok ? C.due : C.errore, { al, w: 3.6, l: 2.7, testo: 'L', dx: 4 }); s3.freccia(u1, C.dato, { al, testo: 'u_1', dy: 12 }); s3.freccia(u2, C.dato, { al, testo: ok ? 'u_2' : '' }); s3.freccia(per(1.15, q), ok ? C.due : C.errore, { al, w: 4.4, testo: 'q', dy: 14 });
        didascalia(ok ? 'somma diretta: è tutto R³' : 'L è dentro U: la somma è solo U', al);
      }
    },

/* 15 */ {
      id: 'parametro', titolo: 'Esercizio svolto: diretta con un parametro',
      html: String.raw`
<p data-s="0">\(\dato U=\langle${vec(r1)},${vec(r2)}\rangle\) e \[\due{V_\alpha}:\;\begin{cases}x+t=0\\\alpha x+y+z=0\end{cases}\] Per quali \(\alpha\) vale \(U\oplus V_\alpha=\R^4\)?</p>
<p data-s="1"><b>Conto le dimensioni.</b> \(\dim U=2\). Le due equazioni non sono mai proporzionali (la prima non contiene \(y\), la seconda sì), quindi \(\dim V_\alpha=2\) sempre. \(2+2=4\): basta guardare l’<b>intersezione</b>.</p>
<p data-s="2">Vettore generico di \(U\): \((a,\;b,\;a+b,\;b)\). Lo sostituisco: \[a+b=0,\qquad(\alpha+1)a+2b=0\]</p>
<p data-s="3">Riduco. L’ultimo pivot è \(\base{1-\alpha}\): se \(\alpha\ne1\) l’unica soluzione è \(a=b=0\) e la somma è <b>diretta</b>. Non lo è solo per \(\errore{\alpha=1}\).</p>
<p data-s="4">Per \(\alpha=1\) resta \(b=-a\): \(U\cap V_1=\langle\ris{${vec(i1)}}\rangle\), e \(\dim(U+V_1)=2+2-1=3\).</p>
<p data-s="5">“Base di \(V_2\)?” Risolvo con \(\alpha=2\): \(x=-t\), \(y=-2x-z=2t-z\). \[V_2=\langle${vec(V2[0])},\;${vec(V2[1])}\rangle\]</p>
<div class="box esame" data-s="6"><span class="tag">La frase che serve</span>“\(\dim U+\dim V_\alpha=4\) per ogni \(\alpha\), quindi la somma è diretta e uguale a \(\R^4\) se e solo se \(U\cap V_\alpha=\{\underline0\}\).” Se la dimensione di \(V_\alpha\) può cambiare con \(\alpha\), va detto e studiato a parte.</div>`,
      disegna(P) {
        const o = { size: 28, rh: 1.1 }, y = 11; matrice([[1, 0, 0, 1], ['α', 1, 1, 0]], [3.6, y], { ...o, cw: 1.1, al: P(0), col: () => C.due }); scritta('equazioni', [3.6, y - 1.7], C.due, { ui: true, size: 19, al: P(0) }); matrice([['a'], ['b'], ['a + b'], ['b']], [8.6, y], { ...o, rh: .95, cw: 1.9, al: P(2), col: () => C.dato }); scritta('generico di U', [8.6, y - 2.5], C.dato, { ui: true, size: 19, al: P(2) }); testo('→ due equazioni in a, b', [12.9, y], C.muted, { ui: true, size: 18, al: P(2) });
        const S = [{ M: [[1, 1], ['α + 1', 2]] }, { M: [[1, 1], [0, '1 − α']], op: ['', 'II − (α + 1)·I'], pivot: [[0, 0]] }]; const Q = riduzione({ stati: S, P, da: 3, p: [5, 5.4], size: 35, cw: 2.6, rh: 1.5, al: P(2), evid: (i, j, k) => k && P(3) > .9 && i && j ? C.base : null }); ['a', 'b'].forEach((t, j) => scritta(t, [Q.cella(0, j)[0], Q.y1 + .6], C.muted, { size: 26, al: P(2) }));
        testo('α ≠ 1: diretta', [3.8, 2.3], C.ris, { ui: true, size: 23, al: P(3) }); testo('α = 1: no', [8.6, 2.3], C.errore, { ui: true, size: 23, al: P(3) }); matrice(i1.map(x => [x]), [13, 4], { ...o, rh: .95, cw: 1.2, al: P(4), col: () => C.ris }); testo('U ∩ V_1', [13, 1.5], C.ris, { size: 24, al: P(4) });
      }
    },

/* 16 */ {
      id: 'supplementare', titolo: 'Trovare un supplementare', stato: () => ({ q: [-1, 2] }),
      html: String.raw`
<p data-s="0">\(Q\) è un <b>supplementare</b> di \(\dato W\) se \(W\oplus Q=V\). Trascina \(\due q\): va bene qualsiasi retta diversa da \(\dato W\), ma il vettore \(\base v\) si spezza ogni volta in modo diverso.</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<div class="box att" data-s="1"><span class="tag">“Un”, non “il”</span>Di supplementari ce ne sono infiniti. È fissa solo la <b>dimensione</b>: \(\dim Q=\dim V-\dim W\).</div>
<p data-s="2"><b>In pratica.</b> Completo una base di \(W\) a una base di \(V\): i vettori aggiunti generano \(Q\).</p>
<p data-s="3">Esempio: \(W=\langle${vec(a4)},${vec(b4)}\rangle\) in \(\R^4\), quello delle equazioni di prima. Riducendo, i pivot erano nelle colonne \(1\) e \(2\). Aggiungo \(e_3\) ed \(e_4\): \[Q=\langle(0,0,1,0),\,(0,0,0,1)\rangle\]</p>
<p data-s="4">Controllo con le equazioni di \(W\): \((0,0,c,d)\) dà \(c=0\) e \(d=0\). Intersezione nulla e \(2+2=4\): \(W\oplus Q=\R^4\).</p>
<div class="box ricorda" data-s="5"><span class="tag">E se la somma deve essere diretta ma non tutto?</span>Prendi meno vettori: con \(P=\langle e_3\rangle\) la somma \(W\oplus P\) è diretta e ha dimensione \(3\).</div>`,
      uscite: st => { const c = G.risolvi(T([RW, st.q]), VS); return { m: c ? String.raw`\base v=\dato{${vec(per(c[0], RW))}}+\due{${vec(per(c[1], st.q))}}` : String.raw`\errore{Q=W:\ \text{non è un supplementare}}` }; },
      maniglie: (P, st) => [{ p: SUP.p(st.q), col: C.due, muovi: p => { const v = aggancia(SUP.inv(p)); if (v[0] || v[1]) st.q = [clamp(v[0], -3, 5), clamp(v[1], -2, 4)]; } }],
      disegna(P, st) {
        const g = SUP, al = P(0), D = RW[0] * st.q[1] - RW[1] * st.q[0], c = D ? G.risolvi(T([RW, st.q]), VS) : null; g.fondo({ al }); g.retta([0, 0], RW, C.dato, { al, w: 3.2, testo: 'W', lato: -1 }); g.retta([0, 0], st.q, D ? C.due : C.errore, { al, w: 3.2, testo: D ? 'Q' : '' });
        if (c) { const a = per(c[0], RW), b = per(c[1], st.q); g.freccia(b, C.due, { da: a, al, dash: [7, 6], w: 2.4, libera: true }); g.freccia(a, C.dato, { da: b, al, dash: [7, 6], w: 2.4, libera: true }); g.freccia(a, C.dato, { al, w: 4.2, libera: true }); g.freccia(b, C.due, { al, w: 4.2, libera: true }); } g.freccia(VS, C.base, { al, w: 4.4, testo: 'v' }); testo('q', som(g.p(st.q), [-.5, .35]), C.due, { size: 23, al });
      }
    },

/* 17 */ {
      id: 'laboratorio', titolo: 'Laboratorio: quali dimensioni sono possibili?', stato: () => ({ n: 4, r: 3, s: 2, z: 1 }),
      html: String.raw`
<p data-s="0">Scegli lo spazio \(\R^n\) e le tre dimensioni. Ogni casella è un vettore di una base: quelle ocra sono in comune.</p>
<div class="cursori" data-s="0"><label><span>\(n\)</span> <input type="range" data-st="n" min="2" max="6" step="1"><output data-out="n"></output></label><label><span>\(\dim U\)</span> <input type="range" data-st="r" min="0" max="5" step="1"><output data-out="r"></output></label><label><span>\(\dim W\)</span> <input type="range" data-st="s" min="0" max="5" step="1"><output data-out="s"></output></label><label><span>\(\dim(U\cap W)\)</span> <input type="range" data-st="z" min="0" max="5" step="1"><output data-out="z"></output></label></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<div data-s="1"><p>Prova a scoprire:</p><ol>
<li>due piani in \(\R^3\) possono avere in comune solo \(\underline0\)?</li>
<li>e due piani in \(\R^4\)?</li>
<li>in \(\R^5\), con dimensioni \(3\) e \(4\), qual è la più piccola intersezione possibile?</li></ol></div>
<div class="box ricorda" data-s="2"><span class="tag">La regola che c’è sotto</span>\(U+W\) sta in \(V\), quindi \[\dim(U\cap W)\ge\dim U+\dim W-\dim V\] Due piani in \(\R^3\): almeno \(2+2-3=1\), sempre una retta. In \(\R^4\) possono toccarsi solo in \(\underline0\). Nel terzo caso almeno \(2\).</div>`,
      uscite: st => { const d = st.r + st.s - st.z, m = Math.min(st.r, st.s); return { frase: st.r > st.n || st.s > st.n ? `Impossibile: un sottospazio di R<sup>${st.n}</sup> ha dimensione al massimo ${st.n}.` : st.z > m ? `Impossibile: l’intersezione sta dentro ${st.r === st.s ? 'tutti e due' : st.r < st.s ? 'U' : 'W'}, quindi ha dimensione al massimo ${m}.` : d > st.n ? `Impossibile: la somma avrebbe dimensione ${st.r} + ${st.s} − ${st.z} = ${d}, più di ${st.n}.` : `Possibile: dim(U + W) = ${st.r} + ${st.s} − ${st.z} = ${d}.${st.z ? '' : ' La somma è diretta' + (d === st.n ? ' ed è tutto lo spazio.' : '.')}` }; },
      disegna(P, st) {
        const al = P(0), { n, r, s, z } = st, err = r > n || s > n || z > Math.min(r, s) || r + s - z > n, l = 1.45, x0 = 8 - n * l / 2, X = i => x0 + l * (i + .5); rett(x0 - .15, 5.6, n * l + .3, 2.6, C.ink, { al, pieno: .03, r: .25, w: 1.6 }); scritta('posti in R^' + n, [8, 4.95], C.ink, { ui: true, size: 21, al });
        const zz = Math.min(z, r, s), d = r + s - zz, casella = (i, y, col, t) => { rett(X(i) - l / 2 + .1, y - .55, l - .2, 1.1, i >= n ? C.errore : col, { al, pieno: .24, r: .18 }); void t; }, off = Math.min(0, 0);
        for (let i = 0; i < r; i++) casella(i + off, 10.4, i >= r - zz ? C.base : C.dato); for (let i = 0; i < s; i++) casella(r - zz + i, 9, i < zz ? C.base : C.due); for (let i = 0; i < d; i++) casella(i, 6.9, i >= r ? C.due : i >= r - zz ? C.base : C.dato);
        scritta('U', [x0 - .8, 10.4], C.dato, { size: 30, al }); scritta('W', [x0 - .8, 9], C.due, { size: 30, al }); testo('U + W', [x0 - 1.15, 6.9], C.ink, { size: 24, al }); testo(err ? 'non è possibile' : `${r} + ${s} − ${z} = ${d}`, [8, 2.9], err ? C.errore : C.ris, { size: 36, al, dritto: true, ui: err });
      }
    },

/* 18 */ {
      id: 'passi', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0">In \(\R^n\), con \(U\) e \(W\) dati come capita.</p>
<p data-s="1"><b>1. Equazioni da generatori.</b> Generatori in riga, risolvo nei coefficienti: ogni soluzione di base è un’equazione. Ne servono \(n-\dim\).</p>
<p data-s="2"><b>2. Intersezione.</b> Unisco le equazioni, oppure metto il vettore generico di uno nelle equazioni dell’altro. Alla fine torno al <b>vettore</b>.</p>
<p data-s="3"><b>3. Somma.</b> Unisco i generatori, tolgo quelli di troppo. Dimensione con Grassmann, poi eventualmente le equazioni con il punto 1.</p>
<p data-s="4"><b>4. Somma diretta.</b> Conto le dimensioni, poi guardo se l’intersezione è \(\{\underline0\}\). Con un parametro cerco quando l’ultimo pivot si annulla.</p>
<div class="box esame" data-s="5"><span class="tag">Da saper scrivere</span>La formula di Grassmann con la base adattata, e l’equivalenza fra \(U\cap W=\{\underline0\}\) e unicità della scrittura \(u+w\).</div>`,
      disegna(P) {
        const r = (k, y, t, s, fn) => { const al = P(k); punto([1.2, y], C.base, { al, r: 15 }); scritta(String(k), [1.2, y], C.fondo, { ui: true, size: 22, al, alone: false }); testo(t, [2.1, y + .35], C.ink, { ui: true, size: 21, al, align: 'left' }); testo(s, [2.1, y - .45], C.muted, { ui: true, size: 18, al, align: 'left' }); fn(al); }, o = { size: 23, cw: 1, rh: .9 };
        r(1, 12, 'equazioni', 'quante: n − dim', al => { matrice(EC, [9.2, 12], { ...o, al, col: () => C.base }); testo('x − y + z = 0', [13.5, 12.45], C.dato, { size: 21, al }); testo('−3x + y + t = 0', [13.5, 11.5], C.dato, { size: 21, al }); });
        r(2, 9, 'intersezione', 'unisco le equazioni', al => { rett(9.6, 9.1, 3.6, .8, C.dato, { al, pieno: .2, r: .12 }); rett(9.6, 8.1, 3.6, .8, C.due, { al, pieno: .2, r: .12 }); testo('equazioni di U', [11.4, 9.5], C.dato, { ui: true, size: 18, al }); testo('equazioni di W', [11.4, 8.5], C.due, { ui: true, size: 18, al }); });
        r(3, 6, 'somma', 'unisco i generatori', al => { ['u_1', 'u_2', 'w_1'].forEach((t, i) => { rett(8.9 + 1.8 * i, 5.35, 1.5, 1.3, i < 2 ? C.dato : C.due, { al, pieno: .2, r: .18 }); testo(t, [9.65 + 1.8 * i, 6], i < 2 ? C.dato : C.due, { size: 27, al }); }); }); r(4, 3, 'somma diretta', 'solo lo zero in comune', al => testo('U ∩ W = {0}', [11.6, 3], C.ris, { size: 29, al }));
      }
    },

/* 19 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> In \(\R^5\), \(\dim U=3\) e \(\dim W=4\). Che cosa puoi dire di \(U\cap W\)?</p>
<button data-r="no">Ha dimensione esattamente \(2\)</button><button data-r="si">Ha dimensione \(2\) oppure \(3\)</button><button data-r="no">Può essere \(\{\underline0\}\)</button></div>
<p data-s="1">\(\dim(U+W)\) vale \(4\) o \(5\), perché contiene \(W\) e sta in \(\R^5\). Quindi l’intersezione ha dimensione \(3\) (se \(U\subseteq W\)) o \(2\).</p>
<div class="domanda" data-s="1"><p><b>2.</b> \(S\le\R^4\) è generato da un solo vettore non nullo. Quante equazioni servono, al minimo?</p>
<button data-r="no">Una, come i generatori</button><button data-r="si">Tre</button><button data-r="no">Quattro, una per coordinata</button></div>
<p data-s="2">\(n-\dim S=4-1=3\) equazioni indipendenti. Una sola equazione in \(\R^4\) lascia uno spazio di dimensione \(3\).</p>
<div class="domanda" data-s="2"><p><b>3.</b> \(U:\;x+y=0\) e \(W:\;z=0\) in \(\R^3\). Il sistema con tutte e due le equazioni descrive</p>
<button data-r="si">\(U\cap W\)</button><button data-r="no">\(U+W\)</button><button data-r="no">\(U\cup W\)</button></div>
<p data-s="3">Chi soddisfa tutte e due sta in \(U\) <b>e</b> in \(W\). È la retta di \((1,-1,0)\). La somma invece è \(\R^3\), perché \(2+2-1=3\).</p>
<div class="domanda" data-s="3"><p><b>4.</b> In \(\R^4\), \(\dim U=\dim W=2\) e \(U+W=\R^4\). La somma è diretta?</p>
<button data-r="si">Sì, sempre</button><button data-r="no">Solo se \(U\) e \(W\) sono perpendicolari</button><button data-r="no">Non si può dire senza le equazioni</button></div>
<p data-s="4">Grassmann: \(\dim(U\cap W)=2+2-4=0\). L’intersezione è solo \(\underline0\). Gli angoli non c’entrano niente.</p>`,
      disegna(P) {
        const fase = P(3) > .5 ? 3 : P(2) > .5 ? 2 : P(1) > .5 ? 1 : 0, file = (n, r, s, z, al, k) => { const l = 1.9, x0 = 8 - n * l / 2, c = (i, y, col, a) => rett(x0 + l * i + .12, y, l - .24, 1.3, col, { al: a, pieno: .24, r: .2 }); rett(x0 - .1, 4.2, n * l + .2, 7, C.ink, { al, pieno: .02, r: .25 }); for (let i = 0; i < r; i++) c(i, 9.2, i >= r - z ? C.base : C.dato, al * k); for (let i = 0; i < s; i++) c(r - z + i, 7, i < z ? C.base : C.due, al * k); scritta('U', [x0 - .8, 9.85], C.dato, { size: 30, al }); scritta('W', [x0 - .8, 7.65], C.due, { size: 30, al }); return x0; };
        if (fase === 0) { const al = P(0); file(5, 3, 4, 2, al, 1); testo('i posti sono 5', [8, 12.1], C.ink, { ui: true, size: 23, al }); testo('almeno 2 in comune', [8, 5.3], C.base, { ui: true, size: 23, al: P(1) }); }
        if (fase === 1) { const al = clamp(P(1) * 2 - 1), k = P(2); for (let i = 0; i < 4; i++) { rett(1.6 + 3.3 * i, 6.4, 2.9, 2.2, i ? C.dato : C.ris, { al: al * (i ? k : 1), pieno: .18, r: .3 }); testo(i ? 'equazione' : 'vettore', [3.05 + 3.3 * i, 7.5], i ? C.dato : C.ris, { ui: true, size: 21, al: al * (i ? k : 1) }); } testo('1 + 3 = 4', [8, 4], C.ink, { size: 36, al: k, dritto: true }); }
        if (fase === 2) { const al = clamp(P(2) * 2 - 1); assi(al); s3.piano(O, { n: nW }, C.dato, { al, l: 2.4, testo: 'U', dove: [-.86, .84] }); s3.piano(O, { n: [0, 0, 1] }, C.due, { al, l: 2.4, testo: 'W', dove: [.8, .8] }); s3.retta(O, w1, C.ris, { al: P(3), w: 4.6, l: 2.6 }); }
        if (fase === 3) { const al = clamp(P(3) * 2 - 1); file(4, 2, 2, 0, al, 1); testo('2 + 2 = 4: niente in comune', [8, 5.3], C.ris, { ui: true, size: 23, al: P(4) }); }
      }, ruota: VISTA
    },

/* 20 */ {
      id: 'fine', titolo: 'In tre righe', ruota: VISTA,
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Generatori in riga, incognite i coefficienti: così si trovano le equazioni. Ne servono \(n-\dim\).</li>
<li>Intersezione: si uniscono le equazioni. Somma: si uniscono i generatori. Grassmann: \[\dim(U+W)=\dim U+\dim W-\dim(U\cap W)\]</li>
<li>Somma diretta: in comune solo \(\underline0\), cioè scrittura \(u+w\) unica. Se le dimensioni fanno \(\dim V\), la somma è tutto \(V\).</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="spa-cartesiane,spa-intersezione,spa-diretta"></div>`,
      disegna(P, st, t) {
        const al = P(0), a = som(per(1.1 * Math.cos(t * .5), u1), u2, .9 * Math.sin(t * .8 + 1)), b = per(1.1 * Math.sin(t * .6 + .8), w1); assi(al); pU(al); s3.retta(O, w1, C.due, { al, w: 3.2, l: 2.6, testo: 'L' }); s3.freccia(b, C.due, { da: a, al, dash: [6, 6], w: 2 }); s3.freccia(a, C.dato, { da: b, al, dash: [6, 6], w: 2 }); s3.freccia(a, C.dato, { al, w: 4 }); s3.freccia(b, C.due, { al, w: 4 }); s3.freccia(som(a, b), C.base, { al, w: 4.4 });
      }, vivo: true
    }
    ]
  });
  /* retta che esce dal piano U; esempio nel piano per il supplementare */
  const QK = k => som(per(1 - k, u2), w1, k), RW = [2, 1], VS = [1, 3], SUP = piano({ u: 1.45, c: [1, .9] });
}
