/* cortya theme.js — scheme rotation, mode handling, control wiring, back-to-top.
   Pairs with /assets/theme.css and the inline head snippet (which sets
   data-scheme / data-theme / data-theme-pref before first paint).
   One global: window.Theme. All localStorage in try/catch. */
(function () {
  'use strict';

  var d = document.documentElement;
  var SCHEMES = ['ember', 'graphite', 'obsidian', 'signal', 'slate', 'observatory'];
  var K_PIN = 'cortya-scheme-pin';
  var K_LAST = 'cortya-scheme-last';
  var K_MODE = 'cortya-theme';

  /* ---------- storage (never throws) ---------- */
  function ls(op, key, val) {
    try {
      if (op === 'get') return localStorage.getItem(key);
      if (op === 'set') localStorage.setItem(key, val);
      if (op === 'del') localStorage.removeItem(key);
    } catch (e) { /* private mode etc. */ }
    return null;
  }

  /* ---------- media queries ---------- */
  var lightMQ = window.matchMedia ? matchMedia('(prefers-color-scheme: light)') : { matches: false };
  var reduceMQ = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function onMQ(mq, fn) {
    if (mq.addEventListener) mq.addEventListener('change', fn);
    else if (mq.addListener) mq.addListener(fn);
  }

  /* ---------- state readers ---------- */
  function currentScheme() { return d.getAttribute('data-scheme') || 'ember'; }
  function currentMode() { return d.getAttribute('data-theme') || 'dark'; }
  function currentPref() { return d.getAttribute('data-theme-pref') || 'system'; }
  function isPinned() { return !!ls('get', K_PIN); }
  function resolveMode(pref) {
    return pref === 'system' ? (lightMQ.matches ? 'light' : 'dark') : pref;
  }

  /* ---------- side effects of any change ---------- */
  function syncMetas() {
    var bg = '';
    try { bg = getComputedStyle(d).getPropertyValue('--bg').trim(); } catch (e) {}
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc && bg) tc.setAttribute('content', bg);
    var cs = document.querySelector('meta[name="color-scheme"]');
    if (cs) cs.setAttribute('content', currentMode());
  }

  var animTimer = null;
  var vtBusy = false; /* guard: suppress theme-anim while a view transition is mid-flight */
  function animate() {
    if (reduceMQ.matches || vtBusy) return;
    d.classList.add('theme-anim');
    clearTimeout(animTimer);
    animTimer = setTimeout(function () { d.classList.remove('theme-anim'); }, 400);
  }

  function dispatch() {
    var detail = { scheme: currentScheme(), mode: currentMode() };
    var ev;
    try {
      ev = new CustomEvent('cortya:palette', { detail: detail });
    } catch (e) {
      ev = document.createEvent('CustomEvent');
      ev.initCustomEvent('cortya:palette', false, false, detail);
    }
    document.dispatchEvent(ev);
  }

  function applied() { /* order per spec: attrs already set -> metas -> anim -> event */
    syncMetas();
    animate();
    dispatch();
  }

  /* ---------- public API ---------- */
  function setScheme(id) {
    if (SCHEMES.indexOf(id) < 0) return;
    ls('set', K_PIN, id);
    ls('set', K_LAST, id);
    d.setAttribute('data-scheme', id);
    applied();
    syncSchemeLabels();
  }

  function setAuto() {
    /* remove pin; rotation resumes next load, current scheme stays this session */
    ls('del', K_PIN);
    ls('set', K_LAST, currentScheme());
    syncSchemeLabels();
  }

  function setMode(m) {
    if (m !== 'light' && m !== 'dark' && m !== 'system') return;
    ls('set', K_MODE, m);
    d.setAttribute('data-theme-pref', m);
    d.setAttribute('data-theme', resolveMode(m));
    applied();
    syncModeButtons();
  }

  /* live re-resolve while pref is "system" */
  onMQ(lightMQ, function () {
    if (currentPref() === 'system') {
      d.setAttribute('data-theme', resolveMode('system'));
      applied();
      syncModeButtons();
    }
  });

  /* ---------- UI: mode selector ----------
     buttons matched by [data-theme-set] or .modeset__b[data-mode] */
  var modeButtons = [];
  function modeOf(btn) { return btn.getAttribute('data-theme-set') || btn.getAttribute('data-mode'); }
  function syncModeButtons() {
    var pref = currentPref();
    for (var i = 0; i < modeButtons.length; i++) {
      modeButtons[i].setAttribute('aria-pressed', String(modeOf(modeButtons[i]) === pref));
    }
  }
  function wireModeButtons() {
    var nodes = document.querySelectorAll('[data-theme-set], .modeset__b[data-mode]');
    for (var i = 0; i < nodes.length; i++) {
      if (modeButtons.indexOf(nodes[i]) > -1) continue;
      modeButtons.push(nodes[i]);
      (function (btn) {
        btn.addEventListener('click', function () { setMode(modeOf(btn)); });
      })(nodes[i]);
    }
    syncModeButtons();
  }

  /* ---------- UI: scheme cycle button ----------
     matched by [data-scheme-cycle] or #scheme-mode.
     cycle: ember -> graphite -> obsidian -> signal -> slate -> observatory -> auto -> ember ... */
  var schemeButtons = [];
  function schemeLabel() {
    return 'scheme — ' + currentScheme() + (isPinned() ? '' : ' (auto)') + ' ↺';
  }
  function syncSchemeLabels() {
    var label = schemeLabel();
    for (var i = 0; i < schemeButtons.length; i++) schemeButtons[i].textContent = label;
  }
  function cycleScheme() {
    if (!isPinned()) {
      setScheme(SCHEMES[0]);
      return;
    }
    var i = SCHEMES.indexOf(currentScheme());
    if (i === SCHEMES.length - 1 || i < 0) setAuto();
    else setScheme(SCHEMES[i + 1]);
  }
  function wireSchemeButtons() {
    var nodes = document.querySelectorAll('[data-scheme-cycle], #scheme-mode');
    for (var i = 0; i < nodes.length; i++) {
      if (schemeButtons.indexOf(nodes[i]) > -1) continue;
      schemeButtons.push(nodes[i]);
      nodes[i].addEventListener('click', cycleScheme);
    }
    syncSchemeLabels();
  }

  /* ---------- UI: back-to-top ----------
     matched by [data-back-to-top] or #totop */
  function wireToTop() {
    var btn = document.querySelector('[data-back-to-top]') || document.getElementById('totop');
    if (!btn) return;
    btn.removeAttribute('hidden'); /* no-JS pages never show a dead button */

    var ticking = false;
    function check() {
      ticking = false;
      btn.classList.toggle('is-on', window.scrollY > Math.min(600, window.innerHeight * 0.8));
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(check);
      }
    }, { passive: true });
    check();

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMQ.matches ? 'auto' : 'smooth' });
      var target = document.getElementById('top') || document.getElementById('main') || document.body;
      if (target) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
      }
    });
  }

  /* ---------- init ---------- */
  function init() {
    wireModeButtons();
    wireSchemeButtons();
    wireToTop();
    syncMetas(); /* head snippet may have rotated the scheme; align meta theme-color */
    dispatch();  /* unified "read colors" path for the canvas engines */
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* ---------- single namespaced global ---------- */
  window.Theme = {
    setScheme: setScheme,
    setAuto: setAuto,
    setMode: setMode,
    /* corps view-transition guard (improvement 6): Theme.suppressAnim(true)
       before document.startViewTransition, ...(false) when it settles */
    suppressAnim: function (on) { vtBusy = !!on; },
    get scheme() { return currentScheme(); },
    get mode() { return currentMode(); },
    get pref() { return currentPref(); },
    get pinned() { return isPinned(); },
    schemes: SCHEMES.slice()
  };
})();
