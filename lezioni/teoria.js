/* Lezione: la teoria che chiedono all'appello (definizioni, enunciati, dimostrazioni brevi). */
{
  const { C, mix, sp, clamp, seg, rett, punto, freccia, testo, scritta, didascalia, formula, piano, spazio, matrice, grafico, spezzata, poligono, graffa, cerchio, aggancia, som, per, app, sca, uni } = M;
  const { pm, vec, fr, mul, inv, T, det, rg } = G;

  /* esempi che tornano: A simmetrica con autovettori (1,1) e (1,-1); F non iniettiva, con nucleo <(1,1)> e immagine <(1,-1)> */
  const A = [[2, 1], [1, 2]], a1 = [1, 1], a2 = [1, -1], F = [[1, -1], [-1, 1]], f = v => app(F, v), I2 = [[1, 0], [0, 1]];
  /* in quanti appelli su 23 (2022-2026, almeno una versione del compito) è uscito ogni argomento: conteggio in strumenti/conti/teoria.py */
  const CONTI = [['coniche', 9, 'd'], ['matrici simili', 5, 'p'], ['nucleo e immagine', 4, 'p'], ['formula di Grassmann', 4, 'e'], ['teorema spettrale', 4, 'e'], ['iniettiva ⇔ nucleo zero', 3, 'p'], ['autovettori ortogonali', 3, 'p'], ['lemma dello scambio', 3, 'e']];

  const pl = piano({ u: 1.42, c: [1.6, 1.7] }), centro = piano({ u: 1.5, c: [0, 0] });
  const sx = piano({ in: [.4, 3.9, 7.4, 8.6], u: .98, c: [0, 0] }), dx = piano({ in: [8.2, 3.9, 7.4, 8.6], u: .98, c: [0, 0] });
  const duePiani = al => { sx.fondo({ al, cornice: true }); dx.fondo({ al, cornice: true }); testo('V, da dove si parte', [4.1, 13], C.muted, { ui: true, size: 19, al }); testo('W, dove si arriva', [11.9, 13], C.muted, { ui: true, size: 19, al }); };
  const tipo = al => { freccia([7.1, 12.85], [8.9, 12.85], C.ink, { al, w: 3 }); testo('f', [8, 13.4], C.ink, { size: 25, al }); };
  const blocco = (t, p, col, al, o = {}) => { const l = o.l || 2.2, h = o.h || 1.6; rett(p[0] - l / 2, p[1] - h / 2, l, h, col, { al, pieno: o.pieno ?? .16, r: .25 }); testo(t, p, o.colTesto || col, { size: o.size || 28, al, ui: o.ui }); };
  const sm = M0 => pm(M0).replace('\\begin{pmatrix}', '{\\large\\left(\\begin{smallmatrix}').replace('\\end{pmatrix}', '\\end{smallmatrix}\\right)}');   /* matrice piccola, per il testo in linea */
  const fra = (P, a, b) => P(a) * (1 - (b == null ? 0 : P(b)));                /* visibile dal passo a al passo b */
  const ui = (t, p, col, al, o = {}) => testo(t, p, col, { ui: true, size: 19, al, ...o });
  const celle = (n, x, y, l, col, al, o = {}) => { for (let i = 0; i < n; i++) { const c = col(i); rett(x + i * l + .06, y, l - .12, o.h || l - .12, c, { al: al * (o.vis ? o.vis(i) : 1), pieno: .3, r: .14 }); if (o.testi) scritta(o.testi(i), [x + (i + .5) * l, y + (o.h || l - .12) / 2], c, { size: o.size || 22, al: al * (o.vis ? o.vis(i) : 1), alone: false }); } };

  LEZIONE({
    id: 'teoria', slides: [

/* 1 */ {
      id: 'inizio', titolo: 'Che cosa chiedono, contato davvero', dur: { 0: 1.2 },
      html: String.raw`
<p class="lead" data-s="0">Quest’anno l’appello dovrebbe avere <b>più teoria</b>. Sono i punti più facili da preparare a casa, perché gli argomenti <b>tornano</b>.</p>
<p data-s="0">Ho contato le domande di 23 appelli, dal 2022 al 2026. Ogni barra dice in quanti appelli è uscito quell’argomento. Quest’anno però il docente è cambiato: prendili come elenco di argomenti, non come previsione.</p>
<p data-s="1">In testa c’erano le <b class="c-dato">coniche</b>, 9 su 23, ma quest’anno pare che non ci siano. Se è così, puoi saltare la slide che ne parla.</p>
<p data-s="2">Poi le <b class="c-ris">dimostrazioni di poche righe</b>: matrici simili, nucleo e immagine sono sottospazi, il criterio di iniettività, gli autovettori di una matrice simmetrica.</p>
<p data-s="3">Infine gli <b class="c-base">enunciati</b>: Grassmann, teorema spettrale, scambio. Con 3 appelli ciascuno ci sono anche il teorema del rango e quello di Binet.</p>
<div data-s="4"><p>Alla fine di questa lezione saprai:</p><ul>
<li>scrivere le definizioni senza l’errore che costa il punto;</li>
<li>dire gli enunciati <b>con le ipotesi</b>;</li>
<li>rifare le dimostrazioni brevi, perché di ognuna conosci l’idea;</li>
<li>affrontare una domanda che non hai mai visto.</li></ul></div>`,
      disegna(P) {
        const G3 = { d: [C.dato, 1], p: [C.ris, 2], e: [C.base, 3] }, luce = g => { let a = 1; for (const k of [1, 2, 3]) a = mix(a, g === k ? 1 : .28, P(k)); return mix(a, 1, P(4)); };
        CONTI.forEach(([t, n, g], i) => { const y = 12.2 - i * 1.28, [col, k] = G3[g], al = luce(k) * P(0), l = n * .86 * sp(P.lin(0), .04 * i, .5 + .06 * i); scritta(t, [6.5, y], C.ink, { ui: true, size: 20, al, align: 'right' }); rett(6.8, y - .38, Math.max(.01, l), .76, col, { al, pieno: .45, r: .12 }); scritta(String(n), [7.15 + l, y], col, { ui: true, size: 21, al, align: 'left' }); });
        [['definizione o esempio', C.dato, 1.1], ['dimostrazione', C.ris, 6.9], ['enunciato', C.base, 11.1]].forEach(([t, col, x], i) => { const al = luce(i + 1) * P(0); rett(x, 1.35, .5, .5, col, { al, pieno: .45, r: .1 }); scritta(t, [x + .75, 1.6], C.ink, { ui: true, size: 18, al, align: 'left' }); });
      }
    },

/* 2 */ {
      id: 'foglio', titolo: 'Tre domande, tre modi di rispondere',
      html: String.raw`
<p data-s="0"><b>“Dare la definizione di…”</b> vuole una frase sola: di che oggetti parlo e quali condizioni devono valere. Per esempio: un vettore \(v\) è <b>autovettore</b> di \(A\) se \(\due{v\ne\zero}\) ed esiste \(\lambda\) con \(\due{Av=\lambda v}\). Se manca una condizione, la definizione è sbagliata.</p>
<p data-s="1"><b>“Enunciare il teorema…”</b> vuole <b>ipotesi</b> e <b>tesi</b>, senza dimostrazione. L’ipotesi è metà della risposta: “ogni matrice ha una base ortonormale di autovettori” è una frase falsa, “ogni matrice <b>simmetrica reale</b>…” è il teorema spettrale.</p>
<p data-s="2"><b>“Dimostrare che…”</b> vuole una catena che parte dall’ipotesi e arriva alla tesi. Accanto a ogni passaggio scrivi <b>perché</b> puoi farlo: una definizione, un’ipotesi o un teorema con il suo nome.</p>
<p data-s="3">Se c’è <b>“se e solo se”</b> le dimostrazioni sono due, una per verso. Scrivi \((\Rightarrow)\) e \((\Leftarrow)\) e trattale separatamente.</p>
<div class="box esame" data-s="4"><span class="tag">Quanto scrivere</span>Una definizione o un enunciato: due righe, 2–3 minuti. Una dimostrazione: da tre a sei righe, 8–10 minuti. Prima di cominciare scrivi sempre “Ipotesi: … Tesi: …”. Spesso, dopo averle scritte, il primo passaggio si vede da solo.</div>`,
      disegna(P) {
        const a = fra(P, 0, 1), b = fra(P, 1, 2), c = fra(P, 2, 3), d = P(3), k = P(1) > .5 ? P(2) > .5 ? 2 : 1 : 0;
        ['definizione', 'enunciato', 'dimostrazione'].forEach((t, i) => blocco(t, [3 + 5 * i, 12.4], i === k ? C.base : C.muted, P(0) * (i === k ? 1 : .5), { l: 4.5, h: 1.3, size: 21, ui: true }));
        blocco('v è un autovettore di A se', [8, 9.1], C.dato, a, { l: 10.5, h: 1.5, size: 23, ui: true }); blocco('v ≠ 0', [4.6, 5.6], C.due, a, { l: 4.6, h: 1.9, size: 32 }); blocco('Av = λv', [11.4, 5.6], C.due, a, { l: 4.6, h: 1.9, size: 32 }); ui('e', [8, 5.6], C.ink, a, { size: 23 }); ui('la condizione che si dimentica', [4.6, 3.9], C.errore, a, { size: 18 }); ui('per qualche numero λ', [11.4, 3.9], C.muted, a, { size: 18 });
        ui('ipotesi', [3.9, 9.5], C.dato, b, { size: 21 }); blocco('A simmetrica reale', [3.9, 7.7], C.dato, b, { l: 6.2, h: 2, size: 23, ui: true }); freccia([7.4, 7.7], [8.9, 7.7], C.ink, { al: b, w: 3.2 }); ui('tesi', [12.2, 9.5], C.ris, b, { size: 21 }); rett(9.2, 6.7, 6.2, 2, C.ris, { al: b, pieno: .16, r: .25 }); ui('base ortonormale', [12.3, 8.05], C.ris, b, { size: 21 }); ui('di autovettori', [12.3, 7.3], C.ris, b, { size: 21 }); ui('senza l’ipotesi la freccia non c’è più', [8, 4.6], C.errore, b, { size: 20 });
        const q = Math.max(c, d), R = [['v ∈ Ker f', C.dato, ''], ['f(v) = 0 = f(0)', C.ink, 'definizione di nucleo, f lineare'], ['v = 0', C.ris, 'f è iniettiva']];
        ui('Ipotesi: f lineare e iniettiva', [.8, 10.7], C.dato, q, { size: 20, align: 'left' }); ui('Tesi: Ker f = {0}', [.8, 9.8], C.ris, q, { size: 20, align: 'left' });
        R.forEach(([t, col, w], i) => { const al = q * (c > 0 && P(3) === 0 ? sp(P.lin(2), .2 * i, .4 + .25 * i) : 1), y = 8.1 - i * 2.1; blocco(t, [4.2, y], col, al, { l: 6, h: 1.25, size: 25 }); if (i) { freccia([4.2, y + 1.45], [4.2, y + .72], C.ink, { al, w: 2.6 }); ui(w, [7.7, y + 1.05], C.base, al, { size: 19, align: 'left' }); } });
        ui('(⇒) è questa.  (⇐) è un’altra dimostrazione, da scrivere a parte', [8, 1.6], C.base, d, { size: 18 });
      }
    },

/* 3 */ {
      id: 'defspazi', titolo: 'Definizioni: spazi e basi', stato: () => ({ u: 2, v: 2 }),
      html: String.raw`
<p data-s="0"><b>Sottospazio.</b> \(U\subseteq V\) è un sottospazio se \(\zero\in U\) e, per ogni \(u,u'\in U\) e \(\lambda\in\K\), anche \(u+u'\in U\) e \(\lambda u\in U\).<br><b class="c-errore">Errore tipico:</b> controllare solo i multipli. Qui \(U\) è l’unione dei due assi: contiene tutti i multipli dei suoi vettori, ma non le somme. Trascina \(\dato u\) e \(\due v\).</p>
<p data-s="1"><b>Indipendenza.</b> \(v_1,\dots,v_k\) sono indipendenti se \(\lambda_1v_1+\dots+\lambda_kv_k=\zero\) succede <b>solo</b> con \(\lambda_1=\dots=\lambda_k=0\). Dipendenti: succede anche con coefficienti <b>non tutti nulli</b>, come \(a+b-c=\zero\) nel disegno.<br><b class="c-errore">Errore tipico:</b> “esistono coefficienti nulli che danno \(\zero\)”. Questo è vero per qualunque lista di vettori.</p>
<p data-s="2"><b>Base.</b> Un insieme che <b>genera</b> \(V\) ed è <b>indipendente</b>. La <b>dimensione</b> è il numero di elementi di una base qualsiasi, e non dipende da quale scelgo.<br><b class="c-errore">Errore tipico:</b> dimenticare una delle due condizioni.</p>
<p data-s="3"><b>Somma.</b> \(U+W=\{u+w \mid u\in U,\ w\in W\}\). Se \(U\cap W=\{\zero\}\) la somma è <b>diretta</b> e si scrive \(U\oplus W\).<br><b class="c-errore">Errore tipico:</b> confondere la somma con l’unione. L’unione sono solo le due rette, la somma è tutto il piano.</p>
<div class="box ricorda" data-s="4"><span class="tag">Che cosa controllare</span>In una definizione rileggi i “per ogni” e gli “esiste”. Sono le parole che cambiano il significato.</div>`,
      maniglie: (P, st) => P(1) > .5 ? [] : [{ p: centro.p([st.u, 0]), col: C.dato, muovi: q => { st.u = clamp(aggancia(centro.inv(q)[0]), -4, 4); } }, { p: centro.p([0, st.v]), col: C.due, muovi: q => { st.v = clamp(aggancia(centro.inv(q)[1]), -3, 3); } }],
      disegna(P, st) {
        const z = fra(P, 0, 1), y = fra(P, 1, 2), x = fra(P, 2, 3), w = P(3); centro.fondo({ al: P(0) * .8, nomi: false });
        centro.retta([0, 0], [1, 0], C.base, { al: z, w: 4 }); centro.retta([0, 0], [0, 1], C.base, { al: z, w: 4 }); testo('U = unione dei due assi', [11.8, 2], C.base, { ui: true, size: 20, al: z });
        const u = [st.u, 0], v = [0, st.v], fuori = st.u && st.v; if (st.u) centro.freccia(u, C.dato, { al: z, testo: 'u', dy: 24 }); if (st.v) centro.freccia(v, C.due, { al: z, testo: 'v', dx: 22 });
        if (fuori) { centro.seg(u, som(u, v), C.muted, { al: z, dash: [6, 6] }); centro.seg(v, som(u, v), C.muted, { al: z, dash: [6, 6] }); centro.freccia(som(u, v), C.errore, { al: z, testo: 'u + v non sta in U' }); }
        const a = [3, 1], b = [-1, 2], c = som(a, b); centro.freccia(a, C.dato, { al: y, testo: 'a', a: 'meta', dy: 40 }); centro.freccia(b, C.due, { da: a, al: y, testo: 'b', a: 'meta', dx: 34 }); centro.freccia(per(-1, c), C.base, { da: c, al: y * sp(P.lin(1), .3, .9), testo: '−c', a: 'meta', dx: -30, dy: -8 }); ui('il giro si chiude: a + b − c = 0', [8, 1.6], C.ink, y, { size: 21 });
        centro.griglia(T([[2, 1], [-1, 1]]), { al: x, col: C.base }); centro.freccia([2, 1], C.dato, { al: x, testo: 'v_1' }); centro.freccia([-1, 1], C.due, { al: x, testo: 'v_2', dx: -8 }); ui('ogni punto si raggiunge, e in un modo solo', [8, 1.3], C.base, x, { size: 21 });
        centro.retta([0, 0], [2, 1], C.dato, { al: w, testo: 'U', w: 3 }); centro.retta([0, 0], [-1, 1], C.due, { al: w, testo: 'W', w: 3 }); centro.freccia([2, 1], C.dato, { al: w, testo: 'u', a: 'meta', dy: 40 }); centro.freccia([-1, 1], C.due, { al: w, da: [2, 1], dash: [7, 6], testo: 'w', a: 'meta', dx: 34 }); centro.freccia([1, 2], C.ris, { al: w, testo: 'u + w' }); ui('u + w non sta in nessuna delle due rette', [5.2, 1.3], C.ris, w, { size: 20 });
      }
    },

/* 4 */ {
      id: 'deffunzioni', titolo: 'Definizioni: funzioni e matrici', stato: () => ({ v: [2, 1] }),
      html: String.raw`
<p data-s="0"><b>Lineare.</b> \(f:V\to W\) è lineare se per ogni \(v,v'\in V\) e \(\lambda\in\K\) vale \(f(v+v')=f(v)+f(v')\) e \(f(\lambda v)=\lambda f(v)\). Qui \(f(x,y)=(x-y,\;y-x)\): trascina \(\dato v\).<br><b class="c-errore">Errore tipico:</b> controllare solo \(f(\zero)=\zero\). Non basta: anche \(x^2\) vale \(0\) in \(0\).</p>
<div class="uscita" data-s="0"><span data-tex="m"></span></div>
<p data-s="1"><b>Nucleo</b>: \(\due{\Ker\,f}=\{v\in V \mid f(v)=\zero\}\), sta in <b>partenza</b>. <b>Immagine</b>: \(\ris{\Im\,f}=\{f(v) \mid v\in V\}\), sta in <b>arrivo</b>.<br><b class="c-errore">Errore tipico:</b> metterli nello spazio sbagliato.</p>
<p data-s="2"><b>Rango</b> di una matrice: la dimensione dello spazio generato dalle colonne, cioè \(\dim\Im\) della funzione \(\underline x\mapsto F\underline x\). Qui \(F=${sm(F)}\) ha due colonne sulla stessa retta: rango \(1\).</p>
<p data-s="3"><b>Autovettore</b>: \(v\ne\zero\) con \(f(v)=\lambda v\). Qui \((1,-1)\mapsto(2,-2)\), quindi \(\lambda=2\); e \((1,1)\mapsto\zero\), quindi \(\lambda=0\).<br><b class="c-errore">Errore tipico:</b> dimenticare \(v\ne\zero\), o credere che \(\lambda=0\) sia vietato. È il vettore a non poter essere nullo, non il numero.</p>
<div class="box def" data-s="4"><span class="tag">Simili, diagonalizzabile</span>\(A\) e \(B\) sono <b>simili</b> se esiste \(H\) invertibile con \(B=H^{-1}AH\). \(A\) è <b>diagonalizzabile</b> se è simile a una matrice diagonale. Equivale a dire che \(\K^n\) ha una base di autovettori di \(A\).</div>`,
      uscite: st => ({ m: String.raw`\dato{v}=${vec(st.v)}\;\mapsto\;\ris{f(v)}=${vec(f(st.v))}` }),
      maniglie: (P, st) => P(3) > .5 ? [] : [{ p: sx.p(st.v), col: C.dato, muovi: q => { const v = aggancia(sx.inv(q)).map(x => clamp(x, -3, 3)); if (Math.abs(v[0] - v[1]) <= 3) st.v = v; } }],
      disegna(P, st) {
        duePiani(P(0)); const z = P(0) * (1 - P(3)), w = f(st.v); sx.retta([0, 0], a1, C.due, { al: P(1), w: 3, testo: 'Ker f', dx: -22 }); dx.retta([0, 0], a2, C.ris, { al: P(1), w: 3, testo: 'Im f', verso: -1, lato: -1, dx: 14, dy: 12 });
        sx.freccia(st.v, C.dato, { al: z, testo: 'v' }); if (w[0]) dx.freccia(w, C.ris, { al: z, testo: 'f(v)', dx: w[0] > 0 ? 22 : -22 }); else dx.punto([0, 0], C.ris, { al: z, testo: 'f(v) = 0', dx: 40 }); tipo(P(0));
        const q = P(3); sx.freccia(a2, C.base, { al: q, testo: '(1, −1)', dx: 30 }); dx.freccia(mix(a2, [2, -2], q), C.base, { al: q, testo: 'λ = 2', dx: 34, dy: -22 }); sx.freccia(a1, C.base, { al: q, testo: '(1, 1)', dx: 34, dy: 12 }); dx.punto([0, 0], C.base, { al: q, testo: 'λ = 0', dx: -38, dy: 20 });
        const m = P(2); matrice(F, [4.9, 2.1], { al: m, size: 27, cw: 1.35, rh: 1.1, nome: 'F =', col: () => C.ris }); ui('due colonne, una retta sola: rango 1', [7.3, 2.1], C.ris, m, { size: 19, align: 'left' });
      }
    },

/* 5 */ {
      id: 'defmetrica', titolo: 'Definizioni: prodotto scalare e matrici ortogonali', dur: { 1: 2, 2: 2 },
      html: String.raw`
<p data-s="0"><b>Prodotto scalare.</b> Una forma bilineare, simmetrica e <b>definita positiva</b>: \(g(v,v)\gt0\) per ogni \(v\ne\zero\). Per esempio \(g(v,v)=x^2+y^2\). La curva \(g(v,v)=1\) è un cerchio: in ogni direzione la incontro.</p>
<p data-s="1"><b>Nucleo di una forma.</b> \(\Ker(g)=\{v \mid g(v,w)=0\ \text{per ogni }w\}\). Se non è \(\{\zero\}\) la forma è <b>degenere</b>. Con \(g(v,v)=x^2\) il cerchio si apre in due rette: tutto l’asse \(y\) è nel nucleo.</p>
<p data-s="2"><b>Vettore isotropo.</b> \(g(v,v)=0\). Con \(x^2-y^2\) sono isotropi i vettori sulle due diagonali, per esempio \((1,1)\).<br><b class="c-errore">Errore tipico:</b> confondere isotropi e nucleo. Qui il nucleo è \(\{\zero\}\), perché la matrice ha determinante \(-1\), ma gli isotropi ci sono.</p>
<p data-s="3"><b>Matrice ortogonale.</b> \(A^TA=I\), cioè \(A^{-1}=A^T\). Vuol dire che le colonne sono una base <b>ortonormale</b>.<br><b class="c-errore">Errore tipico:</b> fermarsi a “colonne perpendicolari”. \({\large\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)}\) non è ortogonale: le colonne sono lunghe \(\sqrt2\). Bisogna dividere per \(\sqrt2\).</p>
<div class="box ricorda" data-s="4"><span class="tag">In una riga</span>Nucleo: ortogonale a <b>tutti</b>. Isotropo: ortogonale a <b>sé stesso</b>. Chi sta nel nucleo è isotropo, il viceversa è falso.</div>`,
      disegna(P) {
        const z = 1 - P(3), al = P(0) * z, d = mix(mix(1, 0, P(1)), -1, P(2)), Y = d > .02 ? Math.min(4.6, 1 / Math.sqrt(d)) : 4.6; centro.fondo({ al: P(0) * (z > .5 ? .9 : 0) });
        for (const s of [1, -1]) centro.curva(y => [s * Math.sqrt(Math.max(0, 1 - d * y * y)), y], -Y, Y, C.dato, { al, w: 3.4 });
        const n = fra(P, 1, 2), i = P(2) * z; centro.retta([0, 0], [0, 1], C.due, { al: n, w: 4 }); ui('nucleo', centro.p([.45, 2.6]), C.due, n, { size: 21 }); for (const s of [1, -1]) centro.retta([0, 0], [1, s], C.due, { al: i, w: 2.6, dash: [8, 7] }); centro.freccia([1, 1], C.due, { al: i, testo: '(1, 1) isotropo', dx: 74, dy: 10 });
        testo(P(2) > .5 ? 'x^2 − y^2 = 1' : P(1) > .5 ? 'x^2 = 1' : 'x^2 + y^2 = 1', [8, 1.4], C.dato, { size: 28, al: al });
        const q = P(3), g1 = piano({ in: [.5, 3.4, 7.2, 8.4], u: 2, c: [.2, 0] }), g2 = piano({ in: [8.3, 3.4, 7.2, 8.4], u: 2, c: [.2, 0] }), r = Math.SQRT1_2;
        [[g1, 1, C.errore, 'non ortogonale', 'lunghe √2'], [g2, r, C.ris, 'ortogonale', 'lunghe 1']].forEach(([g, k, col, t, s], j) => { g.fondo({ al: q * .8, nomi: false }); g.curva(x => [Math.cos(x), Math.sin(x)], 0, 2 * Math.PI, C.muted, { al: q * .8, w: 1.6 }); g.freccia([k, k], col, { al: q, w: 4 }); g.freccia([k, -k], col, { al: q, w: 4 }); g.retto([0, 0], a1, a2, C.ink, { al: q, l: .4 }); ui(t, [4.1 + 7.8 * j, 12.6], col, q, { size: 22 }); ui('colonne perpendicolari, ' + s, [4.1 + 7.8 * j, 2.4], C.ink, q, { size: 18 }); });
      }
    },

/* 6 */ {
      id: 'enunciati', titolo: 'Gli enunciati, con le ipotesi', stato: () => ({ k: 1 }),
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Teorema del rango</span>\(f:V\to W\) lineare, \(V\) di dimensione finita: \[\due{\dim\Ker\,f}+\ris{\dim\Im\,f}=\dim V\] La somma dà la dimensione dello spazio di <b>partenza</b>.</div>
<div class="cursori" data-s="0"><label><span>\(\dim\Ker\,f\), con \(f:\R^4\to\R^3\)</span> <input type="range" data-st="k" min="1" max="4" step="1"><output data-out="k"></output></label></div>
<div class="box def" data-s="1"><span class="tag">Formula di Grassmann</span>\(U,W\le V\) di dimensione finita: \[\dim(U+W)=\dim U+\dim W-\dim(U\cap W)\]</div>
<div class="box def" data-s="2"><span class="tag">Rouché–Capelli</span>\(A\) matrice \(m\times n\). \(A\underline x=\underline b\) ha soluzioni se e solo se \(\rg(A)=\rg(A\mid\underline b)\). In quel caso dipendono da \(n-\rg(A)\) parametri.</div>
<div class="box def" data-s="3"><span class="tag">Binet</span>\(A,B\) quadrate dello <b>stesso ordine</b>: \(\det(AB)=\det(A)\det(B)\). Con la somma non vale niente di simile.</div>
<div class="box def" data-s="4"><span class="tag">Criterio di diagonalizzabilità</span>\(A\) è diagonalizzabile su \(\K\) se e solo se il polinomio caratteristico ha <b>tutte le radici in</b> \(\K\) <b>e</b> per ogni autovalore la molteplicità geometrica è uguale a quella algebrica.</div>
<div class="box def" data-s="5"><span class="tag">Teorema spettrale</span>Se \(A\) è <b>reale e simmetrica</b>, \(\R^n\) ha una base ortonormale di autovettori di \(A\). Cioè esiste \(Q\) ortogonale con \(Q^TAQ\) diagonale.</div>`,
      uscite: st => ({ k: String(st.k) }),
      disegna(P, st) {
        const z = 1 - P(3), a = P(0) * z, b = P(1) * z, c = P(2) * z, l = 1.35, x0 = .9;
        ui('dim V = 4', [x0 + 2 * l, 12.9], C.ink, a, { size: 20 }); celle(4, x0, 11, l, i => i < st.k ? C.due : C.ris, a); ui(`Ker: ${st.k}`, [9.4, 12], C.due, a, { size: 22 }); ui(`Im: ${4 - st.k}`, [12.6, 12], C.ris, a, { size: 22 }); ui(st.k === 1 ? 'f è suriettiva su R³' : st.k === 4 ? 'f è la funzione nulla' : 'f non è suriettiva', [11, 10.95], C.muted, a, { size: 19 });
        celle(4, x0, 7, l, i => i === 2 ? C.base : i < 2 ? C.dato : C.due, b); graffa(x0 + .1, x0 + 3 * l - .1, 8.45, C.dato, { al: b, testo: 'U: 3', colTesto: C.dato, ui: true, size: 20 }); graffa(x0 + 2 * l + .1, x0 + 4 * l - .1, 6.85, C.due, { al: b, verso: -1, testo: 'W: 2', colTesto: C.due, ui: true, size: 20 }); testo('dim(U + W) = 3 + 2 − 1 = 4', [11.2, 7.9], C.ink, { size: 25, al: b }); ui('la casella comune si conta una volta sola', [11.2, 6.9], C.base, b, { size: 18 });
        const o = { size: 23, cw: .95, rh: .85, barra: 2, al: c }; matrice([[1, 2, 3], [0, 1, 4], [0, 0, 0]], [3.4, 2.9], o); ui('soluzioni', [3.4, 1.05], C.ris, c, { size: 19 }); matrice([[1, 2, 3], [0, 1, 4], [0, 0, 5]], [8.6, 2.9], { ...o, evid: (i, j) => i === 2 ? C.errore : null }); ui('nessuna: 0 = 5', [8.6, 1.05], C.errore, c, { size: 19 }); testo('rg(A | b) > rg(A)', [13.1, 2.9], C.errore, { size: 24, al: c });
        const g = piano({ in: [.4, 9.4, 15.2, 4], u: .95, c: [7, 1.5] }), d = P(3), Q = (o, M0, col, t, tt) => { const p = v => som(o, app(M0, v)); g.poligono([p([0, 0]), p([1, 0]), p([1, 1]), p([0, 1])], col, { al: d, pieno: .3 }); ui(t, som(g.p(som(o, app(M0, [.5, .5]))), [0, 0]), C.ink, d, { size: 21 }); void tt; };
        Q([.3, .4], I2, C.muted, '1'); Q([4.6, .4], [[2, 0], [0, 1]], C.dato, '2'); Q([10.2, .4], mul([[1, .5], [0, 3]], [[2, 0], [0, 1]]), C.ris, '6'); freccia([2.85, 10.3], [4.4, 10.3], C.dato, { al: d, w: 3 }); testo('B', [3.5, 10.9], C.dato, { size: 24, al: d }); ui('det 2', [3.5, 9.7], C.dato, d, { size: 18 }); freccia([7.9, 10.3], [9.9, 10.3], C.base, { al: d, w: 3 }); testo('A', [8.9, 10.9], C.base, { size: 24, al: d }); ui('det 3', [8.9, 9.7], C.base, d, { size: 18 });
        const e = P(4), m = { size: 25, cw: 1.1, rh: .95, al: e }; matrice([[2, 0], [0, 2]], [2.5, 7], m); ui('alg 2, geo 2: sì', [5.9, 7], C.ris, e, { size: 20 }); matrice([[2, 1], [0, 2]], [10, 7], m); ui('alg 2, geo 1: no', [13.4, 7], C.errore, e, { size: 20 });
        const s = P(5), h = piano({ in: [.6, .5, 5.2, 4.4], u: 1.05, c: [0, 0] }); h.fondo({ al: s, nomi: false }); h.freccia(per(1.5, a1), C.base, { al: s, testo: 'v_1', dx: 6 }); h.freccia(per(1.5, a2), C.base, { al: s, testo: 'v_2', dx: 8 }); h.retto([0, 0], a1, a2, C.ink, { al: s }); testo('A = A^T', [8, 2.8], C.dato, { size: 27, al: s }); freccia([9.4, 2.8], [10.6, 2.8], C.ink, { al: s, w: 3 }); testo('Q^TAQ = D', [13, 2.8], C.ris, { size: 27, al: s });
      }
    },

/* 7 */ {
      id: 'coniche', titolo: 'Coniche: definizione ed esempio pronti (anni scorsi)', stato: () => ({ c: [1, -1] }), vivo: (P) => P(1) < .5,
      html: String.raw`
<p data-s="0"><b>Ellisse</b>: il luogo dei punti del piano per cui la <b>somma</b> delle distanze da due punti fissi, i fuochi, è costante. Guarda i due numeri: cambiano, ma la somma resta \(8\).</p>
<p data-s="1"><b>Iperbole</b>: è costante la <b>differenza</b> delle distanze dai fuochi, in valore assoluto e non nulla. <b>Parabola</b>: punti equidistanti da un punto, il fuoco, e da una retta che non lo contiene, la direttrice.</p>
<p data-s="2">Poi chiedono un esempio: “una conica con centro in…”. Parti dalla forma canonica e al posto di \(x,y\) metti \(x-x_0,\ y-y_0\). Trascina il centro.</p>
<div class="uscita" data-s="2"><span data-tex="e"></span></div>
<p data-s="3">Se deve anche <b>passare per un punto</b>, scegli \(b\) di conseguenza. Centro \((2,1)\), passaggio per \((2,3)\): il punto è \(2\) più in alto del centro, quindi \(b=2\). \[\frac{(x-2)^2}{9}+\frac{(y-1)^2}{4}=1\]</p>
<div class="box ricorda" data-s="4"><span class="tag">Casi speciali da avere in tasca</span><ul>
<li><b>degenere</b> vuol dire che la matrice \(3\times3\) ha determinante \(0\): \(x^2-y^2=0\) sono due rette;</li>
<li>un solo punto reale: \(x^2+y^2=0\), degenere anche lei;</li>
<li>nessun punto reale: \(x^2+y^2+1=0\), che però <b>non</b> è degenere: la matrice è \(I\).</li></ul></div>`,
      uscite: st => { const q = (v, x) => x ? `(${v}${x > 0 ? '-' : '+'}${Math.abs(x)})^2` : `${v}^2`; return { e: String.raw`\frac{${q('x', st.c[0])}}{4}+${q('y', st.c[1])}=1` }; },
      maniglie: (P, st) => P(2) > .5 && P(3) < .5 ? [{ p: centro.p(st.c), col: C.base, muovi: q => { const v = aggancia(centro.inv(q)); st.c = [clamp(v[0], -3, 3), clamp(v[1], -3, 3)]; } }] : [],
      disegna(P, st, t) {
        const z = fra(P, 0, 1), g = piano({ u: 1.35, c: [0, 0] }), s = t * .7, p = [4 * Math.cos(s), Math.sqrt(7) * Math.sin(s)], d1 = Math.hypot(p[0] + 3, p[1]), d2 = 8 - d1; g.fondo({ al: z * .7, nomi: false }); g.curva(x => [4 * Math.cos(x), Math.sqrt(7) * Math.sin(x)], 0, 2 * Math.PI, C.dato, { al: z }); g.seg([-3, 0], p, C.base, { al: z, w: 3 }); g.seg([3, 0], p, C.due, { al: z, w: 3 }); g.punto([-3, 0], C.base, { al: z, testo: 'F_1', dy: 22 }); g.punto([3, 0], C.due, { al: z, testo: 'F_2', dy: 22 }); g.punto(p, C.ink, { al: z, r: 7 });
        const n = x => M.num(x, 1).replace('.', ','); scritta(n(d1), [5.2, 1.5], C.base, { ui: true, size: 26, al: z }); scritta('+', [6.6, 1.5], C.ink, { ui: true, size: 26, al: z }); scritta(n(8 - +d1.toFixed(1)), [8, 1.5], C.due, { ui: true, size: 26, al: z }); scritta('= 8', [9.8, 1.5], C.ink, { ui: true, size: 26, al: z }); void d2;
        const y = fra(P, 1, 2), L = piano({ in: [.4, 2.6, 7.4, 10], u: 1.1, c: [0, 0] }), R = piano({ in: [8.2, 2.6, 7.4, 10], u: 1.1, c: [0, 1.6] }); L.fondo({ al: y * .7, nomi: false }); R.fondo({ al: y * .7, nomi: false });
        for (const k of [1, -1]) L.curva(x => [k * 1.2 * Math.cosh(x), 1.6 * Math.sinh(x)], -1.8, 1.8, C.dato, { al: y }); const h = [1.2 * Math.cosh(1), 1.6 * Math.sinh(1)]; L.seg([-2, 0], h, C.base, { al: y, w: 2.6 }); L.seg([2, 0], h, C.due, { al: y, w: 2.6 }); L.punto([-2, 0], C.base, { al: y, testo: 'F_1', dy: 22 }); L.punto([2, 0], C.due, { al: y, testo: 'F_2', dy: 22 }); L.punto(h, C.ink, { al: y }); ui('iperbole: differenza', [4.1, 1.6], C.ink, y, { size: 20 });
        R.curva(x => [x, x * x / 4], -3.4, 3.4, C.dato, { al: y }); R.retta([0, -1], [1, 0], C.due, { al: y, dash: [8, 6] }); const q = [2.4, 1.44]; R.seg([0, 1], q, C.base, { al: y, w: 2.6 }); R.seg(q, [2.4, -1], C.due, { al: y, w: 2.6 }); R.punto([0, 1], C.base, { al: y, testo: 'F', dx: -18, dy: -10 }); R.punto(q, C.ink, { al: y }); ui('direttrice', R.p([-1.9, -1.4]), C.due, y, { size: 18 }); ui('parabola: distanze uguali', [11.9, 1.6], C.ink, y, { size: 20 });
        const w = P(2) * (1 - P(4)), k = P(3), cc = mix(st.c, [2, 1], k), a = mix(2, 3, k), b = mix(1, 2, k); centro.fondo({ al: w, numeri: 1 }); centro.curva(x => [cc[0] + a * Math.cos(x), cc[1] + b * Math.sin(x)], 0, 2 * Math.PI, C.dato, { al: w }); centro.punto(cc, C.base, { al: w, testo: 'centro', dy: 22 }); centro.punto([2, 3], C.ris, { al: w * k, r: 7, testo: '(2, 3)' }); centro.seg([2, 1], [2, 3], C.ris, { al: w * k, dash: [6, 6], testo: 'b = 2', lato: -1 });
        const e = P(4); [['x^2 − y^2 = 0', 'due rette', 0], ['x^2 + y^2 = 0', 'un punto', 1], ['x^2 + y^2 + 1 = 0', 'nessun punto', 2]].forEach(([eq, d, i]) => { const x = .4 + 5.15 * i, g = piano({ in: [x, 5, 4.9, 5.2], u: 1, c: [0, 0] }); g.fondo({ al: e * .8, nomi: false, cornice: true }); if (i === 0) { g.retta([0, 0], a1, C.dato, { al: e, w: 3.2 }); g.retta([0, 0], a2, C.dato, { al: e, w: 3.2 }); } if (i === 1) g.punto([0, 0], C.dato, { al: e, r: 8 }); testo(eq, [x + 2.45, 11.1], C.dato, { size: 24, al: e }); ui(d, [x + 2.45, 4.1], C.ink, e, { size: 20 }); ui(i < 2 ? 'degenere' : 'non degenere', [x + 2.45, 3.2], i < 2 ? C.due : C.ris, e, { size: 19 }); });
      }
    },

/* 8 */ {
      id: 'sottospazi', titolo: 'Dimostrazione: nucleo e immagine sono sottospazi',
      html: String.raw`
<p data-s="0">Per ogni \(f:V\to W\) lineare, \(\Ker\,f\le V\) e \(\Im\,f\le W\). Prima mossa, comune ai due: \[f(\zero)=f(0\cdot\zero)=0\cdot f(\zero)=\zero\] Quindi lo zero sta sia nel nucleo sia nell’immagine.</p>
<p data-s="1"><b>Nucleo.</b> Siano \(\due{v_1,v_2}\in\Ker\,f\) e \(\lambda,\mu\in\K\). Allora \[f(\lambda v_1+\mu v_2)=\lambda f(v_1)+\mu f(v_2)=\zero\] quindi \(\lambda v_1+\mu v_2\in\Ker\,f\): sommando due vettori della retta magenta non si esce dalla retta.</p>
<p data-s="2"><b>Immagine.</b> Siano \(\ris{w_1,w_2}\in\Im\,f\). Per definizione esistono \(v_1,v_2\) con \(w_1=f(v_1)\) e \(w_2=f(v_2)\). Allora \[\lambda w_1+\mu w_2=f(\lambda v_1+\mu v_2)\in\Im\,f\]</p>
<div class="box spiega" data-s="3"><span class="tag">Le due varianti che chiedono</span>Se \(L\le V\), anche \(f(L)\le W\): è il conto dell’immagine, con \(v_1,v_2\) presi in \(L\). Se \(Z\le W\), anche \(f^{-1}(Z)\le V\): è il conto del nucleo, con “sta in \(Z\)” al posto di “è zero”.</div>
<div class="box att" data-s="4"><span class="tag">Dove si sbaglia</span>Nell’immagine, scrivere “sia \(w=f(v)\)” con un \(v\) solo per tutti e due i vettori. Servono due vettori di partenza, uno per ciascuno.</div>`,
      disegna(P) {
        duePiani(P(0)); sx.punto([0, 0], C.ink, { al: P(0) * (1 - P(1)), testo: '0', r: 7, dx: -16 }); dx.punto([0, 0], C.ink, { al: P(0) * (1 - P(1)), testo: 'f(0) = 0', r: 7, dx: 54, dy: -16 }); tipo(P(0));
        const k = fra(P, 1, 2), m = P(2); sx.retta([0, 0], a1, C.due, { al: P(1), w: mix(3, 1.6, m), testo: 'Ker f', verso: -1, dx: 30, dy: 18 }); sx.freccia(a1, C.due, { al: k, testo: 'v_1', a: 'meta', w: 5 }); sx.freccia([1.6, 1.6], C.due, { al: k * sp(P.lin(1), .3, .9), da: a1, testo: 'v_2', a: 'meta', w: 5 }); dx.punto([0, 0], C.due, { al: k, r: 8, testo: 'tutti vanno in 0', dy: 26 });
        dx.retta([0, 0], a2, C.ris, { al: m, w: 1.8, testo: 'Im f', verso: -1, lato: -1, dx: 14, dy: 12 }); const v = [2, 1], u = [1, -1], q = sp(P.lin(2), .3, .9); sx.freccia(v, C.dato, { al: m, testo: 'v_1' }); sx.freccia(u, C.dato, { al: m, testo: 'v_2', dx: 8 }); sx.freccia(som(v, u), C.dato, { al: m * q, dash: [7, 6], testo: 'v_1 + v_2', dy: 24, dx: -8 }); dx.freccia(f(v), C.ris, { al: m, w: 5, testo: 'w_1', a: 'meta', dx: 6, dy: 2 }); dx.freccia(f(u), C.ris, { al: m * q, w: 5, da: f(v), testo: 'w_2', a: 'meta', dx: 6 });
        ui(m > .5 ? 'v_1 + v_2 va in w_1 + w_2: la somma resta nell’immagine' : 'v_1 + v_2 resta sulla retta: va in 0 anche lei', [8, 2.4], m > .5 ? C.ris : C.due, P(1) * (m > .5 ? m * 2 - 1 : 1 - m * 2), { size: 20 });
      }
    },

/* 9 */ {
      id: 'iniettiva', titolo: 'Dimostrazione: f è iniettiva se e solo se Ker f = {0}', stato: () => ({ k: 2 }),
      html: String.raw`
<p data-s="0">\(f:V\to W\) lineare. <b>Iniettiva</b> vuol dire: \(f(v_1)=f(v_2)\) solo se \(v_1=v_2\). Il teorema dice che basta guardare chi va in \(\zero\).</p>
<p data-s="1">\((\Rightarrow)\) <b>Ipotesi:</b> \(f\) iniettiva. Sia \(\due v\in\Ker\,f\). Allora \[f(\due v)=\zero=f(\zero)\] Due vettori con la stessa immagine: per l’iniettività sono uguali, \(\due v=\zero\).</p>
<p data-s="2">\((\Leftarrow)\) <b>Ipotesi:</b> \(\Ker\,f=\{\zero\}\). Sia \(f(v_1)=f(v_2)\). Porto tutto da una parte e uso la linearità: \[f(v_1-v_2)=f(v_1)-f(v_2)=\zero\] Quindi \(v_1-v_2\in\Ker\,f=\{\zero\}\), cioè \(v_1=v_2\).</p>
<p data-s="3">Il disegno mostra che cosa succede quando il nucleo <b>non</b> è zero. Trascina \(\base{v_2}\) lungo la retta tratteggiata: la differenza \(\due{v_2-v_1}\) resta nel nucleo e l’immagine non si muove. Tutta la retta finisce in un punto.</p>
<div class="box att" data-s="4"><span class="tag">Dove si sbaglia</span>“\(f(\zero)=\zero\), quindi il nucleo è zero”. No: \(\zero\) sta sempre nel nucleo. La domanda è se c’è <b>solo</b> lui. E ricordati di dire dove usi che \(f\) è lineare: senza, il criterio è falso. Per esempio \(x^2=0\) solo per \(x=0\), ma \(x^2\) non è iniettiva.</div>`,
      maniglie: (P, st) => P(3) > .5 ? [{ p: sx.p([1 + st.k, -1 + st.k]), col: C.base, muovi: q => { const v = sx.inv(q); st.k = clamp(aggancia((v[0] + v[1]) / 2, .5), -2, 2.5); } }] : [],
      disegna(P, st) {
        duePiani(P(0)); tipo(P(0)); sx.retta([0, 0], a1, C.due, { al: P(0), w: mix(3, 1.8, P(2)), testo: 'Ker f', verso: -1, dx: 30, dy: 18 });
        const a = fra(P, 1, 2), b = P(2), v1 = [1, -1], d = per(st.k, a1), v2 = som(v1, d), w = f(v1); sx.freccia([2, 2], C.due, { al: a, testo: 'v' }); sx.punto([0, 0], C.ink, { al: a, r: 7, testo: '0', dx: -18, dy: -4 }); dx.punto([0, 0], C.ris, { al: a, r: 8, testo: 'f(v) = f(0) = 0', dy: 28 });
        sx.retta(v1, a1, C.muted, { al: P(3), dash: [6, 6] }); sx.freccia(v1, C.dato, { al: b, testo: 'v_1', dx: 6 }); sx.freccia(v2, C.base, { al: b, testo: 'v_2', dx: 14 }); if (st.k) sx.freccia(d, C.due, { da: v1, al: b, dash: [7, 6], testo: 'v_2 − v_1', a: 'meta', dx: 62, dy: 26, libera: true }); if (st.k) sx.freccia(d, C.due, { al: b * .9, w: 2.4 });
        dx.freccia(w, C.ris, { al: b, testo: 'f(v_1) = f(v_2)', dx: -50, dy: 16 }); ui('v_2 − v_1 sta nel nucleo, quindi le due immagini coincidono', [8, 2.4], C.due, b, { size: 20 });
      }
    },

/* 10 */ {
      id: 'isomorfismo', titolo: 'Dimostrazione: f da Rⁿ a Rⁿ è un isomorfismo se e solo se è iniettiva', stato: () => ({ k: 0 }),
      html: String.raw`
<p data-s="0">Un <b>isomorfismo</b> è una funzione lineare biiettiva. Qui le dimensioni di partenza e arrivo sono <b>uguali</b>, e questo rende gratis la suriettività.</p>
<p data-s="1">\((\Rightarrow)\) Un isomorfismo è biiettivo, quindi in particolare è iniettivo. Finito.</p>
<p data-s="2">\((\Leftarrow)\) Se \(f\) è iniettiva, \(\Ker\,f=\{\zero\}\). Per il <b>teorema del rango</b> \[\dim\Im\,f=n-\dim\Ker\,f=n-0=n\]</p>
<p data-s="3">\(\Im\,f\) è un sottospazio di \(\R^n\) e ha dimensione \(n\): allora è <b>tutto</b> \(\R^n\). Quindi \(f\) è anche suriettiva, cioè biiettiva. Prova ad aumentare il nucleo: l’immagine non riempie più l’arrivo.</p>
<div class="cursori" data-s="3"><label><span>\(\dim\Ker\,f\), con \(f:\R^3\to\R^3\)</span> <input type="range" data-st="k" min="0" max="3" step="1"><output data-out="k"></output></label></div>
<div class="box att" data-s="4"><span class="tag">L’ipotesi che conta</span>Se le dimensioni sono diverse non vale: \(f(x,y,z)=(x,y,z,0)\) da \(\R^3\) a \(\R^4\) è iniettiva, ma la quarta direzione non la raggiunge mai. In generale da \(\R^n\) a \(\R^m\): se \(n\gt m\) non può essere iniettiva, se \(n\lt m\) non può essere suriettiva.</div>`,
      uscite: st => ({ k: String(st.k) }),
      disegna(P, st) {
        const al = P(0), k = st.k, q = P(4), h = 2.3, y0 = 3.2, xa = 2.2, xb = 10.6, l = 3, fr1 = P(1), im = P(2); testo('R^3', [xa + l / 2, 11.4], C.dato, { size: 28, al, dritto: true }); testo(q > .5 ? 'R^4' : 'R^3', [xb + l / 2, mix(11.4, 13.05, q)], C.ink, { size: 28, al, dritto: true });
        for (let i = 0; i < 3; i++) { const y = y0 + (2 - i) * h, m = y + h / 2 - .1, ker = i >= 3 - k, c = ker ? C.due : C.dato; rett(xa, y, l, h - .2, c, { al, pieno: .24, r: .2 }); ui(ker ? 'nucleo' : 'e_' + (i + 1), [xa + l / 2, m], c, al, { size: ker ? 20 : 25 }); rett(xb, y, l, h - .2, C.muted, { al: al * (1 - im), pieno: .06, r: .2 }); rett(xb, y, l, h - .2, ker ? C.errore : C.ris, { al: im, pieno: ker ? .06 : .24, r: .2 }); ui(ker ? 'non raggiunta' : 'immagine', [xb + l / 2, m], ker ? C.errore : C.ris, im, { size: 20 });
          if (!ker) freccia([xa + l + .3, m], [mix(xa + l + .4, xb - .3, fr1), m], C.ris, { al: fr1, w: 3.2 }); else { freccia([xa + l + .3, m], [7.4, m], C.due, { al: fr1, w: 3.2 }); testo('0', [7.8, m], C.due, { size: 26, al: fr1, dritto: true }); } }
        ui('direzioni di partenza e di arrivo: tante quante', [8, 1.6], C.muted, al * (1 - fr1), { size: 20 }); ui('nessuna direzione si perde', [8, 1.6], C.ris, fra(P, 1, 2), { size: 21 }); if (!k) graffa(xb, xb + l, 2.95, C.ris, { al: P(3) * (1 - q), verso: -1 });
        rett(xb, y0 + 3 * h, l, 1.5, C.errore, { al: q, pieno: .06, r: .2 }); ui('mai raggiunta', [xb + l / 2, y0 + 3 * h + .75], C.errore, q, { size: 20 });
        testo(`${k} + ${3 - k} = 3`, [xa + l / 2, 1.9], C.ink, { size: 27, al: im, dritto: true }); ui('Ker + Im = partenza', [xa + l / 2, 1.05], C.muted, im, { size: 18 }); ui(q > .5 ? k ? 'né iniettiva né suriettiva' : 'iniettiva, non suriettiva' : k ? 'né iniettiva né suriettiva' : 'iniettiva e suriettiva', [xb + l / 2 - .3, 1.4], k || q > .5 ? C.errore : C.ris, P(3), { size: 21 });
      }
    },

/* 11 */ {
      id: 'sostituzione', titolo: 'Lemma dello scambio: un vettore alla volta', stato: () => ({ w: [2, 3] }), dur: { 1: 2 },
      html: String.raw`
<p data-s="0">L’idea: in una base posso togliere un vettore e metterne un altro, se quello nuovo <b>usa davvero</b> quello che tolgo. Base \(\dato{v_1}=(2,1)\), \(\base{v_2}=(0,1)\). Trascina \(\due w\).</p>
<div class="uscita" data-s="0"><span data-tex="w"></span></div>
<p data-s="1"><b>Genera.</b> Se \(w=\lambda_1v_1+\lambda_2v_2\) con \(\lambda_1\ne0\), posso ricavare \(v_1\): \[\dato{v_1}=\tfrac1{\lambda_1}\big(\due w-\lambda_2\base{v_2}\big)\] Quindi \(w\) e \(v_2\) generano anche \(v_1\), e perciò tutto lo spazio. Il reticolo si deforma ma copre ancora il piano.</p>
<p data-s="2"><b>Indipendente.</b> Sia \(\mu w+\mu_2v_2=\zero\). Sostituisco \(w\): \[(\mu\lambda_1)\,v_1+(\mu\lambda_2+\mu_2)\,v_2=\zero\] \(v_1,v_2\) sono indipendenti, quindi \(\mu\lambda_1=0\). Ma \(\lambda_1\ne0\), allora \(\mu=0\) e poi \(\mu_2=0\).</p>
<p data-s="3">E se \(\lambda_1=0\)? Allora \(w\) è un multiplo di \(v_2\), come \(\errore{w'}=2v_2\): messo al posto di \(v_1\) lascia due vettori allineati. Provalo trascinando \(w\) sull’asse verticale.</p>
<div class="box def" data-s="4"><span class="tag">Sostituzione</span>\(\{v_1,\dots,v_n\}\) base e \(w=\lambda_1v_1+\dots+\lambda_nv_n\) con \(\lambda_k\ne0\). Allora mettendo \(w\) al posto di \(v_k\) si ha ancora una base. La dimostrazione è la stessa, con più addendi.</div>`,
      uscite: st => { const a = st.w[0] / 2, b = st.w[1] - a; return { w: String.raw`\due w=${G.pol([a, b], ['\\dato{v_1}', '\\base{v_2}'], '\\underline0')}` + (a ? '' : String.raw`\quad\errore{\text{non sostituisce }v_1}`) }; },
      maniglie: (P, st) => [{ p: pl.p(st.w), col: C.due, muovi: q => { const v = aggancia(pl.inv(q)); if (v[0] || v[1]) st.w = [clamp(v[0], -3, 6), clamp(v[1], -2, 5)]; } }],
      disegna(P, st) {
        const v1 = [2, 1], v2 = [0, 1], w = st.w, a = w[0] / 2, b = w[1] - a, k = P(1), ok = !!w[0]; pl.fondo({ al: P(0) * .7 }); if (ok) pl.griglia(T([mix(v1, w, k), v2]), { al: P(0) * .9, col: k > .5 ? C.due : C.dato }); else pl.griglia(T([v1, v2]), { al: P(0) * (1 - k) * .9 });
        pl.freccia(per(a, v1), C.dato, { al: P(0) * (1 - k) * .8, dash: [7, 6], w: 2.4, libera: true }); pl.freccia(per(b, v2), C.base, { da: per(a, v1), al: P(0) * (1 - k) * .8, dash: [7, 6], w: 2.4, libera: true });
        pl.freccia(v1, C.dato, { al: P(0) * (1 - k * .55), testo: 'v_1', w: 4, dy: 14 }); pl.freccia(v2, C.base, { al: P(0), testo: 'v_2', w: 4, dx: -20 }); pl.freccia(w, ok ? C.due : C.errore, { al: P(0), testo: 'w', w: 4, dx: 12 }); const e = P(3) * (ok ? 1 : 0); pl.freccia([0, 2], C.errore, { al: e, testo: "w' = 2v_2", dx: -44, w: 3.4 });
        ui(ok ? (k > .5 ? 'reticolo di w e v_2: copre tutto' : 'reticolo di v_1 e v_2') : 'w e v_2 allineati: non è una base', [11.2, 1.1], ok ? (k > .5 ? C.due : C.dato) : C.errore, P(0), { size: 20 });
      }
    },

/* 12 */ {
      id: 'scambio', titolo: 'Lemma dello scambio: enunciato e dimostrazione', dur: { 1: 2 },
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Lemma dello scambio (Steinitz)</span>\(\dato{v_1,\dots,v_n}\) base di \(V\) e \(\due{w_1,\dots,w_r}\) indipendenti. Allora <b>(i)</b> \(r\le n\); <b>(ii)</b> riordinando i \(v_i\), \(\{\due{w_1,\dots,w_r},\dato{v_{r+1},\dots,v_n}\}\) è una base di \(V\).</div>
<p data-s="1"><b>Induzione su \(r\).</b> Per \(r=0\) non c’è niente da scambiare. Suppongo di aver già sistemato i primi \(r-1\), che sono indipendenti anche loro: \(\{w_1,\dots,w_{r-1},v_r,\dots,v_n\}\) è una base. Nel disegno \(n=4\), \(r=3\).</p>
<p data-s="2"><b>(i)</b> Resta almeno un \(v\). Se fossero finiti, \(w_1,\dots,w_{r-1}\) sarebbero una base e \(w_r\) sarebbe una loro combinazione: impossibile, perché i \(w\) sono indipendenti. Quindi \(r\le n\).</p>
<p data-s="3"><b>(ii)</b> Scrivo \(w_r\) in questa base. Almeno un coefficiente dei \(v\) rimasti è \(\ne0\), per lo stesso motivo di prima. Lo chiamo \(v_r\) e lo sostituisco con \(w_r\): per la slide precedente è ancora una base.</p>
<div class="box spiega" data-s="4"><span class="tag">A che cosa serve</span>Due basi con \(n\) e \(m\) elementi: ognuna è indipendente rispetto all’altra, quindi \(m\le n\) e \(n\le m\). <b>Tutte le basi hanno lo stesso numero di elementi.</b> E più di \(n\) vettori in dimensione \(n\) sono sempre dipendenti.</div>`,
      disegna(P) {
        const X = i => 2.6 + 3.6 * i, y = 8.2, z = 1 - P(4), al = P(0); for (let i = 0; i < 4; i++) rett(X(i) - 1.45, y - 1.1, 2.9, 2.2, C.linea, { al, pieno: .15, r: .25 });
        const e = [sp(P.lin(1), 0, .55), sp(P.lin(1), .4, 1), P(3), 0];
        for (let i = 0; i < 4; i++) blocco('v_' + (i + 1), [X(i), mix(y, 12, e[i])], C.dato, al * (1 - .65 * e[i]), { l: 2.4, h: 1.6, size: 30 });
        for (let i = 0; i < 3; i++) blocco('w_' + (i + 1), [X(i), mix(3.4, y, e[i])], C.due, al, { l: 2.4, h: 1.6, size: 30 });
        ui('la base', [8, 6.4], C.ink, al * (1 - P(1)), { size: 20 }); ui('indipendenti, in attesa di entrare', [6.2, 1.8], C.due, al * (1 - P(1)), { size: 20 });
        const a = fra(P, 2, 3); freccia([8.6, 4], [3.4, 6.7], C.errore, { al: a, w: 2.6, dash: [8, 6] }); freccia([9.4, 4.4], [6.6, 6.7], C.errore, { al: a, w: 2.6, dash: [8, 6] }); ui('w_3 non è combinazione di w_1 e w_2', [8, 1.8], C.errore, a, { size: 20 });
        const b = P(3) * z; ui('w_3 usa v_3: prende il suo posto', [8, 1.8], C.ris, b, { size: 21 }); const c = P(4); ui('4 posti: un quinto vettore indipendente non entra', [8, 3.6], C.ink, c, { size: 21 }); testo('m ≤ n   e   n ≤ m,   quindi   m = n', [8, 2], C.ris, { size: 27, al: c });
      }
    },

/* 13 */ {
      id: 'diretta', titolo: 'Dimostrazione: in somma diretta la scrittura è unica', stato: () => ({ v: [1, 2] }),
      html: String.raw`
<p data-s="0">Se \(V=\dato U\oplus\due{U'}\), ogni \(v\in V\) si scrive in <b>un solo modo</b> come \(v=\dato u+\due{u'}\), con \(u\in U\) e \(u'\in U'\). Trascina \(\ris v\).</p>
<div class="uscita" data-s="0"><span data-tex="v"></span></div>
<p data-s="1"><b>Esiste.</b> \(V=U+U'\), e per definizione di somma ogni vettore di \(V\) è un \(u\) più un \(u'\).</p>
<p data-s="2"><b>È unica.</b> Suppongo che ci siano due scritture: \[u+u'=z+z',\quad u,z\in U,\ \ u',z'\in U'\] Sposto quelli di \(U\) da una parte e quelli di \(U'\) dall’altra: \[\dato{u-z}=\due{z'-u'}\]</p>
<p data-s="3">Il primo membro sta in \(\dato U\), il secondo in \(\due{U'}\). Ma è lo <b>stesso</b> vettore, quindi sta in \(U\cap U'=\{\zero\}\). Allora \(u=z\) e \(u'=z'\).</p>
<p data-s="4">Senza la somma diretta l’unicità si perde. Se \(U\) è tutto il piano e \(\due{U'}\) la retta, \(\ris v\) si scrive in infiniti modi: nel disegno ne vedi due.</p>
<div class="box esame" data-s="5"><span class="tag">Lo stesso trucco</span>“Due scritture, faccio la differenza” dimostra anche che le coordinate in una base sono uniche. E se \(u\in U\), \(u'\in U'\) sono non nulli, sono indipendenti: da \(au+bu'=\zero\) segue \(au=-bu'\in U\cap U'\), quindi \(au=\zero\), \(bu'=\zero\) e \(a=b=0\).</div>`,
      uscite: st => { const a = (st.v[0] + st.v[1]) / 3, u = per(a, [2, 1]); return { v: String.raw`\ris{${vec(st.v)}}=\dato{${vec(u)}}+\due{${vec(som(st.v, u, -1))}}` }; },
      maniglie: (P, st) => P(4) > .5 ? [] : [{ p: pl.p(st.v), col: C.ris, muovi: q => { const v = aggancia(pl.inv(q)); st.v = [clamp(v[0], -3, 5), clamp(v[1], -2, 5)]; } }],
      disegna(P, st) {
        const U = [2, 1], W = [-1, 1], q = P(4), v = st.v.map((x, i) => mix(x, [1, 2][i], q)), a = (v[0] + v[1]) / 3, u = per(a, U), w = som(v, u, -1); pl.fondo({ al: P(0) * .8 }); pl.retta([0, 0], U, C.dato, { al: P(0) * (1 - q), w: 2.4, testo: 'U' }); pl.retta([0, 0], W, C.due, { al: P(0), w: 2.4, testo: "U'" });
        if (Math.abs(a) > .01) pl.freccia(u, C.dato, { al: P(0), testo: q > .5 ? '' : 'u', w: 4, dy: 16 }); if (Math.hypot(...w) > .01) { pl.freccia(w, C.due, { al: P(0) * (1 - q), testo: "u'", w: 4, dx: -14, dy: 14 }); pl.freccia(w, C.due, { da: u, al: P(0) * .9, dash: [7, 6], w: 2.6, libera: true }); pl.seg(w, v, C.dato, { al: P(0) * .7 * (1 - q), dash: [7, 6] }); } if (Math.hypot(...v) > .01) pl.freccia(v, C.ris, { al: P(0), testo: 'v', w: 4, dx: 8 });
        const k = fra(P, 3, 4); pl.punto([0, 0], C.base, { al: k, r: 9 }); ui('U e U′ si toccano solo in 0', [4.8, 1.2], C.base, k, { size: 21 }); pl.freccia([3, 0], C.base, { al: q, w: 4 }); pl.freccia([-2, 2], C.due, { da: [3, 0], al: q, dash: [7, 6], w: 2.6, libera: true }); ui('U = tutto il piano: due scritture di v', [4.8, 1.2], C.errore, q, { size: 20 });
        testo('(2, 1)', pl.p([2.6, .8]), C.dato, { al: q, size: 22 }); testo('(3, 0)', pl.p([3.5, .35]), C.base, { al: q, size: 22 });
      }
    },

/* 14 */ {
      id: 'prodotti', titolo: 'Dimostrazioni con nucleo e rango: AB = 0, g∘f = 0, rg(BA)',
      html: String.raw`
<p data-s="0">Tre domande diverse, un solo attrezzo: il <b>nucleo</b>. Prima però una frase da scrivere sempre: <b>le colonne di \(AB\) sono \(A\) per le colonne di \(B\)</b>.</p>
<p data-s="1"><b>1.</b> Se \(A\) è \(n\times n\) e \(\rg(A)\lt n\), esiste \(B\ne0\) con \(AB=0\).<br>Per il teorema del rango \(\dim\Ker\,A=n-\rg(A)\ge1\): c’è \(\due v\ne\zero\) con \(A\due v=\zero\). Metto \(\due v\) nella prima colonna di \(B\) e zeri nel resto. Nell’esempio \(\due v=(2,-1)\). (Se vogliono \(BA=0\), lo stesso con \(A^T\), poi traspongo.)</p>
<p data-s="2"><b>2.</b> Se \(g\circ f=0\), allora \(\ris{\Im\,f}\subseteq\due{\Ker\,g}\).<br>Sia \(w\in\Im\,f\): esiste \(v\) con \(w=f(v)\). Allora \(g(w)=g(f(v))=\zero\), cioè \(w\in\Ker\,g\).</p>
<p data-s="3"><b>3.</b> Se \(B\) è invertibile, \(\rg(BA)=\rg(A)\).<br>\(BA\underline x=\zero\) equivale ad \(A\underline x=\zero\): in un verso moltiplico per \(B^{-1}\), nell’altro per \(B\). Le due matrici hanno lo <b>stesso nucleo</b> e lo stesso numero \(n\) di colonne, quindi per il teorema del rango lo stesso rango.</p>
<div class="box spiega" data-s="4"><span class="tag">In generale</span>\(\rg(AB)\le\rg(A)\), perché le colonne di \(AB\) sono combinazioni delle colonne di \(A\). Con le trasposte si ha anche \(\rg(AB)\le\rg(B)\). Può calare davvero: nell’esempio 1 i ranghi sono \(1\) e \(1\), il prodotto ha rango \(0\).</div>`,
      disegna(P) {
        const M1 = [[1, 2], [2, 4]], B = [[2, 0], [-1, 0]], z = P(0) * (1 - P(2)), k = P(1), o = { size: 32, cw: 1.45, rh: 1.3 };
        const q1 = matrice(M1, [2.7, 9.6], { ...o, al: z, col: () => C.dato }), q2 = matrice(k > .5 ? B : [['b_1', 'b_2'], ['', '']], [7.2, 9.6], { ...o, al: z, vis: () => Math.abs(2 * k - 1), col: (i, j) => j ? C.base : C.due, evid: (i, j) => j === 0 && k > .5 ? C.due : null }), q3 = matrice(k > .5 ? mul(M1, B) : [['Ab_1', 'Ab_2'], ['', '']], [12.7, 9.6], { ...o, cw: 1.75, al: z, vis: () => Math.abs(2 * k - 1), col: (i, j) => k > .5 ? C.ris : j ? C.base : C.due }); void q1; void q3;
        testo('=', [9.9, 9.6], C.ink, { size: 32, al: z }); testo('A', [2.7, 11.7], C.dato, { size: 28, al: z }); testo('B', [7.2, 11.7], C.ink, { size: 28, al: z }); testo('AB', [12.7, 11.7], C.ink, { size: 28, al: z }); ui('una colonna alla volta', [8, 6.6], C.ink, z * (1 - k), { size: 21 }); freccia([q2.cella(0, 0)[0], 6.2], [q2.cella(0, 0)[0], 8], C.due, { al: z * k, w: 2.8 }); ui('v sta nel nucleo di A: A v = 0', [6.4, 5.5], C.due, z * k, { size: 21 }); ui('colonna di zeri: A 0 = 0', [6.4, 4.3], C.base, z * k, { size: 21 });
        const a = fra(P, 2, 3), ov = (x, y, rx, ry, col, p, w = 2.4) => { const L = Array.from({ length: 61 }, (_, i) => [x + rx * Math.cos(i * Math.PI / 30), y + ry * Math.sin(i * Math.PI / 30)]); poligono(L, col, { al: a, pieno: p, w }); }; ov(2.7, 7.6, 1.9, 3.6, C.dato, .12); ov(8, 7.6, 2.3, 4.1, C.muted, .08); ov(13.3, 7.6, 1.9, 3.6, C.dato, .06); ov(8, 7.2, 1.75, 2.7, C.due, .16); ov(8, 6.8, 1, 1.35, C.ris, .3); testo('V', [2.7, 12], C.dato, { size: 27, al: a }); testo('W', [8, 12.5], C.muted, { size: 27, al: a }); testo('Z', [13.3, 12], C.dato, { size: 27, al: a }); testo('Ker g', [8, 9], C.due, { size: 23, al: a }); testo('Im f', [8, 6.8], C.ris, { size: 22, al: a });
        seg([2.9, 11.1], [7.9, 8.12], C.ris, { al: a, w: 2 }); seg([2.9, 4.1], [7.9, 5.48], C.ris, { al: a, w: 2 }); seg([8.2, 9.86], [13.3, 7.6], C.due, { al: a, w: 2 }); seg([8.2, 4.54], [13.3, 7.6], C.due, { al: a, w: 2 }); punto([13.3, 7.6], C.due, { al: a, r: 7 }); testo('0', [13.8, 7.6], C.due, { size: 24, al: a, dritto: true }); testo('f', [5.2, 2.6], C.ris, { size: 27, al: a }); testo('g', [10.8, 2.6], C.due, { size: 27, al: a }); freccia([4.5, 3.4], [6, 3.4], C.ris, { al: a }); freccia([10, 3.4], [11.6, 3.4], C.due, { al: a });
        const b = P(3), l = 1.9; [['A', 9.8], ['BA', 5.8]].forEach(([t, y]) => { testo(t, [1.7, y + .85], C.ink, { size: 30, al: b }); celle(5, 3.2, y, l, i => i < 2 ? C.due : C.ris, b, { h: 1.7 }); }); ui('stesso nucleo', [3.2 + l, 8.6], C.due, b, { size: 21 }); ui('quindi stesso rango', [3.2 + 3.5 * l, 8.6], C.ris, b, { size: 21 }); graffa(3.3, 3.1 + 5 * l, 5.5, C.ink, { al: b, verso: -1, testo: 'n colonne', ui: true, size: 20 }); testo('BA x = 0  ⇔  A x = 0', [8, 2], C.ink, { size: 28, al: b });
      }
    },

/* 15 */ {
      id: 'simili', titolo: 'Dimostrazione: matrici simili, stesso determinante e stessi autovalori', dur: { 1: 1.8, 2: 1.6 },
      html: String.raw`
<p data-s="0">È la dimostrazione uscita più spesso. \(A\) e \(\base{A'}=H^{-1}AH\) sono simili: la stessa funzione scritta in due basi. \[A=${pm(A)},\quad H=${pm([[2, 1], [1, 1]])},\quad \base{A'}=${pm(mul(inv([[2, 1], [1, 1]]), mul(A, [[2, 1], [1, 1]])))}\]</p>
<p data-s="1"><b>Determinante.</b> Per Binet il determinante di un prodotto è il prodotto dei determinanti, e i <b>numeri</b> si possono riordinare: \[\det(H^{-1})\det(A)\det(H)=\det(A)\] perché \(\det(H^{-1})\det(H)=\det(I)=1\).</p>
<p data-s="2"><b>Polinomio caratteristico.</b> L’unica idea in più è scrivere \(tI=H^{-1}(tI)H\): \[\base{A'}-tI=H^{-1}(A-tI)H\] Poi si ripete il passo di prima: \(\det(\base{A'}-tI)=\det(A-tI)\).</p>
<p data-s="3">Se il polinomio è lo stesso, sono uguali gli <b>autovalori</b>, le molteplicità algebriche e la <b>traccia</b>, che a meno del segno è il coefficiente di \(t^{n-1}\). Qui: determinante \(3\), traccia \(4\), autovalori \(1\) e \(3\).</p>
<div class="box att" data-s="4"><span class="tag">Il viceversa è falso</span>\(2I\) e \({\large\left(\begin{smallmatrix}2&1\\0&2\end{smallmatrix}\right)}\) hanno lo stesso polinomio, \((2-t)^2\), ma non sono simili: \(H^{-1}(2I)H=2I\) per ogni \(H\), quindi \(2I\) è simile solo a sé stessa. Tieni pronto questo esempio, lo chiedono.</div>`,
      disegna(P) {
        const z = P(0) * (1 - P(4)), k = P(1), m = P(2), y = 10.6, s = sp(P.lin(1), .35, 1), D = t => 'det ' + t, x = [4, 8, 12];
        blocco(k > .5 ? D('H^{−1}') : 'H^{−1}', [x[0], y], C.ink, z, { l: 3.1, h: 1.8, size: 26 }); blocco(k > .5 ? D('A') : 'A', [x[1], y], C.dato, z, { l: 3.1, h: 1.8, size: 26 }); blocco(k > .5 ? D('H') : 'H', [x[2], y], C.ink, z, { l: 3.1, h: 1.8, size: 26 });
        const cur = Array.from({ length: 31 }, (_, i) => { const t = i / 30; return [mix(4, 12, t), y - 1.1 - 1.1 * Math.sin(Math.PI * t)]; }); spezzata(cur, C.ris, { al: z * k, w: 2.6, fino: s }); ui('il loro prodotto è 1', [8, y - 2.85], C.ris, z * k * s, { size: 21 });
        testo("A' − tI  =  H^{−1}AH − H^{−1}(tI)H", [8, 6], C.ink, { size: 27, al: z * m * (1 - P(3)) }); testo('=  H^{−1}(A − tI)H', [8.6, 4.6], C.base, { size: 27, al: z * sp(P.lin(2), .4, 1) * (1 - P(3)) }); ui('stessa forma: si riapplica Binet', [8, 3], C.ris, z * m * (1 - P(3)), { size: 20 });
        const q = P(3) * z, o = { size: 26, cw: 1, rh: 1.1, al: q }; matrice(A, [3.3, 4.6], { ...o, nome: 'A =', col: () => C.dato }); matrice([[1, 0], [3, 3]], [8.3, 4.6], { ...o, nome: "A' =", col: () => C.base }); [['det', '3'], ['traccia', '4'], ['autovalori', '1, 3']].forEach(([t, v], i) => { ui(t, [11, 5.8 - 1.2 * i], C.muted, q, { size: 19, align: 'left' }); ui(v, [15.1, 5.8 - 1.2 * i], C.ris, q, { size: 21, align: 'right' }); });
        const e = P(4); [[[[2, 0], [0, 2]], 'allarga tutto', C.ris], [[[2, 1], [0, 2]], 'allarga e inclina', C.due]].forEach(([N, t, col], j) => { const g = piano({ in: [.4 + 7.8 * j, 4.6, 7.4, 8.6], u: 1.05, c: [.8, .8] }); g.fondo({ al: e * .7, nomi: false, cornice: true }); g.griglia(mix(I2, N, e), { al: e, col }); g.freccia(T(N)[0], C.base, { al: e, testo: j ? 'solo questa retta è fissa' : '', dy: 26, dx: -10, size: 18 }); g.freccia(T(N)[1], j ? C.errore : C.base, { al: e }); matrice(N, [2.4 + 7.8 * j, 2.6], { size: 26, cw: 1.1, rh: 1, al: e, col: () => col }); ui(t, [5.5 + 7.8 * j, 2.6], C.ink, e, { size: 19 }); });
      }
    },

/* 16 */ {
      id: 'indipendenti', titolo: 'Dimostrazione: autovettori di autovalori distinti sono indipendenti', dur: { 1: 1.8 },
      html: String.raw`
<p data-s="0">Siano \(f(v_1)=\lambda_1v_1\) e \(f(v_2)=\lambda_2v_2\) con \(\lambda_1\ne\lambda_2\), e supponiamo \[\dato{a\,v_1}+\due{b\,v_2}=\zero\] Voglio dimostrare \(a=b=0\). Guida: \(A=${sm(A)}\), \(\dato{v_1}=(1,1)\) con \(\lambda_1=3\), \(\due{v_2}=(1,-1)\) con \(\lambda_2=1\).</p>
<p data-s="1">Applico \(f\). Le due parti crescono in modo <b>diverso</b>, perciò ottengo una relazione nuova: \[\lambda_1a\,v_1+\lambda_2b\,v_2=\zero\] Nel disegno: \(v_1+v_2\) cambia direzione, perché una parte si triplica e l’altra resta uguale.</p>
<p data-s="2">Dalla seconda relazione tolgo \(\lambda_2\) volte la prima. Il termine con \(v_2\) sparisce: \[(\lambda_1-\lambda_2)\,a\,v_1=\zero\]</p>
<p data-s="3">\(\lambda_1-\lambda_2\ne0\) per ipotesi, \(v_1\ne\zero\) perché è un autovettore. Quindi \(a=0\). Resta \(b\,v_2=\zero\), e allora anche \(b=0\).</p>
<div class="box spiega" data-s="4"><span class="tag">Con più autovettori</span>Per \(s\) autovettori si va per induzione: si applica \(f\), si toglie \(\lambda_s\) volte la relazione di partenza, sparisce \(v_s\) e ne restano \(s-1\), che per ipotesi induttiva sono indipendenti. Conseguenza: se una matrice \(n\times n\) ha \(n\) autovalori <b>distinti</b>, è diagonalizzabile.</div>`,
      disegna(P) {
        const g = piano({ in: [.4, 3.2, 7.6, 10.4], u: 1.45, c: [2, .9] }), k = P(1); g.fondo({ al: P(0) * .9, nomi: false }); const v1 = per(mix(1, 3, k), a1), v2 = a2; g.retta([0, 0], a1, C.dato, { al: P(0) * .5, w: 1.4, dash: [6, 6] }); g.retta([0, 0], a2, C.due, { al: P(0) * .5, w: 1.4, dash: [6, 6] }); g.freccia(som(v1, v2), C.ris, { al: P(0), testo: k > .5 ? 'f(v_1 + v_2)' : 'v_1 + v_2', dy: k > .5 ? 34 : -16, dx: k > .5 ? -4 : 26, libera: true }); g.freccia(v1, C.dato, { al: P(0), testo: k > .5 ? '3v_1' : 'v_1', w: 4 }); g.freccia(v2, C.due, { al: P(0), testo: k > .5 ? '1v_2' : 'v_2', w: 4 }); g.seg(v1, som(v1, v2), C.muted, { al: P(0) * .7, dash: [5, 6] }); g.seg(v2, som(v1, v2), C.muted, { al: P(0) * .7, dash: [5, 6] });
        ui('coefficienti di', [10.4, 12.4], C.muted, P(0), { size: 18 }); testo('v_1', [12.1, 12.4], C.dato, { size: 26, al: P(0) }); testo('v_2', [14.3, 12.4], C.due, { size: 26, al: P(0) });
        const R = [['relazione', 'a', 'b', 10.8, 0], ['dopo f', 'λ_1a', 'λ_2b', 9, 1], ['differenza', '(λ_1−λ_2)a', '0', 7.2, 2]]; R.forEach(([t, a, b, y, s]) => { const al = P(s); ui(t, [8.5, y], C.base, al, { size: 19, align: 'left' }); testo(a, [12.1, y], C.dato, { size: 25, al }); testo(b, [14.5, y], C.due, { size: 25, al }); if (s < 2) seg([8.5, y - .9], [15.3, y - .9], C.linea, { al, w: 1.4 }); }); const q = P(3); rett(8.6, 3.6, 6.6, 1.8, C.ris, { al: q, pieno: .14, r: .25 }); testo('a = 0,  poi  b = 0', [11.9, 4.5], C.ris, { size: 27, al: q });
        ui('una parte cresce di 3, l’altra di 1', [4.2, 1.9], C.ink, k, { size: 18 });
      }
    },

/* 17 */ {
      id: 'cs', titolo: 'Dimostrazione: la disuguaglianza di Cauchy–Schwarz', stato: () => ({ l: 1.2 }),
      html: String.raw`
<div class="box def" data-s="0"><span class="tag">Cauchy–Schwarz</span>Per ogni \(v,w\in\R^n\) \[|\dato v\cdot\due w|\le\lVert \dato v\rVert\,\lVert \due w\rVert\] e vale \(=\) se e solo se \(v\) e \(w\) sono dipendenti.</div>
<p data-s="1">Se \(w=\zero\) è \(0\le0\). Altrimenti guardo \(\dato v-\lambda\due w\), per un numero \(\lambda\) qualsiasi. La sua lunghezza al quadrato <b>non può essere negativa</b>: \[0\le\lVert v-\lambda w\rVert^2=\lVert v\rVert^2-2\lambda\,(v\cdot w)+\lambda^2\lVert w\rVert^2\] È una parabola in \(\lambda\). Muovi il cursore.</p>
<div class="cursori" data-s="1"><label><span>\(\lambda\)</span> <input type="range" data-st="l" min="0" max="1.5" step="0.1"><output data-out="l"></output></label></div>
<p data-s="2">Scelgo il \(\lambda\) che dà di più, cioè il vertice: \(\lambda=\dfrac{v\cdot w}{\lVert w\rVert^2}\). Nell’esempio \(\dato v=(1,3)\), \(\due w=(4,2)\), quindi \(\lambda=\frac{10}{20}=\frac12\). È il punto in cui \(v-\lambda w\) diventa perpendicolare a \(w\).</p>
<p data-s="3">Sostituisco: \[0\le\lVert v\rVert^2-\frac{(v\cdot w)^2}{\lVert w\rVert^2}\] cioè \((v\cdot w)^2\le\lVert v\rVert^2\lVert w\rVert^2\), e prendo la radice. Nell’esempio \(100\le10\cdot20\).</p>
<p data-s="4"><b>Quando vale \(=\).</b> Se vale, per quel \(\lambda\) è \(\lVert v-\lambda w\rVert=0\), quindi \(v=\lambda w\). Viceversa, se \(v=\lambda w\) i due membri sono entrambi \(|\lambda|\,\lVert w\rVert^2\).</p>
<div class="box spiega" data-s="5"><span class="tag">La triangolare viene gratis</span>\[\lVert v+w\rVert^2=\lVert v\rVert^2+2\,v\cdot w+\lVert w\rVert^2\]\[\le(\lVert v\rVert+\lVert w\rVert)^2\] perché \(v\cdot w\le\lVert v\rVert\lVert w\rVert\). Sono quadrati di numeri \(\ge0\): tolgo il quadrato e ottengo \(\lVert v+w\rVert\le\lVert v\rVert+\lVert w\rVert\).</div>`,
      uscite: st => ({ l: M.num(st.l, 1).replace('.', ',') }),
      disegna(P, st) {
        const v = [1, 3], w = [4, 2], l = mix(st.l, .5, P(2) * (1 - P(3)) + P(3)), g = piano({ in: [.4, .5, 8.1, 13], u: 1.32, c: [2.1, 1.4] }), q = P(5), z = 1 - q; g.fondo({ al: P(0) * .8, nomi: false });
        g.retta([0, 0], w, C.due, { al: P(1) * .5 * z, w: 1.4, dash: [6, 6] }); g.freccia(w, C.due, { al: P(0), testo: 'w', w: 4, dy: 14 }); g.freccia(v, C.dato, { al: P(0), testo: 'v', w: 4, dx: -16 }); const lw = per(l, w); if (Math.abs(l) > .02) g.freccia(lw, C.base, { al: P(1) * z, testo: 'λw', dy: 26, dx: 10 }); g.freccia(som(v, lw, -1), C.ris, { da: lw, al: P(1) * z, testo: 'v − λw', a: 'meta', dx: l > .8 ? 0 : 46, dy: l > .8 ? 30 : -12 }); g.retto(lw, som(v, lw, -1), w, C.ink, { al: P(2) * z });
        g.freccia(som(v, w), C.ris, { al: q, testo: '', w: 4 }); g.seg(v, som(v, w), C.due, { al: q, dash: [7, 6], w: 2.6 }); testo('v + w', g.p([2.2, 3]), C.ris, { size: 22, al: q });
        const h = grafico({ in: [9.6, 5.2, 5.6, 6.6], x: [-.5, 1.5], y: [0, 26] }), p = x => 10 - 20 * x + 20 * x * x; h.assi({ al: P(1) * z, tx: [0, [.5, '0,5'], 1], ty: [[10, '10'], [20, '20']], size: 18, griglia: false, assey: true }); h.curva(p, C.ris, { al: P(1) * z }); h.punto(l, p(l), C.base, { al: P(1) * z, r: 8 }); testo('‖v − λw‖^2', [12.6, 12.8], C.ris, { size: 24, al: P(1) * z }); scritta('λ', [15.4, 5.7], C.ink, { size: 22, al: P(1) * z }); ui('minimo 5, mai sotto lo zero', [12.4, 3.4], C.base, P(2) * z, { size: 19 }); testo('10 ≤ √10 · √20 ≈ 14,1', [12.4, 2.1], C.ink, { size: 23, al: P(3) * z, dritto: true });
        { const o0 = P(0) * (1 - P(1)); testo('|v · w| = 10', [12.3, 9.2], C.ink, { size: 28, al: o0, dritto: true }); testo('‖v‖ ‖w‖ ≈ 14,1', [12.3, 7.6], C.ris, { size: 28, al: o0, dritto: true }); } ui('andando dritti', [12.4, 10.4], C.ris, q, { size: 21 }); testo('√50 ≈ 7,1', [12.4, 9.3], C.ris, { size: 27, al: q, dritto: true }); ui('passando per v', [12.4, 6.9], C.due, q, { size: 21 }); testo('√10 + √20 ≈ 7,6', [12.4, 5.8], C.due, { size: 27, al: q, dritto: true });
      }
    },

/* 18 */ {
      id: 'ortogonale', titolo: 'Dimostrazione: la dimensione dell’ortogonale', ruota: { yaw: -2.45, pitch: .32 },
      html: String.raw`
<p data-s="0">\(g\) forma bilineare simmetrica <b>non degenere</b> su \(V\), \(\dim V=n\). Per ogni \(W\le V\) \[\ris{\dim W^\perp}=n-\due{\dim W}\] dove \(W^\perp=\{v \mid g(v,w)=0\ \text{per ogni }w\in W\}\).</p>
<p data-s="1">Passo alle coordinate: \(g(w,v)=\underline w^TA\,\underline x\), con \(A\) la matrice di \(g\). “Non degenere” vuol dire \(A\) <b>invertibile</b>. Esempio: \(g=x_1y_1+x_2y_2-x_3y_3\) in \(\R^3\).</p>
<p data-s="2">Prendo una base \(\due{w_1,\dots,w_k}\) di \(W\). Basta essere ortogonali a loro, perché ogni \(w\in W\) è una loro combinazione. Le condizioni sono \(k\) equazioni: \[\due{w_i}^T A\,\underline x=0,\qquad i=1,\dots,k\] Nell’esempio \(\due{w_1}=(1,0,1)\), \(\due{w_2}=(0,1,0)\).</p>
<p data-s="3">In forma di matrice è il sistema \((\due M^TA)\,\underline x=\zero\), dove \(\due M\) ha i \(w_i\) in colonna. Quante equazioni sono davvero indipendenti? \[\rg(\due M^TA)=\rg(\due M^T)=k\] perché moltiplicare per \(A\) invertibile non cambia il rango.</p>
<p data-s="4">\(n\) incognite, rango \(k\): lo spazio delle soluzioni ha dimensione \(n-k\). Fine. Nell’esempio \(x_1-x_3=0\), \(x_2=0\), quindi \(\ris{W^\perp}=\langle(1,0,1)\rangle\), di dimensione \(3-2=1\).</p>
<div class="box att" data-s="5"><span class="tag">Attenzione: non dice “somma diretta”</span>Qui \(\ris{W^\perp}\) sta <b>dentro</b> \(\due W\), perché \((1,0,1)\) è isotropo: le dimensioni tornano, ma \(W+W^\perp\) non è tutto \(\R^3\). Se \(g\) è un prodotto scalare non succede mai, e \(V=W\oplus W^\perp\).</div>`,
      disegna(P) {
        const S = spazio({ c: [4.6, 6.6], u: 1.2, L: 3.3 }), al = P(0); S.assi({ al }); S.piano([0, 0, 0], [[1, 0, 1], [0, 1, 0]], C.due, { al, l: 2.7, testo: 'W', dove: [-.8, .8] }); const b = P(2) * (1 - P(4)); S.freccia([1.4, 0, 1.4], C.due, { al: b, testo: 'w_1' }); S.freccia([0, 1.6, 0], C.due, { al: P(2), testo: 'w_2', dy: 14 }); S.retta([0, 0, 0], [1, 0, 1], C.ris, { al: P(4), l: 3.4, w: 4, testo: 'W^⊥' });
        const o = { size: 25, cw: 1.05, rh: .95 }; matrice([[1, 0, 0], [0, 1, 0], [0, 0, -1]], [12.8, 11.4], { ...o, al: P(1), nome: 'A =', col: () => C.dato }); matrice([[1, 0, 1], [0, 1, 0]], [12.8, 7.9], { ...o, al: P(2), nome: 'M^T =', col: () => C.due }); matrice([[1, 0, -1], [0, 1, 0]], [12.8, 5], { ...o, al: P(3), nome: 'M^TA =', evid: (i, j) => i === j ? C.base : null }); ui('rango 2', [12.8, 3.55], C.base, P(3), { size: 20 }); testo('3 − 2 = 1', [12.8, 2.2], C.ris, { size: 28, al: P(4), dritto: true });
      }
    },

/* 19 */ {
      id: 'simmetrica', titolo: 'Dimostrazione: autovettori ortogonali di una matrice simmetrica', stato: () => ({ v: [2, 1], w: [-1, 2] }),
      html: String.raw`
<p data-s="0">\(A\) reale e simmetrica. <b>Primo passo</b>, che è tutta la dimostrazione: \(A\) si può spostare da un fattore all’altro. \[(A\dato v)\cdot\due w=\dato v\cdot(A\due w)\] Infatti \((Av)^Tw=v^TA^Tw=v^TAw\). Trascina i vettori: i due numeri restano uguali.</p>
<div class="uscita" data-s="0"><span data-tex="n"></span></div>
<p data-s="1">Ora siano \(A\dato v=\lambda\dato v\) e \(A\due w=\mu\due w\), con \(\lambda\ne\mu\). Nel disegno \(\dato v=(1,1)\), \(\lambda=3\); \(\due w=(1,-1)\), \(\mu=1\).</p>
<p data-s="2">Calcolo la stessa cosa nei due modi: \[\lambda\,(v\cdot w)=(Av)\cdot w=v\cdot(Aw)=\mu\,(v\cdot w)\]</p>
<p data-s="3">Quindi \((\lambda-\mu)(v\cdot w)=0\). Il primo fattore non è zero, allora \(v\cdot w=0\): i due vettori sono <b>perpendicolari</b>.</p>
<div class="box att" data-s="4"><span class="tag">Che cosa non dice</span>Due autovettori dello <b>stesso</b> autovalore non sono per forza ortogonali: dentro un autospazio di dimensione \(\ge2\) serve Gram–Schmidt. E senza la simmetria cade tutto: \({\large\left(\begin{smallmatrix}2&1\\0&1\end{smallmatrix}\right)}\) ha autovettori \((1,0)\) e \((1,-1)\), a \(45^\circ\).</div>`,
      uscite: st => ({ n: String.raw`(A\dato v)\cdot\due w=${fr(sca(app(A, st.v), st.w))}\qquad \dato v\cdot(A\due w)=${fr(sca(st.v, app(A, st.w)))}` }),
      maniglie: (P, st) => P(1) > .5 ? [] : [['v', C.dato], ['w', C.due]].map(([k, col]) => ({ p: pl.p(st[k]), col, muovi: q => { const x = aggancia(pl.inv(q)); if (x[0] || x[1]) st[k] = [clamp(x[0], -1, 2), clamp(x[1], -1, 2)]; } })),
      disegna(P, st) {
        const q = P(1), e = P(4), z = P(0) * (1 - e), v = mix(st.v, a1, q), w = mix(st.w, a2, q); pl.fondo({ al: z * .8 }); centro.fondo({ al: e * .8, nomi: false }); pl.retta([0, 0], a1, C.dato, { al: q * .5 * z, w: 1.4, dash: [6, 6] }); pl.retta([0, 0], a2, C.due, { al: q * .5 * z, w: 1.4, dash: [6, 6] });
        pl.freccia(app(A, v), C.dato, { al: z * .6, w: 2.4, testo: q > .5 ? 'Av = 3v' : 'Av', dx: q > .5 ? 34 : 14 }); if (q < .5) pl.freccia(app(A, w), C.due, { al: z * .6 * (1 - 2 * q), w: 2.4, testo: 'Aw', dx: -12 }); pl.freccia(v, C.dato, { al: z, testo: 'v', w: 4.4, dy: 14, dx: 10 }); pl.freccia(w, C.due, { al: z, testo: q > .5 ? 'w = Aw' : 'w', w: 4.4, dx: q > .5 ? 34 : -14 }); pl.retto([0, 0], a1, a2, C.ris, { al: P(3) * z, l: .5 });
        testo('3 (v · w) = 1 (v · w)', [11.6, 2.9], C.ink, { size: 28, al: P(2) * z }); testo('v · w = 0', [11.6, 1.6], C.ris, { size: 30, al: P(3) * z });
        centro.freccia([3, 0], C.dato, { al: e, testo: 'λ = 2', w: 4.4, dx: 26, dy: -10 }); centro.freccia([2.1, -2.1], C.due, { al: e, testo: 'λ = 1', w: 4.4, dx: 26 }); centro.arco([0, 0], [1, 0], [1, -1], C.errore, { al: e, r: 1.3, testo: '45°' }); ui('matrice non simmetrica: l’angolo non è retto', [8, 11.6], C.errore, e, { size: 21 });
      }
    },

/* 20 */ {
      id: 'viceversa', titolo: 'Dimostrazione: base ortonormale di autovettori, allora A è simmetrica', stato: () => ({ b: 1, c: 0 }), dur: { 3: 2.2 },
      html: String.raw`
<p data-s="0">È il viceversa del teorema spettrale. <b>Ipotesi:</b> \(\R^n\) ha una base ortonormale di autovettori di \(A\). <b>Tesi:</b> \(A^T=A\).</p>
<p data-s="1">Metto gli autovettori nelle colonne di \(\base Q\) e gli autovalori, nello stesso ordine, in \(\ris D\). Allora \(\base Q^{-1}A\base Q=\ris D\), cioè \(A=\base Q\ris D\base Q^{-1}\).</p>
<p data-s="2">Le colonne sono <b>ortonormali</b>, quindi \(\base Q\) è ortogonale e \(\base Q^{-1}=\base Q^T\): \[A=\base Q\,\ris D\,\base Q^T\]</p>
<p data-s="3">Traspongo. L’ordine si rovescia e ogni fattore si traspone: \[A^T=(\base Q^T)^T\,\ris D^T\,\base Q^T=\base Q\,\ris D\,\base Q^T=A\] perché una matrice diagonale è uguale alla sua trasposta.</p>
<div class="box spiega" data-s="4"><span class="tag">Laboratorio</span>Muovi \(b\) e \(c\) in \({\large\left(\begin{smallmatrix}2&b\\c&-1\end{smallmatrix}\right)}\). L’angolo fra le due direzioni di autovettori è retto <b>solo</b> quando \(b=c\).</div>
<div class="cursori" data-s="4"><label><span>\(b\)</span> <input type="range" data-st="b" min="-1.5" max="1.5" step="0.5"><output data-out="b"></output></label><label><span>\(c\)</span> <input type="range" data-st="c" min="-1.5" max="1.5" step="0.5"><output data-out="c"></output></label></div>
<div class="uscita" data-s="4" data-out="frase"></div>`,
      uscite: st => { const s = Math.sqrt(9 + 4 * st.b * st.c), l1 = (1 + s) / 2, l2 = (1 - s) / 2, e1 = [l1 + 1, st.c], e2 = [st.b, l2 - 2], g = Math.acos(Math.min(1, Math.abs(sca(e1, e2)) / (Math.hypot(...e1) * Math.hypot(...e2)))) * 180 / Math.PI, n = x => M.num(x, 1).replace('.', ','); return { b: n(st.b), c: n(st.c), frase: !s ? 'Autovalore doppio 0,5 e una sola direzione di autovettori: non è nemmeno diagonalizzabile.' : `Autovalori ${n(l1)} e ${n(l2)}. Angolo fra gli autovettori: ${st.b === st.c ? '90° esatti, la matrice è simmetrica.' : n(g) + '°, la matrice non è simmetrica.'}` }; },
      disegna(P, st) {
        const z = 1 - P(4), al = P(0) * z, y = 8.6, X = [6, 9.2, 12.4], s = P.lin(3), giro = sp(s, .1, .9), o = { l: 2.7, h: 2.1, size: 36 };
        testo('A', [2.2, y], C.dato, { size: 40, al: al * (1 - P(3)) }); testo('A^T', [2.2, y], C.dato, { size: 40, al: al * P(3) }); testo('=', [3.8, y], C.ink, { size: 36, al: al * P(1) }); const q = P(3), ud = 1.9 * Math.sin(Math.PI * giro);
        blocco(q > .5 ? 'Q^T' : 'Q', [mix(X[0], X[2], giro), y + ud], C.base, al * P(1), o); blocco('D', [X[1], y], C.ris, al * P(1), o); blocco(q > .5 ? 'Q' : P(2) > .5 ? 'Q^T' : 'Q^{−1}', [mix(X[2], X[0], giro), y - ud], C.base, al * P(1), o);
        ui('autovettori in colonna', [6, 5.9], C.base, al * P(1) * (1 - P(3)), { size: 18 }); ui('autovalori', [9.4, 11], C.ris, al * P(1) * (1 - P(3)), { size: 18 }); ui('colonne ortonormali: Q^{−1} = Q^T', [10.4, 4.4], C.base, al * P(2) * (1 - P(3)), { size: 21 }); ui('l’ordine si rovescia, ogni fattore si traspone:', [8, 4.6], C.ink, al * P(3), { size: 21 }); ui('si ritrova lo stesso prodotto', [8, 3.4], C.ris, al * P(3), { size: 21 });
        ui('ipotesi: base ortonormale di autovettori', [8, 12.6], C.dato, al, { size: 20 }); { const o0 = P(0) * (1 - P(1)), g = piano({ in: [5.2, 2.6, 8.6, 8.8], u: 1, c: [0, 0] }), n = uni([2, 1]), m = [-n[1], n[0]]; g.fondo({ al: o0 * .8, nomi: false }); g.freccia(per(2.6, n), C.base, { al: o0, testo: 'q_1', w: 4 }); g.freccia(per(2.6, m), C.base, { al: o0, testo: 'q_2', w: 4 }); g.retto([0, 0], n, m, C.ris, { al: o0, l: .5 }); ui('lunghi 1, perpendicolari, A q_i = λ_i q_i', [9.4, 1.6], C.base, o0, { size: 20 }); }
        const e = P(4), b = st.b, c = st.c, r = Math.sqrt(9 + 4 * b * c), l1 = (1 + r) / 2, l2 = (1 - r) / 2, e1 = uni([l1 + 1, c]), e2 = uni([b, l2 - 2]).map(x => -x), ok = b === c, col = ok ? C.ris : C.errore; centro.fondo({ al: e * .8, nomi: false }); centro.retta([0, 0], e1, C.dato, { al: e, w: 1.8, dash: [7, 6] }); centro.retta([0, 0], e2, C.due, { al: e, w: 1.8, dash: [7, 6] }); centro.freccia(per(2.6, e1), C.dato, { al: e, testo: 'v_1', w: 4, dy: 18 }); if (r) centro.freccia(per(2.6, e2), C.due, { al: e, testo: 'v_2', w: 4, dx: -18 }); if (ok) centro.retto([0, 0], e1, e2, col, { al: e, l: .6 }); else if (r) centro.arco([0, 0], e1, e2, col, { al: e, r: 1 }); matrice([[2, b], [c, -1]], [13.2, 2.4], { size: 28, cw: 1.5, rh: 1.15, al: e, col: () => C.ink, evid: (i, j) => i !== j ? col : null }); ui(!r ? 'una sola direzione' : ok ? 'b = c: angolo retto' : 'b ≠ c: angolo non retto', [4, 1.4], col, e, { size: 21 });
      }
    },

/* 21 */ {
      id: 'ortogonali', titolo: 'Dimostrazione: il prodotto di matrici ortogonali è ortogonale', stato: () => ({ a: 35, r: false }),
      html: String.raw`
<p data-s="0">\(A,B\) ortogonali \(n\times n\): \(A^TA=I\) e \(B^TB=I\). Tesi: anche \(AB\) è ortogonale. Devo solo controllare la <b>definizione</b> su \(AB\).</p>
<p data-s="1">La trasposta di un prodotto rovescia l’ordine, e in mezzo si forma \(A^TA\): \[(AB)^T(AB)=B^T\,\underbrace{A^TA}_{I}\,B\]</p>
<p data-s="2">\(I\) sparisce e resta \(B^TB=I\). Fine: \((AB)^T(AB)=I\).</p>
<p data-s="3">Con lo stesso metodo: \(1=\det(A^TA)=\det(A)^2\), quindi \(\det(A)=\pm1\). Il viceversa è falso: \({\large\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)}\) ha determinante \(1\) ma non è ortogonale.</p>
<p data-s="4"><b>Tutte le \(2\times2\).</b> La prima colonna è lunga \(1\): \((\cos\varphi,\sin\varphi)\). La seconda è lunga \(1\) e perpendicolare: solo due scelte, una opposta all’altra. Con \(\det=1\) è una <b>rotazione</b>, con \(\det=-1\) una <b>simmetria</b> rispetto a una retta.</p>
<div class="cursori" data-s="4"><label><span>\(\varphi\)</span> <input type="range" data-st="a" min="0" max="360" step="5"><output data-out="a"></output></label></div>
<div class="bottoni" data-s="4"><button class="btn sm" data-az="cambia">Cambia la seconda colonna</button></div>
<div class="uscita" data-s="4"><span data-tex="m"></span></div>`,
      uscite: st => { const s = st.r ? '' : '-', u = st.r ? '-' : ''; return { a: st.a + '°', m: String.raw`\begin{pmatrix}\cos\varphi&${s}\sin\varphi\\ \sin\varphi&${u}\cos\varphi\end{pmatrix}\quad\det=${st.r ? '-1' : '1'}` }; },
      azioni: { cambia: st => { st.r = !st.r; } },
      disegna(P, st) {
        const z = P(0) * (1 - P(4)), y = 9.2, u = P(1), s = sp(P.lin(2), .1, .8), X = [2.9, 6.3, 9.7, 13.1], o = { l: 2.6, h: 2, size: 34 };
        blocco('AB', [8, y], C.ink, z * (1 - u), { l: 3.6, h: 2, size: 36 }); ui('ortogonale?', [8, y - 1.8], C.muted, z * (1 - u), { size: 21 });
        ['B^T', 'A^T', 'A', 'B'].forEach((t, i) => { const m = i === 1 || i === 2; blocco(t, [mix(X[i], m ? 8 : i ? 9.7 : 6.3, s), y], m ? C.dato : C.base, z * u * (1 - .75 * P(3)) * (m ? 1 - s : 1), o); }); testo('A^TA = I', [8, y - 2.1], C.dato, { size: 26, al: z * u * (1 - P(3)) }); testo('B^TB = I', [8, y - 3.5], C.ris, { size: 30, al: z * P(2) * (1 - P(3)) }); testo('det(A)^2 = det(I) = 1', [8, 5.6], C.ink, { size: 28, al: z * P(3) }); testo('det A = 1   oppure   det A = −1', [8, 4], C.ris, { size: 28, al: z * P(3) });
        const e = P(4), a = st.a * Math.PI / 180, c = [Math.cos(a), Math.sin(a)], d = st.r ? [c[1], -c[0]] : [-c[1], c[0]], g = piano({ u: 3.6, c: [0, 0] }); g.fondo({ al: e * .7, nomi: false }); g.curva(x => [Math.cos(x), Math.sin(x)], 0, 2 * Math.PI, C.muted, { al: e, w: 1.8 }); g.freccia([1, 0], C.dato, { al: e * .45, w: 2.2 }); g.freccia([0, 1], C.dato, { al: e * .45, w: 2.2 }); if (st.r) { const h = [Math.cos(a / 2), Math.sin(a / 2)]; g.retta([0, 0], h, C.base, { al: e, dash: [8, 6] }); } g.freccia(c, C.ris, { al: e, testo: 'colonna 1', w: 4.4, dx: c[0] >= 0 ? 36 : -36 }); g.freccia(d, C.due, { al: e, testo: 'colonna 2', w: 4.4, dx: d[0] >= 0 ? 36 : -36 }); g.freccia(per(-1, d), C.due, { al: e * .35, w: 2, dash: [6, 6] }); ui(st.r ? 'simmetria rispetto alla retta ocra' : 'rotazione', [12.6, 1.2], st.r ? C.base : C.ris, e, { size: 20 });
      }
    },

/* 22 */ {
      id: 'nuove', titolo: 'Se la domanda non l’hai mai vista', dur: { 1: 1.8, 2: 1.8 },
      html: String.raw`
<p data-s="0">Capita: “\(A\) è diagonalizzabile e ha solo gli autovalori \(1\) e \(3\). Mostrare che \((A-I)(A-3I)=0\)”. Il metodo: per sapere che una matrice è nulla basta controllarla <b>sui vettori di una base</b>. Qui la base giusta è quella di autovettori.</p>
<p data-s="1">Prendo \(v=\due{v_3}+\base{v_1}\), una parte per autovalore. Applico \(A-3I\): la parte \(\due{v_3}\) sparisce, perché \(A\due{v_3}=3\due{v_3}\). L’altra diventa \((1-3)\base{v_1}=-2\base{v_1}\).</p>
<p data-s="2">Applico \(A-I\): sparisce anche \(\base{v_1}\). Ogni \(v\) finisce in \(\zero\), quindi il prodotto è la matrice nulla. Controllo con \(A=${sm(A)}\): \[${pm([[1, 1], [1, 1]])}${pm([[-1, 1], [1, -1]])}=${pm([[0, 0], [0, 0]])}\]</p>
<p data-s="3">Secondo esempio: \(H\) invertibile, \(HB=aBH\) con \(a\ne0\) e \(a\ne\pm1\). Che autovalori reali ha \(B\)? Il metodo: <b>applico tutto a un autovettore</b>. Se \(Bv=\lambda v\), \[a\,B(Hv)=HBv=\lambda\,Hv\] Quindi \(Hv\ne\zero\) è un autovettore con autovalore \(\lambda/a\). Ripetendo trovo \(\lambda,\lambda/a,\lambda/a^2,\dots\): se \(\lambda\ne0\) sono infiniti e diversi. Impossibile, allora \(\lambda=0\).</p>
<div class="box esame" data-s="4"><span class="tag">Quattro domande da farti</span><ol>
<li>Che cosa dice la <b>definizione</b> di ogni parola del testo?</li>
<li>Devo provare un’uguaglianza fra matrici? La controllo su una base.</li>
<li>C’è un autovalore? Prendo un suo autovettore e applico tutto.</li>
<li>Devo provare un’unicità? Suppongo due oggetti e faccio la differenza.</li></ol></div>`,
      disegna(P) {
        const z = P(0) * (1 - P(3)), k = P(1), m = P(2), g = piano({ u: 1.6, c: [.6, .2] }); g.fondo({ al: z * .8, nomi: false }); g.retta([0, 0], a1, C.due, { al: z * .5, w: 1.4, dash: [6, 6] }); g.retta([0, 0], a2, C.base, { al: z * .5, w: 1.4, dash: [6, 6] });
        const p = per(2 * (1 - k), a1), q = per(mix(1, -2, k) * (1 - m), a2), v = som(p, q); if (k < .97) g.freccia(p, C.due, { al: z * (1 - k), testo: 'v_3', w: 4 }); if (m < .97) g.freccia(q, C.base, { al: z * (1 - m), testo: k > .5 ? '−2v_1' : 'v_1', w: 4 }); if (k < .5) { g.freccia(v, C.ris, { al: z * (1 - 2 * k), testo: 'v', w: 3 }); g.seg(p, v, C.muted, { al: z * (1 - 2 * k), dash: [6, 6] }); g.seg(q, v, C.muted, { al: z * (1 - 2 * k), dash: [6, 6] }); } g.punto([0, 0], C.ris, { al: z * m, r: 9, testo: 'tutto finisce in 0', dx: 90, dy: 0 });
        blocco('A − 3I', [11.6, 12], C.due, z * (1 - .75 * m) * (.4 + .6 * k), { l: 3.2, h: 1.4, size: 25 }); blocco('A − I', [14, 9.9], C.base, z * m, { l: 2.8, h: 1.4, size: 25 }); ui(m > .5 ? 'poi annulla la parte su v_1' : 'annulla la parte su v_3', m > .5 ? [12.2, 8.6] : [11.6, 10.7], C.ink, z * (m > .5 ? m : k), { size: 18 });
        const e = P(3), h = P.lin(3), T0 = ['λ', 'λ/a', 'λ/a^2', 'λ/a^3', '…']; T0.forEach((t, i) => { const x = 1.9 + 3.05 * i, al = e * sp(h, .15 * i, .3 + .15 * i); cerchio([x, 8.2], 1.15, C.due, { al, pieno: .14 }); testo(t, [x, 8.2], C.due, { size: 26, al }); if (i) { freccia([x - 1.95, 8.2], [x - 1.2, 8.2], C.ink, { al, w: 2.8 }); testo('H', [x - 1.55, 9.1], C.ink, { size: 23, al }); } }); ui('autovalori di B, tutti diversi se λ ≠ 0', [8, 11.4], C.due, e, { size: 21 }); ui('ma una matrice n × n ne ha al massimo n: quindi λ = 0', [8, 4.6], C.ris, e, { size: 20 });
      }
    },

/* 23 */ {
      id: 'verofalso', titolo: 'Vero o falso? Prima cerca un controesempio',
      html: String.raw`
<p data-s="0">Per dire <b>falso</b> basta un esempio, meglio se \(2\times2\) con tanti zeri. Per dire <b>vero</b> serve una dimostrazione.</p>
<div class="domanda" data-s="0"><p><b>1.</b> Se \(AB=0\), allora \(A=0\) oppure \(B=0\).</p>
<button data-r="no">Vero, come con i numeri</button><button data-r="no">Vero se \(A\) e \(B\) sono quadrate</button><button data-r="si">Falso</button></div>
<p data-s="1">Con \(N={\large\left(\begin{smallmatrix}0&1\\0&0\end{smallmatrix}\right)}\) si ha \(N\ne0\) ma \(N^2=0\). Sarebbe vero se \(A\) fosse invertibile: \(B=A^{-1}(AB)=0\).</p>
<div class="domanda" data-s="1"><p><b>2.</b> Se \(U\cap W=\{\zero\}\) in \(\R^3\), allora \(U\oplus W=\R^3\).</p>
<button data-r="no">Vero, è la definizione di somma diretta</button><button data-r="si">Falso</button><button data-r="no">Vero, per la formula di Grassmann</button></div>
<p data-s="2">Due rette diverse: la somma è diretta, ma è solo un <b>piano</b>. Serve anche \(\dim U+\dim W=3\).</p>
<div class="domanda" data-s="2"><p><b>3.</b> Se \(A\) è diagonalizzabile, allora è invertibile.</p>
<button data-r="si">Falso: \({\large\left(\begin{smallmatrix}1&0\\0&0\end{smallmatrix}\right)}\) è già diagonale</button><button data-r="no">Vero, perché \(H\) è invertibile</button><button data-r="no">Falso: \({\large\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)}\) non è invertibile</button></div>
<p data-s="3">Invertibile vuol dire che \(0\) <b>non</b> è autovalore. Diagonalizzabile vuol dire che c’è una base di autovettori. Sono due cose indipendenti: \({\large\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)}\) è invertibile e non diagonalizzabile.</p>
<div class="domanda" data-s="3"><p><b>4.</b> Se \(A\) e \(B\) sono simmetriche, anche \(AB\) è simmetrica.</p>
<button data-r="no">Vero, perché \((AB)^T=A^TB^T\)</button><button data-r="si">Falso: vale solo se \(AB=BA\)</button><button data-r="no">Vero, per il teorema spettrale</button></div>
<p data-s="4">\((AB)^T=B^TA^T=BA\), quindi \(AB\) è simmetrica se e solo se \(AB=BA\). Esempio: \({\large\left(\begin{smallmatrix}1&0\\0&0\end{smallmatrix}\right)}{\large\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)}={\large\left(\begin{smallmatrix}0&1\\0&0\end{smallmatrix}\right)}\).</p>`,
      disegna(P) {
        const fase = P(3) > .5 ? 3 : P(2) > .5 ? 2 : P(1) > .5 ? 1 : 0, a = fase ? clamp(P(fase) * 2 - 1) : P(0), o = { size: 32, cw: 1.4, rh: 1.3 };
        const g1 = piano({ in: [.4, 3, 4.8, 7.6], u: 1.5, c: [.3, .3] }), g2 = piano({ in: [5.6, 3, 4.8, 7.6], u: 1.5, c: [.3, .3] }), g3 = piano({ in: [10.8, 3, 4.8, 7.6], u: 1.5, c: [.3, .3] });
        if (fase === 0) { [[g1, 'prima'], [g2, 'dopo N'], [g3, 'dopo N, ancora']].forEach(([g, t], i) => { g.fondo({ al: a * .8, nomi: false, cornice: true }); ui(t, [2.8 + 5.2 * i, 11.4], C.ink, a, { size: 20 }); if (i) freccia([.45 + 5.2 * i - .1, 6.8], [.45 + 5.2 * i + .75, 6.8], C.ink, { al: a, w: 2.8 }); }); g1.freccia([1, 0], C.dato, { al: a, testo: 'e_1', dy: 18 }); g1.freccia([0, 1], C.due, { al: a, testo: 'e_2' }); g2.freccia([1, 0], C.due, { al: a, testo: 'N e_2', dy: 20 }); g2.punto([0, 0], C.dato, { al: a, r: 8, testo: 'N e_1 = 0', dy: 26 }); g3.punto([0, 0], C.ris, { al: a, r: 9, testo: 'tutto in 0' }); }
        if (fase === 1) { const S = spazio({ c: [8, 6.2], u: 1.6, L: 3.4 }); S.assi({ al: a }); S.retta([0, 0, 0], [0, 1, 0], C.dato, { al: a, w: 4, testo: 'U', dx: -14, dy: 14 }); S.retta([0, 0, 0], [1, 1, 0], C.due, { al: a, w: 4, testo: 'W', dy: 12 }); S.piano([0, 0, 0], { n: [0, 0, 1] }, C.ris, { al: P(2) > 0 ? 0 : a * .8, l: 2.6, pieno: .1 }); ui('U + W è un piano, non tutto lo spazio', [8, 1.2], C.ris, a, { size: 21 }); }
        if (fase === 2) { [[[[1, 0], [0, 0]], 'schiaccia sulla retta', 'diagonale, non invertibile'], [[[1, 1], [0, 1]], 'inclina', 'invertibile, non diagonalizzabile']].forEach(([N, t, s], j) => { const g = piano({ in: [.4 + 7.8 * j, 3.6, 7.4, 8.4], u: 1.5, c: [.6, .3] }); g.fondo({ al: a * .8, nomi: false, cornice: true }); if (det(N)) g.griglia(N, { al: a * .8, col: C.due }); g.poligono([[0, 0], T(N)[0], som(T(N)[0], T(N)[1]), T(N)[1]], C.ris, { al: a, w: 3 }); g.freccia(T(N)[0], C.base, { al: a, testo: 'e_1 resta fermo', dy: 26, dx: 20, size: 19 }); ui(t, [4.1 + 7.8 * j, 12.7], C.ink, a, { size: 20 }); ui(s, [4.1 + 7.8 * j, 2.5], j ? C.due : C.ris, a, { size: 18 }); }); }
        if (fase === 3) { const S1 = [[1, 0], [0, 0]], S2 = [[0, 1], [1, 0]], k = P(4), M1 = mul(S1, S2), M2 = mul(S2, S1); matrice(S1, [4.4, 10.4], { ...o, al: a, nome: 'A =', col: () => C.dato }); matrice(S2, [12, 10.4], { ...o, al: a, nome: 'B =', col: () => C.due }); ui('due matrici simmetriche', [8, 12.7], C.ink, a, { size: 20 }); matrice(M1, [4.4, 5.4], { ...o, al: k, nome: 'AB =', evid: (i, j) => i !== j ? C.errore : null }); matrice(M2, [12, 5.4], { ...o, al: k, nome: 'BA =', evid: (i, j) => i !== j ? C.errore : null }); ui('diverse, e nessuna delle due è simmetrica', [8, 2.6], C.errore, k, { size: 20 }); }
      }
    },

/* 24 */ {
      id: 'fine', titolo: 'In tre righe',
      html: String.raw`
<div class="box ricorda" data-s="0"><span class="tag">Da portare via</span><ol>
<li>Definizione: oggetti e <b>tutte</b> le condizioni. Enunciato: <b>ipotesi</b> e tesi. Dimostrazione: una catena con il perché accanto.</li>
<li>Quasi tutte le dimostrazioni usano una di queste mosse: portare tutto da una parte e usare la linearità; il teorema del rango; Binet; la trasposta di un prodotto; applicare \(f\) agli autovettori.</li>
<li>Falso si dimostra con un esempio piccolo. Tieni pronti \({\large\left(\begin{smallmatrix}0&1\\0&0\end{smallmatrix}\right)}\), \({\large\left(\begin{smallmatrix}2&1\\0&2\end{smallmatrix}\right)}\) e l’unione dei due assi.</li></ol></div>
<p data-s="0"><b>Come allenarti:</b> nella <a href="#g-teoria">teoria da scrivere</a> ci sono più di sessanta domande. Rispondi su un foglio, confronta e correggiti con la griglia. Due o tre al giorno bastano.</p>
<p data-s="0">Questi esercizi usano gli stessi fatti con i numeri:</p>
<div class="allena" data-s="0" data-es="lin-nucleo,spa-diretta,aut-simili,euc-ortogonale"></div>`,
      disegna(P, st, t) {
        const al = P(0), s = .5 - .5 * Math.cos(t * .7), k = 1 + 2 * s; centro.fondo({ al: al * .7, nomi: false }); centro.griglia(mul(T([per(k, a1), a2]), inv(T([a1, a2]))), { al: al * .8 }); centro.freccia(per(k, a1), C.base, { al, w: 4, testo: 'v_1' }); centro.freccia(a2, C.base, { al, w: 4, testo: 'v_2' }); centro.retto([0, 0], a1, a2, C.ris, { al, l: .5 }); ui('A simmetrica: due direzioni perpendicolari che non girano', [8, 1.2], C.ink, al, { size: 19 });
      }, vivo: true
    }
    ]
  });
}
