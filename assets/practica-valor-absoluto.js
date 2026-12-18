/* Desigualdades con valor absoluto con revisión automática: 10 al azar de un banco de 300.
   Cada ejercicio del banco: [a, b, op, c]  →  |ax + b| op c   (op: '<', '≤', '>', '≥';  c > 0).
   El alumno escribe los dos extremos (como fracción si hace falta) y elige la forma de la solución.
   Al oprimir «Comprobar» se muestra la gráfica (la recta, la «V», la horizontal y = c y la solución en el eje x)
   y, debajo, la solución paso a paso con el método gráfico de la página, un cálculo por renglón.
   Uso: practiceAbs({ bank: BANK, prefix: 'va', anchorId: 'ejercicios-va' }) */
(function () {
  var M = '−';
  function abs(n) { return Math.abs(n); }
  function sg(n) { return n < 0 ? M + abs(n) : '' + n; }
  function gcd(a, b) { a = abs(a); b = abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function F(n, d) {
    return '<span class="frac frac-inline"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }
  function Q(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function qv(q) { return q.n / q.d; }
  function qTxt(q) { return q.d === 1 ? sg(q.n) : (q.n < 0 ? M : '') + F(abs(q.n), q.d); }
  function join(items) { // [{n, v}]
    var s = '';
    items.forEach(function (it) {
      if (it.n === 0) return;
      var neg = it.n < 0, body = (it.v && abs(it.n) === 1 ? '' : abs(it.n)) + (it.v || '');
      s += s ? (neg ? ' ' + M + ' ' : ' + ') + body : (neg ? M : '') + body;
    });
    return s || '0';
  }
  function T(n, v) { return { n: n, v: v }; }
  function H(t) { return '<span class="ps-step">' + t + '</span>'; }
  var LESS = { '<': 1, '≤': 1 }, STRICT = { '<': 1, '>': 1 };
  var OPTXT = { '<': '&lt;', '≤': '≤', '>': '&gt;', '≥': '≥' };
  var FORMS = [
    { k: 'ab', t: '(x₁, x₂)' }, { k: 'ce', t: '[x₁, x₂]' },
    { k: 'uab', t: '(−∞, x₁) ∪ (x₂, ∞)' }, { k: 'uce', t: '(−∞, x₁] ∪ [x₂, ∞)' }];
  function formOf(op) { return LESS[op] ? (STRICT[op] ? 'ab' : 'ce') : (STRICT[op] ? 'uab' : 'uce'); }
  function intervalTxt(op, p, q) {
    var P = qTxt(p), R = qTxt(q);
    switch (formOf(op)) {
      case 'ab': return '(' + P + ', ' + R + ')';
      case 'ce': return '[' + P + ', ' + R + ']';
      case 'uab': return '(' + M + '∞, ' + P + ') ∪ (' + R + ', ∞)';
      default: return '(' + M + '∞, ' + P + '] ∪ [' + R + ', ∞)';
    }
  }

  // ax + b = k  →  x = (k − b)/a, un cálculo por renglón
  function resuelve(a, b, k, L) {
    L.push(join([T(a, 'x'), T(b, '')]) + ' = ' + sg(k));
    if (b !== 0) { L.push(join([T(a, 'x')]) + ' = ' + join([T(k, ''), T(-b, '')])); }
    var r = k - b;
    if (b !== 0 && k !== 0) L.push(join([T(a, 'x')]) + ' = ' + sg(r));
    var q = Q(r, a);
    if (a !== 1) L.push('x = ' + F(sg(r), sg(a)));
    if (a !== 1 && !(q.d === a && q.n === r)) L.push('x = ' + qTxt(q));
    return q;
  }

  function pasos(a, b, op, c, p, q, v) {
    var L = [], e = join([T(a, 'x'), T(b, '')]), A = abs(a);
    L.push(H('Paso 1. Escala: 1 unidad = ' + A + (A === 1 ? ' cuadro' : ' cuadros') + ' (el número que acompaña a la x es ' + A + ').'));
    L.push(H('Paso 2. Trazamos la recta y = ' + e + '. Cruza el eje x cuando y = 0:'));
    resuelve(a, b, 0, L);
    L.push(H('Paso 3. Aplicamos el valor absoluto: la parte de la recta que queda debajo del eje x la volvemos positiva. Queda una «V» con vértice en (' + qTxt(v) + ', 0).'));
    L.push(H('Paso 4. Trazamos la horizontal y = ' + c + '. Corta a la «V» en dos puntos:'));
    L.push(H('Brazo de la recta:'));
    resuelve(a, b, c, L);
    L.push(H('Brazo reflejado:'));
    resuelve(a, b, -c, L);
    var abajo = !!LESS[op], incl = !STRICT[op];
    L.push(H('Paso 5. Como buscamos ' + OPTXT[op] + ' ' + c + ', nos quedamos con la parte de la «V» que está ' +
      (abajo ? '<strong>debajo</strong>' : '<strong>arriba</strong>') + ' de la horizontal. Los extremos ' +
      (incl ? '<strong>sí</strong> se incluyen (' + OPTXT[op] + '): corchetes y círculos llenos.' : '<strong>no</strong> se incluyen (' + OPTXT[op] + '): paréntesis y círculos vacíos.')));
    L.push('Solución: ' + intervalTxt(op, p, q));
    return L;
  }

  var gid = 0;
  function graph(a, b, op, c, p, q, v) {
    // Escala de la página: 1 unidad = |a| cuadros en los dos ejes (como en los ejemplos resueltos).
    var A = abs(a), pad = 24, id = 'vaclip' + (++gid);
    var x0 = Math.floor(qv(p)) - 1, x1 = Math.ceil(qv(q)) + 1;
    while (x1 - x0 < 4) { x0--; x1++; }
    var y0 = -2, y1 = c + 1;
    var U = Math.min(264 / (x1 - x0), 330 / (y1 - y0), 16 * A);         // pixeles por unidad (cuadros de 16 px si cabe)
    while ((x1 - x0 + 1) * U <= 270) { if ((x1 - x0) % 2) x1++; else x0--; } // llenar el ancho
    var sq = U / A;                                                      // pixeles por cuadro
    var W = 2 * pad + U * (x1 - x0), Hh = 2 * pad + U * (y1 - y0);
    function X(x) { return pad + (x - x0) * U; }
    function Y(y) { return Hh - pad - (y - y0) * U; }
    function f(x) { return a * x + b; }
    var s = '<figure class="ps-graph va-graph"><svg viewBox="0 0 ' + W.toFixed(1) + ' ' + Hh.toFixed(1) + '" width="' + Math.round(W) + '" height="' + Math.round(Hh) +
      '" role="img" aria-label="Gráfica de la desigualdad, escala 1 unidad = ' + A + ' cuadros">';
    s += '<g stroke="#e6e9e3" stroke-width="1">';
    for (var k = 0; k <= (x1 - x0) * A; k++) s += '<line x1="' + (pad + k * sq) + '" y1="' + Y(y1) + '" x2="' + (pad + k * sq) + '" y2="' + Y(y0) + '"/>';
    for (k = 0; k <= (y1 - y0) * A; k++) s += '<line x1="' + X(x0) + '" y1="' + (Y(y0) - k * sq) + '" x2="' + X(x1) + '" y2="' + (Y(y0) - k * sq) + '"/>';
    s += '</g>';
    if (A > 1) { // líneas más marcadas en cada unidad
      s += '<g stroke="#c9d2c4" stroke-width="1">';
      for (var i = x0; i <= x1; i++) s += '<line x1="' + X(i) + '" y1="' + Y(y1) + '" x2="' + X(i) + '" y2="' + Y(y0) + '"/>';
      for (var j = y0; j <= y1; j++) s += '<line x1="' + X(x0) + '" y1="' + Y(j) + '" x2="' + X(x1) + '" y2="' + Y(j) + '"/>';
      s += '</g>';
    }
    s += '<g stroke="#56604f" stroke-width="1.3"><line x1="' + X(x0) + '" y1="' + Y(0) + '" x2="' + X(x1) + '" y2="' + Y(0) + '"/>';
    if (x0 < 0 && x1 > 0) s += '<line x1="' + X(0) + '" y1="' + Y(y0) + '" x2="' + X(0) + '" y2="' + Y(y1) + '"/>';
    var sx = U < 16 ? 2 : 1;
    s += '</g><g font-family="IBM Plex Mono, monospace" font-size="9" fill="#56604f">';
    for (i = x0 + 1; i < x1; i++) if (i !== 0 && i % sx === 0) s += '<text x="' + X(i) + '" y="' + (Y(0) - 3) + '" text-anchor="middle">' + sg(i) + '</text>';
    var yx = x0 < 0 && x1 > 0 ? X(0) - 3 : X(x0) + 10;
    for (j = y0 + 1; j < y1; j++) if (j !== 0 && j % sx === 0) s += '<text x="' + yx + '" y="' + (Y(j) + 3) + '" text-anchor="end">' + sg(j) + '</text>';
    s += '</g><text x="' + X(x0) + '" y="' + (Y(y1) - 8) + '" font-family="IBM Plex Mono, monospace" font-size="10" fill="#56604f">Escala: 1 unidad = ' + A + (A === 1 ? ' cuadro' : ' cuadros') + '</text>';
    s += '<g>';
    s += '</g><defs><clipPath id="' + id + '"><rect x="' + X(x0) + '" y="' + Y(y1) + '" width="' + (X(x1) - X(x0)) + '" height="' + (Y(y0) - Y(y1)) + '"/></clipPath></defs>';
    s += '<g clip-path="url(#' + id + ')">';
    s += '<line x1="' + X(x0) + '" y1="' + Y(f(x0)) + '" x2="' + X(x1) + '" y2="' + Y(f(x1)) + '" stroke="#3f6b4a" stroke-width="1.4" stroke-dasharray="5 4"/>';
    var V = qv(v), P = qv(p), R = qv(q);
    s += '<polyline points="' + X(x0) + ',' + Y(abs(f(x0))) + ' ' + X(V) + ',' + Y(0) + ' ' + X(x1) + ',' + Y(abs(f(x1))) + '" fill="none" stroke="#14301f" stroke-width="2.4" stroke-linejoin="round"/>';
    var red = 'fill="none" stroke="#b5452f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
    if (LESS[op]) s += '<polyline points="' + X(P) + ',' + Y(c) + ' ' + X(V) + ',' + Y(0) + ' ' + X(R) + ',' + Y(c) + '" ' + red + '/>';
    else s += '<polyline points="' + X(x0) + ',' + Y(abs(f(x0))) + ' ' + X(P) + ',' + Y(c) + '" ' + red + '/><polyline points="' + X(R) + ',' + Y(c) + ' ' + X(x1) + ',' + Y(abs(f(x1))) + '" ' + red + '/>';
    s += '<line x1="' + X(x0) + '" y1="' + Y(c) + '" x2="' + X(x1) + '" y2="' + Y(c) + '" stroke="#b5452f" stroke-width="1.6"/>';
    s += '</g>';
    s += '<text x="' + (X(x1) - 3) + '" y="' + (Y(c) - 4) + '" font-family="IBM Plex Mono, monospace" font-size="10" fill="#b5452f" text-anchor="end">y = ' + c + '</text>';
    // solución sobre el eje x
    [P, R].forEach(function (xx) { s += '<line x1="' + X(xx) + '" y1="' + Y(c) + '" x2="' + X(xx) + '" y2="' + Y(0) + '" stroke="#b5452f" stroke-width="1.1" stroke-dasharray="3 3"/>'; });
    var seg = 'stroke="#b5452f" stroke-width="5" stroke-linecap="round" opacity="0.85"';
    if (LESS[op]) s += '<line x1="' + X(P) + '" y1="' + Y(0) + '" x2="' + X(R) + '" y2="' + Y(0) + '" ' + seg + '/>';
    else s += '<line x1="' + X(x0) + '" y1="' + Y(0) + '" x2="' + X(P) + '" y2="' + Y(0) + '" ' + seg + '/><line x1="' + X(R) + '" y1="' + Y(0) + '" x2="' + X(x1) + '" y2="' + Y(0) + '" ' + seg + '/>';
    var fill = STRICT[op] ? '#ffffff' : '#b5452f';
    [p, q].forEach(function (k) {
      var xx = X(qv(k)), yy = Y(0);
      s += '<circle cx="' + xx + '" cy="' + yy + '" r="4.5" fill="' + fill + '" stroke="#b5452f" stroke-width="2"/>';
      var t = 'font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#14301f" text-anchor="middle" stroke="#ffffff" stroke-width="3" paint-order="stroke"';
      if (k.d === 1) s += '<text x="' + xx + '" y="' + (yy + 20) + '" ' + t + '>' + sg(k.n) + '</text>';
      else {
        var sx2 = k.n < 0 ? xx + 3 : xx;
        if (k.n < 0) s += '<text x="' + (xx - 7) + '" y="' + (yy + 25) + '" ' + t + '>' + M + '</text>';
        s += '<text x="' + sx2 + '" y="' + (yy + 19) + '" ' + t + '>' + abs(k.n) + '</text>' +
             '<line x1="' + (sx2 - 6) + '" y1="' + (yy + 22) + '" x2="' + (sx2 + 6) + '" y2="' + (yy + 22) + '" stroke="#14301f" stroke-width="1"/>' +
             '<text x="' + sx2 + '" y="' + (yy + 32) + '" ' + t + '>' + k.d + '</text>';
      }
    });
    s += '</svg><figcaption><i style="background:#14301f"></i> y = |' + join([T(a, 'x'), T(b, '')]) + '|  <i style="background:#b5452f"></i> y = ' + c +
      '<br><strong>Solución: ' + intervalTxt(op, p, q) + '</strong></figcaption></figure>';
    return s;
  }

  function parseInt2(t) {
    t = t.replace(/[−–—]/g, '-').replace(/\s+/g, '');
    return /^[+-]?\d+$/.test(t) ? parseInt(t, 10) : null;
  }
  function readQ(nIn, dIn) { // devuelve {n,d}, null si vacío, false si no se entiende
    var tn = nIn.value.trim(), td = dIn.value.trim();
    if (!tn) return null;
    var n = parseInt2(tn), d = td ? parseInt2(td) : 1;
    if (n === null || d === null || d === 0) return false;
    return Q(n, d);
  }
  function eqQ(u, w) { return u.n * w.d === w.n * u.d; }

  function practiceAbs(opt) {
    var BANK = opt.bank, N = 10;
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
    function fracIn(lbl) {
      return '<span class="frac frac-in"><span class="num"><input type="text" inputmode="text" autocomplete="off" spellcheck="false" aria-label="' + lbl + ', numerador"></span>' +
             '<span class="den"><input type="text" inputmode="numeric" autocomplete="off" spellcheck="false" placeholder="1" aria-label="' + lbl + ', denominador (si es entero, déjalo vacío)"></span></span>';
    }
    function makeCard(bi, idx) {
      var r = BANK[bi], a = r[0], b = r[1], op = r[2], c = r[3];
      var e1 = Q(c - b, a), e2 = Q(-c - b, a), v = Q(-b, a);
      var p = qv(e1) < qv(e2) ? e1 : e2, q = p === e1 ? e2 : e1;
      var card = document.createElement('div');
      card.className = 'practice-card';
      var sel = '<select aria-label="Forma de la solución del ejercicio ' + (idx + 1) + '"><option value="">Elige la forma de la solución…</option>' +
        FORMS.map(function (o) { return '<option value="' + o.k + '">' + o.t + '</option>'; }).join('') + '</select>';
      card.innerHTML =
        '<div class="practice-head"><span class="enum">' + (idx + 1) + '</span><span class="practice-q ps-sys">|' +
          join([T(a, 'x'), T(b, '')]) + '| ' + OPTXT[op] + ' ' + c + '</span></div>' +
        '<div class="practice-row"><span class="eq">x₁ =</span>' + fracIn('Extremo menor x₁ del ejercicio ' + (idx + 1)) +
          '<span class="eq">x₂ =</span>' + fracIn('Extremo mayor x₂ del ejercicio ' + (idx + 1)) + '</div>' +
        '<div class="practice-row va-row">' + sel + '<button type="button" class="practice-check">Comprobar</button></div>' +
        '<div class="practice-fb" aria-live="polite"></div>';
      grid.appendChild(card);
      var ins = card.querySelectorAll('input'), s = card.querySelector('select'), fb = card.querySelector('.practice-fb');
      function solution() {
        return graph(a, b, op, c, p, q, v) + '<div class="sol ps-sol">' + pasos(a, b, op, c, p, q, v).join('<br>') + '</div>';
      }
      function check() {
        card.classList.remove('ok', 'bad');
        var u = readQ(ins[0], ins[1]), w = readQ(ins[2], ins[3]);
        if (u === null || w === null || !s.value) {
          fb.innerHTML = 'Escribe los dos extremos <strong>x₁</strong> y <strong>x₂</strong> y elige la forma de la solución antes de comprobar.';
          return;
        }
        if (u === false || w === false) {
          card.classList.add('bad');
          fb.innerHTML = '<span class="no">No entendí lo que escribiste.</span> En cada casilla escribe sólo números enteros (por ejemplo <strong>−2</strong> arriba y <strong>3</strong> abajo). Si el extremo es entero, deja vacío el denominador.';
          return;
        }
        if (qv(u) > qv(w)) { var t = u; u = w; w = t; }
        var okE = eqQ(u, p) && eqQ(w, q), okF = s.value === formOf(op);
        if (okE && okF) {
          card.classList.add('ok'); done[idx] = 1; score();
          fb.innerHTML = '<span class="yes">✓ ¡Correcto! La solución es ' + intervalTxt(op, p, q) + '.</span>' + solution();
          return;
        }
        card.classList.add('bad'); delete done[idx]; score();
        var msg;
        if (okE) msg = 'Los extremos están bien, pero revisa la forma: ¿es la parte de <strong>arriba</strong> o la de <strong>abajo</strong> de la horizontal, y se incluyen o no los extremos?';
        else if (okF) msg = 'La forma de la solución está bien, pero revisa los extremos (donde la horizontal corta a la «V»).';
        else if (eqQ(u, p) || eqQ(w, q) || eqQ(u, q) || eqQ(w, p)) msg = 'Uno de los extremos está bien; revisa el otro y la forma de la solución.';
        else msg = 'Ni los extremos ni la forma de la solución son correctos.';
        fb.innerHTML = '<span class="no">✗ No es correcta.</span> ' + msg + ' Revisa el procedimiento:' + solution();
      }
      card.querySelector('.practice-check').addEventListener('click', check);
      ins.forEach(function (inp) { inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') check(); }); });
    }
    function newSet() { grid.innerHTML = ''; done = {}; pick().forEach(makeCard); score(); }
    document.getElementById(opt.prefix + '-new').addEventListener('click', function () {
      newSet();
      document.getElementById(opt.anchorId).scrollIntoView({ behavior: 'smooth' });
    });
    newSet();
  }
  window.practiceAbs = practiceAbs;

  // ---------- 200 desigualdades más (siempre las mismas): el banco queda de 300 ----------
  // |ax + b| op c  con a entre −5 y 5 (no 0), b entre −8 y 8, c entre 1 y 8; los cuatro signos por igual.
  function ampliarAbs(BANCO, semilla) {
    var s = semilla | 0;
    function rnd() { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
    function de(lista) { return lista[ri(0, lista.length - 1)]; }
    var visto = {}, nuevos = [], OPS = ['<', '≤', '>', '≥'];
    BANCO.forEach(function (r) { visto[r.join(',')] = 1; });
    while (nuevos.length < 200) {
      var a = ri(1, 5) * (rnd() < 0.75 ? 1 : -1), r = [a, ri(-8, 8), OPS[nuevos.length % 4], ri(1, 8)];
      if (visto[r.join(',')]) continue;
      visto[r.join(',')] = 1; nuevos.push(r);
    }
    return BANCO.concat(nuevos);
  }
  window.ampliarAbs = ampliarAbs;
})();
