// FEICE training-data section: generated from data-lab/lab.js by data-lab/build.py, do not edit here
// FEICE training-data lab: four ways to present the synthetic contrastive supervision (paper §3.2 + appendix).
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IMG = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '') + 'elephant_full.png';

  // ---- the example (the teaser's captions); filter and LLM choices are illustrative ----
  var CAP_C = 'A young elephant with gray skin roams a meadow.', CAP_R = 'A large gray elephant walks on the grass.';
  var CAND = ['(elephant)', '(meadow)', '(skin)', '(skin, gray)', '(elephant, young)', '(elephant, with, skin)', '(elephant, roam, meadow)'];
  var REF = ['(elephant)', '(grass)', '(elephant, large)', '(elephant, gray)', '(elephant, walk on, grass)'];
  var KEEP = [true, true, false, true, false, false, true];          // recall-oriented filter: keeps what might have a match
  var MATCH = {                                                       // per kept anchor: LLM positive, hard negatives (reference tuples)
    0: { p: 0, n: [2, 3] }, 1: { p: 1, n: [4] }, 3: { p: 3, n: [2] }, 6: { p: 4, n: [1, 0] } };
  var NUM = { pairs: '11,220', tin: '48.9', tout: '15.3', kept: '31.3%', pos: '156,113', neg: '741,066', per: '4.75' };

  // ---- options (all four variants), saved ----------------------------------------------
  var KEY = 'feice-data-lab-v1';
  var KEY2 = 'feice-data-lab-v2';
  var DEF = { focus: 'halo', count: 'static', chips: 'paper', below: 'none', halo: 'soft', hpad: 'mid', nlay: 'foot', neg: 'both', steps: 'cumul', rlast: 'none', rex: 'own', lgpos: 'right' };
  var OPTS = [
    ['Example figure (9)', [['lgpos', 'legend', [['right', 'top right'], ['top', 'top, under the title']]]]],
    ['Result row (8)', [['rlast', 'step 4 (Select)', [['none', 'no number'], ['ratio', '4.75 per positive'], ['echo', 'the two totals again']]],
      ['rex', 'example', [['own', 'as drawn in each'], ['rows', 'two rows'], ['compact', 'two rows, compact'], ['axis', 'one shared axis']]]]],
    ['Steps (5)', [['nlay', 'numbers', [['foot', 'at the foot of each step'], ['top', 'above each step'], ['band', 'one band under the steps']]],
      ['neg', 'hard negatives', [['total', '741,066'], ['ratio', '4.75 per positive'], ['both', 'both']]],
      ['steps', 'steps when in view', [['cumul', 'light in turn, stay purple'], ['one', 'light in turn, then fade'], ['off', 'no animation']]]]],
    ['Under the steps (5–7)', [['below', 'show', [['none', 'nothing'], ['strip', 'example, one line'], ['side', 'example, beside the last line'], ['mini', 'example, full (C)'], ['ct', 'training examples (page)'], ['both', 'full example + training examples']]]]],
    ['Figure', [['focus', 'current stage (the figure keeps its colours)', [['dash', 'dashed outline'], ['halo', 'soft halo'], ['bar', 'bar underneath'], ['none', 'nothing']]],
      ['halo', 'soft halo · look', [['soft', 'soft (first)'], ['light', 'lighter'], ['wash', 'wash, no line'], ['glow', 'glow only'], ['ring', 'thin ring'], ['deep', 'deeper'], ['dim', 'soft + fade the rest']]],
      ['hpad', 'soft halo · margin', [['tight', 'tight'], ['mid', 'medium'], ['loose', 'loose']]]]],
    ['Numbers', [['count', 'when they appear', [['up', 'count up'], ['static', 'static']]]]],
    ['Earlier, detailed proposals', [['chips', 'tuples in the filter detail', [['paper', 'plain (paper)'], ['tinted', 'tinted by outcome']]]]]
  ];
  var O = JSON.parse(JSON.stringify({"focus": "halo", "halo": "soft", "hpad": "loose", "count": "static", "chips": "paper", "below": "none", "nlay": "foot", "neg": "both", "steps": "cumul", "rlast": "none", "rex": "own", "lgpos": "right", "_v3": 1}));   // the page: fixed options
  if (['dash', 'halo', 'bar', 'none'].indexOf(O.focus) < 0) O.focus = 'dash';
  if (false) { O.count = 'static'; O.below = 'none'; O.focus = 'halo'; O._v3 = 1; try { localStorage.setItem(KEY2, JSON.stringify(O)); } catch (e) {} }
  function save() { try { localStorage.setItem(KEY2, JSON.stringify(O)); } catch (e) {} }
  function applyOpts() { Object.keys(O).forEach(function (k) { document.documentElement.setAttribute('data-d' + k, O[k]); }); }

  function Timers() { var t = []; return { add: function (f, ms) { t.push(setTimeout(f, reduce ? 0 : ms)); }, clear: function () { t.forEach(clearTimeout); t = []; } }; }
  function chip(t, cls) { return '<span class="d-chip' + (cls ? ' ' + cls : '') + '">' + t + '</span>'; }
  function countTo(el, to, ms) {            // '156,113' / '48.9' / '31.3%'
    var s = String(to), dec = (s.split('.')[1] || '').replace(/\D/g, '').length, pct = /%$/.test(s), n = parseFloat(s.replace(/,/g, ''));
    function fmt(v) { var x = v.toFixed(dec); if (!dec) x = Math.round(v).toLocaleString('en-US'); return x + (pct ? '%' : ''); }
    if (O.count !== 'up' || reduce) { el.textContent = s; return; }
    var t0 = performance.now(); (function f(t) { var p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(n * e); if (p < 1) requestAnimationFrame(f); else el.textContent = s; })(t0);
  }
  function onVisible(el, f, th) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); f(); } }, { threshold: th || 0.4 }); io.observe(el); }

  // ---- the paper's data-generation figure, redrawn (each element tagged with its stage) ----
  var STAGES = [
    { n: 1, t: 'Candidate captions', s: 'one per DOCCI image' },
    { n: 2, t: 'Parsing', s: 'both captions into tuples' },
    { n: 3, t: 'LLM filter', s: 'drops tuples with no likely match' },
    { n: 4, t: 'LLM matching', s: 'a positive and hard negatives' }];
  function figure() {
    function box(x, y, w, h, s, cls, inner) { return '<g data-s="' + s + '" class="' + (cls || '') + '"><rect class="f-bx" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="26"/>' + inner + '</g>'; }
    function math(x, y, base, sub, sup) {
      if (!sup) return '<text class="f-m" x="' + x + '" y="' + y + '" text-anchor="middle">' + base + '<tspan class="f-sub" dy="12">' + sub + '</tspan></text>';
      // Φ with a stacked superscript and subscript (as Φ^filter_LLM in the paper)
      return '<text class="f-m" x="' + (x - 40) + '" y="' + (y + 14) + '" text-anchor="middle">' + base + '</text><text class="f-ss" x="' + (x - 18) + '" y="' + (y - 4) + '">' + sup + '</text><text class="f-ss" x="' + (x - 18) + '" y="' + (y + 29) + '">' + sub + '</text>';
    }
    function stack(x, y, s, base, sub, tilde) { return '<g data-s="' + s + '">' + [16, 8, 0].map(function (d) { return '<rect class="f-bx" x="' + (x + d) + '" y="' + (y - d) + '" width="128" height="122" rx="22"/>'; }).join('') + math(x + 64, y + 74, '<tspan class="f-t">𝒯</tspan>', sub) + (tilde ? '<path class="f-tilde" d="M' + (x + 20) + ' ' + (y + 24) + ' q 8 -9 16 0 t 16 0"/>' : '') + '</g>'; }
    function ar(x1, y1, x2, y2, s) { return '<path class="f-ar" data-s="' + s + '" d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" marker-end="url(#dah)"/>'; }
    return '<svg class="d-fig" viewBox="0 0 2130 356" role="img" aria-label="Synthetic contrastive data generation: captions, parsing, LLM filter, LLM matching">' +
      '<defs><marker id="dah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="f-head"/></marker>' +
      '<clipPath id="dimg"><rect x="10" y="16" width="134" height="322" rx="24"/></clipPath></defs>' +
      '<g data-s="1"><image href="' + IMG + '" x="10" y="16" width="134" height="322" preserveAspectRatio="xMidYMid slice" clip-path="url(#dimg)"/><rect class="f-bx f-nofill" x="10" y="16" width="134" height="322" rx="24"/></g>' +
      ar(156, 84, 196, 84, 1) + ar(156, 272, 196, 272, 1) +
      box(210, 20, 158, 130, 1, 'f-human', '<text class="f-lab" x="289" y="95" text-anchor="middle">human</text>') +
      box(210, 206, 158, 130, 1, 'f-cap', math(289, 280, '<tspan class="f-phi">Φ</tspan>', 'cap')) +
      ar(380, 84, 420, 84, 1) + ar(380, 272, 420, 272, 1) +
      box(434, 20, 158, 130, 1, '', math(513, 96, '<tspan class="f-it">C</tspan>', 'ref')) +
      box(434, 206, 158, 130, 1, '', math(513, 282, '<tspan class="f-it">C</tspan>', 'cand')) +
      ar(604, 84, 644, 84, 2) + ar(604, 272, 644, 272, 2) +
      box(658, 20, 160, 316, 2, 'f-parse', '<text class="f-lab" x="738" y="186" text-anchor="middle">parser</text>') +
      '<path class="f-ln" data-s="2" d="M830 84 H1100" marker-end="url(#dah)"/><path class="f-ln" data-s="3" d="M965 84 V196" marker-end="url(#dah)"/>' +
      ar(830, 272, 878, 272, 3) +
      box(892, 208, 148, 128, 3, 'f-llm', math(966, 278, '<tspan class="f-phi">Φ</tspan>', 'LLM', 'filter')) +
      ar(1052, 272, 1100, 272, 3) +
      stack(1116, 26, 2, '', 'ref') + stack(1116, 214, 3, '', 'cand', true) +
      ar(1270, 84, 1326, 84, 4) + ar(1270, 272, 1326, 272, 4) +
      box(1340, 22, 150, 314, 4, 'f-llm', math(1415, 186, '<tspan class="f-phi">Φ</tspan>', 'LLM', 'match')) +
      ar(1502, 178, 1548, 178, 4) +
      '<g data-s="4"><path class="f-pos" d="M1626 146 V110 Q1626 50 1690 50 H1700"/><path class="f-neg" d="M1626 210 V250 Q1626 304 1690 304 H1700"/>' +
      '<rect class="f-bx" x="1560" y="146" width="306" height="64" rx="16"/><text class="f-tup" x="1713" y="188" text-anchor="middle">(skin, gray)</text>' +
      '<rect class="f-bx f-p" x="1700" y="18" width="400" height="64" rx="16"/><text class="f-tup" x="1900" y="60" text-anchor="middle">(elephant, gray)</text>' +
      '<rect class="f-bx f-n" x="1716" y="262" width="400" height="64" rx="16"/><rect class="f-bx f-n" x="1708" y="270" width="400" height="64" rx="16"/><rect class="f-bx f-n" x="1700" y="278" width="400" height="64" rx="16"/><text class="f-tup" x="1900" y="320" text-anchor="middle">(elephant, large)</text>' +
      '<text class="f-cal" x="1590" y="66" text-anchor="middle">𝒫</text><text class="f-cal" x="1584" y="318" text-anchor="middle">𝒩</text></g>' +
      '<g class="f-focus"></g></svg>';
  }
  function figFocus(host, s) {
    O.halo = document.documentElement.getAttribute('data-datahalo') || O.halo;   // the page's Design picker
    host.setAttribute('data-fs', s || 0);
    var svg = host.querySelector('.d-fig'), g = svg && svg.querySelector('.f-focus'); if (!g) return;
    g.innerHTML = ''; svg.querySelectorAll('.f-dim').forEach(function (e) { e.classList.remove('f-dim'); }); if (!s || O.focus === 'none') return;
    if (O.focus === 'halo' && O.halo === 'dim') svg.querySelectorAll('svg > [data-s], svg > g[data-s], svg > path[data-s]').forEach(function (e) { if (e.getAttribute('data-s') != s) e.classList.add('f-dim'); });
    var x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
    svg.querySelectorAll('[data-s="' + s + '"]').forEach(function (e) { if (e.closest('.f-focus') || e.matches('.f-ar, .f-ln')) return; /* boxes only: the arrows would stretch the outline */ var b = e.getBBox(); x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y); x2 = Math.max(x2, b.x + b.width); y2 = Math.max(y2, b.y + b.height); });
    var p = O.focus === 'halo' ? ({ tight: 5, mid: 9, loose: 16 })[O.hpad] || 9 : 9; x1 -= p; y1 -= p; x2 += p; y2 += p; if (O.focus !== 'halo') { y1 = Math.max(2, y1); y2 = Math.min(354, y2); }
    if (O.focus === 'bar') g.innerHTML = '<rect class="ff-bar" x="' + x1 + '" y="' + (y2 - 2) + '" width="' + (x2 - x1) + '" height="7" rx="3.5"/>';
    else g.innerHTML = '<rect class="ff-' + (O.focus === 'halo' ? 'halo hv-' + O.halo : 'dash') + '" x="' + x1 + '" y="' + y1 + '" width="' + (x2 - x1) + '" height="' + (y2 - y1) + '" rx="22"/>';
  }

  // ---- stage details on the example (shared by A, B, C) -------------------------------
  var DETAIL = {
    1: function (h) {
      h.innerHTML = '<div class="dd dd-cap"><img src="' + IMG + '" alt="">' +
        '<div class="dd-capcol"><div class="dd-capc ref"><small>reference · human, from DOCCI</small>' + CAP_R + '</div>' +
        '<div class="dd-capc cand"><small>candidate · InternVL2-26B or Qwen2.5-VL-7B, picked at random</small>' + CAP_C + '</div>' +
        '<p class="dd-note">Two captioning models, so the candidates make varied errors.</p></div>' +
        '<div class="dd-stat"><b data-n="' + NUM.pairs + '">' + NUM.pairs + '</b><span>DOCCI image–reference pairs, CapArena images removed</span></div></div>';
      return { play: function () { var b = h.querySelector('[data-n]'); countTo(b, b.dataset.n, 1100); h.querySelector('.dd-capc.cand').classList.remove('in'); void h.offsetWidth; h.querySelector('.dd-capc.cand').classList.add('in'); }, stop: function () {} };
    },
    2: function (h) {
      h.innerHTML = '<div class="dd dd-parse"><div class="dd-col"><small>candidate tuples</small><div class="dd-chips c">' + CAND.map(function (t) { return chip(t); }).join('') + '</div></div>' +
        '<div class="dd-col"><small>reference tuples</small><div class="dd-chips r">' + REF.map(function (t) { return chip(t); }).join('') + '</div></div>' +
        '<div class="dd-stat"><b data-n="' + NUM.tin + '">' + NUM.tin + '</b><span>candidate tuples per caption on average: DOCCI captions are long</span></div></div>';
      var T = Timers();
      return { play: function () { T.clear(); var cs = h.querySelectorAll('.d-chip'); cs.forEach(function (c) { c.classList.add('pre'); }); cs.forEach(function (c, i) { T.add(function () { c.classList.remove('pre'); }, 120 + i * 130); }); var b = h.querySelector('[data-n]'); countTo(b, b.dataset.n, 1300); }, stop: T.clear };
    },
    3: function (h) {
      h.innerHTML = '<div class="dd dd-filter"><div class="dd-col"><small>candidate tuples, filtered against the reference tuples</small><div class="dd-chips c">' +
        CAND.map(function (t, i) { return chip(t, KEEP[i] ? 'keep' : 'drop'); }).join('') + '</div>' +
        '<p class="dd-note">Recall-oriented: a tuple stays if it <i>might</i> have a match. One call per caption, so the costly matching step sees far fewer tuples.</p></div>' +
        '<div class="dd-stat"><b><span data-n="' + NUM.tin + '">' + NUM.tin + '</span> → <span data-n="' + NUM.tout + '">' + NUM.tout + '</span></b><span>candidate tuples per caption, ' + NUM.kept + ' kept</span></div></div>';
      var T = Timers();
      return { play: function () {
        T.clear(); var dd = h.querySelector('.dd'); dd.classList.remove('done'); var n = h.querySelectorAll('[data-n]'); n[1].textContent = NUM.tin;
        T.add(function () { dd.classList.add('done'); countTo(n[1], NUM.tout, 1200); }, 700);
      }, stop: T.clear };
    },
    4: function (h) {
      var rows = Object.keys(MATCH).map(function (j) {
        var m = MATCH[j];
        return '<div class="dd-trow"><span class="dd-a">' + chip(CAND[j], 'anchor') + '</span><span class="dd-arw">→</span><span class="dd-p">' + chip(REF[m.p], 'pos') + '</span><span class="dd-n">' + m.n.map(function (k) { return chip(REF[k], 'neg'); }).join('') + '</span></div>';
      }).join('');
      h.innerHTML = '<div class="dd dd-match"><div class="dd-col"><div class="dd-thead"><span>anchor (candidate)</span><span></span><span>positive 𝒫</span><span>hard negatives 𝒩</span></div>' + rows +
        '<p class="dd-note">One LLM call per kept tuple (Qwen3.5-35B-A3B, with thinking), against the reference tuples. Run once, about 67 h on 16 H100s; never at evaluation.</p></div>' +
        '<div class="dd-stat two"><b data-n="' + NUM.pos + '">' + NUM.pos + '</b><span>positive pairs</span><b data-n="' + NUM.neg + '">' + NUM.neg + '</b><span>hard negatives, ' + NUM.per + ' per positive · split 95/5 by caption</span></div></div>';
      var T = Timers();
      return { play: function () {
        T.clear(); var rs = h.querySelectorAll('.dd-trow'); rs.forEach(function (r) { r.classList.add('pre'); });
        rs.forEach(function (r, i) { T.add(function () { r.classList.remove('pre'); }, 150 + i * 650); });
        h.querySelectorAll('[data-n]').forEach(function (b, i) { T.add(function () { countTo(b, b.dataset.n, 1300); }, 150 + i * 300); });
      }, stop: T.clear };
    }
  };

  // ======== A · figure + cards that unwrap (as the method section) ========
  function variantA(host) {
    host.innerHTML = '<div class="plate a-fig" data-fs="0">' + figure() + '</div>' +
      '<div class="a-cards">' + STAGES.map(function (s) { return '<button class="a-card" data-s="' + s.n + '"><span class="a-num">' + s.n + '</span><b>' + s.t + '</b><span class="a-big">' + [NUM.pairs, NUM.tin + ' tuples', NUM.tout + ' kept', NUM.pos][s.n - 1] + '</span><span class="a-sub">' + ['image–reference pairs', 'per candidate caption', 'per caption (' + NUM.kept + ')', 'positives · ' + NUM.neg + ' negatives'][s.n - 1] + '</span><i class="a-chev"></i></button>'; }).join('') + '</div>' +
      '<div class="a-detail"><div class="a-din"><div class="a-dpad"><div class="a-dhead"><span class="a-dt"></span><button class="a-replay">↻ replay</button></div><div class="a-dbody"></div></div></div></div>';
    var fig = host.querySelector('.a-fig'), det = host.querySelector('.a-detail'), body = host.querySelector('.a-dbody'), open = 0, cur = null;
    function setOpen(s) {
      open = open === s ? 0 : s; host.setAttribute('data-open', open); figFocus(fig, open);
      host.querySelectorAll('.a-card').forEach(function (c) { c.classList.toggle('open', +c.dataset.s === open); });
      det.style.setProperty('--ax', ((open || 1) * 2 - 1) / 8 * 100 + '%');
      if (cur) cur.stop();
      if (open) { host.querySelector('.a-dt').innerHTML = '<span class="a-num sm">' + open + '</span>' + STAGES[open - 1].t + ' <span>on the example</span>'; cur = DETAIL[open](body); setTimeout(cur.play, reduce ? 0 : 300); }
    }
    host.querySelectorAll('.a-card').forEach(function (c) {
      c.addEventListener('click', function () { setOpen(+c.dataset.s); });
      c.addEventListener('mouseenter', function () { if (!open) figFocus(fig, +c.dataset.s); });
      c.addEventListener('mouseleave', function () { if (!open) figFocus(fig, 0); });
    });
    fig.addEventListener('click', function (e) { var g = e.target.closest('[data-s]'); if (g) setOpen(+g.getAttribute('data-s')); });
    host.querySelector('.a-replay').addEventListener('click', function () { if (cur) cur.play(); });
    onVisible(host, function () { host.querySelectorAll('.a-big').forEach(function (b, i) { var m = /^[\d.,]+/.exec(b.textContent); if (!m) return; var rest = b.textContent.slice(m[0].length); b.innerHTML = '<span></span>' + rest; countTo(b.firstChild, m[0], 1200 + i * 150); }); });
  }

  // ======== B · narrated steps (as the teaser) ========
  var B_TX = [
    'We start from 11,220 DOCCI images with detailed human captions. For each, one of two captioning models writes a candidate.',
    'Both captions are parsed into tuples, as at evaluation.',
    'An LLM drops the candidate tuples that have no likely match in the reference, keeping about a third.',
    'For each remaining tuple, an LLM picks its positive in the reference and hard negatives. This gives 156,113 positives and 741,066 hard negatives to train the encoder contrastively.'];
  function variantB(host) {
    host.innerHTML = '<div class="b-grid"><div class="b-side"><div class="b-pp"><button class="b-play">▶ play</button><button class="b-skip">Skip ›</button></div><ol class="b-steps">' +
      STAGES.map(function (s, i) { return '<li data-i="' + i + '"><button><b>' + s.n + '</b>' + s.t + '</button><p>' + B_TX[i] + '</p></li>'; }).join('') + '</ol></div>' +
      '<div class="b-main"><div class="plate b-fig" data-fs="0">' + figure() + '</div><div class="b-stage"></div>' +
      '<div class="b-funnel">' + [['pairs', NUM.pairs, 'image–caption pairs'], ['tin', NUM.tin, 'tuples / caption'], ['tout', NUM.tout, 'kept / caption'], ['pos', NUM.pos, 'positives'], ['neg', NUM.neg, 'hard negatives']].map(function (x, i) { return '<div class="bf" data-k="' + x[0] + '" data-i="' + [0, 1, 2, 3, 3][i] + '"><b>' + x[1] + '</b><span>' + x[2] + '</span></div>'; }).join('') + '</div></div></div>';
    var fig = host.querySelector('.b-fig'), stage = host.querySelector('.b-stage'), lis = host.querySelectorAll('.b-steps li'), cur = null, i = -1, playing = false, timer = null, DUR = 6200;
    function go(n, from) {
      i = n; figFocus(fig, n + 1); lis.forEach(function (l, k) { l.classList.toggle('on', k === n); l.classList.toggle('done', k < n); });
      host.querySelectorAll('.bf').forEach(function (f) { var on = +f.dataset.i <= n; if (on && !f.classList.contains('on')) { var b = f.querySelector('b'); countTo(b, b.textContent.replace(/[^\d.,%]/g, '') || b.textContent, 1100); } f.classList.toggle('on', on); f.classList.toggle('cur', +f.dataset.i === n); });
      if (cur) cur.stop(); stage.classList.remove('in'); void stage.offsetWidth; cur = DETAIL[n + 1](stage); stage.classList.add('in'); setTimeout(cur.play, reduce ? 0 : 250);
      host.querySelector('.b-play').textContent = playing ? '❚❚ pause' : n === 3 ? '↻ replay' : '▶ play';
    }
    function play(n) { clearTimeout(timer); playing = true; go(n); timer = setTimeout(function () { if (n < 3) play(n + 1); else { playing = false; go(3); host.classList.add('ended'); } }, DUR); }
    host.querySelector('.b-play').addEventListener('click', function () { if (playing) { playing = false; clearTimeout(timer); go(i); } else { host.classList.remove('ended'); play(i === 3 || i < 0 ? 0 : i); } });
    host.querySelector('.b-skip').addEventListener('click', function () { clearTimeout(timer); playing = false; go(3); host.classList.add('ended'); });
    lis.forEach(function (l, k) { l.querySelector('button').addEventListener('click', function () { clearTimeout(timer); playing = false; host.classList.remove('ended'); go(k); }); });
    go(0); onVisible(host, function () { play(0); });
  }

  // ======== C · one anchor's journey, then what training changes ========
  function variantC(host) {
    host.innerHTML = '<div class="c-bar"><button class="c-play">▶ play</button><span class="c-lab"></span></div><div class="c-track">' +
      '<div class="c-col" data-k="0"><small>1 · candidate caption</small><p class="c-cap">A young elephant with <mark>gray skin</mark> roams a meadow.</p></div>' +
      '<div class="c-col" data-k="1"><small>2 · parsed</small>' + chip('(skin, gray)', 'anchor') + '</div>' +
      '<div class="c-col" data-k="2"><small>3 · LLM filter</small>' + chip('(skin, gray)', 'anchor') + '<span class="c-ok">kept: the reference may say it</span></div>' +
      '<div class="c-col" data-k="3"><small>4 · LLM matching</small><div class="c-pn">' + chip('(elephant, gray)', 'pos') + chip('(elephant, large)', 'neg') + '</div></div>' +
      '<div class="c-col c-train" data-k="4"><small>5 · contrastive training (InfoNCE)</small><svg class="c-plane" viewBox="0 0 290 180"><circle class="cp-grid" cx="100" cy="95" r="72"/>' +
      '<line class="cp-l pos" x1="90" y1="85" x2="0" y2="0"/><line class="cp-l neg" x1="90" y1="85" x2="0" y2="0"/>' +
      '<g class="cp-d anc"><circle r="7"/><text x="0" y="22" text-anchor="middle">(skin, gray)</text></g><g class="cp-d pos"><circle r="7"/><text x="0" y="-13" text-anchor="middle">(elephant, gray)</text></g><g class="cp-d neg"><circle r="7"/><text x="-12" y="4" text-anchor="end">(elephant, large)</text></g></svg>' +
      '<div class="c-sims"><div><span>with (elephant, gray)</span><b class="s-p">0.91</b></div><div><span>with (elephant, large)</span><b class="s-n">0.89</b></div></div></div></div>' +
      '<p class="c-end">After training, the same encoder gives the teaser’s values: matching facts stay above δ = 0.5, related but different facts fall below it.</p>';
    var cols = host.querySelectorAll('.c-col'), T = Timers(), svg = host.querySelector('.c-plane');
    var P0 = { anc: [100, 95], pos: [175, 48], neg: [200, 112] }, P1 = { anc: [100, 95], pos: [128, 52], neg: [275, 160] };
    function put(P) {
      ['anc', 'pos', 'neg'].forEach(function (k) { svg.querySelector('.cp-d.' + k).setAttribute('transform', 'translate(' + P[k][0] + ' ' + P[k][1] + ')'); });
      ['pos', 'neg'].forEach(function (k) { var l = svg.querySelector('.cp-l.' + k); l.setAttribute('x1', P.anc[0]); l.setAttribute('y1', P.anc[1]); l.setAttribute('x2', P[k][0]); l.setAttribute('y2', P[k][1]); });
    }
    function tween(a, b, ms) { var t0 = performance.now(); (function f(t) { var p = Math.min(1, (t - t0) / ms), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, P = {}; Object.keys(a).forEach(function (k) { P[k] = [a[k][0] + (b[k][0] - a[k][0]) * e, a[k][1] + (b[k][1] - a[k][1]) * e]; }); put(P); if (p < 1) requestAnimationFrame(f); })(t0); }
    function num(el, a, b, ms) { var t0 = performance.now(); (function f(t) { var p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 3); el.textContent = (a + (b - a) * e).toFixed(2); if (p < 1) requestAnimationFrame(f); })(t0); }
    var LAB = ['the fact, in its caption', 'parsed into a tuple', 'kept by the filter', 'the LLM picks a positive and a hard negative', 'training pulls the positive in and pushes the negative out'];
    function play() {
      T.clear(); host.classList.remove('done'); put(P0); host.querySelector('.s-p').textContent = '0.91'; host.querySelector('.s-n').textContent = '0.89';
      cols.forEach(function (c) { c.classList.remove('on', 'cur'); });
      cols.forEach(function (c, k) { T.add(function () { cols.forEach(function (x) { x.classList.remove('cur'); }); c.classList.add('on', 'cur'); host.querySelector('.c-lab').textContent = LAB[k]; }, 200 + k * 1700); });
      T.add(function () { tween(P0, P1, 1600); num(host.querySelector('.s-p'), .91, .80, 1600); num(host.querySelector('.s-n'), .89, .36, 1600); }, 200 + 4 * 1700 + 700);
      T.add(function () { host.classList.add('done'); }, 200 + 4 * 1700 + 2500);
    }
    put(P0); host.querySelector('.c-play').addEventListener('click', play); onVisible(host, play);
  }

  // ======== D · sober: figure + numbers under their stage ========
  function variantD(host) {
    var X = [[0, 28.1], [30.6, 60.9], [41.6, 60.9], [62.4, 100]];   // % of the figure's width per stage
    host.innerHTML = '<div class="plate d-figp" data-fs="0">' + figure() + '</div><div class="d-strip">' +
      [[NUM.pairs, 'DOCCI image–reference pairs, each given a candidate from one of two captioning models'], [NUM.tin + ' → ' + NUM.tout, 'candidate tuples per caption after the recall-oriented LLM filter'], [NUM.pos, 'positive tuple pairs selected by the LLM matcher'], [NUM.neg, 'hard negatives, about ' + NUM.per + ' per positive, for InfoNCE']]
        .map(function (x, i) { return '<div class="ds" data-s="' + [1, 3, 4, 4][i] + '"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>' +
      '<div class="d-trip"><span>e.g.</span>' + chip('anchor (skin, gray)', 'anchor') + '→' + chip('positive (elephant, gray)', 'pos') + chip('hard negative (elephant, large)', 'neg') + '</div>';
    var fig = host.querySelector('.d-figp');
    host.querySelectorAll('.ds').forEach(function (d) { d.addEventListener('mouseenter', function () { figFocus(fig, +d.dataset.s); d.classList.add('hl'); }); d.addEventListener('mouseleave', function () { figFocus(fig, 0); d.classList.remove('hl'); }); });
    fig.addEventListener('mousemove', function (e) { var g = e.target.closest('[data-s]'), s = g ? +g.getAttribute('data-s') : 0; figFocus(fig, s); host.querySelectorAll('.ds').forEach(function (d) { d.classList.toggle('hl', +d.dataset.s === s); }); });
    fig.addEventListener('mouseleave', function () { figFocus(fig, 0); host.querySelectorAll('.ds').forEach(function (d) { d.classList.remove('hl'); }); });
    onVisible(host, function () { host.querySelectorAll('.ds b').forEach(function (b, i) { var parts = b.textContent.split(' → '); b.innerHTML = parts.map(function () { return '<span></span>'; }).join(' → '); parts.forEach(function (p, k) { countTo(b.children[k], p, 1100 + i * 150); }); }); });
  }

  // ---- floating picker (as in the teaser lab) ----
  function Picker() {
    var p = document.createElement('div'); p.className = 'dl-picker';
    p.innerHTML = '<button class="dl-tog" type="button">⚙ options <small>· all versions</small></button><div class="dl-body">' + OPTS.map(function (grp) {
      return '<h5>' + grp[0] + '</h5>' + grp[1].map(function (g) { return '<div class="dl-row"><span>' + g[1] + '</span><div class="dl-seg">' + g[2].map(function (v) { return '<button data-k="' + g[0] + '" data-v="' + v[0] + '" aria-pressed="' + (O[g[0]] === v[0]) + '">' + v[1] + '</button>'; }).join('') + '</div></div>'; }).join('');
    }).join('') + '<h5>Texts (5)</h5><div class="dl-foot"><button class="dl-edit" aria-pressed="false">✎ edit texts</button><button class="dl-tcopy">copy texts</button><button class="dl-treset">reset texts</button></div>' +
      '<div class="dl-foot"><button class="dl-copy">copy settings</button><button class="dl-reset">reset</button></div></div>';
    document.body.appendChild(p);
    try { if (localStorage.getItem('feice-data-picker-open') === '1') p.classList.add('open'); } catch (e) {}
    p.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('dl-tog')) { p.classList.toggle('open'); try { localStorage.setItem('feice-data-picker-open', p.classList.contains('open') ? '1' : '0'); } catch (x) {} return; }
      if (b.classList.contains('dl-copy')) { var t = JSON.stringify(O, null, 1); if (navigator.clipboard) navigator.clipboard.writeText(t); b.textContent = 'copied ✓'; setTimeout(function () { b.textContent = 'copy settings'; }, 1500); return; }
      if (b.classList.contains('dl-edit')) { editing = !editing; b.setAttribute('aria-pressed', editing); document.documentElement.classList.toggle('dl-editing', editing); applyTexts(); return; }
      if (b.classList.contains('dl-tcopy')) { var tt = JSON.stringify(texts, null, 2); if (navigator.clipboard) navigator.clipboard.writeText(tt); b.textContent = 'copied ✓'; setTimeout(function () { b.textContent = 'copy texts'; }, 1500); return; }
      if (b.classList.contains('dl-treset')) { texts = {}; try { localStorage.removeItem(TXT_KEY); } catch (x) {} location.reload(); return; }
      if (b.classList.contains('dl-reset')) { O = Object.assign({}, DEF, { _v3: 1 }); } else if (b.dataset.k) O[b.dataset.k] = b.dataset.v; else return;
      save(); applyOpts(); if (b.dataset.k === 'below') document.documentElement.setAttribute('data-contrast', O.below); p.querySelectorAll('[data-k]').forEach(function (x) { x.setAttribute('aria-pressed', O[x.dataset.k] === x.dataset.v); });
      if (['nlay', 'neg', 'steps', 'below'].indexOf(b.dataset.k) >= 0 || b.classList.contains('dl-reset')) { var h5 = document.querySelector('.d-s5'); if (h5) variant5(h5); }
      if (['rlast', 'rex', 'steps', 'lgpos'].indexOf(b.dataset.k) >= 0 || b.classList.contains('dl-reset')) { allR(); allF(); }
      document.querySelectorAll('[data-fs]').forEach(function (h) { figFocus(h, +h.getAttribute('data-fs')); });
    });
  }

  // ======== lighter proposals: the figure carries the section, the numbers stay short ========
  // stage spans in the figure (% of its width), for the numbers placed under their stage
  var SPAN = { cap: [0, 28.5], filt: [41, 60.5], match: [62.5, 100] };
  function under(cls, items) {   // [[span, html, stage]]
    return '<div class="' + cls + '">' + items.map(function (x) { var a = SPAN[x[0]]; return '<div class="u-it" data-s="' + x[2] + '" style="left:' + a[0] + '%; width:' + (a[1] - a[0]) + '%">' + x[1] + '</div>'; }).join('') + '</div>';
  }
  function hoverLink(host, fig) {
    host.querySelectorAll('.u-it, .st-dot').forEach(function (d) { d.addEventListener('mouseenter', function () { figFocus(fig, +d.dataset.s); d.classList.add('hl'); }); d.addEventListener('mouseleave', function () { figFocus(fig, 0); d.classList.remove('hl'); }); });
    fig.addEventListener('mousemove', function (e) { var g = e.target.closest('[data-s]'), s = g ? +g.getAttribute('data-s') : 0; figFocus(fig, s); host.querySelectorAll('.u-it').forEach(function (d) { d.classList.toggle('hl', +d.dataset.s === s); }); });
    fig.addEventListener('mouseleave', function () { figFocus(fig, 0); host.querySelectorAll('.u-it').forEach(function (d) { d.classList.remove('hl'); }); });
  }
  function counts(host) { onVisible(host, function () { host.querySelectorAll('[data-n]').forEach(function (b, i) { countTo(b, b.dataset.n, 1100 + i * 120); }); }); }
  function N(v) { return '<b data-n="' + v + '">' + v + '</b>'; }

  // 1 · numbers in a ruled strip, each under its stage
  function variant1(host) {
    host.innerHTML = '<div class="plate s-fig" data-fs="0">' + figure() + '</div>' +
      under('u-strip', [['cap', N(NUM.pairs) + '<span>image–reference pairs (DOCCI)</span>', 1], ['filt', N(NUM.tin) + ' → ' + N(NUM.tout) + '<span>candidate tuples per caption, after the filter</span>', 3],
        ['match', N(NUM.pos) + ' 𝒫 · ' + N(NUM.neg) + ' 𝒩<span>positive pairs · hard negatives (' + NUM.per + ' per positive)</span>', 4]]);
    hoverLink(host, host.querySelector('.s-fig')); counts(host);
  }
  // 2 · light callouts: a tick from the figure to a short number
  function variant2(host) {
    host.innerHTML = '<div class="plate s-fig" data-fs="0">' + figure() + '</div>' +
      under('u-call', [['cap', N(NUM.pairs) + ' <span>pairs</span>', 1], ['filt', N(NUM.tin) + ' → ' + N(NUM.tout) + ' <span>tuples / caption</span>', 3], ['match', N(NUM.pos) + ' <span>positives</span> · ' + N(NUM.neg) + ' <span>hard negatives</span>', 4]]);
    hoverLink(host, host.querySelector('.s-fig')); counts(host);
  }
  // 3 · four steps in one line each, under the figure (no detail panels)
  var ST = [['Captions', 'A human reference from DOCCI, and a candidate from one of two captioning models.'], ['Parsing', 'Both captions become tuples, as at evaluation.'], ['LLM filter', 'Candidate tuples with no likely match are dropped: ' + NUM.tin + ' → ' + NUM.tout + ' per caption.'], ['LLM matching', 'Each kept tuple gets a positive and hard negatives from the reference: ' + NUM.pos + ' and ' + NUM.neg + '.']];
  function variant3(host) {
    host.innerHTML = '<div class="plate s-fig" data-fs="0">' + figure() + '</div><ol class="st-line">' + ST.map(function (x, i) { return '<li class="st-dot" data-s="' + (i + 1) + '"><b>' + (i + 1) + '</b><strong>' + x[0] + '</strong><span>' + x[1] + '</span></li>'; }).join('') + '</ol>';
    var fig = host.querySelector('.s-fig'), lis = host.querySelectorAll('.st-dot'), k = 0, t = null;
    function at(n) { lis.forEach(function (l, i) { l.classList.toggle('on', i === n); }); figFocus(fig, n + 1); }
    lis.forEach(function (l, i) { l.addEventListener('mouseenter', function () { clearInterval(t); at(i); }); l.addEventListener('mouseleave', function () { lis.forEach(function (x) { x.classList.remove('on'); }); figFocus(fig, 0); }); });
    onVisible(host, function () { if (reduce) return; at(0); t = setInterval(function () { k++; if (k > 3) { clearInterval(t); lis.forEach(function (x) { x.classList.remove('on'); }); figFocus(fig, 0); return; } at(k); }, 2400); });
  }
  // 4 · the figure, then one sentence of numbers and the example triplet
  function variant4(host) {
    host.innerHTML = '<div class="plate s-fig" data-fs="0">' + figure() + '</div>' +
      '<p class="s-line">' + N(NUM.pairs) + ' image–caption pairs → ' + N(NUM.tin) + ' → ' + N(NUM.tout) + ' candidate tuples per caption → ' + N(NUM.pos) + ' positives and ' + N(NUM.neg) + ' hard negatives.</p>' +
      '<div class="d-trip"><span>e.g.</span>' + chip('anchor (skin, gray)', 'anchor') + '→' + chip('positive (elephant, gray)', 'pos') + chip('hard negative (elephant, large)', 'neg') + '</div>';
    counts(host);
  }

  // ======== 5–7 · the caption's four steps, with the numbers (from 3) ========
  var CS = [
    ['Generate', 'For each source image–reference pair, a captioning model generates a candidate caption.', [[NUM.pairs, 'image–reference pairs (DOCCI)']]],
    ['Parse', 'Candidate and reference are parsed into semantic tuples.', [[NUM.tin, 'tuples per candidate caption']]],
    ['Filter', 'A recall-oriented LLM filter removes candidate tuples unlikely to have reference matches.', [[NUM.tin + ' → ' + NUM.tout, 'tuples per caption (' + NUM.kept + ' kept)']]],
    ['Select', 'An LLM selects positive reference tuples and hard-negative non-matches.', [[NUM.pos, 'positives'], [NUM.neg, 'hard negatives']]]];
  var CLOSE = 'The resulting tuple triples fine-tune the FEICE embedding model. This labelling pipeline is used only for encoder training, never during metric evaluation.';
  function NN(v) { return v.split(' → ').map(function (x) { return '<b data-n="' + x + '">' + x + '</b>'; }).join(' → '); }
  // the minimal example (C, step 5): around (elephant, gray), training pulls the match in and pushes the near-miss out (paper values, Fig. 1)
  function miniPlane(wide) {
    return '<div class="mt' + (wide ? ' wide' : '') + '"><svg class="c-plane mt-plane" viewBox="0 0 290 180"><circle class="cp-grid" cx="100" cy="95" r="72"/>' +
      '<line class="cp-l pos" x1="0" y1="0" x2="0" y2="0"/><line class="cp-l neg" x1="0" y1="0" x2="0" y2="0"/>' +
      '<g class="cp-d anc"><circle r="7"/><text x="0" y="22" text-anchor="middle">(elephant, gray)</text></g><g class="cp-d pos"><circle r="7"/><text x="0" y="-13" text-anchor="middle">(skin, gray)</text></g><g class="cp-d neg"><circle r="7"/><text x="-12" y="4" text-anchor="end">(elephant, young)</text></g></svg>' +
      '<div class="mt-side"><div class="c-sims"><div><span>match · (skin, gray)</span><b class="s-p">0.91</b></div><div><span>near-miss · (elephant, young)</span><b class="s-n">0.92</b></div></div>' +
      '<p class="mt-cap">Before → after training. Values from the paper; δ = 0.5.</p><button class="mt-replay" type="button">↻ replay</button></div></div>';
  }
  function miniPlay(host) {
    var svg = host.querySelector('.mt-plane'); if (!svg) return;
    var P0 = { anc: [100, 95], pos: [168, 46], neg: [178, 128] }, P1 = { anc: [100, 95], pos: [132, 50], neg: [262, 158] };
    function put(P) {
      ['anc', 'pos', 'neg'].forEach(function (k) { svg.querySelector('.cp-d.' + k).setAttribute('transform', 'translate(' + P[k][0] + ' ' + P[k][1] + ')'); });
      ['pos', 'neg'].forEach(function (k) { var l = svg.querySelector('.cp-l.' + k); l.setAttribute('x1', P.anc[0]); l.setAttribute('y1', P.anc[1]); l.setAttribute('x2', P[k][0]); l.setAttribute('y2', P[k][1]); });
    }
    function run() {
      put(P0); var sp = host.querySelector('.s-p'), sn = host.querySelector('.s-n'); sp.textContent = '0.91'; sn.textContent = '0.92'; sn.classList.remove('lo');
      if (reduce) { put(P1); sp.textContent = '0.80'; sn.textContent = '0.41'; sn.classList.add('lo'); return; }
      setTimeout(function () {
        var t0 = performance.now(); (function f(t) { var p = Math.min(1, (t - t0) / 1600), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, P = {};
          Object.keys(P0).forEach(function (k) { P[k] = [P0[k][0] + (P1[k][0] - P0[k][0]) * e, P0[k][1] + (P1[k][1] - P0[k][1]) * e]; }); put(P);
          sp.textContent = (.91 + (.80 - .91) * e).toFixed(2); sn.textContent = (.92 + (.41 - .92) * e).toFixed(2); if (sn.textContent < '0.50') sn.classList.add('lo');
          if (p < 1) requestAnimationFrame(f); })(t0);
      }, 600);
    }
    put(P0); host.querySelector('.mt-replay').addEventListener('click', run); onVisible(host.querySelector('.mt'), run, 0.6);
  }
  function below(skipMini) {   // what sits under the steps (picker: Steps 5–7 · under the steps)
    var b = '';
    if (!skipMini) b += '<div class="bl bl-mini"><p class="bl-cap">The teaser’s facts, before and after training.</p>' + miniPlane(true) + '</div>';
    b += '<div class="bl bl-ct"><p class="bl-cap">What the contrastive training changes, on examples from the paper.</p><div class="ct" data-ct-widget></div></div>';
    return b;
  }
  function stepsCommon(host, n) {
    var fig = host.querySelector('.s-fig'), lis = host.querySelectorAll('.cs-it'), k = 0, t = null, seen = [];
    function count(i) { if (seen[i]) return; seen[i] = 1; lis[i] && lis[i].querySelectorAll('[data-n]').forEach(function (b) { countTo(b, b.dataset.n, 1000); }); }
    function at(i) { lis.forEach(function (l, j) { l.classList.toggle('on', j === i); }); figFocus(fig, i < 4 ? i + 1 : 0); count(i); }
    lis.forEach(function (l, i) { l.addEventListener('mouseenter', function () { clearInterval(t); at(i); }); l.addEventListener('mouseleave', function () { lis.forEach(function (x) { x.classList.remove('on'); }); figFocus(fig, 0); }); });
    onVisible(host, function () { if (reduce) { lis.forEach(function (l, i) { count(i); }); return; } at(0); t = setInterval(function () { k++; if (k >= n) { clearInterval(t); lis.forEach(function (x) { x.classList.remove('on'); }); figFocus(fig, 0); return; } at(k); }, 2400); });
    miniPlay(host);
  }
  // 5 · four columns: step, the caption's sentence, its numbers (static); options: layout, negatives, step marks; texts editable
  var NL = {   // number blocks: [value, label key, default label]
    pairs: [NUM.pairs, 'n-pairs', 'image–reference pairs (DOCCI)'],
    tin: [NUM.tin, 'n-tin', 'tuples per candidate caption'],
    flt: [NUM.tin + ' → ' + NUM.tout, 'n-flt', 'tuples per caption after the filter'],
    tout: [NUM.tout, 'n-tout', 'tuples kept per caption (' + NUM.kept + ')'],
    pos: [NUM.pos, 'n-pos', 'positive pairs'],
    neg: [NUM.neg, 'n-neg', 'hard negatives'],
    per: [NUM.per, 'n-per', 'hard negatives per positive'],
    negper: [NUM.neg, 'n-negper', 'hard negatives, ' + NUM.per + ' per positive'] };
  function nb(k, cls) { var x = NL[k]; return '<div class="nb' + (cls ? ' ' + cls : '') + '">' + x[0].split(' → ').map(function (v) { return '<b>' + v + '</b>'; }).join('<i>→</i>') + '<span data-edit="d5-' + x[1] + '">' + x[2] + '</span></div>'; }
  function negKeys() { return O.neg === 'ratio' ? ['pos', 'per'] : O.neg === 'both' ? ['pos', 'negper'] : ['pos', 'neg']; }
  function variant5(host) {
    if (host._t) clearInterval(host._t);
    var per = [['pairs'], ['tin'], [O.nlay === 'foot' ? 'flt' : 'tout'], negKeys()];
    var steps = CS.map(function (x, i) {
      var nums = '<div class="cs-n">' + per[i].map(function (k) { return nb(k); }).join('') + '</div>';
      return '<li class="cs-it" data-s="' + (i + 1) + '">' + (O.nlay === 'top' ? nums : '') +
        '<div class="cs-h"><b>' + (i + 1) + '</b><strong data-edit="d5-t' + (i + 1) + '">' + x[0] + '</strong></div><p data-edit="d5-s' + (i + 1) + '">' + x[1] + '</p>' +
        (O.nlay === 'foot' ? nums : '') + '</li>';
    }).join('');
    var band = O.nlay !== 'band' ? '' : '<div class="cs-band">' + ['pairs', 'tin', 'tout'].concat(negKeys()).map(function (k, i, arr) { return nb(k) + (i < arr.length - 1 ? '<span class="cs-sep">' + (i === 3 ? '·' : '›') + '</span>' : ''); }).join('') + '</div>';
    host.innerHTML = '<div class="plate s-fig" data-fs="0">' + figure() + '</div><ol class="cs cs5 nl-' + O.nlay + '">' + steps + '</ol>' + band +
      (O.below === 'side' ? '<div class="cs-closeside"><p class="cs-close" data-edit="d5-close">' + CLOSE + '</p>' + sidePlane() + '</div>' : '<p class="cs-close" data-edit="d5-close">' + CLOSE + '</p>') +
      (O.below === 'strip' ? stripEx() : '') + below();
    host.setAttribute('data-steps', O.steps);
    applyTexts(host); miniPlay(host); compactPlay(host);
    var fig = host.querySelector('.s-fig'), lis = host.querySelectorAll('.cs-it'), k = 0;
    function mark(i) { lis.forEach(function (l, j) { l.classList.toggle('on', O.steps === 'cumul' ? j <= i : j === i); l.classList.toggle('cur', j === i); }); figFocus(fig, i >= 0 ? i + 1 : 0); }
    function end() { clearInterval(host._t); host._t = null; lis.forEach(function (l) { l.classList.remove('cur'); if (O.steps !== 'cumul') l.classList.remove('on'); }); figFocus(fig, 0); host._done = true; }
    lis.forEach(function (l, i) {
      l.addEventListener('mouseenter', function () { if (editing) return; if (host._t) end(); l.classList.add('hov'); figFocus(fig, i + 1); });
      l.addEventListener('mouseleave', function () { l.classList.remove('hov'); figFocus(fig, 0); });
    });
    if (O.steps === 'off') return;
    if (host._done || reduce) { if (O.steps === 'cumul') lis.forEach(function (l) { l.classList.add('on'); }); return; }
    onVisible(host, function () { if (host._done) return; mark(0); host._t = setInterval(function () { k++; if (k > 3) return end(); mark(k); }, 1300); });
  }

  // compact forms of the minimal example (teaser facts, paper values)
  function stripEx() {
    return '<div class="ex-strip"><span class="ex-lab" data-edit="d5-exlab">After training, on the teaser’s facts:</span>' + chip('(elephant, gray)', 'anchor') +
      '<span class="ex-pair"><i>with</i>' + chip('(skin, gray)', 'pos') + '<span class="ex-v"><s>0.91</s> → <b class="ok">0.80</b></span></span>' +
      '<span class="ex-pair"><i>with</i>' + chip('(elephant, young)', 'neg') + '<span class="ex-v"><s>0.92</s> → <b class="lo">0.41</b></span></span>' +
      '</div>';
  }
  function sidePlane() {
    return '<div class="ex-side"><svg class="ex-plane" viewBox="0 0 250 96"><circle class="cp-grid" cx="62" cy="52" r="40"/>' +
      '<line class="cp-l pos"/><line class="cp-l neg"/><g class="cp-d anc"><circle r="5.5"/><text x="0" y="18" text-anchor="middle">(elephant, gray)</text></g>' +
      '<g class="cp-d pos"><circle r="5.5"/><text x="9" y="4">(skin, gray)</text></g><g class="cp-d neg"><circle r="5.5"/><text x="-9" y="4" text-anchor="end">(elephant, young)</text></g></svg>' +
      '<div class="ex-vals"><span>match <b class="ok" data-a="0.91" data-to="0.80">0.91</b></span><span>near-miss <b class="lo" data-a="0.92" data-to="0.41">0.92</b></span></div></div>';
  }
  function compactPlay(host) {
    var svg = host.querySelector('.ex-plane');
    if (svg) {
      var A = [62, 52], P0 = { pos: [104, 22], neg: [112, 70] }, P1 = { pos: [84, 20], neg: [226, 84] };
      var put = function (P) {
        svg.querySelector('.cp-d.anc').setAttribute('transform', 'translate(' + A + ')');
        ['pos', 'neg'].forEach(function (k) { svg.querySelector('.cp-d.' + k).setAttribute('transform', 'translate(' + P[k] + ')'); var l = svg.querySelector('.cp-l.' + k); l.setAttribute('x1', A[0]); l.setAttribute('y1', A[1]); l.setAttribute('x2', P[k][0]); l.setAttribute('y2', P[k][1]); });
      };
      var bs = host.querySelectorAll('.ex-vals b');
      var run = function () {
        if (reduce || O.steps === 'off') { put(P1); bs.forEach(function (b) { b.textContent = b.dataset.to; }); return; }
        put(P0); var t0 = performance.now(); (function f(t) { var p = Math.min(1, (t - t0) / 1400), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, P = {};
          ['pos', 'neg'].forEach(function (k) { P[k] = [P0[k][0] + (P1[k][0] - P0[k][0]) * e, P0[k][1] + (P1[k][1] - P0[k][1]) * e]; }); put(P);
          bs.forEach(function (b) { b.textContent = (+b.dataset.a + (+b.dataset.to - b.dataset.a) * e).toFixed(2); });
          if (p < 1) requestAnimationFrame(f); })(t0);
      };
      put(host._done ? P1 : P0); if (host._done) bs.forEach(function (b) { b.textContent = b.dataset.to; }); else onVisible(svg, function () { setTimeout(run, 5400); }, 0.8);
      svg.addEventListener('click', run);
    }
  }

  // ======== 8 · steps with the numbers in the text, then a result row: sentence + final numbers + the example ========
  var LAST = {
    none: 'For each candidate tuple, an LLM selects a positive reference tuple and hard-negative non-matches.',
    ratio: 'An LLM selects positive reference tuples and hard-negative non-matches, about ' + NUM.per + ' per positive.',
    echo: 'An LLM selects positive reference tuples and hard-negative non-matches: ' + NN(NUM.pos) + ' positives, ' + NN(NUM.neg) + ' hard negatives.' };
  function stepsR(kind) {
    var st = [['Generate', 'For each of the ' + NN(NUM.pairs) + ' source DOCCI image–reference pairs, we generate a candidate caption from one of two captioning models.'],
      ['Parse', 'Candidate and reference are parsed into semantic tuples, yielding ' + NN(NUM.tin) + ' per candidate caption on average.'],
      ['Filter', 'A recall-oriented LLM filter removes candidate tuples unlikely to have reference matches.<br>' + NN(NUM.tin + ' → ' + NUM.tout) + ' per caption.'],
      ['Select', LAST[O.rlast]]];
    return '<ol class="cs cs6 r-steps">' + st.map(function (x, i) {
      return '<li class="cs-it" data-s="' + (i + 1) + '"><div class="cs-h"><b>' + (i + 1) + '</b><strong data-edit="r-t' + (i + 1) + '">' + x[0] + '</strong></div><p data-edit="r-s' + (i + 1) + (i === 3 ? '-' + O.rlast : '') + '">' + x[1] + '</p></li>';
    }).join('') + '</ol>';
  }
  // the example, readable: similarity to (elephant, gray) on a 0–1 scale with the threshold δ; hollow = before training, filled = after (paper values, Fig. 1)
  var EXP = [{ t: '(skin, gray)', k: 'pos', note: 'the same fact, other words', a: 0.91, b: 0.80 }, { t: '(elephant, young)', k: 'neg', note: 'a related but different fact', a: 0.92, b: 0.41 }];
  var KEYL = '<span class="sx-key"><i class="g"></i>before<span class="sx-arr">→</span><i class="f"></i>after training</span>';
  function exRows(compact) {
    return '<div class="sx sx-rows' + (compact ? ' sx-compact' : '') + '"><div class="sx-head"><span>Similarity to ' + chip('(elephant, gray)', 'anchor') + '</span>' + KEYL + '</div>' +
      EXP.map(function (e, i) {
        return '<div class="sx-row ' + e.k + '"><div class="sx-lab">' + chip(e.t, e.k) + '</div>' +
          '<div class="sx-tr"><span class="sx-zone"></span><span class="sx-d">' + (compact && i === 0 ? '<em>δ</em>' : '') + '</span><span class="sx-g" style="left:' + e.a * 100 + '%"></span>' +
          '<span class="sx-dot" data-a="' + e.a + '" data-b="' + e.b + '" style="left:' + e.a * 100 + '%"><b>' + e.a.toFixed(2) + '</b></span></div><span class="sx-ok"><b class="sx-v">' + e.a.toFixed(2) + '</b>' + (e.k === 'pos' ? 'match' : 'no match') + '</span></div>';
      }).join('') +
      (compact ? '' : '<div class="sx-axis"><span></span><div><span>0</span><span class="sx-dl">δ</span><span>1</span></div><span></span></div>') + '</div>';
  }
  function exAxis() {
    return '<div class="sx sx-one"><div class="sx-head"><span>Similarity to ' + chip('(elephant, gray)', 'anchor') + '</span>' + KEYL + '</div>' +
      '<div class="sx-tr one"><span class="sx-zone"></span><span class="sx-d"></span>' + EXP.map(function (e) {
        return '<span class="sx-g ' + e.k + '" style="left:' + e.a * 100 + '%"></span><span class="sx-dot ' + e.k + '" data-a="' + e.a + '" data-b="' + e.b + '" style="left:' + e.a * 100 + '%"><b>' + e.a.toFixed(2) + '</b><em class="d-chip ' + e.k + '">' + e.t + '</em></span>';
      }).join('') + '</div><div class="sx-axis one"><div><span>0</span><span class="sx-dl">δ</span><span>1</span></div></div></div>';
  }
  function exPlay(host) {
    host.querySelectorAll('.sx').forEach(function (sx) {
      var dots = sx.querySelectorAll('.sx-dot');
      function to(after) { dots.forEach(function (d) { var v = +(after ? d.dataset.b : d.dataset.a); d.style.left = v * 100 + '%'; d.querySelector('b').textContent = v.toFixed(2); d.classList.toggle('after', after); var r = d.closest('.sx-row'), sv = r && r.querySelector('.sx-v'); if (sv) sv.textContent = v.toFixed(2); }); sx.classList.toggle('after', after); }
      if (reduce || host._done) { to(true); return; }   // no motion, or the steps already ran (a re-render): the end state
      // the training example plays once the four steps have lit up (the result of the pipeline); with the steps never lit, when in view
      if (O.steps === 'off' || !host.querySelector('.cs-it')) onVisible(sx, function () { setTimeout(function () { to(true); }, 500); }, 0.8);
      else (host._afterSteps = host._afterSteps || []).push(function () { setTimeout(function () { to(true); }, 450); });
      sx.addEventListener('click', function () { sx.classList.add('nt'); to(false); void sx.offsetWidth; sx.classList.remove('nt'); setTimeout(function () { to(true); }, 250); });
    });
  }
  function ex(def) { var k = O.rex === 'own' ? def : O.rex; return k === 'axis' ? exAxis() : exRows(k === 'compact'); }
  var RS = 'The procedure results in ' + NN(NUM.pos) + ' positive pairs and ' + NN(NUM.neg) + ' hard negatives (' + NUM.per + ' per positive), used to fine-tune the FEICE encoder contrastively.';
  var RV = {
    // a · one line: the sentence on the left, the example on the right
    a: function () { return '<div class="rr rr-a"><p class="rr-s" data-edit="r-res-a">' + RS + '</p>' + ex('rows') + '</div>'; },
    a2: function () { return '<div class="rr rr-a"><p class="rr-s" data-edit="r-res-a">' + RS + '</p>' + ex('compact') + '</div>'; },
    a3: function () { return '<div class="rr rr-a"><p class="rr-s" data-edit="r-res-a">' + RS + '</p>' + ex('axis') + '</div>'; },
    // b · the numbers as a block, the example beside them
    b: function () { return '<div class="rr rr-b"><div class="rr-stats"><small data-edit="r-res-b-h">Result: the training set</small><div class="nb"><b>' + NUM.pos + '</b><span data-edit="r-res-b-p">positive pairs</span></div><div class="nb"><b>' + NUM.neg + '</b><span data-edit="r-res-b-n">hard negatives, ' + NUM.per + ' per positive</span></div><p data-edit="r-res-b-s">They fine-tune the FEICE encoder contrastively.</p></div>' + ex('rows') + '</div>'; },
    // c · a band joined to the steps by a bracket: the output of the pipeline
    c: function () { return '<div class="rr-brk"></div><div class="rr rr-c"><div class="rr-cl"><span class="rr-tag">↳ Result</span><p class="rr-s" data-edit="r-res-c">' + NN(NUM.pos) + ' positives and ' + NN(NUM.neg) + ' hard negatives fine-tune the encoder.</p></div>' + ex('axis') + '</div>'; },
    // d · the example as a training triple, each part carrying its count
    d: function () { return '<div class="rr rr-d"><div class="rr-trip"><small data-edit="r-res-d-h">The result, one triple of ' + NUM.pos + ':</small><div class="rt-row">' + chip('(elephant, gray)', 'anchor') + '<span class="rt-l">anchor</span></div>' +
        '<div class="rt-row">' + chip('(skin, gray)', 'pos') + '<span class="rt-l"><b>' + NUM.pos + '</b> positives</span></div><div class="rt-row">' + chip('(elephant, young)', 'neg') + '<span class="rt-l"><b>' + NUM.neg + '</b> hard negatives (' + NUM.per + ' per positive)</span></div></div>' + ex('rows') + '</div>'; },
    // e · minimal: one sentence, then the example on one shared axis
    e: function () { return '<div class="rr rr-e"><p class="rr-s" data-edit="r-res-e">' + RS + '</p>' + ex('axis') + '</div>'; }
  };
  function variantR(host, k) {
    if (host._t) clearInterval(host._t);
    host.innerHTML = '<div class="plate s-fig" data-fs="0">' + figure() + '</div>' + stepsR() + RV[k]();
    host.setAttribute('data-steps', O.steps); applyTexts(host); exPlay(host);
    var fig = host.querySelector('.s-fig'), lis = host.querySelectorAll('.cs-it'), i = 0;
    lis.forEach(function (l, j) { l.addEventListener('mouseenter', function () { if (editing) return; l.classList.add('hov'); figFocus(fig, j + 1); }); l.addEventListener('mouseleave', function () { l.classList.remove('hov'); figFocus(fig, 0); }); });
    if (O.steps === 'off') return;
    if (host._done || reduce) { if (O.steps === 'cumul') lis.forEach(function (l) { l.classList.add('on'); }); return; }
    onVisible(host, function () { if (host._done) return; (function mark() { lis.forEach(function (l, j) { l.classList.toggle('on', O.steps === 'cumul' ? j <= i : j === i); l.classList.toggle('cur', j === i); }); figFocus(fig, i + 1); })();
      host._t = setInterval(function () { i++; if (i > 3) { clearInterval(host._t); host._done = true; (host._afterSteps || []).splice(0).forEach(function (f) { f(); }); lis.forEach(function (l) { l.classList.remove('cur'); if (O.steps !== 'cumul') l.classList.remove('on'); }); figFocus(fig, 0); return; }
        lis.forEach(function (l, j) { l.classList.toggle('on', O.steps === 'cumul' ? j <= i : j === i); l.classList.toggle('cur', j === i); }); figFocus(fig, i + 1); }, 1300); });
  }
  function allR() { ['a', 'a2', 'a3', 'b', 'c', 'd', 'e'].forEach(function (k) { var h = document.querySelector('.d-r' + k); if (h) variantR(h, k); }); }

  // ======== 9 · ideas for the example figure (each in the 8a row) ========
  var PA = { a: 0.91, b: 0.80 }, NA = { a: 0.92, b: 0.41 };
  function lerp(o, e) { return o.a + (o.b - o.a) * e; }
  function head(extra) { return '<div class="sx-head"><span>Similarity to ' + chip('(elephant, gray)', 'anchor') + '</span>' + (extra == null ? KEYL : extra) + '</div>'; }
  var FX = {
    // F3 · around the anchor: distance = 1 − similarity, the dashed δ ring = matched
    radial: {
      html: function () {
        return '<div class="fx fx-radial">' + head() +
          '<svg viewBox="0 0 520 124"><ellipse class="fr-ring" cx="250" cy="58" rx="100" ry="46"/><text class="fr-dl" x="318" y="16">δ ring: matched inside</text>' +
          '<line class="fr-l pos"/><line class="fr-l neg"/><circle class="fr-g pos" r="6"/><circle class="fr-g neg" r="6"/>' +
          '<g class="fr-a"><circle cx="250" cy="58" r="7"/></g><text class="fr-at" x="250" y="84" text-anchor="middle">(elephant, gray)</text>' +
          '<g class="fr-d pos"><circle r="7"/><text class="fr-t" x="-12" y="4" text-anchor="end">(skin, gray)</text><text class="fr-v pos" x="0" y="-12" text-anchor="middle"></text></g>' +
          '<g class="fr-d neg"><circle r="7"/><text class="fr-t" x="12" y="4">(elephant, young)</text><text class="fr-v neg" x="0" y="-12" text-anchor="middle"></text></g></svg></div>';
      },
      set: function (r, e) {
        function pt(sim, deg) { var d = 20 + (1 - sim) * 120, k = deg * Math.PI / 180; return [250 + Math.cos(k) * d * 1.25, 58 + Math.sin(k) * d * 0.575]; }
        [['pos', PA, 192], ['neg', NA, 348]].forEach(function (x) {
          var v = lerp(x[1], e), P = pt(v, x[2]), G = pt(x[1].a, x[2]);
          r.querySelector('.fr-d.' + x[0]).setAttribute('transform', 'translate(' + P + ')');
          var l = r.querySelector('.fr-l.' + x[0]); l.setAttribute('x1', 250); l.setAttribute('y1', 58); l.setAttribute('x2', P[0]); l.setAttribute('y2', P[1]);
          var g = r.querySelector('.fr-g.' + x[0]); g.setAttribute('cx', G[0]); g.setAttribute('cy', G[1]);
          r.querySelector('.fr-v.' + x[0]).textContent = v.toFixed(2);
        });
      }
    },
    // F4 · pull / push on one line: the anchor in the middle, distance = 1 − similarity, δ on both sides
    pull: {
      html: function () {
        return '<div class="fx fx-pull">' + head() + '<div class="fp-tr"><span class="fp-zone"></span><span class="fp-d l"><em>δ</em></span><span class="fp-d r"><em>δ</em></span>' +
          '<span class="fp-g pos"></span><span class="fp-g neg"></span><span class="fp-a"><em class="d-chip anchor">(elephant, gray)</em></span>' +
          '<span class="fp-dot pos"><em class="d-chip pos">(skin, gray) <b></b></em></span><span class="fp-dot neg"><em class="d-chip neg">(elephant, young) <b></b></em></span></div>' +
          '<div class="fp-cap"><span>← matched (closer than δ) →</span></div></div>';
      },
      set: function (r, e) {
        var K = 0.6;   // half the track (%) per unit of distance
        [['pos', PA, -1], ['neg', NA, 1]].forEach(function (x) {
          var v = lerp(x[1], e), X = 50 + x[2] * (1 - v) * K * 50, G = 50 + x[2] * (1 - x[1].a) * K * 50;
          var d = r.querySelector('.fp-dot.' + x[0]); d.style.left = X + '%'; d.querySelector('b').textContent = v.toFixed(2);
          r.querySelector('.fp-g.' + x[0]).style.left = G + '%';
        });
        r.querySelector('.fp-d.l').style.left = 50 - 0.5 * K * 50 + '%'; r.querySelector('.fp-d.r').style.left = 50 + 0.5 * K * 50 + '%';
        r.querySelector('.fp-zone').style.cssText = 'left:' + (50 - 0.5 * K * 50) + '%; right:' + (50 - 0.5 * K * 50) + '%';
      }
    },
    // F5 · before and after as two rows: one bar each, both facts on it (static)
    ba: {
      html: function () {
        function row(lab, p, n, note) {
          return '<div class="fb-row"><span class="fb-lab">' + lab + '</span><div class="fb-tr"><span class="sx-zone"></span><span class="sx-d"></span>' +
            '<span class="fb-dot pos" style="left:' + p * 100 + '%"><b>' + p.toFixed(2) + '</b></span><span class="fb-dot neg" style="left:' + n * 100 + '%"><b>' + n.toFixed(2) + '</b></span></div><span class="fb-note">' + note + '</span></div>';
        }
        return '<div class="fx fx-ba">' + head('<span class="sx-key"><i class="fb-k pos"></i>(skin, gray)<i class="fb-k neg"></i>(elephant, young)</span>') +
          row('before training', PA.a, NA.a, 'both matched ✗') + row('after training', PA.b, NA.b, 'only the right one ✓') +
          '<div class="fb-axis"><span></span><div><span>0</span><span class="sx-dl">δ</span><span>1</span></div><span></span></div></div>';
      },
      still: true
    },
    // F6 · numbers only: a two-line table
    nums: {
      html: function () {
        function row(t, k, o, res) { return '<tr class="' + k + '"><td>' + chip(t, k) + '</td><td class="fn-v"><s>' + o.a.toFixed(2) + '</s> → <b>' + o.b.toFixed(2) + '</b></td><td class="fn-r">' + res + '</td></tr>'; }
        return '<div class="fx fx-nums">' + head('<span class="sx-key">before → after training · δ = 0.5</span>') +
          '<table><tbody>' + row('(skin, gray)', 'pos', PA, 'stays above δ: match') + row('(elephant, young)', 'neg', NA, 'falls below δ: no match') + '</tbody></table></div>';
      },
      still: true
    }
  };
  function fxPlay(root, k) {
    var F = FX[k]; if (!F || F.still) return;
    function tw() { if (reduce || O.steps === 'off') { F.set(root, 1); return; } var t0 = performance.now(); (function f(t) { var p = Math.min(1, (t - t0) / 1400), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; F.set(root, e); if (p < 1) requestAnimationFrame(f); })(t0); }
    F.set(root, 0); onVisible(root, function () { setTimeout(tw, 500); }, 0.8); root.addEventListener('click', function () { F.set(root, 0); setTimeout(tw, 200); });
  }
  var FIG9 = { f1: function () { return exRows(false); }, f2: function () { return exAxis(); }, f3: function () { return FX.radial.html(); }, f4: function () { return FX.pull.html(); }, f5: function () { return FX.ba.html(); }, f6: function () { return FX.nums.html(); } };
  var FIG9K = { f3: 'radial', f4: 'pull', f5: 'ba', f6: 'nums' };
  function allF() {
    Object.keys(FIG9).forEach(function (k) {
      var h = document.querySelector('.d-' + k); if (!h) return;
      h.innerHTML = '<div class="rr rr-a rr-f"><p class="rr-s" data-edit="r-res-a">' + RS + '</p>' + FIG9[k]() + '</div>';
      applyTexts(h); exPlay(h); if (FIG9K[k]) fxPlay(h.querySelector('.fx'), FIG9K[k]);
      h.querySelector('.sx-head').classList.toggle('lg-top', O.lgpos === 'top');
    });
  }
  // ---- editable texts (as the method lab): ✎ in the panel, saved in this browser ----
  var TXT_KEY = 'feice-data-texts', texts = {}, editing = false;
  texts = {};   // the page: the texts written in the code
  function applyTexts(scope) {
    (scope || document).querySelectorAll('[data-edit]').forEach(function (el) {
      if (texts[el.dataset.edit] != null && el.innerHTML !== texts[el.dataset.edit]) el.innerHTML = texts[el.dataset.edit];
      el.contentEditable = editing ? 'true' : 'false';
    });
  }
  document.addEventListener('input', function (e) {
    var el = e.target.closest && e.target.closest('[data-edit]'); if (!el || !editing) return;
    texts[el.dataset.edit] = el.innerHTML; try { localStorage.setItem(TXT_KEY, JSON.stringify(texts)); } catch (x) {}
  });
  // 6 · as 3, the caption's sentences with the numbers inside them
  var CS6 = [
    ['Generate', 'For each of the ' + NN(NUM.pairs) + ' source image–reference pairs (DOCCI), a captioning model generates a candidate caption.'],
    ['Parse', 'Candidate and reference are parsed into semantic tuples: ' + NN(NUM.tin) + ' per candidate caption on average.'],
    ['Filter', 'A recall-oriented LLM filter removes candidate tuples unlikely to have reference matches: ' + NN(NUM.tin + ' → ' + NUM.tout) + ' per caption.'],
    ['Select', 'An LLM selects positive reference tuples and hard-negative non-matches: ' + NN(NUM.pos) + ' positives, ' + NN(NUM.neg) + ' hard negatives.']];
  function variant6(host) {
    host.innerHTML = '<div class="plate s-fig" data-fs="0">' + figure() + '</div><ol class="cs cs6">' + CS6.map(function (x, i) {
      return '<li class="cs-it" data-s="' + (i + 1) + '"><div class="cs-h"><b>' + (i + 1) + '</b><strong>' + x[0] + '</strong></div><p>' + x[1] + '</p></li>';
    }).join('') + '</ol><p class="cs-close">' + CLOSE + '</p>' + below();
    stepsCommon(host, 4);
  }
  // 7 · the four steps, and a fifth: the training itself, with the minimal example
  function variant7(host) {
    host.innerHTML = '<div class="plate s-fig" data-fs="0">' + figure() + '</div><ol class="cs cs7">' + CS6.map(function (x, i) {
      return '<li class="cs-it" data-s="' + (i + 1) + '"><div class="cs-h"><b>' + (i + 1) + '</b><strong>' + x[0] + '</strong></div><p>' + x[1] + '</p></li>';
    }).join('') + '<li class="cs-it cs-train" data-s="5"><div class="cs-h"><b>5</b><strong>Fine-tune</strong></div><p>The resulting triples fine-tune the FEICE encoder contrastively: positives are pulled in, hard negatives pushed out.</p>' + miniPlane(false) + '</li></ol>' +
      '<p class="cs-close">This labelling pipeline is used only for encoder training, never during metric evaluation.</p>' + below(true);
    stepsCommon(host, 5);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var R = document.documentElement;
    function pageRender(again) { O.steps = R.getAttribute('data-datasteps') || O.steps; document.querySelectorAll('[data-feice-data]').forEach(function (h) { if (again) h._done = true; variantR(h, 'a'); }); }
    pageRender(false);
    new MutationObserver(function () { pageRender(true); }).observe(R, { attributes: true, attributeFilter: ['data-datasteps'] });   // the page's Design picker
    return;
    applyOpts();
    Picker();
    [['.d-s5', variant5], ['.d-s6', variant6], ['.d-s7', variant7], ['.d-s1', variant1], ['.d-s2', variant2], ['.d-s3', variant3], ['.d-s4', variant4], ['.d-a', variantA], ['.d-b', variantB], ['.d-c', variantC], ['.d-d', variantD]].forEach(function (x) { var h = document.querySelector(x[0]); if (h) x[1](h); });
    allR(); allF();
    document.documentElement.setAttribute('data-contrast', O.below);   // contrast.js mounts its widgets on this change
  });
})();
