/* Binomios conjugados y diferencia de cuadrados: ejercicios nuevos con la misma forma que los del banco.
   Cada término se escribe como en el banco: signo, coeficiente (entero, {n/d} o decimal) y letras con exponente (x², y⁴).
   Se cambian los números (coeficientes, constantes, fracciones y decimales); las letras y los exponentes no cambian.
   Uso:  BANK = ConjugadosVariar.conjugados(BANK, 2, semilla)   ·   BANK = ConjugadosVariar.dcp(BANK, 2, semilla)
         → cada ejercicio va seguido de 2 de su misma forma (100 → 300). */
(function () {
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', M = '−';
  function supN(n) { return String(n).split('').map(function (c) { return SUP.charAt(+c); }).join(''); }
  function deSup(s) { return +s.split('').map(function (c) { return SUP.indexOf(c); }).join(''); }
  function gcd(a, b) { while (b) { var t = b; b = a % b; a = t; } return a; }

  // "−{2/3}x²y" → { neg, k: 'ent'|'fra'|'dec'|null, n, d, v: [[letra, exp]] }
  function lee(s) {
    var m = /^(−|-)?(?:\{(\d+)\/(\d+)\}|(\d+\.\d+)|(\d+))?((?:[a-z][⁰¹²³⁴⁵⁶⁷⁸⁹]*)*)$/.exec(s);
    if (!m) throw new Error('término: ' + s);
    var t = { neg: !!m[1], k: null, v: [] };
    if (m[2]) { t.k = 'fra'; t.n = +m[2]; t.d = +m[3]; }
    else if (m[4]) { t.k = 'dec'; t.x = +m[4]; }
    else if (m[5]) { t.k = 'ent'; t.n = +m[5]; }
    m[6].replace(/([a-z])([⁰¹²³⁴⁵⁶⁷⁸⁹]*)/g, function (x, l, e) { t.v.push([l, e ? deSup(e) : 1]); return x; });
    return t;
  }
  function dec(x) { return String(Math.round(x * 10000) / 10000); }
  function letras(v, caret, doble) {
    return v.map(function (p) { var e = p[1] * (doble ? 2 : 1); return p[0] + (e > 1 ? (caret ? '^' + e : supN(e)) : ''); }).join('');
  }
  // el término, en pantalla (caret = false) o para revisar (caret = true)
  function escribe(t, caret, sinSigno) {
    var c = '';
    if (t.k === 'fra') c = caret ? t.n + '/' + t.d : '{' + t.n + '/' + t.d + '}';
    else if (t.k === 'dec') c = dec(t.x);
    else if (t.k === 'ent') c = '' + t.n;
    return (t.neg && !sinSigno ? (caret ? '-' : M) : '') + c + letras(t.v, caret, false);
  }
  function cuadrado(t, caret) {
    var c = '';
    if (t.k === 'fra') c = caret ? (t.n * t.n) + '/' + (t.d * t.d) : '{' + (t.n * t.n) + '/' + (t.d * t.d) + '}';
    else if (t.k === 'dec') c = dec(t.x * t.x);
    else if (t.k === 'ent') c = '' + t.n * t.n;
    return c + letras(t.v, caret, true);
  }
  function variaTermino(t, ri) {
    var u = { neg: t.neg, k: t.k, v: t.v };
    if (t.k === 'fra') {
      var impropia = t.n > t.d, n, d;
      do { d = ri(2, 6); n = impropia ? ri(d + 1, 3 * d) : ri(1, d - 1); } while (gcd(n, d) !== 1);
      u.n = n; u.d = d;
    } else if (t.k === 'dec') {
      u.x = t.x > 1 ? [1.1, 1.2, 1.3, 1.5][ri(0, 3)] : ri(1, 9) / 10;
    } else if (t.k === 'ent') {
      u.n = t.v.length ? ri(2, 9) : (t.n >= 10 ? ri(10, 15) : ri(1, 12));
    }
    return u;
  }
  function rng(seed) {
    var s = seed | 0;
    function rnd() { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    return function (a, b) { return a + Math.floor(rnd() * (b - a + 1)); };
  }
  function amplia(BANCO, veces, seed, nuevo) {
    var ri = rng(seed), visto = {}, grupos = [], total = BANCO.length, meta = BANCO.length * (veces + 1);
    BANCO.forEach(function (e) { visto[e.q] = 1; });
    function otro(e) {
      for (var t = 0; t < 200; t++) {
        var A = variaTermino(lee(e.A), ri), B = variaTermino(lee(e.B), ri);
        if (escribe(A, false, true) === escribe(B, false, true)) continue;
        var x = nuevo(e, A, B);
        if (visto[x.q]) continue;
        visto[x.q] = 1; return x;
      }
      return null;
    }
    BANCO.forEach(function (e) {
      var g = [e];
      for (var j = 0; j < veces; j++) { var x = otro(e); if (x) { g.push(x); total++; } }
      grupos.push(g);
    });
    // si a algún ejercicio no se le pudieron cambiar los números, se completa con otro más de sus vecinos
    for (var i = 0, sinCambio = 0; total < meta && sinCambio < BANCO.length; i = (i + 1) % BANCO.length) {
      var x = otro(BANCO[i]);
      if (x) { grupos[i].push(x); total++; sinCambio = 0; } else sinCambio++;
    }
    return [].concat.apply([], grupos);
  }
  // (A − B)(A + B): el orden de los signos es el del ejercicio original
  function conjugados(BANCO, veces, seed) {
    return amplia(BANCO, veces, seed, function (e, A, B) {
      var a = escribe(A, false), b = escribe(B, false), menosPrimero = e.q.indexOf(e.A + ' ' + M) === 1;
      return { q: '(' + a + (menosPrimero ? ' − ' : ' + ') + b + ')(' + a + (menosPrimero ? ' + ' : ' − ') + b + ')',
               A: a, B: b, a2: cuadrado(A, true), b2: cuadrado(B, true), a2H: cuadrado(A, false), b2H: cuadrado(B, false) };
    });
  }
  // A² − B²
  function dcp(BANCO, veces, seed) {
    return amplia(BANCO, veces, seed, function (e, A, B) {
      return { q: cuadrado(A, false) + ' − ' + cuadrado(B, false), A: escribe(A, false), B: escribe(B, false),
               Ap: escribe(A, true), Bp: escribe(B, true), a2: cuadrado(A, true), b2: cuadrado(B, true) };
    });
  }
  window.ConjugadosVariar = { conjugados: conjugados, dcp: dcp, lee: lee, escribe: escribe, cuadrado: cuadrado };
})();
