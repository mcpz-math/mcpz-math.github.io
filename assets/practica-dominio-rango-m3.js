// Dominio y rango de la función constante y de la función lineal (Matemáticas 3, Tema 4).
// Uso en la página (después de dominio-rango.js y practica-tarjetas.js):
//   DRM3.practica({ id: 'drc', anchor: 'id-del-titulo', tipo: 'constante' });   // o tipo: 'lineal'
// Banco de 300 ejercicios con semilla fija (siempre los mismos), de lo más sencillo a los problemas; salen 10 al azar.
(function () {
  var M = '−', INF = Infinity, V = [-7, 7, -7, 7], LIM = 6.6, E = DR.E, T = DR.T;

  // ---- escritura ----
  function num(v) { return DR.num(v); }
  function par(v) { return v < 0 ? '(' + num(v) + ')' : num(v); }
  function mas(b) { return b === 0 ? '' : (b > 0 ? ' + ' : ' ' + M + ' ') + Math.abs(b); }
  function coef(m) { return m === 1 ? '' : m === -1 ? M : num(m); }
  function expr(m, b) { return m === 0 ? num(b) : coef(m) + 'x' + mas(b); }
  function pila(n, d) { return '<span class="frac frac-inline"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function calc(l) { return l.join('<br>'); }
  function signo(v) { return v > 0 ? 1 : -1; }

  // ---- la gráfica de y = mx + b de x1 a x2 (null: sigue sin fin); marcas 'c' punto relleno, 'o' punto hueco ----
  function grafica(m, b, x1, ma, x2, mb) {
    function flecha(dir) {
      var x = dir * LIM;
      if (m) { var xs = (dir * signo(m) * LIM - b) / m; x = dir > 0 ? Math.min(LIM, xs) : Math.max(-LIM, xs); }
      return E(x, m * x + b, 'f', dir * INF, m ? dir * signo(m) * INF : b);
    }
    var a = x1 === null ? flecha(-1) : E(x1, m * x1 + b, ma);
    var c = x2 === null ? flecha(1) : E(x2, m * x2 + b, mb);
    return { v: V, t: [T(a, c)], nombre: m ? 'Gráfica de una función lineal' : 'Gráfica de una función constante' };
  }
  function seVe(e) { var p = [e.x1, e.x2].filter(function (x) { return x !== null; }); return p.every(function (x) { return Math.abs(x) <= 6 && Math.abs(e.m * x + e.b) <= 6; }) && (e.m !== 0 || Math.abs(e.b) <= 6); }

  // la restricción escrita con desigualdades: −2 ≤ x < 5, x ≥ 1, x < 3
  function desig(e) {
    var r = function (m) { return m === 'c' ? ' ≤ ' : ' < '; };
    if (e.x1 !== null && e.x2 !== null) return num(e.x1) + r(e.ma) + 'x' + r(e.mb) + num(e.x2);
    if (e.x1 !== null) return 'x' + (e.ma === 'c' ? ' ≥ ' : ' > ') + num(e.x1);
    return 'x' + r(e.mb) + num(e.x2);
  }

  // ---- el banco ----
  function banco(tipo) {
    var semilla = tipo === 'lineal' ? 47 : 23;
    function azar(n) { semilla = (semilla * 16807) % 2147483647; return semilla % n; }
    function entre(a, b) { return a + azar(b - a + 1); }
    function noCero(a, b) { var z; do { z = entre(a, b); } while (z === 0); return z; }
    function marca() { return azar(2) ? 'c' : 'o'; }
    function pend() { return noCero(-3, 3); }
    var BANK = [], vistos = {};
    function llena(clase, cuantos, crea) {
      var i = 0, tope = 0;
      while (i < cuantos && tope++ < 200000) {
        var e = crea(i), k = clase + JSON.stringify(e);
        if (!e || vistos[k]) continue;
        vistos[k] = 1; e.clase = clase; BANK.push(e); i++;
      }
    }
    // un tramo de recta con x1 < x2 que quede dentro de la cuadrícula
    function segmento(m) {
      var x1 = entre(-6, 3), x2 = entre(x1 + 2, 6), y1 = entre(-6, 6), b = y1 - m * x1;
      if (Math.abs(m * x2 + b) > 6) return null;
      return { m: m, b: b, x1: x1, ma: marca(), x2: x2, mb: marca() };
    }
    function rayo(m) {
      var x0 = entre(-4, 4), y0 = entre(-4, 4), e = { m: m, b: y0 - m * x0, x1: null, ma: '', x2: null, mb: '' };
      if (azar(2)) { e.x1 = x0; e.ma = marca(); } else { e.x2 = x0; e.mb = marca(); }
      return e;
    }
    if (tipo === 'constante') {
      llena('expr', 40, function () { return { m: 0, b: entre(-20, 20), x1: null, ma: '', x2: null, mb: '' }; });
      llena('recta', 13, function () { return { m: 0, b: entre(-6, 6), x1: null, ma: '', x2: null, mb: '' }; });
      llena('rayo', 70, function () { return rayo(0); });
      llena('segmento', 80, function () { return segmento(0); });
      llena('restringida', 67, function (i) { return i % 3 === 0 ? rayo(0) : segmento(0); });
      llena('problema', 30, function (i) {
        return i % 2 ? { cual: 'estac', c: 5 * entre(4, 12), h: entre(2, 8) } : { cual: 'internet', c: 50 * entre(3, 8), g: 5 * entre(1, 6) };
      });
    } else {
      llena('expr', 40, function () { return { m: noCero(-5, 5), b: entre(-6, 6), x1: null, ma: '', x2: null, mb: '' }; });
      llena('recta', 30, function () { return { m: pend(), b: entre(-4, 4), x1: null, ma: '', x2: null, mb: '' }; });
      llena('rayo', 70, function () { return rayo(pend()); });
      llena('segmento', 80, function () { return segmento(pend()); });
      llena('restringida', 50, function (i) { var m = noCero(-4, 4); return i % 3 === 0 ? rayo(m) : segmento(m); });
      llena('problema', 30, function (i) {
        return i % 2 ? { cual: 'taxi', a: entre(8, 15), b: 5 * entre(2, 8), k: entre(5, 20) } : { cual: 'tinaco', r: 10 * entre(2, 5), h: entre(4, 12) };
      });
    }
    return BANK;
  }

  // ---- los problemas: texto, intervalos y solución ----
  function problema(e) {
    var I = function (a, ac, b, bc) { return { a: a, ac: ac, b: b, bc: bc }; };
    if (e.cual === 'estac') return {
      texto: 'Un estacionamiento cobra una tarifa fija de $' + e.c + ' por cualquier estancia de más de 0 horas y hasta ' + e.h + ' horas. Sea f(x) lo que se paga por x horas.',
      D: [I(0, false, e.h, true)], R: [I(e.c, true, e.c, true)],
      sol: ['x: horas que se queda el auto', 'Más de 0 y hasta ' + e.h + ': 0 &lt; x ≤ ' + e.h, '<strong>Dom = (0, ' + e.h + ']</strong>', 'Siempre se paga lo mismo: f(x) = ' + e.c, '<strong>Ran = {' + e.c + '}</strong>']
    };
    if (e.cual === 'internet') return {
      texto: 'Un plan de internet cuesta $' + e.c + ' al mes, sin importar cuántos GB se usen, de 0 a ' + e.g + ' GB. Sea f(x) el costo al usar x GB.',
      D: [I(0, true, e.g, true)], R: [I(e.c, true, e.c, true)],
      sol: ['x: GB que se usan en el mes', 'De 0 a ' + e.g + ': 0 ≤ x ≤ ' + e.g, '<strong>Dom = [0, ' + e.g + ']</strong>', 'Siempre se paga lo mismo: f(x) = ' + e.c, '<strong>Ran = {' + e.c + '}</strong>']
    };
    if (e.cual === 'taxi') {
      var tot = e.a * e.k + e.b;
      return {
        texto: 'Un taxi cobra $' + e.b + ' al subir y $' + e.a + ' por cada kilómetro, y sólo hace viajes de 0 a ' + e.k + ' km. Sea f(x) lo que se paga por x km.',
        D: [I(0, true, e.k, true)], R: [I(e.b, true, tot, true)],
        sol: ['x: kilómetros recorridos', 'f(x) = ' + e.a + 'x + ' + e.b, 'De 0 a ' + e.k + ' km: 0 ≤ x ≤ ' + e.k, '<strong>Dom = [0, ' + e.k + ']</strong>',
          'El menor pago es con x = 0:', 'f(0) = ' + e.a + '(0) + ' + e.b, 'f(0) = ' + e.b,
          'El mayor pago es con x = ' + e.k + ':', 'f(' + e.k + ') = ' + e.a + '(' + e.k + ') + ' + e.b, 'f(' + e.k + ') = ' + (e.a * e.k) + ' + ' + e.b, 'f(' + e.k + ') = ' + tot,
          '<strong>Ran = [' + e.b + ', ' + tot + ']</strong>']
      };
    }
    var L = e.r * e.h;
    return {
      texto: 'Un tinaco tiene ' + L + ' litros de agua y se vacía a razón de ' + e.r + ' litros por hora hasta quedar vacío. Sea f(x) los litros que quedan después de x horas.',
      D: [I(0, true, e.h, true)], R: [I(0, true, L, true)],
      sol: ['x: horas desde que empieza a vaciarse', 'f(x) = ' + L + ' − ' + e.r + 'x', 'Se vacía cuando f(x) = 0:', L + ' − ' + e.r + 'x = 0', M + e.r + 'x = ' + M + L, 'x = ' + pila(M + L, M + e.r), 'x = ' + e.h,
        'Las horas van de 0 a ' + e.h + ':', '<strong>Dom = [0, ' + e.h + ']</strong>',
        'Al principio, f(0) = ' + L + ' litros', 'Al final, f(' + e.h + ') = 0 litros', '<strong>Ran = [0, ' + L + ']</strong>']
    };
  }

  // ---- explicación de una gráfica o una expresión ----
  function extremo(p, derecha) {
    if (p.m === 'f') return (derecha ? 'Hacia la derecha' : 'Hacia la izquierda') + ' la flecha indica que sigue sin fin.';
    return (derecha ? 'Termina' : 'Empieza') + ' en (' + num(p.x) + ', ' + num(p.y) + ') con punto ' + (p.m === 'c' ? 'relleno: sí se incluye.' : 'hueco: no se incluye.');
  }
  function evalua(e, x) {
    var y = e.m * x + e.b, f = 'f(' + num(x) + ') = ', prod = e.m === 1 ? par(x) : e.m === -1 ? M + '(' + num(x) + ')' : num(e.m) + '(' + num(x) + ')';
    var l = [f + prod + mas(e.b)], medio = f + num(e.m * x) + mas(e.b);
    if (e.b !== 0 && medio !== l[0]) l.push(medio);
    l.push(f + num(y));
    return l;
  }
  function solucion(e, g) {
    var D = DR.texto(DR.dominio(g)), R = DR.texto(DR.rango(g)), t = g.t[0], l = [];
    var dib = seVe(e) ? DR.dibujo(g, { dom: true, ran: true }) + '<br>' : '';
    if (e.clase === 'expr') {
      l.push('No hay ningún número que no se pueda sustituir en x.', '<strong>Dom = ' + D + '</strong>');
      if (e.m === 0) l.push('Para cualquier x, f(x) vale ' + num(e.b) + ': la función sólo toma ese valor.');
      else l.push('Como m = ' + num(e.m) + ' no es 0, la recta ' + (e.m > 0 ? 'sube' : 'baja') + ' sin fin y pasa por todas las alturas.');
      l.push('<strong>Ran = ' + R + '</strong>');
    } else if (e.clase === 'restringida') {
      l.push('La condición ' + desig(e) + ' es el dominio:', '<strong>Dom = ' + D + '</strong>');
      if (e.m === 0) l.push('En todo el dominio f(x) vale ' + num(e.b) + '.');
      else {
        [[e.x1, e.ma], [e.x2, e.mb]].forEach(function (p) {
          if (p[0] === null) return;
          l = l.concat(evalua(e, p[0]));
          if (p[1] === 'o') l.push('(x = ' + num(p[0]) + ' no se incluye, así que ' + num(e.m * p[0] + e.b) + ' tampoco)');
        });
        if (e.x1 === null || e.x2 === null) l.push('Como m ' + (e.m > 0 ? '&gt;' : '&lt;') + ' 0, ' + (e.x2 === null ? 'al crecer x' : 'al disminuir x') + ' la función ' + ((e.m > 0) === (e.x2 === null) ? 'crece' : 'decrece') + ' sin fin.');
        else if (e.m < 0) l.push('Como m &lt; 0, la función decrece: el valor menor está a la derecha.');
      }
      l.push('<strong>Ran = ' + R + '</strong>');
    } else {
      l.push(extremo(t.a, false), extremo(t.b, true), 'Sombra verde sobre el eje x:', '<strong>Dom = ' + D + '</strong>');
      l.push(e.m === 0 ? 'Todos sus puntos están a la altura y = ' + num(e.b) + '.' : 'Sombra naranja sobre el eje y:', '<strong>Ran = ' + R + '</strong>');
    }
    return dib + calc(l);
  }

  // ---- la práctica ----
  function practica(cfg) {
    var h = Practica.h, BANK = banco(cfg.tipo);
    Practica.setup({
      id: cfg.id, bank: BANK, anchor: cfg.anchor,
      pick: function (b) {   // de cada clase salen algunos, de lo más sencillo a los problemas
        var out = [];
        [['expr', 1], ['recta', 1], ['rayo', 2], ['segmento', 2], ['restringida', 2], ['problema', 2]].forEach(function (c) {
          var l = b.filter(function (e) { return e.clase === c[0]; });
          for (var j = 0; j < c[1]; j++) out.push(l.splice(Math.floor(Math.random() * l.length), 1)[0]);
        });
        return out;
      },
      card: function (e, n) {
        var head, arriba = '', D, R, sol, constante = cfg.tipo === 'constante';
        if (e.clase === 'problema') {
          var p = problema(e);
          head = p.texto + ' Escribe el dominio y el rango.';
          D = DR.unir(p.D); R = DR.unir(p.R); sol = calc(p.sol);
        } else {
          var g = grafica(e.m, e.b, e.x1, e.ma, e.x2, e.mb);
          D = DR.dominio(g); R = DR.rango(g); sol = solucion(e, g);
          if (e.clase === 'expr') head = 'f(x) = ' + expr(e.m, e.b);
          else if (e.clase === 'restringida') head = 'f(x) = ' + expr(e.m, e.b) + ', con ' + desig(e);
          else { head = 'Escribe el dominio y el rango de la gráfica'; arriba = '<div style="text-align:center;">' + DR.dibujo(g) + '</div>'; }
        }
        var body = arriba +
          '<div class="practice-row"><span class="eq">Dom =</span>' + h.inputHTML('d', 'Dominio, ejercicio ' + n) + '</div>' +
          '<div class="practice-row" style="margin-top:0.4rem;"><span class="eq">Ran =</span>' + h.inputHTML('r', 'Rango, ejercicio ' + n) + '</div>' +
          h.keysHTML(['[', ']', '(', ')', '{', '}', ',', '−', '∞', 'ℝ'], 'd,r');
        return {
          head: head, body: body, sol: sol,
          check: function (ctx) {
            var d = DR.leer(ctx.inp.d.value), r = DR.leer(ctx.inp.r.value), wrong = [], msgs = [];
            if (d.error) return { msg: '<strong>Dominio:</strong> ' + d.error };
            if (r.error) return { msg: '<strong>Rango:</strong> ' + r.error };
            [['Dominio', d.l, D, R], ['Rango', r.l, R, D]].forEach(function (c) {
              if (DR.iguales(c[1], c[2])) return;
              wrong.push(c[0]);
              var dice;
              if (DR.mismosNumeros(c[1], c[2])) dice = 'los números están bien; revisa los corchetes y paréntesis: [ ] si el extremo se incluye (punto relleno, ≤ o ≥) y ( ) si no se incluye (punto hueco, &lt; o &gt;, o ∞).';
              else if (c[0] === 'Rango' && constante) dice = 'una función constante sólo toma un valor, así que el rango es un solo número entre llaves: {' + num(R[0].a) + '}.';
              else if (DR.iguales(c[1], c[3])) dice = 'parece que cambiaste el dominio por el rango. El dominio son los valores de x y el rango los valores de y.';
              else if (c[0] === 'Dominio') dice = e.clase === 'problema' ? 'fíjate qué valores puede tomar x según la situación.' : e.clase === 'restringida' ? 'el dominio es la condición que acompaña a la función, escrita como intervalo.' : e.clase === 'expr' ? 'a una función lineal o constante se le puede dar cualquier valor de x.' : 'recorre la gráfica de izquierda a derecha y anota en qué valores de x hay gráfica.';
              else dice = e.clase === 'restringida' || e.clase === 'problema' ? 'evalúa la función en los extremos del dominio: esos valores son los extremos del rango.' : e.clase === 'expr' ? 'si m no es 0, la recta pasa por todas las alturas.' : 'recorre la gráfica de abajo hacia arriba y anota en qué valores de y hay gráfica.';
              msgs.push('<strong>' + c[0] + ':</strong> ' + dice);
            });
            return { wrong: wrong, msgs: msgs, total: 2 };
          }
        };
      }
    });
  }

  window.DRM3 = { practica: practica };
})();
