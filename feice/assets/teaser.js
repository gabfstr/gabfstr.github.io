// Teaser lab v6: one "stage" whose layout changes with the story.
//   intro  (setting, facts): photo + both captions use the full width; facts drop in under their caption.
//   match  (human .. FEICE): photo and captions shrink to a header, facts slide into two columns
//                            (the matching board), and a panel (scores and/or matrices) takes the right side.
// Panels list the matchers in the paper teaser's order: SPICE, frozen, FEICE, then the human target last,
// so FEICE lands next to the human result. Encodings follow the paper's Figure 1:
//   tuple fill  = the HUMAN annotation (green matched, pink unsupported, dashed missing)
//   line colour = the matcher (SPICE beige, frozen grey, FEICE purple)
//   red ✗ on a line = a link the human did not make; dashed green line = a human link the matcher missed
// Variant options: panel 'scores' | 'mats' | 'switch'; cumulative (links accumulate, human links stay as a soft band).
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SRC = (document.currentScript && document.currentScript.src) || '';
  var IMG = /\/assets\/[^/]*$/.test(SRC) ? SRC.replace(/[^/]*$/, 'elephant_43.png') : '../assets/elephant_43.png';   // assets/teaser.js on the page, teaser-lab/lab.js in the lab
  var CAP_C = ['A', 'young', 'elephant', 'with', 'gray', 'skin', 'roams', 'a', 'meadow.'];
  var CAP_R = ['A', 'large', 'gray', 'elephant', 'walks', 'on', 'the', 'grass.'];
  var CAND = [['(elephant)', [2]], ['(meadow)', [8]], ['(skin)', [5]], ['(skin, gray)', [4, 5]], ['(elephant, young)', [1, 2]], ['(elephant, with, skin)', [2, 3, 5]], ['(elephant, roam, meadow)', [2, 6, 8]]];
  var REF = [['(elephant)', [3]], ['(grass)', [7]], ['(elephant, gray)', [2, 3]], ['(elephant, large)', [1, 3]], ['(elephant, walk on, grass)', [3, 4, 5, 7]]];
  var REF_ROW = [0, 1, 3, 5, 6];
  var HUMAN = [[0, 0], [1, 1], [3, 2], [6, 4]];
  var M = {
    human:  { label: 'human', pairs: HUMAN, score: 0.77, pr: 'P 4/7 · R 4/5', tag: 'target' },
    spice:  { label: 'SPICE', pairs: [[0, 0]], score: 0.19, pr: 'P 1/7 · R 1/5', tag: '↓ too low' },
    frozen: { label: 'frozen encoder', short: 'frozen', pairs: [[0, 0], [1, 1], [4, 2], [5, 3], [6, 4]], score: 0.96, pr: 'P 5/7 · R 5/5', tag: '↑ too high' },
    feice:  { label: 'FEICE', pairs: [[0, 0], [1, 1], [3, 2], [6, 4]], score: 0.77, pr: 'P 4/7 · R 4/5', tag: 'aligned <i class="tg-ok">✓</i>' }
  };
  var PANEL_ORDER = ['spice', 'frozen', 'feice', 'human'];
  var LANE = { spice: -6, frozen: 6, feice: 0 };           // cumulative mode: parallel lanes, FEICE on the human band's axis
  var STEPS = [
    { k: 'setting', n: 'Setting', t: 'An image, a reference caption written by a human, and a candidate caption to evaluate.' },
    { k: 'parse', n: 'Facts', t: 'Both captions are parsed into facts: objects, attributes and relations.' },
    { k: 'human', n: 'Human', t: 'A human marks which candidate facts state a reference fact: 4 matched, 3 unsupported, 1 missing.' },
    { k: 'spice', n: 'SPICE', t: 'SPICE only matches identical words: 1 of the 4 human matches. The score is far too low.' },
    { k: 'frozen', n: 'Frozen encoder', t: 'A generic encoder also matches related facts, e.g. (elephant, young) with (elephant, gray). Far too high.' },
    { k: 'feice', n: 'FEICE', t: 'FEICE makes exactly the human matches, and gets the human score.' }
  ];
  var DUR = { setting: 2200, parse: 5000, human: 3200, spice: 3200, frozen: 3600, feice: 3800 };
  var ORDER = STEPS.map(function (s) { return s.k; });
  function key(p) { return p[0] + '-' + p[1]; }
  var HK = HUMAN.map(key);
  function judge(pairs) {
    var ks = pairs.map(key);
    return { agree: pairs.filter(function (p) { return HK.indexOf(key(p)) >= 0; }),
             extra: pairs.filter(function (p) { return HK.indexOf(key(p)) < 0; }),
             missed: HUMAN.filter(function (p) { return ks.indexOf(key(p)) < 0; }) };
  }
  function svgEl(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function after(step, k) { return ORDER.indexOf(step) >= ORDER.indexOf(k); }
  function capHTML(words, side, label) {
    return '<small>' + label + '</small><div class="txt">' + words.map(function (w, i) { return '<span class="w" data-' + side + '="' + i + '">' + w + '</span>'; }).join(' ') + '</div>';
  }
  function summary(j, k) {
    if (!j) return '';
    return '<span class="s-' + k + '">' + M[k].label + '</span>: ' + j.agree.length + ' of 4 human links' +
      (j.extra.length ? ' · <span class="s-x">' + j.extra.length + ' wrong</span>' : '') +
      (j.missed.length ? ' · <span class="s-miss">' + j.missed.length + ' missed</span>' : '');
  }

  // ---- panels -------------------------------------------------------------
  // score line: the teaser's chips, stacked; FEICE and the human target share a group at the bottom
  function ScoresPanel(host) {
    host.classList.add('sp');
    function row(k) {
      return '<div class="ld-r ld-' + k + '" data-k="' + k + '" data-m="' + k + '"><span class="ld-tag">' + M[k].tag + '</span><div class="ld-chip"><b>' + M[k].label + '</b><em>' + M[k].score.toFixed(2) + '</em>' +
        '<small>' + M[k].pr + '</small><span class="ld-bar" style="--v:' + M[k].score + '"><i></i></span></div></div>';
    }
    host.innerHTML = '<div class="ld">' + row('spice') + row('frozen') +
      '<div class="ld-pair">' + row('feice') + '<div class="ld-link"><span class="al-pill">= same 4 links · same score</span><span class="al-h"><svg viewBox="0 0 60 12" preserveAspectRatio="none" aria-hidden="true"><path class="dl" d="M6 6 H54"/><path d="M10 2 L5 6 L10 10 M50 2 L55 6 L50 10"/></svg></span><span class="al-dot"><svg viewBox="0 0 16 40" aria-hidden="true"><path class="dl" d="M8 7 V33"/><path d="M3 10 L8 4 L13 10 M3 30 L8 36 L13 30"/></svg><b>aligned</b></span><span class="al-arrow"><svg viewBox="0 0 14 30" aria-hidden="true"><path d="M7 2 V28 M2 7 L7 2 L12 7 M2 23 L7 28 L12 23"/></svg><b>aligned ✓</b></span></div>' + row('human') + '</div></div><div class="sum"></div>';
    var sum = host.querySelector('.sum');
    return { upto: function (step, j) {
      host.querySelectorAll('.ld-r').forEach(function (n) { var k = n.dataset.k; n.classList.toggle('on', after(step, k)); n.classList.toggle('cur', step === k); });
      host.classList.toggle('aligned', step === 'feice');
      sum.innerHTML = summary(j, step);
    } };
  }
  // matrices: SPICE, frozen / FEICE, human — one small assignment grid each; hover a cell to find its facts
  function MatsPanel(host, stage) {
    host.classList.add('mp');
    host.innerHTML = '<div class="mcs">' + PANEL_ORDER.map(function (k) {
      var j = k === 'human' ? null : judge(M[k].pairs), cells = '', mk = M[k].pairs.map(key);
      for (var i = 0; i < CAND.length; i++) for (var r = 0; r < REF.length; r++) {
        var kk = i + '-' + r, cls = 'c', inH = HK.indexOf(kk) >= 0, inM = mk.indexOf(kk) >= 0;
        if (k === 'human') { if (inH) cls += ' human'; }
        else if (inM) cls += ' m-' + k + (inH ? '' : ' extra'); else if (inH) cls += ' missed';
        cells += '<i class="' + cls + '" data-i="' + i + '" data-r="' + r + '"></i>';
      }
      var note = j ? j.agree.length + ' of 4' + (j.extra.length ? ' · <span class="s-x">' + j.extra.length + ' wrong</span>' : '') + (j.missed.length ? ' · <span class="s-miss">' + j.missed.length + ' missed</span>' : '') : '4 links';
      return '<figure class="mc mc-' + k + '" data-k="' + k + '" data-m="' + k + '"><figcaption><b>' + M[k].label + '</b><em>' + M[k].score.toFixed(2) + '</em><span class="v">' + (k === 'human' ? 'target' : M[k].tag) + '</span></figcaption>' +
        '<div class="mx">' + cells + '</div><small>' + note + '</small></figure>';
    }).join('') + '<div class="mc-eq" title="same links, same score">=</div></div><p class="mc-key">rows: candidate facts · columns: reference facts</p>';
    host.addEventListener('mouseover', function (e) {
      var c = e.target.closest('.mx .c'); stage.highlight(c ? [+c.dataset.i, +c.dataset.r] : null);
    });
    host.addEventListener('mouseleave', function () { stage.highlight(null); });
    return { upto: function (step) {
      host.querySelectorAll('.mc').forEach(function (f) { var k = f.dataset.k; f.classList.toggle('on', after(step, k)); f.classList.toggle('cur', step === k); });
      host.classList.toggle('aligned', step === 'feice');
    } };
  }

  // ---- options (per variant, saved), texts (shared, saved) --------------------------
  var DEF = {
    nstyle: 'filled', nhint: 'pulse', nbar: 'full', vsPitch: 'now', vsSim: 'now', vsText: 'now', vsCap: 'now', vsLeg: 'now', vsNarr: 'now', vsSide: 'now', vsRes: 'now',
    story: 'simm',
    narr: 'accumulate',      // within a step with several sentences: accumulate | replace
    pastText: 'hide',        // text of the other steps: hide | keep (past stays) | all (all there, future grey)
    legendPos: 'bottom',     // top (inside the figure, above the board) | bottom | none
    legendRows: 'full',      // compact (facts + links) | compact-x (+ ✗) | full (3 labelled rows)
    legendStyle: 'boxed',    // plain | boxed | pills
    hl: 'tint',              // how the current item is highlighted: outline | tint | bold | underline | none
    future: 'faint',         // items not reached yet: faint | hidden | normal
    cross: 'on',             // red ✗ on links the human did not make
    pastLines: 'faded',      // links of earlier matchers: faded | full | hidden
    pastPanel: 'faded',      // score chips / matrices of earlier matchers: faded | full
    blab: 'edges',           // 'candidate facts' / 'reference facts' labels: edges | center (of their column)
    ladder: 'compact',       // score line: compact | spread (to the board's height)
    align: 'dotted',
    summary: 'off',
    tabAnim: 'swipe',
    layout: 'tabs',
    preLink: 'on',
    simOrder: 'method',      // similarity rows: method (SPICE in both examples, then frozen, then FEICE) | pair (one example at a time)
    fcue: 'pulse',           // the facts of a pair signal themselves before its pill: pulse | glow | bounce | off
    verdict: 'mark',         // a wrong verdict: mark (the ✗ pops) | row (the whole row turns red for a moment) | both
    goalFx: 'marker',
    goalAnim: 'none',        // the goal sentence once, when it appears: none | pulse | grow
    resAnim: 'legend',       // result step: legend (method jumps, links, chip pops) | fill (empty chip pulses, links, then the score counts up)
    skipIcon: 'after',        // chev | tri | end | arrow | dots | after | text
    simPair: 'vs',           // similarity pairs: vs | bracket (stacked, equal width, as in the paper)
    simLab: 'short',          // 'frozen encoder' label: full | tight | twoline | above        // the goal sentence: marker | bigger | underline | marker+bigger | none
    ours: 'on',              // similarity rows: 'FEICE (ours)' | 'FEICE'
    fchip: 'lav',            // FEICE chip: lav (filled lavender, as in the paper) | border | solid | soft           // human links drawn on the facts before they move into the board
    attn: 'pulse',           // attention cues on pills, verdicts, too low / too high: pulse | wiggle | glow | none          // tabs (one panel on the right) | split (similarity right, results strip below)        // panel tab change: swipe | fade | none          // 'FEICE: 4 of 4 human links' line under the score line: on | off           // FEICE = human: pill | arrow (vertical double arrow, 'aligned ✓')
    speed: 1, goalHold: 3100, goalMs: 5700, fillGap: 6400, fillPause: 1800, resPause: 2200, endAll: 800, simHold: 1500, resLead: 600, fillLead: 1500, fillMs: 1300, fillExtra: 2000, simGap: 2600, layoutMs: 750, parseGap: 300, linkGap: 200, lineMs: 500, subGap: 4400, hold: 2500, settingMs: 2200, parseMs: 5000, stepMs: 3400
  };
  // the settings picked in the lab (26 Dec 2026): the defaults, and what the page uses
  var PICKED = {"align": "arrow", "attn": "pulse", "blab": "edges", "cross": "on", "endAll": 800, "fchip": "lav", "fcue": "pulse", "fillLead": 1500, "fillMs": 1300, "fillPause": 1800, "future": "faint", "goalAnim": "pulse", "goalFx": "marker", "goalMs": 4000, "hl": "tint", "hold": 2500, "ladder": "spread", "layout": "split", "layoutMs": 750, "legendPos": "top", "legendRows": "compact", "legendStyle": "plain", "lineMs": 500, "linkGap": 200, "narr": "accumulate", "ours": "on", "parseGap": 300, "parseMs": 5000, "pastLines": "full", "pastPanel": "full", "pastText": "all", "preLink": "on", "resAnim": "fill", "resLead": 600, "resPause": 2200, "settingMs": 1200, "simGap": 2600, "simHold": 1500, "simLab": "short", "simOrder": "method", "simPair": "bracket", "skipIcon": "after", "speed": 1, "stepMs": 3400, "story": "simm", "summary": "off", "tabAnim": "swipe", "verdict": "row", "view": "scores", "nbar": "full", "nhint": "pulse", "nstyle": "filled", "vsCap": "small", "vsLeg": "now", "vsNarr": "now", "vsPitch": "tight", "vsRes": "tight", "vsSim": "compact", "vsText": "thr", "fillExtra": 2000, "fillGap": 5500, "goalHold": 3100, "subGap": 4400};
  Object.assign(DEF, PICKED);
  // timing sliders, grouped by step; 'when' shows a slider only for the story / result animation it applies to
  var simm = function (O) { return O.story === 'simm'; }, notSimm = function (O) { return O.story !== 'simm'; };
  var TIMING = [
    ['General', [['speed', 'overall speed ×', 0.5, 2.5, 0.1], ['layoutMs', 'layout move', 200, 1600, 50], ['linkGap', 'links drawn every', 0, 600, 20], ['lineMs', 'one link draws in', 100, 1500, 50]]],
    ['Step 1 · setting & facts', [['settingMs', 'setting sentence alone, before the facts', 800, 6000, 100], ['parseGap', 'facts appear every', 80, 700, 20], ['parseMs', 'facts → goal sentence and links', 1500, 9000, 100],
      ['goalMs', 'goal sentence and links → step 2', 1500, 12000, 100, simm]]],
    ['Step 2 · similarity', [['simGap', 'each beat (pair shown, each matcher row)', 800, 6000, 100], ['simHold', 'last row → step 3', 0, 6000, 100]]],
    ['Step 3 · result', [
      ['fillPause', 'pause after a matcher’s tag, before the next', 0, 8000, 100, function (O) { return O.resAnim === 'fill'; }],
      ['fillLead', 'empty chip → its links start', 300, 3000, 50, function (O) { return O.resAnim === 'fill'; }],
      ['fillMs', 'score counts up in', 300, 3000, 50, function (O) { return O.resAnim === 'fill'; }],
      ['resPause', 'pause after a matcher’s tag, before the next', 0, 8000, 100, function (O) { return O.resAnim !== 'fill'; }],
      ['resLead', 'legend jump → its links start', 0, 2000, 50, function (O) { return O.resAnim !== 'fill'; }],
      ['hold', 'after FEICE’s tag → end', 500, 8000, 100], ['endAll', 'end → all steps’ text in ink', 0, 6000, 100]]],
    ['Other stories', [['stepMs', 'each matcher step (6-step story)', 1200, 7000, 100, notSimm]]]
  ];
  var TX_DEF = {
    setting: 'We compare a candidate caption against a human written reference.',
    parse: 'Both captions are parsed into facts: objects, attributes and relations.',
    human: 'A human marks which candidate facts state a reference fact: 4 matched, 3 unsupported, 1 missing.',
    spice: 'SPICE only matches identical words: 1 of the 4 human matches. The score is far too low.',
    frozen: 'A generic encoder also matches related facts, e.g. (elephant, young) with (elephant, gray). Far too high.',
    feice: 'FEICE makes exactly the human matches, and gets the human score.',
    m_human: 'Our goal is to learn to retrieve matching facts.',
    m_prev: 'Previous matchers miss links or invent them: SPICE is too strict, a generic encoder too lenient.',
    m_feice: 'FEICE\u2019s resulting score is more aligned with human judgement.',
    sim1: 'SPICE misses similar facts phrased differently.',
    sim2: 'A generic frozen encoder does not differentiate semantically related facts.',
    sim3: 'FEICE learns factual equivalence to distinguish matching from non matching facts.',
    r_prev: '',
    sim_e: '', sim_p1: '', sim_p2: '', sim_h2: ''
  };
  var TX_LABEL = { setting: 'Setting', parse: 'Facts', human: 'Human (6-step)', spice: 'SPICE (6-step)', frozen: 'Frozen encoder (6-step)', feice: 'FEICE (6-step)',
    m_human: 'Similarity · ground truth (human links) / 3-step matching · human', m_prev: 'Matching / result · previous matchers', m_feice: 'Result · FEICE (and 3-step matching · FEICE)', sim1: 'Similarity · SPICE', sim2: 'Similarity · frozen encoder', sim3: 'Similarity · FEICE', r_prev: 'Result · while SPICE and frozen links appear (may be empty)', sim_e: 'Similarity · facts move in (may be empty)', sim_p1: 'Similarity · matching pair shown (may be empty)', sim_p2: 'Similarity · non-matching pair shown (may be empty)', sim_h2: 'Similarity · facts in place (with “link first”; may be empty)' };
  var TXKEY = 'feice-teaser-texts';
  var TX = (function () { try { return Object.assign({}, TX_DEF, JSON.parse(localStorage.getItem(TXKEY) || '{}')); } catch (e) { return Object.assign({}, TX_DEF); } })();
  var txListeners = [];
  function saveTX() { try { localStorage.setItem(TXKEY, JSON.stringify(TX)); } catch (e) {} txListeners.forEach(function (f) { f(); }); }
  function ms_(O, k) { return Math.round(O[k] / (O.speed || 1)); }


  // ---- learned factual equivalence (the paper teaser's part a) ------------------------
  var DELTA = 0.5;
  var SIMS = [
    { c: 3, r: 2, label: 'matching facts', same: true, frozen: 0.91, feice: 0.80 },
    { c: 4, r: 2, label: 'non-matching facts', same: false, frozen: 0.92, feice: 0.41 }
  ];
  var SIMST = {
    simL: { c: 0, r: [0, 0] }, simE: { c: 0, r: [0, 0] }, simH: { c: 0, r: [0, 0] },
    simP1: { c: 1, r: [0, 0], p: [0] }, simP2: { c: 2, r: [0, 0] },
    // matcher by matcher, across both examples
    simS: { c: 2, r: [1, 1], cur: [[0, 0], [1, 0]] }, simZ: { c: 2, r: [2, 2], cur: [[0, 1], [1, 1]] }, simF: { c: 2, r: [3, 3], cur: [[0, 2], [1, 2]] },
    // row by row: the first example completely, then the second
    simS1: { c: 1, r: [1, 0], cur: [[0, 0]], p: [0] }, simZ1: { c: 1, r: [2, 0], cur: [[0, 1]], p: [0] }, simF1: { c: 1, r: [3, 0], cur: [[0, 2]], p: [0] },
    simP2b: { c: 2, r: [3, 0] }, simS2: { c: 2, r: [3, 1], cur: [[1, 0]] }, simZ2: { c: 2, r: [3, 2], cur: [[1, 1]] }, simF2: { c: 2, r: [3, 3], cur: [[1, 2]] }
  };
  var SIMK = Object.keys(SIMST), SIM_FULL = { c: 2, r: [3, 3] };
  var SIM_LV = {}; SIMK.forEach(function (k) { SIM_LV[k] = SIMST[k].c > 0 ? 0 : -1; });
  function isSimKey(k) { return SIMK.indexOf(k) >= 0; }
  // similarity example: pair A (a human match) then pair B (not a human match), SPICE and frozen first, FEICE last
  function SimPanel(host) {
    host.classList.add('smp');
    function ok(x, match) { var y = match === x.same; return '<span class="sm-ok ' + (y ? 'y' : 'n') + '" title="' + (match ? 'match' : 'no match') + (y ? ', as the human' : ', unlike the human') + '">' + (y ? '✓' : '✗') + '</span>'; }
    function bar(k, v, x) {
      return '<div class="sm-row sm-' + k + ((v >= DELTA) === x.same ? '' : ' wrong') + '" data-m="' + k + '"><b>' + (k === 'feice' ? '<span class="w1">FEICE</span><span class="ours"> (ours)</span>' : '<span class="w1">frozen</span><span class="w2"> encoder</span><span class="wt"> enc…</span>') + '</b><span class="sm-bar" style="--v:' + v + '"><i></i></span><em>' + v.toFixed(2) + '</em>' + ok(x, v >= DELTA) + '</div>';
    }
    host.innerHTML = '<p class="sm-h"><span class="smh-v" data-v="full">Similarity of two fact pairs. Above the threshold δ&nbsp;=&nbsp;' + DELTA + ', the pair is linked.</span><span class="smh-v" data-v="nod">Similarity of two fact pairs. Above the threshold δ, the pair is linked.</span><span class="smh-v" data-v="colon">Similarity of two fact pairs: above the threshold δ, they are linked.</span><span class="smh-v" data-v="above">Similarity of two fact pairs. Pairs above δ&nbsp;=&nbsp;' + DELTA + ' are linked.</span><span class="smh-v" data-v="scored">Two fact pairs, scored by each matcher. Above δ&nbsp;=&nbsp;' + DELTA + ', linked.</span><span class="smh-v" data-v="short">Two fact pairs, linked above δ&nbsp;=&nbsp;' + DELTA + '.</span><span class="smh-v" data-v="thr">Similarity of two fact pairs, with δ&nbsp;=&nbsp;' + DELTA + ' the match threshold.</span><span class="smh-v" data-v="thr2">Two fact pairs; δ&nbsp;=&nbsp;' + DELTA + ' is the match threshold.</span></p>' + SIMS.map(function (x, i) {
      var hc = HUMAN.some(function (p) { return p[0] === x.c; }) ? 'h-m' : 'h-fp', hr = HUMAN.some(function (p) { return p[1] === x.r; }) ? 'h-m' : 'h-fn';
      return '<div class="sm-card" data-i="' + i + '"><div class="sm-pair"><span class="sm-f ' + hc + '">' + CAND[x.c][0] + '</span><span class="sm-eq">vs</span><span class="sm-f ' + hr + '">' + REF[x.r][0] + '</span></div><span class="sm-lab ' + (x.same ? 'same' : 'other') + '">' + x.label + '</span>' +
        '<div class="sm-bars"><span class="sm-delta" style="--d:' + DELTA + '"><i>δ</i></span>' +
        '<div class="sm-row sm-spice' + (x.same ? ' wrong' : '') + '" data-m="spice"><b>SPICE</b><span class="sm-none">no match<span class="lg-w"> · different words</span></span>' + ok(x, false) + '</div>' +
        bar('frozen', x.frozen, x) + bar('feice', x.feice, x) + '</div></div>';
    }).join('');
    function deltas() {   // δ starts just above the frozen row, whatever the row heights
      // symmetric around the two bars: the same 6px beyond the frozen bar's top and the FEICE bar's bottom
      host.querySelectorAll('.sm-bars').forEach(function (b) {
        var a = b.querySelector('.sm-frozen .sm-bar'), z = b.querySelector('.sm-feice .sm-bar'), d = b.querySelector('.sm-delta');
        if (!a || !d || !a.offsetHeight) return;
        // the line spans both bars; the δ sits where a next row would be (one row pitch under FEICE)
        var T = b.getBoundingClientRect().top, ra = a.parentNode.getBoundingClientRect(), rz = z.parentNode.getBoundingClientRect(), pitch = rz.top - ra.top;
        var y1 = a.getBoundingClientRect().top - T - 6, yc = (rz.top + rz.bottom) / 2 - T + pitch, y2 = yc - 8;
        // whole dashes only (3px dash, 3px gap), so the first and last dash are as long as the others
        var h = Math.max(9, Math.round((y2 - y1 + 3) / 6) * 6 - 3); y1 = y2 - h;
        d.style.top = y1 + 'px'; d.style.height = h + 'px'; d.style.bottom = 'auto';
        b.style.paddingBottom = Math.round(Math.max(pitch - 2, 23)) + 'px';
      });
    }
    return { upto: function (k) {
      requestAnimationFrame(deltas);
      var S = SIMST[k] || SIM_FULL, inStep = !!SIMST[k], cur = S.cur || [];
      var before = host.querySelectorAll('.sm-card.shown, .sm-row.shown').length, after = (S.c > 0 ? 1 : 0) + (S.c > 1 ? 1 : 0) + Math.min(S.r[0], 3) + Math.min(S.r[1], 3);
      host.classList.toggle('still', !inStep);
      if (after < before || (!inStep && !host._was)) { host.classList.add('snap'); requestAnimationFrame(function () { requestAnimationFrame(function () { host.classList.remove('snap'); }); }); }
      host._was = !inStep;
      host.classList.toggle('sm-empty', S.c === 0); host.classList.toggle('sm-d', Math.max(S.r[0], S.r[1]) >= 2);
      host.querySelectorAll('.sm-card').forEach(function (c, i) {
        c.classList.toggle('shown', S.c > i);
        ['spice', 'frozen', 'feice'].forEach(function (m, j) {
          var row = c.querySelector('.sm-' + m);
          row.classList.toggle('shown', S.r[i] > j);
          row.classList.toggle('cur', inStep && cur.some(function (x) { return x[0] === i && x[1] === j; }));
        });
      });
    } };
  }

  // ---- the stage ------------------------------------------------------------
  function Stage(st, O) {
    st.classList.add('stage', 'cumulative');
    st.classList.toggle('pp-full', O.pastPanel === 'full');
    st.style.setProperty('--mv', ms_(O, 'layoutMs') + 'ms'); st.style.setProperty('--ld', ms_(O, 'lineMs') + 'ms');
    st.innerHTML = '<svg class="st-svg"></svg>' +
      '<div class="photo st-ph"><img src="' + IMG + '" alt="An elephant walking on grass"></div>' +
      '<div class="cap cand">' + capHTML(CAP_C, 'c', 'candidate caption') + '</div>' +
      '<div class="cap ref">' + capHTML(CAP_R, 'r', 'reference caption') + '</div>' +
      '<div class="flab">facts</div><div class="flab">facts</div><div class="blab">candidate facts</div><div class="blab">reference facts</div>' +
      '<div class="pn"></div><div class="rs off"></div><div class="ilg off"><div class="lg-in"></div></div><div class="ms" aria-hidden="true"></div>';
    var svg = st.querySelector('svg'), ph = st.querySelector('.st-ph'), capC = st.querySelector('.cap.cand'), capR = st.querySelector('.cap.ref');
    var split = O.layout === 'split', rsEl = st.querySelector('.rs');
    st.classList.toggle('split', split);
    var flab = st.querySelectorAll('.flab'), blab = st.querySelectorAll('.blab'), pnEl = st.querySelector('.pn'), ms = st.querySelector('.ms'), ilg = st.querySelector('.ilg');
    var inlineLegend = O.legendPos === 'top';
    var timers = [], L = null, mode = null, step = null, api, locked = false, lockT = null, minH = 0;
    function later(fn, t) { timers.push(setTimeout(fn, reduce ? 0 : t)); }
    function words(side, idx) {
      st.querySelectorAll('.cap .w').forEach(function (w) { w.classList.remove('lit'); });
      (idx || []).forEach(function (i) { var w = st.querySelector('.cap .w[data-' + side + '="' + i + '"]'); if (w) w.classList.add('lit'); });
    }
    function jump(d) {            // click a fact: its words in the caption hop once, the fact presses
      st.querySelectorAll('.cap .w.jump, .fact.press').forEach(function (n) { n.classList.remove('jump', 'press'); });
      void st.offsetWidth;
      st.querySelectorAll('.cap .w.lit').forEach(function (n) { n.classList.add('jump'); });
      d.classList.add('press');
    }
    function mkFact(t, side) {
      var d = document.createElement('div'); d.className = 'fact f-' + side; d.textContent = t[0];
      d.addEventListener('mouseenter', function () { if (!locked) words(side, t[1]); });
      d.addEventListener('mouseleave', function () { if (!locked) words(null); });
      d.addEventListener('click', function () { if (locked) return; words(side, t[1]); jump(d); });
      st.appendChild(d); return d;
    }
    var fc = CAND.map(function (t) { return mkFact(t, 'c'); }), fr = REF.map(function (t) { return mkFact(t, 'r'); });
    function highlight(p) {
      fc.concat(fr).forEach(function (d) { d.classList.remove('hl'); });
      if (p) { fc[p[0]].classList.add('hl'); fr[p[1]].classList.add('hl'); words('c', CAND[p[0]][1]); st.querySelectorAll('.cap .w[data-r]').forEach(function (w) { if (REF[p[1]][1].indexOf(+w.dataset.r) >= 0) w.classList.add('lit'); }); }
      else words(null);
    }
    var VIEWS = ['sim', 'scores', 'mats'], panels;
    function swipe(el, fw) { if (O.tabAnim === 'none') return; el.classList.remove('sw-r', 'sw-l', 'fd'); void el.offsetWidth; el.classList.add(O.tabAnim === 'fade' ? 'fd' : fw ? 'sw-r' : 'sw-l'); }
    function setView(v, anim) {
      if (split) {                         // similarity always on the right; the strip below switches score / matrices
        if (v === 'sim') return;
        var pr = rsEl.dataset.view;
        if (anim && pr && pr !== v) swipe(rsEl.querySelector(v === 'scores' ? '.rs-a' : '.rs-b'), v === 'mats');
        rsEl.dataset.view = v; rsEl.querySelectorAll('.pn-sw button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.v === v); });
        return;
      }
      var prev = pnEl.dataset.view;
      if (anim && prev && prev !== v) swipe(pnEl.querySelector(v === 'sim' ? '.pn-c' : v === 'scores' ? '.pn-a' : '.pn-b'), VIEWS.indexOf(v) > VIEWS.indexOf(prev));
      pnEl.dataset.view = v; pnEl.querySelectorAll('.pn-sw button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.v === v); });
    }
    if (split) {
      pnEl.innerHTML = '<div class="pn-c"></div>'; pnEl.dataset.view = 'sim';
      rsEl.innerHTML = '<div class="rs-head"><span class="rs-t">result</span><div class="pn-sw" role="group" aria-label="result view"><button data-v="scores">score</button><button data-v="mats">matrices</button></div></div><div class="rs-a"></div><div class="rs-b"></div>';
      panels = [ScoresPanel(rsEl.querySelector('.rs-a')), MatsPanel(rsEl.querySelector('.rs-b'), { highlight: highlight }), SimPanel(pnEl.querySelector('.pn-c'))];
      setView('scores');
      rsEl.querySelector('.pn-sw').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; setView(b.dataset.v, true); api.reflow(); });
    } else {
      pnEl.innerHTML = '<div class="pn-sw" role="group" aria-label="panel view"><button data-v="sim">similarity<span class="lg-w"> example</span></button><button data-v="scores"><span class="lg-w">result </span>score</button><button data-v="mats">matrices</button></div><div class="pn-a"></div><div class="pn-b"></div><div class="pn-c"></div>';
      panels = [ScoresPanel(pnEl.querySelector('.pn-a')), MatsPanel(pnEl.querySelector('.pn-b'), { highlight: highlight }), SimPanel(pnEl.querySelector('.pn-c'))];
      setView(O.view || 'scores');
      pnEl.querySelector('.pn-sw').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; setView(b.dataset.v, true); api.reflow(); });
      pnEl.classList.toggle('spread', O.ladder === 'spread');
    }
    st.dataset.align = O.align; st.dataset.attn = O.attn; st.dataset.fcue = O.fcue; st.dataset.verdict = O.verdict; st.dataset.fchip = O.fchip; st.dataset.ours = O.ours; st.dataset.pair = O.simPair; st.dataset.simlab = O.simLab; st.closest('section').dataset.goal = O.goalFx; st.closest('section').dataset.goalanim = O.goalAnim; st.closest('section').dataset.resanim = O.resAnim; st.dataset.sum = O.summary; st.dataset.resanim = O.resAnim; st.dataset.blab = O.blab;
    // during the similarity step the result panels show the human target only
    function uncur() { [pnEl, rsEl].forEach(function (e) { e.querySelectorAll('.ld-r.cur, .mc.cur').forEach(function (n) { n.classList.remove('cur'); }); }); }
    function panelsUpto(k, j) {
      var kk = isSimKey(k) ? (k === 'simE' && O.preLink !== 'on' ? 'parse' : 'human') : k;
      panels.forEach(function (p, i) { p.upto(i < 2 ? kk : k, j); });
    }

    function capH(side, cls, w) {
      ms.className = 'ms cap ' + cls; ms.style.width = w + 'px';
      ms.innerHTML = side === 'c' ? capHTML(CAP_C, 'c', 'candidate caption') : capHTML(CAP_R, 'r', 'reference caption');
      return ms.offsetHeight;
    }
    function chipW(text, cls) { ms.className = 'ms fact ' + (cls || 'm-intro'); ms.style.width = ''; ms.innerHTML = ''; ms.textContent = text; return Math.ceil(ms.getBoundingClientRect().width); }
    function flow(items, x, w, y) {               // wrap chips in a column, rows centred
      var rows = [[]], cw = 0, H = 30, G = 8, out = [];
      items.forEach(function (t) {
        var wi = chipW(t[0]);
        if (cw && cw + G + wi > w) { rows.push([]); cw = 0; }
        rows[rows.length - 1].push(wi); cw += (cw ? G : 0) + wi;
      });
      rows.forEach(function (r, ri) {
        var tot = r.reduce(function (a, b) { return a + b; }, 0) + G * (r.length - 1), cx = x + (w - tot) / 2;
        r.forEach(function (wi) { out.push({ x: cx, y: y + ri * (H + G), w: wi, h: H }); cx += wi + G; });
      });
      return { boxes: out, h: rows.length * (H + G) - G };
    }
    function compute(m) {
      var W = st.clientWidth, narrow = W < 640, tight = !narrow && W < 820, R = { fc: [], fr: [] };
      st.classList.toggle('tight', tight); st.classList.toggle('narrow', narrow);
      if ((m === 'intro' || m === 'mid') && !narrow) {
        var pw = Math.min(330, W * 0.31), phh = pw * 0.75, cx = pw + 28, cw = (W - cx - 24) / 2;
        var ch = Math.max(capH('c', 'm-intro', cw), capH('r', 'm-intro', cw));
        var ftop = ch + 32, a = flow(CAND, cx, cw, ftop), b = flow(REF, cx + cw + 24, cw, ftop);
        R.ph = { x: 0, y: 0, w: pw, h: phh }; R.capC = { x: cx, y: 0, w: cw, h: ch }; R.capR = { x: cx + cw + 24, y: 0, w: cw, h: ch };
        R.flab = [{ x: cx, y: ch + 6, w: cw }, { x: cx + cw + 24, y: ch + 6, w: cw }];
        R.fc = a.boxes; R.fr = b.boxes; R.cls = 'm-intro'; R.h = Math.max(phh, ftop + Math.max(a.h, b.h)); R.panel = null;
        if (m === 'mid') {           // facts lined up under their caption, rows as on the board, linked in place
          var lw = Math.max.apply(null, CAND.concat(REF).map(function (t) { return chipW(t[0], 'm-match'); })), mfw = Math.min(cw - 8, lw + 18), rx = cx + cw + 24;
          R.fc = CAND.map(function (t, i) { return { x: cx, y: ftop + i * 36, w: mfw, h: 30 }; });
          R.fr = REF.map(function (t, i) { return { x: rx + cw - mfw, y: ftop + REF_ROW[i] * 36, w: mfw, h: 30 }; });
          R.fc.forEach(function (b) { b.h = 28; }); R.fr.forEach(function (b) { b.h = 28; });
          R.h = Math.max(phh, ftop + 6 * 36 + 28); R.cls = 'm-match'; R.capCls = 'm-intro';
          if (inlineLegend) { ilg.style.width = pw + 'px'; R.ilg = { x: 0, y: phh + 22, w: pw }; R.ilgFacts = true; }
        }
        return R;
      }
      // match layout: header (photo + captions) and the board on the left, the panel on the right
      var LW = narrow ? W : Math.round(W * (tight ? 0.645 : 0.6)), PW = W - LW - (tight ? 24 : 32);
      var tw = narrow ? 110 : 150, th = tw * 0.75, kx = tw + 14, kw = LW - tw - 14;
      var hc = capH('c', 'm-match', kw), hr = capH('r', 'm-match', kw), top = Math.max(th, hc + hr + 6);
      R.ph = { x: 0, y: (top - th) / 2, w: tw, h: th };
      R.capC = { x: kx, y: (top - hc - hr - 6) / 2, w: kw, h: hc }; R.capR = { x: kx, y: R.capC.y + hc + 6, w: kw, h: hr };
      // fact boxes: wide enough for the longest fact (+ padding), but keep at least 64px between the columns for the links
      var longest = Math.max.apply(null, CAND.concat(REF).map(function (t) { return chipW(t[0], 'm-match'); }));
      var lgH = 0;
      if (inlineLegend) { var hadF = ilg.classList.contains('only-facts'), trW = ilg.style.transition, oldW = ilg.style.width; ilg.classList.remove('only-facts'); ilg.style.transition = 'none'; ilg.style.width = LW + 'px'; lgH = ilg.offsetHeight + 14; if (hadF) { ilg.classList.add('only-facts'); ilg.style.width = oldW; } void ilg.offsetWidth; ilg.style.transition = trW; R.ilg = { x: 0, y: top + 14, w: LW }; }
      var vsP = O.vsPitch === 'tight', by = top + lgH + (O.vsLeg === 'tight' ? 26 : 34), pitch = vsP ? 32 : 36, fw = Math.round(Math.min((LW - (narrow ? 36 : 64)) / 2, Math.max(LW * (narrow ? 0.44 : 0.39), longest + 18)));
      R.blab = [{ x: 0, y: by - 21, w: fw }, { x: LW - fw, y: by - 21, w: fw }];
      R.fc = CAND.map(function (t, i) { return { x: 0, y: by + i * pitch, w: fw, h: vsP ? 26 : 28 }; });
      R.fr = REF.map(function (t, i) { return { x: LW - fw, y: by + REF_ROW[i] * pitch, w: fw, h: vsP ? 26 : 28 }; });
      var bh = by + 6 * pitch + (vsP ? 26 : 28);
      pnEl.style.width = (narrow ? W : PW) + 'px';
      var keepH = pnEl.style.height; pnEl.style.height = '';   // natural height, not the stretched one
      var pnh = pnEl.offsetHeight; pnEl.style.height = keepH;
      R.panel = narrow ? { x: 0, y: bh + 24, w: W } : { x: W - PW, y: 0, w: PW };
      if (!split && !narrow && O.ladder === 'spread' && pnh < bh) { R.panel.h = bh; pnh = bh; }
      else if (split && !narrow && pnh < bh) { R.panel.h = bh; pnh = bh; }
      else R.panel.h = pnh;
      R.h = narrow ? bh + 24 + pnh : Math.max(bh, pnh);
      if (split) { rsEl.style.width = W + 'px'; var rsH = rsEl.offsetHeight; var g0 = O.vsRes === 'tight' ? 18 : 30, gapRS = g0; if (!narrow && minH && R.h + g0 + rsH > minH) gapRS = Math.max(O.vsRes === 'tight' ? 12 : 16, minH - R.h - rsH);   // taller than the narration: tighten the gap above the result strip (down to 16px)
        R.rs = { x: 0, y: R.h + gapRS, w: W }; R.h = R.rs.y + rsH; if (!narrow && minH > R.h) { R.rs.y += minH - R.h; R.h = minH; } }
      R.bh = bh;
      R.cls = 'm-match';
      return R;
    }
    function place(el, b) { el.style.left = b.x + 'px'; el.style.top = b.y + 'px'; el.style.width = b.w + 'px'; if (b.h != null) el.style.height = b.h + 'px'; }
    // an element that was hidden is placed at its new spot without gliding there, and fades in once the layout has moved
    function appear(el, box) {
      var wasOff = el.classList.contains('off');
      if (box) {
        if (wasOff && st.classList.contains('noanim')) { place(el, box); el.style.opacity = ''; el._fading = false; }
        else if (wasOff) { el.style.transition = 'none'; place(el, box); void el.offsetWidth; el.style.transition = ''; el.style.opacity = '0'; el._fading = true; setTimeout(function () { el.style.opacity = ''; el._fading = false; }, reduce ? 0 : ms_(O, 'layoutMs') * 0.6); }
        else { place(el, box); if (!el._fading) el.style.opacity = ''; }
      } else el.style.opacity = '';
      el.classList.toggle('off', !box);
    }
    function apply(R) {
      place(ph, R.ph); place(capC, R.capC); place(capR, R.capR);
      capC.className = 'cap cand ' + (R.capCls || R.cls); capR.className = 'cap ref ' + (R.capCls || R.cls);
      fc.forEach(function (d, i) { place(d, R.fc[i]); }); fr.forEach(function (d, i) { place(d, R.fr[i]); });
      fc.concat(fr).forEach(function (d) { d.classList.remove('m-intro', 'm-match'); d.classList.add(R.cls); });
      flab.forEach(function (n, i) { if (R.flab) place(n, R.flab[i]); n.classList.toggle('off', !R.flab); });
      blab.forEach(function (n, i) { if (R.blab) place(n, R.blab[i]); n.classList.toggle('off', !R.blab); });
      var wasFacts = ilg.classList.contains('only-facts');
      if (wasFacts && !R.ilgFacts && R.ilg && !st.classList.contains('noanim')) {
        var mvL = ms_(O, 'layoutMs');
        ilg.style.transition = 'opacity ' + Math.round(mvL * 0.35) + 'ms ease'; ilg.style.opacity = '0'; ilg._fading = true;
        setTimeout(function () {
          ilg.classList.remove('only-facts'); ilg.style.transition = 'none'; place(ilg, R.ilg); void ilg.offsetWidth;
          ilg.style.transition = 'opacity ' + Math.round(mvL * 0.5) + 'ms ease'; ilg.style.opacity = '';
          setTimeout(function () { ilg.style.transition = ''; ilg._fading = false; }, mvL * 0.5 + 50);
        }, mvL * 0.75);
      } else { ilg.classList.toggle('only-facts', !!R.ilgFacts); appear(ilg, R.ilg); }
      appear(pnEl, R.panel); appear(rsEl, R.rs);
      st.style.height = R.h + 'px';
      svg.style.height = R.h + 'px';   // the drawing keeps its own fixed size while the stage's height animates (no stretching of the links)
    }
    function lines(k, delay) {
      svg.innerHTML = ''; svg.setAttribute('viewBox', '0 0 ' + st.clientWidth + ' ' + L.h);
      var gBand = svgEl('g', {}, svg), gPast = svgEl('g', { class: 'g-past' + (O.pastLines === 'full' ? ' full' : '') }, svg), gCur = svgEl('g', {}, svg);
      var gap = ms_(O, 'linkGap'), lineMs = ms_(O, 'lineMs');
      function line(p, cls, d, mark, dy, parent) {
        dy = dy || 0;
        var a = L.fc[p[0]], b = L.fr[p[1]], x1 = a.x + a.w, y1 = a.y + a.h / 2 + dy, x2 = b.x, y2 = b.y + b.h / 2 + dy, mx = (x1 + x2) / 2;
        var path = svgEl('path', { d: 'M' + x1 + ',' + y1 + ' C' + mx + ',' + y1 + ' ' + mx + ',' + y2 + ' ' + x2 + ',' + y2, class: 'ln ' + cls, pathLength: 1, 'data-c': p[0], 'data-r': p[1], 'data-dy': dy }, parent || gCur);
        var mm = /m-(spice|frozen|feice)/.exec(cls);
        if (mm) { path.setAttribute('data-m', mm[1]); svgEl('path', { d: path.getAttribute('d'), class: 'ln-hit', 'data-m': mm[1], 'data-c': p[0], 'data-r': p[1], 'data-dy': dy }, parent || gCur); }
        if (d != null && !reduce) { path.style.strokeDashoffset = 1; later(function () { path.style.strokeDashoffset = 0; }, d); }
        if (mark && O.cross === 'on') {
          var g = svgEl('g', { class: 'ln-x', transform: 'translate(' + mx + ',' + (y1 + y2) / 2 + ')' }, parent || gCur);
          svgEl('circle', { r: 8 }, g); svgEl('path', { d: 'M-3,-3 L3,3 M3,-3 L-3,3' }, g);
          if (d != null && !reduce) { g.style.opacity = 0; later(function () { g.style.opacity = ''; }, d + lineMs * 0.9); }
        }
      }
      if (k === 'human') { HUMAN.forEach(function (p, i) { line(p, 'human', delay == null ? null : delay + i * gap); }); return null; }
      var j = judge(M[k].pairs);
      // human links stay as a soft green band; every matcher so far stays (faded / full / hidden by option)
      HUMAN.forEach(function (p) { line(p, 'band', null, false, 0, gBand); });
      ['spice', 'frozen', 'feice'].filter(function (m) { return after(k, m); }).forEach(function (m) {
        var isCur = m === k;
        if (!isCur && O.pastLines === 'hidden') return;
        M[m].pairs.forEach(function (p, i) {
          var ex = HK.indexOf(key(p)) < 0;
          line(p, 'm-' + m + (ex ? ' extra' : '') + (isCur ? '' : ' past'), isCur && delay != null ? delay + i * gap : null, ex, LANE[m], isCur ? gCur : gPast);
        });
      });
      return j;
    }
    var lastProbes = [], lastFocus = [];
    function probePairs(k) { var S = SIMST[k]; return mode === 'match' && S && S.c > 0 ? (S.p || [0, 1]) : []; }
    function setFocus(k) {                 // classes only (no redraw), so staying in focus does not blink
      var pairs = probePairs(k), want = [];
      pairs.forEach(function (i) { want.push(fc[SIMS[i].c], fr[SIMS[i].r]); });
      var was = st.classList.contains('focus'), on = pairs.length > 0;
      st.classList.toggle('focus', on);
      if (on && !was) { st.classList.add('focus-in'); clearTimeout(st._fi); st._fi = setTimeout(function () { st.classList.remove('focus-in'); }, ms_(O, 'layoutMs') + 100); }
      fc.concat(fr).forEach(function (d) { d.classList.toggle('probe', want.indexOf(d) >= 0); });
      // the facts of a pair that just came into focus signal themselves, before the pill on the right
      pairs.forEach(function (i) { if (lastFocus.indexOf(i) < 0) [fc[SIMS[i].c], fr[SIMS[i].r]].forEach(function (d) { d.classList.remove('cue'); void d.offsetWidth; d.classList.add('cue'); setTimeout(function () { d.classList.remove('cue'); }, 1600); }); });
      lastFocus = pairs;
    }
    function probes(k) {
      var pairs = probePairs(k);
      if (!pairs.length) { lastProbes = []; return; }
      var g = svgEl('g', { class: 'g-probe' }, svg);
      pairs.forEach(function (i) {
        var x = SIMS[i], a = L.fc[x.c], b = L.fr[x.r], x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2, mx = (x1 + x2) / 2, fresh = lastProbes.indexOf(i) < 0 ? ' new' : '';
        svgEl('path', { d: 'M' + x1 + ',' + y1 + ' C' + mx + ',' + y1 + ' ' + mx + ',' + y2 + ' ' + x2 + ',' + y2, class: 'ln probe' + fresh, pathLength: 1 }, g);
        var q = svgEl('g', { class: 'probe-q' + fresh, transform: 'translate(' + mx + ',' + (y1 + y2) / 2 + ')' }, g);
        svgEl('circle', { r: 9 }, q); var t = svgEl('text', { y: 4, 'text-anchor': 'middle' }, q); t.textContent = '?';
      });
      lastProbes = pairs;
    }
    function focus(k) { probes(k); }
    var gen = 0;                          // bumped by every show(): a follow() of an earlier step stops at once
    function follow(ms) {
      var t0 = performance.now(), g = gen, lastSig = '', still = 0;
      function frame() {
        if (g !== gen) return;
        var sb = st.getBoundingClientRect(), sig = '';
        svg.setAttribute('viewBox', '0 0 ' + sb.width + ' ' + (L ? L.h : sb.height));
        svg.querySelectorAll('path.ln[data-c], path.ln-hit[data-c]').forEach(function (pa) {
          var a = fc[+pa.getAttribute('data-c')].getBoundingClientRect(), b = fr[+pa.getAttribute('data-r')].getBoundingClientRect(), dy = +pa.getAttribute('data-dy') || 0;
          var x1 = a.right - sb.left, y1 = a.top + a.height / 2 - sb.top + dy, x2 = b.left - sb.left, y2 = b.top + b.height / 2 - sb.top + dy, mx = (x1 + x2) / 2;
          var d = 'M' + x1 + ',' + y1 + ' C' + mx + ',' + y1 + ' ' + mx + ',' + y2 + ' ' + x2 + ',' + y2; pa.setAttribute('d', d); sig += d;
        });
        // keep following until the time is up AND the facts have stopped moving (a tab left in the background pauses
        // the frames and the transitions: without this, the links could freeze where the facts were mid-move)
        still = sig === lastSig ? still + 1 : 0; lastSig = sig;
        var el = performance.now() - t0;
        if (el < ms || (still < 3 && el < ms + 4000)) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden && L) follow(800); });   // back to the tab: redraw the links where the facts are
    function show(k, animate) {
      timers.forEach(clearTimeout); timers = []; gen++;
      // an interrupted fill: back to the plain state, with the real score (and no count still running)
      st.querySelectorAll('.pre, .filling, .tagwait').forEach(function (n) { n.classList.remove('pre', 'filling', 'tagwait'); var e = n.querySelector('.ld-chip em, figcaption em'); if (e && M[n.dataset.k]) { e._cu = null; e.textContent = M[n.dataset.k].score.toFixed(2); } });
      var m = (k === 'setting' || k === 'parse') ? 'intro' : k === 'simL' ? 'mid' : 'match', moved = mode !== null && m !== mode, mv = ms_(O, 'layoutMs');
      var isSim = isSimKey(k), prevStep = step;
      if (!animate) st.classList.add('noanim');
      var resDelay = animate && M[k] && k !== 'human' && ORDER.indexOf(k) > 0;
      panelsUpto(resDelay ? ORDER[ORDER.indexOf(k) - 1] : k, null); if (resDelay) uncur();
      L = compute(m); apply(L); mode = m; step = k; st.setAttribute('data-step', k);
      if (!animate) { void st.offsetWidth; st.classList.remove('noanim'); }
      var humanOn = after(k, 'human') || (isSim && (k !== 'simE' || O.preLink === 'on')), hC = HUMAN.map(function (p) { return p[0]; }), hR = HUMAN.map(function (p) { return p[1]; });
      function fills() {
        fc.forEach(function (d, i) { d.classList.toggle('h-m', humanOn && hC.indexOf(i) >= 0); d.classList.toggle('h-fp', humanOn && hC.indexOf(i) < 0); });
        fr.forEach(function (d, i) { d.classList.toggle('h-m', humanOn && hR.indexOf(i) >= 0); d.classList.toggle('h-fn', humanOn && hR.indexOf(i) < 0); });
      }
      var keepLinks = animate && k === 'simE' && prevStep === 'simL';
      if (moved && animate && humanOn && !keepLinks && k !== 'simL') later(fills, mv * 0.87); else fills();   // linking in place: colours come with the links
      words(null); if (!keepLinks) svg.innerHTML = ''; setFocus(k);
      // a jump that moves the layout: nothing is drawn on the board until the facts have arrived
      clearTimeout(svg._t); svg.style.transition = ''; svg.style.opacity = '';
      if (moved && animate && !reduce && !keepLinks && k !== 'simL') { svg.style.transition = 'none'; svg.style.opacity = '0'; svg._t = setTimeout(function () { svg.style.transition = 'opacity .25s'; svg.style.opacity = ''; }, mv); }
      if (k === 'setting') { fc.concat(fr).forEach(function (d) { d.classList.add('hid'); }); return; }
      if (k === 'parse') {
        if (!animate || reduce) { fc.concat(fr).forEach(function (d) { d.classList.remove('hid'); }); return; }
        var seq = [], pg = ms_(O, 'parseGap');
        CAND.forEach(function (t, i) { seq.push(['c', fc[i], t[1]]); }); REF.forEach(function (t, i) { seq.push(['r', fr[i], t[1]]); });
        fc.concat(fr).forEach(function (d) { d.classList.add('hid'); });
        seq.forEach(function (s, i) { later(function () { words(s[0], s[2]); s[1].classList.remove('hid'); }, 250 + i * pg); });
        later(function () { words(null); }, 250 + seq.length * pg + 250);
        return;
      }
      fc.concat(fr).forEach(function (d) { d.classList.remove('hid'); });
      if (isSim) {
        if (k === 'simL') { var gd = animate && !reduce ? Math.max(moved ? mv : 0, 150 + (HUMAN.length - 1) * ms_(O, 'linkGap') + ms_(O, 'lineMs')) + 200 : 0; st.closest('section').style.setProperty('--gd', gd + 'ms'); lines('human', animate ? 150 : null); if (animate && moved) follow(mv + 250); panelsUpto(k, null); return; }
        if (k === 'simE') {
          if (keepLinks) follow(mv + 200);
          else if (O.preLink === 'on') lines('human', null);
          else svg.innerHTML = '';
          panelsUpto(k, null); focus(k); return;
        }
        var drawHuman = animate && !(O.preLink === 'on') && (k === 'simH' || !isSimKey(prevStep) || prevStep === 'simE');
        lines('human', drawHuman ? (moved ? mv + 150 : 120) : null);
        panelsUpto(k, null); focus(k); return;
      }
      var lead = animate ? (moved ? mv + 150 : ms_(O, 'resLead')) : null;
      var j = lines(k, lead);
      if (animate && M[k] && k !== 'human' && ORDER.indexOf(k) > 0) {
        panelsUpto(ORDER[ORDER.indexOf(k) - 1], null); uncur();     // earlier chips stay, none is current until this one arrives
        var fill = O.resAnim === 'fill' && !reduce, rows = st.querySelectorAll('.ld-r[data-k="' + k + '"], .mc[data-k="' + k + '"]');
        if (fill) { lead = Math.max(lead, ms_(O, 'fillLead')); j = lines(k, lead); rows.forEach(function (n) { n.classList.add('on', 'pre'); n.classList.remove('filling', 'tagwait'); var e = n.querySelector('.ld-chip em, figcaption em'); e.textContent = '0.00'; }); }
        later(function () {
          panelsUpto(k, j);
          if (fill) rows.forEach(function (n) { n.classList.remove('pre'); n.classList.add('filling', 'tagwait'); countUp(n.querySelector('.ld-chip em, figcaption em'), M[k].score, ms_(O, 'fillMs')); n.style.setProperty('--fill', ms_(O, 'fillMs') + 'ms'); setTimeout(function () { n.classList.remove('tagwait'); }, ms_(O, 'fillMs') + 80); });
        }, lead + (M[k].pairs.length - 1) * ms_(O, 'linkGap') + ms_(O, 'lineMs') + (fill ? 350 : ms_(O, 'linkGap')));
      } else panelsUpto(k, j);
      focus(k);
    }
    function lock(ms) { clearTimeout(lockT); locked = ms > 0; st.classList.toggle('locked', locked); if (locked) lockT = setTimeout(function () { locked = false; st.classList.remove('locked'); }, ms); }
    // a tab change only resizes: the running step keeps going
    api = { show: show, lock: lock, reflow: function () { if (!step) return; var h0 = L ? L.h : 0; L = compute(mode); if (L.h > h0) { st.style.transition = 'none'; [pnEl, rsEl].forEach(function (e) { e.style.transition = 'none'; }); } apply(L); svg.setAttribute('viewBox', '0 0 ' + st.clientWidth + ' ' + L.h); void st.offsetHeight; st.style.transition = ''; [pnEl, rsEl].forEach(function (e) { e.style.transition = ''; }); },
      setMinH: function (h) { if (Math.abs(h - minH) < 2) return; minH = h; if (step && mode === 'match') { L = compute(mode); apply(L); svg.setAttribute('viewBox', '0 0 ' + st.clientWidth + ' ' + L.h); } }, relayout: function () { if (step) show(step, false); }, setView: setView, legendHost: ilg.querySelector('.lg-in') };
    return api;
  }

  function countUp(el, v, ms) {
    var t0 = performance.now(), tok = el._cu = {};
    function f(t) { if (el._cu !== tok) return; var x = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - x, 3); el.textContent = (v * e).toFixed(2); if (x < 1) requestAnimationFrame(f); }
    el.textContent = '0.00'; requestAnimationFrame(f);
  }
  // ---- legend ----------------------------------------------------------------------
  function Legend(host, O, inline) {
    var X = O.cross === 'on';
    var facts = [
      { html: '<i class="lg-box tp"></i>matched', first: 'human', now: ['human'] },
      { html: '<i class="lg-box fp"></i>unsupported', first: 'human', now: ['human'] },
      { html: '<i class="lg-box fn"></i>missing', first: 'human', now: ['human'] }];
    var links = [
      { html: '<i class="lg-line spice"></i>SPICE', first: 'spice', now: ['spice'], m: 'spice' },
      { html: '<i class="lg-line frozen"></i>frozen encoder', first: 'frozen', now: ['frozen'], m: 'frozen' },
      { html: '<i class="lg-line feice"></i>FEICE', first: 'feice', now: ['feice'], m: 'feice' }];
    var xItem = { html: '<i class="lg-x"></i>not a human link', first: 'frozen', now: ['frozen'] };
    var G;
    if (O.legendRows === 'full') G = [
      { h: 'Facts', s: 'the human’s judgment', items: facts },
      { h: 'Links', s: 'drawn by each matcher', items: [{ html: '<i class="lg-band"></i>human', first: 'human', now: ['human'] }].concat(links) },
      { h: 'Errors', s: 'compared with the human', items: (X ? [{ html: '<i class="lg-x"></i>link the human did not make', first: 'frozen', now: ['frozen'] }] : []).concat([
        { html: '<i class="lg-band"></i>without a line on it: a human link the matcher missed', first: 'spice', now: ['spice', 'frozen'] }]) }];
    else G = [{ h: '', items: facts }, { h: 'Links', items: links.concat(O.legendRows === 'compact-x' && X ? [xItem] : []) }];
    host.className = 'legend lg-rows-' + O.legendRows + (inline ? ' legend-inline' : '');
    host.dataset.style = O.legendStyle; host.dataset.hl = O.hl; host.dataset.fut = O.future;
    host.innerHTML = G.map(function (g, gi) {
      var head = O.legendRows === 'full' ? '<div class="lg-h"><b>' + g.h + '</b><span>' + g.s + '</span></div>' : (g.h ? '<div class="lg-h"><b>' + g.h + '</b></div>' : '<div class="lg-h"></div>');
      return '<div class="lg-g">' + head + '<div class="lg-items">' + g.items.map(function (it, ii) { return '<span class="lg-it" data-g="' + gi + '" data-i="' + ii + '"' + (it.m ? ' data-m="' + it.m + '"' : '') + '>' + it.html + '</span>'; }).join('') + '</div></div>';
    }).join('');
    return { update: function (k) {
      host.querySelectorAll('.lg-it').forEach(function (n) {
        var it = G[+n.dataset.g].items[+n.dataset.i];
        var kk = k === 'simE' && O.preLink !== 'on' ? 'parse' : isSimKey(k) ? 'human' : k;
        n.classList.toggle('future', !after(kk, it.first));
        n.classList.toggle('now', !isSimKey(k) && it.now.indexOf(kk) >= 0);
      });
    } };
  }

  // ---- stories, with editable texts and timing ------------------------------------
  function makeStory(O) {
    if (O.story === 'long') return ['setting', 'parse', 'human', 'spice', 'frozen', 'feice'].map(function (k, i) {
      return { k: k, n: STEPS[i].n, tk: k, dur: k === 'setting' ? ms_(O, 'settingMs') : k === 'parse' ? ms_(O, 'parseMs') : ms_(O, 'stepMs') };
    });
    var g = ms_(O, 'subGap'), sg = ms_(O, 'simGap');
    var result_ = function (n) { return { k: 'match', n: n, dur: 3 * g + ms_(O, 'hold'), seq: [
        { k: 'human', at: 0, tk: 'm_human' }, { k: 'spice', at: g, tk: 'm_prev' }, { k: 'frozen', at: 2 * g, tk: 'm_prev' }, { k: 'feice', at: 3 * g, tk: 'm_feice' }] }; };
    var mv0 = ms_(O, 'layoutMs'), t0 = mv0 + 500;
    // with "link first", the human links are drawn in place (simL), then the facts move (simE) and the focus follows directly
    var pre = O.preLink === 'on', tL = pre ? sg : 0, tP = pre ? tL + mv0 + 900 : t0 + sg;
    var tail = O.simOrder === 'pair'
      ? [['simP1', 'sim_p1'], ['simS1', 'sim1'], ['simZ1', 'sim2'], ['simF1', 'sim3'], ['simP2b', 'sim_p2'], ['simS2', ''], ['simZ2', ''], ['simF2', '']]
      : [['simP1', 'sim_p1'], ['simP2', 'sim_p2'], ['simS', 'sim1'], ['simZ', 'sim2'], ['simF', 'sim3']];
    var linkInStep1 = pre && O.story === 'simm';
    if (linkInStep1) { tL = 0; tP = mv0 + 900; }
    var similarity = { k: 'similarity', n: 'Similarity', view: 'sim', dur: tP + (tail.length - 1) * sg + sg + ms_(O, 'simHold'), seq: (linkInStep1 ? [{ k: 'simE', at: 0, tk: 'sim_e' }] : pre ? [{ k: 'simL', at: 0, tk: 'm_human' }, { k: 'simE', at: tL, tk: 'sim_e' }]
        : [{ k: 'simE', at: 0, tk: 'sim_e' }, { k: 'simH', at: t0, tk: 'm_human' }]).concat(tail.map(function (x, i) { return { k: x[0], at: tP + i * sg, tk: x[1] }; })) };
    // each matcher: its chip, its links, its score, then its tag; the next one starts a pause after that tag
    function resDur(k) {
      var n = M[k].pairs.length, links = (n - 1) * ms_(O, 'linkGap') + ms_(O, 'lineMs');
      return O.resAnim === 'fill' ? Math.max(ms_(O, 'resLead'), ms_(O, 'fillLead')) + links + 350 + ms_(O, 'fillMs') + 80
        : ms_(O, 'resLead') + links + ms_(O, 'linkGap') + 750;
    }
    var pauseR = ms_(O, O.resAnim === 'fill' ? 'fillPause' : 'resPause'), tF = resDur('spice') + pauseR, tZ = tF + resDur('frozen') + pauseR;
    var result = { k: 'match', n: 'Result', view: 'scores', dur: tZ + resDur('feice') + ms_(O, 'hold'), seq: [
      { k: 'spice', at: 0, tk: 'r_prev' }, { k: 'frozen', at: tF, tk: 'r_prev' }, { k: 'feice', at: tZ, tk: 'm_feice' }] };
    if (O.story === 'sim') return [
      { k: 'setting', n: 'Setting', tk: 'setting', dur: ms_(O, 'settingMs') },
      { k: 'parse', n: 'Facts', tk: 'parse', dur: ms_(O, 'parseMs') }, similarity, result];
    if (O.story === 'simm') return [
      { k: 'intro', n: 'Setting & facts', dur: ms_(O, 'settingMs') + ms_(O, 'parseMs') + (linkInStep1 ? ms_(O, 'goalMs') : 0), seq: [{ k: 'setting', at: 0, tk: 'setting' }, { k: 'parse', at: ms_(O, 'settingMs'), tk: 'parse' }]
        .concat(linkInStep1 ? [{ k: 'simL', at: ms_(O, 'settingMs') + ms_(O, 'parseMs'), tk: 'm_human' }] : []) },
      similarity, result];
    return [
      { k: 'setting', n: 'Setting', tk: 'setting', dur: ms_(O, 'settingMs') },
      { k: 'parse', n: 'Facts', tk: 'parse', dur: ms_(O, 'parseMs') },
      { k: 'match', n: 'Matching', dur: 3 * g + ms_(O, 'hold'), seq: [
        { k: 'human', at: 0, tk: 'm_human' }, { k: 'spice', at: g, tk: 'm_prev' }, { k: 'frozen', at: 2 * g, tk: 'm_prev' }, { k: 'feice', at: 3 * g, tk: 'm_feice' }] }
    ];
  }
  function sentences(s) {
    if (!s.seq) return TX[s.tk] ? [{ tk: s.tk, first: 0 }] : [];
    var out = [];
    s.seq.forEach(function (q, n) { if (!TX[q.tk]) return; if (!out.length || out[out.length - 1].tk !== q.tk) out.push({ tk: q.tk, first: n }); });
    return out;
  }
  // one step's text; state: past | cur | future
  function stepHTML(s, state, subN, O) {
    var se = sentences(s), ci = s.seq ? -1 : 0;
    se.forEach(function (x, i) { if (x.first <= subN) ci = i; });
    return se.map(function (x, i) {
      var c = state !== 'cur' ? state : i < ci ? 'past' : i === ci ? 'cur' : 'future';
      if (state === 'cur' && O.narr === 'replace' && i !== ci) return '';
      return '<span class="ns ' + c + '" data-tk="' + x.tk + '">' + TX[x.tk] + '</span>';
    }).join(' ');
  }
  function narrAll(steps, cur, subN, O) {
    return steps.map(function (s, i) {
      if (i === cur) return stepHTML(s, 'cur', subN, O);
      if (i < cur && O.pastText !== 'hide') return stepHTML(s, 'past', 0, O);
      if (i > cur && O.pastText === 'all') return stepHTML(s, 'future', 0, O);
      return '';
    }).filter(Boolean).join(' ');
  }

  // ---- play controller ----------------------------------------------------------------
  function Controller(stage, steps, O) {
    var cur = 0, timer = null, subT = [], playing = false, last = steps.length - 1, ls = [], nav = null, sub = null, subN = 0;
    var skipped = false, ended = false, animUntil = 0;
    function state() { var s = steps[cur]; return { cur: cur, subN: subN, playing: playing, skipped: skipped, ended: ended, dur: s.dur, done: !playing && cur === last, ready: !playing && Date.now() >= animUntil, key: sub ? sub.k : s.k, steps: steps,
      html: skipped && !ended ? steps.map(function (x) { return stepHTML(x, 'cur', x.seq ? x.seq.length - 1 : 0, O); }).filter(Boolean).join(' ') : narrAll(steps, cur, subN, O) }; }
    function emit() { var s = state(); ls.forEach(function (f) { f(s); }); if (nav) nav(s); }
    function enter(i, animate, jump) {
      var from = cur;
      subT.forEach(clearTimeout); subT = []; cur = i; sub = null; subN = 0;
      var s = steps[i];
      if (s.view && stage.setView) stage.setView(s.view, animate !== false);
      if (stage.lock) {          // while a step animates (all three), hovering a fact does nothing
        var pg = ms_(O, 'parseGap'), parseT = 250 + 12 * pg + 600, lastQ = s.seq ? s.seq[s.seq.length - 1] : null;
        var lk = animate === false ? 0 : s.k === 'parse' ? parseT : s.k === 'setting' ? 0 : lastQ && (s.k === 'intro' || s.k === 'similarity') ? lastQ.at + (lastQ.k === 'parse' ? parseT : 1600) : s.k === 'match' ? Math.max(0, s.dur - ms_(O, 'hold')) : 0;   // step 3 too: no fact hover while the matchers run
        stage.lock(reduce ? 0 : lk);
      }
      animUntil = animate === false ? 0 : Date.now() + s.dur;
      if (!s.seq) { stage.show(s.k, animate !== false); return; }
      if (animate === false) { subN = s.seq.length - 1; sub = s.seq[subN]; stage.show(sub.k, false); return; }
      // clicked (not played into): no long wait before the first beat of the similarity step (facts move only from step 1)
      var sh = jump && s.seq.length > 1 && s.seq[0].k === 'simE' ? Math.max(0, s.seq[1].at - (from === 0 ? ms_(O, 'layoutMs') + 250 : 350)) : 0;
      s.seq.forEach(function (q, n) {
        var f = function () { sub = q; subN = n; stage.show(q.k, true); emit(); };
        if (n === 0) f(); else subT.push(setTimeout(f, reduce ? 0 : q.at - sh));
      });
    }
    var c = {
      steps: steps,
      go: function (i, animate) { clearTimeout(timer); playing = false; skipped = false; ended = false; enter(i, animate, true); emit();
        if (i === last) timer = setTimeout(function () { skipped = true; ended = animate !== false; emit(); }, animate === false || reduce ? 0 : steps[i].dur + ms_(O, 'endAll')); },
      skip: function () { clearTimeout(timer); playing = false; enter(last, false); skipped = true; ended = false; emit(); },
      step: function (i) {            // manual navigation: play step i, then wait for Next
        clearTimeout(timer); clearTimeout(c._rt); playing = false; skipped = false; ended = false; enter(i, true, false); emit();
        c._rt = setTimeout(emit, reduce ? 0 : steps[i].dur + 30);
        if (i === last) timer = setTimeout(function () { skipped = true; ended = true; emit(); }, reduce ? 0 : steps[i].dur + ms_(O, 'endAll'));
      },
      play: function (i) {
        clearTimeout(timer); playing = true; skipped = false; ended = false; enter(i, true); emit();
        timer = setTimeout(function () { if (i < last) c.play(i + 1); else { playing = false; emit(); timer = setTimeout(function () { skipped = true; ended = true; emit(); }, reduce ? 0 : ms_(O, 'endAll')); } }, steps[i].dur);   // at the end, all steps' text in ink, as with Skip
      },
      pause: function () { clearTimeout(timer); playing = false; emit(); },
      stop: function () { clearTimeout(timer); subT.forEach(clearTimeout); playing = false; },
      toggle: function () { if (playing) c.pause(); else c.play(cur === last ? 0 : cur); },
      busy: function () { return playing || Date.now() < animUntil; },
      on: function (f) { ls.push(f); }, setNav: function (f) { nav = f; emit(); }, refresh: emit, state: state
    };
    return c;
  }
  function ppLabel(s) { return s.playing ? '❚❚ pause' : s.done ? '↻ replay' : '▶ play'; }
  function ppIcon(s) { return s.playing ? '❚❚' : s.done ? '↻' : '▶'; }

  // ---- navigations ------------------------------------------------------------------------
  var SKIP_ICONS = {
    chev: '<path d="M3.5 4.5 L8 8 L3.5 11.5 M8.5 4.5 L13 8 L8.5 11.5"/>',
    tri: '<path d="M2.5 4.5 L7.5 8 L2.5 11.5 Z M8 4.5 L13 8 L8 11.5 Z"/>',
    end: '<path d="M3.5 4.5 L9.5 8 L3.5 11.5 Z M12.5 4.5 V11.5"/>',
    arrow: '<path d="M2.5 8 H11 M8 5 L11 8 L8 11 M13.5 4.5 V11.5"/>',
    soft: '<path d="M3.2 5.1 Q3.2 4.2 4 4.7 L7.2 7.3 Q8 8 7.2 8.7 L4 11.3 Q3.2 11.8 3.2 10.9 Z M8.7 5.1 Q8.7 4.2 9.5 4.7 L12.7 7.3 Q13.5 8 12.7 8.7 L9.5 11.3 Q8.7 11.8 8.7 10.9 Z"/>',
    softfill: '<path class="tf" d="M3.2 5.1 Q3.2 4.2 4 4.7 L7.2 7.3 Q8 8 7.2 8.7 L4 11.3 Q3.2 11.8 3.2 10.9 Z M8.7 5.1 Q8.7 4.2 9.5 4.7 L12.7 7.3 Q13.5 8 12.7 8.7 L9.5 11.3 Q8.7 11.8 8.7 10.9 Z"/>',
    bub: '<path d="M4 6 Q4 5.3 4.6 5.7 L6.9 7.4 Q7.5 8 6.9 8.6 L4.6 10.3 Q4 10.7 4 10 Z M8.6 6 Q8.6 5.3 9.2 5.7 L11.5 7.4 Q12.1 8 11.5 8.6 L9.2 10.3 Q8.6 10.7 8.6 10 Z"/>',
    dots: '<circle cx="3" cy="8" r=".9"/><circle cx="6" cy="8" r=".9"/><path d="M9 4.8 L12.5 8 L9 11.2"/>'
  };
  function skipHTML(O) {
    var k = (O && O.skipIcon) || 'chev';
    if (k === 'after') return 'Skip <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4.5 L9.5 8 L6 11.5"/></svg>';
    if (k === 'text') return 'Skip';
    return '<svg viewBox="0 0 16 16" aria-hidden="true">' + SKIP_ICONS[k] + '</svg>Skip';
  }
  var NAV = {
    minimal: function (host, c, o) {
      host.innerHTML = '<button class="pp pp-round" aria-label="play"></button><button class="skip" title="go to the end">' + skipHTML(o.O) + '</button><span class="mn-dots">' + c.steps.map(function (s, i) { return '<i data-i="' + i + '" title="' + s.n + '"></i>'; }).join('') + '</span><span class="mn-lab"></span>';
      host.addEventListener('click', function (e) { var d = e.target.closest('[data-i]'); if (d) { c.go(+d.dataset.i); return; } if (e.target.closest('.skip')) { c.skip(); return; } if (e.target.closest('.pp')) c.toggle(); });
      c.setNav(function (s) {
        host.querySelectorAll('.mn-dots i').forEach(function (d, i) { d.classList.toggle('on', i === s.cur); d.classList.toggle('done', i < s.cur); });
        host.querySelector('.mn-lab').textContent = (s.cur + 1) + ' / ' + s.steps.length + ' · ' + s.steps[s.cur].n;
        host.querySelector('.pp').textContent = ppIcon(s);
      });
    },
    side: function (host, c, o) {
      var top = o.manual ? '' : o.scroll ? '<div class="sl-hint"><span>scroll ↓</span><a href="#' + o.skipTo + '">skip</a></div>' : '<div class="pp-row"><button class="pp pp-text"></button><button class="skip" title="go to the end">' + skipHTML(o.O) + '</button></div>';
      host.innerHTML = top + '<ol class="sl">' + c.steps.map(function (s, i) { return '<li><button data-i="' + i + '"><b>' + (i + 1) + '</b><span>' + s.n + '</span></button><p></p></li>'; }).join('') + '</ol>';
      host.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.classList.contains('pp')) { c.toggle(); return; }
        if (b.classList.contains('skip')) { c.skip(); return; }
        if (b.dataset.i == null) return;   // the manual bar's own buttons
        if (o.scroll) o.jump(+b.dataset.i); else if (o.manual) c.step(+b.dataset.i); else c.go(+b.dataset.i);
      });
      c.setNav(function (s) {
        host.querySelectorAll('.sl li').forEach(function (li, i) {
          var p = li.querySelector('p'), O = o.O, all = s.skipped && !s.ended, st = all ? 'cur' : i === s.cur ? 'cur' : i < s.cur ? 'past' : 'future';
          var open = s.skipped || st === 'cur' || (st === 'past' && O.pastText !== 'hide') || (st === 'future' && O.pastText === 'all');
          li.classList.toggle('on', st === 'cur'); li.classList.toggle('done', st === 'past'); li.classList.toggle('open', open);
          if (st === 'cur' && li.dataset.shown !== '1') { p.classList.remove('swap'); void p.offsetWidth; p.classList.add('swap'); }
          li.dataset.shown = st === 'cur' ? '1' : '';
          var ph = open ? stepHTML(s.steps[i], st, all ? (s.steps[i].seq ? s.steps[i].seq.length - 1 : 0) : st === 'cur' ? s.subN : 0, O) : '';
          if (p._h !== ph) { p.innerHTML = ph; p._h = ph; }
        });
        host.classList.toggle('skipped', !!s.skipped); host.classList.toggle('ended', !!s.ended);
        var pp = host.querySelector('.pp'); if (pp) pp.textContent = ppLabel(s);
      });
    }
  };

  // ---- manual modes: a bar with Previous / Next (and, in 'manualplay', Play all / Skip) ----
  function ManualBar(root, navHost, c, O, withPlay) {
    var bar = document.createElement('div'); bar.className = 'mbar mb-' + (O.nbar || 'side') + ' ns-' + (O.nstyle || 'filled') + ' nh-' + (O.nhint || 'pulse');
    bar.innerHTML = (withPlay ? '<span class="mb-play"><button class="mb-pp" type="button"></button><button class="skip" type="button" title="go to the end">' + skipHTML(O) + '</button></span>' : '') +
      '<span class="mb-nav"><button class="mb-rep" type="button" title="replay this step"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M12.6 8.4 A4.6 4.6 0 1 1 11 4.6 L11.37 4.93"/><path d="M8.82 5.09 L11.37 4.93 L11.21 2.38"/></svg>Replay</button><button class="mb-prev" type="button">‹ Previous</button><span class="mb-count"></span><button class="mb-next" type="button">Next ›</button></span>';
    if ((O.nbar || 'side') === 'side') navHost.appendChild(bar); else root.querySelector('.nl-body').insertAdjacentElement('afterend', bar);
    var last = c.steps.length - 1;
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var s = c.state();
      if (b.classList.contains('mb-rep')) { c.step(s.cur); return; }   // replay the current step (at the end: step 3)
      if (b.classList.contains('mb-prev')) { if (s.cur > 0) c.step(s.cur - 1); return; }
      if (b.classList.contains('mb-next')) { if (s.skipped || s.ended || (s.cur === last && s.ready)) c.step(0); else if (s.cur === last) c.skip(); else c.step(s.cur + 1); return; }   // on the last step, Next = Skip (to the end), not a replay
      if (b.classList.contains('skip')) { c.skip(); return; }
      if (b.classList.contains('mb-pp')) { if (s.playing) c.pause(); else c.play(s.done || s.skipped ? 0 : s.cur); }
    });
    c.on(function (s) {
      var atEnd = s.skipped || s.ended || (s.cur === last && s.ready);
      bar.querySelector('.mb-prev').disabled = s.cur === 0 && !s.skipped;
      var nx = bar.querySelector('.mb-next'); nx.textContent = atEnd ? '↻ Start again' : 'Next ›';
      nx.classList.toggle('ready', s.ready && !s.playing && !atEnd);
      bar.querySelector('.mb-count').textContent = (s.cur + 1) + ' / ' + (last + 1);
      bar.dataset.cur = s.cur;   // the page styles the Next hint per step (more insistent on step 1)
      var pp = bar.querySelector('.mb-pp'); if (pp) pp.textContent = s.playing ? '❚❚ Pause' : s.done || s.skipped ? '↻ Replay all' : '▶ Play all';
    });
  }

  // ---- options panel ------------------------------------------------------------------------
  var CHOICES = [
    ['Vertical space (top three)', [['vsPitch', 'fact rows', [['now', 'as now (36px)'], ['tight', 'tighter (32px)']]],
      ['vsSim', 'similarity boxes', [['now', 'as before (stretched)'], ['compact', 'compact (δ below, no stretch)'], ['tight', 'tighter (δ on top)']]],
      ['vsText', 'similarity sentence', [['now', 'as now (3 lines)'], ['thr', '“…, with δ = 0.5 the match threshold.”'], ['thr2', '“Two fact pairs; δ = 0.5 is the match threshold.”']]],
      ['vsCap', 'captions', [['now', 'as now (14.5px)'], ['small', 'smaller (13.5px)']]],
      ['vsLeg', 'legend (left)', [['now', 'as now'], ['tight', 'tighter']]],
      ['vsNarr', 'narration (steps)', [['now', 'as now (14px)'], ['small', '13.5px'], ['smaller', '13px, tighter lines']]],
      ['vsRes', 'result row and bottom bar', [['now', 'as now'], ['tight', 'tighter']]]]],
    ['Manual steps (new, top three)', [['nstyle', 'Next / Previous', [['filled', 'Next filled purple · Previous outlined'], ['text', 'Next filled · Previous as text'], ['outline', 'both outlined, Next in purple'], ['soft', 'Next lavender · Previous as text']]],
      ['nhint', 'when a step has finished', [['pulse', 'Next pulses once'], ['glow', 'Next glows'], ['arrow', 'its arrow nudges'], ['none', 'nothing']]],
      ['nbar', 'the bar sits', [['full', 'one line under the figure'], ['side', 'under the steps (left, two rows)']]]]],
    ['Layout', [['layout', 'panels', [['tabs', 'tabs · one panel on the right'], ['split', 'split · similarity right, results below']]]]],
    ['Similarity step', [['preLink', 'human links before the facts move', [['on', 'on · link first'], ['off', 'off']]],
      ['simOrder', 'similarity rows come', [['method', 'matcher by matcher'], ['pair', 'row by row (one example at a time)']]],
      ['fcue', 'facts signal before their pill', [['pulse', 'pulse'], ['glow', 'glow'], ['bounce', 'bounce'], ['off', 'off']]],
      ['attn', 'attention cues (pills, verdicts, too low / high)', [['pulse', 'pulse'], ['wiggle', 'wiggle'], ['glow', 'glow'], ['none', 'none']]],
      ['ours', 'similarity rows say', [['on', 'FEICE (ours)'], ['off', 'FEICE']]],
      ['simPair', 'similarity pairs', [['vs', 'a vs b'], ['bracket', 'stacked ] (paper)']]],
      ['simLab', 'row labels', [['full', 'one line'], ['tight', 'condensed'], ['twoline', 'two lines'], ['above', 'above the bar'], ['short', 'frozen · FEICE (short)'], ['trunc', 'frozen enc… · FEICE']]],
      ['verdict', 'a wrong verdict', [['mark', 'the ✗ pops'], ['row', 'the row turns red'], ['both', 'both']]]]],
    ['Result step', [['resAnim', 'each matcher', [['legend', 'legend jumps · links · chip pops'], ['fill', 'empty chip pulses · links · score fills up']]]]],
    ['Narration', [
      ['goalFx', 'the goal sentence', [['marker', 'light purple marker'], ['bigger', 'bigger + bold'], ['underline', 'purple underline'], ['both', 'marker + bigger'], ['none', 'none']]],
      ['goalAnim', 'goal: once when it appears', [['none', 'nothing'], ['pulse', 'pulse'], ['grow', 'grow and back']]],
      ['skipIcon', 'skip icon', [['chev', '» chevrons'], ['tri', '▷▷ outline'], ['soft', '▷▷ soft (rounded)'], ['softfill', '▷▷ soft, tinted'], ['bub', '▷▷ soft, small'], ['end', '▷| to the end'], ['arrow', '→| arrow'], ['dots', '··› dots'], ['after', 'Skip ›'], ['text', 'text only']]],
      ['story', 'story', [['short', '3 steps'], ['long', '6 steps'], ['simm', '3 · setting & facts, similarity, result'], ['sim', '4 · setting, facts, similarity, result']]],
      ['narr', 'within a step', [['accumulate', 'sentences accumulate'], ['replace', 'replace each other']]],
      ['pastText', 'other steps’ text', [['hide', 'only current'], ['keep', 'past stays'], ['all', 'all shown, future grey']]]]],
    ['Legend', [
      ['legendPos', 'position', [['top', 'top (in the figure)'], ['bottom', 'bottom'], ['none', 'none']]],
      ['legendRows', 'content', [['compact', 'facts + links'], ['compact-x', 'facts + links + ✗'], ['full', '3 labelled rows']]],
      ['legendStyle', 'style', [['plain', 'plain'], ['boxed', 'boxed'], ['pills', 'pills']]],
      ['hl', 'current item', [['outline', 'outline'], ['tint', 'tint'], ['bold', 'bold'], ['underline', 'underline'], ['none', 'no highlight']]],
      ['future', 'items to come', [['faint', 'faint'], ['hidden', 'hidden'], ['normal', 'normal']]]]],
    ['Links & panel', [
      ['cross', 'red ✗ on wrong links', [['on', 'on'], ['off', 'off']]],
      ['pastLines', 'earlier matchers’ links', [['faded', 'faded'], ['full', 'full colour'], ['hidden', 'hidden']]],
      ['pastPanel', 'earlier scores / matrices', [['faded', 'faded'], ['full', 'full']]],
      ['blab', 'column labels', [['edges', 'at the edges'], ['center', 'centred on their column']]],
      ['ladder', 'score line spacing', [['compact', 'compact'], ['spread', 'spread to the board']]],
      ['align', 'FEICE = human', [['dotted', 'dotted arrow + “aligned”'], ['pill', '“same 4 links · same score”'], ['arrow', '⇕ aligned ✓ (pill)']]],
      ['summary', '“FEICE: 4 of 4 human links” line', [['off', 'off'], ['on', 'on']]],
      ['tabAnim', 'changing tab', [['swipe', 'swipe'], ['fade', 'fade'], ['none', 'none']]],
      ['fchip', 'FEICE chip', [['lav', 'lavender fill (paper)'], ['border', 'purple border'], ['solid', 'solid purple'], ['soft', 'pale (before)']]]]]
  ];
  // ---- floating options picker (applies to the three versions at once) -------------
  function FloatPicker(O, onChange, onReset) {
    var p = document.createElement('div'); p.className = 'picker';
    p.innerHTML = '<button class="pk-toggle" type="button">⚙ teaser options <small>· all 3 versions</small></button><div class="pk-body"></div>';
    document.body.appendChild(p);
    var body = p.querySelector('.pk-body'), PK = 'feice-teaser-picker-open';
    if (localStorage.getItem(PK) === '1') p.classList.add('open');
    p.querySelector('.pk-toggle').addEventListener('click', function () { p.classList.toggle('open'); try { localStorage.setItem(PK, p.classList.contains('open') ? '1' : '0'); } catch (e) {} });
    function render() {
      body.innerHTML = CHOICES.map(function (grp) {
        return '<h5>' + grp[0] + '</h5>' + grp[1].map(function (r) {
          return '<div class="pk-row"><span>' + r[1] + '</span><div class="pk-seg">' + r[2].map(function (v) { return '<button data-k="' + r[0] + '" data-v="' + v[0] + '" aria-pressed="' + (O[r[0]] === v[0]) + '">' + v[1] + '</button>'; }).join('') + '</div></div>';
        }).join('');
      }).join('') +
        '<h5>Timing <small>(ms)</small></h5>' + TIMING.map(function (g) {
          var rows = g[1].filter(function (t) { return !t[5] || t[5](O); });
          if (!rows.length) return '';
          return '<div class="pk-tg"><h6>' + g[0] + '</h6>' + rows.map(function (t) {
            return '<div class="pk-row"><span>' + t[1] + '</span><div class="pk-range"><input type="range" data-t="' + t[0] + '" min="' + t[2] + '" max="' + t[3] + '" step="' + t[4] + '" value="' + O[t[0]] + '"><output>' + O[t[0]] + '</output></div></div>';
          }).join('') + '</div>';
        }).join('') +
        '<div class="pk-foot"><button class="o-replay">↻ replay all</button><button class="o-reset">reset options</button><button class="o-cfg">copy settings</button><button class="o-imp">import…</button></div>' +
        '<div class="pk-imp" hidden><textarea rows="4" placeholder="paste settings JSON here"></textarea><button class="o-apply">apply</button></div>';
    }
    render();
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.k) { O[b.dataset.k] = b.dataset.v; b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); onChange(b.dataset.k); if (b.dataset.k === 'resAnim' || b.dataset.k === 'story') { var sc = body.scrollTop; render(); body.scrollTop = sc; } return; }
      if (b.classList.contains('o-reset')) { onReset(); render(); return; }
      if (b.classList.contains('o-replay')) onChange('replay');
      if (b.classList.contains('o-cfg')) {          // all picked options and timings, as JSON (internal one-time flags left out)
        var out = {}; Object.keys(O).sort().forEach(function (k) { if (k[0] !== '_' && k !== 'onView') out[k] = O[k]; });
        var txt = JSON.stringify(out, null, 1), done = function () { b.textContent = 'copied ✓'; setTimeout(function () { b.textContent = 'copy settings'; }, 1600); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { fallback(); }); else fallback();
        function fallback() { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); }
      }
      if (b.classList.contains('o-imp')) { var box = body.querySelector('.pk-imp'); box.hidden = !box.hidden; if (!box.hidden) box.querySelector('textarea').focus(); }
      if (b.classList.contains('o-apply')) {
        try { var inn = JSON.parse(body.querySelector('.pk-imp textarea').value); Object.keys(inn).forEach(function (k) { if (k[0] !== '_') O[k] = inn[k]; }); onChange('story'); var sc = body.scrollTop; render(); body.scrollTop = sc; }
        catch (e) { b.textContent = 'not valid JSON'; setTimeout(function () { b.textContent = 'apply'; }, 1600); }
      }
    });
    var tt = null;
    body.addEventListener('input', function (e) {
      var t = e.target; if (!t.dataset.t) return;
      O[t.dataset.t] = +t.value; t.nextElementSibling.textContent = t.value;
      clearTimeout(tt); tt = setTimeout(function () { onChange('timing'); }, 250);
    });
  }
  // ---- text editor: one collapsible block at the top of the lab -----------------------------
  function TextEditor(host) {
    if (!host) return;
    var body = host.querySelector('.tx-body');
    function render() {
      body.innerHTML = '<div class="tx-grid">' + Object.keys(TX_DEF).map(function (k) {
        return '<label class="otx"><span>' + TX_LABEL[k] + '</span><textarea data-tx="' + k + '" rows="3">' + TX[k].replace(/</g, '&lt;') + '</textarea></label>';
      }).join('') + '</div><div class="o-act"><button class="o-copy">copy texts as JSON</button><button class="o-txreset">reset texts</button></div>';
    }
    render();
    body.addEventListener('input', function (e) { var t = e.target; if (t.dataset.tx) { TX[t.dataset.tx] = t.value; saveTX(); } });
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('o-copy')) { if (navigator.clipboard) navigator.clipboard.writeText(JSON.stringify(TX, null, 2)); b.textContent = 'copied ✓'; setTimeout(function () { b.textContent = 'copy texts as JSON'; }, 1400); }
      if (b.classList.contains('o-txreset')) { Object.keys(TX_DEF).forEach(function (k) { TX[k] = TX_DEF[k]; }); saveTX(); render(); }
    });
  }

  // ---- a variant ----------------------------------------------------------------------------
  var registry = [], builders = [];
  function variant(root, O) {
    var stageHost = root.querySelector('.stage-host'), cap = root.querySelector('.stepcap'), lgHost = root.querySelector('.legend-host');
    var navHost = root.querySelector('.nav-host'), navKind = root.dataset.navkind;
    var stage, c, lg, track = root.querySelector('.sc-track'), sticky = root.querySelector('.sc-sticky'), stepPx = 140, topPx = 16;
    function weights() { return c.steps.map(function (s) { return s.seq ? 2.2 : 1; }); }
    function startOf(i) { var w = weights(), a = 0; for (var n = 0; n < i; n++) a += w[n]; return a * stepPx; }
    function sizeScroll() {
      if (!track) return;
      stepPx = Math.max(120, Math.round(window.innerHeight * 0.2));
      topPx = Math.max(12, Math.round((window.innerHeight - sticky.offsetHeight) / 2));
      sticky.style.top = topPx + 'px';
      track.style.height = (sticky.offsetHeight + startOf(c.steps.length) + 40) + 'px';
    }
    function onScroll() {
      if (!track || !c) return;
      var y = topPx - track.getBoundingClientRect().top, i = 0;
      for (var n = 0; n < c.steps.length; n++) if (y >= startOf(n) - stepPx * 0.15) i = n;
      if (i !== c.state().cur) c.go(i, true);
    }
    function jump(i) { window.scrollTo({ top: track.getBoundingClientRect().top + window.scrollY - topPx + startOf(i) + 2, behavior: 'smooth' }); }
    function build(keep) {
      var prev = c ? c.state().cur : 0;
      if (c) c.stop();
      stageHost.innerHTML = ''; stageHost.className = 'stage-host'; stageHost.removeAttribute('style');
      stage = Stage(stageHost, O);
      c = Controller(stage, makeStory(O), O);
      lgHost.style.display = O.legendPos === 'bottom' ? '' : 'none';
      lg = O.legendPos === 'top' ? Legend(stage.legendHost, O, true) : Legend(lgHost, O, false);
      c.on(function (s) { if (cap && cap._h !== s.html) { cap.innerHTML = s.html; cap._h = s.html; } lg.update(s.key); root.classList.toggle('skipped', !!s.skipped); root.classList.toggle('ended', !!s.ended); });
      var fresh = navHost.cloneNode(false); navHost.parentNode.replaceChild(fresh, navHost); navHost = fresh;
      navHost.className = 'nav-host nav-' + navKind; root.setAttribute('data-nav', navKind);
      ['vsPitch', 'vsSim', 'vsText', 'vsCap', 'vsLeg', 'vsNarr', 'vsSide', 'vsRes'].forEach(function (k) { root.setAttribute('data-' + k.toLowerCase(), O[k] || 'now'); });
      var mode = root.dataset.mode; NAV[navKind](navHost, c, { scroll: !!track, jump: jump, skipTo: root.id + '-after', O: O, manual: !!mode });
      root.querySelectorAll('.mbar').forEach(function (x) { x.remove(); }); if (mode) ManualBar(root, navHost, c, O, mode === 'manualplay');
      if (navKind === 'side' && !track) { var fit = function () {
        // the figure ends where the narration's last line ends (not at the bottom of the side bar's box)
        var ns = navHost.querySelectorAll('.ns'), last = ns[ns.length - 1], top = navHost.getBoundingClientRect().top, h = navHost.offsetHeight;
        if (last) { var rr = last.getClientRects(); if (rr.length) h = Math.round(rr[rr.length - 1].bottom - top); }
        stage.setMinH(h);
      }; c.on(function () { requestAnimationFrame(fit); if (c.busy()) hm(null); }); setTimeout(fit, 600); window.addEventListener('resize', function () { requestAnimationFrame(fit); }); }
      c.go(keep ? Math.min(prev, c.steps.length - 1) : 0, false);
      sizeScroll();
    }
    build(false);
    builders.push({ build: build, replay: function () { build(false); if (track) onScroll(); else if (root.dataset.mode) c.step(0); else c.play(0); }, scroll: function () { if (track) onScroll(); } });
    txListeners.push(function () { c.refresh(); });
    registry.push(function () { stage.relayout(); sizeScroll(); onScroll(); });
    if (track) window.addEventListener('scroll', onScroll, { passive: true });
    else {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); if (root.dataset.mode) c.step(0); else c.play(0); } }, { threshold: 0.4 });
      io.observe(root);
    }
    root._c = function () { return c; };
    // hover a link, a legend method, a similarity row or a result chip: the same method lights up everywhere
    var hmCur = null;
    function hm(m) {
      if (m && c && c.busy()) m = null;            // no hover highlights while the figure is animating
      if (m === hmCur) return; hmCur = m;
      root.classList.toggle('hm', !!m);
      root.querySelectorAll('[data-m]').forEach(function (el) { el.classList.toggle('hm-on', !!m && el.getAttribute('data-m') === m); });
    }
    root.addEventListener('mouseover', function (e) { var t = e.target.closest && e.target.closest('[data-m]'); hm(t && root.contains(t) ? t.getAttribute('data-m') : null); });
    root.addEventListener('mouseleave', function () { hm(null); });
  }
  window.addEventListener('resize', function () { registry.forEach(function (f) { f(); }); });

  document.addEventListener('DOMContentLoaded', function () {
    var KEY = 'feice-teaser-v10', BASE = Object.assign({}, DEF, { legendPos: 'top', legendRows: 'compact', legendStyle: 'plain' });
    // on the project page: one side-bar figure with the picked settings and the default texts; nothing read from or saved to the browser
    var pageRoot = document.querySelector('[data-feice-teaser]');
    if (pageRoot) { Object.keys(TX_DEF).forEach(function (k) { TX[k] = TX_DEF[k]; }); pageRoot.dataset.navkind = 'side'; variant(pageRoot, Object.assign({}, DEF)); return; }
    var stored = null; try { stored = localStorage.getItem(KEY); } catch (e) {}
    var O = (function () { try { return Object.assign({}, BASE, JSON.parse(stored || '{}')); } catch (e) { return Object.assign({}, BASE); } })();
    if (!stored) for (var vn = 12; vn <= 31; vn++) O['_v' + vn] = 1;   // a fresh browser starts from the picked defaults, no older one-time switches
    function save() { try { localStorage.setItem(KEY, JSON.stringify(O)); } catch (e) {} }
    if (!O._v12) { O.story = 'simm'; O._v12 = 1; save(); }
    if (!O._v23) { if (O.resAnim == null) O.resAnim = 'legend'; O._v23 = 1; save(); }
    if (!O._v21) { if (O.goalHold == null || O.goalHold === 2400) O.goalHold = 3600; O.simHold = 1500; O.goalFx = O.goalFx || 'marker'; O._v21 = 1; save(); }
    if (!O._v20) { if (O.subGap == null || O.subGap === 3600) O.subGap = 4400; O.goalHold = 2400; O._v20 = 1; save(); }
    if (!O._v18) { O.hl = 'tint'; O.fchip = 'lav'; O.fcue = 'pulse'; O.verdict = 'mark'; O.simOrder = 'method'; if (O.subGap == null || O.subGap === 2600) O.subGap = 3600; O.resLead = 600; O._v18 = 1; save(); }
    if (!O._v17) { O.preLink = 'on'; O.attn = 'pulse'; O._v17 = 1; save(); }
    if (!O._v14) { O.tabAnim = 'swipe'; O.simGap = 2600; O._v14 = 1; save(); }
    if (!O._v13) { O.align = 'dotted'; O.summary = 'off'; O._v13 = 1; save(); }   // one-time switch to the similarity story
    if (!O._v26) { if (O.hold === 3200) O.hold = 2500; O._v26 = 1; save(); }
    if (!O._v25) { O.simLab = 'short'; if (O.goalMs == null) O.goalMs = (O.simGap || 2600) + (O.goalHold == null ? 3100 : O.goalHold); if (O.fillGap == null) O.fillGap = (O.subGap || 4400) + (O.fillExtra == null ? 2000 : O.fillExtra); O._v25 = 1; save(); }
    if (!O._v31) { O.vsSim = 'compact'; O._v31 = 1; save(); }   // the compact similarity boxes (27 Dec)
    if (!O._v24) { if ([2400, 3600].indexOf(O.goalHold) >= 0) O.goalHold = 3100; O.skipIcon = 'after'; O._v24 = 1; save(); }   // last: after the older one-time switches
    var PO = Object.assign({}, DEF), NK = ['nstyle', 'nhint', 'nbar', 'vsPitch', 'vsSim', 'vsText', 'vsCap', 'vsLeg', 'vsNarr', 'vsSide', 'vsRes'];
    function syncPO() { NK.forEach(function (k) { PO[k] = O[k]; }); }
    syncPO();
    ['P0', 'P1', 'P2'].forEach(function (id) { var r = document.getElementById(id); if (r) variant(r, PO); });   // as on the page (its settings), whatever the panel says
    ['M', 'S', 'SS'].forEach(function (id) { var r = document.getElementById(id); if (r) variant(r, O); });
    FloatPicker(O, function (k) {
      save(); syncPO();
      builders.forEach(function (b) { if (k === 'replay') b.replay(); else { b.build(k !== 'story'); b.scroll(); } });
    }, function () {
      var v = O.view, ov = O.onView; Object.keys(O).forEach(function (k) { delete O[k]; }); Object.assign(O, BASE, { view: v, onView: ov }); save();
      builders.forEach(function (b) { b.build(true); b.scroll(); });
    });
    TextEditor(document.querySelector('.tx-edit'));
  });
  window.TEASER = { CAND: CAND, REF: REF, M: M, TX: TX };
})();
