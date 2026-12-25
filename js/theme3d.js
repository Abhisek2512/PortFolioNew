/* Pointer tilt and parallax. Uses `rotate`/`translate`, so it doesn't fight GSAP's `transform`. */
(function () {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var SEL = '.card,.stat,.compare,.edu li,.proj-card,.tool,.cert,.form,.pillars li,.photo-frame,.about-visual img,.pg-item';
  var active = null;
  function reset() { if (active) { active.style.rotate = active.style.translate = ''; active = null; } }
  document.addEventListener('pointermove', function (e) {
    var root = document.documentElement.style;
    root.setProperty('--px', (e.clientX / innerWidth - .5).toFixed(3));
    root.setProperty('--py', (e.clientY / innerHeight - .5).toFixed(3));
    var el = e.target.closest(SEL);
    if (el !== active) reset();
    if (!el) return;
    active = el;
    var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', x * 100 + '%');
    el.style.setProperty('--my', y * 100 + '%');
    if (el.matches('.form')) return; /* keep inputs steady while typing */
    var dx = x - .5, dy = y - .5, max = r.width > 500 ? 5 : 11;
    el.classList.add('tilt');
    el.parentElement.style.perspective = '900px';
    el.style.rotate = (-dy).toFixed(3) + ' ' + dx.toFixed(3) + ' 0 ' + (Math.hypot(dx, dy) * max * 2).toFixed(1) + 'deg';
    el.style.translate = '0 -6px';
  });
  document.documentElement.addEventListener('pointerleave', reset);
})();

/* Touch screens: cards lean in 3D as they scroll into view. */
(function () {
  if (!matchMedia('(hover:none)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var SEL = '.card,.stat,.compare,.proj-card,.tool,.cert,.about-visual img,.photo-frame', queued = false;
  function lean() {
    queued = false;
    document.querySelectorAll(SEL).forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      var off = Math.max(0, (r.top + r.height / 2) / innerHeight - .6); /* flat once near the middle */
      el.parentElement.style.perspective = '900px';
      el.style.rotate = '1 0 0 ' + Math.min(14, off * 30).toFixed(1) + 'deg';
    });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(lean); } }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('load', queue);
})();
