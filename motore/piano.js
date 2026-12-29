/* Pagina iniziale: A = (2 1; 1 2) deforma il piano; gli autovettori (1,1) e (1,-1) restano sulla loro retta. */
{
  const cv = document.getElementById('piano'), x = cv.getContext('2d'), fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const liscio = s => s * s * (3 - 2 * s), fase = t => { const u = t % 9; return u < 1 ? 0 : u < 4 ? liscio((u - 1) / 3) : u < 5.5 ? 1 : u < 8.5 ? 1 - liscio((u - 5.5) / 3) : 0; };
  function scena(ms) {
    if (!fermo) requestAnimationFrame(scena); if (document.getElementById('casa').hidden) return; const b = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2), W = Math.round(b.width * k), H = Math.round(b.height * k); if (!W) return; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const s = fermo ? 1 : fase(ms / 1000), a = 1 + s, c = s, u = H / 8.2, P = (p, q) => [W / 2 + (a * p + c * q) * u, H / 2 - (c * p + a * q) * u], linea = (p, q, col, sp) => { x.strokeStyle = col; x.lineWidth = sp * k; x.beginPath(); x.moveTo(...p); x.lineTo(...q); x.stroke(); };
    x.clearRect(0, 0, W, H); for (let i = -9; i <= 9; i++) { linea(P(i, -9), P(i, 9), i ? '#1d3a57' : '#3f6d99', i ? 1 : 1.6); linea(P(-9, i), P(9, i), i ? '#1d3a57' : '#3f6d99', i ? 1 : 1.6); }
    x.setLineDash([5 * k, 6 * k]); for (const g of [1, -1]) linea([W / 2 - 9 * u, H / 2 + 9 * u * g], [W / 2 + 9 * u, H / 2 - 9 * u * g], '#5d6a7c', 1); x.setLineDash([]);
    const freccia = (p, q, col) => { const [X, Y] = P(p, q), an = Math.atan2(Y - H / 2, X - W / 2), l = 11 * k; linea([W / 2, H / 2], [X - Math.cos(an) * l * .7, Y - Math.sin(an) * l * .7], col, 3.6); x.fillStyle = col; x.beginPath(); x.moveTo(X, Y); x.lineTo(X - l * Math.cos(an - .45), Y - l * Math.sin(an - .45)); x.lineTo(X - l * Math.cos(an + .45), Y - l * Math.sin(an + .45)); x.fill(); };
    freccia(-1, 0, '#98a2b1'); freccia(1, 1, '#1BA881'); freccia(1, -1, '#CC9317');
  }
  requestAnimationFrame(scena); if (fermo) addEventListener('resize', () => requestAnimationFrame(scena));
}
