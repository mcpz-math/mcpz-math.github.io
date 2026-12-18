/* Evaluación de cada tema (pedido de Carmen, 2026-12-18).
   Debajo de cada práctica con revisión automática (un contenedor .practice-grid con id «P-grid») se arma una
   EVALUACIÓN con otros 10 ejercicios al azar del mismo banco:
     · cada ejercicio se califica una sola vez: sólo dice «Correcto» o «Incorrecto», sin solución y sin poder corregir;
     · leyenda: con 9 de 10 correctos se aprueba;
     · botón «Otra evaluación» para resolver otros 10 en las mismas condiciones.
   Funciona con todos los motores de práctica del sitio: vuelve a ejecutar el código de la práctica, pero haciendo que
   busque sus elementos en la sección de evaluación (P-grid → P-ev-grid, etc.); cualquier otro elemento que busque
   (gráficas, deslizadores) recibe una copia que no se muestra, así la página no cambia.
   Se carga al final de la página: <script src="../assets/evaluacion.js"></script> */
(function () {
  var APRUEBA = 9;
  var grids = [].slice.call(document.querySelectorAll('.practice-grid[id$="-grid"]')).filter(function (g) { return !/-ev-grid$/.test(g.id); });
  if (!grids.length) return;
  var scripts = [].slice.call(document.querySelectorAll('script:not([src])')).filter(function (s) { return !s.type || /javascript/.test(s.type); });

  function titulo(grid) {          // texto del encabezado de la práctica («Ejercicios: …» → «…»)
    var n = grid;
    while (n && n.previousElementSibling !== undefined) {
      n = n.previousElementSibling;
      if (!n) break;
      if (n.classList && n.classList.contains('section-label')) return limpia(n.textContent);
    }
    return limpia('');
  }
  function limpia(t) {
    var h1 = (document.querySelector('h1') || { textContent: '' }).textContent.trim();
    t = t.replace(/^\s*\d+\s*·\s*/, '').replace(/^\s*(Ejercicios|Práctica)\s*[:·—-]?\s*/i, '').trim();
    if (!t || /video|conocimiento|revisión automática|^practica\b/i.test(t)) t = h1;
    else if (/^nivel/i.test(t)) t = h1 + ' · ' + t;
    return /^[a-záéíóúñ]{2}/.test(t) ? t.charAt(0).toUpperCase() + t.slice(1) : t;
  }

  grids.forEach(function (grid) {
    var P = grid.id.replace(/-grid$/, ''), E = P + '-ev';
    var tit = titulo(grid);
    // ---- la sección de evaluación ----
    var sec = document.createElement('div');
    sec.className = 'ev-seccion';
    sec.innerHTML =
      '<p class="section-label no-caps" id="' + E + '-titulo">Evaluación' + (tit ? ' · ' + tit : '') + '</p>' +
      '<div class="callout ev-aviso"><div class="k">Evaluación</div>' +
      '<p>Te tocan <strong>10 ejercicios al azar</strong>. Cada ejercicio se califica <strong>una sola vez</strong>: al oprimir ' +
      '<strong>Comprobar</strong> sólo verás si es <strong>correcto</strong> o <strong>incorrecto</strong>, sin la solución y sin ' +
      'poder corregirlo. <strong>Con ' + APRUEBA + ' de 10 ejercicios correctos se aprueba la evaluación.</strong> Puedes repetirla ' +
      'con otros 10 ejercicios, en las mismas condiciones, con el botón <strong>Otra evaluación</strong>.</p></div>' +
      '<div class="practice-grid" id="' + E + '-grid"></div>' +
      '<span id="' + E + '-score" hidden></span>' +
      '<div class="ev-resultado" id="' + E + '-resultado" aria-live="polite"></div>' +
      '<div class="page-next"><button type="button" class="pg-btn" id="' + E + '-new">Otra evaluación (10 ejercicios nuevos)</button></div>';
    var nuevo = document.getElementById(P + '-new'), despues = (nuevo && nuevo.closest('.page-next')) || document.getElementById(P + '-score') || grid;
    despues.parentNode.insertBefore(sec, despues.nextSibling);

    // ---- volver a ejecutar la práctica con los ids de la evaluación ----
    var mapa = {}, copias = {}, real = Document.prototype.getElementById;
    [['-grid'], ['-score'], ['-new']].forEach(function (s) { mapa[P + s[0]] = real.call(document, E + s[0]); });
    var marca = new RegExp("['\"]" + P + "['\"]|" + P + '-grid');
    document.getElementById = function (id) {
      if (mapa[id]) return mapa[id];
      if (!(id in copias)) { var o = real.call(document, id); copias[id] = o ? o.cloneNode(true) : null; }
      return copias[id];
    };
    try {
      scripts.forEach(function (s) { if (marca.test(s.textContent)) { try { (0, eval)(s.textContent); } catch (err) { console.warn('Evaluación ' + P + ':', err); } } });
    } finally { delete document.getElementById; }

    var eg = real.call(document, E + '-grid'), res = real.call(document, E + '-resultado'), btn = real.call(document, E + '-new');
    if (!eg.children.length) { sec.remove(); return; }   // esta práctica no se pudo duplicar

    // ---- modo evaluación: calificar una sola vez y sin solución ----
    function cuenta() {
      var cards = eg.querySelectorAll('.practice-card'), N = cards.length, c = 0, a = 0;
      cards.forEach(function (k) { if (k.dataset.ev) { a++; if (k.dataset.ev === 'ok') c++; } });
      var txt = 'Contestados: <strong>' + a + ' de ' + N + '</strong> · Correctos: <strong>' + c + ' de ' + N + '</strong>';
      if (a === N && N) {
        txt += c >= APRUEBA
          ? '<div class="ev-final ev-si">✓ ¡Aprobaste la evaluación! Tuviste ' + c + ' de ' + N + ' correctos.</div>'
          : '<div class="ev-final ev-no">✗ No aprobaste: tuviste ' + c + ' de ' + N + ' correctos y se necesitan ' + APRUEBA + '. Repasa el tema y oprime <strong>Otra evaluación</strong>.</div>';
      }
      res.innerHTML = txt;
    }
    function revisa() {
      eg.querySelectorAll('.practice-card').forEach(function (k) {
        if (k.dataset.ev) return;
        var fb = k.querySelector('.practice-fb'), bien = k.classList.contains('ok'), mal = !bien && fb && /✗/.test(fb.textContent);
        if (!bien && !mal) return;                       // aún no se califica (o sólo es un aviso de formato)
        k.dataset.ev = bien ? 'ok' : 'mal';
        k.classList.add('ev-lock');
        k.querySelectorAll('input, button, select, textarea').forEach(function (x) { x.disabled = true; });
        if (fb) fb.innerHTML = bien ? '<span class="yes">✓ Correcto</span>' : '<span class="no">✗ Incorrecto</span>';
      });
      cuenta();
    }
    new MutationObserver(revisa).observe(eg, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] });
    btn.addEventListener('click', function () {
      setTimeout(function () { cuenta(); real.call(document, E + '-titulo').scrollIntoView({ behavior: 'smooth' }); }, 30);
    });
    cuenta();
  });
})();
