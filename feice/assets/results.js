// FEICE results section: generated from results-lab/lab.js by results-lab/build.py, do not edit here
// FEICE results lab: ideas for the "Results" section. Plain JS, no dependencies.
(function () {
  'use strict';

  // =====================================================================================
  // DATA: transcribed as is (strings keep the paper's digits; null = "−" in the paper).
  // Source for everything below: ~/Github/PhD-Thesis/sec/4_feice/chap_sec/5_experiments.tex
  // (read only). Method names follow the page (e.g. "GPT-6-Luna matcher" for the thesis'
  // "GPT-6-Luna-matcher"; the DiscoSG-parsed SPICE is "SPICE (DiscoSG)").
  // The chart costs in assets/chart.js are the same USD columns (checked one by one).
  // `sel` = row kept in the page's current "selected rows" tables (feice-drafts/index.html).
  // =====================================================================================
  var DATA = {
    // Table feice:tab:custom_set_correlation ("DCI-Ratings Results")
    // columns: caption τb, caption ρ, model τb, model ρ, H100·h, USD
    dci: {
      name: 'DCI-Ratings', src: 'thesis table feice:tab:custom_set_correlation',
      head: [['Caption level', 2], ['Model level', 2], ['Compute', 2]],
      cols: [['Kendall τ<sub>b</sub>', 'max'], ['Spearman ρ', 'max'], ['Kendall τ<sub>b</sub>', 'max'], ['Spearman ρ', 'max'], ['H100·h', 'min', 'h'], ['USD', 'min', 'usd']],
      main: 0, model: 2, axis: 'Caption-level Kendall τb', short: 'caption τb', human: null,
      groups: [
        ['classical', 'Classical metrics', [
          ['BLEU', ['0.302', '0.383', '0.422', '0.539', null, null]],
          ['CIDEr', ['0.241', '0.314', '0.067', '0.079', null, null]],
          ['METEOR', ['0.415', '0.521', '0.644', '0.818', null, null], 1],
          ['SPICE', ['0.232', '0.294', '0.333', '0.406', null, null], 1]]],
        ['judge', 'LLM / VLM-as-a-judge', [
          ['FLEUR', ['-0.006', '-0.006', '-0.067', '-0.164', '0.12', '0.29']],
          ['EXPERT', ['-0.017', '-0.018', '-0.022', '-0.018', '0.12', '0.29']],
          ['VELA (descriptiveness)', ['0.345', '0.432', '0.511', '0.697', null, null]],
          ['VELA (relevance)', ['-0.125', '-0.160', '-0.289', '-0.406', null, null]],
          ['VELA (fluency)', ['0.182', '0.230', '0.156', '0.273', null, null]],
          ['VELA (mean of 3 dims)', ['0.187', '0.242', '0.378', '0.588', '0.09', '0.22']],
          ['VDC-Score', ['0.372', '0.458', '0.867', '0.952', '0.07', '0.18'], 1],
          ['G-VEval', ['0.394', '0.489', '0.556', '0.733', null, '6.35']],
          ['LLaVA-Critic', ['0.349', '0.385', '0.644', '0.818', '1.03', '2.57']],
          ['LLaVA-OneVision', ['0.378', '0.484', '0.644', '0.806', '0.51', '1.28']],
          ['Qwen2.5-VL', ['0.384', '0.493', '0.689', '0.842', '0.41', '1.03'], 1],
          ['GPT-6-Luna (max)', ['0.408', '0.503', '0.467', '0.661', null, '1.93']],
          ['GPT-6.1-Terra (normal)', ['0.385', '0.478', '0.467', '0.661', null, '6.71']],
          ['GPT-6.1-Terra (max)', ['0.410', '0.502', '0.556', '0.697', null, '32.21'], 1]]],
        ['ext', 'SPICE extensions (DiscoSG parser)', [
          ['SPICE (DiscoSG)', ['0.218', '0.279', '0.244', '0.285', '0.04', '0.11']],
          ['BSSPICE', ['0.221', '0.281', '0.600', '0.697', '0.05', '0.12'], 1],
          ['CAPTURE', ['0.336', '0.424', '0.733', '0.879', '0.07', '0.17'], 1],
          ['GPT-6-Luna matcher', ['0.514', '0.631', '0.867', '0.952', null, '32.49'], 1],
          ['FEICE (ours)', ['0.554', '0.676', '0.911', '0.976', '0.05', '0.13'], 1, 'ours']]]]
    },
    // Table feice:tab:sota ("CapArena Results")
    // columns: accuracy (battle agreement), model τb, model ρ, H100·h, USD
    cap: {
      name: 'CapArena', src: 'thesis table feice:tab:sota',
      head: [['Caption level', 1], ['Model level', 2], ['Compute', 2]],
      cols: [['Accuracy', 'max'], ['Kendall τ<sub>b</sub>', 'max'], ['Spearman ρ', 'max'], ['H100·h', 'min', 'h'], ['USD', 'min', 'usd']],
      main: 0, model: 1, axis: 'Battle agreement accuracy', short: 'accuracy',
      human: ['Annotator agreement', '0.683'],
      groups: [
        ['classical', 'Classical metrics', [
          ['BLEU', ['0.502', '0.231', '0.231', null, null]],
          ['CIDEr', ['0.417', '-0.143', '-0.174', null, null]],
          ['METEOR', ['0.588', '0.560', '0.754', null, null], 1],
          ['SPICE', ['0.504', '0.341', '0.393', null, null]]]],
        ['judge', 'LLM / VLM-as-a-judge', [
          ['FLEUR', ['0.458', '0.297', '0.393', '0.93', '2.30']],
          ['EXPERT', ['0.523', '0.407', '0.543', '0.89', '2.22']],
          ['VELA (descriptiveness)', ['0.526', '0.407', '0.516', null, null]],
          ['VELA (relevance)', ['0.371', '-0.143', '-0.187', null, null]],
          ['VELA (fluency)', ['0.428', '0.121', '0.108', null, null]],
          ['VELA (mean of 3 dims)', ['0.443', '0.099', '0.095', '0.59', '1.48']],
          ['VDC-Score', ['0.557', '0.736', '0.890', '0.27', '0.68']],
          ['G-VEval', ['0.571', '0.824', '0.916', null, '54.65']],
          ['LLaVA-OneVision', ['0.606', '0.780', '0.936', '6.57', '16.36']],
          ['LLaVA-Critic', ['0.609', '0.736', '0.903', '8.45', '21.04']],
          ['Qwen2.5-VL', ['0.625', '0.736', '0.908', '5.33', '13.28']],
          ['GPT-4o', ['0.627', '0.846', '0.943', null, '31.12'], 1],
          ['GPT-6-Luna (max)', ['0.633', '0.780', '0.877', null, '3.88'], 1],
          ['GPT-6.1-Terra (normal)', ['0.648', '0.780', '0.881', null, '24.7']],
          ['GPT-6.1-Terra (max)', ['0.652', '0.846', '0.930', null, '60.0'], 1]]],
        ['ext', 'SPICE extensions (DiscoSG parser)', [
          ['SPICE (DiscoSG)', ['0.522', '0.473', '0.587', '0.22', '0.55']],
          ['BSSPICE', ['0.532', '0.495', '0.613', '0.23', '0.57']],
          ['CAPTURE', ['0.574', '0.560', '0.727', '0.32', '0.80'], 1],
          ['GPT-6-Luna matcher', ['0.625', '0.736', '0.894', null, '189.9'], 1],
          ['FEICE (ours)', ['0.643', '0.758', '0.912', '0.26', '0.65'], 1, 'ours']]]]
    },
    // Table feice:tab:encoder_ablation ("Encoder Ablation"): [encoder, tuned, context, DCI τb, DCI ρ, CapArena acc]
    encoder: [
      ['MiniLM', 0, 0, '0.501', '0.618', '0.613'], ['MiniLM', 1, 0, '0.526', '0.646', '0.616'], ['MiniLM', 1, 1, '0.503', '0.622', '0.617'],
      ['EG-2', 0, 0, '0.404', '0.507', '0.555'], ['EG-2', 1, 0, '0.548', '0.670', '0.628'], ['EG-2', 1, 1, '0.554', '0.676', '0.643']],
    // Table feice:tab:abl-progressive ("Encoder and Matching Ablation")
    // [embedding, matching, DCI τb, DCI ρ, CapArena accuracy]
    progressive: [
      ['MiniLM', 'BSSPICE', '0.385', '0.482', '0.606'],
      ['Ours', 'BSSPICE', '0.461', '0.572', '0.618'],
      ['Ours', 'Ours', '0.554', '0.676', '0.643']],
    // Table feice:tab:threshold_ablation ("Matching Threshold Ablation"), operating point 0.50
    threshold: { x: ['0.42', '0.46', '0.50', '0.54', '0.58'], at: 2,
      cap: ['0.621', '0.623', '0.643', '0.636', '0.629'], dci: ['0.545', '0.550', '0.554', '0.552', '0.539'] },
    // Table feice:tab:abl-gamma ("context weighting"), CapArena accuracy; operating point γ = 1.00
    gamma: { x: ['0.50', '0.75', '1.00', '1.25', '1.50'], share: ['20%', '36%', '50%', '61%', '69%'], at: 2,
      cap: ['0.623', '0.629', '0.643', '0.635', '0.636'] },
    // Table feice:tab:caparena_parser_swap ("Impact of the parser"), CapArena accuracy
    parser: { x: ['DiscoSG-Refiner', 'FACTUAL', 'SPICE parser'], rows: [
      ['SPICE', ['0.522', '0.505', '0.504']],
      ['FEICE (tuple-only encoder)', ['0.628', '0.630', '0.626']],
      ['FEICE (joint encoder)', ['0.643', '0.632', '0.633'], 'ours']] }
  };
  // Not used: ~/Github/CaptioningAP/true_metrics_test/paper_tables/dci_v2.tex and
  // caparena_matching_main.tex compare internal FEICE variants (nctx / ctx, Kimi HN) and
  // Gemini matchers; their FEICE numbers (e.g. τb 0.540 / 0.510) are other runs than the
  // thesis tables above, so they are left out of this lab.

  // =====================================================================================
  // options (one set for every section), saved
  // =====================================================================================
  var KEY = 'feice-results-lab-v1', PK = 'feice-results-picker-open';
  var DEF = { v8sel: 'custom', v8ph: 'auto', v8sticky: 'cols', v8short: 'grow', v8ann: 'full', v8hum: 'full', v8hump: 'left', v8barc: 'span', v8lvl: 'on', v8numc: 'mc', v9tabs: 'pills', v9pill: 'folder', v9close: 'on', v9arrow: 'on', v9big: 'paper', v9bigs: 'semi', v9text: 'on', v9foot: 'short', v9listl: 'label', v9footpos: 'above', v9cue: 'pulse', v9bench: 'points', v8rsn: 'full', v8lay: 'side', v8plot: 'pareto', v8note: 'off', v8ui: 'box-top', v8tip: 'soft', v8domh: 'hover', v8domtxt: 'hl', v8jui: 'combo', v8jinc: 'switch', v8jscope: 'radio', v8jtxt: 'medium', v8jlines: 'one', v8choose: 'dev', v8pst: 'card', v8tst: 'boxed', v8y0: 'tight', v8dir: 'asc', v8catin: 'paper', v8th: 'medium', v8catord: 'paper', v8fill: 'none', v8classic: 'lines', v8h: 'on', v8dec: 'off', v8pal: 'bo', v8jcol: 'shades', v8sort: 'cat', v8cols: 'cur', v8arr: 'curve', v8dom: 'shade', v8flab: 'bold', v8ylab: 'on', wfig: 'aligned', wlgd: 'caption', whead: 'plain', wlead: 'on', q1vlm: 'contrast', q1list: 'names', qlay: 'side', qview: 'figs', qjud: 'bars', qcd: '1', qcc: '4', qcs: 'plain', tdens: 'compact', tw: 'fit', tcols: 'key', tgrp: 'swatch', s1form: 'sober', s1len: 'long', s1judge: 'sentence', s1base: 'prose', p2view: 'bars', p2bench: 'side', p2judges: 'bars', p2color: 'family', p2rows: 'all', p2order: 'paper', p2conc: 'rule', p2cw: '3', rview: 'bars', rlay: 'stack', rjud: 'row', claim: '1', judges: 'ticks', hl: 'row', best: 'mark', second: 'under', scope: 'all', num: 'paper', rows: 'page', classical: 'show', others: 'grey', marks: 'bar', fade: 'on' };
  var CHOICES = [
    ['v9 · final section', [
      ['v9text', 'benchmarks & baselines text above', [['on', 'on'], ['off', 'off']]],
      ['v9bench', '… the two benchmarks as', [['points', 'two numbered points'], ['cards', 'two small cards'], ['prose', 'one paragraph']]],
      ['v9tabs', 'benchmark tabs', [['cards', 'two cards'], ['pills', 'large pill switch'], ['line', 'underlined tabs (as before)'], ['hint', 'underlined + “2 benchmarks”']]],
      ['v9pill', '… pill look', [['full', 'full width, purple'], ['sober', 'full width, sober (thin purple ring)'], ['line2', 'full width, underlined halves'], ['outline', 'full width, outlined halves'], ['purple', 'active pill filled purple'], ['folder', 'folder tabs joined to the card'], ['ring', 'purple ring around the switch'], ['plain', 'as before']]],
      ['v9cue', '… hint that there are two', [['none', 'none'], ['pulse', 'the other tab pulses once'], ['bubble', 'a bubble (as in Method)'], ['dot', 'a dot until visited']]],
      ['v9close', 'closing sentence under each tab', [['on', 'on'], ['off', 'off']]],
      ['v9arrow', '… purple → in front', [['on', 'on'], ['off', 'off']]],
      ['v9footpos', '… note position', [['above', 'under the table/plot, above the sentence'], ['below', 'at the bottom']]],
      ['v9foot', 'note under the table', [['full', 'full'], ['short', 'short'], ['minimal', 'minimal'], ['mine', 'my text (click the note to edit)'], ['off', 'off']]],
      ['v9big', 'final sentence', [['paper', 'paper conclusion'], ['list', '1) factual overlap 2) holistic preference, then the bridge'], ['duo', 'two side-by-side points + bridge'], ['two', 'two sentences, shorter'], ['one', 'one line'], ['off', 'off']]],
      ['v9listl', '… points labelled', [['label', 'with the benchmark name'], ['num', 'numbers only'], ['none', 'no label']]],
      ['v9bigs', 'final sentence look', [['serif', 'large serif'], ['plain', 'plain bold'], ['semi', 'medium weight'], ['key', 'regular, key phrase bold'], ['soft', 'regular, ink'], ['rule', 'purple rule']]]]],
    ['v8 · table + plot', [
      ['v8sel', 'rows', [['sig', 'significance test (paper)'], ['custom', 'my selection (✎ choose)'], ['page', 'page selection'], ['all', 'all methods']]],
      ['v8lay', 'layout', [['side', 'table left, plot right'], ['flip', 'plot left, table right'], ['narrow', 'table wide, plot narrow'], ['stack', 'short plot above the table'], ['tabs', 'tabs (table / plot / columns)']]],
      ['v8plot', 'plot', [['pareto', 'cost vs agreement'], ['cols', 'columns, sorted']]],
      ['v8note', 'note under the plot', [['on', 'on'], ['off', 'off']]],
      ['v8ui', 'view controls', [['box-top', 'box, top right (above the plot)'], ['box-under', 'box under the plot'], ['bar', 'bar above the table']]],
      ['v8th', 'table header', [['caps', 'small caps, one line'], ['band', 'tinted band'], ['bold', 'bold + rule'], ['semi', 'semibold + ink rule'], ['medium', 'medium + soft rule'], ['minimal', 'minimal'], ['plain', 'as before']]],
      ['v8numc', 'number alignment', [['right', 'right-aligned'], ['model', 'model level centred'], ['mc', 'model level + cost centred']]],
      ['v8lvl', 'column groups', [['off', 'off'], ['on', '“caption level · model level · cost” row']]],
      ['v8barc', 'which column the bar shows', [['none', 'nothing extra'], ['span', 'header spans value + bar'], ['tint', 'tinted caption column'], ['line', 'bar column under a shared rule']]],
      ['v8rsn', 'reasoning level (GPT judges)', [['short', 'Terra · Terra n.'], ['full', '(max) · (normal)'], ['tag', 'small tag'], ['sub', 'subscript']]],
      ['v8fill', 'space under the plot (long tables)', [['none', 'nothing'], ['cols', 'columns chart'], ['tiles', 'three key numbers'], ['keys', 'colour key per method'], ['grow', 'taller plot']]],
      ['v8sort', 'table order (default)', [['cat', 'by category'], ['score', 'by score']]],
      ['v8catin', 'within a category', [['paper', 'as the paper'], ['score', 'by score']]],
      ['v8dir', 'score direction', [['asc', 'ascending (best last)'], ['desc', 'descending (best first)']]],
      ['v8jui', 'VLM-judge control', [['combo', 'build your own (below)'], ['seg3', 'three buttons'], ['switch', 'switch + selection / all'], ['check', 'tick + selection / all'], ['slider', 'three-stop slider'], ['chips', 'three described chips']]],
      ['v8jinc', '… include as', [['switch', 'switch'], ['tick', 'tick box']]],
      ['v8jscope', '… scope as', [['tabs', 'underlined tabs'], ['seg', 'buttons'], ['radio', 'radio']]],
      ['v8jtxt', '… wording', [['short', 'short'], ['medium', 'medium'], ['long', 'long']]],
      ['v8jlines', '… lines', [['one', 'one line'], ['two', 'two lines']]],
      ['v8choose', '“choose methods” button', [['dev', 'hidden (dev link in the note)'], ['user', 'shown in the box']]],
      ['v8catord', 'category order', [['paper', 'as the paper'], ['metrics', 'metrics first, judges last']]],
      ['v8cols', 'table columns', [['cur', 'main + model τb + USD'], ['rho', '+ ρ'], ['min', 'main + USD'], ['all', 'all (paper)']]],
      ['v8h', 'H100·h column', [['off', 'off'], ['on', 'on (before USD)']]],
      ['v8dec', '“fact-level decomposition” column', [['off', 'off'], ['count', '✓ count-based scores (SPICE, matcher, FEICE)'], ['feice', '✓ FEICE and the LLM matcher only']]],
      ['v8classic', 'classical metrics on the plot', [['lines', 'dashed lines (no cost)'], ['hide', 'not shown']]]]],
    ['v8 · colours', [
      ['v8pal', 'families', [['bo', 'blue / orange'], ['ta', 'teal / amber'], ['ir', 'indigo / brick'], ['flat', 'flat (one colour per family)']]],
      ['v8jcol', 'VLM judges', [['shades', 'grey shades'], ['flat', 'one grey']]]]],
    ['v8 · plot style', [
      ['v8arr', 'comparison mark', [['curve', 'curved dashed arrow'], ['straight', 'straight arrow'], ['btop', 'bracket above the points'], ['bracket', 'bracket under the cost axis'], ['none', 'none']]],
      ['v8dom', 'FEICE’s region', [['shade', 'shaded + text'], ['shadeonly', 'shaded, text in the note'], ['outline', 'dashed outline + text'], ['gradient', 'fading from FEICE'], ['corner', 'corner at FEICE'], ['lines', 'dashed lines through FEICE'], ['none', 'none']]],
      ['v8domh', 'region shown', [['hover', 'only when hovering FEICE'], ['always', 'always']]],
      ['v8domtxt', 'region text', [['hl', 'higher cost, lower agreement'], ['both', 'more expensive, less agreement'], ['arrows', '↑ cost · ↓ agreement'], ['rel', '… than FEICE'], ['none', 'no text']]],
      ['v8tip', 'hover label', [['soft', 'white, grey outline'], ['minimal', 'text only, haloed'], ['dark', 'dark pill']]],
      ['v8flab', 'FEICE label', [['bold', 'bold “FEICE”'], ['value', '“FEICE 0.554”'], ['pill', 'pill']]],
      ['v8ylab', 'y-axis title', [['on', 'on'], ['off', 'off']]],
      ['v8y0', 'y axis', [['tight', 'fits the data'], ['zero', 'from 0 (DCI) / 0.40 (CapArena)']]],
      ['v8ph', 'plot height', [['auto', 'matches the table'], ['fixed', 'fixed']]],
      ['v8sticky', 'right column on scroll', [['cols', 'glides only for ranked columns + VLM judges'], ['off', 'scrolls with the page'], ['on', 'always glides']]],
      ['v8short', 'when the table is the shorter side', [['asis', 'leave it'], ['fit', 'shrink the plot to the table'], ['grow', 'stretch the table rows'], ['move', 'View box under the table'], ['center', 'centre the table']]],
      ['v8ann', '“× cheaper” annotation', [['full', 'as now'], ['soft', 'thin and light'], ['text', 'text by the rival, no arrow'], ['none', 'none']]],
      ['v8hum', 'annotator line (CapArena)', [['full', 'as now'], ['light', 'as now, lighter grey'], ['softann', 'lighter, “annotators 0.683”'], ['soft', 'lighter, “humans 0.683”'], ['line', 'line only (label in the note)'], ['none', 'none']]],
      ['v8hump', 'annotator label side', [['left', 'left'], ['right', 'right']]],
      ['v8pst', 'plot area', [['panel', 'soft panel'], ['ggplot', 'grey panel, white grid'], ['frame', 'thin frame'], ['card', 'raised card'], ['plain', 'plain']]],
      ['v8tst', 'table', [['plain', 'plain'], ['zebra', 'zebra rows'], ['boxed', 'boxed'], ['soft', 'soft, no rules']]]]],
    ['v6 · polished section', [
      ['wfig', 'result figure', [['aligned', 'agreement + cost, same rows'], ['bars', 'agreement only'], ['scatter', 'bars, then cost scatter']]],
      ['wlgd', 'legend', [['caption', 'in the figure caption'], ['top', 'above the figure']]],
      ['whead', 'headings', [['num', 'numbered (4.1, 4.2…)'], ['plain', 'plain']]],
      ['wlead', 'one-line lead under each heading', [['on', 'on'], ['off', 'off']]]]],
    ['v5 · Benchmarks and baselines', [
      ['q1vlm', 'VLM-judge sentence', [['contrast', 'holistic judgment, opaque score'], ['neutral', 'neutral, as the paper'], ['role', 'complement framing'], ['none', 'none']]],
      ['q1list', 'baseline names', [['names', 'named in brackets'], ['families', 'families only']]]]],
    ['v5 · result subsections', [
      ['qview', 'first view', [['figs', 'bars + cost'], ['table', 'table']]],
      ['qlay', 'bars and cost', [['side', 'side by side'], ['stack', 'cost under the bars']]],
      ['qjud', 'VLM judges in the bars', [['bars', 'ranked, grey'], ['row', 'one tick row'], ['none', 'hidden']]],
      ['qcd', 'factual overlap: closing sentence', [['1', 'both levels, 250×, 35%'], ['2', 'short'], ['3', 'paper wording']]],
      ['qcc', 'holistic preference: closing', [['4', 'paper wording (bridge in the final sentence)'], ['5', 'vs GPT-6 judges, human agreement'], ['1', 'paper wording + predicts it well'], ['2', 'shorter'], ['3', 'human agreement']]],
      ['qcs', 'closing sentences look', [['plain', 'plain'], ['italic', 'italic serif'], ['lead', 'bold first words']]]]],
    ['v5 · tables', [
      ['tdens', 'density', [['compact', 'compact'], ['dense', 'very dense'], ['roomy', 'roomy (as before)']]],
      ['tw', 'width', [['fit', 'fits its content'], ['full', 'full width']]],
      ['tcols', 'columns', [['key', 'key columns'], ['main', 'caption level + USD'], ['all', 'all (paper)']]],
      ['tgrp', 'families shown by', [['swatch', 'colour swatch per row'], ['rows', 'group header rows']]]]],
    ['v4 · setup (P1)', [
      ['s1form', 'form', [['sober', 'sober text'], ['inline', 'one paragraph'], ['cards', 'two cards'], ['grid', 'side-by-side table'], ['list', 'definition list']]],
      ['s1len', 'length', [['long', 'full'], ['short', 'short']]],
      ['s1judge', 'VLM judges introduced', [['sentence', 'one sentence with the baselines'], ['aside', 'own paragraph (why they differ)'], ['note', 'small note'], ['none', 'not mentioned']]],
      ['s1base', 'baselines shown as', [['prose', 'prose'], ['chips', 'coloured chips by family']]]]],
    ['v4 · main results (P2)', [
      ['p2view', 'first view', [['bars', 'bars'], ['table', 'table']]],
      ['p2bench', 'benchmarks', [['side', 'side by side'], ['stack', 'stacked'], ['tabs', 'one at a time']]],
      ['p2judges', 'VLM judges in the bars', [['bars', 'ranked with the rest, grey'], ['row', 'one grey tick row'], ['none', 'not shown']]],
      ['p2color', 'colours', [['family', 'classical + SPICE ext. in colour, judges grey'], ['ext', 'SPICE ext. in colour only'], ['mono', 'all grey but FEICE']]],
      ['p2rows', 'rows', [['sel', 'selection'], ['all', 'all (paper)']]],
      ['p2order', 'table group order', [['paper', 'as the paper'], ['metrics', 'metrics first, judges last']]],
      ['p2conc', 'conclusion sentence', [['band', 'lavender band'], ['quote', 'large serif'], ['rule', 'purple rule'], ['plain', 'plain bold']]],
      ['p2cw', 'conclusion wording', [['1', 'best / competes'], ['2', 'by far / fraction of cost'], ['3', 'predicts it well'], ['4', 'short']]]]],
    ['v3 · draft Results section', [
      ['rview', 'main results: first view', [['bars', 'bars'], ['table', 'table'], ['cost', 'cost vs agreement']]],
      ['rlay', 'main results: layout', [['switch', 'one view, switch'], ['stack', 'bars, then cost below']]],
      ['rjud', 'VLM judges in the bars', [['row', 'grey row under the metrics'], ['none', 'not shown']]]]],
    ['v2 · articulation', [
      ['claim', 'headline wording (section 1)', [['1', 'best / competitive'], ['2', 'built for / predicts'], ['3', 'question first'], ['4', 'metric, not judge']]],
      ['judges', 'VLM judges beside the metrics (section 3)', [['ticks', 'one grey tick each'], ['best', 'best judge only'], ['none', 'not shown']]]]],
    ['FEICE and best values', [
      ['hl', 'FEICE row', [['row', 'lavender row + bar'], ['bar', 'purple bar only'], ['bold', 'bold only']]],
      ['best', 'best in column', [['mark', 'bold + ▲'], ['bold', 'bold'], ['none', 'none']]],
      ['second', 'second best', [['under', 'underlined'], ['none', 'none']]],
      ['scope', 'best among', [['all', 'all rows'], ['group', 'each group (as the paper)']]]]],
    ['Rows', [
      ['rows', 'baselines', [['page', 'selection (page)'], ['full', 'all (paper)']]],
      ['classical', 'classical metrics', [['show', 'shown'], ['hide', 'hidden']]]]],
    ['Look', [
      ['num', 'numbers', [['paper', '0.554'], ['nolead', '.554'], ['pct', '55.4 (×100)']]],
      ['others', 'other methods', [['grey', 'all grey'], ['tan', 'SPICE extensions tan']]],
      ['marks', 'ranking marks', [['bar', 'bars'], ['dot', 'dots']]],
      ['fade', 'sections fade in', [['on', 'on'], ['off', 'off']]]]]
  ];
  var O = Object.assign({}, DEF, { v8choose: 'none' });   // the page: the picked options, no selection editing
  function save() { try { localStorage.setItem(KEY, JSON.stringify(O)); } catch (e) {} }
  function applyAttrs() { Object.keys(DEF).forEach(function (k) { /* the page: no data-rl-* on <html> */ }); }

  // =====================================================================================
  // helpers
  // =====================================================================================
  var NS = 'http://www.w3.org/2000/svg';
  function svgEl(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function num(s) { return s == null ? null : parseFloat(s); }
  // a correlation / accuracy string in the picked format (digits never re-rounded)
  function fr(s) {
    if (s == null) return '–';
    var neg = s[0] === '-', a = neg ? s.slice(1) : s, out;
    if (O.num === 'pct') { var dec = (a.split('.')[1] || '').length; out = (parseFloat(a) * 100).toFixed(Math.max(0, dec - 2)); }
    else if (O.num === 'nolead') out = a.replace(/^0\./, '.');
    else out = a;
    return (neg ? '−' : '') + out;
  }
  function fcol(s, kind) { return s == null ? '–' : (kind ? s : fr(s)); }
  function isOurs(r) { return r[3] === 'ours'; }
  // rows shown under the current options, kept in their groups
  // `all`: charts always show every metric (the "baselines" option only trims the tables)
  function groups(b, all) {
    return DATA[b].groups.filter(function (g) { return !(g[0] === 'classical' && O.classical === 'hide'); })
      .map(function (g) { return [g[0], g[1], g[2].filter(function (r) { return all || O.rows === 'full' || r[2]; })]; })
      .filter(function (g) { return g[2].length; });
  }
  function rows(b, all) { var out = []; groups(b, all).forEach(function (g) { g[2].forEach(function (r) { out.push({ n: r[0], v: r[1], g: g[0], ours: isOurs(r) }); }); }); return out; }
  // best / second best per column ("rank" 1 or 2), over all shown rows or within each group
  function ranks(b) {
    var d = DATA[b], gs = groups(b), R = {};
    d.cols.forEach(function (c, ci) {
      var pools = O.scope === 'group' ? gs.map(function (g) { return g[2]; }) : [[].concat.apply([], gs.map(function (g) { return g[2]; }))];
      pools.forEach(function (pool) {
        var vals = pool.map(function (r) { return num(r[1][ci]); }).filter(function (v) { return v != null; });
        var uniq = vals.filter(function (v, i) { return vals.indexOf(v) === i; }).sort(function (x, y) { return c[1] === 'max' ? y - x : x - y; });
        pool.forEach(function (r) { var v = num(r[1][ci]); if (v == null) return; var k = uniq.indexOf(v); if (k === 0) R[r[0] + '|' + ci] = 1; else if (k === 1 && uniq.length > 2) R[r[0] + '|' + ci] = 2; });
      });
    });
    return R;
  }
  function cell(s, rank, kind) {
    var cls = rank === 1 ? 'rl-best' : rank === 2 ? 'rl-second' : '';
    return '<td' + (cls ? ' class="' + cls + '"' : '') + '>' + fcol(s, kind) + (rank === 1 ? '<i class="rl-mk" aria-label="best">▲</i>' : '') + '</td>';
  }
  function tabs(cur, cls) {
    return '<div class="rl-tabs ' + (cls || '') + '" role="tablist">' + ['dci', 'cap'].map(function (b) { return '<button type="button" data-b="' + b + '" aria-selected="' + (b === cur) + '">' + DATA[b].name + '</button>'; }).join('') + '</div>';
  }
  function wireTabs(host, state, redraw) {
    host.addEventListener('click', function (e) { var t = e.target.closest('.rl-tabs button'); if (!t || !host.contains(t)) return; state.b = t.dataset.b; redraw(); });
  }
  function tipFor(host) { var t = document.createElement('div'); t.className = 'rl-tip'; host.appendChild(t); return t; }
  function showTip(tip, host, x, y, html) {
    tip.innerHTML = html; tip.classList.add('on');
    var w = tip.offsetWidth, W = host.clientWidth;
    tip.style.left = Math.max(0, Math.min(x + 14, W - w)) + 'px'; tip.style.top = (y - 10) + 'px';
  }
  var LBL = { r: [11, 4, 'start'], l: [-11, 4, 'end'], t: [0, -11, 'middle'], b: [0, 18, 'middle'], br: [4, 21, 'start'] };   // label offsets
  function cls(r) { return r.ours ? 'rl-ours' : 'rl-' + r.g; }

  // =====================================================================================
  // A · sober table
  // =====================================================================================
  function A(host, embed) {
    var st = { b: 'dci' };
    function draw() {
      var d = DATA[st.b], R = ranks(st.b), nc = d.cols.length + 1;
      var h = tabs(st.b) + '<div class="rl-tscroll"><table class="rl-table"><thead><tr><th rowspan="2" class="rl-th-m">Metric</th>' +
        d.head.map(function (x) { return '<th colspan="' + x[1] + '" class="rl-th-g">' + x[0] + '</th>'; }).join('') + '</tr><tr>' +
        d.cols.map(function (c, i) { return '<th class="' + (i === d.main ? 'rl-th-main' : '') + (c[2] ? ' rl-th-cost' : '') + '">' + c[0] + '</th>'; }).join('') + '</tr></thead><tbody>';
      if (d.human) h += '<tr class="rl-human"><td>' + d.human[0] + '</td><td>' + fr(d.human[1]) + '</td>' + d.cols.slice(1).map(function () { return '<td>–</td>'; }).join('') + '</tr>';
      (embed ? groups(st.b).slice().sort(function (x, y) { var o = { classical: 0, ext: 1, judge: 2 }; return o[x[0]] - o[y[0]]; }).map(function (g) { return g[0] === 'judge' ? [g[0], 'VLM-as-a-judge (for reference)', g[2]] : g; }) : groups(st.b)).forEach(function (g) {
        h += '<tr class="rl-grp"><td colspan="' + nc + '">' + g[1] + '</td></tr>';
        g[2].forEach(function (r) {
          h += '<tr' + (isOurs(r) ? ' class="rl-oursrow"' : '') + '><td>' + r[0] + '</td>' + r[1].map(function (v, ci) { return cell(v, R[r[0] + '|' + ci], d.cols[ci][2]); }).join('') + '</tr>';
        });
      });
      h += '</tbody></table></div><p class="rl-note">' + (st.b === 'dci' ? 'Rank correlation with human per-caption ratings (caption level) and with the human ranking of the captioning models (model level).' : 'Battle agreement with human pairwise preferences (caption level) and correlation with the human system ranking (model level).') +
        ' Compute: H100 GPU-hours at $2.49/H100·h, or provider list price for API-only metrics. ' + (O.rows === 'page' ? 'Selected rows; the full table is in the paper.' : '') + '</p>';
      host.innerHTML = h;
    }
    wireTabs(host, st, draw); return draw;
  }

  // =====================================================================================
  // B · agreement vs cost scatter (log x)
  // =====================================================================================
  // direct labels: [name, side] (side r / l / t / b); collisions checked on the screenshots
  var B_LABELS = {
    dci: [['FEICE (ours)', 'r'], ['GPT-6-Luna matcher', 'l'], ['GPT-6.1-Terra (max)', 'b'], ['CAPTURE', 'l'], ['BSSPICE', 'b'], ['Qwen2.5-VL', 't']],
    cap: [['FEICE (ours)', 'b'], ['GPT-6.1-Terra (max)', 't'], ['GPT-6-Luna (max)', 't'], ['CAPTURE', 'r'], ['GPT-6-Luna matcher', 'b'], ['Qwen2.5-VL', 'l']]
  };
  function B(host, fixed) {
    var st = { b: fixed || 'dci' };
    host.innerHTML = fixed ? '<div class="rl-plot"></div>' : '<div class="rl-bar">' + tabs('dci') + '<div class="rl-legend"><span><i class="rl-lg rl-ours"></i>FEICE</span><span><i class="rl-lg rl-ext"></i>SPICE extensions</span><span><i class="rl-lg rl-judge"></i>LLM / VLM judges</span></div></div><div class="rl-plot"></div>';
    var plot = host.querySelector('.rl-plot');
    function draw() {
      host.querySelectorAll('.rl-tabs button').forEach(function (t) { t.setAttribute('aria-selected', t.dataset.b === st.b); });
      var d = DATA[st.b], pts = rows(st.b, 1).filter(function (r) { return r.v[d.cols.length - 1] != null; });
      plot.innerHTML = '';
      var W = plot.clientWidth || 900, H = fixed ? Math.round(Math.max(300, Math.min(400, W * 0.72))) : Math.round(Math.max(320, Math.min(440, W * 0.48))), m = { l: 58, r: 24, t: 18, b: 48 };
      var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', height: H, class: 'rl-svg', role: 'img', 'aria-label': d.axis + ' against cost' }, plot);
      var ys = pts.map(function (r) { return num(r.v[d.main]); }).concat(d.human ? [num(d.human[1])] : []);
      var lo = st.b === 'dci' ? -0.05 : 0.42, hi = st.b === 'dci' ? 0.62 : 0.70, ticks = st.b === 'dci' ? [0, 0.2, 0.4, 0.6] : [0.45, 0.5, 0.55, 0.6, 0.65, 0.7];
      lo = Math.min(lo, Math.min.apply(null, ys) - 0.02);
      var x0 = Math.log10(0.08), x1 = Math.log10(250);
      function X(v) { return m.l + (Math.log10(v) - x0) / (x1 - x0) * (W - m.l - m.r); }
      function Y(v) { return H - m.b - (v - lo) / (hi - lo) * (H - m.t - m.b); }
      ticks.forEach(function (t) {
        svgEl('line', { x1: m.l, x2: W - m.r, y1: Y(t), y2: Y(t), class: 'rl-grid' }, svg);
        svgEl('text', { x: m.l - 8, y: Y(t) + 4, class: 'rl-tick', 'text-anchor': 'end' }, svg).textContent = fr(t.toFixed(st.b === 'dci' ? 1 : 2) === '0.0' ? '0' : t.toFixed(st.b === 'dci' ? 1 : 2));
      });
      [0.1, 1, 10, 100].forEach(function (t) { svgEl('text', { x: X(t), y: H - m.b + 18, class: 'rl-tick', 'text-anchor': 'middle' }, svg).textContent = '$' + t; });
      svgEl('text', { x: (m.l + W - m.r) / 2, y: H - 8, class: 'rl-axis', 'text-anchor': 'middle' }, svg).textContent = 'Evaluation cost on the benchmark (USD, log scale) →';
      var yc = m.t + (H - m.t - m.b) / 2;
      svgEl('text', { x: 14, y: yc, class: 'rl-axis', 'text-anchor': 'middle', transform: 'rotate(-90 14 ' + yc + ')' }, svg).textContent = d.axis + ' →';
      if (d.human) {
        svgEl('line', { x1: m.l, x2: W - m.r, y1: Y(num(d.human[1])), y2: Y(num(d.human[1])), class: 'rl-hline' }, svg);
        svgEl('text', { x: W - m.r - 4, y: Y(num(d.human[1])) - 6, class: 'rl-hlab', 'text-anchor': 'end' }, svg).textContent = 'annotator agreement ' + fr(d.human[1]);
      }
      var tip = tipFor(plot), lab = {};
      B_LABELS[st.b].forEach(function (l) { lab[l[0]] = l[1]; });
      pts.sort(function (a, b) { return a.ours - b.ours; }).forEach(function (r) {
        var cx = X(num(r.v[d.cols.length - 1])), cy = Y(num(r.v[d.main]));
        var g = svgEl('g', { class: 'rl-pt ' + cls(r), tabindex: 0 }, svg);
        svgEl('circle', { cx: cx, cy: cy, r: 13, class: 'rl-hit' }, g);
        svgEl('circle', { cx: cx, cy: cy, r: r.ours ? 7 : 5, class: 'rl-dot' }, g);
        var side = lab[r.n];
        if (side) {
          var o = LBL[side];
          svgEl('text', { x: cx + o[0], y: cy + o[1], 'text-anchor': o[2], class: 'rl-lab' + (r.ours ? ' rl-lab-o' : '') }, g).textContent = r.n;
        }
        function on() {
          showTip(tip, plot, cx * plot.clientWidth / W, cy, '<b>' + esc(r.n) + '</b>' + (r.ours ? '' : '<span>' + { judge: 'LLM / VLM judge', ext: 'SPICE extension' }[r.g] + '</span>') + '<div>' + d.short + ' <b>' + fr(r.v[d.main]) + '</b></div><div>cost <b>$' + r.v[d.cols.length - 1] + '</b></div>');
          g.classList.add('on');
        }
        function off() { tip.classList.remove('on'); g.classList.remove('on'); }
        g.addEventListener('mouseenter', on); g.addEventListener('focus', on); g.addEventListener('mouseleave', off); g.addEventListener('blur', off);
      });
    }
    wireTabs(host, st, draw); return draw;
  }

  // =====================================================================================
  // C · headline tiles + compact table across both benchmarks
  // =====================================================================================
  function get(b, name) { var out = null; DATA[b].groups.forEach(function (g) { g[2].forEach(function (r) { if (r[0] === name) out = r[1]; }); }); return out; }
  function C(host) {
    function draw() {
      var F = 'FEICE (ours)', fd = get('dci', F), fc = get('cap', F);
      // cost ratio computed from the USD columns (the thesis text quotes "nearly 250×")
      var ratio = Math.round(num(get('dci', 'GPT-6-Luna matcher')[5]) / num(fd[5]));
      var tiles = [
        [fr(fd[0]), 'DCI-Ratings · caption τ<sub>b</sub>', 'best of all metrics; next is the GPT-6-Luna matcher at ' + fr(get('dci', 'GPT-6-Luna matcher')[0])],
        [fr(fd[2]), 'DCI-Ratings · model τ<sub>b</sub>', 'best at the model level too; VDC-Score and the LLM matcher reach ' + fr(get('dci', 'VDC-Score')[2])],
        [fr(fc[0]), 'CapArena · accuracy', 'annotators agree at ' + fr(DATA.cap.human[1]) + '; only GPT-6.1-Terra scores higher (' + fr(get('cap', 'GPT-6.1-Terra (max)')[0]) + ')'],
        ['$' + fd[5], 'DCI-Ratings · cost', 'against $' + get('dci', 'GPT-6-Luna matcher')[5] + ' for the LLM matcher, ≈' + ratio + '× more']];
      var list = ['METEOR', 'VDC-Score', 'Qwen2.5-VL', 'GPT-4o', 'GPT-6.1-Terra (max)', 'CAPTURE', 'GPT-6-Luna matcher', F];
      if (O.classical === 'hide') list = list.slice(1);
      var colsC = [['dci', 0, 'caption τ<sub>b</sub>'], ['dci', 2, 'model τ<sub>b</sub>'], ['dci', 5, 'USD', 1], ['cap', 0, 'accuracy'], ['cap', 1, 'model τ<sub>b</sub>'], ['cap', 4, 'USD', 1]];
      // best / second per column over these rows
      var R = {};
      colsC.forEach(function (c, ci) {
        var vals = list.map(function (n) { var v = get(c[0], n); return v ? num(v[c[1]]) : null; }).filter(function (v) { return v != null; });
        var u = vals.filter(function (v, i) { return vals.indexOf(v) === i; }).sort(function (x, y) { return c[3] ? x - y : y - x; });
        list.forEach(function (n) { var v = get(c[0], n); v = v ? num(v[c[1]]) : null; if (v == null) return; var k = u.indexOf(v); if (k === 0) R[n + '|' + ci] = 1; else if (k === 1) R[n + '|' + ci] = 2; });
      });
      host.innerHTML = '<div class="rl-tiles">' + tiles.map(function (t, i) { return '<div class="rl-tile' + (i === 3 ? ' rl-tile-cost' : '') + '"><b>' + t[0] + '</b><small>' + t[1] + '</small><span>' + t[2] + '</span></div>'; }).join('') + '</div>' +
        '<div class="rl-tscroll"><table class="rl-table rl-compact"><thead><tr><th rowspan="2" class="rl-th-m">Metric</th><th colspan="3" class="rl-th-g">DCI-Ratings</th><th colspan="3" class="rl-th-g">CapArena</th></tr><tr>' +
        colsC.map(function (c, i) { return '<th class="' + (c[3] ? 'rl-th-cost' : '') + (i === 3 ? ' rl-sep' : '') + '">' + c[2] + '</th>'; }).join('') + '</tr></thead><tbody>' +
        list.map(function (n) {
          return '<tr' + (n === F ? ' class="rl-oursrow"' : '') + '><td>' + n + '</td>' + colsC.map(function (c, ci) {
            var v = get(c[0], n), s = v ? v[c[1]] : null, rk = R[n + '|' + ci];
            return '<td class="' + (rk === 1 ? 'rl-best' : rk === 2 ? 'rl-second' : '') + (ci === 3 ? ' rl-sep' : '') + '">' + fcol(s, c[3]) + (rk === 1 ? '<i class="rl-mk">▲</i>' : '') + '</td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody></table></div><p class="rl-note">One strong row per family. “–”: not reported (no listed cost; GPT-4o has no DCI-Ratings row in the paper). The cost ratio is computed from the two USD values.</p>';
    }
    return draw;
  }

  // =====================================================================================
  // D · ranking per benchmark
  // =====================================================================================
  function D(host) {
    var st = { b: 'dci' };
    function draw() {
      var d = DATA[st.b], rs = rows(st.b, 1).slice().sort(function (a, b) { return num(b.v[d.main]) - num(a.v[d.main]); });
      var vals = rs.map(function (r) { return num(r.v[d.main]); }).concat(d.human ? [num(d.human[1])] : []);
      var dots = O.marks === 'dot';
      var lo = dots ? Math.floor((Math.min.apply(null, vals) - 0.02) * 20) / 20 : Math.min(0, Math.min.apply(null, vals));
      var hi = st.b === 'dci' ? 0.6 : 0.7;
      var step = st.b === 'dci' ? 0.1 : (dots ? 0.05 : 0.1), ticks = [];
      for (var t = Math.ceil(lo / step - 1e-9) * step; t <= hi + 1e-9; t += step) ticks.push(+t.toFixed(2));
      if (lo < ticks[0] - 1e-9 && !dots) lo = Math.min(lo, ticks[0] - step);
      function P(v) { return (v - lo) / (hi - lo) * 100; }
      var h = '<div class="rl-bar">' + tabs(st.b) + '<div class="rl-legend"><span><i class="rl-lg rl-ours"></i>FEICE</span><span><i class="rl-lg rl-ext"></i>SPICE extensions</span><span><i class="rl-lg rl-judge"></i>LLM / VLM judges</span>' + (O.classical === 'hide' ? '' : '<span><i class="rl-lg rl-classical"></i>classical</span>') + '</div></div><div class="rl-rank' + (dots ? ' rl-rank-dot' : '') + '">';
      h += '<div class="rl-rk-axis"><span></span><div class="rl-rk-track">' + ticks.map(function (t) { return '<i style="left:' + P(t) + '%"><em>' + fr(t === 0 ? '0' : t.toFixed(dots && st.b === 'cap' ? 2 : 1)) + '</em></i>'; }).join('') +
        (d.human ? '<b class="rl-rk-human" style="left:' + P(num(d.human[1])) + '%"><em>annotators ' + fr(d.human[1]) + '</em></b>' : '') + '</div><span></span></div>';
      rs.forEach(function (r) {
        var v = num(r.v[d.main]), z = P(Math.max(lo, 0)), p = P(v);
        var mark = dots ? '<i class="rl-rk-stem" style="left:0; width:' + p + '%"></i><i class="rl-rk-dot" style="left:' + p + '%"></i>'
          : '<i class="rl-rk-bar" style="left:' + Math.min(z, p) + '%; width:' + Math.abs(p - z) + '%"></i>';
        h += '<div class="rl-rk-row ' + cls(r) + '"><span class="rl-rk-n">' + r.n + '</span><div class="rl-rk-track">' + ticks.map(function (t) { return '<u style="left:' + P(t) + '%"></u>'; }).join('') +
          (d.human ? '<u class="rl-rk-hl" style="left:' + P(num(d.human[1])) + '%"></u>' : '') + mark + '</div><span class="rl-rk-v">' + fr(r.v[d.main]) + '</span></div>';
      });
      h += '</div><p class="rl-note">' + d.name + ' · ' + d.axis + (dots ? '; the axis is zoomed (does not start at zero).' : '.') + '</p>';
      host.innerHTML = h;
    }
    wireTabs(host, st, draw); return draw;
  }

  // =====================================================================================
  // E · where the gain comes from (encoder & matching ablation)
  // =====================================================================================
  function E(host) {
    function draw() {
      var p = DATA.progressive, steps = ['MiniLM + BSSPICE matching', 'our encoder + BSSPICE matching', 'our encoder + our matching = FEICE'];
      function diff(a, b) { var x = (num(b) - num(a)); return (x >= 0 ? '+' : '−') + fr(Math.abs(x).toFixed(3)); }   // computed
      var cols = [[2, 'DCI-Ratings · caption τ<sub>b</sub>', 0, 0.6], [4, 'CapArena · accuracy', 0, 0.7]];
      var h = '<div class="rl-ladder">';
      p.forEach(function (r, i) {
        h += (i ? '<div class="rl-ld-arrow"><span>' + (i === 1 ? 'swap the encoder' : 'swap the matching') + '</span></div>' : '') +
          '<div class="rl-ld-step' + (i === 2 ? ' rl-ld-ours' : '') + '"><div class="rl-ld-h"><small>' + (i ? 'step ' + i : 'start') + '</small><b>' + steps[i] + '</b></div>' +
          cols.map(function (c) {
            return '<div class="rl-ld-m"><small>' + c[1] + '</small><div class="rl-ld-val"><b>' + fr(r[c[0]]) + '</b>' + (i ? '<em>' + diff(p[i - 1][c[0]], r[c[0]]) + '</em>' : '') + '</div>' +
              '<div class="rl-ld-bar"><i style="width:' + (num(r[c[0]]) / c[3] * 100) + '%"></i></div></div>';
          }).join('') + '</div>';
      });
      h += '</div><p class="rl-note">Thesis table “Encoder and Matching Ablation”; differences computed. All three rows use FEICE’s scoring, so the start is not the BSSPICE row of the main table. The encoder alone already helps inside BSSPICE; the one-to-one matching gives the larger step. Bars start at zero (scale 0–0.6 and 0–0.7).</p>';
      host.innerHTML = h;
    }
    return draw;
  }

  // =====================================================================================
  // F · caption level vs model level (linear scatter)
  // =====================================================================================
  var F_LABELS = {
    dci: [['FEICE (ours)', 'l'], ['VDC-Score', 'l'], ['GPT-6-Luna matcher', 'b'], ['METEOR', 'r'], ['GPT-6.1-Terra (max)', 'r'], ['CAPTURE', 'l']],
    cap: [['FEICE (ours)', 'br'], ['GPT-4o', 't'], ['METEOR', 'r'], ['CAPTURE', 'l'], ['VDC-Score', 'l']]
  };
  function Fsec(host) {
    var st = { b: 'dci' };
    host.innerHTML = '<div class="rl-bar">' + tabs('dci') + '<div class="rl-legend"><span><i class="rl-lg rl-ours"></i>FEICE</span><span><i class="rl-lg rl-ext"></i>SPICE extensions</span><span><i class="rl-lg rl-judge"></i>LLM / VLM judges</span><span><i class="rl-lg rl-classical"></i>classical</span></div></div><div class="rl-plot"></div>';
    var plot = host.querySelector('.rl-plot');
    function draw() {
      host.querySelectorAll('.rl-tabs button').forEach(function (t) { t.setAttribute('aria-selected', t.dataset.b === st.b); });
      var d = DATA[st.b], pts = rows(st.b, 1);
      plot.innerHTML = '';
      var W = plot.clientWidth || 900, H = Math.round(Math.max(320, Math.min(420, W * 0.45))), m = { l: 58, r: 24, t: 18, b: 48 };
      var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', height: H, class: 'rl-svg', role: 'img', 'aria-label': 'caption level against model level' }, plot);
      var xs = pts.map(function (r) { return num(r.v[d.main]); }), ys = pts.map(function (r) { return num(r.v[d.model]); });
      var xlo = Math.floor((Math.min.apply(null, xs) - 0.02) * 10) / 10, xhi = Math.ceil((Math.max.apply(null, xs) + 0.02) * 10) / 10;
      var ylo = Math.floor((Math.min.apply(null, ys) - 0.04) * 5) / 5, yhi = 1;
      function X(v) { return m.l + (v - xlo) / (xhi - xlo) * (W - m.l - m.r); }
      function Y(v) { return H - m.b - (v - ylo) / (yhi - ylo) * (H - m.t - m.b); }
      for (var t = ylo; t <= yhi + 1e-9; t += 0.2) { var tt = +t.toFixed(1); svgEl('line', { x1: m.l, x2: W - m.r, y1: Y(tt), y2: Y(tt), class: 'rl-grid' }, svg); svgEl('text', { x: m.l - 8, y: Y(tt) + 4, class: 'rl-tick', 'text-anchor': 'end' }, svg).textContent = fr(tt === 0 ? '0' : tt.toFixed(1)); }
      var xstep = 0.1;
      for (var u = xlo; u <= xhi + 1e-9; u += xstep) { var uu = +u.toFixed(1); svgEl('line', { x1: X(uu), x2: X(uu), y1: m.t, y2: H - m.b, class: 'rl-grid rl-grid-v' }, svg); svgEl('text', { x: X(uu), y: H - m.b + 18, class: 'rl-tick', 'text-anchor': 'middle' }, svg).textContent = fr(uu === 0 ? '0' : uu.toFixed(1)); }
      svgEl('text', { x: (m.l + W - m.r) / 2, y: H - 8, class: 'rl-axis', 'text-anchor': 'middle' }, svg).textContent = (st.b === 'dci' ? 'Caption-level Kendall τb' : 'Caption-level battle accuracy') + ' →';
      var yc = m.t + (H - m.t - m.b) / 2;
      svgEl('text', { x: 14, y: yc, class: 'rl-axis', 'text-anchor': 'middle', transform: 'rotate(-90 14 ' + yc + ')' }, svg).textContent = 'Model-level Kendall τb →';
      var tip = tipFor(plot), lab = {};
      F_LABELS[st.b].forEach(function (l) { lab[l[0]] = l[1]; });
      pts.sort(function (a, b) { return a.ours - b.ours; }).forEach(function (r) {
        var cx = X(num(r.v[d.main])), cy = Y(num(r.v[d.model]));
        var g = svgEl('g', { class: 'rl-pt ' + cls(r), tabindex: 0 }, svg);
        svgEl('circle', { cx: cx, cy: cy, r: 13, class: 'rl-hit' }, g);
        svgEl('circle', { cx: cx, cy: cy, r: r.ours ? 7 : 5, class: 'rl-dot' }, g);
        var side = lab[r.n];
        if (side) { var o = LBL[side]; svgEl('text', { x: cx + o[0], y: cy + o[1], 'text-anchor': o[2], class: 'rl-lab' + (r.ours ? ' rl-lab-o' : '') }, g).textContent = r.n; }
        function on() { showTip(tip, plot, cx * plot.clientWidth / W, cy, '<b>' + esc(r.n) + '</b><div>' + d.short + ' <b>' + fr(r.v[d.main]) + '</b></div><div>model τb <b>' + fr(r.v[d.model]) + '</b></div>'); g.classList.add('on'); }
        function off() { tip.classList.remove('on'); g.classList.remove('on'); }
        g.addEventListener('mouseenter', on); g.addEventListener('focus', on); g.addEventListener('mouseleave', off); g.addEventListener('blur', off);
      });
    }
    wireTabs(host, st, draw); return draw;
  }

  // =====================================================================================
  // G · robustness: three small charts
  // =====================================================================================
  function mini(series, xl, at, lo, hi, opts) {
    var W = 300, H = 150, m = { l: 40, r: 12, t: 14, b: 30 }, n = xl.length;
    function X(i) { return m.l + i / (n - 1) * (W - m.l - m.r); }
    function Y(v) { return H - m.b - (v - lo) / (hi - lo) * (H - m.t - m.b); }
    var s = '<svg class="rl-mini" viewBox="0 0 ' + W + ' ' + H + '" role="img">';
    opts.ticks.forEach(function (t) { s += '<line class="rl-grid" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t) + '" y2="' + Y(t) + '"/><text class="rl-tick" x="' + (m.l - 6) + '" y="' + (Y(t) + 4) + '" text-anchor="end">' + fr(t.toFixed(2)) + '</text>'; });
    xl.forEach(function (x, i) { s += '<text class="rl-tick' + (i === at ? ' rl-tick-at' : '') + '" x="' + X(i) + '" y="' + (H - m.b + 17) + '" text-anchor="middle">' + x + '</text>'; });
    if (at != null) s += '<line class="rl-at" x1="' + X(at) + '" x2="' + X(at) + '" y1="' + m.t + '" y2="' + (H - m.b) + '"/>';
    series.forEach(function (se) {
      s += '<g class="rl-ser ' + se[2] + '"><path d="' + se[1].map(function (v, i) { return (i ? 'L' : 'M') + X(i) + ' ' + Y(num(v)); }).join(' ') + '"/>' +
        se[1].map(function (v, i) { return '<circle cx="' + X(i) + '" cy="' + Y(num(v)) + '" r="' + (i === at ? 4.5 : 3) + '"><title>' + se[0] + ': ' + fr(v) + '</title></circle>'; }).join('') +
        (series.length > 1 ? '<text class="rl-ser-l" x="' + X(0) + '" y="' + (Y(num(se[1][0])) - 9) + '" text-anchor="start">' + se[0] + '</text>' : '') + '</g>';
    });
    return s + '</svg>';
  }
  function G(host) {
    function draw() {
      var th = DATA.threshold, ga = DATA.gamma, pa = DATA.parser;
      var c1 = mini([['DCI-Ratings τb', th.dci, 'rl-s-a'], ['CapArena acc.', th.cap, 'rl-s-b']], th.x, th.at, 0.52, 0.66, { ticks: [0.54, 0.58, 0.62, 0.66] });
      var c2 = mini([['CapArena acc.', ga.cap, 'rl-s-b']], ga.x, ga.at, 0.615, 0.65, { ticks: [0.62, 0.63, 0.64, 0.65] });
      // parser: grouped dots per parser (SPICE grey, FEICE variants purple)
      var W = 300, H = 150, m = { l: 40, r: 12, t: 14, b: 30 }, lo = 0.49, hi = 0.66;
      function Y(v) { return H - m.b - (v - lo) / (hi - lo) * (H - m.t - m.b); }
      function X(i) { return m.l + (i + 0.5) / 3 * (W - m.l - m.r); }
      var c3 = '<svg class="rl-mini" viewBox="0 0 ' + W + ' ' + H + '" role="img">';
      [0.5, 0.55, 0.6, 0.65].forEach(function (t) { c3 += '<line class="rl-grid" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t) + '" y2="' + Y(t) + '"/><text class="rl-tick" x="' + (m.l - 6) + '" y="' + (Y(t) + 4) + '" text-anchor="end">' + fr(t.toFixed(2)) + '</text>'; });
      pa.x.forEach(function (x, i) { c3 += '<text class="rl-tick" x="' + X(i) + '" y="' + (H - m.b + 17) + '" text-anchor="middle">' + x + '</text>'; });
      pa.rows.forEach(function (r, k) {
        var c = k === 0 ? 'rl-p-spice' : k === 1 ? 'rl-p-tuple' : 'rl-p-ours';
        r[1].forEach(function (v, i) { c3 += '<circle class="' + c + '" cx="' + (X(i) + (k - 1) * 14) + '" cy="' + Y(num(v)) + '" r="4"><title>' + r[0] + ' · ' + pa.x[i] + ': ' + fr(v) + '</title></circle>'; });
      });
      c3 += '</svg>';
      host.innerHTML = '<div class="rl-minis">' +
        '<figure><figcaption><b>Matching threshold δ</b><span>caption level, both benchmarks</span></figcaption>' + c1 + '</figure>' +
        '<figure><figcaption><b>Context weight γ</b><span>CapArena accuracy; γ = 1 is an equal share</span></figcaption>' + c2 + '</figure>' +
        '<figure><figcaption><b>Parser</b><span>CapArena accuracy</span></figcaption>' + c3 +
        '<div class="rl-mini-lg"><span><i class="rl-p-spice"></i>SPICE</span><span><i class="rl-p-tuple"></i>FEICE, tuple-only</span><span><i class="rl-p-ours"></i>FEICE, joint</span></div></figure></div>' +
        '<p class="rl-note">Thesis tables “Matching Threshold Ablation”, “Impact of the context weighting hyperparameter” and “Impact of the parser”. The vertical line marks the operating point; the γ axis is zoomed. Hover a point for its value.</p>';
    }
    return draw;
  }

  // =====================================================================================
  // floating options picker (as teaser-lab's FloatPicker)
  // =====================================================================================
  function FloatPicker(onChange, onReset) {
    var p = document.createElement('div'); p.className = 'rl-picker';
    p.innerHTML = '<button class="rl-pk-toggle" type="button">⚙ results options <small>· all sections</small></button><div class="rl-pk-body"></div>';
    document.body.appendChild(p);
    var body = p.querySelector('.rl-pk-body');
    try { if (localStorage.getItem(PK) === '1') p.classList.add('open'); } catch (e) {}
    p.querySelector('.rl-pk-toggle').addEventListener('click', function () { p.classList.toggle('open'); try { localStorage.setItem(PK, p.classList.contains('open') ? '1' : '0'); } catch (e) {} });
    function render() {
      body.innerHTML = CHOICES.map(function (grp) {
        return '<h5>' + grp[0] + '</h5>' + grp[1].map(function (r) {
          return '<div class="rl-pk-row"><span>' + r[1] + '</span><div class="rl-pk-seg">' + r[2].map(function (v) { return '<button type="button" data-k="' + r[0] + '" data-v="' + v[0] + '" aria-pressed="' + (O[r[0]] === v[0]) + '">' + v[1] + '</button>'; }).join('') + '</div></div>';
        }).join('');
      }).join('') +
        '<div class="rl-pk-foot"><button type="button" class="rl-o-reset">reset</button><button type="button" class="rl-o-cfg">copy settings</button><button type="button" class="rl-o-imp">import…</button></div>' +
        '<div class="rl-pk-imp" hidden><textarea rows="4" placeholder="paste settings JSON here"></textarea><button type="button" class="rl-o-apply">apply</button></div>';
    }
    render();
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.k) { O[b.dataset.k] = b.dataset.v; b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); onChange(); return; }
      if (b.classList.contains('rl-o-reset')) { onReset(); render(); return; }
      if (b.classList.contains('rl-o-cfg')) {
        var out = {}; Object.keys(DEF).forEach(function (k) { out[k] = O[k]; });
        var txt = JSON.stringify(out, null, 1), done = function () { b.textContent = 'copied ✓'; setTimeout(function () { b.textContent = 'copy settings'; }, 1600); };
        var fallback = function () { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e2) {} ta.remove(); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
      }
      if (b.classList.contains('rl-o-imp')) { var box = body.querySelector('.rl-pk-imp'); box.hidden = !box.hidden; if (!box.hidden) box.querySelector('textarea').focus(); }
      if (b.classList.contains('rl-o-apply')) {
        try { var inn = JSON.parse(body.querySelector('.rl-pk-imp textarea').value); Object.keys(inn).forEach(function (k) { if (k in DEF) O[k] = inn[k]; }); onChange(); var sc = body.scrollTop; render(); body.scrollTop = sc; }
        catch (e3) { b.textContent = 'not valid JSON'; setTimeout(function () { b.textContent = 'apply'; }, 1600); }
      }
    });
  }


  // =====================================================================================
  // v2 · ARTICULATION (26 Dec): the two benchmarks ask different questions.
  // DCI-Ratings = reference-based factual overlap (FEICE's own task, primary evaluation):
  //   best of everything, significantly. CapArena = holistic pairwise preference (outside
  //   the primary setting): competitive with VLM judges, best reference-based metric, not
  //   claimed best overall. Comparison is primarily against metrics; judges are context.
  // Significance (thesis §Statistical significance, figure combo_wide): on DCI-Ratings FEICE
  //   is significantly above every tested baseline; on CapArena it separates from the
  //   reference-based baselines, caption length and 5 of 8 VLM judges (LLaVA-OneVision,
  //   LLaVA-Critic, Qwen2.5-VL, GPT-4o, G-VEval); the 3 GPT-6 judges are not distinguishable.
  // =====================================================================================
  var F_ = 'FEICE (ours)';
  var NS_CAP = { 'GPT-6-Luna (max)': 1, 'GPT-6.1-Terra (normal)': 1, 'GPT-6.1-Terra (max)': 1 };
  var SIG_CAP = { 'LLaVA-OneVision': 1, 'LLaVA-Critic': 1, 'Qwen2.5-VL': 1, 'GPT-4o': 1, 'G-VEval': 1 };
  function usd(b, n) { var v = get(b, n); return v ? num(v[DATA[b].cols.length - 1]) : null; }
  function xcost(b, n) { var a = usd(b, n), f = usd(b, F_); if (a == null) return null; var r = a / f; return r < 10 ? +r.toFixed(1) : Math.round(r); }
  function v0(b, n) { return get(b, n)[DATA[b].main]; }

  var CLAIMS = {
    '1': ['Best on factual overlap. Competitive on holistic preference.',
      'On DCI-Ratings, which rates how much of the reference a caption states, FEICE agrees with humans better than every metric and every VLM judge. On CapArena, where people choose the better caption overall, it is the strongest reference-based metric and competitive with the best VLM judges, at a fraction of their cost.'],
    '2': ['Built to measure factual overlap, and it predicts holistic preference too.',
      'FEICE is designed for one question, how much of the reference a caption gets right, and it answers it best (DCI-Ratings). Asked a broader question it was not built for, which caption people prefer (CapArena), it still lands among the strongest VLM judges, without seeing the image.'],
    '3': ['Two questions: what does the caption get right, and which caption do people prefer?',
      'DCI-Ratings asks the first, and FEICE is the best answer we measured. CapArena asks the second; FEICE was not designed for it, yet it outperforms every other metric and matches VLM judges that cost 6 to 92 times more.'],
    '4': ['A metric, not a judge, and close to the best judges anyway.',
      'We compare FEICE first with captioning metrics, which it outperforms on both benchmarks. We also report VLM judges: FEICE beats them all on factual overlap, and on holistic preference only GPT-6.1-Terra scores higher, by a margin that is not statistically significant, at 38 to 92 times the cost.']
  };
  function S1(host) {
    function draw() {
      host.innerHTML = '<div class="rl2-claims">' + Object.keys(CLAIMS).map(function (k) {
        return '<button type="button" class="rl2-claim" data-k="' + k + '" aria-pressed="' + (O.claim === k) + '"><small>wording ' + k + '</small><b>' + CLAIMS[k][0] + '</b><span>' + CLAIMS[k][1] + '</span></button>';
      }).join('') + '</div><p class="rl-note">Click a wording to keep it (saved with the picker options, key <code>claim</code>). The numbers behind every sentence are in sections 2 to 4.</p>';
    }
    host.addEventListener('click', function (e) { var b = e.target.closest('.rl2-claim'); if (!b) return; O.claim = b.dataset.k; save(); draw(); });
    return draw;
  }

  function S2(host) {
    function draw() {
      var dB = 'GPT-6-Luna matcher', cT = 'GPT-6.1-Terra (max)';
      var cards = [
        { b: 'dci', q: 'What does the caption get right, measured against the reference?', what: 'Human ratings of <b>factual overlap</b> with a reference caption: 1,500 detailed captions of 150 DCI images (10 captioning models), one 1–5 rating per caption, following a rubric.',
          v: v0('dci', F_), unit: 'caption-level Kendall τ<sub>b</sub>', role: 'primary evaluation · FEICE’s own question',
          verdict: 'best of all', vcls: 'rl2-v-best',
          lines: ['next metric: LLM matcher ' + fr(v0('dci', dB)) + ' (≈' + xcost('dci', dB) + '× the cost)', 'best VLM judge: GPT-6.1-Terra ' + fr(v0('dci', cT)), 'significantly above every baseline (paired bootstrap)'] },
        { b: 'cap', q: 'Which of two captions do people prefer, all things considered?', what: 'Human <b>pairwise preferences</b>, judged holistically: people compare two captions of the same image and pick the better one overall.',
          v: v0('cap', F_), unit: 'battle agreement accuracy', role: 'outside the primary setting · a broader question',
          verdict: 'competitive with VLM judges', vcls: 'rl2-v-comp',
          lines: ['best reference-based metric (LLM matcher ' + fr(v0('cap', 'GPT-6-Luna matcher')) + ', METEOR ' + fr(v0('cap', 'METEOR')) + ', CAPTURE ' + fr(v0('cap', 'CAPTURE')) + ')', 'only GPT-6.1-Terra higher (' + fr(v0('cap', 'GPT-6.1-Terra (normal)')) + '–' + fr(v0('cap', cT)) + '), not significantly, at ' + xcost('cap', 'GPT-6.1-Terra (normal)') + '–' + xcost('cap', cT) + '× the cost', 'annotators agree with each other at ' + fr(DATA.cap.human[1])] }];
      host.innerHTML = '<div class="rl2-two">' + cards.map(function (c) {
        return '<div class="rl2-card"><div class="rl2-bn">' + DATA[c.b].name + '<i>' + c.role + '</i></div><p class="rl2-q">' + c.q + '</p><p class="rl2-what">' + c.what + '</p>' +
          '<div class="rl2-num"><b>' + fr(c.v) + '</b><span>' + c.unit + '</span><em class="rl2-v ' + c.vcls + '">' + c.verdict + '</em></div><ul>' + c.lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div><p class="rl2-bridge">Measuring factual overlap is not only a complement to holistic judgment: it predicts it well, without seeing the image, and every score comes with its matched, missing and unsupported facts.</p>';
    }
    return draw;
  }

  function S3(host, embed) {
    function panel(b) {
      var d = DATA[b], ms = rows(b, 1).filter(function (r) { return r.g !== 'judge'; }).sort(function (x, y) { return num(y.v[d.main]) - num(x.v[d.main]); });
      var js = rows(b, 1).filter(function (r) { return r.g === 'judge'; }).sort(function (x, y) { return num(y.v[d.main]) - num(x.v[d.main]); });
      var lo = b === 'dci' ? 0 : 0.4, hi = b === 'dci' ? 0.6 : 0.7;
      function P(v) { return Math.max(0, Math.min(100, (v - lo) / (hi - lo) * 100)); }
      var ticks = b === 'dci' ? [0, .1, .2, .3, .4, .5, .6] : [.4, .45, .5, .55, .6, .65, .7];
      var grid = ticks.map(function (t) { return '<u style="left:' + P(t) + '%"></u>'; }).join('') + (d.human ? '<u class="rl-rk-hl" style="left:' + P(num(d.human[1])) + '%"></u>' : '');
      var h = '<div class="rl2-pan"><div class="rl2-pt">' + d.name + ' <small>' + d.axis + '</small></div><div class="rl-rank">';
      h += '<div class="rl-rk-axis"><span></span><div class="rl-rk-track">' + ticks.map(function (t) { return '<i style="left:' + P(t) + '%"><em>' + fr(t === 0 ? '0' : String(+t.toFixed(2))) + '</em></i>'; }).join('') +
        (d.human ? '<b class="rl-rk-human" style="left:' + P(num(d.human[1])) + '%"><em>annotators ' + fr(d.human[1]) + '</em></b>' : '') + '</div><span></span></div>';
      ms.forEach(function (r) {
        var v = num(r.v[d.main]);
        h += '<div class="rl-rk-row ' + cls(r) + '"><span class="rl-rk-n">' + r.n + '</span><div class="rl-rk-track">' + grid + '<i class="rl-rk-bar" style="left:0; width:' + P(v) + '%"></i></div><span class="rl-rk-v">' + fr(r.v[d.main]) + '</span></div>';
      });
      if ((embed ? O.rjud !== 'none' : O.judges !== 'none') && js.length) {
        var JM = embed ? 'ticks' : O.judges;
        var top = js[0];
        h += '<div class="rl2-jsep">VLM judges · for reference</div>';
        if (JM === 'best') h += '<div class="rl-rk-row rl2-jrow"><span class="rl-rk-n">best: ' + top.n + '</span><div class="rl-rk-track">' + grid + '<i class="rl-rk-bar rl2-jbar" style="left:0; width:' + P(num(top.v[d.main])) + '%"></i></div><span class="rl-rk-v">' + fr(top.v[d.main]) + '</span></div>';
        else h += '<div class="rl-rk-row rl2-jrow"><span class="rl-rk-n">' + js.length + ' judges</span><div class="rl-rk-track">' + grid + js.map(function (r) { var v = num(r.v[d.main]); return v < lo ? '' : '<i class="rl2-jt" style="left:' + P(v) + '%" title="' + r.n + ' · ' + fr(r.v[d.main]) + '"></i>'; }).join('') +
          '<em class="rl2-jtop" style="left:' + P(num(top.v[d.main])) + '%">' + top.n.replace(' (max)', '') + '</em></div><span class="rl-rk-v">' + fr(top.v[d.main]) + '</span></div>';
      }
      return h + '</div></div>';
    }
    function draw() {
      host.innerHTML = '<div class="rl2-pans">' + panel('dci') + panel('cap') + '</div>' + (embed ? '<p class="rl-note">Metrics ranked by caption-level agreement (DCI-Ratings: Kendall τ<sub>b</sub>; CapArena: battle accuracy, axis from 0.40). The grey row places the VLM judges on the same axis, one tick per judge (hover for its name). Full numbers in the Table view.</p>' : '') + (embed ? '' : '<p class="rl-note">Bars: metrics only (classical, SPICE extensions with the DiscoSG parser, the LLM matcher, FEICE). FEICE is first among them on both benchmarks. The grey row places the VLM judges on the same axis without ranking them against the metrics (picker: “VLM judges beside the metrics”). CapArena axis starts at 0.40.</p>');
    }
    return draw;
  }

  function S4(host) {
    function draw() {
      var d = DATA.cap, names = ['VDC-Score', 'G-VEval', 'LLaVA-OneVision', 'LLaVA-Critic', 'Qwen2.5-VL', 'GPT-4o', 'GPT-6-Luna (max)', 'GPT-6.1-Terra (normal)', 'GPT-6.1-Terra (max)', 'CAPTURE', 'GPT-6-Luna matcher', F_];
      var rs = names.map(function (n) { var g = rows('cap', 1).filter(function (r) { return r.n === n; })[0]; return g; }).sort(function (x, y) { return num(y.v[0]) - num(x.v[0]); });
      var lo = 0.54, hi = 0.70; function P(v) { return (v - lo) / (hi - lo) * 100; }
      var ticks = [.55, .6, .65, .7], hum = num(d.human[1]);
      var h = '<div class="rl2-strip"><div class="rl2-srow rl2-sax"><span></span><div class="rl-rk-track">' + ticks.map(function (t) { return '<i style="left:' + P(t) + '%"><em>' + fr(String(t)) + '</em></i>'; }).join('') + '<b class="rl-rk-human" style="left:' + P(hum) + '%"><em>annotators ' + fr(d.human[1]) + '</em></b></div><span>cost</span><span>vs FEICE</span></div>';
      rs.forEach(function (r) {
        var v = num(r.v[0]), x = xcost('cap', r.n), sig = r.ours ? '' : NS_CAP[r.n] ? '<em class="rl2-ns">not distinguishable</em>' : (SIG_CAP[r.n] || r.g === 'ext') ? '<em class="rl2-sg">below</em>' : '<em class="rl2-nt">not tested</em>';
        h += '<div class="rl2-srow ' + cls(r) + (NS_CAP[r.n] ? ' rl2-isns' : '') + '"><span class="rl-rk-n">' + r.n + '</span><div class="rl-rk-track">' + ticks.map(function (t) { return '<u style="left:' + P(t) + '%"></u>'; }).join('') + '<u class="rl-rk-hl" style="left:' + P(hum) + '%"></u>' +
          '<i class="rl-rk-stem" style="left:0; width:' + P(v) + '%"></i><i class="rl-rk-dot" style="left:' + P(v) + '%"></i><span class="rl2-sv" style="left:' + P(v) + '%">' + fr(r.v[0]) + '</span></div>' +
          '<span class="rl2-x">' + (r.ours ? '$' + usd('cap', F_) : x == null ? '–' : x + '×') + '</span><span>' + sig + '</span></div>';
      });
      host.innerHTML = h + '</div><p class="rl-note">CapArena battle accuracy, zoomed to 0.54–0.70: the strongest VLM judges and reference-based metrics. Cost: USD on CapArena relative to FEICE’s $' + usd('cap', F_) + '. Significance: paired bootstrap against FEICE, Holm-corrected, p &lt; 0.05 (VDC-Score was not in the test). The three GPT-6 judges cannot be told apart from FEICE; every other tested method is significantly below it.</p>';
    }
    return draw;
  }

  function S5(host) {
    function draw() {
      var Y = '<i class="rl2-y">✓</i>', N = '<i class="rl2-n">–</i>';
      var R = [
        [F_, 1, N, Y, Y],
        ['GPT-6-Luna matcher', 0, N, Y, N],
        ['GPT-6.1-Terra (max)', 0, Y, N, N],
        ['METEOR', 0, N, N, Y]];
      host.innerHTML = '<div class="rl-tscroll"><table class="rl-table rl2-props"><thead><tr><th rowspan="2" class="rl-th-m">Method</th><th colspan="2" class="rl-th-g">DCI-Ratings</th><th colspan="2" class="rl-th-g">CapArena</th><th colspan="3" class="rl-th-g">What the score is</th></tr><tr>' +
        '<th>τ<sub>b</sub></th><th class="rl-th-cost">USD</th><th>accuracy</th><th class="rl-th-cost">USD</th><th>needs the image</th><th>fact-level decomposition</th><th>runs locally, fixed weights</th></tr></thead><tbody>' +
        R.map(function (r) {
          var dv = get('dci', r[0]), cv = get('cap', r[0]);
          return '<tr' + (r[1] ? ' class="rl-oursrow"' : '') + '><td>' + r[0] + '</td><td>' + fr(dv[0]) + '</td><td class="rl2-c">' + (dv[5] || '–') + '</td><td>' + fr(cv[0]) + '</td><td class="rl2-c">' + (cv[4] || '–') + '</td><td class="rl2-m">' + r[2] + '</td><td class="rl2-m">' + r[3] + '</td><td class="rl2-m">' + r[4] + '</td></tr>';
        }).join('') + '</tbody></table></div><p class="rl-note">One row per kind of evaluator: FEICE, LLM fact matching (same tuples and scoring, GPT-6-Luna does the matching), the strongest VLM judge, the strongest classical metric. “Fact-level decomposition”: the score is a count of matched, missing and unsupported facts. The paper’s intro motivates the last column: closed models may change over time.</p>';
    }
    return draw;
  }

  function S6(host) {
    function draw() {
      var fd = get('dci', F_), fc = get('cap', F_);
      var tiles = [
        [fr(fd[0]), 'DCI-Ratings · factual overlap', 'best of all metrics and VLM judges, significantly; at the model level too (τ<sub>b</sub> ' + fr(fd[2]) + ')'],
        [fr(fc[0]), 'CapArena · holistic preference', 'best reference-based metric; within noise of the best VLM judge (' + fr(v0('cap', 'GPT-6.1-Terra (max)')) + '); annotators ' + fr(DATA.cap.human[1])],
        ['$' + usd('cap', F_), 'CapArena · cost', 'GPT-6.1-Terra: $' + get('cap', 'GPT-6.1-Terra (normal)')[4] + ' to $' + get('cap', 'GPT-6.1-Terra (max)')[4] + ' (' + xcost('cap', 'GPT-6.1-Terra (normal)') + '–' + xcost('cap', 'GPT-6.1-Terra (max)') + '×)'],
        ['TP · FP · FN', 'every score', 'decomposes into matched, unsupported and missing facts, without seeing the image']];
      host.innerHTML = '<div class="rl-tiles rl2-tiles">' + tiles.map(function (t, i) { return '<div class="rl-tile' + (i === 3 ? ' rl2-tword' : '') + '"><b>' + t[0] + '</b><small>' + t[1] + '</small><span>' + t[2] + '</span></div>'; }).join('') + '</div><p class="rl-note">Same four tiles as v1 · C, reworded: one per claim (factual overlap, holistic preference, cost, interpretability) instead of two DCI tiles.</p>';
    }
    return draw;
  }

  function S7(host) {
    function draw() {
      var F = [
        ['Flow I · two questions', ['2 · two benchmarks, two questions', '3 · against metrics first (both benchmarks)', '4 · CapArena beside the judges', 'v1 · E · where the gain comes from']],
        ['Flow II · claim, then evidence', ['1 · headline wording', '6 · four tiles', 'v1 · A · the paper’s table (DCI-Ratings / CapArena tabs)', '4 · CapArena beside the judges']],
        ['Flow III · what you get', ['1 · headline wording', '3 · against metrics first', '5 · what the score is (cost, image, decomposition)', 'v1 · F · caption vs model level']]];
      host.innerHTML = '<div class="rl2-flows">' + F.map(function (f) { return '<div class="rl2-flow"><b>' + f[0] + '</b><ol>' + f[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div>'; }).join('') + '</div><p class="rl-note">Orders for the page’s Results section, mixing v2 sections (numbers) and v1 proposals (letters, below and in <a href="v1/">v1/</a>). Each keeps DCI-Ratings first and frames CapArena as the broader question.</p>';
    }
    return draw;
  }


  // =====================================================================================
  // v3 · DRAFT RESULTS SECTION (27 Dec): setup → main results (bars / table / cost) →
  // two ablations at most → takeaway → (qualitative / conclusion on the page).
  // Text follows the thesis abstract, intro, related work, §Experiments and conclusion.
  // =====================================================================================
  function R1(host) {
    function draw() {
      host.innerHTML =
        '<p class="rl3-lead" data-edit="r-setup">We evaluate FEICE on two benchmarks that ask different questions.</p>' +
        '<div class="rl3-bench">' +
          '<div><b>DCI-Ratings</b><em>introduced here · factual overlap</em><p>1,500 detailed captions of 150 DCI images, from 10 captioning models, each rated 1–5 by a human for how well it states the facts of a reference caption, following a rubric. Ratings are per caption, so metrics are compared by rank correlation (Kendall τ<sub>b</sub>, Spearman ρ).</p></div>' +
          '<div><b>CapArena</b><em>existing · holistic preference</em><p>Human pairwise preferences between two detailed captions of the same image, judged as a whole. Metrics are compared by how often they pick the caption humans preferred (battle accuracy).</p></div>' +
        '</div>' +
        '<p class="rl3-p"><b>Baselines.</b> We compare first with captioning metrics: classical ones (BLEU, METEOR, CIDEr, SPICE) and SPICE extensions with a learned parser (BSSPICE, CAPTURE), plus an LLM matcher in which GPT-6-Luna matches the same tuples and FEICE’s scoring is applied.</p>' +
        '<p class="rl3-p rl3-judges"><b>VLM judges, as a reference point.</b> We also report VLM-as-a-judge methods, open and closed. They are a different kind of evaluator: they read the image and return one holistic score per caption, correlate strongly with human preference, but the score is opaque, explanations are not causally faithful to it, closed models may change over time, and each caption costs a call to a large model. FEICE answers a narrower question, how much of the reference a caption states, with a small encoder, and every score is a count of matched, missing and unsupported facts.</p>';
    }
    return draw;
  }

  function R2(host) {
    host.innerHTML = '<div class="rl3-views" role="tablist">' + [['bars', 'Ranking'], ['table', 'Table'], ['cost', 'Cost vs agreement']].map(function (v) { return '<button type="button" data-v="' + v[0] + '">' + v[1] + '</button>'; }).join('') + '</div>' +
      '<div class="rl3-v rl3-bars"></div><div class="rl3-v rl3-table"></div><div class="rl3-v rl3-cost"></div>';
    var st = { v: null };
    var dB = S3(host.querySelector('.rl3-bars'), 1), dT = A(host.querySelector('.rl3-table'), 1), dC = B(host.querySelector('.rl3-cost'));
    host.querySelector('.rl3-views').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; st.v = b.dataset.v; draw(); });
    function draw() {
      var v = st.v || O.rview, stack = O.rlay === 'stack';
      host.querySelectorAll('.rl3-views button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.v === v); });
      host.classList.toggle('rl3-stack', stack);
      host.querySelectorAll('.rl3-v').forEach(function (x) { x.hidden = stack ? !(x.classList.contains('rl3-bars') || x.classList.contains('rl3-cost')) : !x.classList.contains('rl3-' + v); });
      dB(); dT(); dC();
    }
    return draw;
  }

  function R3(host) {
    var st = { t: 'gain' };
    function draw() {
      var h = '<div class="rl3-views rl3-small" role="tablist"><button type="button" data-t="gain" aria-selected="' + (st.t === 'gain') + '">Where the gain comes from</button><button type="button" data-t="enc" aria-selected="' + (st.t === 'enc') + '">Fine-tuning and context</button></div><div class="rl3-ab"></div>';
      host.innerHTML = h;
      var box = host.querySelector('.rl3-ab');
      if (st.t === 'gain') { E(box)(); return; }
      var E2 = DATA.encoder, Y = '✓', N = '–';
      box.innerHTML = '<div class="rl-tscroll"><table class="rl-table rl3-enc"><thead><tr><th rowspan="2" class="rl-th-m">Encoder</th><th rowspan="2">fine-tuned</th><th rowspan="2">+ context</th><th colspan="2" class="rl-th-g">DCI-Ratings</th><th class="rl-th-g">CapArena</th></tr><tr><th>τ<sub>b</sub></th><th>ρ</th><th>accuracy</th></tr></thead><tbody>' +
        E2.map(function (r, i) {
          var ours = i === 5;
          return (i === 3 ? '<tr class="rl-grp"><td colspan="6">EmbeddingGemma-2 (FEICE’s encoder)</td></tr>' : i === 0 ? '<tr class="rl-grp"><td colspan="6">MiniLM (the encoder of earlier soft SPICE variants)</td></tr>' : '') +
            '<tr' + (ours ? ' class="rl-oursrow"' : '') + '><td>' + (ours ? 'FEICE' : r[0]) + '</td><td class="rl3-m">' + (r[1] ? Y : N) + '</td><td class="rl3-m">' + (r[2] ? Y : N) + '</td><td>' + fr(r[3]) + '</td><td>' + fr(r[4]) + '</td><td>' + fr(r[5]) + '</td></tr>';
        }).join('') + '</tbody></table></div><p class="rl-note">Thesis table “Encoder Ablation”. With FEICE’s matching, even untuned MiniLM (τ<sub>b</sub> 0.501, accuracy 0.613) is above every earlier SPICE extension; fine-tuning EmbeddingGemma-2 for factual equivalence is the big step (0.404 → 0.548), and the caption context adds the last part, most visibly on CapArena (0.628 → 0.643). MiniLM gains nothing from the context.</p>';
    }
    host.addEventListener('click', function (e) { var b = e.target.closest('.rl3-small button'); if (!b) return; st.t = b.dataset.t; draw(); });
    return draw;
  }

  function R4(host) {
    function draw() {
      var fd = get('dci', F_), fc = get('cap', F_);
      host.innerHTML = '<div class="rl3-take">' +
        '<div><small>factual overlap · DCI-Ratings</small><b>Best, by far</b><p>τ<sub>b</sub> ' + fr(fd[0]) + ' against ' + fr(v0('dci', 'GPT-6-Luna matcher')) + ' for the next metric (≈' + xcost('dci', 'GPT-6-Luna matcher') + '× the cost) and ' + fr(v0('dci', 'GPT-6.1-Terra (max)')) + ' for the best VLM judge; strongest at the model level too.</p></div>' +
        '<div><small>holistic preference · CapArena</small><b>Predicts it well</b><p>Accuracy ' + fr(fc[0]) + ': the best metric, ahead of GPT-6-Luna and within noise of GPT-6.1-Terra, a judge ' + xcost('cap', 'GPT-6.1-Terra (normal)') + '–' + xcost('cap', 'GPT-6.1-Terra (max)') + '× more expensive that sees the image.</p></div>' +
        '<div><small>what comes with it</small><b>A decomposition, cheaply</b><p>Every score is a count of matched, missing and unsupported facts, for $' + fd[5] + ' on DCI-Ratings and $' + fc[4] + ' on CapArena, without the image.</p></div>' +
        '</div><p class="rl3-close" data-edit="r-close">FEICE is the best measure of factual overlap by a wide margin, and that factual overlap predicts holistic preference well enough to compete with much more expensive VLM judges, while explaining every score at a fraction of their cost.</p>';
    }
    return draw;
  }


  // =====================================================================================
  // v4 · FOCUS (27 Dec): P1 setup (benchmarks + baselines, many forms), P2 main results
  // (bars / table switch, judges included as in the paper, families in colour) + a
  // highlighted conclusion sentence. Cost, ablations: later.
  // =====================================================================================
  var FAM = { classical: 'classical metrics', ext: 'SPICE extensions', judge: 'VLM judges' };
  var BASE = {
    classical: 'BLEU, METEOR, CIDEr, SPICE', ext: 'SPICE with the DiscoSG parser, BSSPICE, CAPTURE', llm: 'GPT-6-Luna matching our tuples, scored like FEICE',
    judge: 'FLEUR, EXPERT, VELA, VDC-Score, G-VEval, LLaVA-Critic, LLaVA-OneVision, Qwen2.5-VL, GPT-4o, GPT-6-Luna, GPT-6.1-Terra' };
  function P1(host) {
    function draw() {
      var L = O.s1len === 'long', J = O.s1judge;
      var dci = L ? '<b>DCI-Ratings</b>, which we introduce, measures <b>factual overlap</b> against a reference: 1,500 detailed captions of 150 DCI images, from 10 captioning models, each rated 1–5 by a human for how well it states the facts of the reference.'
                  : '<b>DCI-Ratings</b> (ours): human ratings of <b>factual overlap</b> with a reference, per caption.';
      var cap = L ? '<b>CapArena</b> measures <b>holistic preference</b>: people compare two detailed captions of the same image and choose the better one overall.'
                  : '<b>CapArena</b>: human <b>pairwise preference</b> between two captions, judged as a whole.';
      var role = L ? ' The first is the question FEICE is built to answer; the second is a broader one.' : '';
      var judgeS = L ? 'We also report VLM-as-a-judge methods, open and closed, which read the image and return a single holistic score.' : 'VLM judges are reported for reference.';
      var judgeA = '<b>VLM judges, a different kind of evaluator.</b> They read the image and return one holistic score per caption. They correlate strongly with human preference, but the score is opaque, explanations are not causally faithful to it, closed models may change over time, and every caption costs a call to a large model. FEICE answers a narrower question, how much of the reference a caption states, with a small encoder, and every score is a count of matched, missing and unsupported facts.';
      var judgeN = 'VLM-as-a-judge methods are reported too, as a reference point: they see the image and return a holistic score.';
      var baseP = L ? 'We compare FEICE with captioning metrics: classical ones (' + BASE.classical + '), SPICE extensions with a learned parser (BSSPICE, CAPTURE, and SPICE itself on the same parser), and an LLM matcher in which GPT-6-Luna matches the same tuples and FEICE’s scoring is applied.'
                    : 'Baselines: classical metrics, SPICE extensions and an LLM matcher.';
      var chips = '<div class="rl4-chips"><span class="rl4-chip rl4-c-classical"><i></i>classical metrics<small>' + BASE.classical + '</small></span><span class="rl4-chip rl4-c-ext"><i></i>SPICE extensions<small>' + BASE.ext + '</small></span><span class="rl4-chip rl4-c-ext"><i></i>LLM matcher<small>' + BASE.llm + '</small></span>' +
        (J === 'none' ? '' : '<span class="rl4-chip rl4-c-judge"><i></i>VLM judges<small>' + (L ? BASE.judge : 'open and closed') + '</small></span>') + '</div>';
      var base = O.s1base === 'chips' ? '<p class="rl4-p">' + (L ? 'We compare FEICE with:' : 'Compared with:') + '</p>' + chips : '<p class="rl4-p">' + baseP + (J === 'sentence' ? ' ' + judgeS : '') + '</p>';
      if (O.s1base === 'chips' && J === 'sentence') base += '<p class="rl4-p rl4-small">' + judgeS + '</p>';
      var after = (J === 'aside' ? '<p class="rl4-aside">' + judgeA + '</p>' : J === 'note' ? '<p class="rl4-note">' + judgeN + '</p>' : '');
      // per-form benchmark texts (written for each form, no string surgery)
      var T = {
        dciCard: L ? 'Introduced in this work. 1,500 detailed captions of 150 DCI images, from 10 captioning models, each rated 1–5 by a human for how well it states the facts of a reference caption, following a rubric.' : 'Human ratings of how well a caption states the facts of a reference.',
        capCard: L ? 'Human pairwise preferences: people compare two detailed captions of the same image and choose the better one overall.' : 'Human choice between two captions, judged as a whole.',
        dciDd: L ? 'Introduced here. Per-caption human ratings (1–5) of <b>factual overlap</b> with a reference: 1,500 captions of 150 DCI images from 10 captioning models.' : 'Per-caption human ratings of <b>factual overlap</b> with a reference.',
        capDd: L ? 'Human <b>holistic preference</b> between two captions of the same image.' : 'Human <b>pairwise preference</b>, judged as a whole.',
        inline: L ? 'We evaluate on two benchmarks: <b>DCI-Ratings</b>, which we introduce, rates the <b>factual overlap</b> of 1,500 detailed captions with a reference, and <b>CapArena</b> records <b>holistic preferences</b> between pairs of captions. The first is the question FEICE is built to answer; the second is a broader one.'
                  : 'We evaluate on <b>DCI-Ratings</b> (ours, <b>factual overlap</b> with a reference) and <b>CapArena</b> (<b>holistic</b> pairwise preference).' };
      var h;
      if (O.s1form === 'sober') h = '<p class="rl4-p">We evaluate on two benchmarks. ' + dci + ' ' + cap + role + '</p>' + base + after;
      else if (O.s1form === 'inline') h = '<p class="rl4-p rl4-one">' + T.inline + ' ' + (O.s1base === 'chips' ? '</p>' + chips : baseP + (J === 'sentence' ? ' ' + judgeS : '') + '</p>') + after;
      else if (O.s1form === 'cards') h = '<div class="rl3-bench"><div><b>DCI-Ratings</b><em>introduced here · factual overlap</em><p>' + T.dciCard + '</p></div><div><b>CapArena</b><em>existing · holistic preference</em><p>' + T.capCard + '</p></div></div>' + base + after;
      else if (O.s1form === 'grid') h = '<div class="rl-tscroll"><table class="rl4-grid"><thead><tr><th></th><th>DCI-Ratings <small>(introduced here)</small></th><th>CapArena</th></tr></thead><tbody>' +
        '<tr><th>asks</th><td>how well does the caption state the facts of the reference?</td><td>which of two captions is better overall?</td></tr>' +
        '<tr><th>human judgment</th><td>a 1–5 rating per caption, with a rubric</td><td>a choice between two captions of one image</td></tr>' +
        (L ? '<tr><th>data</th><td>1,500 captions · 150 DCI images · 10 models</td><td>pairwise battles of detailed captions</td></tr>' : '') +
        '<tr><th>measured by</th><td>rank correlation (Kendall τ<sub>b</sub>, Spearman ρ)</td><td>agreement with the human choice (accuracy)</td></tr>' +
        '<tr><th>for FEICE</th><td>its own question</td><td>a broader one</td></tr></tbody></table></div>' + base + after;
      else h = '<dl class="rl4-dl"><dt>DCI-Ratings <small>introduced here</small></dt><dd>' + T.dciDd + '</dd><dt>CapArena</dt><dd>' + T.capDd + '</dd><dt>Baselines</dt><dd>' +
        (O.s1base === 'chips' ? chips : (L ? 'Classical metrics (' + BASE.classical + '), SPICE extensions with a learned parser (BSSPICE, CAPTURE, SPICE on the same parser) and an LLM matcher (GPT-6-Luna matching our tuples, scored like FEICE).' : 'Classical metrics, SPICE extensions, an LLM matcher.')) + '</dd>' +
        (J === 'none' ? '' : '<dt>VLM judges</dt><dd>' + (J === 'aside' ? judgeA.replace(/<b>[^<]*<\/b> /, '') : judgeN) + '</dd>') + '</dl>';
      host.innerHTML = h;
    }
    return draw;
  }

  var CONC = {
    '1': 'FEICE agrees with human judgments of factual overlap better than every metric and every VLM judge, and on holistic preference it competes with VLM judges that cost up to 92 times more.',
    '2': 'Best by far on factual overlap, competitive with the strongest VLM judges on holistic preference, at a fraction of their cost and with a fact-level decomposition of every score.',
    '3': 'Measuring factual overlap is not only a complement to holistic judgment: it predicts it well, without the image and at a fraction of the cost.',
    '4': 'Best on factual overlap. Competitive on holistic preference. A fraction of the cost.' };
  // bar ranking and table for one benchmark (shared by v4 · P2 and v5)
  function fam(r) { return r.ours ? 'ours' : r.g; }
  function shown(b) { return rows(b, O.p2rows === 'all').filter(function (r) { return O.p2rows === 'all' || r.ours || DATA[b].groups.some(function (g) { return g[2].some(function (x) { return x[0] === r.n && x[2]; }); }); }); }
  function bars(b, v5) {
    var JM = v5 ? O.qjud : O.p2judges;
    var d = DATA[b], rs = shown(b), js = rs.filter(function (r) { return r.g === 'judge'; });
    if (JM !== 'bars') rs = rs.filter(function (r) { return r.g !== 'judge'; });
    rs = rs.slice().sort(function (x, y) { return num(y.v[d.main]) - num(x.v[d.main]); });
    var lo = b === 'dci' ? 0 : 0.4, hi = b === 'dci' ? 0.6 : 0.7;
    function P(v) { return Math.max(0, Math.min(100, (v - lo) / (hi - lo) * 100)); }
    var ticks = b === 'dci' ? [0, .1, .2, .3, .4, .5, .6] : [.4, .45, .5, .55, .6, .65, .7];
    var grid = ticks.map(function (t) { return '<u style="left:' + P(t) + '%"></u>'; }).join('') + (d.human ? '<u class="rl-rk-hl" style="left:' + P(num(d.human[1])) + '%"></u>' : '');
    var h = '<div class="rl4-pan"><div class="rl2-pt">' + d.name + ' <small>' + d.axis + (b === 'cap' ? ' · axis from 0.40' : '') + '</small></div><div class="rl-rank">';
    h += '<div class="rl-rk-axis"><span></span><div class="rl-rk-track">' + ticks.map(function (t) { return '<i style="left:' + P(t) + '%"><em>' + fr(t === 0 ? '0' : String(+t.toFixed(2))) + '</em></i>'; }).join('') +
      (d.human ? '<b class="rl-rk-human" style="left:' + P(num(d.human[1])) + '%"><em>annotators ' + fr(d.human[1]) + '</em></b>' : '') + '</div><span></span></div>';
    rs.forEach(function (r) { var v = num(r.v[d.main]); h += '<div class="rl-rk-row rl4-f-' + fam(r) + (r.ours ? ' rl-ours' : '') + '"><span class="rl-rk-n">' + r.n + '</span><div class="rl-rk-track">' + grid + '<i class="rl-rk-bar" style="left:0; width:' + P(v) + '%"></i></div><span class="rl-rk-v">' + fr(r.v[d.main]) + '</span></div>'; });
    if (JM === 'row' && js.length) {
      var top = js.slice().sort(function (x, y) { return num(y.v[d.main]) - num(x.v[d.main]); })[0];
      h += '<div class="rl2-jsep">VLM judges</div><div class="rl-rk-row rl2-jrow"><span class="rl-rk-n">' + js.length + ' judges</span><div class="rl-rk-track">' + grid + js.map(function (r) { var v = num(r.v[d.main]); return v < lo ? '' : '<i class="rl2-jt" style="left:' + P(v) + '%" title="' + r.n + ' · ' + fr(r.v[d.main]) + '"></i>'; }).join('') + '<em class="rl2-jtop" style="left:' + P(num(top.v[d.main])) + '%">' + top.n.replace(' (max)', '') + '</em></div><span class="rl-rk-v">' + fr(top.v[d.main]) + '</span></div>';
    }
    return h + '</div></div>';
  }
  // columns kept per option: all, key (caption level main + model τb + USD), main (caption level + USD)
  var TCOLS = { dci: { key: [0, 1, 2, 5], main: [0, 5] }, cap: { key: [0, 1, 4], main: [0, 4] } };
  function table(b, v5) {
    var d = DATA[b], keep = shown(b).map(function (r) { return r.n; });
    var gs = groups(b, 1).map(function (g) { return [g[0], g[0] === 'judge' ? 'VLM-as-a-judge' : g[1], g[2].filter(function (r) { return keep.indexOf(r[0]) >= 0; })]; }).filter(function (g) { return g[2].length; });
    if (O.p2order === 'metrics') gs.sort(function (x, y) { var o = { classical: 0, ext: 1, judge: 2 }; return o[x[0]] - o[y[0]]; });
    var all = [].concat.apply([], gs.map(function (g) { return g[2]; })), R = {};
    d.cols.forEach(function (c, ci) {
      var vals = all.map(function (r) { return num(r[1][ci]); }).filter(function (v) { return v != null; }), u = vals.filter(function (v, i) { return vals.indexOf(v) === i; }).sort(function (x, y) { return c[1] === 'max' ? y - x : x - y; });
      all.forEach(function (r) { var v = num(r[1][ci]); if (v == null) return; var k = u.indexOf(v); if (k === 0) R[r[0] + '|' + ci] = 1; else if (k === 1) R[r[0] + '|' + ci] = 2; });
    });
    var CI = v5 && O.tcols !== 'all' ? TCOLS[b][O.tcols] : d.cols.map(function (c, i) { return i; });
    var sw = v5 && O.tgrp === 'swatch';
    // group header cells over the kept columns
    var heads = [], acc = 0; d.head.forEach(function (x) { var n = CI.filter(function (c) { return c >= acc && c < acc + x[1]; }).length; if (n) heads.push([x[0], n]); acc += x[1]; });
    var colName = function (c) { var nm = d.cols[c][0]; return nm; };
    var h = '<div class="rl-tscroll"><table class="rl-table rl4-table' + (v5 ? ' rl5-t rl5-t-' + O.tdens + ' rl5-tw-' + O.tw : '') + '"><thead><tr><th rowspan="2" class="rl-th-m">' + (v5 ? 'Method' : d.name) + '</th>' + heads.map(function (x) { return '<th colspan="' + x[1] + '" class="rl-th-g">' + x[0] + '</th>'; }).join('') + '</tr><tr>' +
      CI.map(function (c) { return '<th class="' + (d.cols[c][2] ? 'rl-th-cost' : '') + '">' + colName(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
    if (d.human) h += '<tr class="rl-human"><td>' + (sw ? '<i class="rl4-sw rl5-sw0"></i>' : '') + 'Annotator agreement</td>' + CI.map(function (c, k) { return '<td>' + (c === 0 ? fr(d.human[1]) : '–') + '</td>'; }).join('') + '</tr>';
    gs.forEach(function (g, gi) {
      if (!sw) h += '<tr class="rl-grp"><td colspan="' + (CI.length + 1) + '"><i class="rl4-sw rl4-f-' + g[0] + '"></i>' + g[1] + '</td></tr>';
      g[2].forEach(function (r, ri) { var ours = r[3] === 'ours'; h += '<tr class="' + (ours ? 'rl-oursrow' : 'rl4-tr-' + g[0]) + (sw && ri === 0 && gi ? ' rl5-gfirst' : '') + '"><td>' + (sw ? '<i class="rl4-sw rl4-f-' + (ours ? 'ours' : g[0]) + '"></i>' : '') + r[0] + '</td>' + CI.map(function (ci) { return cell(r[1][ci], R[r[0] + '|' + ci], d.cols[ci][2]); }).join('') + '</tr>'; });
    });
    return h + '</tbody></table></div>';
  }
  function P2(host) {
    host.innerHTML = '<div class="rl4-top"><div class="rl3-views rl4-vsw" role="tablist"><button type="button" data-v="bars">Bars</button><button type="button" data-v="table">Table</button></div><div class="rl4-lgd"></div></div><div class="rl4-body"></div><div class="rl4-conc"></div>';
    var st = { v: null, b: 'dci' };
    host.addEventListener('click', function (e) {
      var b = e.target.closest('.rl4-vsw button'); if (b) { st.v = b.dataset.v; draw(); return; }
      var t = e.target.closest('.rl4-btabs button'); if (t) { st.b = t.dataset.b; draw(); }
    });
    function draw() {
      var v = st.v || O.p2view;
      host.querySelectorAll('.rl4-vsw button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.v === v); });
      host.querySelector('.rl4-lgd').innerHTML = '<span><i class="rl4-sw rl4-f-ours"></i>FEICE</span><span><i class="rl4-sw rl4-f-ext"></i>SPICE extensions</span>' + (O.classical === 'hide' ? '' : '<span><i class="rl4-sw rl4-f-classical"></i>classical metrics</span>') + (O.p2judges === 'none' && v === 'bars' ? '' : '<span><i class="rl4-sw rl4-f-judge"></i>VLM judges</span>');
      var one = function (b) { return v === 'bars' ? bars(b) : table(b); };
      var body = O.p2bench === 'tabs' ? '<div class="rl-tabs rl4-btabs">' + ['dci', 'cap'].map(function (b) { return '<button type="button" data-b="' + b + '" aria-selected="' + (st.b === b) + '">' + DATA[b].name + '</button>'; }).join('') + '</div>' + one(st.b)
        : '<div class="rl4-' + (O.p2bench === 'side' && v === 'bars' ? 'side' : 'stack') + '">' + one('dci') + one('cap') + '</div>';
      host.querySelector('.rl4-body').innerHTML = body;
      host.querySelector('.rl4-conc').innerHTML = '<p class="rl4-cs rl4-cs-' + O.p2conc + '">' + CONC[O.p2cw] + '</p>';
    }
    return draw;
  }


  // =====================================================================================
  // v5 (27 Dec): Benchmarks and baselines → Factual overlap (DCI-Ratings) → Holistic
  // preference (CapArena). Each result subsection: bars + cost (switch: table), then one
  // closing sentence. Wording from the thesis abstract, intro, related work, §Experiments
  // and conclusion (phrases reused where they fit: "primary evaluation", "reference-based
  // factual overlap", "built for direct holistic judgment", "opaque, scalar score",
  // "outside its primary setting", "all but the most expensive closed VLM judges",
  // "not only a complement to holistic judgment but predicts it well").
  // =====================================================================================
  function Q1(host) {
    function draw() {
      var N = O.q1list === 'names';
      var vlm = {
        contrast: 'We also compare against VLM-as-a-judge approaches, open and closed, built for direct holistic judgment. They reach high human agreement but return an opaque, scalar score, where FEICE accounts for every fact as matched, missing or unsupported.',
        neutral: 'Finally, we compare against VLM-as-a-judge approaches built for direct holistic judgment' + (N ? ', from open models (FLEUR, EXPERT, VELA, VDC-Score, LLaVA-Critic, LLaVA-OneVision, Qwen2.5-VL) to closed ones (G-VEval, GPT-4o, GPT-6-Luna, GPT-6.1-Terra).' : ', open and closed.'),
        role: 'We also report VLM-as-a-judge approaches, open and closed, which judge a caption holistically from the image. FEICE is not one of them: it measures reference-based factual overlap, a natural and interpretable complement to such holistic judgments.',
        none: '' }[O.q1vlm];
      var BP = O.v9bench || 'prose';
      var bench = BP === 'prose' ? '<p class="rl5-p">We evaluate FEICE on two benchmarks. Our primary evaluation is on <b>DCI-Ratings</b>, a new dataset of human ratings of <b>reference-based factual overlap</b> for detailed captions: 1,500 candidate captions of 150 DCI images, each rated against its reference following a rubric. We then evaluate on <b>CapArena</b>, a benchmark of <b>holistic pairwise preferences</b> between detailed captions.</p>'
        : '<p class="rl5-p">We evaluate FEICE on two benchmarks:</p><ol class="g9-bp g9-bp-' + BP + '">' +
          '<li><span class="g9-bpk"><b>1</b>Factual overlap</span><span class="g9-bpt"><b>DCI-Ratings</b>, our primary evaluation: a new dataset of human ratings of <b>reference-based factual overlap</b> for detailed captions, with 1,500 candidate captions of 150 DCI images, each rated against its reference following a rubric.</span></li>' +
          '<li><span class="g9-bpk"><b>2</b>Holistic preference</span><span class="g9-bpt"><b>CapArena</b>, a benchmark of <b>holistic pairwise preferences</b> between detailed captions.</span></li></ol>';
      host.innerHTML = bench +
        '<p class="rl5-p">We compare against ' + (N ? 'classical reference-based metrics (BLEU, METEOR, CIDEr, SPICE), recent SPICE extensions (BSSPICE, CAPTURE, and SPICE with the same parser as FEICE)' : 'classical reference-based metrics, recent SPICE extensions') + ', and an LLM-based matcher, in which GPT-6-Luna outputs the tuple correspondences directly and our scoring is applied. ' + vlm + '</p>';
    }
    return draw;
  }
  var QC = {
    dci: {
      '1': 'FEICE is the strongest metric at both the caption and the model level: it stays ahead of the LLM matcher at nearly 250× lower cost, and improves over the best VLM judge by 35%.',
      '2': 'FEICE agrees best with human ratings of factual overlap, at both the caption and the model level.',
      '3': 'FEICE obtains the best caption-level agreement, far ahead of the SPICE-style baselines and of every VLM judge, and is the only metric that is strongest at both levels.' },
    cap: {
      '1': 'Though it measures factual overlap against the reference and never sees the image, FEICE outperforms every other metric and all but the most expensive closed VLM judges, at a fraction of their cost and with an explicit decomposition of its score. <b>Measuring reference-based factual overlap is thus not only a complement to holistic judgment: it predicts it well.</b>',
      '2': 'FEICE competes with VLM judges up to 92× more expensive, while giving an explicit decomposition of its score. <b>Factual overlap is not only a complement to holistic judgment: it predicts it well.</b>',
      '4': 'Though it measures factual overlap against the reference and never sees the image, FEICE outperforms every other metric and all but the most expensive closed VLM judges, at a fraction of their cost and with an explicit decomposition of its score.',
      '5': 'Evaluated outside its primary setting, FEICE outperforms GPT-6-Luna, approaches human agreement (0.643 against 0.683), and trails only GPT-6.1-Terra, at 38–92× lower cost and without seeing the image.',
      '3': 'Evaluated outside its primary setting, FEICE approaches human agreement (0.643 against 0.683) and is surpassed only by GPT-6.1-Terra, at 38–92× its cost, while every score stays decomposable into matched, missing and unsupported facts. <b>Reference-based factual overlap is not only a complement to holistic judgment, but predicts it well.</b>' } };
  function Qres(b) {
    return function (host) {
      host.innerHTML = '<div class="rl5-top"><div class="rl3-views rl5-sw" role="tablist"><button type="button" data-v="figs">Bars + cost</button><button type="button" data-v="table">Table</button></div><div class="rl4-lgd"></div></div><div class="rl5-body"><div class="rl5-figs"><div class="rl5-bars"></div><div class="rl5-cost"><div class="rl5-ct">Agreement against evaluation cost</div><div class="rl5-sc"></div></div></div><div class="rl5-tab"></div></div><p class="rl5-c"></p>';
      var st = { v: null }, dC = B(host.querySelector('.rl5-sc'), b);
      host.querySelector('.rl5-sw').addEventListener('click', function (e) { var x = e.target.closest('button'); if (!x) return; st.v = x.dataset.v; draw(); });
      function draw() {
        var v = st.v || O.qview;
        host.querySelectorAll('.rl5-sw button').forEach(function (x) { x.setAttribute('aria-selected', x.dataset.v === v); });
        host.querySelector('.rl5-figs').hidden = v !== 'figs'; host.querySelector('.rl5-tab').hidden = v !== 'table';
        host.querySelector('.rl5-figs').className = 'rl5-figs rl5-' + O.qlay;
        host.querySelector('.rl4-lgd').innerHTML = '<span><i class="rl4-sw rl4-f-ours"></i>FEICE</span><span><i class="rl4-sw rl4-f-ext"></i>SPICE extensions</span>' + (O.classical === 'hide' ? '' : '<span><i class="rl4-sw rl4-f-classical"></i>classical</span>') + '<span><i class="rl4-sw rl4-f-judge"></i>VLM judges</span>';
        host.querySelector('.rl5-bars').innerHTML = bars(b, 1).replace('<div class="rl2-pt">' + DATA[b].name + ' <small>', '<div class="rl2-pt"><small>');
        host.querySelector('.rl5-tab').innerHTML = table(b, 1);
        if (v === 'figs') dC();
        host.querySelector('.rl5-c').className = 'rl5-c rl5-c-' + O.qcs;
        host.querySelector('.rl5-c').innerHTML = QC[b][b === 'dci' ? O.qcd : O.qcc];
      }
      return draw;
    };
  }


  // =====================================================================================
  // v6 (27 Dec): same order as v5, redesigned. Each result subsection reads
  //   heading → one-line lead (what is measured) → one figure (agreement and cost on the
  //   same rows; switch: table) with a paper-style caption → one closing sentence.
  // =====================================================================================
  var WLEAD = {
    dci: 'Rank correlation between each metric and the 1,500 human ratings of factual overlap, caption by caption.',
    cap: 'How often each metric prefers the caption that humans preferred, over CapArena’s pairwise battles.' };
  function lgd() { return '<span class="rl6-k"><i class="rl4-sw rl4-f-ours"></i>FEICE</span><span class="rl6-k"><i class="rl4-sw rl4-f-ext"></i>SPICE extensions</span>' + (O.classical === 'hide' ? '' : '<span class="rl6-k"><i class="rl4-sw rl4-f-classical"></i>classical metrics</span>') + '<span class="rl6-k"><i class="rl4-sw rl4-f-judge"></i>VLM judges</span>'; }
  function aligned(b) {
    var d = DATA[b], ci = d.cols.length - 1, rs = shown(b);
    if (O.qjud === 'none') rs = rs.filter(function (r) { return r.g !== 'judge'; });
    rs = rs.slice().sort(function (x, y) { return num(y.v[d.main]) - num(x.v[d.main]); });
    var lo = b === 'dci' ? 0 : 0.4, hi = b === 'dci' ? 0.6 : 0.7, ticks = b === 'dci' ? [0, .2, .4, .6] : [.4, .5, .6, .7];
    function P(v) { return Math.max(0, Math.min(100, (v - lo) / (hi - lo) * 100)); }
    var c0 = Math.log10(0.08), c1 = Math.log10(300);
    function C(v) { return (Math.log10(v) - c0) / (c1 - c0) * 100; }
    var ct = [0.1, 1, 10, 100];
    var gA = ticks.map(function (t) { return '<u style="left:' + P(t) + '%"></u>'; }).join('') + (d.human ? '<u class="rl6-hum" style="left:' + P(num(d.human[1])) + '%"></u>' : '');
    var gC = ct.map(function (t) { return '<u style="left:' + C(t) + '%"></u>'; }).join('');
    var h = '<div class="rl6-fig"><div class="rl6-row rl6-hd"><span></span><span class="rl6-ax">' + (b === 'dci' ? 'Kendall τ<sub>b</sub>, caption level' : 'battle accuracy') + '</span><span></span><span class="rl6-ax rl6-axc">cost (USD, log)</span><span></span></div>';
    h += '<div class="rl6-row rl6-tk"><span></span><span class="rl6-tr">' + ticks.map(function (t) { return '<em style="left:' + P(t) + '%">' + fr(t === 0 ? '0' : String(+t.toFixed(1))) + '</em>'; }).join('') + (d.human ? '<em class="rl6-hl" style="left:' + P(num(d.human[1])) + '%">humans ' + fr(d.human[1]) + '</em>' : '') + '</span><span></span><span class="rl6-tr">' + ct.map(function (t) { return '<em style="left:' + C(t) + '%">$' + t + '</em>'; }).join('') + '</span><span></span></div>';
    rs.forEach(function (r) {
      var v = num(r.v[d.main]), c = r.v[ci];
      h += '<div class="rl6-row rl6-r rl4-f-' + fam(r) + (r.ours ? ' rl6-ours' : '') + '"><span class="rl6-n">' + r.n.replace(' (ours)', '') + '</span>' +
        '<span class="rl6-tr">' + gA + '<i class="rl6-bar" style="width:' + P(v) + '%"></i></span><span class="rl6-v">' + fr(r.v[d.main]) + '</span>' +
        '<span class="rl6-tr">' + gC + (c == null ? '' : '<i class="rl6-dot" style="left:' + C(num(c)) + '%"></i>') + '</span><span class="rl6-cv">' + (c == null ? '–' : '$' + c) + '</span></div>';
    });
    return h + '</div>';
  }
  function Wsec(b) {
    return function (host) {
      host.innerHTML = '<div class="rl6-fh"><div class="rl6-sw" role="tablist"><button type="button" data-v="figs">Figure</button><button type="button" data-v="table">Table</button></div><div class="rl6-lt"></div></div><div class="rl6-body"></div><p class="rl6-cap"></p><p class="rl6-c"></p>';
      var st = { v: null }, sc = null;
      host.querySelector('.rl6-sw').addEventListener('click', function (e) { var x = e.target.closest('button'); if (!x) return; st.v = x.dataset.v; draw(); });
      function draw() {
        var v = st.v || O.qview, F = O.wfig, body = host.querySelector('.rl6-body');
        host.querySelectorAll('.rl6-sw button').forEach(function (x) { x.setAttribute('aria-selected', x.dataset.v === v); });
        host.querySelector('.rl6-lt').innerHTML = O.wlgd === 'top' ? lgd() : '';
        if (v === 'table') body.innerHTML = table(b, 1);
        else if (F === 'aligned') body.innerHTML = aligned(b);
        else { body.innerHTML = '<div class="rl6-bonly">' + bars(b, 1).replace('<div class="rl2-pt">' + DATA[b].name + ' <small>', '<div class="rl2-pt"><small>') + '</div>' + (F === 'scatter' ? '<div class="rl6-sc"></div>' : ''); if (F === 'scatter') B(body.querySelector('.rl6-sc'), b)(); }
        var capTxt = (b === 'dci' ? 'DCI-Ratings, caption level. ' : 'CapArena. ') + (v === 'table' ? 'Selected rows; the full table is in the paper.' : (F === 'aligned' ? 'Left: agreement with humans (bars' + (b === 'cap' ? ', axis from 0.40; dashed line: agreement between annotators' : '') + '). Right: evaluation cost on the benchmark; “–”: no listed cost.' : 'Agreement with humans.'));
        host.querySelector('.rl6-cap').innerHTML = (O.wlgd === 'caption' ? '<span class="rl6-lc">' + lgd() + '</span>' : '') + capTxt;
        host.querySelector('.rl6-c').innerHTML = QC[b][b === 'dci' ? O.qcd : O.qcc];
      }
      return draw;
    };
  }
  function Whead() { document.querySelectorAll('.rl6-h').forEach(function (h) { h.setAttribute('data-n', O.whead === 'num' ? h.dataset.num + ' ' : ''); }); document.querySelectorAll('.rl6-lead').forEach(function (p) { p.hidden = O.wlead !== 'on'; }); }
  function W1(host) { var q = Q1(host); return function () { q(); Whead(); }; }


  // =====================================================================================
  // v7 · FIGURE GALLERY (27 Dec): the same results drawn many ways, to choose a direction.
  // Every figure is horizontal (wide, short) and built to make one point visible.
  // =====================================================================================
  var G7 = { b: 'dci' };
  function g7rows(b, all) { var rs = all ? rows(b, 1) : shown(b); return rs.slice().sort(function (x, y) { return num(y.v[DATA[b].main]) - num(x.v[DATA[b].main]); }); }
  function g7c(r) { return 'g7-' + (r.ours ? 'ours' : r.g); }
  function nm(r) { return r.n.replace(' (ours)', '').replace(' (max)', '').replace(' (normal)', ' n.'); }
  function nm8(r, html) {   // the reasoning level of the GPT judges, as the picker says
    var n = r.n.replace(' (ours)', ''), m = n.match(/^(GPT-[^ ]+) \((max|normal)\)$/), R = O.v8rsn;
    if (!m) return n; if (R === 'full') return n;
    if (R === 'short' || !html) return m[1] + (m[2] === 'normal' ? ' n.' : '');
    return R === 'tag' ? m[1] + ' <em class="g8-rtag">' + m[2] + '</em>' : m[1] + '<sub class="g8-rsub">' + m[2] + '</sub>';
  }
  function sv(w, h, body) { return '<svg class="g7-svg" viewBox="0 0 ' + w + ' ' + h + '" width="100%" preserveAspectRatio="xMidYMid meet">' + body + '</svg>'; }
  function T(x, y, t, cls, anc) { return '<text x="' + x + '" y="' + y + '" class="' + (cls || '') + '" text-anchor="' + (anc || 'start') + '">' + t + '</text>'; }
  function axisY(b) { return b === 'dci' ? { lo: 0, hi: 0.6, ticks: [0, .2, .4, .6], lab: 'caption-level Kendall τb' } : { lo: 0.4, hi: 0.7, ticks: [.4, .5, .6, .7], lab: 'battle accuracy' }; }
  // A · Pareto scatter: agreement vs cost, FEICE's dominated region shaded
  function gA(b, RS, small) {
    var d = DATA[b], ci = d.cols.length - 1, A = axisY(b), W = small ? 460 : 860, H = small ? 330 : 330, m = { l: 50, r: 16, t: 18, b: 42 };
    var pts = (RS || g7rows(b, 1)).filter(function (r) { return r.v[ci] != null; });
    var x0 = Math.log10(0.08), x1 = Math.log10(300);
    function X(v) { return m.l + (Math.log10(v) - x0) / (x1 - x0) * (W - m.l - m.r); }
    function Y(v) { return H - m.b - (Math.max(A.lo - 0.03, v) - A.lo) / (A.hi - A.lo) * (H - m.t - m.b); }
    var F = pts.filter(function (r) { return r.ours; })[0], fx = X(num(F.v[ci])), fy = Y(num(F.v[d.main]));
    var o = '<rect class="g7-dom" x="' + fx + '" y="' + fy + '" width="' + (W - m.r - fx) + '" height="' + (H - m.b - fy) + '"/>' + T(W - m.r - 8, H - m.b - 10, small ? 'worse and costlier than FEICE' : 'worse and more expensive than FEICE', 'g7-domt', 'end');
    A.ticks.forEach(function (t) { o += '<line class="g7-grid" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t) + '" y2="' + Y(t) + '"/>' + T(m.l - 8, Y(t) + 4, fr(String(t)), 'g7-tk', 'end'); });
    [0.1, 1, 10, 100].forEach(function (t) { o += T(X(t), H - m.b + 18, '$' + t, 'g7-tk', 'middle'); });
    o += T((m.l + W) / 2, H - 6, small ? 'cost (USD, log) →' : 'evaluation cost on the benchmark (USD, log) →', 'g7-ax', 'middle');
    if (d.human) o += '<line class="g7-hum" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(num(d.human[1])) + '" y2="' + Y(num(d.human[1])) + '"/>' + T(m.l + 6, Y(num(d.human[1])) - 5, 'annotators ' + fr(d.human[1]), 'g7-humt');
    var lab = small ? {} : b === 'dci' ? { 'GPT-6-Luna matcher': 1, 'GPT-6.1-Terra (max)': 1, 'CAPTURE': 1 } : { 'GPT-6.1-Terra (max)': 1, 'GPT-6-Luna (max)': 1, 'GPT-6-Luna matcher': 1, 'CAPTURE': 1 };
    pts.slice().reverse().forEach(function (r) { var x = X(num(r.v[ci])), y = Y(num(r.v[d.main])); o += '<circle class="g7-pt ' + g7c(r) + '" data-n="' + r.n + '" cx="' + x + '" cy="' + y + '" r="' + (r.ours ? 8 : 5) + '"><title>' + r.n + ' · ' + fr(r.v[d.main]) + ' · $' + r.v[ci] + '</title></circle>'; if (lab[r.n]) o += x > W - 170 ? T(x - 8, y - 9, nm(r), 'g7-pl', 'end') : T(x + 8, y - 7, nm(r), 'g7-pl'); });
    o += T(fx + 12, fy - 10, 'FEICE', 'g7-fl');
    var cmp = b === 'dci' ? 'GPT-6-Luna matcher' : 'GPT-6.1-Terra (max)', cr = pts.filter(function (r) { return r.n === cmp; })[0] || pts.filter(function (r) { return !r.ours; })[0], cx = X(num(cr.v[ci])), cy = Y(num(cr.v[d.main])); if (small) o += T(cx + (cx > W - 120 ? -8 : 8), cy - 8, nm(cr), 'g7-pl', cx > W - 120 ? 'end' : 'start');
    o += '<path class="g7-arr" d="M' + (cx - 10) + ' ' + (cy + (b === 'dci' ? 2 : 4)) + ' Q ' + ((cx + fx) / 2) + ' ' + (Math.max(cy, fy) + 34) + ' ' + (fx + 12) + ' ' + (fy + 6) + '" marker-end="url(#g7ah)"/>';
    o += T((cx + fx) / 2, Math.max(cy, fy) + 32, b === 'dci' ? '≈' + xcost('dci', cr.n) + '× cheaper' + (small ? '' : ', and higher') : xcost('cap', cr.n) + '× cheaper' + (small ? '' : ', −' + (num(cr.v[0]) - num(F.v[0])).toFixed(3).replace(/^0/, '') + ' (not significant)'), 'g7-ann', 'middle');
    return sv(W, H, '<defs><marker id="g7ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="g7-ahp"/></marker></defs>' + o);
  }
  // B · columns, sorted (wide)
  function gB(b, RS, small) {
    var d = DATA[b], A = axisY(b), rs = RS || g7rows(b), W = small ? 470 : 860, H = small ? 330 : 300, m = { l: 40, r: 8, t: 22, b: small ? 104 : 92 }, n = rs.length, bw = (W - m.l - m.r) / n;
    function Y(v) { return H - m.b - (Math.max(A.lo, v) - A.lo) / (A.hi - A.lo) * (H - m.t - m.b); }
    var o = '';
    A.ticks.forEach(function (t) { o += '<line class="g7-grid" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t) + '" y2="' + Y(t) + '"/>' + T(m.l - 7, Y(t) + 4, fr(String(t)), 'g7-tk', 'end'); });
    if (d.human) o += '<line class="g7-hum" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(num(d.human[1])) + '" y2="' + Y(num(d.human[1])) + '"/>' + T(W - m.r, Y(num(d.human[1])) - 5, 'annotators ' + fr(d.human[1]), 'g7-humt', 'end');
    rs.forEach(function (r, i) { var v = num(r.v[d.main]), x = m.l + i * bw + bw * 0.18, w = bw * 0.64, y = Y(v);
      o += '<rect class="g7-bar ' + g7c(r) + '" data-n="' + r.n + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (H - m.b - y) + '" rx="3"/>' + T(x + w / 2, y - 5, fr(r.v[d.main]), r.ours ? 'g7-vo' : 'g7-v', 'middle') +
        '<text class="g7-xl' + (r.ours ? ' g7-xlo' : '') + '" transform="translate(' + (x + w / 2 + 3) + ' ' + (H - m.b + 12) + ') rotate(-38)" text-anchor="end">' + nm(r) + '</text>'; });
    return sv(W, H, o);
  }
  // C · distance to FEICE (zero = FEICE)
  function gC(b) {
    var d = DATA[b], F = num(get(b, F_)[d.main]), rs = g7rows(b).filter(function (r) { return !r.ours; }), W = 860, rh = 22, H = 40 + rs.length * rh, L = 190, R = W - 70;
    var lo = b === 'dci' ? -0.36 : -0.1, hi = b === 'dci' ? 0.02 : 0.02; function X(v) { return L + (v - lo) / (hi - lo) * (R - L); }
    var o = '<line class="g7-zero" x1="' + X(0) + '" x2="' + X(0) + '" y1="16" y2="' + (H - 6) + '"/>' + T(X(0), 12, 'FEICE ' + fr(String(F)), 'g7-fl', 'middle');
    (b === 'dci' ? [-0.3, -0.2, -0.1] : [-0.08, -0.04]).forEach(function (t) { o += '<line class="g7-grid" x1="' + X(t) + '" x2="' + X(t) + '" y1="22" y2="' + (H - 6) + '"/>' + T(X(t), H + 0, '−' + String(Math.abs(t)).replace(/^0/, ''), 'g7-tk', 'middle'); });
    rs.forEach(function (r, i) { var dv = num(r.v[d.main]) - F, y = 26 + i * rh, x = X(Math.min(0, dv)), w = Math.abs(X(dv) - X(0));
      o += T(L - 10, y + 11, nm(r), 'g7-rn' + (r.g === 'judge' ? ' g7-mut' : ''), 'end') + '<rect class="g7-bar ' + g7c(r) + '" x="' + x + '" y="' + (y + 3) + '" width="' + Math.max(w, 1.5) + '" height="' + (rh - 8) + '" rx="2"/>' +
        T(dv >= 0 ? X(dv) + 6 : X(0) + 8, y + 11, (dv >= 0 ? '+' : '−') + Math.abs(dv).toFixed(3).replace(/^0/, ''), 'g7-v' + (dv >= 0 ? ' g7-pos' : '')); });
    return sv(W, H + 8, o);
  }
  // D · lanes: one horizontal axis, one lane per family, FEICE as a line across
  function gD(b) {
    var d = DATA[b], A = axisY(b), rs = g7rows(b, 1), W = 860, lanes = [['classical', 'classical metrics'], ['ext', 'SPICE extensions'], ['judge', 'VLM judges']], lh = 46, H = 52 + lanes.length * lh, L = 150, R = W - 30;
    var lo = b === 'dci' ? -0.05 : 0.36; function X(v) { return L + (Math.max(lo, v) - lo) / (A.hi - lo) * (R - L); }
    var F = num(get(b, F_)[d.main]), o = '';
    A.ticks.forEach(function (t) { o += '<line class="g7-grid" x1="' + X(t) + '" x2="' + X(t) + '" y1="14" y2="' + (H - 18) + '"/>' + T(X(t), H - 4, fr(String(t)), 'g7-tk', 'middle'); });
    if (d.human) o += '<line class="g7-hum" x1="' + X(num(d.human[1])) + '" x2="' + X(num(d.human[1])) + '" y1="14" y2="' + (H - 18) + '"/>' + T(X(num(d.human[1])) + 4, 12, 'annotators', 'g7-humt');
    lanes.forEach(function (ln, li) { var y = 34 + li * lh + lh / 2, mem = rs.filter(function (r) { return r.g === ln[0] && !r.ours; });
      o += '<line class="g7-lane" x1="' + L + '" x2="' + R + '" y1="' + y + '" y2="' + y + '"/>' + T(L - 12, y + 4, ln[1], 'g7-rn', 'end');
      mem.forEach(function (r, k) { o += '<circle class="g7-pt ' + g7c(r) + '" cx="' + X(num(r.v[d.main])) + '" cy="' + (y + (k % 2 ? 5 : -5)) + '" r="6"><title>' + r.n + ' · ' + fr(r.v[d.main]) + '</title></circle>'; });
      var best = mem[0]; if (best) o += T(X(num(best.v[d.main])), y - 13, nm(best) + ' ' + fr(best.v[d.main]), 'g7-pl', 'middle'); });
    o += '<line class="g7-fline" x1="' + X(F) + '" x2="' + X(F) + '" y1="14" y2="' + (H - 18) + '"/>' + T(X(F), 10, 'FEICE ' + fr(String(F)), 'g7-fl', 'middle');
    return sv(W, H, o);
  }
  // E · best of each family against FEICE
  function gE(b) {
    var d = DATA[b], A = axisY(b), rs = g7rows(b, 1), F = num(get(b, F_)[d.main]), fams = [['classical', 'best classical'], ['ext', 'best SPICE ext. / matcher'], ['judge', 'best VLM judge']];
    var W = 860, H = 230, gw = (W - 40) / 3, m = { t: 26, b: 52 }; function Y(v) { return H - m.b - (Math.max(A.lo, v) - A.lo) / (A.hi - A.lo) * (H - m.t - m.b); }
    var o = '';
    fams.forEach(function (f, i) { var best = rs.filter(function (r) { return r.g === f[0] && !r.ours; })[0], x = 20 + i * gw + gw / 2, bv = num(best.v[d.main]), diff = F - bv;
      [[best, x - 62, bv], [{ ours: 1 }, x + 14, F]].forEach(function (q) { var y = Y(q[2]); o += '<rect class="g7-bar ' + (q[0].ours ? 'g7-ours' : g7c(q[0])) + '" x="' + q[1] + '" y="' + y + '" width="40" height="' + (H - m.b - y) + '" rx="3"/>' + T(q[1] + 20, y - 6, fr(q[2].toFixed(3)), q[0].ours ? 'g7-vo' : 'g7-v', 'middle'); });
      o += T(x - 42, H - m.b + 16, nm(best).replace('GPT-6-Luna ', ''), 'g7-xl', 'middle') + T(x + 34, H - m.b + 16, 'FEICE', 'g7-xlo', 'middle') + T(x, H - 10, f[1], 'g7-rn g7-mut', 'middle');
      o += '<text class="g7-delta' + (diff < 0 ? ' g7-neg' : '') + '" x="' + (x + 64) + '" y="' + (Y(Math.max(F, bv)) + 10) + '">' + (diff >= 0 ? '+' : '−') + Math.abs(diff).toFixed(3).replace(/^0/, '') + '</text>'; });
    o += '<line class="g7-base" x1="10" x2="' + (W - 10) + '" y1="' + (H - m.b) + '" y2="' + (H - m.b) + '"/>';
    return sv(W, H, o);
  }
  // F · slope chart, DCI-Ratings → CapArena (ranks)
  function gF() {
    var names = rows('dci', 1).map(function (r) { return r.n; }).filter(function (n) { return get('cap', n); });
    var sel = shown('dci').map(function (r) { return r.n; }).concat(shown('cap').map(function (r) { return r.n; }));
    names = names.filter(function (n) { return sel.indexOf(n) >= 0; });
    function rk(b) { var arr = names.slice().sort(function (x, y) { return num(get(b, y)[0]) - num(get(b, x)[0]); }); var o = {}; arr.forEach(function (n, i) { o[n] = i; }); return o; }
    var r1 = rk('dci'), r2 = rk('cap'), W = 860, rh = 22, H = 40 + names.length * rh, X1 = 330, X2 = 530, o = T(X1, 14, 'DCI-Ratings · factual overlap', 'g7-ax', 'middle') + T(X2, 14, 'CapArena · holistic preference', 'g7-ax', 'middle');
    names.forEach(function (n) { var r = rows('dci', 1).filter(function (x) { return x.n === n; })[0], y1 = 32 + r1[n] * rh, y2 = 32 + r2[n] * rh, c = g7c(r);
      o += '<line class="g7-slope ' + c + '" x1="' + X1 + '" y1="' + y1 + '" x2="' + X2 + '" y2="' + y2 + '"/><circle class="g7-pt ' + c + '" cx="' + X1 + '" cy="' + y1 + '" r="' + (r.ours ? 6 : 4) + '"/><circle class="g7-pt ' + c + '" cx="' + X2 + '" cy="' + y2 + '" r="' + (r.ours ? 6 : 4) + '"/>' +
        T(X1 - 12, y1 + 4, nm(r) + '  ' + fr(get('dci', n)[0]), 'g7-rn' + (r.ours ? ' g7-flb' : r.g === 'judge' ? ' g7-mut' : ''), 'end') + T(X2 + 12, y2 + 4, fr(get('cap', n)[0]) + '  ' + nm(r), 'g7-rn' + (r.ours ? ' g7-flb' : r.g === 'judge' ? ' g7-mut' : '')); });
    return sv(W, H, o);
  }
  // G · table with inline bars
  function gG(b, RS) {
    var d = DATA[b], A = axisY(b), rs = RS || g7rows(b), ci = d.cols.length - 1;
    var h = '<table class="g7-tab"><thead><tr><th>Method</th><th>' + (b === 'dci' ? 'caption τ<sub>b</sub>' : 'accuracy') + '</th><th></th><th>' + (b === 'dci' ? 'model τ<sub>b</sub>' : 'model τ<sub>b</sub>') + '</th><th>USD</th></tr></thead><tbody>';
    rs.forEach(function (r) { var v = num(r.v[d.main]); h += '<tr data-n="' + r.n + '" class="' + (r.ours ? 'g7-tro' : 'g7-tr-' + r.g) + '"><td><i class="rl4-sw rl4-f-' + (r.ours ? 'ours' : r.g) + '"></i>' + nm(r) + '</td><td class="g7-n">' + fr(r.v[d.main]) + '</td><td class="g7-sb"><i class="' + g7c(r) + '" style="width:' + ((Math.max(A.lo, v) - A.lo) / (A.hi - A.lo) * 100) + '%"></i></td><td class="g7-n">' + fr(r.v[d.model]) + '</td><td class="g7-n g7-c">' + (r.v[ci] == null ? '–' : r.v[ci]) + '</td></tr>'; });
    return h + '</tbody></table>';
  }
  var G7D = [
    ['A', 'Pareto view', 'Agreement against cost. The shaded region is everything both worse and more expensive than FEICE; the arrow points from the closest rival.', gA, 'wide'],
    ['B', 'Columns, sorted', 'The classic ranking, turned horizontal so it is wide and short.', gB, 'wide'],
    ['G', 'Table with inline bars', 'A compact table where the main column carries a small bar.', gG, 'half'],
    ['F', 'Both benchmarks at once', 'Slope chart of ranks: FEICE first on factual overlap, second on holistic preference (both benchmarks, independent of the toggle).', gF, 'wide']];
  function GAL(host) {
    function draw() {
      host.innerHTML = '<div class="g7-bar0"><div class="rl6-sw g7-bt">' + ['dci', 'cap'].map(function (b) { return '<button type="button" data-b="' + b + '" aria-selected="' + (G7.b === b) + '">' + (b === 'dci' ? 'Factual overlap · DCI-Ratings' : 'Holistic preference · CapArena') + '</button>'; }).join('') + '</div><div class="rl6-lt">' + lgd() + '</div></div>' +
        '<div class="g7-grid">' + G7D.map(function (g) { return '<figure class="g7-card g7-' + g[4] + '"><figcaption><b>' + g[0] + ' · ' + g[1] + '</b><span>' + g[2] + '</span></figcaption>' + (g[0] === 'F' ? g[3]() : g[3](G7.b)) + '</figure>'; }).join('') +
        '<figure class="g7-card g7-wide g7-tabs"><figcaption><b>H · three tabs, as you suggested</b><span>Dual plot / bar plot / table in one figure, reusing A, B and G.</span></figcaption><div class="rl6-sw g7-ht"><button type="button" data-h="A" aria-selected="true">Dual plot</button><button type="button" data-h="B">Bar plot</button><button type="button" data-h="G">Table</button></div><div class="g7-hbody">' + gA(G7.b) + '</div></figure></div>';
    }
    host.addEventListener('click', function (e) {
      var t = e.target.closest('.g7-bt button'); if (t) { G7.b = t.dataset.b; draw(); return; }
      var hb = e.target.closest('.g7-ht button'); if (hb) { hb.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-selected', x === hb); }); host.querySelector('.g7-hbody').innerHTML = { A: gA, B: gB, G: gG }[hb.dataset.h](G7.b); }
    });
    return draw;
  }


  // =====================================================================================
  // v8 (27 Dec): G (table with inline bars) as the core, the cost plot small beside it.
  // Default rows = the paper's statistical-significance selection (§Statistical
  // significance): METEOR, SPICE and its extensions (BSSPICE, CAPTURE, LLM matcher), the
  // three strongest VLM judges of DCI-Ratings (G-VEval, GPT-6-Luna, GPT-6.1-Terra max);
  // on CapArena also every other VLM judge above 0.6 accuracy. ("Caption length" has no
  // row in the result tables, so it is left out.)
  // =====================================================================================
  var SIG8 = {
    dci: ['METEOR', 'SPICE', 'BSSPICE', 'CAPTURE', 'GPT-6-Luna matcher', 'G-VEval', 'GPT-6-Luna (max)', 'GPT-6.1-Terra (max)', F_],
    cap: ['METEOR', 'SPICE', 'BSSPICE', 'CAPTURE', 'GPT-6-Luna matcher', 'G-VEval', 'GPT-6-Luna (max)', 'GPT-6.1-Terra (max)', 'LLaVA-OneVision', 'LLaVA-Critic', 'Qwen2.5-VL', 'GPT-4o', 'GPT-6.1-Terra (normal)', F_] };
  var CK8 = 'feice-results-v8-custom';
  // one selection per benchmark ({dci: [...], cap: [...]}); an older single list counts for both
  var CUST8 = {};   // the page: the built-in selections (CUSTDEF)
  // the user's selections (27 Dec), one per benchmark
  var CUSTDEF = { dci: ['METEOR', 'BLEU', 'CIDEr', 'SPICE', 'GPT-6-Luna matcher', 'CAPTURE', 'BSSPICE', 'GPT-6.1-Terra (max)', 'GPT-6-Luna (max)', 'GPT-4o', 'G-VEval', 'VDC-Score', 'LLaVA-OneVision'],
    cap: ['METEOR', 'BLEU', 'CIDEr', 'SPICE', 'GPT-6-Luna matcher', 'CAPTURE', 'BSSPICE', 'GPT-6.1-Terra (max)', 'GPT-6-Luna (max)', 'GPT-4o', 'LLaVA-OneVision', 'GPT-6.1-Terra (normal)', 'VDC-Score', 'G-VEval', 'Qwen2.5-VL'] };
  function custDefault(b) { return CUSTDEF[b].slice(); }
  function custGet(b) { return CUST8[b] || custDefault(b); }
  function custSet(b, list) { if (list) CUST8[b] = list; else delete CUST8[b]; try { localStorage.setItem(CK8, JSON.stringify(CUST8)); } catch (e) {} }
  var V8S = { b: 'dci', all: false, jm: 'sel', tab: 'a', sort: null, pick: false, seen: { dci: true }, bubOff: false };
  function rows8(b) {
    var all = rows(b, 1), mode = V8S.all ? 'all' : O.v8sel;
    var cust = custGet(b);
    var rs = mode === 'all' ? all : mode === 'page' ? shown(b) : mode === 'custom' ? all.filter(function (r) { return r.ours || cust.indexOf(r.n) >= 0; }) : all.filter(function (r) { return SIG8[b].indexOf(r.n) >= 0; });
    if (V8S.jm === 'none') rs = rs.filter(function (r) { return r.g !== 'judge'; });
    if (V8S.jm === 'all') rs = rs.filter(function (r) { return r.g !== 'judge'; }).concat(all.filter(function (r) { return r.g === 'judge'; }));
    return rs.slice().sort(function (x, y) { return num(y.v[DATA[b].main]) - num(x.v[DATA[b].main]); });
  }
  // ---- colours: a hue per family, a shade per method (stable across benchmarks and filters)
  var PAL8 = { bo: { classical: '#3d7ab8', ext: '#d4862b' }, ta: { classical: '#2a8c86', ext: '#c99a2e' }, ir: { classical: '#5b6bbf', ext: '#c2604f' } };
  var MEM8 = (function () { var o = { classical: [], ext: [], judge: [] }, sc = {}; ['dci', 'cap'].forEach(function (b) { DATA[b].groups.forEach(function (g) { g[2].forEach(function (r) { if (r[3] !== 'ours' && o[g[0]].indexOf(r[0]) < 0) o[g[0]].push(r[0]); if (b === 'dci') sc[r[0]] = parseFloat(r[1][0]); }); }); }); Object.keys(o).forEach(function (f) { o[f].sort(function (x, y) { return (sc[y] || 0) - (sc[x] || 0); }); }); return o; })();   // shade order = strength on DCI-Ratings, darkest first
  function col8(r) {
    if (r.ours) return 'var(--purple)';
    var list = MEM8[r.g], k = list.indexOf(r.n), t = list.length > 1 ? k / (list.length - 1) : 0;
    if (r.g === 'judge') return O.v8jcol === 'flat' ? 'var(--rl4-judge)' : 'color-mix(in srgb, #5b616a ' + Math.round(100 - t * 70) + '%, #cfd2d7)';
    if (O.v8pal === 'flat') return r.g === 'ext' ? 'var(--rl4-ext)' : 'var(--rl4-classical)';
    return 'color-mix(in srgb, ' + PAL8[O.v8pal][r.g] + ' ' + Math.round(100 - t * 50) + '%, var(--card))';
  }
  function famCol8(f) { return f === 'judge' ? (O.v8jcol === 'flat' ? 'var(--rl4-judge)' : '#8a8f97') : O.v8pal === 'flat' ? (f === 'ext' ? 'var(--rl4-ext)' : 'var(--rl4-classical)') : PAL8[O.v8pal][f]; }
  // ---- plot: agreement vs cost, with style options
  function pA8(b, rs, H0) {
    var d = DATA[b], ci = d.cols.length - 1, A = axisY(b), W = 470, BR = O.v8arr === 'bracket', H = (H0 || 340) + (BR ? 30 : 0) + (O.v8arr === 'btop' ? 26 : 0), m = { l: O.v8ylab === 'on' ? 62 : 46, r: 14, t: O.v8arr === 'btop' ? 44 : 18, b: BR ? 72 : 42 };
    var pts = rs.filter(function (r) { return r.v[ci] != null; });
    if (O.v8y0 === 'tight') {
      var vals = pts.map(function (r) { return num(r.v[d.main]); }).concat(O.v8classic === 'lines' ? rs.filter(function (r) { return r.g === 'classical'; }).map(function (r) { return num(r.v[d.main]); }) : []);
      var lo = Math.floor((Math.min.apply(null, vals) - 0.02) / 0.05) * 0.05, hi = b === 'dci' ? 0.6 : 0.7, st = hi - lo > 0.35 ? 0.1 : 0.05, tk = [];
      for (var t = Math.ceil(lo / st - 1e-9) * st; t <= hi + 1e-9; t += st) tk.push(+t.toFixed(2));
      A = { lo: lo, hi: hi, ticks: tk };
    }
    var x0 = Math.log10(0.08), x1 = Math.log10(300);
    function X(v) { return m.l + (Math.log10(v) - x0) / (x1 - x0) * (W - m.l - m.r); }
    function Y(v) { return H - m.b - (Math.max(A.lo - 0.03, v) - A.lo) / (A.hi - A.lo) * (H - m.t - m.b); }
    var F = pts.filter(function (r) { return r.ours; })[0], fx = X(num(F.v[ci])), fy = Y(num(F.v[d.main])), o = '<rect class="g8-pa" x="' + m.l + '" y="' + (m.t - 6) + '" width="' + (W - m.l - m.r) + '" height="' + (H - m.b - m.t + 6) + '" rx="8"/>';
    var D = O.v8dom, DTX = { hl: 'higher cost, lower agreement', both: 'more expensive, less agreement', arrows: '↑ cost · ↓ agreement', rel: 'higher cost and lower agreement than FEICE', none: '' }[O.v8domtxt]; o += '<g class="g8-reg">';
    var rw = W - m.r - fx, rh = H - m.b - fy;
    if (D === 'outline') o += '<rect class="g8-rout" x="' + fx + '" y="' + fy + '" width="' + rw + '" height="' + rh + '" rx="6"/>' + T(W - m.r - 8, H - m.b - 10, DTX, 'g7-domt', 'end');
    if (D === 'gradient') o += '<defs><radialGradient id="g8rg" cx="0" cy="0" r="1" gradientUnits="objectBoundingBox"><stop offset="0" class="g8-rg0"/><stop offset="1" class="g8-rg1"/></radialGradient></defs><rect fill="url(#g8rg)" x="' + fx + '" y="' + fy + '" width="' + rw + '" height="' + rh + '"/>';
    if (D === 'corner') o += '<path class="g8-rc" d="M' + (fx + Math.min(90, rw)) + ' ' + fy + ' H' + fx + ' V' + (fy + Math.min(70, rh)) + '"/>' + T(fx + 8, fy + Math.min(70, rh) - 4, DTX, 'g8-qdt');
    if (D === 'shade' || D === 'shadeonly') o += '<rect class="g7-dom" x="' + fx + '" y="' + fy + '" width="' + (W - m.r - fx) + '" height="' + (H - m.b - fy) + '"/>' + (D === 'shade' ? T(W - m.r - 8, H - m.b - 10, DTX, 'g7-domt', 'end') : '');
    if (D === 'lines') o += '<path class="g8-qd" d="M' + fx + ' ' + m.t + ' V' + (H - m.b) + ' M' + m.l + ' ' + fy + ' H' + (W - m.r) + '"/>' + T(W - m.r - 6, (fy + H - m.b) / 2, 'lower agreement than FEICE', 'g8-qdt', 'end') + T(fx + 6, H - m.b - 6, 'costlier than FEICE →', 'g8-qdt');
    o += '</g>';
    A.ticks.forEach(function (t) { o += '<line class="g7-grid" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t) + '" y2="' + Y(t) + '"/>' + T(m.l - 8, Y(t) + 4, fr(String(t)), 'g7-tk', 'end'); });
    [0.1, 1, 10, 100].forEach(function (t) { o += T(X(t), H - m.b + 18, '$' + t, 'g7-tk', 'middle'); });
    o += T((m.l + W) / 2, H - m.b + 36, 'cost on the benchmark (USD, log) →', 'g7-ax', 'middle');
    if (O.v8ylab === 'on') { var yc = (m.t + H - m.b) / 2; o += '<text class="g7-ax" text-anchor="middle" transform="translate(14 ' + yc + ') rotate(-90)">' + (b === 'dci' ? 'agreement (Kendall τb) →' : 'agreement (accuracy) →') + '</text>'; }
    if (d.human && O.v8hum !== 'none') { var hy = Y(num(d.human[1])); o += '<line class="g7-hum' + (O.v8hum === 'full' ? '' : O.v8hum === 'light' ? ' g8-humlight' : ' g8-humsoft') + '" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + hy + '" y2="' + hy + '"/>' + (O.v8hum === 'line' ? '' : T(O.v8hump === 'right' ? W - m.r - 4 : m.l + 6, hy - 5, (O.v8hum === 'soft' ? 'humans ' : 'annotators ') + fr(d.human[1]), O.v8hum === 'full' ? 'g7-humt' : O.v8hum === 'light' ? 'g7-humt g8-humlt' : 'g8-humst', O.v8hump === 'right' ? 'end' : 'start')); }
    if (O.v8classic === 'lines') { var ly = [], lx = W - m.r - 4; rs.filter(function (r) { return r.g === 'classical'; }).sort(function (a, c) { return num(c.v[d.main]) - num(a.v[d.main]); }).forEach(function (r) { var y = Y(num(r.v[d.main])), x = lx; ly.forEach(function (q) { if (Math.abs(q[0] - y) < 11 && q[1] === x) x -= 56; }); ly.push([y, x, r.n]); o += '<line class="g8-cl" data-n="' + r.n + '" style="stroke:' + col8(r) + '" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + y + '" y2="' + y + '"/>' + T(x, y - 4, nm(r), 'g8-clt', 'end'); });
      // hit bands: each line owns the strip up to halfway to its neighbours, at most 7px either side
      var ys = ly.slice().sort(function (a, c) { return a[0] - c[0]; });
      ys.forEach(function (q, i) { var up = i ? Math.min(7, (q[0] - ys[i - 1][0]) / 2) : 7, dn = i < ys.length - 1 ? Math.min(7, (ys[i + 1][0] - q[0]) / 2) : 7; o += '<rect class="g8-clhit" data-n="' + q[2] + '" x="' + m.l + '" y="' + (q[0] - up) + '" width="' + (W - m.r - m.l) + '" height="' + (up + dn) + '"/>'; }); }
    pts.slice().reverse().forEach(function (r) { var x = X(num(r.v[ci])), y = Y(num(r.v[d.main])); o += '<circle class="g7-pt" data-v="' + fr(r.v[d.main]) + ' · $' + r.v[ci] + '" style="fill:' + col8(r) + '" data-n="' + r.n + '" cx="' + x + '" cy="' + y + '" r="' + (r.ours ? 8 : 5.5) + '"><title>' + r.n + ' · ' + fr(r.v[d.main]) + ' · $' + r.v[ci] + '</title></circle>'; });
    var FL = O.v8flab, ftxt = FL === 'value' ? 'FEICE ' + fr(F.v[d.main]) : 'FEICE';
    if (FL === 'pill') o += '<rect class="g8-fpill" x="' + (fx + 11) + '" y="' + (fy - 26) + '" width="52" height="19" rx="9.5"/>' + T(fx + 37, fy - 12.5, 'FEICE', 'g8-fpt', 'middle');
    else o += T(fx + 12, fy - 10, ftxt, 'g7-fl');
    var cmp = b === 'dci' ? 'GPT-6-Luna matcher' : 'GPT-6.1-Terra (max)', cr = pts.filter(function (r) { return r.n === cmp; })[0];
    if (cr && O.v8arr !== 'none') {
      var cx = X(num(cr.v[ci])), cy = Y(num(cr.v[d.main])), lt = (b === 'dci' ? '≈' : '') + xcost(b, cr.n) + '× cheaper';
      var rl = nm8(cr), rEnd = cx + 9 + rl.length * 6.2 > W - 4;   // flip the rival's label to the left when it would run past the plot
      o += T(cx + (rEnd ? -9 : 9), cy - 9, rl, 'g7-pl', rEnd ? 'end' : 'start');
      if (O.v8ann === 'text') { o += T(cx + (rEnd ? -9 : 9), cy + 15, (b === 'dci' ? '≈' : '') + xcost(b, cr.n) + '× FEICE’s cost', 'g8-anns', rEnd ? 'end' : 'start'); }
      else if (O.v8ann === 'none') {}
      // the "× cheaper" text goes to the first spot that touches no dot and no label
      var dots = pts.map(function (r) { return [X(num(r.v[ci])), Y(num(r.v[d.main]))]; }), tw = lt.length * 6.4, mx = (cx + fx) / 2, low = Math.max(cy, fy);
      var boxes = [[fx + 10, fy - 22, 50, 16], [rEnd ? cx - 9 - rl.length * 6.2 : cx + 9, cy - 21, rl.length * 6.2, 15]];
      function free(x, y) { var x0 = x - tw / 2, x1 = x + tw / 2, y0 = y - 11, y1 = y + 3; if (x0 < m.l + 2 || x1 > W - m.r - 2 || y0 < m.t || y1 > H - m.b - 2) return false;
        if ((ly || []).some(function (q) { return q[0] > y0 - 4 && q[0] < y1 + 4; })) return false;
        return !dots.some(function (q) { return q[0] > x0 - 7 && q[0] < x1 + 7 && q[1] > y0 - 7 && q[1] < y1 + 7; }) && !boxes.some(function (q) { return x1 > q[0] && x0 < q[0] + q[2] && y1 > q[1] && y0 < q[1] + q[3]; }); }
      var C = O.v8arr === 'straight' ? [[mx, (cy + fy) / 2 + 16], [mx, (cy + fy) / 2 - 8], [mx, low + 30], [mx, low + 46]] : [[mx, low + 30], [mx, low + 46], [mx, low + 62], [mx, Math.min(cy, fy) - 10], [fx + 12 + tw / 2, fy + 26], [mx, low + 80]];
      var at = C.filter(function (c) { return free(c[0], c[1]); })[0] || C[0];
      var SA = O.v8ann === 'full' || O.v8ann === 'soft', ctrl = at[1] > low ? Math.max(low + 34, low + 2 * (at[1] - low) - 26) : low + 34;
      // the arrow leaves the rival's dot and ends at FEICE's dot, each end on the dot's edge, aimed along the curve
      function edge(px, py, r) { var dx = mx - px, dy = ctrl - py, L = Math.sqrt(dx * dx + dy * dy) || 1; return [px + dx / L * r, py + dy / L * r]; }
      var a0 = edge(cx, cy, 8.5), a1 = edge(fx, fy, 12);
      if (SA && O.v8arr === 'curve') o += '<path class="g7-arr' + (O.v8ann === 'soft' ? ' g8-arrs' : '') + '" d="M' + a0[0].toFixed(1) + ' ' + a0[1].toFixed(1) + ' Q ' + mx + ' ' + ctrl + ' ' + a1[0].toFixed(1) + ' ' + a1[1].toFixed(1) + '" marker-end="url(#g8ah)"/>';
      if (SA && O.v8arr === 'straight') o += '<path class="g8-sarr" d="M' + (cx - 9) + ' ' + cy + ' L' + (fx + 12) + ' ' + fy + '" marker-end="url(#g8ah)"/>';
      if (SA && (O.v8arr === 'curve' || O.v8arr === 'straight')) o += '<text x="' + at[0] + '" y="' + at[1] + '" class="' + (O.v8ann === 'soft' ? 'g8-anns' : 'g7-ann') + ' g8-annh" text-anchor="middle">' + lt + '</text>';
      if (O.v8arr === 'btop') { var ty = Math.min(cy, fy) - 30; o += '<path class="g8-brk" d="M' + fx + ' ' + (ty + 5) + ' V' + ty + ' H' + cx + ' V' + (ty + 5) + '"/>' + T((cx + fx) / 2, ty - 6, lt + ' than ' + nm(cr), 'g7-ann', 'middle'); }
      if (BR) o += '<path class="g8-brk" d="M' + fx + ' ' + (H - m.b + 46) + ' V' + (H - m.b + 51) + ' H' + cx + ' V' + (H - m.b + 46) + '"/>' + T((cx + fx) / 2, H - m.b + 66, lt + ' than ' + nm(cr), 'g7-ann', 'middle');
    }
    return sv(W, H, '<defs><marker id="g8ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="g7-ahp"/></marker></defs>' + o);
  }
  function pB8(b, rs, H0) {
    var d = DATA[b], A = axisY(b), W = 470, H = H0 || 300, n = rs.length, first = rs.length ? nm8(rs[0]).length : 8;
    var m = { l: Math.max(O.v8ylab === 'on' ? 58 : 44, Math.round(first * 4.6) - 6), r: 8, t: 26, b: 104 }, bw = (W - m.l - m.r) / n;
    function Y(v) { return H - m.b - (Math.max(A.lo, v) - A.lo) / (A.hi - A.lo) * (H - m.t - m.b); }
    var o = '', geo = rs.map(function (r, i) { var x = m.l + i * bw + bw * 0.16, w = bw * 0.68; return { r: r, x: x, w: w, cx: x + w / 2, y: Y(num(r.v[d.main])) }; });
    A.ticks.forEach(function (t) { o += '<line class="g7-grid" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t) + '" y2="' + Y(t) + '"/>' + T(m.l - 7, Y(t) + 4, fr(String(t)), 'g7-tk', 'end'); });
    if (O.v8ylab === 'on') { var yc = (m.t + H - m.b) / 2; o += '<text class="g7-ax" text-anchor="middle" transform="translate(' + (m.l - 40) + ' ' + yc + ') rotate(-90)">' + (b === 'dci' ? 'agreement (Kendall τb) →' : 'agreement (accuracy) →') + '</text>'; }
    // FEICE's value: above its bar, or above the taller neighbours with a short leader when they would overlap it
    var fi = geo.map(function (g) { return g.r.ours; }).indexOf(true), lab = null;
    if (fi >= 0) { var g = geo[fi], top = g.y; [fi - 1, fi + 1].forEach(function (k) { if (geo[k] && Math.abs(geo[k].cx - g.cx) < 24) top = Math.min(top, geo[k].y); }); lab = { x: g.cx, y: top - (top < g.y ? 8 : 5), lead: top < g.y, y0: g.y }; }
    if (d.human && O.v8hum !== 'none') {
      var hy = Y(num(d.human[1])), right = O.v8hump === 'right' || (lab && Math.abs(lab.y - hy) < 16 && lab.x < m.l + 150);
      o += '<line class="g7-hum' + (O.v8hum === 'full' ? '' : O.v8hum === 'light' ? ' g8-humlight' : ' g8-humsoft') + '" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + hy + '" y2="' + hy + '"/>' + (O.v8hum === 'line' ? '' : T(right ? W - m.r - 4 : m.l + 6, hy - 5, (O.v8hum === 'soft' ? 'humans ' : 'annotators ') + fr(d.human[1]), O.v8hum === 'light' ? 'g7-humt g8-humlt' : 'g7-humt', right ? 'end' : 'start'));
    }
    geo.forEach(function (g) { var r = g.r;
      o += '<rect class="g7-bar" data-n="' + r.n + '" style="fill:' + col8(r) + '" x="' + g.x + '" y="' + g.y + '" width="' + g.w + '" height="' + (H - m.b - g.y) + '" rx="2.5"/>' + (n <= 10 && !r.ours ? T(g.cx, g.y - 4, fr(r.v[d.main]), 'g8-cv', 'middle') : '') +
        '<text class="g7-xl' + (r.ours ? ' g7-xlo' : '') + '" transform="translate(' + (g.cx + 3) + ' ' + (H - m.b + 10) + ') rotate(-45)" text-anchor="end">' + nm8(r) + '</text>'; });
    if (lab) o += (lab.lead ? '<line class="g8-lead" x1="' + lab.x + '" x2="' + lab.x + '" y1="' + (lab.y + 2) + '" y2="' + (lab.y0 - 1) + '"/>' : '') + '<text class="g8-cvo" x="' + Math.max(lab.x, m.l + 17) + '" y="' + lab.y + '" text-anchor="middle">' + fr(geo[fi].r.v[d.main]) + '</text>';
    return sv(W, H, o);
  }
  // ---- table
  var C8 = { dci: { cur: [0, 2, 5], rho: [0, 1, 2, 5], min: [0, 5], all: [0, 1, 2, 3, 4, 5] }, cap: { cur: [0, 1, 4], rho: [0, 1, 2, 4], min: [0, 4], all: [0, 1, 2, 3, 4] } };
  var CN8 = { dci: ['caption τ<sub>b</sub>', 'caption ρ', 'model τ<sub>b</sub>', 'model ρ', 'H100·h', 'USD'], cap: ['accuracy', 'model τ<sub>b</sub>', 'model ρ', 'H100·h', 'USD'] };
  function tG8(b, rs) {
    var d = DATA[b], A = axisY(b), CI = C8[b][O.v8cols].slice(), sort = V8S.sort || O.v8sort, R = {}, hI = b === 'dci' ? 4 : 3;
    if (O.v8h === 'on' && CI.indexOf(hI) < 0) CI.splice(CI.length - 1, 0, hI);
    var NARROW = V8S.narrow;   // phone: no cost group, no inline bar
    if (NARROW) CI = CI.filter(function (c) { return !d.cols[c][2]; });
    var DEC = O.v8dec === 'off' ? null : O.v8dec === 'feice' ? ['GPT-6-Luna matcher'] : ['SPICE', 'SPICE (DiscoSG)', 'GPT-6-Luna matcher'];
    CI.forEach(function (c) {
      var mn = !!d.cols[c][2], vals = rs.map(function (r) { return num(r.v[c]); }).filter(function (v) { return v != null; });
      var u = vals.filter(function (v, i) { return vals.indexOf(v) === i; }).sort(function (x, y) { return mn ? x - y : y - x; });
      rs.forEach(function (r) { var v = num(r.v[c]); if (v == null) return; var k = u.indexOf(v); if (k === 0) R[r.n + '|' + c] = 1; else if (k === 1) R[r.n + '|' + c] = 2; });
    });
    var list = rs.slice(), heads = null, dir = O.v8dir === 'asc' ? 1 : -1, mainv = function (r) { return num(r.v[d.main]); };
    if (sort !== 'score') sort = 'cat';
    if (sort === 'score') list.sort(function (x, y) { return dir * (mainv(x) - mainv(y)); });
    else {
      var ord = O.v8catord === 'paper' ? DATA[b].groups.map(function (g) { return g[0]; }) : ['classical', 'ext', 'judge'];
      var pos = {}; DATA[b].groups.forEach(function (g) { g[2].forEach(function (r, i) { pos[r[0]] = i; }); });
      var byS = O.v8catin === 'score';
      list.sort(function (x, y) { var gx = ord.indexOf(x.ours ? 'ext' : x.g), gy = ord.indexOf(y.ours ? 'ext' : y.g); return gx - gy || (byS ? dir * (mainv(x) - mainv(y)) : pos[x.n] - pos[y.n]); });
      heads = true;
    }
    var lvOf = function (c) { return d.cols[c][2] ? 'cost' : (b === 'dci' ? (c < 2 ? 'cap' : 'mod') : (c < 1 ? 'cap' : 'mod')); };
    var grp = '';
    if (O.v8lvl === 'on') { var runs = []; CI.forEach(function (c, k) { var g = lvOf(c), w = k === 0 && !NARROW ? 2 : 1; if (runs.length && runs[runs.length - 1][0] === g) runs[runs.length - 1][1] += w; else runs.push([g, w]); });
      grp = '<tr class="g8-lvl"><th></th>' + runs.map(function (x) { return '<th colspan="' + x[1] + '"><span>' + { cap: 'caption level', mod: 'model level', cost: 'cost' }[x[0]] + '</span></th>'; }).join('') + (DEC ? '<th></th>' : '') + '</tr>'; }
    // with the level row, each measure is named in full, and every group starts with a little extra room
    var LV = O.v8lvl === 'on', FULL = { dci: ['Kendall τ<sub>b</sub>', 'Spearman ρ', 'Kendall τ<sub>b</sub>', 'Spearman ρ', 'H100·h', 'USD'], cap: ['accuracy', 'Kendall τ<sub>b</sub>', 'Spearman ρ', 'H100·h', 'USD'] };
    var GS = {}; CI.forEach(function (c, k) { if (k > 0 && lvOf(c) !== lvOf(CI[k - 1])) GS[c] = 1; });
    var BC = O.v8barc;
    var h = '<table class="g7-tab g8-tab g8-th-' + O.v8th + ' g8-barc-' + BC + '"><thead>' + grp + '<tr><th>Method</th>' + CI.map(function (c, k) { var lbl = LV ? FULL[b][c] : CN8[b][c]; return k === 0 && !NARROW && (BC === 'span' || BC === 'line' || LV) ? '<th colspan="2" class="g8-thspan' + (LV ? ' g8-thc' : '') + '">' + lbl + '</th>' : '<th class="' + (k === 0 && BC === 'tint' ? 'g8-tcol' : '') + (GS[c] ? ' g8-gs' : '') + (LV ? ' g8-thc' : '') + '">' + lbl + '</th>' + (k === 0 && !NARROW ? '<th' + (BC === 'tint' ? ' class="g8-tcol"' : '') + '></th>' : ''); }).join('') + (DEC ? '<th class="g8-dech">fact-level<br>decomposition</th>' : '') + '</tr></thead><tbody>';
    var last = null;
    list.forEach(function (r) {
      var fam = r.ours ? 'ext' : r.g;
      if (heads && fam !== last) { h += '<tr class="g8-gh"><td colspan="' + (CI.length + 2 + (DEC ? 1 : 0)) + '"><i style="background:' + famCol8(fam) + '"></i>' + { classical: 'Classical metrics', ext: 'SPICE extensions (DiscoSG parser)', judge: 'VLM-as-a-judge' }[fam] + '</td></tr>'; last = fam; }
      var v = num(r.v[d.main]);
      h += '<tr data-n="' + r.n + '" class="' + (r.ours ? 'g8-tro' : 'g7-tr-' + r.g) + '"><td><i class="g8-sw" style="background:' + col8(r) + '"></i>' + nm8(r, 1) + '</td>' +
        CI.map(function (c, k) { var rk = R[r.n + '|' + c], cost = !!d.cols[c][2]; var cell = '<td class="g7-n' + (GS[c] ? ' g8-gs' : '') + ((O.v8numc === 'model' && lvOf(c) === 'mod') || (O.v8numc === 'mc' && lvOf(c) !== 'cap') ? ' g8-nc' : '') + (cost ? ' g7-c' : '') + (rk === 1 ? ' g8-b1' : rk === 2 ? ' g8-b2' : '') + '">' + (r.v[c] == null ? '–' : cost ? r.v[c] : fr(r.v[c])) + '</td>';
          if (k === 0 && BC === 'tint') cell = cell.replace('<td class="', '<td class="g8-tcol ');
          return cell + (k === 0 && !NARROW ? '<td class="g7-sb' + (BC === 'tint' ? ' g8-tcol' : '') + '"><i style="background:' + col8(r) + '; width:' + ((Math.max(A.lo, v) - A.lo) / (A.hi - A.lo) * 100) + '%"></i></td>' : ''); }).join('') + (DEC ? '<td class="g8-dec">' + (r.ours || DEC.indexOf(r.n) >= 0 ? '✓' : '') + '</td>' : '') + '</tr>';
    });
    return h + '</tbody></table>';
  }
  function fill8(b, rs) {
    var F = O.v8fill, d = DATA[b];
    if (F === 'cols') return '<div class="g8-fill"><div class="g8-fcap">Same rows, ranked</div>' + pB8(b, rs) + '</div>';
    if (F === 'keys') { var fams = ['classical', 'ext', 'judge']; return '<div class="g8-fill g8-keys">' + fams.map(function (f) { var mem = rs.filter(function (r) { return r.g === f && !r.ours; }); if (!mem.length) return ''; return '<div><b><i style="background:' + famCol8(f) + '"></i>' + { classical: 'classical', ext: 'SPICE extensions', judge: 'VLM judges' }[f] + '</b>' + mem.map(function (r) { return '<span data-n="' + r.n + '"><i style="background:' + col8(r) + '"></i>' + nm(r) + '</span>'; }).join('') + '</div>'; }).join('') + '</div>'; }
    if (F === 'tiles') {
      var Fr = rs.filter(function (r) { return r.ours; })[0], others = rs.filter(function (r) { return !r.ours; }), best = others[0], rank = rs.indexOf(Fr) + 1;
      var gap = num(Fr.v[d.main]) - num(best.v[d.main]), cmp = b === 'dci' ? 'GPT-6-Luna matcher' : 'GPT-6.1-Terra (max)';
      return '<div class="g8-fill g8-tiles"><div><b>#' + rank + '</b><span>of ' + rs.length + ' methods</span></div><div><b>' + (gap >= 0 ? '+' : '−') + Math.abs(gap).toFixed(3).replace(/^0/, '') + '</b><span>' + (gap >= 0 ? 'over' : 'behind') + ' ' + nm(best) + '</span></div><div><b>' + (b === 'dci' ? '≈' : '') + xcost(b, cmp) + '×</b><span>cheaper than ' + nm({ n: cmp }) + '</span></div></div>';
    }
    return '';
  }

  var FK9 = 'feice-results-foot';
  function footText(b, Pl) {
    var rowsT = (V8S.all ? 'All methods of the paper’s table' : { sig: 'Rows: the methods of the paper’s significance test', page: 'Rows: the page’s selection', custom: 'Rows: the selection for this benchmark', all: 'All methods of the paper’s table' }[O.v8sel]) + (V8S.jm === 'none' ? ', VLM judges hidden' : V8S.jm === 'all' ? ', all VLM judges' : '');
    var dash = O.v8classic === 'lines' && Pl !== 'cols';
    if (O.v9foot === 'short') return 'Bold: best; underlined: second (USD: cheapest). Classical metrics run on CPU, so they have no cost' + (dash ? ' (dashed lines on the plot)' : '') + '.';
    if (O.v9foot === 'minimal') return 'Bold: best · underlined: second · classical metrics need no GPU' + (dash ? ' (dashed lines)' : '') + '.';
    if (O.v9foot === 'mine') { var t = null; try { t = JSON.parse(localStorage.getItem(FK9) || '{}')[b]; } catch (e) {} if (t) return t; }
    return rowsT + '. Bold: best in the column; underlined: second (USD: cheapest). Classical metrics run on CPU, so no cost is reported for them' + (dash ? ' (dashed lines on the plot)' : '') + '.';
  }
  function footHTML(b, Pl) {
    if (O.v9foot === 'off') return O.v8choose === 'dev' ? '<p class="g8-foot"><button type="button" class="g8-pickb g8-devl" aria-pressed="' + V8S.pick + '">dev · edit the ' + DATA[b].name + ' selection</button></p>' : '';
    return '<p class="g8-foot"><span class="g9-ft"' + (O.v9foot === 'mine' ? ' contenteditable="true" spellcheck="false" title="click to edit; saved in this browser, one per benchmark"' : '') + '>' + footText(b, Pl) + '</span>' + (O.v9foot === 'mine' ? ' <button type="button" class="g8-pk-act g9-ftreset">reset</button>' : '') + (O.v8choose === 'dev' ? ' <button type="button" class="g8-pickb g8-devl" aria-pressed="' + V8S.pick + '">dev · edit the ' + DATA[b].name + ' selection</button>' : '') + '</p>';
  }
  function V8(host) {
    var lastO = {};
    if ('IntersectionObserver' in window) { var io9 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { host.classList.add('g9-inview'); io9.disconnect(); } }, { threshold: 0.4 }); io9.observe(host); }
    function draw() {
      V8S.narrow = host.clientWidth > 0 && host.clientWidth < 560;
      ['v8sort', 'v8plot'].forEach(function (k) { if (lastO[k] !== undefined && lastO[k] !== O[k]) { if (k === 'v8sort') V8S.sort = null; else V8S.plot = null; } lastO[k] = O[k]; });
      var b = V8S.b, rs = rows8(b), L = O.v8lay, Pl = V8S.plot || O.v8plot, long = rs.length > 12, sort = V8S.sort || O.v8sort;
      if (sort !== 'score') sort = 'cat';
      function segs(lbl, k, items, cur) { return '<div class="g8-row"><span>' + lbl + '</span><div class="g8-seg2">' + items.map(function (x) { return '<button type="button" data-' + k + '="' + x[0] + '" aria-pressed="' + (cur === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>'; }
      function jctl(box) {
        var J = V8S.jm, U = O.v8jui;
        if (U === 'combo') {
          var TX = { short: ['VLM judges', 'selection', 'all'], medium: ['Include VLM judges', 'selection', 'all'], long: ['Also compare with VLM judges', 'the strongest, as in the paper', 'all variants'] }[O.v8jtxt], on = J !== 'none';
          var inc = O.v8jinc === 'tick' ? '<label class="g8-inc"><input type="checkbox" data-jck="1"' + (on ? ' checked' : '') + '> ' + TX[0] + '</label>'
            : '<label class="g8-inc"><button type="button" class="g8-switch" data-j="' + (on ? 'none' : (V8S.lastJ || 'sel')) + '" aria-pressed="' + on + '"><i></i></button> ' + TX[0] + '</label>';
          var sc = O.v8jscope === 'radio' ? '<span class="g8-jr">' + [['sel', TX[1]], ['all', TX[2]]].map(function (x) { return '<label><input type="radio" name="g8jr2" data-jr="' + x[0] + '"' + (J === x[0] ? ' checked' : '') + (on ? '' : ' disabled') + '> ' + x[1] + '</label>'; }).join('') + '</span>'
            : '<span class="' + (O.v8jscope === 'tabs' ? 'g8-utab' : 'g8-seg2 g8-mini') + '">' + [['sel', TX[1]], ['all', TX[2]]].map(function (x) { return '<button type="button" data-j="' + x[0] + '" aria-pressed="' + (J === x[0]) + '"' + (on ? '' : ' disabled') + '>' + x[1] + '</button>'; }).join('') + '</span>';
          return '<div class="g8-row g8-row-top"><span>' + (box ? 'Methods' : '') + '</span><div class="g8-combo g8-combo-' + O.v8jlines + (on ? '' : ' g8-off') + '">' + inc + sc + '</div></div>';
        }
        if (U === 'switch') return '<div class="g8-row"><span>VLM judges</span><div class="g8-jsw"><button type="button" class="g8-switch" data-j="' + (J === 'none' ? 'sel' : 'none') + '" aria-pressed="' + (J !== 'none') + '"><i></i></button>' + (J !== 'none' ? '<div class="g8-seg2 g8-mini">' + [['sel', 'selection'], ['all', 'all']].map(function (x) { return '<button type="button" data-j="' + x[0] + '" aria-pressed="' + (J === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>' : '<em>metrics only</em>') + '</div></div>';
        if (U === 'check') return '<div class="g8-row"><span>Methods</span><div class="g8-jck"><label><input type="checkbox" data-jck="1"' + (J !== 'none' ? ' checked' : '') + '> include VLM judges</label>' + [['sel', 'selection'], ['all', 'all']].map(function (x) { return '<label class="' + (J === 'none' ? 'g8-dis' : '') + '"><input type="radio" name="g8jr" data-jr="' + x[0] + '"' + (J === x[0] ? ' checked' : '') + (J === 'none' ? ' disabled' : '') + '> ' + x[1] + '</label>'; }).join('') + '</div></div>';
        if (U === 'slider') { var k = { none: 0, sel: 1, all: 2 }[J]; return '<div class="g8-row"><span>VLM judges</span><div class="g8-sl"><input type="range" min="0" max="2" step="1" value="' + k + '" data-jsl="1"><div class="g8-sll"><b' + (k === 0 ? ' class="on"' : '') + '>none</b><b' + (k === 1 ? ' class="on"' : '') + '>selection</b><b' + (k === 2 ? ' class="on"' : '') + '>all</b></div></div></div>'; }
        if (U === 'chips') return '<div class="g8-row g8-row-top"><span>Compare to</span><div class="g8-chips">' + [['none', 'Metrics', 'classical + SPICE extensions'], ['sel', '+ main VLM judges', 'the strongest, as in the paper'], ['all', '+ every VLM judge', 'all ' + MEM8.judge.length + ' variants']].map(function (x) { return '<button type="button" data-j="' + x[0] + '" aria-pressed="' + (J === x[0]) + '"><b>' + x[1] + '</b><small>' + x[2] + '</small></button>'; }).join('') + '</div></div>';
        return segs(box ? 'Methods' : 'VLM judges', 'j', box ? [['none', 'metrics only'], ['sel', '+ selected VLM judges'], ['all', '+ all VLM judges']] : [['none', 'none'], ['sel', 'selection'], ['all', 'all']], J);
      }
      function ctlBar() { return '<div class="g8-ctl">' + segs('sort', 's', [['cat', 'category'], ['score', 'score']], sort) + jctl(false) + (O.v8choose === 'user' ? '<button type="button" class="g8-pickb" aria-pressed="' + V8S.pick + '">✎ choose methods</button>' : '') + '</div>'; }
      function ctlBox() { return '<div class="g8-box"><div class="g8-box-h">View</div>' + segs('Order', 's', [['cat', 'by category'], ['score', 'by score']], sort) +
        jctl(true) + segs('Plot', 'p', [['pareto', 'cost vs agreement'], ['cols', 'ranked columns']], Pl) +
        (O.v8choose === 'user' ? '<div class="g8-row g8-row-l"><button type="button" class="g8-pickb g8-pickl" aria-pressed="' + V8S.pick + '">✎ choose the methods</button></div>' : '') + '</div>'; }
      var growH = O.v8fill === 'grow' && long ? Math.min(760, 70 + rs.length * 27) : 0;
      var plot = function () { return Pl === 'cols' ? pB8(b, rs) : pA8(b, rs, growH); };
      var TB = O.v9tabs, TT = { dci: ['Factual overlap', 'DCI-Ratings', 'agreement with ratings of factual overlap'], cap: ['Holistic preference', 'CapArena', 'agreement with pairwise preferences'] };
      var tabs = TB === 'cards' ? '<div class="g9-tcards g8-bt">' + ['dci', 'cap'].map(function (x) { return '<button type="button" data-b="' + x + '" aria-selected="' + (b === x) + '"><small>' + (x === 'dci' ? '1' : '2') + ' / 2</small><b>' + TT[x][0] + '</b><span>' + TT[x][1] + ' · ' + TT[x][2] + '</span></button>'; }).join('') + '</div>'
        : TB === 'pills' ? '<div class="g9-tpills g8-bt">' + ['dci', 'cap'].map(function (x) { var other = b !== x, cue = other && !V8S.seen[x]; return '<button type="button" data-b="' + x + '" aria-selected="' + (b === x) + '"' + (cue ? ' class="g9-cue"' : '') + '><b>' + TT[x][0] + '</b> · ' + TT[x][1] + (cue && O.v9cue === 'dot' ? '<i class="g9-dot"></i>' : '') + '</button>'; }).join('') +
            (O.v9cue === 'bubble' && !V8S.bubOff && !V8S.seen[b === 'dci' ? 'cap' : 'dci'] ? '<div class="g9-bub g9-bub-' + (b === 'dci' ? 'r' : 'l') + '" role="note"><span>Also see <b>' + TT[b === 'dci' ? 'cap' : 'dci'][0].toLowerCase() + '</b></span><button type="button" class="g9-bubx" aria-label="dismiss">×</button></div>' : '') + '</div>'
        : '<div class="rl6-sw g8-bt">' + ['dci', 'cap'].map(function (x) { return '<button type="button" data-b="' + x + '" aria-selected="' + (b === x) + '">' + TT[x][0] + ' · ' + TT[x][1] + '</button>'; }).join('') + '</div>' + (TB === 'hint' ? '<span class="g9-hint">2 benchmarks — switch above</span>' : '');
      var head = '<div class="g8-top g9-top-' + TB + (TB === 'pills' ? ' g9-pill-' + O.v9pill : '') + '">' + tabs +
        (O.v8ui === 'bar' ? ctlBar() : '') + '</div>' + (V8S.pick ? pickPanel() : '');
      var body;
      if (L === 'tabs') {
        var tabs = [['a', 'Table'], ['b', 'Cost vs agreement'], ['c', 'Columns']];
        body = '<div class="rl6-sw g8-tt">' + tabs.map(function (t) { return '<button type="button" data-t="' + t[0] + '" aria-selected="' + (V8S.tab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
          '<div class="g8-tabbody">' + (V8S.tab === 'a' ? tG8(b, rs) : V8S.tab === 'b' ? pA8(b, rs) : pB8(b, rs)) + '</div>';
      } else if (L === 'stack') body = '<div class="g8-stack"><div class="g8-p g8-p-short">' + plot() + '</div>' + tG8(b, rs) + '</div>';
      else body = '<div class="g8-side g8-' + L + '"><div class="g8-t">' + tG8(b, rs) + '</div><div class="g8-p">' + (O.v8ui === 'box-top' ? ctlBox() : '') + plot() + (O.v8note === 'on' ? '<p class="g8-cap">' + (Pl === 'cols' ? 'Same rows, ranked.' : (O.v8dom === 'shadeonly' ? 'Shaded: worse and costlier than FEICE. ' : '') + 'Hover a row to find its dot.') + '</p>' : '') + (O.v8ui === 'box-under' ? ctlBox() : '') + (long && Pl !== 'cols' ? fill8(b, rs) : '') + '</div></div>';
      if ((L === 'tabs' || L === 'stack') && O.v8ui !== 'bar') body = ctlBox() + body;
      host.className = (host.className.replace(/ ?g9-cue-\S+/g, '') + ' g9-cue-' + O.v9cue).trim();
      host.className = (host.className.replace(/ ?g8-(tip|domh|pst|tst|sticky|short)-\S+/g, '') + ' g8-tip-' + O.v8tip + ' g8-domh-' + O.v8domh + ' g8-pst-' + O.v8pst + ' g8-tst-' + O.v8tst + ' g8-sticky-' + (O.v8sticky === 'cols' ? ((V8S.plot || O.v8plot) === 'cols' && V8S.jm !== 'none' ? 'on' : 'off') : O.v8sticky) + ' g8-short-' + O.v8short).trim();
      var close = O.v9close === 'on' ? '<p class="g9-close' + (O.v9arrow === 'on' ? ' g9-arr' : '') + '">' + (O.v9arrow === 'on' ? '<i>→</i>' : '') + '<span>' + QC[b][b === 'dci' ? O.qcd : O.qcc] + '</span></p>' : '';
      var html0 = head + body + (O.v9footpos === 'above' ? footHTML(b, Pl) + close : close + footHTML(b, Pl))+ '<div class="g8-tip"></div>';
      host.innerHTML = html0;
      // plot height follows the table (side layouts, cost plot): the right column ends with the table
      var glide = O.v8sticky === 'on' || (O.v8sticky === 'cols' && Pl === 'cols' && V8S.jm !== 'none');
      if (O.v8ph === 'auto' && (L === 'side' || L === 'flip' || L === 'narrow') && !(glide && Pl === 'cols')) {   // a gliding columns chart keeps its own height
        var tEl = host.querySelector('.g8-t'), pEl = host.querySelector('.g8-p'), svg = pEl && pEl.querySelector('svg.g7-svg'), bx = pEl && pEl.querySelector('.g8-box');
        if (tEl && svg) { var avail = tEl.offsetHeight - (bx ? bx.offsetHeight + 14 : 0) - (O.v8pst === 'card' ? 10 : 0), colW = svg.getBoundingClientRect().width || pEl.clientWidth;
          var minH = O.v8short === 'fit' ? 180 : 300;
          if (O.v8short === 'move' && bx && tEl.offsetHeight < pEl.offsetHeight) { tEl.appendChild(bx); bx.classList.add('g8-box-moved'); avail = tEl.offsetHeight - tEl.querySelector('table').offsetHeight + tEl.querySelector('table').offsetHeight; avail = tEl.offsetHeight; }
          var Hv = Math.max(minH, Math.min(900, avail * 470 / colW)); var tmp = document.createElement('div'); tmp.innerHTML = Pl === 'cols' ? pB8(b, rs, Hv) : pA8(b, rs, Hv - (O.v8arr === 'bracket' ? 30 : 0) - (O.v8arr === 'btop' ? 26 : 0)); svg.parentNode.replaceChild(tmp.firstChild, svg);
          if (O.v8short === 'grow') { var tb = tEl.querySelector('table'), gap = pEl.offsetHeight - tEl.offsetHeight, trs = tb.querySelectorAll('tbody tr[data-n]'); if (gap > 8 && trs.length) { var add = Math.min(14, gap / trs.length); trs.forEach(function (tr) { tr.style.height = (tr.offsetHeight + add) + 'px'; }); } }
        }
      }
    }
    host.addEventListener('click', function (e) {
      if (e.target.closest('.g9-bubx')) { V8S.bubOff = true; draw(); return; }
      var t = e.target.closest('.g8-bt button[data-b]'); if (t) { V8S.b = t.dataset.b; V8S.seen[V8S.b] = true; draw(); return; }
      var tt = e.target.closest('.g8-tt button'); if (tt) { V8S.tab = tt.dataset.t; draw(); return; }
      var sb = e.target.closest('.g8-seg button[data-s]'); if (sb) { V8S.sort = sb.dataset.s; draw(); return; }
      var jb = e.target.closest('button[data-j]'); if (jb) { if (jb.dataset.j !== 'none') V8S.lastJ = jb.dataset.j; V8S.jm = jb.dataset.j; draw(); return; }
      var pp = e.target.closest('button[data-p]'); if (pp) { V8S.plot = pp.dataset.p; draw(); return; }
      var s2 = e.target.closest('.g8-seg2 button[data-s]'); if (s2) { V8S.sort = s2.dataset.s; draw(); return; }
      var pb = e.target.closest('.g8-pickb'); if (pb) { V8S.pick = !V8S.pick; draw(); return; }
      if (e.target.closest('.g9-ftreset')) { var o3 = {}; try { o3 = JSON.parse(localStorage.getItem(FK9) || '{}'); } catch (x) {} delete o3[V8S.b]; try { localStorage.setItem(FK9, JSON.stringify(o3)); } catch (x) {} draw(); return; }
      var pa = e.target.closest('.g8-pk-act'); if (pa && pa.dataset.a === 'copy') { var txt = JSON.stringify({ dci: custGet('dci'), cap: custGet('cap') }); try { navigator.clipboard.writeText(txt); pa.textContent = 'copied'; } catch (x) { window.prompt('Selections', txt); } setTimeout(function () { pa.textContent = 'copy both selections'; }, 1500); return; }
      if (pa) { var a = pa.dataset.a; custSet(V8S.b, a === 'def' ? null : a === 'none' ? [] : MEM8.classical.concat(MEM8.ext, MEM8.judge)); O.v8sel = 'custom'; V8S.all = false; save(); draw(); }
    });
    host.addEventListener('focusout', function (e) { if (e.target.classList && e.target.classList.contains('g9-ft')) { var o2 = {}; try { o2 = JSON.parse(localStorage.getItem(FK9) || '{}'); } catch (x) {} o2[V8S.b] = e.target.textContent.trim(); try { localStorage.setItem(FK9, JSON.stringify(o2)); } catch (x) {} } });
    host.addEventListener('input', function (e) { if (e.target.hasAttribute('data-jsl')) { V8S.jm = ['none', 'sel', 'all'][+e.target.value]; draw(); } });
    host.addEventListener('change', function (e) {
      var k = e.target.getAttribute('data-k'); if (k) { V8S[k] = e.target.checked; draw(); return; }
      if (e.target.hasAttribute('data-jck')) { V8S.jm = e.target.checked ? (V8S.lastJ || 'sel') : 'none'; draw(); return; }
      if (e.target.hasAttribute('data-jr')) { V8S.jm = V8S.lastJ = e.target.getAttribute('data-jr'); draw(); return; }
      var m = e.target.getAttribute('data-m'); if (m) { var c = custGet(V8S.b).slice(), i = c.indexOf(m); if (e.target.checked && i < 0) c.push(m); if (!e.target.checked && i >= 0) c.splice(i, 1); custSet(V8S.b, c); O.v8sel = 'custom'; V8S.all = false; save(); draw(); }
    });
    function pickPanel() {
      var c = custGet(V8S.b), nob = rows(V8S.b, 1).map(function (r) { return r.n; });
      return '<div class="g8-pk"><div class="g8-pk-h">Selection for ' + DATA[V8S.b].name + ' <small>(one per benchmark, saved in this browser; FEICE always shown)</small><span><button type="button" class="g8-pk-act" data-a="copy">copy both selections</button><button type="button" class="g8-pk-act" data-a="def">default</button><button type="button" class="g8-pk-act" data-a="all">all</button><button type="button" class="g8-pk-act" data-a="none">none</button></span></div>' +
        [['classical', 'Classical metrics'], ['ext', 'SPICE extensions'], ['judge', 'VLM judges']].map(function (f) { return '<div class="g8-pk-f"><b><i style="background:' + famCol8(f[0]) + '"></i>' + f[1] + '</b>' + MEM8[f[0]].map(function (n) { var no = nob.indexOf(n) < 0; return '<label' + (no ? ' class="g8-dis" title="no result on this benchmark"' : '') + '><input type="checkbox" data-m="' + n + '"' + (c.indexOf(n) >= 0 ? ' checked' : '') + (no ? ' disabled' : '') + '>' + n + '</label>'; }).join('') + '</div>'; }).join('') + '</div>';
    }
    host.addEventListener('mouseover', function (e) {
      var el = e.target.closest('[data-n]'); host.querySelectorAll('.g8-on').forEach(function (x) { x.classList.remove('g8-on'); });
      var tip = host.querySelector('.g8-tip'); if (tip) tip.classList.remove('on');
      host.classList.remove('g8-fon');
      if (!el) return; var n = el.getAttribute('data-n'); if (n === F_) host.classList.add('g8-fon'); host.querySelectorAll('[data-n="' + n + '"]').forEach(function (x) { x.classList.add('g8-on'); });
      var dot = host.querySelector('circle.g7-pt[data-n="' + n + '"]'), inPlot = !!e.target.closest('.g8-p svg');
      if (dot && tip && inPlot) { var hr = host.getBoundingClientRect(), dr = dot.getBoundingClientRect(); tip.innerHTML = '<b>' + n.replace(' (ours)', '') + '</b>' + dot.getAttribute('data-v'); tip.style.left = (dr.left - hr.left + dr.width / 2) + 'px'; tip.style.top = (dr.top - hr.top - 8) + 'px'; tip.classList.add('on'); }
      else if (tip && el.classList.contains('g8-clhit')) { var hr2 = host.getBoundingClientRect(), ln = host.querySelector('line.g8-cl[data-n="' + n + '"]').getBoundingClientRect(), rr = rows(V8S.b, 1).filter(function (r) { return r.n === n; })[0]; tip.innerHTML = '<b>' + n + '</b>' + fr(rr.v[DATA[V8S.b].main]) + ' · no GPU'; tip.style.left = (e.clientX - hr2.left) + 'px'; tip.style.top = (ln.top - hr2.top - 6) + 'px'; tip.classList.add('on'); }
    });
    host.addEventListener('mouseleave', function () { host.querySelectorAll('.g8-on').forEach(function (x) { x.classList.remove('g8-on'); }); host.classList.remove('g8-fon'); var tip = host.querySelector('.g8-tip'); if (tip) tip.classList.remove('on'); });
    return draw;
  }


  // =====================================================================================
  // v9 (27 Dec): the final section = benchmarks & baselines text, the v8 card (tabs,
  // table + plot, closing sentence per tab), and one higher-level sentence (paper conclusion).
  // =====================================================================================
  var BIG9 = {
    paper: 'These results indicate that measuring reference-based factual overlap is not only a complement to holistic judgment but predicts it well. FEICE does so without seeing the image, at a fraction of the cost, and while returning an explicit fact-level decomposition of the score.',
    two: 'Reference-based factual overlap is not only a complement to holistic judgment: it predicts it well. FEICE measures it best, at a fraction of the cost, with every score decomposed into matched, missing and unsupported facts.',
    one: 'Best on factual overlap, competitive on holistic preference, with an explicit decomposition of every score at a fraction of the cost.' };
  var PTS9 = [['Factual overlap', 'FEICE measures factual overlap better than every metric and VLM judge, at both the caption and the model level.'],
    ['Holistic preference', 'Without seeing the image, it competes with the strongest VLM judges at a fraction of their cost.']];
  var BRIDGE9 = 'Measuring reference-based factual overlap is thus not only a complement to holistic judgment but predicts it well, while returning an explicit fact-level decomposition of every score.';
  function G9BIG(host) { return function () {
    var V = O.v9big, S = O.v9bigs, txt = BIG9[V];
    if (V === 'off') { host.innerHTML = ''; return; }
    if (S === 'key' && txt) txt = txt.replace('predicts it well', '<b>predicts it well</b>').replace('not only a complement to holistic judgment: it predicts it well', 'not only a complement to holistic judgment: <b>it predicts it well</b>');
    if (V === 'list' || V === 'duo') {
      var L = O.v9listl, pts = PTS9.map(function (p, i) { return '<li><span class="g9-pk">' + (L === 'label' ? '<b>' + (i + 1) + '</b>' + p[0] : L === 'num' ? '<b>' + (i + 1) + '</b>' : '') + '</span><span class="g9-pt">' + p[1] + '</span></li>'; }).join('');
      host.innerHTML = '<div class="g9-big g9-big-' + S + ' g9-' + V + ' g9-l-' + L + '"><ol>' + pts + '</ol><p class="g9-br">' + (S === 'key' ? BRIDGE9.replace('predicts it well', '<b>predicts it well</b>') : BRIDGE9) + '</p></div>';
      return;
    }
    host.innerHTML = '<p class="g9-big g9-big-' + S + '">' + txt + '</p>';
  }; }
  function G9TXT(host) { var q = Q1(host); return function () { host.parentNode.style.display = O.v9text === 'on' ? '' : 'none'; q(); }; }

  // =====================================================================================
  // boot
  // =====================================================================================
  // the page: only the final section, in each [data-feice-results] container
  function boot() {
    document.querySelectorAll('[data-feice-results]').forEach(function (root) {
      var draws = [[G9TXT, '.g9-1'], [V8, '.g8-1'], [G9BIG, '.g9-2']].map(function (x) { var h = root.querySelector(x[1]); if (!h) return function () {}; var f = x[0](h); f(); return f; });
      var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { draws.forEach(function (f) { f(); }); }, 120); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
