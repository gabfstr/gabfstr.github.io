// Title-band background "scenes". One scene at a time (root data-scene), drawn
// in the two side margins: the LEFT margin is always the CANDIDATE, the RIGHT
// margin the REFERENCE, and correspondences bridge over the title. Motion is
// gated by root data-motion="on" and prefers-reduced-motion.
//
//   graphs   - the two scene graphs of the teaser, matched nodes bridged by arcs
//   learn    - same graphs; a frozen-encoder tangle of similarity links is pruned
//              to the one-to-one FEICE matching (loops when motion is on)
//   embed    - contrastive embedding space: positive tuple pairs pull together,
//              the hard negative is pushed apart
//   captions - the two captions as faint text; matched facts light up in pairs
(function () {
  var NS = 'http://www.w3.org/2000/svg', root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function moving() { return root.getAttribute('data-motion') === 'on' && !reduce; }
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  var timers = [], rafId = 0;
  var DY = 0, firstRender = true, introPassed = false;
  // Let the title's letter-links draw first (they take ~2 s), then start the scene.
  // Start fn 1 s after the title's letter-links have finished drawing (first load only).
  function afterIntro(fn) {
    var linked = root.getAttribute('data-initials') === 'linked' && root.getAttribute('data-title') === 'stacked';
    // The scene is re-rendered once web fonts load; that must not cut the wait short,
    // so the intro is "passed" only once the scene has really started.
    if (introPassed || !linked) { later(function () { introPassed = true; fn(); }, introPassed ? 300 : 600); return; }
    var done = false;
    var go = function () { if (done) return; done = true; document.removeEventListener('feice:links-done', go); later(function () { introPassed = true; fn(); }, 1000); };
    if (window.feiceLinksDone) go(); else { document.addEventListener('feice:links-done', go); later(go, 6000); }
  }
  function introDelay() {
    if (!firstRender) return 300;
    return root.getAttribute('data-initials') === 'linked' && root.getAttribute('data-title') === 'stacked' ? 3000 : 600;   // links finish at ~1.9 s, then a short pause
  }
  function computeDY() {
    var nav = document.querySelector('nav.top'), navB = nav && getComputedStyle(nav).display !== 'none' ? nav.offsetHeight : 0;
    // scene content was authored with its first row at y=62 (the tags)
    DY = navB ? (navB + 26) - 62 : 42 - 62;
  }
  function shift(node) { node.style.transform = 'translateY(' + DY + 'px)'; return node; }
  function titleTop(band) {
    var h = document.querySelector('header h1'); if (!h) return 140;
    var nav = document.querySelector('nav.top'), navB = nav && getComputedStyle(nav).display !== 'none' ? nav.offsetHeight : 0;
    var t = h.getBoundingClientRect().top - band.getBoundingClientRect().top;
    var hd = h.closest('header');   // extra space above the title (picker: ttop) must not move the scene
    if (hd) t -= Math.max(0, (parseFloat(getComputedStyle(hd).paddingTop) || 0) - 150);
    return Math.max(navB + 90, t);   // keep the bridges below the navbar
  }
  function clearAll() { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(rafId); }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

  // Margins beside a centred ~860px column. Null when too narrow to be tasteful.
  function margins(W) {
    var col = 900, m = (W - col) / 2;
    if (m < 190) return null;
    var w = Math.min(330, m - 30);
    return { L: [m - w - 10, m - 10], R: [W - m + 10, W - m + 10 + w], w: w };
  }
  // Arc from a to b whose highest point sits at y = peak (just above the title).
  // For a cubic with both control points at height cy, the apex is .25*(ya+yb)/2*... solved for cy:
  function bridge(a, b, peak) {
    peak -= DY;                      // content is shifted by DY; keep the apex where asked
    var cy = (peak - 0.125 * (a[1] + b[1])) / 0.75;
    return 'M' + a[0] + ',' + a[1] + ' C' + (a[0] + 60) + ',' + cy + ' ' + (b[0] - 60) + ',' + cy + ' ' + b[0] + ',' + b[1];
  }

  // ---- the teaser's two scene graphs --------------------------------------
  // fx: fraction of margin width, y: px. kind: obj | attr.
  var G = {
    cand: { nodes: { elephant: [0.56, 215, 'obj'], meadow: [0.22, 125, 'obj'], young: [0.14, 300, 'attr'], skin: [0.70, 330, 'obj'], gray: [0.42, 420, 'attr'] },
            edges: [['elephant', 'meadow', 'roam'], ['elephant', 'young'], ['elephant', 'skin', 'with'], ['skin', 'gray']] },
    ref:  { nodes: { elephant: [0.42, 215, 'obj'], grass: [0.78, 125, 'obj'], large: [0.86, 300, 'attr'], gray: [0.36, 340, 'attr'] },
            edges: [['elephant', 'grass', 'walk on'], ['elephant', 'large'], ['elephant', 'gray']] }
  };
  var MATCH = [['elephant', 'elephant'], ['meadow', 'grass'], ['gray', 'gray']];
  // what a generic frozen encoder would also link (related, not equivalent)
  var TANGLE = [['young', 'large'], ['skin', 'gray'], ['elephant', 'grass'], ['meadow', 'elephant'], ['gray', 'large'], ['young', 'elephant'], ['skin', 'elephant']];

  function drawGraph(svg, g, z, side, P) {
    var grp = el('g', { class: 'sg sg-' + side }, svg);
    function pos(n) { var v = g.nodes[n]; return [z[0] + v[0] * (z[1] - z[0]), v[1]]; }
    g.edges.forEach(function (e) {
      var a = pos(e[0]), b = pos(e[1]);
      el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'sg-e' }, grp);
      if (e[2]) { var t = el('text', { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 - 6, class: 'sg-rel' }, grp); t.textContent = e[2]; }
    });
    Object.keys(g.nodes).forEach(function (n) {
      var p = pos(n), kind = g.nodes[n][2], w = n.length * 7.6 + 20, h = kind === 'obj' ? 24 : 20;
      var gg = el('g', { class: 'sg-n ' + kind, 'data-n': n }, grp);
      el('rect', { x: p[0] - w / 2, y: p[1] - h / 2, width: w, height: h, rx: h / 2 }, gg);
      var t = el('text', { x: p[0], y: p[1] + 4 }, gg); t.textContent = n;
      P[side + ':' + n] = { x: p[0], y: p[1] - h / 2, cx: p[0], cy: p[1], w: w, h: h, g: gg, side: side };
    });
    el('text', { x: (z[0] + z[1]) / 2, y: 62, class: 'sg-tag' }, grp).textContent = side === 'cand' ? 'candidate' : 'reference';
  }

  function graphs(band, W, mode) {
    var m = margins(W); if (!m) return;
    var svg = el('svg', { class: 'scene scene-graphs', viewBox: '0 0 ' + W + ' 900', width: W, height: 900 }, null);
    band.appendChild(svg);
    var P = {}, links = el('g', { class: 'bridges' }, svg);
    var tangle = el('g', { class: 'tangle' }, svg);
    drawGraph(svg, G.cand, m.L, 'cand', P); drawGraph(svg, G.ref, m.R, 'ref', P);
    var T = titleTop(band), lifts = [T - 34, T - 58, T - 82];
    var bstart = root.getAttribute('data-bstart') || 'top';
    // Where a bridge touches a node. Top-row words (meadow, grass) can be joined on
    // their inner side; the point sits on the pill's rounded outline and 1.5px inside
    // it (links are drawn under the nodes), so no background shows in between.
    var SIDE_FY = { side: 0.42, sidehigh: 0.28 };
    function anchor(n, towardRight) {
      var sideOK = bstart !== 'top' && (n.g.getAttribute('data-n') === 'meadow' || n.g.getAttribute('data-n') === 'grass');
      if (!sideOK) return { p: [n.x, n.y], side: false };
      var r = n.h / 2, y = n.cy - n.h / 2 + n.h * SIDE_FY[bstart], dy = y - n.cy;
      var reach = n.w / 2 - r + Math.sqrt(Math.max(0, r * r - dy * dy)) - 1.5;
      return { p: [n.cx + (towardRight ? reach : -reach), y], side: true };
    }
    function linkPath(na, nb, peak) {
      var A = anchor(na, nb.cx > na.cx), B = anchor(nb, na.cx > nb.cx);
      if (!A.side && !B.side) return bridge(A.p, B.p, peak);
      var pk = peak - DY, cy = (pk - 0.125 * (A.p[1] + B.p[1])) / 0.75, k = Math.abs(B.p[0] - A.p[0]) * 0.35, sgn = B.p[0] > A.p[0] ? 1 : -1;
      function ctrl(E, out) {     // side ends leave horizontally; top ends keep the bridge's arc
        return E.side ? [E.p[0] + out * k, Math.min(E.p[1], cy + (E.p[1] - cy) * 0.5)] : [E.p[0] + out * 60, cy];
      }
      var c1 = ctrl(A, sgn), c2 = ctrl(B, -sgn);
      return 'M' + A.p + ' C' + c1 + ' ' + c2 + ' ' + B.p;
    }
    var matched = MATCH.map(function (pr, i) {
      var a = P['cand:' + pr[0]], b = P['ref:' + pr[1]];
      var path = el('path', { d: linkPath(a, b, lifts[i % lifts.length]), class: 'br', pathLength: 1 }, links);
      return { path: path, a: a, b: b };
    });
    var tl = TANGLE.map(function (pr, i) {
      var a = P['cand:' + pr[0]], b = P['ref:' + pr[1]];
      return el('path', { d: linkPath(a, b, T - 24 - (i * 13) % 70), class: 'tg', pathLength: 1 }, tangle);
    });
    function setFinal(on) {
      matched.forEach(function (o) { o.path.classList.toggle('on', on); o.a.g.classList.toggle('m', on); o.b.g.classList.toggle('m', on); });
      Object.keys(P).forEach(function (k) {
        var isM = matched.some(function (o) { return o.a === P[k] || o.b === P[k]; });
        P[k].g.classList.toggle('u', on && !isM);
      });
    }
    if (mode === 'graphs') {
      setFinal(true);
      if (moving()) {   // gentle: bridges re-draw one after another
        (function loop() {
          matched.forEach(function (o, i) { o.path.classList.remove('on'); later(function () { o.path.classList.add('on'); }, 600 + i * 700); });
          later(loop, 9000);
        })();
      }
      return;
    }
    // learn: tangle -> prune -> one-to-one
    // Put everything back to the start state with transitions disabled, so the
    // reset itself is invisible (the old reset let the tangle flash back in).
    function hardReset() {
      var all = tl.concat(matched.map(function (o) { return o.path; }));
      all.forEach(function (p) { p.style.transition = 'none'; });
      tl.forEach(function (p) { p.classList.remove('on', 'off'); });
      matched.forEach(function (o) { o.path.classList.remove('on'); o.path.classList.add('grey'); });
      svg.getBoundingClientRect();                       // flush styles
      all.forEach(function (p) { p.style.transition = ''; });
    }
    function run() {
      hardReset();
      later(function () { tl.forEach(function (p, i) { later(function () { p.classList.add('on'); }, i * 160); }); }, 200);
      later(function () { matched.forEach(function (o, i) { later(function () { o.path.classList.add('on'); }, i * 160); }); }, 400);
      later(function () {                      // "training": wrong links fade, right ones become violet
        tl.forEach(function (p, i) { later(function () { p.classList.add('off'); }, i * 220); });
        later(function () { matched.forEach(function (o) { o.path.classList.remove('grey'); }); setFinal(true); }, 1500);
      }, 2900);
      if (moving()) later(function () {
        // fade out: only the violet links retract and the nodes lose their colour...
        matched.forEach(function (o) { o.path.classList.remove('on'); });
        setFinal(false);
        // ...then a short pause on the bare graphs, and start over
        later(run, 2400);
      }, 10500);
    }
    if (moving()) { hardReset(); setFinal(false); afterIntro(run); } else setFinal(true);
  }

  // ---- contrastive embedding space ------------------------------------------
  // Each margin holds candidate chips (violet outline) and reference chips (grey);
  // positives drift together and lock, the hard negative is pushed apart.
  function embed(band, W) {
    var m = margins(W); if (!m) return;
    var svg = el('svg', { class: 'scene scene-embed', viewBox: '0 0 ' + W + ' 900', width: W, height: 900 }, null);
    band.appendChild(svg);
    var SETS = [
      { z: m.L, items: [
        { a: '(meadow)', b: '(grass)', pos: true, s: [[0.1, 120], [0.75, 300]], e: [[0.25, 190], [0.62, 190]] },
        { a: '(skin, gray)', b: '(elephant, gray)', pos: true, s: [[0.55, 110], [0.05, 420]], e: [[0.2, 300], [0.55, 300]] },
        { a: '(elephant, young)', b: '(elephant, large)', pos: false, s: [[0.15, 395], [0.45, 395]], e: [[0.0, 440], [0.62, 470]] } ] },
      { z: m.R, items: [
        { a: '(dog, catch, frisbee)', b: '(dog, grab, frisbee)', pos: true, s: [[0.02, 330], [0.55, 110]], e: [[0.0, 200], [0.5, 200]] },
        { a: '(dog, on, beach)', b: '(dog, on, shore)', pos: true, s: [[0.6, 420], [0.1, 160]], e: [[0.08, 310], [0.55, 310]] },
        { a: '(door, ajar)', b: '(openings)', pos: false, s: [[0.3, 430], [0.62, 400]], e: [[0.0, 470], [0.75, 440]] } ] }
    ];
    var parts = [];
    SETS.forEach(function (S) {
      var span = S.z[1] - S.z[0];
      S.items.forEach(function (it) {
        var line = el('line', { class: it.pos ? 'em-l pos' : 'em-l neg' }, svg);
        var ga = el('g', { class: 'em c' }, svg), gb = el('g', { class: 'em r' }, svg);
        [[ga, it.a], [gb, it.b]].forEach(function (q) {
          var w = q[1].length * 7.2 + 16;
          el('rect', { x: -w / 2, y: -11, width: w, height: 22, rx: 7 }, q[0]);
          el('text', { x: 0, y: 4 }, q[0]).textContent = q[1];
        });
        function xy(p) { return [S.z[0] + 60 + p[0] * (span - 120), p[1]]; }
        parts.push({ it: it, ga: ga, gb: gb, line: line, s: it.s.map(xy), e: it.e.map(xy) });
      });
    });
    function frame(k) {   // k in [0,1]: 0 = untrained, 1 = trained
      var ease = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      parts.forEach(function (p) {
        var A = [p.s[0][0] + (p.e[0][0] - p.s[0][0]) * ease, p.s[0][1] + (p.e[0][1] - p.s[0][1]) * ease];
        var B = [p.s[1][0] + (p.e[1][0] - p.s[1][0]) * ease, p.s[1][1] + (p.e[1][1] - p.s[1][1]) * ease];
        p.ga.setAttribute('transform', 'translate(' + A[0] + ',' + A[1] + ')');
        p.gb.setAttribute('transform', 'translate(' + B[0] + ',' + B[1] + ')');
        p.line.setAttribute('x1', A[0]); p.line.setAttribute('y1', A[1]); p.line.setAttribute('x2', B[0]); p.line.setAttribute('y2', B[1]);
        p.line.style.opacity = p.it.pos ? (0.15 + 0.85 * ease) : (0.8 - 0.75 * ease);
      });
    }
    if (!moving()) { frame(1); return; }
    var t0 = performance.now(), period = 14000;
    (function tick(t) {
      var ph = ((t - t0) % period) / period;            // 0..1
      // 0-.45 train, .45-.8 hold, .8-1 relax back
      var k = ph < 0.45 ? ph / 0.45 : ph < 0.8 ? 1 : 1 - (ph - 0.8) / 0.2;
      frame(k);
      rafId = requestAnimationFrame(tick);
    })(t0);
  }

  // ---- paired captions -----------------------------------------------------
  var CAND = 'A tall [tower|0] rises beside the [water|4]. Dozens of small [openings|1] are set in neat [rows|2] across it, and small round [leaves cover the surface|3] below.';
  var REF = 'A circular stone [dovecote|0] stands in a walled garden, its upper half pierced with [rows|2] of little arched [holes|1]. A heavy wooden {door is ajar} at ground level. Next to it is a still [pond|4] choked with duckweed. A continuous green [mat of tiny discs hides almost all the water|3], broken by a single dark opening near the middle.';
  function markup(s) {
    return s.replace(/\[([^|\]]+)\|(\d)\]/g, '<span class="hl" data-k="$2">$1</span>').replace(/\{([^}]+)\}/g, '<span class="fn">$1</span>');
  }
  function captions(band, W) {
    var m = margins(W); if (!m) return;
    var box = document.createElement('div'); box.className = 'scene scene-caps';
    box.innerHTML = '<div class="cp cp-c" style="left:' + m.L[0] + 'px;width:' + m.w + 'px"><small>candidate</small>' + markup(CAND) + '</div>' +
                    '<div class="cp cp-r" style="left:' + m.R[0] + 'px;width:' + m.w + 'px"><small>reference</small>' + markup(REF) + '</div>';
    band.appendChild(box);
    var svg = el('svg', { class: 'scene scene-caps-svg', viewBox: '0 0 ' + W + ' 900', width: W, height: 900 }, null);
    band.appendChild(svg);
    var b0 = band.getBoundingClientRect(), T = titleTop(band);
    var pairs = [0, 1, 2, 3, 4].map(function (k, i) {
      var a = box.querySelector('.cp-c [data-k="' + k + '"]'), b = box.querySelector('.cp-r [data-k="' + k + '"]');
      var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      var path = el('path', { d: bridge([ra.left + ra.width / 2 - b0.left, ra.top - b0.top], [rb.left + rb.width / 2 - b0.left, rb.top - b0.top], T - 30 - i * 14), class: 'br', pathLength: 1 }, svg);
      return { a: a, b: b, path: path };
    });
    function show(i, on) { var p = pairs[i]; p.a.classList.toggle('on', on); p.b.classList.toggle('on', on); p.path.classList.toggle('on', on); }
    if (!moving()) { pairs.forEach(function (_, i) { show(i, true); }); return; }
    var i = 0;
    (function step() {
      pairs.forEach(function (_, j) { show(j, false); });
      show(i, true); i = (i + 1) % pairs.length;
      later(step, 2600);
    })();
  }


  // ---- one-to-many vs one-to-one (the paper's Fig. 4b) ----------------------
  function fan(band, W) {
    var m = margins(W); if (!m) return;
    var svg = el('svg', { class: 'scene scene-fan', viewBox: '0 0 ' + W + ' 900', width: W, height: 900 }, null);
    band.appendChild(svg);
    var T = titleTop(band);
    function chip(x, y, label, cls) {
      var w = label.length * 7.4 + 22, g = el('g', { class: 'sg-n obj ' + (cls || '') }, svg);
      el('rect', { x: x - w / 2, y: y - 12, width: w, height: 24, rx: 12 }, g);
      el('text', { x: x, y: y + 4 }, g).textContent = label;
      return { x: x, y: y - 12, g: g };
    }
    el('text', { x: (m.L[0] + m.L[1]) / 2, y: 62, class: 'sg-tag' }, svg).textContent = 'candidate';
    el('text', { x: (m.R[0] + m.R[1]) / 2, y: 62, class: 'sg-tag' }, svg).textContent = 'reference';
    var c = chip(m.L[0] + m.w * 0.6, 250, '(water)');
    var refs = ['(water)', '(pond)', '(pond, still)', '(mat, hide, water)', '(discs, hide, water)'].map(function (t, i) {
      return chip(m.R[0] + m.w * (0.35 + (i % 2) * 0.22), 140 + i * 62, t);
    });
    var lines = refs.map(function (r, i) { return el('path', { d: bridge([c.x, c.y], [r.x, r.y], T - 26 - i * 12), class: 'tg', pathLength: 1 }, svg); });
    var one = el('path', { d: bridge([c.x, c.y], [refs[0].x, refs[0].y], T - 40), class: 'br', pathLength: 1 }, svg);
    var tag = el('text', { x: W / 2, y: T - 50 - 5 * 12 - 6, class: 'sg-tag fan-tag' }, svg);
    function final() {
      lines.forEach(function (l) { l.classList.add('on', 'off'); }); one.classList.add('on');
      c.g.classList.add('m'); refs[0].g.classList.add('m'); refs.slice(1).forEach(function (r) { r.g.classList.add('u'); });
      tag.textContent = 'one-to-one';
    }
    if (!moving()) { final(); return; }
    (function run() {
      one.classList.remove('on'); c.g.classList.remove('m'); refs.forEach(function (r) { r.g.classList.remove('m', 'u'); });
      lines.forEach(function (l) { l.classList.remove('on', 'off'); });
      tag.textContent = 'one-to-many';
      lines.forEach(function (l, i) { later(function () { l.classList.add('on'); }, 400 + i * 250); });
      later(function () { lines.forEach(function (l) { l.classList.add('off'); }); }, 4200);
      later(function () { final(); }, 4700);
      later(run, 11000);
    })();
  }

  var SCENES = { graphs: function (b, W) { graphs(b, W, 'graphs'); }, learn: function (b, W) { graphs(b, W, 'learn'); }, embed: embed, captions: captions, fan: fan };
  function render() {
    clearAll();
    var band = document.querySelector('.bgband'); if (!band) return;
    band.querySelectorAll('.scene').forEach(function (n) { n.remove(); });
    var s = root.getAttribute('data-scene');
    computeDY();
    if (SCENES[s]) SCENES[s](band, band.clientWidth || window.innerWidth);
    band.querySelectorAll('.scene').forEach(shift);
    firstRender = false;
  }
  window.feiceBg = { render: render };
  document.addEventListener('DOMContentLoaded', function () { render(); if (document.fonts) document.fonts.ready.then(render); });
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(render, 150); });
  new MutationObserver(function (ms) {
    if (ms.some(function (m) { return m.attributeName === 'data-scene' || m.attributeName === 'data-motion' || m.attributeName === 'data-nav' || m.attributeName === 'data-bstart'; })) render();
  }).observe(root, { attributes: true });
})();
