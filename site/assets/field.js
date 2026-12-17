/* The Field — full-page procedural canvas. Reads --field-* tokens; re-tints on cortya:palette;
   shuffleable modes via #field-mode. The 'movement' that makes each visit alive. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ================= The Field — full-page procedural canvas ================= */
  (function () {
    var canvas = document.getElementById('field');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    /* palette read from the theme tokens; re-read on every cortya:palette event.
       the arrays are mutated in place so particles holding a reference (mote.col.c)
       re-tint at draw time — no re-seed, no teleporting */
    function cvar(name, fb) {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fb;
    }
    function hexRGB(h) {
      h = h.replace('#', '');
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
    }
    var AMBER = [227, 154, 59], GOLD = [194, 134, 46], MADDER = [110, 59, 79],
        TEAL = [79, 160, 139], INK = [243, 234, 221];
    function setRGB(arr, hex) { var c = hexRGB(hex); arr[0] = c[0]; arr[1] = c[1]; arr[2] = c[2]; }
    function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')'; }
    function lerp(a, b, k) { return a + (b - a) * k; }
    function mix(c1, c2, k) {
      return [Math.round(lerp(c1[0], c2[0], k)), Math.round(lerp(c1[1], c2[1], k)), Math.round(lerp(c1[2], c2[2], k))];
    }
    function easeOutCubic(k) { return 1 - Math.pow(1 - k, 3); }
    function smooth(k) { return k * k * (3 - 2 * k); }

    /* glow sprite, pre-rendered per palette — never ctx.shadowBlur in the loop */
    var sprite = document.createElement('canvas');
    sprite.width = sprite.height = 24;
    function rebuildSprite() {
      var s = sprite.getContext('2d');
      s.clearRect(0, 0, 24, 24);
      var g = s.createRadialGradient(12, 12, 0, 12, 12, 12);
      g.addColorStop(0, rgba(AMBER, 0.9));
      g.addColorStop(0.35, rgba(AMBER, 0.28));
      g.addColorStop(1, rgba(AMBER, 0));
      s.fillStyle = g;
      s.fillRect(0, 0, 24, 24);
    }
    function readPalette() {
      setRGB(AMBER, cvar('--field-1', '#E39A3B'));
      setRGB(GOLD, cvar('--field-2', '#C2862E'));
      setRGB(MADDER, cvar('--field-3', '#6E3B4F'));
      setRGB(TEAL, cvar('--field-4', '#4FA08B'));
      setRGB(INK, cvar('--ink', '#F3EADD'));
      rebuildSprite();
    }
    readPalette();

    var MODES = ['corps adrift', 'voiceprint', 'roster', 'ember console',
                 'aurora', 'ripples', 'neural', 'orbit', 'tokens',
                 'murmuration', 'tide lines', 'meteors',
                 'synapses', 'circuits', 'fireflies'];
    /* the day's mode — part of the daily composition (seed.js): identical for
       every visitor until midnight UTC. A manual shuffle stays session-only. */
    /* retired modes stay in MODES (indices are load-bearing) but never run */
    var DISABLED = { 2: true, 6: true }; /* roster + neural — retired 2026-07-17 (BB) */
    var mode = window.Composition
      ? Math.floor(window.Composition.rng('field-mode')() * MODES.length)
      : Math.floor(Math.random() * MODES.length);
    while (DISABLED[mode]) mode = (mode + 1) % MODES.length;
    try { /* retired keys from the random-per-load era */
      localStorage.removeItem('cortya-field');
      localStorage.removeItem('cortya-field-last');
    } catch (e) { /* private mode */ }

    var W = 0, H = 0, dpr = 1;
    var t = 0, last = 0, raf = 0;
    var degraded = false, frameAvg = 16;
    var fade = null, master = 1;
    var scrollOff = 0, lastSY = -1;
    var bdGroup = document.querySelector('.bd-group');
    var state = null;

    /* ---------- the field answers you ----------
       the pointer pushes free-moving particles (corps, embers, tokens,
       neural nodes); a tap or click on open page lands a ring in any mode.
       listeners are passive and skip interactive elements, so links and
       buttons behave exactly as before. reduced motion: fully inert. */
    var ptr = { x: -1e4, y: -1e4 };
    var touches = [];
    var PUSH_R = 130, PUSH_R2 = PUSH_R * PUSH_R;
    function nudge(x, y) {
      var dx = x - ptr.x, dy = y - ptr.y;
      var d2 = dx * dx + dy * dy;
      if (d2 >= PUSH_R2 || d2 < 0.01) return null;
      var d = Math.sqrt(d2);
      var f = (1 - d / PUSH_R) * 46; /* px/s at the core, 0 at the rim */
      return [dx / d * f, dy / d * f];
    }
    function drawTouches(ga) {
      ctx.lineWidth = 1.25;
      for (var i = touches.length - 1; i >= 0; i--) {
        var tc = touches[i];
        var age = t - tc.start;
        if (age > 1.6) { touches.splice(i, 1); continue; }
        var k = age / 1.6;
        ctx.strokeStyle = rgba(AMBER, 0.3 * (1 - k) * ga);
        ctx.beginPath();
        ctx.arc(tc.x, tc.y, 4 + 150 * easeOutCubic(k), 0, 6.2832);
        ctx.stroke();
        if (age < 0.5) drawDiamond(tc.x, tc.y, 2.6 * (1 - age / 0.5), rgba(AMBER, 0.85 * (1 - age / 0.5) * ga));
      }
    }
    window.addEventListener('pointermove', function (e) {
      if (reduceMQ.matches) return;
      ptr.x = e.clientX; ptr.y = e.clientY;
    }, { passive: true });
    window.addEventListener('pointerdown', function (e) {
      if (reduceMQ.matches) return;
      if (e.target && e.target.closest && e.target.closest('a,button,input,select,textarea,[role="button"]')) return;
      ptr.x = e.clientX; ptr.y = e.clientY;
      if (touches.length < 4) touches.push({ x: e.clientX, y: e.clientY, start: t });
    }, { passive: true });
    function parkPtr(e) { /* a lifted finger shouldn't keep pushing from its last spot */
      if (e.pointerType !== 'mouse') { ptr.x = -1e4; ptr.y = -1e4; }
    }
    window.addEventListener('pointerup', parkPtr, { passive: true });
    window.addEventListener('pointercancel', parkPtr, { passive: true });
    window.addEventListener('mouseout', function (e) {
      if (!e.relatedTarget) { ptr.x = -1e4; ptr.y = -1e4; }
    });

    function seeded(s) {
      return function () {
        s |= 0; s = (s + 0x6D2B79F5) | 0;
        var z = Math.imul(s ^ (s >>> 15), 1 | s);
        z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z;
        return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
      };
    }

    function newEmber(R, scatter) {
      return {
        x: R() * W,
        y: scatter ? R() * H : H + 6 + R() * 20,
        vy: -(20 + R() * 25),
        swA: 3 + R() * 7,
        swW: Math.PI * 2 / (3 + R() * 3),
        ph: R() * Math.PI * 2,
        s: 1.5 + R() * 1.5,
        spark: false
      };
    }

    function initMode() {
      /* seeded per day + mode: deterministic across resizes (no pops), and a
         given mode is arranged differently each day — the daily composition */
      var day = window.Composition ? window.Composition.n : 0;
      var R = seeded(day * 8191 + mode * 1013 + 7);
      if (mode === 0) {
        /* The Corps Adrift — one mote per persona */
        var n = W < 720 ? 70 : 112;
        if (degraded) n = Math.ceil(n / 2);
        var motes = [];
        for (var i = 0; i < n; i++) {
          var roll = R(), col;
          if (roll < 0.7) col = { c: AMBER, a: 1 };
          else if (roll < 0.9) col = { c: INK, a: 0.5 };
          else col = { c: TEAL, a: 1 };
          motes.push({
            x: R() * W, y: R() * H,
            vx: 5.7 + R() * 5.6,        /* up-and-right, 8–16 px/s overall */
            vy: -(5.7 + R() * 5.6),
            swA: 6, swW: Math.PI * 2 / (5 + R() * 4), swP: R() * Math.PI * 2,
            ow: Math.PI * 2 / (4 + R() * 5), op: R() * Math.PI * 2,
            s: 1.6 + R() * 1.2,
            col: col,
            glow: i < 8                  /* the featured ratio from the matrix */
          });
        }
        state = { motes: motes };
      } else if (mode === 1) {
        /* Voiceprint */
        state = { off: [R() * 6.28, R() * 6.28, R() * 6.28] };
      } else if (mode === 2) {
        /* Roster */
        var dots = [];
        /* AR: brighter than Cortya — this is a content-light page, not a backdrop */
        for (var m = 0; m < 112; m++) dots.push(0.34 + ((m * 37) % 50) / 50 * 0.22);
        state = { dots: dots, flares: [], next: t + 2.8, R: R };
      } else if (mode === 3) {
        /* Ember Console */
        var n2 = W < 720 ? 45 : 60;
        if (degraded) n2 = Math.ceil(n2 / 2);
        var embers = [];
        for (var j = 0; j < n2; j++) embers.push(newEmber(R, true));
        state = { embers: embers, R: R, sparkAt: t + 20 };
      } else if (mode === 4) {
        /* Aurora — a few vast soft washes, barely moving */
        var nb = W < 720 ? 2 : 3;
        if (degraded) nb = 2;
        var aPals = [AMBER, TEAL, MADDER, GOLD];
        var blobs = [];
        for (var b = 0; b < nb; b++) {
          blobs.push({
            cx: 0.2 + R() * 0.6, cy: 0.2 + R() * 0.6,
            r: 0.34 + R() * 0.2,                            /* x max(W,H) */
            ax: 0.06 + R() * 0.07, ay: 0.05 + R() * 0.06,   /* drift amp, viewport fractions */
            wx: 6.2832 / (44 + R() * 26), wy: 6.2832 / (52 + R() * 30),
            px: R() * 6.2832, py: R() * 6.2832,
            col: aPals[b % aPals.length],                   /* live palette ref — re-tints in place */
            a: 0.09 + R() * 0.05
          });
        }
        state = { blobs: blobs };
      } else if (mode === 5) {
        /* Ripples — quiet epicenters, capped concurrency */
        state = { rings: [], cap: (W < 720 || degraded) ? 2 : 3, next: t, R: R }; /* AR: first ring immediately, no blank start */
      } else if (mode === 6) {
        /* Neural — sparse node web, occasional signal on an edge */
        var nn = W < 720 ? 10 : 16;
        if (degraded) nn = Math.ceil(nn / 2);
        var nodes = [], edges = [];
        for (var q = 0; q < nn; q++) {
          nodes.push({
            x: (0.06 + R() * 0.88) * W, y: (0.08 + R() * 0.84) * H,
            vx: (R() - 0.5) * 8, vy: (R() - 0.5) * 8,       /* ±4 px/s drift */
            amber: R() < 0.2, pulse: 0
          });
        }
        var maxD = Math.min(W, H) * 0.34;
        for (var qa = 0; qa < nn; qa++) {
          for (var qb = qa + 1; qb < nn; qb++) {
            var ddx = nodes[qa].x - nodes[qb].x, ddy = nodes[qa].y - nodes[qb].y;
            if (ddx * ddx + ddy * ddy < maxD * maxD) edges.push([qa, qb]);
          }
        }
        state = { nodes: nodes, edges: edges, maxD: maxD, signals: [], next: t + 1.6, R: R };
      } else if (mode === 7) {
        /* Orbit — concentric paths, a handful of small bodies */
        var nr = W < 720 ? 3 : 4;
        var nbod = W < 720 ? 5 : 7;
        if (degraded) { nr = Math.max(2, nr - 1); nbod = Math.ceil(nbod / 2); }
        var base = Math.min(W, H);
        var radii = [];
        for (var o = 0; o < nr; o++) radii.push(base * (0.17 + 0.115 * o) + R() * 8);
        var oPals = [AMBER, INK, TEAL, GOLD];
        var bodies = [];
        for (var ob = 0; ob < nbod; ob++) {
          bodies.push({
            ring: ob % nr,
            ph: R() * 6.2832,
            sp: (0.05 + R() * 0.11) * (R() < 0.3 ? -1 : 1), /* 0.05–0.16 rad/s, a few retrograde */
            s: 1.5 + R() * 1.1,
            col: oPals[ob % oPals.length],
            glow: ob === 0
          });
        }
        state = { radii: radii, bodies: bodies };
      } else if (mode === 8) {
        /* Tokens — glyph fragments. AR: denser than Cortya's sparse backdrop tuning */
        var nt = W < 720 ? 20 : 36;
        if (degraded) nt = Math.ceil(nt / 2);
        var GLY = ['0', '1', '·', '+', '◇', '—', ':', '/', '×'];
        var toks = [];
        for (var g = 0; g < nt; g++) {
          toks.push({
            x: R() * W, y: R() * H,
            vx: 3 + R() * 4, vy: -(3 + R() * 4),            /* up-and-right, 4–8 px/s */
            gi: Math.floor(R() * GLY.length),
            swapAt: t + 4 + R() * 8,
            ow: 6.2832 / (6 + R() * 6), op: R() * 6.2832,
            fs: 12 + R() * 5,
            col: R() < 0.32 ? AMBER : INK
          });
        }
        state = { toks: toks, gly: GLY, R: R };
      } else if (mode === 9) {
        /* Murmuration — a flock of ink specks steering as one */
        var nBirds = W < 720 ? 56 : 90;
        if (degraded) nBirds = Math.ceil(nBirds / 2);
        var birds = [];
        for (var bi = 0; bi < nBirds; bi++) {
          var ang = R() * 6.2832;
          birds.push({
            x: R() * W, y: R() * H,
            vx: Math.cos(ang) * 26, vy: Math.sin(ang) * 26,
            wp: R() * 6.2832, ww: 6.2832 / (7 + R() * 6),
            amber: R() < 0.08
          });
        }
        state = { birds: birds, cx: W / 2, cy: H / 2, tx: W * (0.25 + R() * 0.5), ty: H * (0.25 + R() * 0.5), retarget: t + 9, R: R };
      } else if (mode === 10) {
        /* Tide lines — slow topographic contours, one amber line at a time */
        var nL = W < 720 ? 9 : 13;
        if (degraded) nL = Math.ceil(nL * 0.7);
        var lns = [];
        for (var li = 0; li < nL; li++) {
          lns.push({
            a1: 8 + R() * 14, w1: 6.2832 / (420 + R() * 480), s1: 0.12 + R() * 0.14, p1: R() * 6.2832,
            a2: 3 + R() * 6,  w2: 6.2832 / (140 + R() * 160), s2: 0.2 + R() * 0.2,  p2: R() * 6.2832
          });
        }
        state = { lns: lns, active: Math.floor(R() * nL), swapAt: t + 7, R: R };
      } else if (mode === 11) {
        /* Meteors — rare diagonal streaks with fading trails */
        state = { mets: [], nextAt: t + 0.15, R: R };
      } else if (mode === 12) {
        /* Synapses — a living network: somas ping one another down the wires */
        var nS = W < 720 ? 16 : 26;
        if (degraded) nS = Math.ceil(nS * 0.65);
        var soma = [];
        var cols2 = Math.ceil(Math.sqrt(nS * W / H)), rows2 = Math.ceil(nS / cols2);
        for (var si = 0; si < nS; si++) {
          var gc = si % cols2, gr = Math.floor(si / cols2);
          soma.push({
            x: (gc + 0.5) / cols2 * W + (R() - 0.5) * W / cols2 * 0.7,
            y: (gr + 0.5) / rows2 * H + (R() - 0.5) * H / rows2 * 0.7,
            dx: (R() - 0.5) * 14, dy: (R() - 0.5) * 14,
            ww: 6.2832 / (9 + R() * 8), wp: R() * 6.2832,
            amber: R() < 0.22, flash: 0, ring: -1
          });
        }
        var wires = [], maxD2 = Math.min(W, H) * 0.42;
        for (var a2 = 0; a2 < nS; a2++) {
          /* each soma wires to its 2 nearest forward neighbours */
          var ds = [];
          for (var b2 = 0; b2 < nS; b2++) {
            if (a2 === b2) continue;
            var ddx = soma[a2].x - soma[b2].x, ddy = soma[a2].y - soma[b2].y;
            var dd2 = Math.sqrt(ddx * ddx + ddy * ddy);
            if (dd2 < maxD2) ds.push([dd2, b2]);
          }
          ds.sort(function (u, v) { return u[0] - v[0]; });
          for (var k2 = 0; k2 < Math.min(2, ds.length); k2++) {
            var pair = a2 < ds[k2][1] ? [a2, ds[k2][1]] : [ds[k2][1], a2];
            var dup = false;
            for (var w2 = 0; w2 < wires.length; w2++) if (wires[w2][0] === pair[0] && wires[w2][1] === pair[1]) { dup = true; break; }
            if (!dup) wires.push(pair);
          }
        }
        state = { soma: soma, wires: wires, sigs: [], nextAt: t + 0.4, R: R };
      } else if (mode === 13) {
        /* Circuits — sparks tracing orthogonal paths, junctions left glowing */
        state = { sparks: [], joints: [], nextAt: t + 0.1, R: R };
      } else if (mode === 14) {
        /* Fireflies — soft glow points breathing in and out of the dark */
        var nF = W < 720 ? 26 : 40;
        if (degraded) nF = Math.ceil(nF / 2);
        var flies = [];
        for (var fi = 0; fi < nF; fi++) {
          flies.push({
            x: R() * W, y: R() * H,
            vx: (R() - 0.5) * 16, vy: (R() - 0.5) * 12,
            bw: 6.2832 / (2.6 + R() * 3.4), bp: R() * 6.2832,
            s: 1.2 + R() * 1.6, amber: R() < 0.3
          });
        }
        state = { flies: flies, R: R };
      }
    }

    function drawDiamond(x, y, h, style) {
      ctx.fillStyle = style;
      ctx.beginPath();
      ctx.moveTo(x, y - h);
      ctx.lineTo(x + h, y);
      ctx.lineTo(x, y + h);
      ctx.lineTo(x - h, y);
      ctx.closePath();
      ctx.fill();
    }

    function runCorps(dt, ga) {
      var ms = state.motes, n = ms.length, i, p;
      var span = H + 20; /* parallax folds into the wrap so the canvas stays full at any scroll depth */
      for (i = 0; i < n; i++) {
        p = ms[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x > W + 10) p.x = -10;
        if (p.x < -10) p.x = W + 10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
        p.dx = p.x + p.swA * Math.sin(t * p.swW + p.swP);
        p.dy = ((p.y + scrollOff) % span + span) % span - 10;
        var nz = nudge(p.dx, p.dy);
        if (nz) { p.x += nz[0] * dt; p.y += nz[1] * dt; }
      }
      /* hairlines between near neighbours — desktop only, dropped by the governor */
      if (W >= 720 && !degraded) {
        ctx.lineWidth = 1;
        for (i = 0; i < n; i++) {
          var pa = ms[i];
          for (var j = i + 1; j < n; j++) {
            var pb = ms[j];
            var dx = pa.dx - pb.dx, dy = pa.dy - pb.dy;
            var d2 = dx * dx + dy * dy;
            if (d2 < 8100) {
              var dd = Math.sqrt(d2);
              ctx.strokeStyle = rgba(INK, (1 - dd / 90) * 0.2 * ga);
              ctx.beginPath();
              ctx.moveTo(pa.dx, pa.dy);
              ctx.lineTo(pb.dx, pb.dy);
              ctx.stroke();
            }
          }
        }
      }
      for (i = 0; i < n; i++) {
        p = ms[i];
        var alpha = (0.375 + 0.225 * Math.sin(t * p.ow + p.op)) * p.col.a * ga; /* breathes .15–.6 */
        var h = p.s + (p.glow ? 1 : 0);
        if (p.glow) {
          ctx.globalAlpha = 0.5 * ga;
          ctx.drawImage(sprite, p.dx - 9, p.dy - 9, 18, 18);
          ctx.globalAlpha = 1;
        }
        drawDiamond(p.dx, p.dy, h, rgba(p.col.c, Math.max(0, alpha)));
      }
    }

    function ribbonY(x, base, off) {
      return base +
        14 * Math.sin(x * 0.006 + t * 0.35 + off) +
        22 * Math.sin(x * 0.011 + t * 0.55 + off * 1.7) +
        10 * Math.sin(x * 0.021 + t * 0.8 + off * 2.3);
    }

    function runVoice(dt, ga) {
      var fr = [0.28, 0.52, 0.74];
      var cols = [rgba(AMBER, 0.13 * ga), rgba(TEAL, 0.09 * ga), rgba(INK, 0.07 * ga)];
      ctx.lineWidth = 1.25;
      var bases = [];
      for (var i = 0; i < 3; i++) {
        /* the ±20px / 30s vertical drift keeps any ribbon from reading as a fixed rule */
        bases[i] = H * fr[i] + 20 * Math.sin(t * Math.PI * 2 / 30 + i * 2.1) + scrollOff * 0.5;
        ctx.strokeStyle = cols[i];
        ctx.beginPath();
        for (var x = -12; x <= W + 24; x += 24) {
          var y = ribbonY(x, bases[i], state.off[i]);
          if (x === -12) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      /* read head riding the middle ribbon, one crossing every 14s */
      var prog = (t % 14) / 14;
      var hx = prog * W;
      var hy = ribbonY(hx, bases[1], state.off[1]);
      ctx.globalAlpha = 0.9 * ga;
      ctx.drawImage(sprite, hx - 12, hy - 12, 24, 24);
      ctx.globalAlpha = 1;
      drawDiamond(hx, hy, 3, rgba(AMBER, 0.95 * ga));
    }

    function runRoster(dt, ga) {
      var cols = 14, rows = 8;
      var gw = W * 0.7, gh = H * 0.4;
      var x0 = (W - gw) / 2, y0 = (H - gh) / 2 + scrollOff * 0.4;
      var sx = gw / (cols - 1), sy = gh / (rows - 1);
      for (var m = 0; m < 112; m++) {
        var c = m % cols, r = Math.floor(m / cols);
        var a = state.dots[m] + 0.15 * Math.sin(t * 0.7 - (c + r) * 0.35); /* diagonal shimmer */
        if (a > 0) {
          ctx.fillStyle = rgba(INK, Math.min(1, a) * ga);
          ctx.fillRect(x0 + c * sx - 1.1, y0 + r * sy - 1.1, 2.2, 2.2); /* AR: larger dots */
        }
      }
      if (t >= state.next) {
        if (state.flares.length < 2) {
          var mi = Math.floor(state.R() * 112);
          state.flares.push({ c: mi % cols, r: Math.floor(mi / cols), start: t });
        }
        state.next = t + 2.8;
      }
      for (var f = state.flares.length - 1; f >= 0; f--) {
        var fl = state.flares[f];
        var age = t - fl.start;
        if (age > 2.2) { state.flares.splice(f, 1); continue; }
        var fx = x0 + fl.c * sx, fy = y0 + fl.r * sy;
        var grow = Math.min(age / 0.3, 1);
        drawDiamond(fx, fy, 1 + 1.5 * grow, rgba(AMBER, ga));
        /* diamond-outline ring, not a sonar circle */
        var k = age / 2.2;
        var half = 180 * easeOutCubic(k);
        ctx.strokeStyle = rgba(AMBER, 0.35 * (1 - k) * ga);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(fx, fy - half);
        ctx.lineTo(fx + half, fy);
        ctx.lineTo(fx, fy + half);
        ctx.lineTo(fx - half, fy);
        ctx.closePath();
        ctx.stroke();
      }
    }

    function runEmber(dt, ga) {
      var em = state.embers;
      for (var i = 0; i < em.length; i++) {
        var e = em[i];
        e.y += e.vy * dt;
        var climbed = (H - e.y) / (H * 0.8);
        if (climbed >= 1 || e.y < -10) {
          var spark = t >= state.sparkAt;     /* ~three per minute */
          if (spark) state.sparkAt = t + 20;
          em[i] = newEmber(state.R, false);
          if (spark) { em[i].vy *= 2; em[i].spark = true; }
          e = em[i];
          climbed = 0;
        }
        var p = Math.max(0, Math.min(1, climbed));
        var col = e.spark ? AMBER : (p < 0.5 ? mix(AMBER, GOLD, p * 2) : mix(GOLD, MADDER, (p - 0.5) * 2));
        var alpha = (1 - p) * (e.spark ? 0.95 : 0.7) * ga;
        if (alpha <= 0) continue;
        var x = e.x + e.swA * Math.sin(t * e.swW + e.ph);
        var ey = e.y + scrollOff * 0.3; /* damped parallax, /corps/-style */
        var nz = nudge(x, ey);
        if (nz) e.x += nz[0] * dt; /* horizontal only — embers keep rising */
        var gs = e.s * (e.spark ? 6 : 4);
        ctx.globalAlpha = Math.max(0, alpha * 0.7);
        ctx.drawImage(sprite, x - gs / 2, ey - gs / 2, gs, gs);
        ctx.globalAlpha = 1;
        ctx.fillStyle = rgba(col, alpha);
        ctx.beginPath();
        ctx.arc(x, ey, e.s, 0, 6.2832);
        ctx.fill();
      }
    }

    function runAurora(dt, ga) {
      var bl = state.blobs, M = Math.max(W, H);
      for (var i = 0; i < bl.length; i++) {
        var b = bl[i];
        var x = (b.cx + b.ax * Math.sin(t * b.wx + b.px)) * W;
        var y = (b.cy + b.ay * Math.sin(t * b.wy + b.py)) * H + scrollOff * 0.5;
        var r = b.r * M * (1 + 0.06 * Math.sin(t * 0.05 + b.px));
        /* three gradients a frame — cheap; colors resolved at draw time */
        var g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, rgba(b.col, b.a * ga));
        g.addColorStop(0.55, rgba(b.col, b.a * 0.38 * ga));
        g.addColorStop(1, rgba(b.col, 0));
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
    }

    function runRipples(dt, ga) {
      var rs = state.rings;
      if (t >= state.next) {
        if (rs.length < state.cap) {
          rs.push({
            x: (0.12 + state.R() * 0.76) * W,
            y: (0.15 + state.R() * 0.7) * H,
            start: t,
            amber: state.R() < 0.3
          });
        }
        state.next = t + 2.6 + state.R() * 2.2;
      }
      ctx.lineWidth = 1.25;
      for (var i = rs.length - 1; i >= 0; i--) {
        var rg = rs[i];
        var age = t - rg.start;
        if (age > 4.4) { rs.splice(i, 1); continue; }
        var y = rg.y + scrollOff * 0.4;
        var col = rg.amber ? AMBER : INK;
        var k = age / 4.4;
        ctx.strokeStyle = rgba(col, 0.22 * (1 - k) * ga);
        ctx.beginPath();
        ctx.arc(rg.x, y, 6 + 240 * easeOutCubic(k), 0, 6.2832);
        ctx.stroke();
        /* one younger ring trails the first — never more */
        if (age > 0.9) {
          var k2 = (age - 0.9) / 4.4;
          ctx.strokeStyle = rgba(col, 0.14 * (1 - k2) * ga);
          ctx.beginPath();
          ctx.arc(rg.x, y, 6 + 240 * easeOutCubic(k2), 0, 6.2832);
          ctx.stroke();
        }
        if (age < 1.2) drawDiamond(rg.x, y, 2.5 * (1 - age / 1.2), rgba(AMBER, 0.8 * (1 - age / 1.2) * ga));
      }
    }

    function runNeural(dt, ga) {
      var ns = state.nodes, es = state.edges, i, n;
      for (i = 0; i < ns.length; i++) {
        n = ns[i];
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 30 || n.x > W - 30) n.vx = -n.vx;
        if (n.y < 30 || n.y > H - 30) n.vy = -n.vy;
        if (n.pulse > 0) n.pulse = Math.max(0, n.pulse - dt * 0.8);
        var nz = nudge(n.x, n.y + scrollOff * 0.4);
        if (nz) { n.x += nz[0] * dt; n.y += nz[1] * dt; }
      }
      if (t >= state.next) {
        if (state.signals.length < 2 && es.length) {
          var e = es[Math.floor(state.R() * es.length)];
          state.signals.push({ a: e[0], b: e[1], p: 0 });
        }
        state.next = t + 2.2 + state.R() * 2.4;
      }
      var off = scrollOff * 0.4;
      ctx.lineWidth = 1;
      for (i = 0; i < es.length; i++) {
        var na = ns[es[i][0]], nb = ns[es[i][1]];
        var dx = na.x - nb.x, dy = na.y - nb.y;
        var a = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / state.maxD) * 0.28 * ga;
        if (a <= 0.004) continue;
        ctx.strokeStyle = rgba(INK, a);
        ctx.beginPath();
        ctx.moveTo(na.x, na.y + off);
        ctx.lineTo(nb.x, nb.y + off);
        ctx.stroke();
      }
      for (i = state.signals.length - 1; i >= 0; i--) {
        var sg = state.signals[i];
        sg.p += dt * 0.45;
        if (sg.p >= 1) {
          ns[sg.b].pulse = 1;
          state.signals.splice(i, 1);
          continue;
        }
        var sa = ns[sg.a], sb = ns[sg.b];
        var sx = sa.x + (sb.x - sa.x) * sg.p;
        var sy2 = sa.y + (sb.y - sa.y) * sg.p + off;
        ctx.globalAlpha = 0.8 * ga;
        ctx.drawImage(sprite, sx - 8, sy2 - 8, 16, 16);
        ctx.globalAlpha = 1;
        drawDiamond(sx, sy2, 2.2, rgba(AMBER, 0.9 * ga));
      }
      for (i = 0; i < ns.length; i++) {
        n = ns[i];
        if (n.pulse > 0.05) {
          ctx.globalAlpha = n.pulse * 0.6 * ga;
          ctx.drawImage(sprite, n.x - 9, n.y + off - 9, 18, 18);
          ctx.globalAlpha = 1;
        }
        var al = (n.amber ? 0.7 : 0.5) + n.pulse * 0.5;
        drawDiamond(n.x, n.y + off, 1.8 + n.pulse * 1.4, rgba(n.amber ? AMBER : INK, Math.min(1, al) * ga));
      }
    }

    function runOrbit(dt, ga) {
      var cx = W / 2, cy = H * 0.5 + scrollOff * 0.45;
      var rad = state.radii, bs = state.bodies, i;
      ctx.lineWidth = 1;
      ctx.strokeStyle = rgba(INK, 0.055 * ga);
      for (i = 0; i < rad.length; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, rad[i], rad[i] * 0.94, 0, 0, 6.2832);
        ctx.stroke();
      }
      drawDiamond(cx, cy, 2.5 + 0.5 * Math.sin(t * 1.3), rgba(AMBER, 0.7 * ga));
      for (i = 0; i < bs.length; i++) {
        var b = bs[i];
        var a = b.ph + t * b.sp;
        var x = cx + Math.cos(a) * rad[b.ring];
        var y = cy + Math.sin(a) * rad[b.ring] * 0.94;
        if (b.glow) {
          ctx.globalAlpha = 0.5 * ga;
          ctx.drawImage(sprite, x - 8, y - 8, 16, 16);
          ctx.globalAlpha = 1;
        }
        var al = 0.4 + 0.2 * Math.sin(t * 0.6 + b.ph * 3);
        drawDiamond(x, y, b.s, rgba(b.col, al * ga));
      }
    }

    function runTokens(dt, ga) {
      var ts = state.toks, span = H + 24;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (var i = 0; i < ts.length; i++) {
        var p = ts[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x > W + 12) p.x = -12;
        if (p.x < -12) p.x = W + 12;
        if (p.y < -12) p.y = H + 12;
        if (p.y > H + 12) p.y = -12;
        if (t >= p.swapAt) {           /* a fragment occasionally re-keys */
          p.gi = Math.floor(state.R() * state.gly.length);
          p.swapAt = t + 6 + state.R() * 10;
        }
        var dy = ((p.y + scrollOff) % span + span) % span - 12;
        var nz = nudge(p.x, dy);
        if (nz) { p.x += nz[0] * dt; p.y += nz[1] * dt; }
        var al = (0.45 + 0.2 * Math.sin(t * p.ow + p.op)) * (p.col === AMBER ? 1.5 : 1) * ga; /* AR: brighter glyphs */
        if (al <= 0) continue;
        ctx.font = p.fs + 'px "Spline Sans Mono",monospace';
        ctx.fillStyle = rgba(p.col, al);
        ctx.fillText(state.gly[p.gi], p.x, dy);
      }
    }

    function runMurmur(dt, ga) {
      var bs = state.birds, i, b;
      if (t >= state.retarget) {
        state.tx = W * (0.15 + state.R() * 0.7);
        state.ty = H * (0.15 + state.R() * 0.7);
        state.retarget = t + 7 + state.R() * 6;
      }
      var cx = 0, cy = 0;
      for (i = 0; i < bs.length; i++) { cx += bs[i].x; cy += bs[i].y; }
      cx /= bs.length; cy /= bs.length;
      state.cx = cx; state.cy = cy;
      var off = scrollOff * 0.5;
      for (i = 0; i < bs.length; i++) {
        b = bs[i];
        /* steer: gently toward the roaming target + cohesion + sinuous wander */
        var ax = (state.tx - b.x) * 0.012 + (cx - b.x) * 0.006 + Math.sin(t * b.ww + b.wp) * 9;
        var ay = (state.ty - b.y) * 0.012 + (cy - b.y) * 0.006 + Math.cos(t * b.ww * 1.3 + b.wp) * 9;
        b.vx += ax * dt * 6; b.vy += ay * dt * 6;
        var sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy) || 1;
        var cap = 46, floor = 18;
        if (sp > cap) { b.vx = b.vx / sp * cap; b.vy = b.vy / sp * cap; }
        else if (sp < floor) { b.vx = b.vx / sp * floor; b.vy = b.vy / sp * floor; }
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.x < -14) b.x = W + 14; if (b.x > W + 14) b.x = -14;
        if (b.y < -14) b.y = H + 14; if (b.y > H + 14) b.y = -14;
        var al = (b.amber ? 0.75 : 0.5) * ga;
        /* oriented speck: short dash along the velocity */
        var ux = b.vx / (sp || 1), uy = b.vy / (sp || 1);
        ctx.strokeStyle = rgba(b.amber ? AMBER : INK, al);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(b.x - ux * 2.6, b.y + off - uy * 2.6);
        ctx.lineTo(b.x + ux * 2.6, b.y + off + uy * 2.6);
        ctx.stroke();
      }
    }

    function runTide(dt, ga) {
      var L = state.lns, n = L.length, i, x;
      if (t >= state.swapAt) {
        state.active = (state.active + 1 + Math.floor(state.R() * (n - 1))) % n;
        state.swapAt = t + 6 + state.R() * 6;
      }
      var span = H + 40, step = 26;
      ctx.lineWidth = 1;
      for (i = 0; i < n; i++) {
        var ln = L[i];
        var base = (i + 0.5) / n * H;
        var yy = ((base + scrollOff * 0.6) % span + span) % span - 20;
        var isA = i === state.active;
        ctx.strokeStyle = isA ? rgba(AMBER, 0.4 * ga) : rgba(INK, 0.16 * ga);
        ctx.beginPath();
        for (x = -10; x <= W + 10; x += step) {
          var y = yy + Math.sin(x * ln.w1 + t * ln.s1 + ln.p1) * ln.a1
                     + Math.sin(x * ln.w2 - t * ln.s2 + ln.p2) * ln.a2;
          if (x === -10) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    function runMeteors(dt, ga) {
      var ms = state.mets, i;
      if ((t >= state.nextAt || !ms.length) && ms.length < 3) { /* never an empty sky */
        var R = state.R;
        var fromLeft = R() < 0.5;
        ms.push({
          x: fromLeft ? -30 : W * (0.3 + R() * 0.8), y: fromLeft ? H * R() * 0.5 : -30,
          vx: 190 + R() * 150, vy: 120 + R() * 100,
          trail: 90 + R() * 70,
          amber: R() < 0.4, born: t
        });
        state.nextAt = t + 2.2 + R() * 3.4;
      }
      var off = scrollOff * 0.3;
      for (i = ms.length - 1; i >= 0; i--) {
        var m = ms[i];
        m.x += m.vx * dt; m.y += m.vy * dt;
        if (m.x - m.trail > W + 40 || m.y - m.trail > H + 40) { ms.splice(i, 1); continue; }
        var sp = Math.sqrt(m.vx * m.vx + m.vy * m.vy);
        var ux = m.vx / sp, uy = m.vy / sp;
        var col = m.amber ? AMBER : INK;
        var seg = 7, sl = m.trail / seg;
        for (var k = 0; k < seg; k++) {
          var a = 0.5 * (1 - k / seg) * ga;
          ctx.strokeStyle = rgba(col, a);
          ctx.lineWidth = 1.6 * (1 - k / seg) + 0.4;
          ctx.beginPath();
          ctx.moveTo(m.x - ux * sl * k, m.y + off - uy * sl * k);
          ctx.lineTo(m.x - ux * sl * (k + 1), m.y + off - uy * sl * (k + 1));
          ctx.stroke();
        }
        drawDiamond(m.x, m.y + off, 2.4, rgba(col, 0.9 * ga));
      }
    }

    function runSynapses(dt, ga) {
      var so = state.soma, ws = state.wires, i;
      /* fire cadence — active by design; this is the brand mode */
      if (t >= state.nextAt) {
        var src = Math.floor(state.R() * so.length);
        var out = [];
        for (i = 0; i < ws.length; i++) if (ws[i][0] === src || ws[i][1] === src) out.push(i);
        if (out.length) {
          var wi = out[Math.floor(state.R() * out.length)];
          var dst = ws[wi][0] === src ? ws[wi][1] : ws[wi][0];
          state.sigs.push({ a: src, b: dst, p: 0, sp: 0.9 + state.R() * 0.7, chain: 2 });
          so[src].ring = 0;
        }
        state.nextAt = t + 0.35 + state.R() * 0.55;
      }
      var off = scrollOff * 0.4;
      ctx.lineWidth = 1;
      for (i = 0; i < ws.length; i++) {
        var na = so[ws[i][0]], nb = so[ws[i][1]];
        ctx.strokeStyle = rgba(INK, 0.2 * ga);
        ctx.beginPath();
        ctx.moveTo(na.x + Math.sin(t * na.ww + na.wp) * na.dx, na.y + off + Math.cos(t * na.ww + na.wp) * na.dy);
        ctx.lineTo(nb.x + Math.sin(t * nb.ww + nb.wp) * nb.dx, nb.y + off + Math.cos(t * nb.ww + nb.wp) * nb.dy);
        ctx.stroke();
      }
      for (i = state.sigs.length - 1; i >= 0; i--) {
        var g = state.sigs[i];
        g.p += dt * g.sp;
        var sa = so[g.a], sb = so[g.b];
        var ax2 = sa.x + Math.sin(t * sa.ww + sa.wp) * sa.dx, ay2 = sa.y + off + Math.cos(t * sa.ww + sa.wp) * sa.dy;
        var bx2 = sb.x + Math.sin(t * sb.ww + sb.wp) * sb.dx, by2 = sb.y + off + Math.cos(t * sb.ww + sb.wp) * sb.dy;
        if (g.p >= 1) {
          sb.flash = 1; sb.ring = 0;
          if (g.chain > 0 && state.R() < 0.6) {
            var out2 = [];
            for (var j2 = 0; j2 < ws.length; j2++) {
              if ((ws[j2][0] === g.b && ws[j2][1] !== g.a) || (ws[j2][1] === g.b && ws[j2][0] !== g.a)) out2.push(j2);
            }
            if (out2.length) {
              var wj = out2[Math.floor(state.R() * out2.length)];
              var nxt = ws[wj][0] === g.b ? ws[wj][1] : ws[wj][0];
              state.sigs.push({ a: g.b, b: nxt, p: 0, sp: g.sp, chain: g.chain - 1 });
            }
          }
          state.sigs.splice(i, 1);
          continue;
        }
        /* lit wire segment behind the pulse */
        var px2 = ax2 + (bx2 - ax2) * g.p, py2 = ay2 + (by2 - ay2) * g.p;
        var tail = Math.max(0, g.p - 0.22);
        ctx.strokeStyle = rgba(AMBER, 0.55 * ga);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ax2 + (bx2 - ax2) * tail, ay2 + (by2 - ay2) * tail);
        ctx.lineTo(px2, py2);
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.85 * ga;
        ctx.drawImage(sprite, px2 - 8, py2 - 8, 16, 16);
        ctx.globalAlpha = 1;
        drawDiamond(px2, py2, 2.2, rgba(AMBER, 0.95 * ga));
      }
      for (i = 0; i < so.length; i++) {
        var n2 = so[i];
        var nx = n2.x + Math.sin(t * n2.ww + n2.wp) * n2.dx, ny = n2.y + off + Math.cos(t * n2.ww + n2.wp) * n2.dy;
        if (n2.flash > 0) n2.flash = Math.max(0, n2.flash - dt * 1.6);
        if (n2.ring >= 0) {
          n2.ring += dt;
          if (n2.ring > 1.1) n2.ring = -1;
          else {
            var rk = n2.ring / 1.1;
            ctx.strokeStyle = rgba(n2.amber ? AMBER : INK, 0.5 * (1 - rk) * ga);
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(nx, ny, 4 + 26 * easeOutCubic(rk), 0, 6.2832);
            ctx.stroke();
          }
        }
        if (n2.flash > 0.03) {
          ctx.globalAlpha = n2.flash * 0.7 * ga;
          ctx.drawImage(sprite, nx - 10, ny - 10, 20, 20);
          ctx.globalAlpha = 1;
        }
        var al2 = (n2.amber ? 0.7 : 0.5) + n2.flash * 0.5;
        drawDiamond(nx, ny, 2 + n2.flash * 1.6, rgba(n2.amber ? AMBER : INK, Math.min(1, al2) * ga));
      }
    }

    function runCircuits(dt, ga) {
      var sp2 = state.sparks, jo = state.joints, i;
      if ((t >= state.nextAt || !sp2.length) && sp2.length < 5) {
        var R = state.R;
        var edge = Math.floor(R() * 4), sx2, sy3, dir;
        if (edge === 0) { sx2 = -10; sy3 = H * (0.15 + R() * 0.7); dir = 0; }
        else if (edge === 1) { sx2 = W + 10; sy3 = H * (0.15 + R() * 0.7); dir = 2; }
        else if (edge === 2) { sx2 = W * (0.15 + R() * 0.7); sy3 = -10; dir = 1; }
        else { sx2 = W * (0.15 + R() * 0.7); sy3 = H + 10; dir = 3; }
        sp2.push({ x: sx2, y: sy3, dir: dir, turnIn: 50 + R() * 110, pts: [[sx2, sy3, t]], amber: R() < 0.6 });
        state.nextAt = t + 1.1 + R() * 1.6;
      }
      var DX = [1, 0, -1, 0], DY = [0, 1, 0, -1], SPD = 150;
      for (i = sp2.length - 1; i >= 0; i--) {
        var k3 = sp2[i], step2 = SPD * dt;
        k3.x += DX[k3.dir] * step2; k3.y += DY[k3.dir] * step2;
        k3.turnIn -= step2;
        if (k3.turnIn <= 0) {
          k3.pts.push([k3.x, k3.y, t]);
          jo.push([k3.x, k3.y, t, k3.amber]);
          var turn = state.R() < 0.5 ? 1 : 3;
          k3.dir = (k3.dir + turn) % 4;
          k3.turnIn = 50 + state.R() * 110;
        }
        if (k3.x < -60 || k3.x > W + 60 || k3.y < -60 || k3.y > H + 60) { sp2.splice(i, 1); continue; }
      }
      var off = scrollOff * 0.3;
      /* fading trails */
      for (i = 0; i < sp2.length; i++) {
        var q = sp2[i], col2 = q.amber ? AMBER : INK;
        var prev = null, pts = q.pts.concat([[q.x, q.y, t]]);
        for (var u2 = 1; u2 < pts.length; u2++) {
          var age2 = t - pts[u2 - 1][2];
          var av = Math.max(0, 1 - age2 / 2.2) * 0.4 * ga;
          if (av > 0.01) {
            ctx.strokeStyle = rgba(col2, av);
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(pts[u2 - 1][0], pts[u2 - 1][1] + off);
            ctx.lineTo(pts[u2][0], pts[u2][1] + off);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 0.8 * ga;
        ctx.drawImage(sprite, q.x - 7, q.y + off - 7, 14, 14);
        ctx.globalAlpha = 1;
        drawDiamond(q.x, q.y + off, 2, rgba(col2, 0.95 * ga));
      }
      for (i = jo.length - 1; i >= 0; i--) {
        var jn = jo[i], ja = Math.max(0, 1 - (t - jn[2]) / 3.5);
        if (ja <= 0) { jo.splice(i, 1); continue; }
        ctx.fillStyle = rgba(jn[3] ? AMBER : INK, ja * 0.55 * ga);
        ctx.fillRect(jn[0] - 1.4, jn[1] + off - 1.4, 2.8, 2.8);
      }
    }

    function runFireflies(dt, ga) {
      var fl2 = state.flies, i;
      var off = scrollOff * 0.5;
      for (i = 0; i < fl2.length; i++) {
        var f2 = fl2[i];
        f2.x += f2.vx * dt; f2.y += f2.vy * dt;
        f2.vx += (state.R() - 0.5) * 10 * dt; f2.vy += (state.R() - 0.5) * 8 * dt;
        var s2 = Math.sqrt(f2.vx * f2.vx + f2.vy * f2.vy) || 1;
        if (s2 > 22) { f2.vx = f2.vx / s2 * 22; f2.vy = f2.vy / s2 * 22; }
        if (f2.x < -12) f2.x = W + 12; if (f2.x > W + 12) f2.x = -12;
        if (f2.y < -12) f2.y = H + 12; if (f2.y > H + 12) f2.y = -12;
        var breath = Math.max(0, Math.sin(t * f2.bw + f2.bp));
        var al3 = breath * breath * (f2.amber ? 0.85 : 0.55) * ga;
        if (al3 < 0.02) continue;
        var col3 = f2.amber ? AMBER : INK;
        ctx.globalAlpha = al3 * 0.8;
        var gs = 10 + 8 * breath * f2.s;
        ctx.drawImage(sprite, f2.x - gs / 2, f2.y + off - gs / 2, gs, gs);
        ctx.globalAlpha = 1;
        drawDiamond(f2.x, f2.y + off, f2.s * (0.8 + 0.6 * breath), rgba(col3, al3));
      }
    }

    function drawFrame(dt) {
      ctx.clearRect(0, 0, W, H);
      var ga = master;
      if (ga <= 0) return;
      /* no canvas translate: each mode folds scrollOff into its own position
         math (with wrap-around) so no dead band opens at the bottom edge */
      if (mode === 0) runCorps(dt, ga);
      else if (mode === 1) runVoice(dt, ga);
      else if (mode === 2) runRoster(dt, ga);
      else if (mode === 3) runEmber(dt, ga);
      else if (mode === 4) runAurora(dt, ga);
      else if (mode === 5) runRipples(dt, ga);
      else if (mode === 6) runNeural(dt, ga);
      else if (mode === 7) runOrbit(dt, ga);
      else if (mode === 8) runTokens(dt, ga);
      else if (mode === 9) runMurmur(dt, ga);
      else if (mode === 10) runTide(dt, ga);
      else if (mode === 11) runMeteors(dt, ga);
      else if (mode === 12) runSynapses(dt, ga);
      else if (mode === 13) runCircuits(dt, ga);
      else runFireflies(dt, ga);
      if (touches.length) drawTouches(ga);
    }

    var btn = document.getElementById('field-mode');
    function setLabel() {
      if (btn) btn.textContent = 'field — ' + MODES[mode] + ' ↺';
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      var raw = now - last;
      last = now;
      var dt = Math.min(raw, 50) / 1000;
      t += dt;
      /* adaptive governor: degrade before it ever janks */
      frameAvg += (raw - frameAvg) / 60;
      if (frameAvg > 24 && !degraded) {
        degraded = true;
        initMode();
      }
      /* scroll read once per frame: particle parallax + backdrop parallax */
      var sy = window.scrollY || 0;
      if (sy !== lastSY) {
        lastSY = sy;
        scrollOff = sy * -0.03;
        if (bdGroup) bdGroup.style.transform = 'translate3d(0,' + (sy * -0.04).toFixed(1) + 'px,0)';
      }
      if (fade) {
        fade.k += dt / 0.3;
        if (fade.phase === 'out') {
          master = 1 - smooth(Math.min(fade.k, 1));
          if (fade.k >= 1) {
            mode = fade.next;
            initMode();
            setLabel();
            master = 0;
            /* carry next: a click mid-in-fade reads fade.next (NaN guard) */
            fade = { phase: 'in', k: 0, next: mode };
          }
        } else {
          master = smooth(Math.min(fade.k, 1));
          if (fade.k >= 1) { master = 1; fade = null; }
        }
      }
      drawFrame(dt);
    }

    function renderStatic() {
      /* one intentional still frame, seeded — the texture without the motion */
      t = 12;
      master = 1;
      fade = null;
      if (mode === 2 && state) state.flares = [{ c: 4, r: 3, start: 11.4 }];
      if (mode === 5 && state) {
        /* two mid-life rings posed by hand; spawner parked */
        state.rings = [
          { x: W * 0.32, y: H * 0.4, start: 9.8, amber: true },
          { x: W * 0.7, y: H * 0.62, start: 11.2, amber: false }
        ];
        state.next = 99;
      }
      if (mode === 6 && state) {
        /* one signal frozen mid-edge */
        if (state.edges.length) {
          var se = state.edges[0];
          state.signals = [{ a: se[0], b: se[1], p: 0.55 }];
        }
        state.next = 99;
      }
      drawFrame(0);
    }

    var lastW = 0, lastH = 0;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* mobile URL-bar show/hide fires resize mid-scroll: a small height-only
         change updates the backing store but never re-seeds (no teleporting) */
      var chromeToggle = lastW === W && lastH > 0 && Math.abs(H - lastH) < 120;
      lastW = W; lastH = H;
      if (!chromeToggle) initMode();
      if (reduceMQ.matches) renderStatic();
    }

    if (btn) {
      setLabel();
      btn.addEventListener('click', function () {
        /* advance from the in-flight target, not the stale mode (rapid clicks);
           session-only on purpose — the next load rolls fresh */
        var next = ((fade ? fade.next : mode) + 1) % MODES.length;
        while (DISABLED[next]) next = (next + 1) % MODES.length;
        btn.textContent = 'field — ' + MODES[next] + ' ↺';
        if (reduceMQ.matches || !raf) {
          mode = next;
          initMode();
          setLabel();
          master = 1;
          if (reduceMQ.matches) renderStatic();
        } else if (fade) {
          fade.next = next; /* still mid-fade: retarget */
          if (fade.phase === 'in') fade = { phase: 'out', k: 0, next: next };
        } else {
          fade = { phase: 'out', k: 0, next: next };
        }
      });
    }

    var rsz;
    window.addEventListener('resize', function () {
      clearTimeout(rsz);
      rsz = setTimeout(resize, 150);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
      } else if (!reduceMQ.matches && !raf) {
        last = performance.now();   /* no time-jump pops */
        raf = requestAnimationFrame(frame);
      }
    });

    function onReduceChange() {
      if (reduceMQ.matches) {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        initMode();
        renderStatic();
      } else if (!document.hidden && !raf) {
        initMode();
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    }
    if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', onReduceChange);
    else if (reduceMQ.addListener) reduceMQ.addListener(onReduceChange);

    /* theme.js fires this on every scheme/mode change and once at load.
       colors are applied at draw time, so the running field re-tints next rAF
       with particle state untouched; reduced motion repaints the still frame. */
    document.addEventListener('cortya:palette', function () {
      readPalette();
      if (reduceMQ.matches) renderStatic();
    });

    resize();
    if (!reduceMQ.matches) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  })();
})();
