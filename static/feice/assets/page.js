// FEICE page: design picker (temporary), section rail, method stepper.
(function () {
  var root = document.documentElement;

  // ---- design picker (temporary, drafts only) ------------------------------
  var OPTS = {
    theme:    { label: 'Theme',         vals: [['light', 'light'], ['dark', 'dark']] },
    title:    { label: 'Title',         vals: [['stacked', 'FEICE above'], ['inline', 'FEICE: in title']] },
    initials: { label: 'F·E·I·C·E',     vals: [['off', 'plain'], ['on', 'violet initials'], ['linked', 'initials linked to FEICE']] },
    lroute:   { label: 'Letter links', vals: [['final', 'yours (saved)'], ['tuned', 'classic, hand-tuned I & E'], ['custom', 'my own (editor)'], ['fit', 'fitted (avoid letters)'], ['classic', 'classic (first version)']] },
    sublines: { label: 'Subtitle', vals: [['two', 'two lines'], ['one', 'one line']] },
    tfont:    { label: 'Title font',    vals: [['sans', 'sans (C)'], ['serif', 'serif (A)']] },
    nav:      { label: 'Navigation',    vals: [['top', 'navbar'], ['rail', 'side rail'], ['both', 'both'], ['none', 'none']] },
    progress: { label: 'Progress marks', vals: [['current', 'current only'], ['cumul', 'cumulative, lighter'], ['equal', 'cumulative, equal']] },
    base:     { label: 'Base',          vals: [['plain', 'white'], ['paper', 'paper']] },
    scene:    { label: 'Scene in the margins (left = candidate, right = reference)', vals: [
                ['none', 'none'], ['graphs', 'scene graphs'], ['learn', 'learning correspondences'], ['embed', 'contrastive embedding'], ['captions', 'paired captions'], ['fan', 'one-to-many → one-to-one']] },
    bstart:   { label: 'Bridge ends at meadow / grass', vals: [['top', 'top of the word'], ['side', 'side, middle'], ['sidehigh', 'side, high']] },
    mcolor:   { label: 'Matched tuples in the scene', vals: [['lav', 'lavender'], ['green', 'green (links stay violet)']] },
    contrast: { label: 'Contrastive block', vals: [['summary', 'after summary'], ['data', 'in training data'], ['both', 'both'], ['none', 'none']] },
    ctstyle:  { label: 'Contrastive animation', vals: [['axis', 'similarity axis'], ['radial', 'distance to anchor'], ['field', 'embedding field']] },
    ctease:   { label: 'Contrastive motion', vals: [['smooth', 'smooth'], ['spring', 'spring (pull / push)']] },
    layers:   { label: 'Texture layers (combine freely)', multi: true, vals: [
                ['glow', 'glow'], ['aurora', 'aurora'], ['grain', 'grain'], ['dots', 'dots'], ['grid', 'grid'], ['rules', 'ruled']] },
    ttop:     { label: 'Extra space above the title (with a scene)', range: [0, 120, 5], fmt: function (v) { return '+' + v + 'px'; } },
    motion:   { label: 'Motion', vals: [['off', 'still'], ['on', 'animated']] },
    panim:    { label: 'Parsing detail: automatic animation', vals: [['on', 'on (with replay)'], ['off', 'off (shown at once)']] },
    manim:    { label: 'Matching detail: automatic animation', vals: [['on', 'on (with replay)'], ['off', 'off (shown at once)']] },
    shsep:    { label: 'Separator after the section label (inline headings)', vals: [['dot', 'Method · title'], ['period', 'Method. title'], ['colon', 'Method: title'], ['dash', 'Method – title'], ['emdash', 'Method — title'], ['slash', 'Method / title'], ['bullet', 'Method • title (purple)'], ['pipe', 'Method | title (bar)'], ['space', 'Method  title (space only)']] },
    secgap:   { label: 'Space between sections', vals: [['tight', 'tight (56px)'], ['medium', 'medium (80px)'], ['roomy', 'roomy (104px)']] },
    simtext:  { label: 'Similarity example: intro sentence', vals: [['full', '1 · current (δ = 0.5)'], ['nod', '2 · yours (δ, no value)'], ['colon', '3 · colon, “they are linked”'], ['above', '4 · “Pairs above δ = 0.5 are linked.”'], ['scored', '5 · “scored by each matcher”'], ['short', '6 · one line']] },
    tnext:    { label: 'Next button, when a step has finished', vals: [['pillstep', 'ring ×2 on step 1, ×1 after, then breathes'], ['pillbreathe', 'grows with a ring (×2), then breathes'], ['pill1breathe', 'grows with a ring (×1), then breathes'], ['goal', 'ring + glow, like “Our goal…” (×2)'], ['pill', 'grows with a ring (×2)'], ['halo', 'lavender halo that stays'], ['breathe', 'halo that breathes'], ['pulse', 'faint pulse (before)'], ['none', 'nothing']] },
    ticonr:   { label: 'Replay icon', vals: [['A', 'A · loop, open top right'], ['B', 'B · loop turning back ↺'], ['C', 'C · back to start |‹'], ['D', 'D · closed loop'], ['E', 'E · half loop ⤺'], ['F', 'F · A with the arrowhead fixed ↻'], ['G', 'G · F turning back ↺'], ['H', 'H · A’s opening, arrowhead fixed']] },
    ticons:   { label: 'Skip icon', vals: [['1', '1 · ›'], ['2', '2 · »'], ['3', '3 · ›|'], ['4', '4 · ⇥']] },
    tsnapat:  { label: 'Glide takes over when the teaser top reaches (from the top of the screen)', range: [20, 90, 5], fmt: function (v) { return v + '% of the screen'; } },
    tglide:   { label: 'Glide duration', range: [400, 1800, 100], fmt: function (v) { return v + ' ms'; } },
    tsnap:    { label: 'First scroll down: settle on the teaser', vals: [['off', 'off'], ['glide', 'glide (takes over while scrolling down)'], ['snap', 'snap (the browser’s own, once)']] },
    mfig:     { label: 'Method figure: hover / click', vals: [['off', 'no effect'], ['on', 'highlights, click opens a step']] },
    mglide:   { label: 'Scroll to the detail: duration', range: [300, 1800, 100], fmt: function (v) { return v + ' ms'; } },
    mhint:    { label: 'Show that steps open', vals: [['bubble', 'a bubble under step 1’s chevron (× to close)'], ['text', 'a line under the steps'], ['labels', '“detail” under each chevron'], ['pulse', 'chevrons pulse when in view'], ['bubblepulse', 'bubble + pulse'], ['none', 'nothing']] },
    mscroll:  { label: 'Opening a method step', vals: [['off', 'stays in place'], ['on', 'scrolls just enough to show the whole detail']] },
    datasteps: { label: 'Steps', vals: [['cumul', 'light in turn, stay purple'], ['one', 'light in turn, then fade (purple on hover)'], ['off', 'never lit (purple on hover)']] },
    datahalo: { label: 'Figure halo (hovered / current step)', vals: [['soft', 'soft'], ['deep', 'deeper outline']] },
    twidth:   { label: 'Teaser width', vals: [['column', 'text column'], ['wide', 'wider than the text (1060px)'], ['mid', 'in between (1000px)']] },
    sechead:  { label: 'Section heading', vals: [['balanced', 'B · balanced sizes'], ['label', 'C · Method leads, title below'], ['inline', 'E · Method · title on one line'], ['stack', 'F · Method and title, same size'], ['bar', 'G · Method with an underline'], ['pill', 'H · Method in a pill']] },
    shc:      { label: 'Label colour (“Method”)', vals: [['violet', 'violet'], ['ink', 'black']] },
    shl:      { label: 'Label size (0 = as the design)', range: [0, 44, 1], fmt: function (v) { return +v ? v + 'px' : 'auto'; } },
    sht:      { label: 'Title size (0 = as the design)', range: [0, 40, 1], fmt: function (v) { return +v ? v + 'px' : 'auto'; } },
    shi:      { label: 'Intro size (0 = as the design)', range: [0, 20, 0.5], fmt: function (v) { return +v ? v + 'px' : 'auto'; } },
    fs:       { label: 'FEICE size', range: [0.6, 1.8, 0.05], fmt: function (v) { return (+v).toFixed(2) + '×'; } },
    tgap:     { label: 'Gap FEICE ↔ subtitle', range: [-10, 80, 1], fmt: function (v) { return v + 'px'; } },
    fs2:      { label: 'FEICE size', range: [0.6, 1.8, 0.05], fmt: function (v) { return (+v).toFixed(2) + '×'; } },
    tgap2:    { label: 'Gap FEICE ↔ subtitle', range: [-10, 60, 1], fmt: function (v) { return v + 'px'; } },
    tsep:     { label: 'Between FEICE and subtitle', vals: [['none', 'nothing'], ['rule', 'short line'], ['dots', 'three dots']] },
    fsi:      { label: 'FEICE size', range: [0.5, 2, 0.05], fmt: function (v) { var t = +(document.documentElement.getAttribute('data-isz') || 1); return (+v).toFixed(2) + '× · ' + Math.round(40 * v) + ' px (title text ' + Math.round(40 * t) + ' px)'; } },
    sumal:    { label: 'Summary alignment', vals: [['center', 'centred'], ['justify', 'justified (last line centred)'], ['justifyl', 'justified (last line left)'], ['left', 'left']] },
    ttrans:   { label: 'Light ↔ dark switch', vals: [['instant', 'all at once (recommended)'], ['fade', 'whole page cross-fades'], ['asis', 'as before (parts lag)']] },
    pmpi:     { label: 'Peter: Max Planck Institute for Intelligent Systems', vals: [['off', 'no'], ['last', 'yes, as ⁴ (last)'], ['after', 'yes, as ³ (after Stanford)']] },
    soon:     { label: '"soon" badges on buttons', vals: [['off', 'hidden'], ['on', 'shown']] },
    axlogo:   { label: 'arXiv button icon', vals: [['generic', 'generic'], ['logo', 'arXiv logo'], ['red', 'arXiv logo, red + gray'], ['flat', 'red + gray, no rim'], ['purple', 'purple + gray'], ['tonal', 'ink, two tones'], ['word', 'no icon, red X in the name']] },
    homebtn:  { label: 'Home button (top left, to gabriel.fiastre.fr)', vals: [['off', 'none'], ['eye', 'eye, round button'], ['eyeo', 'eye with its outline, round button'], ['bare', 'eye, no button'], ['house', 'house icon']] },
    paperbtn: { label: 'Paper button', vals: [['off', 'hidden'], ['on', 'shown (soon)']] },
    encbtn:   { label: 'Encoder button', vals: [['off', 'hidden'], ['on', 'shown (soon)']] },
    rtabs:    { label: 'Benchmark tabs', vals: [['folder', 'folder'], ['flav', 'folder, other tab lavender'], ['fdeep', 'folder, purple-grey band'], ['fstack', 'folder, other tab behind'], ['fsplit', 'folder, two separate tabs'], ['underline', 'underline'], ['tint', 'tinted band'], ['segment', 'pill switch'], ['purple', 'filled purple']] },
    rlay:     { label: 'Layout', vals: [['card', 'one card (tabs on top)'], ['open', 'pill switch + separate boxes'], ['openleft', 'switch on the left + boxes'], ['openbar', 'full-width switch with a pointer + boxes'], ['openhead', 'big headings as switch + boxes'], ['openrail', 'switch + boxes joined by a purple rail']] },
    rtnum:    { label: '1 / 2 in the tabs', vals: [['off', 'no'], ['on', 'yes']] },
    rcue:     { label: 'Invite to the other tab (until first click)', vals: [['pulse', 'ring pulse ×2 (current)'], ['breathe', 'breathes lavender'], ['shimmer', 'light sweep ×2'], ['arrow', 'nudging arrow →'], ['dot', 'pulsing dot'], ['peek', 'lifts ×2'], ['label', '“switch” chip'], ['none', 'none']] },
    rswap:    { label: 'On switch, the parts below', vals: [['none', 'just change'], ['soft', 'soft: pause, then fade in'], ['fade', 'fade in'], ['slide', 'slide in from the tab side (gentle)'], ['flash', 'card outline flashes']] },
    rswapms:  { label: 'Switch speed', range: [300, 1000, 50], fmt: function (v) { return v + ' ms'; } },
    rcap:     { label: 'CapArena description', vals: [['mine', 'yours (battles + annotators)'], ['paper', 'short'], ['who', 'what annotators do'], ['how', 'how we evaluate'], ['oos', 'out-of-setting test'], ['both', 'annotators + out-of-setting']] },
    rbcol:    { label: 'Baselines in the text', vals: [['off', 'plain'], ['dot', 'colour square'], ['under', 'coloured underline'], ['tint', 'soft tint'], ['text', 'coloured text']] },
    rbhov:    { label: 'Baselines: on hover', vals: [['none', 'nothing'], ['hl', 'full highlight, sweeps in'], ['hlfade', 'full highlight, as before (fades in)'], ['marker', 'marker, shifted (sweeps in)'], ['markerlow', 'marker, low band (sweeps in)'], ['text', 'text takes the colour']] },
    rbtone:   { label: 'Dark mode: underline vs hover highlight', vals: [['asis', 'as now'], ['hlup', 'highlight stronger (matches the underline)'], ['uldown', 'underline lighter (matches the highlight)']] },
    rconc:    { label: 'Conclusion: “fact-level decomposition”', vals: [['none', 'plain'], ['ul', 'thin underline'], ['ulbold', 'thick underline'], ['dotted', 'dotted underline'], ['marker', 'marker, shifted'], ['markerlow', 'marker, low band'], ['hl', 'full highlight'], ['color', 'coloured text']] },
    rconcx:   { label: 'Conclusion: how much', vals: [['full', '“an explicit … of the score”'], ['part', 'only “fact-level decomposition”']] },
    rconcc:   { label: 'Conclusion: colour', vals: [['purple', 'purple'], ['gray', 'grey']] },
    isz:      { label: 'Title text size', range: [0.6, 1.3, 0.05], fmt: function (v) { return (+v).toFixed(2) + '× · ' + Math.round(40 * v) + ' px'; } },
    iwt:      { label: 'Title text weight', vals: [['bold', 'extra bold (as now)'], ['semi', 'semi-bold, like the stacked subtitle'], ['regular', 'regular']] },
    inib:     { label: 'Initials F E I C E, extra weight', range: [0, 200, 25], fmt: function (v) { return +v ? '+' + v : 'same as text'; } },
    ibr:      { label: 'Title line break', vals: [['for', 'after “for” (two lines)'], ['balance', 'automatic, balanced']] },
    igap:     { label: 'Space after “FEICE:”', range: [0, 40, 1], fmt: function (v) { return v + 'px'; } }
  };
  var DEF = { title: 'inline', initials: 'on', tfont: 'sans', nav: 'rail', progress: 'equal', base: 'paper', scene: 'learn', mcolor: 'green', ttop: '30', contrast: 'data', layers: 'glow', motion: 'on', fs: '0.75', tgap: '-10', fs2: '0.7', tgap2: '6', tsep: 'none', fsi: '0.65', isz: '0.65', iwt: 'semi', inib: '150', ibr: 'for', igap: '0', ctstyle: 'radial', ctease: 'spring', lroute: 'final', sublines: 'two', bstart: 'sidehigh', secgap: 'tight', sechead: 'inline', shsep: 'space', twidth: 'column', shc: 'violet', shl: '30', sht: '24', shi: '0', simtext: 'full', datahalo: 'soft', datasteps: 'cumul', tnext: 'pill1breathe', ticonr: 'A', ticons: '1', tsnap: 'glide', tsnapat: '25', tglide: '1200', mfig: 'off', mscroll: 'on', mglide: '900', mhint: 'bubblepulse', panim: 'off', manim: 'off', sumal: 'center', ttrans: 'instant', pmpi: 'after', soon: 'on', axlogo: 'red', homebtn: 'off', paperbtn: 'off', encbtn: 'on', rtabs: 'folder', rlay: 'card', rtnum: 'on', rcue: 'pulse', rswap: 'slide', rswapms: '600', rcap: 'both', rbcol: 'under', rbhov: 'hl', rbtone: 'hlup', rconc: 'hl', rconcx: 'full', rconcc: 'purple' };
  var KEY = 'feice-design-v3';
  function applyFs() { root.style.setProperty('--fs', state.fs); root.style.setProperty('--tgap', state.tgap); ['fs2', 'tgap2', 'fsi', 'isz', 'igap'].forEach(function (k) { root.style.setProperty('--' + k, state[k]); }); root.style.setProperty('--ttop', state.ttop + 'px'); root.style.setProperty('--inib', state.inib); root.style.setProperty('--rsw', state.rswapms + 'ms');
    [['shl', '--shl'], ['sht', '--sht'], ['shi', '--shi']].forEach(function (x) { if (+state[x[0]]) root.style.setProperty(x[1], state[x[0]] + 'px'); else root.style.removeProperty(x[1]); });   // heading sizes: 0 = the design's own
  }
  var state = {};
  var FINAL = !!window.FEICE_FINAL;   // public page: the defaults are the design
  if (!FINAL) { try { state = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  new URLSearchParams(location.search).forEach(function (v, k) { if (OPTS[k]) state[k] = v; }); }
  Object.keys(DEF).forEach(function (k) { if (state[k] === undefined || (state[k] === '' && !OPTS[k].multi)) state[k] = DEF[k]; root.setAttribute('data-' + k, state[k]); });
  if (['big', 'rule', 'side'].indexOf(state.sechead) >= 0) { state.sechead = DEF.sechead; root.setAttribute('data-sechead', state.sechead); }
  applyFs();
  function themeNow() { return window.feiceTheme ? window.feiceTheme.current() : (root.getAttribute('data-theme') || 'light'); }

  var GROUPS = [
    ['Page', ['theme', 'ttrans', 'base', 'layers', 'motion']],
    ['Title band', ['title', 'tfont', 'sublines', 'initials', 'lroute']],
    ['Authors & links', ['sumal', 'homebtn', 'soon', 'paperbtn', 'axlogo', 'encbtn']],
    ['Title · FEICE above, initials linked', ['fs', 'tgap']],
    ['Title · FEICE above, no links', ['fs2', 'tgap2', 'tsep']],
    ['Title · FEICE: in title', ['fsi', 'isz', 'iwt', 'inib', 'ibr', 'igap']],
    ['Scene in the margins', ['scene', 'ttop', 'bstart', 'mcolor']],
    ['Navigation', ['nav', 'progress']],
    ['Sections', ['secgap', 'sechead', 'shsep', 'shc', 'shl', 'sht', 'shi']],
    ['Overview · teaser', ['twidth', 'simtext', 'tnext', 'ticonr', 'ticons', 'tsnap', 'tsnapat', 'tglide']],
    ['Method', ['mhint', 'mfig', 'mscroll', 'mglide', 'panim', 'manim']],
    ['Training data', ['datasteps', 'datahalo']],
    ['Results', ['rlay', 'rtabs', 'rtnum', 'rcue', 'rswap', 'rswapms', 'rcap', 'rbcol', 'rbhov', 'rbtone', 'rconc', 'rconcx', 'rconcc']],
    ['Contrastive block', ['contrast', 'ctstyle', 'ctease']]];
  function buildPicker() {
    var p = document.createElement('div'); p.className = 'picker';
    var html = '<button class="pk-toggle" type="button">Design ▾</button><div class="pk-body">';
    var order = [];
    GROUPS.forEach(function (g) { order.push('#' + g[0]); g[1].forEach(function (k) { order.push(k); }); });
    Object.keys(OPTS).forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });   // anything not grouped, at the end
    order.forEach(function (k) {
      if (k[0] === '#') { html += '<h5 class="pk-h">' + k.slice(1) + '</h5>'; return; }
      if (OPTS[k].range) {
        var r = OPTS[k].range;
        html += '<div class="pk-row"><span>' + OPTS[k].label + '</span><div class="pk-range"><input type="range" data-range="' + k + '" min="' + r[0] + '" max="' + r[1] + '" step="' + r[2] + '"><output></output></div></div>';
        return;
      }
      html += '<div class="pk-row"><span>' + OPTS[k].label + '</span><div class="pk-seg">' + OPTS[k].vals.map(function (v) {
        return '<button type="button" data-k="' + k + '" data-v="' + v[0] + '">' + v[1] + '</button>';
      }).join('') + '</div></div>';
    });
    html += '<div class="pk-row"><button type="button" class="pk-edit">✎ Edit letter links…</button></div>';
    html += '<div class="pk-foot"><button type="button" class="pk-copy">Copy my choice</button><button type="button" class="pk-reset">Reset</button></div></div>';
    p.innerHTML = html; document.body.appendChild(p);
    function sync() {
      p.querySelectorAll('[data-k]').forEach(function (b) {
        var k = b.dataset.k, v = k === 'theme' ? themeNow() : state[k];
        var on = OPTS[k] && OPTS[k].multi ? (' ' + v + ' ').indexOf(' ' + b.dataset.v + ' ') >= 0 : v === b.dataset.v;
        b.setAttribute('aria-pressed', on);
      });
      p.querySelectorAll('[data-range]').forEach(function (inp) { inp.value = state[inp.dataset.range]; inp.nextElementSibling.textContent = OPTS[inp.dataset.range].fmt(state[inp.dataset.range]); });
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    }
    p.addEventListener('input', function (e) {
      var inp = e.target.closest('[data-range]'); if (!inp) return;
      state[inp.dataset.range] = inp.value; root.setAttribute('data-' + inp.dataset.range, inp.value); applyFs(); sync(); window.dispatchEvent(new Event('resize'));
    });
    p.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('pk-toggle')) { p.classList.toggle('open'); return; }
      if (b.classList.contains('pk-edit')) {
        state.lroute = 'custom'; root.setAttribute('data-lroute', 'custom'); sync();
        p.classList.remove('open'); if (window.feiceLinkEditor) window.feiceLinkEditor.open(); return;
      }
      if (b.classList.contains('pk-reset')) { state = Object.assign({}, DEF); Object.keys(DEF).forEach(function (k) { root.setAttribute('data-' + k, DEF[k]); }); applyFs(); sync(); return; }
      if (b.classList.contains('pk-copy')) {
        var s = Object.keys(DEF).map(function (k) { return k + '=' + state[k]; }).join(' · ');
        navigator.clipboard.writeText(s); b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy my choice'; }, 1200); return;
      }
      if (b.dataset.k === 'theme') { window.feiceTheme.set(b.dataset.v); sync(); return; }
      if (b.dataset.k && OPTS[b.dataset.k].multi) {
        var cur = (state[b.dataset.k] || '').split(' ').filter(Boolean), i = cur.indexOf(b.dataset.v);
        if (i >= 0) cur.splice(i, 1); else cur.push(b.dataset.v);
        state[b.dataset.k] = cur.join(' '); root.setAttribute('data-' + b.dataset.k, state[b.dataset.k]); sync(); return;
      }
      if (b.dataset.k) { state[b.dataset.k] = b.dataset.v; root.setAttribute('data-' + b.dataset.k, b.dataset.v); sync(); window.dispatchEvent(new Event('resize')); }   // figures re-measure (teaser width, headings)
    });
    document.addEventListener('themechange', sync);
    window.feicePicker = { set: function (k, v) { state[k] = v; root.setAttribute('data-' + k, v); sync(); }, close: function () { p.classList.remove('open'); } };
    p.classList.add('open'); sync();
  }

  // ---- side rail + navbar active section -----------------------------------
  function trackSections() {
    var railLinks = Array.prototype.slice.call(document.querySelectorAll('.rail a:not(.rail-title)'));   // [Overview, ...]
    var railTitle = document.querySelector('.rail .rail-title'), rtrack = document.querySelector('.rail-track');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('nav.top .items a')); // [Overview, ...]
    function target(a) { return document.querySelector(a.getAttribute('href')); }
    var railSecs = railLinks.map(target), navSecs = navLinks.map(target);
    var rfill = document.querySelector('.rail-fill'), nview = document.querySelector('.nav-view'), ncur = document.querySelector('.nav-cur');
    function docTop(el) { return el.getBoundingClientRect().top + window.scrollY; }   // absolute (offsetParent is <main>)
    var railEl = document.querySelector('.rail');
    function placeRail() { if (railEl) document.documentElement.style.setProperty('--rh', railEl.offsetHeight + 'px'); }
    placeRail(); window.addEventListener('resize', placeRail);

    // The reading position. Normally 35% down the viewport; over the last screenful
    // of scroll it glides to the bottom edge, so short final sections (BibTeX) still
    // become current and the rail line reaches its last dot exactly at the page end.
    function probeY() {
      var vh = window.innerHeight, max = document.documentElement.scrollHeight - vh, sy = window.scrollY;
      var k = Math.max(0, Math.min(1, 1 - (max - sy) / vh)); k = k * k * (3 - 2 * k);
      return sy + vh * (0.35 + 0.65 * k);
    }
    function currentIdx(tops, y) { var idx = -1; tops.forEach(function (t, i) { if (t <= y + 1) idx = i; }); return idx; }
    // piecewise-linear map from a document y to a coordinate along a list of links
    function mapTo(y, tops, pos, H) {
      if (y < tops[0]) return pos[0] * Math.max(0, y) / Math.max(1, tops[0]);
      for (var i = 0; i < tops.length; i++) {
        var end = i + 1 < tops.length ? tops[i + 1] : H;
        if (y < end || i === tops.length - 1) return pos[i] + (pos[i + 1] - pos[i]) * Math.max(0, Math.min(1, (y - tops[i]) / Math.max(1, end - tops[i])));
      }
    }
    function mark(list, idx) { list.forEach(function (a, i) { a.classList.toggle('on', i === idx); a.classList.toggle('read', i < idx); }); }

    function update() {
      placeRail();
      var H = document.documentElement.scrollHeight, vh = window.innerHeight, y = probeY();
      var atEnd = window.scrollY >= H - vh - 2;
      if (railLinks.length) {
        var tops = railSecs.map(docTop);
        var idx = atEnd ? tops.length - 1 : currentIdx(tops, y);
        mark(railLinks, idx);
        if (railTitle) railTitle.classList.toggle('on', idx < 0);
        var r0 = railEl.getBoundingClientRect().top;
        var pos = railLinks.map(function (a) { var r = a.getBoundingClientRect(); return r.top + r.height / 2 - r0; });
        pos.push(pos[pos.length - 1]);
        // grey track runs exactly from the first dot to the last one
        if (rtrack) { rtrack.style.top = pos[0] + 'px'; rtrack.style.height = (pos[pos.length - 1] - pos[0]) + 'px'; }
        // before the first section the fill stays at 0 (the title area has no dot)
        var fy = atEnd ? pos[pos.length - 1] : (y < tops[0] ? pos[0] : mapTo(y, tops, pos, H));
        rfill.style.top = pos[0] + 'px';
        rfill.style.height = Math.max(0, fy - pos[0]) + 'px';
      }
      if (nview && navLinks.length) {
        var ntops = navSecs.map(docTop), nidx = atEnd ? ntops.length - 1 : currentIdx(ntops, y);
        mark(navLinks, nidx);
        var npos = navLinks.map(function (a) { return a.offsetLeft; });
        var last = navLinks[navLinks.length - 1]; npos.push(last.offsetLeft + last.offsetWidth);
        var x0 = mapTo(window.scrollY, ntops, npos, H), x1 = mapTo(window.scrollY + vh, ntops, npos, H);
        nview.style.left = x0 + 'px'; nview.style.width = Math.max(4, x1 - x0) + 'px';
        if (nidx >= 0) { ncur.style.opacity = 1; ncur.style.left = navLinks[nidx].offsetLeft + 'px'; ncur.style.width = navLinks[nidx].offsetWidth + 'px'; }
        else ncur.style.opacity = 0;
      }
    }
    var raf = 0;
    function schedule() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; update(); }); }
    window.addEventListener('scroll', schedule, { passive: true }); window.addEventListener('resize', schedule);
    window.addEventListener('load', update); update();
  }

  // ---- method stepper: figure spotlight + cards + worked example ------------
  // Regions in the overview PNG's pixel space (1703 x 720).
  var REG = {
    1: [[0, 0, 728, 396]],
    2: [[742, 0, 268, 396], [272, 412, 1160, 308]],
    3: [[1022, 0, 681, 396]]
  };
  function stepper(box) {
    var svg = box.querySelector('.pipe-veil'), reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function setStep(s) {
      box.setAttribute('data-step', s);
      var holes = REG[s].map(function (r) { return 'M' + r[0] + ' ' + r[1] + 'h' + r[2] + 'v' + r[3] + 'h-' + r[2] + 'Z'; }).join('');
      svg.innerHTML = '<path d="M0 0H1703V720H0Z' + holes + '" fill-rule="evenodd" class="veil"/>' +
        REG[s].map(function (r) { return '<rect x="' + (r[0] + 3) + '" y="' + (r[1] + 3) + '" width="' + (r[2] - 6) + '" height="' + (r[3] - 6) + '" rx="22" class="spot"/>'; }).join('');
    }
    var auto = !reduce, timer = null, s = 1;
    box.querySelectorAll('[data-go]').forEach(function (b) {
      b.addEventListener('click', function () { auto = false; clearInterval(timer); s = +b.dataset.go; setStep(s); });
    });
    setStep(1);
    if (auto && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting && auto && !timer) timer = setInterval(function () { s = s % 3 + 1; setStep(s); }, 4200);
        else if (!es[0].isIntersecting && timer) { clearInterval(timer); timer = null; }
      }, { threshold: 0.4 });
      io.observe(box);
    }
  }

  // Thin curves from each letter of the big FEICE to the initial it stands for.
  // Custom letter links (made with the link editor): offsets in em of the subtitle
  // font, so they survive resizes. p1 is relative to the FEICE letter (start), p2 to the
  // initial (end); an optional knot is a smooth through-point with a tangent handle t.
  var LINKS_KEY = 'feice-links-custom';
  // Gabriel's hand-placed curves (made with the editor), shipped as the default.
  var LINKS_FINAL = {"0":{"p1":[0,0.5303042367788462],"p2":[0,-0.5303042367788462],"knot":null},"1":{"p1":[0,0.5303042367788462],"p2":[0,-0.5303042367788462],"knot":null},"2":{"p1":[-2.339776846078726,1.3735216346153847],"p2":[1.3271079430213342,-2.2767803485576925],"knot":null},"3":{"p1":[-0.6588885967548077,1.3697656249999999],"p2":[-0.1315788855919471,-1.4256685697115385],"knot":null},"4":{"p1":[0.2588031475360577,1.1685937499999999],"p2":[-0.3372051532451923,-2.098445012019231],"knot":null}};
  function loadCustomLinks() { try { return JSON.parse(localStorage.getItem(LINKS_KEY) || '{}'); } catch (e) { return {}; } }
  function customPath(A, B, c, em) {
    function at(o, base) { return [base[0] + o[0] * em, base[1] + o[1] * em]; }
    var P1 = at(c.p1, A), P2 = at(c.p2, B);
    if (!c.knot) return 'M' + A + ' C' + P1 + ' ' + P2 + ' ' + B;
    var K = at(c.knot.at, A), T = [c.knot.t[0] * em, c.knot.t[1] * em];
    return 'M' + A + ' C' + P1 + ' ' + [K[0] - T[0], K[1] - T[1]] + ' ' + K + ' S' + P2 + ' ' + B;
  }
  window.feiceLinks = { key: LINKS_KEY, load: loadCustomLinks, path: customPath,
    save: function (o) { localStorage.setItem(LINKS_KEY, JSON.stringify(o)); },
    redraw: function () { letterLinks(); } };

  function letterLinks() {
    var host = document.querySelector('.t-stacked'); if (!host) return;
    var svg = host.querySelector('.ll'); if (!svg) { svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'll'); host.appendChild(svg); }
    svg.innerHTML = '';
    if (root.getAttribute('data-initials') !== 'linked' || root.getAttribute('data-title') !== 'stacked') return;
    var hb = host.getBoundingClientRect();
    svg.setAttribute('viewBox', '0 0 ' + hb.width + ' ' + hb.height); svg.setAttribute('width', hb.width); svg.setAttribute('height', hb.height);
    var L = host.querySelectorAll('.big .lt'), I = host.querySelectorAll('.sub .ini');
    var mode = root.getAttribute('data-lroute') || 'fit';
    var isCustom = mode === 'custom', isFinal = mode === 'final';
    if (isCustom || isFinal) mode = 'tuned';           // custom curves fall back to the tuned ones
    if (mode !== 'classic' && mode !== 'tuned') mode = 'fit';
    var CUSTOM = isFinal ? LINKS_FINAL : isCustom ? loadCustomLinks() : {};
    var em = parseFloat(getComputedStyle(host.querySelector('.sub')).fontSize) || 26;
    var geom = [];
    // Glyph ink boxes of the subtitle: the "fit" search penalises every sample of a
    // curve that falls inside a letter; spaces are free.
    var glyphs = [], sub = host.querySelector('.sub');
    if (mode !== 'classic' && sub) {
      // Ink boxes from font metrics (Inter-like): caps/ascenders reach cap height,
      // lowercase only x-height, so a curve may pass above "earning" but not through it.
      var fsz = parseFloat(getComputedStyle(sub).fontSize);
      var walker = document.createTreeWalker(sub, NodeFilter.SHOW_TEXT), n;
      while ((n = walker.nextNode())) for (var c = 0; c < n.length; c++) {
        var ch = n.data[c]; if (/\s/.test(ch)) continue;
        var rg = document.createRange(); rg.setStart(n, c); rg.setEnd(n, c + 1);
        var rr = rg.getBoundingClientRect(); if (!rr.width) continue;
        var base = rr.top + (rr.height - fsz * 1.21) / 2 + fsz * 0.97;          // baseline
        var tall = /[A-Zbdfhklt]/.test(ch), dot = /[ij]/.test(ch), desc = /[gjpqy]/.test(ch);
        glyphs.push({ ch: ch, l: rr.left - hb.left + 0.5, r: rr.right - hb.left - 0.5,
          t: base - fsz * (tall ? 0.73 : dot ? 0.70 : 0.55) - hb.top, b: base + fsz * (desc ? 0.2 : 0.01) - hb.top, fsz: fsz });
      }
    }
    function findWord(w) {   // index of the first glyph of word w in the glyph list
      var str = glyphs.map(function (g) { return g.ch; }).join(''), i = str.indexOf(w.replace(/\s/g, ''));
      return i;
    }
    function cubicPts(P, N) {
      var out = [];
      for (var k = 0; k <= N; k++) { var t = k / N, u = 1 - t;
        out.push([u*u*u*P[0][0] + 3*u*u*t*P[1][0] + 3*u*t*t*P[2][0] + t*t*t*P[3][0], u*u*u*P[0][1] + 3*u*u*t*P[1][1] + 3*u*t*t*P[2][1] + t*t*t*P[3][1]]); }
      return out;
    }
    var placed = [];
    function score(P, allow) {
      var pts = cubicPts(P, 80), sc = 0, len = 0;
      for (var k = 0; k < pts.length; k++) {
        var q = pts[k];
        if (k) len += Math.hypot(q[0] - pts[k - 1][0], q[1] - pts[k - 1][1]);
        if (k > pts.length - 7) continue;                      // the end sits on its own initial
        for (var g = 0; g < glyphs.length; g++) { var G = glyphs[g];
          if (q[0] > G.l && q[0] < G.r && q[1] > G.t && q[1] < G.b) { if (!(allow && allow(G, q))) sc += 1; break; } }
        for (var m = 0; m < placed.length; m++) for (var j = 0; j < placed[m].length; j++) {
          var o = placed[m][j]; if (Math.abs(o[0] - q[0]) < 2 && Math.abs(o[1] - q[1]) < 2) { sc += 0.5; break; } }
      }
      return sc * 10 + len * 0.02;
    }
    L.forEach(function (l, i) {
      if (!I[i]) return;
      var a = l.getBoundingClientRect(), b = I[i].getBoundingClientRect();
      var x1 = a.left + a.width / 2 - hb.left, y1 = a.bottom - hb.top - a.height * 0.12, x2 = b.left + b.width / 2 - hb.left, y2 = b.top - hb.top + 2;
      var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      var my = (y1 + y2) / 2, d = 'M' + x1 + ',' + y1 + ' C' + x1 + ',' + my + ' ' + x2 + ',' + my + ' ' + x2 + ',' + y2;
      if (mode === 'tuned' && (i === 2 || i === 4) && glyphs.length) {
        // Classic curve, re-bent only for I and the last E, at chosen crossing places:
        //  I : pass above the lowercase of "Learning" and cut through the L's stem;
        //  E : cross "Equivalence" through the right stroke of its 'a' or just after it.
        var allow, want;
        if (i === 2) {
          var Lg = glyphs[0];
          var stemR = Lg.l + Lg.fsz * 0.16;
          allow = function (G, q) { return G === Lg && q[0] < stemR + 1; };     // only the L's stem
          // pass through the upper half of the L's stem
          var W = [(Lg.l + stemR) / 2, Lg.t + (Lg.b - Lg.t) * 0.58];
          want = function (pts) {
            var dmin = 1e9; pts.forEach(function (q) { var dd = Math.hypot(q[0] - W[0], q[1] - W[1]); if (dd < dmin) dmin = dd; });
            // smoothness: penalise sharp turns (sum of squared heading changes)
            var bend = 0;
            for (var k = 2; k < pts.length; k++) {
              var h0 = Math.atan2(pts[k - 1][1] - pts[k - 2][1], pts[k - 1][0] - pts[k - 2][0]);
              var hN = Math.atan2(pts[k][1] - pts[k - 1][1], pts[k][0] - pts[k - 1][0]);
              var dh = hN - h0; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
              bend += dh * dh;
            }
            return dmin * 10 + bend * 120;
          };
        } else {
          var wi = findWord('Equivalence'), A = wi >= 0 ? glyphs[wi + 5] : null;
          var aStroke = A ? A.r - (A.r - A.l) * 0.32 : 0;
          allow = function (G, q) { return G === A && q[0] > aStroke - 0.5; };  // right stroke of the 'a'
          want = function (pts) {          // as smooth as the classic curves
            var bend = 0;
            for (var k = 2; k < pts.length; k++) {
              var h0 = Math.atan2(pts[k - 1][1] - pts[k - 2][1], pts[k - 1][0] - pts[k - 2][0]);
              var hN = Math.atan2(pts[k][1] - pts[k - 1][1], pts[k][0] - pts[k - 1][0]);
              var dh = hN - h0; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
              bend += dh * dh;
            }
            return bend * 120;
          };
        }
        var span2 = y2 - y1, classicQ = [[x1, y1], [x1, my], [x2, my], [x2, y2]];
        var bestT = null, dir2 = x2 >= x1 ? 1 : -1;
        var T1 = i === 2 ? [0, 50, 10] : [0, 0, 10], T2 = i === 2 ? [-30, 70, 5] : [-50, 50, 5], AS = i === 2 ? 0.1 : 0.1;
        for (var a1 = 0.2; a1 <= 2.2; a1 += AS) for (var a2 = 0.2; a2 <= 2.2; a2 += AS)
          for (var t1 = T1[0]; t1 <= T1[1]; t1 += T1[2]) for (var t2 = T2[0]; t2 <= T2[1]; t2 += T2[2]) {
            var P2 = [[x1, y1], [x1 + dir2 * t1, y1 + a1 * span2 * 0.5], [x2 + dir2 * t2, y2 - a2 * span2 * 0.5], [x2, y2]];
            var pts2 = cubicPts(P2, 50), bad = false;
            for (var q2 = 1; q2 < pts2.length; q2++) {
              if (pts2[q2][1] < pts2[q2 - 1][1] - 0.5) { bad = true; break; }                 // never goes back up
              if ((pts2[q2][0] - pts2[q2 - 1][0]) * dir2 < -0.3) { bad = true; break; }      // never turns back sideways (no hook)
            }
            if (bad) continue;
            var v2 = score(P2, allow) + want(cubicPts(P2, 120)) + (Math.abs(a1 - 1) + Math.abs(a2 - 1)) * 1.2 + (Math.abs(t1) + Math.abs(t2)) * 0.02;
            if (!bestT || v2 < bestT.v) bestT = { v: v2, P: P2 };
          }
        var Q2 = bestT ? bestT.P : classicQ;
        d = 'M' + Q2[0][0] + ',' + Q2[0][1] + ' C' + Q2[1][0] + ',' + Q2[1][1] + ' ' + Q2[2][0] + ',' + Q2[2][1] + ' ' + Q2[3][0] + ',' + Q2[3][1];
      }
      if (mode === 'fit') {
        // Same family as the classic curve (vertical tangents at both ends); search the
        // two handle lengths and a sideways lean so the stroke avoids letters.
        var span = y2 - y1, classicP = [[x1, y1], [x1, my], [x2, my], [x2, y2]], best = { v: score(classicP), P: classicP };
        var dir = x2 >= x1 ? 1 : -1;
        for (var h1 = 0.3; h1 <= 1.7; h1 += 0.1) for (var h2 = 0.3; h2 <= 1.7; h2 += 0.1)
          for (var s1 = 0; s1 <= 60; s1 += 10) for (var s2 = -40; s2 <= 40; s2 += 10) {
            // handles may only lean toward the other end at the start (no hook leaving the letter)
            var P = [[x1, y1], [x1 + dir * s1, y1 + h1 * span * 0.5], [x2 + dir * s2, y2 - h2 * span * 0.5], [x2, y2]];
            var pts = cubicPts(P, 40), hook = false;
            for (var q = 1; q < pts.length; q++) {
              if ((pts[q][0] - x1) * dir < -2 && pts[q][1] < y1 + span * 0.4) { hook = true; break; }   // turns back near the top
              if (pts[q][1] < pts[q - 1][1] - 0.5) { hook = true; break; }                               // goes back up
            }
            if (hook) continue;
            var v = score(P) + (Math.abs(h1 - 1) + Math.abs(h2 - 1)) * 1.5 + (s1 + Math.abs(s2)) * 0.03;
            if (v < best.v) best = { v: v, P: P };
          }
        var Q = best.P;
        d = 'M' + Q[0][0] + ',' + Q[0][1] + ' C' + Q[1][0] + ',' + Q[1][1] + ' ' + Q[2][0] + ',' + Q[2][1] + ' ' + Q[3][0] + ',' + Q[3][1];
        placed.push(cubicPts(Q, 80));
      }
      // control points of the automatic curve (all modes produce one cubic)
      var nums = d.match(/-?\d+(\.\d+)?(e-?\d+)?/g).map(Number);
      var auto = { p1: [(nums[2] - x1) / em, (nums[3] - y1) / em], p2: [(nums[4] - x2) / em, (nums[5] - y2) / em], knot: null };
      var c = CUSTOM[i];
      if (c) d = customPath([x1, y1], [x2, y2], c, em);
      geom[i] = { A: [x1, y1], B: [x2, y2], auto: auto, custom: c || null };
      p.setAttribute('d', d);
      p.setAttribute('pathLength', 1); p.style.animationDelay = (1 + i * 0.12) + 's';   // 1 s pause before the first curve
      svg.appendChild(p);
    });
    window.feiceLinkGeom = { host: host, em: em, links: geom };
    document.dispatchEvent(new CustomEvent('feice:links-drawn'));
    // Tell the background when the last curve has finished drawing (redraws restart the clock).
    clearTimeout(letterLinks._t);
    letterLinks._t = setTimeout(function () {
      window.feiceLinksDone = true; document.dispatchEvent(new CustomEvent('feice:links-done'));
    }, 1000 + (L.length - 1) * 120 + 1400);
  }

  document.addEventListener('DOMContentLoaded', function () {
    letterLinks();
    if (document.fonts) document.fonts.ready.then(letterLinks);
    window.addEventListener('resize', letterLinks);
    new MutationObserver(letterLinks).observe(root, { attributes: true, attributeFilter: ['data-initials', 'data-title', 'data-tfont', 'data-lroute', 'data-sublines', 'style'] });
    if (!FINAL) buildPicker();
    trackSections();
    document.querySelectorAll('[data-stepper]').forEach(stepper);
  });
})();
