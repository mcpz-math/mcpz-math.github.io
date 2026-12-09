// Dominio y rango (Matemáticas 4, Tema 2): gráficas por tramos, intervalos y lectura de las respuestas.
// Expone window.DR. En el HTML basta con <div data-dr="nombre-de-la-gráfica"> (las gráficas están en DR.G).
(function () {
  var M = '−', INF = Infinity, n = 0;
  var MONO = 'font-family="IBM Plex Mono, monospace"';

  // ---- una gráfica: { v: [xmin, xmax, ymin, ymax], t: [tramos], av: [x…], ah: [[y, desde, hasta]…] } ----
  // extremo: E(x, y, marca, límite_x, límite_y). Marcas: 'c' punto relleno, 'o' punto hueco, 'f' flecha (sigue), '' unión.
  function E(x, y, m, lx, ly) { return { x: x, y: y, m: m, lx: lx === undefined ? x : lx, ly: ly === undefined ? y : ly }; }
  // tramo de izquierda a derecha; forma: 'l' recta, 'h1' sale horizontal, 'h2' llega horizontal,
  // 'v1' parábola con vértice al principio, 'v2' parábola con vértice al final
  function T(a, b, s) { return { a: a, b: b, s: s || 'l' }; }
  function P(x, y) { return { p: [x, y] }; }

  // ---- intervalos: {a, ac, b, bc}  (ac / bc: el extremo sí se incluye) ----
  function cerr(m) { return m === 'c' || m === ''; }
  function deX(t) { return t.p ? { a: t.p[0], ac: true, b: t.p[0], bc: true } : { a: t.a.lx, ac: cerr(t.a.m) && isFinite(t.a.lx), b: t.b.lx, bc: cerr(t.b.m) && isFinite(t.b.lx) }; }
  function deY(t) {
    if (t.p) return { a: t.p[1], ac: true, b: t.p[1], bc: true };
    if (t.a.ly === t.b.ly) return { a: t.a.ly, ac: true, b: t.a.ly, bc: true };      // tramo horizontal
    var bajo = t.a.ly < t.b.ly ? t.a : t.b, alto = bajo === t.a ? t.b : t.a;
    return { a: bajo.ly, ac: cerr(bajo.m) && isFinite(bajo.ly), b: alto.ly, bc: cerr(alto.m) && isFinite(alto.ly) };
  }
  function unir(lista) {
    var l = lista.slice().sort(function (p, q) { return p.a !== q.a ? (p.a < q.a ? -1 : 1) : (q.ac ? 1 : 0) - (p.ac ? 1 : 0); }), out = [];
    l.forEach(function (i) {
      var u = out[out.length - 1];
      if (u && (i.a < u.b || (i.a === u.b && (u.bc || i.ac)))) {
        if (i.b > u.b) { u.b = i.b; u.bc = i.bc; } else if (i.b === u.b) u.bc = u.bc || i.bc;
      } else out.push({ a: i.a, ac: i.ac, b: i.b, bc: i.bc });
    });
    return out;
  }
  function dominio(g) { return unir(g.t.map(deX)); }
  function rango(g) { return unir(g.t.map(deY)); }
  function iguales(p, q) { return p.length === q.length && p.every(function (i, k) { var j = q[k]; return i.a === j.a && i.b === j.b && i.ac === j.ac && i.bc === j.bc; }); }
  function mismosNumeros(p, q) { return p.length === q.length && p.every(function (i, k) { return i.a === q[k].a && i.b === q[k].b; }); }

  function num(v) { if (v === INF) return '∞'; if (v === -INF) return M + '∞'; var s = String(Math.round(v * 100) / 100); return s.charAt(0) === '-' ? M + s.slice(1) : s; }
  function uno(i) { return i.a === i.b ? '{' + num(i.a) + '}' : (i.ac ? '[' : '(') + num(i.a) + ', ' + num(i.b) + (i.bc ? ']' : ')'); }
  function texto(l) { return l.map(uno).join(' ∪ '); }

  // lee lo que escribe el estudiante: "[−3, 2) ∪ (4, ∞)", "{2}", "R", "R − {0, 2}"
  // devuelve { l: intervalos } o { error: mensaje }
  function leer(s) {
    var t = String(s).replace(/[−–—]/g, '-').replace(/\s+/g, '').replace(/infinito|inf/gi, '∞').replace(/\+∞/g, '∞');
    if (!t) return { error: 'Escribe tu respuesta.' };
    t = t.replace(/^(todoslos)?(reales|ℝ|R)/i, 'ℝ');
    if (t === 'ℝ') return { l: [{ a: -INF, ac: false, b: INF, bc: false }] };
    var quita = t.match(/^ℝ[-\\]\{([^}]*)\}$/);
    if (quita) {
      var v = quita[1].split(',').map(Number);
      if (v.some(isNaN)) return { error: 'Entre las llaves van sólo números separados por comas.' };
      v.sort(function (a, b) { return a - b; });
      var l = [], ant = -INF;
      v.concat([INF]).forEach(function (x) { l.push({ a: ant, ac: false, b: x, bc: false }); ant = x; });
      return { l: l };
    }
    var partes = t.split(/∪|u/i), out = [], k;
    for (k = 0; k < partes.length; k++) {
      var p = partes[k], punto = p.match(/^\{(-?\d+(?:\.\d+)?(?:,-?\d+(?:\.\d+)?)*)\}$/);
      if (punto) { punto[1].split(',').forEach(function (x) { out.push({ a: +x, ac: true, b: +x, bc: true }); }); continue; }
      var m = p.match(/^([\[(])(-?∞|-?\d+(?:\.\d+)?),(-?∞|-?\d+(?:\.\d+)?)([\])])$/);
      if (!m) return { error: 'No entiendo «' + p + '». Escribe cada intervalo así: [2, 5) y únelos con ∪.' };
      var a = m[2] === '-∞' ? -INF : m[2] === '∞' ? INF : +m[2], b = m[3] === '∞' ? INF : m[3] === '-∞' ? -INF : +m[3];
      var ac = m[1] === '[', bc = m[4] === ']';
      if ((ac && !isFinite(a)) || (bc && !isFinite(b))) return { error: 'En ∞ y −∞ siempre va paréntesis, nunca corchete.' };
      if (a > b || (a === b && !(ac && bc))) return { error: 'En «' + p + '» el número menor va primero.' };
      out.push({ a: a, ac: ac, b: b, bc: bc });
    }
    return { l: unir(out) };
  }

  // ---- dibujo ----
  // op: { dom: true, ran: true } pinta la «sombra» de la gráfica sobre el eje x y sobre el eje y
  function dibujo(g, op) {
    op = op || {};
    // uy: pixeles por unidad en y (si es distinto que en x); pasoY: cada cuántas unidades va una línea horizontal
    var id = 'dr' + (++n), v = g.v, U = 24, UY = g.uy || U, py = g.pasoY || 1, W = (v[1] - v[0]) * U + 28, H = (v[3] - v[2]) * UY + 28, i;
    function X(x) { return +(14 + (x - v[0]) * U).toFixed(1); }
    function Y(y) { return +(14 + (v[3] - y) * UY).toFixed(1); }
    var rej = '', lab = '';
    for (i = v[0]; i <= v[1]; i++) { rej += '<line x1="' + X(i) + '" y1="14" x2="' + X(i) + '" y2="' + (H - 14) + '"/>'; if (i) lab += '<text x="' + X(i) + '" y="' + (Y(0) + 11) + '" text-anchor="middle">' + num(i) + '</text>'; }
    for (i = Math.ceil(v[2] / py) * py; i <= v[3]; i += py) { rej += '<line x1="14" y1="' + Y(i) + '" x2="' + (W - 14) + '" y2="' + Y(i) + '"/>'; if (i) lab += '<text x="' + (X(0) - 4) + '" y="' + (Y(i) + 3.5) + '" text-anchor="end">' + num(i) + '</text>'; }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + (g.nombre || 'Gráfica de una función') + '" style="max-width:100%; height:auto;">' +
      '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#14301f"/></marker></defs>' +
      '<g stroke="#e3e8df" stroke-width="1">' + rej + '</g>' +
      '<g stroke="#56604f" stroke-width="1.4"><line x1="6" y1="' + Y(0) + '" x2="' + (W - 6) + '" y2="' + Y(0) + '"/><line x1="' + X(0) + '" y1="6" x2="' + X(0) + '" y2="' + (H - 6) + '"/></g>' +
      '<g ' + MONO + ' font-size="9" fill="#56604f">' + lab + '<text x="' + (W - 4) + '" y="' + (Y(0) - 5) + '" text-anchor="end" font-size="11">x</text><text x="' + (X(0) + 6) + '" y="11" font-size="11">y</text></g>';
    var asin = g.colorAsin || '#56604f', grueso = g.colorAsin ? 2 : 1.4;     // colorAsin: asíntotas marcadas con color
    (g.av || []).forEach(function (x) { s += '<line x1="' + X(x) + '" y1="14" x2="' + X(x) + '" y2="' + (H - 14) + '" stroke="' + asin + '" stroke-width="' + grueso + '" stroke-dasharray="5 4"/>'; });
    (g.ah || []).forEach(function (a) { s += '<line x1="' + X(a[1] === undefined ? v[0] : a[1]) + '" y1="' + Y(a[0]) + '" x2="' + X(a[2] === undefined ? v[1] : a[2]) + '" y2="' + Y(a[0]) + '" stroke="' + asin + '" stroke-width="' + grueso + '" stroke-dasharray="5 4"/>'; });

    function sombra(lista, eje, color) {
      var out = '';
      lista.forEach(function (iv) {
        var min = eje === 'x' ? v[0] : v[2], max = eje === 'x' ? v[1] : v[3];
        var a = Math.max(iv.a, min), b = Math.min(iv.b, max);
        function pt(q) { return eje === 'x' ? [X(q), Y(0)] : [X(0), Y(q)]; }
        var p = pt(a), q = pt(b);
        if (a !== b) out += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="' + color + '" stroke-width="7" stroke-opacity="0.75"/>';
        [[iv.a, iv.ac, p], [iv.b, iv.bc, q]].forEach(function (e) {
          if (isFinite(e[0])) out += '<circle cx="' + e[2][0] + '" cy="' + e[2][1] + '" r="5" fill="' + (e[1] ? color : '#fff') + '" stroke="' + color + '" stroke-width="2.4"/>';
        });
      });
      return out;
    }
    if (op.dom) s += sombra(dominio(g), 'x', '#7aa81f');
    if (op.ran) s += sombra(rango(g), 'y', '#d9650b');

    var trazos = '', puntos = '';
    // curvas: lista de [[x, y]…] para las que no son rectas ni parábolas; siguen más allá de sus dos puntas
    (g.curvas || []).forEach(function (c) {
      trazos += '<path d="' + c.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1]); }).join(' ') + '" stroke-linejoin="round" marker-start="url(#' + id + ')" marker-end="url(#' + id + ')"/>';
    });
    function marca(e) {
      if (e.m === 'c') puntos += '<circle cx="' + X(e.x) + '" cy="' + Y(e.y) + '" r="4.6" fill="#14301f"/>';
      if (e.m === 'o') puntos += '<circle cx="' + X(e.x) + '" cy="' + Y(e.y) + '" r="4.6" fill="#fff" stroke="#14301f" stroke-width="2"/>';
    }
    g.t.forEach(function (t) {
      if (t.p) { puntos += '<circle cx="' + X(t.p[0]) + '" cy="' + Y(t.p[1]) + '" r="4.6" fill="#14301f"/>'; return; }
      var a = t.a, b = t.b, mx = (a.x + b.x) / 2, d = 'M' + X(a.x) + ' ' + Y(a.y);
      var c = t.s === 'h1' ? [b.x, a.y] : t.s === 'h2' ? [a.x, b.y] : t.s === 'v1' ? [mx, a.y] : t.s === 'v2' ? [mx, b.y] : null;
      d += c ? ' Q' + X(c[0]) + ' ' + Y(c[1]) + ' ' + X(b.x) + ' ' + Y(b.y) : ' L' + X(b.x) + ' ' + Y(b.y);
      trazos += '<path d="' + d + '"' + (a.m === 'f' ? ' marker-start="url(#' + id + ')"' : '') + (b.m === 'f' ? ' marker-end="url(#' + id + ')"' : '') + '/>';
      marca(a); marca(b);
    });
    return s + '<g fill="none" stroke="#14301f" stroke-width="2.6">' + trazos + '</g>' + puntos + '</svg>';
  }

  // ---- gráficas de la página (ejemplos y Series 1 y 2) ----
  var G = {
    mover: { v: [-5, 5, -3, 4], t: [T(E(-4, -1, 'c'), E(0, 3, ''), 'v2'), T(E(0, 3, ''), E(3, -2, 'o'), 'v1')] },
    ej1: { v: [-5, 5, -2, 4], t: [T(E(-3, -1, 'c'), E(4, 3, 'c'))] },
    ej2: { v: [-3, 5, -3, 4], t: [T(E(-1.2, 2.84, 'f', -INF, INF), E(1, -2, ''), 'v2'), T(E(1, -2, ''), E(3.2, 2.84, 'f', INF, INF), 'v1')] },
    ej3: { v: [-5, 6, -3, 4], t: [T(E(-4, 3, 'c'), E(-1, 0, 'o')), T(E(1, -2, 'o'), E(5.6, -2, 'f', INF, -2))] },
    ej4: { v: [-4, 6, -2, 6], av: [1], ah: [[2]], t: [
      T(E(-4, 1.8, 'f', -INF, 2), E(0.75, -2, 'f', 1, -INF), 'h1'),
      T(E(1.25, 6, 'f', 1, INF), E(6, 2.2, 'f', INF, 2), 'h2')] },
    s1a: { v: [-3, 7, -5, 3], t: [T(E(-2.2, -4.84, 'f', -INF, -INF), E(0, 0, ''), 'v2'), T(E(0, 0, ''), E(2, -4, 'o'), 'v1'), T(E(2, 2, 'c'), E(6.6, 2, 'f', INF, 2))] },
    s1b: { v: [-4, 6, -3, 3], t: [T(E(-3, 0, 'c'), E(-1, 2, 'o')), T(E(0, -1, 'o'), E(1, -1, '')), T(E(1, -1, ''), E(5.6, 1.3, 'f', INF, INF))] },
    s1c: { v: [-7, 7, -3, 3], av: [-2], ah: [[-1, 0, 7]], t: [
      T(E(-6.8, -2.2, 'f', -INF, -INF), E(-6, 1, 'c'), 'h2'),
      T(E(-5, 2, 'o'), E(-3, 1, 'o'), 'h1'), T(E(-3, 1, 'o'), E(-2.12, -3, 'f', -2, -INF), 'h1'),
      T(E(-1.85, 2.9, 'f', -2, INF), E(0, -2, ''), 'h2'), T(E(0, -2, ''), E(2, -2, 'o')),
      P(2, 1),
      T(E(3, -2, 'c'), E(6.9, -1.15, 'f', INF, -1), 'h2')] },
    s2a: { v: [-7, 7, -3, 3], av: [-2], ah: [[-1, -7, 1]], t: [
      T(E(-6.9, -1.15, 'f', -INF, -1), E(-4, -2, 'c'), 'h1'),
      T(E(-4, 0, 'o'), E(-2.12, -3, 'f', -2, -INF), 'h1'),
      T(E(-1.88, -3, 'f', -2, -INF), E(0, 2, ''), 'h2'), T(E(0, 2, ''), E(2, 1, 'c')),
      T(E(2, -1, 'o'), E(4, -2, ''), 'v2'), T(E(4, -2, ''), E(6, 2, 'c'), 'v1')] },
    s2b: { v: [-5, 7, -4, 3], t: [
      T(E(-4.9, 0.55, 'f', -INF, -INF), E(-2, 2, 'c')),
      T(E(-2, 0.5, 'o'), E(-0.2, 3, 'f', 0, INF), 'h1'),
      T(E(0.14, -4, 'f', 0, -INF), E(1, 1.5, ''), 'h2'), T(E(1, 1.5, ''), E(2, 1, 'o'), 'v1'), T(E(2, 1, 'o'), E(4, -1, 'o'), 'h1'),
      T(E(4, -2, 'c'), E(5.5, 0, ''), 'v2'), T(E(5.5, 0, ''), E(7, -2, 'f', INF, -INF), 'v1')] }
  };

  document.querySelectorAll('[data-dr]').forEach(function (el) {
    el.insertAdjacentHTML('afterbegin', dibujo(G[el.getAttribute('data-dr')], { dom: el.hasAttribute('data-sombra'), ran: el.hasAttribute('data-sombra') }));
  });

  window.DR = { E: E, T: T, P: P, G: G, deX: deX, deY: deY, unir: unir, dominio: dominio, rango: rango, iguales: iguales, mismosNumeros: mismosNumeros, texto: texto, num: num, leer: leer, dibujo: dibujo };
})();
