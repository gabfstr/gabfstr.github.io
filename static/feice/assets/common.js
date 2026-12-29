// Shared helpers for the FEICE page drafts: theme toggle, BibTeX copy,
// scroll reveal, count-up numbers. No dependencies.
(function () {
  var root = document.documentElement;
  var KEY = 'feice-theme';

  // ---- theme -------------------------------------------------------------
  function sysDark() {
    try { return window.matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { return false; }
  }
  function current() { return root.getAttribute('data-theme') || (sysDark() ? 'dark' : 'light'); }
  try { var saved = localStorage.getItem(KEY); if (saved) root.setAttribute('data-theme', saved); } catch (e) {}
  function syncBtn() {
    document.querySelectorAll('.themebtn').forEach(syncOne);
  }
  function syncOne(b) {
    var dark = current() === 'dark';
    b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    b.innerHTML = dark
      ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  }

  // Switching theme: by default every element changes in the same frame (per-element colour transitions are
  // switched off for that moment, else some regions lag behind). data-ttrans="fade" cross-fades the whole page
  // as one picture where the View Transitions API exists; "asis" keeps the old per-element behaviour.
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    syncBtn();
    document.dispatchEvent(new CustomEvent('themechange', { detail: t }));
  }
  function setTheme(t) {
    var mode = root.getAttribute('data-ttrans') || 'instant';
    if (mode === 'asis') { applyTheme(t); return; }
    root.classList.add('theme-switching');
    var done = function () { requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('theme-switching'); }); }); };
    if (mode === 'fade' && document.startViewTransition) {
      var vt = document.startViewTransition(function () { applyTheme(t); });
      vt.finished.then(done, done); return;
    }
    applyTheme(t); void getComputedStyle(root).color; done();
  }
  window.feiceTheme = { set: setTheme, current: current };
  // Delegated, so it works for every toggle button, wherever and whenever it is rendered.
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.themebtn')) setTheme(current() === 'dark' ? 'light' : 'dark');
  });

  document.addEventListener('DOMContentLoaded', function () {
    syncBtn();

    // ---- BibTeX copy ------------------------------------------------------
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = document.getElementById(btn.getAttribute('data-copy'));
        if (!src) return;
        navigator.clipboard.writeText(src.innerText.trim()).then(function () {
          var t = btn.textContent; btn.textContent = 'Copied';
          setTimeout(function () { btn.textContent = t; }, 1400);
        });
      });
    });

    // ---- reveal + count-up ------------------------------------------------
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function countUp(el) {
      var to = parseFloat(el.getAttribute('data-count'));
      var dec = (el.getAttribute('data-count').split('.')[1] || '').length;
      var pre = el.getAttribute('data-prefix') || '', suf = el.getAttribute('data-suffix') || '';
      if (reduce) { el.textContent = pre + to.toFixed(dec) + suf; return; }
      var t0 = null, dur = 1100;
      function step(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = pre + (to * e).toFixed(dec) + suf;
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    var targets = document.querySelectorAll('.reveal, [data-count]');
    if (!('IntersectionObserver' in window) || reduce) {
      targets.forEach(function (el) { el.classList.add('in'); if (el.hasAttribute('data-count')) countUp(el); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        if (en.target.hasAttribute('data-count')) countUp(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.18 });
    targets.forEach(function (el) { io.observe(el); });
  });
})();
