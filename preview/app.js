(function () {
  var R = document.documentElement; R.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches, fine = matchMedia('(pointer:fine)').matches;
  var ALL = location.hash.indexOf('#all')===0;

  /* ---------- reveals ---------- */
  var revs = $$('.rv,.kin:not(.in-load)');
  $$('.in-load').forEach(function (n) { requestAnimationFrame(function () { setTimeout(function () { n.classList.add('on'); }, 80); }); });
  if (ALL) { revs.concat($$('.in-load')).forEach(function (n) { n.classList.add('on'); }); }
  try {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }); }, { threshold: .2, rootMargin: '0px 0px -6% 0px' });
    revs.forEach(function (n) { io.observe(n); });
  } catch (_) { revs.forEach(function (n) { n.classList.add('on'); }); }

  /* ---------- liquid glass: cursor-tracking highlight + card tilt + ambient glow ---------- */
  var cur = $('.cursor'), cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy, px = 0, py = 0;
  if (fine) {
    addEventListener('pointermove', function (ev) {
      tx = ev.clientX; ty = ev.clientY; px = ev.clientX / innerWidth - .5; py = ev.clientY / innerHeight - .5; cur.classList.add('on');
      var g = ev.target.closest && ev.target.closest('.glass');
      if (g) {
        var r = g.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
        g.style.setProperty('--mx', x + 'px'); g.style.setProperty('--my', y + 'px');
        if (g.classList.contains('tilt')) { g.style.setProperty('--ry', ((x / r.width - .5) * 8).toFixed(2) + 'deg'); g.style.setProperty('--rx', ((.5 - y / r.height) * 6).toFixed(2) + 'deg'); }
      }
    }, { passive: true });
    $$('.tilt').forEach(function (c) { c.addEventListener('pointerleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }); });
  }

  /* ---------- data thread: an SVG path that draws itself down the page ---------- */
  var main = $('#main'), svg = $('.thread'), pBase = $('.t-base'), pLive = $('.t-live'), dotsG = $('.t-dots'), head = $('.t-head'), halo = $('.t-halo');
  var len = 0, samples = [], dots = [];
  function buildThread() {
    var mr = main.getBoundingClientRect(), W = mr.width, H = main.scrollHeight;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('height', H);
    var gx = Math.max(14, (W - 880) / 4), L = gx, Rr = W - gx;
    var secs = $$('[data-sec]'), pts = [], d = '', dotY = [];
    secs.forEach(function (s, i) {
      var n = $('[data-node]', s), sr = s.getBoundingClientRect(), nr = n.getBoundingClientRect();
      var x = i % 2 ? Rr : L, y0 = (i === 0 ? nr.top + nr.height / 2 : nr.top + nr.height / 2) - mr.top, y1 = sr.bottom - mr.top - (i === secs.length - 1 ? 0 : 40);
      if (i === secs.length - 1) { y1 = nr.top + nr.height / 2 - mr.top + 12; }
      if (i === 0) { d += 'M' + x + ' ' + y0; } else {
        var py0 = pts[pts.length - 1].y, mid = (py0 + y0) / 2; d += ' C' + pts[pts.length - 1].x + ' ' + mid + ' ' + x + ' ' + mid + ' ' + x + ' ' + y0;
      }
      d += ' L' + x + ' ' + y1; pts.push({ x: x, y: y1 }); dotY.push({ x: x, y: y0 });
    });
    pBase.setAttribute('d', d); pLive.setAttribute('d', d);
    len = pLive.getTotalLength(); pLive.style.strokeDasharray = len;
    samples = []; var N = 400; for (var i = 0; i <= N; i++) { var l = len * i / N, p = pLive.getPointAtLength(l); samples.push({ l: l, x: p.x, y: p.y }); }
    dotsG.innerHTML = ''; dots = dotY.map(function (p) { var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('r', 7); dotsG.appendChild(c); return { el: c, y: p.y }; });
    update();
  }
  function lenAt(y) {
    if (!samples.length) return 0; if (y <= samples[0].y) return 0; if (y >= samples[samples.length - 1].y) return len;
    var lo = 0, hi = samples.length - 1; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (samples[m].y < y) lo = m; else hi = m; }
    var a = samples[lo], b = samples[hi], t = (y - a.y) / ((b.y - a.y) || 1); return a.l + (b.l - a.l) * t;
  }

  /* ---------- scroll frame: parallax depth, thread progress ---------- */
  var o1 = $('.o1'), o2 = $('.o2'), hb = $('.hbg'), h1 = $('h1'), tick = false;
  function update() {
    var y = scrollY, mt = main.getBoundingClientRect().top + y, headY = ALL ? 1e9 : y + innerHeight * .6 - mt;
    var l = lenAt(headY); pLive.style.strokeDashoffset = len - l;
    if (samples.length) { var p = pLive.getPointAtLength(Math.max(.01, l)); head.setAttribute('cx', p.x); head.setAttribute('cy', p.y); halo.setAttribute('cx', p.x); halo.setAttribute('cy', p.y); }
    dots.forEach(function (d) { d.el.classList.toggle('lit', headY >= d.y); });
    if (!reduce) {
      hb.style.transform = 'translate3d(' + (px * -26) + 'px,' + (y * .28 + py * -14) + 'px,0) scale(1.06)';
      o1.style.transform = 'translate3d(' + (px * 40) + 'px,' + (y * -.12) + 'px,0)'; o2.style.transform = 'translate3d(' + (px * -30) + 'px,' + (y * -.22) + 'px,0)';
      if (y < innerHeight) { h1.style.transform = 'translate3d(0,' + (y * -.08) + 'px,0)'; }
    }
  }
  function loop() {
    cx += (tx - cx) * .12; cy += (ty - cy) * .12; if (fine && !reduce) { cur.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)'; }
    if (Math.abs(px) > 0 && !reduce) { update(); } requestAnimationFrame(loop);
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; update(); }); } }, { passive: true });
  addEventListener('resize', buildThread); if (window.ResizeObserver) new ResizeObserver(buildThread).observe(main);
  addEventListener('load', buildThread); buildThread(); loop();

  /* ---------- pinned story: left panel follows the beat in view ---------- */
  var beats = $$('.beat'), pins = $$('.pin-item');
  function setStep(i) { beats.forEach(function (b, j) { b.classList.toggle('on', j === i); }); pins.forEach(function (p, j) { p.classList.toggle('on', j === i); }); }
  try {
    var sio = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) setStep(beats.indexOf(x.target)); }); }, { rootMargin: '-45% 0px -45% 0px' });
    beats.forEach(function (b) { sio.observe(b); });
  } catch (_) { }

  /* ---------- before / after showcase ---------- */
  var T = window.T, stage = $('#stage'), svgW = $('.wires'), srcEl = $('#src'), outEl = $('#out'), node = $('#node'), tip = $('#tip'), hSrc = $('#h-src'), sw = $('#switch');
  var ti = 0, mode = 'before', touched = false;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function defaultTip() { tip.textContent = mode === 'before' ? 'Hover a source to see how each team reads it.' : 'Hover a source to follow it into the one verified meaning.'; }
  function render(flip) {
    var t = T[ti]; stage.dataset.mode = mode; sw.dataset.m = mode;
    $$('#switch button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === mode); });
    $$('#tabs .tab').forEach(function (b, i) { b.setAttribute('aria-pressed', i === ti); });
    hSrc.textContent = mode === 'before' ? 'Raw data, as teams use it today' : 'The same data, now mapped';
    srcEl.innerHTML = t.sources.map(function (s, i) { return '<button class="chip" data-i="' + i + '"><code>' + esc(s[0]) + '</code><span>' + esc(s[1]) + '</span></button>'; }).join('');
    node.innerHTML = mode === 'before'
      ? '<div class="q">?</div><b>' + esc(t.name) + '</b><small>No agreed meaning. Every team has its own.</small>'
      : '<div class="q">✓</div><b>' + esc(t.name) + '</b><small>' + esc(t.meaning) + '</small><div class="own">' + esc(t.owner) + '</div>';
    outEl.innerHTML = t.before.map(function (o, i) {
      var v = mode === 'before' ? o[1] : t.after, lbl = o[0] + (mode === 'before' && i === 2 ? ' (a guess)' : '');
      return '<div class="row' + (flip ? ' flip' : '') + '"><span>' + esc(lbl) + '</span><b>' + esc(v) + '</b></div>';
    }).join('');
    defaultTip(); requestAnimationFrame(draw);
  }
  function rel(el) { var a = el.getBoundingClientRect(), b = stage.getBoundingClientRect(); return { l: a.left - b.left, r: a.right - b.left, y: a.top - b.top + a.height / 2 }; }
  function curve(x1, y1, x2, y2) { var m = x1 + (x2 - x1) * .5; return 'M' + x1 + ' ' + y1 + ' C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2; }
  function draw() {
    var sr = stage.getBoundingClientRect(); if (getComputedStyle(svgW).display === 'none') return;
    svgW.setAttribute('viewBox', '0 0 ' + sr.width + ' ' + sr.height);
    var chips = $$('.chip', srcEl), rows = $$('.row', outEl), n = rel(node), h = '', k = 0;
    chips.forEach(function (c, i) {
      var a = rel(c);
      if (mode === 'before') {
        [i % 3, (i + 1) % 3].forEach(function (j, q) { var o = rel(rows[j]); h += '<path class="wire bad" data-i="' + i + '" style="animation-delay:' + (i * .08 + q * .05) + 's" d="' + curve(a.r, a.y, o.l, o.y) + '"/>'; });
      } else {
        var ty = n.y + (i - (chips.length - 1) / 2) * 12;
        h += '<path class="wire good" data-i="' + i + '" style="animation-delay:' + (i * .1) + 's" d="' + curve(a.r, a.y, n.l, ty) + '"/>';
        h += '<path class="wire flow" data-i="' + i + '" style="animation-delay:' + (1 + i * .1) + 's" d="' + curve(a.r, a.y, n.l, ty) + '"/>';
      }
    });
    if (mode === 'after') rows.forEach(function (r, j) {
      var o = rel(r), ty = n.y + (j - 1) * 12, dd = curve(n.r, ty, o.l, o.y);
      h += '<path class="wire good o" data-i="*" style="animation-delay:' + (.5 + j * .1) + 's" d="' + dd + '"/><path class="wire flow o" data-i="*" style="animation-delay:' + (1.2 + j * .1) + 's" d="' + dd + '"/>';
    });
    svgW.innerHTML = h;
    $('.wire.good', svgW).forEach(function (w) { w.style.setProperty('--L', w.getTotalLength()); });
  }
  function hl(i) {
    var on = i !== null; stage.classList.toggle('hl-on', on);
    $$('.chip', srcEl).forEach(function (c) { c.classList.toggle('hl', on && +c.dataset.i === i); });
    $$('.wire', svgW).forEach(function (w) { w.classList.toggle('hl', on && (w.dataset.i == i || w.dataset.i === '*')); });
    if (on) { var s = T[ti].sources[i]; tip.textContent = mode === 'before' ? s[0] + ': ' + s[2] : s[0] + ' now feeds the one definition of "' + T[ti].name + '".'; } else defaultTip();
  }
  srcEl.addEventListener('pointerover', function (ev) { var c = ev.target.closest('.chip'); if (c) hl(+c.dataset.i); });
  srcEl.addEventListener('pointerleave', function () { hl(null); });
  srcEl.addEventListener('focusin', function (ev) { var c = ev.target.closest('.chip'); if (c) hl(+c.dataset.i); });
  srcEl.addEventListener('focusout', function () { hl(null); });
  srcEl.addEventListener('click', function (ev) { var c = ev.target.closest('.chip'); if (c) { touched = true; mode = 'after'; render(true); hl(+c.dataset.i); } });
  $('#tabs').addEventListener('click', function (ev) { var b = ev.target.closest('.tab'); if (b) { touched = true; ti = +b.dataset.t; render(true); } });
  sw.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (b) { touched = true; mode = b.dataset.m; render(true); } });
  addEventListener('resize', draw);
  render(false);
  if (location.hash === '#all') { mode = 'after'; render(false); }
  try {
    var auto = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting && !touched) { auto.disconnect(); setTimeout(function () { if (!touched) { mode = 'after'; render(true); } }, 2400); }
    }, { threshold: .7 });
    auto.observe($('.show'));
  } catch (_) { }
})();
