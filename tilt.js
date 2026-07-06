/* Optional: 3D tilt for elements with [data-tilt] */

(() => {
  const els = Array.from(document.querySelectorAll('[data-tilt]'));
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(prefersReduced) return;

  els.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;  // 0..1
      const y = (e.clientY - r.top) / r.height; // 0..1

      const rx = (0.5 - y) * 12; // tilt up/down
      const ry = (x - 0.5) * 14; // tilt left/right

      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
      el.style.setProperty('--mx', `${x*100}%`);
      el.style.setProperty('--my', `${y*100}%`);
    });

    el.addEventListener('pointerleave', () => {
      el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
})();

