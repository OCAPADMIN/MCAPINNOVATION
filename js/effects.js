/* =====================================================================
   MCAP · Efectos sobrios al hacer scroll
   - Aparición suave (fundido + ligero desplazamiento) de títulos y tarjetas.
   - Respeta "reducir movimiento" del sistema: en ese caso no hace nada.
   - Si falla el JavaScript, el contenido se ve igual (nunca queda oculto).
   ===================================================================== */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SELECTORS = [
    '.section-head', '.feature', '.brand', '.sectorsimg', '.sector',
    '.service-copy', '.service-item', '.news-card', '.about-grid > *',
    '.contactband .container', '.contact-card', '.contact-wa', '.emp-split > *'
  ].join(',');

  var items = Array.prototype.slice.call(document.querySelectorAll(SELECTORS));
  if (!items.length) return;

  // escalonado: los hermanos aparecen uno tras otro (máx. 4 pasos de 90 ms)
  var seen = new Map();
  items.forEach(function (el) {
    var p = el.parentNode, n = seen.get(p) || 0;
    seen.set(p, n + 1);
    el.style.setProperty('--d', (Math.min(n, 4) * 0.09).toFixed(2) + 's');
    el.classList.add('reveal');
  });
  document.documentElement.classList.add('reveal-on');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add('in');
      io.unobserve(el);
      // al terminar se retiran las clases: el elemento vuelve a sus estilos normales (hover, etc.)
      window.setTimeout(function () { el.classList.remove('reveal', 'in'); el.style.removeProperty('--d'); }, 1400);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  items.forEach(function (el) { io.observe(el); });
})();
