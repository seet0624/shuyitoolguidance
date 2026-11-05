// motion-lux.js — pointer depth for the home hero and the login card.
// Publishes the pointer as --px/--py (-0.5..0.5) on <html>; the CSS decides what moves and how far.
// Fine pointers only, and nothing at all for prefers-reduced-motion.
(function () {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var x = 0, y = 0, raf = 0, root = document.documentElement.style;
  addEventListener('pointermove', function (e) {
    x = e.clientX / innerWidth - 0.5;
    y = e.clientY / innerHeight - 0.5;
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = 0;
      root.setProperty('--px', x.toFixed(3));
      root.setProperty('--py', y.toFixed(3));
    });
  }, { passive: true });
})();
