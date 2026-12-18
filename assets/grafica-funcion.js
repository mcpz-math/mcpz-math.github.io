/* Gráficas de funciones cualesquiera (mismo estilo que las de dominio y rango) y ayudas para escribir números.
   GF.dibujo({
     v: [xmin, xmax, ymin, ymax],                 // ventana (números enteros)
     f: [{ f: function (x) {…}, color: '#14301f', ancho: 2.6, rayas: false }, …],
     av: [x, …], ah: [y, …],                      // asíntotas vertical y horizontal (rayas)
     puntos: [[x, y], …], huecos: [[x, y], …],
     xpi: 2,                                      // marcas del eje x cada π entre xpi (para trigonométricas)
     uy: 24, pasoY: 1, nombre: 'Gráfica …', leyenda: [['#14301f', 'f(x) = …'], …]
   })
   GF.num(v), GF.frac(n, d), GF.q(n, d)  → texto de números (las fracciones siempre apiladas) */
(function () {
  var M = '−', MONO = 'font-family="IBM Plex Mono, monospace"', n = 0;
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function num(v) { var s = String(Math.round(v * 1000) / 1000); return s.charAt(0) === '-' ? M + s.slice(1) : s; }
  function frac(a, b) { return '<span class="frac frac-inline"><span class="num">' + a + '</span><span class="den">' + b + '</span></span>'; }
  function q(a, b) {
    if (b < 0) { a = -a; b = -b; }
    var g = gcd(a, b); a /= g; b /= g;
    return b === 1 ? num(a) : (a < 0 ? M : '') + frac(Math.abs(a), b);
  }
  // múltiplo de π: k·π / d  →  «2π/3» apilado, «π», «−π», «0»
  function pi(k, d) {
    if (d < 0) { k = -k; d = -d; }
    if (k === 0) return '0';
    var g = gcd(k, d); k /= g; d /= g;
    var arriba = (Math.abs(k) === 1 ? '' : Math.abs(k)) + 'π';
    return (k < 0 ? M : '') + (d === 1 ? arriba : frac(arriba, d));
  }
  function piSvg(x, y, k, d) { // etiqueta del eje con fracción apilada (dentro del SVG no hay HTML)
    var g = gcd(k, d); k /= g; d /= g;
    var arriba = (k < 0 ? M : '') + (Math.abs(k) === 1 ? '' : Math.abs(k)) + 'π';
    if (d === 1) return '<text x="' + x + '" y="' + (y + 11) + '" text-anchor="middle">' + arriba + '</text>';
    return '<text x="' + x + '" y="' + (y + 10) + '" text-anchor="middle">' + arriba + '</text>' +
           '<line x1="' + (x - 6) + '" y1="' + (y + 12.5) + '" x2="' + (x + 6) + '" y2="' + (y + 12.5) + '" stroke="#56604f" stroke-width="0.8"/>' +
           '<text x="' + x + '" y="' + (y + 21) + '" text-anchor="middle">' + d + '</text>';
  }

  function dibujo(g) {
    var id = 'gf' + (++n), v = g.v, U = g.ux || 24, UY = g.uy || U, py = g.pasoY || 1;
    var W = Math.round((v[1] - v[0]) * U + 28), H = Math.round((v[3] - v[2]) * UY + 28), i, s;
    function X(x) { return +(14 + (x - v[0]) * U).toFixed(1); }
    function Y(y) { return +(14 + (v[3] - y) * UY).toFixed(1); }
    var rej = '', lab = '';
    if (g.xpi) { // marcas en múltiplos de π / xpi
      var paso = Math.PI / g.xpi;
      for (i = Math.ceil(v[0] / paso); i * paso <= v[1] + 1e-9; i++) {
        rej += '<line x1="' + X(i * paso) + '" y1="14" x2="' + X(i * paso) + '" y2="' + (H - 14) + '"/>';
        if (i) lab += piSvg(X(i * paso), Y(0), i, g.xpi);
      }
    } else {
      var px = g.pasoX || 1;
      for (i = Math.ceil(v[0] / px) * px; i <= v[1]; i += px) { rej += '<line x1="' + X(i) + '" y1="14" x2="' + X(i) + '" y2="' + (H - 14) + '"/>'; if (i) lab += '<text x="' + X(i) + '" y="' + (Y(0) + 11) + '" text-anchor="middle">' + num(i) + '</text>'; }
    }
    for (i = Math.ceil(v[2] / py) * py; i <= v[3]; i += py) { rej += '<line x1="14" y1="' + Y(i) + '" x2="' + (W - 14) + '" y2="' + Y(i) + '"/>'; if (i) lab += '<text x="' + (X(0) - 4) + '" y="' + (Y(i) + 3.5) + '" text-anchor="end">' + num(i) + '</text>'; }
    var y0 = Math.min(Math.max(Y(0), 14), H - 14), x0 = Math.min(Math.max(X(0), 14), W - 14);
    s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + (g.nombre || 'Gráfica de una función') + '" style="max-width:100%; height:auto;">' +
      '<defs><clipPath id="' + id + 'c"><rect x="14" y="14" width="' + (W - 28) + '" height="' + (H - 28) + '"/></clipPath></defs>' +
      '<g stroke="#e3e8df" stroke-width="1">' + rej + '</g>' +
      '<g stroke="#56604f" stroke-width="1.4"><line x1="6" y1="' + y0 + '" x2="' + (W - 6) + '" y2="' + y0 + '"/><line x1="' + x0 + '" y1="6" x2="' + x0 + '" y2="' + (H - 6) + '"/></g>' +
      '<g ' + MONO + ' font-size="9" fill="#56604f">' + lab + '<text x="' + (W - 4) + '" y="' + (y0 - 5) + '" text-anchor="end" font-size="11">x</text><text x="' + (x0 + 6) + '" y="11" font-size="11">y</text></g>';
    (g.av || []).forEach(function (x) { s += '<line x1="' + X(x) + '" y1="14" x2="' + X(x) + '" y2="' + (H - 14) + '" stroke="#d9650b" stroke-width="2" stroke-dasharray="5 4"/>'; });
    (g.ah || []).forEach(function (y) { s += '<line x1="14" y1="' + Y(y) + '" x2="' + (W - 14) + '" y2="' + Y(y) + '" stroke="#d9650b" stroke-width="2" stroke-dasharray="5 4"/>'; });
    s += '<g clip-path="url(#' + id + 'c)" fill="none" stroke-linejoin="round" stroke-linecap="round">';
    (g.f || []).forEach(function (c) {
      var d = '', pen = false, N = Math.max(400, (v[1] - v[0]) * 40), lim = (v[3] - v[2]) * 3, yPrev = null;
      for (var k = 0; k <= N; k++) {
        var x = v[0] + (v[1] - v[0]) * k / N, y = c.f(x);
        if (!isFinite(y) || Math.abs(y - (v[2] + v[3]) / 2) > lim || (yPrev !== null && Math.abs(y - yPrev) > (v[3] - v[2]))) { pen = false; yPrev = isFinite(y) ? y : null; continue; }
        d += (pen ? 'L' : 'M') + X(x) + ' ' + Y(y) + ' ';
        pen = true; yPrev = y;
      }
      s += '<path d="' + d + '" stroke="' + (c.color || '#14301f') + '" stroke-width="' + (c.ancho || 2.6) + '"' + (c.rayas ? ' stroke-dasharray="6 4"' : '') + '/>';
    });
    s += '</g>';
    (g.puntos || []).forEach(function (p) { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="4.4" fill="' + (p[2] || '#14301f') + '"/>'; });
    (g.huecos || []).forEach(function (p) { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="4.4" fill="#fff" stroke="#14301f" stroke-width="2"/>'; });
    s += '</svg>';
    if (g.leyenda) s += '<div class="gf-ley" style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.2rem 1rem; font-family:\'IBM Plex Mono\',monospace; font-size:0.8rem; color:var(--forest); margin-top:0.3rem;">' +
      g.leyenda.map(function (l) { return '<span><i style="display:inline-block; width:1.1rem; height:0.25rem; border-radius:2px; vertical-align:middle; margin-right:0.3rem; background:' + l[0] + ';"></i>' + l[1] + '</span>'; }).join('') + '</div>';
    return '<div style="text-align:center;">' + s + '</div>';
  }

  window.GF = { dibujo: dibujo, num: num, frac: frac, q: q, pi: pi, gcd: gcd };
})();
