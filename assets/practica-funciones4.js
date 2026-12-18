/* Ayudas comunes para las prácticas de Matemáticas 4 (operaciones, composición, trigonométricas,
   exponenciales y logarítmicas). Se usa junto con practica-tarjetas.js (Practica) y grafica-funcion.js (GF).
   P4.banco(semilla, [[tipo, cuántos, crea(i, R)], …])  → banco siempre igual (R: azar con semilla)
   P4.poli([a, b, c])  → «3x² − 2x + 1» (coeficientes de mayor a menor grado)
   P4.caja(k, etiqueta), P4.cajaFrac(k, etiqueta), P4.fila(texto, cajas), P4.leeNum(ctx, k), P4.leeFrac(ctx, k)
   P4.califica([[bien, 'nombre', 'mensaje'], …])  → resultado para Practica.setup */
(function () {
  var M = '−', h = Practica.h;
  function num(v) { return GF.num(v); }
  function sup(k) { return k === 1 ? '' : h.sup(k); }
  // polinomio con coeficientes enteros de mayor a menor grado; v = variable (o expresión entre paréntesis)
  function poli(cs, v) {
    v = v || 'x';
    var g = cs.length - 1, s = '';
    cs.forEach(function (c, i) {
      var e = g - i; if (c === 0) return;
      var a = Math.abs(c), body = e === 0 ? '' + a : (a === 1 ? '' : a) + v + sup(e);
      s += s ? (c < 0 ? ' ' + M + ' ' : ' + ') + body : (c < 0 ? M : '') + body;
    });
    return s || '0';
  }
  function par(v) { return v < 0 ? '(' + num(v) + ')' : num(v); }
  function rnd(s) {
    return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function banco(semilla, tipos) {
    var r = rnd(semilla), R = {
      r: r,
      entre: function (a, b) { return a + Math.floor(r() * (b - a + 1)); },
      noCero: function (a, b) { var z; do { z = R.entre(a, b); } while (z === 0); return z; },
      de: function (l) { return l[Math.floor(r() * l.length)]; }
    };
    var B = [], vistos = {};
    tipos.forEach(function (t) {
      var i = 0, tope = 0;
      while (i < t[1] && tope++ < 200000) {
        var e = t[2](i, R); if (!e) continue;
        var k = t[0] + JSON.stringify(e);
        if (vistos[k]) continue;
        vistos[k] = 1; e.tipo = t[0]; B.push(e); i++;
      }
    });
    return B;
  }
  function leeTxt(s) { var t = String(s).replace(/[−–—]/g, '-').replace(/[\s$]/g, ''); return /^-?\d+(\.\d+)?$/.test(t) ? +t : null; }
  function caja(k, label, ancho) { return h.inputHTML(k, label, 'max-width:' + (ancho || '7rem') + ';'); }
  function cajaFrac(k, label) {
    return '<span class="frac frac-in"><span class="num">' + h.inputHTML(k + 'n', label + ', numerador') + '</span><span class="den">' +
      h.inputHTML(k + 'd', label + ', denominador (si es entero, déjalo vacío)', '', 'placeholder="1" ') + '</span></span>';
  }
  function fila(eti, cajas) { return '<div class="practice-row" style="margin-top:0.4rem; flex-wrap:wrap;"><span class="eq">' + eti + '</span>' + cajas + '</div>'; }
  function leeNum(ctx, k) { var s = ctx.inp[k].value.trim(); return s ? leeTxt(s) : null; }
  function leeFrac(ctx, k) {
    var sn = ctx.inp[k + 'n'].value.trim(), sd = ctx.inp[k + 'd'].value.trim();
    if (!sn) return null;
    var n = leeTxt(sn), d = sd ? leeTxt(sd) : 1;
    return n === null || d === null || d === 0 ? null : n / d;
  }
  function igual(u, v) { return u !== null && Math.abs(u - v) < 0.0005; }
  function califica(lista) {
    var wrong = [], msgs = [];
    lista.forEach(function (c) { if (!c[0]) { wrong.push(c[1]); if (c[2]) msgs.push('<strong>' + c[1] + ':</strong> ' + c[2]); } });
    return { wrong: wrong, msgs: msgs, total: lista.length };
  }
  var FALTA = { msg: 'Contesta todas las casillas con números (o elige una opción) antes de comprobar.' };
  function falta(vals) { return vals.some(function (v) { return v === null || v === undefined; }); }
  function calc(l) { return l.join('<br>'); }
  function H(t) { return '<strong>' + t + '</strong>'; }

  window.P4 = { poli: poli, par: par, num: num, banco: banco, caja: caja, cajaFrac: cajaFrac, fila: fila, leeNum: leeNum, leeFrac: leeFrac,
    igual: igual, califica: califica, FALTA: FALTA, falta: falta, calc: calc, H: H, M: M };
})();
