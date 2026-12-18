/* Matemáticas 3 · Tema 4 · Definición de función: ¿función o relación?
   Ejercicios con revisión automática (usa assets/practica-tarjetas.js).
   Cada juego de 10 trae: 2 de pares ordenados, 2 de tablas, 2 de diagramas sagitales, 2 de gráficas
   (prueba de la recta vertical), 1 situación y 1 expresión algebraica.
   En pares, tablas y diagramas, si es relación, el alumno escribe además el elemento que tiene más de una imagen.
   Uso: practicaFuncionRelacion({ id: 'fr', anchor: 'ejercicios-funcion-relacion' }) */
(function () {
  var M = '−';
  function sg(n) { return n < 0 ? M + Math.abs(n) : '' + n; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = ri(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function range(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  function norm(s) { return String(s).replace(/[−–—]/g, '-').replace(/\s+/g, '').toLowerCase(); }
  var MONO = "font-family:'IBM Plex Mono',monospace;";
  var NOM = { F: 'función', R: 'relación' };

  /* ---------- Pares ordenados y tablas ---------- */
  function datos(k, rel) {
    var n = ri(4, 5), xs = shuffle(range(-6, 10)).slice(0, n), pairs = [], q = { k: k, ans: rel ? 'R' : 'F' };
    xs.forEach(function (x) { pairs.push([x, ri(-5, 12)]); });
    if (!rel && Math.random() < 0.6) { // dos valores de x que llegan al mismo y (sí es función)
      pairs[1][1] = pairs[0][1]; q.mismoY = [pairs[0][0], pairs[1][0], pairs[0][1]];
    }
    if (rel) {
      var p = pairs[ri(0, n - 1)], y2;
      do { y2 = ri(-5, 12); } while (y2 === p[1]);
      pairs.push([p[0], y2]); q.rep = p[0]; q.ys = [p[1], y2];
    }
    q.pairs = shuffle(pairs);
    return q;
  }
  var LETRAS = 'ABCDEFGHKLMNPRST';
  function setTxt(q) {
    return q.letra + ' = {' + q.pairs.map(function (p) { return '(' + sg(p[0]) + ', ' + sg(p[1]) + ')'; }).join(', ') + '}';
  }
  function tablaHTML(q) {
    return '<div class="fr-tabla-wrap"><table class="fr-tabla"><tr><th>x</th>' + q.pairs.map(function (p) { return '<td>' + sg(p[0]) + '</td>'; }).join('') +
      '</tr><tr><th>y</th>' + q.pairs.map(function (p) { return '<td>' + sg(p[1]) + '</td>'; }).join('') + '</tr></table></div>';
  }
  function solDatos(q) {
    var L = [], dom = q.pairs.map(function (p) { return sg(p[0]); });
    var donde = q.k === 'par' ? 'como primer elemento de un par' : 'en el renglón de x';
    L.push('Revisamos los valores de x: ' + dom.join(', ') + '.');
    if (q.ans === 'R') {
      L.push('El ' + sg(q.rep) + ' aparece dos veces ' + donde + '.');
      L.push('Al ' + sg(q.rep) + ' le tocan dos valores de y: ' + sg(q.ys[0]) + ' y ' + sg(q.ys[1]) + '.');
      L.push('<strong>Es una relación</strong> (el valor de x con dos imágenes es ' + sg(q.rep) + ').');
    } else {
      L.push('Ningún valor de x se repite: a cada x le toca un solo valor de y.');
      if (q.mismoY) L.push('Que el ' + sg(q.mismoY[0]) + ' y el ' + sg(q.mismoY[1]) + ' lleguen los dos al ' + sg(q.mismoY[2]) + ' no importa: dos valores de x sí pueden tener la misma imagen.');
      L.push('<strong>Es una función.</strong>');
    }
    return L.join('<br>');
  }

  /* ---------- Diagramas sagitales ---------- */
  function sagital(rel) {
    var n = ri(3, 4), m = ri(3, 4), fl = [], q = { k: 'sag', ans: rel ? 'R' : 'F', n: n, m: m };
    for (var i = 0; i < n; i++) fl.push([i, ri(0, m - 1)]);
    if (rel) {
      var k = ri(0, n - 1), j;
      do { j = ri(0, m - 1); } while (j === fl[k][1]);
      fl.push([k, j]); q.repI = k; q.rep = 'abcd'.charAt(k); q.dest = [fl[k][1] + 1, j + 1];
    }
    q.fl = fl;
    var llegan = {}; fl.forEach(function (f) { llegan[f[1]] = (llegan[f[1]] || 0) + 1; });
    for (var d in llegan) if (llegan[d] > 1) q.comun = +d + 1;
    return q;
  }
  var sid = 0;
  function sagSVG(q, marcar) {
    var id = 'frs' + (++sid), Y = function (i, t) { return 75 + (i - (t - 1) / 2) * 28; }, s = '';
    s += '<svg viewBox="0 0 240 150" width="240" height="150" role="img" aria-label="Diagrama sagital">' +
      '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#3f6b4a"/></marker>' +
      '<marker id="' + id + 'r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#b5452f"/></marker></defs>' +
      '<ellipse cx="70" cy="75" rx="36" ry="62" fill="none" stroke="#3f6b4a" stroke-width="2"/><ellipse cx="170" cy="75" rx="36" ry="62" fill="none" stroke="#3f6b4a" stroke-width="2"/>';
    var tx = 'font-family="IBM Plex Mono, monospace" font-size="14" fill="#14301f"';
    for (var i = 0; i < q.n; i++) s += '<text x="64" y="' + (Y(i, q.n) + 5) + '" ' + tx + (marcar && i === q.repI ? ' font-weight="700" style="fill:#b5452f"' : '') + '>' + 'abcd'.charAt(i) + '</text>';
    for (var j = 0; j < q.m; j++) s += '<text x="166" y="' + (Y(j, q.m) + 5) + '" ' + tx + '>' + (j + 1) + '</text>';
    q.fl.forEach(function (f) {
      var r = marcar && f[0] === q.repI;
      s += '<line x1="76" y1="' + Y(f[0], q.n) + '" x2="158" y2="' + Y(f[1], q.m) + '" stroke="' + (r ? '#b5452f' : '#3f6b4a') + '" stroke-width="' + (r ? 2.4 : 1.6) + '" marker-end="url(#' + id + (r ? 'r' : '') + ')"/>';
    });
    return s + '</svg>';
  }
  function solSag(q) {
    var L = [];
    L.push('Contamos las flechas que <strong>salen</strong> de cada elemento del dominio.');
    if (q.ans === 'R') {
      L.push('Del elemento ' + q.rep + ' salen dos flechas: al ' + q.dest[0] + ' y al ' + q.dest[1] + ' (en rojo).');
      L.push('<strong>Es una relación</strong> (el elemento con dos imágenes es ' + q.rep + ').');
      return '<div class="fr-fig">' + sagSVG(q, true) + '</div>' + L.join('<br>');
    }
    L.push('De cada elemento del dominio sale una sola flecha.');
    if (q.comun) L.push('Que al ' + q.comun + ' lleguen varias flechas no importa: lo que no se permite es que <strong>salgan</strong> dos del mismo elemento.');
    L.push('<strong>Es una función.</strong>');
    return L.join('<br>');
  }

  /* ---------- Gráficas: prueba de la recta vertical ---------- */
  function fx(f, a, b) { var p = []; for (var i = 0; i <= 80; i++) { var x = a + (b - a) * i / 80; p.push([x, f(x)]); } return p; }
  function fy(g, a, b) { var p = []; for (var i = 0; i <= 80; i++) { var y = a + (b - a) * i / 80; p.push([g(y), y]); } return p; }
  function elipse(h, k, a, b) { var p = []; for (var i = 0; i <= 120; i++) { var t = 2 * Math.PI * i / 120; p.push([h + a * Math.cos(t), k + b * Math.sin(t)]); } return p; }
  var GRAF = [
    { ans: 'F', p: [fx(function (x) { return x / 2 + 1; }, -5, 5)], t: [-3, 2] },
    { ans: 'F', p: [fx(function () { return 2; }, -5, 5)], t: [-3, 2] },
    { ans: 'R', p: [[[3, -4], [3, 4]]], v: 3 },
    { ans: 'F', p: [fx(function (x) { return x * x / 2 - 3; }, -3.7, 3.7)], t: [-2, 1] },
    { ans: 'F', p: [fx(function (x) { return -x * x / 2 + 3; }, -3.7, 3.7)], t: [-1, 2] },
    { ans: 'R', p: [fy(function (y) { return y * y / 2 - 2; }, -3.6, 3.6)], t: [0] },
    { ans: 'R', p: [elipse(0, 0, 3, 3)], t: [1] },
    { ans: 'R', p: [elipse(0, 0, 4, 2)], t: [-2] },
    { ans: 'F', p: [fx(function (x) { return Math.abs(x) - 2; }, -5, 5)], t: [-3, 1] },
    { ans: 'F', p: [fx(function (x) { return x * x * x / 8; }, -3.2, 3.2)], t: [-2, 1] },
    { ans: 'F', p: [fx(function (x) { return Math.sqrt(Math.max(0, 9 - x * x)); }, -3, 3)], t: [-2, 1] },
    { ans: 'R', p: [fy(function (y) { return Math.sqrt(Math.max(0, 9 - y * y)); }, -3, 3)], t: [1.5] },
    { ans: 'R', p: [fy(function (y) { return Math.sqrt(4 + y * y); }, -3.8, 3.8), fy(function (y) { return -Math.sqrt(4 + y * y); }, -3.8, 3.8)], t: [3] },
    { ans: 'F', p: [fx(function (x) { return 2 / x; }, 0.5, 5), fx(function (x) { return 2 / x; }, -5, -0.5)], t: [-2, 1] },
    { ans: 'R', p: [fx(function (x) { return Math.sqrt(4 + x * x); }, -3.4, 3.4), fx(function (x) { return -Math.sqrt(4 + x * x); }, -3.4, 3.4)], t: [2] },
    { ans: 'R', p: [fy(function (y) { return y * y * y / 8 - y; }, -3.9, 3.9)], t: [0] },
    { ans: 'F', p: [fx(function (x) { return Math.sqrt(x + 4) - 2; }, -4, 5)], t: [-3, 2] },
    { ans: 'R', p: [elipse(1, 1, 2, 2)], t: [1] },
    { ans: 'F', p: [fx(function (x) { return 2 * Math.sin(x); }, -5, 5)], t: [-2, 1] },
    { ans: 'R', p: [fx(function (x) { return x; }, -4, 4), fx(function (x) { return -x; }, -4, 4)], t: [2] }
  ];
  function cortes(g, t) {
    var ys = [];
    g.p.forEach(function (pl) {
      for (var i = 0; i + 1 < pl.length; i++) {
        var a = pl[i], b = pl[i + 1];
        if (a[0] === b[0] || (a[0] - t) * (b[0] - t) > 0) continue;
        var y = a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]);
        if (!ys.some(function (z) { return Math.abs(z - y) < 0.08; })) ys.push(y);
      }
    });
    return ys;
  }
  var gid = 0;
  function graSVG(g, marcar) {
    var X = function (x) { return 100 + 20 * x; }, Y = function (y) { return 80 - 20 * y; }, id = 'frg' + (++gid), s = '';
    s += '<svg viewBox="0 0 200 160" width="200" height="160" role="img" aria-label="Gráfica"><g stroke="#e6e9e3" stroke-width="1">';
    for (var i = -5; i <= 5; i++) s += '<line x1="' + X(i) + '" y1="0" x2="' + X(i) + '" y2="160"/>';
    for (i = -4; i <= 4; i++) s += '<line x1="0" y1="' + Y(i) + '" x2="200" y2="' + Y(i) + '"/>';
    s += '</g><g stroke="#56604f" stroke-width="1.3"><line x1="0" y1="80" x2="200" y2="80"/><line x1="100" y1="0" x2="100" y2="160"/></g>' +
      '<g font-family="IBM Plex Mono, monospace" font-size="9" fill="#56604f"><text x="194" y="76" text-anchor="end">x</text><text x="104" y="10">y</text></g>' +
      '<defs><clipPath id="' + id + '"><rect x="0" y="0" width="200" height="160"/></clipPath></defs><g clip-path="url(#' + id + ')" fill="none" stroke="#14301f" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">';
    g.p.forEach(function (pl) { s += '<polyline points="' + pl.map(function (q) { return X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1); }).join(' ') + '"/>'; });
    s += '</g>';
    if (marcar) {
      if (g.v != null) s += '<line x1="' + X(g.v) + '" y1="0" x2="' + X(g.v) + '" y2="160" stroke="#b5452f" stroke-width="2" stroke-dasharray="6 4"/>';
      (g.t || []).forEach(function (t) {
        s += '<line x1="' + X(t) + '" y1="0" x2="' + X(t) + '" y2="160" stroke="#b5452f" stroke-width="1.6" stroke-dasharray="6 4"/>';
        cortes(g, t).forEach(function (y) { s += '<circle cx="' + X(t) + '" cy="' + Y(y).toFixed(1) + '" r="4" fill="#b5452f"/>'; });
      });
    }
    return s + '</svg>';
  }
  function solGra(g) {
    var L = [];
    L.push('Trazamos rectas verticales (en rojo) y contamos cuántas veces cortan la gráfica.');
    if (g.v != null) {
      L.push('La gráfica es la recta vertical x = ' + g.v + '. Al trazar la recta vertical x = ' + g.v + ' queda encima de ella: la corta en una infinidad de puntos.');
      L.push('Al ' + g.v + ' le tocan muchos valores de y.');
      L.push('<strong>Es una relación.</strong>');
    } else if (g.ans === 'R') {
      var t = g.t[0], n = cortes(g, t).length;
      L.push('La recta vertical x = ' + sg(t) + ' corta la gráfica en ' + n + ' puntos.');
      L.push('Al ' + sg(t) + ' le tocan ' + n + ' valores de y.');
      L.push('<strong>Es una relación</strong> (no pasa la prueba de la recta vertical).');
    } else {
      L.push('Las rectas x = ' + sg(g.t[0]) + ' y x = ' + sg(g.t[1]) + ' cortan la gráfica una sola vez cada una, y lo mismo pasa con cualquier otra recta vertical.');
      L.push('A cada x le toca un solo valor de y.');
      L.push('<strong>Es una función</strong> (pasa la prueba de la recta vertical).');
    }
    return '<div class="fr-fig">' + graSVG(g, true) + '</div>' + L.join('<br>');
  }

  /* ---------- Situaciones ---------- */
  // [entrada, salida, respuesta, explicación]
  var SIT = [
    ['Cada alumno del grupo', 'su fecha de nacimiento', 'F', 'Cada alumno nació en un solo día.'],
    ['Cada fecha del año', 'los alumnos del grupo que nacieron ese día', 'R', 'En una misma fecha pueden haber nacido dos o más alumnos.'],
    ['Los kilos de tortilla que compras ($24 el kilo)', 'lo que pagas', 'F', 'Para cada cantidad de kilos hay un solo precio: kilos × 24.'],
    ['Cada persona', 'sus hermanos', 'R', 'Una persona puede tener varios hermanos.'],
    ['Cada estado de la República Mexicana', 'su capital', 'F', 'Cada estado tiene una sola capital.'],
    ['Cada número', 'su cuadrado', 'F', 'Al elevar un número al cuadrado sale un solo resultado (por ejemplo 3 → 9).'],
    ['Cada número positivo', 'sus raíces cuadradas', 'R', 'El 9 tiene dos raíces cuadradas: 3 y −3.'],
    ['Cada auto', 'su número de placa', 'F', 'Cada auto tiene una sola placa.'],
    ['Cada alumno', 'las materias que cursa', 'R', 'Un alumno cursa varias materias.'],
    ['Los minutos que una llave está abierta (sale siempre la misma cantidad por minuto)', 'los litros de agua que salen', 'F', 'Para cada tiempo hay una sola cantidad de litros.'],
    ['Cada día del año', 'la temperatura máxima en la Ciudad de México', 'F', 'Cada día tiene una sola temperatura máxima.'],
    ['Cada temperatura máxima', 'los días del año que la tuvieron', 'R', 'Varios días pueden tener la misma temperatura máxima.'],
    ['Cada persona', 'su CURP', 'F', 'Cada persona tiene una sola CURP.'],
    ['Cada mamá', 'sus hijos', 'R', 'Una mamá puede tener varios hijos.'],
    ['Cada persona', 'su mamá biológica', 'F', 'Cada persona tiene una sola mamá biológica.'],
    ['Los kilómetros que recorre un taxi', 'lo que cobra', 'F', 'Para cada distancia el taxímetro marca un solo cobro.'],
    ['Cada código postal', 'las calles que abarca', 'R', 'Un código postal abarca varias calles.'],
    ['Cada maestro', 'los grupos a los que les da clase', 'R', 'Un maestro puede dar clase a varios grupos.']
  ];
  function solSit(q) {
    return ['Entrada: ' + q.e.toLowerCase() + '.', 'Salida: ' + q.s + '.', q.x,
      q.ans === 'F' ? 'A cada entrada le corresponde una sola salida.' : 'Hay entradas con más de una salida.',
      '<strong>Es una ' + NOM[q.ans] + '.</strong>'].join('<br>');
  }

  /* ---------- Expresiones algebraicas ---------- */
  // [expresión, respuesta, renglones de la solución]
  var EXP = [
    ['y = 3x − 5', 'F', ['Probamos con x = 2:', 'y = 3(2) − 5', 'y = 6 − 5', 'y = 1', 'Para cada x la operación da un solo resultado.']],
    ['y = x²', 'F', ['Probamos con x = −3:', 'y = (−3)²', 'y = 9', 'Para cada x sale un solo valor de y (aunque −3 y 3 den el mismo).']],
    ['y = −2x² + 1', 'F', ['Probamos con x = 2:', 'y = −2(2)² + 1', 'y = −2(4) + 1', 'y = −8 + 1', 'y = −7', 'Para cada x sale un solo valor de y.']],
    ['x² + y² = 16', 'R', ['Probamos con x = 0:', '0² + y² = 16', 'y² = 16', 'y = 4  o  y = −4', 'Al 0 le tocan dos valores de y.']],
    ['y² = x', 'R', ['Probamos con x = 4:', 'y² = 4', 'y = 2  o  y = −2', 'Al 4 le tocan dos valores de y.']],
    ['y = 7', 'F', ['Para cualquier x, y vale 7.', 'A cada x le toca un solo valor: el 7 (es la función constante).']],
    ['x = −2', 'R', ['Sólo se puede usar x = −2, y la y puede valer lo que sea.', 'Al −2 le tocan una infinidad de valores de y (es una recta vertical).']],
    ['y = |x|', 'F', ['Probamos con x = −5:', 'y = |−5|', 'y = 5', 'El valor absoluto da un solo resultado para cada x.']],
    ['x = y² + 1', 'R', ['Probamos con x = 5:', '5 = y² + 1', '4 = y²', 'y = 2  o  y = −2', 'Al 5 le tocan dos valores de y.']],
    ['y = x³', 'F', ['Probamos con x = −2:', 'y = (−2)³', 'y = −8', 'Para cada x sale un solo valor de y.']],
    ['x²/9 + y²/4 = 1', 'R', ['Probamos con x = 0:', '0 + y²/4 = 1', 'y² = 4', 'y = 2  o  y = −2', 'Al 0 le tocan dos valores de y (es una elipse).']],
    ['y = √x', 'F', ['Probamos con x = 9:', 'y = √9', 'y = 3', 'El símbolo √ indica sólo la raíz positiva: un solo valor de y.']],
    ['y² − x² = 1', 'R', ['Probamos con x = 0:', 'y² − 0 = 1', 'y² = 1', 'y = 1  o  y = −1', 'Al 0 le tocan dos valores de y.']],
    ['|y| = x', 'R', ['Probamos con x = 3:', '|y| = 3', 'y = 3  o  y = −3', 'Al 3 le tocan dos valores de y.']],
    ['y = (x − 1)² + 2', 'F', ['Probamos con x = 3:', 'y = (3 − 1)² + 2', 'y = 2² + 2', 'y = 4 + 2', 'y = 6', 'Para cada x sale un solo valor de y.']],
    ['x + y = 5', 'F', ['Despejamos y:', 'y = 5 − x', 'Para cada x la resta da un solo resultado.']],
    ['2x − y = 6', 'F', ['Despejamos y:', '−y = 6 − 2x', 'y = 2x − 6', 'Para cada x sale un solo valor de y.']],
    ['x = |y|', 'R', ['Probamos con x = 2:', '2 = |y|', 'y = 2  o  y = −2', 'Al 2 le tocan dos valores de y.']],
    ['y = 4 − x²', 'F', ['Probamos con x = 1:', 'y = 4 − 1²', 'y = 4 − 1', 'y = 3', 'Para cada x sale un solo valor de y.']],
    ['(x − 2)² + (y + 1)² = 9', 'R', ['Probamos con x = 2:', '0 + (y + 1)² = 9', 'y + 1 = 3  o  y + 1 = −3', 'y = 2  o  y = −4', 'Al 2 le tocan dos valores de y (es una circunferencia).']]
  ];

  /* ---------- Banco ---------- */
  function banco() {
    var B = [], i;
    // 80 de pares, 80 de tablas y 82 diagramas (con datos al azar) más las gráficas, situaciones y expresiones de arriba: 300
    for (i = 0; i < 80; i++) { var p = datos('par', i % 2 === 1); p.letra = LETRAS.charAt(i % LETRAS.length); B.push(p); }
    for (i = 0; i < 80; i++) B.push(datos('tab', i % 2 === 1));
    for (i = 0; i < 82; i++) B.push(sagital(i % 2 === 1));
    GRAF.forEach(function (g) { B.push({ k: 'gra', ans: g.ans, g: g }); });
    SIT.forEach(function (s) { B.push({ k: 'sit', e: s[0], s: s[1], ans: s[2], x: s[3] }); });
    EXP.forEach(function (e) { B.push({ k: 'exp', e: e[0], ans: e[1], L: e[2] }); });
    return B;
  }
  var CUANTOS = { par: 2, tab: 2, sag: 2, gra: 2, sit: 1, exp: 1 };

  function practicaFuncionRelacion(opt) {
    var h = Practica.h, BANK = banco();
    Practica.setup({
      id: opt.id, bank: BANK, anchor: opt.anchor,
      pick: function (B) {
        var out = [];
        ['par', 'tab', 'sag', 'gra', 'sit', 'exp'].forEach(function (k) {
          out = out.concat(shuffle(B.filter(function (e) { return e.k === k; })).slice(0, CUANTOS[k]));
        });
        return out;
      },
      card: function (q) {
        var head, body = '', sol, pide = null;
        if (q.k === 'par') { head = 'Pares ordenados'; body = '<div class="fr-set">' + setTxt(q) + '</div>'; sol = solDatos(q); pide = 'el valor de x'; }
        else if (q.k === 'tab') { head = 'Tabla de valores'; body = tablaHTML(q); sol = solDatos(q); pide = 'el valor de x'; }
        else if (q.k === 'sag') { head = 'Diagrama sagital'; body = '<div class="fr-fig">' + sagSVG(q, false) + '</div>'; sol = solSag(q); pide = 'el elemento del dominio'; }
        else if (q.k === 'gra') { head = 'Gráfica · prueba de la recta vertical'; body = '<div class="fr-fig">' + graSVG(q.g, false) + '</div>'; sol = solGra(q.g); }
        else if (q.k === 'sit') { head = 'Situación'; body = '<div class="fr-sit"><strong>Entrada:</strong> ' + q.e + '<br><strong>Salida:</strong> ' + q.s + '</div>'; sol = solSit(q); }
        else { head = 'Expresión algebraica'; body = '<div class="fr-set">' + q.e + '</div>'; sol = q.L.join('<br>') + '<br><strong>Es una ' + NOM[q.ans] + '.</strong>'; }
        body += '<div class="practice-ask">¿Es función o relación?</div>' + h.optsHTML('t', [['F', 'Función'], ['R', 'Relación']], false);
        if (pide) body += '<div class="practice-ask">Si es relación, escribe ' + pide + ' que tiene más de una imagen:</div>' +
          '<div class="practice-row">' + h.inputHTML('x', 'Si es relación, ' + pide + ' con más de una imagen', 'width:5rem;') + '</div>';
        var total = pide && q.ans === 'R' ? 2 : 1;
        return {
          head: '<span style="' + MONO + ' color:var(--forest);">' + head + '</span>', body: body, sol: sol,
          check: function (ctx) {
            var c = ctx.chosen.t, v = pide ? ctx.inp.x.value.trim() : '';
            if (!c) return { msg: 'Elige si es <strong>función</strong> o <strong>relación</strong>.' };
            if (pide && c === 'R' && !v) return { msg: 'Como elegiste relación, escribe también ' + pide + ' que tiene más de una imagen.' };
            if (c !== q.ans) {
              var m = q.ans === 'F'
                ? 'Elegiste relación, pero a cada elemento le toca una sola imagen. Recuerda: que dos elementos lleguen a la misma imagen sí se permite.'
                : 'Elegiste función, pero hay un elemento con más de una imagen. Búscalo.';
              return { wrong: total === 2 ? ['t', 'x'] : ['t'], msgs: [m], total: total };
            }
            if (total === 2 && norm(v) !== norm(q.rep)) return { wrong: ['x'], msgs: ['Sí es relación, pero «' + v + '» no es ' + pide + ' que tiene dos imágenes.'], total: 2 };
            return { wrong: [], total: total };
          }
        };
      }
    });
  }
  window.practicaFuncionRelacion = practicaFuncionRelacion;
})();
