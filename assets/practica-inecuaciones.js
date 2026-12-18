/* Inecuaciones lineales con revisión automática: 10 al azar de un banco de 300 (siempre los mismos).
   Cada ejercicio: [k, a, b, op, c, d]  →  k(ax + b) op cx + d   (si k = 1 no se escriben paréntesis).
   El alumno escribe el extremo (como fracción si hace falta) y elige la forma del intervalo.
   Al oprimir «Comprobar» se muestra la solución en la recta numérica y, debajo, el procedimiento
   paso a paso, un cálculo por renglón.
   Uso: practiceIneq({ prefix: 'in', anchorId: 'ejercicios-in' }) */
(function () {
  var M = '−';
  function abs(n) { return Math.abs(n); }
  function sg(n) { return n < 0 ? M + abs(n) : '' + n; }
  function par(n) { return '(' + sg(n) + ')'; }
  function gcd(a, b) { a = abs(a); b = abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function F(n, d) { return '<span class="frac frac-inline"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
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
  var OPTXT = { '<': '&lt;', '≤': '≤', '>': '&gt;', '≥': '≥' };
  var GIRA = { '<': '>', '≤': '≥', '>': '<', '≥': '≤' };
  var FORMS = [{ k: '<', t: '(−∞, x₀)' }, { k: '≤', t: '(−∞, x₀]' }, { k: '>', t: '(x₀, ∞)' }, { k: '≥', t: '[x₀, ∞)' }];
  function intervalo(op, p) {
    var P = qTxt(p);
    return op === '<' ? '(' + M + '∞, ' + P + ')' : op === '≤' ? '(' + M + '∞, ' + P + ']' : op === '>' ? '(' + P + ', ∞)' : '[' + P + ', ∞)';
  }
  function lado1(r) { // k(ax + b)  o  ax + b
    var e = join([T(r[1], 'x'), T(r[2], '')]);
    return r[0] === 1 ? e : (r[0] === -1 ? M : sg(r[0])) + '(' + e + ')';
  }
  function lado2(r) { return join([T(r[4], 'x'), T(r[5], '')]); }
  function texto(r) { return lado1(r) + ' ' + OPTXT[r[3]] + ' ' + lado2(r); }
  // solución: x op' p
  function resuelve(r) {
    var A = r[0] * r[1] - r[4], B = r[5] - r[0] * r[2];
    return { A: A, B: B, p: Q(B, A), op: A > 0 ? r[3] : GIRA[r[3]] };
  }

  function pasos(r) {
    var k = r[0], a = r[1], b = r[2], op = r[3], c = r[4], d = r[5], L = [], s = resuelve(r);
    var ka = k * a, kb = k * b, O = OPTXT[op];
    L.push(texto(r));
    if (k !== 1) {
      L.push(H('Paso 1. Quitamos el paréntesis multiplicando por ' + sg(k) + ':'));
      L.push(join([T(ka, 'x'), T(kb, '')]) + ' ' + O + ' ' + lado2(r));
    }
    L.push(H((k !== 1 ? 'Paso 2. ' : 'Paso 1. ') + 'Pasamos los términos con x a la izquierda y los números a la derecha (cambian de signo):'));
    var izq = [T(ka, 'x')]; if (c !== 0) izq.push(T(-c, 'x'));
    var der = [T(d, '')]; if (kb !== 0) der.push(T(-kb, ''));
    L.push(join(izq) + ' ' + O + ' ' + join(der));
    if (c !== 0 || (kb !== 0 && d !== 0)) L.push(join([T(s.A, 'x')]) + ' ' + O + ' ' + sg(s.B));
    var n = k !== 1 ? 3 : 2;
    if (s.A === 1) {
      L.push(H('Paso ' + n + '. La x ya quedó sola.'));
    } else if (s.A > 0) {
      L.push(H('Paso ' + n + '. Dividimos entre ' + s.A + ' (es positivo: el signo se queda igual):'));
      L.push('x ' + O + ' ' + F(sg(s.B), s.A));
      if (!(s.p.d === s.A && s.p.n === s.B)) L.push('x ' + O + ' ' + qTxt(s.p));
    } else {
      L.push(H('Paso ' + n + '. Dividimos entre ' + sg(s.A) + '. <strong>Es negativo: se invierte el signo</strong> (' + O + ' cambia a ' + OPTXT[s.op] + '):'));
      if (s.A === -1) L.push('x ' + OPTXT[s.op] + ' ' + par(s.B) + ' ÷ ' + par(-1));
      else L.push('x ' + OPTXT[s.op] + ' ' + F(sg(s.B), sg(s.A)));
      L.push('x ' + OPTXT[s.op] + ' ' + qTxt(s.p));
    }
    L.push(H('Paso ' + (n + 1) + '. Escribimos la solución como intervalo' + ((s.op === '<' || s.op === '>') ? ' (el extremo no se incluye: paréntesis)' : ' (el extremo sí se incluye: corchete)') + ':'));
    L.push('<strong>' + intervalo(s.op, s.p) + '</strong>');
    // comprobación con un entero de la solución
    var t = (s.op === '<' || s.op === '≤') ? Math.floor(qv(s.p)) - 1 : Math.ceil(qv(s.p)) + 1;
    var v1 = k * (a * t + b), v2 = c * t + d;
    L.push(H('Comprobación con x = ' + sg(t) + ' (está dentro de la solución):'));
    var i1 = join([{ n: a, v: '(' + sg(t) + ')' }, T(b, '')]).replace(/^(−?)1\(/, '$1(');
    var e1 = k === 1 ? i1 : (k === -1 ? M : sg(k)) + '(' + i1 + ')';
    var e2 = c === 0 ? sg(d) : join([{ n: c, v: '(' + sg(t) + ')' }, T(d, '')]);
    L.push(e1 + ' ' + O + ' ' + e2);
    L.push(sg(v1) + ' ' + O + ' ' + sg(v2) + ' ✓');
    return L;
  }

  // recta numérica con la solución
  function graph(s) {
    var P = qv(s.p), x0 = Math.floor(P) - 5, x1 = Math.ceil(P) + 5, W = 300, Hh = 74, pad = 16;
    var U = (W - 2 * pad) / (x1 - x0);
    function X(x) { return pad + (x - x0) * U; }
    var y = 30, col = '#b5452f';
    var g = '<figure class="ps-graph"><svg viewBox="0 0 ' + W + ' ' + Hh + '" width="' + W + '" height="' + Hh + '" role="img" aria-label="Solución en la recta numérica">';
    g += '<line x1="4" y1="' + y + '" x2="' + (W - 4) + '" y2="' + y + '" stroke="#56604f" stroke-width="1.3"/>';
    g += '<polygon points="4,' + y + ' 11,' + (y - 4) + ' 11,' + (y + 4) + '" fill="#56604f"/><polygon points="' + (W - 4) + ',' + y + ' ' + (W - 11) + ',' + (y - 4) + ' ' + (W - 11) + ',' + (y + 4) + '" fill="#56604f"/>';
    for (var i = x0; i <= x1; i++) {
      g += '<line x1="' + X(i) + '" y1="' + (y - 4) + '" x2="' + X(i) + '" y2="' + (y + 4) + '" stroke="#56604f" stroke-width="1"/>';
      g += '<text x="' + X(i) + '" y="' + (y + 16) + '" font-family="IBM Plex Mono, monospace" font-size="9" fill="#56604f" text-anchor="middle">' + sg(i) + '</text>';
    }
    var izq = s.op === '<' || s.op === '≤', fin = izq ? 6 : W - 6;
    g += '<line x1="' + X(P) + '" y1="' + y + '" x2="' + (izq ? fin + 6 : fin - 6) + '" y2="' + y + '" stroke="' + col + '" stroke-width="5" stroke-linecap="round" opacity="0.85"/>';
    g += izq ? '<polygon points="' + fin + ',' + y + ' ' + (fin + 9) + ',' + (y - 6) + ' ' + (fin + 9) + ',' + (y + 6) + '" fill="' + col + '"/>'
             : '<polygon points="' + fin + ',' + y + ' ' + (fin - 9) + ',' + (y - 6) + ' ' + (fin - 9) + ',' + (y + 6) + '" fill="' + col + '"/>';
    var lleno = s.op === '≤' || s.op === '≥';
    g += '<circle cx="' + X(P) + '" cy="' + y + '" r="5" fill="' + (lleno ? col : '#ffffff') + '" stroke="' + col + '" stroke-width="2"/>';
    if (s.p.d !== 1) g += '<text x="' + X(P) + '" y="' + (y - 11) + '" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#14301f" text-anchor="middle">x₀ ≈ ' + P.toFixed(2).replace('-', M) + '</text>';
    g += '</svg><figcaption><span>Círculo ' + (lleno ? 'relleno: el extremo sí se incluye' : 'hueco: el extremo no se incluye') + '</span>' +
         '<strong>Solución: ' + intervalo(s.op, s.p) + '</strong></figcaption></figure>';
    return g;
  }

  function parseInt2(t) {
    t = t.replace(/[−–—]/g, '-').replace(/\s+/g, '');
    return /^[+-]?\d+$/.test(t) ? parseInt(t, 10) : null;
  }
  function readQ(nIn, dIn) {
    var tn = nIn.value.trim(), td = dIn.value.trim();
    if (!tn) return null;
    var n = parseInt2(tn), d = td ? parseInt2(td) : 1;
    if (n === null || d === null || d === 0) return false;
    return Q(n, d);
  }

  // ---------- banco de 300 (siempre el mismo) ----------
  function banco() {
    var s = 2024;
    function rnd() { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
    function nz(a, b) { var v; do { v = ri(-b, b); } while (abs(v) < a); return v; }
    var OPS = ['<', '≤', '>', '≥'], B = [], visto = {};
    var grupos = [
      // 1) ax + b op c, a positivo, solución entera
      function (i) { var a = ri(2, 9), x = ri(-9, 9), b = ri(-15, 15); return [1, a, b, OPS[i % 4], 0, a * x + b]; },
      // 2) ax + b op c, a negativo (hay que invertir el signo), solución entera
      function (i) { var a = -ri(1, 9), x = ri(-9, 9), b = ri(-15, 15); return [1, a, b, OPS[i % 4], 0, a * x + b]; },
      // 3) ax + b op cx + d, solución entera
      function (i) { var a = nz(1, 9), c = nz(1, 9), x = ri(-8, 8), b = ri(-15, 15); if (a === c) return null; return [1, a, b, OPS[i % 4], c, (a - c) * x + b]; },
      // 4) k(ax + b) op cx + d, solución entera
      function (i) { var k = nz(2, 6), a = ri(0, 2) ? 1 : nz(2, 4), b = nz(1, 9), c = nz(1, 9), x = ri(-7, 7); if (k * a === c) return null; return [k, a, b, OPS[i % 4], c, (k * a - c) * x + k * b]; },
      // 5) con solución fraccionaria (denominador de 2 a 7)
      function (i) {
        var k = ri(0, 1) ? 1 : nz(2, 5), a = nz(1, 5), b = nz(1, 9), c = ri(-6, 6), d = ri(-20, 20), A = k * a - c;
        if (A === 0 || abs(A) < 2 || abs(A) > 7) return null;
        if ((d - k * b) % A === 0) return null;
        return [k, a, b, OPS[i % 4], c, d];
      }
    ];
    grupos.forEach(function (g) {
      var hechos = 0, tope = 0;
      while (hechos < 60 && tope++ < 100000) {
        var r = g(hechos); if (!r) continue;
        var sol = resuelve(r);
        if (sol.A === 0 || abs(r[5]) > 60 || visto[r.join(',')]) continue;
        visto[r.join(',')] = 1; B.push(r); hechos++;
      }
    });
    return B;
  }

  function practiceIneq(opt) {
    var BANK = banco(), N = 10;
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
      var r = BANK[bi], s = resuelve(r), card = document.createElement('div');
      card.className = 'practice-card';
      var sel = '<select aria-label="Forma del intervalo del ejercicio ' + (idx + 1) + '"><option value="">Elige el intervalo…</option>' +
        FORMS.map(function (o) { return '<option value="' + o.k + '">' + o.t + '</option>'; }).join('') + '</select>';
      card.innerHTML =
        '<div class="practice-head"><span class="enum">' + (idx + 1) + '</span><span class="practice-q ps-sys">' + texto(r) + '</span></div>' +
        '<div class="practice-row"><span class="eq">x₀ =</span>' + fracIn('Extremo x₀ del ejercicio ' + (idx + 1)) + sel + '</div>' +
        '<div class="practice-row"><button type="button" class="practice-check">Comprobar</button></div>' +
        '<div class="practice-fb" aria-live="polite"></div>';
      grid.appendChild(card);
      var ins = card.querySelectorAll('input'), se = card.querySelector('select'), fb = card.querySelector('.practice-fb');
      function solution() { return graph(s) + '<div class="sol ps-sol">' + pasos(r).join('<br>') + '</div>'; }
      function check() {
        card.classList.remove('ok', 'bad');
        var u = readQ(ins[0], ins[1]);
        if (u === null || !se.value) { fb.innerHTML = 'Escribe el extremo <strong>x₀</strong> y elige el intervalo antes de comprobar.'; return; }
        if (u === false) {
          card.classList.add('bad');
          fb.innerHTML = '<span class="no">No entendí lo que escribiste.</span> Escribe sólo números enteros (por ejemplo <strong>−7</strong> arriba y <strong>2</strong> abajo). Si el extremo es entero, deja vacío el denominador.';
          return;
        }
        var okE = u.n * s.p.d === s.p.n * u.d, okF = se.value === s.op;
        if (okE && okF) {
          card.classList.add('ok'); done[idx] = 1; score();
          fb.innerHTML = '<span class="yes">✓ ¡Correcto! La solución es ' + intervalo(s.op, s.p) + '.</span>' + solution();
          return;
        }
        card.classList.add('bad'); delete done[idx]; score();
        var msg = okE ? 'El extremo está bien, pero revisa el intervalo: ¿hacia qué lado va la solución, y se incluye o no el extremo? Recuerda que al dividir entre un número negativo se invierte el signo.'
                : okF ? 'El intervalo tiene la forma correcta, pero revisa el valor del extremo.'
                : 'Ni el extremo ni el intervalo son correctos.';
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
  window.practiceIneq = practiceIneq;
  practiceIneq.banco = banco; practiceIneq.pasos = pasos; practiceIneq.resuelve = resuelve;
})();
