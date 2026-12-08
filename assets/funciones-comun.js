// Dibujos comunes de funciones (Matemáticas 4): diagramas sagitales, gráficas con la prueba de la recta vertical
// y rectas numéricas de intervalos. Expone window.Fun.
// En el HTML basta con <div data-sagital='{...}'>, <div data-grafica='{...}'> o <div data-recta='{...}'>.
(function () {
  var M = '−', n = 0;
  var MONO = 'font-family="IBM Plex Mono, monospace"';
  function num(v) { var s = String(Math.round(v * 10) / 10); return s.charAt(0) === '-' ? M + s.slice(1) : s; }

  // ---- diagrama sagital: {A:[...], B:[...], p:[[i, j], ...], nombres:['A','B'], t:'texto alternativo'} ----
  // i y j son posiciones (empiezan en 0). Un elemento de A puede ser texto o {lados: 3, color: '#b01515'} (un polígono).
  function sagital(s) {
    var id = 'flecha' + (++n), filas = Math.max(s.A.length, s.B.length), paso = filas > 6 ? 24 : 30;
    var alto = filas * paso + 60, cy = 26 + (alto - 34) / 2, nombres = s.nombres || ['A', 'B'];
    function y(i, total) { return cy - (total - 1) * paso / 2 + i * paso; }
    function elemento(e, x, yy) {
      if (typeof e === 'object') {
        var pts = [], r = 11, giro = e.lados === 4 ? Math.PI / 4 : 0;
        for (var k = 0; k < e.lados; k++) { var a = -Math.PI / 2 + giro + 2 * Math.PI * k / e.lados; pts.push((x + r * Math.cos(a)).toFixed(1) + ',' + (yy + r * Math.sin(a)).toFixed(1)); }
        return '<polygon points="' + pts.join(' ') + '" fill="' + e.color + '" stroke="#14301f" stroke-width="1.2"/>';
      }
      return '<text x="' + x + '" y="' + (yy + 5) + '" text-anchor="middle" ' + MONO + ' font-size="14" fill="#14301f">' + e + '</text>';
    }
    var alt = s.t || 'Diagrama sagital: ' + s.p.map(function (p) { return nombreDe(s.A[p[0]]) + ' va a ' + s.B[p[1]]; }).join(', ');
    var out = '<svg viewBox="0 0 240 ' + alto + '" width="240" height="' + alto + '" role="img" aria-label="' + alt + '">' +
      '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#3f6b4a"/></marker></defs>' +
      '<text x="62" y="16" text-anchor="middle" ' + MONO + ' font-size="13" font-weight="500" fill="#3f6b4a">' + nombres[0] + '</text>' +
      '<text x="178" y="16" text-anchor="middle" ' + MONO + ' font-size="13" font-weight="500" fill="#3f6b4a">' + nombres[1] + '</text>' +
      '<ellipse cx="62" cy="' + cy + '" rx="36" ry="' + ((alto - 34) / 2) + '" fill="none" stroke="#3f6b4a" stroke-width="2"/>' +
      '<ellipse cx="178" cy="' + cy + '" rx="36" ry="' + ((alto - 34) / 2) + '" fill="none" stroke="#3f6b4a" stroke-width="2"/>';
    s.A.forEach(function (e, i) { out += elemento(e, 62, y(i, s.A.length)); });
    s.B.forEach(function (e, i) { out += elemento(e, 178, y(i, s.B.length)); });
    s.p.forEach(function (p) {
      out += '<line x1="76" y1="' + y(p[0], s.A.length) + '" x2="165" y2="' + y(p[1], s.B.length) + '" stroke="#3f6b4a" stroke-width="1.5" marker-end="url(#' + id + ')"/>';
    });
    return out + '</svg>';
  }
  function nombreDe(e) { return typeof e === 'object' ? 'el polígono de ' + e.lados + ' lados' : e; }

  // ---- gráficas ----
  // {tipo, h, k, a, b, r, c}; cada tipo se convierte en trazos (listas de puntos) en una ventana de −5 a 5
  function trazos(g) {
    var h = g.h || 0, k = g.k || 0, a = g.a === undefined ? 1 : g.a, r = g.r || 3, b = g.b || 2;
    function enX(f, x0, x1) { var p = [], i, x; for (i = 0; i <= 240; i++) { x = x0 + (x1 - x0) * i / 240; p.push([x, f(x)]); } return p; }
    function enY(f, y0, y1) { var p = [], i, y; for (i = 0; i <= 240; i++) { y = y0 + (y1 - y0) * i / 240; p.push([f(y), y]); } return p; }
    function ovalo(rx, ry) { var p = [], i, t; for (i = 0; i <= 240; i++) { t = 2 * Math.PI * i / 240; p.push([h + rx * Math.cos(t), k + ry * Math.sin(t)]); } return p; }
    switch (g.tipo) {
      // funciones
      case 'recta': return [enX(function (x) { return a * x + k; }, -5, 5)];
      case 'constante': return [[[-5, k], [5, k]]];
      case 'parabola': return [enX(function (x) { return a * (x - h) * (x - h) + k; }, -5, 5)];
      case 'cubica': return [enX(function (x) { return a * ((x - h) * (x - h) * (x - h) - 4 * (x - h)) / 2.5 + k; }, -5, 5)];
      case 'absoluto': return [[[-5, a * Math.abs(-5 - h) + k], [h, k], [5, a * Math.abs(5 - h) + k]]];
      case 'inversa': return [enX(function (x) { return a / (x - h) + k; }, -5, h - 0.1), enX(function (x) { return a / (x - h) + k; }, h + 0.1, 5)];
      case 'raiz': return [enX(function (x) { return a * 1.6 * Math.sqrt(Math.max(0, x - h)) + k; }, h, 5)];
      case 'onda': return [enX(function (x) { return 2 * a * Math.sin(1.4 * (x - h)) + k; }, -5, 5)];
      // relaciones
      case 'circunferencia': return [ovalo(r, r)];
      case 'elipse': return [ovalo(r, b)];
      case 'acostada': return [enY(function (y) { return a * (y - k) * (y - k) + h; }, -5, 5)];
      case 'ese': return [enY(function (y) { return a * 1.2 * (3 * (y - k) - Math.pow(y - k, 3)) + h; }, -5, 5)];
      case 'vertical': return [[[h, -5], [h, 5]]];
      case 'dosramas': return [enX(function (x) { return 1.5 / (x - h); }, h + 0.1, 5), enX(function (x) { return -1.5 / (x - h); }, h + 0.1, 5)];
      case 'zeta': return [[[h - 2, k + 2], [h + 2, k + 2], [h - 2, k - 2], [h + 3, k - 2]]];
    }
    return [];
  }
  function esFuncion(g) { return ['recta', 'constante', 'parabola', 'cubica', 'absoluto', 'inversa', 'raiz', 'onda'].indexOf(g.tipo) >= 0; }

  // alturas donde la recta vertical x = c corta la gráfica (null si la gráfica está encima de la recta: infinitos cortes)
  function cortes(g, c) {
    var ys = [], encima = false;
    trazos(g).forEach(function (p) {
      for (var i = 1; i < p.length; i++) {
        var x1 = p[i - 1][0], y1 = p[i - 1][1], x2 = p[i][0], y2 = p[i][1];
        if (Math.abs(x1 - c) < 1e-9 && Math.abs(x2 - c) < 1e-9) { encima = true; continue; }
        if ((x1 - c) * (x2 - c) > 0 || x1 === x2) continue;
        var y = y1 + (y2 - y1) * (c - x1) / (x2 - x1);
        if (Math.abs(y) <= 5.2 && !ys.some(function (v) { return Math.abs(v - y) < 0.12; })) ys.push(y);
      }
    });
    return encima ? null : ys.sort(function (p, q) { return q - p; });
  }
  // la recta vertical que más cortes hace (para explicar la solución)
  function mejorRecta(g) {
    if (g.tipo === 'vertical') return g.h || 0;
    var best = 0, cuantos = -1;
    for (var i = -45; i <= 45; i++) {
      var c = i / 10 + 0.001, q = (cortes(g, c) || []).length;
      if (q > cuantos || (q === cuantos && Math.abs(c - 1) < Math.abs(best - 1))) { cuantos = q; best = c; }
    }
    return best;
  }

  function X(x) { return (110 + x * 20).toFixed(1); }
  function Y(y) { return (110 - y * 20).toFixed(1); }
  // opciones: {linea: c} dibuja la recta vertical x = c y marca los cortes
  function grafica(g, op) {
    op = op || {};
    var id = 'ventana' + (++n), i, rej = '';
    for (i = -5; i <= 5; i++) rej += '<line x1="' + X(i) + '" y1="10" x2="' + X(i) + '" y2="210"/><line x1="10" y1="' + Y(i) + '" x2="210" y2="' + Y(i) + '"/>';
    var s = '<svg viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="' + (g.t || 'Gráfica en el plano cartesiano') + '">' +
      '<defs><clipPath id="' + id + '"><rect x="10" y="10" width="200" height="200"/></clipPath></defs>' +
      '<g stroke="#e3e8df" stroke-width="1">' + rej + '</g>' +
      '<g stroke="#56604f" stroke-width="1.5"><line x1="8" y1="110" x2="212" y2="110"/><line x1="110" y1="8" x2="110" y2="212"/></g>' +
      '<g ' + MONO + ' font-size="11" fill="#56604f"><text x="212" y="104" text-anchor="end">x</text><text x="116" y="17">y</text></g>' +
      '<g clip-path="url(#' + id + ')" fill="none" stroke="#14301f" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">';
    trazos(g).forEach(function (p) {
      s += '<polyline points="' + p.map(function (q) { return X(q[0]) + ',' + Y(Math.max(-12, Math.min(12, q[1]))); }).join(' ') + '"/>';
    });
    s += '</g>';
    if (op.linea !== undefined) {
      var ys = cortes(g, op.linea);
      s += '<line x1="' + X(op.linea) + '" y1="10" x2="' + X(op.linea) + '" y2="210" stroke="#d9650b" stroke-width="2" stroke-dasharray="6 4"/>';
      (ys || []).forEach(function (y) { s += '<circle cx="' + X(op.linea) + '" cy="' + Y(y) + '" r="5" fill="#c4e86b" stroke="#14301f" stroke-width="1.6"/>'; });
    }
    return s + '</svg>';
  }

  // ---- recta numérica de un intervalo: {i: 'cerrado'|'abierto'|null (infinito), d: ídem, a:'a', b:'b'} ----
  function recta(r) {
    var x1 = r.i ? 70 : 12, x2 = r.d ? 170 : 228, a = r.a === undefined ? 'a' : r.a, b = r.b === undefined ? 'b' : r.b;
    var s = '<svg viewBox="0 0 240 56" width="200" height="47" role="img" aria-label="' + (r.t || 'Intervalo en la recta numérica') + '" style="max-width:100%; height:auto;">' +
      '<line x1="10" y1="26" x2="230" y2="26" stroke="#14301f" stroke-width="1.6"/>' +
      '<path d="M4,26 L13,21 L13,31 z M236,26 L227,21 L227,31 z" fill="#14301f"/>' +
      '<line x1="' + x1 + '" y1="26" x2="' + x2 + '" y2="26" stroke="#8fbf2f" stroke-width="7"/>';
    [[r.i, x1, a, '−∞', 16], [r.d, x2, b, '∞', 224]].forEach(function (e) {
      if (e[0]) {
        s += '<circle cx="' + e[1] + '" cy="26" r="6" fill="' + (e[0] === 'cerrado' ? '#14301f' : '#fff') + '" stroke="#14301f" stroke-width="2"/>' +
             '<text x="' + e[1] + '" y="49" text-anchor="middle" ' + MONO + ' font-size="14" fill="#14301f">' + e[2] + '</text>';
      } else {
        s += '<text x="' + e[4] + '" y="49" text-anchor="middle" ' + MONO + ' font-size="14" fill="#14301f">' + e[3] + '</text>';
      }
    });
    return s + '</svg>';
  }

  function pintar() {
    [['data-sagital', sagital], ['data-grafica', grafica], ['data-recta', recta]].forEach(function (t) {
      document.querySelectorAll('[' + t[0] + ']').forEach(function (el) {
        el.insertAdjacentHTML('afterbegin', t[1](JSON.parse(el.getAttribute(t[0]))));
      });
    });
  }

  window.Fun = { sagital: sagital, grafica: grafica, recta: recta, cortes: cortes, mejorRecta: mejorRecta, esFuncion: esFuncion, num: num, pintar: pintar };
  pintar();
})();
