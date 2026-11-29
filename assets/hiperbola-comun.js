// Piezas comunes de los ejercicios de la hipérbola con centro (h,k) y de la ecuación general (Matemáticas 3, Tema 10).
// Necesita practica-tarjetas.js (Practica.h). Expone window.Hip.
(function () {
  var h = Practica.h, M = '−';
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function riNo0(a, b) { var v; do { v = ri(a, b); } while (v === 0); return v; }
  function fr(n, d) { return '<span class="frac frac-inline"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function sg(n) { return n < 0 ? M + Math.abs(n) : String(n); }              // número con signo menos «bonito»
  function pr(n) { return n < 0 ? '(' + sg(n) + ')' : String(n); }            // entre paréntesis si es negativo
  function pt(x, y) { return '(' + sg(x) + ', ' + sg(y) + ')'; }
  function entero(s) { s = String(s).replace(/[−–—]/g, '-').replace(/\s+/g, ''); return /^[+-]?\d+$/.test(s) ? parseInt(s, 10) : null; }
  function red(p, q) { var g = h.gcd(Math.abs(p), Math.abs(q)) || 1; return [p / g, q / g]; }
  function raiz(n) { var r = Math.round(Math.sqrt(n)); return r * r === n ? String(r) : '√' + n; }
  function bin(v, c) { return c === 0 ? v : '(' + v + (c > 0 ? ' − ' + c : ' + ' + (-c)) + ')'; }          // (x − c)

  // datos de una hipérbola: I = {h, k, a, b, v}; v = 1 si abre arriba y abajo
  function info(I) {
    var a = I.a, b = I.b, c = Math.sqrt(a * a + b * b), v = I.v;
    I.c = c; I.c2 = a * a + b * b;
    I.V1 = v ? [I.h, I.k + a] : [I.h + a, I.k]; I.V2 = v ? [I.h, I.k - a] : [I.h - a, I.k];
    I.F1 = v ? [I.h, I.k + c] : [I.h + c, I.k]; I.F2 = v ? [I.h, I.k - c] : [I.h - c, I.k];
    I.B1 = v ? [I.h + b, I.k] : [I.h, I.k + b]; I.B2 = v ? [I.h - b, I.k] : [I.h, I.k - b];
    I.m = v ? [a, b] : [b, a];   // pendiente de las asíntotas (numerador, denominador)
    return I;
  }
  // ecuación ordinaria con fracciones apiladas
  function ecuOrd(I) {
    var a2 = I.a * I.a, b2 = I.b * I.b, X = bin('x', I.h) + '²', Y = bin('y', I.k) + '²';
    return I.v ? fr(Y, a2) + ' − ' + fr(X, b2) + ' = 1' : fr(X, a2) + ' − ' + fr(Y, b2) + ' = 1';
  }
  // ecuación general Ax² + Cy² + Dx + Ey + F = 0 (omite los coeficientes 0 y el 1)
  function gen(A, C, D, E, F) {
    var s = '', first = true;
    [[A, 'x²'], [C, 'y²'], [D, 'x'], [E, 'y'], [F, '']].forEach(function (p) {
      if (p[0] === 0) return;
      var n = Math.abs(p[0]), t = (n === 1 && p[1]) ? p[1] : n + p[1];
      s += first ? (p[0] < 0 ? M : '') + t : ' ' + (p[0] < 0 ? M : '+') + ' ' + t;
      first = false;
    });
    return s + ' = 0';
  }
  // coeficientes de la general a partir de la ordinaria (multiplicada por a²b² y simplificada por el MCD):
  // el término positivo queda multiplicado por b² y el negativo por −a²
  function coefs(I) {
    var a2 = I.a * I.a, b2 = I.b * I.b;
    var A = I.v ? -a2 : b2, C = I.v ? b2 : -a2, D = -2 * I.h * A, E = -2 * I.k * C, F = A * I.h * I.h + C * I.k * I.k - a2 * b2;
    var g = [A, C, D, E, F].reduce(function (x, y) { return h.gcd(Math.abs(x), Math.abs(y)); }, 0) || 1;
    return { A: A / g, C: C / g, D: D / g, E: E / g, F: F / g, g: g, full: [A, C, D, E, F] };
  }

  // ---- gráfica (se muestra al comprobar, arriba de la solución) ----
  var nSvg = 0;
  function grafica(I) {
    var xs = [0, I.h, I.V1[0], I.V2[0], I.F1[0], I.F2[0], I.B1[0], I.B2[0]], ys = [0, I.k, I.V1[1], I.V2[1], I.F1[1], I.F2[1], I.B1[1], I.B2[1]];
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, W = Math.max(x1 - x0, y1 - y0) / 2 + 1.5, sc = 130 / W, id = 'hip-clip-' + (++nSvg);
    function X(x) { return (150 + (x - cx) * sc).toFixed(1); }
    function Y(y) { return (150 - (y - cy) * sc).toFixed(1); }
    var step = W > 12 ? 5 : (W > 6 ? 2 : 1), i, g = '', lab = '';
    var ix0 = Math.ceil(cx - W), ix1 = Math.floor(cx + W), iy0 = Math.ceil(cy - W), iy1 = Math.floor(cy + W);
    for (i = ix0; i <= ix1; i++) g += '<line x1="' + X(i) + '" y1="20" x2="' + X(i) + '" y2="280"/>';
    for (i = iy0; i <= iy1; i++) g += '<line x1="20" y1="' + Y(i) + '" x2="280" y2="' + Y(i) + '"/>';
    for (i = ix0; i <= ix1; i++) if (i !== 0 && i % step === 0) lab += '<text x="' + X(i) + '" y="' + (+Y(0) + 11) + '" text-anchor="middle">' + sg(i) + '</text>';
    for (i = iy0; i <= iy1; i++) if (i !== 0 && i % step === 0) lab += '<text x="' + (+X(0) - 4) + '" y="' + (+Y(i) + 3) + '" text-anchor="end">' + sg(i) + '</text>';
    var rx = I.v ? I.b : I.a, ry = I.v ? I.a : I.b;
    var s = '<svg viewBox="0 0 300 300" width="250" height="250" role="img" aria-label="Gráfica de la hipérbola con centro ' + pt(I.h, I.k) + ', a = ' + I.a + ' y b = ' + I.b + ', que abre hacia ' + (I.v ? 'arriba y abajo' : 'la izquierda y la derecha') + '" style="max-width:100%; height:auto; background:#fff; border:1px solid #c3dba3; border-radius:8px;">';
    s += '<defs><clipPath id="' + id + '"><rect x="20" y="20" width="260" height="260"/></clipPath></defs>';
    s += '<g stroke="#e3e8df" stroke-width="1">' + g + '</g>';
    s += '<g stroke="#56604f" stroke-width="1.6"><line x1="14" y1="' + Y(0) + '" x2="286" y2="' + Y(0) + '"/><line x1="' + X(0) + '" y1="286" x2="' + X(0) + '" y2="14"/></g>';
    s += '<g font-family="IBM Plex Mono, monospace" font-size="9" fill="#56604f">' + lab + '</g>';
    s += '<rect x="' + X(I.h - rx) + '" y="' + Y(I.k + ry) + '" width="' + (2 * rx * sc).toFixed(1) + '" height="' + (2 * ry * sc).toFixed(1) + '" fill="none" stroke="#3f6b4a" stroke-width="1.2" stroke-dasharray="4 4"/>';
    s += '<g stroke="#56604f" stroke-width="1.3" stroke-dasharray="7 5" clip-path="url(#' + id + ')"><line x1="' + X(I.h - 30 * rx) + '" y1="' + Y(I.k - 30 * ry) + '" x2="' + X(I.h + 30 * rx) + '" y2="' + Y(I.k + 30 * ry) + '"/>' +
         '<line x1="' + X(I.h - 30 * rx) + '" y1="' + Y(I.k + 30 * ry) + '" x2="' + X(I.h + 30 * rx) + '" y2="' + Y(I.k - 30 * ry) + '"/></g>';
    var mn = Math.min(I.a, I.b), tmax = Math.log(4 * W / mn + Math.sqrt(16 * W * W / (mn * mn) + 1));
    [1, -1].forEach(function (s2) {
      var d = '';
      for (var k = 0; k <= 80; k++) {
        var t = -tmax + 2 * tmax * k / 80;
        var x = I.v ? I.h + I.b * Math.sinh(t) : I.h + s2 * I.a * Math.cosh(t), y = I.v ? I.k + s2 * I.a * Math.cosh(t) : I.k + I.b * Math.sinh(t);
        d += (k ? ' L' : 'M') + X(x) + ' ' + Y(y);
      }
      s += '<path d="' + d + '" fill="none" stroke="#14301f" stroke-width="2.6" clip-path="url(#' + id + ')"/>';
    });
    function punto(p, r, fill, stroke) { return '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="#14301f" stroke-width="1.4"' : '') + '/>'; }
    s += punto(I.B1, 3.5, '#3f6b4a') + punto(I.B2, 3.5, '#3f6b4a') + punto([I.h, I.k], 3, '#14301f') + punto(I.V1, 4, '#14301f') + punto(I.V2, 4, '#14301f') + punto(I.F1, 4.5, '#c4e86b', 1) + punto(I.F2, 4.5, '#c4e86b', 1);
    var t = '<text x="' + (+X(I.h) - 5) + '" y="' + (+Y(I.k) + 14) + '" text-anchor="end">C</text>';
    if (I.v) {
      t += '<text x="' + (+X(I.h) + 7) + '" y="' + (+Y(I.V1[1]) + 14) + '">V</text><text x="' + (+X(I.h) + 7) + '" y="' + (+Y(I.V2[1]) - 5) + '">V′</text>';
      t += '<text x="' + (+X(I.h) - 7) + '" y="' + (+Y(I.F1[1]) + 4) + '" text-anchor="end">F</text><text x="' + (+X(I.h) - 7) + '" y="' + (+Y(I.F2[1]) + 4) + '" text-anchor="end">F′</text>';
    } else {
      t += '<text x="' + (+X(I.V1[0]) - 4) + '" y="' + (+Y(I.k) + 16) + '" text-anchor="end">V</text><text x="' + (+X(I.V2[0]) + 4) + '" y="' + (+Y(I.k) + 16) + '">V′</text>';
      t += '<text x="' + X(I.F1[0]) + '" y="' + (+Y(I.k) - 9) + '" text-anchor="middle">F</text><text x="' + X(I.F2[0]) + '" y="' + (+Y(I.k) - 9) + '" text-anchor="middle">F′</text>';
    }
    s += '<g font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#14301f" stroke="#fff" stroke-width="3" paint-order="stroke">' + t + '</g></svg>';
    return '<div style="text-align:center; margin:0.5rem 0 0.2rem;">' + s +
           '<div style="font-size:0.78rem; color:#56604f;">C: centro · V y V′: vértices · F y F′: focos · puntos verdes: extremos del eje conjugado · punteadas: rectángulo auxiliar y asíntotas (cada cuadrito mide 1 unidad)</div></div>';
  }

  // ---- revisión: {fs: [casillas], ok, hint} con números enteros (pueden ser negativos) o {opt, ans, falta, hint} ----
  function revisa(ctx, items) {
    var vals = {}, i, k, it, raw;
    for (i = 0; i < items.length; i++) {
      it = items[i];
      if (it.opt) { if (!ctx.chosen[it.opt]) return { msg: it.falta }; continue; }
      for (k = 0; k < it.fs.length; k++) {
        raw = ctx.inp[it.fs[k]].value.trim();
        if (!raw) return { msg: 'Completa todas las casillas antes de comprobar.' };
        vals[it.fs[k]] = entero(raw);
        if (vals[it.fs[k]] == null) return { bad: true, msg: '<span class="no">Escribe números enteros,</span> por ejemplo <strong>-3</strong> o <strong>16</strong>.' };
      }
    }
    var wrong = [], msgs = [];
    items.forEach(function (it, i) {
      var bien = it.opt ? ctx.chosen[it.opt] === it.ans : it.ok(it.fs.map(function (f) { return vals[f]; }));
      if (!bien) { wrong.push(i); if (it.hint && msgs.indexOf(it.hint) < 0) msgs.push(it.hint); }
    });
    return { wrong: wrong, msgs: msgs, total: items.length };
  }
  function igual(x) { return function (v) { return v[0] === x; }; }
  function par2(x, y) { return function (v) { return v[0] === x && v[1] === y; }; }
  function fracEq(p, q) { return function (v) { return v[1] !== 0 && v[0] * q === p * v[1]; }; }
  function dosPuntos(A, B) { return function (v) { return (v[0] === A[0] && v[1] === A[1] && v[2] === B[0] && v[3] === B[1]) || (v[0] === B[0] && v[1] === B[1] && v[2] === A[0] && v[3] === A[1]); }; }
  function proporcional(c) { return function (v) { var k = v.findIndex(function (x, i) { return c[i] !== 0; }); if (!v[k]) return false; return v.every(function (x, i) { return x * c[k] === c[i] * v[k]; }); }; }

  // ---- casillas ----
  function inp(f, label, w) { return h.inputHTML(f, label, 'flex:0 1 ' + (w || '4.5rem') + ';'); }
  function par(fx, fy, label) { return '<span class="eq">(</span>' + inp(fx, label + ', primera coordenada', '3.6rem') + '<span class="eq">,</span>' + inp(fy, label + ', segunda coordenada', '3.6rem') + '<span class="eq">)</span>'; }
  function fracIn(fn, fd, label) { return '<span class="frac frac-in"><span class="num">' + h.inputHTML(fn, label + ', numerador', '') + '</span><span class="den">' + h.inputHTML(fd, label + ', denominador', '') + '</span></span>'; }
  function fila(html) { return '<div class="practice-row" style="margin-top:0.45rem;">' + html + '</div>'; }
  function ask(t) { return '<div class="practice-ask">' + t + '</div>'; }

  window.Hip = { M: M, ri: ri, riNo0: riNo0, fr: fr, sg: sg, pr: pr, pt: pt, red: red, raiz: raiz, bin: bin, info: info, ecuOrd: ecuOrd, gen: gen, coefs: coefs,
                 grafica: grafica, revisa: revisa, igual: igual, par2: par2, fracEq: fracEq, dosPuntos: dosPuntos, proporcional: proporcional,
                 inp: inp, par: par, fracIn: fracIn, fila: fila, ask: ask };
})();
