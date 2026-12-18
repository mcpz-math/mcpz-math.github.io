/* Ejercicios de sistemas de ecuaciones 2×2 con revisión automática: 10 al azar de un banco de 300.
   Cada ejercicio del banco: [a1, b1, c1, a2, b2, c2]  →  a1x + b1y = c1,  a2x + b2y = c2  (solución entera).
   Al oprimir «Comprobar» se muestra la gráfica de las dos rectas y, debajo, la solución paso a paso
   con el método de la página (sustitución, igualación o suma y resta), un cálculo por renglón.
   Uso: practiceSystems({ bank: BANK, method: 'sustitucion' | 'igualacion' | 'sumaresta' | 'grafico' | 'cramer', prefix: 'sus', anchorId: 'ejercicios' })
        opcional  minimo: { n: 3, es: function (r) { … } }  → en cada juego de 10 salen al menos n que cumplan es(r). */
(function () {
  var M = '−';
  function abs(n) { return Math.abs(n); }
  function sg(n) { return n < 0 ? M + abs(n) : '' + n; }          // −3, 5
  function par(n) { return '(' + sg(n) + ')'; }                     // (−3), (5)
  function F(n, d) {
    return '<span class="frac frac-inline"><span class="num">' + sg(n) + '</span><span class="den">' + sg(d) + '</span></span>';
  }
  function gcd(a, b) { a = abs(a); b = abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  // Une términos: [{n: coeficiente, v: 'x' | 'y' | ''}] o [{neg: bool, t: 'texto'}]
  function join(items) {
    var s = '';
    items.forEach(function (it) {
      var neg, body;
      if (it.t !== undefined) { neg = it.neg; body = it.t; }
      else {
        if (it.n === 0) return;
        neg = it.n < 0;
        body = (it.v && abs(it.n) === 1 ? '' : abs(it.n)) + (it.v || '');
      }
      if (!s) s = (neg ? M : '') + body;
      else s += (neg ? ' ' + M + ' ' : ' + ') + body;
    });
    return s || '0';
  }
  function T(n, v) { return { n: n, v: v }; }
  function eqH(a, b, c) { return join([T(a, 'x'), T(b, 'y')]) + ' = ' + sg(c); }
  function coefTxt(n) { return abs(n) === 1 ? '' : '' + abs(n); }   // para «3(…)», «(…)»

  // ---------- pasos comunes ----------
  // Despejar v (coeficiente ±1) de una ecuación. Devuelve {lines, K, m}: v = K + m·w
  function despeja(E, v) {
    var w = v === 'x' ? 'y' : 'x', cv = E[v], cw = E[w], lines = [];
    lines.push(eqH(E.x, E.y, E.c));
    if (cv === 1) lines.push(v + ' = ' + join([T(E.c, ''), T(-cw, w)]));
    else {
      lines.push(M + v + ' = ' + join([T(E.c, ''), T(-cw, w)]));
      lines.push(v + ' = ' + join([T(-E.c, ''), T(cw, w)]));
    }
    return { lines: lines, K: E.c * cv, m: -cw * cv };
  }
  // «A·w = D»  →  w = D/A  →  w = valor
  function divide(A, D, w, lines) {
    lines.push(join([T(A, w)]) + ' = ' + sg(D));
    if (A !== 1) {
      lines.push(w + ' = ' + F(D, A));
      lines.push(w + ' = ' + sg(D / A));
    }
  }
  // v = K + m(valor)
  function evalDespeje(v, K, m, wv, lines) {
    var items = [];
    if (K !== 0) items.push({ neg: K < 0, t: '' + abs(K) });
    items.push({ neg: m < 0, t: coefTxt(m) + par(wv) });
    lines.push(v + ' = ' + join(items));
    if (abs(m) !== 1 || K !== 0) lines.push(v + ' = ' + join([T(K, ''), T(m * wv, '')]));
    lines.push(v + ' = ' + sg(K + m * wv));
  }
  function comprueba(E, x, y, n) {
    var l = ['<strong>Ecuación ' + n + ':</strong>'];
    l.push(join([{ neg: E.x < 0, t: coefTxt(E.x) + par(x) }, { neg: E.y < 0, t: coefTxt(E.y) + par(y) }]) + ' = ' + sg(E.c));
    l.push(join([T(E.x * x, ''), T(E.y * y, '')]) + ' = ' + sg(E.c));
    l.push(sg(E.x * x + E.y * y) + ' = ' + sg(E.c) + ' ✓');
    return l;
  }
  function clean(lines) { // quita renglones repetidos seguidos
    return lines.filter(function (l, i) { return i === 0 || l !== lines[i - 1]; });
  }
  function H(t) { return '<span class="ps-step">' + t + '</span>'; }

  // ---------- métodos ----------
  function FS(num, den) { // fracción con una expresión arriba
    return '<span class="frac frac-inline"><span class="num">' + num + '</span><span class="den">' + den + '</span></span>';
  }
  // Sustitución cuando ningún coeficiente es 1 o −1: el despeje queda como fracción
  function sustitucionFraccion(E, sol) {
    var ei = 0, v = 'x', best = 99;
    [[0, 'x'], [0, 'y'], [1, 'x'], [1, 'y']].forEach(function (o) { var a = abs(E[o[0]][o[1]]); if (a < best) { best = a; ei = o[0]; v = o[1]; } });
    var w = v === 'x' ? 'y' : 'x', A1 = E[ei], O = E[1 - ei], L = [];
    var a = A1[v], b = A1[w], s = a < 0 ? -1 : 1, den = abs(a), K = A1.c * s, m = -b * s;
    var inner = join([T(K, ''), T(m, w)]);
    L.push(H('Paso 1. Despejamos ' + v + ' de la ecuación ' + (ei + 1) + ' (su coeficiente no es 1, así que queda una fracción):'));
    L.push(eqH(A1.x, A1.y, A1.c));
    L.push(join([T(a, v)]) + ' = ' + join([T(A1.c, ''), T(-b, w)]));
    if (a < 0) L.push(den + v + ' = ' + inner);
    L.push(v + ' = ' + FS(inner, den));
    L.push(H('Paso 2. Sustituimos ' + v + ' = ' + FS(inner, den) + ' en la ecuación ' + (2 - ei) + ':'));
    var p = O[v], q = O[w];
    L.push(eqH(O.x, O.y, O.c));
    var vt = { neg: p < 0, t: coefTxt(p) + '(' + FS(inner, den) + ')' }, wt = T(q, w);
    L.push(join(v === 'x' ? [vt, wt] : [wt, vt]) + ' = ' + sg(O.c));
    L.push(H('Multiplicamos toda la ecuación por ' + den + ' para quitar el denominador:'));
    var vt2 = { neg: p < 0, t: coefTxt(p) + '(' + inner + ')' }, wt2 = T(den * q, w);
    L.push(join(v === 'x' ? [vt2, wt2] : [wt2, vt2]) + ' = ' + sg(den * O.c));
    var dist = [T(p * K, ''), T(p * m, w)];
    L.push(join(v === 'x' ? dist.concat([wt2]) : [wt2].concat(dist)) + ' = ' + sg(den * O.c));
    var A = p * m + den * q, B = p * K, C = den * O.c;
    L.push(join([T(A, w), T(B, '')]) + ' = ' + sg(C));
    if (B !== 0) L.push(join([T(A, w)]) + ' = ' + join([T(C, ''), T(-B, '')]));
    divide(A, C - B, w, L);
    L.push(H('Paso 3. Sustituimos ' + w + ' = ' + sg(sol[w]) + ' en el despeje:'));
    var items = []; if (K !== 0) items.push({ neg: K < 0, t: '' + abs(K) }); items.push({ neg: m < 0, t: coefTxt(m) + par(sol[w]) });
    L.push(v + ' = ' + FS(join(items), den));
    L.push(v + ' = ' + FS(join([T(K, ''), T(m * sol[w], '')]), den));
    L.push(v + ' = ' + F(K + m * sol[w], den));
    L.push(v + ' = ' + sg(sol[v]));
    return L;
  }
  function tieneUno(r) { return abs(r[0]) === 1 || abs(r[1]) === 1 || abs(r[3]) === 1 || abs(r[4]) === 1; }
  function sustitucion(E, sol) {
    if (!tieneUno([E[0].x, E[0].y, 0, E[1].x, E[1].y])) return sustitucionFraccion(E, sol);
    var order = [[0, 'y'], [0, 'x'], [1, 'y'], [1, 'x']], ei = 0, v = 'y';
    for (var i = 0; i < 4; i++) if (abs(E[order[i][0]][order[i][1]]) === 1) { ei = order[i][0]; v = order[i][1]; break; }
    var w = v === 'x' ? 'y' : 'x', A1 = E[ei], O = E[1 - ei], L = [];
    L.push(H('Paso 1. Despejamos ' + v + ' de la ecuación ' + (ei + 1) + ':'));
    var d = despeja(A1, v); L = L.concat(d.lines);
    L.push(H('Paso 2. Sustituimos ' + v + ' = ' + join([T(d.K, ''), T(d.m, w)]) + ' en la ecuación ' + (2 - ei) + ':'));
    var p = O[v], q = O[w], inner = join([T(d.K, ''), T(d.m, w)]);
    var vt = { neg: p < 0, t: coefTxt(p) + '(' + inner + ')' }, wt = T(q, w);
    L.push(eqH(O.x, O.y, O.c));
    L.push(join(v === 'x' ? [vt, wt] : [wt, vt]) + ' = ' + sg(O.c));
    var dist = [T(p * d.K, ''), T(p * d.m, w)];
    L.push(join(v === 'x' ? dist.concat([T(q, w)]) : [T(q, w)].concat(dist)) + ' = ' + sg(O.c));
    var A = p * d.m + q, B = p * d.K;
    L.push(join([T(A, w), T(B, '')]) + ' = ' + sg(O.c));
    if (B !== 0) L.push(join([T(A, w)]) + ' = ' + join([T(O.c, ''), T(-B, '')]));
    divide(A, O.c - B, w, L);
    L.push(H('Paso 3. Sustituimos ' + w + ' = ' + sg(sol[w]) + ' en el despeje:'));
    evalDespeje(v, d.K, d.m, sol[w], L);
    return L;
  }
  // Despeje con fracción: a·v + b·w = c  →  v = (K + m·w) / d   (d > 0)
  function despejaFr(E, v, n, L) {
    var w = v === 'x' ? 'y' : 'x', a = E[v], b = E[w], s = a < 0 ? -1 : 1, d = abs(a), K = E.c * s, m = -b * s;
    var inner = join([T(K, ''), T(m, w)]);
    L.push(eqH(E.x, E.y, E.c));
    if (a === 1) { L.push(v + ' = ' + inner); return { K: K, m: m, d: 1, txt: inner }; }
    L.push(join([T(a, v)]) + ' = ' + join([T(E.c, ''), T(-b, w)]));
    if (a < 0 && d !== 1) L.push(d + v + ' = ' + inner);
    var txt = d === 1 ? inner : FS(inner, d);
    L.push(v + ' = ' + txt);
    return { K: K, m: m, d: d, txt: txt };
  }
  // Igualación cuando la incógnita no tiene coeficiente 1 o −1 en las dos ecuaciones: los despejes son fracciones
  function igualacionFraccion(E, sol) {
    var v = abs(E[0].x * E[1].x) <= abs(E[0].y * E[1].y) ? 'x' : 'y', w = v === 'x' ? 'y' : 'x', L = [];
    L.push(H('Paso 1. Despejamos ' + v + ' de la ecuación 1 (si su coeficiente no es 1, queda una fracción):'));
    var p = despejaFr(E[0], v, 1, L);
    L.push(H('Paso 2. Despejamos ' + v + ' de la ecuación 2:'));
    var q = despejaFr(E[1], v, 2, L);
    L.push(H('Paso 3. Igualamos los dos despejes:'));
    L.push(p.txt + ' = ' + q.txt);
    L.push(H('Multiplicamos en cruz para quitar los denominadores:'));
    var it1 = join([T(p.K, ''), T(p.m, w)]), it2 = join([T(q.K, ''), T(q.m, w)]);
    L.push((q.d === 1 ? '' : q.d) + '(' + it1 + ') = ' + (p.d === 1 ? '' : p.d) + '(' + it2 + ')');
    L.push(join([T(q.d * p.K, ''), T(q.d * p.m, w)]) + ' = ' + join([T(p.d * q.K, ''), T(p.d * q.m, w)]));
    var A = q.d * p.m - p.d * q.m, D = p.d * q.K - q.d * p.K;
    L.push(join([T(q.d * p.m, w), T(-p.d * q.m, w)]) + ' = ' + join([T(p.d * q.K, ''), T(-q.d * p.K, '')]));
    divide(A, D, w, L);
    L.push(H('Paso 4. Sustituimos ' + w + ' = ' + sg(sol[w]) + ' en el primer despeje:'));
    var items = []; if (p.K !== 0) items.push({ neg: p.K < 0, t: '' + abs(p.K) }); items.push({ neg: p.m < 0, t: coefTxt(p.m) + par(sol[w]) });
    if (p.d === 1) { evalDespeje(v, p.K, p.m, sol[w], L); return L; }
    L.push(v + ' = ' + FS(join(items), p.d));
    L.push(v + ' = ' + FS(join([T(p.K, ''), T(p.m * sol[w], '')]), p.d));
    L.push(v + ' = ' + F(p.K + p.m * sol[w], p.d));
    L.push(v + ' = ' + sg(sol[v]));
    return L;
  }
  function igualacion(E, sol) {
    if (!((abs(E[0].x) === 1 && abs(E[1].x) === 1) || (abs(E[0].y) === 1 && abs(E[1].y) === 1))) return igualacionFraccion(E, sol);
    var v =(abs(E[0].y) === 1 && abs(E[1].y) === 1) ? 'y' : 'x', w = v === 'x' ? 'y' : 'x', L = [];
    L.push(H('Paso 1. Despejamos ' + v + ' de la ecuación 1:'));
    var d1 = despeja(E[0], v); L = L.concat(d1.lines);
    L.push(H('Paso 2. Despejamos ' + v + ' de la ecuación 2:'));
    var d2 = despeja(E[1], v); L = L.concat(d2.lines);
    L.push(H('Paso 3. Igualamos los dos despejes y resolvemos:'));
    L.push(join([T(d1.K, ''), T(d1.m, w)]) + ' = ' + join([T(d2.K, ''), T(d2.m, w)]));
    L.push(join([T(d1.m, w), T(-d2.m, w)]) + ' = ' + join([T(d2.K, ''), T(-d1.K, '')]));
    divide(d1.m - d2.m, d2.K - d1.K, w, L);
    L.push(H('Paso 4. Sustituimos ' + w + ' = ' + sg(sol[w]) + ' en el primer despeje:'));
    evalDespeje(v, d1.K, d1.m, sol[w], L);
    return L;
  }
  function sumaresta(E, sol) {
    var Ly = abs(E[0].y * E[1].y) / gcd(E[0].y, E[1].y), Lx = abs(E[0].x * E[1].x) / gcd(E[0].x, E[1].x);
    var e = Ly <= Lx ? 'y' : 'x', k = e === 'x' ? 'y' : 'x', Lc = e === 'y' ? Ly : Lx, L = [];
    var m1 = Lc / abs(E[0][e]), m2 = Lc / abs(E[1][e]);
    if ((E[0][e] > 0) === (E[1][e] > 0)) m2 = -m2;
    var N = [E[0], E[1]].map(function (Q, i) { var m = i ? m2 : m1; return { x: Q.x * m, y: Q.y * m, c: Q.c * m, m: m }; });
    if (m1 === 1 && m2 === 1) L.push(H('Paso 1. Los términos en ' + e + ' ya tienen el mismo número con signo contrario.'));
    else {
      L.push(H('Paso 1. Para eliminar ' + e + ', multiplicamos para que los términos en ' + e + ' queden iguales con signo contrario:'));
      [0, 1].forEach(function (i) {
        L.push(N[i].m === 1 ? 'Ec. ' + (i + 1) + ' se queda igual: ' + eqH(E[i].x, E[i].y, E[i].c)
                            : 'Ec. ' + (i + 1) + ' × ' + par(N[i].m) + ': ' + eqH(N[i].x, N[i].y, N[i].c));
      });
    }
    L.push(H('Paso 2. Sumamos las dos ecuaciones (los términos en ' + e + ' se eliminan):'));
    L.push(eqH(N[0].x, N[0].y, N[0].c));
    L.push('<span class="ps-sum">' + eqH(N[1].x, N[1].y, N[1].c) + '</span>');
    var S = N[0][k] + N[1][k], R = N[0].c + N[1].c;
    divide(S, R, k, L);
    L.push(H('Paso 3. Sustituimos ' + k + ' = ' + sg(sol[k]) + ' en la ecuación 1:'));
    var Q = E[0], kt = { neg: Q[k] < 0, t: coefTxt(Q[k]) + par(sol[k]) }, et = T(Q[e], e);
    L.push(join(k === 'x' ? [kt, et] : [et, kt]) + ' = ' + sg(Q.c));
    var kv = Q[k] * sol[k];
    L.push(join(k === 'x' ? [T(kv, ''), et] : [et, T(kv, '')]) + ' = ' + sg(Q.c));
    if (kv !== 0) L.push(join([et]) + ' = ' + join([T(Q.c, ''), T(-kv, '')]));
    divide(Q[e], Q.c - kv, e, L);
    return L;
  }
  // número racional n/d simplificado: { n, d } con d > 0
  function Q(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function qTxt(q) { return q.d === 1 ? sg(q.n) : (q.n < 0 ? M : '') + F(abs(q.n), q.d); }
  // término con coeficiente racional: «−⅔x», «x», «4»
  function qTerm(q, v, first) {
    if (q.n === 0) return '';
    var body = q.d === 1 ? (v && abs(q.n) === 1 ? '' : abs(q.n)) : F(abs(q.n), q.d);
    return (first ? (q.n < 0 ? M : '') : (q.n < 0 ? ' ' + M + ' ' : ' + ')) + body + v;
  }
  function grafico(E, sol) {
    var L = [];
    E.forEach(function (Q0, i) {
      L.push(H('Ecuación ' + (i + 1) + ': la escribimos como y = mx + b'));
      L.push(eqH(Q0.x, Q0.y, Q0.c));
      if (Q0.y !== 1) L.push(join([T(Q0.y, 'y')]) + ' = ' + join([T(Q0.c, ''), T(-Q0.x, 'x')]));
      var m = Q(-Q0.x, Q0.y), b = Q(Q0.c, Q0.y);
      if (Q0.y !== 1 && (m.d !== 1 || b.d !== 1 || Q0.y !== -1)) {
        L.push('y = ' + F(join([T(Q0.c, ''), T(-Q0.x, 'x')]), Q0.y));
      }
      var r = 'y = ' + (qTerm(m, 'x', true) || '') + (b.n ? qTerm(b, '', !m.n) : '');
      L.push(r);
      L.push('pendiente m = ' + qTxt(m) + ',  ordenada b = ' + qTxt(b));
    });
    L.push(H('Graficamos las dos rectas: se cruzan en el punto (' + sg(sol.x) + ', ' + sg(sol.y) + ').'));
    L.push('x = ' + sg(sol.x));
    L.push('y = ' + sg(sol.y));
    return L;
  }
  function det(a, b, c, d) {
    return '<span class="det det-sm"><span class="det-bar"></span><span class="det-grid"><span>' + sg(a) + '</span><span>' + sg(b) +
           '</span><span>' + sg(c) + '</span><span>' + sg(d) + '</span></span><span class="det-bar"></span></span>';
  }
  function detPasos(nom, a, b, c, d, L) {
    L.push(nom + ' = ' + det(a, b, c, d));
    L.push(nom + ' = ' + par(a) + par(d) + ' ' + M + ' ' + par(b) + par(c));
    L.push(nom + ' = ' + sg(a * d) + ' ' + M + ' ' + par(b * c));
    L.push(nom + ' = ' + sg(a * d - b * c));
    return a * d - b * c;
  }
  function cramer(E, sol) {
    var L = [], a1 = E[0].x, b1 = E[0].y, c1 = E[0].c, a2 = E[1].x, b2 = E[1].y, c2 = E[1].c;
    L.push(H('Paso 1. Determinante principal (coeficientes de x y de y):'));
    var D = detPasos('Δ', a1, b1, a2, b2, L);
    L.push(H('Paso 2. Δx: cambiamos la columna de x por los términos independientes:'));
    var Dx = detPasos('Δx', c1, b1, c2, b2, L);
    L.push(H('Paso 3. Δy: cambiamos la columna de y por los términos independientes:'));
    var Dy = detPasos('Δy', a1, c1, a2, c2, L);
    L.push(H('Paso 4. Dividimos entre Δ:'));
    L.push('x = ' + F('Δx', 'Δ'));
    L.push('x = ' + F(Dx, D));
    L.push('x = ' + sg(Dx / D));
    L.push('y = ' + F('Δy', 'Δ'));
    L.push('y = ' + F(Dy, D));
    L.push('y = ' + sg(Dy / D));
    return L;
  }
  var METHODS = { sustitucion: sustitucion, igualacion: igualacion, sumaresta: sumaresta, grafico: grafico, cramer: cramer };

  // ---------- gráfica de las dos rectas ----------
  var COL = ['#2f6f4f', '#d9650b'];
  function graph(E, sol) {
    var W = 260, R = 10, s = W / (2 * R + 1), o = W / 2;
    function X(x) { return (o + x * s).toFixed(1); }
    function Y(y) { return (o - y * s).toFixed(1); }
    var g = '<svg viewBox="0 0 ' + W + ' ' + W + '" width="' + W + '" height="' + W + '" role="img" aria-label="Gráfica de las dos rectas del sistema">';
    g += '<defs><clipPath id="psclip"><rect x="0" y="0" width="' + W + '" height="' + W + '"/></clipPath></defs>';
    g += '<rect x="0" y="0" width="' + W + '" height="' + W + '" fill="#fffdf6"/>';
    for (var i = -R; i <= R; i++) {
      var c = i === 0 ? '#14301f' : (i % 5 === 0 ? '#d3cfbf' : '#ebe7da'), sw = i === 0 ? 1.4 : 0.8;
      g += '<line x1="' + X(i) + '" y1="0" x2="' + X(i) + '" y2="' + W + '" stroke="' + c + '" stroke-width="' + sw + '"/>';
      g += '<line x1="0" y1="' + Y(i) + '" x2="' + W + '" y2="' + Y(i) + '" stroke="' + c + '" stroke-width="' + sw + '"/>';
      if (i !== 0 && i % 5 === 0) {
        g += '<text x="' + X(i) + '" y="' + (o + 11) + '" font-size="8" text-anchor="middle" fill="#5b6b5f">' + sg(i) + '</text>';
        g += '<text x="' + (o - 4) + '" y="' + (+Y(i) + 3) + '" font-size="8" text-anchor="end" fill="#5b6b5f">' + sg(i) + '</text>';
      }
    }
    g += '<text x="' + (W - 6) + '" y="' + (o - 5) + '" font-size="10" font-style="italic" text-anchor="end" fill="#14301f">x</text>';
    g += '<text x="' + (o + 6) + '" y="10" font-size="10" font-style="italic" fill="#14301f">y</text>';
    E.forEach(function (Q, i) {
      var x1, y1, x2, y2, Rr = R + 2;
      if (Q.y === 0) { x1 = x2 = Q.c / Q.x; y1 = -Rr; y2 = Rr; }
      else if (abs(Q.x) <= abs(Q.y)) { x1 = -Rr; x2 = Rr; y1 = (Q.c - Q.x * x1) / Q.y; y2 = (Q.c - Q.x * x2) / Q.y; }
      else { y1 = -Rr; y2 = Rr; x1 = (Q.c - Q.y * y1) / Q.x; x2 = (Q.c - Q.y * y2) / Q.x; }
      g += '<line clip-path="url(#psclip)" x1="' + X(x1) + '" y1="' + Y(y1) + '" x2="' + X(x2) + '" y2="' + Y(y2) + '" stroke="' + COL[i] + '" stroke-width="2.2"/>';
    });
    var lx = sol.x > 4 ? -6 : 6, anchor = sol.x > 4 ? 'end' : 'start', ly = sol.y > 8 ? 14 : -7;
    g += '<circle cx="' + X(sol.x) + '" cy="' + Y(sol.y) + '" r="4.5" fill="#14301f" stroke="#c4e86b" stroke-width="2"/>';
    g += '<text x="' + (+X(sol.x) + lx) + '" y="' + (+Y(sol.y) + ly) + '" font-size="10" font-weight="700" text-anchor="' + anchor + '" fill="#14301f" stroke="#fffdf6" stroke-width="3" paint-order="stroke">(' + sg(sol.x) + ', ' + sg(sol.y) + ')</text>';
    g += '</svg>';
    var leg = E.map(function (Q, i) {
      return '<span><i style="background:' + COL[i] + '"></i>' + eqH(Q.x, Q.y, Q.c) + '</span>';
    }).join('');
    return '<figure class="ps-graph">' + g + '<figcaption>' + leg + '<span class="ps-pt">Se cruzan en (' + sg(sol.x) + ', ' + sg(sol.y) + ')</span></figcaption></figure>';
  }

  function parseInt2(txt) {
    var s = txt.replace(/[−–]/g, '-').replace(/\s+/g, '');
    return /^[+-]?\d+$/.test(s) ? parseInt(s, 10) : null;
  }

  // ---------- tarjetas ----------
  function practiceSystems(opt) {
    var BANK = opt.bank, N = 10, method = METHODS[opt.method];
    var grid = document.getElementById(opt.prefix + '-grid'), scoreEl = document.getElementById(opt.prefix + '-score'), done = {};
    function score() {
      var n = Object.keys(done).length;
      scoreEl.innerHTML = 'Llevas <strong>' + n + ' de ' + N + '</strong> correctas' + (n === N ? ' — ¡excelente trabajo! 🎉' : '');
    }
    function mezcla(idx) {
      for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
      return idx;
    }
    function pick() { // 10 al azar, en el orden del banco (con opt.minimo: al menos n que cumplan opt.minimo.es)
      var idx = mezcla(BANK.map(function (e, i) { return i; })), elegidos;
      if (opt.minimo) {
        var si = idx.filter(function (i) { return opt.minimo.es(BANK[i]); }).slice(0, opt.minimo.n), usados = {};
        si.forEach(function (i) { usados[i] = 1; });
        elegidos = si.concat(idx.filter(function (i) { return !usados[i]; }).slice(0, N - si.length));
      } else elegidos = idx.slice(0, N);
      return elegidos.sort(function (p, q) { return p - q; });
    }
    function makeCard(bi, idx) {
      var r = BANK[bi], E = [{ x: r[0], y: r[1], c: r[2] }, { x: r[3], y: r[4], c: r[5] }];
      var det = r[0] * r[4] - r[3] * r[1];
      var sol = { x: (r[2] * r[4] - r[5] * r[1]) / det, y: (r[0] * r[5] - r[3] * r[2]) / det };
      var card = document.createElement('div');
      card.className = 'practice-card';
      card.innerHTML =
        '<div class="practice-head"><span class="enum">' + (idx + 1) + '</span><span class="practice-q ps-sys">' +
          eqH(E[0].x, E[0].y, E[0].c) + '<br>' + eqH(E[1].x, E[1].y, E[1].c) + '</span></div>' +
        '<div class="practice-row">' +
          '<span class="eq">x =</span><input type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:0 1 4.5rem;" aria-label="Valor de x del ejercicio ' + (idx + 1) + '">' +
          '<span class="eq">y =</span><input type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:0 1 4.5rem;" aria-label="Valor de y del ejercicio ' + (idx + 1) + '">' +
          '<button type="button" class="practice-check">Comprobar</button></div>' +
        '<div class="practice-fb" aria-live="polite"></div>';
      grid.appendChild(card);
      var ins = card.querySelectorAll('input'), fb = card.querySelector('.practice-fb');
      function solution() {
        var steps = clean(method(E, sol)).concat([H('Comprobación:')], comprueba(E[0], sol.x, sol.y, 1), comprueba(E[1], sol.x, sol.y, 2));
        return graph(E, sol) + '<div class="sol ps-sol">' + steps.join('<br>') + '</div>';
      }
      function check() {
        card.classList.remove('ok', 'bad');
        var tx = ins[0].value.trim(), ty = ins[1].value.trim();
        if (!tx || !ty) { fb.innerHTML = 'Escribe el valor de <strong>x</strong> y el de <strong>y</strong> antes de comprobar.'; return; }
        var x = parseInt2(tx), y = parseInt2(ty);
        if (x === null || y === null) {
          card.classList.add('bad');
          fb.innerHTML = '<span class="no">No entendí lo que escribiste.</span> Escribe sólo números enteros, por ejemplo <strong>−3</strong> o <strong>4</strong>.';
          return;
        }
        if (x === sol.x && y === sol.y) {
          card.classList.add('ok'); done[idx] = 1; score();
          fb.innerHTML = '<span class="yes">✓ ¡Correcto! La solución es x = ' + sg(sol.x) + ', y = ' + sg(sol.y) + '.</span>' + solution();
          return;
        }
        card.classList.add('bad'); delete done[idx]; score();
        var ok1 = E[0].x * x + E[0].y * y === E[0].c, ok2 = E[1].x * x + E[1].y * y === E[1].c, msg;
        if (x === sol.x) msg = 'El valor de <strong>x</strong> está bien, pero revisa el de <strong>y</strong>.';
        else if (y === sol.y) msg = 'El valor de <strong>y</strong> está bien, pero revisa el de <strong>x</strong>.';
        else if (ok1 || ok2) msg = 'Tus valores cumplen la ecuación ' + (ok1 ? 1 : 2) + ', pero <strong>no</strong> la ecuación ' + (ok1 ? 2 : 1) + ': deben cumplir las dos al mismo tiempo.';
        else msg = 'Tus valores no cumplen ninguna de las dos ecuaciones.';
        fb.innerHTML = '<span class="no">✗ No es correcta.</span> ' + msg + ' Revisa el procedimiento:' + solution();
      }
      card.querySelector('.practice-check').addEventListener('click', check);
      ins.forEach(function (inp) { inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); }); });
    }
    function newSet() {
      grid.innerHTML = ''; done = {};
      pick().forEach(makeCard);
      score();
    }
    document.getElementById(opt.prefix + '-new').addEventListener('click', function () {
      newSet();
      document.getElementById(opt.anchorId).scrollIntoView({ behavior: 'smooth' });
    });
    newSet();
  }
  window.practiceSystems = practiceSystems;

  // ---------- más sistemas con las mismas reglas de cada método ----------
  // ampliarSistemas(BANCO, 'sustitucion', [[cuántos, tipo], …], semilla) agrega sistemas nuevos (siempre los mismos).
  // Tipos: 'uno' (alguna incógnita con coeficiente ±1) · 'sinUno' (ningún coeficiente es 1 ni −1) ·
  //        'igual' (la misma incógnita con ±1 en las dos) · 'suma' (coeficientes opuestos) · 'resta' (coeficientes iguales) ·
  //        'multiplica' (hay que multiplicar) · 'cramer' · 'grafico' (rectas fáciles de graficar)
  function ampliarSistemas(BANCO, pedidos, semilla) {
    var s = semilla | 0;
    function rnd() { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
    function nz(a, b) { var v; do { v = ri(-b, b); } while (abs(v) < a); return v; }
    var visto = {}, nuevos = [];
    function clave(r) { return r.join(','); }
    BANCO.forEach(function (r) { visto[clave(r)] = 1; });
    function conSol(a1, b1, a2, b2, x, y) { return [a1, b1, a1 * x + b1 * y, a2, b2, a2 * x + b2 * y]; }
    function linea(x, y) { // recta y = (n/d)x + k que pasa por (x, y), con d = 1, 2 o 3 y k entero entre −8 y 8
      for (var t = 0; t < 200; t++) {
        var d = [1, 1, 2, 3][ri(0, 3)], n = nz(1, 4);
        if (gcd(n, d) !== 1) continue;
        if ((n * x) % d) continue;
        var k = y - n * x / d;
        if (abs(k) > 8) continue;
        var f = ri(0, 1) ? 1 : -1;                     // −n x + d y = d k  (a veces con todos los signos cambiados)
        return [f * -n, f * d, f * d * k, n, d];
      }
      return null;
    }
    var hacer = {
      uno: function () { var r = conSol(nz(1, 6), nz(1, 6), nz(1, 6), nz(1, 6), ri(-8, 8), ri(-8, 8)); return tieneUno(r) ? r : null; },
      sinUno: function () { return conSol(nz(2, 7), nz(2, 7), nz(2, 7), nz(2, 7), ri(-7, 7), ri(-7, 7)); },
      igual: function () {
        var x = ri(-8, 8), y = ri(-8, 8);
        return ri(0, 1) ? conSol(nz(1, 6), ri(0, 1) ? 1 : -1, nz(1, 6), ri(0, 1) ? 1 : -1, x, y) : conSol(ri(0, 1) ? 1 : -1, nz(1, 6), ri(0, 1) ? 1 : -1, nz(1, 6), x, y);
      },
      suma: function () { var a = nz(1, 7), b = nz(1, 7), c = nz(1, 7), x = ri(-8, 8), y = ri(-8, 8); return ri(0, 1) ? conSol(a, b, -a, c, x, y) : conSol(b, a, c, -a, x, y); },
      resta: function () { var a = nz(1, 7), b = nz(1, 7), c = nz(1, 7), x = ri(-8, 8), y = ri(-8, 8); return ri(0, 1) ? conSol(a, b, a, c, x, y) : conSol(b, a, c, a, x, y); },
      multiplica: function () { var r = conSol(nz(1, 7), nz(1, 7), nz(1, 7), nz(1, 7), ri(-8, 8), ri(-8, 8)); return abs(r[0]) === abs(r[3]) || abs(r[1]) === abs(r[4]) ? null : r; },
      cramer: function () { return conSol(nz(1, 7), nz(1, 7), nz(1, 7), nz(1, 7), ri(-8, 8), ri(-8, 8)); },
      grafico: function () {
        var x = ri(-6, 6), y = ri(-6, 6), l1 = linea(x, y), l2 = linea(x, y);
        if (!l1 || !l2 || l1[3] * l2[4] === l2[3] * l1[4]) return null;     // misma pendiente
        return [l1[0], l1[1], l1[2], l2[0], l2[1], l2[2]];
      },
      graficoSinUno: function () { // como 'grafico', pero cada ecuación se multiplica por 2 o 3 si tiene un coeficiente 1 o −1
        var r = hacer.grafico(); if (!r) return null;
        [0, 3].forEach(function (i) {
          if (abs(r[i]) === 1 || abs(r[i + 1]) === 1) { var f = ri(2, 3); r[i] *= f; r[i + 1] *= f; r[i + 2] *= f; }
        });
        return tieneUno(r) ? null : r;
      }
    };
    pedidos.forEach(function (p) {
      var hechos = 0, tope = 0;
      while (hechos < p[0] && tope++ < 200000) {
        var r = hacer[p[1]]();
        if (!r || r[0] * r[4] - r[3] * r[1] === 0 || abs(r[2]) > 60 || abs(r[5]) > 60 || visto[clave(r)]) continue;
        if (p[1] === 'uno' && !tieneUno(r)) continue;
        visto[clave(r)] = 1; nuevos.push(r); hechos++;
      }
    });
    return BANCO.concat(nuevos);
  }
  window.ampliarSistemas = ampliarSistemas;
  window.sistemaSinUno = function (r) { return !tieneUno(r); };
})();
