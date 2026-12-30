/* Lezione: indipendenza, basi, dimensione, rango (capitoli 13, 14 e 15 degli appunti). */
{
  const { C, mix, sp, clamp, seg, rett, punto, freccia, testo, scritta, didascalia, formula, graffa, piano, spazio, matrice, riduzione, som, per, app, sca, uni } = M;
  const { pm, vec, T, mul, inv, det, rref, rg } = G;

  /* esempio guida in R^3: v3 = v1 + v2 è di troppo, u = (1,1,1) no */
  const O = [0, 0, 0], v1 = [1, 1, 0], v2 = [0, 1, 1], v3 = som(v1, v2), u = [1, 1, 1], nn = [1, -1, 1], piede = som(u, nn, -sca(u, nn) / 3), VISTA = { yaw: .15, pitch: .5 };
  const H = T([v1, v2, u]), d1 = [2, -1, 1], w1 = app(H, d1), c2 = [3, 1, -1], w2 = app(H, c2);
  /* piano: a, b = -2a, c */
  const a = [2, 1], b = per(-2, a), c = [-1, 2];
  /* matrice del rango: colonne v1, 2v1, v2, v1+v2 */
  const A = T([v1, per(2, v1), v2, v3]), AR = rref(A).R;
  /* completamento in R^4 */
  const k1 = [1, 2, 0, 1], k2 = [1, 2, 1, 4], kr = som(k2, k1, -1);
  /* rango con parametro: t = 2 è il valore speciale */
  const Mt = t => [[1, 0, t, 2], [1, 1, t + 1, 3], [2, 1, 3 * t - 1, t + 3]], M2 = Mt(2), [m1, m2] = T(M2), vt = som(m1, m2, 2);
  /* span con parametro: w_h = 2p + (h-1)s */
  const p0 = [1, -1, 2, 0], z0 = [0, 1, 0, 1], wh = h => som(per(2, p0), z0, h - 1);

  const s3 = spazio({ c: [6.9, 5.9], u: 2.35, L: 2.6 }), base3 = (g, al) => { g.pavimento({ al: al * .8 }); g.assi({ al }); }, pianoW = (al, o = {}) => s3.piano(O, [v1, v2], C.dato, { al, l: 1.95, ...o });
  const num = x => G.txt(x).replace('-', '−'), comb = (k, n) => G.pol(k, n, '0').replace(/-/g, '−').replace(/\\frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/([+−])/g, ' $1 ').replace(/^ − /, '−').trim();

  LEZIONE({
    id: 'basi', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Un vettore di troppo', ruota: VISTA,
      html: String.raw`
<p class="lead" data-s="0">Due vettori di \(\R^3\): \(\base{v_1}=${vec(v1)}\) e \(\base{v_2}=${vec(v2)}\). Con le loro combinazioni riempio un piano.</p>
<p data-s="1">Aggiungo \(\due{v_3}=${vec(v3)}\). Speravo di guadagnare spazio, invece resto nello stesso piano: \(\due{v_3}=\base{v_1}+\base{v_2}\). È <b>di troppo</b>.</p>
<p data-s="2">Se al suo posto prendo \(\ris{u}=${vec(u)}\) esco dal piano, e con tre vettori arrivo dappertutto.</p>
<div data-s="3"><p>Da qui nasce tutta la lezione. Alla fine saprai:</p><ul>
<li>riconoscere con Gauss se un vettore è di troppo;</li>
<li>che cos’è una <b>base</b> e perché le coordinate sono uniche;</li>
<li>dimostrare il <b>teorema dello scambio</b>, che spiega perché ha senso parlare di <b>dimensione</b>;</li>
<li>calcolare un <b>rango</b>, anche con un parametro.</li></ul></div>`,
      disegna(P) {
        base3(s3, P(0)); pianoW(P(0)); const k = P(2); s3.freccia(v2, C.base, { da: v1, al: P(1) * (1 - k), dash: [6, 6], w: 2 }); s3.freccia(v1, C.base, { da: v2, al: P(1) * (1 - k), dash: [6, 6], w: 2 });
        s3.freccia(v1, C.base, { al: P(0), testo: 'v_1', dy: 8 }); s3.freccia(v2, C.base, { al: P(0), testo: 'v_2' }); s3.freccia(v3, C.due, { al: P(1) * (1 - .75 * k), testo: 'v_3', w: 4 }); s3.seg(u, piede, C.ris, { al: k * .8, dash: [3, 5] }); s3.punto(piede, C.dato, { al: k, r: 3.5 }); s3.freccia(u, C.ris, { al: k, testo: 'u', w: 4, dx: -6, dy: -8 });
      }
    },

/* 2 */ {
      id: 'dipendenza', titolo: 'Tornare al punto di partenza', ruota: VISTA, stato: () => ({ a: 1, b: 1, c: 0, u: 0 }),
      html: String.raw`
<p data-s="0">Cammino a passi: \(a\) volte \(\base{v_1}\), poi \(b\) volte \(\base{v_2}\), poi \(c\) volte \(\due{\text{il terzo}}\). Riesci a <b>tornare in \(\underline0\)</b> senza mettere tutti i cursori a zero?</p>
<div class="cursori" data-s="0"><label><span>\(a\)</span> <input type="range" data-st="a" min="-2" max="2" step="1"><output data-out="a"></output></label><label><span>\(b\)</span> <input type="range" data-st="b" min="-2" max="2" step="1"><output data-out="b"></output></label><label><span>\(c\)</span> <input type="range" data-st="c" min="-2" max="2" step="1"><output data-out="c"></output></label></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1">Sì: \(1\cdot\base{v_1}+1\cdot\base{v_2}-1\cdot\due{v_3}=\underline0\). Il giro si chiude proprio perché \(\due{v_3}\) si otteneva già dagli altri due.</p>
<div class="box def" data-s="2"><span class="tag">Dipendenti e indipendenti</span>\(v_1,\dots,v_n\) sono linearmente <b>dipendenti</b> se esistono numeri \(\lambda_i\) <b>non tutti nulli</b> con \[\lambda_1v_1+\dots+\lambda_nv_n=\underline0\] Sono <b>indipendenti</b> se l’unico modo di ottenere \(\underline0\) è prendere tutti i \(\lambda_i=0\).</div>
<div data-s="3"><p>Ora cambia il terzo vettore in \(\ris u=${vec(u)}\) e riprova: il giro non si chiude più.</p><div class="bottoni"><button class="btn sm" data-az="v3">terzo = v₃</button><button class="btn sm" data-az="u">terzo = u</button></div></div>
<div class="box att" data-s="4"><span class="tag">Che cosa non vuol dire</span>“Con tutti zeri viene \(\underline0\)” è vero <b>sempre</b>, e non dimostra niente. Per l’indipendenza devi partire da \(\sum\lambda_iv_i=\underline0\) e arrivare a \(\lambda_i=0\) per forza.</div>`,
      azioni: { v3: st => { st.u = 0; }, u: st => { st.u = 1; } },
      uscite: st => { const f = som(som(per(st.a, v1), v2, st.b), st.u ? u : v3, st.c), z = !st.a && !st.b && !st.c, n = f.every(x => !x); return { frase: `Terzo vettore: ${st.u ? 'u = (1, 1, 1)' : 'v₃ = (1, 2, 1)'}. Arrivo in (${f.map(num).join(', ')})` + (z ? ': ma così sono rimasto fermo.' : n ? ': <b>il giro si chiude</b>, sono dipendenti.' : '.') }; },
      disegna(P, st) {
        const t = st.u ? u : v3, ct = st.u ? C.ris : C.due, al = P(0), p = per(st.a, v1), q = som(p, v2, st.b), f = som(q, t, st.c); base3(s3, al); pianoW(al * .55);
        s3.freccia(v1, C.base, { al: al * .3, w: 2, testo: st.a ? '' : 'v_1' }); s3.freccia(v2, C.base, { al: al * .3, w: 2, testo: 'v_2' }); s3.freccia(t, ct, { al: al * .3, w: 2 });
        s3.freccia(p, C.base, { al, w: 4, testo: st.a ? 'a v_1' : '', a: 'meta' }); s3.freccia(per(st.b, v2), C.base, { da: p, al, w: 4, testo: st.b ? 'b v_2' : '', a: 'meta' }); s3.freccia(per(st.c, t), ct, { da: q, al, w: 4, testo: st.c ? st.u ? 'c u' : 'c v_3' : '', a: 'meta' }); if (!st.u && st.a === 1 && st.b === 1 && !st.c) s3.freccia(per(-1, v3), C.due, { da: v3, al: P(1), w: 3.4, dash: [8, 6], testo: '−v_3', a: 'meta', dy: -34 });
        const z = f.every(x => !x); s3.punto(O, C.ink, { al, testo: '0', dx: -14, dy: 14 }); if (!z) s3.punto(f, C.errore, { al, r: 7 }); else if (st.a || st.b || st.c) s3.punto(O, C.ris, { al, r: 9 });
      }
    },

/* 3 */ {
      id: 'equivale', titolo: 'Dipendenti: uno si ricava dagli altri',
      html: String.raw`
<p data-s="0">Nel piano: \(\base a=${vec(a)}\), \(\base b=${vec(b)}\), \(\due c=${vec(c)}\). Sono dipendenti, perché \[2\,\base a+1\cdot\base b+0\cdot\due c=\underline0\]</p>
<div class="box def" data-s="1"><span class="tag">Tre modi di dire la stessa cosa</span><b>1.</b> I vettori sono dipendenti. <b>2.</b> Uno di loro è combinazione degli altri. <b>3.</b> Se ne può togliere uno senza cambiare lo span.</div>
<div class="box spiega" data-s="2"><span class="tag">Da 1 a 2</span>In \(\lambda_1v_1+\dots+\lambda_nv_n=\underline0\) c’è un coefficiente non nullo, diciamo \(\lambda_1\). Divido per \(\lambda_1\): \[v_1=-\tfrac{\lambda_2}{\lambda_1}v_2-\dots-\tfrac{\lambda_n}{\lambda_1}v_n\] Al contrario, da \(v_1=\mu_2v_2+\dots\) ottengo \(1\cdot v_1-\mu_2v_2-\dots=\underline0\), dove \(v_1\) ha coefficiente \(1\ne0\).</div>
<p data-s="3">Qui posso togliere \(\base b\): dove compariva scrivo \(-2\base a\). Con \(\base a\) e \(\due c\) arrivo ancora in tutto il piano (è il punto 3).</p>
<p data-s="4">Ma <b>non</b> posso togliere \(\due c\): resterebbero \(\base a\) e \(\base b\), che stanno sulla stessa retta.</p>
<div class="box att" data-s="5"><span class="tag">Non uno qualsiasi</span>“Dipendenti” dice che <b>almeno uno</b> è di troppo, non che lo sono tutti. Si può togliere solo un vettore che nella relazione ha coefficiente diverso da zero.</div>`,
      disegna(P) {
        const g = piano({ u: 1.35, c: [-.6, .4] }), al = P(0), q = P(4); g.fondo({ al }); if (P(3) > 0) g.griglia(T([a, c]), { al: P(3) * (1 - q), col: C.ris }); g.retta([0, 0], a, C.ris, { al: q, w: 5 });
        g.freccia(a, C.base, { al, testo: 'a', w: 4 }); g.freccia(b, C.base, { al: al * (1 - .8 * P(3) * (1 - q)), testo: 'b = −2a', w: 4, dy: -14, dx: 10 }); g.freccia(c, C.due, { al: al * (1 - .8 * q), testo: 'c', w: 4 });
        didascalia(q > .5 ? 'senza c resta solo una retta' : P(3) > .5 ? 'senza b lo span è ancora tutto il piano' : '', P(3));
      }
    },

/* 4 */ {
      id: 'test', titolo: 'Il test con Gauss',
      html: String.raw`
<p data-s="0">“\(v_1,v_2,v_3\) sono indipendenti?” Cerco \(\lambda_1v_1+\lambda_2v_2+\lambda_3v_3=\underline0\). È un sistema omogeneo che ha <b>i vettori nelle colonne</b>.</p>
<p data-s="1">Tolgo la prima riga dalla seconda.</p>
<p data-s="2">Tolgo la seconda dalla terza. I pivot sono solo due: \(\lambda_3\) è libera, quindi ci sono soluzioni non nulle. <b>Dipendenti.</b></p>
<p data-s="3">La colonna senza pivot dice anche <b>come</b>: contiene \(1\) e \(1\), quindi \(\due{v_3}=1\,\base{v_1}+1\,\base{v_2}\).</p>
<div class="box def" data-s="4"><span class="tag">Test</span>Vettori in colonna, riduzione a scalini. Sono indipendenti se e solo se <b>ogni colonna ha un pivot</b>.</div>
<div class="box ricorda" data-s="5"><span class="tag">Senza fare conti</span><ul><li>Due vettori: dipendenti solo se uno è multiplo dell’altro.</li><li>C’è \(\underline0\) fra loro: dipendenti.</li><li>Più di \(n\) vettori in \(\R^n\): dipendenti, perché i pivot sono al massimo \(n\).</li></ul></div>`,
      disegna(P) {
        const S = [{ M: T([v1, v2, v3]) }, { M: [[1, 0, 1], [0, 1, 1], [0, 1, 1]], op: ['', 'II − I', ''], pivot: [[0, 0]] }, { M: [[1, 0, 1], [0, 1, 1], [0, 0, 0]], op: ['', '', 'III − II'], pivot: [[0, 0], [1, 1]] }];
        const Q = riduzione({ stati: S, P, p: [7.2, 7.8], size: 44, cw: 2.3, rh: 1.85, al: P(0), col: (i, j) => j < 2 ? C.base : C.due, evid: (i, j) => j === 2 && i < 2 && P(3) > .5 ? C.due : null }); ['v_1', 'v_2', 'v_3'].forEach((t, j) => scritta(t, [Q.cella(0, j)[0], Q.y1 + .85], j < 2 ? C.base : C.due, { size: 32, al: P(0) }));
        ['pivot', 'pivot', 'libera'].forEach((t, j) => scritta(t, [Q.cella(0, j)[0], Q.y0 - .7], j < 2 ? C.base : C.due, { ui: true, size: 21, al: P(2) })); testo('v_3 = 1·v_1 + 1·v_2', [7.2, 2.3], C.due, { size: 30, al: P(3) });
      }
    },

/* 5 */ {
      id: 'base', titolo: 'Base: né troppi né troppo pochi',
      html: String.raw`
<p data-s="0">Cerco un insieme di vettori con cui descrivere <b>tutto</b> lo spazio, senza sprechi. Nel piano:</p>
<p data-s="1"><b>Troppo pochi.</b> Un vettore solo è indipendente, ma genera soltanto una retta.</p>
<p data-s="2"><b>Troppi.</b> Con tre vettori arrivo dappertutto, ma uno è di troppo.</p>
<p data-s="3"><b>Giusti.</b> Due vettori non allineati: generano il piano e nessuno si può togliere.</p>
<div class="box def" data-s="4"><span class="tag">Base</span>\(B=\{v_1,\dots,v_n\}\) è una base di \(V\) se <b>genera</b> \(V\) ed è <b>indipendente</b>.</div>
<div class="box spiega" data-s="5"><span class="tag">Altri due modi di dirlo</span>È un insieme di generatori <b>minimale</b>: se ne tolgo uno non genera più. È un insieme indipendente <b>massimale</b>: se ne aggiungo uno diventa dipendente, perché il nuovo era già combinazione degli altri.</div>
<div class="box ricorda" data-s="6"><span class="tag">Basi che si usano sempre</span>\(\R^n\): \(e_1,\dots,e_n\), detta <b>canonica</b> (\(e_i\) ha \(1\) al posto \(i\) e zero altrove). \(\R[x]_{\le d}\): \(1,x,\dots,x^d\). Matrici \(2\times2\): le quattro con un solo \(1\) e il resto zero.</div>`,
      disegna(P) {
        const g = [[.4, 7.3], [8.2, 7.3], [4.3, .6]].map(([x, y]) => piano({ in: [x, y, 7.4, 6.1], u: 1.15, c: [.2, .3] })), x = [2, 1], y = [-1, 1], z = [1, 2];
        g.forEach((q, i) => { const al = P(0) * mix(.4, 1, P(i + 1)), [X, Y, , h] = q.in; q.fondo({ al, cornice: true, nomi: false }); scritta(['un vettore', 'tre vettori', 'due non allineati'][i], [X + .3, Y + h - .45], C.ink, { ui: true, size: 18, al: P(i + 1), align: 'left' }); });
        g[0].retta([0, 0], x, C.dato, { al: P(1), w: 3 }); g[0].freccia(x, C.base, { al: P(1) }); testo('non genera', g[0].p([1.4, -1.6]), C.errore, { ui: true, size: 19, al: P(1) });
        g[1].griglia(T([x, y]), { al: P(2) * .8, col: C.dato, n: 9 }); g[1].freccia(x, C.base, { al: P(2) }); g[1].freccia(y, C.base, { al: P(2) }); g[1].freccia(z, C.errore, { al: P(2) }); testo('uno è di troppo', g[1].p([1.1, -1.6]), C.errore, { ui: true, size: 19, al: P(2) });
        g[2].griglia(T([x, y]), { al: P(3) * .8, col: C.dato, n: 9 }); g[2].freccia(x, C.base, { al: P(3) }); g[2].freccia(y, C.base, { al: P(3) }); testo('base', g[2].p([1.4, -1.6]), C.ris, { ui: true, size: 21, al: P(3) });
      }
    },

/* 6 */ {
      id: 'unicita', titolo: 'Perché le coordinate sono uniche', stato: () => ({ t: 0 }),
      html: String.raw`
<p data-s="0">Tre generatori del piano: \(\base{e_1}\), \(\base{e_2}\) e \(\due{s}=(1,1)\). Per arrivare in \(\ris w=(3,2)\) ho molte strade: muovi il cursore.</p>
<div class="cursori" data-s="0"><label><span>quante \(\due s\)</span> <input type="range" data-st="t" min="-1" max="3" step="0.5"><output data-out="t"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">Infinite scritture per lo stesso vettore: non posso dire “le” coordinate. La colpa è di \(\due s\), che è di troppo.</p>
<div class="box def" data-s="2"><span class="tag">Coordinate</span>Se \(B=(v_1,\dots,v_n)\) è una <b>base</b>, ogni \(v\) si scrive in <b>un solo modo</b> \[v=\lambda_1v_1+\dots+\lambda_nv_n\] I numeri \((\lambda_1,\dots,\lambda_n)\) sono le <b>coordinate</b> di \(v\) in \(B\).</div>
<div class="box spiega" data-s="3"><span class="tag">Dimostrazione</span>Una scrittura c’è perché \(B\) genera. Se ce ne fossero due, con coefficienti \(\lambda_i\) e \(\mu_i\), le sottraggo: \[(\lambda_1-\mu_1)v_1+\dots+(\lambda_n-\mu_n)v_n=\underline0\] \(B\) è indipendente, quindi ogni \(\lambda_i-\mu_i=0\): erano la stessa.</div>
<p data-s="4">Generare dà l’<b>esistenza</b>, essere indipendenti dà l’<b>unicità</b>. Sono le due metà della definizione di base.</p>`,
      uscite: st => ({ m: String.raw`\ris w=${G.pol([3 - st.t, 2 - st.t, st.t], ['\\base{e_1}', '\\base{e_2}', '\\due{s}'])}` }),
      disegna(P, st) {
        const g = piano({ u: 1.9, c: [1.7, 1.4] }), al = P(0), t = st.t, p = [3 - t, 0], q = [3 - t, 2 - t]; g.fondo({ al }); g.freccia([1, 0], C.base, { al: al * .45, testo: 'e_1', dy: 20, dx: -14 }); g.freccia([0, 1], C.base, { al: al * .45, testo: 'e_2', dx: -20, dy: 12 }); g.freccia([1, 1], C.due, { al: al * .45, testo: 's' });
        g.freccia(p, C.base, { al, w: 4 }); g.freccia([0, 2 - t], C.base, { da: p, al, w: 4 }); for (let i = 0; i < Math.ceil(Math.abs(t)); i++) { const l = Math.min(1, Math.abs(t) - i) * Math.sign(t); g.freccia(per(l, [1, 1]), C.due, { da: som(q, [1, 1], i * Math.sign(t)), al, w: 4 }); }
        g.punto([3, 2], C.ris, { al, r: 9, testo: 'w', dx: 20 });
      }
    },

/* 7 */ {
      id: 'coordinate', titolo: 'Esercizio svolto: coordinate in una base',
      html: String.raw`
<p data-s="0">In \(\R^3\) la base è \(\base{v_1}=${vec(v1)}\), \(\base{v_2}=${vec(v2)}\), \(\base{v_3}=${vec(u)}\) (qui il terzo è quello buono). Ci sono due domande opposte.</p>
<p data-s="1"><b>Dalle coordinate al vettore.</b> “\(w\) ha coordinate \((2,-1,1)\). Chi è?” Basta fare la combinazione: \[2\base{v_1}-\base{v_2}+\base{v_3}=\ris{${vec(w1)}}\]</p>
<p data-s="2"><b>Dal vettore alle coordinate.</b> “Quali sono le coordinate di \(\dato v=${vec(w2)}\)?” Cerco \(\lambda_1,\lambda_2,\lambda_3\): base in colonna, \(\dato v\) dopo la barra.</p>
<p data-s="3">Seconda meno prima.</p>
<p data-s="4">Terza meno seconda: tre pivot, tre incognite, una sola soluzione.</p>
<p data-s="5">Prima meno terza. A destra leggo \(\ris{(3,1,-1)}\). Controllo: \[3\,${vec(v1)}+${vec(v2)}-${vec(u)}=${vec(w2)}\]</p>
<div class="box att" data-s="6"><span class="tag">Da che parte vado?</span>Se ho le coordinate, <b>moltiplico</b>. Se voglio le coordinate, <b>risolvo</b>. Confonderli è l’errore più frequente: il controllo finale lo scopre subito.</div>`,
      disegna(P) {
        const o = { size: 25, cw: 1, rh: .95 }, al = P(1), y = 11.2; [['2', v1, 2.6], ['−', v2, 5.8], ['+', u, 9]].forEach(([t, v, x]) => { scritta(t, [x - 1.1, y], C.ink, { size: 29, al, align: 'right', dritto: true }); matrice(v.map(e => [e]), [x, y], { ...o, al, col: () => C.base }); }); scritta('=', [10.8, y], C.ink, { size: 28, al, dritto: true }); matrice(w1.map(e => [e]), [12.4, y], { ...o, al, col: () => C.ris }); testo('w', [13.9, y], C.ris, { size: 28, al });
        const S = [{ M: H.map((r, i) => [...r, w2[i]]) }, { M: [[1, 0, 1, 2], [0, 1, 0, 1], [0, 1, 1, 0]], op: ['', 'II − I', ''], pivot: [[0, 0]] }, { M: [[1, 0, 1, 2], [0, 1, 0, 1], [0, 0, 1, -1]], op: ['', '', 'III − II'], pivot: [[0, 0], [1, 1], [2, 2]] }, { M: [[1, 0, 0, 3], [0, 1, 0, 1], [0, 0, 1, -1]], op: ['I − III', '', ''], pivot: [[0, 0], [1, 1], [2, 2]] }];
        const Q = riduzione({ stati: S, P, da: 3, p: [6.6, 4.4], size: 36, cw: 1.75, rh: 1.45, barra: 3, al: P(2), col: (i, j) => j < 3 ? C.base : P(5) > .5 ? C.ris : C.dato, evid: (i, j) => j === 3 && P(5) > .5 ? C.ris : null }); ['v_1', 'v_2', 'v_3', 'v'].forEach((t, j) => scritta(t, [Q.cella(0, j)[0], Q.y1 + .7], j < 3 ? C.base : C.dato, { size: 27, al: P(2) }));
      }
    },

/* 8 */ {
      id: 'sostituzione', titolo: 'Cambiare un vettore della base', stato: () => ({ k: [1, 1] }),
      html: String.raw`
<p data-s="0">\(\base{u_1},\base{u_2}\) è una base del piano. Provo a togliere \(\base{u_1}\) e mettere \(\due w\) al suo posto. Trascina \(\due w\): quando il reticolo sparisce, non è più una base.</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<div class="box def" data-s="1"><span class="tag">Lemma di sostituzione</span>Sia \(u_1,\dots,u_n\) una base e \(w=\lambda_1u_1+\dots+\lambda_nu_n\). Se \(\lambda_1\ne0\), anche \(w,u_2,\dots,u_n\) è una base.</div>
<div class="box spiega" data-s="2"><span class="tag">Genera</span>Dato che \(\lambda_1\ne0\) ricavo il vettore tolto: \[u_1=\tfrac1{\lambda_1}w-\tfrac{\lambda_2}{\lambda_1}u_2-\dots-\tfrac{\lambda_n}{\lambda_1}u_n\] Quindi con i nuovi vettori ritrovo tutti i vecchi, e con loro tutto lo spazio.</div>
<div class="box spiega" data-s="3"><span class="tag">È indipendente</span>Sia \(\mu w+\mu_2u_2+\dots+\mu_nu_n=\underline0\). Sostituisco \(w\): il coefficiente di \(u_1\) è \(\mu\lambda_1\). Gli \(u_i\) sono indipendenti, quindi \(\mu\lambda_1=0\), cioè \(\mu=0\). Resta una combinazione dei soli \(u_2,\dots,u_n\): anche gli altri \(\mu_i\) sono zero.</div>
<p data-s="4">In parole: \(w\) può prendere il posto di \(u_1\) se lo <b>usa davvero</b>, cioè se nella sua scrittura \(u_1\) compare.</p>`,
      uscite: st => ({ m: String.raw`\due w=${G.pol(st.k, ['\\base{u_1}', '\\base{u_2}'], '\\underline0')}`, frase: st.k[0] ? `u₁ compare, con coefficiente ${num(st.k[0])}: lo scambio funziona.` : 'u₁ non compare: w e u₂ sono allineati, lo scambio non si può fare.' }),
      maniglie: (P, st) => [{ p: SOST.p(app(BU, st.k)), col: C.due, muovi: q => { st.k = app(inv(BU), SOST.inv(q)).map(x => clamp(Math.round(x), -2, 2) + 0); } }],
      disegna(P, st) {
        const g = SOST, al = P(0), w = app(BU, st.k), [x, y] = T(BU); g.fondo({ al }); if (st.k[0]) g.griglia(T([w, y]), { al: al * .9, col: C.due }); else g.retta([0, 0], y, C.errore, { al, w: 4 });
        g.freccia(x, C.base, { al: al * .5, testo: 'u_1', dash: [7, 6] }); g.freccia(y, C.base, { al, testo: 'u_2', w: 4, dx: -12 }); g.freccia(w, C.due, { al, testo: 'w', w: 4.4, dx: 16, dy: -10 });
      }
    },

/* 9 */ {
      id: 'scambio', titolo: 'Il teorema dello scambio', dur: { 1: 1.6, 2: 1.6, 3: 1.6 },
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Teorema dello scambio</span>Sia \(\base{v_1,\dots,v_n}\) una base di \(V\) e siano \(\due{w_1,\dots,w_r}\) indipendenti. Allora <b>1.</b> \(r\le n\); <b>2.</b> riordinando i \(v_i\), anche \(\due{w_1,\dots,w_r},\base{v_{r+1},\dots,v_n}\) è una base.</div>
<p data-s="1"><b>Idea.</b> Faccio entrare i \(\due w\) uno alla volta. \(\due{w_1}\ne\underline0\), quindi scritto nella base ha almeno un coefficiente non nullo: riordino e dico che è quello di \(\base{v_1}\). Per il lemma \(\due{w_1}\) prende il suo posto.</p>
<p data-s="2"><b>Passo successivo.</b> \(\due{w_2}\) va scritto nella base <b>mista</b>. Se i coefficienti dei \(\base v\) fossero tutti nulli, sarebbe \(\due{w_2}=\lambda_1\due{w_1}\), contro l’indipendenza. Quindi un \(\base v\) con coefficiente non nullo c’è, e scambio quello.</p>
<p data-s="3">Il ragionamento si ripete uguale (è un’<b>induzione</b> su \(r\)): a ogni passo resta una base, con un \(\due w\) in più e un \(\base v\) in meno. Questo è il punto 2.</p>
<p data-s="4"><b>Punto 1.</b> I \(\base v\) possono finire prima dei \(\due w\)? No: la base sarebbe \(\due{w_1,\dots,w_n}\), e \(\due{w_{n+1}}\) sarebbe una loro combinazione. Ma i \(w\) sono indipendenti. Quindi \(r\le n\).</p>
<div class="box esame" data-s="5"><span class="tag">Se te lo chiedono all’appello</span>Scrivi il lemma di sostituzione, poi l’induzione. La riga che vale di più è: “i coefficienti di \(v_r,\dots,v_n\) non sono tutti nulli, <b>altrimenti</b> \(w_r\in\langle w_1,\dots,w_{r-1}\rangle\)”.</div>`,
      disegna(P) {
        const X = [2.3, 6.1, 9.9, 13.7], y0 = 4.2, yw = 11.8, box = (t, p, colo, al, dash) => { rett(p[0] - 1.25, p[1] - .85, 2.5, 1.7, colo, { al, pieno: .16, r: .25 }); testo(t, p, colo, { size: 31, al }); void dash; };
        const f = P(4); scritta('la base, sempre con 4 posti', [8, 6.05], C.base, { ui: true, size: 21, al: P(0) }); scritta('in attesa', [8, 13.15], C.due, { ui: true, size: 19, al: P(0) * (1 - P(3)) });
        X.forEach((x, i) => {
          rett(x - 1.45, y0 - 1.05, 2.9, 2.1, C.muted, { al: P(0) * .7, pieno: 0, r: .3, w: 1.2 }); const k = i < 3 ? P.lin(i + 1) : P.lin(4), fuori = sp(k, .1, .5), dentro = sp(k, .4, 1); box('v_' + (i + 1), [x, mix(y0, 1.55, fuori)], C.base, P(0) * mix(1, .3, fuori));
          box('w_' + (i + 1), [x, mix(yw, y0, dentro)], C.due, P(0) * (i < 3 ? 1 : clamp(k * 3)));
        });
        const e = (s, k, al) => formula(s, [8, 8.6], { al, size: 26 }); void e; const p1 = P(1), p2 = P(2), p3 = P(3);
        e(String.raw`\due{w_1}=\base{\lambda_1v_1+\lambda_2v_2+\lambda_3v_3+\lambda_4v_4}`, 1, clamp(p1 * 2 - .6) * clamp(1 - p2 * 2.5)); e(String.raw`\due{w_2}=\due{\lambda_1w_1}+\base{\lambda_2v_2+\lambda_3v_3+\lambda_4v_4}`, 2, clamp(p2 * 2.5 - 1.5) * clamp(1 - p3 * 2.5)); e(String.raw`\due{w_3}=\due{\lambda_1w_1+\lambda_2w_2}+\base{\lambda_3v_3+\lambda_4v_4}`, 3, clamp(p3 * 2.5 - 1.5) * clamp(1 - f * 2.5));
        const h = clamp(f * 2.5 - 1.5); box('w_5', [8, 11.6], C.errore, h); e(String.raw`\errore{w_5}=\due{\lambda_1w_1+\lambda_2w_2+\lambda_3w_3+\lambda_4w_4}`, 4, h); testo('non c’è posto: sarebbe dipendente', [8, 9.85], C.errore, { ui: true, size: 20, al: h });
      }
    },

/* 10 */ {
      id: 'dimensione', titolo: 'La dimensione', stato: () => ({ k: 2 }),
      html: String.raw`
<p data-s="0">Prima conseguenza. Se \(B\) e \(B'\) sono due basi, con \(n\) ed \(m\) elementi, lo scambio usato due volte dà \(m\le n\) e \(n\le m\). Quindi <b>tutte le basi hanno lo stesso numero di vettori</b>.</p>
<div class="box def" data-s="1"><span class="tag">Dimensione</span>\(\dim V\) è il numero di vettori di una base qualsiasi. \[\dim\R^n=n,\quad\dim\R[x]_{\le d}=d+1\] \[\dim\M_{m,n}(\R)=mn,\quad\dim\{\underline0\}=0\]</div>
<div data-s="2"><p>In \(\R^3\) scegli quanti vettori prendere e guarda che cosa può succedere:</p><div class="cursori"><label><span>vettori</span> <input type="range" data-st="k" min="0" max="6" step="1"><output data-out="k"></output></label></div></div>
<div class="uscita" data-s="2" data-out="frase"></div>
<div class="box ricorda" data-s="3"><span class="tag">Metà del lavoro gratis</span>Se \(\dim V=n\) e hai <b>esattamente</b> \(n\) vettori, basta controllare una cosa sola: se sono indipendenti generano, se generano sono indipendenti.</div>
<div class="box ricorda" data-s="4"><span class="tag">Sottospazi</span>Se \(U\le V\) allora \(\dim U\le\dim V\). E se le dimensioni sono <b>uguali</b>, \(U=V\): una base di \(U\) sono già \(n\) vettori indipendenti di \(V\). Per dimostrare \(U=W\) basta quindi un’inclusione e \(\dim U=\dim W\).</div>`,
      uscite: st => ({ frase: (['Nessun vettore: genera solo {0}.', 'Un vettore: può essere indipendente, ma genera al massimo una retta.', 'Due vettori: possono essere indipendenti, ma non generano mai R³.', 'Tre vettori: qui si incontrano. Se sono indipendenti generano, e sono una base.'][st.k]) || `${st.k} vettori: possono generare R³, ma sono sicuramente dipendenti.` }),
      disegna(P, st) {
        const X = k => 2 + 2 * k, al = P(0), q = P(2), y = 5.4; rett(X(0) - .5, 9.3, X(3) - X(0) + 1, 1.5, C.dato, { al, pieno: .2, r: .25 }); scritta('possono essere indipendenti', [X(1.5), 10.05], C.dato, { ui: true, size: 20, al }); rett(X(3) - .5, 7.2, X(6) - X(3) + 1, 1.5, C.due, { al, pieno: .2, r: .25 }); scritta('possono generare R^3', [X(4.5), 7.95], C.due, { ui: true, size: 20, al });
        seg([X(0) - .5, y], [X(6) + .5, y], C.muted, { al, w: 1.6 }); for (let k = 0; k <= 6; k++) { seg([X(k), y - .15], [X(k), y + .15], C.muted, { al }); scritta(String(k), [X(k), y - .65], k === 3 ? C.base : C.muted, { ui: true, size: 23, al }); } rett(X(3) - .5, 4.2, 1, 6.6, C.base, { al, pieno: .1, r: .2 }); scritta('dim = 3: base', [X(3), 11.45], C.base, { ui: true, size: 21, al });
        const col = st.k === 3 ? C.base : st.k < 3 ? C.dato : C.due; punto([X(st.k), y], col, { al: q, r: 9 }); for (let i = 0; i < st.k; i++) { const x = 8 + (i - (st.k - 1) / 2) * 1.5; freccia([x - .35, 1.6], [x + .35, 3], col, { al: q, w: 3.4 }); }
      }
    },

/* 11 */ {
      id: 'estrarre', titolo: 'Estrarre una base: togliere',
      html: String.raw`
<p data-s="0">\(U=\langle\base{v_1},\base{v_2},\due{v_3},\base{u}\rangle\) con i vettori di prima. Quattro generatori in \(\R^3\) sono troppi: quali tengo? Li metto <b>in colonna</b>.</p>
<p data-s="1">Seconda meno prima.</p>
<p data-s="2">Terza meno seconda. I pivot sono nelle colonne \(1\), \(2\) e \(4\).</p>
<p data-s="3">Tengo i vettori <b>di partenza</b> che stanno in quelle colonne: \[\{\base{v_1},\base{v_2},\base{u}\}\quad\text{è una base di }U\] Sono tre, quindi \(\dim U=3\) e \(U=\R^3\).</p>
<div class="box spiega" data-s="4"><span class="tag">Perché funziona</span>Gauss non cambia le soluzioni di \(A\underline\lambda=\underline0\), cioè le <b>relazioni</b> fra le colonne. Dopo la riduzione si vede che la terza è la somma delle prime due, quindi lo era anche prima.</div>
<div class="box ricorda" data-s="5"><span class="tag">E con i vettori in riga?</span>Va bene lo stesso, se ti serve solo una base di \(U\): le <b>righe non nulle</b> della matrice ridotta generano ancora \(U\) e sono indipendenti. Sono però vettori nuovi, non un sottoinsieme di quelli dati.</div>`,
      disegna(P) {
        const S = [{ M: T([v1, v2, v3, u]) }, { M: [[1, 0, 1, 1], [0, 1, 1, 0], [0, 1, 1, 1]], op: ['', 'II − I', ''], pivot: [[0, 0]] }, { M: [[1, 0, 1, 1], [0, 1, 1, 0], [0, 0, 0, 1]], op: ['', '', 'III − II'], pivot: [[0, 0], [1, 1], [2, 3]] }], k = P(3), cl = j => j === 2 ? C.due : C.base;
        const Q = riduzione({ stati: S, P, p: [6.6, 9.4], size: 36, cw: 1.75, rh: 1.4, al: P(0), col: (i, j) => cl(j) }); ['v_1', 'v_2', 'v_3', 'u'].forEach((t, j) => scritta(t, [Q.cella(0, j)[0], Q.y1 + .7], cl(j), { size: 28, al: P(0) }));
        const R = matrice(T([v1, v2, v3, u]), [6.6, 3.3], { size: 36, cw: 1.75, rh: 1.4, al: k, vis: (i, j) => j === 2 ? .25 : 1, col: (i, j) => cl(j), evid: (i, j) => j === 2 ? null : C.base }); [0, 1, 3].forEach(j => freccia([Q.cella(0, j)[0], Q.y0 - .25], [Q.cella(0, j)[0], R.y1 + .3], C.base, { al: k, w: 2.4 })); testo('matrice di partenza', [12.8, 3.3], C.muted, { ui: true, size: 19, al: k }); testo('ridotta', [12.8, 9.4], C.muted, { ui: true, size: 19, al: k });
      }
    },

/* 12 */ {
      id: 'completare', titolo: 'Completare una base: aggiungere',
      html: String.raw`
<p data-s="0">In \(\R^4\) ho \(\base{a_1}=${vec(k1)}\) e \(\base{a_2}=${vec(k2)}\), indipendenti. Ne servono altri due per una base. Lo scambio garantisce che si possono prendere fra gli \(e_i\) della canonica. Ma quali? Metto i vettori <b>in riga</b>.</p>
<p data-s="1">Tolgo la prima riga dalla seconda. I pivot sono nelle colonne \(1\) e \(3\).</p>
<p data-s="2">Mancano le colonne \(\due2\) e \(\due4\): aggiungo \(\due{e_2}\) ed \(\due{e_4}\).</p>
<p data-s="3">Rimessa in ordine, la matrice ha quattro scalini: le righe sono indipendenti e sono quattro, quindi una base di \(\R^4\). Al posto di \(a_2-a_1\) posso rimettere \(a_2\), perché con \(a_1\) lo span è lo stesso: \[\{\base{a_1},\base{a_2},\due{e_2},\due{e_4}\}\]</p>
<div class="box def" data-s="4"><span class="tag">Teorema di completamento</span>In uno spazio di dimensione \(n\), ogni insieme indipendente di \(r\) vettori si allarga a una base aggiungendone \(n-r\).</div>
<div class="box att" data-s="5"><span class="tag">Non uno a caso</span>Con \(e_1\) ed \(e_4\) andrebbe bene? Bisogna controllare: sì. Con \(e_3\) ed \(e_4\)? No, perché \(a_2-a_1=e_3+3e_4\) è già una loro combinazione. Il metodo dei pivot evita di andare a tentativi.</div>`,
      disegna(P) {
        const S = [{ M: [k1, k2] }, { M: [k1, kr], op: ['', 'II − I'], pivot: [[0, 0], [1, 2]] }], o = { size: 34, cw: 1.75, rh: 1.4 }, k = P(2), q = P(3);
        const Q = riduzione({ stati: S, P, ...o, p: [6.6, 11], al: P(0), col: () => C.base }); ['a_1', 'a_2'].forEach((t, i) => scritta(t, [Q.x0 - .7, Q.riga(i)], C.base, { size: 26, al: P(0) * (1 - P(1)), align: 'right' })); [1, 3].forEach(j => testo('manca', [Q.cella(0, j)[0], Q.y0 - .55], C.due, { ui: true, size: 18, al: k }));
        const y1 = 7.2, rh = 1.4, y = i => y1 - rh * (i + .5), righe = [[k1, 0, 0], [kr, 1, 2], [[0, 1, 0, 0], 2, 1], [[0, 0, 0, 1], 3, 3]], R = matrice(Array(4).fill(['', '', '', '']), [6.6, y1 - 2 * rh], { ...o, al: k });
        righe.forEach(([r, da, a], n) => { const Y = y(mix(da, a, q)), col = n < 2 ? C.base : C.due; r.forEach((x, j) => { if (j === a && q > .5) rett(R.cella(0, j)[0] - .8, Y - .62, 1.6, 1.24, col, { al: k * q, pieno: .22, bordo: false, r: .12 }); scritta(num(x), [R.cella(0, j)[0], Y], col, { size: 34, al: k, dritto: true, alone: false }); }); scritta(['a_1', 'a_2 − a_1', 'e_2', 'e_4'][n], [R.x1 + .7, Y], col, { size: 27, al: k, align: 'left' }); });
      }
    },

/* 13 */ {
      id: 'rango', titolo: 'Rango: righe e colonne contano uguale',
      html: String.raw`
<p data-s="0">Una matrice si può leggere per righe o per colonne. Quante <b>righe</b> indipendenti ha? E quante <b>colonne</b>? Le righe qui stanno in \(\R^4\), le colonne in \(\R^3\): non c’è motivo di aspettarsi lo stesso numero.</p>
<p data-s="1">Riduco: seconda meno prima.</p>
<p data-s="2">Terza meno seconda. Ora si legge tutto.</p>
<p data-s="3"><b>Righe</b>: le due non nulle sono indipendenti, perché ognuna ha un pivot dove l’altra ha zero. Quindi \(2\).</p>
<p data-s="4"><b>Colonne</b>: quelle dei pivot sono \(e_1\) ed \(e_2\), e le altre sono loro combinazioni. Di nuovo \(2\). Entrambi contano i <b>pivot</b>.</p>
<div class="box spiega" data-s="5"><span class="tag">Ma vale per la matrice di partenza?</span><b>Righe</b>: ogni operazione produce combinazioni delle righe vecchie, e si può disfare. Lo span delle righe resta <b>lo stesso</b>.<br><b>Colonne</b>: le soluzioni di \(A\underline\lambda=\underline0\) non cambiano, cioè non cambiano le relazioni fra le colonne. Colonne indipendenti restano indipendenti, dipendenti restano dipendenti.</div>
<div class="box def" data-s="6"><span class="tag">Teorema del rango per righe e per colonne</span>Per ogni matrice il numero massimo di righe indipendenti è uguale a quello di colonne indipendenti. È il <b>rango</b> \(\mathrm{rg}(A)\), e si calcola contando i pivot. In particolare \(\mathrm{rg}(A)=\mathrm{rg}(A^T)\).</div>`,
      disegna(P) {
        const S = [{ M: A }, { M: [[1, 2, 0, 1], [0, 0, 1, 1], [0, 0, 1, 1]], op: ['', 'II − I', ''], pivot: [[0, 0]] }, { M: AR, op: ['', '', 'III − II'], pivot: P(3) > .5 ? [] : [[0, 0], [1, 2]] }], r = P(3) > .5 && P(4) < .5, k = P(4) > .5;
        const Q = riduzione({ stati: S, P, p: [7.3, 7.6], size: 42, cw: 2, rh: 1.8, al: P(0), evid: (i, j) => r && i < 2 ? C.dato : k && (j === 0 || j === 2) ? C.base : null }); [0, 1, 2, 3].forEach(j => scritta('c_' + (j + 1), [Q.cella(0, j)[0], Q.y1 + .8], k && j % 2 === 0 ? C.base : C.muted, { size: 28, al: P(0) }));
        testo('2 righe indipendenti', [7.3, Q.y0 - .95], C.dato, { ui: true, size: 24, al: P(3) * (1 - P(4)) }); testo('c_2 = 2c_1', [4.6, Q.y0 - .95], C.ink, { size: 28, al: P(4) }); testo('c_4 = c_1 + c_3', [10, Q.y0 - .95], C.ink, { size: 28, al: P(4) }); testo('2 colonne indipendenti', [7.3, Q.y0 - 2.2], C.base, { ui: true, size: 24, al: P(4) });
      }
    },

/* 14 */ {
      id: 'colonne', titolo: 'Attento: le colonne si spostano', ruota: VISTA, dur: { 1: 2.4 },
      html: String.raw`
<p data-s="0">Queste sono le quattro colonne della matrice di prima, disegnate in \(\R^3\). Stanno tutte su un piano: è lo <b>spazio delle colonne</b> \(\dato{\langle c_1,c_2,c_3,c_4\rangle}\).</p>
<p data-s="1">Riduco con Gauss: le colonne <b>si muovono</b>, e il piano con loro. Alla fine è il pavimento \(z=0\).</p>
<p data-s="2">Le relazioni invece viaggiano intatte: \(c_2\) è sempre il doppio di \(c_1\), e \(c_4\) è sempre \(c_1+c_3\). Per questo il <b>numero</b> si conserva, ma lo <b>spazio</b> no.</p>
<div class="box att" data-s="3"><span class="tag">L’errore da compito</span>“Trova una base dello spazio delle colonne.” I pivot dicono <b>quali</b> colonne prendere, ma vanno prese dalla matrice <b>di partenza</b>: \(${vec(v1)}\) e \(${vec(v2)}\), non \((1,0,0)\) e \((0,1,0)\).</div>
<div class="box ricorda" data-s="4"><span class="tag">Matrici quadrate</span>Se \(A\) è \(n\times n\), sono la stessa cosa: \(\mathrm{rg}(A)=n\); le colonne sono una base di \(\R^n\); le righe sono una base di \(\R^n\); \(A\) è invertibile.</div>`,
      disegna(P) {
        const g = spazio({ c: [7, 5.6], u: 1.85, L: 3.1 }), k = P(1), B = T(mix(A, AR, k)), n = ['c_1', 'c_2', 'c_3', 'c_4']; base3(g, P(0)); g.piano(O, [v1, v2], C.dato, { al: P(0) * (1 - .75 * k), l: 2.7, pieno: .1 }); if (k > .02) g.piano(O, [B[0], B[2]], C.errore, { al: clamp(k * 4) * .9, l: 2.7, pieno: .12 });
        [1, 3, 0, 2].forEach(j => g.freccia(B[j], j % 2 ? C.ink : C.base, { al: P(0), testo: n[j], w: j % 2 ? 2.6 : 4, dy: j === 0 ? -16 : 6, dx: j === 0 ? -18 : j === 1 ? 6 : 4 })); g.freccia(B[2], C.base, { da: B[0], al: P(2), dash: [5, 5], w: 2 }); g.freccia(B[0], C.base, { da: B[2], al: P(2), dash: [5, 5], w: 2 });
        didascalia(k > .5 ? 'dopo Gauss: un altro piano' : 'spazio delle colonne di A', P(0));
      }
    },

/* 15 */ {
      id: 'parametro', titolo: 'Esercizio svolto: rango con un parametro',
      html: String.raw`
<p data-s="0">Al variare di \(t\), qual è il rango? Le prime due colonne sono senza \(t\): prendo lì i pivot, così non divido mai per qualcosa che potrebbe essere zero.</p>
<p data-s="1">Azzero la prima colonna: seconda meno prima, terza meno due volte la prima.</p>
<p data-s="2">Terza meno seconda. Tutto si decide in \(\base{t-2}\). \[t\ne2:\ \mathrm{rg}=3\qquad t=2:\ \mathrm{rg}=2\]</p>
<p data-s="3">“Per \(t=2\) trova una base dello spazio delle colonne.” I pivot sono nelle colonne \(1\) e \(2\): prendo quelle di \(M_2\), cioè \(\base{${vec(m1)}}\) e \(\base{${vec(m2)}}\).</p>
<p data-s="4">“Per quali \(t\) il vettore \(\due v=${vec(vt)}\) è nello spazio delle colonne?” Se \(t\ne2\) il rango è \(3\): le colonne generano tutto \(\R^3\) e \(\due v\) c’è <b>di sicuro</b>. Per \(t=2\) controllo a mano: \(\due v=c_1+2c_2\), quindi c’è. Risposta: per tutti i \(t\).</p>
<p data-s="5">Con \((0,0,1)\) invece, per \(t=2\) la stessa riduzione dà nell’ultima riga \(0=1\): sta nello spazio delle colonne solo se \(t\ne2\).</p>
<div class="box esame" data-s="6"><span class="tag">Schema</span>Riduci, trova i valori speciali, poi separa <b>due casi</b>. Nel caso generico spesso non serve nessun conto, basta la dimensione. Nel caso speciale sostituisci il numero e rifai.</div>`,
      disegna(P) {
        const S = [{ M: [[1, 0, 't', 2], [1, 1, 't + 1', 3], [2, 1, '3t − 1', 't + 3']] }, { M: [[1, 0, 't', 2], [0, 1, 1, 1], [0, 1, 't − 1', 't − 1']], op: ['', 'II − I', 'III − 2·I'], pivot: [[0, 0]] }, { M: [[1, 0, 't', 2], [0, 1, 1, 1], [0, 0, 't − 2', 't − 2']], op: ['', '', 'III − II'], pivot: [[0, 0], [1, 1]] }];
        riduzione({ stati: S, P, p: [6.3, 10], size: 33, cw: [1.5, 1.5, 2.4, 2.4], rh: 1.5, al: P(0), nome: 'M_t', evid: (i, j, k) => k === 2 && P(2) > .9 && i === 2 && j > 1 ? C.base : null });
        const o = { size: 28, cw: 1.2, rh: 1.1 }, k = P(3); matrice(M2, [4.9, 3.6], { ...o, al: k, nome: 'M_2 =', evid: (i, j) => j < 2 ? C.base : null }); testo('base: le prime due colonne', [4.9, 1.2], C.base, { ui: true, size: 20, al: k });
        const q = P(4); matrice(vt.map(x => [x]), [10.6, 3.6], { ...o, al: q, nome: 'v =', col: () => C.due }); testo('= c_1 + 2c_2', [13.3, 3.6], C.due, { size: 26, al: q });
      }
    },

/* 16 */ {
      id: 'spanparam', titolo: 'Esercizio svolto: span con un parametro', stato: () => ({ h: 3 }),
      html: String.raw`
<p data-s="0">\(U_h=\langle\base u,\due{w_h}\rangle\le\R^4\) con \(\base u=${vec(p0)}\) e \(\due{w_h}=(2,\,h-3,\,4,\,h-1)\). Per quali \(h\) ha dimensione \(1\)? Muovi \(h\).</p>
<div class="cursori" data-s="0"><label><span>\(h\)</span> <input type="range" data-st="h" min="-1" max="3" step="1"><output data-out="h"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">Tolgo \(2\base u\) da \(\due{w_h}\). Resta \((h-1)\,s\) con \(s=${vec(z0)}\): è nullo solo per \(\base{h=1}\). Lì la dimensione è \(1\), altrimenti è \(2\).</p>
<p data-s="2">“Dimensione di \(U_0+U_2\)?” La somma è generata da \(u\), \(w_0\), \(w_2\). Sono tre vettori, ma combinazioni di \(u\) e \(s\): stanno nel piano \(\langle u,s\rangle\), quindi la risposta è \(\ris2\), non \(3\) e non \(4\).</p>
<p data-s="3">“Equazioni di \(U_0\)?” \(U_0=\langle u,s\rangle\) ha dimensione \(2\): servono \(4-2=2\) equazioni \(ax+by+cz+dt=0\) vere su \(u\) e su \(s\). \[a-b+2c=0,\qquad b+d=0\] Con \(b=1,c=0\) e poi \(b=0,c=1\): \[x+y-t=0,\qquad-2x+z=0\]</p>
<div class="box ricorda" data-s="4"><span class="tag">Il trucco da vedere</span>Nella riduzione isola il pezzo che dipende da \(h\): \(w_h=2u+(h-1)s\). Da lì si risponde a tutto. Il metodo per le equazioni è spiegato con calma nella lezione sulla somma.</div>`,
      uscite: st => { const w = wh(st.h), d = rg([p0, w]); return { m: String.raw`\due{w_{${st.h}}}=${vec(w)},\quad\dim U_{${st.h}}=\ris{${d}}` }; },
      disegna(P, st) {
        const S = [{ M: [[1, -1, 2, 0], [2, 'h − 3', 4, 'h − 1']] }, { M: [[1, -1, 2, 0], [0, 'h − 1', 0, 'h − 1']], op: ['', 'II − 2·I'] }]; riduzione({ stati: S, P, p: [6.9, 11.6], size: 31, cw: [1.4, 2.2, 1.4, 2.2], rh: 1.35, al: P(0), evid: (i, j, k) => k && P(1) > .9 && i === 1 && j % 2 ? C.base : null, col: i => i ? C.due : C.base }); scritta('u', [2.7, 12.28], C.base, { size: 26, al: P(0), align: 'right' }); scritta(P(1) > .5 ? 'w_h − 2u' : 'w_h', [2.7, 10.92], C.due, { size: 26, al: P(0) * Math.abs(2 * P(1) - 1), align: 'right' });
        const g = piano({ in: [.4, .5, 15.2, 9], u: 1.75, c: [1.2, .3] }), al = P(0), w = [2, st.h - 1]; g.fondo({ al, nomi: ['u', 's'] }); if (st.h !== 1) g.poligono([[g.lim[0], g.lim[2]], [g.lim[1], g.lim[2]], [g.lim[1], g.lim[3]], [g.lim[0], g.lim[3]]], C.ris, { al, pieno: .1, bordo: false }); else g.retta([0, 0], [1, 0], C.ris, { al, w: 6 });
        g.retta([2, 0], [0, 1], C.due, { al: al * .5, dash: [4, 6], w: 1.6 }); g.freccia([1, 0], C.base, { al, testo: 'u', w: 4, dy: 22, dx: -16 }); g.freccia(w, C.due, { al, testo: 'w_h', w: 4, dx: 26 }); g.freccia([0, 1], C.ink, { al: P(1), testo: 's', w: 3, dx: -20, dy: 14 });
        const q = P(2); [[0, 'w_0'], [2, 'w_2']].forEach(([h, t]) => g.punto([2, h - 1], C.due, { al: q, testo: st.h === h ? '' : t, dx: 26, dy: 0 }));
      }
    },

/* 17 */ {
      id: 'laboratorio', titolo: 'Laboratorio: costruisci una base', ruota: VISTA, stato: () => ({ x: 1, y: 2, z: 1 }),
      html: String.raw`
<p data-s="0">\(\base{v_1}=${vec(v1)}\) e \(\base{v_2}=${vec(v2)}\) sono fissi. Il terzo lo scegli tu. Ruota la scena per vedere se esce dal piano.</p>
<div class="cursori" data-s="0"><label><span>\(x\)</span> <input type="range" data-st="x" min="-2" max="2" step="1"><output data-out="x"></output></label><label><span>\(y\)</span> <input type="range" data-st="y" min="-2" max="2" step="1"><output data-out="y"></output></label><label><span>\(z\)</span> <input type="range" data-st="z" min="-2" max="2" step="1"><output data-out="z"></output></label></div>
<div class="uscita" data-s="0" data-out="frase"></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<div data-s="1"><p>Prova a:</p><ol>
<li>trovare altri tre vettori che <b>non</b> vanno bene. Che cosa hanno in comune \(x,y,z\)? (Soddisfano \(x-y+z=0\).)</li>
<li>mettere \((0,0,1)\), poi \((0,0,2)\): la terza coordinata di \(\ris w\) si dimezza. Perché?</li>
<li>mettere \(\underline0\): con il vettore nullo sono sempre dipendenti.</li></ol></div>
<div class="box ricorda" data-s="2"><span class="tag">Quasi sempre va bene</span>I terzi vettori “cattivi” sono solo quelli di un piano. Se lo scegli a caso ottieni quasi sicuramente una base: le basi sono infinite, ma tutte di tre vettori.</div>`,
      uscite: st => { const t = [st.x, st.y, st.z], B = T([v1, v2, t]), D = det(B); if (!D) { const k = G.risolvi(T([v1, v2]), t); return { frase: `Rango 2: dipendenti. Terzo = ${k.every(x => !x) ? 'vettore nullo' : comb(k, ['v₁', 'v₂'])}.`, m: String.raw`\ris w=${vec(w2)}\ \text{non ha coordinate}` }; } return { frase: 'Rango 3: è una base di R³.', m: String.raw`\ris w=${vec(w2)}\ \to\ \base{${vec(G.risolvi(B, w2))}}` }; },
      disegna(P, st) {
        const g = spazio({ c: [7, 5.9], u: 1.8, L: 3.1 }), al = P(0), t = [st.x, st.y, st.z], ok = det(T([v1, v2, t])) !== 0; base3(g, al); g.piano(O, [v1, v2], C.dato, { al, l: 2.7 }); g.freccia(v1, C.base, { al, testo: 'v_1', dy: 10 }); g.freccia(v2, C.base, { al, testo: 'v_2' });
        const s = t[0] - t[1] + t[2], f = som(t, nn, -s / 3); if (s) { g.seg(t, f, C.muted, { al, dash: [3, 5] }); g.punto(f, C.dato, { al, r: 3.5 }); } g.freccia(t, ok ? C.base : C.errore, { al, testo: 'terzo', w: 4.4, dx: 14 }); g.punto(w2, C.ris, { al, r: 7, testo: 'w', dy: 20 }); didascalia(ok ? 'base: il terzo esce dal piano' : 'non è una base: il terzo è nel piano', al);
      }
    },

/* 18 */ {
      id: 'passi', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0">Quasi tutto si fa con <b>una</b> riduzione. Cambia solo che cosa metti nella matrice e che cosa leggi.</p>
<p data-s="1"><b>1. Indipendenti? Base?</b> Vettori in colonna: un pivot in ogni colonna. Per una base di \(\R^n\) devono anche essere \(n\).</p>
<p data-s="2"><b>2. Dimensione e base di uno span.</b> \(\dim=\) numero di pivot. In colonna: tieni i vettori di partenza delle colonne pivot. In riga: tieni le righe non nulle.</p>
<p data-s="3"><b>3. Coordinate.</b> Base in colonna, vettore dopo la barra, riduci fino a \(I\).</p>
<p data-s="4"><b>4. Parametro.</b> Pivot dove il parametro non c’è. Valori speciali, poi due casi.</p>
<div class="box esame" data-s="5"><span class="tag">Da saper scrivere</span>Definizione di base, unicità delle coordinate, teorema dello scambio con il lemma. Sono dimostrazioni corte, e si chiedono spesso.</div>`,
      disegna(P) {
        const r = (k, y, t, s, fn) => { const al = P(k); punto([1.2, y], C.base, { al, r: 15 }); scritta(String(k), [1.2, y], C.fondo, { ui: true, size: 22, al, alone: false }); testo(t, [2.1, y + .35], C.ink, { ui: true, size: 21, al, align: 'left' }); testo(s, [2.1, y - .45], C.muted, { ui: true, size: 18, al, align: 'left' }); fn(al); }, o = { size: 23, cw: 1.05, rh: .85 };
        r(1, 12, 'indipendenti?', 'un pivot per colonna', al => matrice([[1, 0, 1], [0, 1, 0], [0, 0, 1]], [12.6, 12], { ...o, al, col: () => C.base, evid: (i, j) => i === j ? C.base : null }));
        r(2, 9, 'base di uno span', 'le colonne con pivot', al => matrice([[1, 0, 1, 1], [0, 1, 1, 0], [0, 0, 0, 1]], [12.6, 9], { ...o, al, col: (i, j) => j === 2 ? C.due : C.base, evid: (i, j) => (i === j && i < 2) || (i === 2 && j === 3) ? C.base : null }));
        r(3, 6, 'coordinate', 'riduco fino a I', al => matrice([[1, 0, 0, 3], [0, 1, 0, 1], [0, 0, 1, -1]], [12.6, 6], { ...o, al, barra: 3, col: (i, j) => j > 2 ? C.ris : C.base })); r(4, 3, 'parametro', 'due casi', al => { testo('t ≠ 2:  rango 3', [12.6, 3.45], C.ris, { ui: true, size: 22, al }); testo('t = 2:  rango 2', [12.6, 2.45], C.base, { ui: true, size: 22, al }); });
      }
    },

/* 19 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> Sai che \(2v_1+0v_2-v_3=\underline0\). Che cosa puoi dire?</p>
<button data-r="no">Sono indipendenti, perché un coefficiente è \(0\)</button><button data-r="no">Sono dipendenti, quindi \(v_2\) è combinazione degli altri due</button><button data-r="si">Sono dipendenti, e posso togliere \(v_3\) senza cambiare lo span</button></div>
<p data-s="1">Basta un coefficiente non nullo per essere dipendenti. \(v_3=2v_1\) si può togliere. Di \(v_2\) non si sa niente: ha coefficiente zero, quindi non si ricava.</p>
<div class="domanda" data-s="1"><p><b>2.</b> Cinque vettori generano \(\R^4\).</p>
<button data-r="no">Sono una base</button><button data-r="si">Sono dipendenti, e quattro di loro sono una base</button><button data-r="no">Potrebbero essere indipendenti</button></div>
<p data-s="2">In \(\R^4\) al massimo quattro vettori sono indipendenti. Da un insieme di generatori si estrae sempre una base, che qui ha quattro elementi.</p>
<div class="domanda" data-s="2"><p><b>3.</b> Una matrice \(3\times5\) ha rango \(3\). Allora…</p>
<button data-r="si">le colonne generano \(\R^3\)</button><button data-r="no">le colonne sono indipendenti</button><button data-r="no">le righe sono dipendenti</button></div>
<p data-s="3">Tre pivot: uno per riga, quindi le tre righe sono indipendenti. Le colonne sono cinque vettori di \(\R^3\): dipendenti, ma il loro span ha dimensione \(3\).</p>
<div class="domanda" data-s="3"><p><b>4.</b> \(v\) ha coordinate \((2,1)\) nella base \(\big((1,1),(1,-1)\big)\). Chi è \(v\)?</p>
<button data-r="si">\((3,1)\)</button><button data-r="no">\((2,1)\)</button><button data-r="no">\((\tfrac32,\tfrac12)\)</button></div>
<p data-s="4">\(2(1,1)+1(1,-1)=(3,1)\). La terza risposta fa il viaggio opposto: sono le coordinate di \((2,1)\) in quella base.</p>`,
      disegna(P) {
        const fase = P(3) > .5 ? 3 : P(2) > .5 ? 2 : P(1) > .5 ? 1 : 0;
        if (fase === 0) { const g = piano({ u: 1.7, c: [.8, .8] }), al = P(0); g.fondo({ al }); g.freccia([3, 1.5], C.due, { al: al * mix(1, .35, P(1)), testo: 'v_3 = 2v_1', dy: -10 }); g.freccia([1.5, .75], C.base, { al, testo: 'v_1', dy: 20, dx: -6, w: 4.4 }); g.freccia([-1, 2], C.base, { al, testo: 'v_2' }); }
        if (fase === 1) { const al = clamp(P(1) * 2 - 1), k = P(2); for (let i = 0; i < 5; i++) { const x = 2.4 + 2.8 * i, l = i === 4 ? mix(1, .25, k) : 1; rett(x - 1.05, 6.6, 2.1, 1.9, i === 4 && k > .5 ? C.errore : C.base, { al: al * l, pieno: .16, r: .3 }); testo('v_' + (i + 1), [x, 7.55], C.base, { size: 32, al: al * l }); } testo('5 vettori in uno spazio di dimensione 4', [8, 10.2], C.ink, { ui: true, size: 22, al }); graffa(1.4, 11.8, 5.9, C.ris, { al: k, verso: -1, testo: 'una base (scelti bene)', ui: true, size: 21, colTesto: C.ris }); }
        if (fase === 2) { const al = clamp(P(2) * 2 - 1); const Q = matrice([[1, '·', 0, '·', 0], [0, 0, 1, '·', 0], [0, 0, 0, 0, 1]], [8, 7.6], { size: 38, cw: 1.8, rh: 1.6, al, col: () => C.dato, evid: (i, j) => j === 2 * i ? C.base : null }); testo('3 righe, 5 colonne, 3 pivot', [8, Q.y0 - 1], C.base, { ui: true, size: 23, al }); }
        if (fase === 3) { const al = clamp(P(3) * 2 - 1), k = P(4), g = piano({ u: 1.8, c: [1.6, .6] }); g.fondo({ al }); g.griglia([[1, 1], [1, -1]], { al: al * .8, col: C.base }); g.freccia([1, 1], C.base, { al, testo: 'b_1', w: 4, dx: -14 }); g.freccia([1, -1], C.base, { al, testo: 'b_2', w: 4 }); g.freccia([2, 2], C.base, { al: k, dash: [7, 6], w: 2.4 }); g.freccia([1, -1], C.base, { da: [2, 2], al: k, dash: [7, 6], w: 2.4 }); g.freccia([3, 1], C.ris, { al: k, testo: 'v = (3, 1)', w: 4, dy: 18 }); }
      }
    },

/* 20 */ {
      id: 'fine', titolo: 'In tre righe', ruota: VISTA,
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Indipendenti: solo la combinazione con tutti zeri dà \(\underline0\). Con Gauss: un pivot in ogni colonna.</li>
<li>Base: genera ed è indipendente, quindi coordinate uniche. Per lo scambio tutte le basi hanno lo stesso numero di vettori, la dimensione.</li>
<li>Rango: il numero di pivot. Conta insieme le righe e le colonne indipendenti. Con un parametro, separa i casi.</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="spa-coordinate,spa-span-parametro,sis-rango"></div>`,
      disegna(P, st, t) {
        const al = P(0), k = (1 - Math.cos(t * .7)) / 2, f = mix(piede, u, k); base3(s3, al); pianoW(al); s3.freccia(v1, C.base, { al, testo: 'v_1', dy: 8 }); s3.freccia(v2, C.base, { al, testo: 'v_2' }); s3.seg(piede, f, C.muted, { al, dash: [3, 5] }); s3.punto(piede, C.dato, { al, r: 3.5 }); s3.freccia(f, C.ris, { al, w: 4.4 });
      }, vivo: true
    }
    ]
  });
  /* base del lemma di sostituzione, in colonna */
  const BU = [[2, -1], [1, 1]], SOST = piano({ u: 1.3, c: [.3, .8] });
}
