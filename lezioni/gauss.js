/* Lezione: sistemi lineari e metodo di Gauss (capitoli 3, 4, 5, 6 e fine del 23 degli appunti). */
{
  const { C, mix, sp, clamp, num, seg, spezzata, rett, punto, cerchio, freccia, testo, scritta, didascalia, formula, tabella, piano, spazio, matrice, riduzione, aggancia, som, per, sca } = M;
  const { pm, col, vec, fr, txt, mul, T, det, rg, risolvi, cross } = G;

  /* esempio guida: x+y+z=4, 2x+3y+z=7, x-y+2z=4, soluzione (1,1,2) */
  const A = [[1, 1, 1], [2, 3, 1], [1, -1, 2]], b = [4, 7, 4], AB = A.map((r, i) => [...r, b[i]]), S1 = [AB[0], som(AB[1], AB[0], -2), som(AB[2], AB[0], -1)], S2 = [S1[0], S1[1], som(S1[2], S1[1], 2)], X = risolvi(A, b);
  /* stessa famiglia: la terza equazione è x - y + t z = q; dopo Gauss resta (t-3) z = q-6 */
  const At = t => [[1, 1, 1], [2, 3, 1], [1, -1, t]], P0r = [5, -1, 0], dir = [-2, 1, 1], ret = s => som(P0r, dir, s), CEN = ret(2);
  /* quattro incognite, già a scalini */
  const Q4 = [[1, 2, 0, 1, 3], [0, 0, 1, 2, 1], [0, 0, 0, 0, 0]];
  const pl = piano({ u: 1.7, c: [1.9, 1.3] }), meno = s => String(s).replace(/-/g, '−'), virg = (x, d = 1) => num(x, d).replace(/\.0+$/, '').replace('.', ','), cp = [C.dato, C.due, C.base], ROM = ['I', 'II', 'III'];
  /* retta a x + b y = c nel piano g */
  const retta = (g, a, b1, c, colo, o) => { const n = a * a + b1 * b1; return g.retta([a * c / n, b1 * c / n], [-b1, a], colo, { w: 3, ...o }); };
  /* spazio con l'origine spostata: tutto è disegnato rispetto al punto K, che sta al centro della scena */
  const scena3 = (K, o) => {
    const g = spazio(o), f = v => som(v, K, -1), vicino = (n, c) => som(K, n, (c - sca(n, K)) / sca(n, n));
    return { g, f,
      assi: al => { const Z = f([0, 0, 0]); [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e, i) => { g.freccia(per(o.assi || 2, e), C.muted, { da: Z, al: al * .8, w: 1.6, punta: 9 }); testo('xyz'[i], g.p(som(Z, e, (o.assi || 2) * 1.12)), C.muted, { size: 18, al }); }); },
      piano: (n, c, colo, q) => g.piano(f(vicino(n, c)), { n }, colo, { l: o.l || 2.4, pieno: .13, ...q }),
      comune: (n1, c1, n2, c2, colo, q) => { const d = cross(n1, n2), p = risolvi([n1, n2, d], [c1, c2, sca(d, K)]); return g.retta(f(p), d, colo, { l: o.l || 2.4, ...q }); },
      punto: (v, colo, q) => g.punto(f(v), colo, q) };
  };

  LEZIONE({
    id: 'gauss', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Che cosa vuol dire risolvere un sistema', dur: { 1: 1.5 },
      html: String.raw`
<p class="lead" data-s="0">\[\begin{cases}\dato{x+y=3}\\\due{x-y=1}\end{cases}\] La prima equazione, da sola, ha infinite soluzioni: \((3,0)\), \((2,1)\), \((0,3)\)… Messe insieme formano una <b>retta</b>.</p>
<p data-s="1">Anche la seconda è una retta. Una soluzione del sistema deve verificare <b>tutte e due</b> le equazioni: è un punto che sta su entrambe.</p>
<p data-s="2">Il punto è \(\ris{(2,1)}\): \(2+1=3\) e \(2-1=1\). È <b>una</b> soluzione, non due: una coppia ordinata, prima \(x\) poi \(y\).</p>
<div data-s="3"><p>Disegnare va bene con due incognite. Per averne tre, quattro o dieci serve un metodo che lavori solo sui numeri. Alla fine saprai:</p><ul>
<li>ridurre un sistema a <b>scalini</b> e risolverlo dal basso;</li>
<li>dire subito se le soluzioni sono <b>nessuna, una o infinite</b>;</li>
<li>scrivere le infinite soluzioni con i <b>parametri</b>;</li>
<li>studiare un sistema che contiene una lettera \(t\), l’esercizio che capita più spesso.</li></ul></div>`,
      disegna(P) {
        const al = P(0); pl.fondo({ al, numeri: 1 }); retta(pl, 1, 1, 3, C.dato, { al }); testo('x + y = 3', pl.p([3.5, -1.75]), C.dato, { al, size: 23 }); [[3, 0], [0, 3], [4, -1]].forEach(p => pl.punto(p, C.dato, { al: al * (1 - P(1)), r: 6 })); retta(pl, 1, -1, 1, C.due, { al: P(1) }); testo('x − y = 1', pl.p([3.6, 4.2]), C.due, { al: P(1), size: 23 });
        pl.punto([2, 1], P(2) > .5 ? C.ris : C.dato, { al: P(2) > .5 ? P(2) : al * (1 - P(2)), r: P(2) > .5 ? 9 : 6, testo: P(2) > .5 ? '(2, 1)' : '', dx: 48, dy: 0 });
      }
    },

/* 2 */ {
      id: 'casi', titolo: 'Nessuna, una, infinite', stato: () => ({ a: -1, c: 1 }),
      html: String.raw`
<p data-s="0">Due rette nel piano possono stare in tre modi. Tengo ferma \(\dato{x+y=3}\) e cambio i numeri dell’altra.</p>
<div class="cursori" data-s="0"><label><span>\(a\)</span> <input type="range" data-st="a" min="-2" max="2" step="0.5"><output data-out="aa"></output></label><label><span>\(c\)</span> <input type="range" data-st="c" min="-1" max="5" step="0.5"><output data-out="cc"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1">Con \(a\ne1\) le rette hanno direzioni diverse e si tagliano sempre: <b>una</b> soluzione, qualunque sia \(c\).</p>
<p data-s="2">Metti \(a=1\): ora sono parallele. Se \(c\ne3\) <b>nessuna</b> soluzione; se \(c=3\) le due equazioni dicono la stessa cosa e le soluzioni sono <b>infinite</b>.</p>
<div class="box ricorda" data-s="3"><span class="tag">Sempre tre casi</span>Con i numeri reali un sistema lineare ha nessuna, una o infinite soluzioni: due, tre o dieci sono impossibili, con qualunque numero di incognite. Nota anche i ruoli: i <b>coefficienti</b> decidono se la soluzione è una sola, i <b>termini noti</b> contano solo quando non lo è.</div>`,
      uscite: st => { const u = st.a === 1; return { aa: virg(st.a), cc: virg(st.c), m: String.raw`\begin{cases}\dato{x+y=3}\\\due{${G.eq([1, st.a, st.c], ['x', 'y'])}}\end{cases}`, frase: u ? st.c === 3 ? 'Stessa retta: infinite soluzioni.' : 'Rette parallele: nessuna soluzione.' : 'Un punto in comune: una soluzione.' }; },
      disegna(P, st) {
        const al = P(0), u = st.a === 1, y = u ? 0 : (3 - st.c) / (1 - st.a), p = [3 - y, y]; pl.fondo({ al }); retta(pl, 1, 1, 3, C.dato, { al, w: u && st.c === 3 ? 8 : 3 }); retta(pl, 1, st.a, st.c, C.due, { al, dash: u && st.c === 3 ? [10, 9] : null });
        if (!u) { if (pl.vede(p)) pl.punto(p, C.ris, { al, r: 9 }); else testo('si incontrano fuori dal disegno', [8, 1.3], C.ris, { ui: true, size: 20, al }); } didascalia(u ? st.c === 3 ? 'infinite soluzioni' : 'nessuna soluzione' : 'una soluzione', al);
      }
    },

/* 3 */ {
      id: 'piani', titolo: 'Con tre incognite: piani', ruota: { yaw: 1.9, pitch: .2 }, dur: { 1: 1.6, 2: 1.6 },
      html: String.raw`
<p data-s="0">Con tre incognite ogni equazione è un <b>piano</b> nello spazio. Questo è \[\dato{\mathrm I:\;x+y+z=4}\] Trascina la scena per girarla.</p>
<p data-s="1">Aggiungo \(\due{\mathrm{II}:\;2x+3y+z=7}\). I punti comuni a due piani formano una <b>retta</b>: un’equazione in più, di solito, toglie una libertà.</p>
<p data-s="2">Con \(\base{\mathrm{III}:\;x-y+2z=4}\) la retta viene tagliata in un <b>punto</b>: \[\ris{(x,y,z)=${vec(X)}}\] Controllo nella terza: \(1-1+2\cdot2=4\).</p>
<div class="box spiega" data-s="3"><span class="tag">L’esempio guida</span>Useremo questo sistema per tutta la lezione. L’idea di Gauss: sostituire i tre piani con altri tre <b>che passano per lo stesso punto</b>, ma scritti in modo che la soluzione si legga subito.</div>`,
      disegna(P) {
        const s = scena3(X, { c: [8, 7], u: 1.75, l: 2.5, assi: 1.6 }), al = P(0); s.assi(al * .9); s.piano(A[0], 4, C.dato, { al, testo: 'I', dove: [-.85, .85] }); s.piano(A[1], 7, C.due, { al: P(1), testo: 'II', dove: [.85, -.85] }); s.piano(A[2], 4, C.base, { al: P(2), testo: 'III', dove: [.85, .85] });
        s.comune(A[0], 4, A[1], 7, C.ink, { al: P(1), w: 3.4 }); s.comune(A[0], 4, A[2], 4, C.ink, { al: P(2) * .55, w: 1.8 }); s.comune(A[1], 7, A[2], 4, C.ink, { al: P(2) * .55, w: 1.8 }); s.punto(X, C.ris, { al: P(2), r: 9, testo: '(1, 1, 2)', dx: 52, dy: 20 });
      }
    },

/* 4 */ {
      id: 'matrice', titolo: 'Dal sistema alla matrice', dur: { 1: 2 },
      html: String.raw`
<p data-s="0">Nel sistema le lettere \(x,y,z\) fanno solo da <b>segnaposto</b>: l’informazione è nei numeri, a patto di sapere a quale incognita appartengono.</p>
<p data-s="1">Allora tolgo le lettere e tengo le posizioni. Ogni <b>riga</b> è un’equazione, ogni <b>colonna</b> un’incognita.</p>
<p data-s="2">A sinistra della barra c’è la matrice dei coefficienti \(\dato A\), a destra la colonna dei termini noti \(\ris{\underline b}\). Insieme formano la <b>matrice completa</b> \((\dato A\mid\ris{\underline b})\), e il sistema si scrive in breve \[\dato A\,\underline x=\ris{\underline b}\]</p>
<div class="box att" data-s="3"><span class="tag">Prima di copiare i numeri</span><ul>
<li>le incognite nello <b>stesso ordine</b> in tutte le equazioni;</li>
<li>se un’incognita manca, al suo posto va uno \(0\);</li>
<li>i termini noti tutti a destra dell’uguale, con il segno giusto.</li></ul></div>`,
      disegna(P) {
        const k = P(1), al = P(0), x0 = [2.2, 5.6, 9, 13], x1 = [4, 6.6, 9.2, 12], xs = x0.map((x, i) => mix(x, x1[i], k)), y = i => 9.6 - 2.3 * i, f = al * (1 - clamp(P.lin(1) * 2.2)), b2 = P(2);
        if (b2 > .01) { rett(x1[0] - 1, y(2) - .95, 7.2, 6.5, C.dato, { al: b2, pieno: .1, bordo: false, r: .2 }); rett(x1[3] - .95, y(2) - .95, 1.9, 6.5, C.ris, { al: b2, pieno: .12, bordo: false, r: .2 }); testo('A', [x1[1], 12], C.dato, { size: 32, al: b2 }); testo('b', [x1[3], 12], C.ris, { size: 32, al: b2 }); }
        AB.forEach((r, i) => { r.forEach((v, j) => { scritta(meno(v), [xs[j] - (v < 0 ? .1 : 0), y(i)], j === 3 ? C.ris : C.dato, { size: 42, dritto: true, al, alone: false }); if (j < 3) scritta('xyz'[j], [x0[j] + .85, y(i)], C.muted, { size: 40, al: f, alone: false }); if (j && j < 3 && v > 0) scritta('+', [x0[j] - 1.15, y(i)], C.muted, { size: 34, al: f, dritto: true, alone: false }); if (j === 3) scritta('=', [x0[3] - 1.6, y(i)], C.muted, { size: 38, al: f, dritto: true, alone: false }); }); testo(ROM[i], [1.7, y(i)], C.base, { size: 26, dritto: true, al: sp(P.lin(1), .6, 1) }); });
        const z = sp(P.lin(1), .5, 1); ['x', 'y', 'z'].forEach((t, j) => testo(t, [x1[j], 2.9], C.muted, { size: 28, al: z })); seg([10.7, y(2) - 1], [10.7, y(0) + 1], C.muted, { al: z, w: 1.6 }); [[2.75, 1], [13.25, -1]].forEach(([x, s]) => spezzata(Array.from({ length: 19 }, (_, i) => { const t = i / 18; return [x - s * 1.3 * t * (1 - t), y(2) - 1.1 + 6.8 * t]; }), C.ink, { al: z, w: 2 }));
      }
    },

/* 5 */ {
      id: 'mosse', titolo: 'Le tre mosse che non cambiano le soluzioni', stato: () => ({ k: 0 }),
      html: String.raw`
<p data-s="0">Alla seconda equazione sommo \(k\) volte la prima, e guardo la nuova retta \(\due{\mathrm{II}+k\,\mathrm I}\).</p>
<div class="cursori" data-s="0"><label><span>\(k\)</span> <input type="range" data-st="k" min="-2" max="2" step="0.5"><output data-out="kk"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1">La retta <b>gira</b>, ma passa sempre per \(\ris{(2,1)}\). È chiaro: se un punto verifica le due equazioni, verifica anche la loro somma. E sottraendo \(k\,\mathrm I\) torno indietro, quindi non si aggiunge nessuna soluzione.</p>
<p data-s="2">Con \(k=-1\) o \(k=1\) succede qualcosa di utile: un’incognita <b>sparisce</b> e la retta diventa parallela a un asse. La soluzione si legge. Gauss è tutto qui.</p>
<div class="box def" data-s="3"><span class="tag">Le tre mosse sulle righe</span><ol>
<li><b>scambiare</b> due righe;</li>
<li><b>moltiplicare</b> una riga per un numero <b>diverso da \(0\)</b>;</li>
<li><b>sommare</b> a una riga un multiplo di <b>un’altra</b>.</li></ol>Ognuna si può disfare: per questo il sistema nuovo ha <b>le stesse soluzioni</b>.</div>
<div class="box att" data-s="4"><span class="tag">Perché diverso da zero</span>Moltiplicando per \(0\) l’equazione diventa \(0=0\): si perde un’informazione e compaiono soluzioni false.</div>`,
      uscite: st => ({ kk: virg(st.k), m: String.raw`\due{\mathrm{II}${st.k ? (st.k < 0 ? '-' : '+') + (Math.abs(st.k) === 1 ? '' : fr(Math.abs(st.k))) + '\\,\\mathrm I' : ''}:\quad ${G.eq([1 + st.k, st.k - 1, 1 + 3 * st.k], ['x', 'y'])}}` }),
      disegna(P, st) {
        const al = P(0), k = st.k; pl.fondo({ al, numeri: 1 }); retta(pl, 1, 1, 3, C.dato, { al, testo: 'I', verso: -1, dx: 12, dy: 0 }); retta(pl, 1, -1, 1, C.due, { al: al * .4, dash: [6, 7], w: 1.8 }); retta(pl, 1 + k, k - 1, 1 + 3 * k, C.due, { al, w: 3.6 }); pl.punto([2, 1], C.ris, { al: Math.max(P(1), .4 * al), r: 9, testo: '(2, 1)', dx: 58, dy: 6 });
        if (Math.abs(k) === 1) testo(k > 0 ? 'x = 2' : 'y = 1', pl.p(k > 0 ? [2, 4.3] : [-1.4, 1]), C.due, { size: 28, al, dx: k > 0 ? 44 : 0, dy: k > 0 ? 0 : -20 });
      }
    },

/* 6 */ {
      id: 'riduco', titolo: 'Gauss: creare gli zeri',
      html: String.raw`
<p data-s="0">Riprendo l’esempio guida. Obiettivo: una matrice con gli <b>zeri in basso a sinistra</b>, così l’ultima equazione contiene una sola incognita.</p>
<p data-s="1">Prima colonna. Il \(\base1\) in alto a sinistra è il <b>pivot</b>: lo uso per cancellare ciò che ha sotto. \[\mathrm{II}-2\,\mathrm I\qquad\mathrm{III}-\mathrm I\] Le operazioni valgono per <b>tutta</b> la riga, termine noto compreso.</p>
<p data-s="2">La prima riga è sistemata e non si tocca più. Passo alla seconda colonna, dalla seconda riga in giù: il pivot è \(\base1\) e sotto c’è \(-2\). \[\mathrm{III}+2\,\mathrm{II}\]</p>
<p data-s="3">Finito: è una matrice <b>a scalini</b>. Gli zeri della prima colonna non si sono rovinati, perché ho sommato una riga che lì ha già zero.</p>
<div class="box ricorda" data-s="4"><span class="tag">Quanto moltiplico?</span>Se il pivot è \(p\) e sotto c’è \(a\), sottraggo \(\frac ap\) volte la riga del pivot. Per evitare le frazioni scambia le righe in modo da avere \(1\) o \(-1\) come pivot, oppure fai \(p\cdot\text{riga}-a\cdot\text{riga pivot}\). (Nei sistemi va bene; se stai calcolando un determinante no, perché ne cambia il valore.)</div>
<div class="box att" data-s="5"><span class="tag">L’errore più comune</span>Un segno. Sotto c’è \(-2\), quindi si <b>somma</b> \(2\) volte. Scrivi sempre l’operazione accanto alla riga: quando i conti non tornano la ritrovi subito.</div>`,
      disegna(P) {
        const S = [{ M: AB, op: null }, { M: S1, op: ['', 'II − 2·I', 'III − I'], pivot: [[0, 0]] }, { M: S2, op: ['', '', 'III + 2·II'], pivot: [[0, 0], [1, 1]] }], Q = riduzione({ stati: S, P, p: [6.2, 8], size: 46, cw: 2, rh: 2, barra: 3, al: P(0), col: (i, j) => j === 3 ? C.ris : P(1) > .5 && i > j && (j === 0 || P(2) > .5) ? C.muted : C.ink });
        const a = P(3), x = j => Q.x0 + 2 * j, y = i => Q.y1 - 2 * i; spezzata([[x(0), y(1)], [x(1), y(1)], [x(1), y(2)], [x(2), y(2)], [x(2), y(3)], [x(3), y(3)]], C.base, { al: a, w: 3, fino: P.lin(3) }); testo('sotto la scala solo zeri', [6.2, 3.7], C.base, { ui: true, size: 23, al: a }); testo('pivot', [2.6, Q.y1 + .75], C.base, { ui: true, size: 21, al: P(1) });
      }
    },

/* 7 */ {
      id: 'scalini', titolo: 'Che cosa è a scalini e che cosa no',
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Matrice a scalini</span>In ogni riga il primo numero diverso da zero, il <b>pivot</b>, sta <b>strettamente più a destra</b> di quello della riga sopra. Le righe tutte nulle stanno in fondo.</div>
<p data-s="1">Questa va bene. Gli scalini possono essere <b>larghi</b>: dalla prima alla seconda riga il pivot salta dalla colonna \(1\) alla \(3\). Un pivot non deve essere per forza \(1\), basta che non sia zero.</p>
<p data-s="2">Questa no: due pivot nella <b>stessa colonna</b>. Manca ancora un passo, \(\mathrm{III}-2\,\mathrm{II}\).</p>
<p data-s="3">Neanche questa: il pivot della seconda riga sta più <b>a sinistra</b>. Basta scambiare le righe.</p>
<div class="box spiega" data-s="4"><span class="tag">Quanti pivot?</span>Con passaggi diversi puoi arrivare a scalini diversi, ma il <b>numero di pivot</b> e le colonne in cui stanno sono sempre gli stessi. Quel numero è il <b>rango</b>. In ogni riga ce n’è al massimo uno, e anche in ogni colonna.</div>`,
      disegna(P) {
        const o = { size: 34, cw: 1.4, rh: 1.35 }, k = P(1), B = Q4.map(r => r.slice(0, 5)), Q = matrice(B, [8, 10.4], { ...o, al: P(0), evid: (i, j) => i === 0 && j === 0 || i === 1 && j === 2 ? C.base : null, col: (i, j) => i === 1 && j < 2 || i === 2 ? C.muted : C.ink }); const x = j => Q.x0 + 1.4 * j, y = i => Q.y1 - 1.35 * i;
        spezzata([[x(0), y(1)], [x(2), y(1)], [x(2), y(2)], [x(5), y(2)]], C.ris, { al: k, w: 3.2, fino: P.lin(1) }); testo('sì', [13.4, 10.4], C.ris, { ui: true, size: 30, al: k });
        const q = matrice([[1, 2, 3], [0, 1, 1], [0, 2, 5]], [4.2, 4.6], { ...o, al: P(2), evid: (i, j) => i && j === 1 ? C.errore : i + j === 0 ? C.base : null }); testo('no: stessa colonna', [4.2, q.y0 - .75], C.errore, { ui: true, size: 21, al: P(2) }); const r = matrice([[0, 2, 1], [3, 1, 0]], [11.8, 4.6], { ...o, al: P(3), evid: (i, j) => i === 0 && j === 1 || i === 1 && j === 0 ? C.errore : null }); testo('no: torna a sinistra', [11.8, q.y0 - .75], C.errore, { ui: true, size: 21, al: P(3) }); freccia([r.cella(0, 1)[0] - .5, r.riga(0) - .35], [r.cella(1, 0)[0] + .5, r.riga(1) + .4], C.errore, { al: P(3), w: 2 });
      }
    },

/* 8 */ {
      id: 'risalgo', titolo: 'Risolvere dal basso',
      html: String.raw`
<p data-s="0">Rileggo ogni riga come equazione. L’ultima ha una sola incognita, quella sopra ne aggiunge una sola, e così via. Quindi parto <b>dal basso</b>.</p>
<p data-s="1">Terza riga: \[-z=-2\;\Rightarrow\;\ris{z=2}\]</p>
<p data-s="2">Seconda riga, con \(z=2\): \[y-z=-1\;\Rightarrow\;\ris{y=-1+2=1}\]</p>
<p data-s="3">Prima riga, con \(y=1\) e \(z=2\): \[x+y+z=4\;\Rightarrow\;\ris{x=4-1-2=1}\]</p>
<div class="box esame" data-s="4"><span class="tag">Verifica, sempre</span>Metto \(${vec(X)}\) nelle equazioni <b>di partenza</b>, non in quelle ridotte: \[1+1+2=4,\quad 2+3+2=7,\quad 1-1+4=4\] Dieci secondi, e sai di aver fatto giusto.</div>`,
      disegna(P) {
        const al = P(0), k = P(3) > .5 ? 0 : P(2) > .5 ? 1 : P(1) > .5 ? 2 : -1, Q = matrice(S2, [4.9, 9.2], { al, size: 38, cw: 1.75, rh: 1.75, barra: 3, evid: i => i === k && P(4) < .5 ? C.dato : null, col: (i, j) => j === 3 ? C.ris : i > j ? C.muted : C.ink }); ['x', 'y', 'z'].forEach((t, j) => testo(t, [Q.cella(0, j)[0], Q.y1 + .6], C.muted, { size: 26, al }));
        ['x = 1', 'y = 1', 'z = 2'].forEach((t, i) => testo(t, [11.6, Q.riga(i)], C.ris, { size: 38, al: P(3 - i) })); [[2, 1], [3, 0]].forEach(([p, r]) => freccia([13.5, Q.riga(r + 1) + .1], [13.5, Q.riga(r) - .1], C.muted, { al: P(p), w: 2.4 }));
        const a = P(4); testo('nel sistema di partenza', [8, 4.6], C.muted, { ui: true, size: 21, al: a }); [['1 + 1 + 2 = 4', 3.2, C.dato], ['2 + 3 + 2 = 7', 8, C.due], ['1 − 1 + 4 = 4', 12.8, C.base]].forEach(([t, x, c], i) => { testo(ROM[i], [x, 3.5], c, { size: 22, dritto: true, al: a }); testo(t, [x, 2.4], c, { size: 27, dritto: true, al: a }); });
      }
    },

/* 9 */ {
      id: 'libere', titolo: 'Quando un’equazione sparisce', stato: () => ({ s: 2 }), ruota: { yaw: 1.9, pitch: .2 },
      html: String.raw`
<p data-s="0">Cambio solo la terza equazione: \(\base{x-y+3z=6}\). Le stesse mosse di prima portano a \[\left(\begin{array}{ccc|c}1&1&1&4\\0&1&-1&-1\\0&0&0&0\end{array}\right)\] L’ultima riga dice \(0=0\): vero sempre, non aggiunge nulla. Il terzo piano <b>contiene la retta</b> degli altri due.</p>
<p data-s="1">I pivot stanno nelle colonne di \(x\) e \(y\). La \(z\) non ha pivot: è una <b>variabile libera</b>, posso darle qualunque valore. La chiamo \(s\).</p>
<p data-s="2">Le altre si ricavano dal basso: \[y=-1+s\] \[x=4-y-z=5-2s\]</p>
<div class="cursori" data-s="2"><label><span>\(s\)</span> <input type="range" data-st="s" min="0.5" max="3.5" step="0.5"><output data-out="ss"></output></label></div><div class="uscita" data-s="2"><span data-tex="m"></span></div>
<p data-s="3">Separo i numeri fissi da ciò che moltiplica \(s\): \[(x,y,z)=\underbrace{(5,-1,0)}_{\text{un punto}}+s\,\underbrace{(-2,1,1)}_{\text{la direzione}}\] È la retta comune ai tre piani: <b>infinite</b> soluzioni, con <b>un</b> parametro.</p>
<div class="box att" data-s="4"><span class="tag">Non perdere un pezzo</span>La soluzione è una terna: la terza componente è \(z=s\), va scritta anche lei. E l’ordine è \((x,y,z)\), non quello in cui hai fatto i conti.</div>`,
      uscite: st => ({ ss: virg(st.s), m: String.raw`s=${fr(st.s)}\;\Rightarrow\;${vec(ret(st.s))}` }),
      disegna(P, st) {
        const s = scena3(CEN, { c: [8, 7], u: 1.75, l: 2.5, assi: 1.5 }), al = P(0), N = At(3); s.assi(al * .9); s.piano(N[0], 4, C.dato, { al, testo: 'I', dove: [-.85, .85], pieno: .11 }); s.piano(N[1], 7, C.due, { al, testo: 'II', dove: [.85, -.85], pieno: .11 }); s.piano(N[2], 6, C.base, { al, testo: 'III', dove: [-.85, -.85], pieno: .11 });
        s.g.retta(s.f(CEN), dir, C.ris, { l: 4, al, w: 4.5 }); s.punto(ret(st.s), C.ink, { al: P(2), r: 8, testo: vec(ret(st.s)).replace(/\\,/g, ' ').replace(/\\frac\{(\d+)\}\{2\}/g, (_, n) => n / 2 + '').replace(/\.5/g, ',5').replace(/-/g, '−'), dx: 20, dy: -30, size: 20 }); testo('x, y: hanno il pivot', [4.6, 1.5], C.base, { ui: true, size: 21, al: P(1) }); testo('z = s: libera', [11.6, 1.5], C.ink, { ui: true, size: 21, al: P(1) }); if (P(3) > .01) s.g.freccia(dir, C.ris, { da: s.f(ret(st.s)), al: P(3), w: 6, testo: '' });
      }
    },

/* 10 */ {
      id: 'impossibile', titolo: 'Quando il sistema è impossibile', ruota: { yaw: 2.35, pitch: .5 }, dur: { 1: 1.6 },
      html: String.raw`
<p data-s="0">Stessi coefficienti, ma cambio il termine noto: \(\base{x-y+3z=1}\) invece di \(6\). Dopo Gauss: \[\left(\begin{array}{ccc|c}1&1&1&4\\0&1&-1&-1\\0&0&0&\errore{-5}\end{array}\right)\]</p>
<p data-s="1">L’ultima riga ora dice \(0x+0y+0z=\errore{-5}\), cioè \(0=-5\). Nessuna terna può renderla vera: il sistema è <b>impossibile</b>, \(S=\varnothing\).</p>
<p data-s="2">Nella figura il terzo piano si è spostato parallelamente e non contiene più la retta degli altri due. A coppie i piani si incontrano, in tre rette <b>parallele</b>, ma nessun punto sta su tutti e tre: formano un prisma.</p>
<div class="box ricorda" data-s="3"><span class="tag">Il segnale</span>Un pivot nella colonna dei <b>termini noti</b>, cioè una riga \((0\;\cdots\;0\mid c)\) con \(c\ne0\). Fermati e scrivi “impossibile”.</div>
<div class="box att" data-s="4"><span class="tag">Da non confondere</span>\((0\;0\;0\mid0)\) non è impossibile: è un’equazione inutile. \((0\;0\;2\mid0)\) nemmeno: dice \(z=0\).</div>`,
      disegna(P) {
        const K = [9.5 / 3, 1.5 / 3, 0], s = scena3(K, { c: [8, 7.4], u: 2.1, assi: 1 }), g = s.g, al = P(0), L = [[5, -1, 0], [2.5, 1.5, 0], [2, 1, 0]].map(p => { const d = som(p, K, -1); return som(p, dir, -sca(d, dir) / 6); }), striscia = (a, c, colo, z, t, w) => { const e = som(c, a, -1), n = M.lung(e), u = per(1.1 / n, e), p = som(a, u, -1), q = som(c, u); const V = [som(p, dir, -1), som(q, dir, -1), som(q, dir, 1), som(p, dir, 1)].map(s.f); g.poligono(V, colo, { al: z, pieno: .15 }); testo(t, g.p(som(V[w[0]], per(w[1], dir))), colo, { size: 24, dritto: true, al: z, dx: w[2], dy: w[3] }); };
        striscia(L[0], L[1], C.dato, al, 'I', [0, 0, -6, -20]); striscia(L[0], L[2], C.due, al, 'II', [1, 0, 8, 20]); striscia(L[1], L[2], C.base, al, 'III', [0, 0, -24, 0]); const k = P(2); L.forEach(p => g.retta(s.f(p), dir, C.ink, { l: 2.45, al: Math.max(k, al * .3), w: 2.6 })); g.poligono(L.map(s.f), C.errore, { al: k, pieno: .35 });
        testo('0 = −5', [8, 1.6], C.errore, { size: 34, dritto: true, al: P(1) });
      }
    },

/* 11 */ {
      id: 'quattro', titolo: 'Più variabili libere',
      html: String.raw`
<p data-s="0">Quattro incognite \(x,y,z,w\) e la matrice già a scalini. Prima domanda, sempre la stessa: <b>dove sono i pivot?</b> Nelle colonne \(1\) e \(3\): \(\base x\) e \(\base z\) si ricavano.</p>
<p data-s="1">Le colonne <b>senza</b> pivot sono la \(2\) e la \(4\): \(\due y\) e \(\due w\) sono libere. Non sono per forza le ultime.</p>
<p data-s="2">Ricavo le variabili con pivot, dal basso: \[\base z=1-2\due w\] \[\base x=3-2\due y-\due w\]</p>
<p data-s="3">Scrivo la quaterna <b>nell’ordine giusto</b>, con le libere al loro posto: \[(3-2\due y-\due w,\;\due y,\;1-2\due w,\;\due w)\]</p>
<p data-s="4">Separo: numeri fissi, ciò che ha \(\due y\), ciò che ha \(\due w\). Nel secondo vettore la riga di \(y\) ha \(1\) e quella di \(w\) ha \(0\), nel terzo il contrario: è un buon controllo.</p>
<div class="box esame" data-s="5"><span class="tag">Quanti parametri</span>Tanti quante le colonne senza pivot: \(4-2=2\). Se la matrice ha \(n\) incognite e \(r\) pivot, sono \(n-r\).</div>`,
      disegna(P) {
        const al = P(0), lib = P(1), o = { size: 36, cw: 1.65, rh: 1.3 }, Q = matrice(Q4, [8, 10], { ...o, barra: 4, al, evid: (i, j) => i === 0 && j === 0 || i === 1 && j === 2 ? C.base : lib > .5 && (j === 1 || j === 3) ? C.due : null, col: (i, j) => i === 2 || i === 1 && j < 2 ? C.muted : C.ink }); 'xyzw'.split('').forEach((t, j) => testo(t, [Q.cella(0, j)[0], Q.y1 + .6], j % 2 ? C.due : C.base, { size: 28, al: j % 2 ? Math.max(.35 * al, lib) : al }));
        testo('pivot', [Q.cella(0, 0)[0] - 2.2, Q.y1 + .6], C.base, { ui: true, size: 20, al }); testo('libera', [Q.cella(0, 1)[0], Q.y0 - .55], C.due, { ui: true, size: 20, al: lib }); testo('libera', [Q.cella(0, 3)[0], Q.y0 - .55], C.due, { ui: true, size: 20, al: lib });
        const y = 3.9, q = P(4), a = P(3), v = { size: 28, rh: 1.05 }; matrice([['x'], ['y'], ['z'], ['w']], [1.7, y], { ...v, cw: 1.1, al: a, col: i => i % 2 ? C.due : C.base }); testo('=', [3.1, y], C.ink, { size: 30, al: a }); if (q < .5) matrice([['3 − 2y − w'], ['y'], ['1 − 2w'], ['w']], [6.4, y], { ...v, cw: 4.6, al: a * (1 - 2 * q) });
        const z = clamp(q * 2 - 1); matrice([[3], [0], [1], [0]], [4.6, y], { ...v, cw: 1.2, al: z }); testo('+ y', [6.45, y], C.due, { size: 30, al: z }); matrice([[-2], [1], [0], [0]], [8.3, y], { ...v, cw: 1.3, al: z, evid: i => i % 2 ? C.due : null }); testo('+ w', [10.3, y], C.due, { size: 30, al: z }); matrice([[-1], [0], [-2], [1]], [12.3, y], { ...v, cw: 1.3, al: z, evid: i => i % 2 ? C.due : null });
      }
    },

/* 12 */ {
      id: 'contare', titolo: 'Contare i pivot e decidere',
      html: String.raw`
<p data-s="0">Tutta la discussione sta in due domande, da fare sulla matrice a scalini. \(n\) è il numero di <b>incognite</b>, \(r\) quello dei pivot.</p>
<p data-s="1"><b>1.</b> C’è un pivot nella colonna dei termini noti? Se sì, <b>nessuna</b> soluzione.</p>
<p data-s="2"><b>2.</b> Altrimenti: ogni incognita ha il suo pivot? Se \(r=n\) la soluzione è <b>una</b>.</p>
<p data-s="3">Se \(r\lt n\) qualche variabile è libera: <b>infinite</b> soluzioni, con \(n-r\) parametri.</p>
<div class="box spiega" data-s="4"><span class="tag">Perché è sicuro</span>Do un valore qualsiasi alle variabili libere. Risalendo, ogni riga contiene una sola incognita nuova, moltiplicata per un pivot \(\ne0\): il suo valore esiste ed è <b>obbligato</b>. A ogni scelta delle libere corrisponde quindi esattamente una soluzione.</div>
<div class="box att" data-s="5"><span class="tag">Contare le equazioni non basta</span>Tre equazioni in tre incognite possono avere nessuna, una o infinite soluzioni. L’unica cosa sicura: con <b>meno equazioni che incognite</b> la soluzione non può essere una sola. Se \(m\) è il numero di equazioni, \(r\le m\lt n\).</div>`,
      disegna(P) {
        const o = { size: 27, cw: .95, rh: 1.1, barra: 3 }, V = [[[1, 1, 1, 4], [0, 1, -1, -1], [0, 0, 0, -5]], S2, [[1, 1, 1, 4], [0, 1, -1, -1], [0, 0, 0, 0]]], pv = [[[0, 0], [1, 1], [2, 3]], [[0, 0], [1, 1], [2, 2]], [[0, 0], [1, 1]]], cc = [C.errore, C.ris, C.due], t1 = ['nessuna', 'una', 'infinite'], t2 = ['pivot nei termini noti', 'r = 3, n = 3', 'r = 2, n = 3'], t3 = ['0 = −5', '0 parametri', '1 parametro'];
        V.forEach((M0, k) => { const x = 2.85 + 5.15 * k, a = Math.max(P(k + 1), .35 * P(0)), z = P(k + 1); rett(x - 2.45, 2.6, 4.9, 9.4, cc[k], { al: z, pieno: .06, r: .3 }); testo(t1[k], [x, 11.1], cc[k], { ui: true, size: 26, al: z }); matrice(M0, [x, 8.2], { ...o, al: a, evid: (i, j) => pv[k].some(q => q[0] === i && q[1] === j) ? j === 3 ? C.errore : C.base : k === 2 && j === 2 ? C.due : null, col: (i, j) => i > j ? C.muted : C.ink }); testo(t2[k], [x, 5.2], cc[k], { ui: true, size: 20, al: z }); testo(t3[k], [x, 3.8], C.ink, { size: 24, dritto: true, al: z }); });
      }
    },

/* 13 */ {
      id: 'struttura', titolo: 'Una soluzione, più tutte quelle dell’omogeneo', stato: () => ({ a: 2 }), dur: { 1: 1.8 },
      html: String.raw`
<p data-s="0">Prendo una sola equazione, \(\dato{x+y=3}\), e quella con lo <b>zero</b> al posto del termine noto: \(\due{x+y=0}\). Si chiama <b>omogenea associata</b>. Sono rette parallele; la seconda passa per l’origine.</p>
<p data-s="1">Scelgo una soluzione \(\ris{x_0}\) della prima e la sommo a tutti i punti della seconda: la retta si <b>sposta</b> e copre esattamente l’altra. Trascina \(\ris{x_0}\) lungo la retta: cambia il punto, non il risultato.</p>
<div class="box def" data-s="2"><span class="tag">Struttura delle soluzioni</span>Se \(x_0\) è una soluzione di \(A\underline x=\underline b\) e \(S_0\) sono le soluzioni di \(A\underline x=\underline0\), allora \[S=\ris{x_0}+\due{S_0}\] soluzione particolare più soluzioni dell’omogeneo.</div>
<div class="box spiega" data-s="3"><span class="tag">Dimostrazione</span>Se \(z\in S_0\), allora \(A(x_0+z)=\underline b+\underline0=\underline b\): \(x_0+z\) è una soluzione. Viceversa, se \(x\) è una soluzione, \(A(x-x_0)=\underline b-\underline b=\underline0\): la <b>differenza</b> sta in \(S_0\), quindi \(x=x_0+(x-x_0)\) ha la forma voluta.</div>
<p data-s="4">L’abbiamo già visto: \((5,-1,0)+s\,(-2,1,1)\). Il primo pezzo risolve il sistema, il secondo dà zero in tutte le equazioni: \(-2+1+1=0\).</p>
<div class="box att" data-s="5"><span class="tag">Somme e multipli</span>La somma di due soluzioni di \(x+y=3\) dà \(x+y=6\): <b>non</b> è una soluzione. Con i sistemi omogenei invece somme e multipli vanno bene: \(S_0\) è un <b>sottospazio</b>, e contiene sempre il vettore nullo.</div>`,
      maniglie: (P, st) => P(1) > .5 ? [{ p: pl.p([st.a, 3 - st.a]), col: C.ris, muovi: q => { const v = pl.inv(q); st.a = clamp(aggancia((v[0] + 3 - v[1]) / 2, .5), -.5, 4); } }] : [],
      disegna(P, st) {
        const al = P(0), x0 = [st.a, 3 - st.a], k = P(1), m = sp(P.lin(1), .3, 1); pl.fondo({ al }); retta(pl, 1, 1, 3, C.dato, { al }); retta(pl, 1, 1, 0, C.due, { al }); testo('x + y = 3', pl.p([1.1, 4.1]), C.dato, { al, size: 23 }); testo('x + y = 0', pl.p([.75, -2.1]), C.due, { al, size: 23 });
        const z = [-1.5, -.5, .5, 1.5].map(t => [t, -t]); z.forEach(p => { pl.punto(p, C.due, { al: k, r: 6 }); pl.freccia(per(m, x0), C.ris, { da: p, al: k * .45, w: 1.8, dash: [6, 6], punta: 9, libera: true }); pl.punto(som(p, x0), C.ris, { al: k * sp(P.lin(1), .85, 1), r: 6 }); }); pl.freccia(x0, C.ris, { al: k, w: 4, testo: 'x_0', dx: 10, dy: -14 });
      }
    },

/* 14 */ {
      id: 'parametro', titolo: 'Esercizio da esame: un sistema con t',
      html: String.raw`
<p data-s="0">Studia al variare di \(t\in\R\): \[\begin{cases}x+y+z=4\\2x+3y+z=7\\x-y+(t^2-t+1)z=t+4\end{cases}\] Per ogni \(t\) è un sistema diverso: quante soluzioni ha, e quali?</p>
<p data-s="1"><b>1.</b> Riduco come sempre, usando come pivot i <b>numeri</b>. La \(t\) resta nell’ultima riga e la porto dietro come una lettera.</p>
<p data-s="2">\(\mathrm{III}+2\,\mathrm{II}\): nell’ultima riga resta \(p(t)\,z=q(t)\), con \[p(t)=t^2-t-2\qquad q(t)=t-2\]</p>
<p data-s="3"><b>2.</b> Scompongo \(p(t)=(t-2)(t+1)\). Si annulla per \(t=2\) e \(t=-1\): sono i valori da guardare <b>uno per uno</b>.</p>
<p data-s="4"><b>\(t\ne2,-1\)</b>: tre pivot, <b>una</b> soluzione. Semplifico \(t-2\), che non è zero: \(z=\frac1{t+1}\). Per esempio con \(t=0\) viene \(z=1\), \(y=0\), \(x=3\).</p>
<p data-s="5"><b>\(t=-1\)</b>: l’ultima riga è \(0=-3\), <b>impossibile</b>.</p>
<p data-s="6"><b>\(t=2\)</b>: l’ultima riga è \(0=0\), <b>infinite</b> soluzioni con un parametro. È il sistema già risolto: \((5,-1,0)+s\,(-2,1,1)\).</p>
<div class="box esame" data-s="7"><span class="tag">Che cosa scrivere</span>I tre casi in ordine, ognuno con la sua riga e la conclusione. Errore tipico: vedere \(p(t)=0\) e scrivere subito “impossibile” o “infinite” per tutti e due i valori. Decide il <b>termine noto</b> \(q(t)\).</div>`,
      disegna(P) {
        const S = [{ M: [[1, 1, 1, 4], [2, 3, 1, 7], [1, -1, 't² − t + 1', 't + 4']] }, { M: [[1, 1, 1, 4], [0, 1, -1, -1], [0, -2, 't² − t', 't']], op: ['', 'II − 2·I', 'III − I'], pivot: [[0, 0]] }, { M: [[1, 1, 1, 4], [0, 1, -1, -1], [0, 0, 't² − t − 2', 't − 2']], op: ['', '', 'III + 2·II'], pivot: [[0, 0], [1, 1]] }, { M: [[1, 1, 1, 4], [0, 1, -1, -1], [0, 0, '(t − 2)(t + 1)', 't − 2']], pivot: [[0, 0], [1, 1]] }];
        riduzione({ stati: S, P, p: [6.3, 10], size: 33, cw: [1.3, 1.3, 4.7, 2.9], rh: 1.6, barra: 3, al: P(0) });
        [[4, 't ≠ 2, −1', '(t + 1) z = 1', 'una soluzione', C.ris], [5, 't = −1', '0 = −3', 'impossibile', C.errore], [6, 't = 2', '0 = 0', 'infinite', C.due]].forEach(([k, a, b1, c, colo], i) => { const y = 5.6 - 1.85 * i, z = P(k); rett(.9, y - .75, 14.2, 1.5, colo, { al: z, pieno: .1, r: .25 }); testo(a, [3.2, y], colo, { size: 27, dritto: true, al: z }); testo(b1, [8, y], C.ink, { size: 27, dritto: true, al: z }); testo(c, [12.7, y], colo, { ui: true, size: 23, al: z }); });
      }
    },

/* 15 */ {
      id: 'trappola', titolo: 'La trappola: dividere per qualcosa con k', stato: () => ({ k: 1 }),
      html: String.raw`
<p data-s="0">\[\begin{cases}\dato{2x+ky=2}\\\due{kx+2y=2}\end{cases}\] Muovi \(k\): le due rette girano. Quando diventano parallele?</p>
<div class="cursori" data-s="0"><label><span>\(k\)</span> <input type="range" data-st="k" min="-3" max="3" step="0.5"><output data-out="kk"></output></label></div><div class="uscita" data-s="0" data-out="frase"></div>
<p data-s="1">Tengo come pivot il \(2\), che è un numero, e faccio \(2\,\mathrm{II}-k\,\mathrm I\): \[(4-k^2)\,y=4-2k\] cioè \[(2-k)(2+k)\,y=2(2-k)\]</p>
<p data-s="2">\(k=2\): \(0=0\), infinite soluzioni (stessa retta). \(k=-2\): \(0=8\), impossibile. Altrimenti \(y=\frac{2}{2+k}\), e anche \(x=\frac2{2+k}\).</p>
<div class="box att" data-s="3"><span class="tag">Dove sta la trappola</span><ul>
<li><b>Dividere</b> per \(k\) o per \(2-k\) si può solo dopo aver scritto “se è \(\ne0\)”. Il valore escluso si studia a parte.</li>
<li><b>Moltiplicare per \(k\)</b> la riga che cambi è altrettanto pericoloso: per \(k=0\) la cancelli. Qui ho moltiplicato \(\mathrm{II}\) per \(2\), che non è mai zero.</li></ul></div>
<div class="box spiega" data-s="4"><span class="tag">Se il sistema è quadrato</span>C’è una scorciatoia: i valori critici sono quelli in cui il determinante è zero, qui \(4-k^2=0\). Negli altri la soluzione è una sola. In quelli critici però il determinante non basta: bisogna guardare le equazioni.</div>`,
      uscite: st => ({ kk: virg(st.k), frase: st.k === 2 ? 'k = 2: stessa retta, infinite soluzioni.' : st.k === -2 ? 'k = −2: parallele, nessuna soluzione.' : `Una soluzione: x = y = ${meno(txt(2 / (2 + st.k)))}` }),
      disegna(P, st) {
        const g = piano({ u: 1.75, c: [.8, .8] }), al = P(0), k = st.k, x = 2 / (2 + k), p = [x, x]; g.fondo({ al, numeri: 1 }); retta(g, 2, k, 2, C.dato, { al, w: k === 2 ? 8 : 3.2 }); retta(g, k, 2, 2, C.due, { al, dash: k === 2 ? [10, 9] : null, w: 3.2 }); g.punto([1, 0], C.dato, { al, r: 6 }); g.punto([0, 1], C.due, { al, r: 6 });
        if (Math.abs(k) !== 2) { if (g.vede(p)) g.punto(p, C.ris, { al, r: 9 }); else testo('si incontrano più in là, in (−2, −2)', [8, 1.2], C.ris, { ui: true, size: 20, al }); } didascalia(k === 2 ? 'k = 2: stessa retta' : k === -2 ? 'k = −2: parallele' : 'k = ' + meno(virg(k)) + ': un punto', al);
      }
    },

/* 16 */ {
      id: 'colonne', titolo: 'Lo stesso sistema visto dalle colonne', ruota: { yaw: .35, pitch: .3 },
      html: String.raw`
<p data-s="0">Finora ho letto il sistema per righe. Per <b>colonne</b> la domanda diventa: \[x\,\dato{c_1}+y\,\due{c_2}+z\,\base{c_3}=\ris v\] cioè “\(\ris v\) si può costruire con le colonne di \(A\)?”.</p>
<p data-s="1">Prendo i coefficienti di prima con \(t=3\): \[A_3=\begin{pmatrix}1&1&1\\2&3&1\\1&-1&3\end{pmatrix}\] I pivot sono due e la terza colonna è di troppo: \(\base{c_3}=2\dato{c_1}-\due{c_2}\). Le tre colonne stanno tutte su <b>un piano</b>.</p>
<p data-s="2">\(\ris{v=(2,5,0)}=c_1+c_2\) sta sul piano: il sistema ha soluzioni.</p>
<p data-s="3">\(\errore{(2,5,2)}\) è fuori dal piano: con Gauss l’ultima riga diventa \(0=2\).</p>
<div class="box def" data-s="4"><span class="tag">Teorema di Rouché–Capelli</span>Il <b>rango</b> \(\rg\) è il numero di pivot, cioè di colonne indipendenti. Il sistema ha soluzioni se e solo se \[\rg(A)=\rg(A\mid\underline b)\] cioè se aggiungere \(\underline b\) non fa crescere il rango. In quel caso i parametri sono \(n-\rg(A)\).</div>
<div class="box esame" data-s="5"><span class="tag">Rango e spazio delle colonne con t</span>Metto \(t\) al posto del \(3\) in basso a destra: dopo Gauss l’ultima riga di \(A_t\) è \((0\;0\;t-3)\). Per \(t\ne3\) il rango è \(3\): le colonne generano tutto \(\R^3\) e <b>ogni</b> \(v\) va bene. Per \(t=3\) il rango è \(2\): una base è formata dalle colonne con i pivot, prese dalla matrice <b>di partenza</b>, \((1,2,1)\) e \((1,3,-1)\). Se \(v\) appartiene lo decidi riducendo \((A_3\mid v)\).</div>`,
      disegna(P) {
        const g = spazio({ c: [6.2, 6.9], u: 1.45, L: 3 }), c = T(At(3)), al = P(0), n = cross(c[0], c[1]); g.assi({ al, l: 2.6 }); g.piano(per(.45, [2, 5, 0]), { n }, C.ris, { l: 2.9, al: P(1), pieno: .1 });
        g.freccia(c[0], C.dato, { al, testo: 'c_1', w: 4 }); g.freccia(c[1], C.due, { al, testo: 'c_2', w: 4 }); g.freccia(c[2], C.base, { al: P(1), testo: 'c_3', w: 4 }); const v = [2, 5, 0], q = P(2) * (1 - .5 * P(3)); g.freccia(c[1], C.due, { da: c[0], al: q * .7, w: 2, dash: [6, 6] }); g.freccia(c[0], C.dato, { da: c[1], al: q * .7, w: 2, dash: [6, 6] }); g.freccia(v, C.ris, { al: P(2), testo: '(2, 5, 0)', w: 4.5, dy: 14 });
        const u = [2, 5, 2], pr = som(u, n, -sca(u, n) / sca(n, n)); g.freccia(u, C.errore, { al: P(3), testo: '(2, 5, 2)', w: 4.5, dx: 10, dy: -16 }); g.seg(u, pr, C.errore, { al: P(3), dash: [5, 6], w: 2 }); g.punto(pr, C.errore, { al: P(3) * .7, r: 4 });
      }
    },

/* 17 */ {
      id: 'laboratorio', titolo: 'Laboratorio: due numeri che decidono tutto', stato: () => ({ t: 2, q: 4 }), ruota: { yaw: 1.9, pitch: .2 },
      html: String.raw`
<p data-s="0">I primi due piani restano fermi. Il terzo è \(\base{x-y+tz=q}\): \(t\) lo <b>inclina</b>, \(q\) lo <b>sposta</b>.</p>
<div class="cursori" data-s="0"><label><span>\(t\)</span> <input type="range" data-st="t" min="0" max="5" step="0.5"><output data-out="tt"></output></label><label><span>\(q\)</span> <input type="range" data-st="q" min="2" max="10" step="0.5"><output data-out="qq"></output></label></div>
<div class="uscita" data-s="0"><span data-tex="m"></span></div><div class="uscita" data-s="0" data-out="frase"></div>
<div data-s="1"><p>Tre esperimenti:</p><ol>
<li>con \(t=2\) muovi \(q\): il punto scorre sulla retta, ma ce n’è sempre <b>uno</b>;</li>
<li>metti \(t=3\) e muovi \(q\): quasi sempre <b>nessuna</b> soluzione;</li>
<li>con \(t=3\) trova l’unico \(q\) che dà <b>infinite</b> soluzioni.</li></ol></div>
<div class="box ricorda" data-s="2"><span class="tag">Che cosa si vede</span>\(t=3\) è l’inclinazione per cui il terzo piano diventa <b>parallelo alla retta</b> degli altri due. Da lì in poi conta solo dove si trova: \(q\).</div>`,
      uscite: st => { const p = st.t - 3, q = st.q - 6, z = q / p; return { tt: virg(st.t), qq: virg(st.q), m: String.raw`\text{ultima riga: }(0\;\;0\;\;${fr(p)}\mid${fr(q)})`, frase: p ? `Una soluzione: (${[5 - 2 * z, z - 1, z].map(x => meno(txt(x))).join('; ')}).` : q ? `0 = ${meno(txt(q))}: nessuna soluzione.` : '0 = 0: infinite soluzioni, un parametro.' }; },
      disegna(P, st) {
        const s = scena3(CEN, { c: [8, 7], u: 1.75, l: 2.5, assi: 1.5 }), al = P(0), N = At(st.t), p = st.t - 3, z = (st.q - 6) / p, inf = !p && st.q === 6; s.assi(al * .8); s.piano(N[0], 4, C.dato, { al, testo: 'I', dove: [-.85, .85], pieno: .1 }); s.piano(N[1], 7, C.due, { al, testo: 'II', dove: [.85, -.85], pieno: .1 }); s.piano(N[2], st.q, C.base, { al, testo: 'III', dove: [-.85, -.85], pieno: .15 });
        s.g.retta(s.f(CEN), dir, inf ? C.ris : C.ink, { l: 4, al, w: inf ? 5.5 : 2.8 }); if (p) { const x = ret(z); if (M.lung(som(x, CEN, -1)) < 5) s.punto(x, C.ris, { al, r: 10 }); else testo('il punto è fuori dal disegno', [8, 1.2], C.ris, { ui: true, size: 20, al }); } didascalia(p ? 'una soluzione' : inf ? 'infinite soluzioni' : 'nessuna soluzione', al);
      }
    },

/* 18 */ {
      id: 'passi', titolo: 'La ricetta per gli esercizi',
      html: String.raw`
<p data-s="0">Vale per qualunque sistema, con o senza parametro.</p>
<p data-s="1"><b>1.</b> Scrivo la matrice completa. Controllo ordine delle incognite e zeri.</p>
<p data-s="2"><b>2.</b> Scelgo la prima colonna non nulla e ci metto in alto un pivot comodo (scambio righe se serve): un <b>numero</b>, meglio \(1\) o \(-1\), mai un’espressione con \(t\). Azzero sotto. Ripeto sulle righe e sulle colonne che restano.</p>
<p data-s="3"><b>3.</b> Guardo l’ultima riga non nulla e conto i pivot: nessuna, una o infinite. Con un parametro: prima trovo i valori che annullano \(p(t)\), poi li tratto uno alla volta.</p>
<p data-s="4"><b>4.</b> Risolvo dal basso. Le variabili senza pivot diventano parametri. Scrivo punto più direzioni.</p>
<p data-s="5"><b>5.</b> Verifico nel sistema di partenza: il punto deve dare \(\underline b\), ogni direzione deve dare \(\underline0\).</p>
<div class="box esame" data-s="6"><span class="tag">Se ti blocchi</span>Una riga con \(t\) in due posti fa paura, ma di solito si semplifica una volta scomposta. Se \(p(t)\) non si scompone con numeri interi, ricontrolla le mosse prima di usare la formula risolutiva.</div>`,
      disegna(P) {
        const r = (k, y, t, u, c) => { const a = P(k); punto([1.1, y], C.base, { al: a, r: 15 }); scritta(String(k), [1.1, y], C.fondo, { ui: true, size: 22, al: a, alone: false }); testo(t, [2, y], C.ink, { ui: true, size: 21, al: a, align: 'left' }); if (u) testo(u, [12.6, y], c || C.ink, { size: 25, dritto: true, al: a }); }, o = { size: 21, cw: .95, rh: .8 };
        r(1, 12.3, 'matrice completa'); matrice(AB, [12.6, 12.1], { ...o, barra: 3, al: P(1) }); r(2, 9.2, 'zeri sotto i pivot'); matrice(S2, [12.6, 9.2], { ...o, barra: 3, al: P(2), evid: (i, j) => i === j ? C.base : null, col: (i, j) => i > j ? C.muted : C.ink }); r(3, 6.4, 'conto i pivot', '3 pivot, 3 incognite', C.ris); r(4, 4.2, 'risolvo dal basso', 'z = 2,  y = 1,  x = 1', C.ris); r(5, 2, 'verifico', 'A · (1, 1, 2) = (4, 7, 4)', C.dato);
      }
    },

/* 19 */ {
      id: 'prova', titolo: 'Mettiti alla prova',
      html: String.raw`
<div class="domanda" data-s="0"><p><b>1.</b> Dopo Gauss una riga è \((0\;0\;0\mid5)\). Il sistema</p>
<button data-r="no">ha come soluzione \(5\)</button><button data-r="si">è impossibile</button><button data-r="no">ha infinite soluzioni</button></div>
<p data-s="1">La riga dice \(0=5\). Sarebbe “inutile” solo se a destra ci fosse \(0\).</p>
<div class="domanda" data-s="1"><p><b>2.</b> Un sistema <b>omogeneo</b> di \(3\) equazioni in \(5\) incognite</p>
<button data-r="no">può essere impossibile</button><button data-r="no">ha solo la soluzione nulla</button><button data-r="si">ha infinite soluzioni</button></div>
<p data-s="2">La soluzione nulla c’è sempre. I pivot sono al massimo \(3\), quindi ci sono almeno \(5-3=2\) variabili libere.</p>
<div class="domanda" data-s="2"><p><b>3.</b> \(x_0\) e \(x_1\) sono soluzioni di \(A\underline x=\underline b\), con \(\underline b\ne\underline0\). Quale vettore risolve sicuramente \(A\underline x=\underline0\)?</p>
<button data-r="no">\(x_0+x_1\)</button><button data-r="si">\(x_0-x_1\)</button><button data-r="no">\(2x_0\)</button></div>
<p data-s="3">\(A(x_0-x_1)=\underline b-\underline b=\underline0\). Gli altri due danno \(2\underline b\).</p>
<div class="domanda" data-s="3"><p><b>4.</b> L’ultima riga è \(\big(0\;\;0\;\;(t-1)(t+2)\mid t-1\big)\), con due pivot numerici sopra. Il sistema è impossibile per</p>
<button data-r="no">\(t=1\) e \(t=-2\)</button><button data-r="si">\(t=-2\)</button><button data-r="no">\(t=1\)</button></div>
<p data-s="4">Per \(t=-2\) resta \(0=-3\). Per \(t=1\) resta \(0=0\): infinite soluzioni.</p>`,
      disegna(P) {
        const f = P(3) > .5 ? 3 : P(2) > .5 ? 2 : P(1) > .5 ? 1 : 0, a = f ? clamp(P(f) * 2 - 1) : P(0), o = { al: a, size: 36, cw: 1.6, rh: 1.55 };
        if (f === 0) { matrice([[1, 2, 0, 1], [0, 1, 3, 2], [0, 0, 0, 5]], [8, 8], { ...o, barra: 3, evid: i => i === 2 ? C.base : null, col: (i, j) => i > j ? C.muted : C.ink }); testo('0x + 0y + 0z = 5', [8, 4.4], C.base, { size: 30, dritto: true, al: a }); }
        if (f === 1) { const c = P(2); matrice(Array.from({ length: 3 }, (_, i) => Array.from({ length: 5 }, (_, j) => i > j ? 0 : '·')), [7.4, 8], { ...o, col: (i, j) => i > j ? C.muted : C.ink }); testo('3 righe, 5 colonne', [7.4, 4.4], C.ink, { ui: true, size: 24, al: a }); void c; }
        if (f === 2) { const g = piano({ u: 1.7, c: [1.6, 1.4] }); g.fondo({ al: a, nomi: false }); retta(g, 1, 1, 3, C.dato, { al: a }); retta(g, 1, 1, 0, C.due, { al: a, dash: [7, 7], w: 2 }); g.freccia([.5, 2.5], C.ris, { al: a, testo: 'x_0' }); g.freccia([2.5, .5], C.ris, { al: a, testo: 'x_1' }); const c = P(3); g.freccia([-2, 2], C.base, { da: [2.5, .5], al: c, w: 4 }); g.freccia([-2, 2], C.base, { al: c, testo: 'x_0 − x_1', w: 4, dx: 10 }); testo('omogeneo', g.p([1.9, -1.9]), C.due, { ui: true, size: 20, al: a, dx: -70 }); }
        if (f === 3) { matrice([[1, '·', '·', '·'], [0, 1, '·', '·'], [0, 0, '(t − 1)(t + 2)', 't − 1']], [8, 9], { ...o, cw: [1.3, 1.3, 6.2, 3], barra: 3, evid: i => i === 2 ? C.base : null, col: (i, j) => i > j ? C.muted : C.ink }); const c = P(4); testo('t = −2:  0 = −3', [4.6, 4.6], C.errore, { size: 28, dritto: true, al: c }); testo('t = 1:  0 = 0', [11.6, 4.6], C.ris, { size: 28, dritto: true, al: c }); }
      }
    },

/* 20 */ {
      id: 'fine', titolo: 'In tre righe',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Le tre mosse di Gauss cambiano le equazioni ma <b>non le soluzioni</b>: si usano per arrivare agli scalini, poi si risolve dal basso.</li>
<li>Pivot nei termini noti: nessuna soluzione. Altrimenti \(n-r\) parametri: se sono \(0\) la soluzione è una, altrimenti infinite.</li>
<li>Le infinite soluzioni sono sempre <b>un punto più le direzioni</b> del sistema omogeneo. Con una lettera: prima i valori che annullano \(p(t)\), poi uno alla volta.</li></ol></div>
<p data-s="0">Adesso falli tu, con i numeri che cambiano ogni volta:</p>
<div class="allena" data-s="0" data-es="sis-parametro,sis-rango"></div>`,
      disegna(P, st, t) {
        const al = P(0), k = 1.5 * Math.sin(t * .5); pl.fondo({ al: al * .7 }); retta(pl, 1, 1, 3, C.dato, { al }); for (let i = 1; i < 5; i++) { const q = 1.5 * Math.sin((t - i * .12) * .5); retta(pl, 1 + q, q - 1, 1 + 3 * q, C.due, { al: al * .16 * (5 - i) / 2, w: 2 }); } retta(pl, 1 + k, k - 1, 1 + 3 * k, C.due, { al }); pl.punto([2, 1], C.ris, { al, r: 10 });
      }, vivo: true
    }
    ]
  });
}
