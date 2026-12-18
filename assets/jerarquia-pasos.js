/* Jerarquía de operaciones con enteros: lee una operación escrita como en el sitio
   (−, ·, ÷, ², ³, ( ), [ ], { } y raíces <span class='rad'>…), la resuelve una operación
   por renglón y genera ejercicios nuevos con la misma forma cambiando los números.
   Uso:  JerarquiaPasos.ampliar(BANCO, 3, semilla)  → cada ejercicio del banco va seguido de 2 de su misma forma. */
(function () {
  var RAD0 = "<span class='rad'>√<span class='radicand'>", RAD1 = '</span></span>', M = '−';
  var SUP = { '²': 2, '³': 3 }, SUPTXT = { 2: '²', 3: '³' };
  var CIERRA = { '(': ')', '[': ']', '{': '}' };

  // ---------- leer ----------
  function tokens(s) {
    s = s.split(RAD0).join('√⟨').split(RAD1).join('⟩');
    var t = [], i = 0, c;
    while (i < s.length) {
      c = s.charAt(i);
      if (c === ' ') { i++; continue; }
      if (/\d/.test(c)) { var j = i; while (j < s.length && /\d/.test(s.charAt(j))) j++; t.push({ n: parseInt(s.slice(i, j), 10) }); i = j; continue; }
      if (c === '-' || c === '–') c = M;
      if (c === '*' || c === '×') c = '·';
      t.push({ o: c }); i++;
    }
    return t;
  }
  function parse(s) {
    var t = tokens(s), p = 0;
    function peek() { return t[p] || {}; }
    function expr() {
      var a = term();
      while (peek().o === '+' || peek().o === M) { var op = t[p++].o; a = { k: 'bin', op: op, a: a, b: term() }; }
      return a;
    }
    function term() {
      var a = unary();
      for (;;) {
        var o = peek().o;
        if (o === '·' || o === '÷') { p++; a = { k: 'bin', op: o, a: a, b: unary() }; }
        else if (o === '(' || o === '[' || o === '{' || o === '√') a = { k: 'bin', op: '·', imp: true, a: a, b: post(prim()) };
        else return a;
      }
    }
    function unary() {
      if (peek().o === M) {
        p++;
        var nx = peek();
        if (nx.n !== undefined && !(t[p + 1] && SUP[t[p + 1].o])) { p++; return { k: 'num', v: -nx.n }; }
        return { k: 'neg', x: post(prim()) };
      }
      return post(prim());
    }
    function post(x) { while (SUP[peek().o]) x = { k: 'pow', x: x, e: SUP[t[p++].o] }; return x; }
    function prim() {
      var tk = t[p++];
      if (tk.n !== undefined) return { k: 'num', v: tk.n };
      if (CIERRA[tk.o]) {
        var e = expr();
        if (peek().o !== CIERRA[tk.o]) throw new Error('falta ' + CIERRA[tk.o]);
        p++;
        if (e.k === 'num') return { k: 'num', v: e.v, par: true };   // (−3): sólo notación
        return { k: 'grp', g: tk.o, x: e };
      }
      if (tk.o === '√') { if (peek().o !== '⟨') throw new Error('raíz'); p++; var r = expr(); p++; return { k: 'sqrt', x: r }; }
      throw new Error('no entiendo ' + JSON.stringify(tk));
    }
    var e = expr();
    if (p !== t.length) throw new Error('sobra texto');
    return e;
  }

  // ---------- escribir ----------
  function num(v) { return v < 0 ? M + (-v) : '' + v; }
  function show(n, ctx) { // ctx: 'der' (operando derecho), 'base' (base de potencia)
    switch (n.k) {
      case 'num':
        if (n.par || (n.v < 0 && (ctx === 'der' || ctx === 'base'))) return '(' + num(n.v) + ')';
        return num(n.v);
      case 'neg': return M + show(n.x, 'neg');
      case 'pow': return show(n.x, 'base') + SUPTXT[n.e];
      case 'sqrt': return RAD0 + show(n.x) + RAD1;
      case 'grp': return n.g + show(n.x) + CIERRA[n.g];
      case 'bin':
        var b = n.b.k === 'pow' ? n.b.x : n.b;
        if (n.imp && (b.k === 'grp' || b.k === 'sqrt' || b.par || (n.b.k === 'pow' && b.k === 'num' && b.v < 0))) return show(n.a, n.a.k === 'bin' ? 'base' : 'izq') + show(n.b, 'der');
        return show(n.a, 'izq') + ' ' + n.op + ' ' + show(n.b, 'der');
    }
  }

  // ---------- resolver una operación por paso ----------
  function isNum(n) { return n.k === 'num'; }
  function N(v) { return { k: 'num', v: v }; }
  function apply(op, a, b) {
    if (op === '+') return a + b;
    if (op === M) return a - b;
    if (op === '·') return a * b;
    if (b === 0 || a % b !== 0) throw new Error('división no exacta');
    return a / b;
  }
  function limpia(n) { // grupos con un solo número y signos menos sobre números
    if (n.k === 'grp' && isNum(n.x)) return N(n.x.v);
    if (n.k === 'neg' && isNum(n.x)) return N(-n.x.v);
    return n;
  }
  // busca un nodo según la regla y lo reemplaza; devuelve el árbol nuevo o null
  function busca(n, regla) {
    var r = regla(n);
    if (r) return r;
    var hijos = n.k === 'bin' ? ['a', 'b'] : (n.x ? ['x'] : []);
    for (var i = 0; i < hijos.length; i++) {
      var h = busca(n[hijos[i]], regla);
      if (h) { var c = {}; for (var key in n) c[key] = n[key]; c[hijos[i]] = h; return limpia(c); }
    }
    return null;
  }
  function paso(n) {
    // 1) lo de adentro de un grupo o de una raíz, empezando por el primero
    var dentro = busca(n, function (m) {
      if ((m.k === 'grp' || m.k === 'sqrt') && !isNum(m.x)) { var r = paso(m.x); var c = {}; for (var key in m) c[key] = m[key]; c.x = r; return limpia(c); }
      return null;
    });
    if (dentro) return dentro;
    // 2) potencias y raíces
    var pot = busca(n, function (m) {
      if (m.k === 'pow' && isNum(m.x)) return N(Math.pow(m.x.v, m.e));
      if (m.k === 'sqrt' && isNum(m.x)) { var s = Math.round(Math.sqrt(m.x.v)); if (m.x.v < 0 || s * s !== m.x.v) throw new Error('raíz no exacta'); return N(s); }
      return null;
    });
    if (pot) return limpia(pot);
    // 3) multiplicaciones y divisiones, 4) sumas y restas (de izquierda a derecha)
    var ops = [['·', '÷'], ['+', M]];
    for (var i = 0; i < 2; i++) {
      var r = busca(n, function (m) { return m.k === 'bin' && ops[i].indexOf(m.op) >= 0 && isNum(m.a) && isNum(m.b) ? N(apply(m.op, m.a.v, m.b.v)) : null; });
      if (r) return limpia(r);
    }
    throw new Error('no hay paso');
  }
  function resolver(n, max) { // devuelve { v, pasos: [texto…], mayor }
    var pasos = [], mayor = 0;
    function mide(m) { if (m.k === 'num') mayor = Math.max(mayor, Math.abs(m.v)); ['a', 'b', 'x'].forEach(function (k) { if (m[k]) mide(m[k]); }); }
    n = limpia(n);
    while (!isNum(n)) { n = paso(n); mide(n); pasos.push(show(n)); if (pasos.length > 40) throw new Error('demasiados pasos'); }
    return { v: n.v, pasos: pasos, mayor: mayor };
  }
  function procedimiento(r) {
    return r.pasos.map(function (t, i) { return '= ' + (i === r.pasos.length - 1 ? '<strong>' + t + '</strong>' : t); }).join('<br>');
  }

  // ---------- ejercicios nuevos con la misma forma ----------
  function rng(seed) {
    var s = seed | 0;
    return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function nuevoNumero(v, enRaiz, rnd) {
    function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
    if (enRaiz) { var r = ri(1, 13); return r * r; }
    var a = Math.abs(v), w;
    if (a <= 10) w = ri(a === 1 ? 1 : 2, 10); else if (a <= 20) w = ri(2, 20); else w = ri(Math.max(2, Math.round(a * 0.5)), Math.round(a * 1.5));
    return v < 0 ? -w : w;
  }
  function variar(n, rnd) { // copia del árbol con otros números (los exponentes no cambian)
    var c = {}; for (var k in n) c[k] = n[k];
    if (n.k === 'num') { c.v = nuevoNumero(n.v, n.enRaiz, rnd); return c; }
    if (n.k === 'sqrt' && n.x.k === 'num') { c.x = { k: 'num', v: nuevoNumero(n.x.v, true, rnd) }; return c; }
    ['a', 'b', 'x'].forEach(function (key) { if (n[key]) c[key] = variar(n[key], rnd); });
    return c;
  }
  function ampliar(BANCO, veces, semilla, opciones) {
    opciones = opciones || {};
    var rnd = rng(semilla || 1), visto = {}, salida = [];
    BANCO.forEach(function (e) { visto[e[0]] = 1; });
    BANCO.forEach(function (e) {
      salida.push(e);
      var arbol = parse(e[0]), original = resolver(arbol), limite = Math.max(opciones.limite || 0, original.mayor, 60);
      for (var j = 1; j < veces; j++) {
        for (var intento = 0; intento < 5000; intento++) {
          var a = variar(arbol, rnd), texto = show(a), r;
          if (visto[texto]) continue;
          try { r = resolver(a); } catch (err) { continue; }
          if (r.mayor > limite || (r.v === 0 && original.v !== 0)) continue;
          visto[texto] = 1;
          salida.push([texto, r.v, procedimiento(r), e[3]]);
          break;
        }
      }
    });
    return salida;
  }

  window.JerarquiaPasos = { parse: parse, show: show, resolver: resolver, procedimiento: procedimiento, ampliar: ampliar };
})();
