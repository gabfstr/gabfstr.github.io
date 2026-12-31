// FEICE method figure: generated from method-lab/lab.js by method-lab/build.py, do not edit here
// Method lab: ways to present FEICE's method (paper §3: parsing, context-aware encoding,
// partial one-to-one matching, precision–recall scoring) on the teaser's elephant example.
// The similarity values are ILLUSTRATIVE (chosen so the matching reproduces the teaser's
// human / FEICE matches); every variant says so on the page.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CAP_C = 'A young elephant with gray skin roams a meadow.';
  var CAP_R = 'A large gray elephant walks on the grass.';
  var WC = CAP_C.split(' '), WR = CAP_R.split(' ');
  var CAND = [['(elephant)', [2]], ['(meadow)', [8]], ['(skin)', [5]], ['(skin, gray)', [4, 5]], ['(elephant, young)', [1, 2]], ['(elephant, with, skin)', [2, 3, 5]], ['(elephant, roam, meadow)', [2, 6, 8]]];
  var REF = [['(elephant)', [3]], ['(grass)', [7]], ['(elephant, gray)', [2, 3]], ['(elephant, large)', [1, 3]], ['(elephant, walk on, grass)', [3, 4, 5, 7]]];
  // S_u: tuple string alone (Φt); S_e: context-aware embedding e = [u; γv]/√(1+γ²)
  var S_U = [
    [.95, .10, .45, .42, .33],
    [.09, .66, .06, .05, .20],
    [.20, .08, .30, .07, .09],
    [.20, .08, .47, .26, .06],
    [.48, .04, .40, .44, .15],
    [.38, .05, .27, .30, .10],
    [.35, .30, .15, .13, .80]];
  var S_E = [
    [.96, .12, .41, .38, .30],
    [.10, .81, .05, .04, .55],
    [.18, .09, .34, .06, .08],
    [.22, .07, .80, .21, .05],   // (skin, gray)–(elephant, gray): 0.80, as in the teaser
    [.44, .03, .41, .36, .14],   // (elephant, young)–(elephant, gray): 0.41, as in the teaser
    [.35, .06, .29, .27, .12],
    [.58, .27, .14, .12, .88]];
  var DELTA = 0.5;

  // ---- partial one-to-one assignment: exact max of Σ(S−δ) over matchings, unmatched allowed
  // (same optimum as the Hungarian algorithm on the dummy-augmented gain matrix, Eq. 9–10)
  function assign(S, d) {
    var n = S.length, m = S[0].length, memo = {};
    function best(i, used) {
      if (i === n) return { v: 0, p: [] };
      var k = i + ':' + used; if (memo[k]) return memo[k];
      var r = best(i + 1, used), out = { v: r.v, p: r.p };
      for (var c = 0; c < m; c++) if (!(used & (1 << c)) && S[i][c] > d) {
        var q = best(i + 1, used | (1 << c)), v = q.v + S[i][c] - d;
        if (v > out.v) out = { v: v, p: [[i, c]].concat(q.p) };
      }
      return (memo[k] = out);
    }
    return best(0, 0).p;
  }
  // without one-to-one: a tuple counts as matched if ANY partner clears δ (many-to-many)
  function loose(S, d) {
    var p = []; S.forEach(function (row, i) { row.forEach(function (v, c) { if (v > d) p.push([i, c]); }); }); return p;
  }
  function score(pairs) {
    var mc = {}, mr = {}; pairs.forEach(function (p) { mc[p[0]] = 1; mr[p[1]] = 1; });
    var tpc = Object.keys(mc).length, tpr = Object.keys(mr).length;
    var P = tpc / CAND.length, R = tpr / REF.length, F = P && R ? 10 * P * R / (R + 9 * P) : 0;
    return { tpc: tpc, tpr: tpr, fp: CAND.length - tpc, fn: REF.length - tpr, P: P, R: R, F: F, mc: mc, mr: mr };
  }
  function f2(x) { return x.toFixed(2); }
  function has(pairs, i, c) { return pairs.some(function (p) { return p[0] === i && p[1] === c; }); }
  function words(arr, side) { return arr.map(function (w, i) { return '<span class="w" data-' + side + '="' + i + '">' + w + '</span>'; }).join(' '); }
  function lit(root, side, idx) {
    root.querySelectorAll('.w').forEach(function (w) { w.classList.remove('lit'); });
    (idx || []).forEach(function (i) { var w = root.querySelector('.w[data-' + side + '="' + i + '"]'); if (w) w.classList.add('lit'); });
  }
  function vec(seed, cls) {           // a small embedding glyph: 8 cells, deterministic shades
    var h = ''; for (var i = 0; i < 8; i++) { var v = (Math.sin(seed * 9.1 + i * 2.3) + 1) / 2; h += '<i style="--a:' + (0.25 + 0.75 * v).toFixed(2) + '"></i>'; }
    return '<span class="vec ' + (cls || '') + '">' + h + '</span>';
  }
  function Timers() { var t = []; return { add: function (fn, ms) { t.push(setTimeout(fn, reduce ? 0 : ms)); }, clear: function () { t.forEach(clearTimeout); t = []; } }; }

  // ---- step nav (pills + play/replay), autoplays once on view ----------------------------
  function Steps(host, steps, go, root) {
    var cur = 0, timer = null, playing = false;
    host.innerHTML = '<div class="steps">' + steps.map(function (s, i) { return '<button data-i="' + i + '"><b>' + (i + 1) + '</b>' + s.n + '</button>'; }).join('') + '</div><button class="pp"></button>';
    var pp = host.querySelector('.pp');
    function paint() {
      host.querySelectorAll('[data-i]').forEach(function (b) { var i = +b.dataset.i; b.setAttribute('aria-pressed', i === cur); b.classList.toggle('done', i < cur); });
      pp.textContent = playing ? '❚❚ pause' : cur === steps.length - 1 ? '↻ replay' : '▶ play';
    }
    function show(i, anim) { cur = i; go(i, anim !== false); paint(); }
    function play(i) {
      clearTimeout(timer); playing = true; show(i);
      timer = setTimeout(function () { if (i < steps.length - 1) play(i + 1); else { playing = false; paint(); } }, steps[i].d || 4000);
    }
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b === pp) { if (playing) { clearTimeout(timer); playing = false; paint(); } else play(cur === steps.length - 1 ? 0 : cur); return; }
      clearTimeout(timer); playing = false; show(+b.dataset.i);
    });
    show(0, false);
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); play(0); } }, { threshold: 0.35 });
    io.observe(root);
    return { show: show };
  }

  // ---- matrix renderer (shared by A and C) ----------------------------------------------
  // opts: S, pairs (accepted), d (threshold), dummy (show ∅ row/col), phase: 'values'|'thresh'|'assign'
  function matrixHTML(o) {
    var sc = score(o.pairs), h = '<div class="mt' + (o.small ? ' mt-small' : '') + '" data-phase="' + (o.phase || 'assign') + '"><span class="mt-corner"><b>S</b> = cos(e<sub>c</sub>, e<sub>r</sub>)</span>';
    REF.forEach(function (t, c) { h += '<span class="mt-ch" data-c="' + c + '">' + t[0] + '</span>'; });
    if (o.dummy) h += '<span class="mt-ch mt-dum">∅ <small>no match</small></span>';
    CAND.forEach(function (t, i) {
      h += '<span class="mt-rh" data-i="' + i + '">' + t[0] + '</span>';
      REF.forEach(function (r, c) {
        var v = o.S[i][c], cls = 'mt-c' + (v > o.d ? ' above' : '') + (has(o.pairs, i, c) ? ' pick' : '');
        h += '<span class="' + cls + '" data-i="' + i + '" data-c="' + c + '" style="--v:' + v + ';--r:' + i + '"><em>' + f2(v).slice(1) + '</em></span>';
      });
      if (o.dummy) h += '<span class="mt-c mt-dc' + (sc.mc[i] ? '' : ' pick fp') + '" style="--r:' + i + '"><em>' + (sc.mc[i] ? '' : '∅') + '</em></span>';
    });
    if (o.dummy) {
      h += '<span class="mt-rh mt-dum">∅ <small>no match</small></span>';
      REF.forEach(function (r, c) { h += '<span class="mt-c mt-dc' + (sc.mr[c] ? '' : ' pick fn') + '" style="--r:7"><em>' + (sc.mr[c] ? '' : '∅') + '</em></span>'; });
      h += '<span></span>';
    }
    return h + '</div>';
  }
  function hoverMatrix(root) {
    root.addEventListener('mouseover', function (e) {
      var c = e.target.closest('.mt-c[data-i]');
      root.querySelectorAll('.mt .hl').forEach(function (n) { n.classList.remove('hl'); });
      if (!c) return;
      root.querySelectorAll('.mt-rh[data-i="' + c.dataset.i + '"], .mt-ch[data-c="' + c.dataset.c + '"]').forEach(function (n) { n.classList.add('hl'); });
    });
  }

  // ========== A · Figure 2, live: the paper's pipeline on top, the example zoomed below ==========
  function variantA(root) {
    var pipe = root.querySelector('.pipe'), panel = root.querySelector('.zoom'), cap = root.querySelector('.stepcap'), T = Timers();
    var STEPS = [
      { n: 'Parsing', k: 'parse', d: 5200, t: 'Each caption is parsed into a set of facts (objects, attributes, relations). FEICE uses DiscoSG-Refiner, but any tuple extractor can be swapped in.' },
      { n: 'Encoding', k: 'encode', d: 5600, t: 'Each fact is embedded twice: alone (Φt) and together with its caption (Φt,C). Both are concatenated into one context-aware embedding e.' },
      { n: 'Matching', k: 'match', d: 5600, t: 'Pairwise cosine similarities, then a one-to-one assignment: a pair is accepted only above δ, and a fact can also stay unmatched.' },
      { n: 'Scoring', k: 'score', d: 4800, t: 'Matched pairs are true positives; unmatched candidate facts are false positives, unmatched reference facts false negatives.' }
    ];
    pipe.addEventListener('click', function (e) { var g = e.target.closest('[data-go]'); if (g) nav.show(+g.dataset.go); });
    function go(i, anim) {
      T.clear(); var k = STEPS[i].k; cap.textContent = STEPS[i].t; root.setAttribute('data-step', k);
      pipe.querySelectorAll('[data-go]').forEach(function (g) { g.classList.toggle('on', +g.dataset.go === i); g.classList.toggle('done', +g.dataset.go < i); });
      panel.className = 'zoom z-' + k; panel.innerHTML = PANELS[k]();
      if (!anim || reduce) { panel.classList.add('all'); return; }
      ANIM[k](panel, T);
    }
    var PANELS = {
      parse: function () {
        return '<div class="zp">' + [['candidate', WC, 'c', CAND], ['reference', WR, 'r', REF]].map(function (x) {
          return '<div class="zp-row"><div class="zp-cap"><small>' + x[0] + '</small>' + words(x[1], x[2]) + '</div><span class="zp-arr">→ parser →</span><div class="zp-facts">' +
            x[3].map(function (t, j) { return '<span class="chip" data-s="' + x[2] + '" data-j="' + j + '">' + t[0] + '</span>'; }).join('') + '</div></div>';
        }).join('') + '<p class="znote"><b>T</b><sub>cand</sub> = Φ<sub>parser</sub>(C<sub>cand</sub>) · 7 facts &nbsp;&nbsp; <b>T</b><sub>ref</sub> = Φ<sub>parser</sub>(C<sub>ref</sub>) · 5 facts</p></div>';
      },
      encode: function () {
        return '<div class="ze">' +
          '<div class="ze-in"><span class="chip big">(skin, gray)</span><small>one candidate fact, t</small></div>' +
          '<div class="ze-br ze-u"><code><i>{task}</i> (skin, gray)</code><span class="ar">→</span><span class="enc enc-u">Φ<sub>t</sub><small>fact alone · trained first, then frozen</small></span><span class="ar">→</span><span class="ze-v"><b>u</b>' + vec(3, 'v-u') + '</span></div>' +
          '<div class="ze-br ze-v2"><code><i>{task}</i> Tuple: (skin, gray)<br>Caption: ' + CAP_C + '</code><span class="ar">→</span><span class="enc enc-v">Φ<sub>t,C</sub><small>fact + caption · learns the residual context</small></span><span class="ar">→</span><span class="ze-v"><b>γv</b>' + vec(7, 'v-v') + '</span></div>' +
          '<div class="ze-out"><span class="epill"><i></i><i></i></span><div><b>e</b> = [<span class="mb">u</span> ; <i>γ</i><span class="mb">v</span>] / √(1+<i>γ</i>²)<small>context-aware tuple embedding</small></div></div>' +
          '<div class="ze-why"><b>Why the caption?</b> Out of context, (skin, gray) and (elephant, gray) are only related: similarity <span class="num lo">0.47</span> with Φ<sub>t</sub> alone. Given the caption, the skin is the elephant’s: <span class="num hi">0.84</span> with e.</div></div>';
      },
      match: function () {
        return '<div class="zm">' + matrixHTML({ S: S_E, pairs: assign(S_E, DELTA), d: DELTA, dummy: true, phase: 'values' }) +
          '<div class="zm-side"><div class="zm-k"><span class="kk above"></span>above δ = 0.5</div><div class="zm-k"><span class="kk pick"></span>accepted match</div><div class="zm-k"><span class="kk fp">∅</span>left unmatched</div>' +
          '<p>Hungarian algorithm on S − δ, padded with “no match” rows and columns: each fact is used at most once, and nothing below δ is forced into a pair.</p></div></div>';
      },
      score: function () {
        var p = assign(S_E, DELTA), s = score(p);
        var tp = p.map(function (q) { return '<span class="pair"><span class="chip tp">' + CAND[q[0]][0] + '</span><span class="eq">≡</span><span class="chip tp">' + REF[q[1]][0] + '</span></span>'; }).join('');
        var fp = CAND.map(function (t, i) { return s.mc[i] ? '' : '<span class="chip fp">' + t[0] + '</span>'; }).join('');
        var fn = REF.map(function (t, i) { return s.mr[i] ? '' : '<span class="chip fn">' + t[0] + '</span>'; }).join('');
        return '<div class="zs"><div class="zs-sets">' +
          '<div class="zs-g g-tp"><h5><b>4</b> TP · matched</h5>' + tp + '</div>' +
          '<div class="zs-g g-fp"><h5><b>3</b> FP · candidate facts with no match</h5><div class="wrapchips">' + fp + '</div></div>' +
          '<div class="zs-g g-fn"><h5><b>1</b> FN · reference fact not covered</h5><div class="wrapchips">' + fn + '</div></div></div>' +
          '<div class="zs-eq"><div class="fx f1">P = <span class="frac"><b>TP</b><b>TP + FP</b></span> = <span class="frac"><b>4</b><b>7</b></span> = <span class="num">' + f2(s.P) + '</span></div>' +
          '<div class="fx f2">R = <span class="frac"><b>TP</b><b>TP + FN</b></span> = <span class="frac"><b>4</b><b>5</b></span> = <span class="num">' + f2(s.R) + '</span></div>' +
          '<div class="fx f3 total">FEICE = <span class="frac"><b>10 P R</b><b>R + 9 P</b></span> = <span class="num big">' + f2(s.F) + '</span><small>recall-weighted, as in METEOR</small></div></div></div>';
      }
    };
    var ANIM = {
      parse: function (p, T) {
        p.querySelectorAll('.chip').forEach(function (c) { c.classList.add('hid'); });
        var seq = []; CAND.forEach(function (t, j) { seq.push(['c', j, t[1]]); }); REF.forEach(function (t, j) { seq.push(['r', j, t[1]]); });
        seq.forEach(function (s, n) { T.add(function () { lit(p, s[0], s[2]); p.querySelector('.chip[data-s="' + s[0] + '"][data-j="' + s[1] + '"]').classList.remove('hid'); }, 300 + n * 300); });
        T.add(function () { lit(p, null); }, 300 + seq.length * 300 + 300);
      },
      encode: function (p, T) {
        ['.ze-u', '.ze-v2', '.ze-out', '.ze-why'].forEach(function (s, n) { var e = p.querySelector(s); e.classList.add('hid'); T.add(function () { e.classList.remove('hid'); }, 250 + n * 1000); });
      },
      match: function (p, T) {
        var m = p.querySelector('.mt');
        T.add(function () { m.dataset.phase = 'thresh'; }, 1500);
        T.add(function () { m.dataset.phase = 'assign'; }, 3000);
      },
      score: function (p, T) {
        ['.g-tp', '.g-fp', '.g-fn', '.f1', '.f2', '.f3'].forEach(function (s, n) { var e = p.querySelector(s); e.classList.add('hid'); T.add(function () { e.classList.remove('hid'); }, 200 + n * 520); });
      }
    };
    var nav = Steps(root.querySelector('.nav-host'), STEPS, go, root);
  }

  // ========== B · Follow one fact through the pipeline; context on / off =================
  function variantB(root) {
    var host = root.querySelector('.track'), T = Timers(), sel = 3, ctx = true;
    var pick = root.querySelector('.b-pick'), tg = root.querySelector('.b-ctx');
    pick.innerHTML = CAND.map(function (t, i) { return '<button data-i="' + i + '" aria-pressed="' + (i === sel) + '">' + t[0] + '</button>'; }).join('');
    pick.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; sel = +b.dataset.i; pick.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); run(true); });
    tg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; ctx = b.dataset.ctx === '1'; tg.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); run(true); });
    function run(anim) {
      T.clear();
      var S = ctx ? S_E : S_U, pairs = assign(S, DELTA), t = CAND[sel], row = S[sel];
      var m = pairs.filter(function (p) { return p[0] === sel; })[0], s = score(pairs);
      var best = row.indexOf(Math.max.apply(null, row));
      host.innerHTML =
        '<div class="st st1"><h5><b>1</b> Parse</h5><p class="b-cap">' + words(WC, 'c') + '</p><span class="chip big">' + t[0] + '</span></div>' +
        '<div class="st st2"><h5><b>2</b> Encode</h5>' +
          '<div class="b-enc"><span class="enc enc-u">Φ<sub>t</sub></span>' + vec(sel + 1, 'v-u') + '<b class="mb">u</b></div>' +
          '<div class="b-enc' + (ctx ? '' : ' off') + '"><span class="enc enc-v">Φ<sub>t,C</sub></span>' + vec(sel + 5, 'v-v') + '<b class="mv"><i>γ</i><span class="mb">v</span></b></div>' +
          '<div class="b-e"><span class="epill' + (ctx ? '' : ' u-only') + '"><i></i><i></i></span><span><b>e</b>' + (ctx ? ' = [<span class="mb">u</span> ; <i>γ</i><span class="mb">v</span>]' : ' = <span class="mb">u</span> only') + '</span></div></div>' +
        '<div class="st st3"><h5><b>3</b> Compare</h5><p class="b-sub">cosine with every reference fact</p>' +
          REF.map(function (r, c) { var v = row[c]; return '<div class="bar' + (v > DELTA ? ' above' : '') + (m && m[1] === c ? ' pick' : '') + '"><span class="bl">' + r[0] + '</span><span class="bt"><i style="width:' + (v * 100) + '%"></i></span><span class="bv">' + f2(v) + '</span></div>'; }).join('') +
          '<div class="bar-d"><span></span><span class="bt"><i style="left:' + (DELTA * 100) + '%"></i></span><span>δ</span></div></div>' +
        '<div class="st st4"><h5><b>4</b> Match</h5>' + (m ?
          '<div class="verdict ok"><span class="chip tp">' + t[0] + '</span><span class="eq">≡</span><span class="chip tp">' + REF[m[1]][0] + '</span><p>true positive</p></div>' :
          '<div class="verdict no"><span class="chip fp">' + t[0] + '</span><p>no reference fact above δ' + (row[best] > DELTA ? ' that is still free' : '') + ' → false positive</p></div>') +
          '<div class="b-total">whole caption: P ' + s.tpc + '/7 · R ' + s.tpr + '/5 · <b>FEICE ' + f2(s.F) + '</b></div></div>';
      var hi = t[1]; lit(host, 'c', hi);
      if (!anim || reduce) return;
      var sts = host.querySelectorAll('.st'); sts.forEach(function (s, n) { s.classList.add('hid'); T.add(function () { s.classList.remove('hid'); }, 150 + n * 650); });
      host.querySelectorAll('.bt i').forEach(function (b) { if (b.style.width) { var w = b.style.width; b.style.width = '0%'; T.add(function () { b.style.width = w; }, 150 + 2 * 650 + 200); } });
    }
    run(false);
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); run(true); } }, { threshold: 0.35 });
    io.observe(root);
  }

  // ========== C · Explorable matching: encoder, δ, one-to-one ============================
  function variantC(root) {
    var st = { enc: 'e', d: DELTA, one: true }, out = root.querySelector('.c-out'), mh = root.querySelector('.c-mat');
    var dIn = root.querySelector('.c-d'), dLab = root.querySelector('.c-dv');
    function render() {
      var S = st.enc === 'e' ? S_E : S_U, pairs = st.one ? assign(S, st.d) : loose(S, st.d), s = score(pairs);
      mh.innerHTML = matrixHTML({ S: S, pairs: pairs, d: st.d, dummy: st.one, phase: 'assign' });
      dLab.textContent = st.d.toFixed(2);
      var gold = s.tpc === 4 && s.tpr === 4 && st.one;
      out.innerHTML =
        '<div class="c-counts"><span class="cc tp"><b>' + s.tpc + '</b>TP</span><span class="cc fp"><b>' + s.fp + '</b>FP</span><span class="cc fn"><b>' + s.fn + '</b>FN</span></div>' +
        '<div class="c-pr">P = ' + s.tpc + '/7 = <b>' + f2(s.P) + '</b><br>R = ' + s.tpr + '/5 = <b>' + f2(s.R) + '</b></div>' +
        '<div class="c-f' + (gold ? ' gold' : '') + '"><small>FEICE = 10PR / (R + 9P)</small><b>' + f2(s.F) + '</b><span>' + (gold ? '= the human score (0.77)' : 'human: 0.77') + '</span></div>' +
        (!st.one && pairs.length > s.tpc ? '<p class="c-warn">Without one-to-one, a fact can be matched several times: ' + pairs.length + ' links for ' + s.tpc + ' candidate facts.</p>' : '');
    }
    root.querySelector('.c-ctl').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-k]'); if (!b) return;
      st[b.dataset.k] = b.dataset.k === 'one' ? b.dataset.v === '1' : b.dataset.v;
      b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      render();
    });
    dIn.addEventListener('input', function () { st.d = +dIn.value; render(); });
    root.querySelector('.c-reset').addEventListener('click', function () {
      st = { enc: 'e', d: DELTA, one: true }; dIn.value = DELTA;
      root.querySelectorAll('.c-ctl .seg').forEach(function (g) { g.querySelectorAll('button').forEach(function (x, n) { x.setAttribute('aria-pressed', n === 0); }); });
      render();
    });
    hoverMatrix(mh);
    render();
  }

  // ========== D · Four cards with the paper's equations ==================================
  function variantD(root) {
    var cards = root.querySelectorAll('.dc');
    var mini = root.querySelector('.dc3 .mini-mt'), p = assign(S_E, DELTA), h = '';
    S_E.forEach(function (row, i) { row.forEach(function (v, c) { h += '<i class="' + (has(p, i, c) ? 'pick' : v > DELTA ? 'above' : '') + '" style="--v:' + v + '"></i>'; }); });
    mini.innerHTML = h;
    root.querySelector('.dc1 .mini-facts').innerHTML = CAND.slice(0, 4).map(function (t) { return '<span class="chip sm">' + t[0] + '</span>'; }).join('') + '<span class="more">+3</span>';
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; io.disconnect();
      cards.forEach(function (c, n) { c.classList.add('hid'); setTimeout(function () { c.classList.remove('hid'); }, reduce ? 0 : 150 + n * 300); });
    }, { threshold: 0.35 });
    io.observe(root);
  }

  // ========== M · paper figure (no joint-encoder inset) + plain explanation + step-by-step box ==========
  // The figure is a close SVG copy of the top half of the paper's Figure 2 (same coordinates as overview.png).
  function figureSVG() {
    function arrow(x1, y, x2) { return '<path class="f-ar" d="M' + x1 + ' ' + y + ' H' + x2 + '" marker-end="url(#fah)"/>'; }
    function sub(x, y, base, s, cls) { return '<text class="' + cls + '" x="' + x + '" y="' + y + '" text-anchor="middle">' + base + '<tspan class="f-sub" dy="10">' + s + '</tspan></text>'; }
    function stack(x, y, base, s) {
      return '<rect class="f-card" x="' + (x + 16) + '" y="' + (y + 16) + '" width="140" height="100" rx="18"/><rect class="f-card" x="' + (x + 8) + '" y="' + (y + 8) + '" width="140" height="100" rx="18"/>' +
        '<rect class="f-card" x="' + x + '" y="' + y + '" width="140" height="100" rx="18"/>' + sub(x + 70, y + 62, base, s, 'f-math f-cal');
    }
    function pill(cx, y) { var x0 = cx - 17; return '<g class="f-pill"><rect class="f-pill-u" x="' + x0 + '" y="' + y + '" width="34" height="74" rx="11"/>' +
      '<path class="f-pill-v" d="M' + x0 + ' ' + (y + 37) + ' H' + (x0 + 34) + ' V' + (y + 63) + ' A11 11 0 0 1 ' + (x0 + 23) + ' ' + (y + 74) + ' H' + (x0 + 11) + ' A11 11 0 0 1 ' + x0 + ' ' + (y + 63) + ' Z"/>' +
      '<rect class="f-pill-o" x="' + x0 + '" y="' + y + '" width="34" height="74" rx="11"/><path class="f-pill-d" d="M' + x0 + ' ' + (y + 37) + ' H' + (cx + 17) + '"/></g>'; }
    var X = [1156, 1207, 1258, 1309, 1360], top = [1, 1, 0, 1, 1], bot = [1, 2, 1, 1, 1], col = ['f-fp', 'f-tp', 'f-fn'];
    var h = '<svg class="fig" viewBox="0 0 1703 395" role="img" aria-label="FEICE overview: parsing, encoding, matching">' +
      '<defs><marker id="fah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="f-head"/></marker></defs>' +
      '<rect class="f-box" x="8" y="72" width="152" height="115" rx="24"/>' + sub(84, 142, 'C', 'cand', 'f-math') +
      '<rect class="f-box" x="8" y="248" width="152" height="115" rx="24"/>' + sub(84, 318, 'C', 'ref', 'f-math') +
      arrow(172, 130, 230) + arrow(172, 305, 230) +
      '<g class="f-grp" data-go="0"><rect class="f-g f-g-parse" x="203" y="47" width="515" height="341" rx="16"/><text class="f-title" x="460" y="30" text-anchor="middle">Parsing</text>' +
        '<rect class="f-blk f-blk-parse" x="248" y="72" width="152" height="291" rx="30"/><text class="f-lab" x="324" y="230" text-anchor="middle">parser</text>' +
        arrow(413, 130, 503) + arrow(413, 305, 503) + stack(520, 80, '<tspan class="f-T">𝒯</tspan>', 'cand') + stack(520, 257, '<tspan class="f-T">𝒯</tspan>', 'ref') + '</g>' +
      arrow(686, 130, 776) + arrow(686, 305, 776) +
      '<g class="f-grp" data-go="1"><rect class="f-g f-g-enc" x="752" y="47" width="251" height="341" rx="16"/><text class="f-title" x="877" y="30" text-anchor="middle">Encoding</text>' +
        '<rect class="f-blk f-blk-enc" x="796" y="72" width="162" height="291" rx="30"/><text class="f-lab" x="877" y="230" text-anchor="middle">encoder</text></g>' +
      arrow(970, 130, 1060) + arrow(970, 305, 1060) +
      '<g class="f-grp" data-go="2"><rect class="f-g f-g-match" x="1035" y="47" width="507" height="341" rx="16"/><text class="f-title" x="1290" y="30" text-anchor="middle">Matching</text>' +
        '<text class="f-math f-bold" x="1094" y="140" text-anchor="middle">e<tspan class="f-sub" dy="10">c</tspan></text><text class="f-math f-bold" x="1094" y="316" text-anchor="middle">e<tspan class="f-sub" dy="10">r</tspan></text>' +
        X.map(function (x) { return pill(x, 92); }).join('') + X.map(function (x) { return pill(x, 270); }).join('') +
        '<g class="f-links"><path d="M1156 186 V250"/><path d="M1207 186 L1258 250"/><path d="M1309 186 L1360 250"/><path d="M1360 186 L1309 250"/></g>' +
        X.map(function (x, i) { return '<circle class="' + col[top[i]] + '" cx="' + x + '" cy="186" r="7.5"/>'; }).join('') +
        X.map(function (x, i) { return '<circle class="' + col[bot[i]] + '" cx="' + x + '" cy="250" r="7.5"/>'; }).join('') + '</g>' +
      '<g class="f-grp" data-go="3"><circle class="f-tp" cx="1418" cy="180" r="7.5"/><text class="f-leg" x="1440" y="191">TP</text>' +
        '<circle class="f-fp" cx="1418" cy="218" r="7.5"/><text class="f-leg" x="1440" y="229">FP</text>' +
        '<circle class="f-fn" cx="1418" cy="257" r="7.5"/><text class="f-leg" x="1440" y="268">FN</text>' +
        '<path class="f-br" d="M1478 158 H1497 V277 H1478 M1497 218 H1605 M1605 130 V306"/>' + arrow(1603, 130, 1648) + arrow(1603, 306, 1648) +
        '<text class="f-math f-it" x="1683" y="145" text-anchor="middle">P</text><text class="f-math f-it" x="1683" y="321" text-anchor="middle">R</text></g>' +
      '</svg>';
    return h;
  }

  function variantM(root) {
    root.querySelector('.fig-host').innerHTML = figureSVG();
    var fig = root.querySelector('.fig'), st = root.querySelector('.ms-stage'), cap = root.querySelector('.stepcap'), T = Timers();
    var REF_ROW = [0, 1, 3, 5, 6], pairs = assign(S_E, DELTA), sc = score(pairs);
    st.innerHTML = '<div class="ms-cap c"><small>candidate</small>' + words(WC, 'c') + '</div><div class="ms-cap r"><small>reference</small>' + words(WR, 'r') + '</div>' +
      '<div class="ms-enc"><b>encoder</b><small>reads each fact<br>with its caption</small></div><svg class="ms-svg"></svg>' +
      CAND.map(function (t, j) { return '<span class="chip ms-f c" data-j="' + j + '">' + t[0] + '</span><span class="ms-p c" data-j="' + j + '"><i></i><i></i></span>'; }).join('') +
      REF.map(function (t, j) { return '<span class="chip ms-f r" data-j="' + j + '">' + t[0] + '</span><span class="ms-p r" data-j="' + j + '"><i></i><i></i></span>'; }).join('') +
      '<div class="ms-phases"><span data-p="all">1 · compare every pair</span><span data-p="close">2 · keep the close pairs</span><span data-p="pick">3 · pair one to one</span></div>' +
      '<div class="ms-res">P = <b>4/7</b> candidate facts supported · R = <b>4/5</b> reference facts covered <span class="arrow">→</span> <span class="ms-score">FEICE ' + f2(sc.F) + '</span></div>';
    var G = {};
    function layout() {
      var W = st.clientWidth, cw = Math.min(230, Math.round(W * 0.27)), by = 82, pitch = 36, pw = 12;
      G = { W: W, cw: cw, by: by, pitch: pitch, pw: pw, cx: function (j) { return by + j * pitch; }, rx: function (k) { return by + REF_ROW[k] * pitch; } };
      function pos(el, x, y, w) { el.style.left = x + 'px'; el.style.top = y + 'px'; if (w != null) el.style.width = w + 'px'; }
      pos(st.querySelector('.ms-cap.c'), 0, 0, Math.round(W * 0.44)); pos(st.querySelector('.ms-cap.r'), W - Math.round(W * 0.44), 0, Math.round(W * 0.44));
      st.querySelectorAll('.ms-f.c').forEach(function (e, j) { pos(e, 0, G.cx(j), cw); });
      st.querySelectorAll('.ms-f.r').forEach(function (e, k) { pos(e, W - cw, G.rx(k), cw); });
      st.querySelectorAll('.ms-p.c').forEach(function (e, j) { pos(e, cw + 8, G.cx(j)); });
      st.querySelectorAll('.ms-p.r').forEach(function (e, k) { pos(e, W - cw - 8 - pw, G.rx(k)); });
      var enc = st.querySelector('.ms-enc'); pos(enc, W / 2 - 85, by - 4, 170); enc.style.height = (6 * pitch + 36) + 'px';
      var bh = by + 6 * pitch + 28;
      pos(st.querySelector('.ms-phases'), 0, bh + 16, W); pos(st.querySelector('.ms-res'), 0, bh + 16, W);
      st.style.height = (bh + 52) + 'px';
      // every candidate–reference pair as a line between their embedding pills
      var svg = st.querySelector('.ms-svg'), x1 = cw + 8 + pw, x2 = W - cw - 8 - pw, l = '';
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + (bh + 52));
      S_E.forEach(function (row, j) {
        row.forEach(function (v, k) {
          var y1 = G.cx(j) + 14, y2 = G.rx(k) + 14, mx = (x1 + x2) / 2;
          l += '<path class="ml' + (v > DELTA ? ' above' : '') + (has(pairs, j, k) ? ' pick' : '') + '" style="--s:' + v + '" d="M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2 + '"/>';
        });
      });
      svg.innerHTML = l;
    }
    var STEPS = [
      { n: 'Parsing', d: 5600, g: 0, t: 'The parser reads each caption and lists the facts it states: objects, their attributes, and the relations between them.' },
      { n: 'Encoding', d: 4800, g: 1, t: 'The encoder turns every fact into a vector. It reads the fact together with its caption, so (skin, gray) is understood as the elephant’s skin.' },
      { n: 'Matching', d: 7600, g: 2, t: 'Every candidate fact is compared with every reference fact. Only close pairs are kept, and each fact can be used once: the best overall pairing wins.' },
      { n: 'Scoring', d: 4200, g: 3, t: 'Paired facts are shared. Unpaired candidate facts are unsupported, unpaired reference facts are missing.' }
    ];
    var K = ['parse', 'encode', 'match', 'score'];
    function chips() { return st.querySelectorAll('.ms-f'); }
    function go(i, anim) {
      T.clear(); var k = K[i]; cap.textContent = STEPS[i].t;
      st.dataset.step = k; st.dataset.mp = k === 'score' ? 'pick' : k === 'match' ? 'all' : '';
      fig.querySelectorAll('.f-grp').forEach(function (g) { g.classList.toggle('on', +g.dataset.go === STEPS[i].g); });
      root.querySelector('.fig-host').classList.add('stepping');
      lit(st, null);
      var hide = anim && !reduce;
      chips().forEach(function (c) { c.classList.toggle('hid', hide && k === 'parse'); });
      st.querySelectorAll('.ms-p').forEach(function (p) { p.classList.toggle('on', k !== 'parse' && !(hide && k === 'encode')); });
      st.querySelectorAll('.ms-f').forEach(function (c) {
        var j = +c.dataset.j, isC = c.classList.contains('c'), m = isC ? sc.mc[j] : sc.mr[j], on = k === 'score';
        c.classList.toggle('tp', on && !!m); c.classList.toggle(isC ? 'fp' : 'fn', on && !m);
      });
      if (!hide) return;
      if (k === 'parse') {
        var seq = [];
        CAND.forEach(function (t, j) { seq.push(['c', j, t[1]]); }); REF.forEach(function (t, j) { seq.push(['r', j, t[1]]); });
        seq.forEach(function (s, n) { T.add(function () { lit(st, s[0], s[2]); st.querySelector('.ms-f.' + s[0] + '[data-j="' + s[1] + '"]').classList.remove('hid'); }, 300 + n * 320); });
        T.add(function () { lit(st, null); }, 300 + seq.length * 320 + 300);
      }
      if (k === 'encode') {
        var ps = st.querySelectorAll('.ms-p');
        ps.forEach(function (p, n) { T.add(function () { p.classList.add('on'); }, 500 + n * 190); });
      }
      if (k === 'match') { T.add(function () { st.dataset.mp = 'close'; }, 2400); T.add(function () { st.dataset.mp = 'pick'; }, 4800); }
    }
    fig.addEventListener('click', function (e) { var g = e.target.closest('.f-grp'); if (g) nav.show(+g.dataset.go); });
    layout(); window.addEventListener('resize', layout);
    var nav = Steps(root.querySelector('.nav-host'), STEPS, go, root.querySelector('.ms-box'));
  }

  // ========== N · page-style figure + cards; each card unwraps a detail panel ==========
  var N_KEY = 'feice-method-lab-v6';
  // defaults = the options picked for the page (method-lab/build.py PICKED, 26 Dec 2026)
  var N_DEF = { intro: 'static', spot: 'group', opener: 'chevtab', layer: 'tab', grip: 'band', bandfx: 'grow', ghov: '14', ghue: 'lav', ohov: 'ring',
    panel: 'lav', ptint: '15', porder: 'par', kpal: 'riso', kattr: 'heather', hov: '55', tabhov: '30', tint: '50', plate: 'theme', motion: 'on',
    place: 'below', uv: 'show', mview: 'simple', mcell: 'deep', mdum: 'hatch', mplate: 'none', vals: 'hidden',
    mring: 'none', mringc: 'purple', mhov: 'lift', mpkdim: 'dim', mscore: 'bullet', mmath: 'all', mside: 'mid', mnote: 'hide', mfinal: 'plain', enctxt: 'v1', mspeed: 'fast', mdelta: 'head' };
  // picker sections (keys of N_OPTS)
  var N_GROUPS = [['Figure', ['intro', 'spot', 'hov', 'tint', 'plate', 'motion']], ['Cards and opening', ['opener', 'layer', 'tabhov', 'ohov', 'place']],
    ['Close handle', ['grip', 'bandfx', 'ghov', 'ghue']], ['Detail panel', ['panel', 'ptint']], ['Parsing', ['porder', 'kpal', 'kattr']],
    ['Encoder', ['uv']], ['Matching', ['mview', 'mcell', 'mdum', 'mplate', 'vals']], ['Match ring and hover', ['mdelta', 'mspeed', 'mring', 'mringc', 'mhov', 'mpkdim']], ['Scoring and side text', ['mscore', 'mmath', 'mfinal', 'mside', 'mnote']], ['Encoder text', ['enctxt']]];
  var N_OPTS = [
    ['intro', 'intro', [['static', 'none (static)'], ['build', 'builds up once'], ['cycle', 'cycles (as page)']]],
    ['spot', 'open stage in figure', [['group', 'tinted group'], ['title', 'title pill'], ['outline', 'dashed outline'], ['dash', 'veil + outline'], ['none', 'nothing']]],
    ['opener', 'open / close', [['chevtab', 'chevron + hover card'], ['tab', 'card becomes a tab'], ['link', '“more detail” link'], ['chev', 'chevron button'], ['plus', '+ / − button']]],
    ['layer', 'tab vs line', [['tab', 'tab in front'], ['line', 'line in front']]],
    ['grip', 'close handle', [['band', 'top band (implicit)'], ['bar', 'wide bar'], ['grabber', 'grabber line'], ['spike', 'spike = button'], ['none', 'none (click the step)']]],
    ['bandfx', 'band hover', [['grow', 'chevron grows'], ['lift', 'chevron lifts'], ['bob', 'chevron bobs'], ['tint', 'band tints']]],
    ['ghov', 'band tint (if tints)', 'range'],
    ['ghue', 'close handle hue', [['lav', 'lavender'], ['grey', 'grey'], ['purple', 'purple']]],
    ['ohov', 'hover on open step', [['ring', 'chevron halo'], ['invert', 'chevron inverts'], ['card', 'card highlight'], ['none', 'nothing']]],
    ['panel', 'panel background', [['lav', 'lavender tint'], ['page', 'page grey'], ['white', 'white'], ['line', 'outline only']]],
    ['ptint', 'panel tint', 'range'],
    ['porder', 'parsing order', [['par', 'both captions at once'], ['seq', 'candidate, then reference']]],
    ['kpal', 'tuple colours', [['seaglass', 'sea glass'], ['nordic', 'nordic'], ['botanic', 'botanical'], ['dusk', 'dusk'], ['riso', 'riso print'], ['sand', 'sky & sand'], ['dawn', 'dawn'], ['muted', 'muted'], ['pastel', 'pastel'], ['slate', 'grey-tinted'], ['neutral', 'neutral (shapes only)'], ['vivid', 'vivid (previous)']]],
    ['kattr', 'attribute colour', [['keep', 'as in set'], ['sage', 'sage'], ['lichen', 'lichen'], ['straw', 'straw'], ['rose', 'dusty rose'], ['heather', 'heather'], ['steel', 'steel teal']]],
    ['hov', 'figure hover', 'range'],
    ['tabhov', 'card hover', 'range'],
    ['tint', 'figure open tint', 'range'],
    ['plate', 'figure plate', [['light', 'white (as page)'], ['theme', 'follows theme']]],
    ['motion', 'figure motion', [['on', 'on'], ['off', 'off']]],
    ['place', 'detail opens', [['below', 'below the cards'], ['over', 'in place of the figure']]],
    ['uv', 'encoder u, γv', [['hide', 'hidden'], ['show', 'shown (paper)']]],
    ['mview', 'matching detail', [['simple', 'simple'], ['detailed', 'detailed (S, δ, padding)'], ['lines', 'pairing lines']]],
    ['mcell', 'similarity cells', [['ramp', 'purple ramp'], ['deep', 'deep ramp'], ['dots', 'dots sized by S'], ['mono', 'grey ramp, purple picks'], ['bar', 'fill bars']]],
    ['mdum', 'no-match cells', [['solid', 'flat grey'], ['hatch', 'hatched (stronger)'], ['dashed', 'dashed outline'], ['glyph', 'grey + ∅'], ['lav', 'lavender']]],
    ['mplate', 'matrix backing', [['none', 'none (panel)'], ['card', 'white card'], ['sunk', 'sunken tray']]],
    ['mring', 'match ring', [['ring', 'current (gap + outer ring)'], ['tight', 'tight inner ring'], ['inset', 'inner ring + white line'], ['border', 'thick inner border'], ['none', 'none (fill + ✓)']]],
    ['mringc', 'match ring colour', [['purple', 'purple'], ['dark', 'deep purple'], ['ink', 'ink']]],
    ['mhov', 'hovered cell', [['grey', 'grey inner ring (current)'], ['deep', 'deep-purple inner ring'], ['dash', 'dashed inner ring'], ['cross', 'no ring, cell darker'], ['lift', 'lift + shadow, no ring']]],
    ['mscore', 'scoring formula', [['none', 'none (P, R → FEICE)'], ['bullet', 'third bullet'], ['eq', 'formula in the bottom line'], ['both', 'both']]],
    ['mmath', 'formula typesetting', [['text', 'plain text'], ['feice', 'FEICE as a formula, P and R inline'], ['all', 'P and R on one line, FEICE below'], ['row', 'all three on one line']]],
    ['mfinal', 'final FEICE formula', [['plate', 'tinted plate (strong)'], ['soft', 'faint tint, no border'], ['rule', 'thin rule above, no plate'], ['word', 'purple FEICE only'], ['plain', 'plain, just spaced']]],
    ['mdelta', 'δ in the matrix', [['none', 'not shown'], ['head', '“∅ no match · δ” headers'], ['picked', 'δ in the chosen no-match cells'], ['diag', 'δ on each dummy diagonal'], ['legend', 'legend line under the matrix'], ['head picked', 'headers + chosen cells'], ['head legend', 'headers + legend']]],
    ['mspeed', 'matching animation speed', [['normal', 'as before'], ['fast', '30% faster'], ['faster', '45% faster']]],
    ['enctxt', 'encoder: why the caption', [['paper', 'close to the paper'], ['v1', 'first version']]],
    ['mside', 'side text position', [['grid', 'level with the matrix'], ['mid', 'a bit higher'], ['top', 'at the top']]],
    ['mnote', 'grey note under the bullets', [['show', 'show'], ['hide', 'hide']]],
    ['mpkdim', 'matches outside the hover cross', [['dim', 'dim (current)'], ['keep', 'full strength'], ['drop', 'dim, ring dropped']]],
    ['vals', 'values', [['hidden', 'hidden'], ['hover', 'on hover'], ['shown', 'shown']]]
  ];
  function nFigure() {
    function arrow(x1, y, x2, r) { return '<path class="f-ar" data-r="' + r + '" d="M' + x1 + ' ' + y + ' H' + x2 + '" marker-end="url(#nah)"/>'; }
    function sub(x, y, base, s, cls) { return '<text class="' + cls + '" x="' + x + '" y="' + y + '" text-anchor="middle">' + base + '<tspan class="f-sub" dy="10">' + s + '</tspan></text>'; }
    function stack(x, y, base, s) {
      return '<rect class="f-card" x="' + (x + 16) + '" y="' + (y + 16) + '" width="140" height="100" rx="18"/><rect class="f-card" x="' + (x + 8) + '" y="' + (y + 8) + '" width="140" height="100" rx="18"/>' +
        '<rect class="f-card" x="' + x + '" y="' + y + '" width="140" height="100" rx="18"/>' + sub(x + 70, y + 62, base, s, 'f-math');
    }
    function pill(cx, y) { var x0 = cx - 17; return '<g class="f-pill"><rect class="f-pill-u" x="' + x0 + '" y="' + y + '" width="34" height="74" rx="11"/>' +
      '<path class="f-pill-v" d="M' + x0 + ' ' + (y + 37) + ' H' + (x0 + 34) + ' V' + (y + 63) + ' A11 11 0 0 1 ' + (x0 + 23) + ' ' + (y + 74) + ' H' + (x0 + 11) + ' A11 11 0 0 1 ' + x0 + ' ' + (y + 63) + ' Z"/>' +
      '<rect class="f-pill-o" x="' + x0 + '" y="' + y + '" width="34" height="74" rx="11"/><path class="f-pill-d" d="M' + x0 + ' ' + (y + 37) + ' H' + (cx + 17) + '"/></g>'; }
    var X = [1156, 1207, 1258, 1309, 1360], top = [1, 1, 0, 1, 1], bot = [1, 2, 1, 1, 1], col = ['f-fp', 'f-tp', 'f-fn'];
    return '<svg class="fig" viewBox="0 0 1703 395" role="img" aria-label="FEICE overview: parsing, encoding, matching">' +
      '<defs><marker id="nah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="f-head"/></marker></defs>' +
      '<rect class="f-box" x="8" y="72" width="152" height="115" rx="24"/>' + sub(84, 142, 'C', 'cand', 'f-math') +
      '<rect class="f-box" x="8" y="248" width="152" height="115" rx="24"/>' + sub(84, 318, 'C', 'ref', 'f-math') +
      '<rect class="f-tchip" data-r="1" x="360" y="0" width="200" height="44" rx="22"/><rect class="f-g f-g-parse" data-r="1" x="203" y="47" width="515" height="341" rx="16"/><text class="f-title" data-r="1" x="460" y="30" text-anchor="middle">Parsing</text>' +
      '<rect class="f-blk f-blk-parse" x="248" y="72" width="152" height="291" rx="30"/><text class="f-lab" x="324" y="230" text-anchor="middle">parser</text>' +
      stack(520, 80, '<tspan class="f-T">𝒯</tspan>', 'cand') + stack(520, 257, '<tspan class="f-T">𝒯</tspan>', 'ref') +
      '<rect class="f-tchip" data-r="2" x="772" y="0" width="210" height="44" rx="22"/><rect class="f-g f-g-enc" data-r="2" x="752" y="47" width="251" height="341" rx="16"/><text class="f-title" data-r="2" x="877" y="30" text-anchor="middle">Encoding</text>' +
      '<rect class="f-blk f-blk-enc" x="796" y="72" width="162" height="291" rx="30"/><text class="f-lab" x="877" y="230" text-anchor="middle">encoder</text>' +
      '<rect class="f-tchip" data-r="3" x="1185" y="0" width="210" height="44" rx="22"/><rect class="f-g f-g-match" data-r="3" x="1035" y="47" width="507" height="341" rx="16"/><text class="f-title" data-r="3" x="1290" y="30" text-anchor="middle">Matching</text>' +
      '<text class="f-math f-bold" x="1094" y="140" text-anchor="middle">e<tspan class="f-sub" dy="10">c</tspan></text><text class="f-math f-bold" x="1094" y="316" text-anchor="middle">e<tspan class="f-sub" dy="10">r</tspan></text>' +
      X.map(function (x) { return pill(x, 92); }).join('') + X.map(function (x) { return pill(x, 270); }).join('') +
      '<g class="f-links"><path pathLength="1" d="M1156 186 V250"/><path pathLength="1" d="M1207 186 L1258 250"/><path pathLength="1" d="M1309 186 L1360 250"/><path pathLength="1" d="M1360 186 L1309 250"/></g>' +
      X.map(function (x, i) { return '<circle class="' + col[top[i]] + '" cx="' + x + '" cy="186" r="7.5"/>'; }).join('') +
      X.map(function (x, i) { return '<circle class="' + col[bot[i]] + '" cx="' + x + '" cy="250" r="7.5"/>'; }).join('') +
      '<circle class="f-tp" cx="1418" cy="180" r="7.5"/><text class="f-leg" x="1440" y="191">TP</text>' +
      '<circle class="f-fp" cx="1418" cy="218" r="7.5"/><text class="f-leg" x="1440" y="229">FP</text>' +
      '<circle class="f-fn" cx="1418" cy="257" r="7.5"/><text class="f-leg" x="1440" y="268">FN</text>' +
      '<path class="f-br" d="M1478 158 H1497 V277 H1478 M1497 218 H1605 M1605 130 V306"/>' +
      '<text class="f-math f-it" x="1683" y="145" text-anchor="middle">P</text><text class="f-math f-it" x="1683" y="321" text-anchor="middle">R</text>' +
      arrow(172, 130, 230, 1) + arrow(172, 305, 230, 1) + arrow(413, 130, 503, 1) + arrow(413, 305, 503, 1) +
      arrow(686, 130, 776, 2) + arrow(686, 305, 776, 2) + arrow(970, 130, 1060, 3) + arrow(970, 305, 1060, 3) +
      arrow(1603, 130, 1648, 3) + arrow(1603, 306, 1648, 3) +
      '<g class="n-veil"></g></svg>';
  }
  var N_REG = { 1: [0, 0, 728, 395], 2: [740, 0, 272, 395], 3: [1022, 0, 681, 395] };

  // detail 1: parsing into a scene graph: objects, then attributes, then relations
  var SG = {
    c: { nodes: [
      { id: 'el', l: 'elephant', x: 165, y: 98, k: 'obj', t: 0, w: [2] }, { id: 'sk', l: 'skin', x: 330, y: 40, k: 'obj', t: 2, w: [5] }, { id: 'me', l: 'meadow', x: 330, y: 158, k: 'obj', t: 1, w: [8] },
      { id: 'yo', l: 'young', x: 50, y: 98, k: 'attr', t: 4, w: [1] }, { id: 'gr', l: 'gray', x: 432, y: 40, k: 'attr', t: 3, w: [4] },
      { id: 'wi', l: 'with', x: 250, y: 66, k: 'rel', t: 5, w: [3] }, { id: 'ro', l: 'roam', x: 250, y: 130, k: 'rel', t: 6, w: [6] }],
      edges: [['yo', 'el'], ['gr', 'sk'], ['el', 'wi'], ['wi', 'sk'], ['el', 'ro'], ['ro', 'me']] },
    r: { nodes: [
      { id: 'el', l: 'elephant', x: 175, y: 98, k: 'obj', t: 0, w: [3] }, { id: 'gs', l: 'grass', x: 400, y: 98, k: 'obj', t: 1, w: [7] },
      { id: 'la', l: 'large', x: 55, y: 52, k: 'attr', t: 3, w: [1] }, { id: 'gy', l: 'gray', x: 55, y: 144, k: 'attr', t: 2, w: [2] },
      { id: 'wo', l: 'walk on', x: 290, y: 98, k: 'rel', t: 4, w: [4, 5] }],
      edges: [['la', 'el'], ['gy', 'el'], ['el', 'wo'], ['wo', 'gs']] }
  };
  var BEAT = { obj: 1, attr: 2, rel: 3 };
  function sgSVG(side) {
    var g = SG[side], by = {}, h = '<svg class="sg" viewBox="0 0 480 196">';
    g.nodes.forEach(function (n) { by[n.id] = n; });
    g.edges.forEach(function (e) {
      var a = by[e[0]], b = by[e[1]], beat = Math.max(BEAT[a.k], BEAT[b.k]);
      h += '<line class="sg-e" data-b="' + beat + '" data-a="' + e[0] + '" data-b2="' + e[1] + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '"/>';
    });
    g.nodes.forEach(function (n) {
      var w = n.l.length * 9.4 + (n.k === 'rel' ? 16 : 24), hh = n.k === 'rel' ? 24 : 30;
      h += '<g class="sg-n sg-' + n.k + '" data-id="' + n.id + '" data-b="' + BEAT[n.k] + '" data-t="' + n.t + '" data-w="' + n.w.join(',') + '"><rect x="' + (n.x - w / 2) + '" y="' + (n.y - hh / 2) + '" width="' + w + '" height="' + hh + '" rx="' + (n.k === 'obj' ? 8 : hh / 2) + '"/>' +
        '<text x="' + n.x + '" y="' + (n.y + 5) + '" text-anchor="middle">' + n.l + '</text></g>';
    });
    return h + '</svg>';
  }
  function nParse(host) {
    function col(side, label, words_, T) {
      var types = [['obj', 'objects'], ['attr', 'attributes'], ['rel', 'relations']];
      return '<div class="pg-col"><div class="np-cap"><small>' + label + '</small>' + words(words_, side) + '</div>' + sgSVG(side) +
        '<div class="pg-tup">' + types.map(function (ty) {
          var idx = SG[side].nodes.filter(function (n) { return n.k === ty[0]; }).map(function (n) { return n.t; });
          return '<div class="pg-row"><span class="pg-k k-' + ty[0] + '">' + ty[1] + '</span>' + idx.map(function (i) { return '<span class="chip pg-chip k-' + ty[0] + '" data-s="' + side + '" data-t="' + i + '">' + T[i][0] + '</span>'; }).join('') + '</div>';
        }).join('') + '</div></div>';
    }
    host.innerHTML = '<div class="pg2">' +
      '<p class="nd-lead" data-edit="parse-top">We parse each caption into tuples of objects, their attributes, and relationships, with the DiscoSG-Refiner parser <a href="https://aclanthology.org/2025.emnlp-main.398/" class="cite" target="_blank" rel="noopener" title="Lin et al., DiscoSG: Towards Discourse-Level Text Scene Graph Parsing through Iterative Graph Refinement, EMNLP 2025">(Lin et al., 2025)</a>.</p>' +
      '<div class="pg-cols">' + col('c', 'candidate', WC, CAND) + col('r', 'reference', WR, REF) + '</div>' +
      '<p class="nd-note sub" data-edit="parse-bottom">The tuple set is the flattened scene graph predicted by DiscoSG-Refiner.</p></div>';
    var T = Timers();
    // one element at a time: every object (candidate, then reference), then every attribute, then every relation
    // steps: each step reveals one element per caption (both at once), or one element overall (one caption after the other)
    var seq = [], par = (document.getElementById('N') || {}).getAttribute && document.getElementById('N').getAttribute('data-porder') !== 'seq';
    ['obj', 'attr', 'rel'].forEach(function (k) {
      var L = { c: SG.c.nodes.filter(function (n) { return n.k === k; }), r: SG.r.nodes.filter(function (n) { return n.k === k; }) };
      if (par) for (var j = 0; j < Math.max(L.c.length, L.r.length); j++) seq.push([L.c[j] && ['c', L.c[j]], L.r[j] && ['r', L.r[j]]].filter(Boolean));
      else ['c', 'r'].forEach(function (side) { L[side].forEach(function (n) { seq.push([[side, n]]); }); });
    });
    function els(side, n) {
      var g = host.querySelectorAll('.pg-col')[side === 'c' ? 0 : 1];
      return { g: g, node: g.querySelector('.sg-n[data-t="' + n.t + '"]'), chip: g.querySelector('.pg-chip[data-t="' + n.t + '"]'), row: g.querySelector('.pg-chip[data-t="' + n.t + '"]').parentNode };
    }
    // hover a tuple (or its graph node): its words light up in the caption, and the node / tuple with it
    var hovEl = null;
    function hov(el) {
      if (el === hovEl) return; hovEl = el;
      host.querySelectorAll('.pg-chip.hov, .sg-n.hov').forEach(function (x) { x.classList.remove('hov'); });
      if (!el) { lit(host, null); return; }
      var col = el.closest('.pg-col'), side = col === host.querySelectorAll('.pg-col')[0] ? 'c' : 'r', t = +el.getAttribute('data-t');
      var ws = (side === 'c' ? CAND : REF)[t][1];   // every word of the tuple, e.g. elephant + with + skin
      lit(host, side, ws);
      var p = col.querySelector('.pg-chip[data-t="' + t + '"]'); if (p) p.classList.add('hov');
      SG[side].nodes.forEach(function (x) { if (x.w.every(function (w) { return ws.indexOf(w) >= 0; })) { var g = col.querySelector('.sg-n[data-t="' + x.t + '"]'); if (g) g.classList.add('hov'); } });
    }
    host.addEventListener('mouseover', function (e) { var el = e.target.closest('.pg-chip.on, .sg-n.on'); hov(el && host.contains(el) ? el : null); });
    host.addEventListener('mouseleave', function () { hov(null); });
    function reveal(side, n, now) {
      var e = els(side, n), by = {};
      SG[side].nodes.forEach(function (x) { by[x.id] = x; });
      [e.node, e.chip, e.row].forEach(function (x) { x.classList.add('on'); });
      e.node.classList.toggle('now', !!now); e.chip.classList.toggle('now', !!now);
      // an edge appears once both of its ends are there
      e.g.querySelectorAll('.sg-e').forEach(function (l) {
        var a = l.dataset.a, b = l.dataset.b2; if (e.g.querySelector('.sg-n[data-id="' + a + '"].on') && e.g.querySelector('.sg-n[data-id="' + b + '"].on')) l.classList.add('on');
      });
    }
    return { play: function () {
      T.clear(); lit(host, null);
      host.querySelectorAll('.sg-n, .sg-e, .pg-chip, .pg-row').forEach(function (x) { x.classList.remove('on', 'now'); });
      seq.forEach(function (s, i) {
        T.add(function () {
          host.querySelectorAll('.now').forEach(function (x) { x.classList.remove('now'); });
          lit(host, null);
          s.forEach(function (st) {
            st[1].w.forEach(function (wi) { var w = host.querySelector('.w[data-' + st[0] + '="' + wi + '"]'); if (w) w.classList.add('lit'); });
            reveal(st[0], st[1], true);
          });
        }, 250 + i * (par ? 520 : 420));
      });
      T.add(function () { lit(host, null); host.querySelectorAll('.now').forEach(function (x) { x.classList.remove('now'); }); }, 250 + seq.length * (par ? 520 : 420) + 300);
    }, show: function () {   // final state at once (page picker: panim = off)
      T.clear(); lit(host, null);
      seq.forEach(function (s) { s.forEach(function (st) { reveal(st[0], st[1], false); }); });
    }, stop: T.clear };
  }

  // detail 2: the joint encoder, redrawn close to the paper's inset (lines draw, then their arrowhead)
  function nEncode(host, o) {
    var uv = o.uv === 'show';
    function seg(d, g, n, head) {        // n = order within its group; head = [x, y] of an arrow tip
      return '<path class="ne-gh" d="' + d + '"/>' + (head ? '<path class="ne-gh ne-ghh" d="M' + (head[0] - 11) + ' ' + (head[1] - 7) + ' L' + head[0] + ' ' + head[1] + ' L' + (head[0] - 11) + ' ' + (head[1] + 7) + ' Z"/>' : '') +
        '<path class="ne-p" data-g="' + g + '" data-n="' + n + '" pathLength="1" d="' + d + '"/>' +
        (head ? '<path class="ne-h" data-g="' + g + '" data-n="' + n + '" d="M' + (head[0] - 11) + ' ' + (head[1] - 7) + ' L' + head[0] + ' ' + head[1] + ' L' + (head[0] - 11) + ' ' + (head[1] + 7) + ' Z"/>' : '');
    }
    function box(g, n, cls, y, label, sub2) {
      return '<g class="ne-k" data-g="' + g + '" data-n="' + n + '"><rect class="ne-b ' + cls + '" x="230" y="' + y + '" width="170" height="80" rx="18"/><text class="ne-phi' + (cls === 'ne-bv' ? ' ne-phiv' : '') + '" x="315" y="' + (y + 52) + '" text-anchor="middle">Φ<tspan class="f-sub" dy="8">' + sub2 + '</tspan></text></g>';
    }
    var svg = '<svg class="ne" viewBox="0 0 1080 290" role="img" aria-label="Joint encoder"><g transform="translate(40,0)">' +
      '<g class="ne-k" data-g="in" data-n="0"><text class="ne-t" x="50" y="150" text-anchor="middle">t</text><text class="ne-ex" x="50" y="184" text-anchor="middle">(skin, gray)</text></g>' +
      seg('M82 138 H150 M150 70 V206', 'in', 1) +
      seg('M150 70 H226', 'top', 0, [228, 70]) + box('top', 1, 'ne-bu', 30, '', 't') +
      (uv ? seg('M400 70 H474', 'top', 2, [476, 70]) + '<g class="ne-k" data-g="top" data-n="3"><rect class="ne-v ne-vu" x="478" y="40" width="26" height="60" rx="8"/><text class="ne-l" x="491" y="28" text-anchor="middle"><tspan class="ne-mb">u</tspan></text></g>' + seg('M504 70 H560 V138', 'top', 4) : seg('M400 70 H560 V138', 'top', 2)) +
      '<g class="ne-k" data-g="bot" data-n="0"><text class="ne-c" x="186" y="196" text-anchor="middle">+C</text><text class="ne-ex ne-cap" x="150" y="278">C = “' + CAP_C + '”</text></g>' +
      seg('M150 206 H226', 'bot', 0, [228, 206]) + box('bot', 1, 'ne-bv', 166, '', 't,C') +
      (uv ? seg('M400 206 H474', 'bot', 2, [476, 206]) + '<g class="ne-k" data-g="bot" data-n="3"><rect class="ne-v ne-vv" x="478" y="176" width="26" height="60" rx="8"/><text class="ne-l" x="491" y="164" text-anchor="middle"><tspan class="ne-mg">γ</tspan><tspan class="ne-mb" dx="3">v</tspan></text></g>' + seg('M504 206 H560 V138', 'bot', 4) : seg('M400 206 H560 V138', 'bot', 2)) +
      seg('M560 138 H614', 'out', 0, [616, 138]) +
      '<path class="ne-eu" d="M620 138 V60 A12 12 0 0 1 632 48 H644 A12 12 0 0 1 656 60 V138 Z"/><path class="ne-ev" d="M620 138 H656 V216 A12 12 0 0 1 644 228 H632 A12 12 0 0 1 620 216 Z"/>' +
      '<rect class="ne-e" x="620" y="48" width="36" height="180" rx="12"/><path class="ne-ed" d="M620 138 H656"/>' +
      '<g class="ne-k" data-g="out" data-n="1"><text class="ne-l ne-el" x="690" y="150" text-anchor="middle">e</text><text class="ne-m" x="722" y="132">context-aware</text><text class="ne-m" x="722" y="162">tuple embedding</text></g></g></svg>';
    host.innerHTML = '<div class="nd-enc">' + svg + '</div>' +
      (o.enctxt === 'v1' ?
      '<p class="nd-note" data-edit="enc-why"><b>Why the caption?</b> Read alone, <span class="tup">(skin, gray)</span> could be anyone’s gray skin. Read with its caption, the match to <span class="tup">(elephant, gray)</span> becomes unambiguous. Conversely, <span class="tup">(bank)</span> alone can refer to a building or to a river bank.</p>' +
      '<p class="nd-note sub" data-edit="enc-train">Φ<sub>t</sub> is trained first, on facts alone. Φ<sub>t,C</sub> is then trained, with the caption, to encode the residual context over a frozen, concatenated Φ<sub>t</sub> embedding. Both are fine-tuned on LLM-labelled fact pairs (see <a href="#data" class="xref">Training data</a>).</p>'
      :
      '<p class="nd-note" data-edit="enc-why-p"><b>Why the caption?</b> Short tuples can be ambiguous outside their caption: (skin, gray) and (elephant, gray) do not match in every context, but they do here, where the gray skin is the elephant’s. Likewise, (bank) alone can be a building or a river bank.</p>' +
      '<p class="nd-note sub" data-edit="enc-train-p">Φ<sub>t</sub> is trained first, on the tuple strings alone, to learn factual correspondence. Φ<sub>t,C</sub> is then given the caption and trained on top of the frozen Φ<sub>t</sub>, so it only encodes the residual context. Both start from EmbeddingGemma-2 and are trained contrastively on LLM-labelled tuple pairs (see <a href="#data" class="xref">Training data</a>).</p>');
    var T = Timers(), s = host.querySelector('.ne');
    s.classList.add('still', 'fu', 'fv'); s.querySelectorAll('.ne-p, .ne-h, .ne-k').forEach(function (e) { e.classList.add('on'); });
    // one timeline: each element of each group appears in order; a line draws in 450 ms, its arrowhead lands after it
    var ORDER = [['in', 0], ['in', 1], ['top', 0, 'bot'], ['top', 1, 'bot'], ['top', 2, 'bot'], ['top', 3, 'bot'], ['top', 4, 'bot'], ['fill'], ['out', 0], ['out', 1]];
    function reset() { s.querySelectorAll('.ne-p, .ne-h, .ne-k').forEach(function (e) { e.classList.remove('on'); }); s.classList.remove('fu', 'fv'); }
    return { play: function () {
      T.clear(); reset();
      if (true) { s.classList.add('still'); s.querySelectorAll('.ne-p, .ne-h, .ne-k').forEach(function (e) { e.classList.add('on'); }); s.classList.add('fu', 'fv'); return; }
      var t = 150;
      ORDER.forEach(function (it) {
        if (it[0] === 'fill') { T.add(function () { s.classList.add('fu', 'fv'); }, t); t += 380; return; }
        var els = s.querySelectorAll('[data-g="' + it[0] + '"][data-n="' + it[1] + '"]' + (it[2] ? ', [data-g="' + it[2] + '"][data-n="' + it[1] + '"]' : '')); if (!els.length) return;
        T.add(function () { els.forEach(function (e) { e.classList.add('on'); }); }, t); t += 330;
      });
    }, stop: T.clear };
  }

  // detail 3: simple (default) = Hungarian, one to one, optional "no match"; detailed = padded gain matrix
  function nMatch(host, o) { return o.mview === 'detailed' ? nMatchDetailed(host, o) : o.mview === 'lines' ? nMatchLines(host) : nMatchSimple(host, o); }
  // MathML (native in current browsers: no library), typeset like the paper
  var MP = '<mi>P</mi><mo>=</mo><mfrac><mi>TP</mi><mrow><mi>TP</mi><mo>+</mo><mi>FP</mi></mrow></mfrac>',
    MR = '<mi>R</mi><mo>=</mo><mfrac><mi>TP</mi><mrow><mi>TP</mi><mo>+</mo><mi>FN</mi></mrow></mfrac>',
    MF = '<mi>FEICE</mi><mo>=</mo><mfrac><mrow><mn>10</mn><mi>P</mi><mi>R</mi></mrow><mrow><mi>R</mi><mo>+</mo><mn>9</mn><mi>P</mi></mrow></mfrac>';
  function mm(x, blk) { return '<math' + (blk ? ' display="block"' : '') + '>' + x + '</math>'; }
  function resLine(sc, o) {
    var eq = o && (o.mscore === 'eq' || o.mscore === 'both');
    var pr = eq ? (o.mmath !== 'text' ? 'P = 4/7 · R = 4/5 → ' + mm('<mi mathcolor="currentColor">FEICE</mi><mo>=</mo><mfrac><mrow><mn>10</mn><mi>P</mi><mi>R</mi></mrow><mrow><mi>R</mi><mo>+</mo><mn>9</mn><mi>P</mi></mrow></mfrac>') + ' = <b>' + f2(sc.F) + '</b>'
      : 'P = 4/7 · R = 4/5 → <b>FEICE</b> = <span class="frac"><b>10·P·R</b><b>R + 9·P</b></span> = <b>' + f2(sc.F) + '</b>') : 'P = 4/7 · R = 4/5 → <b>FEICE ' + f2(sc.F) + '</b>';
    return '<p class="nd-res hid"><span class="cc tp"><b>4</b>matched</span><span class="cc fp"><b>3</b>candidate → no match</span><span class="cc fn"><b>1</b>reference → no match</span><span class="nd-pr' + (eq ? ' nd-eq' : '') + '">' + pr + '</span></p>';
  }
  function nMatchLines(host) {
    var sc = score(assign(S_E, DELTA));
    host.innerHTML = '<div class="nl-host"></div>' + resLine(sc);
    var l = nLines(host.querySelector('.nl-host')), T = Timers(), res = host.querySelector('.nd-res');
    return { play: function () { T.clear(); res.classList.add('hid'); l.play(); T.add(function () { res.classList.remove('hid'); }, 5000); }, stop: function () { T.clear(); l.stop(); } };
  }
  function scoreLi(o) {
    var C = '<a href="https://aclanthology.org/W05-0909/" class="cite" target="_blank" rel="noopener" title="S. Banerjee and A. Lavie, METEOR: An Automatic Metric for MT Evaluation with Improved Correlation with Human Judgments, ACL Workshop, 2005">(Banerjee &amp; Lavie, 2005)</a>';
    if (o.mmath === 'text') return '<li data-edit="match-score"><b>Scoring</b>: from precision P = TP / (TP + FP) and recall R = TP / (TP + FN), FEICE uses the recall-weighted mean of METEOR ' + C + ': FEICE = <span class="frac"><b>10·P·R</b><b>R + 9·P</b></span></li>';
    if (o.mmath === 'feice') return '<li><span data-edit="match-score-f"><b>Scoring</b>: from precision ' + mm(MP) + ' and recall ' + mm(MR) + ', FEICE uses the recall-weighted mean of METEOR ' + C + ':</span><div class="nms-math nms-final">' + mm(MF, 1) + '</div></li>';
    var lead = '<span data-edit="match-score-m"><b>Scoring</b>: precision and recall are combined with the recall-weighted mean of METEOR ' + C + ':</span>';
    if (o.mmath === 'row') return '<li>' + lead + '<div class="nms-math">' + mm(MP) + mm(MR) + mm(MF) + '</div></li>';
    return '<li>' + lead + '<div class="nms-math">' + mm(MP) + mm(MR) + '</div><div class="nms-math nms-final">' + mm(MF) + '</div></li>';
  }
  function nMatchSimple(host, o) {
    // the padded matrix of Eq. 9, compact: real block, one "no match" column per candidate fact,
    // one "no match" row per reference fact; the Hungarian picks one cell per row and column
    var nc = CAND.length, nr = REF.length, pairs = assign(S_E, DELTA), sc = score(pairs), pick = {}, h = '', n = 0;
    pairs.forEach(function (p) { pick[p[0] + ',' + p[1]] = 'tp'; });
    var freeDC = [], freeDR = [];
    for (var i = 0; i < nc; i++) { if (!sc.mc[i]) pick[i + ',' + (nr + i)] = 'fp'; else freeDC.push(nr + i); }
    for (var k = 0; k < nr; k++) { if (!sc.mr[k]) pick[(nc + k) + ',' + k] = 'fn'; else freeDR.push(nc + k); }
    freeDR.forEach(function (r, m) { pick[r + ',' + freeDC[m]] = 'dd'; });
    // grid lines: col 1 labels, 2..6 real, 7 spacer, 8..14 dummy; row 1 header, 2..8 real, 9 spacer, 10..14 dummy
    function gc(c) { return c < nr ? c + 2 : c + 3; }
    function gr(r) { return r < nc ? r + 2 : r + 3; }
    function at(r, c) { return 'grid-row:' + r + ';grid-column:' + c; }
    REF.forEach(function (t, c) { h += '<span class="nm-ch' + (sc.mr[c] ? ' tp' : ' fn') + '" data-c="' + c + '" style="' + at(1, gc(c)) + '"><b>' + t[0] + '</b></span>'; });
    h += '<span class="nms-dl c" style="grid-row:1;grid-column:' + gc(nr) + ' / span ' + nc + '">∅ no match<i class="nd-dh"> · δ</i><small>one per candidate fact</small></span>';
    CAND.forEach(function (t, i) { h += '<span class="nm-rh' + (sc.mc[i] ? ' tp' : ' fp') + '" data-r="' + i + '" style="' + at(gr(i), 1) + '">' + t[0] + '</span>'; });
    h += '<span class="nms-dl r" style="grid-column:1;grid-row:' + gr(nc) + ' / span ' + nr + '">∅ no match<i class="nd-dh"> · δ</i><small>one per reference fact</small></span>';
    // pick order: row by row through the real rows, then the dummy rows
    for (var r = 0; r < nc + nr; r++) for (var c = 0; c < nr + nc; c++) {
      var real = r < nc && c < nr, pk = pick[r + ',' + c] || '', dum = !real;
      h += '<span class="nm-c ' + (real ? 'b-real' : 'b-dum' + (r >= nc && c >= nr ? ' b-dd' : '')) + (pk ? ' pk pk-' + pk : '') + '" data-r="' + r + '" data-c="' + c + '" style="' + at(gr(r), gc(c)) +
        (real ? ';--s:' + S_E[r][c] : '') + (pk ? ';--o:' + (n++) : '') + '"' + (real && o.vals !== 'hidden' ? ' title="' + CAND[r][0] + ' · ' + REF[c][0] + '\nS = ' + f2(S_E[r][c]) + '"' : '') + '>' +
        (real ? '<em class="vs">' + f2(S_E[r][c]).slice(1) + '</em>' : ((r < nc && c === nr + r) || (r >= nc && c === r - nc) ? '<em class="dl">δ</em>' : '')) + '</span>';
    }
    h = '<div class="nms" data-vals="' + o.vals + '"><div class="nms-gw"><div class="nms-grid">' + h + '</div><p class="nms-dleg">A “no match” cell stands for similarity δ = ' + DELTA + ': a fact is matched only if one of its similarities beats δ.</p></div>' +
      '<div class="nms-side"><p class="nms-lead" data-edit="match-lead">FEICE pairs the facts with the <b>Hungarian algorithm</b> <a href="https://doi.org/10.1002/nav.3800020109" class="cite" target="_blank" rel="noopener" title="H. W. Kuhn, The Hungarian method for the assignment problem, Naval Research Logistics Quarterly, 1955">(Kuhn, 1955)</a> on their similarities.</p>' +
      '<ul><li data-edit="match-one"><b>One to one</b>: one assignment per row and per column, so each fact is paired at most once.</li>' +
      '<li data-edit="match-opt"><b>Optional</b>: We define the threshold δ, and augment the similarity matrix with \'no match\' dummy rows and columns to make the assignment optional. Any fact with no close enough correspondence (i.e. no similarity above δ) will remain unmatched.</li>' +
      (o.mscore === 'bullet' || o.mscore === 'both' ? scoreLi(o) : '') + '</ul>' +
      (o.mnote === 'hide' ? '' : '<p class="nms-note" data-edit="match-note">Grey cells: leftover “no match” entries paired with each other, so the assignment stays square.</p>') + '</div></div>';
    host.innerHTML = h + resLine(sc, o);
    var T = Timers(), m = host.querySelector('.nms'), res = host.querySelector('.nd-res');
    // hovering a fact label highlights its row/column and the decision taken for it;
    // hovering a cell just marks the two facts (or "no match") it pairs
    var clearT = 0, cur = null;
    function reset() { m.querySelectorAll('.hl, .hl-pk, .hl-lab, .hl-cell').forEach(function (x) { x.classList.remove('hl', 'hl-pk', 'hl-lab', 'hl-cell'); }); m.classList.remove('focus', 'pillf'); }
    function lab(r, c) {
      var a = r < nc ? m.querySelector('.nm-rh[data-r="' + r + '"]') : m.querySelector('.nms-dl.r');
      var b = c < nr ? m.querySelector('.nm-ch[data-c="' + c + '"]') : m.querySelector('.nms-dl.c');
      [a, b].forEach(function (x) { if (x) x.classList.add('hl-lab'); });
    }
    function show(el) {
      clearTimeout(clearT); if (!el && res && res.querySelector('.cc.on')) return; if (el === cur) return; cur = el; reset(); if (!el) return;
      if (el.classList.contains('nm-c')) {         // a cell: its row and column stay, the rest fades; the cell is ringed; its two facts (or "no match") are marked
        var cr = el.getAttribute('data-r'), cc = el.getAttribute('data-c');
        lab(+cr, +cc); m.classList.add('focus'); el.classList.add('hl-cell');
        m.querySelectorAll('.nm-c[data-r="' + cr + '"], .nm-c[data-c="' + cc + '"]').forEach(function (x) { x.classList.add('hl'); });
        return;
      }
      var key = el.hasAttribute('data-r') ? 'r' : 'c', v = el.getAttribute('data-' + key);
      el.classList.add('hl-lab'); m.classList.add('focus');
      m.querySelectorAll('.nm-c[data-' + key + '="' + v + '"]').forEach(function (x) { x.classList.add(x.classList.contains('pk') ? 'hl-pk' : 'hl'); });
    }
    m.addEventListener('mouseover', function (e) { var el = e.target.closest('.nm-rh, .nm-ch, .nm-c'); if (el && m.contains(el)) show(el); else { clearTimeout(clearT); clearT = setTimeout(function () { show(null); }, 140); } });
    m.addEventListener('mouseleave', function () { clearTimeout(clearT); clearT = setTimeout(function () { show(null); }, 140); });
    // the result pills: hovering one lifts its cells (4 matched, 3 candidate no-match, 1 reference no-match); hovering such a cell lights its pill
    function pillOf(cell) { var k = ['tp', 'fp', 'fn'].filter(function (x) { return cell && cell.classList.contains('pk-' + x); })[0]; return k ? res.querySelector('.cc.' + k) : null; }
    res.addEventListener('mouseover', function (e) {
      var p = e.target.closest('.cc'); if (!p || !m.classList.contains('settled')) return;
      var k = ['tp', 'fp', 'fn'].filter(function (x) { return p.classList.contains(x); })[0]; if (!k) return;
      clearTimeout(clearT); cur = p; reset(); m.classList.add('focus'); p.classList.add('on');
      m.classList.add('pillf');
      m.querySelectorAll('.nm-c.pk-' + k).forEach(function (x) { x.classList.add('hl', 'hl-cell'); lab(+x.getAttribute('data-r'), +x.getAttribute('data-c')); });
    });
    res.addEventListener('mouseout', function (e) { var p = e.target.closest('.cc'); if (!p || p.contains(e.relatedTarget)) return; p.classList.remove('on'); cur = null; reset(); });
    m.addEventListener('mouseover', function (e) { res.querySelectorAll('.cc.on').forEach(function (x) { x.classList.remove('on'); }); var c = e.target.closest('.nm-c'); var p = pillOf(c); if (p && m.classList.contains('settled')) p.classList.add('on'); });
    m.addEventListener('mouseleave', function () { res.querySelectorAll('.cc.on').forEach(function (x) { x.classList.remove('on'); }); });
    return { play: function () {
      // reset to the start state at once (no fade-out), then build up again
      T.clear(); m.classList.add('noanim'); res.classList.add('noanim'); m.classList.remove('picked', 'shown', 'settled', 'focus', 'pillf'); res.classList.add('hid'); res.querySelectorAll('.cc.on').forEach(function (x) { x.classList.remove('on'); }); void m.offsetWidth; m.classList.remove('noanim'); res.classList.remove('noanim');
      var f = { normal: 1, fast: 0.7, faster: 0.55 }[o.mspeed] || 1;
      T.add(function () { m.classList.add('shown'); }, 100);
      T.add(function () { m.classList.add('picked'); }, 1200 * f);
      T.add(function () { res.classList.remove('hid'); m.classList.add('settled'); }, 2000 * f);  // every decision appears at once, then the bottom line
    }, show: function () {   // final state at once (page picker: manim = off)
      T.clear(); m.classList.add('noanim'); res.classList.add('noanim'); m.classList.remove('focus', 'pillf');
      m.classList.add('shown', 'picked', 'settled'); res.classList.remove('hid'); void m.offsetWidth; m.classList.remove('noanim'); res.classList.remove('noanim');
    }, stop: T.clear };
  }
  // detailed: Hungarian on the padded gain matrix (Eq. 9–10)
  function nMatchDetailed(host, o) {
    var nc = CAND.length, nr = REF.length, N = nc + nr, pairs = assign(S_E, DELTA), sc = score(pairs);
    // full assignment of the padded matrix: real picks; FP row i -> its dummy column; FN column k -> its dummy row; dummies pair up
    var pick = {}; pairs.forEach(function (p) { pick[p[0] + ',' + p[1]] = 'tp'; });
    var freeDC = [], freeDR = [];
    for (var i = 0; i < nc; i++) { if (!sc.mc[i]) pick[i + ',' + (nr + i)] = 'fp'; else freeDC.push(nr + i); }
    for (var k = 0; k < nr; k++) { if (!sc.mr[k]) pick[(nc + k) + ',' + k] = 'fn'; else freeDR.push(nc + k); }
    freeDR.forEach(function (r, n) { pick[r + ',' + freeDC[n]] = 'dd'; });
    var parts = [];
    if (true) {
      var h = '<div class="nm" data-ph="s" data-vals="' + o.vals + '"><div class="nm-grid" style="--n:' + N + '"><span class="nm-corner"></span>';
      for (var c = 0; c < nr; c++) h += '<span class="nm-ch' + (c >= nr ? ' dum' : '') + (c < nr ? (sc.mr[c] ? ' tp' : ' fn') : '') + '"><b>' + (c < nr ? REF[c][0] : '') + '</b></span>';
      for (var r = 0; r < N; r++) {
        h += '<span class="nm-rh' + (r >= nc ? ' dum' : '') + (r < nc ? (sc.mc[r] ? ' tp' : ' fp') : '') + '">' + (r < nc ? CAND[r][0] : '∅ no match') + '</span>';
        for (var c2 = 0; c2 < N; c2++) {
          var real = r < nc && c2 < nr, s = real ? S_E[r][c2] : 0, g = real ? s - DELTA : 0, pk = pick[r + ',' + c2] || '';
          var blk = real ? 'real' : (r < nc ? 'dc' : (c2 < nr ? 'dr' : 'dd'));
          h += '<span class="nm-c b-' + blk + (real && g > 0 ? ' pos' : '') + (pk ? ' pk pk-' + pk : '') + '" style="--s:' + s + ';--g:' + Math.max(g, 0) * 2 + ';--d:' + (r + c2) + '"' +
            ' title="' + (real ? CAND[r][0] + ' · ' + REF[c2][0] + '\nS = ' + f2(s) + ' · S − δ = ' + (g >= 0 ? '+' : '−') + f2(Math.abs(g)) : 'no-match option · gain 0') + '">' +
            '<em class="vs">' + (real ? f2(s).slice(1) : '') + '</em><em class="vg">' + (real ? (g >= 0 ? '+' : '−') + f2(Math.abs(g)).slice(1) : '0') + '</em></span>';
        }
      }
      h += '<span class="nm-dlab" style="grid-column:' + (nr + 2) + ' / span ' + nc + '">∅ no match <small>(one option per candidate fact)</small></span>';
      h += '</div><ol class="nm-ph"><li data-p="s"><b>Similarities</b> S between every candidate and reference fact</li><li data-p="g"><b>Subtract δ</b>: gains S − δ, positive only for close pairs</li>' +
        '<li data-p="pad"><b>Pad with “no match”</b>: one zero-gain option per fact, so any fact may stay unmatched</li><li data-p="pick"><b>Hungarian algorithm</b>: one cell per row and column, maximal total gain</li></ol></div>';
      parts.push(h);
    }
    host.innerHTML = parts.join('') +
      '<p class="nd-res hid"><span class="cc tp"><b>4</b>matched</span><span class="cc fp"><b>3</b>candidate → no match</span><span class="cc fn"><b>1</b>reference → no match</span><span class="nd-pr">P = 4/7 · R = 4/5 → <b>FEICE ' + f2(sc.F) + '</b></span></p>';
    var lines = null;
    var T = Timers();
    return { play: function () {
      T.clear(); var m = host.querySelector('.nm'), res = host.querySelector('.nd-res'); res.classList.add('hid');
      var t0 = 0;
      if (m) { m.dataset.ph = 's'; T.add(function () { m.dataset.ph = 'g'; }, 1600); T.add(function () { m.dataset.ph = 'pad'; }, 3200); T.add(function () { m.dataset.ph = 'pick'; }, 4800); t0 = 5600; }
      if (lines) T.add(lines.play, t0);
      T.add(function () { res.classList.remove('hid'); }, t0 + (lines ? 6200 : 600));
    }, stop: function () { T.clear(); if (lines) lines.stop(); } };
  }
  // pairing lines (as in M): compare every pair -> keep close pairs -> one to one
  function nLines(host) {
    var REF_ROW = [0, 1, 3, 5, 6], pairs = assign(S_E, DELTA);
    host.innerHTML = '<div class="nl"><svg class="nl-svg"></svg>' +
      CAND.map(function (t, j) { return '<span class="chip nl-f c">' + t[0] + '</span><span class="ms-p on nl-p c"><i></i><i></i></span>'; }).join('') +
      REF.map(function (t, k) { return '<span class="chip nl-f r">' + t[0] + '</span><span class="ms-p on nl-p r"><i></i><i></i></span>'; }).join('') +
      '<div class="nl-beats"><span data-p="all">compare every pair</span><span data-p="close">keep the close pairs</span><span data-p="pick">pair one to one</span></div></div>';
    var st = host.querySelector('.nl'), W = host.clientWidth || 880, cw = Math.min(220, Math.round(W * 0.27)), pitch = 34, pw = 12;
    function pos(e, x, y, w) { e.style.left = x + 'px'; e.style.top = y + 'px'; if (w) e.style.width = w + 'px'; }
    st.querySelectorAll('.nl-f.c').forEach(function (e, j) { pos(e, 0, j * pitch, cw); }); st.querySelectorAll('.nl-p.c').forEach(function (e, j) { pos(e, cw + 8, j * pitch); });
    st.querySelectorAll('.nl-f.r').forEach(function (e, k) { pos(e, W - cw, REF_ROW[k] * pitch, cw); }); st.querySelectorAll('.nl-p.r').forEach(function (e, k) { pos(e, W - cw - 8 - pw, REF_ROW[k] * pitch); });
    var x1 = cw + 8 + pw, x2 = W - cw - 8 - pw, l = '';
    S_E.forEach(function (row, j) { row.forEach(function (v, k) { var y1 = j * pitch + 14, y2 = REF_ROW[k] * pitch + 14, mx = (x1 + x2) / 2; l += '<path class="ml' + (v > DELTA ? ' above' : '') + (has(pairs, j, k) ? ' pick' : '') + '" style="--s:' + v + '" d="M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2 + '"/>'; }); });
    var svg = st.querySelector('svg'); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + (6 * pitch + 28)); svg.innerHTML = l;
    st.style.height = (6 * pitch + 28 + 40) + 'px'; pos(st.querySelector('.nl-beats'), 0, 6 * pitch + 40, W);
    var T = Timers();
    return { play: function () { T.clear(); st.dataset.mp = 'all'; T.add(function () { st.dataset.mp = 'close'; }, 2000); T.add(function () { st.dataset.mp = 'pick'; }, 4000); }, stop: T.clear };
  }

  function variantN(root) {
    var o = JSON.parse(JSON.stringify({"intro": "static", "spot": "group", "opener": "chevtab", "layer": "tab", "grip": "band", "ohov": "ring", "kpal": "riso", "panel": "lav", "hov": "55", "tabhov": "30", "tint": "50", "ptint": "15", "plate": "theme", "place": "below", "uv": "show", "mview": "simple", "vals": "hidden", "motion": "on", "ghov": "14", "ghue": "lav", "bandfx": "grow", "mcell": "deep", "mdum": "hatch", "mplate": "none", "porder": "par", "kattr": "heather", "mring": "none", "mringc": "purple", "mhov": "lift", "mpkdim": "dim", "mscore": "bullet", "mmath": "all", "mside": "mid", "mnote": "hide", "mfinal": "plain", "enctxt": "v1", "mspeed": "fast", "mdelta": "head"}));   // the page: fixed options
    Object.keys(N_DEF).forEach(function (k) { if (!o[k]) o[k] = N_DEF[k]; });
    if (['simple', 'detailed', 'lines'].indexOf(o.mview) < 0) o.mview = N_DEF.mview;
    // options: a floating picker in the lab (#N); elsewhere (the page) a detached, unused element
    var bar = document.createElement('div'), PICK_OPEN = 'feice-method-picker-open';
    if (root.id === 'N') {
      var pk = document.createElement('div'); pk.className = 'picker';
      pk.innerHTML = '<button class="pk-toggle" type="button">⚙ method options <small>· variant N</small></button>';
      bar.className = 'pk-body'; pk.appendChild(bar); document.body.appendChild(pk);
      try { if (localStorage.getItem(PICK_OPEN) === '1') pk.classList.add('open'); } catch (x) {}
      pk.querySelector('.pk-toggle').addEventListener('click', function () { pk.classList.toggle('open'); try { localStorage.setItem(PICK_OPEN, pk.classList.contains('open') ? '1' : '0'); } catch (x) {} });
    }
    var OPT = {}; N_OPTS.forEach(function (g) { OPT[g[0]] = g; });
    function renderBar() {
      bar.innerHTML = N_GROUPS.map(function (grp) {
        return '<h5>' + grp[0] + '</h5>' + grp[1].map(function (k) {
          var g = OPT[k]; if (!g) return '';
          if (g[2] === 'range') return '<div class="pk-row"><span>' + g[1] + '</span><div class="pk-range"><input type="range" min="0" max="100" step="5" data-r="' + k + '" value="' + o[k] + '"><output>' + o[k] + '</output></div></div>';
          return '<div class="pk-row"><span>' + g[1] + '</span><div class="pk-seg">' + g[2].map(function (v) { return '<button data-k="' + k + '" data-v="' + v[0] + '" aria-pressed="' + (o[k] === v[0]) + '">' + v[1] + '</button>'; }).join('') + '</div></div>';
        }).join('');
      }).join('') +
        '<h5>Texts</h5><div class="pk-foot"><button class="no-edit" aria-pressed="' + (typeof editing !== 'undefined' && editing) + '">✎ edit texts</button><button class="no-copy">copy texts</button><button class="no-tclear">reset texts</button></div>' +
        '<h5>Settings</h5><div class="pk-foot"><button class="no-replay">↻ replay intro</button><button class="no-reset">reset options</button><button class="o-cfg">copy settings</button><button class="o-imp">import…</button></div>' +
        '<div class="pk-imp" hidden><textarea rows="4" placeholder="paste settings JSON here"></textarea><button class="o-apply">apply</button></div>';
    }
    renderBar();
    var figHost = root.querySelector('.n-fig'), cards = root.querySelector('.pcards'), det = root.querySelector('.n-detail'), body = det.querySelector('.nd-body');
    var TXT_KEY = 'feice-method-texts', texts = {}, editing = false;
    texts = {};   // the page: the texts written in the HTML
    function applyTexts(scope) {
      scope.querySelectorAll('[data-edit]').forEach(function (el) {
        if (texts[el.dataset.edit] != null && el.innerHTML !== texts[el.dataset.edit]) el.innerHTML = texts[el.dataset.edit];
        el.contentEditable = editing ? 'true' : 'false';
      });
    }
    root.addEventListener('input', function (e) {
      var el = e.target.closest('[data-edit]'); if (!el || !editing) return;
      texts[el.dataset.edit] = el.innerHTML; try { localStorage.setItem(TXT_KEY, JSON.stringify(texts)); } catch (x) {}
    });
    figHost.innerHTML = '<div class="n-plate">' + nFigure() + '</div>';
    var veil = figHost.querySelector('.n-veil'), step = 0, open = 0, timer = null, cur = null, BT = Timers(), built = false;
    function applyOpts() { Object.keys(o).forEach(function (k) { root.setAttribute('data-' + k, o[k]); }); root.style.setProperty('--hovp', o.hov); root.style.setProperty('--tintp', o.tint); root.style.setProperty('--tabhovp', o.tabhov); root.style.setProperty('--ptintp', o.ptint); root.style.setProperty('--ghovp', o.ghov); root.style.setProperty('--mspd', { normal: 1, fast: 0.7, faster: 0.55 }[o.mspeed] || 1); }
    function flows(s) { figHost.querySelectorAll('.f-ar').forEach(function (a) { a.classList.toggle('flow', !!s && +a.dataset.r === s); }); }
    function setStep(s) {
      step = s; root.setAttribute('data-step', s);
      if (!s) { veil.innerHTML = ''; flows(0); return; }
      var r = N_REG[s];
      veil.innerHTML = '<path class="veil" fill-rule="evenodd" d="M0 0H1703V395H0Z M' + r[0] + ' ' + r[1] + 'h' + r[2] + 'v' + r[3] + 'h-' + r[2] + 'Z"/>' +
        '<rect class="spot" x="' + (r[0] + 3) + '" y="' + (r[1] + 3) + '" width="' + (r[2] - 6) + '" height="' + (r[3] - 6) + '" rx="22"/>';
      flows(s);
      var fl = figHost.querySelector('.f-links'); fl.classList.remove('draw'); if (s === 3) { void fl.getBoundingClientRect(); fl.classList.add('draw'); }
    }
    // cumulative build: stage by stage the figure is uncovered and its card appears; at the end all is shown
    var EDGE = { 1: 735, 2: 1016, 3: 1703 };
    // cumulative intro, in the page's spotlight style: stages already shown stay unveiled,
    // the dashed outline marks the current one; at the end the whole figure is shown
    function veilTo(w, r) {
      veil.innerHTML = (w < 1703 ? '<path class="veil" fill-rule="evenodd" d="M0 0H1703V395H0Z M0 0h' + w + 'v395h-' + w + 'Z"/>' : '') +
        (r ? '<rect class="spot" x="' + (r[0] + 3) + '" y="' + (r[1] + 3) + '" width="' + (r[2] - 6) + '" height="' + (r[3] - 6) + '" rx="22"/>' : '');
    }
    function build() {
      BT.clear(); clearInterval(timer); timer = null; step = 0; root.setAttribute('data-step', 0);
      var cs = cards.querySelectorAll('.pcard');
      cs.forEach(function (c) { c.classList.add('pre'); }); root.setAttribute('data-build', 0); veilTo(0, null);
      [1, 2, 3].forEach(function (s, n) {
        BT.add(function () {
          veilTo(EDGE[s], N_REG[s]); cs[s - 1].classList.remove('pre'); root.setAttribute('data-build', s); flows(s);
          if (s === 3) { var fl = figHost.querySelector('.f-links'); fl.classList.remove('draw'); void fl.getBoundingClientRect(); fl.classList.add('draw'); }
        }, 250 + n * 1900);
      });
      BT.add(function () { veilTo(1703, null); flows(0); root.setAttribute('data-build', 'done'); built = true; }, 250 + 3 * 1900 + 600);
    }
    function showAll() { BT.clear(); cards.querySelectorAll('.pcard').forEach(function (c) { c.classList.remove('pre'); }); root.setAttribute('data-build', 'done'); if (!step) veilTo(1703, null); flows(step); built = true; }
    var TITLES = { 1: 'Parsing', 2: 'Context-aware encoding', 3: 'One-to-one matching' };
    function render() {
      if (cur) cur.stop();
      det.classList.toggle('has-illus', open === 3);
      det.querySelector('.nd-title').innerHTML = '<span class="mn">' + open + '</span>' + TITLES[open] + ' <span>detail</span>';
      cur = (open === 1 ? nParse : open === 2 ? nEncode : nMatch)(body, o);
      var still = cur.show && document.documentElement.getAttribute(open === 1 ? 'data-panim' : 'data-manim') === 'off';   // page picker: no automatic animation
      applyTexts(body); det.classList.toggle('nd-still', open === 2 || !!still);
      if (still) cur.show(); else setTimeout(cur.play, reduce ? 0 : 350);
    }
    function labels() {
      cards.querySelectorAll('.pc-more').forEach(function (b) {
        var on = +b.dataset.more === open, k = o.opener;
        b.textContent = k === 'link' ? (on ? 'hide detail ▴' : 'more detail ▾') : k === 'plus' ? (on ? '−' : '+') : '';
        b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', (on ? 'hide' : 'show') + ' detail');
        b.closest('.pcard').classList.toggle('open', on);
      });
    }
    // clicking a stage in the figure opens (or closes) its detail too; hovering tints it (and its card)
    function stageAt(e) { var r = figHost.querySelector('.fig').getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 1703; return x < 735 ? 1 : x < 1016 ? 2 : 3; }
    figHost.addEventListener('click', function (e) { var s = stageAt(e); stopAuto(); showAll(); setOpen(open === s ? 0 : s); });
    figHost.addEventListener('mousemove', function (e) { root.setAttribute('data-hover', stageAt(e)); });
    figHost.addEventListener('mouseleave', function () { root.removeAttribute('data-hover'); });
    cards.querySelectorAll('.pcard').forEach(function (c, i) {
      c.dataset.c = i + 1; c.insertAdjacentHTML('afterbegin', '<span class="pc-bg"></span>');
      c.addEventListener('mouseenter', function () { root.setAttribute('data-hover', i + 1); });
      c.addEventListener('mouseleave', function () { root.removeAttribute('data-hover'); });
    });
    function setOpen(s) {
      var prevOpen = open;
      open = s; root.classList.toggle('n-open', !!s); root.setAttribute('data-open', s);
      labels();
      var sp = det.querySelector('.nd-spike'); if (sp) sp.style.transition = (prevOpen && s) ? '' : 'opacity .3s, background .2s';
      det.style.setProperty('--arrow', ((s || prevOpen || 1) * 2 - 1) / 6 * 100 + '%');
      if (s) { showAll(); setStep(s); render(); } else { if (cur) cur.stop(); if (o.intro !== 'cycle') setStep(0); }
    }
    function stopAuto() { clearInterval(timer); timer = null; }
    cards.addEventListener('click', function (e) {
      if (editing && e.target.closest('[data-edit]')) return;
      var m = e.target.closest('.pc-more'), g = e.target.closest('.pc-main') || e.target.closest('.pcard');
      if (m) { stopAuto(); setOpen(open === +m.dataset.more ? 0 : +m.dataset.more); return; }
      if (g) { stopAuto(); showAll(); var s = +(g.dataset.go || g.dataset.c); setOpen(open === s ? 0 : s); }
    });
    det.querySelector('.nd-replay').addEventListener('click', function () { if (cur) cur.play(); });
    new MutationObserver(function () { if (open === 1 || open === 3) render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-panim', 'data-manim'] });
    det.querySelectorAll('.nd-handle, .nd-spike').forEach(function (b) { b.addEventListener('click', function () { setOpen(0); }); });
    bar.addEventListener('input', function (e) {
      var r = e.target.closest('input[data-r]'); if (!r) return;
      o[r.dataset.r] = r.value; r.nextElementSibling.textContent = r.value;
      try { localStorage.setItem(N_KEY, JSON.stringify(o)); } catch (x) {}
      applyOpts();
    });
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('no-edit')) { editing = !editing; b.setAttribute('aria-pressed', editing); root.classList.toggle('editing', editing); applyTexts(root); return; }
      if (b.classList.contains('no-copy')) { var t = JSON.stringify(texts, null, 2); if (navigator.clipboard) navigator.clipboard.writeText(t); b.textContent = 'copied ✓'; setTimeout(function () { b.textContent = 'copy texts'; }, 1500); return; }
      if (b.classList.contains('no-tclear')) { texts = {}; try { localStorage.removeItem(TXT_KEY); } catch (x) {} location.reload(); return; }
      if (b.classList.contains('no-replay')) { setOpen(0); build(); return; }
      if (b.classList.contains('o-cfg')) {
        var cfg = JSON.stringify(o, null, 1), done = function () { b.textContent = 'copied ✓'; setTimeout(function () { b.textContent = 'copy settings'; }, 1600); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(cfg).then(done, function () {}); return;
      }
      if (b.classList.contains('o-imp')) { var box = bar.querySelector('.pk-imp'); box.hidden = !box.hidden; if (!box.hidden) box.querySelector('textarea').focus(); return; }
      if (b.classList.contains('o-apply')) {
        try { var inn = JSON.parse(bar.querySelector('.pk-imp textarea').value); Object.keys(inn).forEach(function (k) { if (k in N_DEF) o[k] = String(inn[k]); }); }
        catch (x) { b.textContent = 'not valid JSON'; setTimeout(function () { b.textContent = 'apply'; }, 1600); return; }
        try { localStorage.setItem(N_KEY, JSON.stringify(o)); } catch (x) {}
        var sc = bar.scrollTop; renderBar(); bar.scrollTop = sc; applyOpts(); labels(); if (open) render(); return;
      }
      if (b.classList.contains('no-reset')) { o = JSON.parse(JSON.stringify(N_DEF)); bar.querySelectorAll('input[data-r]').forEach(function (r) { r.value = o[r.dataset.r]; r.nextElementSibling.textContent = o[r.dataset.r]; }); }
      else if (b.dataset.k) o[b.dataset.k] = b.dataset.v;
      else return;
      try { localStorage.setItem(N_KEY, JSON.stringify(o)); } catch (x) {}
      bar.querySelectorAll('[data-k]').forEach(function (x) { x.setAttribute('aria-pressed', o[x.dataset.k] === x.dataset.v); });
      applyOpts(); labels(); if (open && b.dataset.k !== 'opener' && b.dataset.k !== 'spot') render();
      if (b.dataset.k === 'intro') { setOpen(0); start(); }
    });
    function start() {
      stopAuto(); BT.clear();
      if (o.intro === 'build' && !reduce) build();
      else { showAll(); setStep(o.intro === 'cycle' ? 1 : 0); }
      if (o.intro === 'cycle' && !reduce) timer = setInterval(function () { setStep(step % 3 + 1); }, 4200);
    }
    applyOpts(); labels(); applyTexts(root); showAll(); setStep(0);
    if (o.intro === 'build' && !reduce) { cards.querySelectorAll('.pcard').forEach(function (c) { c.classList.add('pre'); }); root.setAttribute('data-build', 0); veilTo(0, null); }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); start(); } }, { threshold: 0.45 });
    io.observe(figHost);
    root._open = setOpen; root._build = build;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var f = { N: variantN, M: variantM, A: variantA, B: variantB, C: variantC, D: variantD };
    document.querySelectorAll('[data-feice-method]').forEach(function (r) { variantN(r); });
  });
  window.METHOD = { S_U: S_U, S_E: S_E, assign: assign, score: score };
})();
