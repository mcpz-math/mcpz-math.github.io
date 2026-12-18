/* Funciones cuadráticas: análisis con revisión automática (10 al azar de un banco de 300) y gráfica interactiva.
   Tres formas (opción form):
     'vertice' : f(x) = a(x − h)² + b      banco: [a, h, b]
     'x2bxc'   : f(x) = x² + bx + c        banco: [b, c]
     'ax2bxc'  : f(x) = ax² + bx + c       banco: [a, b, c]
   Preguntas: hacia dónde abre, máximo o mínimo, vértice, cómo son las raíces, valor de las raíces (vacías si son
   imaginarias) y corte con el eje y. Al oprimir «Comprobar» aparece la gráfica y, debajo, la solución paso a paso,
   un cálculo por renglón.
   Uso: practiceQuad({ form, bank, prefix, anchorId })   ·   quadLab({ form, prefix }) */
(function () {
  var M = '−';
  function abs(n) { return Math.abs(n); }
  function sg(n) { return n < 0 ? M + abs(n) : '' + n; }
  function par(n) { return '(' + sg(n) + ')'; }
  function gcd(a, b) { a = abs(a); b = abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function F(n, d) { return '<span class="frac frac-inline"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function Q(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function qv(q) { return q.n / q.d; }
  function qTxt(q) { return q.d === 1 ? sg(q.n) : (q.n < 0 ? M : '') + F(abs(q.n), q.d); }
  function qAdd(p, q) { return Q(p.n * q.d + q.n * p.d, p.d * q.d); }
  function qMul(p, q) { return Q(p.n * q.n, p.d * q.d); }
  function isSq(n) { var r = Math.round(Math.sqrt(n)); return n >= 0 && r * r === n; }
  function aT(a) { return a === Math.round(a) ? sg(a) : (a < 0 ? M : '') + F(1, Math.round(1 / abs(a))); }   // a entera o ±1/2
  function aPre(a) { return a === 1 ? '' : a === -1 ? M : aT(a); }                                          // a delante de x² o de (…)²
  function H(t) { return '<span class="ps-step">' + t + '</span>'; }
  function nw(t) { return '<span style="white-space:nowrap;">' + t + '</span>'; }
  // polinomio a x² + b x + c
  function poly(a, b, c) {
    var s = '';
    [[a, 'x²'], [b, 'x'], [c, '']].forEach(function (t) {
      var n = t[0], v = t[1];
      if (n === 0) return;
      var body = (v && abs(n) === 1 ? '' : (n === Math.round(n) ? abs(n) : aT(abs(n)))) + v;
      s += s ? (n < 0 ? ' ' + M + ' ' : ' + ') + body : (n < 0 ? M : '') + body;
    });
    return s || '0';
  }
  function paren(h) { return h === 0 ? 'x' : '(x ' + (h > 0 ? M + ' ' + h : '+ ' + abs(h)) + ')'; }
  function vform(a, h, k) {
    var s = aPre(a) + paren(h) + '²';
    if (k) s += (k < 0 ? ' ' + M + ' ' : ' + ') + abs(k);
    return s;
  }
  // sustituye x = v en a x² + b x + c, un cálculo por renglón
  function evalLines(name, a, b, c, v, L) {
    var t1 = aPre(a) + par(v) + '²';
    var t2 = b === 0 ? '' : (b < 0 ? ' ' + M + ' ' : ' + ') + (abs(b) === 1 ? '' : abs(b)) + par(v);
    var t3 = c === 0 ? '' : (c < 0 ? ' ' + M + ' ' : ' + ') + abs(c);
    L.push(name + ' = ' + t1 + t2 + t3);
    var p1 = a * v * v, p2 = b * v, s = sg(p1);
    if (b !== 0) s += (p2 < 0 ? ' ' + M + ' ' : ' + ') + abs(p2);
    if (c !== 0) s += (c < 0 ? ' ' + M + ' ' : ' + ') + abs(c);
    if (s !== sg(p1 + p2 + c)) L.push(name + ' = ' + s);
    L.push(name + ' = ' + sg(p1 + p2 + c));
    return p1 + p2 + c;
  }

  // ---------- datos de una función ----------
  function datos(form, r) {
    var a, b, c, h, k;
    if (form === 'vertice') { a = r[0]; h = Q(r[1]); k = Q(r[2]); b = -2 * a * r[1]; c = a * r[1] * r[1] + r[2]; }
    else {
      if (form === 'x2bxc') { a = 1; b = r[0]; c = r[1]; } else { a = r[0]; b = r[1]; c = r[2]; }
      h = Q(-b, 2 * a); k = Q(4 * a * c - b * b, 4 * a);
    }
    var D = b * b - 4 * a * c, tipo = D > 0 ? 'diferentes' : D === 0 ? 'repetidas' : 'imaginarias';
    var roots = null;
    if (D >= 0 && isSq(D)) { var s = Math.round(Math.sqrt(D)); roots = [Q(-b - s, 2 * a), Q(-b + s, 2 * a)].sort(function (p, q) { return qv(p) - qv(q); }); }
    var num = D >= 0 ? [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort(function (p, q) { return p - q; }) : null;
    return { form: form, r: r, a: a, b: b, c: c, h: h, k: k, D: D, tipo: tipo, roots: roots, num: num, cy: Q(c),
             abre: a > 0 ? 'arriba' : 'abajo', ext: a > 0 ? 'minimo' : 'maximo', forma: abs(a) > 1 ? 'flaca' : abs(a) < 1 ? 'gorda' : 'igual' };
  }
  function fx(e) { return e.form === 'vertice' ? vform(e.a, e.r[1], e.r[2]) : poly(e.a, e.b, e.c); }

  // ---------- gráfica ----------
  var gid = 0;
  function svgNum(val, x, y, attrs) { // número con fracción apilada (q = {n, d}) o decimal
    if (typeof val === 'number') return '<text x="' + x + '" y="' + y + '" ' + attrs + '>' + (Math.round(val * 100) / 100 + '').replace('-', M) + '</text>';
    if (val.d === 1) return '<text x="' + x + '" y="' + y + '" ' + attrs + '>' + sg(val.n) + '</text>';
    var s = '';
    if (val.n < 0) s += '<text x="' + (x - 8) + '" y="' + (y + 5) + '" ' + attrs + '>' + M + '</text>';
    return s + '<text x="' + x + '" y="' + (y - 1) + '" ' + attrs + '>' + abs(val.n) + '</text><line x1="' + (x - 6) + '" y1="' + (y + 2) + '" x2="' + (x + 6) + '" y2="' + (y + 2) +
      '" stroke="#14301f" stroke-width="1"/><text x="' + x + '" y="' + (y + 12) + '" ' + attrs + '>' + val.d + '</text>';
  }
  function graph(e) {
    var a = e.a, b = e.b, c = e.c, H0 = qv(e.h), K0 = qv(e.k), f = function (x) { return a * x * x + b * x + c; };
    var xs = [H0, 0].concat(e.num || []);
    var x0 = Math.floor(Math.min.apply(null, xs)) - 2, x1 = Math.ceil(Math.max.apply(null, xs)) + 2;
    while (x1 - x0 < 10) { if ((x1 - x0) % 2) x1++; else x0--; }
    var yl = Math.min(K0, c, 0), yh = Math.max(K0, c, 0), span = Math.max(yh - yl, 4);
    if (a > 0) yh += Math.max(2, span * 0.3); else yl -= Math.max(2, span * 0.3);
    yl -= 1; yh += 1;
    var sy = [1, 2, 5, 10, 20].filter(function (s) { return (yh - yl) / s <= 14; })[0] || 50;
    var y0 = Math.floor(yl / sy) * sy, y1 = Math.ceil(yh / sy) * sy;
    var nx = x1 - x0, ny = (y1 - y0) / sy, cell = Math.min(300 / nx, 340 / ny, 26), pad = 22;
    var W = 2 * pad + cell * nx, Hh = 2 * pad + cell * ny, id = 'qclip' + (++gid);
    function X(x) { return pad + (x - x0) * cell; }
    function Y(y) { return Hh - pad - (y - y0) / sy * cell; }
    var s = '<figure class="ps-graph q-graph"><svg viewBox="0 0 ' + W.toFixed(1) + ' ' + Hh.toFixed(1) + '" width="' + Math.round(W) + '" height="' + Math.round(Hh) + '" role="img" aria-label="Gráfica de f(x)">';
    s += '<g stroke="#e3e7e1" stroke-width="1">';
    for (var i = x0; i <= x1; i++) s += '<line x1="' + X(i) + '" y1="' + Y(y0) + '" x2="' + X(i) + '" y2="' + Y(y1) + '"/>';
    for (var j = y0; j <= y1; j += sy) s += '<line x1="' + X(x0) + '" y1="' + Y(j) + '" x2="' + X(x1) + '" y2="' + Y(j) + '"/>';
    s += '</g><g stroke="#56604f" stroke-width="1.3">';
    if (y0 <= 0 && y1 >= 0) s += '<line x1="' + X(x0) + '" y1="' + Y(0) + '" x2="' + X(x1) + '" y2="' + Y(0) + '"/>';
    if (x0 <= 0 && x1 >= 0) s += '<line x1="' + X(0) + '" y1="' + Y(y0) + '" x2="' + X(0) + '" y2="' + Y(y1) + '"/>';
    s += '</g><g font-family="IBM Plex Mono, monospace" font-size="8" fill="#56604f">';
    var xl = y0 <= 0 && y1 >= 0 ? Y(0) + 10 : Y(y0) - 3, ylx = x0 <= 0 && x1 >= 0 ? X(0) - 3 : X(x0) + 12;
    var stx = nx > 16 ? 2 : 1;
    for (i = x0 + 1; i < x1; i++) if (i !== 0 && i % stx === 0) s += '<text x="' + X(i) + '" y="' + xl + '" text-anchor="middle">' + sg(i) + '</text>';
    var sty = ny > 14 ? 2 * sy : sy;
    for (j = y0 + sy; j < y1; j += sy) if (j !== 0 && j % sty === 0) s += '<text x="' + ylx + '" y="' + (Y(j) + 3) + '" text-anchor="end">' + sg(j) + '</text>';
    s += '</g><defs><clipPath id="' + id + '"><rect x="' + X(x0) + '" y="' + Y(y1) + '" width="' + (X(x1) - X(x0)) + '" height="' + (Y(y0) - Y(y1)) + '"/></clipPath></defs>';
    s += '<g clip-path="url(#' + id + ')"><line x1="' + X(H0) + '" y1="' + Y(y0) + '" x2="' + X(H0) + '" y2="' + Y(y1) + '" stroke="#3f6b4a" stroke-width="1.2" stroke-dasharray="5 4"/>';
    var pts = [];
    for (i = 0; i <= 240; i++) { var xx = x0 + (x1 - x0) * i / 240; pts.push(X(xx).toFixed(1) + ',' + Y(f(xx)).toFixed(1)); }
    s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#14301f" stroke-width="2.6"/></g>';
    var lab = 'font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#14301f" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke"';
    // raíces (rombos)
    if (e.num) e.num.forEach(function (r, n) {
      if (n === 1 && e.D === 0) return;
      var px = X(r), py = Y(0);
      s += '<polygon points="' + px + ',' + (py - 6) + ' ' + (px + 6) + ',' + py + ' ' + px + ',' + (py + 6) + ' ' + (px - 6) + ',' + py + '" fill="#2b6cb0" stroke="#ffffff" stroke-width="1.5"/>';
    });
    // corte con el eje y (cuadro naranja)
    if (c >= y0 && c <= y1) s += '<rect x="' + (X(0) - 5) + '" y="' + (Y(c) - 5) + '" width="10" height="10" fill="#d9650b" stroke="#ffffff" stroke-width="1.5"/>';
    // vértice
    var vy = Y(K0);
    s += '<circle cx="' + X(H0) + '" cy="' + vy + '" r="5" fill="#c4e86b" stroke="#14301f" stroke-width="2"/>';
    var ty = a > 0 ? vy + 18 : vy - 14;
    if (ty > Hh - 6) ty = vy - 14; if (ty < 12) ty = vy + 18;
    s += '<text x="' + (X(H0) + 8) + '" y="' + ty + '" ' + lab.replace('middle', 'start') + '>V</text>';
    s += '</svg><figcaption><span><i style="background:#14301f"></i>f(x) = ' + fx(e) + '</span><span><i style="background:#c4e86b"></i>vértice ' + nw('V(' + qTxt(e.h) + ', ' + qTxt(e.k) + ')') +
      '</span><span><i style="background:#2b6cb0"></i>raíces</span><span><i style="background:#d9650b"></i>corte con el eje y ' + nw('(0, ' + sg(c) + ')') + '</span>' +
      '<span><i style="background:#3f6b4a"></i>eje de simetría x = ' + qTxt(e.h) + '</span>' +
      (sy > 1 ? '<span class="ps-pt">Eje y: cada cuadrito = ' + sy + ' unidades</span>' : '') + '</figcaption></figure>';
    return s;
  }

  // ---------- vértice completando el trinomio cuadrado perfecto (TCP) ----------
  function tm(n) { return n === 0 ? '' : (n < 0 ? ' ' + M + ' ' : ' + ') + abs(n); }   // « − 9», « + 5»
  function tcp(e, L, vert) {
    var a = e.a, b = e.b, c = e.c, hT = qTxt(e.h), kT = qTxt(e.k), m = Math.round(b / a), p = m / 2, sq = p * p, h = -p;
    var one = a === 1, pre = aPre(a), cT = tm(c);
    var kk = vert ? 'b' : 'k';
    if (vert) L.push(H('Ahora completamos el trinomio cuadrado perfecto (TCP) para regresar a la forma a(x − h)² + b.'));
    else {
      L.push(H('Vértice: completamos el trinomio cuadrado perfecto (TCP) para escribir f(x) en la forma a(x − h)² + k.'));
      L.push('f(x) = ' + poly(a, b, c));
    }
    if (b === 0) {
      L.push(H('No hay término con x: la función ya está en la forma a(x − h)² + k, con h = 0.'));
      L.push(nw('V(' + hT + ', ' + kT + ')'));
      return;
    }
    if (!one) {
      L.push(H('Sacamos a = ' + aT(a) + ' como factor común de los dos términos con x:'));
      L.push('f(x) = ' + pre + '(' + poly(1, m, 0) + ')' + cT);
    }
    L.push(H('La mitad del coeficiente de x y su cuadrado:'));
    L.push(F(sg(m), '2') + ' = ' + sg(p));
    L.push(par(p) + '² = ' + sq);
    L.push(H('Sumamos y restamos ' + sq + ' para formar el TCP:'));
    if (one) {
      L.push('f(x) = ' + poly(1, m, 0) + ' + ' + sq + ' ' + M + ' ' + sq + cT);
      L.push('f(x) = ' + paren(h) + '²' + ' ' + M + ' ' + sq + cT);
    } else {
      L.push('f(x) = ' + pre + '(' + poly(1, m, 0) + ' + ' + sq + ' ' + M + ' ' + sq + ')' + cT);
      L.push('f(x) = ' + pre + '(' + paren(h) + '² ' + M + ' ' + sq + ')' + cT);
      L.push(H('Multiplicamos a por el ' + M + sq + ' que quedó dentro del paréntesis:'));
      L.push('f(x) = ' + pre + paren(h) + '²' + tm(-a * sq) + cT);
    }
    if (c !== 0) L.push('f(x) = ' + vform(a, h, qv(e.k)));
    L.push(H('En la forma a(x − h)² + ' + kk + ' el vértice es V(h, ' + kk + '):'));
    L.push(nw('V(' + hT + ', ' + kT + ')'));
  }

  // ---------- raíces factorizando (Δ ≥ 0) ----------
  function factorRoots(e, L) {
    var a = e.a, b = e.b, c = e.c;
    var r1 = -qv(e.roots[0]), r2 = -qv(e.roots[1]), m = Math.round(b / a), n = Math.round(c / a), fa = a === 1 ? '' : aPre(a);
    L.push(H('Calculamos las raíces factorizando: igualamos f(x) a cero.'));
    L.push(poly(a, b, c) + ' = 0');
    if (a !== 1) {
      L.push(H('Sacamos a = ' + aT(a) + ' como factor común:'));
      L.push(fa + '(' + poly(1, m, n) + ') = 0');
    }
    if (n === 0 && m !== 0) {
      L.push(H(poly(1, m, n) + ' no tiene término sin x: sacamos x como factor común.'));
      L.push(fa + 'x' + paren(-m) + ' = 0');
    } else {
      L.push(H('Factorizamos ' + poly(1, m, n) + ': buscamos dos números que multiplicados den ' + sg(n) + ' y sumados den ' + sg(m) + '.'));
      L.push(par(r1) + ' · ' + par(r2) + ' = ' + sg(n));
      L.push(par(r1) + ' + ' + par(r2) + ' = ' + sg(m));
      L.push(fa + (e.D === 0 ? paren(-r1) + '² = 0' : paren(-r1) + paren(-r2) + ' = 0'));
    }
    if (a !== 1) L.push(H('Como ' + aT(a) + ' no es cero, el producto vale cero cuando ' + (e.D === 0 ? 'el binomio vale' : 'un factor vale') + ' cero:'));
    else L.push(H(e.D === 0 ? 'El binomio al cuadrado vale cero cuando el binomio vale cero:' : 'Un producto vale cero cuando alguno de sus factores vale cero:'));
    if (e.D === 0) { L.push(paren(-r1).replace(/[()]/g, '') + ' = 0'); L.push('x₁ = x₂ = ' + sg(-r1)); }
    else {
      L.push(paren(-r1).replace(/[()]/g, '') + ' = 0');
      L.push('x₁ = ' + sg(-r1));
      L.push(paren(-r2).replace(/[()]/g, '') + ' = 0');
      L.push('x₂ = ' + sg(-r2));
    }
  }

  // ---------- solución paso a paso ----------
  function pasos(e) {
    var L = [], a = e.a, b = e.b, c = e.c, hT = qTxt(e.h), kT = qTxt(e.k), h = qv(e.h), k = qv(e.k);
    L.push(H('Hacia dónde abre: a = ' + aT(a) + (a > 0 ? ' es positivo, abre hacia arriba y el vértice es un mínimo.' : ' es negativo, abre hacia abajo y el vértice es un máximo.')));
    L.push(H('Forma: comparamos |a| con 1 (en x², a = 1).'));
    L.push('|a| = |' + aT(a) + '| = ' + aT(abs(a)));
    L.push(abs(a) > 1 ? abs(a) + ' &gt; 1: es más flaca que x²' : abs(a) < 1 ? aT(abs(a)) + ' &lt; 1: es más gorda que x²' : '|a| = 1: es igual de abierta que x²');
    if (e.form === 'vertice') {
      var hv = e.r[1], Kv = e.r[2];
      if (hv === 0) {
        L.push(H('Vértice: no hay número dentro del paréntesis, así que h = 0 y la función ya está en la forma a(x − h)² + b.'));
        L.push('h = 0');
        L.push('b = ' + kT);
        L.push(nw('V(' + hT + ', ' + kT + ')'));
      } else {
        L.push(H('Vértice: desarrollamos el binomio al cuadrado; luego completamos el TCP para regresar a la forma a(x − h)² + b y leer el vértice.'));
        L.push('f(x) = ' + vform(a, hv, Kv));
        L.push(a === 1 ? 'f(x) = ' + poly(1, -2 * hv, hv * hv) + tm(Kv) : 'f(x) = ' + aPre(a) + '(' + poly(1, -2 * hv, hv * hv) + ')' + tm(Kv));
        if (a !== 1) L.push('f(x) = ' + poly(a, b, 0) + tm(a * hv * hv) + tm(Kv));
        if (Kv !== 0) L.push('f(x) = ' + poly(a, b, c));
        tcp(e, L, true);
      }
      var P = paren(e.r[1]), K = e.r[2], q = null;
      if (e.D > 0) L.push(H('Raíces: a = ' + aT(a) + ' y b = ' + kT + (a * K < 0 ? ' tienen signos diferentes' : '') + ': las raíces son reales y diferentes (la parábola corta al eje x en dos puntos).'));
      else if (e.D === 0) L.push(H('Raíces: b = 0, el vértice está sobre el eje x: las raíces son reales y repetidas.'));
      if (e.D >= 0) factorRoots(e, L);
      else {
      L.push(H('Raíces: a = ' + aT(a) + ' y b = ' + kT + ' tienen el mismo signo, así que el trinomio no se puede factorizar con números reales. Igualamos f(x) a cero y despejamos el paréntesis.'));
      L.push(vform(a, e.r[1], K) + ' = 0');
      if (K !== 0) L.push(aPre(a) + P + '² = ' + sg(-K));
      if (a !== 1 && a === Math.round(a)) L.push(P + '² = ' + F(sg(-K), sg(a)));
      if (a !== Math.round(a)) L.push(P + '² = ' + (a < 0 ? M : '') + '2' + par(-K));
      q = Q(Math.round(-K / a));
      if (a !== 1 && !(a === Math.round(a) && q.n === -K)) L.push(P + '² = ' + qTxt(q));
      if (e.form === 'vertice' && e.r[1] === 0) P = 'x';
      if (q.n === 0) {
        L.push(P + ' = 0');
        L.push('x₁ = x₂ = ' + hT);
        L.push(H('El paréntesis vale 0 una sola vez: las raíces son reales y repetidas (la parábola sólo toca al eje x en el vértice).'));
      } else {
        var r = Math.round(Math.sqrt(abs(q.n))), im = q.n < 0, root = im ? r + 'i' : '' + r;
        L.push(P === 'x' ? 'x = ±√' + (im ? '(' + sg(q.n) + ')' : q.n) : P.replace(/[()]/g, '') + ' = ±√' + (im ? '(' + sg(q.n) + ')' : q.n));
        L.push((P === 'x' ? 'x' : P.replace(/[()]/g, '')) + ' = ±' + root);
        var hh = e.r[1];
        if (im) {
          L.push('x₁ = ' + (hh ? sg(hh) + ' + ' : '') + root);
          L.push('x₂ = ' + (hh ? sg(hh) + ' ' + M + ' ' : M) + root);
          L.push(H('Un número al cuadrado no puede ser negativo: no hay raíces reales. Las raíces son imaginarias (la parábola no corta al eje x).'));
        } else {
          L.push('x₁ = ' + sg(hh) + ' ' + M + ' ' + r);
          L.push('x₁ = ' + sg(hh - r));
          L.push('x₂ = ' + sg(hh) + ' + ' + r);
          L.push('x₂ = ' + sg(hh + r));
          L.push(H('Hay dos valores distintos: las raíces son reales y diferentes (la parábola corta al eje x en dos puntos).'));
        }
      }
      }
      L.push(H('Corte con el eje y: sustituimos x = 0.'));
      var in1 = 0 - e.r[1];
      L.push('f(0) = ' + aPre(a) + '(0 ' + (e.r[1] >= 0 ? M + ' ' + abs(e.r[1]) : '+ ' + abs(e.r[1])) + ')²' + (K ? (K < 0 ? ' ' + M + ' ' : ' + ') + abs(K) : ''));
      L.push('f(0) = ' + aPre(a) + par(in1) + '²' + (K ? (K < 0 ? ' ' + M + ' ' : ' + ') + abs(K) : ''));
      if (a !== 1 || K) L.push('f(0) = ' + (a === 1 ? '' : a === -1 ? M : aT(a) + '·') + (in1 * in1) + (K ? (K < 0 ? ' ' + M + ' ' : ' + ') + abs(K) : ''));
      if (a !== 1 && a !== -1 && K) L.push('f(0) = ' + sg(a * in1 * in1) + (K < 0 ? ' ' + M + ' ' : ' + ') + abs(K));
      L.push('f(0) = ' + sg(c));
      L.push('Corta al eje y en ' + nw('(0, ' + sg(c) + ')'));
      return L;
    }
    // x² + bx + c  y  ax² + bx + c
    L.push(H('Identificamos los coeficientes:'));
    L.push('a = ' + aT(a) + ',  b = ' + sg(b) + ',  c = ' + sg(c));
    tcp(e, L);
    L.push(H('Raíces: calculamos el discriminante Δ = b² − 4ac.'));
    L.push('Δ = ' + par(b) + '² ' + M + ' 4(' + aT(a) + ')' + par(c));
    L.push('Δ = ' + (b * b) + ' ' + (4 * a * c < 0 ? '+ ' + abs(4 * a * c) : M + ' ' + 4 * a * c));
    L.push('Δ = ' + sg(e.D));
    if (e.D > 0) L.push(H('Δ &gt; 0: las raíces son reales y diferentes (la parábola corta al eje x en dos puntos).'));
    else if (e.D === 0) L.push(H('Δ = 0: las raíces son reales y repetidas (la parábola sólo toca al eje x en el vértice).'));
    else L.push(H('Δ &lt; 0: las raíces son imaginarias (la parábola no corta al eje x).'));
    if (e.D >= 0) {
      factorRoots(e, L);
    } else {
      L.push(H('Con Δ negativo el trinomio no se puede factorizar con números reales; usamos la fórmula general x = ' + F(M + 'b ± √Δ', '2a') + '.'));
      L.push('x = ' + F(M + par(b) + ' ± √' + (e.D < 0 ? '(' + sg(e.D) + ')' : e.D), '2(' + aT(a) + ')'));
      var sq = Math.round(Math.sqrt(abs(e.D))), rt = e.D < 0 ? sq + 'i' : '' + sq;
      L.push('x = ' + F(sg(-b) + ' ± ' + rt, sg(2 * a)));
      if (e.D < 0) {
        var re = Q(-b, 2 * a), imq = Q(sq, 2 * a), imT = (imq.d === 1 ? (abs(imq.n) === 1 ? '' : abs(imq.n)) : F(abs(imq.n), imq.d)) + 'i';
        L.push('x₁ = ' + (re.n ? qTxt(re) + ' + ' : '') + imT);
        L.push('x₂ = ' + (re.n ? qTxt(re) + ' ' + M + ' ' : M) + imT);
      } else if (e.D === 0) {
        L.push('x = ' + F(sg(-b), sg(2 * a)));
        L.push('x₁ = x₂ = ' + qTxt(e.roots[0]));
      } else {
        var n1 = -b + sq, n2 = -b - sq, A2 = 2 * a;
        L.push('x₁ = ' + F(sg(-b) + ' + ' + sq, sg(A2)));
        L.push('x₁ = ' + F(sg(n1), sg(A2)));
        L.push('x₁ = ' + qTxt(Q(n1, A2)));
        L.push('x₂ = ' + F(sg(-b) + ' ' + M + ' ' + sq, sg(A2)));
        L.push('x₂ = ' + F(sg(n2), sg(A2)));
        L.push('x₂ = ' + qTxt(Q(n2, A2)));
      }
    }
    L.push(H('Corte con el eje y: sustituimos x = 0; queda el término sin x.'));
    L.push('f(0) = ' + aPre(a) + '(0)²' + (b ? (b < 0 ? ' ' + M + ' ' : ' + ') + (abs(b) === 1 ? '' : abs(b)) + '(0)' : '') + (c ? (c < 0 ? ' ' + M + ' ' : ' + ') + abs(c) : ''));
    L.push('f(0) = ' + sg(c));
    L.push('Corta al eje y en ' + nw('(0, ' + sg(c) + ')'));
    return L;
  }

  // ---------- respuestas del alumno ----------
  function parseQ(t) {
    var s = String(t).replace(/\s+/g, '').replace(/[−–—]/g, '-'), m;
    if ((m = s.match(/^([+-]?\d+)$/))) return Q(parseInt(m[1], 10));
    if ((m = s.match(/^([+-]?\d+)\/([+-]?\d+)$/)) && +m[2] !== 0) return Q(parseInt(m[1], 10), parseInt(m[2], 10));
    return null;
  }
  function eqQ(p, q) { return p.n * q.d === q.n * p.d; }
  var LABEL = { arriba: 'Hacia arriba', abajo: 'Hacia abajo', minimo: 'Un mínimo', maximo: 'Un máximo',
                diferentes: 'Reales y diferentes', repetidas: 'Reales y repetidas', imaginarias: 'Imaginarias',
                gorda: 'Más gorda que x²', flaca: 'Más flaca que x²', igual: 'Igual que x²' };

  function practiceQuad(opt) {
    var BANK = opt.bank, N = 10, form = opt.form;
    var grid = document.getElementById(opt.prefix + '-grid'), scoreEl = document.getElementById(opt.prefix + '-score'), done = {};
    function score() {
      var n = Object.keys(done).length;
      scoreEl.innerHTML = 'Llevas <strong>' + n + ' de ' + N + '</strong> correctas' + (n === N ? ' — ¡excelente trabajo! 🎉' : '');
    }
    function pick() {
      var idx = BANK.map(function (e, i) { return i; });
      for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
      return idx.slice(0, N).sort(function (p, q) { return p - q; });
    }
    function opts(name, list) {
      return '<div class="practice-opts" data-q="' + name + '">' + list.map(function (v) { return '<button type="button" data-v="' + v + '">' + LABEL[v] + '</button>'; }).join('') + '</div>';
    }
    function box(f, lbl) { return '<input type="text" data-f="' + f + '" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:0 1 4.5rem;" aria-label="' + lbl + '">'; }
    function makeCard(bi, idx) {
      var e = datos(form, BANK[bi]), chosen = {}, n = idx + 1;
      var card = document.createElement('div');
      card.className = 'practice-card';
      card.innerHTML =
        '<div class="practice-head"><span class="enum">' + n + '</span><span class="practice-q">f(x) = ' + fx(e) + '</span></div>' +
        '<div class="practice-ask">1. ¿Hacia dónde abre?</div>' + opts('abre', ['arriba', 'abajo']) +
        '<div class="practice-ask">2. ¿Es más gorda, más flaca o igual que x²?</div>' + opts('forma', ['gorda', 'flaca', 'igual']) +
        '<div class="practice-ask">3. ¿Tiene un máximo o un mínimo?</div>' + opts('ext', ['maximo', 'minimo']) +
        '<div class="practice-ask">4. ¿Dónde está su vértice?</div>' +
        '<div class="practice-row"><span class="eq">V(</span>' + box('vx', 'Coordenada x del vértice, ejercicio ' + n) + '<span class="eq">,</span>' + box('vy', 'Coordenada y del vértice, ejercicio ' + n) + '<span class="eq">)</span></div>' +
        '<div class="practice-ask">5. ¿Cómo son sus raíces?</div>' + opts('raices', ['diferentes', 'repetidas', 'imaginarias']) +
        '<div class="practice-ask">6. ¿Cuánto valen sus raíces? (si son imaginarias, deja vacías las casillas)</div>' +
        '<div class="practice-row"><span class="eq">x₁ =</span>' + box('r1', 'Primera raíz, ejercicio ' + n) + '<span class="eq">x₂ =</span>' + box('r2', 'Segunda raíz, ejercicio ' + n) + '</div>' +
        '<div class="practice-ask">7. ¿Dónde corta al eje y?</div>' +
        '<div class="practice-row"><span class="eq">(0,</span>' + box('cy', 'Corte con el eje y, ejercicio ' + n) + '<span class="eq">)</span></div>' +
        '<div class="practice-row" style="margin-top:0.7rem;"><button type="button" class="practice-check">Comprobar</button></div>' +
        '<div class="practice-fb" aria-live="polite"></div>';
      grid.appendChild(card);
      var fb = card.querySelector('.practice-fb'), inp = {};
      card.querySelectorAll('input').forEach(function (i) { inp[i.dataset.f] = i; });
      card.querySelectorAll('.practice-opts').forEach(function (g) {
        g.querySelectorAll('button').forEach(function (b) {
          b.addEventListener('click', function () {
            g.querySelectorAll('button').forEach(function (o) { o.classList.remove('on'); });
            b.classList.add('on'); chosen[g.dataset.q] = b.dataset.v;
          });
        });
      });
      function solution() { return graph(e) + '<div class="sol ps-sol">' + pasos(e).join('<br>') + '</div>'; }
      function check() {
        card.classList.remove('ok', 'bad');
        var t = {}; ['vx', 'vy', 'r1', 'r2', 'cy'].forEach(function (k) { t[k] = inp[k].value.trim(); });
        if (!chosen.abre || !chosen.forma || !chosen.ext || !chosen.raices || !t.vx || !t.vy || !t.cy || (chosen.raices !== 'imaginarias' && (!t.r1 || !t.r2))) {
          fb.innerHTML = 'Contesta <strong>todas</strong> las preguntas antes de comprobar (las raíces sólo se dejan vacías si son imaginarias).'; return;
        }
        var v = {}, badNum = false;
        ['vx', 'vy', 'r1', 'r2', 'cy'].forEach(function (k) { if (t[k]) { v[k] = parseQ(t[k]); if (!v[k]) badNum = true; } });
        if (badNum) { card.classList.add('bad'); fb.innerHTML = '<span class="no">No entendí algún número.</span> Escribe números enteros con su signo, por ejemplo <strong>−3</strong> o <strong>5</strong>.'; return; }
        var wrong = [];
        if (chosen.abre !== e.abre) wrong.push('hacia dónde abre');
        if (chosen.forma !== e.forma) wrong.push('si es más gorda, más flaca o igual que x²');
        if (chosen.ext !== e.ext) wrong.push('máximo o mínimo');
        if (!eqQ(v.vx, e.h) || !eqQ(v.vy, e.k)) wrong.push('el vértice');
        if (chosen.raices !== e.tipo) wrong.push('cómo son las raíces');
        if (e.roots) {
          var ok = v.r1 && v.r2 && ((eqQ(v.r1, e.roots[0]) && eqQ(v.r2, e.roots[1])) || (eqQ(v.r1, e.roots[1]) && eqQ(v.r2, e.roots[0])));
          if (!ok) wrong.push('el valor de las raíces');
        } else if (v.r1 || v.r2) wrong.push('el valor de las raíces (son imaginarias: las casillas van vacías)');
        if (!eqQ(v.cy, e.cy)) wrong.push('el corte con el eje y');
        if (!wrong.length) {
          card.classList.add('ok'); done[idx] = 1; score();
          fb.innerHTML = '<span class="yes">✓ ¡Todo correcto!</span>' + solution();
          return;
        }
        card.classList.add('bad'); delete done[idx]; score();
        fb.innerHTML = '<span class="no">✗ Tienes ' + (7 - wrong.length) + ' de 7 bien.</span> Revisa: ' + wrong.join(', ') + '. Mira la gráfica y el procedimiento:' + solution();
      }
      card.querySelector('.practice-check').addEventListener('click', check);
      card.querySelectorAll('input').forEach(function (i) { i.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') check(); }); });
    }
    function newSet() { grid.innerHTML = ''; done = {}; pick().forEach(makeCard); score(); }
    document.getElementById(opt.prefix + '-new').addEventListener('click', function () {
      newSet();
      document.getElementById(opt.anchorId).scrollIntoView({ behavior: 'smooth' });
    });
    newSet();
  }

  // ---------- gráfica interactiva ----------
  function quadLab(opt) {
    var form = opt.form, p = opt.prefix, out = document.getElementById(p + '-out'), err = document.getElementById(p + '-err');
    var names = form === 'vertice' ? ['a', 'h', 'b'] : form === 'x2bxc' ? ['b', 'c'] : ['a', 'b', 'c'];
    function draw() {
      var vals = [], msg = '';
      names.forEach(function (nm) {
        var el = document.getElementById(p + '-' + nm), x = parseQ(el.value);
        if (!x || x.d !== 1 || abs(x.n) > 9) msg = 'Escribe números enteros entre ' + M + '9 y 9 (a distinta de 0).';
        else vals.push(x.n);
      });
      if (!msg && (form === 'vertice' || form === 'ax2bxc') && vals[0] === 0) msg = 'a no puede ser 0 (ya no sería una parábola).';
      err.textContent = msg;
      if (msg) return;
      var e = datos(form, vals), tipo = { diferentes: 'reales y diferentes (corta al eje x en dos puntos)', repetidas: 'reales y repetidas (sólo toca al eje x en el vértice)', imaginarias: 'imaginarias (no corta al eje x)' }[e.tipo];
      out.innerHTML = graph(e) + '<div class="callout" style="text-align:left; margin-top:0.8rem;"><p>f(x) = ' + fx(e) + (e.form === 'vertice' ? '' : '') +
        '<br>Abre hacia <strong>' + e.abre + '</strong> · es <strong>' + { gorda: 'más gorda que x²', flaca: 'más flaca que x²', igual: 'igual que x²' }[e.forma] + '</strong> · tiene un <strong>' + (e.a > 0 ? 'mínimo' : 'máximo') + '</strong> · vértice <strong>' + nw('V(' + qTxt(e.h) + ', ' + qTxt(e.k) + ')') + '</strong>' +
        '<br>Raíces ' + tipo + (e.form !== 'vertice' ? ' · Δ = ' + sg(e.D) : '') + ' · corta al eje y en <strong>' + nw('(0, ' + sg(e.c) + ')') + '</strong></p></div>';
    }
    document.getElementById(p + '-go').addEventListener('click', draw);
    names.forEach(function (nm) { document.getElementById(p + '-' + nm).addEventListener('keydown', function (ev) { if (ev.key === 'Enter') draw(); }); });
    draw();
  }
  window.practiceQuad = practiceQuad;

  // ---------- 200 funciones más (siempre las mismas): el banco queda de 300 ----------
  // Como en los primeros 100: vértice entero, raíces reales enteras (o repetidas) o imaginarias.
  // Se agregan 100 con raíces reales y diferentes, 30 repetidas y 70 imaginarias.
  function ampliarCuadraticas(BANCO, form, semilla) {
    var s = semilla | 0;
    function rnd() { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
    function de(lista) { return lista[ri(0, lista.length - 1)]; }
    var AS = form === 'x2bxc' ? [1] : form === 'vertice' ? [1, 1, 1, -1, -1, 2, 2, -2, 3, -3, 0.5, -0.5] : [2, 2, 3, 4, -2, -3, -4, 0.5, -0.5];
    var HMAX = form === 'ax2bxc' ? 4 : form === 'x2bxc' ? 8 : 5, visto = {}, nuevos = [];
    BANCO.forEach(function (r) { visto[r.join(',')] = 1; });
    // si ya no hay más repetidas distintas, se completa con diferentes e imaginarias
    [[100, 'dif'], [30, 'rep'], [70, 'imag'], [200, 'dif', 1], [200, 'imag', 1]].forEach(function (p) {
      var hechos = 0, tope = 0;
      while (hechos < p[0] && nuevos.length < (p[2] ? 200 : 300) && tope++ < 50000) {
        var a = de(AS), h = ri(-HMAX, HMAX), t = ri(1, form === 'x2bxc' ? 8 : 4), k;
        if (p[1] === 'dif') k = -a * t * t; else if (p[1] === 'rep') k = 0; else k = a > 0 ? ri(1, 16) : -ri(1, 16);
        if (k !== Math.round(k) || abs(k) > (form === 'x2bxc' ? 49 : 32)) continue;
        var b = -2 * a * h, c = a * h * h + k, r;
        if (form === 'vertice') r = [a, h, k];
        else { if (b !== Math.round(b) || c !== Math.round(c) || abs(c) > 60) continue; r = form === 'x2bxc' ? [b, c] : [a, b, c]; }
        if (visto[r.join(',')]) continue;
        visto[r.join(',')] = 1; nuevos.push(r); hechos++;
      }
    });
    return BANCO.concat(nuevos);
  }
  window.ampliarCuadraticas = ampliarCuadraticas;
  window.quadLab = quadLab;
})();
