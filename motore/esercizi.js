/* Esercitazioni di Geometria: correzione, aiuti, allenamento adattivo, simulazione. */
(() => {
  const { val, txt, fr, vettore, vettori, equazione, rg, ker, uguali, zero, dot, ugM, risolvi, app, VAR } = G, ab = Math.abs;
  const GRUPPI = [], LISTA = [];
  window.GRUPPO = (g, es) => { GRUPPI.push(g); es.forEach(e => { e.gruppo = g; LISTA.push(e); }); };
  const crea = (es, seme) => { const g = es.genera(G.caso(seme)); g.es = es; g.seme = seme; return g; };
  const no = msg => ({ ok: false, msg }), si = { ok: true, msg: '' }, illeggibile = msg => ({ ok: false, nullo: true, msg });

  /* ---------- correzione: r è ciò che è stato scritto ---------- */
  const NIENTE = /^\s*(nessun[oaie]?|mai|vuoto|∅|-)\s*$/i;
  function leggiVettori(t, n) {
    const V = vettori(t || ''); if (!V.length) return { e: 'Scrivi almeno un vettore, uno per riga: (1, 0, 2).' }; if (V.some(v => !v)) return { e: 'Non riesco a leggere un vettore. Scrivine uno per riga, per esempio (1, 0, 2) oppure 1/√2 (1, 1, 0).' };
    if (V.some(v => v.length !== n)) return { e: `Ogni vettore deve avere ${n} componenti.` }; return { V };
  }
  const CORREGGI = {
    num(q, r) {
      const x = val(r.v || ''); if (!isFinite(x)) return illeggibile('Scrivi un numero: 3, -5/2, √6/3 oppure sqrt(6)/3.');
      const d = ab(x - q.valore); if (d < 1e-6) return si; if (/[.,]\d/.test(r.v) && d <= .006 * Math.max(1, ab(q.valore))) return { ok: true, msg: `Giusto. All’esame scrivilo esatto: \\(${fr(q.valore)}\\).` };
      const e = (q.errori || []).find(e => ab(e.v - x) < 1e-6 && ab(e.v - q.valore) > 1e-6); return no(e ? e.msg : ab(x + q.valore) < 1e-6 ? 'Controlla il segno.' : 'Non è questo valore.');
    },
    insieme(q, r) { /* numeri separati da virgola; q.molt: contano le ripetizioni */
      const t = (r.v || '').replace(/[{}]/g, '').replace(/[a-zλαμ]\s*=\s*/gi, ''); let x = []; if (!NIENTE.test(t)) { x = t.split(/[,;]|\s+e\s+/).filter(s => s.trim()).map(s => val(s)); if (!x.length || x.some(v => !isFinite(v))) return illeggibile('Scrivi i valori separati da virgola, per esempio 2, -1/2. Se non ce ne sono scrivi: nessuno.'); }
      const o = a => [...a].sort((p, s) => p - s), un = a => o(a).filter((v, i, L) => !i || ab(v - L[i - 1]) > 1e-6), Q = q.valori;
      if (q.molt ? uguali(o(x), o(Q)) : uguali(un(x), un(Q))) return si;
      if (q.molt && uguali(un(x), un(Q))) return no('I valori sono giusti, ma ripeti ciascuno tante volte quanto la sua molteplicità.');
      const e = (q.errori || []).find(e => uguali(un(x), un(e.v)) && !uguali(un(e.v), un(Q))); if (e) return no(e.msg);
      if (!Q.length) return no('Controlla: qualcuno di questi valori non soddisfa la condizione.'); const dentro = x.filter(v => Q.some(w => ab(v - w) < 1e-6)).length;
      return no(dentro === x.length && x.length ? 'Quelli che hai scritto vanno bene, ma ne manca qualcuno.' : dentro ? 'Qualcuno è giusto, qualcuno no.' : 'Non sono questi i valori.');
    },
    mat(q, r) {
      const M = (r.m || []).map(A => A.map(R => R.map(s => val(s)))); if (!M.length || M.flat(2).some(x => !isFinite(x))) return illeggibile('Riempi tutte le caselle con numeri: 3, -1/2, √2/2.');
      if (q.controlla) return q.controlla(...M) || si;
      for (let k = 0; k < M.length; k++) { const V = q.campi[k].valore; if (ugM(M[k], V)) continue; const n = q.campi.length > 1 ? ` in \\(${q.campi[k].nome}\\)` : ''; if (V.length === V[0].length && V.length > 1 && ugM(M[k], G.T(V))) return no(`Hai scritto la trasposta${n}: le immagini vanno in colonna.`); const e = (q.errori || []).find(e => ugM(M[k], e.v)); if (e) return no(e.msg); const c = M[k].flat().filter((x, i) => ab(x - V.flat()[i]) > 1e-6).length; return no(c === 1 ? `C’è una sola casella sbagliata${n}.` : `Ci sono ${c} caselle sbagliate${n}.`); }
      return si;
    },
    base(q, r) { /* una base qualsiasi di span(q.di); orto 1: ortogonale, 2: ortonormale */
      const { V, e } = leggiVettori(r.v, q.n); if (e) return illeggibile(e); const d = rg(q.di), a = rg(V);
      const fuori = V.findIndex(v => rg([...q.di, v]) > d); if (fuori >= 0) return no(`Il vettore ${fuori + 1} non appartiene al sottospazio${q.verifica ? ': ' + q.verifica : '.'}`);
      if (a < V.length) return no('Stanno nel sottospazio, ma sono linearmente dipendenti.'); if (a < d) return no('Vettori giusti e indipendenti, ma non bastano a generare tutto il sottospazio.');
      if (q.contiene && !V.some(v => uguali(v, q.contiene))) return no('È una base, ma manca il vettore richiesto.');
      if (q.doppia && V.some((v, i) => V.some((w, j) => j < i && ab(dot(v, app(q.doppia, w))) > 1e-5))) return no('È una base, ma non è ortogonale per g: controlla vᵀAw per ogni coppia.');
      if (q.orto) { for (let i = 0; i < V.length; i++) for (let j = 0; j < i; j++) if (ab(dot(V[i], V[j])) > 1e-5) return no(`È una base, ma i vettori ${j + 1} e ${i + 1} non sono ortogonali.`); if (q.orto === 2 && V.some(v => ab(dot(v, v) - 1) > 1e-5)) return no('I vettori sono ortogonali: manca solo da dividerli per la loro norma.'); }
      return si;
    },
    vett(q, r) {
      const { V, e } = leggiVettori(r.v, q.n || q.valore.length); if (e) return illeggibile(e); if (V.length > 1) return illeggibile('Qui serve un solo vettore.'); const v = V[0]; if (q.controlla) return q.controlla(v) || si;
      if (uguali(v, q.valore)) return si; if (q.scala) return v.every(zero) ? no('Il vettore nullo non va bene.') : rg([v, q.valore]) === 1 ? si : no('La direzione non è questa.');
      const er = (q.errori || []).find(e => uguali(e.v, v)); return no(er ? er.msg : uguali(v, q.valore.map(x => -x)) ? 'Controlla il segno.' : 'Non è questo vettore.');
    },
    eq(q, r) { /* equazioni equivalenti: stesso insieme di soluzioni */
      const V = q.vars || VAR[q.di[0].length - 1], L = (r.v || '').split(/\n|;/).map(s => s.trim()).filter(Boolean); if (!L.length) return illeggibile('Scrivi un’equazione per riga, per esempio 2x - y + z = 3.');
      const E = L.map(s => equazione(s, V)); if (E.some(x => !x)) return illeggibile(`Non riesco a leggere un’equazione. Usa ${V.join(', ')} e scrivi per esempio 2x - y = 3.`);
      const A = E.map(x => x.slice(0, -1)), D = q.di, B = D.map(x => x.slice(0, -1)), ra = rg(A), rb = rg(B), t = rg([...E, ...D]); if (rg(E) > ra) return no('Il tuo sistema è impossibile: non ha soluzioni.');
      if (t === rb && ra === rb) return si; if (rg([...A, ...B]) === rb && ra === rb) return no('I coefficienti vanno bene, ma il termine noto no: controlla il passaggio per il punto.');
      if (t === rb && ra < rb) return no('Equazioni giuste, ma non bastano: descrivono un insieme più grande.'); return no('Non descrivono questo insieme: prova a sostituire un punto (o un generatore).');
    },
    aff(q, r) { /* punto + giacitura */
      const { V, e } = leggiVettori(r.p, q.P.length), n = q.P.length; if (e || V.length > 1) return illeggibile('Punto: ' + (e || 'scrivine uno solo.')); const D = leggiVettori(r.d, n); if (D.e) return illeggibile('Direzione: ' + D.e);
      const k = rg(q.dir), ok = rg([...q.dir, G.som(V[0], q.P, -1)]) === k; if (rg([...q.dir, ...D.V]) > k) return no(ok ? 'Il punto va bene, la direzione no.' : 'La direzione non è giusta.'); if (rg(D.V) < k) return no('Mancano direzioni: la giacitura ha dimensione più grande.'); return ok ? si : no('La direzione va bene, ma il punto non appartiene all’insieme.');
    },
    aperta(q, r) { const n = (r.punti || []).filter(Boolean).length; return n === q.punti.length ? si : no(`${n} punti su ${q.punti.length}.`); },
    scelta(q, r) { if (r.i == null) return illeggibile('Scegli una risposta.'); const o = q.opzioni[r.i]; return o.ok ? si : no(o.msg || 'No.'); }
  };
  const giudica = (q, r) => CORREGGI[q.tipo](q, r), tv = v => `(${v.map(txt).join(', ')})`;
  /* la risposta giusta, scritta come la scriverebbe lo studente: serve alle prove automatiche */
  const esempio = q => q.esempio || ({ num: () => ({ v: txt(q.valore) }), insieme: () => ({ v: q.valori.length ? q.valori.map(txt).join(', ') : 'nessuno' }), mat: () => ({ m: q.campi.map(c => c.valore.map(R => R.map(txt))) }), base: () => ({ v: q.di.map(tv).join('\n') }), vett: () => ({ v: tv(q.valore) }),
    eq: () => ({ v: q.di.map(c => c.slice(0, -1).map((x, i) => `${x < 0 ? '-' : '+'}${txt(ab(x))}${(q.vars || VAR[c.length - 1])[i]}`).join('') + '=' + txt(c[c.length - 1])).join('\n') }), aff: () => ({ p: tv(q.P), d: q.dir.map(tv).join('\n') }), scelta: () => ({ i: q.opzioni.findIndex(o => o.ok) }), aperta: () => ({ fatto: true, punti: q.punti.map(() => true) }) })[q.tipo]();
  window.PROVA = { GRUPPI, LISTA, crea, giudica, esempio };
  if (typeof document === 'undefined' || !document.getElementById) return;

  /* ---------- progressi ---------- */
  const CH = 'geometria-esercizi-v1'; let D = { es: {}, sim: [], fatti: 0 }; try { D = { ...D, ...JSON.parse(localStorage.getItem(CH) || '{}') }; } catch (e) { }
  const salva = () => { try { localStorage.setItem(CH, JSON.stringify(D)); } catch (e) { } };
  const registra = (id, voto) => { const s = D.es[id] || (D.es[id] = { g: 0, n: 0 }); s.n++; s.t = Date.now(); s.g = voto >= .95 ? Math.min(3, s.g + 1) : voto >= .6 ? s.g : Math.max(0, s.g - 1); s.ko = voto < .6; D.fatti++; salva(); };
  const grado = id => (D.es[id] || {}).g || 0, padr = L => L.length ? L.reduce((s, e) => s + grado(e.id) / 3, 0) / L.length : 0, del = g => LISTA.filter(e => e.gruppo === g);
  /* conta: gli argomenti fuori programma (g.fuori) entrano in allenamento, simulazione e percentuale solo se lo studente li riaccende */
  const conta = g => !g.fuori || !!D.extra, attivi = () => GRUPPI.filter(conta);
  const totale = () => { const L = attivi(), p = L.reduce((s, g) => s + g.peso, 0); return L.reduce((s, g) => s + g.peso * padr(del(g)), 0) / p; };
  let ultimi = [];
  function prossimo(g, parte) { /* senza argomento: metà teoria e metà esercizi. Più peso a: argomenti pesanti, esercizi sbagliati, poco padroneggiati; prima i facili */
    const teo = Math.random() < .5; let L = LISTA.filter(e => g ? e.gruppo === g && (!parte || e.parte === parte) : conta(e.gruppo) && !!e.teoria === teo); const M = L.filter(e => !ultimi.includes(e.id)); if (M.length) L = M;
    const p = e => { const s = D.es[e.id], q = del(e.gruppo); let w = (g ? 1 : e.gruppo.peso / Math.sqrt(q.length)) * [8, 5, 2.5, .6][grado(e.id)]; if (s && s.ko) w *= 2.5; if (e.livello === 3 && !e.teoria && padr(q.filter(x => x.livello < 3)) < .3) w *= .25; if (s && Date.now() - s.t < 6e5) w *= .3; return w; };
    const W = L.map(p); let x = Math.random() * W.reduce((a, b) => a + b, 0); const e = L[W.findIndex(w => (x -= w) <= 0)] || L[0]; ultimi = [...ultimi, e.id].slice(-3); return e;
  }

  /* ---------- pagina ---------- */
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }, R = () => { const m = document.getElementById('ese'); m.innerHTML = ''; return m; };
  const adatta = e => e.querySelectorAll('mjx-container[display="true"], .catena > span').forEach(m => { m.style.fontSize = ''; const l = m.clientWidth, w = m.scrollWidth; if (l && w > l + 1) m.style.fontSize = Math.max(62, Math.floor(97 * l / w)) + '%'; });
  let coda = window.MJ_PRONTO || Promise.resolve(); const comp = e => coda = coda.then(() => window.MathJax && MathJax.typesetPromise && MathJax.typesetPromise([e])).catch(x => console.error(x)).then(() => adatta(e));
  const seme = () => 1 + Math.floor(Math.random() * 2e9), puls = (t, c, f) => { const b = el('button', 'btn ' + (c || ''), t); b.type = 'button'; b.onclick = f; return b; };
  const SUGG = { num: 'Un numero esatto: 3/2, √6/3 oppure sqrt(6)/3.', insieme: 'Valori separati da virgola; se non ce ne sono scrivi: nessuno.', base: 'Un vettore per riga: (1, 0, 2). Va bene qualunque base.', vett: 'Per esempio (1, 0, -1/2).', eq: 'Un’equazione per riga: 2x - y + z = 3. Vanno bene tutte le forme equivalenti.', mat: 'Con Invio passi alla casella dopo. Vanno bene 1/2 e √2.', aff: 'Va bene qualunque punto e qualunque multiplo della direzione.' };

  /* le uguaglianze lunghe tra matrici vanno a capo da sole: si spezzano agli = e alle frecce fuori da parentesi e ambienti */
  const spezza = h => h.replace(/\\\[([\s\S]*?)\\\]/g, (tutto, f) => {
    if ((f.match(/\\begin/g) || []).length < 2 && !/\\quad|\\Rightarrow/.test(f) || /aligned/.test(f)) return tutto; const soloQuad = !/\\begin/.test(f); const P = []; let d = 0, a = 0, i = 0; const taglia = () => { if (f.slice(a, i).trim()) P.push(f.slice(a, i)); a = i; };
    while (i < f.length) { const r = f.slice(i); let m; if (m = /^\\(begin|left)(?![a-z])/.exec(r)) { d++; i += m[0].length; } else if (m = /^\\(end|right)(?![a-z])/.exec(r)) { d--; i += m[0].length; } else if (f[i] === '{') { d++; i++; } else if (f[i] === '}') { d--; i++; } else if (!d && !soloQuad && (m = /^(=|\\longrightarrow|\\xrightarrow|\\Rightarrow)/.exec(r))) { taglia(); i += m[0].length; } else if (!d && (m = /^\\q?quad/.exec(r))) { taglia(); i += m[0].length; a = i; } else if (m = /^\\[a-zA-Z]+/.exec(r)) i += m[0].length; else i++; }
    taglia(); return P.length < 2 ? tutto : `<div class="catena${soloQuad ? ' larga' : ''}">${P.map(x => `<span>\\(\\displaystyle{}${x}\\)</span>`).join('')}</div>`; });

  /* domanda di teoria: si scrive su carta, si confronta, si spunta che cosa c'era davvero */
  function aperta(q, n, tot, esito, sim, prima) {
    const b = el('section', 'quesito', `<p>${tot > 1 ? `<b>${String.fromCharCode(96 + n)})</b> ` : ''}${q.chiedi}</p>`), r = prima ? JSON.parse(JSON.stringify(prima)) : {}, bot = el('div', 'bottoni'), aiu = el('div', 'aiuti'), msg = el('p', 'esito'); let nAiuti = 0, aperto = false; msg.setAttribute('role', 'status');
    const mostra = () => {
      if (aperto) return; aperto = true; bot.remove(); const sol = el('div', 'soluzione', `<span class="tag">Una risposta completa</span>${spezza(q.soluzione)}`), gr = el('fieldset', 'griglia-teoria', '<legend>Che cosa c’era sul tuo foglio?</legend>'); r.punti = q.punti.map(() => false);
      q.punti.forEach((p, i) => { const l = el('label', '', `<input type="checkbox"><span>${p}</span>`); l.firstChild.onchange = e => { r.punti[i] = e.target.checked; }; gr.appendChild(l); });
      const ok = puls('Segna il punteggio', 'primary', () => { const k = r.punti.filter(Boolean).length, v = k / q.punti.length; gr.querySelectorAll('input').forEach(x => x.disabled = true); ok.remove(); msg.className = 'esito ' + (v >= .6 ? 'bene' : 'male'); msg.textContent = `${k} su ${q.punti.length}. ` + (v === 1 ? 'Completa.' : v >= .6 ? 'Quasi: riscrivi il punto che mancava.' : 'Chiudi la soluzione e riscrivila da capo, a memoria.'); esito(Math.max(0, v - .15 * nAiuti)); });
      gr.appendChild(ok); b.append(sol, gr, msg); comp(b);
    };
    if (sim) { const l = el('label', 'sulfoglio', '<input type="checkbox"><span>Ho risposto sul foglio</span>'), c = l.firstChild; c.checked = !!r.fatto; c.onchange = () => { r.fatto = c.checked; }; bot.appendChild(l); }
    else {
      bot.appendChild(puls('Ho scritto: confronta', 'primary', mostra));
      if (q.aiuti && q.aiuti.length) { const a = puls('Aiuto', '', () => { const p = el('p', '', q.aiuti[nAiuti++]); aiu.appendChild(p); comp(p); if (nAiuti >= q.aiuti.length) a.remove(); else a.textContent = 'Un altro aiuto'; }); bot.appendChild(a); }
    }
    b.append(bot, aiu); b.stato = () => ({ fatto: !!r.fatto }); b.vuota = () => !r.fatto; b.consegna = mostra; b.aperta = true; return b;
  }
  function domanda(q, n, tot, esito, sim, prima) {
    if (q.tipo === 'aperta') return aperta(q, n, tot, esito, sim, prima);
    const b = el('section', 'quesito', `<p>${tot > 1 ? `<b>${String.fromCharCode(96 + n)})</b> ` : ''}${q.chiedi}</p>`), f = el('form', 'risposta'), r = prima ? JSON.parse(JSON.stringify(prima)) : {}; let chiusa = false, tent = 0, nAiuti = 0; f.noValidate = true; b.appendChild(f);
    const att = (i, lab) => { i.autocomplete = 'off'; i.spellcheck = false; i.setAttribute('autocapitalize', 'off'); i.setAttribute('autocorrect', 'off'); i.setAttribute('aria-label', lab); };
    const campo = (k, lab, righe) => { const i = el(righe ? 'textarea' : 'input', righe ? 'righe' : 'riga'); if (righe) i.rows = righe; else i.type = 'text'; att(i, lab); i.value = r[k] || ''; i.oninput = () => { r[k] = i.value; }; return i; };
    if (q.tipo === 'scelta') q.opzioni.forEach((o, i) => { const c = puls(o.t, '', () => { if (chiusa) return; r.i = i; f.querySelectorAll('.opz').forEach((x, j) => x.classList.toggle('scelta', j === i)); if (!sim) verifica(); }); c.className = 'opz' + (r.i === i ? ' scelta' : ''); f.appendChild(c); });
    else if (q.tipo === 'mat') { r.m = r.m || q.campi.map(c => Array.from({ length: c.r }, () => Array(c.c).fill(''))); const tutte = []; q.campi.forEach((c, k) => { const w = el('div', 'matrice', `<span>\\(${c.nome}=\\)</span>`), g = el('div', 'griglia'); g.style.gridTemplateColumns = `repeat(${c.c}, 3.6em)`; for (let i = 0; i < c.r; i++) for (let j = 0; j < c.c; j++) { const x = el('input'); x.type = 'text'; att(x, `riga ${i + 1}, colonna ${j + 1}`); x.value = r.m[k][i][j]; x.oninput = () => { r.m[k][i][j] = x.value; }; x.onkeydown = e => { const p = tutte.indexOf(x), va = d => { const y = tutte[p + d]; if (y) { e.preventDefault(); y.focus(); y.select(); } }; if (e.key === 'Enter' && p < tutte.length - 1) va(1); else if (e.key === 'ArrowDown' && i < c.r - 1) va(c.c); else if (e.key === 'ArrowUp' && i) va(-c.c); }; tutte.push(x); g.appendChild(x); } w.appendChild(g); f.appendChild(w); }); }
    else if (q.tipo === 'aff') { [['p', 'Punto', 0], ['d', 'Direzione', q.dir.length > 1 ? 2 : 0]].forEach(([k, t, n]) => { const l = el('label', 'due', t); l.appendChild(campo(k, t, n)); f.appendChild(l); }); }
    else f.appendChild(campo('v', 'Risposta', q.tipo === 'base' ? 3 : q.tipo === 'eq' ? Math.max(1, Math.min(3, q.di.length)) : 0));
    if (SUGG[q.tipo]) b.appendChild(el('p', 'small', q.nota || SUGG[q.tipo]));
    const msg = el('p', 'esito'), aiu = el('div', 'aiuti'), sol = el('div', 'soluzione', `<span class="tag">Soluzione</span>${spezza(q.soluzione)}`), bot = el('div', 'bottoni'); msg.setAttribute('role', 'status'); sol.hidden = true;
    const dici = (t, c) => { msg.className = 'esito ' + c; msg.innerHTML = t; comp(msg); };
    const chiudi = v => { chiusa = true; f.querySelectorAll('input,textarea,button').forEach(x => x.disabled = true); if (q.tipo === 'scelta') f.querySelectorAll('.opz').forEach((x, i) => { if (q.opzioni[i].ok) x.classList.add('giusta'); }); sol.hidden = false; adatta(sol); bot.remove(); esito(v); };
    function verifica() {
      if (chiusa) return; const g = giudica(q, r); if (g.nullo) return dici(g.msg, ''); tent++;
      if (g.ok) { dici(g.msg || (tent === 1 && !nAiuti ? 'Giusto.' : 'Giusto, adesso.'), 'bene'); return chiudi(Math.max(.4, 1 - .3 * (tent - 1) - .2 * nAiuti)); }
      if (q.tipo === 'scelta') { f.querySelectorAll('.opz')[r.i].classList.add('sbagliata'); dici(g.msg, 'male'); if (q.opzioni.length === 2) return chiudi(0); return; } dici(g.msg, 'male');
    }
    f.onsubmit = e => { e.preventDefault(); if (!sim) verifica(); };
    if (!sim) {
      if (q.tipo !== 'scelta') bot.appendChild(puls('Controlla', 'primary', verifica));
      if (q.aiuti && q.aiuti.length) { const a = puls('Aiuto', '', () => { const p = el('p', '', q.aiuti[nAiuti++]); aiu.appendChild(p); comp(p); if (nAiuti >= q.aiuti.length) a.remove(); else a.textContent = 'Un altro aiuto'; }); bot.appendChild(a); }
      bot.appendChild(puls('Mostra la soluzione', '', () => { dici('Rifallo da capo su carta fra qualche esercizio.', ''); chiudi(0); }));
    }
    b.append(bot, aiu, msg, sol); b.stato = () => JSON.parse(JSON.stringify(r)); b.vuota = () => q.tipo === 'scelta' ? r.i == null : q.tipo === 'mat' ? r.m.flat(2).every(x => !x.trim()) : q.tipo === 'aff' ? !(r.p || '').trim() && !(r.d || '').trim() : !(r.v || '').trim();
    b.consegna = () => { const v = b.vuota(), g = v ? { ok: false } : giudica(q, r); if (q.tipo === 'scelta' && !v && !g.ok) f.querySelectorAll('.opz')[r.i].classList.add('sbagliata'); dici(g.ok ? 'Giusto.' : v ? 'Non hai risposto.' : g.msg, g.ok ? 'bene' : 'male'); chiudi(+g.ok); return +g.ok; }; return b;
  }
  function scheda(g, fine, sim, prima) {
    const c = el('article', 'esercizio', g.testo ? `<div class="consegna">${spezza(g.testo)}</div>` : ''), voti = []; g.domande.forEach((q, i) => { const d = domanda(q, i + 1, g.domande.length, v => { voti.push(v); if (voti.length === g.domande.length && fine) fine(voti.reduce((a, b) => a + b, 0) / voti.length); }, sim, prima && prima[i]); c.appendChild(d); }); return c;
  }
  const testata = (t, dietro) => `<p class="sopra"><a href="#">Inizio</a>${dietro || ''}</p><h1>${t}</h1>`, pallini = n => `<span class="gradi" aria-label="${n} su 3">${[1, 2, 3].map(k => `<i class="${k <= n ? 'si' : ''}"></i>`).join('')}</span>`, LIV = ['', 'base', 'medio', 'da esame'];

  /* dove si impara un esercizio: 'lezione/slide' in ELENCO */
  const dove = id => { const e = LISTA.find(x => x.id === id); if (e && e.lez) { const l = ELENCO.find(x => x.id === e.lez.split('/')[0]); return l && { l, h: '#l-' + e.lez }; } const l = ELENCO.find(x => x.es && x.es[id]); return l && { l, h: `#l-${l.id}/${l.es[id]}` }; };
  const tipo = x => x.teoria || x.genere ? x.tipo : LIV[x.livello], SEZIONI = [['Prima parte: definizioni ed enunciati', 1, ['def', 'enu', 'vf']], ['Prima parte: dimostrazioni', 1, ['dim', 'val']], ['Seconda parte: definizioni ed enunciati', 2, ['def', 'enu', 'vf']], ['Seconda parte: dimostrazioni', 2, ['dim', 'val']]];

  function gruppo(id) {
    const g = GRUPPI.find(x => x.id === id), L = del(g), teo = id === 'teoria', e = R(), voce = x => `<li><a href="#e-${x.id}"><span></span><div><h3>${x.titolo}</h3><p>${tipo(x)}${x.come ? ' · come ' + x.come : ''}</p></div>${pallini(grado(x.id))}</a></li>`, lista = M => `<ol class="episodi corti">${M.map(voce).join('')}</ol>`;
    const lez = teo ? ELENCO.filter(l => l.id === 'teoria') : ELENCO.filter(l => l.es && L.some(x => l.es[x.id]));
    e.innerHTML = testata(g.titolo) + `<p>${g.testo}</p>${g.fuori && !D.extra ? '<div class="box att"><span class="tag">Fuori dall’allenamento</span><p>Quest’anno pare che non ci siano. Gli esercizi restano qui, ma non escono nell’allenamento generale né nella simulazione. Puoi rimetterli dalla pagina iniziale.</p></div>' : ''}<p class="ripassa">Lezioni: ${lez.map(l => `<a href="#l-${l.id}">${l.titolo}</a>`).join(' · ')}</p><p class="bottoni"><a class="btn primary grande" href="#allena-${id}">Allenati su questo argomento</a>${teo ? '<a class="btn" href="#allena-teoria-1">Solo prima parte</a><a class="btn" href="#allena-teoria-2">Solo seconda parte</a>' : ''}</p><h2>Come si fanno</h2>${g.ricette.map(([t, h]) => `<details><summary>${t}</summary><div>${spezza(h)}</div></details>`).join('')}<p class="small">Negli appunti: ${g.cap}.</p>${teo ? SEZIONI.map(([t, p, G]) => `<h2>${t}</h2>${lista(L.filter(x => x.parte === p && G.includes(x.genere)))}`).join('') : `<h2>Gli esercizi</h2>${lista(L)}`}`; e.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => adatta(d))); comp(e);
  }
  function allena(scegli, dietro) {
    const e = R(), es = scegli(), g = crea(es, seme()); e.innerHTML = testata(es.titolo, ` · <a href="#g-${es.gruppo.id}">${es.gruppo.titolo}</a> · ${tipo(es)}`);
    const w = dove(es.id); if (w) e.appendChild(el('p', 'ripassa', `<a href="${w.h}">${es.teoria ? 'Se ne parla qui' : 'Come si fa'}: lezione ${ELENCO.indexOf(w.l) + 1}, ${w.l.titolo.charAt(0).toLowerCase() + w.l.titolo.slice(1)}</a>`)); const c = scheda(g, voto => { registra(es.id, voto); piede.querySelector('span').textContent = voto >= .95 ? (grado(es.id) >= 3 ? 'Tre su tre: questo lo sai fare.' : es.teoria ? 'Bene. Riprovala fra qualche giorno, senza guardare.' : 'Bene. Ripetilo ancora con altri numeri, più avanti.') : voto >= .6 ? 'Quasi: rileggi il punto in cui hai sbagliato.' : 'Da rifare: tornerà presto.'; av.className = 'btn primary grande'; av.textContent = 'Prossimo esercizio'; });
    const av = puls('Salta', '', () => { allena(scegli, dietro); scrollTo(0, 0); }), piede = el('div', 'piede', `<span>${es.teoria ? `Scrivi la risposta su un foglio prima di confrontare. Tempo: circa ${es.minuti} minuti.` : es.genere ? 'All’esame “vero” e “falso” da soli non bastano: serve sempre il perché.' : 'Fallo prima su carta, con i passaggi: all’esame contano quelli.'}</span>`); if (!es.teoria) piede.append(puls(es.genere ? 'Altre quattro affermazioni' : 'Stesso esercizio, altri numeri', '', () => { allena(() => es, dietro); scrollTo(0, 0); })); piede.append(av); e.append(c, piede); comp(e);
  }

  /* ---------- simulazione: salvata a ogni risposta. Un esercizio pesa come due domande di teoria ---------- */
  const PROVE = { appello: { nome: 'Appello completo', min: 150, es: 3, te: 6, parte: 0 }, parziale: { nome: 'Secondo parziale', min: 90, es: 2, te: 3, parte: 2 }, teoria: { nome: 'Solo teoria', min: 50, es: 0, te: 6, parte: 0 } };
  const TURNI = [['dim'], ['def', 'enu'], ['dim'], ['val'], ['dim'], ['def', 'enu'], ['val'], ['dim']], ORDINE = ['def', 'enu', 'val', 'dim'], quante = p => [p.es && (p.es === 1 ? 'un esercizio' : p.es + ' esercizi'), p.te && (p.te === 1 ? 'una domanda di teoria' : p.te + ' domande di teoria')].filter(Boolean).join(' e ');
  const minuti = p => Math.ceil((28 * p.es + TURNI.slice(0, p.te).reduce((s, g) => s + ({ dim: 10, val: 8 }[g[0]] || 4), 0) + 8) / 5) * 5, caso = L => L[Math.floor(Math.random() * L.length)];
  function componi(p) {
    const posti = p.parte === 2 ? [3, 4] : [1, 2, 3, 4], P = []; while (P.length < p.es) { const k = posti.filter(x => !P.includes(x)); P.push(caso(k.length ? k : posti)); } const T = [];
    const E = P.sort().map(n => LISTA.filter(x => x.sim === n && conta(x.gruppo))).reduce((A, L) => { const M = L.filter(x => !A.includes(x)); A.push(caso(M.length ? M : L)); return A; }, []);
    TURNI.slice(0, p.te).forEach(G => { const L = LISTA.filter(x => x.teoria && G.includes(x.genere) && (!p.parte || x.parte === p.parte) && !T.includes(x)), M = L.filter(x => !T.some(y => y.lez === x.lez)); T.push(caso(M.length ? M : L)); });
    return [...E, ...T.sort((a, b) => ORDINE.indexOf(a.genere) - ORDINE.indexOf(b.genere))].map(x => [x.id, seme()]);
  }
  function simula() {
    if (D.corso && !D.corso.es.every(x => LISTA.some(y => y.id === x[0]))) delete D.corso; const c = D.corso, e = R(), M = { es: 2, te: 4, parte: 0, ...D.misura }, num = (k, a, b, t) => `<label><span>${t}</span><select data-m="${k}">${Array.from({ length: b - a + 1 }, (_, i) => a + i).map(i => `<option${i === M[k] ? ' selected' : ''}>${i}</option>`).join('')}</select></label>`;
    e.innerHTML = testata('Simulazione') + (c ? `<p>Hai una simulazione in corso (${(c.nome || 'esame').toLowerCase()}). Le risposte sono salvate.</p><p class="bottoni"><button class="btn primary grande" id="riprendi">Riprendi</button><button class="btn" id="butta">Buttala via</button></p>` : `<p>Foglio, penna e niente appunti. Le correzioni arrivano solo alla consegna, e quello che scrivi si salva da solo.</p>${Object.entries(PROVE).map(([k, p]) => `<div class="prova"><div><h2>${p.nome}</h2><p>${quante(p).replace(/^./, x => x.toUpperCase())}${p.parte ? ', solo sulla seconda parte' : ''}.</p></div><button class="btn primary grande" data-p="${k}">Comincia (${p.min} min)</button></div>`).join('')}<div class="prova"><div><h2>Su misura</h2><div class="misura">${num('es', 0, 4, 'Esercizi')}${num('te', 0, 8, 'Domande di teoria')}<label><span>Programma</span><select data-m="parte"><option value="0">tutto</option><option value="2"${M.parte === 2 ? ' selected' : ''}>seconda parte</option></select></label></div></div><button class="btn primary grande" id="misura"></button></div><div class="box att"><span class="tag">La forma dell’esame non è ufficiale</span><p>Quest’anno ci dovrebbe essere più teoria e niente coniche, ma quante domande e quanti minuti non lo so. Ho messo teoria ed esercizi a metà: un esercizio vale come due domande di teoria. Quando sai com’è fatto davvero, usa “Su misura”.</p><p>La teoria te la correggi tu con la griglia. Il voto guarda i risultati, mentre all’esame contano anche i passaggi: prendilo come indicazione.</p></div>`) + (D.sim.length ? `<h2>Le tue simulazioni</h2><ul>${D.sim.slice(-8).reverse().map(s => `<li>${s.data}, ${s.nome.toLowerCase()}: <b>${s.voto}/30</b>${s.manca ? ` (teoria non corretta: ${s.manca})` : ''}</li>`).join('')}</ul>` : '');
    if (c) { document.getElementById('riprendi').onclick = () => prova(); document.getElementById('butta').onclick = () => { delete D.corso; salva(); simula(); }; return; }
    const via = p => { D.corso = { nome: p.nome, fine: Date.now() + p.min * 6e4, es: componi(p), r: [] }; salva(); prova(); }, b = document.getElementById('misura'), dici = () => { b.disabled = !(M.es + M.te); b.textContent = b.disabled ? 'Scegli qualcosa' : `Comincia (${minuti(M)} min)`; };
    e.querySelectorAll('[data-p]').forEach(x => x.onclick = () => via(PROVE[x.dataset.p])); e.querySelectorAll('[data-m]').forEach(x => x.onchange = () => { M[x.dataset.m] = +x.value; D.misura = { ...M }; salva(); dici(); }); b.onclick = () => via({ nome: 'Su misura', min: minuti(M), ...M }); dici();
  }
  let orologio;
  function prova() {
    const S = D.corso, e = R(), nome = S.nome || 'Simulazione'; e.innerHTML = `<p class="tempo" id="tempo"></p><h1>${nome}</h1>`; scrollTo(0, 0); let nE = 0, nT = 0, consegnata = false, rec, dopo = () => { };
    const B = S.es.map(([id, sm], i) => { const es = LISTA.find(x => x.id === id), x = { es, nome: es.teoria ? `Teoria ${++nT}` : `Esercizio ${++nE}`, peso: es.teoria ? 1 : 2, voto: 0 }, c = scheda(crea(es, sm), v => { if (!es.teoria) return; x.voto = v; x.fatta = true; registra(es.id, v); dopo(); }, true, S.r[i]); if (es.teoria && nT === 1) e.append(el('h2', '', 'Teoria')); e.append(el(es.teoria ? 'h3' : 'h2', '', x.nome), c); x.q = [...c.querySelectorAll('.quesito')]; return x; });
    const ricorda = () => { if (D.corso === S) { S.r = B.map(x => x.q.map(y => y.stato())); salva(); } }; e.oninput = ricorda; e.onclick = ricorda; e.onchange = ricorda;
    const out = el('div', 'piede'), b = puls('Consegna', 'primary grande', () => { const v = B.flatMap(x => x.q).filter(x => x.vuota()).length; if (v && !b.dataset.ok) { b.dataset.ok = 1; b.textContent = `${v === 1 ? 'Manca una risposta' : `Mancano ${v} risposte`}: consegna lo stesso`; return; } consegna(); });
    const consegna = () => {
      clearInterval(orologio); if (consegnata || D.corso !== S) return; consegnata = true; delete D.corso; B.forEach(x => { if (x.es.teoria) x.q.forEach(y => y.consegna()); else { x.voto = x.q.reduce((s, y) => s + y.consegna(), 0) / x.q.length; x.fatta = true; registra(x.es.id, x.voto); } });
      rec = { data: new Date().toLocaleDateString('it-IT'), nome, voto: 0, manca: 0 }; D.sim.push(rec); const h = el('div', 'box ricorda'); h.setAttribute('role', 'status'); b.remove(); out.innerHTML = '<a class="btn" href="#">Torna all’inizio</a>'; document.getElementById('tempo').textContent = 'Consegnato'; e.querySelector('h1').after(h); scrollTo(0, 0);
      dopo = () => { rec.voto = Math.round(30 * B.reduce((s, x) => s + x.peso * x.voto, 0) / B.reduce((s, x) => s + x.peso, 0)); rec.manca = B.filter(x => !x.fatta).length; if (!rec.manca) delete rec.manca; salva(); h.innerHTML = `<span class="tag">${rec.manca ? `Per ora ${rec.voto}/30` : `Risultato: ${rec.voto}/30`}</span>${rec.manca ? `<p>${rec.manca === 1 ? 'Manca una domanda' : `Mancano ${rec.manca} domande`} di teoria: confronta il foglio con la risposta, spunta la griglia e premi “Segna il punteggio”. Il voto si aggiorna da solo.</p>` : ''}<p>${B.map(x => `${x.nome} (${x.es.titolo}): ${x.fatta ? Math.round(x.voto * 100) + '%' : 'da correggere'}`).join('<br>')}</p>`; comp(h); }; dopo();
    };
    out.appendChild(b); e.appendChild(out); clearInterval(orologio); const tic = () => { const t = document.getElementById('tempo'); if (!t || D.corso !== S) return clearInterval(orologio); const s = Math.max(0, Math.round((S.fine - Date.now()) / 1000)); t.textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; if (!s) consegna(); }; orologio = setInterval(tic, 1000); comp(e); tic();
  }

  /* ---------- inizio ---------- */
  function inizio() {
    const V = LEZIONI.leggi(), quota = l => { const d = V[l.id]; return d && d.tot ? Math.min(1, (d.max || 0) / d.tot) : 0; };
    document.getElementById('lezioni').innerHTML = PARTI.map(([p, t]) => `<h3 class="parte">${t}</h3><ol class="episodi lezioni">${ELENCO.filter(l => l.parte === p).map(l => { const q = quota(l), d = V[l.id]; return `<li><a href="#l-${l.id}"><span class="num">${ELENCO.indexOf(l) + 1}</span><div><h3>${l.titolo}</h3><p>${l.testo}</p></div><div class="lato">${q >= 1 ? '<span class="fatto">vista tutta</span>' : d ? `slide ${d.slide + 1} di ${d.tot}` : ''}${d ? `<div class="barra"><i style="width:${Math.round(q * 100)}%"></i></div>` : ''}</div></a></li>`; }).join('')}</ol>`).join('');
    const aperta = ELENCO.filter(l => V[l.id] && quota(l) < 1).sort((a, b) => (V[b.id].t || 0) - (V[a.id].t || 0))[0], prima = ELENCO.find(l => quota(l) < 1) || ELENCO[0], b = document.getElementById('riprendi'), l = aperta || prima; b.href = '#l-' + l.id; b.textContent = `${aperta ? 'Riprendi la' : 'Comincia dalla'} lezione ${ELENCO.indexOf(l) + 1}`;
    const p = Math.round(totale() * 100); document.getElementById('percento').innerHTML = `<strong>${p}%</strong> della preparazione sugli esercizi${D.fatti ? `, ${D.fatti === 1 ? 'un esercizio fatto' : D.fatti + ' esercizi fatti'}` : ''}`;
    const riga = g => { const L = del(g), q = padr(L), n = L.filter(e => grado(e.id) >= 3).length; return `<li><a href="#g-${g.id}"><div><h3>${g.titolo}</h3><p>${g.testo}</p></div><div class="lato">${n} di ${L.length} sicuri<div class="barra"><i style="width:${Math.round(q * 100)}%"></i></div></div></a></li>`; }; document.getElementById('gruppi').innerHTML = attivi().map(riga).join('');
    const F = GRUPPI.filter(g => g.fuori), f = document.getElementById('fuori'); f.innerHTML = `${D.extra ? '' : `<h3 class="parte">Fuori dall’allenamento</h3><ol class="episodi">${F.map(riga).join('')}</ol>`}<label class="sulfoglio"><input type="checkbox"${D.extra ? ' checked' : ''}><span>Conta anche le coniche in allenamento, simulazione e percentuale</span></label>`; f.querySelector('input').onchange = x => { D.extra = x.target.checked; salva(); inizio(); };
    document.getElementById('sim').textContent = D.corso ? 'Riprendi la simulazione' : 'Simula l’esame';
  }
  document.getElementById('esporta').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ ...D, lezioni: LEZIONI.leggi() })], { type: 'application/json' })); a.download = 'progressi-geometria.json'; a.click(); };
  document.getElementById('importa').onchange = async e => { const s = document.getElementById('avviso'); try { const x = JSON.parse(await e.target.files[0].text()); if (!x || typeof x.es !== 'object' || !Array.isArray(x.sim)) throw 0; const { lezioni, ...y } = x; D = { es: {}, sim: [], fatti: 0, ...y }; salva(); if (lezioni) localStorage.setItem(LEZIONI.CHIAVE, JSON.stringify(lezioni)); inizio(); s.textContent = 'Progressi caricati.'; } catch (x) { s.textContent = 'Questo file non contiene i progressi del sito.'; } };
  function vai() {
    clearInterval(orologio); const h = decodeURIComponent(location.hash.slice(1)), casa = document.getElementById('casa'), ese = document.getElementById('ese'); if (/^l-/.test(h) && LEZIONI.rotta(h)) { casa.hidden = ese.hidden = true; return; } LEZIONI.chiudi(); document.title = 'Geometria per l’appello'; const m = /^(g|e|allena)-(.+)$/.exec(h), es = m && LISTA.find(x => x.id === m[2]), g = m && GRUPPI.find(x => x.id === m[2]); ese.oninput = ese.onclick = ese.onchange = null; const dentro = h === 'allena' || h === 'simulazione' || /^allena-teoria-[12]$/.test(h) || (m && (m[1] === 'e' ? es : g)); casa.hidden = !!dentro; ese.hidden = !dentro; scrollTo(0, 0);
    if (!dentro) return inizio(); if (h === 'simulazione') return simula(); if (h === 'allena') return allena(() => prossimo()); if (/^allena-teoria-/.test(h)) return allena(() => prossimo(GRUPPI.find(x => x.id === 'teoria'), +h.slice(-1))); if (m[1] === 'e') return allena(() => es); if (m[1] === 'g') return gruppo(g.id); allena(() => prossimo(g));
  }
  addEventListener('hashchange', vai); addEventListener('resize', () => adatta(document.getElementById('ese'))); addEventListener('DOMContentLoaded', vai);
})();
