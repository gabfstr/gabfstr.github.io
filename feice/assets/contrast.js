// "What the encoder learns": anchor tuples with their positive / hard-negative
// counterparts, before (frozen / tuple-only encoder) and after (FEICE).
// Values are the paper's (Fig. 1a and Fig. 4a); δ = 0.5.
//
// Styles (root data-ctstyle):
//   axis   - chips slide along a 1-D similarity axis with a δ marker
//   radial - one panel per anchor; distance from the anchor = 1 - similarity,
//            dashed δ ring: inside = matched
//   field  - all anchors in one shared embedding space, same geometry, with a
//            slow ambient drift; no panels
// Easing (root data-ctease): smooth | spring (overshoot = a pull / a push).
(function () {
  var root = document.documentElement, NS = 'http://www.w3.org/2000/svg';
  var ROWS = [
    { anchor: '(elephant, gray)', items: [
      { t: '(skin, gray)', pos: true, a: 0.91, b: 0.80, ang: -100 },
      { t: '(elephant, young)', pos: false, a: 0.92, b: 0.41, ang: 80 } ] },
    { anchor: '(leaves, cover, surface)', items: [
      { t: '(mat, hide, water)', pos: true, a: 0.44, b: 0.55, ang: -70 } ] },
    { anchor: '(openings)', items: [
      { t: '(door, ajar)', pos: false, a: 0.53, b: 0.47, ang: 105 } ] }
  ];
  var DELTA = 0.5, LO = 0.3;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function easeFn() {
    return root.getAttribute('data-ctease') === 'spring'
      ? function (k) { return k >= 1 ? 1 : 1 - Math.exp(-5.5 * k) * Math.cos(10 * k); }   // damped spring, overshoots
      : function (k) { return 1 - Math.pow(1 - k, 3); };
  }
  function moving() { return root.getAttribute('data-motion') === 'on' && !reduce; }
  function tween(ms, fn) {
    var ease = easeFn(), t0 = null;
    if (reduce) { fn(1); return; }
    (function tick(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / ms); fn(ease(k)); if (k < 1) requestAnimationFrame(tick); })(performance.now());
  }
  function header() {
    return '<div class="ct-head"><div class="ct-tabs"><button data-st="a">frozen encoder</button><button data-st="b">FEICE encoder</button></div>' +
      '<div class="ct-key"><span><i class="k-tp"></i>should match</span><span><i class="k-fp"></i>should not match</span><span><i class="k-z"></i>above δ = 0.5 → matched</span></div></div>';
  }

  // ---- axis --------------------------------------------------------------
  function axis(host) {
    function x(s) { return ((1 - s) / (1 - LO)) * 100; }
    host.innerHTML = header() + ROWS.map(function (r) {
      return '<div class="ct-row"><div class="ct-anchor"><span class="tchip">' + r.anchor + '</span></div><div class="ct-track"><div class="ct-zone" style="width:' + x(DELTA) + '%"></div>' +
        '<div class="ct-delta" style="left:' + x(DELTA) + '%"><span>δ</span></div>' +
        r.items.map(function (it) {
          return '<div class="ct-item ' + (it.pos ? 'pos' : 'neg') + '" data-a="' + it.a + '" data-b="' + it.b + '"><span class="tchip">' + it.t + '</span><b class="ct-v">' + it.a.toFixed(2) + '</b><em class="ct-ok"></em></div>';
        }).join('') + '</div></div>';
    }).join('') + '<div class="ct-axis"><span></span><div><span>similarity 1.0</span><span>0.3</span></div></div>';
    host.querySelectorAll('.ct-track').forEach(function (tr) {
      var its = tr.querySelectorAll('.ct-item');
      tr.style.height = (its.length * 38) + 'px';
      its.forEach(function (it, i) { it.style.top = (i * 38 + 3) + 'px'; });
    });
    var items = host.querySelectorAll('.ct-item');
    return function set(st) {
      items.forEach(function (it) {
        var s = parseFloat(it.dataset[st]), v = it.querySelector('.ct-v'), from = parseFloat(v.textContent);
        var x0 = parseFloat(it.style.left) || x(from), x1 = x(s);
        var ok = (s > DELTA) === it.classList.contains('pos');
        it.querySelector('.ct-ok').textContent = ok ? '✓' : '✗';
        it.classList.toggle('right', ok); it.classList.toggle('wrong', !ok);
        tween(1100, function (e) { v.textContent = (from + (s - from) * e).toFixed(2); it.style.left = (x0 + (x1 - x0) * e) + '%'; });
      });
    };
  }

  // ---- radial & field (shared geometry) ---------------------------------
  // r(sim) = R0 + K * (1 - sim); x stretched by SX because chips are wide.
  function spatial(host, mode) {
    host.innerHTML = header() + '<div class="ct-space ct-' + mode + '"></div>';
    var box = host.querySelector('.ct-space');
    var W = Math.max(320, box.clientWidth || host.clientWidth - 44), panelW = mode === 'radial' ? W / 3 : W, H = 290;
    var R0 = 32, K = mode === 'radial' ? 120 : 140, SX = mode === 'radial' ? Math.min(1.25, (panelW / 2 - 20) / (R0 + K * (1 - LO))) * 1 : 1.3;
    function rad(s) { return R0 + K * (1 - s); }
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', height: H }, box);
    var centres = mode === 'radial'
      ? ROWS.map(function (_, i) { return [panelW * (i + 0.5), H / 2]; })
      : [[W * 0.19, H * 0.52], [W * 0.52, H * 0.47], [W * 0.84, H * 0.53]];
    if (mode === 'radial') for (var i = 1; i < 3; i++) el('line', { x1: panelW * i, x2: panelW * i, y1: 16, y2: H - 16, class: 'ct-sep' }, svg);
    var parts = [];
    function chipEl(g, t, cls, at) {
      var w = t.length * 7.3 + 18, gg = el('g', { class: 'ct-chip ' + cls }, g);
      el('rect', { x: -w / 2, y: -12, width: w, height: 24, rx: 8 }, gg);
      el('text', { x: 0, y: 4 }, gg).textContent = t;
      if (at) gg.setAttribute('transform', 'translate(' + at[0] + ',' + at[1] + ')');
      return gg;
    }
    ROWS.forEach(function (r, i) {
      var c = centres[i], g = el('g', {}, svg);
      el('ellipse', { cx: c[0], cy: c[1], rx: rad(DELTA) * SX, ry: rad(DELTA), class: 'ct-ring' }, g);
      el('text', { x: c[0] + rad(DELTA) * SX * 0.74 + 4, y: c[1] - rad(DELTA) * 0.70 - 2, class: 'ct-dlab' }, g).textContent = 'δ';
      var links = el('g', {}, g);
      r.items.forEach(function (it) {
        var ln = el('line', { class: 'ct-link ' + (it.pos ? 'pos' : 'neg') }, links);
        var lab = el('text', { class: 'ct-sim' }, links);
        var chip = chipEl(g, it.t, it.pos ? 'pos' : 'neg');
        parts.push({ it: it, c: c, ln: ln, lab: lab, chip: chip, s: it.a, ph: Math.random() * 6.28 });
      });
      chipEl(g, r.anchor, 'anc', c);
    });
    var t0 = performance.now();
    function draw(t) {
      parts.forEach(function (p) {
        var wob = moving() ? Math.sin((t - t0) / 1600 + p.ph) * (mode === 'field' ? 5 : 2.5) : 0;
        var a = (p.it.ang + wob) * Math.PI / 180, r = rad(p.s) + wob * 0.6;
        var x = p.c[0] + Math.cos(a) * r * SX, y = p.c[1] + Math.sin(a) * r;
        p.chip.setAttribute('transform', 'translate(' + x + ',' + y + ')');
        p.ln.setAttribute('x1', p.c[0]); p.ln.setAttribute('y1', p.c[1]); p.ln.setAttribute('x2', x); p.ln.setAttribute('y2', y);
        var inside = p.s > DELTA, ok = inside === p.it.pos;
        p.ln.classList.toggle('in', inside);
        p.lab.setAttribute('x', (p.c[0] + x) / 2 + 12); p.lab.setAttribute('y', (p.c[1] + y) / 2 + 4);
        p.lab.textContent = Math.max(0, p.s).toFixed(2) + (ok ? ' ✓' : ' ✗');
        p.lab.classList.toggle('ok', ok);
      });
    }
    var raf = 0;
    (function loop(t) { draw(t); raf = requestAnimationFrame(loop); })(t0);
    host._stop = function () { cancelAnimationFrame(raf); };
    return function set(st) {
      parts.forEach(function (p) { var from = p.s, to = p.it[st]; tween(1400, function (e) { p.s = from + (to - from) * e; }); });
    };
  }

  function mount(host) {
    if (host._stop) host._stop();
    if (host._io) host._io.disconnect();
    clearInterval(host._timer); host._timer = null;
    var mode = root.getAttribute('data-ctstyle') || 'axis';
    var set = mode === 'axis' ? axis(host) : spatial(host, mode);
    var tabs = host.querySelectorAll('[data-st]'), cur = 'a', auto = !reduce;
    function go(st) { cur = st; tabs.forEach(function (t) { t.setAttribute('aria-selected', t.dataset.st === st); }); set(st); }
    tabs.forEach(function (t) { t.addEventListener('click', function () { auto = false; clearInterval(host._timer); go(t.dataset.st); }); });
    go('a');
    if (!('IntersectionObserver' in window)) { go('b'); return; }
    host._io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting && auto && !host._timer) {
        setTimeout(function () { if (auto) go('b'); }, 900);
        host._timer = setInterval(function () { if (auto) go(cur === 'a' ? 'b' : 'a'); }, 5200);
      } else if (!es[0].isIntersecting && host._timer) { clearInterval(host._timer); host._timer = null; }
    }, { threshold: 0.5 });
    host._io.observe(host);
  }

  function mountAll() { document.querySelectorAll('[data-ct-widget]').forEach(function (h) { if (h.offsetParent !== null) mount(h); }); }
  document.addEventListener('DOMContentLoaded', mountAll);
  new MutationObserver(function (ms) {
    if (ms.some(function (m) { return m.attributeName === 'data-ctstyle' || m.attributeName === 'data-contrast'; })) setTimeout(mountAll, 0);
  }).observe(root, { attributes: true });
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () {
    if (root.getAttribute('data-ctstyle') !== 'axis') mountAll();
  }, 200); });
})();
